(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const ul="180",U0=0,Kl=1,k0=2,Lh=1,Ph=2,Qn=3,_i=0,un=1,Ve=2,si=0,Bi=1,$e=2,Zl=3,jl=4,N0=5,Ii=100,F0=101,z0=102,O0=103,B0=104,G0=200,H0=201,V0=202,W0=203,ro=204,oo=205,q0=206,X0=207,Y0=208,K0=209,Z0=210,j0=211,$0=212,J0=213,Q0=214,lo=0,co=1,ho=2,_s=3,uo=4,fo=5,po=6,mo=7,dl=0,tu=1,eu=2,xi=0,Dh=1,Ih=2,Uh=3,fl=4,kh=5,Nh=6,Fh=7,zh=300,ys=301,Ms=302,go=303,xo=304,cr=306,vo=1e3,Fi=1001,_o=1002,dn=1003,nu=1004,oa=1005,Gn=1006,gr=1007,zi=1008,Xn=1009,Oh=1010,Bh=1011,Ks=1012,pl=1013,Hi=1014,Hn=1015,qn=1016,ml=1017,gl=1018,Zs=1020,Gh=35902,Hh=35899,Vh=1021,Wh=1022,Fn=1023,js=1026,$s=1027,xl=1028,vl=1029,qh=1030,_l=1031,yl=1033,Va=33776,Wa=33777,qa=33778,Xa=33779,yo=35840,Mo=35841,wo=35842,So=35843,bo=36196,To=37492,Eo=37496,Ao=37808,Ro=37809,Co=37810,Lo=37811,Po=37812,Do=37813,Io=37814,Uo=37815,ko=37816,No=37817,Fo=37818,zo=37819,Oo=37820,Bo=37821,Go=36492,Ho=36494,Vo=36495,Wo=36283,qo=36284,Xo=36285,Yo=36286,iu=3200,su=3201,Ml=0,au=1,mi="",nn="srgb",ws="srgb-linear",ja="linear",ye="srgb",Yi=7680,$l=519,ru=512,ou=513,lu=514,Xh=515,cu=516,hu=517,uu=518,du=519,Ko=35044,ei=35048,Jl="300 es",Vn=2e3,$a=2001;class Es{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}const Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xr=Math.PI/180,Zo=180/Math.PI;function vi(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[a&255]+Qe[a>>8&255]+Qe[a>>16&255]+Qe[a>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function ae(a,t,e){return Math.max(t,Math.min(e,a))}function fu(a,t){return(a%t+t)%t}function vr(a,t,e){return(1-e)*a+e*t}function Bn(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function be(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}class It{constructor(t=0,e=0){It.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3];const f=s[r+0],d=s[r+1],g=s[r+2],x=s[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==f||c!==d||u!==g){let p=1-o;const m=l*f+c*d+u*g+h*x,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const w=Math.sqrt(y),E=Math.atan2(w,m*_);p=Math.sin(p*E)/w,o=Math.sin(o*E)/w}const v=o*_;if(l=l*p+f*v,c=c*p+d*v,u=u*p+g*v,h=h*p+x*v,p===1-o){const w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){const o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[r],f=s[r+1],d=s[r+2],g=s[r+3];return t[e]=o*g+u*h+l*d-c*f,t[e+1]=l*g+u*f+c*h-o*d,t[e+2]=c*g+u*d+o*f-l*h,t[e+3]=u*g-o*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),h=o(s/2),f=l(n/2),d=l(i/2),g=l(s/2);switch(r){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(r-i)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+c)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(s-c)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(r-i)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,r=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+r*o+i*c-s*l,this._y=i*u+r*l+s*o-n*c,this._z=s*u+r*c+n*l-i*o,this._w=r*u-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,r=this._w;let o=r*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=r*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ql.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ql.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*i-o*n),u=2*(o*e-s*i),h=2*(s*n-r*e);return this.x=e+l*c+r*h-o*u,this.y=n+l*u+o*c-s*h,this.z=i+l*h+s*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _r.copy(this).projectOnVector(t),this.sub(_r)}reflect(t){return this.sub(_r.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _r=new R,Ql=new Vi;class Jt{constructor(t,e,n,i,s,r,o,l,c){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,o,l,c)}set(t,e,n,i,s,r,o,l,c){const u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=i[0],p=i[3],m=i[6],_=i[1],y=i[4],v=i[7],w=i[2],E=i[5],A=i[8];return s[0]=r*x+o*_+l*w,s[3]=r*p+o*y+l*E,s[6]=r*m+o*v+l*A,s[1]=c*x+u*_+h*w,s[4]=c*p+u*y+h*E,s[7]=c*m+u*v+h*A,s[2]=f*x+d*_+g*w,s[5]=f*p+d*y+g*E,s[8]=f*m+d*v+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*o*c-n*s*u+n*o*l+i*s*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*r-o*c,f=o*l-u*s,d=c*s-r*l,g=e*h+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=h*x,t[1]=(i*c-u*n)*x,t[2]=(o*n-i*r)*x,t[3]=f*x,t[4]=(u*e-i*l)*x,t[5]=(i*s-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(r*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-i*c,i*l,-i*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(yr.makeScale(t,e)),this}rotate(t){return this.premultiply(yr.makeRotation(-t)),this}translate(t,e){return this.premultiply(yr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const yr=new Jt;function Yh(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function Ja(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function pu(){const a=Ja("canvas");return a.style.display="block",a}const tc={};function Js(a){a in tc||(tc[a]=!0,console.warn(a))}function mu(a,t,e){return new Promise(function(n,i){function s(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:i();break;case a.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const ec=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nc=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gu(){const a={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===ye&&(i.r=ai(i.r),i.g=ai(i.g),i.b=ai(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ye&&(i.r=gs(i.r),i.g=gs(i.g),i.b=gs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===mi?ja:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[ws]:{primaries:t,whitePoint:n,transfer:ja,toXYZ:ec,fromXYZ:nc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:ec,fromXYZ:nc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),a}const ue=gu();function ai(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function gs(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let Ki;class xu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ki===void 0&&(Ki=Ja("canvas")),Ki.width=t.width,Ki.height=t.height;const i=Ki.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ki}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ja("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ai(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let vu=0;class wl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(Mr(i[r].image)):s.push(Mr(i[r]))}else s=Mr(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Mr(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?xu.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _u=0;const wr=new R;class an extends Es{constructor(t=an.DEFAULT_IMAGE,e=an.DEFAULT_MAPPING,n=Fi,i=Fi,s=Gn,r=zi,o=Fn,l=Xn,c=an.DEFAULT_ANISOTROPY,u=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=vi(),this.name="",this.source=new wl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wr).x}get height(){return this.source.getSize(wr).y}get depth(){return this.source.getSize(wr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vo:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case _o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vo:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case _o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=zh;an.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,n=0,i=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,v=(d+1)/2,w=(m+1)/2,E=(u+f)/4,A=(h+x)/4,C=(g+p)/4;return y>v&&y>w?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=E/n,s=A/n):v>w?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=E/i,s=C/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=A/s,i=C/s),this.set(n,i,s,e),this}let _=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yu extends Es{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new an(i);this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new wl(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cn extends yu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Kh extends an{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=dn,this.minFilter=dn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mu extends an{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=dn,this.minFilter=dn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wi{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Dn):Dn.fromBufferAttribute(s,r),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),la.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(t.matrixWorld),this.union(la)}const i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ls),ca.subVectors(this.max,Ls),Zi.subVectors(t.a,Ls),ji.subVectors(t.b,Ls),$i.subVectors(t.c,Ls),ci.subVectors(ji,Zi),hi.subVectors($i,ji),bi.subVectors(Zi,$i);let e=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-bi.z,bi.y,ci.z,0,-ci.x,hi.z,0,-hi.x,bi.z,0,-bi.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-bi.y,bi.x,0];return!Sr(e,Zi,ji,$i,ca)||(e=[1,0,0,0,1,0,0,0,1],!Sr(e,Zi,ji,$i,ca))?!1:(ha.crossVectors(ci,hi),e=[ha.x,ha.y,ha.z],Sr(e,Zi,ji,$i,ca))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Kn=[new R,new R,new R,new R,new R,new R,new R,new R],Dn=new R,la=new Wi,Zi=new R,ji=new R,$i=new R,ci=new R,hi=new R,bi=new R,Ls=new R,ca=new R,ha=new R,Ti=new R;function Sr(a,t,e,n,i){for(let s=0,r=a.length-3;s<=r;s+=3){Ti.fromArray(a,s);const o=i.x*Math.abs(Ti.x)+i.y*Math.abs(Ti.y)+i.z*Math.abs(Ti.z),l=t.dot(Ti),c=e.dot(Ti),u=n.dot(Ti);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const wu=new Wi,Ps=new R,br=new R;class qi{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):wu.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ps.subVectors(t,this.center);const e=Ps.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ps,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(br.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ps.copy(t.center).add(br)),this.expandByPoint(Ps.copy(t.center).sub(br))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Zn=new R,Tr=new R,ua=new R,ui=new R,Er=new R,da=new R,Ar=new R;class hr{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Tr.copy(t).add(e).multiplyScalar(.5),ua.copy(e).sub(t).normalize(),ui.copy(this.origin).sub(Tr);const s=t.distanceTo(e)*.5,r=-this.direction.dot(ua),o=ui.dot(this.direction),l=-ui.dot(ua),c=ui.lengthSq(),u=Math.abs(1-r*r);let h,f,d,g;if(u>0)if(h=r*l-o,f=r*o-l,g=s*u,h>=0)if(f>=-g)if(f<=g){const x=1/u;h*=x,f*=x,d=h*(h+r*f+2*o)+f*(r*h+f+2*l)+c}else f=s,h=Math.max(0,-(r*f+o)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(r*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-r*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(r*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=r>0?-s:s,h=Math.max(0,-(r*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Tr).addScaledVector(ua,f),d}intersectSphere(t,e){Zn.subVectors(t.center,this.origin);const n=Zn.dot(this.direction),i=Zn.dot(Zn)-n*n,s=t.radius*t.radius;if(i>s)return null;const r=Math.sqrt(s-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),u>=0?(s=(t.min.y-f.y)*u,r=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,r=(t.min.y-f.y)*u),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,n,i,s){Er.subVectors(e,t),da.subVectors(n,t),Ar.crossVectors(Er,da);let r=this.direction.dot(Ar),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;ui.subVectors(this.origin,t);const l=o*this.direction.dot(da.crossVectors(ui,da));if(l<0)return null;const c=o*this.direction.dot(Er.cross(ui));if(c<0||l+c>r)return null;const u=-o*ui.dot(Ar);return u<0?null:this.at(u/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xe{constructor(t,e,n,i,s,r,o,l,c,u,h,f,d,g,x,p){xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,o,l,c,u,h,f,d,g,x,p)}set(t,e,n,i,s,r,o,l,c,u,h,f,d,g,x,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ji.setFromMatrixColumn(t,0).length(),s=1/Ji.setFromMatrixColumn(t,1).length(),r=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const f=r*u,d=r*h,g=o*u,x=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*u,d=l*h,g=c*u,x=c*h;e[0]=f+x*o,e[4]=g*o-d,e[8]=r*c,e[1]=r*h,e[5]=r*u,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=r*l}else if(t.order==="ZXY"){const f=l*u,d=l*h,g=c*u,x=c*h;e[0]=f-x*o,e[4]=-r*h,e[8]=g+d*o,e[1]=d+g*o,e[5]=r*u,e[9]=x-f*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const f=r*u,d=r*h,g=o*u,x=o*h;e[0]=l*u,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*h,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,d=r*c,g=o*l,x=o*c;e[0]=l*u,e[4]=x-f*h,e[8]=g*h+d,e[1]=h,e[5]=r*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*h+g,e[10]=f-x*h}else if(t.order==="XZY"){const f=r*l,d=r*c,g=o*l,x=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+x,e[5]=r*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=o*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Su,t,bu)}lookAt(t,e,n){const i=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),di.crossVectors(n,xn),di.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),di.crossVectors(n,xn)),di.normalize(),fa.crossVectors(xn,di),i[0]=di.x,i[4]=fa.x,i[8]=xn.x,i[1]=di.y,i[5]=fa.y,i[9]=xn.y,i[2]=di.z,i[6]=fa.z,i[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],_=n[3],y=n[7],v=n[11],w=n[15],E=i[0],A=i[4],C=i[8],S=i[12],M=i[1],L=i[5],I=i[9],k=i[13],H=i[2],G=i[6],K=i[10],$=i[14],q=i[3],lt=i[7],ft=i[11],Et=i[15];return s[0]=r*E+o*M+l*H+c*q,s[4]=r*A+o*L+l*G+c*lt,s[8]=r*C+o*I+l*K+c*ft,s[12]=r*S+o*k+l*$+c*Et,s[1]=u*E+h*M+f*H+d*q,s[5]=u*A+h*L+f*G+d*lt,s[9]=u*C+h*I+f*K+d*ft,s[13]=u*S+h*k+f*$+d*Et,s[2]=g*E+x*M+p*H+m*q,s[6]=g*A+x*L+p*G+m*lt,s[10]=g*C+x*I+p*K+m*ft,s[14]=g*S+x*k+p*$+m*Et,s[3]=_*E+y*M+v*H+w*q,s[7]=_*A+y*L+v*G+w*lt,s[11]=_*C+y*I+v*K+w*ft,s[15]=_*S+y*k+v*$+w*Et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+s*l*h-i*c*h-s*o*f+n*c*f+i*o*d-n*l*d)+x*(+e*l*d-e*c*f+s*r*f-i*r*d+i*c*u-s*l*u)+p*(+e*c*h-e*o*d-s*r*h+n*r*d+s*o*u-n*c*u)+m*(-i*o*u-e*l*h+e*o*f+i*r*h-n*r*f+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],_=h*p*c-x*f*c+x*l*d-o*p*d-h*l*m+o*f*m,y=g*f*c-u*p*c-g*l*d+r*p*d+u*l*m-r*f*m,v=u*x*c-g*h*c+g*o*d-r*x*d-u*o*m+r*h*m,w=g*h*l-u*x*l-g*o*f+r*x*f+u*o*p-r*h*p,E=e*_+n*y+i*v+s*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=_*A,t[1]=(x*f*s-h*p*s-x*i*d+n*p*d+h*i*m-n*f*m)*A,t[2]=(o*p*s-x*l*s+x*i*c-n*p*c-o*i*m+n*l*m)*A,t[3]=(h*l*s-o*f*s-h*i*c+n*f*c+o*i*d-n*l*d)*A,t[4]=y*A,t[5]=(u*p*s-g*f*s+g*i*d-e*p*d-u*i*m+e*f*m)*A,t[6]=(g*l*s-r*p*s-g*i*c+e*p*c+r*i*m-e*l*m)*A,t[7]=(r*f*s-u*l*s+u*i*c-e*f*c-r*i*d+e*l*d)*A,t[8]=v*A,t[9]=(g*h*s-u*x*s-g*n*d+e*x*d+u*n*m-e*h*m)*A,t[10]=(r*x*s-g*o*s+g*n*c-e*x*c-r*n*m+e*o*m)*A,t[11]=(u*o*s-r*h*s-u*n*c+e*h*c+r*n*d-e*o*d)*A,t[12]=w*A,t[13]=(u*x*i-g*h*i+g*n*f-e*x*f-u*n*p+e*h*p)*A,t[14]=(g*o*i-r*x*i-g*n*l+e*x*l+r*n*p-e*o*p)*A,t[15]=(r*h*i-u*o*i+u*n*l-e*h*l-r*n*f+e*o*f)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,o=t.y,l=t.z,c=s*r,u=s*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*r,0,c*l-i*o,u*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,c=s+s,u=r+r,h=o+o,f=s*c,d=s*u,g=s*h,x=r*u,p=r*h,m=o*h,_=l*c,y=l*u,v=l*h,w=n.x,E=n.y,A=n.z;return i[0]=(1-(x+m))*w,i[1]=(d+v)*w,i[2]=(g-y)*w,i[3]=0,i[4]=(d-v)*E,i[5]=(1-(f+m))*E,i[6]=(p+_)*E,i[7]=0,i[8]=(g+y)*A,i[9]=(p-_)*A,i[10]=(1-(f+x))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Ji.set(i[0],i[1],i[2]).length();const r=Ji.set(i[4],i[5],i[6]).length(),o=Ji.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],In.copy(this);const c=1/s,u=1/r,h=1/o;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=u,In.elements[5]*=u,In.elements[6]*=u,In.elements[8]*=h,In.elements[9]*=h,In.elements[10]*=h,e.setFromRotationMatrix(In),n.x=s,n.y=r,n.z=o,this}makePerspective(t,e,n,i,s,r,o=Vn,l=!1){const c=this.elements,u=2*s/(e-t),h=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let g,x;if(l)g=s/(r-s),x=r*s/(r-s);else if(o===Vn)g=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(o===$a)g=-r/(r-s),x=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=Vn,l=!1){const c=this.elements,u=2/(e-t),h=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let g,x;if(l)g=1/(r-s),x=r/(r-s);else if(o===Vn)g=-2/(r-s),x=-(r+s)/(r-s);else if(o===$a)g=-1/(r-s),x=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ji=new R,In=new xe,Su=new R(0,0,0),bu=new R(1,1,1),di=new R,fa=new R,xn=new R,ic=new xe,sc=new Vi;class Ln{constructor(t=0,e=0,n=0,i=Ln.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],r=i[4],o=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ae(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ic.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ic,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sc.setFromEuler(this),this.setFromQuaternion(sc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ln.DEFAULT_ORDER="XYZ";class Sl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Tu=0;const ac=new R,Qi=new Vi,jn=new xe,pa=new R,Ds=new R,Eu=new R,Au=new Vi,rc=new R(1,0,0),oc=new R(0,1,0),lc=new R(0,0,1),cc={type:"added"},Ru={type:"removed"},ts={type:"childadded",child:null},Rr={type:"childremoved",child:null};class Be extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Be.DEFAULT_UP.clone();const t=new R,e=new Ln,n=new Vi,i=new R(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xe},normalMatrix:{value:new Jt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.premultiply(Qi),this}rotateX(t){return this.rotateOnAxis(rc,t)}rotateY(t){return this.rotateOnAxis(oc,t)}rotateZ(t){return this.rotateOnAxis(lc,t)}translateOnAxis(t,e){return ac.copy(t).applyQuaternion(this.quaternion),this.position.add(ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rc,t)}translateY(t){return this.translateOnAxis(oc,t)}translateZ(t){return this.translateOnAxis(lc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pa.copy(t):pa.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Ds,pa,this.up):jn.lookAt(pa,Ds,this.up),this.quaternion.setFromRotationMatrix(jn),i&&(jn.extractRotation(i.matrixWorld),Qi.setFromRotationMatrix(jn),this.quaternion.premultiply(Qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cc),ts.child=t,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ru),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cc),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,Eu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,Au,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),h=r(t.shapes),f=r(t.skeletons),d=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Be.DEFAULT_UP=new R(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Un=new R,$n=new R,Cr=new R,Jn=new R,es=new R,ns=new R,hc=new R,Lr=new R,Pr=new R,Dr=new R,Ir=new Te,Ur=new Te,kr=new Te;class An{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Un.subVectors(t,e),i.cross(Un);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Un.subVectors(i,e),$n.subVectors(n,e),Cr.subVectors(t,e);const r=Un.dot(Un),o=Un.dot($n),l=Un.dot(Cr),c=$n.dot($n),u=$n.dot(Cr),h=r*c-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(c*l-o*u)*f,g=(r*u-o*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,i,s,r,o,l){return this.getBarycoord(t,e,n,i,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Jn.x),l.addScaledVector(r,Jn.y),l.addScaledVector(o,Jn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,r){return Ir.setScalar(0),Ur.setScalar(0),kr.setScalar(0),Ir.fromBufferAttribute(t,e),Ur.fromBufferAttribute(t,n),kr.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Ir,s.x),r.addScaledVector(Ur,s.y),r.addScaledVector(kr,s.z),r}static isFrontFacing(t,e,n,i){return Un.subVectors(n,e),$n.subVectors(t,e),Un.cross($n).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Un.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return An.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return An.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return An.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return An.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return An.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let r,o;es.subVectors(i,n),ns.subVectors(s,n),Lr.subVectors(t,n);const l=es.dot(Lr),c=ns.dot(Lr);if(l<=0&&c<=0)return e.copy(n);Pr.subVectors(t,i);const u=es.dot(Pr),h=ns.dot(Pr);if(u>=0&&h<=u)return e.copy(i);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return r=l/(l-u),e.copy(n).addScaledVector(es,r);Dr.subVectors(t,s);const d=es.dot(Dr),g=ns.dot(Dr);if(g>=0&&d<=g)return e.copy(s);const x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ns,o);const p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return hc.subVectors(s,i),o=(h-u)/(h-u+(d-g)),e.copy(i).addScaledVector(hc,o);const m=1/(p+x+f);return r=x*m,o=f*m,e.copy(n).addScaledVector(es,r).addScaledVector(ns,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Nr(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class Z{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ue.workingColorSpace){if(t=fu(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Nr(r,s,t+1/3),this.g=Nr(r,s,t),this.b=Nr(r,s,t-1/3)}return ue.colorSpaceToWorking(this,i),this}setStyle(t,e=nn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){const n=Zh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return ue.workingToColorSpace(tn.copy(this),t),Math.round(ae(tn.r*255,0,255))*65536+Math.round(ae(tn.g*255,0,255))*256+Math.round(ae(tn.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(tn.copy(this),e);const n=tn.r,i=tn.g,s=tn.b,r=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const u=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=u<=.5?h/(r+o):h/(2-r-o),r){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=nn){ue.workingToColorSpace(tn.copy(this),t);const e=tn.r,n=tn.g,i=tn.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(ma);const n=vr(fi.h,ma.h,e),i=vr(fi.s,ma.s,e),s=vr(fi.l,ma.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new Z;Z.NAMES=Zh;let Cu=0;class li extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=Bi,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ro,this.blendDst=oo,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Z(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==_i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ro&&(n.blendSrc=this.blendSrc),this.blendDst!==oo&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$l&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(e){const s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ri extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Z(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const We=new R,ga=new It;let Lu=0;class Ae{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ko,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ga.fromBufferAttribute(this,e),ga.applyMatrix3(t),this.setXY(e,ga.x,ga.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ko&&(t.usage=this.usage),t}}class jh extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class $h extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class de extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Pu=0;const bn=new xe,Fr=new Be,is=new R,vn=new Wi,Is=new Wi,Ze=new R;class De extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yh(t)?$h:jh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return Fr.lookAt(t),Fr.updateMatrix(),this.applyMatrix4(Fr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new de(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];vn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const o=e[s];Is.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(vn.min,Is.min),vn.expandByPoint(Ze),Ze.addVectors(vn.max,Is.max),vn.expandByPoint(Ze)):(vn.expandByPoint(Is.min),vn.expandByPoint(Is.max))}vn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)Ze.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ze));if(e)for(let s=0,r=e.length;s<r;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ze.fromBufferAttribute(o,c),l&&(is.fromBufferAttribute(t,c),Ze.add(is)),i=Math.max(i,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new R,l[C]=new R;const c=new R,u=new R,h=new R,f=new It,d=new It,g=new It,x=new R,p=new R;function m(C,S,M){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,M),f.fromBufferAttribute(s,C),d.fromBufferAttribute(s,S),g.fromBufferAttribute(s,M),u.sub(c),h.sub(c),d.sub(f),g.sub(f);const L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(L),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(L),o[C].add(x),o[S].add(x),o[M].add(x),l[C].add(p),l[S].add(p),l[M].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,S=_.length;C<S;++C){const M=_[C],L=M.start,I=M.count;for(let k=L,H=L+I;k<H;k+=3)m(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const y=new R,v=new R,w=new R,E=new R;function A(C){w.fromBufferAttribute(i,C),E.copy(w);const S=o[C];y.copy(S),y.sub(w.multiplyScalar(w.dot(S))).normalize(),v.crossVectors(E,S);const L=v.dot(l[C])<0?-1:1;r.setXYZW(C,y.x,y.y,y.z,L)}for(let C=0,S=_.length;C<S;++C){const M=_[C],L=M.start,I=M.count;for(let k=L,H=L+I;k<H;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new R,s=new R,r=new R,o=new R,l=new R,c=new R,u=new R,h=new R;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),u.subVectors(r,s),h.subVectors(i,s),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),u.subVectors(r,s),h.subVectors(i,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let d=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new Ae(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const uc=new xe,Ei=new hr,xa=new qi,dc=new R,va=new R,_a=new R,ya=new R,zr=new R,Ma=new R,fc=new R,wa=new R;class le extends Be{constructor(t=new De,e=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){Ma.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(zr.fromBufferAttribute(h,t),r?Ma.addScaledVector(zr,u):Ma.addScaledVector(zr.sub(e),u))}e.add(Ma)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(s),Ei.copy(t.ray).recast(t.near),!(xa.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(xa,dc)===null||Ei.origin.distanceToSquared(dc)>(t.far-t.near)**2))&&(uc.copy(s).invert(),Ei.copy(t.ray).applyMatrix4(uc),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,n){let i;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,x=f.length;g<x;g++){const p=f[g],m=r[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let v=_,w=y;v<w;v+=3){const E=o.getX(v),A=o.getX(v+1),C=o.getX(v+2);i=Sa(this,m,t,n,c,u,h,E,A,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){const _=o.getX(p),y=o.getX(p+1),v=o.getX(p+2);i=Sa(this,r,t,n,c,u,h,_,y,v),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=f.length;g<x;g++){const p=f[g],m=r[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let v=_,w=y;v<w;v+=3){const E=v,A=v+1,C=v+2;i=Sa(this,m,t,n,c,u,h,E,A,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){const _=p,y=p+1,v=p+2;i=Sa(this,r,t,n,c,u,h,_,y,v),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function Du(a,t,e,n,i,s,r,o){let l;if(t.side===un?l=n.intersectTriangle(r,s,i,!0,o):l=n.intersectTriangle(i,s,r,t.side===_i,o),l===null)return null;wa.copy(o),wa.applyMatrix4(a.matrixWorld);const c=e.ray.origin.distanceTo(wa);return c<e.near||c>e.far?null:{distance:c,point:wa.clone(),object:a}}function Sa(a,t,e,n,i,s,r,o,l,c){a.getVertexPosition(o,va),a.getVertexPosition(l,_a),a.getVertexPosition(c,ya);const u=Du(a,t,e,n,va,_a,ya,fc);if(u){const h=new R;An.getBarycoord(fc,va,_a,ya,h),i&&(u.uv=An.getInterpolatedAttribute(i,o,l,c,h,new It)),s&&(u.uv1=An.getInterpolatedAttribute(s,o,l,c,h,new It)),r&&(u.normal=An.getInterpolatedAttribute(r,o,l,c,h,new R),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new R,materialIndex:0};An.getNormal(va,_a,ya,f.normal),u.face=f,u.barycoord=h}return u}class Rn extends De{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};const o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(h,2));function g(x,p,m,_,y,v,w,E,A,C,S){const M=v/A,L=w/C,I=v/2,k=w/2,H=E/2,G=A+1,K=C+1;let $=0,q=0;const lt=new R;for(let ft=0;ft<K;ft++){const Et=ft*L-k;for(let jt=0;jt<G;jt++){const he=jt*M-I;lt[x]=he*_,lt[p]=Et*y,lt[m]=H,c.push(lt.x,lt.y,lt.z),lt[x]=0,lt[p]=0,lt[m]=E>0?1:-1,u.push(lt.x,lt.y,lt.z),h.push(jt/A),h.push(1-ft/C),$+=1}}for(let ft=0;ft<C;ft++)for(let Et=0;Et<A;Et++){const jt=f+Et+G*ft,he=f+Et+G*(ft+1),Me=f+(Et+1)+G*(ft+1),ce=f+(Et+1)+G*ft;l.push(jt,he,ce),l.push(he,Me,ce),q+=6}o.addGroup(d,q,S),d+=q,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ss(a){const t={};for(const e in a){t[e]={};for(const n in a[e]){const i=a[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ln(a){const t={};for(let e=0;e<a.length;e++){const n=Ss(a[e]);for(const i in n)t[i]=n[i]}return t}function Iu(a){const t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function Jh(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const Qs={clone:Ss,merge:ln};var Uu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ke extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uu,this.fragmentShader=ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=Iu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Qh extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const pi=new R,pc=new It,mc=new It;class Mn extends Qh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,pc,mc),e.subVectors(mc,pc)}setViewOffset(t,e,n,i,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ss=-90,as=1;class Nu extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Mn(ss,as,t,e);i.layers=this.layers,this.add(i);const s=new Mn(ss,as,t,e);s.layers=this.layers,this.add(s);const r=new Mn(ss,as,t,e);r.layers=this.layers,this.add(r);const o=new Mn(ss,as,t,e);o.layers=this.layers,this.add(o);const l=new Mn(ss,as,t,e);l.layers=this.layers,this.add(l);const c=new Mn(ss,as,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,o,l]=e;for(const c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$a)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class t0 extends an{constructor(t=[],e=ys,n,i,s,r,o,l,c,u){super(t,e,n,i,s,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Fu extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new t0(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Rn(5,5,5),s=new ke({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:si});s.uniforms.tEquirect.value=e;const r=new le(i,s),o=e.minFilter;return e.minFilter===zi&&(e.minFilter=Gn),new Nu(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class ne extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zu={type:"move"};class Or{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zu)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class bl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Z(t),this.density=e}clone(){return new bl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ou extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Bu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ko,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const on=new R;class Qa{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array),s=be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Qa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class jo extends li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Z(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let rs;const Us=new R,os=new R,ls=new R,cs=new It,ks=new It,e0=new xe,ba=new R,Ns=new R,Ta=new R,gc=new It,Br=new It,xc=new It;class vc extends Be{constructor(t=new jo){if(super(),this.isSprite=!0,this.type="Sprite",rs===void 0){rs=new De;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Bu(e,5);rs.setIndex([0,1,2,0,2,3]),rs.setAttribute("position",new Qa(n,3,0,!1)),rs.setAttribute("uv",new Qa(n,2,3,!1))}this.geometry=rs,this.material=t,this.center=new It(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),os.setFromMatrixScale(this.matrixWorld),e0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ls.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&os.multiplyScalar(-ls.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const r=this.center;Ea(ba.set(-.5,-.5,0),ls,r,os,i,s),Ea(Ns.set(.5,-.5,0),ls,r,os,i,s),Ea(Ta.set(.5,.5,0),ls,r,os,i,s),gc.set(0,0),Br.set(1,0),xc.set(1,1);let o=t.ray.intersectTriangle(ba,Ns,Ta,!1,Us);if(o===null&&(Ea(Ns.set(-.5,.5,0),ls,r,os,i,s),Br.set(0,1),o=t.ray.intersectTriangle(ba,Ta,Ns,!1,Us),o===null))return;const l=t.ray.origin.distanceTo(Us);l<t.near||l>t.far||e.push({distance:l,point:Us.clone(),uv:An.getInterpolation(Us,ba,Ns,Ta,gc,Br,xc,new It),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ea(a,t,e,n,i,s){cs.subVectors(a,e).addScalar(.5).multiply(n),i!==void 0?(ks.x=s*cs.x-i*cs.y,ks.y=i*cs.x+s*cs.y):ks.copy(cs),a.copy(t),a.x+=ks.x,a.y+=ks.y,a.applyMatrix4(e0)}class Gu extends an{constructor(t=null,e=1,n=1,i,s,r,o,l,c=dn,u=dn,h,f){super(null,r,o,l,c,u,i,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _c extends Ae{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const hs=new xe,yc=new xe,Aa=[],Mc=new Wi,Hu=new xe,Fs=new le,zs=new qi;class $o extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _c(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Hu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),Mc.copy(t.boundingBox).applyMatrix4(hs),this.boundingBox.union(Mc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),zs.copy(t.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Fs.geometry=this.geometry,Fs.material=this.material,Fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),t.ray.intersectsSphere(zs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,hs),yc.multiplyMatrices(n,hs),Fs.matrixWorld=yc,Fs.raycast(t,Aa);for(let r=0,o=Aa.length;r<o;r++){const l=Aa[r];l.instanceId=s,l.object=this,e.push(l)}Aa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _c(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gu(new Float32Array(i*this.count),i,this.count,xl,Hn));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Gr=new R,Vu=new R,Wu=new Jt;class Pi{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Gr.subVectors(n,e).cross(Vu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Gr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Wu.getNormalMatrix(t),i=this.coplanarPoint(Gr).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ai=new qi,qu=new It(.5,.5),Ra=new R;class Tl{constructor(t=new Pi,e=new Pi,n=new Pi,i=new Pi,s=new Pi,r=new Pi){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){const i=this.planes,s=t.elements,r=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],g=s[8],x=s[9],p=s[10],m=s[11],_=s[12],y=s[13],v=s[14],w=s[15];if(i[0].setComponents(c-r,d-u,m-g,w-_).normalize(),i[1].setComponents(c+r,d+u,m+g,w+_).normalize(),i[2].setComponents(c+o,d+h,m+x,w+y).normalize(),i[3].setComponents(c-o,d-h,m-x,w-y).normalize(),n)i[4].setComponents(l,f,p,v).normalize(),i[5].setComponents(c-l,d-f,m-p,w-v).normalize();else if(i[4].setComponents(c-l,d-f,m-p,w-v).normalize(),e===Vn)i[5].setComponents(c+l,d+f,m+p,w+v).normalize();else if(e===$a)i[5].setComponents(l,f,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){Ai.center.set(0,0,0);const e=qu.distanceTo(t.center);return Ai.radius=.7071067811865476+e,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ra.x=i.normal.x>0?t.max.x:t.min.x,Ra.y=i.normal.y>0?t.max.y:t.min.y,Ra.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class n0 extends li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Z(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const tr=new R,er=new R,wc=new xe,Os=new hr,Ca=new qi,Hr=new R,Sc=new R;class Xu extends Be{constructor(t=new De,e=new n0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)tr.fromBufferAttribute(e,i-1),er.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=tr.distanceTo(er);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(i),Ca.radius+=s,t.ray.intersectsSphere(Ca)===!1)return;wc.copy(i).invert(),Os.copy(t.ray).applyMatrix4(wc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let x=d,p=g-1;x<p;x+=c){const m=u.getX(x),_=u.getX(x+1),y=La(this,t,Os,l,m,_,x);y&&e.push(y)}if(this.isLineLoop){const x=u.getX(g-1),p=u.getX(d),m=La(this,t,Os,l,x,p,g-1);m&&e.push(m)}}else{const d=Math.max(0,r.start),g=Math.min(f.count,r.start+r.count);for(let x=d,p=g-1;x<p;x+=c){const m=La(this,t,Os,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=La(this,t,Os,l,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function La(a,t,e,n,i,s,r){const o=a.geometry.attributes.position;if(tr.fromBufferAttribute(o,i),er.fromBufferAttribute(o,s),e.distanceSqToSegment(tr,er,Hr,Sc)>n)return;Hr.applyMatrix4(a.matrixWorld);const c=t.ray.origin.distanceTo(Hr);if(!(c<t.near||c>t.far))return{distance:c,point:Sc.clone().applyMatrix4(a.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:a}}const bc=new R,Tc=new R;class Yu extends Xu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)bc.fromBufferAttribute(e,i),Tc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+bc.distanceTo(Tc);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Jo extends li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Z(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ec=new xe,Qo=new hr,Pa=new qi,Da=new R;class tl extends Be{constructor(t=new De,e=new Jo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(i),Pa.radius+=s,t.ray.intersectsSphere(Pa)===!1)return;Ec.copy(i).invert(),Qo.copy(t.ray).applyMatrix4(Ec);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let g=f,x=d;g<x;g++){const p=c.getX(g);Da.fromBufferAttribute(h,p),Ac(Da,p,l,i,t,e,this)}}else{const f=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let g=f,x=d;g<x;g++)Da.fromBufferAttribute(h,g),Ac(Da,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ac(a,t,e,n,i,s,r){const o=Qo.distanceSqToPoint(a);if(o<e){const l=new R;Qo.closestPointToPoint(a,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class nr extends an{constructor(t,e,n,i,s,r,o,l,c){super(t,e,n,i,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class i0 extends an{constructor(t,e,n=Hi,i,s,r,o=dn,l=dn,c,u=js,h=1){if(u!==js&&u!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,i,s,r,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class s0 extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class El extends De{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const u=[],h=[],f=[],d=[];let g=0;const x=[],p=n/2;let m=0;_(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new de(h,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(d,2));function _(){const v=new R,w=new R;let E=0;const A=(e-t)/n;for(let C=0;C<=s;C++){const S=[],M=C/s,L=M*(e-t)+t;for(let I=0;I<=i;I++){const k=I/i,H=k*l+o,G=Math.sin(H),K=Math.cos(H);w.x=L*G,w.y=-M*n+p,w.z=L*K,h.push(w.x,w.y,w.z),v.set(G,A,K).normalize(),f.push(v.x,v.y,v.z),d.push(k,1-M),S.push(g++)}x.push(S)}for(let C=0;C<i;C++)for(let S=0;S<s;S++){const M=x[S][C],L=x[S+1][C],I=x[S+1][C+1],k=x[S][C+1];(t>0||S!==0)&&(u.push(M,L,k),E+=3),(e>0||S!==s-1)&&(u.push(L,I,k),E+=3)}c.addGroup(m,E,0),m+=E}function y(v){const w=g,E=new It,A=new R;let C=0;const S=v===!0?t:e,M=v===!0?1:-1;for(let I=1;I<=i;I++)h.push(0,p*M,0),f.push(0,M,0),d.push(.5,.5),g++;const L=g;for(let I=0;I<=i;I++){const H=I/i*l+o,G=Math.cos(H),K=Math.sin(H);A.x=S*K,A.y=p*M,A.z=S*G,h.push(A.x,A.y,A.z),f.push(0,M,0),E.x=G*.5+.5,E.y=K*.5*M+.5,d.push(E.x,E.y),g++}for(let I=0;I<i;I++){const k=w+I,H=L+I;v===!0?u.push(H,H+1,k):u.push(H+1,H,k),C+=3}c.addGroup(m,C,v===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new El(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ku{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);const u=n[i],f=n[i+1]-u,d=(r-u)/f;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const r=this.getPoint(i),o=this.getPoint(s),l=e||(r.isVector2?new It:new R);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new R,i=[],s=[],r=[],o=new R,l=new xe;for(let d=0;d<=t;d++){const g=d/t;i[d]=this.getTangentAt(g,new R)}s[0]=new R,r[0]=new R;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ae(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,g))}r[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(ae(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Al(){let a=0,t=0,e=0,n=0;function i(s,r,o,l){a=s,t=o,e=-3*s+3*r-2*o-l,n=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,c){i(r,o,c*(o-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,c,u,h){let f=(r-s)/c-(o-s)/(c+u)+(o-r)/u,d=(o-r)/u-(l-r)/(u+h)+(l-o)/h;f*=u,d*=u,i(r,o,f,d)},calc:function(s){const r=s*s,o=r*s;return a+t*s+e*r+n*o}}}const Ia=new R,Vr=new Al,Wr=new Al,qr=new Al;class Zu extends Ku{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new R){const n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%s]:(Ia.subVectors(i[0],i[1]).add(i[0]),c=Ia);const h=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s?u=i[(o+2)%s]:(Ia.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=Ia),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Vr.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,p),Wr.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,p),qr.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(Vr.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Wr.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),qr.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Vr.calc(l),Wr.calc(l),qr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new R().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class yi extends De{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,r=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,h=t/o,f=e/l,d=[],g=[],x=[],p=[];for(let m=0;m<u;m++){const _=m*f-r;for(let y=0;y<c;y++){const v=y*h-s;g.push(v,-_,0),x.push(0,0,1),p.push(y/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){const y=_+c*m,v=_+c*(m+1),w=_+1+c*(m+1),E=_+1+c*m;d.push(y,v,E),d.push(v,w,E)}this.setIndex(d),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(x,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yi(t.width,t.height,t.widthSegments,t.heightSegments)}}class ta extends De{constructor(t=.5,e=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],u=[];let h=t;const f=(e-t)/i,d=new R,g=new It;for(let x=0;x<=i;x++){for(let p=0;p<=n;p++){const m=s+p/n*r;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<i;x++){const p=x*(n+1);for(let m=0;m<n;m++){const _=m+p,y=_,v=_+n+1,w=_+n+2,E=_+1;o.push(y,v,E),o.push(v,w,E)}}this.setIndex(o),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ta(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Rl extends De{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const u=[],h=new R,f=new R,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){const _=[],y=m/n;let v=0;m===0&&r===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){const E=w/e;h.x=-t*Math.cos(i+E*s)*Math.sin(r+y*o),h.y=t*Math.cos(r+y*o),h.z=t*Math.sin(i+E*s)*Math.sin(r+y*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),p.push(E+v,1-y),_.push(c++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){const y=u[m][_+1],v=u[m][_],w=u[m+1][_],E=u[m+1][_+1];(m!==0||r>0)&&d.push(y,v,E),(m!==n-1||l<Math.PI)&&d.push(v,w,E)}this.setIndex(d),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(x,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ju extends ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class oe extends li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Z(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Rc extends li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Z(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $u extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ju extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Cl extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Z(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Qu extends Cl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Z(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Xr=new xe,Cc=new R,Lc=new R;class a0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tl,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Cc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cc),Lc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lc),e.updateMatrixWorld(),Xr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xr,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Pc=new xe,Bs=new R,Yr=new R;class td extends a0{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new It(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Bs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Bs),Yr.copy(n.position),Yr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Yr),n.updateMatrixWorld(),i.makeTranslation(-Bs.x,-Bs.y,-Bs.z),Pc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pc,n.coordinateSystem,n.reversedDepth)}}class el extends Cl{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new td}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ll extends Qh{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,r=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ed extends a0{constructor(){super(new Ll(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Dc extends Cl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new ed}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class nd extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class id{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Ic=new xe;class sd{constructor(t,e,n=0,i=1/0){this.ray=new hr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Sl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ic.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ic),this}intersectObject(t,e=!0,n=[]){return nl(t,this,n,e),n.sort(Uc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)nl(t[i],this,n,e);return n.sort(Uc),n}}function Uc(a,t){return a.distance-t.distance}function nl(a,t,e,n){let i=!0;if(a.layers.test(t.layers)&&a.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=a.children;for(let r=0,o=s.length;r<o;r++)nl(s[r],t,e,!0)}}function kc(a,t,e,n){const i=ad(n);switch(e){case Vh:return a*t;case xl:return a*t/i.components*i.byteLength;case vl:return a*t/i.components*i.byteLength;case qh:return a*t*2/i.components*i.byteLength;case _l:return a*t*2/i.components*i.byteLength;case Wh:return a*t*3/i.components*i.byteLength;case Fn:return a*t*4/i.components*i.byteLength;case yl:return a*t*4/i.components*i.byteLength;case Va:case Wa:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case qa:case Xa:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Mo:case So:return Math.max(a,16)*Math.max(t,8)/4;case yo:case wo:return Math.max(a,8)*Math.max(t,8)/2;case bo:case To:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Eo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case Co:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case Po:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case Do:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case Io:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case ko:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case No:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case zo:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case Bo:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case Go:case Ho:case Vo:return Math.ceil(a/4)*Math.ceil(t/4)*16;case Wo:case qo:return Math.ceil(a/4)*Math.ceil(t/4)*8;case Xo:case Yo:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ad(a){switch(a){case Xn:case Oh:return{byteLength:1,components:1};case Ks:case Bh:case qn:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case Hi:case pl:case Hn:return{byteLength:4,components:1};case Gh:case Hh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ul}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ul);function r0(){let a=null,t=!1,e=null,n=null;function i(s,r){e(s,r),n=a.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=a.requestAnimationFrame(i),t=!0)},stop:function(){a.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){a=s}}}function rd(a){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,f=a.createBuffer();a.bindBuffer(l,f),a.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=a.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=a.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=a.HALF_FLOAT:d=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=a.SHORT;else if(c instanceof Uint32Array)d=a.UNSIGNED_INT;else if(c instanceof Int32Array)d=a.INT;else if(c instanceof Int8Array)d=a.BYTE;else if(c instanceof Uint8Array)d=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(a.bindBuffer(c,o),h.length===0)a.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const x=h[d];a.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(a.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:r}}var od=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ld=`#ifdef USE_ALPHAHASH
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
#endif`,cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fd=`#ifdef USE_AOMAP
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
#endif`,pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,md=`#ifdef USE_BATCHING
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
#endif`,gd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_d=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yd=`#ifdef USE_IRIDESCENCE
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
#endif`,Md=`#ifdef USE_BUMPMAP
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ld=`#define PI 3.141592653589793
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
} // validated`,Pd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dd=`vec3 transformedNormal = objectNormal;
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
#endif`,Id=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ud=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fd="gl_FragColor = linearToOutputTexel( gl_FragColor );",zd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Od=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kd=`#ifdef USE_GRADIENTMAP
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
}`,Zd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jd=`uniform bool receiveShadow;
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
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,tf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,af=`PhysicalMaterial material;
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
#endif`,rf=`struct PhysicalMaterial {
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
}`,of=`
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
#endif`,lf=`#if defined( RE_IndirectDiffuse )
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
#endif`,cf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,df=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ff=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xf=`#if defined( USE_POINTS_UV )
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
#endif`,vf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_f=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sf=`#ifdef USE_MORPHTARGETS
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
#endif`,bf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ef=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lf=`#ifdef USE_NORMALMAP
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
#endif`,Pf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Df=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,If=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ff=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Of=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xf=`float getShadowMask() {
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
}`,Yf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kf=`#ifdef USE_SKINNING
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
#endif`,Zf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jf=`#ifdef USE_SKINNING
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
#endif`,$f=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ep=`#ifdef USE_TRANSMISSION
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
#endif`,np=`#ifdef USE_TRANSMISSION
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const op=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lp=`uniform sampler2D t2D;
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`#include <common>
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
}`,pp=`#if DEPTH_PACKING == 3200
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
}`,mp=`#define DISTANCE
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
}`,gp=`#define DISTANCE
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`uniform float scale;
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
}`,yp=`uniform vec3 diffuse;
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
}`,Mp=`#include <common>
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
}`,wp=`uniform vec3 diffuse;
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
}`,Sp=`#define LAMBERT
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
}`,bp=`#define LAMBERT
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
}`,Tp=`#define MATCAP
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
}`,Ep=`#define MATCAP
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
}`,Ap=`#define NORMAL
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
}`,Rp=`#define NORMAL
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
}`,Cp=`#define PHONG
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
}`,Lp=`#define PHONG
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
}`,Pp=`#define STANDARD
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
}`,Dp=`#define STANDARD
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
}`,Ip=`#define TOON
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
}`,Up=`#define TOON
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
}`,kp=`uniform float size;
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
}`,Np=`uniform vec3 diffuse;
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
}`,Fp=`#include <common>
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
}`,Op=`uniform float rotation;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:od,alphahash_pars_fragment:ld,alphamap_fragment:cd,alphamap_pars_fragment:hd,alphatest_fragment:ud,alphatest_pars_fragment:dd,aomap_fragment:fd,aomap_pars_fragment:pd,batching_pars_vertex:md,batching_vertex:gd,begin_vertex:xd,beginnormal_vertex:vd,bsdfs:_d,iridescence_fragment:yd,bumpmap_pars_fragment:Md,clipping_planes_fragment:wd,clipping_planes_pars_fragment:Sd,clipping_planes_pars_vertex:bd,clipping_planes_vertex:Td,color_fragment:Ed,color_pars_fragment:Ad,color_pars_vertex:Rd,color_vertex:Cd,common:Ld,cube_uv_reflection_fragment:Pd,defaultnormal_vertex:Dd,displacementmap_pars_vertex:Id,displacementmap_vertex:Ud,emissivemap_fragment:kd,emissivemap_pars_fragment:Nd,colorspace_fragment:Fd,colorspace_pars_fragment:zd,envmap_fragment:Od,envmap_common_pars_fragment:Bd,envmap_pars_fragment:Gd,envmap_pars_vertex:Hd,envmap_physical_pars_fragment:Qd,envmap_vertex:Vd,fog_vertex:Wd,fog_pars_vertex:qd,fog_fragment:Xd,fog_pars_fragment:Yd,gradientmap_pars_fragment:Kd,lightmap_pars_fragment:Zd,lights_lambert_fragment:jd,lights_lambert_pars_fragment:$d,lights_pars_begin:Jd,lights_toon_fragment:tf,lights_toon_pars_fragment:ef,lights_phong_fragment:nf,lights_phong_pars_fragment:sf,lights_physical_fragment:af,lights_physical_pars_fragment:rf,lights_fragment_begin:of,lights_fragment_maps:lf,lights_fragment_end:cf,logdepthbuf_fragment:hf,logdepthbuf_pars_fragment:uf,logdepthbuf_pars_vertex:df,logdepthbuf_vertex:ff,map_fragment:pf,map_pars_fragment:mf,map_particle_fragment:gf,map_particle_pars_fragment:xf,metalnessmap_fragment:vf,metalnessmap_pars_fragment:_f,morphinstance_vertex:yf,morphcolor_vertex:Mf,morphnormal_vertex:wf,morphtarget_pars_vertex:Sf,morphtarget_vertex:bf,normal_fragment_begin:Tf,normal_fragment_maps:Ef,normal_pars_fragment:Af,normal_pars_vertex:Rf,normal_vertex:Cf,normalmap_pars_fragment:Lf,clearcoat_normal_fragment_begin:Pf,clearcoat_normal_fragment_maps:Df,clearcoat_pars_fragment:If,iridescence_pars_fragment:Uf,opaque_fragment:kf,packing:Nf,premultiplied_alpha_fragment:Ff,project_vertex:zf,dithering_fragment:Of,dithering_pars_fragment:Bf,roughnessmap_fragment:Gf,roughnessmap_pars_fragment:Hf,shadowmap_pars_fragment:Vf,shadowmap_pars_vertex:Wf,shadowmap_vertex:qf,shadowmask_pars_fragment:Xf,skinbase_vertex:Yf,skinning_pars_vertex:Kf,skinning_vertex:Zf,skinnormal_vertex:jf,specularmap_fragment:$f,specularmap_pars_fragment:Jf,tonemapping_fragment:Qf,tonemapping_pars_fragment:tp,transmission_fragment:ep,transmission_pars_fragment:np,uv_pars_fragment:ip,uv_pars_vertex:sp,uv_vertex:ap,worldpos_vertex:rp,background_vert:op,background_frag:lp,backgroundCube_vert:cp,backgroundCube_frag:hp,cube_vert:up,cube_frag:dp,depth_vert:fp,depth_frag:pp,distanceRGBA_vert:mp,distanceRGBA_frag:gp,equirect_vert:xp,equirect_frag:vp,linedashed_vert:_p,linedashed_frag:yp,meshbasic_vert:Mp,meshbasic_frag:wp,meshlambert_vert:Sp,meshlambert_frag:bp,meshmatcap_vert:Tp,meshmatcap_frag:Ep,meshnormal_vert:Ap,meshnormal_frag:Rp,meshphong_vert:Cp,meshphong_frag:Lp,meshphysical_vert:Pp,meshphysical_frag:Dp,meshtoon_vert:Ip,meshtoon_frag:Up,points_vert:kp,points_frag:Np,shadow_vert:Fp,shadow_frag:zp,sprite_vert:Op,sprite_frag:Bp},ut={common:{diffuse:{value:new Z(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Z(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Z(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Z(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},On={basic:{uniforms:ln([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:ln([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Z(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:ln([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Z(0)},specular:{value:new Z(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:ln([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:ln([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Z(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:ln([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:ln([ut.points,ut.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:ln([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:ln([ut.common,ut.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:ln([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:ln([ut.sprite,ut.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:ln([ut.common,ut.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:ln([ut.lights,ut.fog,{color:{value:new Z(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};On.physical={uniforms:ln([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Z(0)},specularColor:{value:new Z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Ua={r:0,b:0,g:0},Ri=new Ln,Gp=new xe;function Hp(a,t,e,n,i,s,r){const o=new Z(0);let l=s===!0?0:1,c,u,h=null,f=0,d=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1;const w=g(y);w===null?m(o,l):w&&w.isColor&&(m(w,1),v=!0);const E=a.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(a.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function p(y,v){const w=g(v);w&&(w.isCubeTexture||w.mapping===cr)?(u===void 0&&(u=new le(new Rn(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:Ss(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Ri.copy(v.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Gp.makeRotationFromEuler(Ri)),u.material.toneMapped=ue.getTransfer(w.colorSpace)!==ye,(h!==w||f!==w.version||d!==a.toneMapping)&&(u.material.needsUpdate=!0,h=w,f=w.version,d=a.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new le(new yi(2,2),new ke({name:"BackgroundMaterial",uniforms:Ss(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ue.getTransfer(w.colorSpace)!==ye,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||d!==a.toneMapping)&&(c.material.needsUpdate=!0,h=w,f=w.version,d=a.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,v){y.getRGB(Ua,Jh(a)),n.buffers.color.setClear(Ua.r,Ua.g,Ua.b,v,r)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),l=v,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(o,l)},render:x,addToRenderList:p,dispose:_}}function Vp(a,t){const e=a.getParameter(a.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,r=!1;function o(M,L,I,k,H){let G=!1;const K=h(k,I,L);s!==K&&(s=K,c(s.object)),G=d(M,k,I,H),G&&g(M,k,I,H),H!==null&&t.update(H,a.ELEMENT_ARRAY_BUFFER),(G||r)&&(r=!1,v(M,L,I,k),H!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return a.createVertexArray()}function c(M){return a.bindVertexArray(M)}function u(M){return a.deleteVertexArray(M)}function h(M,L,I){const k=I.wireframe===!0;let H=n[M.id];H===void 0&&(H={},n[M.id]=H);let G=H[L.id];G===void 0&&(G={},H[L.id]=G);let K=G[k];return K===void 0&&(K=f(l()),G[k]=K),K}function f(M){const L=[],I=[],k=[];for(let H=0;H<e;H++)L[H]=0,I[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:k,object:M,attributes:{},index:null}}function d(M,L,I,k){const H=s.attributes,G=L.attributes;let K=0;const $=I.getAttributes();for(const q in $)if($[q].location>=0){const ft=H[q];let Et=G[q];if(Et===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(Et=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(Et=M.instanceColor)),ft===void 0||ft.attribute!==Et||Et&&ft.data!==Et.data)return!0;K++}return s.attributesNum!==K||s.index!==k}function g(M,L,I,k){const H={},G=L.attributes;let K=0;const $=I.getAttributes();for(const q in $)if($[q].location>=0){let ft=G[q];ft===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor));const Et={};Et.attribute=ft,ft&&ft.data&&(Et.data=ft.data),H[q]=Et,K++}s.attributes=H,s.attributesNum=K,s.index=k}function x(){const M=s.newAttributes;for(let L=0,I=M.length;L<I;L++)M[L]=0}function p(M){m(M,0)}function m(M,L){const I=s.newAttributes,k=s.enabledAttributes,H=s.attributeDivisors;I[M]=1,k[M]===0&&(a.enableVertexAttribArray(M),k[M]=1),H[M]!==L&&(a.vertexAttribDivisor(M,L),H[M]=L)}function _(){const M=s.newAttributes,L=s.enabledAttributes;for(let I=0,k=L.length;I<k;I++)L[I]!==M[I]&&(a.disableVertexAttribArray(I),L[I]=0)}function y(M,L,I,k,H,G,K){K===!0?a.vertexAttribIPointer(M,L,I,H,G):a.vertexAttribPointer(M,L,I,k,H,G)}function v(M,L,I,k){x();const H=k.attributes,G=I.getAttributes(),K=L.defaultAttributeValues;for(const $ in G){const q=G[$];if(q.location>=0){let lt=H[$];if(lt===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),lt!==void 0){const ft=lt.normalized,Et=lt.itemSize,jt=t.get(lt);if(jt===void 0)continue;const he=jt.buffer,Me=jt.type,ce=jt.bytesPerElement,tt=Me===a.INT||Me===a.UNSIGNED_INT||lt.gpuType===pl;if(lt.isInterleavedBufferAttribute){const nt=lt.data,Mt=nt.stride,Wt=lt.offset;if(nt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<q.locationSize;Ct++)m(q.location+Ct,nt.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Ct=0;Ct<q.locationSize;Ct++)p(q.location+Ct);a.bindBuffer(a.ARRAY_BUFFER,he);for(let Ct=0;Ct<q.locationSize;Ct++)y(q.location+Ct,Et/q.locationSize,Me,ft,Mt*ce,(Wt+Et/q.locationSize*Ct)*ce,tt)}else{if(lt.isInstancedBufferAttribute){for(let nt=0;nt<q.locationSize;nt++)m(q.location+nt,lt.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let nt=0;nt<q.locationSize;nt++)p(q.location+nt);a.bindBuffer(a.ARRAY_BUFFER,he);for(let nt=0;nt<q.locationSize;nt++)y(q.location+nt,Et/q.locationSize,Me,ft,Et*ce,Et/q.locationSize*nt*ce,tt)}}else if(K!==void 0){const ft=K[$];if(ft!==void 0)switch(ft.length){case 2:a.vertexAttrib2fv(q.location,ft);break;case 3:a.vertexAttrib3fv(q.location,ft);break;case 4:a.vertexAttrib4fv(q.location,ft);break;default:a.vertexAttrib1fv(q.location,ft)}}}}_()}function w(){C();for(const M in n){const L=n[M];for(const I in L){const k=L[I];for(const H in k)u(k[H].object),delete k[H];delete L[I]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;const L=n[M.id];for(const I in L){const k=L[I];for(const H in k)u(k[H].object),delete k[H];delete L[I]}delete n[M.id]}function A(M){for(const L in n){const I=n[L];if(I[M.id]===void 0)continue;const k=I[M.id];for(const H in k)u(k[H].object),delete k[H];delete I[M.id]}}function C(){S(),r=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function Wp(a,t,e){let n;function i(c){n=c}function s(c,u){a.drawArrays(n,c,u),e.update(u,n,1)}function r(c,u,h){h!==0&&(a.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,n,1)}function l(c,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)r(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function qp(a,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=a.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){return!(A!==Fn&&n.convert(A)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const C=A===qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Xn&&n.convert(A)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Hn&&!C)}function l(A){if(A==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=a.getParameter(a.MAX_TEXTURE_SIZE),p=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),m=a.getParameter(a.MAX_VERTEX_ATTRIBS),_=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),y=a.getParameter(a.MAX_VARYING_VECTORS),v=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,E=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:w,maxSamples:E}}function Xp(a){const t=this;let e=null,n=0,i=!1,s=!1;const r=new Pi,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=a.get(h);if(!i||g===null||g.length===0||s&&!p)s?u(null):c();else{const _=s?0:n,y=_*4;let v=m.clippingState||null;l.value=v,v=u(g,f,y,d);for(let w=0;w!==y;++w)v[w]=e[w];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,g){const x=h!==null?h.length:0;let p=null;if(x!==0){if(p=l.value,g!==!0||p===null){const m=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,v=d;y!==x;++y,v+=4)r.copy(h[y]).applyMatrix4(_,o),r.normal.toArray(p,v),p[v+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Yp(a){let t=new WeakMap;function e(r,o){return o===go?r.mapping=ys:o===xo&&(r.mapping=Ms),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===go||o===xo)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Fu(l.height);return c.fromEquirectangularTexture(a,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const ps=4,Nc=[.125,.215,.35,.446,.526,.582],Ui=20,Kr=new Ll,Fc=new Z;let Zr=null,jr=0,$r=0,Jr=!1;const Di=(1+Math.sqrt(5))/2,us=1/Di,zc=[new R(-Di,us,0),new R(Di,us,0),new R(-us,0,Di),new R(us,0,Di),new R(0,Di,-us),new R(0,Di,us),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Kp=new R;class Oc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:r=256,position:o=Kp}=s;Zr=this._renderer.getRenderTarget(),jr=this._renderer.getActiveCubeFace(),$r=this._renderer.getActiveMipmapLevel(),Jr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zr,jr,$r),this._renderer.xr.enabled=Jr,t.scissorTest=!1,ka(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ys||t.mapping===Ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zr=this._renderer.getRenderTarget(),jr=this._renderer.getActiveCubeFace(),$r=this._renderer.getActiveMipmapLevel(),Jr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:qn,format:Fn,colorSpace:ws,depthBuffer:!1},i=Bc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zp(s)),this._blurMaterial=jp(s,t,e)}return i}_compileMaterial(t){const e=new le(this._lodPlanes[0],t);this._renderer.compile(e,Kr)}_sceneToCubeUV(t,e,n,i,s){const l=new Mn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Fc),h.toneMapping=xi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));const x=new ri({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),p=new le(new Rn,x);let m=!1;const _=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,m=!0):(x.color.copy(Fc),m=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[y],s.y,s.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[y]));const w=this._cubeSize;ka(i,v*w,y>2?w:0,w,w),h.setRenderTarget(i),m&&h.render(p,l),h.render(t,l)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=_}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ys||t.mapping===Ms;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gc());const s=i?this._cubemapMaterial:this._equirectMaterial,r=new le(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;ka(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Kr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=zc[(i-s-1)%zc.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,i,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",s),this._halfBlur(r,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new le(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ui-1),x=s/g,p=isFinite(s)?1+Math.floor(u*x):Ui;p>Ui&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ui}`);const m=[];let _=0;for(let A=0;A<Ui;++A){const C=A/x,S=Math.exp(-C*C/2);m.push(S),A===0?_+=S:A<p&&(_+=2*S)}for(let A=0;A<m.length;A++)m[A]=m[A]/_;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;const v=this._sizeLods[i],w=3*v*(i>y-ps?i-y+ps:0),E=4*(this._cubeSize-v);ka(e,w,E,3*v,2*v),l.setRenderTarget(e),l.render(h,Kr)}}function Zp(a){const t=[],e=[],n=[];let i=a;const s=a-ps+1+Nc.length;for(let r=0;r<s;r++){const o=Math.pow(2,i);e.push(o);let l=1/o;r>a-ps?l=Nc[r-a+ps-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,p=2,m=1,_=new Float32Array(x*g*d),y=new Float32Array(p*g*d),v=new Float32Array(m*g*d);for(let E=0;E<d;E++){const A=E%3*2/3-1,C=E>2?0:-1,S=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];_.set(S,x*g*E),y.set(f,p*g*E);const M=[E,E,E,E,E,E];v.set(M,m*g*E)}const w=new De;w.setAttribute("position",new Ae(_,x)),w.setAttribute("uv",new Ae(y,p)),w.setAttribute("faceIndex",new Ae(v,m)),t.push(w),i>ps&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Bc(a,t,e){const n=new Cn(a,t,e);return n.texture.mapping=cr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ka(a,t,e,n,i){a.viewport.set(t,e,n,i),a.scissor.set(t,e,n,i)}function jp(a,t,e){const n=new Float32Array(Ui),i=new R(0,1,0);return new ke({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Pl(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Gc(){return new ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pl(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Hc(){return new ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Pl(){return`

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
	`}function $p(a){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===go||l===xo,u=l===ys||l===Ms;if(c||u){let h=t.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Oc(a)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const d=o.image;return c&&d&&d.height>0||u&&d&&i(d)?(e===null&&(e=new Oc(a)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function i(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Jp(a){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=a.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Js("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Qp(a,t,e,n){const i={},s=new WeakMap;function r(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete i[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return i[f.id]===!0||(f.addEventListener("dispose",r),i[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const d in f)t.update(f[d],a.ARRAY_BUFFER)}function c(h){const f=[],d=h.index,g=h.attributes.position;let x=0;if(d!==null){const _=d.array;x=d.version;for(let y=0,v=_.length;y<v;y+=3){const w=_[y+0],E=_[y+1],A=_[y+2];f.push(w,E,E,A,A,w)}}else if(g!==void 0){const _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){const w=y+0,E=y+1,A=y+2;f.push(w,E,E,A,A,w)}}else return;const p=new(Yh(f)?$h:jh)(f,1);p.version=x;const m=s.get(h);m&&t.remove(m),s.set(h,p)}function u(h){const f=s.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function tm(a,t,e){let n;function i(f){n=f}let s,r;function o(f){s=f.type,r=f.bytesPerElement}function l(f,d){a.drawElements(n,d,s,f*r),e.update(d,n,1)}function c(f,d,g){g!==0&&(a.drawElementsInstanced(n,d,s,f*r,g),e.update(d,n,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function h(f,d,g,x){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/r,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,g);let m=0;for(let _=0;_<g;_++)m+=d[_]*x[_];e.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function em(a){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(e.calls++,r){case a.TRIANGLES:e.triangles+=o*(s/3);break;case a.LINES:e.lines+=o*(s/2);break;case a.LINE_STRIP:e.lines+=o*(s-1);break;case a.LINE_LOOP:e.lines+=o*s;break;case a.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function nm(a,t,e){const n=new WeakMap,i=new Te;function s(r,o,l){const c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let M=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var d=M;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),x===!0&&(v=2),p===!0&&(v=3);let w=o.attributes.position.count*v,E=1;w>t.maxTextureSize&&(E=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const A=new Float32Array(w*E*4*h),C=new Kh(A,w,E,h);C.type=Hn,C.needsUpdate=!0;const S=v*4;for(let L=0;L<h;L++){const I=m[L],k=_[L],H=y[L],G=w*E*4*L;for(let K=0;K<I.count;K++){const $=K*S;g===!0&&(i.fromBufferAttribute(I,K),A[G+$+0]=i.x,A[G+$+1]=i.y,A[G+$+2]=i.z,A[G+$+3]=0),x===!0&&(i.fromBufferAttribute(k,K),A[G+$+4]=i.x,A[G+$+5]=i.y,A[G+$+6]=i.z,A[G+$+7]=0),p===!0&&(i.fromBufferAttribute(H,K),A[G+$+8]=i.x,A[G+$+9]=i.y,A[G+$+10]=i.z,A[G+$+11]=H.itemSize===4?i.w:1)}}f={count:h,texture:C,size:new It(w,E)},n.set(o,f),o.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(a,"morphTargetBaseInfluence",x),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(a,"morphTargetsTextureSize",f.size)}return{update:s}}function im(a,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,a.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function r(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}const o0=new an,Vc=new i0(1,1),l0=new Kh,c0=new Mu,h0=new t0,Wc=[],qc=[],Xc=new Float32Array(16),Yc=new Float32Array(9),Kc=new Float32Array(4);function As(a,t,e){const n=a[0];if(n<=0||n>0)return a;const i=t*e;let s=Wc[i];if(s===void 0&&(s=new Float32Array(i),Wc[i]=s),t!==0){n.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,a[r].toArray(s,o)}return s}function Xe(a,t){if(a.length!==t.length)return!1;for(let e=0,n=a.length;e<n;e++)if(a[e]!==t[e])return!1;return!0}function Ye(a,t){for(let e=0,n=t.length;e<n;e++)a[e]=t[e]}function ur(a,t){let e=qc[t];e===void 0&&(e=new Int32Array(t),qc[t]=e);for(let n=0;n!==t;++n)e[n]=a.allocateTextureUnit();return e}function sm(a,t){const e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function am(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;a.uniform2fv(this.addr,t),Ye(e,t)}}function rm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;a.uniform3fv(this.addr,t),Ye(e,t)}}function om(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;a.uniform4fv(this.addr,t),Ye(e,t)}}function lm(a,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;Kc.set(n),a.uniformMatrix2fv(this.addr,!1,Kc),Ye(e,n)}}function cm(a,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;Yc.set(n),a.uniformMatrix3fv(this.addr,!1,Yc),Ye(e,n)}}function hm(a,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;Xc.set(n),a.uniformMatrix4fv(this.addr,!1,Xc),Ye(e,n)}}function um(a,t){const e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function dm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;a.uniform2iv(this.addr,t),Ye(e,t)}}function fm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;a.uniform3iv(this.addr,t),Ye(e,t)}}function pm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;a.uniform4iv(this.addr,t),Ye(e,t)}}function mm(a,t){const e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function gm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;a.uniform2uiv(this.addr,t),Ye(e,t)}}function xm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;a.uniform3uiv(this.addr,t),Ye(e,t)}}function vm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;a.uniform4uiv(this.addr,t),Ye(e,t)}}function _m(a,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i);let s;this.type===a.SAMPLER_2D_SHADOW?(Vc.compareFunction=Xh,s=Vc):s=o0,e.setTexture2D(t||s,i)}function ym(a,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||c0,i)}function Mm(a,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||h0,i)}function wm(a,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||l0,i)}function Sm(a){switch(a){case 5126:return sm;case 35664:return am;case 35665:return rm;case 35666:return om;case 35674:return lm;case 35675:return cm;case 35676:return hm;case 5124:case 35670:return um;case 35667:case 35671:return dm;case 35668:case 35672:return fm;case 35669:case 35673:return pm;case 5125:return mm;case 36294:return gm;case 36295:return xm;case 36296:return vm;case 35678:case 36198:case 36298:case 36306:case 35682:return _m;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return Mm;case 36289:case 36303:case 36311:case 36292:return wm}}function bm(a,t){a.uniform1fv(this.addr,t)}function Tm(a,t){const e=As(t,this.size,2);a.uniform2fv(this.addr,e)}function Em(a,t){const e=As(t,this.size,3);a.uniform3fv(this.addr,e)}function Am(a,t){const e=As(t,this.size,4);a.uniform4fv(this.addr,e)}function Rm(a,t){const e=As(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function Cm(a,t){const e=As(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function Lm(a,t){const e=As(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function Pm(a,t){a.uniform1iv(this.addr,t)}function Dm(a,t){a.uniform2iv(this.addr,t)}function Im(a,t){a.uniform3iv(this.addr,t)}function Um(a,t){a.uniform4iv(this.addr,t)}function km(a,t){a.uniform1uiv(this.addr,t)}function Nm(a,t){a.uniform2uiv(this.addr,t)}function Fm(a,t){a.uniform3uiv(this.addr,t)}function zm(a,t){a.uniform4uiv(this.addr,t)}function Om(a,t,e){const n=this.cache,i=t.length,s=ur(e,i);Xe(n,s)||(a.uniform1iv(this.addr,s),Ye(n,s));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||o0,s[r])}function Bm(a,t,e){const n=this.cache,i=t.length,s=ur(e,i);Xe(n,s)||(a.uniform1iv(this.addr,s),Ye(n,s));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||c0,s[r])}function Gm(a,t,e){const n=this.cache,i=t.length,s=ur(e,i);Xe(n,s)||(a.uniform1iv(this.addr,s),Ye(n,s));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||h0,s[r])}function Hm(a,t,e){const n=this.cache,i=t.length,s=ur(e,i);Xe(n,s)||(a.uniform1iv(this.addr,s),Ye(n,s));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||l0,s[r])}function Vm(a){switch(a){case 5126:return bm;case 35664:return Tm;case 35665:return Em;case 35666:return Am;case 35674:return Rm;case 35675:return Cm;case 35676:return Lm;case 5124:case 35670:return Pm;case 35667:case 35671:return Dm;case 35668:case 35672:return Im;case 35669:case 35673:return Um;case 5125:return km;case 36294:return Nm;case 36295:return Fm;case 36296:return zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Om;case 35679:case 36299:case 36307:return Bm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Hm}}class Wm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sm(e.type)}}class qm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vm(e.type)}}class Xm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,r=i.length;s!==r;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const Qr=/(\w+)(\])?(\[|\.)?/g;function Zc(a,t){a.seq.push(t),a.map[t.id]=t}function Ym(a,t,e){const n=a.name,i=n.length;for(Qr.lastIndex=0;;){const s=Qr.exec(n),r=Qr.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){Zc(e,c===void 0?new Wm(o,a,t):new qm(o,a,t));break}else{let h=e.map[o];h===void 0&&(h=new Xm(o),Zc(e,h)),e=h}}}class Ya{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),r=t.getUniformLocation(e,s.name);Ym(s,r,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function jc(a,t,e){const n=a.createShader(t);return a.shaderSource(n,e),a.compileShader(n),n}const Km=37297;let Zm=0;function jm(a,t){const e=a.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=i;r<s;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const $c=new Jt;function $m(a){ue._getMatrix($c,ue.workingColorSpace,a);const t=`mat3( ${$c.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(a)){case ja:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function Jc(a,t,e){const n=a.getShaderParameter(t,a.COMPILE_STATUS),s=(a.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+jm(a.getShaderSource(t),o)}else return s}function Jm(a,t){const e=$m(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Qm(a,t){let e;switch(t){case Dh:e="Linear";break;case Ih:e="Reinhard";break;case Uh:e="Cineon";break;case fl:e="ACESFilmic";break;case Nh:e="AgX";break;case Fh:e="Neutral";break;case kh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Na=new R;function tg(){ue.getLuminanceCoefficients(Na);const a=Na.x.toFixed(4),t=Na.y.toFixed(4),e=Na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eg(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function ng(a){const t=[];for(const e in a){const n=a[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ig(a,t){const e={},n=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=a.getActiveAttrib(t,i),r=s.name;let o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:a.getAttribLocation(t,r),locationSize:o}}return e}function Xs(a){return a!==""}function Qc(a,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function th(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const sg=/^[ \t]*#include +<([\w\d./]+)>/gm;function il(a){return a.replace(sg,rg)}const ag=new Map;function rg(a,t){let e=te[t];if(e===void 0){const n=ag.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return il(e)}const og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eh(a){return a.replace(og,lg)}function lg(a,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function nh(a){let t=`precision ${a.precision} float;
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
#define LOW_PRECISION`),t}function cg(a){let t="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===Lh?t="SHADOWMAP_TYPE_PCF":a.shadowMapType===Ph?t="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function hg(a){let t="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case ys:case Ms:t="ENVMAP_TYPE_CUBE";break;case cr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ug(a){let t="ENVMAP_MODE_REFLECTION";return a.envMap&&a.envMapMode===Ms&&(t="ENVMAP_MODE_REFRACTION"),t}function dg(a){let t="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case dl:t="ENVMAP_BLENDING_MULTIPLY";break;case tu:t="ENVMAP_BLENDING_MIX";break;case eu:t="ENVMAP_BLENDING_ADD";break}return t}function fg(a){const t=a.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function pg(a,t,e,n){const i=a.getContext(),s=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=cg(e),c=hg(e),u=ug(e),h=dg(e),f=fg(e),d=eg(e),g=ng(s),x=i.createProgram();let p,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xs).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xs).join(`
`),m.length>0&&(m+=`
`)):(p=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),m=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?te.tonemapping_pars_fragment:"",e.toneMapping!==xi?Qm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Jm("linearToOutputTexel",e.outputColorSpace),tg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xs).join(`
`)),r=il(r),r=Qc(r,e),r=th(r,e),o=il(o),o=Qc(o,e),o=th(o,e),r=eh(r),o=eh(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=_+p+r,v=_+m+o,w=jc(i,i.VERTEX_SHADER,y),E=jc(i,i.FRAGMENT_SHADER,v);i.attachShader(x,w),i.attachShader(x,E),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(L){if(a.debug.checkShaderErrors){const I=i.getProgramInfoLog(x)||"",k=i.getShaderInfoLog(w)||"",H=i.getShaderInfoLog(E)||"",G=I.trim(),K=k.trim(),$=H.trim();let q=!0,lt=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(q=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(i,x,w,E);else{const ft=Jc(i,w,"vertex"),Et=Jc(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+ft+`
`+Et)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(K===""||$==="")&&(lt=!1);lt&&(L.diagnostics={runnable:q,programLog:G,vertexShader:{log:K,prefix:p},fragmentShader:{log:$,prefix:m}})}i.deleteShader(w),i.deleteShader(E),C=new Ya(i,x),S=ig(i,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,Km)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=E,this}let mg=0;class gg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new xg(t),e.set(t,n)),n}}class xg{constructor(t){this.id=mg++,this.code=t,this.usedTimes=0}}function vg(a,t,e,n,i,s,r){const o=new Sl,l=new gg,c=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,M,L,I,k){const H=I.fog,G=k.geometry,K=S.isMeshStandardMaterial?I.environment:null,$=(S.isMeshStandardMaterial?e:t).get(S.envMap||K),q=$&&$.mapping===cr?$.image.height:null,lt=g[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const ft=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Et=ft!==void 0?ft.length:0;let jt=0;G.morphAttributes.position!==void 0&&(jt=1),G.morphAttributes.normal!==void 0&&(jt=2),G.morphAttributes.color!==void 0&&(jt=3);let he,Me,ce,tt;if(lt){const ve=On[lt];he=ve.vertexShader,Me=ve.fragmentShader}else he=S.vertexShader,Me=S.fragmentShader,l.update(S),ce=l.getVertexShaderID(S),tt=l.getFragmentShaderID(S);const nt=a.getRenderTarget(),Mt=a.state.buffers.depth.getReversed(),Wt=k.isInstancedMesh===!0,Ct=k.isBatchedMesh===!0,se=!!S.map,Ne=!!S.matcap,D=!!$,we=!!S.aoMap,Kt=!!S.lightMap,qt=!!S.bumpMap,At=!!S.normalMap,Pe=!!S.displacementMap,Rt=!!S.emissiveMap,Qt=!!S.metalnessMap,Ke=!!S.roughnessMap,Ge=S.anisotropy>0,P=S.clearcoat>0,b=S.dispersion>0,O=S.iridescence>0,Q=S.sheen>0,it=S.transmission>0,j=Ge&&!!S.anisotropyMap,Ut=P&&!!S.clearcoatMap,ct=P&&!!S.clearcoatNormalMap,Lt=P&&!!S.clearcoatRoughnessMap,Pt=O&&!!S.iridescenceMap,rt=O&&!!S.iridescenceThicknessMap,mt=Q&&!!S.sheenColorMap,Vt=Q&&!!S.sheenRoughnessMap,Dt=!!S.specularMap,dt=!!S.specularColorMap,$t=!!S.specularIntensityMap,U=it&&!!S.transmissionMap,ot=it&&!!S.thicknessMap,ht=!!S.gradientMap,wt=!!S.alphaMap,st=S.alphaTest>0,et=!!S.alphaHash,Tt=!!S.extensions;let Zt=xi;S.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Zt=a.toneMapping);const Re={shaderID:lt,shaderType:S.type,shaderName:S.name,vertexShader:he,fragmentShader:Me,defines:S.defines,customVertexShaderID:ce,customFragmentShaderID:tt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Ct,batchingColor:Ct&&k._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&k.instanceColor!==null,instancingMorph:Wt&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:nt===null?a.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ws,alphaToCoverage:!!S.alphaToCoverage,map:se,matcap:Ne,envMap:D,envMapMode:D&&$.mapping,envMapCubeUVHeight:q,aoMap:we,lightMap:Kt,bumpMap:qt,normalMap:At,displacementMap:f&&Pe,emissiveMap:Rt,normalMapObjectSpace:At&&S.normalMapType===au,normalMapTangentSpace:At&&S.normalMapType===Ml,metalnessMap:Qt,roughnessMap:Ke,anisotropy:Ge,anisotropyMap:j,clearcoat:P,clearcoatMap:Ut,clearcoatNormalMap:ct,clearcoatRoughnessMap:Lt,dispersion:b,iridescence:O,iridescenceMap:Pt,iridescenceThicknessMap:rt,sheen:Q,sheenColorMap:mt,sheenRoughnessMap:Vt,specularMap:Dt,specularColorMap:dt,specularIntensityMap:$t,transmission:it,transmissionMap:U,thicknessMap:ot,gradientMap:ht,opaque:S.transparent===!1&&S.blending===Bi&&S.alphaToCoverage===!1,alphaMap:wt,alphaTest:st,alphaHash:et,combine:S.combine,mapUv:se&&x(S.map.channel),aoMapUv:we&&x(S.aoMap.channel),lightMapUv:Kt&&x(S.lightMap.channel),bumpMapUv:qt&&x(S.bumpMap.channel),normalMapUv:At&&x(S.normalMap.channel),displacementMapUv:Pe&&x(S.displacementMap.channel),emissiveMapUv:Rt&&x(S.emissiveMap.channel),metalnessMapUv:Qt&&x(S.metalnessMap.channel),roughnessMapUv:Ke&&x(S.roughnessMap.channel),anisotropyMapUv:j&&x(S.anisotropyMap.channel),clearcoatMapUv:Ut&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ct&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(S.sheenRoughnessMap.channel),specularMapUv:Dt&&x(S.specularMap.channel),specularColorMapUv:dt&&x(S.specularColorMap.channel),specularIntensityMapUv:$t&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:ot&&x(S.thicknessMap.channel),alphaMapUv:wt&&x(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(At||Ge),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(se||wt),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Mt,skinning:k.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:jt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:a.shadowMap.enabled&&L.length>0,shadowMapType:a.shadowMap.type,toneMapping:Zt,decodeVideoTexture:se&&S.map.isVideoTexture===!0&&ue.getTransfer(S.map.colorSpace)===ye,decodeVideoTextureEmissive:Rt&&S.emissiveMap.isVideoTexture===!0&&ue.getTransfer(S.emissiveMap.colorSpace)===ye,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ve,flipSided:S.side===un,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Tt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&S.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function m(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)M.push(L),M.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(_(M,S),y(M,S),M.push(a.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function _(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const M=g[S.type];let L;if(M){const I=On[M];L=Qs.clone(I.uniforms)}else L=S.uniforms;return L}function w(S,M){let L;for(let I=0,k=u.length;I<k;I++){const H=u[I];if(H.cacheKey===M){L=H,++L.usedTimes;break}}return L===void 0&&(L=new pg(a,M,S,s),u.push(L)),L}function E(S){if(--S.usedTimes===0){const M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function A(S){l.remove(S)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:w,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:C}}function _g(){let a=new WeakMap;function t(r){return a.has(r)}function e(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function n(r){a.delete(r)}function i(r,o,l){a.get(r)[o]=l}function s(){a=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function yg(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function ih(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function sh(){const a=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function r(h,f,d,g,x,p){let m=a[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},a[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=x,m.group=p),t++,m}function o(h,f,d,g,x,p){const m=r(h,f,d,g,x,p);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function l(h,f,d,g,x,p){const m=r(h,f,d,g,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function c(h,f){e.length>1&&e.sort(h||yg),n.length>1&&n.sort(f||ih),i.length>1&&i.sort(f||ih)}function u(){for(let h=t,f=a.length;h<f;h++){const d=a[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:u,sort:c}}function Mg(){let a=new WeakMap;function t(n,i){const s=a.get(n);let r;return s===void 0?(r=new sh,a.set(n,[r])):i>=s.length?(r=new sh,s.push(r)):r=s[i],r}function e(){a=new WeakMap}return{get:t,dispose:e}}function wg(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Z};break;case"SpotLight":e={position:new R,direction:new R,color:new Z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Z,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Z,groundColor:new Z};break;case"RectAreaLight":e={color:new Z,position:new R,halfWidth:new R,halfHeight:new R};break}return a[t.id]=e,e}}}function Sg(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}let bg=0;function Tg(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function Eg(a){const t=new wg,e=Sg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const i=new R,s=new xe,r=new xe;function o(c){let u=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,_=0,y=0,v=0,w=0,E=0,A=0;c.sort(Tg);for(let S=0,M=c.length;S<M;S++){const L=c[S],I=L.color,k=L.intensity,H=L.distance,G=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=I.r*k,h+=I.g*k,f+=I.b*k;else if(L.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(L.sh.coefficients[K],k);A++}else if(L.isDirectionalLight){const K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const $=L.shadow,q=e.get(L);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=L.shadow.matrix,_++}n.directional[d]=K,d++}else if(L.isSpotLight){const K=t.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(I).multiplyScalar(k),K.distance=H,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,n.spot[x]=K;const $=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,$.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[x]=$.matrix,L.castShadow){const q=e.get(L);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=G,v++}x++}else if(L.isRectAreaLight){const K=t.get(L);K.color.copy(I).multiplyScalar(k),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),n.rectArea[p]=K,p++}else if(L.isPointLight){const K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){const $=L.shadow,q=e.get(L);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,q.shadowCameraNear=$.camera.near,q.shadowCameraFar=$.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=L.shadow.matrix,y++}n.point[g]=K,g++}else if(L.isHemisphereLight){const K=t.get(L);K.skyColor.copy(L.color).multiplyScalar(k),K.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[m]=K,m++}}p>0&&(a.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==_||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==w||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=_,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=w,C.numLightProbes=A,n.version=bg++)}function l(c,u){let h=0,f=0,d=0,g=0,x=0;const p=u.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){const y=c[m];if(y.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(p),h++}else if(y.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(p),d++}else if(y.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),r.identity(),s.copy(y.matrixWorld),s.premultiply(p),r.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(y.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(p),x++}}}return{setup:o,setupView:l,state:n}}function ah(a){const t=new Eg(a),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function r(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function Ag(a){let t=new WeakMap;function e(i,s=0){const r=t.get(i);let o;return r===void 0?(o=new ah(a),t.set(i,[o])):s>=r.length?(o=new ah(a),r.push(o)):o=r[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Rg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cg=`uniform sampler2D shadow_pass;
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
}`;function Lg(a,t,e){let n=new Tl;const i=new It,s=new It,r=new Te,o=new $u({depthPacking:su}),l=new Ju,c={},u=e.maxTextureSize,h={[_i]:un,[un]:_i,[Ve]:Ve},f=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:Rg,fragmentShader:Cg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new De;g.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new le(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lh;let m=this.type;this.render=function(E,A,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;const S=a.getRenderTarget(),M=a.getActiveCubeFace(),L=a.getActiveMipmapLevel(),I=a.state;I.setBlending(si),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const k=m!==Qn&&this.type===Qn,H=m===Qn&&this.type!==Qn;for(let G=0,K=E.length;G<K;G++){const $=E[G],q=$.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);const lt=q.getFrameExtents();if(i.multiply(lt),s.copy(q.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/lt.x),i.x=s.x*lt.x,q.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/lt.y),i.y=s.y*lt.y,q.mapSize.y=s.y)),q.map===null||k===!0||H===!0){const Et=this.type!==Qn?{minFilter:dn,magFilter:dn}:{};q.map!==null&&q.map.dispose(),q.map=new Cn(i.x,i.y,Et),q.map.texture.name=$.name+".shadowMap",q.camera.updateProjectionMatrix()}a.setRenderTarget(q.map),a.clear();const ft=q.getViewportCount();for(let Et=0;Et<ft;Et++){const jt=q.getViewport(Et);r.set(s.x*jt.x,s.y*jt.y,s.x*jt.z,s.y*jt.w),I.viewport(r),q.updateMatrices($,Et),n=q.getFrustum(),v(A,C,q.camera,$,this.type)}q.isPointLightShadow!==!0&&this.type===Qn&&_(q,C),q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,a.setRenderTarget(S,M,L)};function _(E,A){const C=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Cn(i.x,i.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,a.setRenderTarget(E.mapPass),a.clear(),a.renderBufferDirect(A,null,C,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,a.setRenderTarget(E.map),a.clear(),a.renderBufferDirect(A,null,C,d,x,null)}function y(E,A,C,S){let M=null;const L=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)M=L;else if(M=C.isPointLight===!0?l:o,a.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const I=M.uuid,k=A.uuid;let H=c[I];H===void 0&&(H={},c[I]=H);let G=H[k];G===void 0&&(G=M.clone(),H[k]=G,A.addEventListener("dispose",w)),M=G}if(M.visible=A.visible,M.wireframe=A.wireframe,S===Qn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:h[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const I=a.properties.get(M);I.light=C}return M}function v(E,A,C,S,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Qn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const k=t.update(E),H=E.material;if(Array.isArray(H)){const G=k.groups;for(let K=0,$=G.length;K<$;K++){const q=G[K],lt=H[q.materialIndex];if(lt&&lt.visible){const ft=y(E,lt,S,M);E.onBeforeShadow(a,E,A,C,k,ft,q),a.renderBufferDirect(C,null,k,ft,E,q),E.onAfterShadow(a,E,A,C,k,ft,q)}}}else if(H.visible){const G=y(E,H,S,M);E.onBeforeShadow(a,E,A,C,k,G,null),a.renderBufferDirect(C,null,k,G,E,null),E.onAfterShadow(a,E,A,C,k,G,null)}}const I=E.children;for(let k=0,H=I.length;k<H;k++)v(I[k],A,C,S,M)}function w(E){E.target.removeEventListener("dispose",w);for(const C in c){const S=c[C],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const Pg={[lo]:co,[ho]:po,[uo]:mo,[_s]:fo,[co]:lo,[po]:ho,[mo]:uo,[fo]:_s};function Dg(a,t){function e(){let U=!1;const ot=new Te;let ht=null;const wt=new Te(0,0,0,0);return{setMask:function(st){ht!==st&&!U&&(a.colorMask(st,st,st,st),ht=st)},setLocked:function(st){U=st},setClear:function(st,et,Tt,Zt,Re){Re===!0&&(st*=Zt,et*=Zt,Tt*=Zt),ot.set(st,et,Tt,Zt),wt.equals(ot)===!1&&(a.clearColor(st,et,Tt,Zt),wt.copy(ot))},reset:function(){U=!1,ht=null,wt.set(-1,0,0,0)}}}function n(){let U=!1,ot=!1,ht=null,wt=null,st=null;return{setReversed:function(et){if(ot!==et){const Tt=t.get("EXT_clip_control");et?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),ot=et;const Zt=st;st=null,this.setClear(Zt)}},getReversed:function(){return ot},setTest:function(et){et?nt(a.DEPTH_TEST):Mt(a.DEPTH_TEST)},setMask:function(et){ht!==et&&!U&&(a.depthMask(et),ht=et)},setFunc:function(et){if(ot&&(et=Pg[et]),wt!==et){switch(et){case lo:a.depthFunc(a.NEVER);break;case co:a.depthFunc(a.ALWAYS);break;case ho:a.depthFunc(a.LESS);break;case _s:a.depthFunc(a.LEQUAL);break;case uo:a.depthFunc(a.EQUAL);break;case fo:a.depthFunc(a.GEQUAL);break;case po:a.depthFunc(a.GREATER);break;case mo:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}wt=et}},setLocked:function(et){U=et},setClear:function(et){st!==et&&(ot&&(et=1-et),a.clearDepth(et),st=et)},reset:function(){U=!1,ht=null,wt=null,st=null,ot=!1}}}function i(){let U=!1,ot=null,ht=null,wt=null,st=null,et=null,Tt=null,Zt=null,Re=null;return{setTest:function(ve){U||(ve?nt(a.STENCIL_TEST):Mt(a.STENCIL_TEST))},setMask:function(ve){ot!==ve&&!U&&(a.stencilMask(ve),ot=ve)},setFunc:function(ve,Yn,zn){(ht!==ve||wt!==Yn||st!==zn)&&(a.stencilFunc(ve,Yn,zn),ht=ve,wt=Yn,st=zn)},setOp:function(ve,Yn,zn){(et!==ve||Tt!==Yn||Zt!==zn)&&(a.stencilOp(ve,Yn,zn),et=ve,Tt=Yn,Zt=zn)},setLocked:function(ve){U=ve},setClear:function(ve){Re!==ve&&(a.clearStencil(ve),Re=ve)},reset:function(){U=!1,ot=null,ht=null,wt=null,st=null,et=null,Tt=null,Zt=null,Re=null}}}const s=new e,r=new n,o=new i,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,_=null,y=null,v=null,w=null,E=null,A=new Z(0,0,0),C=0,S=!1,M=null,L=null,I=null,k=null,H=null;const G=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,$=0;const q=a.getParameter(a.VERSION);q.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(q)[1]),K=$>=1):q.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),K=$>=2);let lt=null,ft={};const Et=a.getParameter(a.SCISSOR_BOX),jt=a.getParameter(a.VIEWPORT),he=new Te().fromArray(Et),Me=new Te().fromArray(jt);function ce(U,ot,ht,wt){const st=new Uint8Array(4),et=a.createTexture();a.bindTexture(U,et),a.texParameteri(U,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(U,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Tt=0;Tt<ht;Tt++)U===a.TEXTURE_3D||U===a.TEXTURE_2D_ARRAY?a.texImage3D(ot,0,a.RGBA,1,1,wt,0,a.RGBA,a.UNSIGNED_BYTE,st):a.texImage2D(ot+Tt,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,st);return et}const tt={};tt[a.TEXTURE_2D]=ce(a.TEXTURE_2D,a.TEXTURE_2D,1),tt[a.TEXTURE_CUBE_MAP]=ce(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[a.TEXTURE_2D_ARRAY]=ce(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),tt[a.TEXTURE_3D]=ce(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),nt(a.DEPTH_TEST),r.setFunc(_s),qt(!1),At(Kl),nt(a.CULL_FACE),we(si);function nt(U){u[U]!==!0&&(a.enable(U),u[U]=!0)}function Mt(U){u[U]!==!1&&(a.disable(U),u[U]=!1)}function Wt(U,ot){return h[U]!==ot?(a.bindFramebuffer(U,ot),h[U]=ot,U===a.DRAW_FRAMEBUFFER&&(h[a.FRAMEBUFFER]=ot),U===a.FRAMEBUFFER&&(h[a.DRAW_FRAMEBUFFER]=ot),!0):!1}function Ct(U,ot){let ht=d,wt=!1;if(U){ht=f.get(ot),ht===void 0&&(ht=[],f.set(ot,ht));const st=U.textures;if(ht.length!==st.length||ht[0]!==a.COLOR_ATTACHMENT0){for(let et=0,Tt=st.length;et<Tt;et++)ht[et]=a.COLOR_ATTACHMENT0+et;ht.length=st.length,wt=!0}}else ht[0]!==a.BACK&&(ht[0]=a.BACK,wt=!0);wt&&a.drawBuffers(ht)}function se(U){return g!==U?(a.useProgram(U),g=U,!0):!1}const Ne={[Ii]:a.FUNC_ADD,[F0]:a.FUNC_SUBTRACT,[z0]:a.FUNC_REVERSE_SUBTRACT};Ne[O0]=a.MIN,Ne[B0]=a.MAX;const D={[G0]:a.ZERO,[H0]:a.ONE,[V0]:a.SRC_COLOR,[ro]:a.SRC_ALPHA,[Z0]:a.SRC_ALPHA_SATURATE,[Y0]:a.DST_COLOR,[q0]:a.DST_ALPHA,[W0]:a.ONE_MINUS_SRC_COLOR,[oo]:a.ONE_MINUS_SRC_ALPHA,[K0]:a.ONE_MINUS_DST_COLOR,[X0]:a.ONE_MINUS_DST_ALPHA,[j0]:a.CONSTANT_COLOR,[$0]:a.ONE_MINUS_CONSTANT_COLOR,[J0]:a.CONSTANT_ALPHA,[Q0]:a.ONE_MINUS_CONSTANT_ALPHA};function we(U,ot,ht,wt,st,et,Tt,Zt,Re,ve){if(U===si){x===!0&&(Mt(a.BLEND),x=!1);return}if(x===!1&&(nt(a.BLEND),x=!0),U!==N0){if(U!==p||ve!==S){if((m!==Ii||v!==Ii)&&(a.blendEquation(a.FUNC_ADD),m=Ii,v=Ii),ve)switch(U){case Bi:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case $e:a.blendFunc(a.ONE,a.ONE);break;case Zl:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case jl:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Bi:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case $e:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case Zl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,y=null,w=null,E=null,A.set(0,0,0),C=0,p=U,S=ve}return}st=st||ot,et=et||ht,Tt=Tt||wt,(ot!==m||st!==v)&&(a.blendEquationSeparate(Ne[ot],Ne[st]),m=ot,v=st),(ht!==_||wt!==y||et!==w||Tt!==E)&&(a.blendFuncSeparate(D[ht],D[wt],D[et],D[Tt]),_=ht,y=wt,w=et,E=Tt),(Zt.equals(A)===!1||Re!==C)&&(a.blendColor(Zt.r,Zt.g,Zt.b,Re),A.copy(Zt),C=Re),p=U,S=!1}function Kt(U,ot){U.side===Ve?Mt(a.CULL_FACE):nt(a.CULL_FACE);let ht=U.side===un;ot&&(ht=!ht),qt(ht),U.blending===Bi&&U.transparent===!1?we(si):we(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),s.setMask(U.colorWrite);const wt=U.stencilWrite;o.setTest(wt),wt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Rt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?nt(a.SAMPLE_ALPHA_TO_COVERAGE):Mt(a.SAMPLE_ALPHA_TO_COVERAGE)}function qt(U){M!==U&&(U?a.frontFace(a.CW):a.frontFace(a.CCW),M=U)}function At(U){U!==U0?(nt(a.CULL_FACE),U!==L&&(U===Kl?a.cullFace(a.BACK):U===k0?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Mt(a.CULL_FACE),L=U}function Pe(U){U!==I&&(K&&a.lineWidth(U),I=U)}function Rt(U,ot,ht){U?(nt(a.POLYGON_OFFSET_FILL),(k!==ot||H!==ht)&&(a.polygonOffset(ot,ht),k=ot,H=ht)):Mt(a.POLYGON_OFFSET_FILL)}function Qt(U){U?nt(a.SCISSOR_TEST):Mt(a.SCISSOR_TEST)}function Ke(U){U===void 0&&(U=a.TEXTURE0+G-1),lt!==U&&(a.activeTexture(U),lt=U)}function Ge(U,ot,ht){ht===void 0&&(lt===null?ht=a.TEXTURE0+G-1:ht=lt);let wt=ft[ht];wt===void 0&&(wt={type:void 0,texture:void 0},ft[ht]=wt),(wt.type!==U||wt.texture!==ot)&&(lt!==ht&&(a.activeTexture(ht),lt=ht),a.bindTexture(U,ot||tt[U]),wt.type=U,wt.texture=ot)}function P(){const U=ft[lt];U!==void 0&&U.type!==void 0&&(a.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function b(){try{a.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function O(){try{a.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{a.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{a.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{a.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(){try{a.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{a.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{a.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{a.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{a.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(U){he.equals(U)===!1&&(a.scissor(U.x,U.y,U.z,U.w),he.copy(U))}function Vt(U){Me.equals(U)===!1&&(a.viewport(U.x,U.y,U.z,U.w),Me.copy(U))}function Dt(U,ot){let ht=c.get(ot);ht===void 0&&(ht=new WeakMap,c.set(ot,ht));let wt=ht.get(U);wt===void 0&&(wt=a.getUniformBlockIndex(ot,U.name),ht.set(U,wt))}function dt(U,ot){const wt=c.get(ot).get(U);l.get(ot)!==wt&&(a.uniformBlockBinding(ot,wt,U.__bindingPointIndex),l.set(ot,wt))}function $t(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),u={},lt=null,ft={},h={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,_=null,y=null,v=null,w=null,E=null,A=new Z(0,0,0),C=0,S=!1,M=null,L=null,I=null,k=null,H=null,he.set(0,0,a.canvas.width,a.canvas.height),Me.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:nt,disable:Mt,bindFramebuffer:Wt,drawBuffers:Ct,useProgram:se,setBlending:we,setMaterial:Kt,setFlipSided:qt,setCullFace:At,setLineWidth:Pe,setPolygonOffset:Rt,setScissorTest:Qt,activeTexture:Ke,bindTexture:Ge,unbindTexture:P,compressedTexImage2D:b,compressedTexImage3D:O,texImage2D:Pt,texImage3D:rt,updateUBOMapping:Dt,uniformBlockBinding:dt,texStorage2D:ct,texStorage3D:Lt,texSubImage2D:Q,texSubImage3D:it,compressedTexSubImage2D:j,compressedTexSubImage3D:Ut,scissor:mt,viewport:Vt,reset:$t}}function Ig(a,t,e,n,i,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return d?new OffscreenCanvas(P,b):Ja("canvas")}function x(P,b,O){let Q=1;const it=Ge(P);if((it.width>O||it.height>O)&&(Q=O/Math.max(it.width,it.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const j=Math.floor(Q*it.width),Ut=Math.floor(Q*it.height);h===void 0&&(h=g(j,Ut));const ct=b?g(j,Ut):h;return ct.width=j,ct.height=Ut,ct.getContext("2d").drawImage(P,0,0,j,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+j+"x"+Ut+")."),ct}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function p(P){return P.generateMipmaps}function m(P){a.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?a.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function y(P,b,O,Q,it=!1){if(P!==null){if(a[P]!==void 0)return a[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=b;if(b===a.RED&&(O===a.FLOAT&&(j=a.R32F),O===a.HALF_FLOAT&&(j=a.R16F),O===a.UNSIGNED_BYTE&&(j=a.R8)),b===a.RED_INTEGER&&(O===a.UNSIGNED_BYTE&&(j=a.R8UI),O===a.UNSIGNED_SHORT&&(j=a.R16UI),O===a.UNSIGNED_INT&&(j=a.R32UI),O===a.BYTE&&(j=a.R8I),O===a.SHORT&&(j=a.R16I),O===a.INT&&(j=a.R32I)),b===a.RG&&(O===a.FLOAT&&(j=a.RG32F),O===a.HALF_FLOAT&&(j=a.RG16F),O===a.UNSIGNED_BYTE&&(j=a.RG8)),b===a.RG_INTEGER&&(O===a.UNSIGNED_BYTE&&(j=a.RG8UI),O===a.UNSIGNED_SHORT&&(j=a.RG16UI),O===a.UNSIGNED_INT&&(j=a.RG32UI),O===a.BYTE&&(j=a.RG8I),O===a.SHORT&&(j=a.RG16I),O===a.INT&&(j=a.RG32I)),b===a.RGB_INTEGER&&(O===a.UNSIGNED_BYTE&&(j=a.RGB8UI),O===a.UNSIGNED_SHORT&&(j=a.RGB16UI),O===a.UNSIGNED_INT&&(j=a.RGB32UI),O===a.BYTE&&(j=a.RGB8I),O===a.SHORT&&(j=a.RGB16I),O===a.INT&&(j=a.RGB32I)),b===a.RGBA_INTEGER&&(O===a.UNSIGNED_BYTE&&(j=a.RGBA8UI),O===a.UNSIGNED_SHORT&&(j=a.RGBA16UI),O===a.UNSIGNED_INT&&(j=a.RGBA32UI),O===a.BYTE&&(j=a.RGBA8I),O===a.SHORT&&(j=a.RGBA16I),O===a.INT&&(j=a.RGBA32I)),b===a.RGB&&(O===a.UNSIGNED_INT_5_9_9_9_REV&&(j=a.RGB9_E5),O===a.UNSIGNED_INT_10F_11F_11F_REV&&(j=a.R11F_G11F_B10F)),b===a.RGBA){const Ut=it?ja:ue.getTransfer(Q);O===a.FLOAT&&(j=a.RGBA32F),O===a.HALF_FLOAT&&(j=a.RGBA16F),O===a.UNSIGNED_BYTE&&(j=Ut===ye?a.SRGB8_ALPHA8:a.RGBA8),O===a.UNSIGNED_SHORT_4_4_4_4&&(j=a.RGBA4),O===a.UNSIGNED_SHORT_5_5_5_1&&(j=a.RGB5_A1)}return(j===a.R16F||j===a.R32F||j===a.RG16F||j===a.RG32F||j===a.RGBA16F||j===a.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(P,b){let O;return P?b===null||b===Hi||b===Zs?O=a.DEPTH24_STENCIL8:b===Hn?O=a.DEPTH32F_STENCIL8:b===Ks&&(O=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Hi||b===Zs?O=a.DEPTH_COMPONENT24:b===Hn?O=a.DEPTH_COMPONENT32F:b===Ks&&(O=a.DEPTH_COMPONENT16),O}function w(P,b){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==dn&&P.minFilter!==Gn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function E(P){const b=P.target;b.removeEventListener("dispose",E),C(b),b.isVideoTexture&&u.delete(b)}function A(P){const b=P.target;b.removeEventListener("dispose",A),M(b)}function C(P){const b=n.get(P);if(b.__webglInit===void 0)return;const O=P.source,Q=f.get(O);if(Q){const it=Q[b.__cacheKey];it.usedTimes--,it.usedTimes===0&&S(P),Object.keys(Q).length===0&&f.delete(O)}n.remove(P)}function S(P){const b=n.get(P);a.deleteTexture(b.__webglTexture);const O=P.source,Q=f.get(O);delete Q[b.__cacheKey],r.memory.textures--}function M(P){const b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let it=0;it<b.__webglFramebuffer[Q].length;it++)a.deleteFramebuffer(b.__webglFramebuffer[Q][it]);else a.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&a.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)a.deleteFramebuffer(b.__webglFramebuffer[Q]);else a.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&a.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&a.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&a.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&a.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const O=P.textures;for(let Q=0,it=O.length;Q<it;Q++){const j=n.get(O[Q]);j.__webglTexture&&(a.deleteTexture(j.__webglTexture),r.memory.textures--),n.remove(O[Q])}n.remove(P)}let L=0;function I(){L=0}function k(){const P=L;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),L+=1,P}function H(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function G(P,b){const O=n.get(P);if(P.isVideoTexture&&Qt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&O.__version!==P.version){const Q=P.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(O,P,b);return}}else P.isExternalTexture&&(O.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(a.TEXTURE_2D,O.__webglTexture,a.TEXTURE0+b)}function K(P,b){const O=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&O.__version!==P.version){tt(O,P,b);return}e.bindTexture(a.TEXTURE_2D_ARRAY,O.__webglTexture,a.TEXTURE0+b)}function $(P,b){const O=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&O.__version!==P.version){tt(O,P,b);return}e.bindTexture(a.TEXTURE_3D,O.__webglTexture,a.TEXTURE0+b)}function q(P,b){const O=n.get(P);if(P.version>0&&O.__version!==P.version){nt(O,P,b);return}e.bindTexture(a.TEXTURE_CUBE_MAP,O.__webglTexture,a.TEXTURE0+b)}const lt={[vo]:a.REPEAT,[Fi]:a.CLAMP_TO_EDGE,[_o]:a.MIRRORED_REPEAT},ft={[dn]:a.NEAREST,[nu]:a.NEAREST_MIPMAP_NEAREST,[oa]:a.NEAREST_MIPMAP_LINEAR,[Gn]:a.LINEAR,[gr]:a.LINEAR_MIPMAP_NEAREST,[zi]:a.LINEAR_MIPMAP_LINEAR},Et={[ru]:a.NEVER,[du]:a.ALWAYS,[ou]:a.LESS,[Xh]:a.LEQUAL,[lu]:a.EQUAL,[uu]:a.GEQUAL,[cu]:a.GREATER,[hu]:a.NOTEQUAL};function jt(P,b){if(b.type===Hn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Gn||b.magFilter===gr||b.magFilter===oa||b.magFilter===zi||b.minFilter===Gn||b.minFilter===gr||b.minFilter===oa||b.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(P,a.TEXTURE_WRAP_S,lt[b.wrapS]),a.texParameteri(P,a.TEXTURE_WRAP_T,lt[b.wrapT]),(P===a.TEXTURE_3D||P===a.TEXTURE_2D_ARRAY)&&a.texParameteri(P,a.TEXTURE_WRAP_R,lt[b.wrapR]),a.texParameteri(P,a.TEXTURE_MAG_FILTER,ft[b.magFilter]),a.texParameteri(P,a.TEXTURE_MIN_FILTER,ft[b.minFilter]),b.compareFunction&&(a.texParameteri(P,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(P,a.TEXTURE_COMPARE_FUNC,Et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===dn||b.minFilter!==oa&&b.minFilter!==zi||b.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");a.texParameterf(P,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function he(P,b){let O=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",E));const Q=b.source;let it=f.get(Q);it===void 0&&(it={},f.set(Q,it));const j=H(b);if(j!==P.__cacheKey){it[j]===void 0&&(it[j]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,O=!0),it[j].usedTimes++;const Ut=it[P.__cacheKey];Ut!==void 0&&(it[P.__cacheKey].usedTimes--,Ut.usedTimes===0&&S(b)),P.__cacheKey=j,P.__webglTexture=it[j].texture}return O}function Me(P,b,O){return Math.floor(Math.floor(P/O)/b)}function ce(P,b,O,Q){const j=P.updateRanges;if(j.length===0)e.texSubImage2D(a.TEXTURE_2D,0,0,0,b.width,b.height,O,Q,b.data);else{j.sort((rt,mt)=>rt.start-mt.start);let Ut=0;for(let rt=1;rt<j.length;rt++){const mt=j[Ut],Vt=j[rt],Dt=mt.start+mt.count,dt=Me(Vt.start,b.width,4),$t=Me(mt.start,b.width,4);Vt.start<=Dt+1&&dt===$t&&Me(Vt.start+Vt.count-1,b.width,4)===dt?mt.count=Math.max(mt.count,Vt.start+Vt.count-mt.start):(++Ut,j[Ut]=Vt)}j.length=Ut+1;const ct=a.getParameter(a.UNPACK_ROW_LENGTH),Lt=a.getParameter(a.UNPACK_SKIP_PIXELS),Pt=a.getParameter(a.UNPACK_SKIP_ROWS);a.pixelStorei(a.UNPACK_ROW_LENGTH,b.width);for(let rt=0,mt=j.length;rt<mt;rt++){const Vt=j[rt],Dt=Math.floor(Vt.start/4),dt=Math.ceil(Vt.count/4),$t=Dt%b.width,U=Math.floor(Dt/b.width),ot=dt,ht=1;a.pixelStorei(a.UNPACK_SKIP_PIXELS,$t),a.pixelStorei(a.UNPACK_SKIP_ROWS,U),e.texSubImage2D(a.TEXTURE_2D,0,$t,U,ot,ht,O,Q,b.data)}P.clearUpdateRanges(),a.pixelStorei(a.UNPACK_ROW_LENGTH,ct),a.pixelStorei(a.UNPACK_SKIP_PIXELS,Lt),a.pixelStorei(a.UNPACK_SKIP_ROWS,Pt)}}function tt(P,b,O){let Q=a.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Q=a.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Q=a.TEXTURE_3D);const it=he(P,b),j=b.source;e.bindTexture(Q,P.__webglTexture,a.TEXTURE0+O);const Ut=n.get(j);if(j.version!==Ut.__version||it===!0){e.activeTexture(a.TEXTURE0+O);const ct=ue.getPrimaries(ue.workingColorSpace),Lt=b.colorSpace===mi?null:ue.getPrimaries(b.colorSpace),Pt=b.colorSpace===mi||ct===Lt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,b.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,b.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let rt=x(b.image,!1,i.maxTextureSize);rt=Ke(b,rt);const mt=s.convert(b.format,b.colorSpace),Vt=s.convert(b.type);let Dt=y(b.internalFormat,mt,Vt,b.colorSpace,b.isVideoTexture);jt(Q,b);let dt;const $t=b.mipmaps,U=b.isVideoTexture!==!0,ot=Ut.__version===void 0||it===!0,ht=j.dataReady,wt=w(b,rt);if(b.isDepthTexture)Dt=v(b.format===$s,b.type),ot&&(U?e.texStorage2D(a.TEXTURE_2D,1,Dt,rt.width,rt.height):e.texImage2D(a.TEXTURE_2D,0,Dt,rt.width,rt.height,0,mt,Vt,null));else if(b.isDataTexture)if($t.length>0){U&&ot&&e.texStorage2D(a.TEXTURE_2D,wt,Dt,$t[0].width,$t[0].height);for(let st=0,et=$t.length;st<et;st++)dt=$t[st],U?ht&&e.texSubImage2D(a.TEXTURE_2D,st,0,0,dt.width,dt.height,mt,Vt,dt.data):e.texImage2D(a.TEXTURE_2D,st,Dt,dt.width,dt.height,0,mt,Vt,dt.data);b.generateMipmaps=!1}else U?(ot&&e.texStorage2D(a.TEXTURE_2D,wt,Dt,rt.width,rt.height),ht&&ce(b,rt,mt,Vt)):e.texImage2D(a.TEXTURE_2D,0,Dt,rt.width,rt.height,0,mt,Vt,rt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){U&&ot&&e.texStorage3D(a.TEXTURE_2D_ARRAY,wt,Dt,$t[0].width,$t[0].height,rt.depth);for(let st=0,et=$t.length;st<et;st++)if(dt=$t[st],b.format!==Fn)if(mt!==null)if(U){if(ht)if(b.layerUpdates.size>0){const Tt=kc(dt.width,dt.height,b.format,b.type);for(const Zt of b.layerUpdates){const Re=dt.data.subarray(Zt*Tt/dt.data.BYTES_PER_ELEMENT,(Zt+1)*Tt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,st,0,0,Zt,dt.width,dt.height,1,mt,Re)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,st,0,0,0,dt.width,dt.height,rt.depth,mt,dt.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,st,Dt,dt.width,dt.height,rt.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ht&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,st,0,0,0,dt.width,dt.height,rt.depth,mt,Vt,dt.data):e.texImage3D(a.TEXTURE_2D_ARRAY,st,Dt,dt.width,dt.height,rt.depth,0,mt,Vt,dt.data)}else{U&&ot&&e.texStorage2D(a.TEXTURE_2D,wt,Dt,$t[0].width,$t[0].height);for(let st=0,et=$t.length;st<et;st++)dt=$t[st],b.format!==Fn?mt!==null?U?ht&&e.compressedTexSubImage2D(a.TEXTURE_2D,st,0,0,dt.width,dt.height,mt,dt.data):e.compressedTexImage2D(a.TEXTURE_2D,st,Dt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ht&&e.texSubImage2D(a.TEXTURE_2D,st,0,0,dt.width,dt.height,mt,Vt,dt.data):e.texImage2D(a.TEXTURE_2D,st,Dt,dt.width,dt.height,0,mt,Vt,dt.data)}else if(b.isDataArrayTexture)if(U){if(ot&&e.texStorage3D(a.TEXTURE_2D_ARRAY,wt,Dt,rt.width,rt.height,rt.depth),ht)if(b.layerUpdates.size>0){const st=kc(rt.width,rt.height,b.format,b.type);for(const et of b.layerUpdates){const Tt=rt.data.subarray(et*st/rt.data.BYTES_PER_ELEMENT,(et+1)*st/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,et,rt.width,rt.height,1,mt,Vt,Tt)}b.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,mt,Vt,rt.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,Dt,rt.width,rt.height,rt.depth,0,mt,Vt,rt.data);else if(b.isData3DTexture)U?(ot&&e.texStorage3D(a.TEXTURE_3D,wt,Dt,rt.width,rt.height,rt.depth),ht&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,mt,Vt,rt.data)):e.texImage3D(a.TEXTURE_3D,0,Dt,rt.width,rt.height,rt.depth,0,mt,Vt,rt.data);else if(b.isFramebufferTexture){if(ot)if(U)e.texStorage2D(a.TEXTURE_2D,wt,Dt,rt.width,rt.height);else{let st=rt.width,et=rt.height;for(let Tt=0;Tt<wt;Tt++)e.texImage2D(a.TEXTURE_2D,Tt,Dt,st,et,0,mt,Vt,null),st>>=1,et>>=1}}else if($t.length>0){if(U&&ot){const st=Ge($t[0]);e.texStorage2D(a.TEXTURE_2D,wt,Dt,st.width,st.height)}for(let st=0,et=$t.length;st<et;st++)dt=$t[st],U?ht&&e.texSubImage2D(a.TEXTURE_2D,st,0,0,mt,Vt,dt):e.texImage2D(a.TEXTURE_2D,st,Dt,mt,Vt,dt);b.generateMipmaps=!1}else if(U){if(ot){const st=Ge(rt);e.texStorage2D(a.TEXTURE_2D,wt,Dt,st.width,st.height)}ht&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,mt,Vt,rt)}else e.texImage2D(a.TEXTURE_2D,0,Dt,mt,Vt,rt);p(b)&&m(Q),Ut.__version=j.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function nt(P,b,O){if(b.image.length!==6)return;const Q=he(P,b),it=b.source;e.bindTexture(a.TEXTURE_CUBE_MAP,P.__webglTexture,a.TEXTURE0+O);const j=n.get(it);if(it.version!==j.__version||Q===!0){e.activeTexture(a.TEXTURE0+O);const Ut=ue.getPrimaries(ue.workingColorSpace),ct=b.colorSpace===mi?null:ue.getPrimaries(b.colorSpace),Lt=b.colorSpace===mi||Ut===ct?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,b.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,b.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);const Pt=b.isCompressedTexture||b.image[0].isCompressedTexture,rt=b.image[0]&&b.image[0].isDataTexture,mt=[];for(let et=0;et<6;et++)!Pt&&!rt?mt[et]=x(b.image[et],!0,i.maxCubemapSize):mt[et]=rt?b.image[et].image:b.image[et],mt[et]=Ke(b,mt[et]);const Vt=mt[0],Dt=s.convert(b.format,b.colorSpace),dt=s.convert(b.type),$t=y(b.internalFormat,Dt,dt,b.colorSpace),U=b.isVideoTexture!==!0,ot=j.__version===void 0||Q===!0,ht=it.dataReady;let wt=w(b,Vt);jt(a.TEXTURE_CUBE_MAP,b);let st;if(Pt){U&&ot&&e.texStorage2D(a.TEXTURE_CUBE_MAP,wt,$t,Vt.width,Vt.height);for(let et=0;et<6;et++){st=mt[et].mipmaps;for(let Tt=0;Tt<st.length;Tt++){const Zt=st[Tt];b.format!==Fn?Dt!==null?U?ht&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt,0,0,Zt.width,Zt.height,Dt,Zt.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt,$t,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ht&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt,0,0,Zt.width,Zt.height,Dt,dt,Zt.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt,$t,Zt.width,Zt.height,0,Dt,dt,Zt.data)}}}else{if(st=b.mipmaps,U&&ot){st.length>0&&wt++;const et=Ge(mt[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,wt,$t,et.width,et.height)}for(let et=0;et<6;et++)if(rt){U?ht&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,mt[et].width,mt[et].height,Dt,dt,mt[et].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,$t,mt[et].width,mt[et].height,0,Dt,dt,mt[et].data);for(let Tt=0;Tt<st.length;Tt++){const Re=st[Tt].image[et].image;U?ht&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt+1,0,0,Re.width,Re.height,Dt,dt,Re.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt+1,$t,Re.width,Re.height,0,Dt,dt,Re.data)}}else{U?ht&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Dt,dt,mt[et]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,$t,Dt,dt,mt[et]);for(let Tt=0;Tt<st.length;Tt++){const Zt=st[Tt];U?ht&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt+1,0,0,Dt,dt,Zt.image[et]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt+1,$t,Dt,dt,Zt.image[et])}}}p(b)&&m(a.TEXTURE_CUBE_MAP),j.__version=it.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Mt(P,b,O,Q,it,j){const Ut=s.convert(O.format,O.colorSpace),ct=s.convert(O.type),Lt=y(O.internalFormat,Ut,ct,O.colorSpace),Pt=n.get(b),rt=n.get(O);if(rt.__renderTarget=b,!Pt.__hasExternalTextures){const mt=Math.max(1,b.width>>j),Vt=Math.max(1,b.height>>j);it===a.TEXTURE_3D||it===a.TEXTURE_2D_ARRAY?e.texImage3D(it,j,Lt,mt,Vt,b.depth,0,Ut,ct,null):e.texImage2D(it,j,Lt,mt,Vt,0,Ut,ct,null)}e.bindFramebuffer(a.FRAMEBUFFER,P),Rt(b)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Q,it,rt.__webglTexture,0,Pe(b)):(it===a.TEXTURE_2D||it>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,Q,it,rt.__webglTexture,j),e.bindFramebuffer(a.FRAMEBUFFER,null)}function Wt(P,b,O){if(a.bindRenderbuffer(a.RENDERBUFFER,P),b.depthBuffer){const Q=b.depthTexture,it=Q&&Q.isDepthTexture?Q.type:null,j=v(b.stencilBuffer,it),Ut=b.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ct=Pe(b);Rt(b)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,ct,j,b.width,b.height):O?a.renderbufferStorageMultisample(a.RENDERBUFFER,ct,j,b.width,b.height):a.renderbufferStorage(a.RENDERBUFFER,j,b.width,b.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Ut,a.RENDERBUFFER,P)}else{const Q=b.textures;for(let it=0;it<Q.length;it++){const j=Q[it],Ut=s.convert(j.format,j.colorSpace),ct=s.convert(j.type),Lt=y(j.internalFormat,Ut,ct,j.colorSpace),Pt=Pe(b);O&&Rt(b)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,Pt,Lt,b.width,b.height):Rt(b)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Pt,Lt,b.width,b.height):a.renderbufferStorage(a.RENDERBUFFER,Lt,b.width,b.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Ct(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(a.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(b.depthTexture);Q.__renderTarget=b,(!Q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G(b.depthTexture,0);const it=Q.__webglTexture,j=Pe(b);if(b.depthTexture.format===js)Rt(b)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,it,0,j):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,it,0);else if(b.depthTexture.format===$s)Rt(b)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,it,0,j):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function se(P){const b=n.get(P),O=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const Q=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Q){const it=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Q.removeEventListener("dispose",it)};Q.addEventListener("dispose",it),b.__depthDisposeCallback=it}b.__boundDepthTexture=Q}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const Q=P.texture.mipmaps;Q&&Q.length>0?Ct(b.__webglFramebuffer[0],P):Ct(b.__webglFramebuffer,P)}else if(O){b.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer[Q]),b.__webglDepthbuffer[Q]===void 0)b.__webglDepthbuffer[Q]=a.createRenderbuffer(),Wt(b.__webglDepthbuffer[Q],P,!1);else{const it=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[Q];a.bindRenderbuffer(a.RENDERBUFFER,j),a.framebufferRenderbuffer(a.FRAMEBUFFER,it,a.RENDERBUFFER,j)}}else{const Q=P.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=a.createRenderbuffer(),Wt(b.__webglDepthbuffer,P,!1);else{const it=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,j),a.framebufferRenderbuffer(a.FRAMEBUFFER,it,a.RENDERBUFFER,j)}}e.bindFramebuffer(a.FRAMEBUFFER,null)}function Ne(P,b,O){const Q=n.get(P);b!==void 0&&Mt(Q.__webglFramebuffer,P,P.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),O!==void 0&&se(P)}function D(P){const b=P.texture,O=n.get(P),Q=n.get(b);P.addEventListener("dispose",A);const it=P.textures,j=P.isWebGLCubeRenderTarget===!0,Ut=it.length>1;if(Ut||(Q.__webglTexture===void 0&&(Q.__webglTexture=a.createTexture()),Q.__version=b.version,r.memory.textures++),j){O.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[ct]=[];for(let Lt=0;Lt<b.mipmaps.length;Lt++)O.__webglFramebuffer[ct][Lt]=a.createFramebuffer()}else O.__webglFramebuffer[ct]=a.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let ct=0;ct<b.mipmaps.length;ct++)O.__webglFramebuffer[ct]=a.createFramebuffer()}else O.__webglFramebuffer=a.createFramebuffer();if(Ut)for(let ct=0,Lt=it.length;ct<Lt;ct++){const Pt=n.get(it[ct]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=a.createTexture(),r.memory.textures++)}if(P.samples>0&&Rt(P)===!1){O.__webglMultisampledFramebuffer=a.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ct=0;ct<it.length;ct++){const Lt=it[ct];O.__webglColorRenderbuffer[ct]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,O.__webglColorRenderbuffer[ct]);const Pt=s.convert(Lt.format,Lt.colorSpace),rt=s.convert(Lt.type),mt=y(Lt.internalFormat,Pt,rt,Lt.colorSpace,P.isXRRenderTarget===!0),Vt=Pe(P);a.renderbufferStorageMultisample(a.RENDERBUFFER,Vt,mt,P.width,P.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ct,a.RENDERBUFFER,O.__webglColorRenderbuffer[ct])}a.bindRenderbuffer(a.RENDERBUFFER,null),P.depthBuffer&&(O.__webglDepthRenderbuffer=a.createRenderbuffer(),Wt(O.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(j){e.bindTexture(a.TEXTURE_CUBE_MAP,Q.__webglTexture),jt(a.TEXTURE_CUBE_MAP,b);for(let ct=0;ct<6;ct++)if(b.mipmaps&&b.mipmaps.length>0)for(let Lt=0;Lt<b.mipmaps.length;Lt++)Mt(O.__webglFramebuffer[ct][Lt],P,b,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt);else Mt(O.__webglFramebuffer[ct],P,b,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);p(b)&&m(a.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let ct=0,Lt=it.length;ct<Lt;ct++){const Pt=it[ct],rt=n.get(Pt);let mt=a.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(mt=P.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(mt,rt.__webglTexture),jt(mt,Pt),Mt(O.__webglFramebuffer,P,Pt,a.COLOR_ATTACHMENT0+ct,mt,0),p(Pt)&&m(mt)}e.unbindTexture()}else{let ct=a.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ct=P.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(ct,Q.__webglTexture),jt(ct,b),b.mipmaps&&b.mipmaps.length>0)for(let Lt=0;Lt<b.mipmaps.length;Lt++)Mt(O.__webglFramebuffer[Lt],P,b,a.COLOR_ATTACHMENT0,ct,Lt);else Mt(O.__webglFramebuffer,P,b,a.COLOR_ATTACHMENT0,ct,0);p(b)&&m(ct),e.unbindTexture()}P.depthBuffer&&se(P)}function we(P){const b=P.textures;for(let O=0,Q=b.length;O<Q;O++){const it=b[O];if(p(it)){const j=_(P),Ut=n.get(it).__webglTexture;e.bindTexture(j,Ut),m(j),e.unbindTexture()}}}const Kt=[],qt=[];function At(P){if(P.samples>0){if(Rt(P)===!1){const b=P.textures,O=P.width,Q=P.height;let it=a.COLOR_BUFFER_BIT;const j=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Ut=n.get(P),ct=b.length>1;if(ct)for(let Pt=0;Pt<b.length;Pt++)e.bindFramebuffer(a.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Pt,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,Ut.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Pt,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);const Lt=P.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Pt=0;Pt<b.length;Pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=a.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=a.STENCIL_BUFFER_BIT)),ct){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Ut.__webglColorRenderbuffer[Pt]);const rt=n.get(b[Pt]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,rt,0)}a.blitFramebuffer(0,0,O,Q,0,0,O,Q,it,a.NEAREST),l===!0&&(Kt.length=0,qt.length=0,Kt.push(a.COLOR_ATTACHMENT0+Pt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Kt.push(j),qt.push(j),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,qt)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),ct)for(let Pt=0;Pt<b.length;Pt++){e.bindFramebuffer(a.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Pt,a.RENDERBUFFER,Ut.__webglColorRenderbuffer[Pt]);const rt=n.get(b[Pt]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,Ut.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Pt,a.TEXTURE_2D,rt,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const b=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[b])}}}function Pe(P){return Math.min(i.maxSamples,P.samples)}function Rt(P){const b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Qt(P){const b=r.render.frame;u.get(P)!==b&&(u.set(P,b),P.update())}function Ke(P,b){const O=P.colorSpace,Q=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||O!==ws&&O!==mi&&(ue.getTransfer(O)===ye?(Q!==Fn||it!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function Ge(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=I,this.setTexture2D=G,this.setTexture2DArray=K,this.setTexture3D=$,this.setTextureCube=q,this.rebindTextures=Ne,this.setupRenderTarget=D,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Rt}function Ug(a,t){function e(n,i=mi){let s;const r=ue.getTransfer(i);if(n===Xn)return a.UNSIGNED_BYTE;if(n===ml)return a.UNSIGNED_SHORT_4_4_4_4;if(n===gl)return a.UNSIGNED_SHORT_5_5_5_1;if(n===Gh)return a.UNSIGNED_INT_5_9_9_9_REV;if(n===Hh)return a.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oh)return a.BYTE;if(n===Bh)return a.SHORT;if(n===Ks)return a.UNSIGNED_SHORT;if(n===pl)return a.INT;if(n===Hi)return a.UNSIGNED_INT;if(n===Hn)return a.FLOAT;if(n===qn)return a.HALF_FLOAT;if(n===Vh)return a.ALPHA;if(n===Wh)return a.RGB;if(n===Fn)return a.RGBA;if(n===js)return a.DEPTH_COMPONENT;if(n===$s)return a.DEPTH_STENCIL;if(n===xl)return a.RED;if(n===vl)return a.RED_INTEGER;if(n===qh)return a.RG;if(n===_l)return a.RG_INTEGER;if(n===yl)return a.RGBA_INTEGER;if(n===Va||n===Wa||n===qa||n===Xa)if(r===ye)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Va)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Va)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yo||n===Mo||n===wo||n===So)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===yo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===So)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bo||n===To||n===Eo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===bo||n===To)return r===ye?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Eo)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ao||n===Ro||n===Co||n===Lo||n===Po||n===Do||n===Io||n===Uo||n===ko||n===No||n===Fo||n===zo||n===Oo||n===Bo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ao)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ro)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Co)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lo)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Po)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Do)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Io)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uo)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ko)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===No)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fo)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zo)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oo)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bo)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Go||n===Ho||n===Vo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Go)return r===ye?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ho)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wo||n===qo||n===Xo||n===Yo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Wo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===qo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?a.UNSIGNED_INT_24_8:a[n]!==void 0?a[n]:null}return{convert:e}}const kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ng=`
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

}`;class Fg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new s0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ke({vertexShader:kg,fragmentShader:Ng,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zg extends Es{constructor(t,e){super();const n=this;let i=null,s=1,r=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",p=new Fg,m={},_=e.getContextAttributes();let y=null,v=null;const w=[],E=[],A=new It;let C=null;const S=new Mn;S.viewport=new Te;const M=new Mn;M.viewport=new Te;const L=[S,M],I=new nd;let k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let nt=w[tt];return nt===void 0&&(nt=new Or,w[tt]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(tt){let nt=w[tt];return nt===void 0&&(nt=new Or,w[tt]=nt),nt.getGripSpace()},this.getHand=function(tt){let nt=w[tt];return nt===void 0&&(nt=new Or,w[tt]=nt),nt.getHandSpace()};function G(tt){const nt=E.indexOf(tt.inputSource);if(nt===-1)return;const Mt=w[nt];Mt!==void 0&&(Mt.update(tt.inputSource,tt.frame,c||r),Mt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function K(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",$);for(let tt=0;tt<w.length;tt++){const nt=E[tt];nt!==null&&(E[tt]=null,w[tt].disconnect(nt))}k=null,H=null,p.reset();for(const tt in m)delete m[tt];t.setRenderTarget(y),d=null,f=null,h=null,i=null,v=null,ce.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){s=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(i,e)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(tt){if(i=tt,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",K),i.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Wt=null,Ct=null;_.depth&&(Ct=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=_.stencil?$s:js,Wt=_.stencil?Zs:Hi);const se={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(se),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Cn(f.textureWidth,f.textureHeight,{format:Fn,type:Xn,depthTexture:new i0(f.textureWidth,f.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Mt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,Mt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Cn(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),ce.setContext(i),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(tt){for(let nt=0;nt<tt.removed.length;nt++){const Mt=tt.removed[nt],Wt=E.indexOf(Mt);Wt>=0&&(E[Wt]=null,w[Wt].disconnect(Mt))}for(let nt=0;nt<tt.added.length;nt++){const Mt=tt.added[nt];let Wt=E.indexOf(Mt);if(Wt===-1){for(let se=0;se<w.length;se++)if(se>=E.length){E.push(Mt),Wt=se;break}else if(E[se]===null){E[se]=Mt,Wt=se;break}if(Wt===-1)break}const Ct=w[Wt];Ct&&Ct.connect(Mt)}}const q=new R,lt=new R;function ft(tt,nt,Mt){q.setFromMatrixPosition(nt.matrixWorld),lt.setFromMatrixPosition(Mt.matrixWorld);const Wt=q.distanceTo(lt),Ct=nt.projectionMatrix.elements,se=Mt.projectionMatrix.elements,Ne=Ct[14]/(Ct[10]-1),D=Ct[14]/(Ct[10]+1),we=(Ct[9]+1)/Ct[5],Kt=(Ct[9]-1)/Ct[5],qt=(Ct[8]-1)/Ct[0],At=(se[8]+1)/se[0],Pe=Ne*qt,Rt=Ne*At,Qt=Wt/(-qt+At),Ke=Qt*-qt;if(nt.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Ke),tt.translateZ(Qt),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),Ct[10]===-1)tt.projectionMatrix.copy(nt.projectionMatrix),tt.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const Ge=Ne+Qt,P=D+Qt,b=Pe-Ke,O=Rt+(Wt-Ke),Q=we*D/P*Ge,it=Kt*D/P*Ge;tt.projectionMatrix.makePerspective(b,O,Q,it,Ge,P),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function Et(tt,nt){nt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(nt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(i===null)return;let nt=tt.near,Mt=tt.far;p.texture!==null&&(p.depthNear>0&&(nt=p.depthNear),p.depthFar>0&&(Mt=p.depthFar)),I.near=M.near=S.near=nt,I.far=M.far=S.far=Mt,(k!==I.near||H!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),k=I.near,H=I.far),I.layers.mask=tt.layers.mask|6,S.layers.mask=I.layers.mask&3,M.layers.mask=I.layers.mask&5;const Wt=tt.parent,Ct=I.cameras;Et(I,Wt);for(let se=0;se<Ct.length;se++)Et(Ct[se],Wt);Ct.length===2?ft(I,S,M):I.projectionMatrix.copy(S.projectionMatrix),jt(tt,I,Wt)};function jt(tt,nt,Mt){Mt===null?tt.matrix.copy(nt.matrixWorld):(tt.matrix.copy(Mt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(nt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(nt.projectionMatrix),tt.projectionMatrixInverse.copy(nt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Zo*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(tt){l=tt,f!==null&&(f.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(tt){return m[tt]};let he=null;function Me(tt,nt){if(u=nt.getViewerPose(c||r),g=nt,u!==null){const Mt=u.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Wt=!1;Mt.length!==I.cameras.length&&(I.cameras.length=0,Wt=!0);for(let D=0;D<Mt.length;D++){const we=Mt[D];let Kt=null;if(d!==null)Kt=d.getViewport(we);else{const At=h.getViewSubImage(f,we);Kt=At.viewport,D===0&&(t.setRenderTargetTextures(v,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(v))}let qt=L[D];qt===void 0&&(qt=new Mn,qt.layers.enable(D),qt.viewport=new Te,L[D]=qt),qt.matrix.fromArray(we.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(we.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),D===0&&(I.matrix.copy(qt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Wt===!0&&I.cameras.push(qt)}const Ct=i.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();const D=h.getDepthInformation(Mt[0]);D&&D.isValid&&D.texture&&p.init(D,i.renderState)}if(Ct&&Ct.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let D=0;D<Mt.length;D++){const we=Mt[D].camera;if(we){let Kt=m[we];Kt||(Kt=new s0,m[we]=Kt);const qt=h.getCameraImage(we);Kt.sourceTexture=qt}}}}for(let Mt=0;Mt<w.length;Mt++){const Wt=E[Mt],Ct=w[Mt];Wt!==null&&Ct!==void 0&&Ct.update(Wt,nt,c||r)}he&&he(tt,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}const ce=new r0;ce.setAnimationLoop(Me),this.setAnimationLoop=function(tt){he=tt},this.dispose=function(){}}}const Ci=new Ln,Og=new xe;function Bg(a,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Jh(a)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,_,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,v)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,_,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===un&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===un&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const _=t.get(m),y=_.envMap,v=_.envMapRotation;y&&(p.envMap.value=y,Ci.copy(v),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),p.envMapRotation.value.setFromMatrix4(Og.makeRotationFromEuler(Ci)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===un&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Gg(a,t,e,n){let i={},s={},r=[];const o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){const v=y.program;n.uniformBlockBinding(_,v)}function c(_,y){let v=i[_.id];v===void 0&&(g(_),v=u(_),i[_.id]=v,_.addEventListener("dispose",p));const w=y.program;n.updateUBOMapping(_,w);const E=t.render.frame;s[_.id]!==E&&(f(_),s[_.id]=E)}function u(_){const y=h();_.__bindingPointIndex=y;const v=a.createBuffer(),w=_.__size,E=_.usage;return a.bindBuffer(a.UNIFORM_BUFFER,v),a.bufferData(a.UNIFORM_BUFFER,w,E),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,y,v),v}function h(){for(let _=0;_<o;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const y=i[_.id],v=_.uniforms,w=_.__cache;a.bindBuffer(a.UNIFORM_BUFFER,y);for(let E=0,A=v.length;E<A;E++){const C=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,M=C.length;S<M;S++){const L=C[S];if(d(L,E,S,w)===!0){const I=L.__offset,k=Array.isArray(L.value)?L.value:[L.value];let H=0;for(let G=0;G<k.length;G++){const K=k[G],$=x(K);typeof K=="number"||typeof K=="boolean"?(L.__data[0]=K,a.bufferSubData(a.UNIFORM_BUFFER,I+H,L.__data)):K.isMatrix3?(L.__data[0]=K.elements[0],L.__data[1]=K.elements[1],L.__data[2]=K.elements[2],L.__data[3]=0,L.__data[4]=K.elements[3],L.__data[5]=K.elements[4],L.__data[6]=K.elements[5],L.__data[7]=0,L.__data[8]=K.elements[6],L.__data[9]=K.elements[7],L.__data[10]=K.elements[8],L.__data[11]=0):(K.toArray(L.__data,H),H+=$.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,I,L.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function d(_,y,v,w){const E=_.value,A=y+"_"+v;if(w[A]===void 0)return typeof E=="number"||typeof E=="boolean"?w[A]=E:w[A]=E.clone(),!0;{const C=w[A];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return w[A]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(_){const y=_.uniforms;let v=0;const w=16;for(let A=0,C=y.length;A<C;A++){const S=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,L=S.length;M<L;M++){const I=S[M],k=Array.isArray(I.value)?I.value:[I.value];for(let H=0,G=k.length;H<G;H++){const K=k[H],$=x(K),q=v%w,lt=q%$.boundary,ft=q+lt;v+=lt,ft!==0&&w-ft<$.storage&&(v+=w-ft),I.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=$.storage}}}const E=v%w;return E>0&&(v+=w-E),_.__size=v,_.__cache={},this}function x(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function p(_){const y=_.target;y.removeEventListener("dispose",p);const v=r.indexOf(y.__bindingPointIndex);r.splice(v,1),a.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function m(){for(const _ in i)a.deleteBuffer(i[_]);r=[],i={},s={}}return{bind:l,update:c,dispose:m}}class Hg{constructor(t={}){const{canvas:e=pu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const _=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let w=!1;this._outputColorSpace=nn;let E=0,A=0,C=null,S=-1,M=null;const L=new Te,I=new Te;let k=null;const H=new Z(0);let G=0,K=e.width,$=e.height,q=1,lt=null,ft=null;const Et=new Te(0,0,K,$),jt=new Te(0,0,K,$);let he=!1;const Me=new Tl;let ce=!1,tt=!1;const nt=new xe,Mt=new R,Wt=new Te,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let se=!1;function Ne(){return C===null?q:1}let D=n;function we(T,N){return e.getContext(T,N)}try{const T={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ul}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",st,!1),D===null){const N="webgl2";if(D=we(N,T),D===null)throw we(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Kt,qt,At,Pe,Rt,Qt,Ke,Ge,P,b,O,Q,it,j,Ut,ct,Lt,Pt,rt,mt,Vt,Dt,dt,$t;function U(){Kt=new Jp(D),Kt.init(),Dt=new Ug(D,Kt),qt=new qp(D,Kt,t,Dt),At=new Dg(D,Kt),qt.reversedDepthBuffer&&f&&At.buffers.depth.setReversed(!0),Pe=new em(D),Rt=new _g,Qt=new Ig(D,Kt,At,Rt,qt,Dt,Pe),Ke=new Yp(v),Ge=new $p(v),P=new rd(D),dt=new Vp(D,P),b=new Qp(D,P,Pe,dt),O=new im(D,b,P,Pe),rt=new nm(D,qt,Qt),ct=new Xp(Rt),Q=new vg(v,Ke,Ge,Kt,qt,dt,ct),it=new Bg(v,Rt),j=new Mg,Ut=new Ag(Kt),Pt=new Hp(v,Ke,Ge,At,O,d,l),Lt=new Lg(v,O,qt),$t=new Gg(D,Pe,qt,At),mt=new Wp(D,Kt,Pe),Vt=new tm(D,Kt,Pe),Pe.programs=Q.programs,v.capabilities=qt,v.extensions=Kt,v.properties=Rt,v.renderLists=j,v.shadowMap=Lt,v.state=At,v.info=Pe}U();const ot=new zg(v,D);this.xr=ot,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=Kt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Kt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(T){T!==void 0&&(q=T,this.setSize(K,$,!1))},this.getSize=function(T){return T.set(K,$)},this.setSize=function(T,N,V=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=T,$=N,e.width=Math.floor(T*q),e.height=Math.floor(N*q),V===!0&&(e.style.width=T+"px",e.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(K*q,$*q).floor()},this.setDrawingBufferSize=function(T,N,V){K=T,$=N,q=V,e.width=Math.floor(T*V),e.height=Math.floor(N*V),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(Et)},this.setViewport=function(T,N,V,W){T.isVector4?Et.set(T.x,T.y,T.z,T.w):Et.set(T,N,V,W),At.viewport(L.copy(Et).multiplyScalar(q).round())},this.getScissor=function(T){return T.copy(jt)},this.setScissor=function(T,N,V,W){T.isVector4?jt.set(T.x,T.y,T.z,T.w):jt.set(T,N,V,W),At.scissor(I.copy(jt).multiplyScalar(q).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(T){At.setScissorTest(he=T)},this.setOpaqueSort=function(T){lt=T},this.setTransparentSort=function(T){ft=T},this.getClearColor=function(T){return T.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,V=!0){let W=0;if(T){let F=!1;if(C!==null){const at=C.texture.format;F=at===yl||at===_l||at===vl}if(F){const at=C.texture.type,pt=at===Xn||at===Hi||at===Ks||at===Zs||at===ml||at===gl,St=Pt.getClearColor(),_t=Pt.getClearAlpha(),Ht=St.r,Xt=St.g,Ft=St.b;pt?(g[0]=Ht,g[1]=Xt,g[2]=Ft,g[3]=_t,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Ht,x[1]=Xt,x[2]=Ft,x[3]=_t,D.clearBufferiv(D.COLOR,0,x))}else W|=D.COLOR_BUFFER_BIT}N&&(W|=D.DEPTH_BUFFER_BIT),V&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Pt.dispose(),j.dispose(),Ut.dispose(),Rt.dispose(),Ke.dispose(),Ge.dispose(),O.dispose(),dt.dispose(),$t.dispose(),Q.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",zn),ot.removeEventListener("sessionend",Hl),wi.stop()};function ht(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const T=Pe.autoReset,N=Lt.enabled,V=Lt.autoUpdate,W=Lt.needsUpdate,F=Lt.type;U(),Pe.autoReset=T,Lt.enabled=N,Lt.autoUpdate=V,Lt.needsUpdate=W,Lt.type=F}function st(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function et(T){const N=T.target;N.removeEventListener("dispose",et),Tt(N)}function Tt(T){Zt(T),Rt.remove(T)}function Zt(T){const N=Rt.get(T).programs;N!==void 0&&(N.forEach(function(V){Q.releaseProgram(V)}),T.isShaderMaterial&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,V,W,F,at){N===null&&(N=Ct);const pt=F.isMesh&&F.matrixWorld.determinant()<0,St=R0(T,N,V,W,F);At.setMaterial(W,pt);let _t=V.index,Ht=1;if(W.wireframe===!0){if(_t=b.getWireframeAttribute(V),_t===void 0)return;Ht=2}const Xt=V.drawRange,Ft=V.attributes.position;let re=Xt.start*Ht,Se=(Xt.start+Xt.count)*Ht;at!==null&&(re=Math.max(re,at.start*Ht),Se=Math.min(Se,(at.start+at.count)*Ht)),_t!==null?(re=Math.max(re,0),Se=Math.min(Se,_t.count)):Ft!=null&&(re=Math.max(re,0),Se=Math.min(Se,Ft.count));const Fe=Se-re;if(Fe<0||Fe===1/0)return;dt.setup(F,W,St,V,_t);let Ce,Ee=mt;if(_t!==null&&(Ce=P.get(_t),Ee=Vt,Ee.setIndex(Ce)),F.isMesh)W.wireframe===!0?(At.setLineWidth(W.wireframeLinewidth*Ne()),Ee.setMode(D.LINES)):Ee.setMode(D.TRIANGLES);else if(F.isLine){let Ot=W.linewidth;Ot===void 0&&(Ot=1),At.setLineWidth(Ot*Ne()),F.isLineSegments?Ee.setMode(D.LINES):F.isLineLoop?Ee.setMode(D.LINE_LOOP):Ee.setMode(D.LINE_STRIP)}else F.isPoints?Ee.setMode(D.POINTS):F.isSprite&&Ee.setMode(D.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Ot=F._multiDrawStarts,Ie=F._multiDrawCounts,fe=F._multiDrawCount,mn=_t?P.get(_t).bytesPerElement:1,Xi=Rt.get(W).currentProgram.getUniforms();for(let gn=0;gn<fe;gn++)Xi.setValue(D,"_gl_DrawID",gn),Ee.render(Ot[gn]/mn,Ie[gn])}else if(F.isInstancedMesh)Ee.renderInstances(re,Fe,F.count);else if(V.isInstancedBufferGeometry){const Ot=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ie=Math.min(V.instanceCount,Ot);Ee.renderInstances(re,Fe,Ie)}else Ee.render(re,Fe)};function Re(T,N,V){T.transparent===!0&&T.side===Ve&&T.forceSinglePass===!1?(T.side=un,T.needsUpdate=!0,ra(T,N,V),T.side=_i,T.needsUpdate=!0,ra(T,N,V),T.side=Ve):ra(T,N,V)}this.compile=function(T,N,V=null){V===null&&(V=T),m=Ut.get(V),m.init(N),y.push(m),V.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),T!==V&&T.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();const W=new Set;return T.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const at=F.material;if(at)if(Array.isArray(at))for(let pt=0;pt<at.length;pt++){const St=at[pt];Re(St,V,F),W.add(St)}else Re(at,V,F),W.add(at)}),m=y.pop(),W},this.compileAsync=function(T,N,V=null){const W=this.compile(T,N,V);return new Promise(F=>{function at(){if(W.forEach(function(pt){Rt.get(pt).currentProgram.isReady()&&W.delete(pt)}),W.size===0){F(T);return}setTimeout(at,10)}Kt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let ve=null;function Yn(T){ve&&ve(T)}function zn(){wi.stop()}function Hl(){wi.start()}const wi=new r0;wi.setAnimationLoop(Yn),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(T){ve=T,ot.setAnimationLoop(T),T===null?wi.stop():wi.start()},ot.addEventListener("sessionstart",zn),ot.addEventListener("sessionend",Hl),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(N),N=ot.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,N,C),m=Ut.get(T,y.length),m.init(N),y.push(m),nt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Me.setFromProjectionMatrix(nt,Vn,N.reversedDepth),tt=this.localClippingEnabled,ce=ct.init(this.clippingPlanes,tt),p=j.get(T,_.length),p.init(),_.push(p),ot.enabled===!0&&ot.isPresenting===!0){const at=v.xr.getDepthSensingMesh();at!==null&&pr(at,N,-1/0,v.sortObjects)}pr(T,N,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(lt,ft),se=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,se&&Pt.addToRenderList(p,T),this.info.render.frame++,ce===!0&&ct.beginShadows();const V=m.state.shadowsArray;Lt.render(V,T,N),ce===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=p.opaque,F=p.transmissive;if(m.setupLights(),N.isArrayCamera){const at=N.cameras;if(F.length>0)for(let pt=0,St=at.length;pt<St;pt++){const _t=at[pt];Wl(W,F,T,_t)}se&&Pt.render(T);for(let pt=0,St=at.length;pt<St;pt++){const _t=at[pt];Vl(p,T,_t,_t.viewport)}}else F.length>0&&Wl(W,F,T,N),se&&Pt.render(T),Vl(p,T,N);C!==null&&A===0&&(Qt.updateMultisampleRenderTarget(C),Qt.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(v,T,N),dt.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(m=y[y.length-1],ce===!0&&ct.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function pr(T,N,V,W){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Me.intersectsSprite(T)){W&&Wt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(nt);const pt=O.update(T),St=T.material;St.visible&&p.push(T,pt,St,V,Wt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Me.intersectsObject(T))){const pt=O.update(T),St=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Wt.copy(T.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Wt.copy(pt.boundingSphere.center)),Wt.applyMatrix4(T.matrixWorld).applyMatrix4(nt)),Array.isArray(St)){const _t=pt.groups;for(let Ht=0,Xt=_t.length;Ht<Xt;Ht++){const Ft=_t[Ht],re=St[Ft.materialIndex];re&&re.visible&&p.push(T,pt,re,V,Wt.z,Ft)}}else St.visible&&p.push(T,pt,St,V,Wt.z,null)}}const at=T.children;for(let pt=0,St=at.length;pt<St;pt++)pr(at[pt],N,V,W)}function Vl(T,N,V,W){const F=T.opaque,at=T.transmissive,pt=T.transparent;m.setupLightsView(V),ce===!0&&ct.setGlobalState(v.clippingPlanes,V),W&&At.viewport(L.copy(W)),F.length>0&&aa(F,N,V),at.length>0&&aa(at,N,V),pt.length>0&&aa(pt,N,V),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Wl(T,N,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[W.id]===void 0&&(m.state.transmissionRenderTarget[W.id]=new Cn(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?qn:Xn,minFilter:zi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const at=m.state.transmissionRenderTarget[W.id],pt=W.viewport||L;at.setSize(pt.z*v.transmissionResolutionScale,pt.w*v.transmissionResolutionScale);const St=v.getRenderTarget(),_t=v.getActiveCubeFace(),Ht=v.getActiveMipmapLevel();v.setRenderTarget(at),v.getClearColor(H),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),se&&Pt.render(V);const Xt=v.toneMapping;v.toneMapping=xi;const Ft=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),m.setupLightsView(W),ce===!0&&ct.setGlobalState(v.clippingPlanes,W),aa(T,V,W),Qt.updateMultisampleRenderTarget(at),Qt.updateRenderTargetMipmap(at),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Se=0,Fe=N.length;Se<Fe;Se++){const Ce=N[Se],Ee=Ce.object,Ot=Ce.geometry,Ie=Ce.material,fe=Ce.group;if(Ie.side===Ve&&Ee.layers.test(W.layers)){const mn=Ie.side;Ie.side=un,Ie.needsUpdate=!0,ql(Ee,V,W,Ot,Ie,fe),Ie.side=mn,Ie.needsUpdate=!0,re=!0}}re===!0&&(Qt.updateMultisampleRenderTarget(at),Qt.updateRenderTargetMipmap(at))}v.setRenderTarget(St,_t,Ht),v.setClearColor(H,G),Ft!==void 0&&(W.viewport=Ft),v.toneMapping=Xt}function aa(T,N,V){const W=N.isScene===!0?N.overrideMaterial:null;for(let F=0,at=T.length;F<at;F++){const pt=T[F],St=pt.object,_t=pt.geometry,Ht=pt.group;let Xt=pt.material;Xt.allowOverride===!0&&W!==null&&(Xt=W),St.layers.test(V.layers)&&ql(St,N,V,_t,Xt,Ht)}}function ql(T,N,V,W,F,at){T.onBeforeRender(v,N,V,W,F,at),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),F.onBeforeRender(v,N,V,W,T,at),F.transparent===!0&&F.side===Ve&&F.forceSinglePass===!1?(F.side=un,F.needsUpdate=!0,v.renderBufferDirect(V,N,W,F,T,at),F.side=_i,F.needsUpdate=!0,v.renderBufferDirect(V,N,W,F,T,at),F.side=Ve):v.renderBufferDirect(V,N,W,F,T,at),T.onAfterRender(v,N,V,W,F,at)}function ra(T,N,V){N.isScene!==!0&&(N=Ct);const W=Rt.get(T),F=m.state.lights,at=m.state.shadowsArray,pt=F.state.version,St=Q.getParameters(T,F.state,at,N,V),_t=Q.getProgramCacheKey(St);let Ht=W.programs;W.environment=T.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(T.isMeshStandardMaterial?Ge:Ke).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Ht===void 0&&(T.addEventListener("dispose",et),Ht=new Map,W.programs=Ht);let Xt=Ht.get(_t);if(Xt!==void 0){if(W.currentProgram===Xt&&W.lightsStateVersion===pt)return Yl(T,St),Xt}else St.uniforms=Q.getUniforms(T),T.onBeforeCompile(St,v),Xt=Q.acquireProgram(St,_t),Ht.set(_t,Xt),W.uniforms=St.uniforms;const Ft=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ft.clippingPlanes=ct.uniform),Yl(T,St),W.needsLights=L0(T),W.lightsStateVersion=pt,W.needsLights&&(Ft.ambientLightColor.value=F.state.ambient,Ft.lightProbe.value=F.state.probe,Ft.directionalLights.value=F.state.directional,Ft.directionalLightShadows.value=F.state.directionalShadow,Ft.spotLights.value=F.state.spot,Ft.spotLightShadows.value=F.state.spotShadow,Ft.rectAreaLights.value=F.state.rectArea,Ft.ltc_1.value=F.state.rectAreaLTC1,Ft.ltc_2.value=F.state.rectAreaLTC2,Ft.pointLights.value=F.state.point,Ft.pointLightShadows.value=F.state.pointShadow,Ft.hemisphereLights.value=F.state.hemi,Ft.directionalShadowMap.value=F.state.directionalShadowMap,Ft.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ft.spotShadowMap.value=F.state.spotShadowMap,Ft.spotLightMatrix.value=F.state.spotLightMatrix,Ft.spotLightMap.value=F.state.spotLightMap,Ft.pointShadowMap.value=F.state.pointShadowMap,Ft.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=Xt,W.uniformsList=null,Xt}function Xl(T){if(T.uniformsList===null){const N=T.currentProgram.getUniforms();T.uniformsList=Ya.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Yl(T,N){const V=Rt.get(T);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function R0(T,N,V,W,F){N.isScene!==!0&&(N=Ct),Qt.resetTextureUnits();const at=N.fog,pt=W.isMeshStandardMaterial?N.environment:null,St=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ws,_t=(W.isMeshStandardMaterial?Ge:Ke).get(W.envMap||pt),Ht=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Xt=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ft=!!V.morphAttributes.position,re=!!V.morphAttributes.normal,Se=!!V.morphAttributes.color;let Fe=xi;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Fe=v.toneMapping);const Ce=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ee=Ce!==void 0?Ce.length:0,Ot=Rt.get(W),Ie=m.state.lights;if(ce===!0&&(tt===!0||T!==M)){const rn=T===M&&W.id===S;ct.setState(W,T,rn)}let fe=!1;W.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Ie.state.version||Ot.outputColorSpace!==St||F.isBatchedMesh&&Ot.batching===!1||!F.isBatchedMesh&&Ot.batching===!0||F.isBatchedMesh&&Ot.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ot.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ot.instancing===!1||!F.isInstancedMesh&&Ot.instancing===!0||F.isSkinnedMesh&&Ot.skinning===!1||!F.isSkinnedMesh&&Ot.skinning===!0||F.isInstancedMesh&&Ot.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ot.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ot.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ot.instancingMorph===!1&&F.morphTexture!==null||Ot.envMap!==_t||W.fog===!0&&Ot.fog!==at||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ct.numPlanes||Ot.numIntersection!==ct.numIntersection)||Ot.vertexAlphas!==Ht||Ot.vertexTangents!==Xt||Ot.morphTargets!==Ft||Ot.morphNormals!==re||Ot.morphColors!==Se||Ot.toneMapping!==Fe||Ot.morphTargetsCount!==Ee)&&(fe=!0):(fe=!0,Ot.__version=W.version);let mn=Ot.currentProgram;fe===!0&&(mn=ra(W,N,F));let Xi=!1,gn=!1,Cs=!1;const Ue=mn.getUniforms(),wn=Ot.uniforms;if(At.useProgram(mn.program)&&(Xi=!0,gn=!0,Cs=!0),W.id!==S&&(S=W.id,gn=!0),Xi||M!==T){At.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ue.setValue(D,"projectionMatrix",T.projectionMatrix),Ue.setValue(D,"viewMatrix",T.matrixWorldInverse);const fn=Ue.map.cameraPosition;fn!==void 0&&fn.setValue(D,Mt.setFromMatrixPosition(T.matrixWorld)),qt.logarithmicDepthBuffer&&Ue.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ue.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,gn=!0,Cs=!0)}if(F.isSkinnedMesh){Ue.setOptional(D,F,"bindMatrix"),Ue.setOptional(D,F,"bindMatrixInverse");const rn=F.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Ue.setValue(D,"boneTexture",rn.boneTexture,Qt))}F.isBatchedMesh&&(Ue.setOptional(D,F,"batchingTexture"),Ue.setValue(D,"batchingTexture",F._matricesTexture,Qt),Ue.setOptional(D,F,"batchingIdTexture"),Ue.setValue(D,"batchingIdTexture",F._indirectTexture,Qt),Ue.setOptional(D,F,"batchingColorTexture"),F._colorsTexture!==null&&Ue.setValue(D,"batchingColorTexture",F._colorsTexture,Qt));const Sn=V.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&rt.update(F,V,mn),(gn||Ot.receiveShadow!==F.receiveShadow)&&(Ot.receiveShadow=F.receiveShadow,Ue.setValue(D,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(wn.envMap.value=_t,wn.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(wn.envMapIntensity.value=N.environmentIntensity),gn&&(Ue.setValue(D,"toneMappingExposure",v.toneMappingExposure),Ot.needsLights&&C0(wn,Cs),at&&W.fog===!0&&it.refreshFogUniforms(wn,at),it.refreshMaterialUniforms(wn,W,q,$,m.state.transmissionRenderTarget[T.id]),Ya.upload(D,Xl(Ot),wn,Qt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ya.upload(D,Xl(Ot),wn,Qt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ue.setValue(D,"center",F.center),Ue.setValue(D,"modelViewMatrix",F.modelViewMatrix),Ue.setValue(D,"normalMatrix",F.normalMatrix),Ue.setValue(D,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const rn=W.uniformsGroups;for(let fn=0,mr=rn.length;fn<mr;fn++){const Si=rn[fn];$t.update(Si,mn),$t.bind(Si,mn)}}return mn}function C0(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function L0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,N,V){const W=Rt.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Rt.get(T.texture).__webglTexture=N,Rt.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:V,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){const V=Rt.get(T);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};const P0=D.createFramebuffer();this.setRenderTarget=function(T,N=0,V=0){C=T,E=N,A=V;let W=!0,F=null,at=!1,pt=!1;if(T){const _t=Rt.get(T);if(_t.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(_t.__webglFramebuffer===void 0)Qt.setupRenderTarget(T);else if(_t.__hasExternalTextures)Qt.rebindTextures(T,Rt.get(T.texture).__webglTexture,Rt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ft=T.depthTexture;if(_t.__boundDepthTexture!==Ft){if(Ft!==null&&Rt.has(Ft)&&(T.width!==Ft.image.width||T.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(T)}}const Ht=T.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(pt=!0);const Xt=Rt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xt[N])?F=Xt[N][V]:F=Xt[N],at=!0):T.samples>0&&Qt.useMultisampledRTT(T)===!1?F=Rt.get(T).__webglMultisampledFramebuffer:Array.isArray(Xt)?F=Xt[V]:F=Xt,L.copy(T.viewport),I.copy(T.scissor),k=T.scissorTest}else L.copy(Et).multiplyScalar(q).floor(),I.copy(jt).multiplyScalar(q).floor(),k=he;if(V!==0&&(F=P0),At.bindFramebuffer(D.FRAMEBUFFER,F)&&W&&At.drawBuffers(T,F),At.viewport(L),At.scissor(I),At.setScissorTest(k),at){const _t=Rt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,_t.__webglTexture,V)}else if(pt){const _t=N;for(let Ht=0;Ht<T.textures.length;Ht++){const Xt=Rt.get(T.textures[Ht]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ht,Xt.__webglTexture,V,_t)}}else if(T!==null&&V!==0){const _t=Rt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_t.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(T,N,V,W,F,at,pt,St=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pt!==void 0&&(_t=_t[pt]),_t){At.bindFramebuffer(D.FRAMEBUFFER,_t);try{const Ht=T.textures[St],Xt=Ht.format,Ft=Ht.type;if(!qt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-W&&V>=0&&V<=T.height-F&&(T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+St),D.readPixels(N,V,W,F,Dt.convert(Xt),Dt.convert(Ft),at))}finally{const Ht=C!==null?Rt.get(C).__webglFramebuffer:null;At.bindFramebuffer(D.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(T,N,V,W,F,at,pt,St=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pt!==void 0&&(_t=_t[pt]),_t)if(N>=0&&N<=T.width-W&&V>=0&&V<=T.height-F){At.bindFramebuffer(D.FRAMEBUFFER,_t);const Ht=T.textures[St],Xt=Ht.format,Ft=Ht.type;if(!qt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,re),D.bufferData(D.PIXEL_PACK_BUFFER,at.byteLength,D.STREAM_READ),T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+St),D.readPixels(N,V,W,F,Dt.convert(Xt),Dt.convert(Ft),0);const Se=C!==null?Rt.get(C).__webglFramebuffer:null;At.bindFramebuffer(D.FRAMEBUFFER,Se);const Fe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await mu(D,Fe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,re),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,at),D.deleteBuffer(re),D.deleteSync(Fe),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,V=0){const W=Math.pow(2,-V),F=Math.floor(T.image.width*W),at=Math.floor(T.image.height*W),pt=N!==null?N.x:0,St=N!==null?N.y:0;Qt.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,pt,St,F,at),At.unbindTexture()};const D0=D.createFramebuffer(),I0=D.createFramebuffer();this.copyTextureToTexture=function(T,N,V=null,W=null,F=0,at=null){at===null&&(F!==0?(Js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=F,F=0):at=0);let pt,St,_t,Ht,Xt,Ft,re,Se,Fe;const Ce=T.isCompressedTexture?T.mipmaps[at]:T.image;if(V!==null)pt=V.max.x-V.min.x,St=V.max.y-V.min.y,_t=V.isBox3?V.max.z-V.min.z:1,Ht=V.min.x,Xt=V.min.y,Ft=V.isBox3?V.min.z:0;else{const Sn=Math.pow(2,-F);pt=Math.floor(Ce.width*Sn),St=Math.floor(Ce.height*Sn),T.isDataArrayTexture?_t=Ce.depth:T.isData3DTexture?_t=Math.floor(Ce.depth*Sn):_t=1,Ht=0,Xt=0,Ft=0}W!==null?(re=W.x,Se=W.y,Fe=W.z):(re=0,Se=0,Fe=0);const Ee=Dt.convert(N.format),Ot=Dt.convert(N.type);let Ie;N.isData3DTexture?(Qt.setTexture3D(N,0),Ie=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Qt.setTexture2DArray(N,0),Ie=D.TEXTURE_2D_ARRAY):(Qt.setTexture2D(N,0),Ie=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);const fe=D.getParameter(D.UNPACK_ROW_LENGTH),mn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Xi=D.getParameter(D.UNPACK_SKIP_PIXELS),gn=D.getParameter(D.UNPACK_SKIP_ROWS),Cs=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ce.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ce.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ht),D.pixelStorei(D.UNPACK_SKIP_ROWS,Xt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ft);const Ue=T.isDataArrayTexture||T.isData3DTexture,wn=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){const Sn=Rt.get(T),rn=Rt.get(N),fn=Rt.get(Sn.__renderTarget),mr=Rt.get(rn.__renderTarget);At.bindFramebuffer(D.READ_FRAMEBUFFER,fn.__webglFramebuffer),At.bindFramebuffer(D.DRAW_FRAMEBUFFER,mr.__webglFramebuffer);for(let Si=0;Si<_t;Si++)Ue&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.get(T).__webglTexture,F,Ft+Si),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.get(N).__webglTexture,at,Fe+Si)),D.blitFramebuffer(Ht,Xt,pt,St,re,Se,pt,St,D.DEPTH_BUFFER_BIT,D.NEAREST);At.bindFramebuffer(D.READ_FRAMEBUFFER,null),At.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(F!==0||T.isRenderTargetTexture||Rt.has(T)){const Sn=Rt.get(T),rn=Rt.get(N);At.bindFramebuffer(D.READ_FRAMEBUFFER,D0),At.bindFramebuffer(D.DRAW_FRAMEBUFFER,I0);for(let fn=0;fn<_t;fn++)Ue?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Sn.__webglTexture,F,Ft+fn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Sn.__webglTexture,F),wn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,rn.__webglTexture,at,Fe+fn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,rn.__webglTexture,at),F!==0?D.blitFramebuffer(Ht,Xt,pt,St,re,Se,pt,St,D.COLOR_BUFFER_BIT,D.NEAREST):wn?D.copyTexSubImage3D(Ie,at,re,Se,Fe+fn,Ht,Xt,pt,St):D.copyTexSubImage2D(Ie,at,re,Se,Ht,Xt,pt,St);At.bindFramebuffer(D.READ_FRAMEBUFFER,null),At.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else wn?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Ie,at,re,Se,Fe,pt,St,_t,Ee,Ot,Ce.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(Ie,at,re,Se,Fe,pt,St,_t,Ee,Ce.data):D.texSubImage3D(Ie,at,re,Se,Fe,pt,St,_t,Ee,Ot,Ce):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,at,re,Se,pt,St,Ee,Ot,Ce.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,at,re,Se,Ce.width,Ce.height,Ee,Ce.data):D.texSubImage2D(D.TEXTURE_2D,at,re,Se,pt,St,Ee,Ot,Ce);D.pixelStorei(D.UNPACK_ROW_LENGTH,fe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,mn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Xi),D.pixelStorei(D.UNPACK_SKIP_ROWS,gn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Cs),at===0&&N.generateMipmaps&&D.generateMipmap(Ie),At.unbindTexture()},this.initRenderTarget=function(T){Rt.get(T).__webglFramebuffer===void 0&&Qt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Qt.setTextureCube(T,0):T.isData3DTexture?Qt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Qt.setTexture2DArray(T,0):Qt.setTexture2D(T,0),At.unbindTexture()},this.resetState=function(){E=0,A=0,C=null,At.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}const Ka={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Rs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Vg=new Ll(-1,1,1,-1,0,1);class Wg extends De{constructor(){super(),this.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new de([0,2,0,0,2,0],2))}}const qg=new Wg;class Dl{constructor(t){this._mesh=new le(qg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Vg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Xg extends Rs{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ke?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Qs.clone(t.uniforms),this.material=new ke({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Dl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class rh extends Rs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class Yg extends Rs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Kg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new It);this._width=n.width,this._height=n.height,e=new Cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:qn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xg(Ka),this.copyPass.material.blending=si,this.clock=new id}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}rh!==void 0&&(r instanceof rh?n=!0:r instanceof Yg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new It);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Zg extends Rs{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Z}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const jg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Z(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class bs extends Rs{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new It(t.x,t.y):new It(256,256),this.clearColor=new Z(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Cn(s,r,{type:qn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new Cn(s,r,{type:qn});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new Cn(s,r,{type:qn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),r=Math.round(r/2)}const o=jg;this.highPassUniforms=Qs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ke({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new It(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Qs.clone(Ka.uniforms),this.blendMaterial=new ke({uniforms:this.copyUniforms,vertexShader:Ka.vertexShader,fragmentShader:Ka.fragmentShader,blending:$e,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Z,this._oldClearAlpha=1,this._basic=new ri,this._fsQuad=new Dl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new It(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=bs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=bs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ke({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new It(.5,.5)},direction:{value:new It(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new ke({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}bs.BlurDirectionX=new It(1,0);bs.BlurDirectionY=new It(0,1);const Fa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class $g extends Rs{constructor(){super(),this.uniforms=Qs.clone(Fa.uniforms),this.material=new ju({name:Fa.name,uniforms:this.uniforms,vertexShader:Fa.vertexShader,fragmentShader:Fa.fragmentShader}),this._fsQuad=new Dl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ue.getTransfer(this._outputColorSpace)===ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Dh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ih?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Uh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===fl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===kh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const u0=Math.sqrt(3),Jg=.5*(u0-1),Gs=(3-u0)/6,oh=a=>Math.floor(a)|0,lh=new Float64Array([1,1,-1,1,1,-1,-1,-1,1,0,-1,0,1,0,-1,0,0,1,0,-1,0,1,0,-1]);function Qg(a=Math.random){const t=t1(a),e=new Float64Array(t).map(i=>lh[i%12*2]),n=new Float64Array(t).map(i=>lh[i%12*2+1]);return function(s,r){let o=0,l=0,c=0;const u=(s+r)*Jg,h=oh(s+u),f=oh(r+u),d=(h+f)*Gs,g=h-d,x=f-d,p=s-g,m=r-x;let _,y;p>m?(_=1,y=0):(_=0,y=1);const v=p-_+Gs,w=m-y+Gs,E=p-1+2*Gs,A=m-1+2*Gs,C=h&255,S=f&255;let M=.5-p*p-m*m;if(M>=0){const k=C+t[S],H=e[k],G=n[k];M*=M,o=M*M*(H*p+G*m)}let L=.5-v*v-w*w;if(L>=0){const k=C+_+t[S+y],H=e[k],G=n[k];L*=L,l=L*L*(H*v+G*w)}let I=.5-E*E-A*A;if(I>=0){const k=C+1+t[S+1],H=e[k],G=n[k];I*=I,c=I*I*(H*E+G*A)}return 70*(o+l+c)}}function t1(a){const e=new Uint8Array(512);for(let n=0;n<512/2;n++)e[n]=n;for(let n=0;n<512/2-1;n++){const i=n+~~(a()*(256-n)),s=e[n];e[n]=e[i],e[i]=s}for(let n=256;n<512;n++)e[n]=e[n-256];return e}function e1(a,t=!1){const e=a[0].index!==null,n=new Set(Object.keys(a[0].attributes)),i=new Set(Object.keys(a[0].morphAttributes)),s={},r={},o=a[0].morphTargetsRelative,l=new De;let c=0;for(let u=0;u<a.length;++u){const h=a[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0;const h=[];for(let f=0;f<a.length;++f){const d=a[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=a[f].attributes.position.count}l.setIndex(h)}for(const u in s){const h=ch(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in r){const h=r[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let x=0;x<r[u].length;++x)d.push(r[u][x][f]);const g=ch(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function ch(a){let t,e,n,i=-1,s=0;for(let c=0;c<a.length;++c){const u=a[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const r=new t(s),o=new Ae(r,e,n);let l=0;for(let c=0;c<a.length;++c){const u=a[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<e;g++){const x=u.getComponent(f,g);o.setComponent(f+h,g,x)}}else r.set(u.array,l);l+=u.count*e}return i!==void 0&&(o.gpuType=i),o}const yt=Math.PI*2,ee=(a,t,e)=>Math.max(t,Math.min(e,a)),Gt=a=>ee(a,0,1),Bt=(a,t,e)=>a+(t-a)*e,He=(a,t,e)=>{const n=Gt((e-a)/(t-a));return n*n*(3-2*n)},n1=a=>a*a*a*(a*(a*6-15)+10),xs=a=>1-Math.pow(1-Gt(a),3),d0=a=>{const t=Gt(a);return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2},je=(a,t,e,n)=>Bt(a,t,1-Math.exp(-e*n)),yn=(a,t,e,n)=>{const i=Math.atan2(Math.sin(t-a),Math.cos(t-a));return a+i*(1-Math.exp(-e*n))};class en{s;constructor(t){if(typeof t=="string"){let e=2166136261;for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619);t=e>>>0}this.s=t>>>0}next(){let t=this.s+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+this.next()*(e-t)}int(t,e){return Math.floor(this.range(t,e+1))}chance(t){return this.next()<t}pick(t){return t[Math.floor(this.next()*t.length)]}sign(){return this.next()<.5?-1:1}}function i1(a,t,e){if(t<=a[0].t)return a[0][e]??0;const n=a[a.length-1];if(t>=n.t)return n[e]??0;for(let i=0;i<a.length-1;i++){const s=a[i],r=a[i+1];if(t>=s.t&&t<=r.t){const o=(t-s.t)/Math.max(1e-4,r.t-s.t),l=o*o*(3-2*o);return Bt(s[e]??0,r[e]??0,l)}}return n[e]??0}function Hs(a){const t=Math.max(0,Math.floor(a));return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}const B={GRASS_TOP:0,GRASS_SIDE:1,DIRT:2,STONE:3,SNOW:4,SNOW_SIDE:5,AUTUMN_TOP:6,AUTUMN_SIDE:7,SAND:8,GRAVEL:9,PATH:10,MUD:11,ARENA:12,MOSS:13,BASALT:14,RIVERBED:15,LOG_SIDE:16,LOG_TOP:17,LEAF_GREEN:18,LEAF_RED:19,LEAF_GOLD:20,LEAF_PINE:21,LEAF_PINE_SNOW:22,PLANKS:23,BRICK:24,BLANK:25,CLOTH:26,ROOF:27,BONE:28,BARK_ANCIENT:29,LEAF_ANCIENT:30,RUNE:31,GRASS_BLADE:32,REED:33,FLOWER_GOLD:34,FLOWER_CYAN:35,FLOWER_RED:36,VINE:37,EMBER_BASALT:38,BANNER:39,GOLD:40,STONE_DARK:41,LEAF_AUTUMN_DARK:42},pe=(a,t,e,n)=>({top:a,side:t,bottom:e,material:"atlas",tint:n}),to={grass:pe(B.GRASS_TOP,B.GRASS_SIDE,B.DIRT),dirt:pe(B.DIRT,B.DIRT,B.DIRT),stone:pe(B.STONE,B.STONE,B.STONE),stone_dark:pe(B.STONE_DARK,B.STONE_DARK,B.STONE_DARK),snow:pe(B.SNOW,B.SNOW_SIDE,B.STONE),sand:pe(B.SAND,B.SAND,B.SAND),path:pe(B.PATH,B.DIRT,B.DIRT),gravel:pe(B.GRAVEL,B.GRAVEL,B.GRAVEL),mud:pe(B.MUD,B.MUD,B.MUD),riverbed:pe(B.RIVERBED,B.RIVERBED,B.RIVERBED),autumn:pe(B.AUTUMN_TOP,B.AUTUMN_SIDE,B.DIRT),arena:pe(B.ARENA,B.BRICK,B.STONE),brick:pe(B.BRICK,B.BRICK,B.BRICK),moss:pe(B.MOSS,B.STONE,B.STONE),basalt:pe(B.BASALT,B.BASALT,B.BASALT),ember:pe(B.EMBER_BASALT,B.BASALT,B.BASALT),rune:pe(B.RUNE,B.BRICK,B.STONE),log:pe(B.LOG_TOP,B.LOG_SIDE,B.LOG_TOP),ancient_log:pe(B.LOG_TOP,B.BARK_ANCIENT,B.LOG_TOP),leaf_green:pe(B.LEAF_GREEN,B.LEAF_GREEN,B.LEAF_GREEN),leaf_red:pe(B.LEAF_RED,B.LEAF_RED,B.LEAF_RED),leaf_gold:pe(B.LEAF_GOLD,B.LEAF_GOLD,B.LEAF_GOLD),leaf_dark_red:pe(B.LEAF_AUTUMN_DARK,B.LEAF_AUTUMN_DARK,B.LEAF_AUTUMN_DARK),pine:pe(B.LEAF_PINE,B.LEAF_PINE,B.LEAF_PINE),pine_snow:pe(B.LEAF_PINE_SNOW,B.LEAF_PINE_SNOW,B.LEAF_PINE_SNOW),ancient_leaf:pe(B.LEAF_ANCIENT,B.LEAF_ANCIENT,B.LEAF_ANCIENT),planks:pe(B.PLANKS,B.PLANKS,B.PLANKS),cloth:pe(B.CLOTH,B.CLOTH,B.CLOTH),roof:pe(B.ROOF,B.ROOF,B.ROOF),banner:pe(B.BANNER,B.BANNER,B.BANNER),bone:pe(B.BONE,B.BONE,B.BONE),gold:pe(B.GOLD,B.GOLD,B.GOLD),cyan_crystal:{top:0,side:0,bottom:0,material:"cyanCrystal",shadow:!1},ember_crystal:{top:0,side:0,bottom:0,material:"emberCrystal",shadow:!1},lantern:{top:0,side:0,bottom:0,material:"lantern",shadow:!1}};class s1{d;rng;constructor(t){this.d=new Uint8ClampedArray(256*4),this.rng=new en(t)}set(t,e,n,i=0,s=255){if(t<0||e<0||t>=16||e>=16)return;const r=typeof n=="string"?a1(n):n,o=i?Math.round(this.rng.range(-i,i)):0,l=(e*16+t)*4;this.d[l]=Math.max(0,Math.min(255,r[0]+o)),this.d[l+1]=Math.max(0,Math.min(255,r[1]+o)),this.d[l+2]=Math.max(0,Math.min(255,r[2]+o)),this.d[l+3]=s}fill(t,e,n=5){for(let i=0;i<16;i++)for(let s=0;s<16;s++){let r;if(e){let o=this.rng.next(),l=0;for(;l<t.length-1&&o>e[l];)o-=e[l],l++;r=t[l]}else r=this.rng.pick(t);this.set(s,i,r,n)}}rect(t,e,n,i,s,r=4,o=255){for(let l=e;l<e+i;l++)for(let c=t;c<t+n;c++)this.set(c,l,s,r,o)}speckle(t,e,n=6){for(let i=0;i<e;i++)this.set(this.rng.int(0,15),this.rng.int(0,15),t,n)}clear(){this.d.fill(0)}}const _e={grass:["#628f3e","#6f9d46","#558236","#7ba34d","#4c7734"],dirt:["#6e4c34","#7c583b","#60432f","#8a6544","#54392a"],stone:["#7a807d","#878d89","#6d7472","#929894","#5d6564"],snow:["#eef3f0","#dce7e6","#cbdadb","#f7faf5"],autumn:["#a95a2b","#bf6d30","#914524","#cf8640","#7d3a24"],sand:["#ccb67e","#dcc58d","#bba36e","#a78f60"],gravel:["#8b8c83","#777e77","#9c9788","#666d69","#b1a891"],path:["#89765a","#9a8665","#786a55","#a48d68","#665b4b"],mud:["#4d3b2c","#5c4633","#3e3027","#6a523b"],riverbed:["#506c65","#5d7c70","#435f5b","#6b8677","#3b5552"],arena:["#5f6361","#6f716b","#525a59","#7e7c70","#474f52"],brick:["#777d7a","#888b82","#626b6b","#95968a"],basalt:["#2b2e35","#353942","#20242b","#41444d"],ember:["#2d2a2f","#393238","#221f26"],bark:["#5b3d29","#6e4b31","#493120","#80603e","#3f2b1d"],planks:["#96714b","#a47d53","#84613f","#b18a5d","#755538"],cloth:["#8a2f25","#9e3a2c","#74251f","#b24b35"],roof:["#7a2923","#92392c","#64211f","#a74b36"],arenaDark:["#4a5156","#565d61","#3e464c","#636867"],gold:["#c49a52","#dbb56b","#a47d3d","#f0cf83"],bone:["#cbc2a8","#dfd7bc","#b1a78d","#eee6cf"]};function a1(a){const t=a.replace("#","");return[parseInt(t.slice(0,2),16),parseInt(t.slice(2,4),16),parseInt(t.slice(4,6),16)]}const Yt={};Yt[B.GRASS_TOP]=a=>{a.fill(_e.grass,[.3,.25,.2,.15,.1],5),a.speckle("#87ad56",18,5),a.speckle("#3d692d",15,4)};Yt[B.GRASS_SIDE]=a=>{a.fill(_e.dirt,[.35,.25,.2,.12,.08],5);const t=[3,4,2,4,3,4,2,3,4,3,5,3,4,2,4,3];for(let e=0;e<16;e++)for(let n=0;n<t[e];n++)a.set(e,n,a.rng.pick(_e.grass),5);a.speckle("#8a6544",12,5)};Yt[B.DIRT]=a=>{a.fill(_e.dirt,[.35,.25,.2,.12,.08],5),a.speckle("#92704e",14,5),a.speckle("#4f3627",12,4)};Yt[B.STONE]=a=>{a.fill(_e.stone,[.3,.25,.2,.15,.1],4);for(let t=2;t<8;t++)a.set(t,4+Math.floor(Math.sin(t*1.4)*1.5),"#4e5655",4);for(let t=5;t<12;t++)a.set(8,t,"#565f5e",4);a.speckle("#a3a8a1",7,4)};Yt[B.SNOW]=a=>{a.fill(_e.snow,[.45,.3,.15,.1],3),a.speckle("#bfd2d8",15,3),a.speckle("#ffffff",10,0)};Yt[B.SNOW_SIDE]=a=>{a.fill(_e.stone,[.4,.25,.2,.15],4);const t=[4,5,3,5,4,6,3,5,4,5,3,4,6,3,5,4];for(let e=0;e<16;e++)for(let n=0;n<t[e];n++)a.set(e,n,a.rng.pick(_e.snow),3)};Yt[B.AUTUMN_TOP]=a=>{a.fill(_e.autumn,[.3,.25,.2,.15,.1],5),a.speckle("#dca052",18,6),a.speckle("#6d3424",16,5)};Yt[B.AUTUMN_SIDE]=a=>{a.fill(_e.dirt,[.25,.2,.2,.2,.15],5);for(let t=0;t<16;t++){const e=2+Math.floor(a.rng.next()*4);for(let n=0;n<e;n++)a.set(t,n,a.rng.pick(_e.autumn),5)}a.speckle("#b98a50",8,4)};Yt[B.SAND]=a=>{a.fill(_e.sand,[.3,.25,.2,.1],5);for(let t=2;t<16;t+=4)for(let e=0;e<16;e++)(e+t)%5!==0&&a.set(e,t,"#b9a26d",3);a.speckle("#efdda8",10,2)};Yt[B.GRAVEL]=a=>{a.fill(_e.gravel,[.28,.24,.2,.15,.13],7);for(let t=0;t<12;t++)a.rect(a.rng.int(0,14),a.rng.int(0,14),2,1,a.rng.pick(["#b9b3a0","#6a716e","#96978a"]),4)};Yt[B.PATH]=a=>{a.fill(_e.path,[.3,.25,.2,.15,.1],5),a.speckle("#b7a37e",12,4),a.speckle("#5d5244",12,4),a.rect(2,11,3,1,"#b4a27d",5),a.rect(10,3,2,2,"#a89673",5)};Yt[B.MUD]=a=>{a.fill(_e.mud,[.35,.25,.2,.2],4);for(let t=1;t<16;t+=5)a.rect(t,5+t%3,3,1,"#2e2720",3);a.speckle("#7d6245",8,4)};Yt[B.ARENA]=a=>{a.fill(_e.arena,[.32,.25,.2,.15,.08],4),a.rect(0,0,16,1,"#3e4648",4),a.rect(0,0,1,16,"#3f484a",4),a.rect(8,1,1,15,"#464e4f",4),a.rect(1,8,14,1,"#474f50",4),a.rect(3,3,3,1,"#8b8879",4),a.speckle("#7e8a74",12,5)};Yt[B.MOSS]=a=>{a.fill(_e.stone,[.35,.25,.2,.1,.1],4);for(let t=0;t<70;t++){const e=a.rng.int(0,15),n=a.rng.int(0,15);(e+n>12||a.rng.chance(.5))&&a.set(e,n,a.rng.pick(["#597540","#6e8a4d","#486137","#849a59"]),5)}a.rect(0,0,16,1,"#68854a",4)};Yt[B.BASALT]=a=>{a.fill(_e.basalt,[.3,.25,.2,.15,.1],4);for(let t=0;t<16;t+=5)a.rect(t,0,1,16,"#1d2027",2);a.speckle("#565a65",10,4),a.speckle("#171a20",10,3)};Yt[B.EMBER_BASALT]=a=>{a.fill(_e.ember,[.35,.25,.25,.15],4);let t=3,e=0;for(let n=0;n<18;n++)a.set(t,e,n%3===0?"#ffd07a":"#ff6b22",0,255),a.rng.chance(.5)?t+=a.rng.sign():e++,t=Math.max(1,Math.min(14,t)),e=Math.min(15,e);a.speckle("#ff9b3d",5,4),a.speckle("#5c5355",10,3)};Yt[B.RIVERBED]=a=>{a.fill(_e.riverbed,[.28,.24,.2,.16,.12],5);for(let t=0;t<10;t++)a.rect(a.rng.int(0,14),a.rng.int(0,14),2,1,"#83948a",4);for(let t=0;t<6;t++)a.rect(a.rng.int(0,14),a.rng.int(0,14),2,1,"#334d4a",4)};Yt[B.LOG_SIDE]=a=>{a.fill(_e.bark,[.3,.25,.2,.15,.1],5);for(const t of[2,5,9,12,14])for(let e=0;e<16;e++)a.rng.chance(.75)&&a.set(t,e,"#3e2b1e",4);a.set(6,5,"#2e2017",0),a.set(7,5,"#2e2017",0),a.set(6,6,"#2e2017",0)};Yt[B.LOG_TOP]=a=>{a.fill(["#b08c60","#c19c6d","#9a7a52"],[.4,.2,.4],4);for(let t=0;t<16;t++)for(let e=0;e<16;e++){const n=Math.hypot(e-7.5,t-7.5);(Math.floor(n)%3===0||n>7)&&a.set(e,t,n>7.4?"#5c3f2b":"#8b6a47",4)}a.rect(7,7,2,2,"#6f5238",3)};function ia(a,t,e=.08){return n=>{n.fill(a,void 0,7);for(let i=0;i<16;i++)for(let s=0;s<16;s++)n.rng.chance(e)?n.set(s,i,n.rng.pick(t),5):n.rng.chance(.08)&&n.set(s,i,"#fff1b8",12,70);n.speckle(t[0],10,5),n.speckle(a[0],10,8)}}Yt[B.LEAF_GREEN]=ia(["#356331","#457a39","#2a502c","#588b43"],["#1d3c24","#23492b"]);Yt[B.LEAF_RED]=ia(["#8c2e20","#ab3b25","#d05a2c","#b34524"],["#5d231d","#76251c"]);Yt[B.LEAF_GOLD]=ia(["#b37b27","#d39b3e","#e3b753","#9a6522"],["#75501d","#8e5c20"],.1);Yt[B.LEAF_AUTUMN_DARK]=ia(["#6b281f","#842f22","#a13d27","#57231c"],["#3e1b1a","#51201b"]);Yt[B.LEAF_PINE]=ia(["#244b3a","#2d5b45","#1a3a31","#3b6c50"],["#112b28","#183a32"],.1);Yt[B.LEAF_PINE_SNOW]=a=>{Yt[B.LEAF_PINE](a);for(let t=0;t<65;t++){const e=a.rng.int(0,15),n=a.rng.int(0,15);a.rng.chance(.55)&&a.set(e,n,a.rng.pick(["#e9f0ec","#d3e1e0","#f7fbf6"]),3)}};Yt[B.LEAF_ANCIENT]=a=>{a.fill(["#2f7665","#398d75","#256355","#4ca088","#72b7a0"],void 0,6),a.speckle("#1c4a44",22,5),a.speckle("#9ad8c4",8,5)};Yt[B.BARK_ANCIENT]=a=>{a.fill(["#4e463b","#5e5545","#403a33","#716550"],[.3,.25,.25,.2],4);for(let t=1;t<16;t+=4)for(let e=0;e<16;e++)a.rng.chance(.6)&&a.set(t,e,"#38332c",3);for(let t=0;t<4;t++)a.set(a.rng.int(3,12),a.rng.int(2,13),"#69d0b4",0)};Yt[B.PLANKS]=a=>{a.fill(_e.planks,[.3,.25,.2,.15,.1],5);for(let t=0;t<16;t+=4){a.rect(0,t,16,1,"#5a412c",4);const e=t/4%2===0?4:11;a.rect(e,t,1,4,"#5f4630",4)}for(let t=1;t<16;t+=4)for(let e=0;e<16;e++)a.rng.chance(.3)&&a.set(e,t+a.rng.int(0,2),"#b79568",5)};Yt[B.BRICK]=a=>{a.fill(_e.brick,[.3,.25,.2,.15],4);for(let t=0;t<4;t++){a.rect(0,t*4,16,1,"#444c4d",3);const e=t%2===0?[0,8]:[4,12];for(const n of e)a.rect(n,t*4,1,4,"#454d4e",3);for(let n=0;n<2;n++)a.rect(a.rng.int(1,12),t*4+1+a.rng.int(0,1),2,1,"#a2a395",4)}a.speckle("#6c815b",12,5)};Yt[B.CLOTH]=a=>{a.fill(_e.cloth,[.3,.25,.2,.15,.1],5);for(let t=0;t<16;t+=4)a.rect(0,t,16,1,"#67211c",3);for(let t=0;t<16;t+=8)a.rect(t,0,1,16,"#6d231d",3);a.speckle("#d2a75e",4,4)};Yt[B.ROOF]=a=>{a.fill(_e.roof,[.3,.25,.2,.15,.1],5);for(let t=0;t<16;t+=5)a.rect(0,t,16,1,"#4c1b1a",3);for(let t=0;t<16;t+=5)a.rect(t,0,1,16,"#55201c",3);a.speckle("#c16346",9,4)};Yt[B.BANNER]=a=>{a.fill(_e.cloth,[.35,.25,.2,.1,.1],5),a.rect(0,0,16,2,"#c8a25c",4),a.rect(0,14,16,2,"#c8a25c",4);for(let t=5;t<11;t++)for(let e=5;e<11;e++)Math.abs(e-7.5)+Math.abs(t-7.5)<3.6&&a.set(e,t,"#d9b56c",5);a.rect(7,6,2,3,"#8a2f25",2)};Yt[B.GOLD]=a=>{a.fill(_e.gold,[.3,.25,.2,.1],5),a.rect(1,1,14,1,"#f2d58f",4),a.rect(1,1,1,14,"#e5c47a",4),a.rect(2,14,13,1,"#8c6a35",4),a.speckle("#fff0bd",5,0)};Yt[B.RUNE]=a=>{a.fill(_e.arenaDark,[.3,.25,.25,.2],4),a.rect(3,3,10,1,"#b97722",4),a.rect(3,12,10,1,"#b97722",4),a.rect(7,4,2,8,"#ff8b2e",4),a.rect(4,6,3,1,"#d49b3a",4),a.rect(9,9,3,1,"#d49b3a",4),a.rect(5,4,1,4,"#6c5b3a",4),a.rect(10,9,1,4,"#6c5b3a",4),a.speckle("#ffb855",4,0),a.speckle("#30373b",8,3)};Yt[B.STONE_DARK]=a=>{a.fill(_e.arenaDark,[.32,.25,.2,.15,.08],4);for(let t=2;t<7;t++)a.set(t,5+Math.floor(Math.sin(t*1.7)*1.2),"#2c3439",4);for(let t=6;t<13;t++)a.set(9,t,"#343d42",4);a.speckle("#8f8f82",7,4)};Yt[B.BONE]=a=>{a.fill(_e.bone,[.35,.3,.2,.15],4);for(let t=0;t<3;t++){const e=3+t*4;a.rect(0,e,16,1,"#9f9279",4),a.rect(a.rng.int(1,10),e-1,2,1,"#f3ecd8",3)}a.speckle("#8e826c",6,4)};Yt[B.GRASS_BLADE]=a=>{a.clear();const t=["#6f9d46","#7cae50","#5d8e3d","#8fbd5b"],e=[[2,10,4],[5,14,8],[8,11,12],[11,15,15],[13,9,6]];for(const[n,i,s]of e)for(let r=i;r>=2;r--){const o=Math.round(n+(s-n)*((i-r)/(i-2)));a.set(o,r,a.rng.pick(t),7),r<7&&a.set(o+1,r,a.rng.pick(t),7,210)}a.rect(0,15,16,1,"#365f31",5,190)};Yt[B.REED]=a=>{a.clear();for(const t of[3,6,9,12]){const e=1+a.rng.int(0,3);for(let n=e;n<16;n++)a.set(t+Math.round((n<7?1:0)*Math.sin(n)),n,"#78904d",6,230);a.rect(t,e,2,4,"#7b5a35",4,255),a.set(t,e-1,"#a68b5f",4,255)}a.rect(0,15,16,1,"#3e5b3a",5,180)};function Il(a,t){return e=>{e.clear();for(let n=7;n<16;n++)e.set(7+Math.round((n-7)*.15),n,"#5d8a42",6);e.set(6,11,"#6e9d4d",5),e.set(5,10,"#7aaa55",5),e.set(9,12,"#6e9d4d",5),e.set(10,11,"#7aaa55",5);for(let n=3;n<=9;n++)for(let i=4;i<=10;i++){const s=i-7,r=n-6,o=Math.abs(s)+Math.abs(r);o<=3&&o>=1&&e.set(i,n,a,7),o===0&&e.set(i,n,t,4)}}}Yt[B.FLOWER_GOLD]=Il("#e7bd4f","#8f5a25");Yt[B.FLOWER_CYAN]=Il("#7bdccc","#f1f5d2");Yt[B.FLOWER_RED]=Il("#d85a45","#ffe08c");Yt[B.VINE]=a=>{a.clear();for(let t=0;t<16;t++){const e=7+Math.round(Math.sin(t*.5)*1.2);a.set(e,t,"#397761",6,240),t%3===0&&(a.set(e-1,t,"#4f9b7e",6,240),a.set(e+1,t+1,"#69b494",6,240))}};Yt[B.BLANK]=a=>a.fill(["#000000"],[1],0);Yt[B.BARK_ANCIENT]=Yt[B.BARK_ANCIENT];function r1(){const n=document.createElement("canvas");n.width=n.height=512;const i=n.getContext("2d");i.imageSmoothingEnabled=!1;for(let r=0;r<64;r++){const o=new s1(`voxel-hunt-tile-${r}`),l=Yt[r];l?l(o):o.fill(["#8c6c9b"],[1],5);const c=document.createElement("canvas");c.width=c.height=16;const u=c.getContext("2d"),h=new ImageData(new Uint8ClampedArray(o.d),16,16);u.putImageData(h,0,0);const f=r%8,d=Math.floor(r/8);i.drawImage(c,0,0,16,16,f*64,d*64,64,64)}const s=new nr(n);return s.colorSpace=nn,s.magFilter=dn,s.minFilter=dn,s.generateMipmaps=!1,s.flipY=!0,s.needsUpdate=!0,{texture:s,canvas:n}}function o1(a,t,e){const n=new Rn(1,1,1),i=n.getAttribute("uv"),s=[t,t,a,e,t,t];for(let r=0;r<6;r++){const o=s[r],l=o%8,c=Math.floor(o/8),u=l/8,h=(l+1)/8,f=1-c/8,d=1-(c+1)/8;for(let g=0;g<4;g++){const x=r*4+g,p=i.getX(x),m=i.getY(x);i.setXY(x,u+p*(h-u),d+m*(f-d))}}return i.needsUpdate=!0,n}function l1(a,t=.28,e=.86){const n=a%8,i=Math.floor(a/8),s=n/8,r=(n+1)/8,o=1-i/8,l=1-(i+1)/8,c=t/2,u=[],h=[],f=[];let d=0;for(const x of[0,Math.PI/2]){const p=Math.cos(x),m=Math.sin(x),_=[[-c,0],[c,0],[c,e],[-c,e]];for(const[y,v]of _)u.push(y*p,v,y*m);h.push(s,l,r,l,r,o,s,o),f.push(d,d+1,d+2,d,d+2,d+3),d+=4}const g=new De;return g.setAttribute("position",new de(u,3)),g.setAttribute("uv",new de(h,2)),g.setAttribute("normal",new de(Array.from({length:8},()=>[0,1,0]).flat(),3)),g.setIndex(f),g}const hh=new R,uh=new R,dh=new Vi,fh=new Ln,ph=new xe;class mh{buckets=new Map;geoCache=new Map;white=new Z(1,1,1);add(t,e,n,i,s,r,o,l=0,c=0,u=0,h,f="main"){if(!to[t])throw new Error(`Unknown block: ${t}`);const d=`${f}|${t}`;let g=this.buckets.get(d);g||(g={defKey:t,matrices:[],colors:[]},this.buckets.set(d,g)),hh.set(e,n,i),fh.set(l,c,u,"YXZ"),dh.setFromEuler(fh),uh.set(s,r,o),ph.compose(hh,dh,uh),g.matrices.push(ph.clone()),g.colors.push(h===void 0?this.white:new Z(h))}addBottom(t,e,n,i,s,r,o,l=0,c=0,u=0,h,f="main"){this.add(t,e,n+r/2,i,s,r,o,l,c,u,h,f)}geometry(t){let e=this.geoCache.get(t);if(!e){const n=to[t];e=o1(n.top,n.side,n.bottom),this.geoCache.set(t,e)}return e}build(t,e){let n=0,i=0;for(const[,s]of this.buckets){const r=to[s.defKey],o=s.matrices.length;if(o===0)continue;const l=e[r.material]||e.atlas,c=new $o(this.geometry(s.defKey),l,o);c.name=`vx-${s.defKey}`;for(let u=0;u<o;u++)c.setMatrixAt(u,s.matrices[u]),c.setColorAt(u,s.colors[u]);c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.castShadow=r.material==="atlas"&&r.shadow!==!1,c.receiveShadow=r.material==="atlas",c.matrixAutoUpdate=!1,c.computeBoundingSphere(),t.add(c),n+=o,i++}return{instances:n,meshes:i}}}function c1(a){const t=new oe({map:a,roughness:.94,metalness:.015});t.name="block-atlas";const e=(n,i,s)=>new oe({color:n,emissive:i,emissiveIntensity:s,roughness:.34,metalness:.12});return{atlas:t,cyan:e(9437156,5832672,2.7),ember:e(16747066,16733460,3.4),lantern:e(16767124,16753995,2.8),pale:e(15854294,10394499,.28),cyanCrystal:e(10221026,4052929,1.15),emberCrystal:e(16753237,16736288,1.1)}}const xt=112,me=1.6,ti=(xt-1)/2*me,za=5.65,h1=[[52,62],[42,54],[31,46],[24,41],[20,36],[11,28],[2,17],[-7,7],[-17,-7],[-29,-23],[-39,-35],[-46,-46]];new Z("#ffffff");function eo(a){return 6+16*Math.sin(a*.033+.6)+4*Math.sin(a*.09+.2)}function ds(a){return 5.1+.8*Math.sin(a*.07+.4)}class u1{scene;atlas;materials;sunDir=new R(-.58,.36,.43).normalize();camp=new R(52,0,62);arena=new R(-46,0,-46);ancientTree=new R(-3,0,-12);arenaRadius=20;campY;arenaY;startPos=new R(58,0,67.5);bossSpawn=new R(-46,0,-49);landmarks=[{name:"雾隐营地",sub:"HUNTERS’ REST",x:52,z:62,r:16},{name:"翠风原",sub:"THE EMERALD DOWNS",x:26,z:45,r:20},{name:"镜溪古桥",sub:"MIRROR CREEK BRIDGE",x:20,z:35,r:14},{name:"古树岭",sub:"ELDERWOOD RISE",x:-6,z:-5,r:21},{name:"赤枫谷",sub:"EMBER MAPLE VALE",x:-29,z:-24,r:23},{name:"烬角王庭",sub:"COURT OF THE EMBERHORN",x:-46,z:-46,r:31}];levels=new Int16Array(xt*xt);topKeys=new Array(xt*xt).fill("grass");pathDist=new Float32Array(xt*xt);riverDist=new Float32Array(xt*xt);path=[];bridge=null;landmarksReady=!1;terrainBuilder=new mh;decorBuilder=new mh;sun;fill;hemi;sky;skyMat;sunSprite;water;waterMat;cloudMesh;farGroup=new ne;grassMat;windUniform={value:0};birds=[];fireflies;fireflyData=[];scoutflies;scoutflyData=[];runeMats=[];runeRings=[];campfire;pickups=[];colliders=[];grassCount=0;treeCount=0;instanceCount=0;drawCallsBefore=0;minimapBase;scoutTexture;arenaGlow;arenaGlowBase=75;arenaHeat=0;gate=null;pathCurve;noise2D;rng=new en("cang-ling-2026");timeAcc=0;decorFinalized=!1;lastPlayerPos=new R;constructor(t){this.scene=t,this.atlas=r1(),this.materials=c1(this.atlas.texture);const e=new en("height-field-77");this.noise2D=Qg(()=>e.next()),this.campY=13*me,this.arenaY=8*me,this.startPos.y=this.campY,this.bossSpawn.y=this.arenaY,this.camp.y=this.campY,this.arena.y=this.arenaY,this.scene.fog=new bl(13158838,.0034),this.scoutTexture=this.makeGlowTexture(),this.ensureWindMaterial()}async build(t){await t(.08,"勘测苍岭地貌"),this.generatePath(),this.generateHeights(),await t(.2,"铺开河谷与山脊"),this.classifyTerrain(),this.buildTerrain(),await t(.4,"种下赤枫与千年古树"),this.buildFeatures(),await t(.58,"搭起雾隐营地与镜溪古桥"),this.buildCamp(),this.buildBridge(),await t(.7,"点亮烬角王庭"),this.buildArena(),this.buildSigns(),this.buildPickups(),await t(.8,"卷起流云与风"),this.buildEnvironment(),await t(.9,"校准引路萤与猎人地图"),this.finalizeDecor(),this.buildMinimap(),this.landmarksReady=!0,await t(.97,"唤醒烬角兽")}fbm(t,e,n=4,i=2,s=.5){let r=1,o=1,l=0,c=0;for(let u=0;u<n;u++)l+=this.noise2D(t*o,e*o)*r,c+=r,r*=s,o*=i;return l/c}ridged(t,e,n=3){let i=1,s=1,r=0,o=0;for(let l=0;l<n;l++){const c=1-Math.abs(this.noise2D(t*s+31.4,e*s-17.2));r+=c*c*i,o+=i,i*=.5,s*=2.1}return r/o}worldX(t){return(t-(xt-1)/2)*me}worldZ(t){return(t-(xt-1)/2)*me}cellIndex(t,e){const n=ee(Math.round(t/me+(xt-1)/2),0,xt-1);return ee(Math.round(e/me+(xt-1)/2),0,xt-1)*xt+n}hash(t,e,n=0){let i=Math.imul(t+101,374761393)+Math.imul(e+53,668265263)+Math.imul(n+7,1447);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967295}generatePath(){const t=h1.map(([s,r])=>new R(s,0,r));this.pathCurve=new Zu(t,!1,"catmullrom",.5);const e=this.pathCurve.getSpacedPoints(208);this.path=e.map((s,r)=>{const o=r/(e.length-1),l=.8*Math.sin(o*Math.PI*2.1+.3)+.32*Math.sin(o*Math.PI*5.2),c=ee(Math.round(12-5*o+l),7,12);return{x:s.x,z:s.z,level:c,y:(c+1)*me,t:o}});let n=-1,i=-1;for(let s=0;s<this.path.length;s++){const r=this.path[s],o=ds(r.z);if(Math.abs(r.x-eo(r.z))<o+5.3)n<0&&(n=s),i=s;else if(n>=0&&i>=0&&s-i>5)break}if(n>=0){const s=this.path[Math.max(0,n-2)],r=this.path[Math.min(this.path.length-1,i+2)];let o=7;for(let h=Math.max(0,n-2);h<=Math.min(this.path.length-1,i+2);h++)o=Math.max(o,this.path[h].level);const l=r.x-s.x,c=r.z-s.z,u=Math.hypot(l,c);this.bridge={x:s.x,z:s.z,dirX:l/u,dirZ:c/u,length:u,deckY:(o+1)*me+.28,halfWidth:2.7}}}generateHeights(){const t=this.camp.x,e=this.camp.z,n=this.arena.x,i=this.arena.z;for(let s=0;s<xt;s++)for(let r=0;r<xt;r++){const o=this.worldX(r),l=this.worldZ(s);let c=8.4+this.fbm(o*.014,l*.014,4)*4.9+(1-Math.abs(this.fbm(o*.0055+7.3,l*.0055-2.1,3)))*2;const u=He(51,86,-o);c+=u*(8+10*this.ridged(o*.016,l*.016,3));const h=He(52,86,-l);c+=h*(7+9*this.ridged(o*.015+11.1,l*.015-3.2,3)),c+=He(78,94,o)*4.5,c+=He(78,94,l)*4.5,c=ee(c,4.6,37.5);const f=Math.abs(o-eo(l)),d=ds(l),g=1-He(d,d+6.2,f);c=Bt(c,2,g),this.riverDist[s*xt+r]=f;let x=1/0,p=this.path[0];for(let A=0;A<this.path.length;A++){const C=this.path[A],S=(C.x-o)*(C.x-o)+(C.z-l)*(C.z-l);S<x&&(x=S,p=C)}const m=Math.sqrt(x);this.pathDist[s*xt+r]=m;const _=(1-He(3.3,9.5,m))*(1-g);c=Bt(c,p.level,_);const y=Math.hypot(o-t,l-e),v=1-He(11.5,19,y);c=Bt(c,12,v);const w=Math.hypot(o-n,l-i),E=1-He(20,33,w);c=Bt(c,7,E),this.levels[s*xt+r]=ee(Math.round(c),2,38)}}classifyTerrain(){const t=this.arena.x,e=this.arena.z,n=this.camp.x,i=this.camp.z;for(let s=0;s<xt;s++)for(let r=0;r<xt;r++){const o=s*xt+r,l=this.worldX(r),c=this.worldZ(s),u=this.levels[o],h=this.pathDist[o],f=this.riverDist[o],d=ds(c),g=Math.hypot(l-t,c-e),x=Math.hypot(l-n,c-i),p=this.hash(r,s,2);let m;if(f<d+.2||u<=2)m="riverbed";else if(g<19.8)g<3.8||g>9.6&&g<11&&p>.32?m="rune":p<.16?m="moss":p<.27?m="ember":m="arena";else if(x<11.2)x<2.7||p<.2?m="path":p>.82?m="moss":m="grass";else if(h<3.25)m=p>.88?"gravel":"path";else if(f<d+2.3&&u<=5)m=p>.55?"sand":"gravel";else{const _=He(60,41,g+this.fbm(l*.05,c*.05,2)*9);u>=25?m="snow":u>=20||(l<-63||c<-61)&&u>=14?m="stone":_>.42?m=p>.9?"moss":"autumn":p>.9?m="moss":m="grass"}this.topKeys[o]=m}}subKey(t,e){return e===0?t:t==="riverbed"?e===1?"mud":"gravel":t==="sand"||t==="gravel"?e===1?"sand":"stone":t==="grass"||t==="autumn"||t==="moss"||t==="path"?e<=2?"dirt":"stone":(t==="arena"||t==="rune"||t==="ember")&&e<=2?"stone_dark":"stone"}buildTerrain(){const t=this.terrainBuilder,e=new Z;for(let n=0;n<xt;n++)for(let i=0;i<xt;i++){const s=n*xt+i,r=this.levels[s];let o=r;i>0&&(o=Math.min(o,this.levels[s-1])),i<xt-1&&(o=Math.min(o,this.levels[s+1])),n>0&&(o=Math.min(o,this.levels[s-xt])),n<xt-1&&(o=Math.min(o,this.levels[s+xt]));const l=Math.max(0,Math.min(r,o)-1),c=this.worldX(i),u=this.worldZ(n),h=this.topKeys[s],f=`t${Math.floor(i/38)}_${Math.floor(n/38)}`;for(let d=l;d<=r;d++){const g=d===r?h:this.subKey(h,r-d),x=.9+this.hash(i,n,d+11)*.16;e.setRGB(x,x,x*.97),t.add(g,c,(d+.5)*me,u,me,me,me,0,0,0,e,f)}}}cellTop(t,e){return(this.levels[e*xt+t]+1)*me}rawHeight(t,e){const n=ee(t/me+(xt-1)/2,0,xt-1.001),i=ee(e/me+(xt-1)/2,0,xt-1.001),s=Math.floor(n),r=Math.floor(i),o=n-s,l=i-r,c=this.cellTop(s,r),u=this.cellTop(s+1,r),h=this.cellTop(s,r+1),f=this.cellTop(s+1,r+1);return Bt(Bt(c,u,o),Bt(h,f,o),l)}getHeight(t,e){const n=this.rawHeight(t,e),i=this.bridge;if(i){const s=t-i.x,r=e-i.z,o=s*i.dirX+r*i.dirZ,l=-s*i.dirZ+r*i.dirX;if(Math.abs(l)<=i.halfWidth+.15){if(o>=0&&o<=i.length)return i.deckY;if(o>=-1.7&&o<0)return Bt(n,i.deckY,He(0,1,(o+1.7)/1.7));if(o>i.length&&o<=i.length+1.7)return Bt(i.deckY,Math.max(i.deckY,n),(o-i.length)/1.7)}if(o>-1.7&&o<i.length+1.7&&Math.abs(l)<i.halfWidth)return Math.max(n,i.deckY)}return n}isOnBridge(t,e){const n=this.bridge;if(!n)return!1;const i=t-n.x,s=e-n.z,r=i*n.dirX+s*n.dirZ,o=-i*n.dirZ+s*n.dirX;return r>=-.2&&r<=n.length+.2&&Math.abs(o)<=n.halfWidth}isWaterAt(t,e){return this.isOnBridge(t,e)?!1:this.rawHeight(t,e)<za-.15}surfaceAt(t,e){return this.topKeys[this.cellIndex(t,e)]}clampToWorld(t){t.x=ee(t.x,-81,81),t.z=ee(t.z,-81,81)}pathPointAt(t){const e=Gt(t)*(this.path.length-1),n=Math.min(this.path.length-1,Math.floor(e));return this.path[n]}bridgeCenter(){if(!this.bridge)return new R(20,15,36);const t=this.bridge;return new R(t.x+t.dirX*t.length*.5,t.deckY+2.2,t.z+t.dirZ*t.length*.5)}buildMinimap(){const e=document.createElement("canvas");e.width=e.height=320;const n=e.getContext("2d"),i=n.createImageData(320,320),s={grass:[93,125,65],moss:[81,111,72],autumn:[147,80,46],stone:[112,118,114],snow:[212,220,215],sand:[178,157,111],gravel:[125,126,113],path:[160,139,100],dirt:[106,76,52],mud:[72,58,44],riverbed:[41,84,86],arena:[87,89,83],rune:[129,104,66],ember:[78,65,60],brick:[95,99,96],basalt:[49,52,57],planks:[141,107,71],gravel2:[120,120,110]},r=(c,u,h)=>Math.max(u,Math.min(h,c));for(let c=0;c<320;c++)for(let u=0;u<320;u++){const h=(u/319*2-1)*ti,f=(c/319*2-1)*ti,d=r(Math.round(h/me+(xt-1)/2),0,xt-1),g=r(Math.round(f/me+(xt-1)/2),0,xt-1),x=this.topKeys[g*xt+d];let p=s[x]||[84,108,65];const m=this.levels[g*xt+d],_=this.levels[g*xt+r(d-1,0,xt-1)],y=this.levels[r(g-1,0,xt-1)*xt+d],v=r((m-_+(m-y))*16,-38,45);let w=p[0]+v,E=p[1]+v,A=p[2]+v;x==="riverbed"&&(w=44,E=104+(m===2?18:0),A=113),Math.max(Math.abs(h),Math.abs(f))>83&&(w*=.68,E*=.68,A*=.68);const C=this.hash(d,g,31)*12-6,S=(c*320+u)*4;i.data[S]=r(w+C,0,255),i.data[S+1]=r(E+C,0,255),i.data[S+2]=r(A+C,0,255),i.data[S+3]=255}n.putImageData(i,0,0),n.lineCap="round",n.lineJoin="round",n.strokeStyle="rgba(245, 218, 159, 0.82)",n.lineWidth=2.2,n.beginPath();for(let c=0;c<this.path.length;c+=2){const u=this.path[c],h=(u.x/ti*.5+.5)*320,f=(u.z/ti*.5+.5)*320;c===0?n.moveTo(h,f):n.lineTo(h,f)}n.stroke(),n.strokeStyle="rgba(30, 25, 20, 0.45)",n.lineWidth=4.5,n.globalCompositeOperation="destination-over",n.stroke(),n.globalCompositeOperation="source-over";const o=(this.arena.x/ti*.5+.5)*320,l=(this.arena.z/ti*.5+.5)*320;n.strokeStyle="rgba(255, 168, 87, 0.7)",n.lineWidth=1.5,n.beginPath(),n.arc(o,l,this.arenaRadius/ti*.5*320,0,yt),n.stroke(),this.minimapBase=e}makeGlowTexture(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.18,"rgba(255,255,255,0.95)"),n.addColorStop(.45,"rgba(255,255,255,0.32)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const i=new nr(t);return i.colorSpace=nn,i}ensureWindMaterial(){const t=this.materials.atlas.clone();t.alphaTest=.46,t.side=Ve,t.name="windy-foliage-cards",t.onBeforeCompile=e=>{e.uniforms.uWindTime=this.windUniform,e.vertexShader=`uniform float uWindTime;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 windOrigin = instanceMatrix[3].xyz;
          float windSway = sin(uWindTime * 1.65 + windOrigin.x * 0.37 + windOrigin.z * 0.29)
            + 0.35 * sin(uWindTime * 3.3 + windOrigin.x * 0.81);
          transformed.x += windSway * 0.085 * uv.y * uv.y;
          transformed.z += windSway * 0.032 * uv.y * uv.y;
        #endif`)},t.customProgramCacheKey=()=>"voxel-wind-cards",this.grassMat=t}localPoint(t,e,n,i,s){const r=Math.cos(n),o=Math.sin(n);return[t+i*r+s*o,e-i*o+s*r]}addLocal(t,e,n,i,s,r,o,l,c,u,h,f,d=0,g=0,x=0,p,m="structures"){const[_,y]=this.localPoint(n,s,r,o,c);t.add(e,_,i+l,y,u,h,f,d,r+g,x,p,m)}addCollider(t,e,n){this.colliders.push({x:t,z:e,r:n})}resolveCollisions(t,e,n=!1){for(let i=0;i<2;i++)for(const s of this.colliders){if(n&&Math.hypot(s.x-this.arena.x,s.z-this.arena.z)<19)continue;const r=t.x-s.x,o=t.z-s.z,l=e+s.r,c=r*r+o*o;if(c<l*l&&c>1e-6){const u=Math.sqrt(c),h=l-u;t.x+=r/u*h,t.z+=o/u*h}}}cellCenter(t,e){const n=ee(Math.round(t/me+(xt-1)/2),0,xt-1),i=ee(Math.round(e/me+(xt-1)/2),0,xt-1),s=i*xt+n;return{i:n,j:i,idx:s,x:this.worldX(n),z:this.worldZ(i),level:this.levels[s],top:this.cellTop(n,i),key:this.topKeys[s]}}validNature(t,e,n=5.5,i=27,s=14,r=3){const o=this.cellCenter(t,e);return o.key==="path"||o.key==="riverbed"||o.key==="arena"||o.key==="rune"||o.key==="ember"||this.pathDist[o.idx]<n||this.riverDist[o.idx]<ds(o.z)+r||Math.hypot(o.x-this.camp.x,o.z-this.camp.z)<s||Math.hypot(o.x-this.arena.x,o.z-this.arena.z)<i||Math.hypot(o.x-this.ancientTree.x,o.z-this.ancientTree.z)<12||this.isOnBridge(o.x,o.z)||Math.abs(o.x)>81||Math.abs(o.z)>81?null:o}buildFeatures(){const t=this.decorBuilder,e=new en("cang-ling-flora-52");this.buildAncientTree();const n=new Map,i=5.5,s=(l,c)=>`${Math.floor((l+100)/i)}_${Math.floor((c+100)/i)}`,r=(l,c,u)=>{const h=Math.floor((l+100)/i),f=Math.floor((c+100)/i);for(let d=-1;d<=1;d++)for(let g=-1;g<=1;g++){const x=n.get(`${h+d}_${f+g}`);if(x){for(const[p,m]of x)if((p-l)**2+(m-c)**2<u*u)return!1}}return!0},o=238;for(let l=0;l<4200&&this.treeCount<o;l++){const c=e.range(-81,81),u=e.range(-81,81),h=this.cellCenter(c,u),f=h.x,d=h.z,g=h.key==="snow";if(!["grass","moss","autumn","snow","stone"].includes(h.key)||g===!1&&h.level>=25||this.pathDist[h.idx]<6.2||this.riverDist[h.idx]<ds(d)+3.5||Math.hypot(f-this.camp.x,d-this.camp.z)<17||Math.hypot(f-this.arena.x,d-this.arena.z)<28.5||Math.hypot(f-this.ancientTree.x,d-this.ancientTree.z)<13||Math.abs(f)>82||Math.abs(d)>82||Math.max(Math.abs(h.level-this.levels[h.idx-1]),Math.abs(h.level-this.levels[h.idx+1]),Math.abs(h.level-this.levels[h.idx-xt]),Math.abs(h.level-this.levels[h.idx+xt]))>3||!r(f,d,g?3.6:4.3))continue;const m=He(61,41,Math.hypot(f-this.arena.x,d-this.arena.z)+this.fbm(f*.05,d*.05,2)*9);let _;g||h.level>=19&&e.chance(.8)?_="pineSnow":m>.4?_=e.chance(.72)?"maple":e.chance(.55)?"gold":"maple":h.level>=15||d<-26&&e.chance(.62)?_="pine":_=e.chance(.16)?"maple":e.chance(.08)?"gold":"oak";const y=e.range(.84,1.22)*(_==="oak"||_==="maple"?1.05:1),v=`f${Math.floor((f+100)/45)}_${Math.floor((d+100)/45)}`;this.buildTree(_,f,h.top,d,y,e,v);const w=n.get(s(f,d));w?w.push([f,d]):n.set(s(f,d),[[f,d]]),this.addCollider(f,d,.72*y),this.treeCount++}for(let l=0;l<260;l++){const c=e.range(-78,78),u=e.range(-78,78),h=this.validNature(c,u,4.6,27,12,2.6);if(!h||!["grass","moss","autumn"].includes(h.key))continue;const d=He(58,42,Math.hypot(c-this.arena.x,u-this.arena.z))>.35?["leaf_red","leaf_gold","leaf_dark_red"]:["leaf_green","leaf_green","leaf_gold"],g=e.int(3,6);for(let x=0;x<g;x++){const p=e.range(.75,1.25),m=e.range(.84,1.06);t.add(e.pick(d),h.x+e.range(-.8,.8),h.top+p*.36+e.range(0,.5),h.z+e.range(-.8,.8),p,p*.8,p,0,e.range(0,yt),0,new Z(m,m,m*.94),"bushes")}}for(let l=0;l<170;l++){const c=e.range(-78,78),u=e.range(-78,78),h=this.validNature(c,u,4.2,27,12,2.2);if(!h)continue;const f=e.int(3,7);let d=0;for(let g=0;g<f;g++){const x=e.range(.9,2.1),p=e.range(-1.3,1.3),m=e.range(-1.3,1.3);d=Math.max(d,Math.hypot(p,m)+x*.4);const _=["stone","stone_dark","moss","stone","basalt"];t.add(e.pick(_),h.x+p,h.top+x*.38+e.range(0,.45),h.z+m,x*e.range(.85,1.1),x*.8,x*e.range(.85,1.1),0,e.range(0,yt),0,new Z().setScalar(e.range(.82,1.04)),"rocks")}d>1.8&&this.addCollider(h.x,h.z,d*.72)}for(let l=0;l<80;l++){const c=e.range(-78,78),u=e.range(-78,78),h=this.validNature(c,u,4.6,27,12,3);if(!h||!["grass","moss","autumn"].includes(h.key))continue;const f=e.range(0,yt),d=e.range(2.6,4.2);t.add("log",h.x,h.top+.42,h.z,.72,.72,d,0,f,0,new Z(.82,.8,.76),"fallenlogs");for(let g=0;g<3;g++){const x=e.range(.16,.3);t.add(e.chance(.5)?"moss":"leaf_green",h.x+e.range(-1.2,1.2),h.top+.74,h.z+e.range(-1.4,1.4),x,.3,x,0,e.range(0,yt),0,new Z(.8,1,.8),"fallenlogs")}this.addCollider(h.x,h.z,.65)}for(let l=0;l<80;l++){const c=e.range(0,yt),u=e.range(22,35),h=this.arena.x+Math.cos(c)*u,f=this.arena.z+Math.sin(c)*u,d=this.validNature(h,f,4.2,20.5,14,2.4);if(!d||d.level<4||!e.chance(.6))continue;const g=e.int(2,3);for(let x=0;x<g;x++){const p=e.range(.45,1.15);t.add("ember_crystal",d.x+e.range(-.8,.8),d.top+p*.44,d.z+e.range(-.8,.8),e.range(.19,.31),p,e.range(.19,.31),e.range(-.28,.28),e.range(0,yt),e.range(-.3,.3),new Z(1,.85+x*.03,.72),"crystals")}this.addCollider(d.x,d.z,.62)}for(let l=0;l<40;l++){const c=e.range(0,yt),u=e.range(7.3,11.5),h=this.ancientTree.x+Math.cos(c)*u,f=this.ancientTree.z+Math.sin(c)*u,d=this.validNature(h,f,4.5,27,14,2.4);if(d)for(let g=0;g<e.int(3,4);g++){const x=e.range(.55,1.4);t.add("cyan_crystal",d.x+e.range(-.6,.6),d.top+x*.44,d.z+e.range(-.6,.6),e.range(.18,.3),x,e.range(.18,.3),e.range(-.3,.3),e.range(0,yt),e.range(-.3,.3),new Z(.82,1,.94),"crystals")}}this.buildGroundCards()}buildTree(t,e,n,i,s,r,o){const l=this.decorBuilder,c=t==="pine"||t==="pineSnow",u=c?r.int(8,11):r.int(5,7),h=me*s,f=me*(c?.48:.62)*s,d=new Z(.82+r.range(-.05,.08),.8,.78);for(let y=0;y<u;y++)l.add("log",e,n-.05+y*h+h*.5,i,f,h*1.01,f,0,r.range(-.08,.08),0,d,o);const g=c?3:4;for(let y=0;y<g;y++){const v=y/g*yt+r.range(-.4,.4),w=r.range(.9,1.3)*s;l.add("log",e+Math.cos(v)*w*.55,n+.27,i+Math.sin(v)*w*.55,f*.72,.3,w,0,-v,0,d,o)}const x=n+u*h-.2;let p;if(t==="maple"?p=["leaf_red","leaf_red","leaf_red","leaf_gold","leaf_dark_red"]:t==="gold"?p=["leaf_gold","leaf_gold","leaf_red","leaf_gold","leaf_dark_red"]:t==="pine"?p=["pine","pine","pine","pine_snow"]:t==="pineSnow"?p=["pine_snow","pine_snow","pine","pine_snow"]:p=["leaf_green","leaf_green","leaf_green","leaf_green","leaf_gold"],c){for(let w=0;w<5;w++){const E=(2.55-w*.45)*s*(.92+r.next()*.16),A=x+(.2+w*1.45)*s,C=1.25*s;for(let S=-E;S<=E+.01;S+=C)for(let M=-E;M<=E+.01;M+=C){const L=Math.hypot(S,M);if(L>E+.2||L>E*.65&&(Math.round(S/C)+Math.round(M/C)&1)!==0||r.chance(.08))continue;const I=r.range(1.35,1.7)*s,k=r.range(.82,1.05);l.add(r.pick(p),e+S+r.range(-.12,.12),A+r.range(-.2,.2),i+M+r.range(-.12,.12),I,I*.8,I,0,r.range(0,yt),0,new Z(k,k,k*.96),o)}}const v=1.15*s;l.add(p[0],e,x+(.2+5*1.45)*s,i,v,v*1.35,v,0,0,0,void 0,o);return}const m=[{dy:.65,r:2.45},{dy:2.15,r:3.06},{dy:3.65,r:2.75},{dy:4.95,r:1.65}];for(let y=0;y<m.length;y++){const v=m[y],w=v.r*s,E=1.52*s,A=x+v.dy*s+.7;for(let C=-w;C<=w+.01;C+=E)for(let S=-w;S<=w+.01;S+=E){const M=Math.hypot(C,S);if(M>w+.15||M>w*.74&&r.chance(.42)||r.chance(.1+y*.025))continue;const I=r.range(1.5,2)*s,k=r.range(.8,1.08);l.add(r.pick(p),e+C+r.range(-.18,.18),A+r.range(-.22,.22),i+S+r.range(-.18,.18),I,I*r.range(.72,.9),I,0,r.range(0,yt),0,new Z(k,k,k*.93),o)}}const _=1.55*s;l.add(p[0],e,x+6.1*s+.6,i,_,_*.9,_,0,r.range(0,yt),0,void 0,o)}buildAncientTree(){const t=this.decorBuilder,e=new en("elderwood-heart-1"),n=this.cellCenter(this.ancientTree.x,this.ancientTree.z),i=n.x,s=n.z,r=n.top;this.ancientTree.set(i,r,s),this.addCollider(i,s,3.1);const o="elderwood",l=new Z(.9,.88,.83);for(let h=0;h<15;h++)for(const f of[-.86,.86])for(const d of[-.86,.86])t.add("ancient_log",i+f,r-.2+h*me+me*.5,s+d,1.78,me*1.015,1.78,0,h%3*.05,0,l,o);for(let h=0;h<10;h++){const f=h/10*yt+e.range(-.25,.25);for(let d=0;d<3;d++){const g=2.4+d*1.5,x=1.5-d*.35,p=i+Math.cos(f)*g,m=s+Math.sin(f)*g,_=this.rawHeight(p,m);t.add("ancient_log",p,_+x*.35,m,2.1-d*.25,x,1.9-d*.2,0,-f,.12,new Z(.84,.86,.78),o)}}for(let h=0;h<12;h++){const f=e.range(0,yt),d=r+e.range(3.5,18),g=2.15;t.add("ancient_log",i+Math.cos(f)*g,d,s+Math.sin(f)*g,e.range(1.3,2.2),e.range(1.4,2.6),e.range(1.2,1.9),e.range(-.2,.2),f,0,l,o),h%2===0&&t.add("cyan_crystal",i+Math.cos(f)*2.9,d+.2,s+Math.sin(f)*2.9,.3,e.range(.8,1.6),.3,0,f,e.range(-.3,.3),new Z(.8,1,.95),o)}const c=[{dy:20,r:7},{dy:23.3,r:9.2},{dy:26.8,r:8.4},{dy:30,r:6.2},{dy:32.8,r:3.6}],u=["ancient_leaf","ancient_leaf","leaf_green","ancient_leaf","leaf_green"];for(let h=0;h<c.length;h++){const f=c[h],d=2.55;for(let g=-f.r;g<=f.r+.01;g+=d)for(let x=-f.r;x<=f.r+.01;x+=d){const p=Math.hypot(g,x);if(p>f.r+.4||p>f.r*.72&&e.chance(.4)||e.chance(.12))continue;const m=e.range(2.6,3.5)*(.9+(f.r-p)/f.r*.22),_=e.range(.82,1.06);t.add(e.pick(u),i+g+e.range(-.45,.45),r+f.dy+e.range(-.55,.55),s+x+e.range(-.45,.45),m,m*e.range(.55,.75),m,0,e.range(0,yt),0,new Z(_,_*1.02,_*.96),o)}}for(let h=0;h<34;h++){const f=e.range(0,yt),d=e.range(4,8.4),g=i+Math.cos(f)*d,x=s+Math.sin(f)*d,p=r+e.range(21,26.5),m=e.int(2,5),_=h%3===0;for(let y=0;y<m;y++)_?t.add("cyan_crystal",g+e.range(-.15,.15),p-y*.65,x+e.range(-.15,.15),.16,.62,.16,0,0,0,new Z(.72,1,.92),o):t.add("leaf_green",g,p-y*.72,x,.42,.68,.42,0,e.range(0,yt),0,new Z(.62,.92,.78),o)}for(let h=0;h<26;h++){const f=e.range(0,yt),d=e.range(3.8,7.2),g=i+Math.cos(f)*d,x=s+Math.sin(f)*d,p=this.rawHeight(g,x);h%3===0?t.add("cyan_crystal",g,p+e.range(.45,.9),x,.24,e.range(.5,1.2),.24,0,e.range(0,yt),e.range(-.2,.2),new Z(.8,1,.95),o):t.add("moss",g,p+.07,x,e.range(1,1.7),.11,e.range(1,1.7),0,e.range(0,yt),0,new Z(.78,.98,.88),o)}}buildGroundCards(){const t=new en("meadow-cards-9"),e=new Map,n=(h,f)=>{let d=e.get(h);d||(d=[],e.set(h,d)),d.push(f)},i={green:[new Z(.86,1,.76),new Z(.96,.98,.78),new Z(.74,.93,.72)],autumn:[new Z(1.02,.8,.55),new Z(.92,.7,.48),new Z(1.04,.9,.63)],reed:[new Z(.9,.95,.68),new Z(.82,.84,.62),new Z(1,.9,.68)]};let s=0,r=0,o=0,l=0;for(let h=0;h<1e4&&s+r<3900;h++){const f=t.range(-81,81),d=t.range(-81,81),g=ee(Math.round(f/me+(xt-1)/2),0,xt-1),x=ee(Math.round(d/me+(xt-1)/2),0,xt-1),p=x*xt+g,m=this.topKeys[p];if(m!=="grass"&&m!=="moss"&&m!=="autumn"||this.pathDist[p]<2.25)continue;const _=this.cellTop(g,x),y=this.worldX(g)+t.range(-.62,.62),v=this.worldZ(x)+t.range(-.62,.62);if(Math.hypot(y-this.arena.x,v-this.arena.z)<21.5||Math.hypot(y-this.camp.x,v-this.camp.z)<7.5||this.isOnBridge(y,v))continue;const w=m==="autumn",E=t.range(.75,1.35);n(B.GRASS_BLADE,{x:y,y:_,z:v,s:E,h:t.range(.75,1.45),ry:t.range(0,yt),col:t.pick(w?i.autumn:i.green).clone().multiplyScalar(t.range(.86,1.05))}),w?r++:s++}for(let h=0;h<4200&&o<360;h++){const f=t.range(-80,80),d=t.range(-80,80),g=ee(Math.round(d/me+(xt-1)/2),0,xt-1),x=ee(Math.round(f/me+(xt-1)/2),0,xt-1),p=x*xt+g,m=ds(this.worldZ(x));if(this.riverDist[p]<m+.3||this.riverDist[p]>m+2.9||this.pathDist[p]<4.2)continue;const _=this.worldX(g)+t.range(-.6,.6),y=this.worldZ(x)+t.range(-.6,.6);this.isOnBridge(_,y)||(n(B.REED,{x:_,y:this.cellTop(g,x),z:y,s:t.range(.8,1.25),h:t.range(1,1.65),ry:t.range(0,yt),col:t.pick(i.reed).clone().multiplyScalar(t.range(.85,1.05))}),o++)}for(let h=0;h<5e3&&l<470;h++){const f=t.range(-80,80),d=t.range(-80,80),g=ee(Math.round(f/me+(xt-1)/2),0,xt-1),x=ee(Math.round(d/me+(xt-1)/2),0,xt-1),p=x*xt+g,m=this.topKeys[p];if(m!=="grass"&&m!=="moss"&&m!=="autumn"||this.pathDist[p]<2.7)continue;const _=this.worldX(g)+t.range(-.55,.55),y=this.worldZ(x)+t.range(-.55,.55);if(Math.hypot(_-this.arena.x,y-this.arena.z)<22||Math.hypot(_-this.camp.x,y-this.camp.z)<8.5)continue;const v=t.chance(.62)?B.FLOWER_CYAN:t.chance(.5)?B.FLOWER_GOLD:B.FLOWER_RED;n(v,{x:_,y:this.cellTop(g,x),z:y,s:t.range(.72,1.15),h:t.range(.8,1.2),ry:t.range(0,yt),col:new Z(1,1,1)}),l++}const c={[B.GRASS_BLADE]:[.46,.82],[B.REED]:[.57,1.22],[B.FLOWER_GOLD]:[.5,.62],[B.FLOWER_CYAN]:[.5,.62],[B.FLOWER_RED]:[.5,.62]},u=new Be;for(const[h,f]of e){const[d,g]=c[h],x=l1(h,d,g),p=new $o(x,this.grassMat,f.length);p.name=`cards-${h}`;for(let m=0;m<f.length;m++){const _=f[m];u.position.set(_.x,_.y+.01,_.z),u.rotation.set(0,_.ry,0),u.scale.set(_.s,_.s*_.h,_.s),u.updateMatrix(),p.setMatrixAt(m,u.matrix),p.setColorAt(m,_.col)}p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),p.castShadow=!1,p.receiveShadow=!1,p.computeBoundingSphere(),this.scene.add(p),this.grassCount+=f.length}}buildCamp(){const t=this.decorBuilder,e=new en("mist-camp-31"),n=this.campY,i="camp",s=new Z(.76,.72,.66),r=new Z(1.02,.9,.8),o=45.5,l=66,c=Math.atan2(55.2-o,60.8-l),u=n;this.addLocal(t,"planks",o,u,l,c,0,.09,0,7.2,.14,7,0,0,0,r,i),this.addLocal(t,"cloth",o,u,l,c,0,1.65,-3.55,6.7,3.2,.2,0,0,0,r,i),this.addLocal(t,"roof",o,u,l,c,1.86,2.08,0,4.75,.24,7.5,0,0,-.75,r,i),this.addLocal(t,"roof",o,u,l,c,-1.86,2.08,0,4.75,.24,7.5,0,0,.75,r,i);for(const M of[-2.35,0,2.35])this.addLocal(t,"cloth",o,u,l,c,1.77,2.14,M,4.65,.27,.34,0,0,-.75,r,i),this.addLocal(t,"cloth",o,u,l,c,-1.77,2.14,M,4.65,.27,.34,0,0,.75,r,i);this.addLocal(t,"log",o,u,l,c,0,3.78,0,.26,.26,7.85,0,0,0,s,i);for(const M of[-3.25,3.25])for(const L of[-3.35,3.35])this.addLocal(t,"log",o,u,l,c,M,1.62,L,.28,3.3,.28,0,0,0,s,i);this.addLocal(t,"cloth",o,u,l,c,-2.45,1.72,3.48,1.85,2.7,.16,0,0,.12,r,i),this.addLocal(t,"cloth",o,u,l,c,2.45,1.72,3.48,1.85,2.7,.16,0,0,-.12,r,i),this.addLocal(t,"cloth",o,u,l,c,1.25,.34,-1.45,1.6,.26,3.1,0,0,0,new Z(.86,.86,.88),i),this.addLocal(t,"roof",o,u,l,c,1.3,.53,-.2,1.55,.16,1.45,0,0,0,r,i),this.addLocal(t,"gold",o,u,l,c,1.35,.66,-2.55,.75,.2,.48,0,0,0,void 0,i),this.addLocal(t,"planks",o,u,l,c,-1.55,.58,-2.2,1.45,.9,.9,0,0,0,s,i),this.addLocal(t,"gold",o,u,l,c,-1.55,1.06,-2.2,1.5,.08,.95,0,0,0,void 0,i),this.addLocal(t,"lantern",o,u,l,c,0,2.95,2.6,.32,.44,.32,0,0,0,void 0,i),this.addLocal(t,"log",o,u,l,c,0,3.2,2.6,.06,.55,.06,0,0,0,s,i),this.addCollider(o,l,3.55);const h=55.2,f=60.8,d=this.getHeight(h,f);for(let M=0;M<9;M++){const L=M/9*yt;t.add("stone",h+Math.cos(L)*1.22,d+.25,f+Math.sin(L)*1.22,.62,.44,.56,e.range(-.1,.1),L,0,new Z().setScalar(e.range(.8,1.02)),i)}t.add("log",h,d+.36,f,.28,.28,1.65,.5,.6,0,s,i),t.add("log",h,d+.4,f,.28,.28,1.65,-.5,2.2,0,s,i);for(let M=0;M<4;M++)t.add("ember",h+e.range(-.4,.4),d+.36,f+e.range(-.4,.4),.42,.24,.4,0,e.range(0,yt),0,void 0,i);const g=new ne;g.position.set(h,d+.5,f),this.scene.add(g);const x=[],p=new Rn(1,1,1);for(let M=0;M<7;M++){const L=new le(p,M%3===0?this.materials.lantern:this.materials.ember);L.position.set(e.range(-.3,.3),.12+M*.05,e.range(-.3,.3)),L.scale.setScalar(e.range(.16,.34)),L.userData.base=L.scale.x,L.userData.phase=e.range(0,yt),L.castShadow=!1,g.add(L),x.push(L)}const m=new el(16751442,54,25,2);m.position.set(h,d+1.65,f),this.scene.add(m),this.campfire={pos:new R(h,d,f),flames:x,light:m,baseY:d},this.addCollider(h,f,1);for(const[M,L,I]of[[-2.7,.8,.5],[2.4,2.1,-.3],[-.4,-3,1.2]]){const k=h+M,H=f+L;t.add("log",k,this.getHeight(k,H)+.42,H,.55,.55,2.25,0,I,0,s,i)}const _=57.7,y=64.5,v=this.getHeight(_,y);t.add("planks",_,v+.68,y,1.38,1.36,1.38,0,.12,0,r,i),t.add("planks",_+.35,v+1.68,y-.15,.94,.94,.94,0,.5,0,s,i),t.add("planks",_-1.35,v+.46,y+.25,.9,.92,.9,0,-.2,0,r,i),t.add("gold",_-1.35,v+.95,y+.25,.92,.08,.92,0,-.2,0,void 0,i),t.add("log",_+.02,v+.68,y+.71,1.38,.18,.1,0,.12,0,s,i),t.add("gold",_+.06,v+.66,y+.79,.25,.3,.1,0,.12,0,void 0,i),this.addCollider(_,y,1.25),t.add("basalt",h+1.9,d+.55,f-.8,.8,.8,.8,0,.3,0,new Z(.8,.8,.85),i),t.add("gold",h+1.9,d+.99,f-.8,.86,.1,.86,0,.3,0,void 0,i);const w=48.4,E=58.6,A=this.getHeight(w,E),C=Math.atan2(55.2-w,60.8-E);for(const M of[-1.15,1.15])this.addLocal(t,"log",w,A,E,C,M,1.15,0,.26,2.3,.26,0,0,0,s,i);this.addLocal(t,"log",w,A,E,C,0,2.2,0,2.8,.22,.22,0,0,0,s,i);for(let M=-1;M<=1;M++)this.addLocal(t,"stone_dark",w,A,E,C,M*.78,1.42,.14,.2,1.45,.1,0,0,.05,new Z(.86,.9,.95),i),this.addLocal(t,"gold",w,A,E,C,M*.78,.72,.14,.54,.12,.16,0,0,.05,void 0,i),this.addLocal(t,"log",w,A,E,C,M*.78,.42,.14,.13,.52,.13,0,0,.05,s,i);this.addCollider(w,E,1.2);const S=[[60.1,62.9,-.4],[48.1,54.5,.35],[42.3,68.8,-.6]];for(const[M,L,I]of S){const k=this.getHeight(M,L);t.add("log",M,k+3.2,L,.24,6.4,.24,0,0,0,s,i),t.add("gold",M,k+6.52,L,.42,.3,.42,0,0,0,void 0,i),t.add("gold",M,k+6.2,L,2.1,.14,.14,0,I,0,void 0,i);const H=Math.cos(I),G=Math.sin(I),K=M+.88*H,$=L-.88*G;t.add("banner",K,k+5,$,1.65,2.25,.1,0,I,0,r,i),this.addCollider(M,L,.35)}}buildBridge(){const t=this.bridge;if(!t)return;const e=this.decorBuilder,n=new en("mirror-bridge-11"),i=Math.atan2(t.dirX,t.dirZ),s="bridge",r=new Z(.74,.68,.6),o=Math.ceil(t.length/.98),l=t.length/o;for(let u=0;u<o;u++){const h=(u+.5)*l,f=t.x+t.dirX*h,d=t.z+t.dirZ*h,g=n.range(.82,1.04);e.add(u%6===3?"log":"planks",f,t.deckY-.11,d,t.halfWidth*2+n.range(-.1,.12),.22,l+.06,0,i+n.range(-.012,.012),0,new Z(g,g*.96,g*.88),s)}for(const u of[-1,1])this.addLocal(e,"log",t.x,t.deckY,t.z,i,u*(t.halfWidth-.42),-.35,t.length/2,.34,.42,t.length,0,0,0,r,s);const c=[.35,t.length*.34,t.length*.67,t.length-.35];for(const u of[-1,1]){for(const h of c){const f=u*(t.halfWidth-.18),[d,g]=this.localPoint(t.x,t.z,i,f,h),x=t.deckY+1.55,p=Math.min(this.rawHeight(d,g)-.2,t.deckY-.25),m=Math.ceil((x-p)/1.5),_=(x-p)/m;for(let y=0;y<m;y++)e.add("log",d,p+(y+.5)*_,g,.23,_+.02,.23,0,0,0,r,s);e.add("lantern",d,x+.25,g,.36,.44,.36,0,0,0,void 0,s),this.addCollider(d,g,.34)}for(let h=0;h<c.length-1;h++){const f=c[h],d=c[h+1],g=Math.ceil((d-f)/1.4);for(let x=0;x<g;x++){const p=f+(x+.5)*(d-f)/g,m=u*(t.halfWidth-.18),[_,y]=this.localPoint(t.x,t.z,i,m,p);e.add("log",_,t.deckY+1.25,y,.17,.17,(d-f)/g+.05,0,i,0,r,s),x%2===0&&e.add("log",_,t.deckY+.55,y,.16,.16,(d-f)/g+.05,0,i,0,r,s),x%2===0&&this.addCollider(_,y,.3)}}}for(const u of[-1.25,t.length+1.25])for(const h of[-1,0,1]){const[f,d]=this.localPoint(t.x,t.z,i,h*1.45,u),g=this.getHeight(f,d);e.add("brick",f,g+.07,d,1.36,.16,1.2,0,i,0,new Z(.88,.88,.8),s)}for(const u of[-2.9,t.length+2.9])for(const h of[-1,1]){const[f,d]=this.localPoint(t.x,t.z,i,h*3.15,u),g=this.getHeight(f,d);e.add("log",f,g+1,d,.24,2,.24,0,0,0,r,s),e.add("lantern",f,g+2.2,d,.42,.5,.42,0,0,0,void 0,s),this.addCollider(f,d,.3)}}addRuneRing(t,e,n,i,s=.07){const r=new ta(t,e,96,1),o=new ri({color:n,transparent:!0,opacity:i,blending:$e,depthWrite:!1,side:Ve,toneMapped:!0}),l=new le(r,o);return l.rotation.x=-Math.PI/2,l.position.set(this.arena.x,this.arenaY+s,this.arena.z),l.renderOrder=3,l.userData.baseOpacity=i,this.scene.add(l),this.runeMats.push(o),this.runeRings.push(l),l}buildArena(){const t=this.decorBuilder,e=new en("emberhorn-court-88"),n=this.arena.x,i=this.arena.z,s=this.arenaY,r=new Z(.9,.9,.86),o=new Z(.8,.82,.85),l="court";this.addRuneRing(8.25,8.72,16748354,.62),this.addRuneRing(13.2,13.44,16743738,.32),this.addRuneRing(2.25,2.5,16752720,.4);for(let A=0;A<8;A++){const C=A/8*yt+Math.PI/8;t.add("lantern",n+Math.cos(C)*10.55,s+.07,i+Math.sin(C)*10.55,.88,.06,.88,0,C+Math.PI/4,0,new Z(1,.5,.28),l)}for(let A=0;A<18;A++){const C=e.range(0,yt),S=e.range(6,19),M=n+Math.cos(C)*S,L=i+Math.sin(C)*S,I=e.range(.28,.9);t.add(e.chance(.5)?"stone_dark":"basalt",M,s+I*.25,L,I*e.range(.8,1.6),I*.55,I,e.range(-.3,.3),e.range(0,yt),e.range(-.25,.25),new Z().setScalar(e.range(.78,1.02)),l)}this.arenaGlow=new el(16744250,this.arenaGlowBase,40,2),this.arenaGlow.position.set(n,s+4.2,i),this.scene.add(this.arenaGlow),this.path[this.path.length-1];let c=this.path.length-1;for(let A=this.path.length-1;A>=0;A--){const C=this.path[A];if(Math.hypot(C.x-n,C.z-i)>=16.2){c=A;break}}const u=this.path[c],h=n-u.x,f=i-u.z,d=Math.hypot(h,f)||1,g=h/d,x=f/d,p=Math.atan2(g,x),m=s,_=u.x,y=u.z;this.gate={x:_,z:y,y:m,yaw:p,dirX:g,dirZ:x};const v=5;for(const A of[-1,1]){const C=A*v;this.addLocal(t,"stone_dark",_,m,y,p,C,.62,0,3.25,1.24,3.4,0,0,0,r,l);for(let k=0;k<4;k++){const H=1.24+(k+.5)*3.35;this.addLocal(t,k===2?"brick":"stone_dark",_,m,y,p,C,H,0,2.18,3.36,2.72,0,0,0,r,l)}this.addLocal(t,"rune",_,m,y,p,C,5.65,0,2.28,.95,2.84,0,0,0,void 0,l),this.addLocal(t,"rune",_,m,y,p,C,12.15,0,2.28,.85,2.84,0,0,0,void 0,l),this.addLocal(t,"stone_dark",_,m,y,p,C+A*1.3,1.4,0,1.3,2.8,3.25,0,0,0,o,l),this.addLocal(t,"stone_dark",_,m,y,p,C+A*1.15,3.7,0,.9,1.8,2.95,0,0,0,o,l),this.addLocal(t,"brick",_,m,y,p,C,14.86,0,2.9,.88,3.35,0,0,0,r,l),this.addLocal(t,"gold",_,m,y,p,C,15.48,0,.72,.35,.72,0,0,0,void 0,l);const[S,M]=this.localPoint(_,y,p,C,0);this.addCollider(S,M,1.75);const[L,I]=this.localPoint(_,y,p,C+A*1.2,0);this.addCollider(L,I,1.2)}this.addLocal(t,"stone_dark",_,m,y,p,0,17.42,0,12.3,2.1,2.95,0,0,0,r,l),this.addLocal(t,"brick",_,m,y,p,0,18.65,0,13.7,.56,3.4,0,0,0,r,l),this.addLocal(t,"stone_dark",_,m,y,p,4.9,19.48,0,1.9,1.2,2.6,0,0,.1,o,l),this.addLocal(t,"stone_dark",_,m,y,p,-5.9,19.25,.2,1.25,.65,2.1,.2,0,-.25,o,l),this.addLocal(t,"gold",_,m,y,p,0,19.05,0,5.4,.26,3,0,0,0,void 0,l),this.addLocal(t,"rune",_,m,y,p,0,17.42,1.55,3.8,1.25,.16,0,0,0,void 0,l),this.addLocal(t,"rune",_,m,y,p,0,17.42,-1.55,3.8,1.25,.16,0,0,0,void 0,l);for(const A of[-1,1])this.addLocal(t,"gold",_,m,y,p,A*3.55,16.42,.2,1.4,.14,.14,0,0,0,void 0,l),this.addLocal(t,"banner",_,m,y,p,A*3.55,14.8,.18,1.22,3.1,.12,0,0,0,void 0,l),this.addLocal(t,"banner",_,m,y,p,A*3.55,14.8,-.18,1.22,3.1,.12,0,0,0,void 0,l);for(const A of[-1,1])for(const C of[2,-1.6]){const[S,M]=this.localPoint(_,y,p,A*7.6,C),L=this.getHeight(S,M);t.add("stone_dark",S,L+.55,M,.9,1.1,.9,0,.2,0,r,l),t.add("basalt",S,L+1.3,M,1.25,.5,1.25,0,.2,0,o,l),t.add("ember",S,L+1.62,M,.75,.25,.75,0,.2,0,void 0,l),this.addCollider(S,M,.65)}const w=Math.atan2(y-i,_-n),E=[11.8,8.4,13.6,6.6,10.4,9,12.8,7.3];for(let A=0;A<8;A++){const C=w+Math.PI/8+A/8*yt,S=17.9,M=n+Math.cos(C)*S,L=i+Math.sin(C)*S,I=E[A],k=C+Math.PI/4;t.add("stone_dark",M,s+.65,L,3,1.3,3,0,k,0,r,l);const H=I-1.6,G=Math.max(2,Math.round(H/2.6)),K=H/G;for(let $=0;$<G;$++){const q=1.3+($+.5)*K,lt=1-$*.035,ft=$===Math.floor(G*.55);t.add(ft?"rune":$===G-1&&I>9?"stone_dark":"basalt",M,s+q,L,1.92*lt,K+.02,2.12*lt,0,k,0,r,l)}if(I>9)t.add("gold",M,s+I+.16,L,1.35,.26,1.5,0,k,0,void 0,l),t.add("lantern",M,s+I+.66,L,.45,.62,.45,0,k,0,new Z(1,.58,.32),l);else{t.add("basalt",M+.5,s+I+.25,L-.35,1.25,.95,1.4,.26,k,.34,o,l);for(let $=0;$<3;$++){const q=M+1.6+$*.35,lt=L+.5-$*.55;t.add("basalt",q,s+.28,lt,.8-$*.15,.55,.75-$*.12,.2,k+$,.2,o,l)}}this.addCollider(M,L,1.45)}this.buildDragonGraveyard(n-20.5,i+9.5,.72)}buildDragonGraveyard(t,e,n){const i=this.decorBuilder,s="graveyard",r=this.getHeight(t,e),o=new Z(.98,.93,.82),l=new Z(.22,.2,.18),c=4.6,u=r+1.25;for(let f=0;f<6;f++){const d=-5.6+f*2.05,g=.86+Math.sin(f/5*Math.PI)*.25,x=c*g;this.addLocal(i,"bone",t,u,e,n,0,x,d,1.7,.46,.52,0,0,0,o,s);for(const p of[-1,1])for(let m=0;m<4;m++){const _=(m+.5)*.41,y=p*x*Math.sin(_),v=x*Math.cos(_);this.addLocal(i,"bone",t,u,e,n,y,v,d,x*.43,.44,.5,0,0,-p*_,o,s)}this.addLocal(i,"bone",t,u,e,n,0,x+.6,d+.8,.55,1.1,.62,.2,0,0,o,s)}for(let f=0;f<8;f++)this.addLocal(i,"bone",t,u,e,n,0,.1,-6.2+f*1.7,.7,.66,1.8,0,0,0,o,s);const h=7.2;this.addLocal(i,"bone",t,u,e,n,0,1,h,3.4,2.3,3.1,.05,0,0,o,s),this.addLocal(i,"bone",t,u,e,n,0,.35,h+2.15,2.2,1.15,2.3,.1,0,0,o,s),this.addLocal(i,"stone_dark",t,u,e,n,0,.32,h+2.3,2.35,.3,1.9,0,0,0,l,s);for(const f of[-1,1])this.addLocal(i,"basalt",t,u,e,n,f*.88,1.42,h+1.55,.62,.4,.26,0,0,0,l,s),this.addLocal(i,"bone",t,u,e,n,f*1.65,2.35,h-.4,.64,2.2,.64,0,0,f*.72,o,s),this.addLocal(i,"bone",t,u,e,n,f*2.4,3.6,h-.9,.46,2,.46,.2,0,f*.2,o,s),this.addLocal(i,"bone",t,u,e,n,f*2.8,4.75,h-1.35,.3,1.3,.3,.3,0,-f*.45,o,s);for(let f=0;f<9;f++){const d=f/9*yt,g=6.4+f%3*.8,x=t+Math.cos(d)*g,p=e+Math.sin(d)*g,m=this.getHeight(x,p);i.add(f%2?"stone_dark":"bone",x,m+.2,p,.7+f%3*.22,.42,.8,.2,d,.2,f%2?l:o,s)}}makeSignTexture(t,e){const n=document.createElement("canvas");n.width=1024,n.height=300;const i=n.getContext("2d");i.clearRect(0,0,1024,300),i.textAlign="center",i.textBaseline="middle";const s=i.createLinearGradient(0,0,0,300);s.addColorStop(0,"rgba(14, 17, 18, 0.86)"),s.addColorStop(1,"rgba(10, 12, 13, 0.92)"),i.fillStyle=s,i.fillRect(18,22,988,256),i.strokeStyle="rgba(215, 177, 108, 0.82)",i.lineWidth=3,i.strokeRect(28,32,968,236),i.strokeStyle="rgba(215, 177, 108, 0.35)",i.lineWidth=1,i.strokeRect(38,42,948,216),i.fillStyle="#d7b16c";for(const[o,l]of[[28,32],[996,32],[28,268],[996,268]])i.beginPath(),i.arc(o,l,5,0,yt),i.fill();i.font='900 124px "Songti SC", "STSong", "Noto Serif SC", "SimSun", serif',i.letterSpacing="12px",i.shadowColor="rgba(0,0,0,0.75)",i.shadowBlur=12,i.shadowOffsetY=5,i.fillStyle="#f5e9d2",i.fillText(t,512,137),i.shadowBlur=0,i.shadowOffsetY=0,i.font='600 30px "Cinzel", "Times New Roman", serif',i.letterSpacing="6px",i.fillStyle="#d2ab6a",i.fillText(e.toUpperCase(),512,228);const r=new nr(n);return r.colorSpace=nn,r.anisotropy=4,r}placeSign(t,e,n,i,s,r,o=4.6,l=!0){const c=this.decorBuilder,u=o/3.4,h="signs",f=new Z(.72,.67,.58);c.add("log",n,r,i,o+.55,u+.34,.32,0,s,0,f,h),c.add("gold",n,r+u/2+.27,i,o+.76,.14,.42,0,s,0,void 0,h),c.add("gold",n,r-u/2-.27,i,o+.76,.14,.42,0,s,0,void 0,h);for(const m of l?[-1,1]:[]){const[_,y]=this.localPoint(n,i,s,m*o*.34,0),v=this.getHeight(_,y),w=r+u*.28,E=Math.max(1,Math.ceil((w-v)/1.55));for(let A=0;A<E;A++){const C=(w-v)/E;c.add("log",_,v+(A+.5)*C,y,.28,C+.03,.28,0,0,0,f,h)}this.addCollider(_,y,.32)}const d=new ri({map:this.makeSignTexture(t,e),transparent:!0,side:Ve,toneMapped:!1,depthWrite:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),g=new le(new yi(o*.98,o*.98/1024*300),d),x=Math.sin(s),p=Math.cos(s);g.position.set(n+x*.19,r,i+p*.19),g.rotation.y=s,g.renderOrder=2,this.scene.add(g)}buildSigns(){const t=[["赤枫谷","Ember Maple Vale",.7,-4.3,4.4],["古树岭","Elderwood Rise",.48,4.3,4.6],["雾隐营地","Hunters’ Rest",.045,-4.7,4.4]];for(const[e,n,i,s,r]of t){const o=ee(Math.round(i*(this.path.length-1)),2,this.path.length-3),l=this.path[o],c=this.path[o-2],u=this.path[o+2];let h=u.x-c.x,f=u.z-c.z;const d=Math.hypot(h,f)||1;h/=d,f/=d;const g=f,x=-h,p=l.x+g*s,m=l.z+x*s,_=this.getHeight(p,m)+3.55,y=Math.atan2(l.x-p,l.z-m);this.placeSign(e,n,p,m,y,_,r)}if(this.gate){const e=this.gate,n=1.62,i=e.x-e.dirX*n,s=e.z-e.dirZ*n;this.placeSign("烬角王庭","Court of the Emberhorn",i,s,e.yaw+Math.PI,e.y+17.42,6.6,!1)}}buildPickups(){const t=new oe({color:5209409,roughness:.85}),e=new oe({color:7315538,roughness:.85}),n=new oe({color:16756828,emissive:12077590,emissiveIntensity:.65,roughness:.42,metalness:.05}),i=new oe({color:16768924,emissive:16753214,emissiveIntensity:1.35,roughness:.3,metalness:.05}),s=new jo({map:this.scoutTexture,color:16757339,transparent:!0,opacity:.2,blending:$e,depthWrite:!1,fog:!1}),r=new Rn(1,1,1),o=[.235,.47,.655,.815];for(let l=0;l<o.length;l++){let c=o[l],u=this.pathPointAt(c),h=l%2===0?1:-1,f=0,d=0,g=0;for(let y=0;y<8;y++){const v=ee(Math.round(c*(this.path.length-1)),3,this.path.length-4);u=this.path[v];const w=this.path[v+2].x-this.path[v-2].x,E=this.path[v+2].z-this.path[v-2].z,A=Math.hypot(w,E)||1;if(f=u.x+E/A*3.9*h,d=u.z+-w/A*3.9*h,g=this.getHeight(f,d),g>za+.8&&!this.isOnBridge(f,d))break;c+=.025,h=-h}const x=new ne;x.position.set(f,g,d),x.userData.baseY=g;const p=new le(r,t);p.scale.set(.13,1.05,.13),p.position.y=.54,x.add(p);for(const[y,v,w,E,A]of[[-.3,.45,0,.85,.2],[.3,.58,.05,-.85,.4],[.05,.36,-.28,.6,1.5]]){const C=new le(r,e);C.scale.set(.62,.11,.24),C.position.set(y,v,w),C.rotation.set(0,A,E),x.add(C)}for(let y=0;y<6;y++){const v=y/6*yt,w=new le(r,n);w.scale.set(.2,.36,.18),w.position.set(Math.cos(v)*.3,1.04+.06*Math.cos(y*2),Math.sin(v)*.3),w.rotation.set(.42*Math.sin(v),v,.62*Math.cos(v)),x.add(w)}const m=new le(r,i);m.scale.setScalar(.22),m.position.y=1.12,x.add(m);const _=new vc(s);_.scale.set(1.35,1.35,1),_.position.y=1.05,x.add(_);for(let y=0;y<5;y++){const v=y/5*yt,w=new le(r,i);w.scale.set(.1,.07,.1),w.position.set(Math.cos(v)*.82,.1,Math.sin(v)*.82),x.add(w)}this.scene.add(x),this.pickups.push({kind:"flower",name:"炎晶花",pos:new R(f,g+1.2,d),group:x,collected:!1,phase:l*1.7})}}buildEnvironment(){this.hemi=new Qu(13034226,5526079,1.12),this.scene.add(this.hemi),this.sun=new Dc(16765602,3.6),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.left=-58,this.sun.shadow.camera.right=58,this.sun.shadow.camera.top=58,this.sun.shadow.camera.bottom=-58,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=230,this.sun.shadow.bias=-35e-5,this.sun.shadow.normalBias=.045,this.scene.add(this.sun),this.scene.add(this.sun.target),this.fill=new Dc(8826326,.68),this.fill.position.set(55,38,-42),this.scene.add(this.fill);const t=`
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
      }`;this.skyMat=new ke({uniforms:{uZenith:{value:new Z("#17486f")},uMid:{value:new Z("#4f8aa8")},uHorizon:{value:new Z("#ffb172")},uGround:{value:new Z("#66776d")},uSunColor:{value:new Z("#ffd79a")},uSunDir:{value:this.sunDir.clone()},uTime:{value:0}},vertexShader:t,fragmentShader:e,side:un,depthWrite:!1,depthTest:!1,fog:!1}),this.sky=new le(new Rl(1,40,24),this.skyMat),this.sky.frustumCulled=!1,this.sky.renderOrder=-1e3,this.scene.add(this.sky);const n=new jo({map:this.scoutTexture,color:16761731,transparent:!0,opacity:.62,blending:$e,depthWrite:!1,depthTest:!0,fog:!1});this.sunSprite=new vc(n),this.sunSprite.scale.set(120,120,1),this.scene.add(this.sunSprite);const i=`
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
      }`;this.waterMat=new ke({uniforms:{uTime:{value:0},uDeep:{value:new Z("#0b3741")},uShallow:{value:new Z("#23868b")},uSkyLow:{value:new Z("#f3b480")},uSkyHigh:{value:new Z("#5b93b4")},uSunColor:{value:new Z("#ffd59a")},uSunDir:{value:this.sunDir.clone()},uFogColor:{value:this.scene.fog.color.clone()},uFogDensity:{value:this.scene.fog.density}},vertexShader:i,fragmentShader:s,transparent:!0,depthWrite:!1,side:Ve}),this.water=new le(new yi(440,440,1,1),this.waterMat),this.water.rotation.x=-Math.PI/2,this.water.position.set(0,za,0),this.water.renderOrder=1,this.water.frustumCulled=!1,this.scene.add(this.water),this.buildFarMountains(),this.buildClouds(),this.buildBirds(),this.buildAtmosphere()}buildFarMountains(){const t=new en("far-ridges-14"),e=[],n=new Z("#496870"),i=new Z("#668286"),s=new Z("#8b9f9c"),r=new Z("#e4e7dc"),o=21;for(let h=0;h<o;h++){const f=h/o*yt+t.range(-.12,.12),d=t.range(142,215),g=Math.cos(f)*d,x=Math.sin(f)*d,p=Math.max(0,Math.cos(f)*-.7+Math.sin(f)*-.7),m=t.range(46,86)+p*32,_=m*t.range(.52,.72),y=5,v=[.3,.25,.2,.15,.1];let w=-12,E=_;for(let A=0;A<y;A++){const C=m*v[A],S=E*(A===y-1?.12:.76),M=new El(S,E,C,4,1,!1);M.rotateY(Math.PI/4+t.range(-.16,.16)),M.translate(g+t.range(-3.5,3.5),w+C/2,x+t.range(-3.5,3.5));const L=M.getAttribute("position"),I=new Float32Array(L.count*3),k=A<2?n:A<4?i:m>92?r:s;for(let H=0;H<L.count;H++){const G=(L.getY(H)-w)/C,K=k.clone().lerp(A>=3&&m>100?r:s,Gt(G*.35+A*.09));I[H*3]=K.r,I[H*3+1]=K.g,I[H*3+2]=K.b}M.setAttribute("color",new Ae(I,3)),e.push(M),w+=C,E=S}}const l=e1(e,!1);for(const h of e)h.dispose();if(!l)return;const c=new Rc({vertexColors:!0,flatShading:!0}),u=new le(l,c);u.name="far-mountains",u.frustumCulled=!1,this.farGroup.add(u),this.scene.add(this.farGroup)}buildClouds(){const t=new en("chunky-clouds-3"),e=220,n=new Rn(1,1,1),i=new Rc({color:16777215,emissive:7692622,emissiveIntensity:.4,transparent:!0,opacity:.9,depthWrite:!1,fog:!1}),s=new $o(n,i,e);s.name="voxel-clouds",s.frustumCulled=!1,s.renderOrder=-30;const r=new Be,o=new Z;let l=0;for(let c=0;c<32&&l<e-6;c++){const u=t.range(0,yt),h=t.range(110,270),f=Math.cos(u)*h,d=Math.sin(u)*h,g=t.range(62,105)+h*.08,x=t.int(4,6);for(let p=0;p<x&&l<e;p++){const m=t.range(13,26),_=t.range(2.4,4.8),y=t.range(8,17);r.position.set(f+t.range(-18,18),g+t.range(-2.4,2.4),d+t.range(-10,10)),r.scale.set(m,_,y),r.rotation.set(0,t.range(-.4,.4),0),r.updateMatrix(),s.setMatrixAt(l,r.matrix);const v=.9+Math.sin(u-2.3)*.06+t.range(-.03,.03);o.setRGB(v,v*.9,v*.8),s.setColorAt(l,o),l++}}s.count=l,s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),this.cloudMesh=s,this.scene.add(s)}buildBirds(){const t=new en("crag-birds-2"),e=new ri({color:2569263,side:Ve}),n=new Rn(1,1,1);for(let i=0;i<8;i++){const s=new ne,r=new ne,o=new ne,l=new le(n,e),c=new le(n,e);l.scale.set(1.25,.055,.34),l.position.x=-.625,c.scale.set(1.25,.055,.34),c.position.x=.625,r.add(l),o.add(c),s.add(r,o),s.scale.setScalar(t.range(.75,1.3)),this.scene.add(s),this.birds.push({group:s,wingL:r,wingR:o,a:t.range(0,yt),r:t.range(36,86),y:t.range(32,58),speed:t.range(.055,.1)*(t.chance(.5)?1:-1),phase:t.range(0,yt)})}}buildAtmosphere(){const t=new en("spirit-lights-77"),e=[],n=(p,m,_,y,v,w)=>{for(let E=0;E<y;E++){const A=t.range(0,yt),C=t.range(v,w);e.push({x0:p+Math.cos(A)*C,z0:m+Math.sin(A)*C,y0:_+t.range(.8,6),r:t.range(.5,2.6),speed:t.range(.3,1),phase:t.range(0,yt)})}};n(this.ancientTree.x,this.ancientTree.z,this.ancientTree.y,44,4,12),n(this.arena.x,this.arena.z,this.arenaY,34,8,25),n(this.camp.x,this.camp.z,this.campY,12,3,10);for(let p=0;p<38;p++){const m=t.range(-78,78),_=eo(m)+t.range(-9,9);e.push({x0:_,z0:m,y0:Math.max(za+.4,this.rawHeight(_,m)+.7),r:t.range(.5,2.3),speed:t.range(.25,.8),phase:t.range(0,yt)})}for(let p=0;p<44;p++){const m=t.range(-75,75),_=t.range(-75,75);e.push({x0:m,z0:_,y0:this.rawHeight(m,_)+t.range(.8,3.4),r:t.range(.5,2.2),speed:t.range(.25,.75),phase:t.range(0,yt)})}const i=new Float32Array(e.length*3),s=new Float32Array(e.length*3),r=[new Z("#ffe6a4"),new Z("#bfffc6"),new Z("#9df5e1"),new Z("#ffd07a")];for(let p=0;p<e.length;p++){i[p*3]=e[p].x0,i[p*3+1]=e[p].y0,i[p*3+2]=e[p].z0;const m=r[p%r.length];s[p*3]=m.r,s[p*3+1]=m.g,s[p*3+2]=m.b}const o=new De;o.setAttribute("position",new Ae(i,3)),o.setAttribute("color",new Ae(s,3));const l=new Jo({size:.48,map:this.scoutTexture,transparent:!0,opacity:.82,blending:$e,depthWrite:!1,vertexColors:!0,sizeAttenuation:!0,fog:!1});this.fireflies=new tl(o,l),this.fireflies.frustumCulled=!1,this.fireflies.renderOrder=5,this.scene.add(this.fireflies),this.fireflyData=e;const c=34;this.scoutflyData=[];for(let p=0;p<c;p++)this.scoutflyData.push({t:.045+p/c*.92,offset:(p%2===0?1:-1)*(.9+p%5*.38),lift:2.1+p%4*.38,speed:.007+p%3*.002,phase:t.range(0,yt)});const u=new Float32Array(c*3),h=new Float32Array(c*3),f=new Z("#ffe096"),d=new Z("#8cf4df");for(let p=0;p<c;p++){const m=p%3===0?d:f;h[p*3]=m.r,h[p*3+1]=m.g,h[p*3+2]=m.b}const g=new De;g.setAttribute("position",new Ae(u,3)),g.setAttribute("color",new Ae(h,3));const x=new Jo({size:.62,map:this.scoutTexture,transparent:!0,opacity:.9,blending:$e,depthWrite:!1,vertexColors:!0,sizeAttenuation:!0,fog:!1});this.scoutflies=new tl(g,x),this.scoutflies.frustumCulled=!1,this.scoutflies.renderOrder=5,this.scene.add(this.scoutflies)}finalizeDecor(){if(this.decorFinalized)return;const t=this.terrainBuilder.build(this.scene,this.materials),e=this.decorBuilder.build(this.scene,this.materials);this.instanceCount=t.instances+e.instances+this.grassCount,this.drawCallsBefore=t.meshes+e.meshes,this.decorFinalized=!0}update(t,e,n,i){if(this.timeAcc=e,this.lastPlayerPos.copy(n),this.windUniform.value=e,this.skyMat&&(this.skyMat.uniforms.uTime.value=e,this.sky.position.copy(i),this.sunSprite.position.copy(i).addScaledVector(this.sunDir,520),this.waterMat.uniforms.uTime.value=e,this.cloudMesh&&(this.cloudMesh.rotation.y=e*.0022)),this.sun){const s=Math.round(n.x/2)*2,r=Math.round(n.z/2)*2;this.sun.position.set(s+this.sunDir.x*95,this.sunDir.y*95,r+this.sunDir.z*95),this.sun.target.position.set(s,0,r),this.sun.target.updateMatrixWorld()}if(this.campfire){const s=this.campfire;s.light.intensity=50+Math.sin(e*11.3)*8+Math.sin(e*19.7)*4;for(let r=0;r<s.flames.length;r++){const o=s.flames[r],l=o.userData.phase,c=o.userData.base;o.position.y=.18+Math.abs(Math.sin(e*5.2+l))*.62+r*.045,o.scale.set(c*(.6+.35*Math.sin(e*7.5+l)),c*(.8+1.15*Math.abs(Math.sin(e*5.5+l))),c*(.6+.35*Math.cos(e*6.1+l))),o.rotation.y=e*1.2+l}}this.arenaGlow&&(this.arenaGlow.intensity=this.arenaGlowBase*(.82+.18*Math.sin(e*2.1))+this.arenaHeat*95);for(let s=0;s<this.runeMats.length;s++){const r=this.runeMats[s],o=r.userData.baseOpacity??r.opacity;r.userData.baseOpacity===void 0&&(r.userData.baseOpacity=r.opacity),r.opacity=o*(.76+.24*Math.sin(e*1.8+s*1.3))+this.arenaHeat*.18}for(const s of this.birds){s.a+=s.speed*t,s.group.position.set(Math.cos(s.a)*s.r,s.y+Math.sin(s.a*2+s.phase)*3.2,-8+Math.sin(s.a)*s.r),s.group.rotation.y=-s.a+(s.speed<0?Math.PI:0);const r=Math.sin(e*4.6+s.phase)*.42;s.wingL.rotation.z=.16+r,s.wingR.rotation.z=-.16-r}if(this.fireflies){const s=this.fireflies.geometry.getAttribute("position");for(let r=0;r<this.fireflyData.length;r++){const o=this.fireflyData[r];s.setXYZ(r,o.x0+Math.cos(e*o.speed+o.phase)*o.r+Math.sin(e*.7+o.phase)*.7,o.y0+Math.sin(e*1.15+o.phase*2)*.62,o.z0+Math.sin(e*o.speed*.83+o.phase)*o.r)}s.needsUpdate=!0}if(this.scoutflies){const s=this.scoutflies.geometry.getAttribute("position");for(let r=0;r<this.scoutflyData.length;r++){const o=this.scoutflyData[r],c=(.035+((o.t-.035+e*o.speed)%.94+.94)%.94)*(this.path.length-1),u=Math.floor(c),h=Math.min(this.path.length-1,u+1),f=this.path[u],d=this.path[h],g=c-u,x=Bt(f.x,d.x,g),p=Bt(f.z,d.z,g),m=d.x-f.x,_=d.z-f.z,y=Math.hypot(m,_)||1,v=o.offset+Math.sin(e*.8+o.phase)*.5;s.setXYZ(r,x+_/y*v+Math.cos(e*.5+o.phase)*.35,Bt(f.y,d.y,g)+o.lift+Math.sin(e*1.6+o.phase)*.42,p+-m/y*v+Math.sin(e*.45+o.phase)*.35)}s.needsUpdate=!0}for(const s of this.pickups){if(s.collected)continue;const r=s.group.userData.baseY??s.group.position.y;s.group.userData.baseY===void 0&&(s.group.userData.baseY=r),s.group.position.y=r+Math.sin(e*1.5+s.phase)*.07,s.group.rotation.y+=t*.35}}}class gh{points;geo;mat;particles=[];max;pos;col;size;alpha;scaleUniform={value:800};constructor(t,e,n,i){this.max=e,this.geo=new De,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.geo.setAttribute("position",new Ae(this.pos,3).setUsage(ei)),this.geo.setAttribute("aColor",new Ae(this.col,3).setUsage(ei)),this.geo.setAttribute("aSize",new Ae(this.size,1).setUsage(ei)),this.geo.setAttribute("aAlpha",new Ae(this.alpha,1).setUsage(ei)),this.geo.setDrawRange(0,0),this.mat=new ke({uniforms:{uScale:this.scaleUniform,uSoft:{value:n?.25:.55}},vertexShader:`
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
        }`,transparent:!0,depthWrite:!1,blending:n?$e:Bi}),this.points=new tl(this.geo,this.mat),this.points.name=i,this.points.frustumCulled=!1,this.points.renderOrder=n?8:7,t.add(this.points)}setScale(t){this.scaleUniform.value=t}emit(t){this.particles.length>=this.max&&this.particles.shift(),this.particles.push(t)}update(t){const e=this.particles;let n=0;for(let i=0;i<e.length&&n<this.max;i++){const s=e[i];if(s.life-=t,s.life<=0)continue;s.vy-=s.gravity*t;const r=Math.max(0,1-s.drag*t);s.vx*=r,s.vz*=r,s.vy*=r,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,e[n++]=s;const o=1-s.life/s.maxLife,l=n-1;this.pos[l*3]=s.x,this.pos[l*3+1]=s.y,this.pos[l*3+2]=s.z;const c=Bt(1,s.grow,o);this.size[l]=s.size*c,this.col[l*3]=s.r,this.col[l*3+1]=s.g,this.col[l*3+2]=s.b;const u=o<.12?o/.12:Math.pow(1-(o-.12)/.88,1.35);this.alpha[l]=Math.max(0,u)*s.alpha}e.length=n,this.geo.setDrawRange(0,n),this.geo.getAttribute("position").needsUpdate=!0,this.geo.getAttribute("aColor").needsUpdate=!0,this.geo.getAttribute("aSize").needsUpdate=!0,this.geo.getAttribute("aAlpha").needsUpdate=!0}}class d1{lines;geo;pos;col;parts=[];max;constructor(t,e){this.max=e,this.geo=new De,this.pos=new Float32Array(e*6),this.col=new Float32Array(e*6),this.geo.setAttribute("position",new Ae(this.pos,3).setUsage(ei)),this.geo.setAttribute("color",new Ae(this.col,3).setUsage(ei)),this.geo.setDrawRange(0,0);const n=new n0({vertexColors:!0,transparent:!0,opacity:.95,blending:$e,depthWrite:!1,toneMapped:!0});this.lines=new Yu(this.geo,n),this.lines.name="spark-streaks",this.lines.frustumCulled=!1,this.lines.renderOrder=8,t.add(this.lines)}emit(t,e,n,i,s,r,o,l,c,u,h,f=6,d=.5){this.parts.length>=this.max&&this.parts.shift(),this.parts.push({x:t,y:e,z:n,vx:i,vy:s,vz:r,life:o,maxLife:o,stretch:h,r:l,g:c,b:u,gravity:f,drag:d})}update(t){const e=this.parts;let n=0;for(let i=0;i<e.length&&n<this.max;i++){const s=e[i];if(s.life-=t,s.life<=0)continue;s.vy-=s.gravity*t;const r=Math.max(0,1-s.drag*t);s.vx*=r,s.vy*=r,s.vz*=r,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,e[n]=s;const o=Math.min(1,s.life/s.maxLife*1.8),l=n*6;this.pos[l]=s.x,this.pos[l+1]=s.y,this.pos[l+2]=s.z,this.pos[l+3]=s.x-s.vx*s.stretch,this.pos[l+4]=s.y-s.vy*s.stretch,this.pos[l+5]=s.z-s.vz*s.stretch,this.col[l]=s.r*o,this.col[l+1]=s.g*o,this.col[l+2]=s.b*o,this.col[l+3]=s.r*o*.15,this.col[l+4]=s.g*o*.15,this.col[l+5]=s.b*o*.15,n++}e.length=n,this.geo.setDrawRange(0,n*2),this.geo.getAttribute("position").needsUpdate=!0,this.geo.getAttribute("color").needsUpdate=!0}}const xh=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,vh=`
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
  }`;function f1(){const e=[],n=[],i=[];for(let r=0;r<=36;r++){const o=r/36,l=(o-.5)*2.42,c=.7+.11*Math.pow(Math.abs(Math.cos(l*1.2)),1.4)-.04*Math.abs(Math.sin(l));for(const u of[c,1])e.push(Math.sin(l)*u,0,Math.cos(l)*u),n.push(o,u===c?0:1);if(r<36){const u=r*2;i.push(u,u+1,u+2,u+1,u+3,u+2)}}const s=new De;return s.setAttribute("position",new de(e,3)),s.setAttribute("uv",new de(n,2)),s.setIndex(i),s.computeVertexNormals(),s}function p1(a=28){const t=[0,0,0],e=[0],n=[0],i=[];for(let r=0;r<=a;r++){const l=(r/a-.5)*2;t.push(Math.sin(l)*1,0,Math.cos(l)*1),e.push(1),n.push(l)}for(let r=1;r<=a;r++)i.push(0,r,r+1);const s=new De;return s.setAttribute("position",new de(t,3)),s.setAttribute("aRad",new de(e,1)),s.setAttribute("aSide",new de(n,1)),s.setIndex(i),s}const _h=`
  attribute float aRad;
  attribute float aSide;
  varying float vRad;
  varying float vSide;
  varying vec2 vUv2;
  void main() {
    vRad = aRad; vSide = aSide; vUv2 = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`,yh=`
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
  }`;class m1{scene;hot;soft;streak;rng=new en("combat-fx-3");slashGeo=f1();sectorGeos={};circleGeo=(()=>{const t=new yi(2,2);return t.rotateX(-Math.PI/2),t.setAttribute("aRad",new de(new Float32Array(t.attributes.position.count),1)),t.setAttribute("aSide",new de(new Float32Array(t.attributes.position.count),1)),t})();slashes=[];travels=[];waves=[];teleHandles=new Set;ambientClock=0;smokeClock=0;leafClock=0;worldRef=null;scale=800;constructor(t){this.scene=t,this.hot=new gh(t,1e3,!0,"hot-particles"),this.soft=new gh(t,520,!1,"soft-particles"),this.streak=new d1(t,320)}resize(t,e){this.scale=t*.5/Math.tan(e*Math.PI/180/2),this.hot.setScale(this.scale),this.soft.setScale(this.scale)}burst(t,e={}){const{count:n=16,colors:i=["#ffb347","#ff7a2e","#ffe2a0"],speed:s=[2,7],up:r=2.5,size:o=[.12,.32],life:l=[.35,.8],gravity:c=5,drag:u=1.2,grow:h=.5,alpha:f=1,spread:d=.3,variance:g=.55}=e,x=i.map(p=>new Z(p));for(let p=0;p<n;p++){const m=this.rng.range(0,yt),_=this.rng.range(-.3,1.2),y=this.rng.range(s[0],s[1]),v=x[p%x.length],w=1+this.rng.range(0,g);this.hot.emit({x:t.x+this.rng.range(-d,d),y:t.y+this.rng.range(-d*.5,d),z:t.z+this.rng.range(-d,d),vx:Math.cos(m)*Math.cos(_)*y,vy:Math.sin(_)*y+r*.35,vz:Math.sin(m)*Math.cos(_)*y,life:this.rng.range(l[0],l[1]),maxLife:l[1],size:this.rng.range(o[0],o[1]),grow:h,r:v.r*w,g:v.g*w,b:v.b*w,alpha:f,gravity:c,drag:u})}}dust(t,e=10,n=2.5,i="#b6a17f"){const s=new Z(i);for(let r=0;r<e;r++){const o=this.rng.range(0,yt),l=this.rng.range(0,n),c=this.rng.range(.8,1.7);this.soft.emit({x:t.x+Math.cos(o)*l,y:t.y+this.rng.range(.1,.7),z:t.z+Math.sin(o)*l,vx:Math.cos(o)*this.rng.range(.4,1.5),vy:this.rng.range(.5,1.6),vz:Math.sin(o)*this.rng.range(.4,1.5),life:c,maxLife:c,size:this.rng.range(.7,1.45),grow:1.8,r:s.r,g:s.g,b:s.b,alpha:this.rng.range(.2,.4),gravity:-.15,drag:1.3})}}dustRing(t,e,n=18,i="#bca585"){const s=new Z(i);for(let r=0;r<n;r++){const o=r/n*yt+this.rng.range(-.22,.22),l=e*this.rng.range(.72,1.04),c=this.rng.range(.9,2.7),u=this.rng.range(.65,1.25);this.soft.emit({x:t.x+Math.cos(o)*l,y:t.y+this.rng.range(.05,.32),z:t.z+Math.sin(o)*l,vx:Math.cos(o)*c,vy:this.rng.range(.25,1.05),vz:Math.sin(o)*c,life:u,maxLife:u,size:this.rng.range(.55,1.05),grow:2.1,r:s.r,g:s.g,b:s.b,alpha:this.rng.range(.24,.42),gravity:-.08,drag:1.4})}}streaks(t,e,n=12,i={}){const{colors:s=["#ffd38f","#ff9a48","#fff2d8"],speed:r=[5,14],life:o=[.18,.45],stretch:l=.032,spread:c=.6,gravity:u=6,drag:h=.45,spreadRadius:f=.22}=i,d=e.clone().normalize(),g=Math.abs(d.y)>.9?new R(1,0,0):new R(0,1,0),x=new R().crossVectors(d,g).normalize(),p=new R().crossVectors(d,x),m=s.map(_=>new Z(_));for(let _=0;_<n;_++){const y=Math.sqrt(this.rng.next())*c,v=this.rng.range(0,yt),w=d.x*Math.cos(y)+(x.x*Math.cos(v)+p.x*Math.sin(v))*Math.sin(y),E=d.y*Math.cos(y)+(x.y*Math.cos(v)+p.y*Math.sin(v))*Math.sin(y),A=d.z*Math.cos(y)+(x.z*Math.cos(v)+p.z*Math.sin(v))*Math.sin(y),C=this.rng.range(r[0],r[1]),S=m[_%m.length],M=this.rng.range(1.25,2.3);this.streak.emit(t.x+this.rng.range(-f,f),t.y+this.rng.range(-f,f),t.z+this.rng.range(-f,f),w*C,E*C,A*C,this.rng.range(o[0],o[1]),S.r*M,S.g*M,S.b*M,l*this.rng.range(.75,1.25),u,h)}}gather(t,e,n=["#9ffff0","#ffe2a1","#ffffff"],i=3){const s=n.map(r=>new Z(r));for(let r=0;r<i;r++){const o=this.rng.range(0,yt),l=this.rng.range(e*.7,e),c=t.y+this.rng.range(-.5,1.15),u=this.rng.range(-1.4,1.4),h=s[r%s.length],f=this.rng.range(1.2,2),d=this.rng.range(.28,.5);this.hot.emit({x:t.x+Math.cos(o)*l,y:c,z:t.z+Math.sin(o)*l,vx:-Math.cos(o)*l*3.5-Math.sin(o)*u,vy:this.rng.range(.35,1.7),vz:-Math.sin(o)*l*3.5+Math.cos(o)*u,life:d,maxLife:d,size:this.rng.range(.065,.16),grow:.55,r:h.r*f,g:h.g*f,b:h.b*f,alpha:.95,gravity:-.35,drag:1.6})}}impactFlash(t,e="#ffe2a6",n=1){const i=new Z(e),s=.13;this.hot.emit({x:t.x,y:t.y,z:t.z,vx:0,vy:0,vz:0,life:s,maxLife:s,size:.5*n,grow:2.8,r:i.r*2.5,g:i.g*2.5,b:i.b*2.5,alpha:1,gravity:0,drag:0})}smoke(t,e="#8d8580",n=1){const i=new Z(e),s=this.rng.range(2.2,3.6);this.soft.emit({x:t.x+this.rng.range(-.25,.25),y:t.y,z:t.z+this.rng.range(-.25,.25),vx:this.rng.range(-.25,.25)+.25,vy:this.rng.range(.65,1.15)*n,vz:this.rng.range(-.2,.3),life:s,maxLife:s,size:this.rng.range(.5,.8),grow:2.7,r:i.r,g:i.g,b:i.b,alpha:this.rng.range(.14,.26),gravity:-.12,drag:.4})}fireBurst(t,e,n=.38,i=6){for(let s=0;s<i;s++){const r=this.rng.range(-n,n),o=this.rng.range(5.5,9.5),l=e.x*Math.cos(r)-e.z*Math.sin(r),c=e.x*Math.sin(r)+e.z*Math.cos(r),u=this.rng.range(.3,.62),h=this.rng.chance(.4);this.hot.emit({x:t.x+this.rng.range(-.3,.3),y:t.y+this.rng.range(-.2,.5),z:t.z+this.rng.range(-.3,.3),vx:l*o,vy:this.rng.range(.2,1.4),vz:c*o,life:u,maxLife:u,size:this.rng.range(.3,h?.72:.5),grow:1.7,r:h?2.1:1.7,g:h?1.05:.42,b:h?.36:.1,alpha:.95,gravity:-.9,drag:1})}}spawnSlash(t,e,n={}){const{range:i=3.4,heavy:s=!1,dir:r=1,color:o=s?"#89fff0":"#c9fff3",tilt:l=-.2}=n,c=new ne,u=[],h=s?2:1;for(let d=0;d<h;d++){const g=new ke({uniforms:{uColor:{value:new Z(o)},uOpacity:{value:.9}},vertexShader:xh,fragmentShader:vh,transparent:!0,depthWrite:!1,blending:$e,side:Ve}),x=new le(this.slashGeo,g);x.scale.setScalar(d===0?1:.72),x.rotation.x=d===0?-.08:.1,x.position.y=d===0?0:.12,x.renderOrder=9,c.add(x),u.push(g)}c.position.set(t.x,t.y,t.z),c.rotation.y=e+r*.55,c.rotation.x=l,c.scale.setScalar(i*.82),this.scene.add(c),this.slashes.push({group:c,mats:u,t:0,life:s?.42:.27,range:i,sweep:r*-1.5,yaw:e+r*.55,tilt:l});const f=new Z(o);for(let d=0;d<(s?12:6);d++){const g=e+r*this.rng.range(-.75,.95),x=i*this.rng.range(.62,.96),p=this.rng.range(.18,.36),m=this.rng.range(1.4,2.4);this.hot.emit({x:t.x+Math.sin(g)*x,y:t.y+this.rng.range(-.15,.32),z:t.z+Math.cos(g)*x,vx:Math.cos(g)*this.rng.range(.8,2.6)*r,vy:this.rng.range(.2,1.6),vz:-Math.sin(g)*this.rng.range(.8,2.6)*r,life:p,maxLife:p,size:this.rng.range(.045,.12),grow:.45,r:f.r*m,g:f.g*m,b:f.b*m,alpha:.9,gravity:1.6,drag:1.4})}}spawnShockwave(t,e,n="#ff9145",i=.55,s=.6,r=.16){const o=new ta(1-r,1,72,1),l=new ri({color:n,transparent:!0,opacity:.86,blending:$e,depthWrite:!1,side:Ve}),c=new le(o,l);c.rotation.x=-Math.PI/2,c.position.copy(t),c.position.y+=.12,c.scale.setScalar(s),c.renderOrder=6,this.scene.add(c);const u=new ta(.38,1,72,1),h=new ri({color:n,transparent:!0,opacity:.24,blending:$e,depthWrite:!1,side:Ve}),f=new le(u,h);f.rotation.x=-Math.PI/2,f.position.copy(c.position),f.position.y-=.012,f.scale.setScalar(s*1.02),f.renderOrder=5,this.scene.add(f),this.waves.push({mesh:c,mat:l,halo:f,haloMat:h,t:0,life:i,from:s,to:e,baseOpacity:.86})}spawnTravelingSlash(t,e,n=13.5,i=30,s="#8ffff0"){const r=new ne,o=[],l=[s,"#ffe2a1","#fff4d6"];for(let c=0;c<3;c++){const u=new ke({uniforms:{uColor:{value:new Z(l[c])},uOpacity:{value:.92}},vertexShader:xh,fragmentShader:vh,transparent:!0,depthWrite:!1,blending:$e,side:Ve}),h=new le(this.slashGeo,u);h.rotation.x=-Math.PI/2,h.scale.setScalar(c===0?1:c===1?.72:.46),h.position.y=c===0?0:c===1?.32:.55,h.renderOrder=9,r.add(h),o.push(u)}r.position.set(t.x,t.y+.75,t.z),r.rotation.y=e,r.scale.set(2.3,2.8,2.3),this.scene.add(r),this.travels.push({group:r,mats:o,t:0,life:n/i,speed:i,dirX:Math.sin(e),dirZ:Math.cos(e)})}spawnTelegraph(t){const e=t.color??16739117,n={uColor:{value:new Z(e)},uProgress:{value:0},uTime:{value:0},uOpacity:{value:.9}};let i;if(t.shape==="circle"){const r=new ke({uniforms:n,vertexShader:_h,fragmentShader:yh,transparent:!0,depthWrite:!1,blending:$e,side:Ve});i=new le(this.circleGeo,r),i.rotation.x=-Math.PI/2,i.position.set(t.x,t.y+.085,t.z),i.scale.set(t.radius??4.5,1,t.radius??4.5)}else{const r=new ke({uniforms:n,vertexShader:_h,fragmentShader:yh,transparent:!0,depthWrite:!1,blending:$e,side:Ve});if(r.defines={CONE_MODE:1},i=new le(this.sectorGeos.sector??(this.sectorGeos.sector=p1(30)),r),i.position.set(t.x,t.y+.09,t.z),i.rotation.y=t.yaw??0,i.scale.set(t.length??10,1,t.length??10),i.userData.halfAngle=t.halfAngle??.35,t.halfAngle!==void 0){const o=t.halfAngle.toFixed(3);this.sectorGeos[o]||(this.sectorGeos[o]=g1(t.halfAngle)),i.geometry=this.sectorGeos[o]}}i.renderOrder=4,i.frustumCulled=!1,this.scene.add(i);const s={mesh:i,setProgress:r=>{n.uProgress.value=Gt(r)},remove:()=>{this.scene.remove(i),i.material.dispose(),this.teleHandles.delete(s)}};return this.teleHandles.add(s),s}update(t,e,n,i){for(const s of this.teleHandles){const r=s.mesh.material.uniforms;r.uTime.value=e}for(let s=this.slashes.length-1;s>=0;s--){const r=this.slashes[s];r.t+=t;const o=Gt(r.t/r.life),l=r.range*(.82+xs(o)*.36);r.group.scale.setScalar(l),r.group.rotation.y=r.yaw+r.sweep*xs(o);const c=Math.pow(1-o,1.35);for(let u=0;u<r.mats.length;u++)r.mats[u].uniforms.uOpacity.value=c*(u===0?.92:.55);if(o>=1){this.scene.remove(r.group);for(const u of r.mats)u.dispose();this.slashes.splice(s,1)}}for(let s=this.waves.length-1;s>=0;s--){const r=this.waves[s];r.t+=t;const o=Gt(r.t/r.life),l=Bt(r.from,r.to,xs(o));r.mesh.scale.set(l,l,1),r.mat.opacity=r.baseOpacity*Math.pow(1-o,1.6),r.halo.scale.set(l*1.08,l*1.08,1),r.haloMat.opacity=.24*Math.pow(1-o,1.25),o>=1&&(this.scene.remove(r.mesh),r.mesh.geometry.dispose(),r.mat.dispose(),this.scene.remove(r.halo),r.halo.geometry.dispose(),r.haloMat.dispose(),this.waves.splice(s,1))}for(let s=this.travels.length-1;s>=0;s--){const r=this.travels[s];r.t+=t;const o=Gt(r.t/r.life);r.group.position.x+=r.dirX*r.speed*t,r.group.position.z+=r.dirZ*r.speed*t;const l=(1-Math.pow(o,2.5))*.96,c=[.98,.56,.3];for(let h=0;h<r.mats.length;h++)r.mats[h].uniforms.uOpacity.value=l*(c[h]??.3);r.group.scale.set(2.3+o*.3,2.8+o*.2,2.3+o*.3);const u=this.rng.chance(.55)?[1.1,2.1,1.9]:[2.2,1.65,.85];for(let h=0;h<2;h++){const f=this.rng.range(.2,.42);this.hot.emit({x:r.group.position.x-r.dirX*this.rng.range(.2,2.8)+this.rng.range(-1.1,1.1),y:r.group.position.y+this.rng.range(.25,2.35),z:r.group.position.z-r.dirZ*this.rng.range(.2,2.8)+this.rng.range(-.8,.8),vx:-r.dirX*this.rng.range(.6,2)+this.rng.range(-.5,.5),vy:this.rng.range(.1,.9),vz:-r.dirZ*this.rng.range(.6,2)+this.rng.range(-.5,.5),life:f,maxLife:f,size:this.rng.range(.05,.15),grow:.45,r:u[0]*(.5+.45*o),g:u[1]*(.5+.45*o),b:u[2]*(.5+.45*o),alpha:.85,gravity:.6,drag:.8})}if(o>=1){this.scene.remove(r.group);for(const h of r.mats)h.dispose();this.travels.splice(s,1)}}this.hot.update(t),this.soft.update(t),this.streak.update(t)}updateAmbient(t,e,n,i,s){if(this.worldRef=n,!s)return;if(this.ambientClock+=t,this.ambientClock>.16){this.ambientClock=0;const l=this.rng.range(0,yt),c=this.rng.range(3,15),u=i.x+Math.cos(l)*c,h=i.z+Math.sin(l)*c,f=i.y+this.rng.range(.8,4.5),d=this.rng.range(2.2,4),g=this.rng.chance(.55);this.hot.emit({x:u,y:f,z:h,vx:this.rng.range(-.25,.25),vy:this.rng.range(.05,.3),vz:this.rng.range(-.25,.25),life:d,maxLife:d,size:this.rng.range(.035,.08),grow:.7,r:g?1.5:.72,g:g?1.05:1.25,b:g?.52:1,alpha:this.rng.range(.25,.6),gravity:-.02,drag:.2})}const r=n.campfire;if(r&&Math.hypot(i.x-r.pos.x,i.z-r.pos.z)<55&&(this.smokeClock+=t,this.smokeClock>.16)){this.smokeClock=0,this.smoke(new R(r.pos.x,r.pos.y+1.3,r.pos.z),"#786f6c",1);for(let c=0;c<2;c++){const u=this.rng.range(.7,1.5);this.hot.emit({x:r.pos.x+this.rng.range(-.28,.28),y:r.pos.y+this.rng.range(.85,1.3),z:r.pos.z+this.rng.range(-.28,.28),vx:this.rng.range(-.45,.55),vy:this.rng.range(.9,2.1),vz:this.rng.range(-.35,.4),life:u,maxLife:u,size:this.rng.range(.035,.085),grow:.45,r:2.4,g:1.15,b:.38,alpha:.9,gravity:-.25,drag:.3})}}if(Math.hypot(i.x-n.arena.x,i.z-n.arena.z)<64&&(this.leafClock+=t,this.leafClock>.11)){this.leafClock=0;const l=this.rng.range(0,yt),c=this.rng.range(4,17),u=this.rng.pick(["#a94b25","#c36a33","#d99048","#89361f"]),h=new Z(u),f=this.rng.range(3.2,5.5);this.soft.emit({x:i.x+Math.cos(l)*c,y:i.y+this.rng.range(4,8),z:i.z+Math.sin(l)*c,vx:this.rng.range(-.6,.3),vy:this.rng.range(-.65,-.35),vz:this.rng.range(.2,.8),life:f,maxLife:f,size:this.rng.range(.13,.26),grow:1,r:h.r*1.15,g:h.g*1.15,b:h.b*1.15,alpha:.85,gravity:.05,drag:.1})}}}function g1(a,t=20){const e=[0,0,0],n=[0],i=[0],s=[];for(let o=0;o<=t;o++){const l=(o/t-.5)*2,c=l*a;e.push(Math.sin(c)*1,0,Math.cos(c)*1),n.push(1),i.push(l)}for(let o=1;o<=t;o++)s.push(0,o,o+1);const r=new De;return r.setAttribute("position",new de(e,3)),r.setAttribute("aRad",new de(n,1)),r.setAttribute("aSide",new de(i,1)),r.setIndex(s),r}const x1=`
  attribute float aAlpha;
  varying vec2 vUv;
  varying float vAlpha;
  void main() {
    vUv = uv;
    vAlpha = aAlpha;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`,v1=`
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
  }`;class _1{scene;mesh;geo;mat;pos;uv;alpha;samples=[];max=30;color=new Z("#9ffff2");intensity=1;constructor(t){this.scene=t,this.pos=new Float32Array(this.max*2*3),this.uv=new Float32Array(this.max*2*2),this.alpha=new Float32Array(this.max*2);const e=[];for(let n=0;n<this.max-1;n++){const i=n*2,s=i+1,r=i+2,o=i+3;e.push(i,r,s,s,r,o)}this.geo=new De,this.geo.setAttribute("position",new Ae(this.pos,3).setUsage(ei)),this.geo.setAttribute("uv",new Ae(this.uv,2).setUsage(ei)),this.geo.setAttribute("aAlpha",new Ae(this.alpha,1).setUsage(ei)),this.geo.setIndex(e),this.geo.setDrawRange(0,0),this.mat=new ke({uniforms:{uColor:{value:this.color},uOpacity:{value:1},uTime:{value:0}},vertexShader:x1,fragmentShader:v1,transparent:!0,depthWrite:!1,blending:$e,side:Ve}),this.mesh=new le(this.geo,this.mat),this.mesh.name="weapon-trail",this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,t.add(this.mesh)}push(t,e,n){this.samples.push({tip:t.clone(),base:e.clone(),t:n}),this.samples.length>this.max&&this.samples.shift()}clear(){this.samples.length=0,this.geo.setDrawRange(0,0)}update(t,e,n,i=1){for(;this.samples.length&&t-this.samples[0].t>e;)this.samples.shift();this.color.copy(n),this.intensity=i,this.mat.uniforms.uTime.value=t,this.mat.uniforms.uOpacity.value=i;const s=this.samples.length;if(s<2){this.geo.setDrawRange(0,0);return}for(let r=0;r<s;r++){const o=this.samples[r],l=Gt((t-o.t)/e),c=Math.pow(1-l,1.15)*Math.min(1,.35+l*7),u=1-l,h=r*2;this.pos[h*3]=o.base.x,this.pos[h*3+1]=o.base.y,this.pos[h*3+2]=o.base.z,this.pos[(h+1)*3]=o.tip.x,this.pos[(h+1)*3+1]=o.tip.y,this.pos[(h+1)*3+2]=o.tip.z,this.uv[h*2]=u,this.uv[h*2+1]=0,this.uv[(h+1)*2]=u,this.uv[(h+1)*2+1]=1,this.alpha[h]=c,this.alpha[h+1]=c}this.geo.setDrawRange(0,(s-1)*6),this.geo.getAttribute("position").needsUpdate=!0,this.geo.getAttribute("uv").needsUpdate=!0,this.geo.getAttribute("aAlpha").needsUpdate=!0}}const gi={ty:0,tp:0,tr:0,arx:-.3,arz:.14,alx:.06,alz:-.08,wx:.5,wz:.06,ll:0,lr:0,llz:0,lrz:0,hx:.02,hy:0,by:0},ms=(a,t={})=>({t:a,...gi,...t}),cn=(a,t,e,n={})=>{const i=n.arx??gi.arx,s=n.arz??gi.arz;return ms(a,{...n,arx:i,arz:s,wx:t-i,wz:e})},Mh=[{duration:.42,hitTime:.175,lunge:.85,keys:[ms(0),cn(.26,.32,-.28,{ty:.9,tp:-.05,tr:-.04,arx:-1.25,arz:.62,alx:.5,alz:-.25,ll:-.25,lr:.24,by:-.06,hy:-.28}),cn(.52,.58,.4,{ty:-.9,tp:.1,tr:.06,arx:-1.4,arz:-.3,alx:-.35,alz:-.42,ll:-.18,lr:.32,by:-.08,hy:-.12}),cn(.76,.42,.28,{ty:-.42,tp:.04,arx:-1.08,arz:-.1,ll:-.08,lr:.14,by:-.03}),ms(1)]},{duration:.4,hitTime:.16,lunge:.72,keys:[cn(0,.42,.25,{ty:-.25,tp:.03,arx:-1.05,arz:-.08}),cn(.27,.3,.3,{ty:-.95,tp:.05,arx:-1.25,arz:-.5,alx:.22,alz:-.28,ll:.2,lr:-.2,hy:.28,by:-.04}),cn(.52,.55,-.28,{ty:1,tp:-.06,arx:-1.4,arz:.82,alx:-.42,alz:-.3,ll:.14,lr:.26,hy:.12,by:-.07}),cn(.76,.4,-.15,{ty:.42,tp:.03,arx:-1.05,arz:.22,ll:.08,lr:.1,by:-.03}),ms(1)]},{duration:.58,hitTime:.265,lunge:1.15,keys:[cn(0,.42,.18,{ty:.18,tp:.02,arx:-1.05,arz:.2}),cn(.33,-1.15,-.08,{ty:.48,tp:-.28,tr:-.04,arx:-2.45,arz:-.26,alx:-.92,alz:.22,ll:-.24,lr:.3,by:.22,hx:-.18}),cn(.54,1.85,-.06,{ty:-.35,tp:.35,tr:.04,arx:-1.08,arz:-.2,alx:.18,alz:-.25,ll:-.38,lr:.44,by:-.14,hx:.1}),cn(.78,1.1,.02,{ty:-.15,tp:.1,arx:-.8,arz:-.05,ll:-.16,lr:.2,by:-.04}),ms(1)]}],wh={duration:.78,hitTime:.31,lunge:1.4,keys:[cn(0,-.95,-.1,{ty:.42,tp:-.1,tr:-.03,arx:-2.3,arz:-.26,alx:-1,alz:.18,ll:-.26,lr:.3,hx:-.06,hy:-.1,by:-.08}),cn(.24,-1.25,-.18,{ty:.78,tp:-.22,tr:-.06,arx:-2.5,arz:-.38,alx:-1.3,alz:.28,ll:-.3,lr:.32,by:.1,hx:-.1,hy:-.16}),cn(.45,1.95,0,{ty:-.9,tp:.33,tr:.08,arx:-1.12,arz:-.3,alx:.25,alz:-.25,ll:-.38,lr:.45,by:-.18,hy:.08}),cn(.68,1.45,.04,{ty:-.45,tp:.13,arx:-.9,arz:-.1,ll:-.2,lr:.24,by:-.06}),ms(1)]},y1=[[0,.06],[.2,.09],[.4,.15],[.65,.22],[.9,.24],[1.1,.28],[1.35,.47],[1.5,.62],[1.7,.74],[1.85,.81],[2,.84],[2.2,.87],[2.4,.86],[2.6,.8],[2.8,.67],[3,.5],[3.2,.35],[3.4,.12],[3.6,.01],[yt,0]],M1=[[0,.04],[.3,.03],[2.8,0],[2.97,.24],[3.2,.44],[3.4,.59],[3.6,.75],[3.8,.84],[4,.87],[4.2,.86],[4.4,.83],[4.6,.78],[4.84,.58],[5,.43],[5.1,.31],[5.25,.26],[5.5,.22],[5.7,.16],[5.86,.06],[6,.01],[yt,0]];function w1(a,t){for(let e=1;e<a.length;e++)if(t<=a[e][0]){const[n,i]=a[e-1],[s,r]=a[e],o=(t-n)/Math.max(1e-5,s-n);return Gt(o)*(r-i)+i}return 0}const Sh=new Rn(1,1,1);class S1{root=new ne;pos=new R;rollG=new ne;modelG=new ne;torso=new ne;headG=new ne;armL=new ne;armR=new ne;weaponG=new ne;legL=new ne;legR=new ne;capeSegs=[];scarfTails=[];emblem;rng=new en("hunter-rig-17");maxHp=120;hp=120;maxStamina=100;stamina=100;potions=3;state="idle";stateTime=0;heavyPower=0;heavyCharging=!1;facingYaw=Math.PI;invulnerable=0;hurtInvuln=0;comboTimer=0;comboStep=-1;comboQueued=!1;attackStep=0;attackHitDone=!1;attackPower=0;attackDef=Mh[0];attackHeavy=!1;attackLungeLeft=0;lungeDoneTime=.3;rollDir=new It;rollDistance=0;healApplied=!1;regenDelay=0;prevHeavy=!1;stepAcc=0;cur={...gi};runPhase=0;knockX=0;knockZ=0;chargeTick=0;world;effects;audio;callbacks;bodyMats;trail;edgeMat;gemMat;trailColor=new Z("#9ffff2");lightTrailColor=new Z("#a8fff3");coolColor=new Z("#4bd9c7");warmColor=new Z("#ffc16c");trailTip=new R;trailBase=new R;glowRelease=0;flinch=0;chargeFxTimer=0;chargeRingTimer=0;dodgeBuffer=0;backSword;hatPlume;shadowBlob;weaponOut=!1;combatGrace=0;rollSpin=yt;rollDustTimer=0;shadowScale=1;shadowOpacity=.82;shadowNormal=new R(0,1,0);shadowQuat=new Vi;upAxis=new R(0,1,0);constructor(t,e,n,i,s){this.world=e,this.effects=n,this.audio=i,this.callbacks=s,this.root.name="hunter",this.root.add(this.rollG),this.rollG.position.y=1.12,this.rollG.add(this.modelG),this.modelG.position.y=-1.12;const r={armor:new oe({color:3821660,roughness:.36,metalness:.72}),armorDark:new oe({color:1516589,roughness:.46,metalness:.62}),armorLight:new oe({color:8100258,roughness:.3,metalness:.78}),gold:new oe({color:13871710,roughness:.28,metalness:.9}),bronze:new oe({color:10840641,roughness:.34,metalness:.82}),leather:new oe({color:6307884,roughness:.82,metalness:.03}),leatherDark:new oe({color:3417372,roughness:.86,metalness:.02}),cloth:new oe({color:10760486,roughness:.84,metalness:.02}),clothDark:new oe({color:6496283,roughness:.9}),clothLight:new oe({color:13785916,roughness:.82}),fur:new oe({color:14141352,roughness:.96}),furDark:new oe({color:9206885,roughness:.95}),skin:new oe({color:12289380,roughness:.76}),hair:new oe({color:2826523,roughness:.92}),blade:new oe({color:13359839,roughness:.2,metalness:.96}),bladeDark:new oe({color:7769497,roughness:.3,metalness:.9}),edge:new oe({color:14090232,emissive:4970951,emissiveIntensity:.55,roughness:.22,metalness:.7}),gem:new oe({color:9436392,emissive:4581584,emissiveIntensity:1.7,roughness:.25}),eye:new oe({color:1381139,roughness:.4}),wood:new oe({color:4994084,roughness:.82,metalness:.04})};this.bodyMats={cloth:r.cloth,gold:r.gold},this.edgeMat=r.edge,this.gemMat=r.gem;const o=(h,f,d,g,x,p,m,_,y=0,v=0,w=0)=>{const E=new le(Sh,f);return E.scale.set(d,g,x),E.position.set(p,m,_),E.rotation.set(y,v,w),E.castShadow=!0,E.receiveShadow=!0,h.add(E),E};this.torso.position.y=1.02,this.modelG.add(this.torso),o(this.torso,r.leather,.62,.3,.41,0,.1,0),o(this.torso,r.armor,.78,.68,.46,0,.46,0),o(this.torso,r.armorLight,.52,.3,.09,0,.55,.26),o(this.torso,r.gold,.3,.06,.11,0,.66,.275),o(this.torso,r.gem,.1,.14,.06,0,.51,.315),o(this.torso,r.leather,.74,.1,.49,0,.16,0),o(this.torso,r.gold,.18,.16,.07,0,.16,.255),o(this.torso,r.fur,.96,.2,.58,0,.84,0),o(this.torso,r.fur,.36,.16,.24,-.32,.92,.1,.05,.2,-.1),o(this.torso,r.fur,.3,.13,.22,.36,.93,.08,-.05,-.25,.12),o(this.torso,r.cloth,.3,.42,.07,0,-.12,.225,.08,0,0),o(this.torso,r.gold,.3,.05,.085,0,-.33,.245,.08,0,0),o(this.torso,r.cloth,.26,.42,.31,-.31,-.09,.02,0,0,.12),o(this.torso,r.cloth,.26,.42,.31,.31,-.09,.02,0,0,-.12),o(this.torso,r.armorDark,.28,.12,.34,-.31,.08,.02),o(this.torso,r.armorDark,.28,.12,.34,.31,.08,.02);for(const h of[-1,1])o(this.torso,r.armorDark,.38,.34,.56,h*.6,.83,0),o(this.torso,r.armorLight,.3,.14,.62,h*.62,.98,0),o(this.torso,r.gold,.07,.36,.58,h*.8,.83,0),o(this.torso,r.fur,.32,.1,.55,h*.57,.68,0),o(this.torso,r.armorLight,.09,.22,.09,h*.82,1.06,-.05,0,0,h*-.25);this.headG.position.set(0,1.02,0),this.torso.add(this.headG),o(this.headG,r.skin,.4,.4,.4,0,.16,0),o(this.headG,r.armorDark,.48,.2,.48,0,.42,-.02),o(this.headG,r.armor,.52,.12,.52,0,.3,-.04),o(this.headG,r.armorDark,.1,.34,.42,-.25,.26,-.01),o(this.headG,r.armorDark,.1,.34,.42,.25,.26,-.01),o(this.headG,r.armor,.44,.1,.1,0,.34,.2),o(this.headG,r.gold,.47,.055,.5,0,.385,-.03),o(this.headG,r.gem,.11,.13,.07,0,.43,.235),o(this.headG,r.eye,.085,.045,.03,-.105,.235,.207),o(this.headG,r.eye,.085,.045,.03,.105,.235,.207),o(this.headG,r.clothDark,.43,.12,.07,0,.035,.205),o(this.headG,r.skin,.31,.095,.05,0,.095,.215),o(this.headG,r.gold,.085,.3,.14,0,.55,-.04,-.35,0,0),o(this.headG,r.armorLight,.07,.32,.22,0,.7,-.16,-.6,0,0),o(this.headG,r.fur,.12,.08,.13,0,.52,.04),o(this.headG,r.gold,.1,.19,.1,-.29,.57,-.05,-.25,0,-.55),o(this.headG,r.clothLight,.08,.26,.07,.29,.56,-.08,-.35,0,.6),this.armL.position.set(-.55,.77,0),this.armR.position.set(.55,.77,0),this.torso.add(this.armL,this.armR);for(const[h,f,d]of[[this.armL,-1,r.armorDark],[this.armR,1,r.armorDark]])o(h,d,.25,.5,.28,0,-.3,0),o(h,r.armor,.3,.3,.35,0,-.67,.03),o(h,r.gold,.315,.07,.37,0,-.52,.025),o(h,r.leather,.21,.14,.24,0,-.85,.07),o(h,r.armorLight,.12,.18,.42,f*.11,-.27,0);this.weaponG.position.set(0,-.86,.08),this.armR.add(this.weaponG),o(this.weaponG,r.leather,.11,.62,.11,0,.06,0),o(this.weaponG,r.gold,.11,.07,.13,0,.32,0),o(this.weaponG,r.gold,.11,.07,.13,0,-.2,0),o(this.weaponG,r.armorDark,.28,.24,.26,0,-.4,0),o(this.weaponG,r.gold,.76,.13,.22,0,.41,0),o(this.weaponG,r.gold,.22,.19,.27,-.37,.41,0),o(this.weaponG,r.gold,.22,.19,.27,.37,.41,0),o(this.weaponG,r.gem,.16,.16,.28,0,.43,0),o(this.weaponG,r.blade,.46,1.55,.15,0,1.25,0),o(this.weaponG,r.blade,.36,1.05,.15,0,2.45,0),o(this.weaponG,r.blade,.22,.36,.15,0,3.05,0),o(this.weaponG,r.armorLight,.54,.12,.2,0,.52,0),o(this.weaponG,r.edge,.065,2.3,.17,.235,1.65,0),o(this.weaponG,r.edge,.055,1,.17,.185,2.45,0),o(this.weaponG,r.edge,.05,.34,.17,.115,3.04,0),o(this.weaponG,r.gem,.07,1.2,.04,-.04,1.36,.09),o(this.weaponG,r.gold,.11,.34,.18,-.15,.62,0),o(this.weaponG,r.gold,.09,.24,.18,.16,.64,0),this.legL.position.set(-.23,1.02,0),this.legR.position.set(.23,1.02,0),this.modelG.add(this.legL,this.legR);for(const[h,f]of[[this.legL,-1],[this.legR,1]])o(h,r.armorDark,.27,.44,.31,0,-.22,0),o(h,r.armor,.31,.3,.37,0,-.5,.035),o(h,r.gold,.33,.065,.39,0,-.37,.035),o(h,r.armorDark,.27,.26,.3,0,-.72,0),o(h,r.leather,.33,.27,.46,0,-.865,.07),o(h,r.armorLight,.35,.1,.48,0,-.975,.075),o(h,r.leather,.33,.13,.14,0,-.54,.21,.3,0,0),o(h,r.gold,.09,.12,.07,f*.18,-.48,.04);let l=this.torso,c=.79,u=-.27;for(let h=0;h<3;h++){const f=new ne;f.position.set(0,c,u);const d=.64-h*.055,g=h===2?.46:.5;o(f,h===1?r.clothDark:r.cloth,d,g,.075,0,-g*.48,0),o(f,r.gold,d*.96,.045,.085,0,-g*.94,0),h===2&&(o(f,r.clothDark,d*.32,.17,.078,-d*.27,-g*1.04,0),o(f,r.clothDark,d*.22,.12,.078,d*.22,-g*1,0)),l.add(f),this.capeSegs.push(f),l=f,c=-g*.95,u=0}this.emblem=o(this.capeSegs[0],r.gold,.22,.22,.04,0,-.28,.055,0,0,Math.PI/4),o(this.torso,r.clothDark,.42,.15,.46,0,.92,-.01);for(const[h,f]of[[.16,.12],[-.15,-.1]]){const d=new ne;d.position.set(h,.88,-.26),o(d,r.clothLight,.17,.58,.065,0,-.29,0),o(d,r.clothDark,.17,.14,.07,0,-.65,0),d.rotation.z=f,this.torso.add(d),this.scarfTails.push(d)}this.buildHunterV2(r,t),t.add(this.root),this.trail=new _1(t)}buildHunterV2(t,e){for(const v of[this.headG,this.armL,this.armR,this.legL,this.legR,this.weaponG])for(let w=v.children.length-1;w>=0;w--)v.children[w]!==this.weaponG&&v.remove(v.children[w]);for(let v=this.torso.children.length-1;v>=0;v--){const w=this.torso.children[v];w!==this.headG&&w!==this.armL&&w!==this.armR&&this.torso.remove(w)}this.capeSegs.length=0,this.scarfTails.length=0;const n=(v,w,E,A,C,S,M,L,I=0,k=0,H=0)=>{const G=new le(Sh,w);return G.scale.set(E,A,C),G.position.set(S,M,L),G.rotation.set(I,k,H),G.castShadow=!0,G.receiveShadow=!0,v.add(G),G},i=t;n(this.torso,i.leatherDark,.64,.3,.43,0,.08,0),n(this.torso,i.armorDark,.81,.66,.48,0,.48,0),n(this.torso,i.leatherDark,.68,.25,.45,0,.2,0),n(this.torso,i.armorDark,.68,.06,.49,0,.25,0),n(this.torso,i.armorLight,.35,.27,.09,-.18,.57,.262,0,0,.05),n(this.torso,i.armorLight,.35,.27,.09,.18,.57,.262,0,0,-.05),n(this.torso,i.armor,.17,.44,.12,0,.52,.27),n(this.torso,i.gold,.64,.055,.11,0,.7,.26),n(this.torso,i.gold,.2,.048,.09,-.24,.7,.256,0,0,-.45),n(this.torso,i.gold,.2,.048,.09,.24,.7,.256,0,0,.45),n(this.torso,i.gem,.085,.12,.065,0,.555,.335),n(this.torso,i.gold,.025,.155,.06,-.062,.555,.33),n(this.torso,i.gold,.025,.155,.06,.062,.555,.33),n(this.torso,i.gold,.2,.03,.08,0,.645,.323),n(this.torso,i.gold,.03,.13,.08,0,.575,.323);for(const v of[-.3,.3])for(const w of[.45,.66])n(this.torso,i.gold,.052,.052,.035,v,w,.269);n(this.torso,i.leatherDark,.075,.8,.05,0,.48,-.245,0,0,.58),n(this.torso,i.leatherDark,.075,.8,.05,0,.48,-.25,0,0,-.58),n(this.torso,i.bronze,.15,.15,.05,0,.47,-.275,0,0,Math.PI/4),n(this.torso,i.gem,.07,.07,.04,0,.47,-.305,0,0,Math.PI/4),n(this.torso,i.leatherDark,.8,.12,.53,0,.135,0),n(this.torso,i.leather,.74,.055,.5,0,.215,0,0,0,.08),n(this.torso,i.gold,.2,.17,.08,0,.135,.272),n(this.torso,i.gem,.065,.085,.04,0,.135,.32),n(this.torso,i.leather,.21,.23,.19,-.34,.03,-.14,0,.16,.06),n(this.torso,i.leatherDark,.22,.1,.2,-.34,.145,-.135,0,.16,.06),n(this.torso,i.gold,.07,.07,.035,-.34,.115,-.035),n(this.torso,i.leather,.11,.2,.11,.38,.01,.12),n(this.torso,i.gold,.085,.06,.085,.38,.125,.12),n(this.torso,i.gem,.075,.18,.075,.38,-.025,.12),n(this.torso,i.armorDark,.09,.055,.09,.38,-.135,.12);for(const v of[-1,1])n(this.torso,i.cloth,.165,.5,.068,v*.088,-.14,.242,.07,0,0),n(this.torso,i.gold,.165,.045,.085,v*.088,-.388,.27,.07,0,0),n(this.torso,i.armorDark,.3,.2,.33,v*.31,-.02,.02),n(this.torso,i.armor,.28,.36,.34,v*.34,-.12,.02,0,0,v*.12),n(this.torso,i.armorLight,.24,.15,.36,v*.345,.04,.02,0,0,v*.13),n(this.torso,i.gold,.3,.045,.35,v*.34,-.282,.02,0,0,v*.12),n(this.torso,i.gold,.07,.07,.045,v*.38,.01,.19,0,0,.2);n(this.torso,i.clothDark,.36,.46,.065,0,-.12,-.24,-.06,0,0),n(this.torso,i.gold,.36,.045,.08,0,-.35,-.255,-.06,0,0),n(this.torso,i.furDark,.86,.1,.56,0,.76,-.02),n(this.torso,i.fur,.92,.21,.6,0,.87,0),n(this.torso,i.fur,.3,.16,.24,-.34,.95,.13,.04,.15,-.12),n(this.torso,i.fur,.26,.14,.22,.34,.96,.11,-.04,-.2,.1),n(this.torso,i.fur,.26,.15,.32,-.48,.93,-.02,0,0,.15);for(const v of[-1,1])n(this.torso,i.armorDark,.12,.3,.3,v*.31,1.03,-.13,-.12,0,-v*.08),n(this.torso,i.gold,.13,.035,.32,v*.31,1.182,-.13,-.12,0,-v*.08),n(this.torso,i.armorDark,.35,.3,.55,v*.6,.82,0),n(this.torso,i.armor,.37,.16,.6,v*.61,.98,0,0,0,-v*.08),n(this.torso,i.gold,.06,.24,.62,v*.822,.83,0,0,0,v*.05),n(this.torso,i.fur,.32,.095,.55,v*.57,.685,0);n(this.torso,i.clothDark,.58,.28,.08,0,1.03,-.255,-.12,0,0),n(this.torso,i.armorLight,.3,.15,.64,.64,1.115,0,0,0,-.24),n(this.torso,i.armor,.34,.13,.68,.66,1.06,0,0,0,-.2),n(this.torso,i.bronze,.08,.24,.1,.62,1.25,-.1,0,0,-.32),n(this.torso,i.gold,.09,.12,.12,.6,1.4,-.12,0,0,-.32),n(this.torso,i.bronze,.045,.2,.22,.845,.9,.22),n(this.torso,i.fur,.34,.2,.5,-.62,1,0,0,0,.12),n(this.torso,i.furDark,.26,.12,.42,-.7,.87,.02,0,0,.3),n(this.torso,i.bronze,.07,.17,.07,-.77,.77,.2,0,0,.2),n(this.torso,i.gold,.05,.055,.052,-.78,.68,.2,0,0,.2),n(this.headG,i.skin,.4,.4,.4,0,.16,0),n(this.headG,i.hair,.4,.3,.13,0,.21,-.205),n(this.headG,i.hair,.085,.18,.2,-.222,.11,-.09),n(this.headG,i.hair,.085,.18,.2,.222,.11,-.09),n(this.headG,i.armorDark,.095,.3,.38,-.245,.24,-.01),n(this.headG,i.armorDark,.095,.3,.38,.245,.24,-.01),n(this.headG,i.clothDark,.42,.14,.08,0,.07,.208),n(this.headG,i.skin,.29,.09,.055,0,-.015,.207),n(this.headG,i.skin,.075,.075,.075,0,.16,.23),n(this.headG,i.eye,.075,.036,.03,-.1,.24,.207),n(this.headG,i.eye,.075,.036,.03,.1,.24,.207),n(this.headG,i.hair,.38,.06,.055,0,.305,.205),n(this.headG,i.gold,.405,.03,.045,0,.275,.215),n(this.headG,i.armorDark,.78,.055,.88,0,.42,-.02),n(this.headG,i.leatherDark,.94,.06,.62,0,.43,-.02),n(this.headG,i.leatherDark,.62,.06,.95,0,.43,-.02),n(this.headG,i.armorDark,.9,.035,.9,0,.388,-.02),n(this.headG,i.leather,.52,.27,.49,0,.57,-.02),n(this.headG,i.leatherDark,.46,.065,.43,0,.725,-.02),n(this.headG,i.armorDark,.21,.045,.3,0,.76,-.02),n(this.headG,i.gold,.545,.06,.51,0,.465,-.02),n(this.headG,i.gold,.13,.13,.06,.22,.475,.22,0,.3,0),n(this.headG,i.bronze,.065,.065,.065,.22,.475,.255),n(this.headG,i.gold,.06,.72,.06,.345,.43,.22,.1,0,-.12),n(this.headG,i.gold,.075,.07,.075,.33,.44,.23),n(this.headG,i.clothLight,.09,.27,.08,.36,.28,.25,.08,0,-.12),n(this.headG,i.clothDark,.075,.14,.07,.375,.12,.26,.08,0,-.13),n(this.headG,i.gold,.1,.11,.11,-.265,.56,-.06,0,0,-.15);const s=new ne;s.name="hat-plume",this.headG.add(s),n(s,i.fur,.08,.34,.18,-.3,.69,-.09,-.26,0,-.28),n(s,i.fur,.08,.44,.19,-.35,.99,-.23,-.44,0,-.25),n(s,i.clothLight,.07,.34,.15,-.4,1.28,-.43,-.62,0,-.18),n(s,i.gold,.05,.1,.05,-.42,1.46,-.55,-.62,0,-.18),this.hatPlume=s;for(const[v,w]of[[this.armL,-1],[this.armR,1]])n(v,i.leatherDark,.27,.44,.3,0,-.27,0),n(v,i.armor,.3,.28,.35,0,-.23,.01),n(v,i.gold,.31,.045,.36,0,-.38,.02),n(v,i.armorDark,.26,.17,.29,0,-.5,-.01),n(v,i.armor,.32,.32,.37,0,-.68,.03),n(v,i.armorLight,.2,.2,.12,w*.142,-.67,.17),n(v,i.leather,.28,.06,.32,0,-.6,.02),n(v,i.leather,.22,.15,.26,0,-.865,.07),n(v,i.gold,.23,.055,.27,0,-.9,.11),n(v,i.gold,.08,.08,.045,w*.18,-.52,.14);n(this.armR,i.armorDark,.36,.1,.4,0,-.77,.03),n(this.armR,i.armorLight,.07,.24,.28,.19,-.67,.07),n(this.armR,i.bronze,.07,.18,.07,.145,-.2,.16,0,0,-.2),n(this.armL,i.gold,.34,.07,.4,0,-.51,.025),n(this.armL,i.gem,.075,.075,.045,.17,-.67,.18);for(const[v,w]of[[this.legL,-1],[this.legR,1]])n(v,i.leatherDark,.25,.43,.3,0,-.22,0),n(v,i.armor,.3,.34,.12,0,-.26,.17),n(v,i.armorLight,.09,.36,.3,w*.17,-.25,.02),n(v,i.leather,.315,.075,.325,0,-.12,0),n(v,i.gold,.06,.06,.05,w*.166,-.12,.13),n(v,i.armor,.35,.24,.37,0,-.45,.05),n(v,i.armorLight,.28,.1,.1,0,-.41,.25),n(v,i.armorLight,.1,.18,.1,0,-.39,.28,.25,0,0),n(v,i.gold,.065,.065,.04,w*.18,-.48,.21),n(v,i.armorDark,.27,.3,.3,0,-.71,.01),n(v,i.armorLight,.22,.27,.1,0,-.69,.17),n(v,i.gold,.32,.042,.33,0,-.79,0),n(v,i.leather,.34,.27,.46,0,-.865,.07),n(v,i.armor,.33,.17,.22,0,-.91,.25),n(v,i.armorDark,.3,.22,.15,0,-.875,-.13),n(v,i.leatherDark,.36,.055,.5,0,-.988,.06),n(v,i.leather,.34,.14,.15,0,-.54,.21,.3,0,0);n(this.legL,i.leather,.13,.28,.17,-.22,-.2,.04),n(this.legL,i.gold,.15,.065,.19,-.22,-.05,.04),n(this.legL,i.bronze,.06,.2,.06,-.26,-.27,.05,0,0,.25),n(this.weaponG,i.armorDark,.26,.22,.26,0,-.42,0),n(this.weaponG,i.gold,.3,.07,.3,0,-.31,0),n(this.weaponG,i.gold,.11,.18,.11,0,-.56,0,0,0,Math.PI/4),n(this.weaponG,i.armorLight,.07,.14,.07,0,-.68,0),n(this.weaponG,i.leatherDark,.12,.56,.12,0,.03,0);for(const v of[-.16,0,.17])n(this.weaponG,i.gold,.14,.036,.14,0,v,0);n(this.weaponG,i.gold,.075,.075,.075,.15,-.42,.02),n(this.weaponG,i.clothLight,.085,.28,.08,.17,-.57,.025,0,0,-.2),n(this.weaponG,i.cloth,.09,.19,.085,.23,-.77,.035,0,0,-.38),n(this.weaponG,i.gold,.055,.055,.055,.29,-.89,.04),n(this.weaponG,i.armorDark,.9,.14,.25,0,.4,0),n(this.weaponG,i.gold,.82,.07,.27,0,.445,0);for(const v of[-1,1])n(this.weaponG,i.gold,.2,.27,.26,v*.47,.435,0),n(this.weaponG,i.armorLight,.12,.15,.21,v*.585,.54,0,0,0,-v*.35),n(this.weaponG,i.gem,.055,.07,.19,v*.585,.63,0,0,0,-v*.35);n(this.weaponG,i.gem,.18,.21,.31,0,.43,0),n(this.weaponG,i.armorLight,.58,.15,.22,0,.555,0),n(this.weaponG,i.gold,.16,.09,.11,0,.59,.13),n(this.weaponG,i.gold,.16,.09,.11,0,.59,-.13),n(this.weaponG,i.blade,.55,1.3,.16,0,1.27,0),n(this.weaponG,i.blade,.47,1.12,.155,0,2.31,0),n(this.weaponG,i.blade,.34,.62,.15,0,3.06,0),n(this.weaponG,i.blade,.17,.28,.15,0,3.44,0),n(this.weaponG,i.bladeDark,.09,1.25,.17,-.235,1.27,0),n(this.weaponG,i.bladeDark,.075,1.08,.165,-.2,2.31,0),n(this.weaponG,i.bladeDark,.07,.56,.16,-.135,3.05,0),n(this.weaponG,i.bladeDark,.14,.2,.17,-.24,1.05,0),n(this.weaponG,i.bladeDark,.12,.18,.17,-.22,2.5,0),n(this.weaponG,i.armorLight,.2,.15,.19,0,.67,0),n(this.weaponG,i.edge,.075,1.38,.18,.24,1.27,0),n(this.weaponG,i.edge,.066,1.12,.18,.2,2.31,0),n(this.weaponG,i.edge,.06,.62,.18,.14,3.06,0),n(this.weaponG,i.edge,.05,.29,.18,.06,3.44,0);for(const v of[.086,-.086])n(this.weaponG,i.gem,.055,1.12,.035,.055,1.5,v),n(this.weaponG,i.gem,.05,.8,.035,.02,2.5,v),n(this.weaponG,i.gem,.14,.042,.035,.02,1.17,v),n(this.weaponG,i.gem,.12,.042,.035,.02,1.64,v),n(this.weaponG,i.gem,.1,.042,.035,.01,2.35,v);n(this.weaponG,i.gold,.15,.34,.2,-.21,.73,0),n(this.weaponG,i.gold,.13,.24,.2,.21,.74,0);let r=this.torso,o=.8,l=-.285;const c=[.76,.82,.76],u=[.5,.5,.46];for(let v=0;v<3;v++){const w=new ne;w.position.set(0,o,l),r.add(w);const E=c[v],A=u[v];n(w,v===0?i.cloth:i.clothDark,E,A,.075,0,-A*.48,0),n(w,i.leatherDark,.06,A,.08,0,-A*.48,-.048),n(w,i.gold,.052,A*.94,.085,-E*.47,-A*.48,-.045),n(w,i.gold,.052,A*.94,.085,E*.47,-A*.48,-.045),v===0?(this.emblem=n(w,i.gold,.2,.2,.04,0,-.27,-.062,0,0,Math.PI/4),n(w,i.gold,.06,.21,.04,-.145,-.235,-.066,0,0,.64),n(w,i.gold,.06,.21,.04,.145,-.235,-.066,0,0,-.64),n(w,i.clothLight,.085,.125,.05,0,-.2,-.074),n(w,i.gold,.14,.095,.1,-E*.34,-.015,-.052),n(w,i.gold,.14,.095,.1,E*.34,-.015,-.052),n(w,i.clothDark,.18,.58,.055,-E*.36,-.52,-.05,0,0,.055),n(w,i.clothLight,.15,.46,.055,E*.36,-.46,-.05,0,0,-.055),n(w,i.gold,.15,.04,.06,E*.36,-.7,-.05,0,0,-.055)):v===1?(n(w,i.gold,.72,.045,.085,0,-A*.94,-.046),n(w,i.cloth,.34,.14,.05,0,-.33,-.048,-.04,0,0),n(w,i.gold,.34,.03,.055,0,-.4,-.054,-.04,0,0)):(n(w,i.clothDark,E*.3,.18,.08,-E*.29,-A*1.03,-.04),n(w,i.clothDark,E*.22,.12,.08,E*.2,-A*1,-.04),n(w,i.gold,E*.28,.04,.085,-E*.3,-A*.95,-.045),n(w,i.gold,E*.2,.04,.085,E*.28,-A*.95,-.045)),this.capeSegs.push(w),r=w,o=-A*.95,l=0}n(this.torso,i.clothDark,.44,.16,.47,0,.92,-.01),n(this.torso,i.gold,.2,.075,.08,.06,.92,.245);const h=[[-.34,.88,.62,.12],[-.27,.9,.48,-.06],[-.39,.86,.36,-.16]],f=[.13,.13,.12];for(let v=0;v<h.length;v++){const[w,E,A,C]=h[v],S=f[v],M=new ne;M.position.set(w,E,-.37),n(M,v===1?i.cloth:i.clothLight,S,A,.065,0,-A*.48,0),n(M,i.clothDark,S+.005,.13,.07,0,-A*1.02,0),n(M,i.gold,S+.005,.035,.075,0,-A*1.09,0),M.rotation.z=C,this.torso.add(M),this.scarfTails.push(M)}const d=this.weaponG.clone(!0);d.name="stowed-greatsword",d.position.set(.48,.9,-.54),d.rotation.set(-.08,0,2.25),d.scale.setScalar(.72),this.torso.add(d),this.backSword=d,this.weaponG.visible=!1,this.weaponOut=!1;const g=document.createElement("canvas");g.width=g.height=64;const x=g.getContext("2d"),p=x.createRadialGradient(32,32,2,32,32,32);p.addColorStop(0,"rgba(0,0,0,0.82)"),p.addColorStop(.42,"rgba(0,0,0,0.5)"),p.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=p,x.fillRect(0,0,64,64);const m=new nr(g),_=new yi(1.9,1.45);_.rotateX(-Math.PI/2);const y=new le(_,new ri({map:m,transparent:!0,opacity:.74,depthWrite:!1,color:16777215,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));y.name="hunter-contact-shadow",y.renderOrder=2,y.frustumCulled=!1,e.add(y),this.shadowBlob=y}reset(t,e){this.pos.copy(t);const n=this.world.getHeight(t.x,t.z);this.pos.y=n,this.facingYaw=e,this.root.position.copy(this.pos),this.root.rotation.y=this.facingYaw,this.hp=this.maxHp,this.stamina=this.maxStamina,this.potions=3,this.state="idle",this.stateTime=0,this.heavyPower=0,this.heavyCharging=!1,this.invulnerable=0,this.hurtInvuln=0,this.comboTimer=0,this.comboStep=-1,this.comboQueued=!1,this.knockX=this.knockZ=0,this.stepAcc=0,this.regenDelay=0,this.prevHeavy=!1,this.flinch=0,this.rollG.rotation.set(0,0,0),this.rollG.position.y=1.12,this.modelG.position.y=-1.12,this.cur={...gi},this.attackHeavy=!1,this.attackStep=0,this.attackHitDone=!1,this.trail?.clear(),this.glowRelease=0,this.chargeFxTimer=0,this.chargeRingTimer=0,this.dodgeBuffer=0,this.weaponOut=!1,this.combatGrace=0,this.rollSpin=yt,this.rollDustTimer=0,this.shadowScale=1,this.shadowOpacity=.82,this.weaponG.visible=!1,this.backSword.visible=!0,this.hatPlume.visible=!0;for(const i of this.capeSegs)i.visible=!0;for(const i of this.scarfTails)i.visible=!0;this.root.visible=!0,this.audio.setChargeLevel(-1),this.updateContactShadow(0)}setVictory(){this.state!=="dead"&&(this.state="victory",this.stateTime=0,this.weaponOut=!0,this.combatGrace=1,this.rollG.rotation.set(0,0,0),this.rollG.position.y=1.12)}applyDamage(t,e=0,n=0,i=7){if(this.state==="dead"||this.state==="victory"||this.invulnerable>0||this.hurtInvuln>0)return!1;this.hp=Math.max(0,this.hp-t),this.hurtInvuln=.7;const s=this.pos.x-e,r=this.pos.z-n,o=Math.hypot(s,r)||1;this.knockX=s/o*i,this.knockZ=r/o*i;const l=this.hp<=0;return this.flinch=1,this.callbacks.onDamaged(t,l),l&&(this.state="dead",this.stateTime=0,this.heavyCharging=!1),!0}heal(t){const e=this.hp;return this.hp=Math.min(this.maxHp,this.hp+t),this.hp-e}addStamina(t){this.stamina=ee(this.stamina+t,0,this.maxStamina)}get moveSpeed(){return this.state==="sprint"?9.5:this.state==="run"?6.4:0}get facingX(){return Math.sin(this.facingYaw)}get facingZ(){return Math.cos(this.facingYaw)}get rollInvulnerable(){return this.state==="roll"&&this.stateTime<.36}notice(t){this.callbacks.onNotice(t)}currentSurface(){const t=this.world;if(t.isWaterAt(this.pos.x,this.pos.z))return"water";if(t.isOnBridge(this.pos.x,this.pos.z))return"wood";switch(t.surfaceAt(this.pos.x,this.pos.z)){case"grass":case"autumn":case"moss":return"grass";case"gravel":return"gravel";case"sand":case"snow":return"snow";case"path":case"dirt":case"mud":case"riverbed":return"earth";default:return"stone"}}aimAttack(t,e,n){return t.lockOn?t.aimYaw:t.assistYaw!==void 0&&t.assistYaw!==null?t.assistYaw:Math.hypot(e,n)>.25?Math.atan2(e,n):t.aimYaw}startLight(t,e,n,i){this.attackHeavy=!1,this.attackStep=t,this.attackDef=Mh[t],this.state="attack",this.stateTime=0,this.attackHitDone=!1,this.comboQueued=!1,this.attackLungeLeft=this.attackDef.lunge,this.facingYaw=this.aimAttack(e,n,i),this.weaponOut=!0,this.combatGrace=.95,this.audio.swish(!1,!1)}startHeavy(t){this.attackHeavy=!0,this.attackDef=wh,this.state="heavy",this.stateTime=0,this.attackHitDone=!1,this.comboQueued=!1,this.attackLungeLeft=wh.lunge,this.facingYaw=this.aimAttack(t,0,0),this.weaponOut=!0,this.combatGrace=.95,this.glowRelease=this.heavyPower>=.68?1:.35,this.audio.swish(!0,this.heavyPower>=.68)}startCharge(t,e,n){this.state="charge",this.stateTime=0,this.heavyPower=0,this.heavyCharging=!0,this.chargeTick=0,this.chargeFxTimer=0,this.chargeRingTimer=.08,this.facingYaw=this.aimAttack(t,e,n),this.weaponOut=!0,this.combatGrace=.95,this.audio.chargeTick(0)}tryDodge(t,e,n){if(!["idle","run","sprint","charge","heal"].includes(this.state))return!1;if(this.stamina<22)return this.notice("耐力不足 · 无法闪避"),!1;let i=e,s=n;const r=Math.hypot(i,s);return r<.15?(i=-Math.sin(this.facingYaw),s=-Math.cos(this.facingYaw),this.rollSpin=-yt):(i/=r,s/=r,this.facingYaw=Math.atan2(i,s),this.rollSpin=yt),this.stamina-=22,this.regenDelay=.85,this.state="roll",this.stateTime=0,this.heavyCharging=!1,this.rollDir.set(i,s),this.rollDustTimer=.02,this.weaponOut=!1,this.combatGrace=0,this.invulnerable=.36,this.audio.roll(this.currentSurface(),.48),this.effects.dust(new R(this.pos.x,this.pos.y,this.pos.z),6,1,"#c9b794"),this.effects.dustRing(new R(this.pos.x,this.pos.y,this.pos.z),.85,9,"#ccb997"),!0}startHeal(){this.state="heal",this.stateTime=0,this.healApplied=!1,this.potions=Math.max(0,this.potions-1),this.audio.healDraw()}update(t,e,n){if(t<=0)return;this.stateTime+=t,this.comboTimer=Math.max(0,this.comboTimer-t),this.combatGrace=Math.max(0,this.combatGrace-t),this.comboTimer<=0&&(this.state==="idle"||this.state==="run"||this.state==="sprint")&&(this.comboStep=-1),this.invulnerable=Math.max(0,this.invulnerable-t),this.hurtInvuln=Math.max(0,this.hurtInvuln-t),this.regenDelay=Math.max(0,this.regenDelay-t),this.dodgeBuffer=Math.max(0,this.dodgeBuffer-t);let i=n.moveX,s=n.moveZ;const r=Math.hypot(i,s);r>.001&&(i/=r,s/=r);const o=r>.08,l=n.allowInput&&this.state!=="dead"&&this.state!=="victory";if(l){n.dodgePressed&&(this.dodgeBuffer=.24,this.stamina<22&&["idle","run","sprint","charge","heal"].includes(this.state)&&this.notice("耐力不足 · 无法闪避"));let g=!1;if(this.dodgeBuffer>0&&this.stamina>=22&&["idle","run","sprint","charge","heal"].includes(this.state)&&(g=this.tryDodge(n,i,s),g&&(this.dodgeBuffer=0)),!g&&this.dodgeBuffer>0&&this.state==="attack"){const x=this.stateTime/this.attackDef.duration;!this.attackHeavy&&x>.5&&this.stamina>=22&&(this.state="idle",g=this.tryDodge(n,i,s),g&&(this.dodgeBuffer=0))}if(!g){if(n.potionPressed&&(this.potions<=0?this.notice("炎晶药剂已用尽"):this.hp>=this.maxHp-.5?this.notice("生命值已满"):(this.state==="idle"||this.state==="run"||this.state==="sprint")&&this.startHeal()),n.lightPressed)if(this.state==="idle"||this.state==="run"||this.state==="sprint"){const x=this.comboTimer>0&&this.comboStep>=0&&this.comboStep<2?this.comboStep+1:0;this.startLight(x,n,i,s)}else this.state==="attack"&&!this.attackHeavy&&this.attackStep<2&&(this.comboQueued=!0);if(n.heavyHeld&&(this.state==="idle"||this.state==="run"||this.state==="sprint")&&(this.stamina>=15?this.startCharge(n,i,s):this.notice("耐力不足 · 无法蓄力")),this.state==="charge"){this.heavyPower=Gt(this.stateTime/1.15),this.heavyCharging=!0;const x=[.33,.66,1];for(;this.chargeTick<3&&this.heavyPower>=x[this.chargeTick];)this.chargeTick++,this.audio.chargeTick(this.chargeTick/3),this.chargeTick>=3&&(this.effects.burst(new R(this.pos.x,this.pos.y+1.4,this.pos.z),{count:22,colors:["#8ffff0","#d9fff7","#ffda8d"],speed:[1.8,4.2],up:2.4,size:[.07,.2],life:[.3,.6],gravity:1.5}),this.effects.spawnShockwave(new R(this.pos.x,this.pos.y+.05,this.pos.z),3.1,"#ffe3a8",.5,.55,.17),this.effects.streaks(new R(this.pos.x,this.pos.y+1.1,this.pos.z),new R(0,1,0),12,{colors:["#ffe2a4","#9ffff0","#fff8e4"],speed:[3,7.5],life:[.25,.5],spread:.5,gravity:2.5,stretch:.03}),this.effects.dustRing(new R(this.pos.x,this.pos.y,this.pos.z),1.7,14,"#c7b390"));if(this.chargeFxTimer-=t,this.chargeFxTimer<=0){this.chargeFxTimer=.065;const p=this.heavyPower>=.68;this.effects.gather(new R(this.pos.x,this.pos.y+1.35,this.pos.z),1.25+this.heavyPower*.95,p?["#ffe0a0","#fff3d0","#a4fff2"]:["#9ffff0","#d8fffa","#ffe2a0"],4)}this.chargeRingTimer-=t,this.chargeRingTimer<=0&&(this.chargeRingTimer=.34,this.effects.spawnShockwave(new R(this.pos.x,this.pos.y+.04,this.pos.z),1.05+this.heavyPower*1.15,this.heavyPower>=.68?"#ffd291":"#8ff4e7",.44,.34,.12),this.effects.streaks(new R(this.pos.x,this.pos.y+.22,this.pos.z),new R(0,1,0),this.heavyPower>=.68?9:5,{colors:this.heavyPower>=.68?["#ffd38d","#ffe9c2","#9ffff0"]:["#9ffff0","#d9fffa","#ffe2a0"],speed:[2.4,4.6],life:[.22,.4],spread:.95,stretch:.026,gravity:.8,drag:.6,spreadRadius:.9+this.heavyPower*.45})),(!n.heavyHeld||this.stateTime>2.35)&&(this.stamina>=15?(this.stamina-=15,this.regenDelay=.85,this.heavyCharging=!1,this.startHeavy(n)):(this.heavyCharging=!1,this.state="idle",this.notice("耐力不足 · 蓄力中断")))}}}if(this.prevHeavy=n.heavyHeld,this.state==="attack"||this.state==="heavy"){const g=this.attackDef,x=this.stateTime/g.duration;if(!this.attackHitDone&&this.stateTime>=g.hitTime&&(this.attackHitDone=!0,this.attackHeavy?this.callbacks.onAttack({kind:"heavy",step:0,charged:this.heavyPower>=.68,power:this.heavyPower}):this.callbacks.onAttack({kind:"light",step:this.attackStep,charged:!1,power:1})),!this.attackHeavy&&this.comboQueued&&this.attackStep<2&&x>.55){const p=this.attackStep+1;this.startLight(p,n,i,s)}else x>=1&&(this.attackHeavy||(this.comboStep=this.attackStep,this.comboTimer=.9),this.state="idle",this.stateTime=0,this.comboQueued=!1)}else if(this.state==="roll")this.stateTime>=.48&&(this.effects.dust(new R(this.pos.x,this.pos.y,this.pos.z),5,.95,"#cbb996"),this.effects.dustRing(new R(this.pos.x,this.pos.y,this.pos.z),.9,8,"#c7b592"),this.audio.rollLand(this.currentSurface()),this.state="idle",this.stateTime=0,this.rollG.rotation.x=0,this.rollG.position.y=1.12);else if(this.state==="heal"){if(!this.healApplied&&this.stateTime>=.42){this.healApplied=!0;const g=this.heal(52);this.callbacks.onHeal(g)}this.stateTime>=.78&&(this.state="idle",this.stateTime=0)}const c=this.pos.x,u=this.pos.z;let h=0;if(this.state==="idle"||this.state==="run"||this.state==="sprint")if(o){const g=n.runHeld&&l&&this.stamina>.5;let x=g?9.5:6.4;this.world.isWaterAt(this.pos.x,this.pos.z)&&(x*=.74),g?(this.stamina=Math.max(0,this.stamina-13*t),this.regenDelay=.55,this.state="sprint"):this.state="run",this.pos.x+=i*x*t,this.pos.z+=s*x*t,h=x,n.lockOn?this.facingYaw=yn(this.facingYaw,n.aimYaw,11,t):this.facingYaw=yn(this.facingYaw,Math.atan2(i,s),14,t)}else this.state="idle",n.lockOn&&l&&(this.facingYaw=yn(this.facingYaw,n.aimYaw,9,t));else if(this.state==="attack"||this.state==="heavy"){const g=this.attackDef,x=this.stateTime/g.duration;if(this.stateTime<g.duration*.34&&this.attackLungeLeft>0){const _=g.lunge*3.125/g.duration*t;this.pos.x+=Math.sin(this.facingYaw)*_,this.pos.z+=Math.cos(this.facingYaw)*_,this.attackLungeLeft=Math.max(0,this.attackLungeLeft-_)}else if(o&&(this.state==="attack"&&x>.6||this.state==="heavy"&&x>.82)){const m=this.state==="attack"?2.35:1.5;this.pos.x+=i*m*t,this.pos.z+=s*m*t,h=m}}else if(this.state==="charge")l&&(this.facingYaw=yn(this.facingYaw,n.lockOn?n.aimYaw:o?Math.atan2(i,s):n.aimYaw,12,t));else if(this.state==="roll"){const g=Gt(this.stateTime/.48),x=11.4*Math.pow(1-g,.6)+.6;this.pos.x+=this.rollDir.x*x*t,this.pos.z+=this.rollDir.y*x*t,h=x,this.rollDustTimer-=t,this.rollDustTimer<=0&&(this.rollDustTimer=.055,this.effects.dust(new R(this.pos.x-this.rollDir.x*.45,this.pos.y,this.pos.z-this.rollDir.y*.45),2,.55,"#cbb996"))}else this.state==="heal"&&(o&&(this.pos.x+=i*2.5*t,this.pos.z+=s*2.5*t,h=2.5),l&&(this.facingYaw=yn(this.facingYaw,(n.lockOn,n.aimYaw),6,t)));if(Math.abs(this.knockX)+Math.abs(this.knockZ)>.01){this.pos.x+=this.knockX*t,this.pos.z+=this.knockZ*t;const g=Math.exp(-7*t);this.knockX*=g,this.knockZ*=g}this.world.resolveCollisions(this.pos,.48),this.world.clampToWorld(this.pos),this.pos.y=je(this.pos.y,this.world.getHeight(this.pos.x,this.pos.z),22,t);const f=this.world.getHeight(this.pos.x,this.pos.z);Math.abs(this.pos.y-f)>2.2&&(this.pos.y=f),this.regenDelay<=0&&this.state!=="sprint"&&this.state!=="charge"&&this.state!=="roll"&&this.state!=="dead"&&(this.stamina=Math.min(this.maxStamina,this.stamina+21*t));const d=Math.hypot(this.pos.x-c,this.pos.z-u);if(d>.001&&(this.state==="run"||this.state==="sprint")){this.stepAcc+=d;const g=this.state==="sprint"?2.65:2.15;this.stepAcc>g&&(this.stepAcc-=g,this.callbacks.onFootstep(this.currentSurface(),this.state==="sprint")),this.runPhase+=t*(this.state==="sprint"?16.6:11.4),this.lastSpeed=h}else this.state==="idle"&&(this.lastSpeed=0);this.speedSmooth=je(this.speedSmooth,h,8,t),this.root.position.copy(this.pos),this.root.rotation.y=this.facingYaw,this.audio.setChargeLevel(this.state==="charge"?this.heavyPower:-1),this.updateRig(t,e,o&&l,h)}lastSpeed=0;speedSmooth=0;updateRig(t,e,n,i){const s={...gi},r=this.state==="run"||this.state==="sprint",o=this.state;if(o==="attack"||o==="heavy"){const x=this.attackDef,p=Gt(this.stateTime/x.duration);for(const m of Object.keys(gi))s[m]=i1(x.keys,p,m)}else if(o==="charge"){const x=this.heavyPower;s.ty=.6+.1*x,s.tp=-.14-.1*x,s.tr=-.04+(x>.85?Math.sin(e*32)*.008:0),s.arx=-2.38-.1*x,s.arz=-.3-.06*x,s.wx=-1.02-.14*x-s.arx,s.wz=-.1-.03*x,s.alx=-1.15-.12*x,s.alz=.22+.06*x,s.ll=-.28,s.lr=.32,s.by=-.08-.05*x,s.hx=-.06-.04*x,s.hy=-.12}else if(o==="roll")s.tp=.78,s.hx=.32,s.alx=-1.25,s.alz=-.34,s.arx=-.85,s.arz=.28,s.wx=.9,s.wz=.08,s.ll=-1.5,s.lr=-1.15,s.llz=-.08,s.lrz=.08,s.by=-.05;else if(o==="heal"){const x=Math.sin(Gt(this.stateTime/.78)*Math.PI);s.alx=-2.2,s.alz=-.58*x-.05,s.arx=-.35,s.arz=.08,s.wx=-1.18,s.wz=.1,s.hx=-.22*x,s.tp=-.05*x,s.by=.01}else if(o==="victory")s.arx=-2.85,s.arz=-.16,s.wx=-.32-s.arx,s.wz=-.06,s.alx=-2.3,s.alz=.24,s.ty=-.12,s.tp=-.08,s.hx=-.22,s.ll=-.12,s.lr=.12;else if(o==="dead")s.tp=.06,s.ll=.25,s.lr=-.3,s.alx=-1,s.alz=-.6,s.arx=-.9,s.arz=.45,s.wx=-.5,s.wz=.4,s.by=0;else{const x=o==="sprint"?1.02:r?.8:0,p=Math.sin(this.runPhase),m=Math.cos(this.runPhase);s.ll=p*x,s.lr=-p*x,s.llz=o==="idle"?-.03:-.015,s.lrz=o==="idle"?.03:.015,s.alx=.06-p*x*.52,s.alz=-.08-x*.05,s.arx=-.3+p*x*.12,s.arz=.14+x*.03,s.wx=.5+p*x*.035,s.wz=.06+p*x*.035,s.tp=(o==="sprint"?.2:r?.105:0)+Math.sin(e*1.55)*(r?.012:.016),s.ty=-p*x*.065,s.tr=p*x*.022,s.by=r?Math.abs(m)*.065*x:Math.sin(e*1.7)*.014,s.hx=.02+Math.sin(e*1.1)*.012,s.hy=Math.sin(e*.37)*.05*(1-x*.6),s.alz+=Math.sin(e*1.4)*.012*(1-x),s.arz+=Math.sin(e*1.3+.7)*.01*(1-x)}if(this.flinch=Math.max(0,this.flinch-t*5.8),this.flinch>0){const x=this.flinch;s.tp-=x*.2,s.tr+=Math.sin(e*46)*x*.045,s.hx-=x*.2,s.by-=x*.04,s.alx-=x*.25,s.arx-=x*.12}const l=o==="attack"||o==="heavy"?28:o==="roll"?22:15;for(const x of Object.keys(gi))this.cur[x]=je(this.cur[x],s[x],l,t);if(this.torso.rotation.order="YXZ",this.torso.rotation.set(this.cur.tp,this.cur.ty,this.cur.tr),this.armR.rotation.x=this.cur.arx,this.armR.rotation.z=this.cur.arz,this.armL.rotation.x=this.cur.alx,this.armL.rotation.z=this.cur.alz,this.weaponG.rotation.x=this.cur.wx,this.weaponG.rotation.z=this.cur.wz,this.legL.rotation.x=this.cur.ll,this.legR.rotation.x=this.cur.lr,this.legL.rotation.z=this.cur.llz,this.legR.rotation.z=this.cur.lrz,this.headG.rotation.x=this.cur.hx,this.headG.rotation.y=this.cur.hy,this.modelG.position.y=-1.12+this.cur.by,o==="roll"){const x=Gt(this.stateTime/.48),p=d0(x)*this.rollSpin;this.rollG.rotation.x=p;const m=w1(this.rollSpin>=0?y1:M1,Math.abs(p));this.rollG.position.y=1.12-Math.sin(x*Math.PI)*.28+m}else o==="dead"?(this.rollG.rotation.x=je(this.rollG.rotation.x,-1.38,5.5,t),this.rollG.position.y=je(this.rollG.position.y,.72,5.5,t)):(this.rollG.rotation.x!==0&&(this.rollG.rotation.x=0),this.rollG.position.y=1.12);const c=ee(this.speedSmooth/9.5,0,1),u=o==="charge"?-.12:0,h=.15+c*.58+u+Math.sin(e*2.1)*.055+(o==="attack"||o==="heavy"?-.1:0),f=.1+c*.2+Math.sin(e*2.6+.8)*.07,d=.08+c*.22+Math.sin(e*3+1.6)*.09;this.capeSegs[0].rotation.x=je(this.capeSegs[0].rotation.x,h,7,t),this.capeSegs[1].rotation.x=je(this.capeSegs[1].rotation.x,f,7,t),this.capeSegs[2].rotation.x=je(this.capeSegs[2].rotation.x,d,7,t);for(let x=0;x<this.scarfTails.length;x++){const p=this.scarfTails[x];p.rotation.x=je(p.rotation.x,.28+c*.55+Math.sin(e*3.2+x*1.7)*.1,7,t),p.rotation.z=([.12,-.06,-.16][x]??0)+Math.sin(e*2.4+x*1.25)*.07+c*(x===0?.04:-.03)}o==="attack"||o==="heavy"||o==="charge"||o==="victory"?this.weaponOut=!0:o==="roll"||o==="heal"||o==="dead"?this.weaponOut=!1:(o==="idle"||o==="run"||o==="sprint")&&this.combatGrace<=0&&(this.weaponOut=!1),this.weaponG.visible=this.weaponOut;const g=o==="roll"||o==="dead";this.backSword.visible=!this.weaponOut&&!g,this.hatPlume.visible=!g;for(const x of this.capeSegs)x.visible=!g;for(const x of this.scarfTails)x.visible=!g;this.updateWeaponGlow(t,e),this.updateWeaponTrail(e),this.updateContactShadow(t)}updateContactShadow(t){if(!this.shadowBlob)return;const e=this.pos.x,n=this.pos.z,i=.34,s=this.world.getHeight(e,n),r=this.world.getHeight(e-i,n)-this.world.getHeight(e+i,n),o=this.world.getHeight(e,n-i)-this.world.getHeight(e,n+i);this.shadowNormal.set(r,2*i,o).normalize(),this.shadowQuat.setFromUnitVectors(this.upAxis,this.shadowNormal),this.shadowBlob.position.set(e,s+.06,n),this.shadowBlob.quaternion.copy(this.shadowQuat);const l=this.state==="roll"?Gt(this.stateTime/.48):0,c=Math.sin(Math.PI*l);let u=this.state==="dead"?.34:.82+c*.1;this.world.isWaterAt(e,n)&&(u*=.55),this.shadowScale=je(this.shadowScale,1+c*.16,16,t),this.shadowOpacity=je(this.shadowOpacity,u,12,t),this.shadowBlob.scale.set(this.shadowScale,1,this.shadowScale),this.shadowBlob.material.opacity=this.shadowOpacity}updateWeaponGlow(t,e){this.glowRelease=Math.max(0,this.glowRelease-t*3.8);const n=this.state==="charge"?this.heavyPower:0,i=Gt(Math.max(n,this.glowRelease));this.trailColor.copy(this.coolColor).lerp(this.warmColor,He(.2,.85,i)),this.edgeMat.emissive.copy(this.trailColor),this.gemMat.emissive.copy(this.trailColor);const s=Math.sin(e*2.3)*.06;this.edgeMat.color.setRGB(Bt(.84,1,i),Bt(.97,.8,i),Bt(.93,.46,i)),this.gemMat.color.setRGB(Bt(.56,1,i),Bt(.98,.91,i),Bt(.9,.62,i)),this.edgeMat.emissiveIntensity=.55+s+n*1.05+this.glowRelease*1.55,this.gemMat.emissiveIntensity=1.5+n*1.45+this.glowRelease*1.9}updateWeaponTrail(t){const e=this.state,n=e==="heavy"||this.attackHeavy?.23:.155;if(this.weaponOut&&(e==="attack"||e==="heavy")){const i=this.attackDef,s=this.stateTime/i.duration,r=this.attackHeavy?.15:.14,o=this.attackHeavy?.76:.75;s>r&&s<o&&(this.root.updateMatrixWorld(!0),this.trailTip.set(.25,3.55,0),this.weaponG.localToWorld(this.trailTip),this.trailBase.set(.21,.82,0),this.weaponG.localToWorld(this.trailBase),this.attackHeavy?this.trailColor.copy(this.warmColor).lerp(this.coolColor,1-Gt(this.heavyPower)):this.trailColor.copy(this.coolColor).lerp(this.lightTrailColor,.55),this.trail.push(this.trailTip,this.trailBase,t))}else e!=="dead"&&this.trailColor.copy(this.coolColor);this.trail.update(t,n,this.trailColor,e==="heavy"?1.05:.82)}}const b1=new Rn(1,1,1);class T1{root=new ne;pos=new R;home;bodyG=new ne;aimPoint=new R;rig=new ne;neckG=new ne;headG=new ne;jawG=new ne;tailBaseG=new ne;tailSegs=[];hornL=new ne;hornR=new ne;legs=[];eyeMat;moltenMat;maneMat;hornMat;hornTipMat;ivoryMat;flashMats=[];flashState=!1;coreLight;rng=new en("emberhorn-beast-666");world;effects;audio;callbacks;maxHp=1400;hp=1400;hornMax=200;hornHp=200;phase=1;state="dormant";facingYaw=.65;engaged=!1;attackKind=null;introTime=0;deadTime=0;hornBroken=!1;hitFlash=0;hitRecoil=0;attack=null;hazards=[];deathReported=!1;enrageTime=0;staggerTimer=0;decisionTimer=.6;chargeCd=0;breathCd=0;leavingTimer=0;walkPhase=0;speed=0;anim={bodyY:0,pitch:0,roll:0,neckX:.08,headX:0,jaw:.06,frontLift:0,legAmp:0,lowerBend:0};tailSweep=0;roamAngle=0;constructor(t,e,n,i,s){this.world=e,this.effects=n,this.audio=i,this.callbacks=s,this.home=e.bossSpawn.clone(),this.root.name="emberhorn",this.root.add(this.bodyG),t.add(this.root),this.buildModel(),this.resetHunt()}buildModel(){const t=new oe({color:2369070,roughness:.62,metalness:.28}),e=new oe({color:5131605,roughness:.58,metalness:.42}),n=new oe({color:1185052,roughness:.34,metalness:.4}),i=new oe({color:1579810,roughness:.7,metalness:.2});this.flashMats=[t,e,n,i],this.moltenMat=new oe({color:2756874,emissive:16730898,emissiveIntensity:2.9,roughness:.42,metalness:.08}),this.eyeMat=new oe({color:3808264,emissive:16754235,emissiveIntensity:4.6,roughness:.25,metalness:.1}),this.maneMat=new oe({color:3675152,emissive:4919300,emissiveIntensity:.7,roughness:.82}),this.hornMat=new oe({color:10259058,roughness:.62,metalness:.14}),this.hornTipMat=new oe({color:13482904,roughness:.55,metalness:.08}),this.ivoryMat=new oe({color:14274488,roughness:.52,metalness:.04});const s=this.moltenMat;this.eyeMat;const r=this.hornTipMat,o=(d,g,x,p,m,_,y,v,w=0,E=0,A=0)=>{const C=new le(b1,g);return C.scale.set(x,p,m),C.position.set(_,y,v),C.rotation.set(w,E,A),C.castShadow=!0,C.receiveShadow=!0,d.add(C),C},l=this.bodyG;o(l,t,3.35,2.8,4.7,0,3.55,0),o(l,t,4.15,2.6,2.45,0,3.85,1.5),o(l,t,3.75,2.62,2.5,0,3.25,-1.95),o(l,i,2.6,1.1,3.9,0,2.28,-.15),o(l,n,2.65,2.45,1.2,0,3.38,2.55),o(l,e,3.25,.42,1.4,0,5,1.35),o(l,e,2.75,.4,1.25,0,4.95,-.05),o(l,e,2.9,.42,1.35,0,4.82,-1.55),o(l,e,2.5,.36,.9,0,4.42,2.35,-.25,0,0);for(const d of[-1,1])o(l,e,.78,2.45,2.65,d*1.95,4.15,1.5,0,0,d*.08),o(l,e,.56,1.3,2.2,d*2.18,4.45,1.5,0,0,d*.14),o(l,n,.7,1.9,2,d*1.72,3,-2.15),o(l,e,.3,2.2,1.5,d*2,3.65,1.45,0,0,d*.12),o(l,n,.72,2.1,.95,d*1.82,3.85,-.25),o(l,n,.66,1.55,.74,d*2.3,5.52,1.65,-.25,0,d*.5),o(l,n,.44,1.25,.5,d*2.62,6.08,1.45,-.42,0,d*.35),o(l,s,.18,.62,.2,d*2.78,6.65,1.35,-.42,0,d*.35),o(l,s,.09,1.7,.2,d*1.7,3.65,.85),o(l,s,.09,1.25,.17,d*1.7,3.2,-.35,0,0,d*.22),o(l,s,.09,1.1,.17,d*1.92,3.35,-1.35,0,0,-d*.22),o(l,s,.1,1.55,.18,d*1.35,4.4,-2.1),o(l,s,.1,1.2,.18,d*1.35,4.5,.45,.15,0,0),o(l,e,.3,1.1,.8,d*1.86,4.6,.05,.2,0,d*.1),o(l,e,.3,.85,.7,d*1.78,4.25,-1.1,-.2,0,d*.1);o(l,s,.55,1.4,.12,0,3.32,3.14),o(l,s,.22,.95,.12,-.52,3.18,3.14),o(l,s,.22,.95,.12,.52,3.18,3.14),o(l,e,.24,.95,.17,0,3.42,3.2),o(l,n,1.95,.46,.3,0,4.58,3.02),o(l,n,2.2,.42,.3,0,2.1,2.98);for(let d=0;d<6;d++){const g=2.2-d*.95,x=.95+Math.sin(d/5*Math.PI)*.7;o(l,t,.48,x,.75,0,5.35+x*.3,g,.22,0,d%2?.12:-.1),o(l,s,.2,x*.32,.22,0,5.63+x*.64,g+.08,.22,0,0)}this.coreLight=new el(16734754,48,26,2),this.coreLight.position.set(0,3.9,3.2),l.add(this.coreLight),this.neckG.position.set(0,4.05,2.3),l.add(this.neckG),o(this.neckG,t,2.35,2.05,1.95,0,.55,.58),o(this.neckG,e,2.62,.34,1.95,0,1.22,.82),o(this.neckG,n,1.65,.42,1.6,0,1.4,.54);const c=[[-1.12,1.05,.35,.58,1.65,.75,.12,0,-.35],[1.12,1.05,.35,.58,1.65,.75,.12,0,.35],[-.86,1.55,.35,.55,2.05,.72,-.08,0,-.22],[.86,1.55,.35,.55,2.05,.72,-.08,0,.22],[-.48,1.86,.32,.6,1.9,.8,.16,0,-.12],[.48,1.86,.32,.6,1.9,.8,.16,0,.12],[0,2.05,.3,.66,1.72,.9,.2,0,0],[-.78,1.2,-.45,.5,1.6,.85,.6,0,-.4],[.78,1.2,-.45,.5,1.6,.85,.6,0,.4],[0,1.55,-.62,.62,1.75,.9,.75,0,0],[-1.5,.65,.2,.45,1.35,.78,.2,0,-.68],[1.5,.65,.2,.45,1.35,.78,.2,0,.68]];for(let d=0;d<c.length;d++){const[g,x,p,m,_,y,v,w,E]=c[d];o(this.neckG,this.maneMat,m,_,y,g,x,p,v,w,E),o(this.neckG,d%2===0?this.moltenMat:this.eyeMat,m*.3,_*.5,y*.28,g+(g>0?.04:g<0?-.04:0),x+_*.42,p,v,w,E)}this.headG.position.set(0,.93,1.55),this.neckG.add(this.headG),o(this.headG,t,2.35,1.78,2.2,0,.14,.55),o(this.headG,e,2.52,.46,1.82,0,.8,.62,.06,0,0),o(this.headG,n,1.76,.98,1.65,0,-.12,1.95),o(this.headG,e,1.52,.44,.55,0,.22,2.62),o(this.headG,n,1.86,.3,1.25,0,-.4,2.46),o(this.headG,i,.34,.2,.25,-.38,.2,2.88),o(this.headG,i,.34,.2,.25,.38,.2,2.88);for(const d of[-1,1])o(this.headG,e,.66,.32,1.05,d*.72,.72,1.33,-.1,0,d*.16),o(this.headG,i,.24,.4,.5,d*1.08,.42,1.3,0,d*.1,0),o(this.headG,this.eyeMat,.2,.23,.28,d*1.12,.44,1.48,0,d*.08,d*.08),o(this.headG,this.eyeMat,.13,.13,.35,d*.86,.48,1.72,0,d*.35,0),o(this.headG,e,.4,.72,1.5,d*1.18,-.02,.45,0,0,d*.08),o(this.headG,this.ivoryMat,.22,.52,.24,d*.72,-.55,2.6,.1,0,0),o(this.headG,this.ivoryMat,.17,.38,.2,d*.42,-.5,2.78,.12,0,0);for(const d of[-1,1])o(this.headG,t,.42,.86,.58,d*1.34,.05,.65,.15,0,d*.55),o(this.headG,r,.2,.55,.28,d*1.6,.36,.45,.1,0,d*.8);this.jawG.position.set(0,-.5,1.05),this.headG.add(this.jawG),o(this.jawG,t,1.62,.44,2,0,-.24,.84),o(this.jawG,n,1.4,.3,1.35,0,-.48,1),o(this.jawG,e,1.34,.24,.42,0,-.15,1.83);for(const d of[-1,1])o(this.jawG,this.ivoryMat,.19,.46,.2,d*.56,.16,1.6,-.08,0,0),o(this.jawG,this.ivoryMat,.15,.34,.18,d*.3,.14,1.82,-.1,0,0),o(this.jawG,t,.26,.56,.65,d*.62,-.4,.95,.1,0,d*.18);o(this.jawG,s,.55,.1,1.1,0,.05,.75);const u=(d,g)=>{const x=[[.1,.38,-.02,.62,1.12,.66,-.1,0,-.42,this.hornMat],[.5,1.05,-.2,.5,1.18,.54,-.24,0,-.62,this.hornMat],[.82,1.83,-.05,.4,.98,.43,.3,0,-.2,this.hornMat],[.82,2.44,.35,.3,.8,.32,.65,0,.32,this.hornTipMat],[.63,2.9,.78,.2,.62,.22,.85,0,.5,this.hornTipMat]];for(const[p,m,_,y,v,w,E,A,C,S]of x)o(d,S,y,v,w,g*p,m,_,E,A,g*C),o(d,this.obsidianOrPlate(),y*1.03,.11,w*1.03,g*p,m-v*.3,_,E,A,g*C);d.position.set(g*.78,.95,.35),this.headG.add(d)};u(this.hornL,-1),u(this.hornR,1),this.tailBaseG.position.set(0,3.9,-2.55),l.add(this.tailBaseG);let h=this.tailBaseG;for(let d=0;d<5;d++){const g=new ne;g.position.set(0,d===0?0:.03,d===0?-.35:-1.12),h.add(g);const x=1.12-d*.14,p=1.06-d*.11;o(g,d%2===0?t:e,x,p,1.35,0,0,-.58),o(g,t,x*.86,p*.5,1.1,0,-p*.5,-.6),o(g,e,.4,.62+d*.1,.82,0,p*.62,-.52,.18,0,d%2?.12:-.12),d===3&&o(g,s,x*.62,p*.28,.32,0,.04,-1.15),d===4&&(o(g,n,.62,.58,1,0,-.02,-.95),o(g,s,.43,.43,.9,0,.02,-1.16,0,0,Math.PI/4),o(g,this.eyeMat,.25,.25,.28,0,.06,-1.68,0,0,Math.PI/4)),this.tailSegs.push(g),h=g}const f=[[-1.55,3.28,2,!0,0,-1],[1.55,3.28,2,!0,Math.PI,1],[-1.45,3.02,-2.2,!1,Math.PI,-1],[1.45,3.02,-2.2,!1,0,1]];for(const[d,g,x,p,m,_]of f){const y=new ne;y.position.set(d,g,x),l.add(y),o(y,t,1.08,1.74,1.28,0,-.84,0),o(y,e,.4,1.4,1.62,_*.58,-.3,.1,0,0,_*.05),o(y,e,.9,.42,.32,0,-.1,.58,-.2,0,0),o(y,s,.12,1,.16,_*.76,-.78,.12);const v=new ne;v.position.set(0,-1.64,.05),y.add(v),o(v,t,.8,1.36,.95,0,-.63,0),o(v,e,.86,.95,.34,0,-.55,.38),o(v,e,.34,1.05,.82,_*.46,-.45,.02),o(v,s,.12,.8,.14,_*.56,-.65,-.12);const w=new ne;w.position.set(0,-1.35,.12),v.add(w),o(w,n,1.2,.58,1.5,0,0,.28),o(w,e,1.26,.34,.46,0,.12,.9);for(let E=-1;E<=1;E++)o(w,this.ivoryMat,.27,.29,.58,E*.4,-.12,1.13,.28,0,0);o(w,s,.5,.09,.25,0,.22,.7),this.legs.push({g:y,lower:v,paw:w,offset:m,front:p,side:_})}}obsidianOrPlate(){return this.flashMats[1]}resetHunt(){this.clearAttack(),this.clearHazards(),this.hp=this.maxHp,this.hornHp=this.hornMax,this.hornBroken=!1,this.phase=1,this.state="dormant",this.engaged=!1,this.deathReported=!1,this.deadTime=0,this.introTime=0,this.enrageTime=0,this.staggerTimer=0,this.decisionTimer=.55,this.chargeCd=1.5,this.breathCd=2.2,this.leavingTimer=0,this.facingYaw=.68,this.walkPhase=0,this.speed=0,this.hitFlash=0,this.hitRecoil=0,this.hornL.visible=!0,this.hornR.visible=!0,this.root.visible=!0,this.pos.set(this.home.x,this.world.getHeight(this.home.x,this.home.z),this.home.z),this.root.position.copy(this.pos),this.root.rotation.y=this.facingYaw,this.bodyG.rotation.set(0,0,0),this.bodyG.position.set(0,0,0),this.anim={bodyY:0,pitch:0,roll:0,neckX:.08,headX:0,jaw:.06,frontLift:0,legAmp:0,lowerBend:0},this.world.arenaHeat=0,this.updateAimPoint()}engage(t){this.state==="dormant"&&(this.engaged=!0,this.state="intro",this.introTime=0,this.facingYaw=Math.atan2(t.pos.x-this.pos.x,t.pos.z-this.pos.z),this.callbacks.onEngage(),this.audio.roar(!0),this.effects.spawnShockwave(new R(this.pos.x,this.pos.y,this.pos.z),21,"#ff8a43",.9,1),this.effects.dust(new R(this.pos.x,this.pos.y,this.pos.z),22,7,"#b69978"),this.effects.dustRing(new R(this.pos.x,this.pos.y,this.pos.z),6.4,28,"#b99c7e"),this.callbacks.onShake(.85))}disengage(){this.engaged&&(this.clearAttack(),this.clearHazards(),this.engaged=!1,this.state="return",this.leavingTimer=0,this.callbacks.onDisengage())}clearAttack(){this.attack?.indicator&&this.attack.indicator.remove(),this.attack=null,this.attackKind=null,this.tailSweep=0}clearHazards(){for(const t of this.hazards)t.indicator?.remove();this.hazards=[]}canBeHit(){return this.state==="chase"||this.state==="attack"||this.state==="stagger"}takeDamage(t,e,n){if(!this.canBeHit())return null;this.root.updateMatrixWorld(!0);const i=this.root.worldToLocal(e.clone()),s=i.z>1.85?"head":i.z<-2.9?"tail":"body";let o=t*(s==="head"?1.28:s==="tail"?.82:1)*this.rng.range(.94,1.06);const l=this.rng.chance(n.charged?.35:n.heavy?.18:.1);l&&(o*=1.55),o=Math.max(1,Math.round(o)),this.hp=Math.max(0,this.hp-o),this.hitFlash=.09,this.hitRecoil=Math.max(this.hitRecoil,n.heavy?.8:.38);let c=!1;if(s==="head"&&this.hornHp>0){const f=t*(n.charged?1:n.heavy?.55:.32)+(n.charged?24:0);this.hornHp=Math.max(0,this.hornHp-f),this.hornHp<=0&&(c=!0,this.breakHorns())}const u=this.hp<=0,h={damage:o,zone:s,crit:l,killed:u,hornBroken:c,hitPoint:e.clone(),heavy:n.heavy};return u?this.die():c?this.startStagger():this.checkPhaseThreshold(),this.callbacks.onBossHit(h),h}breakHorns(){this.hornBroken=!0,this.hornL.visible=!1,this.hornR.visible=!1;const t=new R(this.pos.x,this.pos.y+6.6,this.pos.z);this.effects.burst(t,{count:34,colors:["#d8c7a3","#a99276","#ffb055","#ff6a1a"],speed:[3,11],up:4,size:[.16,.5],life:[.5,1.1],gravity:9,grow:.35,spread:1.4}),this.callbacks.onHornBreak()}startStagger(){this.clearAttack(),this.clearHazards(),this.state="stagger",this.staggerTimer=1.55,this.callbacks.onStagger(),this.callbacks.onShake(.4)}checkPhaseThreshold(){return this.state==="dead"?!1:this.phase===1&&this.hp<=this.maxHp*.6||this.phase===2&&this.hp<=this.maxHp*.25?(this.startEnrage(this.phase+1),!0):!1}startEnrage(t){this.clearAttack(),this.clearHazards(),this.phase=t,this.state="enrage",this.enrageTime=0,this.audio.roar(!0),this.callbacks.onPhase(t),this.callbacks.onShake(1),this.effects.spawnShockwave(new R(this.pos.x,this.pos.y,this.pos.z),t===3?24:18,t===3?"#ff4b1d":"#ff7e36",.95,1),this.effects.burst(new R(this.pos.x,this.pos.y+4,this.pos.z),{count:46,colors:["#ff6a1d","#ffc16a","#ff9a3d"],speed:[4,13],up:5,size:[.15,.45],life:[.5,1.2],gravity:5}),this.effects.dustRing(new R(this.pos.x,this.pos.y,this.pos.z),5,26,"#bd9c7c"),this.effects.streaks(new R(this.pos.x,this.pos.y+1.2,this.pos.z),new R(0,1,0),18,{colors:["#ffbb66","#ff7b32","#fff0d0"],speed:[5,14],life:[.32,.75],spread:.85,stretch:.045,gravity:5}),this.decisionTimer=.35}die(){this.clearAttack(),this.clearHazards(),this.state="dead",this.deadTime=0,this.deathReported=!1,this.engaged=!1,this.audio.roar(!0),this.callbacks.onDeathStart(),this.callbacks.onShake(1),this.effects.spawnShockwave(new R(this.pos.x,this.pos.y,this.pos.z),18,"#ff6b2a",1,1.2),this.effects.burst(new R(this.pos.x,this.pos.y+4.2,this.pos.z),{count:70,colors:["#ff6b2a","#ffc56b","#ff8a3d"],speed:[3,12],up:5,size:[.16,.5],life:[.7,1.8],gravity:2.6,spread:2.2}),this.effects.dustRing(new R(this.pos.x,this.pos.y,this.pos.z),7,34,"#c3aa87"),this.effects.streaks(new R(this.pos.x,this.pos.y+1.5,this.pos.z),new R(0,1,0),30,{colors:["#ffd28b","#ff8a3c","#fff2d7"],speed:[6,17],life:[.4,.95],spread:.9,stretch:.05,gravity:6})}update(t,e,n){if(t<=0)return;this.hitFlash=Math.max(0,this.hitFlash-t),this.chargeCd=Math.max(0,this.chargeCd-t),this.breathCd=Math.max(0,this.breathCd-t);const i=n.state!=="dead"&&n.state!=="victory";let s=0;switch(this.state){case"dormant":{const o=Math.hypot(n.pos.x-this.world.arena.x,n.pos.z-this.world.arena.z);i&&o<28&&this.engage(n),this.animIdle(e);break}case"intro":{this.introTime+=t,this.facingYaw=yn(this.facingYaw,Math.atan2(n.pos.x-this.pos.x,n.pos.z-this.pos.z),4,t),this.introTime>=2.15&&(this.state="chase",this.decisionTimer=.45),this.introTime>.55&&this.introTime<1.75&&Math.sin(e*32)>.96&&this.effects.dust(new R(this.pos.x+Math.sin(this.facingYaw)*3.4,this.pos.y,this.pos.z+Math.cos(this.facingYaw)*3.4),2,2.5,"#ccb392");break}case"chase":{i?(s=this.updateChase(t,e,n),this.leavingTimer=Math.hypot(n.pos.x-this.world.arena.x,n.pos.z-this.world.arena.z)>39?this.leavingTimer+t:0,this.leavingTimer>2.4&&this.disengage()):this.animIdle(e);break}case"attack":{s=this.updateAttack(t,e,n,i);break}case"stagger":{this.staggerTimer-=t,this.staggerTimer<=0&&(this.state="chase",this.decisionTimer=.42,this.checkPhaseThreshold());break}case"enrage":{this.enrageTime+=t,this.enrageTime>=1.75&&(this.state="chase",this.decisionTimer=.3);break}case"return":{const o=this.home.x-this.pos.x,l=this.home.z-this.pos.z,c=Math.hypot(o,l);c<1.3?(this.state="dormant",this.hp=this.maxHp,this.hornHp=this.hornMax,this.hornBroken=!1,this.phase=1,this.hornL.visible=!0,this.hornR.visible=!0,this.facingYaw=.68,this.world.arenaHeat=0):(this.pos.x+=o/c*5*t,this.pos.z+=l/c*5*t,this.facingYaw=yn(this.facingYaw,Math.atan2(o,l),5,t),s=5,this.animForWalk(t,e,5)),this.pos.y=this.world.getHeight(this.pos.x,this.pos.z);break}case"dead":{this.deadTime+=t,this.deadTime<1.6&&Math.random()<t*34&&this.effects.burst(new R(this.pos.x+this.rng.range(-2.5,2.5),this.pos.y+2.6+this.rng.range(0,2.5),this.pos.z+this.rng.range(-2.5,3.5)),{count:3,colors:["#ff6a1e","#ffb654","#ff8a3a"],speed:[.8,3.5],up:3.2,size:[.18,.45],life:[.6,1.4],gravity:1.4,spread:.8}),this.deadTime>=2.45&&!this.deathReported&&(this.deathReported=!0,this.callbacks.onDeath());break}}this.updateHazards(t,e,n,i),this.pos.y=this.world.getHeight(this.pos.x,this.pos.z),this.root.position.copy(this.pos),this.root.rotation.y=this.facingYaw,this.updateAimPoint(),this.animate(t,e,s,n);const r=this.state==="dead"||this.state==="dormant"||this.state==="return"?0:this.phase===1?.25:this.phase===2?.65:1;this.world.arenaHeat=je(this.world.arenaHeat,r,2.2,t)}updateAimPoint(){this.aimPoint.set(this.pos.x,this.pos.y+3.9,this.pos.z)}updateChase(t,e,n){const i=n.pos.x-this.pos.x,s=n.pos.z-this.pos.z,r=Math.hypot(i,s),o=Math.atan2(i,s),l=this.phase===3?1.18:this.phase===2?1.08:1;(this.phase===3?2.25:1.72)*t,this.facingYaw=yn(this.facingYaw,o,this.phase===3?2.9:2.2,t);const c=Math.abs(Math.atan2(Math.sin(o-this.facingYaw),Math.cos(o-this.facingYaw)));let u=0;if(c<.75&&r>4.4){u=(r>10?4.3:2.9)*l,r<6&&(u*=.65);const h=Math.min(t*u,Math.max(0,r-4.2));this.pos.x+=i/r*h,this.pos.z+=s/r*h}if(this.clampToArena(17.6),this.pos.y=this.world.getHeight(this.pos.x,this.pos.z),this.animForWalk(t,e,u),this.decisionTimer-=t,this.decisionTimer<=0){const h=i*Math.sin(this.facingYaw)+s*Math.cos(this.facingYaw),f=this.chooseAttack(r,h);if(f)return this.startAttack(f,n),0;this.decisionTimer=.28}return u>1&&Math.sin(this.walkPhase)>.94&&Math.random()<t*16&&(this.effects.dust(new R(this.pos.x+Math.sin(this.facingYaw)*1.4,this.pos.y,this.pos.z+Math.cos(this.facingYaw)*1.4),1,1.6,"#ab9478"),this.audio.bossStep()),u}clampToArena(t){const e=this.pos.x-this.world.arena.x,n=this.pos.z-this.world.arena.z,i=Math.hypot(e,n);i>t&&(this.pos.x=this.world.arena.x+e/i*t,this.pos.z=this.world.arena.z+n/i*t)}chooseAttack(t,e){const n=this.rng.next();return t<6.8?e<-1.2?n<.68?"tail":"slam":n<.62?"slam":n<.82?"tail":"breath":t<10.2?n<.36?"slam":n<.63&&this.breathCd<=0?"breath":this.chargeCd<=0?"charge":this.breathCd<=0?"breath":"slam":t<16?this.chargeCd<=0&&n<(this.phase===3?.78:.64)?"charge":this.breathCd<=0?"breath":null:this.chargeCd<=0?"charge":null}chargeReach(t,e,n){const i=this.pos.x-this.world.arena.x,s=this.pos.z-this.world.arena.z,r=18.8,o=i*t+s*e,l=i*i+s*s-r*r,c=o*o-l;return c<=0?0:ee(-o+Math.sqrt(c)-.5,0,n)}startAttack(t,e){this.clearAttack();const n=e.pos.x-this.pos.x,i=e.pos.z-this.pos.z,s=Math.hypot(n,i)||.01,r=n/s,o=i/s;this.phase===3||this.phase;let l=this.pos.x+r*6,c=this.pos.z+o*6,u=this.facingYaw,h=0,f=0,d=0,g=1,x=.1,p=.7,m=0,_=this.pos.x,y=this.pos.z;if(t==="slam"){const E=this.phase===3?8.8:8.2;l=this.pos.x+r*Math.min(s,E),c=this.pos.z+o*Math.min(s,E);const A=l-this.world.arena.x,C=c-this.world.arena.z,S=Math.hypot(A,C);S>18.6&&(l=this.world.arena.x+A/S*18.6,c=this.world.arena.z+C/S*18.6),h=this.phase===3?5.15:4.65,g=this.phase===3?.82:.94,x=.1,p=.78}else if(t==="charge"){if(m=this.chargeReach(r,o,21),m<4.5){this.startAttack("slam",e);return}u=Math.atan2(r,o),_=this.pos.x+r*m,y=this.pos.z+o*m,f=m,d=.105,g=this.phase===3?.68:.83,x=.7,p=.95,this.chargeCd=this.phase===3?4.6:6}else t==="breath"?(u=Math.atan2(r,o),f=15,d=.37,g=.95,x=this.phase===3?2.1:1.85,p=.9,this.breathCd=this.phase===3?5.2:6.8):(h=6.25,g=.58,x=.3,p=.68);t==="slam"&&(this.facingYaw=yn(this.facingYaw,Math.atan2(l-this.pos.x,c-this.pos.z),1e3,1));const v=g+x+p;let w=null;t==="slam"?w=this.effects.spawnTelegraph({shape:"circle",x:l,z:c,y:this.world.arena.y,radius:h,color:16738860}):t==="tail"?w=this.effects.spawnTelegraph({shape:"circle",x:this.pos.x,z:this.pos.z,y:this.world.arena.y,radius:h,color:16747066}):t==="charge"?w=this.effects.spawnTelegraph({shape:"cone",x:this.pos.x,z:this.pos.z,y:this.world.arena.y,yaw:u,length:f,halfAngle:d,color:16735016}):w=this.effects.spawnTelegraph({shape:"cone",x:this.pos.x,z:this.pos.z,y:this.world.arena.y,yaw:u,length:f,halfAngle:d,color:16737323}),this.attack={kind:t,t:0,windup:g,active:x,recovery:p,total:v,targetX:l,targetZ:c,yaw:u,radius:h,length:f,halfAngle:d,indicator:w,hitDone:!1,chargeHit:!1,chargeDist:m,endX:_,endZ:y,dustTimer:0,tickTimer:0,fireTimer:0,soundCue:!1,tailDir:this.rng.chance(.5)?1:-1,started:!1},this.attackKind=t,this.state="attack",this.decisionTimer=0}updateAttack(t,e,n,i){const s=this.attack;if(!s)return this.state="chase",0;s.t+=t;const r=this.phase===3?1.17:this.phase===2?1.09:1;let o=0;const l=n.pos.x,c=n.pos.z;if(s.kind==="slam"){if(s.t<s.windup){if(s.indicator?.setProgress(Gt(s.t/s.windup)),s.t<s.windup*.62){const u=s.targetX-this.pos.x,h=s.targetZ-this.pos.z,f=Math.hypot(u,h);if(f>4.3){const d=Math.min(t*8.4,f-4.3);this.pos.x+=u/f*d,this.pos.z+=h/f*d,o=8.4,this.facingYaw=yn(this.facingYaw,Math.atan2(u,h),8,t)}else this.facingYaw=yn(this.facingYaw,Math.atan2(s.targetX-this.pos.x,s.targetZ-this.pos.z),7,t);this.pos.y=this.world.getHeight(this.pos.x,this.pos.z),this.clampToArena(17.6)}!s.soundCue&&s.t>.12&&(s.soundCue=!0,this.audio.roar(!1)),this.animForSlam(s,e)}else if(!s.hitDone){s.hitDone=!0,s.started=!0,s.indicator?.remove(),s.indicator=null;const u=new R(s.targetX,this.world.arena.y,s.targetZ);this.effects.spawnShockwave(u,s.radius+.6,"#ff8a3c",.55,1),this.effects.burst(new R(s.targetX,this.world.arena.y+.5,s.targetZ),{count:46,colors:["#ff7a2c","#ffb452","#d8b083","#8e7e66"],speed:[3,10],up:5,size:[.18,.5],life:[.45,1.15],gravity:8,spread:2.4}),this.effects.dust(u,20,s.radius*.85,"#c0a684"),this.effects.dustRing(u,s.radius*.95,26,"#bfa384"),this.effects.impactFlash(new R(s.targetX,this.world.arena.y+.45,s.targetZ),"#ffd18a",1.7),this.effects.streaks(new R(s.targetX,this.world.arena.y+.3,s.targetZ),new R(0,1,0),20,{colors:["#ffc16b","#ff8a36","#fff0d0"],speed:[5,13],life:[.28,.64],spread:.72,stretch:.04,gravity:8}),this.audio.slam(),this.callbacks.onShake(.95),i&&Math.hypot(l-s.targetX,c-s.targetZ)<s.radius+.15&&this.callbacks.onHitPlayer(27*r,s.targetX,s.targetZ,12),this.phase>=2&&this.spawnSlamHazards(s.targetX,s.targetZ,r)}s.hitDone&&s.t>=s.total&&this.finishAttack()}else if(s.kind==="tail")if(s.t<s.windup)s.indicator?.setProgress(Gt(s.t/s.windup)),this.facingYaw=yn(this.facingYaw,Math.atan2(l-this.pos.x,c-this.pos.z),3,t);else{if(!s.hitDone&&s.t>=s.windup){s.hitDone=!0,s.started=!0,s.indicator?.remove(),s.indicator=null;const h=new R(this.pos.x,this.world.arena.y,this.pos.z);this.effects.spawnShockwave(h,s.radius+.5,"#ff9a4e",.45,1.2),this.effects.dust(h,14,s.radius*.7,"#c2a585"),this.effects.dustRing(h,s.radius*.78,18,"#c1a583"),this.effects.streaks(h.clone().setY(h.y+.7),new R(Math.cos(this.facingYaw)*s.tailDir,.25,-Math.sin(this.facingYaw)*s.tailDir),10,{colors:["#ffb56a","#ff8a3d","#ead6b4"],speed:[4,10],life:[.22,.5],spread:.9,stretch:.035,gravity:5}),this.audio.tailWhoosh(),this.audio.slam(),this.callbacks.onShake(.55),i&&Math.hypot(l-this.pos.x,c-this.pos.z)<s.radius+.2&&this.callbacks.onHitPlayer(20*r,this.pos.x,this.pos.z,10)}const u=Gt((s.t-s.windup)/s.active);this.tailSweep=-s.tailDir*yt*d0(u),this.walkPhase+=t*3,s.t>=s.total&&(this.tailSweep=0,this.finishAttack())}else if(s.kind==="charge")if(s.t<s.windup)s.indicator?.setProgress(Gt(s.t/s.windup)),!s.soundCue&&s.t>.1&&(s.soundCue=!0,this.audio.roar(!1));else if(s.t<s.windup+s.active){s.started||(s.started=!0,s.indicator?.remove(),s.indicator=null,this.audio.roar(!1),this.callbacks.onShake(.25),this.effects.dustRing(new R(this.pos.x,this.pos.y,this.pos.z),2.5,16,"#bda588"));const u=s.chargeDist/s.active,h=Math.sin(s.yaw),f=Math.cos(s.yaw),d=Math.hypot(s.endX-this.pos.x,s.endZ-this.pos.z),g=Math.min(u*t,d);this.pos.x+=h*g,this.pos.z+=f*g,o=u,this.facingYaw=s.yaw,s.dustTimer-=t,s.dustTimer<=0&&(s.dustTimer=.045,this.effects.dust(new R(this.pos.x-h*2,this.pos.y,this.pos.z-f*2),2,1.8,"#b69e80"),this.effects.burst(new R(this.pos.x+h*2,this.pos.y+.5,this.pos.z+f*2),{count:2,colors:["#ff8a34","#ffc168"],speed:[1,4],up:2,size:[.08,.22],life:[.25,.5],gravity:4,spread:.7}),this.rng.chance(.7)&&this.effects.streaks(new R(this.pos.x-h*2.1,this.pos.y+.8,this.pos.z-f*2.1),new R(-h,.25,-f),2,{colors:["#ffb267","#ff8435","#ffe2bb"],speed:[3,8],life:[.18,.38],spread:.5,stretch:.032,gravity:3.5})),i&&!s.chargeHit&&Math.hypot(l-this.pos.x,c-this.pos.z)<3.35&&(s.chargeHit=!0,this.callbacks.onHitPlayer(31*r,this.pos.x-h,this.pos.z-f,14),this.effects.spawnShockwave(new R(l,this.pos.y,c),3.2,"#ff9f56",.35,.5)),this.pos.y=this.world.getHeight(this.pos.x,this.pos.z),this.walkPhase+=t*17}else s.t>=s.total&&this.finishAttack();else if(s.kind==="breath")if(s.t<s.windup){if(s.indicator?.setProgress(Gt(s.t/s.windup)),s.fireTimer-=t,s.fireTimer<=0){s.fireTimer=.07;const u=this.mouthPoint();this.effects.burst(u,{count:2,colors:["#ff7a2c","#ffb654"],speed:[.3,1.4],up:1.2,size:[.08,.22],life:[.25,.55],gravity:-.6,spread:.35})}!s.soundCue&&s.t>.08&&(s.soundCue=!0,this.audio.roar(!1))}else if(s.t<s.windup+s.active){if(s.started||(s.started=!0,s.tickTimer=.12,s.fireTimer=0,this.audio.fire(s.active),this.callbacks.onShake(.35)),s.indicator?.setProgress(1),s.fireTimer-=t,s.fireTimer<=0){s.fireTimer=.035;const u=this.mouthPoint(),h=Math.sin(s.yaw),f=Math.cos(s.yaw),d=new R(h,0,f);this.effects.fireBurst(u,d,.33,4),this.rng.chance(.45)&&this.effects.streaks(u,d,2,{colors:["#ffd18a","#ff8a3d","#fff2d5"],speed:[8,17],life:[.2,.42],spread:.24,stretch:.034,gravity:-.6,drag:.45}),this.rng.chance(.14)&&this.effects.smoke(u,"#544743",1.25)}if(s.tickTimer-=t,s.tickTimer<=0&&(s.tickTimer=.48,this.effects.spawnShockwave(new R(this.pos.x+Math.sin(s.yaw)*5,this.world.arena.y,this.pos.z+Math.cos(s.yaw)*5),4.5,"#ff6e28",.3,1.4),i)){const u=l-this.pos.x,h=c-this.pos.z,f=Math.hypot(u,h),d=Math.abs(Math.atan2(Math.sin(Math.atan2(u,h)-s.yaw),Math.cos(Math.atan2(u,h)-s.yaw)));f<s.length+2&&d<s.halfAngle+.04&&this.callbacks.onHitPlayer(11*r,this.pos.x,this.pos.z,5)}}else s.indicator&&(s.indicator.remove(),s.indicator=null),s.t>=s.total&&this.finishAttack();return this.attack&&(this.pos.y=this.world.getHeight(this.pos.x,this.pos.z)),o}mouthPoint(){const t=Math.sin(this.facingYaw),e=Math.cos(this.facingYaw);return new R(this.pos.x+t*5.3,this.pos.y+5.9,this.pos.z+e*5.3)}spawnSlamHazards(t,e,n){const i=this.phase===3?5:4,s=this.phase===3?5.1:4.4,r=this.rng.range(0,yt);for(let o=0;o<i;o++){const l=r+o/i*yt,c=t+Math.cos(l)*s,u=e+Math.sin(l)*s,h=c-this.world.arena.x,f=u-this.world.arena.z,d=Math.hypot(h,f),g=d>18.8?this.world.arena.x+h/d*18.8:c,x=d>18.8?this.world.arena.z+f/d*18.8:u,p=this.phase===3?2.75:2.35,m=.55+o*.08,_=this.effects.spawnTelegraph({shape:"circle",x:g,z:x,y:this.world.arena.y,radius:p,color:16733480});this.hazards.push({x:g,z:x,radius:p,delay:m,timer:0,exploded:!1,indicator:_,delayDone:!1})}}updateHazards(t,e,n,i){if(this.hazards.length===0)return;const s=this.phase===3?1.17:this.phase===2?1.09:1;for(let r=this.hazards.length-1;r>=0;r--){const o=this.hazards[r];if(o.timer+=t,o.exploded)o.timer>=o.delay+.45&&this.hazards.splice(r,1);else if(o.indicator?.setProgress(Gt(o.timer/o.delay)),o.timer>=o.delay){o.exploded=!0,o.indicator?.remove(),o.indicator=null;const l=new R(o.x,this.world.arena.y,o.z);this.effects.spawnShockwave(l,o.radius+.45,"#ff5a25",.42,.7),this.effects.burst(new R(o.x,this.world.arena.y+.4,o.z),{count:26,colors:["#ff5d1e","#ffb24d","#ff8c35"],speed:[2.5,8],up:4.5,size:[.16,.45],life:[.4,.9],gravity:5.5,spread:1.8}),this.audio.emberBurst(),this.callbacks.onShake(.35),i&&Math.hypot(n.pos.x-o.x,n.pos.z-o.z)<o.radius+.1&&this.callbacks.onHitPlayer(15*s,o.x,o.z,8)}}}finishAttack(){this.clearAttack(),this.tailBaseG.rotation.y=0,this.state="chase",this.decisionTimer=Math.max(.3,this.rng.range(.62,1.18)-(this.phase-1)*.13)}pushPlayer(t){if(this.state==="dead"||t.state==="dead"||!this.root.visible)return;const e=t.pos.x-this.pos.x,n=t.pos.z-this.pos.z,i=Math.hypot(e,n),s=2.9;if(i<s&&i>1e-4){const r=s-i;t.pos.x+=e/i*r,t.pos.z+=n/i*r}}animIdle(t){this.anim.legAmp=.01,this.anim.bodyY=Math.sin(t*1.15)*.055,this.anim.pitch=Math.sin(t*.75)*.018+.015,this.anim.roll=0,this.anim.neckX=.08+Math.sin(t*.85)*.025,this.anim.headX=Math.sin(t*.6)*.03,this.anim.jaw=.06+Math.max(0,Math.sin(t*.8))*.04,this.anim.frontLift=0,this.anim.lowerBend=0}animForWalk(t,e,n){this.walkPhase+=t*(1.05+n*.55),this.anim.legAmp=ee(n*.115,0,.62),this.anim.bodyY=Math.abs(Math.sin(this.walkPhase*2))*.1*ee(n/4,0,1),this.anim.pitch=.035+ee(n*.004,0,.05),this.anim.roll=Math.sin(this.walkPhase)*.025,this.anim.neckX=.11+Math.sin(e*1.2)*.02,this.anim.headX=-.04,this.anim.jaw=.08+Math.max(0,Math.sin(e*1.3))*.04,this.anim.frontLift=0,this.anim.lowerBend=.12}animForSlam(t,e){const n=Gt(t.t/t.windup),i=He(0,.34,n)*(1-He(.84,1,n));if(!t.hitDone)this.anim.pitch=-.34*i,this.anim.bodyY=.25*i,this.anim.frontLift=-.55*i,this.anim.neckX=-.1*i+.1,this.anim.headX=-.18*i,this.anim.jaw=.08+.36*i+Math.max(0,Math.sin(e*20))*.04*i,this.anim.legAmp=.02,this.anim.lowerBend=.2*i,this.anim.roll=0;else{const s=Gt((t.t-t.windup)/(t.recovery+.1));this.anim.pitch=Bt(.17,.04,xs(s)),this.anim.bodyY=Bt(-.08,0,xs(s)),this.anim.frontLift=0,this.anim.jaw=.16*(1-s)+.06,this.anim.lowerBend=.25*(1-s),this.anim.neckX=.2,this.anim.headX=-.06}}animate(t,e,n,i){const s=this.state,r=this.attack;if(this.anim.legAmp,s==="dormant"||s==="return")s==="dormant"&&this.animIdle(e);else if(s==="intro"){const p=Gt(this.introTime/2.15),m=He(.08,.25,p)*(1-He(.82,1,p));this.anim.pitch=-.11*m+.015,this.anim.bodyY=.07*m,this.anim.neckX=.08-.48*m,this.anim.headX=-.16*m,this.anim.jaw=.06+(.58+Math.sin(e*26)*.07)*m,this.anim.frontLift=-.18*m,this.anim.legAmp=.01,this.anim.roll=Math.sin(e*23)*.006*m,this.anim.lowerBend=.12*m}else if(s==="enrage"){const p=Gt(this.enrageTime/1.75),m=He(.05,.25,p)*(1-He(.82,1,p));this.anim.pitch=-.14*m,this.anim.bodyY=.11*m,this.anim.neckX=.08-.45*m,this.anim.headX=-.2*m,this.anim.jaw=.06+(.62+Math.sin(e*29)*.08)*m,this.anim.frontLift=-.15*m,this.anim.roll=Math.sin(e*34)*.014*m,this.anim.legAmp=.02,this.anim.lowerBend=.15}else if(s==="stagger"){const p=1-Gt(this.staggerTimer/1.55),m=Math.sin(e*22)*.025*(1-p);this.anim.pitch=.16,this.anim.bodyY=-.14,this.anim.roll=.1*Math.sin(p*Math.PI)+m,this.anim.neckX=.34,this.anim.headX=.2,this.anim.jaw=.28+Math.sin(e*8)*.06,this.anim.legAmp=.01,this.anim.lowerBend=.35*Math.sin(p*Math.PI),this.anim.frontLift=0}else if(s==="dead"){const p=Gt(this.deadTime/1.9);this.anim.pitch=.24*p,this.anim.bodyY=-1.15*p,this.anim.roll=.92*p,this.anim.neckX=.42*p+.08,this.anim.headX=.28*p,this.anim.jaw=.06+.3*p,this.anim.frontLift=.1*p,this.anim.legAmp=.01,this.anim.lowerBend=.45*p}else if(s==="attack"&&r){if(r.kind==="slam")this.animForSlam(r,e);else if(r.kind==="charge"){const p=Gt(r.t/r.windup);if(r.t<r.windup)this.anim.pitch=.17*p,this.anim.bodyY=-.14*p,this.anim.roll=0,this.anim.neckX=.28*p+.08,this.anim.headX=.05,this.anim.jaw=.08+.15*p,this.anim.legAmp=.05,this.anim.lowerBend=.46*p,this.anim.frontLift=.05,this.walkPhase+=t*3;else if(r.t<r.windup+r.active)this.anim.pitch=.15,this.anim.bodyY=Math.abs(Math.sin(this.walkPhase*2))*.12,this.anim.neckX=.32,this.anim.headX=.08,this.anim.jaw=.2+.12*Math.sin(e*15),this.anim.legAmp=.92,this.anim.lowerBend=.25,this.anim.frontLift=0,this.anim.roll=Math.sin(this.walkPhase)*.035;else{const m=Gt((r.t-r.windup-r.active)/r.recovery);this.anim.pitch=Bt(.12,.035,xs(m)),this.anim.bodyY=Bt(-.08,0,m),this.anim.neckX=.16,this.anim.headX=-.04,this.anim.jaw=.1,this.anim.legAmp=Bt(.4,.05,m),this.anim.lowerBend=Bt(.3,.1,m),this.anim.roll=0,this.anim.frontLift=0}}else if(r.kind==="breath"){const p=Gt(r.t/r.windup);if(r.t<r.windup)this.anim.pitch=-.08*p,this.anim.bodyY=.06*p,this.anim.roll=Math.sin(e*22)*.008*p,this.anim.neckX=.08-.36*p,this.anim.headX=-.12*p,this.anim.jaw=.06+.28*p+Math.sin(e*25)*.03*p,this.anim.legAmp=.02,this.anim.lowerBend=.15*p,this.anim.frontLift=-.06*p;else if(r.t<r.windup+r.active)this.anim.pitch=-.05,this.anim.bodyY=.03,this.anim.roll=Math.sin(e*17)*.012,this.anim.neckX=-.22+Math.sin(e*6)*.045,this.anim.headX=-.06+Math.sin(e*7.3)*.03,this.anim.jaw=.54+Math.sin(e*18)*.07,this.anim.legAmp=.03,this.anim.lowerBend=.2,this.anim.frontLift=-.05;else{const m=Gt((r.t-r.windup-r.active)/r.recovery);this.anim.pitch=Bt(-.04,.035,m),this.anim.bodyY=Bt(.03,0,m),this.anim.roll=0,this.anim.neckX=Bt(-.16,.1,m),this.anim.headX=0,this.anim.jaw=Bt(.45,.07,m),this.anim.legAmp=.04,this.anim.lowerBend=.12,this.anim.frontLift=0}}else if(r.kind==="tail"){const p=Gt(r.t/r.windup);if(r.t<r.windup)this.anim.pitch=Bt(.04,-.045,p*p),this.anim.roll=.055*p,this.anim.bodyY=.035*p,this.anim.neckX=.16,this.anim.headX=-.02,this.anim.jaw=.14+Math.sin(e*14)*.04,this.anim.legAmp=.02,this.anim.lowerBend=.2,this.anim.frontLift=.02;else{const m=Gt((r.t-r.windup)/r.active);this.anim.pitch=.015,this.anim.roll=.09*Math.sin(m*Math.PI),this.anim.bodyY=.02,this.anim.neckX=.14,this.anim.headX=0,this.anim.jaw=.18,this.anim.legAmp=.02,this.anim.lowerBend=.22,this.anim.frontLift=0}}}const o=1-Math.exp(-11*t);if(this.bodyG.position.y=Bt(this.bodyG.position.y,this.anim.bodyY,o),this.bodyG.rotation.x=Bt(this.bodyG.rotation.x,this.anim.pitch,o),this.bodyG.rotation.z=Bt(this.bodyG.rotation.z,this.anim.roll,o),this.hitRecoil=Math.max(0,this.hitRecoil-t*4.8),this.hitRecoil>0){const p=this.hitRecoil*this.hitRecoil;this.bodyG.position.z=-p*.48,this.bodyG.rotation.x-=this.hitRecoil*.055,this.bodyG.position.x=Math.sin(e*72)*this.hitRecoil*.06}else this.bodyG.position.z!==0&&(this.bodyG.position.z=0,this.bodyG.position.x=0);this.neckG.rotation.x=Bt(this.neckG.rotation.x,this.anim.neckX,1-Math.exp(-9*t)),this.neckG.rotation.z=Bt(this.neckG.rotation.z,-this.anim.roll*.35,1-Math.exp(-8*t)),this.headG.rotation.x=Bt(this.headG.rotation.x,this.anim.headX,1-Math.exp(-9*t));const l=i.pos.x-this.pos.x,c=i.pos.z-this.pos.z,u=Math.atan2(l*Math.cos(this.facingYaw)-c*Math.sin(this.facingYaw),l*Math.sin(this.facingYaw)+c*Math.cos(this.facingYaw)),h=s==="dormant"||s==="return"||s==="dead"?0:ee(u,-.38,.38);this.headG.rotation.y=Bt(this.headG.rotation.y,h,1-Math.exp(-4*t)),this.jawG.rotation.x=Bt(this.jawG.rotation.x,this.anim.jaw,1-Math.exp(-12*t));for(const p of this.legs){const m=Math.sin(this.walkPhase+p.offset),_=Math.cos(this.walkPhase+p.offset),y=p.front?this.anim.frontLift:0,v=m*this.anim.legAmp+y,w=Math.max(0,_)*this.anim.legAmp*.55+this.anim.lowerBend+(p.front?-y*.3:0);p.g.rotation.x=Bt(p.g.rotation.x,v,1-Math.exp(-11*t)),p.lower.rotation.x=Bt(p.lower.rotation.x,w,1-Math.exp(-11*t)),p.paw.rotation.x=Bt(p.paw.rotation.x,-w*.25,1-Math.exp(-10*t))}const f=s==="attack"&&this.attack?.kind==="tail"?this.tailSweep:0;s==="attack"&&this.attack?.kind==="tail"?this.tailBaseG.rotation.y=f:this.tailBaseG.rotation.y=Bt(this.tailBaseG.rotation.y,Math.sin(e*1.5)*.12,1-Math.exp(-4*t));for(let p=0;p<this.tailSegs.length;p++){const m=Math.sin(e*2-p*.85)*(.08+p*.028)*(s==="attack"&&this.attack?.kind==="tail"?.25:1);this.tailSegs[p].rotation.y=Bt(this.tailSegs[p].rotation.y,m,1-Math.exp(-5*t)),this.tailSegs[p].rotation.x=Bt(this.tailSegs[p].rotation.x,Math.sin(e*1.3-p*.7)*.04,1-Math.exp(-4*t))}const d=s==="dead"?1-Gt(this.deadTime/2):1,g=(this.phase-1)*.7,x=s==="enrage"?1.5:0;if(this.moltenMat.emissiveIntensity=(2.6+g*1.1+x+Math.sin(e*5.2)*.28)*d,this.eyeMat.emissiveIntensity=((this.phase===1?4.4:this.phase===2?5.2:6.2)+Math.sin(e*3.4)*.35)*d,this.coreLight.intensity=(this.phase===1?46:this.phase===2?72:108)*(.86+Math.sin(e*7.1)*.1+(s==="enrage"?.4:0))*d,this.hitFlash>0){const p=this.hitFlash/.09;for(const m of this.flashMats)m.emissive.setRGB(1,.22,.07),m.emissiveIntensity=p*.055;this.flashState=!0}else if(this.flashState){for(const p of this.flashMats)p.emissive.setRGB(0,0,0),p.emissiveIntensity=0;this.flashState=!1}}}function no(a,t,e){const n=a.sampleRate,i=Math.floor(n*e),s=a.createBuffer(1,i,n),r=s.getChannelData(0);let o=0,l=0,c=0,u=0,h=0,f=0,d=0,g=0,x=0;for(let p=0;p<i;p++){const m=Math.random()*2-1;let _;t==="white"?_=m*.72:t==="pink"?(o=.99886*o+m*.0555179,l=.99332*l+m*.0750759,c=.969*c+m*.153852,u=.8665*u+m*.3104856,h=.55*h+m*.5329522,f=-.7616*f-m*.016898,_=(o+l+c+u+h+f+d+m*.5362)*.11,d=m*.115926):(g=(g+.02*m)/1.02,_=g*3.5),r[p]=_,Math.abs(_)>x&&(x=Math.abs(_))}if(x>0)for(let p=0;p<i;p++)r[p]=r[p]/x*.86;return s}function E1(a){const t=a.sampleRate,e=Math.floor(t*2.6),n=a.createBuffer(2,e,t);for(let i=0;i<2;i++){const s=n.getChannelData(i);let r=0;for(let o=0;o<e;o++){const l=o/e,c=Math.pow(1-l,2.8),u=Math.random()*2-1;r+=(u-r)*(i===0?.3:.34),s[o]=r*c*.85}for(const[o,l]of[[11,.46],[19,.34],[31,.27],[47,.19],[73,.12]]){const c=Math.floor((o+i*5.3)*.001*t);c<e&&(s[c]+=i===0?l:l*.9)}}return n}function A1(a){const t=new Float32Array(1024);for(let e=0;e<1024;e++){const n=e/511.5-1;t[e]=Math.tanh(n*a)/Math.tanh(a)}return t}function R1(a){const t=new Float32Array(2048);for(let e=0;e<2048;e++){const n=e/1023.5-1;t[e]=Math.tanh(n*a)/a}return t}class C1{ctx=null;master;sfxBus;musicBus;exploreBus;battleBus;padGain;padFilter;windGain;windFilter;leafGain;fireRoarGain;fireCrackleBus;waterGain;waterBubbleBus;waterFilterLow;waterFilterHigh;heatRumbleGain;heatCrackleBus;chargeCoolGain;chargeWarmGain;chargeNoiseGain;chargeNoiseFilter;reverb;delay;noiseBuffers;scene="silent";beds=!1;nextPluck=0;nextDrum=0;nextWild=0;nextFireCrackle=0;nextHeatCrackle=0;nextBubble=0;drumIndex=0;pluckIndex=0;stepParity=0;musicVolume=.7;sfxVolume=.8;muted=!1;appliedScene=null;lastChargeLevel=-2;envFire=0;envWater=0;envHeat=0;ready=!1;scale=[293.66,349.23,392,440,523.25,587.33];melody=[0,2,1,3,-1,2,4,3,1,0,-1,2,5,3,2,1];async init(t,e={}){if(this.ready){!t&&this.ctx?.state==="suspended"&&await this.ctx.resume().catch(()=>{});return}try{let n;if(t)n=t;else{const E=window.AudioContext||window.webkitAudioContext;if(!E)return;n=new E}this.ctx=n;const i=this.ctx,s=e.beds!==!1;this.beds=s;const r=i.createGain();r.gain.value=.82;const o=i.createWaveShaper();o.curve=R1(.9),o.oversample="2x",r.connect(o),o.connect(i.destination),this.master=r;const l=i.createGain();l.gain.value=this.sfxVolume;const c=i.createBiquadFilter();c.type="highpass",c.frequency.value=30,c.Q.value=.5;const u=i.createBiquadFilter();u.type="peaking",u.frequency.value=3200,u.Q.value=.8,u.gain.value=-2.5;const h=i.createBiquadFilter();h.type="highshelf",h.frequency.value=6200,h.gain.value=-3,l.connect(c),c.connect(u),u.connect(h),h.connect(r),this.sfxBus=l;const f=i.createGain();f.gain.value=this.musicVolume;const d=i.createBiquadFilter();d.type="highpass",d.frequency.value=26,d.Q.value=.5;const g=i.createBiquadFilter();g.type="highshelf",g.frequency.value=6500,g.gain.value=-1.5,f.connect(d),d.connect(g),g.connect(r),this.musicBus=f;const x=i.createConvolver();x.buffer=E1(i);const p=i.createGain();p.gain.value=.8,x.connect(p),p.connect(r),this.reverb=x,this.noiseBuffers={white:no(i,"white",3),pink:no(i,"pink",3),brown:no(i,"brown",3)};const m=i.createGain();m.gain.value=0,m.connect(l);const _=i.createGain();_.gain.value=0,_.connect(l);for(const[E,A,C]of[[293.66,.32,m],[441,.13,m],[589.6,.055,m]]){const S=i.createOscillator();S.type="sine",S.frequency.value=E;const M=i.createGain();M.gain.value=A,S.connect(M),M.connect(C),S.start()}const y=i.createBufferSource();y.buffer=this.noiseBuffers.pink,y.loop=!0;const v=i.createBiquadFilter();v.type="bandpass",v.frequency.value=1500,v.Q.value=2.2;const w=i.createGain();w.gain.value=.5,y.connect(v),v.connect(w),w.connect(m),y.start();for(const[E,A,C]of[[146.83,.35,"triangle"],[98,.28,"sine"],[196,.17,"sine"]]){const S=i.createOscillator();S.type=C,S.frequency.value=E;const M=i.createGain();M.gain.value=A;const L=i.createBiquadFilter();L.type="lowpass",L.frequency.value=520,L.Q.value=.6,S.connect(M),M.connect(L),L.connect(_),S.start()}this.chargeCoolGain=m,this.chargeWarmGain=_,this.chargeNoiseGain=w,this.chargeNoiseFilter=v,s&&this.buildBeds(i),this.ready=!0,this.setVolumes(this.musicVolume,this.sfxVolume),this.setScene(this.scene),!t&&n.state==="suspended"&&await this.ctx.resume().catch(()=>{})}catch{this.ready=!1}}buildBeds(t){const e=t.createGain();e.gain.value=1,e.connect(this.musicBus),this.exploreBus=e;const n=t.createDelay(1.2);n.delayTime.value=.43;const i=t.createGain();i.gain.value=.27;const s=t.createGain();s.gain.value=.3,n.connect(i),i.connect(n),n.connect(s),s.connect(e),s.connect(this.reverb),this.delay=n;const r=t.createGain();r.gain.value=0,r.connect(this.musicBus),this.battleBus=r;const o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=480,o.Q.value=.7;const l=t.createGain();l.gain.value=.04,o.connect(l),l.connect(this.musicBus);const c=t.createGain();c.gain.value=.55,l.connect(c),c.connect(this.reverb),this.padGain=l,this.padFilter=o;const u=[[73.42,"triangle",.22,1],[110,"triangle",.2,2],[146.83,"sine",.17,3],[220,"triangle",.1,4]];for(const[Mt,Wt,Ct,se]of u){const Ne=t.createOscillator();Ne.type=Wt,Ne.frequency.value=Mt,Ne.detune.value=(se-2.5)*3.2;const D=t.createGain();D.gain.value=Ct,Ne.connect(D),D.connect(o),Ne.start();const we=t.createOscillator();we.frequency.value=.035+se*.011;const Kt=t.createGain();Kt.gain.value=Ct*.3,we.connect(Kt),Kt.connect(D.gain),we.start()}const h=t.createBufferSource();h.buffer=this.noiseBuffers.brown,h.loop=!0;const f=t.createBiquadFilter();f.type="lowpass",f.frequency.value=330,f.Q.value=.5;const d=t.createGain();d.gain.value=0,h.connect(f),f.connect(d),d.connect(this.sfxBus),h.start();const g=t.createOscillator();g.frequency.value=.07;const x=t.createGain();x.gain.value=110,g.connect(x),x.connect(f.frequency),g.start(),this.windGain=d,this.windFilter=f;const p=t.createBufferSource();p.buffer=this.noiseBuffers.white,p.loop=!0;const m=t.createBiquadFilter();m.type="highpass",m.frequency.value=1300,m.Q.value=.4;const _=t.createBiquadFilter();_.type="bandpass",_.frequency.value=2300,_.Q.value=.5;const y=t.createGain();y.gain.value=0,p.connect(m),m.connect(_),_.connect(y),y.connect(this.sfxBus),p.start();const v=t.createOscillator();v.frequency.value=.09;const w=t.createGain();w.gain.value=260,v.connect(w),w.connect(_.frequency),v.start(),this.leafGain=y;const E=t.createGain();E.gain.value=0,E.connect(this.sfxBus);const A=t.createBufferSource();A.buffer=this.noiseBuffers.pink,A.loop=!0;const C=t.createBiquadFilter();C.type="bandpass",C.frequency.value=520,C.Q.value=.65;const S=t.createGain();S.gain.value=1,A.connect(C),C.connect(S),S.connect(E),A.start();const M=t.createBufferSource();M.buffer=this.noiseBuffers.white,M.loop=!0;const L=t.createBiquadFilter();L.type="bandpass",L.frequency.value=1750,L.Q.value=.7;const I=t.createGain();I.gain.value=.13,M.connect(L),L.connect(I),I.connect(E),M.start();const k=t.createOscillator();k.frequency.value=.16;const H=t.createGain();H.gain.value=70,k.connect(H),H.connect(C.frequency),k.start(),this.waterGain=E,this.waterFilterLow=C,this.waterFilterHigh=L;const G=t.createGain();G.gain.value=0,G.connect(this.sfxBus),this.waterBubbleBus=G;const K=t.createGain();K.gain.value=0,K.connect(this.sfxBus);const $=t.createBufferSource();$.buffer=this.noiseBuffers.brown,$.loop=!0;const q=t.createBiquadFilter();q.type="bandpass",q.frequency.value=170,q.Q.value=.55;const lt=t.createGain();lt.gain.value=1,$.connect(q),q.connect(lt),lt.connect(K),$.start(),this.fireRoarGain=K;const ft=t.createGain();ft.gain.value=0,ft.connect(this.sfxBus),this.fireCrackleBus=ft;const Et=t.createGain();Et.gain.value=0,Et.connect(this.sfxBus);const jt=t.createBufferSource();jt.buffer=this.noiseBuffers.brown,jt.loop=!0;const he=t.createBiquadFilter();he.type="lowpass",he.frequency.value=95,he.Q.value=.6;const Me=t.createGain();Me.gain.value=1,jt.connect(he),he.connect(Me),Me.connect(Et),jt.start();const ce=t.createOscillator();ce.frequency.value=.23;const tt=t.createGain();tt.gain.value=24,ce.connect(tt),tt.connect(he.frequency),ce.start(),this.heatRumbleGain=Et;const nt=t.createGain();nt.gain.value=0,nt.connect(this.sfxBus),this.heatCrackleBus=nt,this.applyAmbientLevels()}setVolumes(t,e){this.musicVolume=Gt(t),this.sfxVolume=Gt(e),this.ready&&(this.musicBus.gain.setTargetAtTime(this.muted?0:this.musicVolume,this.ctx.currentTime,.06),this.sfxBus.gain.setTargetAtTime(this.muted?0:this.sfxVolume,this.ctx.currentTime,.06))}setMuted(t){this.muted=t,this.setVolumes(this.musicVolume,this.sfxVolume)}isMuted(){return this.muted}setScene(t){if(!this.ready){this.scene=t;return}if(this.scene===t&&this.appliedScene===t)return;this.scene=t,this.appliedScene=t;const e=this.ctx.currentTime,n=t==="battle",i=t==="paused"||t==="defeat";this.beds&&(this.battleBus.gain.setTargetAtTime(n?1:0,e,n?.25:1.2),this.exploreBus.gain.setTargetAtTime(n?.38:i?.22:t==="victory"?.75:1,e,.8),this.padGain.gain.setTargetAtTime(i?.016:t==="title"?.052:t==="battle"?.036:.04,e,.7)),t!=="explore"&&t!=="battle"&&this.setChargeLevel(-1),this.applyAmbientLevels()}getScene(){return this.scene}setEnvironment(t,e,n){const i=Gt(t),s=Gt(e),r=Gt(n);Math.abs(i-this.envFire)+Math.abs(s-this.envWater)+Math.abs(r-this.envHeat)<.012||(this.envFire=i,this.envWater=s,this.envHeat=r,this.ready&&this.beds&&this.applyAmbientLevels())}applyAmbientLevels(){if(!this.ready||!this.beds)return;const t=this.ctx.currentTime,e=this.scene,n=e==="paused"||e==="defeat"||e==="silent",i=n?.35:1,s=e==="title"?.034:e==="explore"?.032:e==="battle"?.018:e==="victory"?.02:n?.008:.012,r=e==="title"?.0085:e==="explore"?.011:e==="battle"?.0025:e==="victory"?.003:n?.0015:.006;this.windGain.gain.setTargetAtTime(s,t,.6),this.leafGain.gain.setTargetAtTime(r,t,.7),this.fireRoarGain.gain.setTargetAtTime(this.envFire*.045*i,t,.35),this.fireCrackleBus.gain.setTargetAtTime(this.envFire*.8*i,t,.35),this.waterGain.gain.setTargetAtTime(this.envWater*.05*i,t,.45),this.waterBubbleBus.gain.setTargetAtTime(this.envWater*.8*i,t,.45),this.heatRumbleGain.gain.setTargetAtTime(this.envHeat*.055*i,t,.55),this.heatCrackleBus.gain.setTargetAtTime(this.envHeat*.65*i,t,.55)}setChargeLevel(t){if(!this.ready)return;const e=t<0?-1:Gt(t);if(e===this.lastChargeLevel)return;this.lastChargeLevel=e;const n=this.ctx.currentTime,i=e>=0,s=i?Gt((e-.52)/.4):0,r=i?1-s*.72:0,o=i?.07:.11;this.chargeCoolGain.gain.setTargetAtTime(r*(.07+.02*(i?e:0)),n,o),this.chargeWarmGain.gain.setTargetAtTime(s*.09,n,o),this.chargeNoiseGain.gain.setTargetAtTime(i?.45+.35*e:0,n,o),this.chargeNoiseFilter.frequency.setTargetAtTime(1200+(i?e:0)*1200,n,o)}update(t){if(!this.ready||!this.beds)return;const e=this.ctx;this.nextPluck===0&&(this.nextPluck=e.currentTime+.6,this.nextDrum=e.currentTime+.3,this.nextWild=e.currentTime+4,this.nextFireCrackle=e.currentTime+.6,this.nextHeatCrackle=e.currentTime+.9,this.nextBubble=e.currentTime+1.4);const n=e.currentTime,i=this.scene;if((i==="title"||i==="explore")&&n>=this.nextPluck){const s=this.melody[this.pluckIndex%this.melody.length];if(this.pluckIndex++,s>=0){const r=this.scale[s];if(i==="title"){const o=this.busOut(this.exploreBus,.32);this.bell(o,r*2,.055,n,1.7),Math.random()<.45&&this.bell(o,r*3,.024,n+.22,1.3)}else this.pluckNote(r,.052,n,this.exploreBus)}this.nextPluck=n+(i==="title"?1.65:2.05)+Math.random()*.7}if(i==="battle"&&n>=this.nextDrum){const s=this.drumIndex++%16,r=s===0||s===6||s===10;this.drum(r?1:s%4===0?.7:.42,r?79:96,n,r?.25:.13),(s===6||s===14)&&this.drum(.3,136,n+.16,.085),s===0&&this.lowPulse(n,.085),this.nextDrum=n+.38}(i==="explore"||i==="title"||i==="battle")&&(n>=this.nextWild&&(this.bird(n),this.nextWild=n+(i==="battle"?9:5)+Math.random()*6),this.envFire>.04?n>=this.nextFireCrackle&&(this.spawnCrackle(this.fireCrackleBus,.45+.55*this.envFire,0),this.nextFireCrackle=n+.045+Math.random()*.2):this.nextFireCrackle=n+.15,this.envWater>.12?n>=this.nextBubble&&(this.spawnBubble(),this.nextBubble=n+.32+Math.random()*1.15):this.nextBubble=n+.8,this.envHeat>.12?n>=this.nextHeatCrackle&&(this.spawnCrackle(this.heatCrackleBus,.35+.65*this.envHeat,1),this.nextHeatCrackle=n+.08+Math.random()*.36):this.nextHeatCrackle=n+.4)}busOut(t,e=0){const n=this.ctx,i=n.createGain();if(i.gain.value=1,i.connect(t),e>0){const s=n.createGain();s.gain.value=e,i.connect(s),s.connect(this.reverb)}return i}sfxOut(t=.08){return this.busOut(this.sfxBus,t)}surfaceTrim(t){return{grass:5.6,earth:3.5,gravel:3.7,stone:2.8,wood:1.3,snow:7,water:6}[t]}landTrim(t){return{grass:4.3,earth:3.3,gravel:3.1,stone:3.3,wood:1.8,snow:4.2,water:4}[t]}noiseShot(t){if(!this.ready)return;const e=this.ctx,n=t.at??e.currentTime+(t.delay??0),i=Math.max(.025,t.dur),s=Math.min(t.attack??.006,i*.55),r=Math.max(0,Math.min(t.hold??0,i-s-.02)),o=e.createBufferSource();o.buffer=this.noiseBuffers[t.color??"pink"],o.loop=!0,o.playbackRate.value=(t.rate??1)*(.985+Math.random()*.03);let l=o;if(t.hp){const f=e.createBiquadFilter();f.type="highpass",f.frequency.value=Math.max(20,t.hp),f.Q.value=.55,l.connect(f),l=f}if(t.type){const f=e.createBiquadFilter();f.type=t.type,f.Q.value=t.q??.8;const d=Math.max(20,t.freq0??1e3);f.frequency.setValueAtTime(d,n),t.freq1!==void 0&&f.frequency.exponentialRampToValueAtTime(Math.max(20,t.freq1),n+i),l.connect(f),l=f}if(t.lp){const f=e.createBiquadFilter();f.type="lowpass",f.frequency.value=Math.max(20,t.lp),f.Q.value=t.lpQ??.6,l.connect(f),l=f}const c=e.createGain(),u=Math.max(2e-4,t.gain);if(c.gain.setValueAtTime(1e-4,n),c.gain.linearRampToValueAtTime(u,n+s),r>.001&&c.gain.setValueAtTime(u,n+s+r),c.gain.exponentialRampToValueAtTime(1e-4,n+i),l.connect(c),l=c,t.pan!==void 0){const f=e.createStereoPanner();f.pan.value=ee(t.pan,-1,1),l.connect(f),l=f}l.connect(t.out);const h=o.buffer;o.start(n,Math.random()*Math.max(0,h.duration-1.2)),o.stop(n+i+.06)}modal(t){if(!this.ready)return;const e=this.ctx,n=t.at??e.currentTime+(t.delay??0),i=t.attack??.003,s=t.spread??.06,r=(t.freqs.length-1)/2;for(let o=0;o<t.freqs.length;o++){const l=t.freqs[o],c=Math.max(.02,t.decays[o]??.2),u=(t.gains?.[o]??1)*(t.gain??1);if(!(l>25&&l<15e3)||u<=1e-5)continue;const h=e.createOscillator();h.type=t.type??"sine",t.glide?(h.frequency.setValueAtTime(l*(1+t.glide),n),h.frequency.exponentialRampToValueAtTime(l,n+Math.min(.11,Math.max(.025,c*.45)))):h.frequency.setValueAtTime(l,n);const f=e.createGain();f.gain.setValueAtTime(1e-4,n),f.gain.linearRampToValueAtTime(u,n+Math.min(i,c*.4)),f.gain.exponentialRampToValueAtTime(1e-4,n+i+c),h.connect(f);let d=f;if(t.pan!==void 0||s>0){const g=e.createStereoPanner();g.pan.value=ee((t.pan??0)+(o-r)*s,-1,1),d.connect(g),d=g}d.connect(t.out),h.start(n),h.stop(n+i+c+.04)}}thump(t){if(!this.ready)return;const e=this.ctx,n=t.at??e.currentTime+(t.delay??0),i=Math.max(.03,t.dur),s=Math.min(t.attack??.004,i*.5),r=Math.max(0,Math.min(t.hold??0,i-s-.02)),o=e.createOscillator();o.type=t.type??"sine",o.frequency.setValueAtTime(Math.max(15,t.freq0),n),o.frequency.exponentialRampToValueAtTime(Math.max(12,t.freq1),n+i*.72);const l=e.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(t.gain,n+s),r>.001&&l.gain.setValueAtTime(t.gain,n+s+r),l.gain.exponentialRampToValueAtTime(1e-4,n+i),o.connect(l);let c=l;if(t.pan!==void 0){const u=e.createStereoPanner();u.pan.value=ee(t.pan,-1,1),c.connect(u),c=u}c.connect(t.out),o.start(n),o.stop(n+i+.05)}warmVoice(t,e,n,i,s,r=.18,o="triangle",l=600){if(!this.ready)return;const c=this.ctx,u=c.createOscillator();u.type=o,u.frequency.setValueAtTime(n,e);const h=c.createOscillator();h.type="sine",h.frequency.setValueAtTime(n*2,e);const f=c.createGain();f.gain.value=.16;const d=c.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(l,e),d.Q.value=.7;const g=c.createGain(),x=Math.max(0,s-r-.35);g.gain.setValueAtTime(1e-4,e),g.gain.linearRampToValueAtTime(i,e+Math.min(r,s*.4)),x>.01&&g.gain.setValueAtTime(i*.88,e+r+x),g.gain.exponentialRampToValueAtTime(1e-4,e+s),u.connect(d),h.connect(f),f.connect(d),d.connect(g),g.connect(t),u.start(e),h.start(e),u.stop(e+s+.06),h.stop(e+s+.06)}bell(t,e,n,i,s){if(!this.ready)return;const r=[.5,1,1.2,1.5,2,2.52,3.02,4.1],o=[.32,1,.42,.26,.36,.17,.09,.045],l=[s*1.15,s,s*.85,s*.68,s*.55,s*.42,s*.3,s*.22];this.modal({out:t,at:i,gain:n,freqs:r.map(c=>e*c),gains:o,decays:l,attack:.008,spread:.025,glide:.003}),this.noiseShot({out:t,at:i,dur:.035,gain:n*.35,color:"pink",type:"bandpass",freq0:Math.min(5200,e*3),q:1.4,attack:.002})}footImpact(t,e,n,i,s){const r=.93+Math.random()*.14,o={grass:.022,earth:.04,gravel:.036,stone:.042,wood:.05,snow:.02,water:.02}[n]*i;switch(this.thump({out:t,at:e,freq0:(n==="wood"?150:126)*r,freq1:(n==="wood"?92:58)*r,dur:n==="water"?.14:.1,gain:o,attack:.004,pan:s}),n){case"grass":this.noiseShot({out:t,at:e,dur:.085,gain:.02*i,color:"pink",type:"bandpass",freq0:1700*r,freq1:2500*r,q:.5,attack:.018,pan:s}),this.noiseShot({out:t,at:e,dur:.055,gain:.018*i,color:"pink",lp:540,attack:.005,pan:s});break;case"earth":this.noiseShot({out:t,at:e,dur:.075,gain:.026*i,color:"pink",type:"bandpass",freq0:680*r,freq1:420*r,q:.7,attack:.005,pan:s}),this.noiseShot({out:t,at:e+.016,dur:.04,gain:.008*i,color:"white",type:"bandpass",freq0:1900,freq1:1400,q:1,attack:.004,pan:s+.08});break;case"gravel":this.noiseShot({out:t,at:e,dur:.07,gain:.026*i,color:"white",type:"bandpass",freq0:1500*r,freq1:1e3*r,q:.65,attack:.004,pan:s}),this.noiseShot({out:t,at:e+.018,dur:.055,gain:.016*i,color:"white",type:"bandpass",freq0:2500*r,freq1:1800*r,q:.9,attack:.004,pan:s-.06});break;case"stone":this.modal({out:t,at:e,freqs:[185*r,295*r,438*r,870*r,1420*r],decays:[.09,.07,.045,.038,.026],gains:[.03,.02,.01,.024,.016],gain:i,attack:.003,pan:s,spread:.07}),this.noiseShot({out:t,at:e,dur:.032,gain:.045*i,color:"white",hp:1200,type:"bandpass",freq0:2200*r,freq1:1500*r,q:1.1,attack:.002,pan:s});break;case"wood":this.modal({out:t,at:e,freqs:[148*r,232*r,358*r,610*r,960*r],decays:[.17,.12,.08,.055,.036],gains:[.04,.027,.014,.028,.014],gain:i,attack:.003,pan:s,spread:.06}),this.noiseShot({out:t,at:e,dur:.05,gain:.015*i,color:"pink",type:"bandpass",freq0:620,freq1:420,q:.9,attack:.004,pan:s});break;case"snow":this.noiseShot({out:t,at:e,dur:.11,gain:.02*i,color:"pink",type:"bandpass",freq0:880*r,freq1:620*r,q:.55,attack:.02,pan:s}),this.thump({out:t,at:e+.025,freq0:520,freq1:380,dur:.07,gain:.006*i,attack:.01,pan:s});break;case"water":this.noiseShot({out:t,at:e,dur:.19,gain:.05*i,color:"pink",type:"bandpass",freq0:950*r,freq1:1600*r,q:.65,attack:.012,pan:s}),this.noiseShot({out:t,at:e+.02,dur:.1,gain:.022*i,color:"white",hp:1200,type:"bandpass",freq0:2600,freq1:1900,q:.6,attack:.008,pan:-s}),this.thump({out:t,at:e+.035,freq0:460,freq1:760,dur:.065,gain:.011*i,attack:.005,pan:s+.1});break}}spawnCrackle(t,e,n){if(!this.ready)return;const i=Math.random();if(n===1){this.noiseShot({out:t,dur:.07+i*.09,gain:.018+i*.028,color:"brown",type:"bandpass",freq0:240+i*260,freq1:160+i*100,q:.9,attack:.006,pan:Math.random()*1.4-.7}),Math.random()<.4&&this.thump({out:t,freq0:190+i*80,freq1:90,dur:.1,gain:.018*e,attack:.008,pan:Math.random()*1.2-.6});return}const s=Math.random()*1.2-.6;i<.62?this.noiseShot({out:t,dur:.018+i*.05,gain:(.018+i*.03)*e,color:"white",hp:1100,type:"bandpass",freq0:1900+i*1700,freq1:1200+i*900,q:1.3,attack:.002,pan:s}):this.noiseShot({out:t,dur:.1+i*.08,gain:.022*e,color:"pink",type:"bandpass",freq0:520+i*240,freq1:300,q:.9,attack:.012,pan:s})}spawnBubble(){if(!this.ready)return;const t=360+Math.random()*420;this.thump({out:this.waterBubbleBus,freq0:t,freq1:t*1.35,dur:.055+Math.random()*.05,gain:.012+Math.random()*.01,attack:.006,pan:Math.random()*1-.5})}bird(t){const e=this.ctx,n=2+Math.floor(Math.random()*2),i=1500+Math.random()*850;for(let s=0;s<n;s++){const r=t+s*(.13+Math.random()*.05),o=e.createOscillator();o.type="sine";const l=i*(.86+Math.random()*.3);o.frequency.setValueAtTime(l,r),o.frequency.exponentialRampToValueAtTime(l*(1.18+Math.random()*.25),r+.065),o.frequency.exponentialRampToValueAtTime(l*.96,r+.135);const c=e.createGain();c.gain.setValueAtTime(1e-4,r),c.gain.linearRampToValueAtTime(.0065,r+.018),c.gain.exponentialRampToValueAtTime(1e-4,r+.16),o.connect(c),c.connect(this.exploreBus),o.start(r),o.stop(r+.18),this.noiseShot({out:this.exploreBus,at:r+.02,dur:.06,gain:.0035,color:"pink",type:"bandpass",freq0:l*1.5,q:2,attack:.012,pan:Math.random()*.8-.4})}}pluckNote(t,e,n,i){const s=this.ctx,r=s.createGain();r.gain.value=1,r.connect(i);const o=s.createGain();o.gain.value=.55,r.connect(o),o.connect(this.delay),this.modal({out:r,at:n,gain:e*1.15,attack:.005,spread:.03,glide:-.004,freqs:[t,t*2.003,t*3.005,t*4.01,t*5.02],gains:[1,.34,.16,.08,.04],decays:[1.9,1.1,.75,.55,.4]}),this.noiseShot({out:r,at:n,dur:.035,gain:e*.12,color:"pink",type:"bandpass",freq0:t*2,q:1.5,attack:.002})}drum(t,e,n,i){const s=this.ctx,r=s.createOscillator();r.type="sine",r.frequency.setValueAtTime(e,n),r.frequency.exponentialRampToValueAtTime(38,n+.28);const o=s.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(i*t,n+.008),o.gain.exponentialRampToValueAtTime(1e-4,n+.4),r.connect(o),o.connect(this.battleBus),r.start(n),r.stop(n+.45),this.noiseShot({out:this.battleBus,at:n,dur:.16,gain:i*.36*t,color:"pink",type:"lowpass",freq0:900,freq1:200,q:.6,attack:.003}),this.noiseShot({out:this.battleBus,at:n,dur:.04,gain:i*.14*t,color:"white",type:"bandpass",freq0:1900,freq1:1200,q:.8,attack:.002})}lowPulse(t,e){this.warmVoice(this.battleBus,t,73.42,e,.95,.06,"triangle",220),this.warmVoice(this.battleBus,t,110,e*.45,.9,.08,"triangle",260)}ui(){if(!this.ready)return;const t=this.sfxOut(.04),e=this.ctx.currentTime;t.gain.value=3.2,this.thump({out:t,at:e,freq0:210,freq1:140,dur:.07,gain:.03,attack:.003}),this.noiseShot({out:t,at:e,dur:.035,gain:.02,color:"white",type:"bandpass",freq0:1700,freq1:1200,q:1.1,attack:.002}),this.modal({out:t,at:e,freqs:[430,690],decays:[.05,.035],gains:[.015,.009],attack:.002,spread:.1})}uiToggle(){if(!this.ready)return;const t=this.sfxOut(.03),e=this.ctx.currentTime;t.gain.value=4.2,this.modal({out:t,at:e,freqs:[248,392],decays:[.06,.045],gains:[.022,.012],attack:.002,spread:.08}),this.noiseShot({out:t,at:e,dur:.028,gain:.018,color:"white",type:"bandpass",freq0:2100,freq1:1600,q:1,attack:.002}),this.thump({out:t,at:e,freq0:180,freq1:120,dur:.05,gain:.022,attack:.003})}uiBack(){if(!this.ready)return;const t=this.sfxOut(.05),e=this.ctx.currentTime;t.gain.value=4,this.modal({out:t,at:e,freqs:[190,292,430],decays:[.1,.075,.05],gains:[.028,.018,.008],attack:.003,spread:.07}),this.noiseShot({out:t,at:e,dur:.045,gain:.018,color:"pink",type:"bandpass",freq0:950,freq1:600,q:.9,attack:.003})}uiLarge(){if(!this.ready)return;const t=this.sfxOut(.28),e=this.ctx.currentTime;t.gain.value=1.2,this.thump({out:t,at:e,freq0:88,freq1:50,dur:.5,gain:.095,attack:.006}),this.noiseShot({out:t,at:e,dur:.45,gain:.045,color:"pink",type:"bandpass",freq0:420,freq1:210,q:.65,attack:.025}),this.bell(t,146.83,.065,e+.01,1.9),this.modal({out:t,at:e,freqs:[220,330,495],decays:[.55,.38,.26],gains:[.028,.017,.01],attack:.01,spread:.06})}guideOpen(){if(!this.ready)return;const t=this.sfxOut(.12),e=this.ctx.currentTime;t.gain.value=4.8,this.noiseShot({out:t,at:e,dur:.3,gain:.045,color:"pink",type:"bandpass",freq0:480,freq1:1800,q:.6,attack:.035,hold:.025}),this.modal({out:t,at:e+.03,freqs:[296,444,660],decays:[.12,.09,.06],gains:[.017,.011,.007],attack:.005,spread:.08})}guideClose(){if(!this.ready)return;const t=this.sfxOut(.1),e=this.ctx.currentTime;t.gain.value=4.6,this.noiseShot({out:t,at:e,dur:.24,gain:.04,color:"pink",type:"bandpass",freq0:1550,freq1:430,q:.6,attack:.02,hold:.01}),this.modal({out:t,at:e+.06,freqs:[222,332],decays:[.1,.07],gains:[.018,.01],attack:.004,spread:.07})}lockOn(){if(!this.ready)return;const t=this.sfxOut(.2),e=this.ctx.currentTime;t.gain.value=2.2,this.modal({out:t,at:e,freqs:[392,587.33,784,1174.66],decays:[.38,.28,.2,.12],gains:[.026,.018,.01,.006],attack:.006,spread:.04,glide:.008}),this.noiseShot({out:t,at:e,dur:.12,gain:.018,color:"pink",type:"bandpass",freq0:1700,freq1:2400,q:1.1,attack:.035}),this.thump({out:t,at:e,freq0:160,freq1:108,dur:.09,gain:.028,attack:.004})}lockOff(){if(!this.ready)return;const t=this.sfxOut(.12),e=this.ctx.currentTime;t.gain.value=2.2,this.modal({out:t,at:e,freqs:[392,293.66],decays:[.22,.3],gains:[.02,.024],attack:.005,spread:.04}),this.thump({out:t,at:e,freq0:150,freq1:110,dur:.08,gain:.024,attack:.004})}lockDenied(){if(!this.ready)return;const t=this.sfxOut(.05),e=this.ctx.currentTime;t.gain.value=3,this.modal({out:t,at:e,freqs:[156,234],decays:[.09,.07],gains:[.022,.013],attack:.003,spread:.05}),this.thump({out:t,at:e,freq0:130,freq1:90,dur:.08,gain:.03,attack:.004})}step(t="earth",e=!1){if(!this.ready)return;const n=typeof t=="boolean"?t?"water":"earth":t,i=this.sfxOut(.045);i.gain.value=this.surfaceTrim(n);const r=((this.stepParity++&1)===0?-1:1)*(e?.16:.1)+(Math.random()-.5)*.05,o=(e?1.32:1)*(.86+Math.random()*.26);this.footImpact(i,this.ctx.currentTime,n,o,r)}swish(t=!1,e=!1){if(!this.ready)return;const n=this.sfxOut(.13),i=this.ctx.currentTime;n.gain.value=t?e?2.1:1.95:6;const s=t?.4:.23;if(this.noiseShot({out:n,at:i,dur:s*.72,gain:t?.036:.026,color:"pink",type:"bandpass",freq0:360,freq1:880,q:.7,attack:.035,pan:-.12}),this.noiseShot({out:n,at:i+.012,dur:s,gain:t?.105:.07,color:"pink",type:"bandpass",freq0:t?210:320,freq1:t?520:980,q:.82,attack:.045,hold:.025,pan:-.18}),this.noiseShot({out:n,at:i+.026,dur:s*.9,gain:t?.075:.05,color:"white",type:"bandpass",freq0:t?520:760,freq1:t?1150:1900,q:1.1,attack:.04,hold:.012,pan:.2}),this.noiseShot({out:n,at:i+.028,dur:.2,gain:t?.022:.016,color:"white",hp:1400,type:"bandpass",freq0:2350,freq1:3500,q:2.1,attack:.03,pan:.12}),this.modal({out:n,at:i+.02,freqs:t?[1180,1760,2680]:[1520,2280,3320],decays:t?[.19,.14,.1]:[.13,.1,.07],gains:[.012,.008,.005],attack:.02,spread:.1,glide:.02}),t&&(this.thump({out:n,at:i+.02,freq0:98,freq1:54,dur:.3,gain:.07,attack:.02}),this.noiseShot({out:n,at:i+.02,dur:.28,gain:.045,color:"brown",lp:170,attack:.03})),e){const r=t?196:293.66;this.modal({out:n,at:i+.02,freqs:[r,r*1.5,r*2,r*3],decays:[.46,.38,.3,.22],gains:[.04,.028,.018,.01],attack:.03,spread:.05,glide:.015}),this.noiseShot({out:n,at:i+.03,dur:s+.12,gain:.03,color:"pink",type:"bandpass",freq0:700,freq1:2350,q:1.15,attack:.06,hold:.03,pan:.1})}}tailWhoosh(){if(!this.ready)return;const t=this.sfxOut(.15),e=this.ctx.currentTime;t.gain.value=2.7,this.noiseShot({out:t,at:e,dur:.44,gain:.12,color:"pink",type:"bandpass",freq0:140,freq1:430,q:.75,attack:.07,hold:.035,pan:-.2}),this.noiseShot({out:t,at:e+.03,dur:.34,gain:.048,color:"brown",type:"bandpass",freq0:320,freq1:620,q:1,attack:.05,hold:.02,pan:.22}),this.noiseShot({out:t,at:e+.08,dur:.26,gain:.02,color:"white",hp:1500,type:"bandpass",freq0:1900,freq1:1100,q:1.4,attack:.05,pan:.1}),this.thump({out:t,at:e+.02,freq0:88,freq1:42,dur:.34,gain:.07,attack:.03}),this.modal({out:t,at:e+.1,freqs:[162,244,372],decays:[.2,.15,.1],gains:[.018,.012,.007],attack:.04,spread:.1})}hit(t=!1,e=!1,n=!1){if(!this.ready)return;const i=this.sfxOut(.14),s=this.ctx.currentTime;i.gain.value=t?1.85:1.65;const r=t;this.thump({out:i,at:s,freq0:r?108:92,freq1:r?36:44,dur:r?.3:.18,gain:r?.2:.13,attack:.004}),this.noiseShot({out:i,at:s,dur:r?.22:.13,gain:r?.105:.065,color:"brown",type:"lowpass",freq0:r?520:420,freq1:r?170:220,q:.6,attack:.003}),this.noiseShot({out:i,at:s,dur:r?.115:.075,gain:r?.07:.048,color:"white",type:"bandpass",freq0:r?560:680,freq1:r?260:360,q:.9,attack:.002,pan:.1}),this.noiseShot({out:i,at:s,dur:.032,gain:r?.034:.024,color:"white",hp:900,type:"bandpass",freq0:2200,freq1:1600,q:1,attack:.001,pan:.2});const o=r?[620,945,1360,1890,2570,3360]:[760,1130,1620,2280,3020],l=r?[.23,.19,.16,.13,.1,.08]:[.15,.12,.1,.08,.06],c=r?[.048,.041,.033,.027,.019,.012]:[.031,.026,.021,.016,.009];this.modal({out:i,at:s+.002,freqs:o,decays:l,gains:c,attack:.002,spread:.085,pan:.16,glide:.025}),this.modal({out:i,at:s,freqs:r?[158,238,372]:[178,262,404],decays:r?[.22,.17,.12]:[.13,.1,.07],gains:r?[.034,.025,.017]:[.023,.017,.011],attack:.003,spread:.05}),e&&(this.modal({out:i,at:s+.004,freqs:[1740,2460,3120],decays:[.19,.15,.11],gains:[.022,.016,.011],attack:.002,spread:.06,pan:.12}),this.noiseShot({out:i,at:s+.012,dur:.13,gain:.027,color:"white",hp:1200,type:"bandpass",freq0:2100,freq1:1300,q:1.2,attack:.004,pan:.14})),n&&(this.thump({out:i,at:s,freq0:142,freq1:42,dur:.24,gain:.05,attack:.003}),this.modal({out:i,at:s+.003,freqs:[1980,2790,3940,4980],decays:[.22,.18,.13,.09],gains:[.022,.016,.011,.007],attack:.002,spread:.07,pan:.14}),this.noiseShot({out:i,at:s+.035,dur:.24,gain:.022,color:"white",hp:2200,type:"bandpass",freq0:3900,freq1:2400,q:1.5,attack:.02,hold:.02,pan:-.1}))}slam(){if(!this.ready)return;const t=this.sfxOut(.24),e=this.ctx.currentTime;t.gain.value=1.6,this.thump({out:t,at:e,freq0:74,freq1:27,dur:.85,gain:.3,attack:.004}),this.noiseShot({out:t,at:e,dur:.68,gain:.19,color:"brown",type:"lowpass",freq0:180,freq1:70,q:.6,attack:.004}),this.noiseShot({out:t,at:e,dur:.44,gain:.125,color:"white",type:"bandpass",freq0:300,freq1:110,q:.8,attack:.005,pan:-.1}),this.modal({out:t,at:e,freqs:[82,123,186,275],decays:[.5,.4,.3,.2],gains:[.055,.04,.026,.015],attack:.005,spread:.08}),this.noiseShot({out:t,at:e+.07,dur:.5,gain:.018,color:"white",hp:1800,type:"bandpass",freq0:2600,freq1:1300,q:1,attack:.03,pan:.15});for(let n=0;n<5;n++)this.noiseShot({out:t,at:e+.13+n*.11+Math.random()*.04,dur:.06+Math.random()*.05,gain:.018+Math.random()*.014,color:"white",type:"bandpass",freq0:1300+Math.random()*900,freq1:800,q:1.1,attack:.004,pan:Math.random()*1.2-.6})}emberBurst(){if(!this.ready)return;const t=this.sfxOut(.16),e=this.ctx.currentTime;t.gain.value=2.2,this.thump({out:t,at:e,freq0:82,freq1:34,dur:.28,gain:.13,attack:.004}),this.noiseShot({out:t,at:e,dur:.36,gain:.125,color:"pink",type:"bandpass",freq0:300,freq1:820,q:.6,attack:.035,hold:.03,pan:-.08}),this.noiseShot({out:t,at:e+.01,dur:.4,gain:.075,color:"brown",type:"lowpass",freq0:420,freq1:150,q:.6,attack:.03,pan:.08}),this.noiseShot({out:t,at:e+.015,dur:.12,gain:.032,color:"white",hp:1600,type:"bandpass",freq0:3e3,freq1:1900,q:1.1,attack:.02});for(let n=0;n<4;n++)this.noiseShot({out:t,at:e+.035+n*.065+Math.random()*.03,dur:.03+Math.random()*.04,gain:.02+Math.random()*.014,color:"white",hp:1500,type:"bandpass",freq0:2300+Math.random()*1300,freq1:1500,q:1.4,attack:.003,pan:Math.random()*1.2-.6})}bossStep(){if(!this.ready)return;const t=this.sfxOut(.14),e=this.ctx.currentTime;t.gain.value=2.4,this.thump({out:t,at:e,freq0:66,freq1:35,dur:.36,gain:.095,attack:.01,pan:Math.random()*.2-.1}),this.noiseShot({out:t,at:e,dur:.22,gain:.04,color:"brown",type:"lowpass",freq0:300,freq1:120,q:.6,attack:.01}),this.modal({out:t,at:e,freqs:[98,147,221],decays:[.26,.2,.14],gains:[.022,.016,.01],attack:.006,spread:.06})}roar(t=!0){if(!this.ready)return;const e=this.ctx,n=e.currentTime,i=this.sfxOut(.26);i.gain.value=t?1.2:1.35;const s=t?1.65:.72,r=t?.1:.05,o=s*(t?.32:.2);this.thump({out:i,at:n+.015,freq0:t?34:48,freq1:t?52:68,dur:s*1.05,gain:t?.17:.1,attack:r,hold:o,pan:0});const l=e.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(.15,n+r),l.gain.setValueAtTime(.135,n+r+o),l.gain.exponentialRampToValueAtTime(1e-4,n+s);const c=e.createGain();c.gain.value=1;const u=e.createWaveShaper();u.curve=A1(1.8);const h=e.createBiquadFilter();h.type="lowpass",h.Q.value=.9,h.frequency.setValueAtTime(200,n),h.frequency.exponentialRampToValueAtTime(t?700:840,n+s*.28),h.frequency.exponentialRampToValueAtTime(260,n+s),c.connect(u),u.connect(h),h.connect(l),l.connect(i);const f=t?[[43,61,52,.55,"triangle"],[65.4,92.5,72,.32,"triangle"],[88,119,96,.17,"sine"],[110,147,122,.08,"sine"]]:[[56,78,66,.5,"triangle"],[84,112,90,.26,"triangle"],[112,144,118,.12,"sine"]];for(const[x,p,m,_,y]of f){const v=e.createOscillator();v.type=y,v.frequency.setValueAtTime(x,n),v.frequency.exponentialRampToValueAtTime(p,n+s*.28),v.frequency.exponentialRampToValueAtTime(m,n+s);const w=e.createGain();w.gain.value=_,v.connect(w),w.connect(c),v.start(n),v.stop(n+s+.1)}const d=e.createOscillator();d.type="sine",d.frequency.setValueAtTime(27,n),d.frequency.linearRampToValueAtTime(38,n+s*.3),d.frequency.linearRampToValueAtTime(25,n+s);const g=e.createGain();if(g.gain.value=.24,d.connect(g),g.connect(c.gain),d.start(n),d.stop(n+s+.1),this.noiseShot({out:i,at:n,dur:s,gain:.06,color:"pink",type:"bandpass",freq0:500,freq1:310,q:.9,attack:r,hold:o,pan:0}),this.noiseShot({out:i,at:n+.02,dur:s*.95,gain:.03,color:"pink",type:"bandpass",freq0:820,freq1:560,q:1.25,attack:r+.02,hold:o,pan:.06}),this.noiseShot({out:i,at:n+.05,dur:s*.82,gain:.02,color:"white",type:"bandpass",freq0:1500,freq1:900,q:1.2,attack:.1,hold:s*.14,pan:-.16}),this.noiseShot({out:i,at:n,dur:s+.3,gain:.055,color:"brown",type:"lowpass",freq0:160,freq1:90,q:.6,attack:.15,hold:s*.2,pan:0}),t)for(let x=0;x<3;x++)this.noiseShot({out:i,at:n+s*.5+x*.17+Math.random()*.08,dur:.045,gain:.012,color:"white",hp:1500,type:"bandpass",freq0:2400,freq1:1600,q:1.3,attack:.004,pan:Math.random()*.8-.4})}fire(t=1.85){if(!this.ready)return;const e=Math.max(.6,t),n=this.ctx,i=n.currentTime,s=this.sfxOut(.16);s.gain.value=2.2,this.noiseShot({out:s,at:i,dur:.32,gain:.105,color:"pink",type:"bandpass",freq0:280,freq1:880,q:.55,attack:.045,hold:.03,pan:-.1}),this.noiseShot({out:s,at:i+.02,dur:e,gain:.072,color:"pink",type:"bandpass",freq0:420,freq1:640,q:.55,attack:.14,hold:Math.max(.05,e-.36),pan:-.12}),this.noiseShot({out:s,at:i+.03,dur:e,gain:.05,color:"pink",type:"bandpass",freq0:900,freq1:1260,q:.7,attack:.18,hold:Math.max(.05,e-.4),pan:.16}),this.noiseShot({out:s,at:i,dur:e+.25,gain:.08,color:"brown",type:"lowpass",freq0:240,freq1:140,q:.5,attack:.15,hold:e*.55,pan:0}),this.thump({out:s,at:i+.06,freq0:68,freq1:44,dur:e+.1,gain:.05,attack:.2,hold:e*.4});const r=Math.max(5,Math.round(e/.17));for(let l=0;l<r;l++){const c=i+.08+l/r*e*.88+Math.random()*.035;this.noiseShot({out:s,at:c,dur:.22+Math.random()*.1,gain:.03+Math.random()*.022,color:"pink",type:"bandpass",freq0:540+Math.random()*220,freq1:760+Math.random()*280,q:.62,attack:.06,hold:.02,pan:Math.random()*1.6-.8})}const o=Math.floor(e*7);for(let l=0;l<o;l++)this.noiseShot({out:s,at:i+.1+Math.random()*e*.86,dur:.02+Math.random()*.045,gain:.01+Math.random()*.018,color:"white",hp:1500,type:"bandpass",freq0:1900+Math.random()*2e3,freq1:1400,q:1.3,attack:.002,pan:Math.random()*1.4-.7});for(let l=0;l<2;l++)this.noiseShot({out:s,at:i+.2+Math.random()*e*.6,dur:.14,gain:.045,color:"brown",type:"bandpass",freq0:300,freq1:180,q:.9,attack:.02,pan:Math.random()*.8-.4});this.noiseShot({out:s,at:i+e*.64,dur:.42,gain:.015,color:"white",hp:2800,type:"bandpass",freq0:3400,freq1:2600,q:.6,attack:.1,hold:.05,pan:.1})}chargeTick(t){if(!this.ready)return;const e=this.sfxOut(.18),n=this.ctx.currentTime,i=Math.round(Gt(t)*3);if(e.gain.value=i===0?2.5:i===3?1.5:2.3,i===0){this.noiseShot({out:e,at:n,dur:.4,gain:.028,color:"pink",type:"bandpass",freq0:260,freq1:900,q:1,attack:.08,pan:-.1}),this.thump({out:e,at:n,freq0:76,freq1:56,dur:.24,gain:.026,attack:.02}),this.modal({out:e,at:n+.02,freqs:[196,293.66],decays:[.34,.28],gains:[.018,.011],attack:.02,spread:.05});return}const s=i===1?1:i===2?1.12246:1.33484,r=[196,293.66,392,587.33].map(o=>o*s);this.modal({out:e,at:n,freqs:r,decays:i===3?[.85,.7,.55,.42]:[.45,.38,.3,.22],gains:i===3?[.04,.03,.022,.013]:[.025,.019,.013,.008],attack:i===3?.012:.028,spread:.05,glide:-.008}),i===3?(this.thump({out:e,at:n,freq0:98,freq1:65,dur:.45,gain:.055,attack:.02}),this.noiseShot({out:e,at:n,dur:.46,gain:.022,color:"pink",type:"bandpass",freq0:900,freq1:2200,q:1.1,attack:.07,hold:.04,pan:.08})):this.noiseShot({out:e,at:n,dur:.24,gain:.013,color:"pink",type:"bandpass",freq0:500,freq1:1500,q:1.1,attack:.05})}roll(t="earth",e=.48){if(!this.ready)return;const n=this.sfxOut(.1),i=this.ctx.currentTime;n.gain.value=2.6,this.noiseShot({out:n,at:i,dur:.28,gain:.05,color:"pink",type:"bandpass",freq0:360,freq1:820,q:.7,attack:.03,hold:.02,pan:-.12}),this.noiseShot({out:n,at:i+.015,dur:.2,gain:.02,color:"white",type:"bandpass",freq0:470,freq1:590,q:4.2,attack:.025,pan:.1}),this.modal({out:n,at:i+.02,freqs:[218,334,512],decays:[.1,.075,.05],gains:[.017,.011,.006],attack:.004,spread:.08}),this.thump({out:n,at:i,freq0:92,freq1:58,dur:.13,gain:.05,attack:.012});const s=4,r=t==="gravel"||t==="stone"?.022:t==="wood"?.014:t==="grass"||t==="snow"?.012:t==="water"?.02:.016;for(let o=0;o<s;o++){const l=i+.04+o/s*e*.78,c=(o%2===0?-1:1)*.14;this.noiseShot({out:n,at:l,dur:.15,gain:.032-o*.003,color:"pink",type:"bandpass",freq0:420+Math.random()*160,freq1:760+Math.random()*200,q:.66,attack:.035,hold:.015,pan:c}),this.thump({out:n,at:l,freq0:82-o*3,freq1:48,dur:.11,gain:.03,attack:.012,pan:c}),t==="wood"?this.modal({out:n,at:l,freqs:[146,229,354],decays:[.14,.1,.07],gains:[.02,.013,.007],attack:.004,spread:.06,pan:c}):this.noiseShot({out:n,at:l,dur:.075,gain:r,color:"white",type:"bandpass",freq0:1100+Math.random()*700,freq1:800,q:.9,attack:.01,pan:-c})}t==="water"&&this.noiseShot({out:n,at:i+.11,dur:.25,gain:.04,color:"pink",type:"bandpass",freq0:800,freq1:1400,q:.65,attack:.03,pan:.1})}rollLand(t="earth"){if(!this.ready)return;const e=this.sfxOut(.08),n=this.ctx.currentTime;e.gain.value=this.landTrim(t),this.footImpact(e,n,t,1.5,.02),this.thump({out:e,at:n,freq0:78,freq1:46,dur:.16,gain:.035,attack:.006}),this.noiseShot({out:e,at:n,dur:.2,gain:.03,color:"pink",type:"bandpass",freq0:300,freq1:620,q:.6,attack:.02,hold:.015,pan:-.05}),this.noiseShot({out:e,at:n+.015,dur:.16,gain:.014,color:"white",type:"bandpass",freq0:520,freq1:610,q:3.8,attack:.02,pan:.08})}hurt(){if(!this.ready)return;const t=this.sfxOut(.1),e=this.ctx.currentTime;t.gain.value=1.8,this.thump({out:t,at:e,freq0:112,freq1:54,dur:.18,gain:.11,attack:.004}),this.noiseShot({out:t,at:e,dur:.16,gain:.05,color:"pink",type:"bandpass",freq0:720,freq1:330,q:.75,attack:.005,pan:-.08}),this.noiseShot({out:t,at:e+.01,dur:.16,gain:.028,color:"pink",type:"bandpass",freq0:560,freq1:800,q:.9,attack:.025,pan:.1}),this.modal({out:t,at:e+.004,freqs:[208,342,522,716],decays:[.1,.08,.06,.045],gains:[.022,.015,.009,.005],attack:.003,spread:.08}),this.noiseShot({out:t,at:e+.004,dur:.03,gain:.02,color:"white",hp:1300,type:"bandpass",freq0:1900,freq1:1500,q:1.1,attack:.002})}damagePlayer(){this.hurt()}healDraw(){if(!this.ready)return;const t=this.sfxOut(.06),e=this.ctx.currentTime;t.gain.value=3,this.thump({out:t,at:e,freq0:300,freq1:430,dur:.1,gain:.028,attack:.006}),this.noiseShot({out:t,at:e,dur:.16,gain:.024,color:"pink",type:"bandpass",freq0:680,freq1:340,q:.8,attack:.02}),this.modal({out:t,at:e+.01,freqs:[720,1080,1580],decays:[.2,.14,.1],gains:[.014,.01,.006],attack:.004,spread:.06})}heal(){if(!this.ready)return;const t=this.sfxOut(.26),e=this.ctx.currentTime;t.gain.value=1.6,this.thump({out:t,at:e,freq0:165,freq1:82,dur:.3,gain:.045,attack:.012}),this.noiseShot({out:t,at:e,dur:.42,gain:.03,color:"pink",type:"bandpass",freq0:520,freq1:1700,q:.65,attack:.06,hold:.04,pan:-.05}),this.noiseShot({out:t,at:e+.03,dur:.34,gain:.012,color:"white",hp:2e3,type:"bandpass",freq0:2800,freq1:3600,q:1.2,attack:.09,hold:.04,pan:.12}),[293.66,369.99,440,587.33,739.99].forEach((n,i)=>this.bell(t,n,.032-i*.0025,e+i*.085,.8+i*.05)),this.modal({out:t,at:e+.01,freqs:[880,1320,1760],decays:[.5,.36,.26],gains:[.016,.011,.007],attack:.006,spread:.05})}pickup(){if(!this.ready)return;const t=this.sfxOut(.22),e=this.ctx.currentTime;t.gain.value=1.8,this.noiseShot({out:t,at:e,dur:.12,gain:.02,color:"pink",type:"bandpass",freq0:1700,freq1:2800,q:.6,attack:.02,pan:-.08}),this.bell(t,880,.032,e+.01,.7),this.modal({out:t,at:e+.09,freqs:[1174.66,1762,2349.32],decays:[.5,.36,.24],gains:[.035,.022,.012],attack:.004,spread:.07}),this.thump({out:t,at:e,freq0:280,freq1:420,dur:.08,gain:.016,attack:.008})}notify(){if(!this.ready)return;const t=this.sfxOut(.25),e=this.ctx.currentTime;t.gain.value=2.4,this.bell(t,587.33,.026,e,1.1),this.bell(t,880,.016,e+.15,1)}hornBreak(){if(!this.ready)return;const t=this.sfxOut(.25),e=this.ctx.currentTime;t.gain.value=1.5,this.thump({out:t,at:e,freq0:104,freq1:34,dur:.62,gain:.23,attack:.004}),this.noiseShot({out:t,at:e,dur:.7,gain:.13,color:"brown",type:"lowpass",freq0:360,freq1:110,q:.6,attack:.004}),this.noiseShot({out:t,at:e,dur:.1,gain:.115,color:"white",type:"bandpass",freq0:1200,freq1:700,q:.7,attack:.002,pan:.05}),this.noiseShot({out:t,at:e,dur:.07,gain:.06,color:"white",hp:1600,type:"bandpass",freq0:2500,freq1:1700,q:1,attack:.002}),this.modal({out:t,at:e,freqs:[232,348,522,786],decays:[.42,.34,.26,.18],gains:[.045,.033,.022,.013],attack:.004,spread:.08,glide:.02});for(let n=0;n<10;n++){const i=e+.04+n*.045+Math.random()*.05,s=760+Math.random()*1700;this.modal({out:t,at:i,freqs:[s,s*1.47,s*2.13],decays:[.16+Math.random()*.14,.11,.07],gains:[.016+Math.random()*.012,.011,.006],attack:.003,spread:.12,pan:Math.random()*1.3-.65})}this.noiseShot({out:t,at:e+.28,dur:.5,gain:.024,color:"white",type:"bandpass",freq0:1500,freq1:600,q:.6,attack:.08,hold:.06,pan:.1}),this.warmVoice(t,e+.04,64,.035,.6,.06,"triangle",300)}defeat(){if(!this.ready)return;const t=this.sfxOut(.32),e=this.ctx.currentTime;this.thump({out:t,at:e+.35,freq0:80,freq1:32,dur:1.6,gain:.13,attack:.02}),this.warmVoice(t,e,146.83,.045,2.8,.25,"triangle",420),this.warmVoice(t,e+.28,110,.04,2.6,.3,"triangle",380),this.warmVoice(t,e+.56,82.41,.04,2.7,.35,"triangle",340),[293.66,261.63,220,146.83].forEach((n,i)=>this.bell(t,n,.048,e+i*.28,2.5))}victory(){if(!this.ready)return;const t=this.sfxOut(.32),e=this.ctx.currentTime;t.gain.value=1.25,this.thump({out:t,at:e,freq0:86,freq1:44,dur:.8,gain:.11,attack:.006}),this.warmVoice(t,e,73.42,.05,3.2,.25,"triangle",320),this.warmVoice(t,e,110,.034,3,.3,"triangle",420),this.warmVoice(t,e+.34,146.83,.03,2.6,.3,"triangle",480),[293.66,369.99,440,587.33,739.99,880].forEach((n,i)=>{this.bell(t,n,.05,e+.1+i*.15,2.6-i*.1),this.bell(t,n*.5,.022,e+.1+i*.15,2.8-i*.08)})}whooshAir(){if(!this.ready)return;const t=this.sfxOut(.12),e=this.ctx.currentTime;t.gain.value=2,this.noiseShot({out:t,at:e,dur:.65,gain:.06,color:"pink",type:"bandpass",freq0:280,freq1:900,q:.55,attack:.12,hold:.05,pan:-.1})}}class L1{keys=new Set;pressed=new Set;mouseDX=0;mouseDY=0;wheel=0;pointerLocked=!1;pointerSupported="requestPointerLock"in HTMLElement.prototype;lightClick=!1;heavyDown=!1;heavyUp=!1;heavyDownEdge=!1;active=!0;onPointerLockLost=null;hadLock=!1;canvas;touchLook=null;constructor(t){this.canvas=t,window.addEventListener("keydown",this.onKeyDown,{passive:!1}),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),document.addEventListener("visibilitychange",this.onBlur),document.addEventListener("pointerlockchange",this.onLockChange),document.addEventListener("pointerlockerror",()=>{this.pointerLocked=!1}),t.addEventListener("contextmenu",e=>e.preventDefault()),t.addEventListener("mousedown",this.onMouseDown),window.addEventListener("mouseup",this.onMouseUp),window.addEventListener("mousemove",this.onMouseMove),t.addEventListener("wheel",this.onWheel,{passive:!1}),t.addEventListener("pointerdown",this.onTouchDown,{passive:!0}),window.addEventListener("pointermove",this.onTouchMove,{passive:!0}),window.addEventListener("pointerup",this.onTouchUp,{passive:!0})}onKeyDown=t=>{const e=t.target;e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA")||(this.active&&["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault(),this.active&&["KeyW","KeyA","KeyS","KeyD","KeyJ","KeyK","KeyE","KeyQ","KeyF","KeyR"].includes(t.code)&&t.preventDefault(),t.repeat||this.pressed.add(t.code),this.keys.add(t.code))};onKeyUp=t=>this.keys.delete(t.code);onBlur=()=>{this.keys.clear(),this.heavyDown=!1};onLockChange=()=>{const t=document.pointerLockElement===this.canvas,e=this.pointerLocked;this.pointerLocked=t,t&&(this.hadLock=!0),e&&!t&&this.hadLock&&(this.hadLock=!1,this.onPointerLockLost?.()),t||(this.mouseDX=this.mouseDY=0)};onMouseDown=t=>{this.active&&this.pointerLocked&&(t.button===0&&(this.lightClick=!0),t.button===2&&(this.heavyDown||(this.heavyDownEdge=!0),this.heavyDown=!0))};onMouseUp=t=>{t.button===2&&this.heavyDown&&(this.heavyDown=!1,this.heavyUp=!0)};onMouseMove=t=>{document.pointerLockElement===this.canvas&&(this.mouseDX+=t.movementX||0,this.mouseDY+=t.movementY||0)};onWheel=t=>{this.active&&(t.preventDefault(),this.wheel+=Math.sign(t.deltaY))};onTouchDown=t=>{t.pointerType!=="touch"||!this.active||t.clientX<window.innerWidth*.42||this.touchLook===null&&(this.touchLook={id:t.pointerId,x:t.clientX,y:t.clientY})};onTouchMove=t=>{!this.touchLook||t.pointerId!==this.touchLook.id||(this.mouseDX+=(t.clientX-this.touchLook.x)*1.6,this.mouseDY+=(t.clientY-this.touchLook.y)*1.6,this.touchLook.x=t.clientX,this.touchLook.y=t.clientY)};onTouchUp=t=>{this.touchLook&&t.pointerId===this.touchLook.id&&(this.touchLook=null)};requestLock(){if(document.pointerLockElement!==this.canvas)try{const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}exitLock(){document.pointerLockElement===this.canvas&&document.exitPointerLock?.()}down(t){return this.keys.has(t)}wasPressed(t){return this.pressed.has(t)}consume(t){return this.pressed.has(t)?(this.pressed.delete(t),!0):!1}consumeLight(){const t=this.lightClick;return this.lightClick=!1,t}consumeHeavyDown(){return this.heavyDownEdge?(this.heavyDownEdge=!1,!0):!1}consumeHeavyUp(){const t=this.heavyUp;return this.heavyUp=!1,t}clearMouse(){this.mouseDX=0,this.mouseDY=0,this.wheel=0,this.lightClick=!1,this.heavyUp=!1,this.heavyDownEdge=!1}endFrame(){this.pressed.clear(),this.mouseDX=0,this.mouseDY=0,this.wheel=0,this.lightClick=!1,this.heavyUp=!1}reset(){this.keys.clear(),this.pressed.clear(),this.heavyDown=!1,this.heavyDownEdge=!1,this.heavyUp=!1,this.lightClick=!1,this.clearMouse()}setVirtual(t,e,n=!1){e?(this.keys.add(t),n&&this.pressed.add(t)):this.keys.delete(t)}triggerVirtual(t){this.pressed.add(t)}dispose(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onBlur)}}const gt=a=>document.getElementById(a);class P1{world;dmgLayer=gt("numbers-layer");hud=gt("hud");title=gt("title-screen");loading=gt("loading-screen");pause=gt("pause-screen");guide=gt("guide-screen");victory=gt("victory-screen");defeat=gt("defeat-screen");fade=gt("fade-overlay");hurt=gt("hurt-vignette");flashEl=gt("flash-overlay");toastStack=gt("toast-stack");areaBannerEl=gt("area-banner");bossBannerEl=gt("boss-banner");reticle=gt("lock-reticle");reticleDist=gt("reticle-dist");marker=gt("hunt-marker");markerDist=gt("hunt-marker-dist");markerLabel=document.querySelector("#hunt-marker .marker-label");cursorHint=gt("cursor-hint");chargeHud=gt("charge-hud");chargeFill=gt("charge-fill");chargeLabel=gt("charge-label");chargeHint=gt("charge-hint");bossHud=gt("boss-hud");bossFill=gt("boss-hp-fill");bossLag=gt("boss-hp-lag");bossHpText=gt("boss-hp-text");bossPhase=gt("boss-phase-label");bossWarning=gt("boss-warning");hornFill=gt("boss-horn-fill");hornState=gt("horn-state");hpFill=gt("hp-fill");hpLag=gt("hp-lag");hpText=gt("hp-text");staminaFill=gt("stamina-fill");potionCount=gt("potion-count");potionPips=Array.from(document.querySelectorAll(".potion-pip"));questStep=gt("quest-step");questDistance=gt("quest-distance");questTitle=gt("quest-title");areaName=gt("area-name");areaSub=gt("area-sub");huntTimer=gt("hunt-timer");compass=gt("compass");minimap=gt("minimap");compassCtx;minimapCtx;floats=[];numbersClock=0;audioBars=null;titleRecord=gt("title-record");recordBest=gt("record-best");recordKills=gt("record-kills");pauseObjective=gt("pause-objective");sensRange=gt("sens-range");musicRange=gt("music-range");sfxRange=gt("sfx-range");sensVal=gt("sens-val");musicVal=gt("music-val");sfxVal=gt("sfx-val");qualityButtons=Array.from(document.querySelectorAll(".quality-btn"));soundBtn=gt("btn-sound");soundLabel=gt("sound-label");lastBossPct=-1;lastCrit=!1;bannerTimer=0;bossBannerTimer=0;constructor(t){this.world=t,this.compassCtx=this.compass.getContext("2d"),this.minimapCtx=this.minimap.getContext("2d"),this.audioBars=document.querySelector(".sound-bars"),this.setQualityButtons("auto")}showLoading(t){this.loading.classList.toggle("hidden",!t)}setLoading(t,e){const n=Math.round(Math.max(0,Math.min(1,t))*100),i=gt("loading-fill");i.style.width=`${n}%`,gt("loading-percent").textContent=`${n}%`,e&&(gt("loading-label").textContent=e)}showTitle(t){this.title.classList.toggle("hidden",!t)}showPause(t){this.pause.classList.toggle("hidden",!t)}showGuide(t){this.guide.classList.toggle("hidden",!t)}showVictoryScreen(t){this.victory.classList.toggle("hidden",!t)}showDefeatScreen(t){this.defeat.classList.toggle("hidden",!t)}hideAllScreens(){this.showTitle(!1),this.showPause(!1),this.showGuide(!1),this.showVictoryScreen(!1),this.showDefeatScreen(!1)}setHudVisible(t){this.hud.classList.toggle("is-hidden",!t),this.hud.setAttribute("aria-hidden",t?"false":"true")}setFade(t){this.fade.classList.toggle("active",t)}clearTransient(){this.dmgLayer.replaceChildren(),this.floats=[],this.toastStack.replaceChildren(),this.areaBannerEl.classList.remove("show"),this.bossBannerEl.classList.remove("show"),this.setCharge(!1),this.setLockVisible(!1),this.setHuntMarker(!1)}setTitleRecord(t){t.bestTime!==null&&t.kills>0?(this.titleRecord.classList.remove("hidden"),this.recordBest.textContent=Hs(t.bestTime),this.recordKills.textContent=String(t.kills)):this.titleRecord.classList.add("hidden")}updatePlayerHud(t){const e=Math.max(0,Math.min(1,t.hp/t.maxHp)),n=Math.max(0,Math.min(1,t.stamina/t.maxStamina));this.hpFill.style.width=`${e*100}%`,this.hpLag.style.width=`${e*100}%`,this.hpText.textContent=String(Math.ceil(t.hp)),this.staminaFill.style.width=`${n*100}%`,this.potionCount.textContent=String(t.potions);for(let s=0;s<this.potionPips.length;s++)this.potionPips[s].classList.toggle("used",s>=t.potions);const i=e<=.3&&t.state!=="dead"&&t.state!=="victory";i!==this.lastCrit&&(this.lastCrit=i,this.hurt.classList.toggle("critical",i))}setHuntTimer(t){this.huntTimer.textContent=Hs(t)}updateQuest(t,e,n){this.questStep.textContent!==t&&(this.questStep.textContent=t),this.questDistance.textContent!==e&&(this.questDistance.textContent=e),n&&this.questTitle.textContent!==n&&(this.questTitle.textContent=n,this.pauseObjective.textContent=n)}updateArea(t,e){this.areaName.textContent=t,this.areaSub.textContent=e}updateBossHud(t){const e=t.engaged&&t.state!=="dead";if(document.body.classList.toggle("boss-active",e),this.bossHud.classList.toggle("is-hidden",!e),document.querySelectorAll(".boss-hud, .boss-hud *"),!e){this.lastBossPct=-1;return}const n=Math.max(0,t.hp/t.maxHp),i=Math.round(n*100);this.bossFill.style.width=`${n*100}%`,this.bossLag.style.width=`${n*100}%`,i!==this.lastBossPct&&(this.lastBossPct=i,this.bossHpText.textContent=String(i));const s=Math.max(0,t.hornHp/t.hornMax);this.hornFill.style.width=`${s*100}%`,this.hornState.textContent=t.hornBroken?"已崩裂":s<.45?"龟裂":"完好",this.hornState.classList.toggle("broken",t.hornBroken);let r="熔核初醒";t.phase===2&&(r="熔核觉醒"),t.phase===3&&(r="狂怒 · 熔核过载"),t.state==="stagger"&&(r="失衡"),t.state==="intro"&&(r="王庭之主"),this.bossPhase.textContent=r;const o={slam:"撼地重击",charge:"蓄力冲撞",breath:"烬火吐息",tail:"回旋尾扫"};let l="";t.state==="attack"&&t.attackKind?l=`▲ ${o[t.attackKind]}`:t.state==="enrage"?l="▲ 熔核过载":t.state==="stagger"?l="◆ 失衡 · 全力进攻":t.state==="intro"?l="◆ 苍岭霸主":t.phase===3&&(l="狂怒"),this.bossWarning.textContent!==l&&(this.bossWarning.textContent=l)}setCharge(t,e=0){if(this.chargeHud.classList.toggle("is-hidden",!t),this.chargeHud.setAttribute("aria-hidden",t?"false":"true"),!t)return;const n=Math.round(e*100);this.chargeFill.style.width=`${n}%`;const i=e>=.68;this.chargeHud.classList.toggle("is-max",i),this.chargeLabel.textContent=i?"破空斩 · 已就绪":"重斩蓄力",this.chargeHint.textContent=i?"松开 · 释放破空斩":"按住 K / 右键蓄力"}setLockVisible(t){this.reticle.classList.toggle("is-hidden",!t)}setReticle(t,e,n){this.reticle.style.transform=`translate3d(${t.toFixed(1)}px, ${e.toFixed(1)}px, 0)`,this.reticleDist.textContent=`锁定 · ${Math.round(n)} m`}setHuntMarker(t){this.marker.classList.toggle("is-hidden",!t)}setMarkerLabel(t){this.markerLabel.textContent!==t&&(this.markerLabel.textContent=t)}setMarker(t,e,n){this.marker.style.transform=`translate3d(${t.toFixed(1)}px, ${e.toFixed(1)}px, 0) translate(-50%, -50%)`,this.markerDist.textContent=`${Math.round(n)} m`}setCursorHint(t){this.cursorHint.classList.toggle("is-hidden",!t)}spawnNumber(t,e,n,i="",s={}){const r=document.createElement("div");r.className=`dmg ${n}`;const o=document.createElement("span");if(o.textContent=String(e),r.appendChild(o),i){const c=document.createElement("small");c.textContent=i,r.appendChild(c)}this.dmgLayer.appendChild(r);const l=s.life??(n==="info"?1.5:n==="heal"?1.25:.95);if(this.floats.push({el:r,x:t.x,y:t.y,z:t.z,age:0,life:l,drift:s.drift??Math.random()*36-18,phase:Math.random()*yt}),this.floats.length>48){const c=this.floats.shift();c&&c.el.remove()}}floatText(t,e,n="info",i={}){this.spawnNumber(t,e,n,"",i)}updateNumbers(t,e,n,i){const s=D1;for(let r=this.floats.length-1;r>=0;r--){const o=this.floats[r];if(o.age+=t,o.age>=o.life){o.el.remove(),this.floats.splice(r,1);continue}if(s.set(o.x,o.y,o.z).project(e),s.z<-1||s.z>1){o.el.style.display="none";continue}o.el.style.display="";const c=(s.x*.5+.5)*n,u=(-s.y*.5+.5)*i,h=o.age/o.life,f=.55+.45*Math.min(1,o.age/.1)+Math.max(0,.13-o.age)*1.2,d=o.drift*Math.min(1,o.age/.35)+Math.sin(o.age*5+o.phase)*4,g=-66*h-6,x=h<.7?1:1-(h-.7)/.3;o.el.style.opacity=String(Math.max(0,x)),o.el.style.transform=`translate3d(${c.toFixed(1)}px, ${u.toFixed(1)}px, 0) translate(-50%, -50%) translate(${d.toFixed(1)}px, ${g.toFixed(1)}px) scale(${f.toFixed(3)})`}}hitVignette(){this.hurt.classList.add("hit"),window.setTimeout(()=>this.hurt.classList.remove("hit"),130)}flashScreen(){this.flashEl.classList.add("on"),window.setTimeout(()=>this.flashEl.classList.remove("on"),70)}toast(t,e="",n="gold",i=3200){for(;this.toastStack.children.length>=4;)this.toastStack.firstElementChild?.remove();const s=document.createElement("div");s.className=`toast ${n}`;const r=document.createElement("span");if(r.textContent=t,s.appendChild(r),e){const o=document.createElement("small");o.textContent=e,s.appendChild(o)}this.toastStack.appendChild(s),window.setTimeout(()=>{s.classList.add("out"),window.setTimeout(()=>s.remove(),360)},i)}areaBanner(t,e,n="NOW ENTERING"){const i=this.areaBannerEl;i.querySelector(".area-banner-kicker").textContent=n,i.querySelector(".area-banner-title").textContent=t,i.querySelector(".area-banner-sub").textContent=e,i.classList.remove("show"),i.offsetWidth,i.classList.add("show"),window.clearTimeout(this.bannerTimer),this.bannerTimer=window.setTimeout(()=>i.classList.remove("show"),3800)}bossBanner(t,e,n,i="default"){const s=this.bossBannerEl;s.querySelector(".boss-banner-kicker").textContent=t,s.querySelector(".boss-banner-title").textContent=e,s.querySelector(".boss-banner-sub").textContent=n,s.classList.toggle("ember",i==="ember"),s.classList.remove("show"),s.offsetWidth,s.classList.add("show"),window.clearTimeout(this.bossBannerTimer),this.bossBannerTimer=window.setTimeout(()=>s.classList.remove("show"),3100)}updateCompass(t,e,n){const i=this.compassCtx,s=this.compass.width,r=this.compass.height;i.clearRect(0,0,s,r);const o=s/2,l=-t,c=s/2/(Math.PI*.4),u=s/2-46,h=i.createLinearGradient(0,0,s,0);h.addColorStop(0,"rgba(240,225,200,0)"),h.addColorStop(.16,"rgba(240,225,200,0.75)"),h.addColorStop(.84,"rgba(240,225,200,0.75)"),h.addColorStop(1,"rgba(240,225,200,0)"),i.strokeStyle=h,i.fillStyle=h,i.lineWidth=2;const f=Math.floor((l-1.5)*180/Math.PI/5)*5,d=Math.ceil((l+1.5)*180/Math.PI/5)*5,g={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"};for(let x=f;x<=d;x+=5){const p=(x%360+360)%360,m=(x*Math.PI/180-l+Math.PI*3)%yt-Math.PI,_=o+m*c;if(Math.abs(_-o)>u+6)continue;const y=1-Math.max(0,(Math.abs(_-o)-u*.72)/(u*.28));i.globalAlpha=Math.max(0,y);const v=p%45===0,w=p%15===0;if(i.lineWidth=v?2.4:w?1.6:1.2,i.beginPath(),i.moveTo(_,v?29:w?34:38),i.lineTo(_,v?42:41),i.stroke(),v){const E=g[p]||"";i.font=`${E.length===1?'700 26px "Cinzel", serif':'600 14px "Oxanium", sans-serif'}`,i.textAlign="center",i.textBaseline="middle",i.fillStyle=E==="N"?"#ffe2b0":"rgba(238,224,200,0.82)",i.fillText(E,_,E.length===1?17:20)}else w&&(i.font='500 11px "Oxanium", sans-serif',i.fillStyle="rgba(230,210,180,0.42)",i.textAlign="center",i.textBaseline="middle",i.fillText(String(p),_,16))}i.globalAlpha=1;for(const x of e){const p=x.x-n.x,m=x.z-n.z;let y=(Math.atan2(p,-m)-l+Math.PI*3)%yt-Math.PI;const v=Math.max(-1.26,Math.min(1.26,y)),w=o+v*c,E=58;if(i.save(),i.translate(w,E),i.rotate(Math.PI/4),i.fillStyle=x.color,i.shadowColor=x.color,i.shadowBlur=14,i.fillRect(-7,-7,14,14),i.shadowBlur=0,i.strokeStyle="rgba(20,16,12,0.75)",i.lineWidth=2,i.strokeRect(-7,-7,14,14),i.restore(),Math.abs(y)>1.26){i.fillStyle=x.color,i.beginPath();const A=Math.sign(y);i.moveTo(w+A*14,E),i.lineTo(w+A*7,E-6),i.lineTo(w+A*7,E+6),i.closePath(),i.fill()}}i.fillStyle="#f5d79c",i.beginPath(),i.moveTo(o,3),i.lineTo(o-6,12),i.lineTo(o+6,12),i.closePath(),i.fill()}updateMinimap(t,e,n,i){const s=this.minimapCtx,r=this.minimap.width,o=r/2,l=x=>(x/ti*.5+.5)*r,c=x=>(x/ti*.5+.5)*r;s.clearRect(0,0,r,r),s.save(),s.beginPath(),s.arc(o,o,o-2,0,yt),s.clip(),s.drawImage(this.world.minimapBase,0,0,r,r);const u=s.createRadialGradient(o,o,o*.48,o,o,o);u.addColorStop(0,"rgba(7,10,11,0)"),u.addColorStop(1,"rgba(4,8,9,0.72)"),s.fillStyle=u,s.fillRect(0,0,r,r);const h=l(t.pos.x),f=c(t.pos.z);s.save(),s.translate(h,f),s.rotate(-e);const d=s.createRadialGradient(0,0,0,0,0,115);d.addColorStop(0,"rgba(255,231,190,0.24)"),d.addColorStop(1,"rgba(255,231,190,0)"),s.fillStyle=d,s.beginPath(),s.moveTo(0,0),s.arc(0,0,115,-Math.PI/2-.62,-Math.PI/2+.62),s.closePath(),s.fill(),s.restore(),s.strokeStyle="rgba(250,218,158,0.38)",s.lineWidth=1.4,s.setLineDash([4,5]),s.beginPath();for(let x=0;x<this.world.path.length;x+=5){const p=this.world.path[x];x===0?s.moveTo(l(p.x),c(p.z)):s.lineTo(l(p.x),c(p.z))}s.stroke(),s.setLineDash([]),s.fillStyle="#e7c58e",s.fillRect(l(this.world.camp.x)-4,c(this.world.camp.z)-4,8,8),s.strokeStyle="rgba(22,16,10,0.8)",s.lineWidth=1.5,s.strokeRect(l(this.world.camp.x)-4,c(this.world.camp.z)-4,8,8);for(const x of this.world.pickups)x.collected||(s.save(),s.translate(l(x.group.position.x),c(x.group.position.z)),s.rotate(Math.PI/4),s.fillStyle="#ffad58",s.fillRect(-2.6,-2.6,5.2,5.2),s.restore());if(n){const x=l(this.bossPos.x),p=c(this.bossPos.z),m=7+Math.sin(this.numbersClock*3.2)*2;s.strokeStyle=i?"rgba(255,203,128,0.9)":"rgba(255,128,64,0.55)",s.lineWidth=2,s.beginPath(),s.arc(x,p,m+3,0,yt),s.stroke(),s.save(),s.translate(x,p),s.rotate(Math.PI/4),s.fillStyle=i?"#ffd18a":"#ff8a46",s.shadowColor="#ff7a3a",s.shadowBlur=12,s.fillRect(-6,-6,12,12),s.shadowBlur=0,s.strokeStyle="rgba(25,13,8,0.8)",s.lineWidth=2,s.strokeRect(-6,-6,12,12),s.restore()}const g=Math.atan2(Math.sin(t.facingYaw),-Math.cos(t.facingYaw));s.save(),s.translate(h,f),s.rotate(g),s.shadowColor="rgba(0,0,0,0.8)",s.shadowBlur=6,s.fillStyle="#f9edd5",s.beginPath(),s.moveTo(0,-11),s.lineTo(7,8),s.lineTo(0,4.5),s.lineTo(-7,8),s.closePath(),s.fill(),s.shadowBlur=0,s.strokeStyle="rgba(20,18,14,0.8)",s.lineWidth=1.6,s.stroke(),s.restore(),s.restore()}setBossPos(t){this.bossPos.copy(t)}bossPos=new R;showVictory(t){gt("victory-time").textContent=Hs(t.time),gt("victory-damage").textContent=String(t.damage),gt("victory-maxhit").textContent=String(t.maxHit),gt("victory-horn").textContent=`${t.hornBreaks} / 2`,gt("victory-potions").textContent=String(t.potionsUsed),gt("victory-rank").textContent=t.rank,gt("victory-best").textContent=t.isNewRecord?`新纪录 · 最佳用时 ${Hs(t.bestTime)}`:`最佳用时 ${Hs(t.bestTime)}`,this.showVictoryScreen(!0)}showDefeat(t){const e=["","一","二","三"];gt("defeat-phase").textContent=e[Math.max(1,Math.min(3,t.phase))]||String(t.phase),gt("defeat-progress").textContent=`${Math.round(t.progress*100)}%`,this.showDefeatScreen(!0)}syncSettings(t){this.sensRange.value=String(t.sensitivity),this.musicRange.value=String(t.music),this.sfxRange.value=String(t.sfx),this.sensVal.textContent=t.sensitivity.toFixed(1),this.musicVal.textContent=`${Math.round(t.music*100)}%`,this.sfxVal.textContent=`${Math.round(t.sfx*100)}%`;for(const e of[this.sensRange,this.musicRange,this.sfxRange])this.paintRange(e);this.setQualityButtons(t.quality),this.soundLabel.textContent=t.muted?"音效 关":"音效 开",this.soundBtn.classList.toggle("is-muted",t.muted)}paintRange(t){const e=Number(t.min),n=Number(t.max),i=Number(t.value),s=n===e?0:(i-e)/(n-e)*100;t.style.setProperty("--range-p",`${s}%`)}setQualityButtons(t){for(const e of this.qualityButtons)e.classList.toggle("is-active",e.dataset.quality===t)}setSoundState(t){this.soundLabel.textContent=t?"音效 关":"音效 开",this.soundBtn.classList.toggle("is-muted",t),this.syncSettingsValues()}syncSettingsValues(){}refreshQuality(){this.setQualityButtons("auto")}get ranges(){return{sens:this.sensRange,music:this.musicRange,sfx:this.sfxRange}}get rangeValues(){return{sens:this.sensVal,music:this.musicVal,sfx:this.sfxVal}}get qualityEls(){return this.qualityButtons}get soundElements(){return{button:this.soundBtn,label:this.soundLabel}}}const D1=new R,Le=a=>document.getElementById(a),Ul=Le("game-canvas"),f0="voxel-hunt-settings-v1",p0="voxel-hunt-save-v1",I1={music:.7,sfx:.8,muted:!1,sensitivity:1,quality:"auto"},U1={bestTime:null,hunts:0,kills:0};function m0(a,t,e){try{const n=localStorage.getItem(a);if(!n)return{...t};const i=JSON.parse(n);if(e(i))return{...t,...i}}catch{}return{...t}}function k1(a){if(!a||typeof a!="object")return!1;const t=a;return typeof t.music=="number"&&typeof t.sfx=="number"&&typeof t.sensitivity=="number"&&typeof t.muted=="boolean"&&["auto","high","performance"].includes(String(t.quality))}function N1(a){if(!a||typeof a!="object")return!1;const t=a;return(t.bestTime===null||typeof t.bestTime=="number")&&typeof t.hunts=="number"&&typeof t.kills=="number"}let ge=m0(f0,I1,k1),kn=m0(p0,U1,N1);function ir(){try{localStorage.setItem(f0,JSON.stringify(ge))}catch{}}function F1(){try{localStorage.setItem(p0,JSON.stringify(kn))}catch{}}let Nt="loading",hn=0,Oe=0,sl=performance.now(),al=!1,io=0,Oa=0,bh=60,sr=60,ki=0,ar=0,dr=!1,Wn=null,sn=0,ea=0,Je=!1,Nn=!1,na="",g0=!1,Za=0,x0=0,rr="start",or=3,rl=!1,sa=!1,vs="high";const oi=(()=>{try{return window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window&&Math.min(window.innerWidth,window.innerHeight)<900}catch{return!1}})(),kl=()=>({time:0,totalDamage:0,maxHit:0,hornBreaks:0,damageTaken:0,hits:0});let ze=kl(),Gi=[],qe,ni,bt,ii,Ts,kt,ie,zt,vt,z,X,J;const Y={yaw:.92,pitch:.2,dist:9.5,fov:55,pos:new R,look:new R,shake:0,lockManual:0,fovKick:0,rollKick:0},Ni=new R,Nl=new R;let Fl=46;const _n=new R,Vs=new R,Ws=new R,Pn=new It,En=new R,Li=new R,Oi=new R,fs=new R,Th=new R,Tn=new R,so=()=>new Promise(a=>requestAnimationFrame(()=>a())),Eh=a=>new Promise(t=>window.setTimeout(t,a));function Ba(a,t){const e=Math.round(Math.max(0,Math.min(1,a))*100),n=Le("loading-fill");n&&(n.style.width=`${e}%`);const i=Le("loading-percent");if(i&&(i.textContent=`${e}%`),t){const s=Le("loading-label");s&&(s.textContent=t)}}function z1(){qe=new Hg({canvas:Ul,antialias:!1,powerPreference:"high-performance",stencil:!1}),qe.setClearColor(659732,1),qe.shadowMap.enabled=!0,qe.shadowMap.type=Ph,qe.toneMapping=fl,qe.toneMappingExposure=1.16,qe.outputColorSpace=nn,ni=new Ou,bt=new Mn(55,window.innerWidth/Math.max(1,window.innerHeight),.1,1300),bt.position.set(62,30,78),bt.lookAt(24,15,34),ni.add(bt);const a=new Cn(window.innerWidth,window.innerHeight,{type:qn,samples:2});ii=new Kg(qe,a),ii.addPass(new Zg(ni,bt)),Ts=new bs(new It(window.innerWidth,window.innerHeight),.42,.55,.78),ii.addPass(Ts),ii.addPass(new $g)}function ol(){const a=Math.min(window.devicePixelRatio||1,vs==="high"?1.5:1);return Math.max(.75,a)}function fr(){if(!sa)return;if(ge.quality==="auto"){const e=oi||(navigator.hardwareConcurrency||8)<=4||window.innerWidth<760;vs=dr||e?"performance":"high"}else vs=ge.quality==="performance"?"performance":"high";const a=vs==="high",t=ol();if(qe.setPixelRatio(t),ii.setPixelRatio(t),Ts.enabled=a,Ts.strength=a?.42:0,kt?.sun){const e=a?2048:1024;kt.sun.shadow.mapSize.x!==e&&(kt.sun.shadow.mapSize.set(e,e),kt.sun.shadow.map&&(kt.sun.shadow.map.dispose(),kt.sun.shadow.map=null))}J?.setQualityButtons(ge.quality),O1()}function O1(){if(!qe||!bt)return;const a=Math.max(320,window.innerWidth),t=Math.max(240,window.innerHeight);qe.setPixelRatio(ol()),qe.setSize(a,t,!1),ii.setPixelRatio(ol()),ii.setSize(a,t),bt.aspect=a/t,bt.updateProjectionMatrix(),ie&&sa&&(qe.getDrawingBufferSize(Pn),ie.resize(Pn.y,bt.fov))}function B1(a,t,e){t.set(62+Math.sin(a*.055)*3.2,30.5+Math.sin(a*.037)*1.25,78+Math.cos(a*.047)*2),e.set(24+Math.sin(a*.031)*1.7,14.6+Math.sin(a*.042)*.6,34+Math.cos(a*.034)*1.7)}function zl(a){bt.fov=46,B1(Oe,En,Oi),Y.pos.copy(En),Y.look.copy(Oi),Y.fov=46,bt.position.copy(En),bt.lookAt(Oi),bt.updateProjectionMatrix(),ie&&(qe.getDrawingBufferSize(Pn),ie.resize(Pn.y,bt.fov))}function v0(a,t,e=0){Y.pitch=ee(Y.pitch,-.12,.92),Y.dist=ee(Y.dist,5.5,14.5),Li.set(z.pos.x,z.pos.y+1.9,z.pos.z);const n=Y.dist+e,i=Math.cos(Y.pitch)*n;a.set(Li.x+Math.sin(Y.yaw)*i,Li.y+Math.sin(Y.pitch)*n+.35,Li.z+Math.cos(Y.yaw)*i);for(let s=.25;s<=1.001;s+=.25){const r=Bt(Li.x,a.x,s),o=Bt(Li.z,a.z,s),l=kt.getHeight(r,o)+.82;a.y<l+(1-s)*.4&&(a.y=l+(1-s)*.4)}_0(Li,a),t.set(z.pos.x,z.pos.y+2.04,z.pos.z)}function _0(a,t){const e=t.x-a.x,n=t.z-a.z;let i=1;const s=X&&X.root.visible&&X.state!=="dead"&&X.state!=="dormant"&&X.state!=="return";for(let r=.12;r<=1.0001;r+=.05){const o=a.x+e*r,l=a.z+n*r;let c=!1;for(const u of kt.colliders){if(u.r<.6)continue;const h=o-u.x,f=l-u.z,d=u.r+.42;if(h*h+f*f<d*d){c=!0;break}}if(!c&&s){const u=o-X.pos.x,h=l-X.pos.z;u*u+h*h<3.2*3.2&&(c=!0)}if(c){i=Math.max(.16,r-.05);break}}i<1&&(t.x=a.x+e*i,t.z=a.z+n*i,t.y=Math.max(a.y+1,a.y+(t.y-a.y)*i+.25),t.y=Math.max(t.y,kt.getHeight(t.x,t.z)+.7))}function Ys(){v0(Y.pos,Y.look),bt.position.copy(Y.pos),bt.lookAt(Y.look),bt.fov=55,Y.fov=55,bt.updateProjectionMatrix(),qe.getDrawingBufferSize(Pn),ie.resize(Pn.y,bt.fov)}function y0(a,t,e){const n=Je&&X.engaged&&X.state!=="dead"&&z.state!=="dead";if(e)if(Y.lockManual=Math.max(0,Y.lockManual-a),n){if(Y.lockManual<=0){const o=X.pos.x-z.pos.x,l=X.pos.z-z.pos.z;Y.yaw=yn(Y.yaw,Math.atan2(-o,-l),2.7,a),Y.pitch=je(Y.pitch,.29,1.4,a)}}else Y.lockManual=Math.max(0,Y.lockManual-a);const i=ee(1.45+(1.35-Math.min(bt.aspect,1.35))*4.2,1.45,3.9);v0(En,Oi,n?i:0),n&&(En.y+=.55,Oi.lerp(_n.set(X.pos.x,X.pos.y+3.7,X.pos.z),.27),Oi.y+=.3),Y.pos.lerp(En,1-Math.exp(-12*a)),Y.look.lerp(Oi,1-Math.exp(-14*a)),Th.set(z.pos.x,z.pos.y+1.9,z.pos.z),_0(Th,Y.pos),fs.copy(Y.pos),Vs.copy(Y.look),Y.fovKick=je(Y.fovKick,0,7.5,a),Y.rollKick=je(Y.rollKick,0,10,a);let s=55+(z.state==="sprint"?3.5:0)+(z.state==="attack"||z.state==="heavy"?-.8:0)+Y.fovKick;if(Nt==="playing"&&X.state==="intro"&&X.introTime<2.15){const o=X.introTime,l=He(0,.3,o)*(1-He(1.7,2.15,o)),c=z.pos.x-X.pos.x,u=z.pos.z-X.pos.z,h=Math.hypot(c,u)||1,f=c/h,d=u/h,g=d,x=-f,p=ee(1.55/bt.aspect,1,1.45),m=X.pos.x+(f*10.4+g*5.6)*p,_=X.pos.z+(d*10.4+x*5.6)*p;let y=X.pos.y+3.25+(p-1)*4.2;y=Math.max(y,kt.getHeight(m,_)+2),Ws.set(m,y,_),fs.lerp(Ws,l),Ws.set(X.pos.x,X.pos.y+4.7,X.pos.z),Ws.lerp(_n.set(z.pos.x,z.pos.y+1.4,z.pos.z),.12),Vs.lerp(Ws,l),s=Bt(s,52,l)}const r=Y.shake;if(Y.shake=Math.max(0,Y.shake-a*2.8),r>.001){const o=t*71;fs.x+=Math.sin(o*1.3)*.24*r,fs.y+=Math.sin(o*1.7+1.3)*.2*r,fs.z+=Math.cos(o*1.1)*.24*r,Vs.x+=Math.sin(o*1.9)*.34*r,Vs.y+=Math.cos(o*1.6)*.26*r}bt.position.copy(fs),bt.lookAt(Vs),Math.abs(Y.rollKick)>2e-4&&bt.rotateZ(Y.rollKick),bt.fov=je(bt.fov,s,5,a),Y.fov=bt.fov,bt.updateProjectionMatrix(),qe.getDrawingBufferSize(Pn),ie.resize(Pn.y,bt.fov)}function Ga(a,t,e,n,i,s=52){Y.yaw+=i*a,En.set(t.x+Math.sin(Y.yaw)*e,t.y+n,t.z+Math.cos(Y.yaw)*e);const r=kt.getHeight(En.x,En.z)+1.4;En.y<r&&(En.y=r),Y.pos.lerp(En,1-Math.exp(-3.4*a)),Y.look.lerp(t,1-Math.exp(-4*a)),bt.position.copy(Y.pos),bt.lookAt(Y.look),bt.fov=je(bt.fov,s,2.6,a),Y.fov=bt.fov,bt.updateProjectionMatrix(),qe.getDrawingBufferSize(Pn),ie.resize(Pn.y,bt.fov)}function Ol(){for(const a of kt.pickups){a.collected=!1,a.group.visible=!0;const t=a.group.userData.baseY??a.group.position.y;a.group.userData.baseY=t,a.group.position.y=t}}function Bl(a,t){let e=null,n=1/0;for(const i of kt.landmarks){const s=Math.hypot(a-i.x,t-i.z);if(s<i.r){const r=s/i.r;r<n&&(n=r,e=i)}}return e}function ll(a){Gi=[],ze=kl(),sn=0,ea=0,Je=!1,Nn=!1,ar=0,ki=0,Y.shake=0,Y.lockManual=0,Y.pitch=.2,Y.dist=9.5,Y.fovKick=0,Y.rollKick=0;let t,e;if(a&&kt.gate){const i=kt.gate;Y.yaw=Math.atan2(-i.dirX,-i.dirZ),t=new R(i.x-i.dirX*13.5,0,i.z-i.dirZ*13.5),t.y=kt.getHeight(t.x,t.z),e=Math.atan2(i.dirX,i.dirZ)}else Y.yaw=.92,t=kt.startPos.clone(),t.y=kt.getHeight(t.x,t.z),e=Y.yaw+Math.PI;z.reset(t,e),X.resetHunt(),Ol(),J.clearTransient(),J.setHudVisible(!1),J.updatePlayerHud(z),J.updateQuest("跟随引路萤，穿过赤枫谷","距离王庭 146 m"),J.setHuntTimer(0),J.setBossPos(X.pos),J.updateBossHud(X),Ys();const n=Bl(t.x,t.z)||kt.landmarks[0];na=n.name,J.updateArea(n.name,n.sub),vt.active=!1,vt.reset()}function M0(a){if(a){rr="retry",or=2.05,ll(!0);const t=kt.gate;Ni.set(Y.pos.x-t.dirX*5.5,Y.pos.y+3,Y.pos.z-t.dirZ*5.5),Ni.y=Math.max(Ni.y,kt.getHeight(Ni.x,Ni.z)+1.5),Nl.set(t.x+t.dirX*11,kt.arenaY+3,t.z+t.dirZ*11),Fl=49}else rr="start",or=3,ll(!1);Nt="cinematic",hn=0,rl=!1,document.body.dataset.mode="cinematic",document.body.classList.add("cinema"),document.body.classList.remove("pointer-locked"),vt.active=!1,vt.reset(),J.hideAllScreens(),J.setHudVisible(!1),J.clearTransient(),zt.setScene("explore"),zt.uiLarge(),Mi()}function w0(){Nt="playing",hn=0,document.body.dataset.mode="playing",document.body.classList.remove("cinema"),vt.active=!0,vt.reset(),vt.clearMouse(),J.setHudVisible(!0),zt.setScene(X.engaged&&X.state!=="dead"?"battle":"explore"),ar=0,ki=0,ea=0;const a=Bl(z.pos.x,z.pos.z)||kt.landmarks[0];na=a.name,J.updateArea(a.name,a.sub),J.setCursorHint(!1),Mi(),rr==="retry"?J.toast("狩猎再启","穿过王庭石门，接近烬角兽","gold",3e3):J.toast("狩猎开始","跟随引路萤，深入赤枫谷","gold",3200)}function S0(){Nt="title",hn=0,Wn=null,document.body.dataset.mode="title",document.body.classList.remove("cinema","pointer-locked","boss-intro","boss-active"),vt.active=!1,Za++,Gi=[],ze=kl(),Je=!1,sn=0,X.resetHunt(),z.reset(kt.startPos,.92+Math.PI),Ol(),J.hideAllScreens(),J.showTitle(!0),J.setHudVisible(!1),J.clearTransient(),J.setFade(!1),J.setTitleRecord(kn),J.updateArea("雾隐营地","HUNTERS’ REST"),zt.setScene("title"),zl(),Mi()}function ao(){Nt="title",hn=0,Wn=null,document.body.dataset.mode="title",document.body.classList.remove("cinema","pointer-locked","boss-intro","boss-active"),vt.active=!1,vt.reset(),vt.exitLock(),S0(),zt.uiBack()}function lr(){Nt!=="title"||Wn||(zt.init(),oi||vt.requestLock(),Ni.copy(Y.pos),Nl.copy(Y.look),Fl=bt.fov,J.showTitle(!1),J.showGuide(!1),M0(!1))}function cl(){Nt==="playing"&&(Nt="paused",hn=0,x0=performance.now()+380,document.body.dataset.mode="paused",vt.active=!1,vt.reset(),vt.exitLock(),document.body.classList.remove("pointer-locked"),J.setCursorHint(!1),J.setCharge(!1,0),J.showPause(!0),J.showGuide(!1),zt.setScene("paused"),zt.uiBack(),Mi())}function Ah(){Nt==="paused"&&(Nt="playing",hn=0,document.body.dataset.mode="playing",vt.active=!0,vt.reset(),vt.clearMouse(),J.showPause(!1),J.showGuide(!1),J.setHudVisible(!0),oi||vt.requestLock(),zt.setScene(X.engaged&&X.state!=="dead"?"battle":"explore"),zt.ui(),Mi())}function Ha(){if(!["paused","victory","defeat"].includes(Nt))return;const a=++Za;zt.init(),zt.uiLarge(),oi||vt.requestLock(),Nt="transition",hn=0,document.body.dataset.mode="transition",document.body.classList.remove("pointer-locked"),vt.active=!1,vt.reset(),J.hideAllScreens(),J.setFade(!0),J.setHudVisible(!1),J.setCharge(!1,0),zt.setScene("explore"),Mi(),window.setTimeout(()=>{a===Za&&(Za++,M0(!0),J.setFade(!1))},440)}function Rh(a){a==="title"&&Nt!=="title"||a==="paused"&&Nt!=="paused"||(Wn=a,zt.init(),a==="title"&&J.showTitle(!1),a==="paused"&&(J.showPause(!1),J.setHudVisible(!1)),J.showGuide(!0),zt.guideOpen())}function Ch(){Wn&&(J.showGuide(!1),Wn==="title"?J.showTitle(!0):Wn==="paused"&&(J.showPause(!0),Nt==="paused"&&J.setHudVisible(!1)),Wn=null,zt.guideClose())}async function G1(){ge.muted=!ge.muted,await zt.init(),zt.setVolumes(ge.music,ge.sfx),zt.setMuted(ge.muted),J.syncSettings(ge),J.setSoundState(ge.muted),ir(),zt.uiToggle()}function H1(){if(Nt!=="playing")return;Nt="victory",hn=0,document.body.dataset.mode="victory",Je=!1,Nn=!1,vt.active=!1,vt.reset(),vt.exitLock(),document.body.classList.remove("pointer-locked"),z.setVictory();const a=3-z.potions,t=kn.bestTime===null||ze.time<kn.bestTime;t&&(kn.bestTime=ze.time),kn.hunts+=1,kn.kills+=1,F1(),J.setTitleRecord(kn);let e="乙";ze.time<=260&&a<=1?e="甲":(ze.time>410||a>=3)&&(e="丙"),J.setHudVisible(!1),J.clearTransient(),J.showVictory({time:ze.time,damage:ze.totalDamage,maxHit:ze.maxHit,hornBreaks:ze.hornBreaks,potionsUsed:a,rank:e,bestTime:kn.bestTime??ze.time,isNewRecord:t}),zt.setScene("victory"),zt.victory(),Mi()}function V1(){Nt==="playing"&&(Nt="defeat",hn=0,document.body.dataset.mode="defeat",Je=!1,Nn=!1,vt.active=!1,vt.reset(),vt.exitLock(),document.body.classList.remove("pointer-locked"),J.setHudVisible(!1),J.clearTransient(),J.showDefeat({phase:X.phase,progress:1-X.hp/X.maxHp,time:ze.time}),zt.setScene("defeat"),zt.defeat(),Mi())}function b0(){if(Je){Je=!1,J.setLockVisible(!1),J.setHuntMarker(!1),zt.lockOff();return}X.engaged&&X.state!=="dead"&&z.state!=="dead"?(Je=!0,Y.lockManual=0,zt.lockOn(),J.toast("已锁定 · 烬角兽","镜头将自动跟随，按 Tab 解除","gold",2e3)):(zt.lockDenied(),!X.engaged&&X.state==="dormant"&&J.toast("附近没有可锁定的目标","接近盘踞王庭的魔物后再试","gold",2e3))}function W1(a){const t=new R;return a==="head"?t.set(.55,6,4.4):a==="tail"?t.set(.4,3.7,-4.7):t.set(-.4,4.2,2.7),t.x+=Math.random()*1.3-.65,t.y+=Math.random()*.5-.25,X.root.localToWorld(t),t}function q1(a){ze.totalDamage+=a.damage,ze.maxHit=Math.max(ze.maxHit,a.damage),ze.hits+=1;const t=W1(a.zone),e=a.zone==="head"?a.crit?"弱点 · 会心":"弱点":a.crit?"会心":a.zone==="tail"?"尾部":"",n=a.crit?"crit":a.zone==="head"?"weak":"normal";J.spawnNumber(t,a.damage,n,e),zt.hit(a.heavy,a.zone==="head",a.crit),sn=Math.max(sn,a.killed?.34:a.heavy?a.crit?.105:.085:a.crit?.065:.045),Y.shake=Math.max(Y.shake,a.heavy?.44:a.crit?.33:.2),Y.fovKick=Math.min(Y.fovKick,a.killed?-8:a.heavy?-5.4:a.crit?-3:-1.4),Y.rollKick=(Math.random()<.5?-1:1)*(a.heavy?.03:a.crit?.019:.011);const i=new R(Math.sin(z.facingYaw),.28,Math.cos(z.facingYaw)).normalize();ie.impactFlash(t,a.zone==="head"?"#ffe0a4":"#ffc17a",a.heavy?1.45:a.crit?1.1:.8),ie.streaks(t,i,a.heavy?24:a.crit?14:8,{colors:["#ffd48e","#fff1d0","#ff8c3a","#9ffff0"],speed:a.heavy?[6,16]:[4,10],life:a.heavy?[.22,.55]:[.16,.38],spread:a.heavy?.72:.85,stretch:a.heavy?.038:.028,gravity:8,drag:.7,spreadRadius:.3}),ie.burst(t,{count:a.heavy?20:a.crit?13:8,colors:["#ffb55c","#ff7b2f","#fff0c9","#ffd891"],speed:a.heavy?[4,11]:[2.5,7.5],up:3.2,size:[.1,a.heavy?.38:.27],life:[.25,.65],gravity:6,spread:.55}),(a.heavy||a.crit)&&ie.spawnShockwave(new R(X.pos.x,X.pos.y+.06,X.pos.z),a.heavy?3.6:2.5,a.crit?"#ffe0a1":"#8ffff0",a.heavy?.3:.24,.68,a.heavy?.17:.12),a.heavy&&(ie.dustRing(new R(X.pos.x,X.pos.y,X.pos.z),2.6,20,"#bca282"),ie.dust(new R(X.pos.x,X.pos.y,X.pos.z),4,2.2,"#b69f85")),a.killed&&(ie.impactFlash(t,"#fff0c6",2.3),ie.spawnShockwave(new R(X.pos.x,X.pos.y+.08,X.pos.z),7.2,"#ffe2a1",.65,1.1,.2),ie.streaks(t,new R(0,1,0),30,{colors:["#ffe2a4","#fff5da","#ffb358"],speed:[5,15],life:[.4,.9],spread:.9,stretch:.045,gravity:6})),z.addStamina(a.heavy?6:3)}function T0(a,t,e){return X.canBeHit()?X.takeDamage(a,e,t):null}function X1(a){const t=z.facingYaw,e=Math.sin(t),n=Math.cos(t),i=a.kind==="heavy",s=i&&a.charged,r=i?s?4.9:4.4:[3.6,3.6,4][a.step]??3.6,o=i?s?5.3:4.6:r+.45,l=new R(z.pos.x,z.pos.y+.05,z.pos.z);if(i&&(ie.spawnShockwave(l,s?4.4:3.1,s?"#ffe1a5":"#8ffff0",.42,.5,.16),ie.streaks(new R(z.pos.x,z.pos.y+1.2,z.pos.z),new R(e,.22,n),s?18:8,{colors:s?["#ffe2a4","#fff4d1","#ffc16c"]:["#9ffff0","#dcfffa","#ffe2a0"],speed:s?[4,11]:[3,7],life:[.2,.45],spread:.42,stretch:.034,gravity:4.5,drag:.7}),ie.dustRing(l,s?1.9:1.3,s?16:9,"#c9b593"),Y.fovKick=Math.min(Y.fovKick,s?-7:-3),Y.rollKick+=(Math.random()<.5?-1:1)*(s?.024:.012)),ie.spawnSlash(new R(z.pos.x,z.pos.y+1.22,z.pos.z),t,{range:o,heavy:i,dir:a.step===1?-1:1,color:s?"#ffe0a6":i?"#8ffff0":"#c9fff5",tilt:a.step===2?-.43:-.14}),X.canBeHit()){const c=X.pos.x-z.pos.x,u=X.pos.z-z.pos.z,h=Math.hypot(c,u),f=Math.abs(Math.atan2(Math.sin(Math.atan2(c,u)-t),Math.cos(Math.atan2(c,u)-t))),d=i?r+2.85:r+2.7;if(h<=d&&(f<=(i?1.25:1.08)||h<3.5)){const g=i?Math.round(42+68*a.power):[26,29,39][a.step]??26,x=new R(z.pos.x+e*r*.82,z.pos.y+1.9,z.pos.z+n*r*.82);T0(g,{heavy:i,charged:s},x)}}s&&(ie.spawnTravelingSlash(new R(z.pos.x,z.pos.y,z.pos.z),t,13.5,30,"#8ffff0"),Gi.push({x:z.pos.x,z:z.pos.z,y:z.pos.y,dirX:e,dirZ:n,traveled:0,range:13.5,speed:30,power:a.power,hit:!1}))}function Y1(a){for(let t=Gi.length-1;t>=0;t--){const e=Gi[t];e.traveled+=e.speed*a;const n=e.x+e.dirX*e.traveled,i=e.z+e.dirZ*e.traveled;if(!e.hit&&X.canBeHit()&&Math.hypot(X.pos.x-n,X.pos.z-i)<5){e.hit=!0;const r=Math.round(44+48*e.power);T0(r,{heavy:!0,charged:!0},new R(n,e.y+1.9,i)),ie.spawnShockwave(new R(n,e.y+.06,i),2.8,"#8ffff0",.32,.4)}e.traveled>=e.range&&Gi.splice(t,1)}}function K1(){if(!(z.state==="dead"||z.state==="victory"))for(const a of kt.pickups){if(a.collected)continue;if(Math.hypot(z.pos.x-a.pos.x,z.pos.z-a.pos.z)<2.35&&z.hp<z.maxHp-1){a.collected=!0,a.group.visible=!1;const e=z.heal(28);ie.burst(a.pos,{count:22,colors:["#ffd886","#ffa24d","#b8ffcf"],speed:[1.4,4.6],up:3.2,size:[.1,.28],life:[.4,.95],gravity:-1.2,spread:.5}),zt.pickup(),J.floatText(new R(z.pos.x,z.pos.y+2.5,z.pos.z),`+${Math.round(e)}`,"heal",{drift:8}),J.toast("采集 · 炎晶花",`生命恢复 +${Math.round(e)}`,"jade",2300)}}}const pn={x:0,z:0,active:!1,pointerId:-1};function hl(){return Je&&X.engaged&&X.state!=="dead"&&z.state!=="dead"&&z.state!=="victory"}function Z1(a){const t=ge.sensitivity,e=vt.mouseDX,n=vt.mouseDY;Math.abs(e)+Math.abs(n)>.001&&(Y.yaw-=e*.0022*t,Y.pitch+=n*.0018*t,Y.pitch=ee(Y.pitch,-.12,92/100),Y.lockManual=1.15);const i=1.55*a;vt.down("ArrowLeft")&&(Y.yaw+=i,Y.lockManual=1.15),vt.down("ArrowRight")&&(Y.yaw-=i,Y.lockManual=1.15),vt.down("ArrowUp")&&(Y.pitch-=i*.65,Y.pitch=ee(Y.pitch,-.12,.92),Y.lockManual=1.15),vt.down("ArrowDown")&&(Y.pitch+=i*.65,Y.pitch=ee(Y.pitch,-.12,.92),Y.lockManual=1.15),vt.wheel&&(Y.dist=ee(Y.dist+vt.wheel*.8,5.5,14.5))}function j1(){if(!X.canBeHit())return null;const a=X.pos.x-z.pos.x,t=X.pos.z-z.pos.z;if(Math.hypot(a,t)>9.2)return null;const n=Math.atan2(a,t),i=Y.yaw+Math.PI,s=Math.abs(Math.atan2(Math.sin(n-i),Math.cos(n-i))),r=Math.abs(Math.atan2(Math.sin(n-z.facingYaw),Math.cos(n-z.facingYaw)));return Math.min(s,r)<1.25?n:null}function $1(a){let t=0,e=0;a&&(vt.down("KeyW")&&(e+=1),vt.down("KeyS")&&(e-=1),vt.down("KeyD")&&(t+=1),vt.down("KeyA")&&(t-=1),t+=pn.x,e+=pn.z);const n=Math.hypot(t,e);n>1&&(t/=n,e/=n);const i=-Math.sin(Y.yaw),s=-Math.cos(Y.yaw),r=Math.cos(Y.yaw),o=-Math.sin(Y.yaw),l=i*e+r*t,c=s*e+o*t,u=a&&(vt.consume("KeyJ")||vt.consumeLight()),h=a&&vt.consume("Space"),f=a&&vt.consume("KeyE"),d=a&&(vt.down("KeyK")||vt.heavyDown),g=hl(),x=g?Math.atan2(X.pos.x-z.pos.x,X.pos.z-z.pos.z):Y.yaw+Math.PI;return{moveX:l,moveZ:c,runHeld:a&&(vt.down("ShiftLeft")||vt.down("ShiftRight")),lightPressed:u,heavyHeld:d,dodgePressed:h,potionPressed:f,aimYaw:x,lockOn:g,assistYaw:g?null:j1(),allowInput:a}}function E0(){return{moveX:0,moveZ:0,runHeld:!1,lightPressed:!1,heavyHeld:!1,dodgePressed:!1,potionPressed:!1,aimYaw:z.facingYaw,lockOn:!1,allowInput:!1}}function J1(a){const t=Bl(z.pos.x,z.pos.z)||kt.landmarks[0];J.updateArea(t.name,t.sub),t.name!==na&&(na=t.name,Nt==="playing"&&Nn&&X.state!=="intro"&&X.state!=="dead"&&J.areaBanner(t.name,t.sub,"NOW ENTERING"))}function Q1(){J.updatePlayerHud(z),J.updateBossHud(X),J.setHuntTimer(ze.time),J.setBossPos(X.pos);const a=X.state!=="dead";J.updateCompass(Y.yaw,a?[{x:X.pos.x,z:X.pos.z,color:X.engaged?"#ff9550":"#e7c78f"}]:[],z.pos),J.updateMinimap(z,Y.yaw,a,Je),J1();const t=Math.hypot(X.pos.x-z.pos.x,X.pos.z-z.pos.z);if(hl())if(_n.copy(X.aimPoint).project(bt),_n.z>-1&&_n.z<1){const s=(_n.x*.5+.5)*window.innerWidth,r=(-_n.y*.5+.5)*window.innerHeight,o=s>-30&&s<window.innerWidth+30&&r>-30&&r<window.innerHeight+30;J.setLockVisible(o),o&&J.setReticle(s,r,t)}else J.setLockVisible(!1);else J.setLockVisible(!1);if(a&&Nn&&!hl()){_n.copy(X.aimPoint).project(bt);let s=(_n.x*.5+.5)*window.innerWidth,r=(-_n.y*.5+.5)*window.innerHeight;_n.z>1&&(s=window.innerWidth-s,r=window.innerHeight*.56),s=ee(s,58,window.innerWidth-58),r=ee(r,96,window.innerHeight-178),J.setMarkerLabel(X.engaged?"烬角兽":"王庭"),J.setHuntMarker(!0),J.setMarker(s,r,t)}else J.setHuntMarker(!1);const e=z.state==="charge"&&Nn;J.setCharge(e,z.heavyPower);let n,i;if(X.state==="dead")n="烬角兽已倒下 · 苍岭重归寂静",i="狩猎完成";else if(X.engaged)n=X.hornBroken?"击碎烬角，终结王庭的灾厄":"讨伐烬角兽 · 攻击头部与烬角",i=`烬角兽 ${Math.round(t)} m`;else{const s=Math.hypot(z.pos.x-kt.arena.x,z.pos.z-kt.arena.z);n=s<48?"穿过王庭石门，直面烬角兽":"跟随引路萤，穿过赤枫谷",i=`距离王庭 ${Math.round(s)} m`}J.updateQuest(n,i)}function tx(a){const t=Nt==="playing"&&vt.pointerLocked;document.body.classList.toggle("pointer-locked",t);const e=Nt==="playing"&&a&&!t&&!oi&&!document.hidden;J.setCursorHint(e)}function Mi(){const a=Le("touch-ui"),t=oi&&Nt==="playing";a.classList.toggle("is-visible",t),a.setAttribute("aria-hidden",t?"false":"true"),document.body.classList.toggle("touch-device",oi)}const ex={onAttack:a=>X1(a),onFootstep:(a,t)=>{zt.step(a,t),a==="water"?ie.burst(new R(z.pos.x,z.pos.y+.15,z.pos.z),{count:4,colors:["#8ad8d8","#c3f4ea"],speed:[.7,2.2],up:1.6,size:[.05,.14],life:[.25,.5],gravity:7,spread:.4}):t&&ie.dust(new R(z.pos.x,z.pos.y,z.pos.z),2,.75,"#c1ad8b")},onDamaged:(a,t)=>{ze.damageTaken+=a,J.hitVignette(),J.spawnNumber(new R(z.pos.x,z.pos.y+2.45,z.pos.z),`-${Math.round(a)}`,"player","",{drift:-6,life:1.05}),zt.damagePlayer(),Y.shake=Math.max(Y.shake,.62),sn=Math.max(sn,t?.16:.04),ie.burst(new R(z.pos.x,z.pos.y+1.4,z.pos.z),{count:10,colors:["#ff6c4c","#ffb27a","#f4dfbf"],speed:[2,5.5],up:2.5,size:[.08,.22],life:[.25,.5],gravity:7,spread:.4}),t&&(ea=0,Je=!1,J.setLockVisible(!1),J.setCharge(!1,0),J.toast("猎人倒下了","王庭的试炼尚未结束","ember",3e3))},onHeal:a=>{J.floatText(new R(z.pos.x,z.pos.y+2.5,z.pos.z),`+${Math.round(a)}`,"heal",{drift:8}),zt.heal(),ie.spawnShockwave(new R(z.pos.x,z.pos.y+.05,z.pos.z),1.8,"#a8edc3",.55,.35,.13),ie.streaks(new R(z.pos.x,z.pos.y+1.1,z.pos.z),new R(0,1,0),10,{colors:["#a9ffd0","#ffe3a0","#ffffff"],speed:[1.8,4.2],life:[.42,.8],spread:.5,stretch:.025,gravity:-2.5,drag:.8}),ie.burst(new R(z.pos.x,z.pos.y+1.3,z.pos.z),{count:22,colors:["#b8ffd2","#ffd785","#88efd6"],speed:[.8,2.8],up:3.4,size:[.07,.2],life:[.45,.95],gravity:-.8,spread:.55})},onNotice:a=>{J.toast(a,"","ember",1700)}},nx={onEngage:()=>{Je=!1,J.setLockVisible(!1),J.bossBanner("王庭之主 · 苍岭的灾厄","烬角兽","THE EMBERHORN AWAKENS","default"),J.toast("大型魔物出现","烬角兽 · 苍岭霸主","ember",3400),zt.setScene("battle"),Y.shake=Math.max(Y.shake,.8)},onDisengage:()=>{Je=!1,J.setLockVisible(!1),J.setHuntMarker(!1),zt.setScene("explore"),J.toast("烬角兽退回了王庭深处","它会在你再次靠近时苏醒","gold",2800)},onPhase:a=>{a===2?(J.bossBanner("熔核觉醒 · 第二阶段","狂怒苏醒","它的熔核开始过载，攻击将更加凶猛","ember"),J.toast("烬角兽进入狂怒","注意地面的余烬爆裂","ember",3200)):(J.bossBanner("熔核过载 · 最终阶段","毁灭降临","在它失衡的间隙，倾尽一切","ember"),J.toast("最终阶段 · 熔核过载","冲撞更快，吐息更久","ember",3200)),J.flashScreen(),sn=Math.max(sn,.12),Y.shake=Math.max(Y.shake,.9)},onHornBreak:()=>{ze.hornBreaks=Math.min(2,ze.hornBreaks+2),J.bossBanner("部位破坏","烬角崩裂","失衡 · 抓住机会倾泻伤害","ember"),J.toast("部位破坏 · 烬角崩裂","烬角兽失衡，攻击头部将不再削减烬角","ember",3200),zt.hornBreak(),J.flashScreen(),sn=Math.max(sn,.16),Y.shake=Math.max(Y.shake,.65)},onStagger:()=>{J.toast("烬角兽失衡了","输出窗口 · 约 1.5 秒","gold",2200)},onDeathStart:()=>{Je=!1,J.setLockVisible(!1),sn=Math.max(sn,.4),Y.shake=Math.max(Y.shake,1),J.bossBanner("HUNT COMPLETE","王庭的灾厄","烬角兽倒下了","ember")},onDeath:()=>H1(),onHitPlayer:(a,t,e,n)=>{g0||z.applyDamage(a,t,e,n)},onShake:a=>{Y.shake=Math.max(Y.shake,a)},onBossHit:a=>q1(a)};function Gl(){const a=z.pos.x,t=z.pos.z;let e=0;const n=kt.campfire?.pos;n&&(e=Gt(1-Math.max(0,Math.hypot(a-n.x,t-n.z)-2.5)/14));let i=kt.isWaterAt(a,t)?1:0;if(i<.99)for(let o=0;o<8;o++){const l=o*Math.PI/4+.3;for(const c of[3,6,9,12])kt.isWaterAt(a+Math.cos(l)*c,t+Math.sin(l)*c)&&(i=Math.max(i,Gt(1.15-c/14)))}const s=Math.hypot(a-kt.arena.x,t-kt.arena.z),r=Gt(kt.arenaHeat)*Gt(1.25-s/36);zt.setEnvironment(e,i,r)}function ix(a){hn+=a,zl(),z.update(a,Oe,E0()),X.update(a,Oe,z),ie.update(a,Oe,bt,z.pos),ie.updateAmbient(a,Oe,kt,z.pos,!0),kt.update(a,Oe,z.pos,bt.position),Gl(),zt.update(Oe),(vt.wasPressed("Enter")||vt.wasPressed("NumpadEnter"))&&(Wn||lr())}function sx(a){hn+=a,z.update(a,Oe,E0()),X.update(a,Oe,z),ie.update(a,Oe,bt,z.pos),ie.updateAmbient(a,Oe,kt,z.pos,!0),y0(a,Oe,!1);const t=n1(Gt(hn/Math.max(.2,or-.22)));bt.position.lerpVectors(Ni,Y.pos,t),_n.lerpVectors(Nl,Y.look,t),bt.lookAt(_n),bt.fov=Bt(Fl,Y.fov,t),bt.updateProjectionMatrix(),qe.getDrawingBufferSize(Pn),ie.resize(Pn.y,bt.fov),kt.update(a,Oe,z.pos,bt.position),Gl(),zt.update(Oe),!rl&&hn>.42&&(rl=!0,rr==="start"?J.areaBanner("雾隐营地","HUNTERS’ REST","第一章 · 烬角王庭"):J.areaBanner("王庭石门","THE EMBERHORN GATE","狩猎 · 再启")),hn>=or&&w0()}function ax(a,t){const e=Nt==="playing",n=z.state!=="dead"&&z.state!=="victory",i=X.state!=="dead",s=e&&X.state==="intro"&&X.introTime<1.45;Nn=e&&n&&i&&!s,e&&n&&i&&(ze.time+=t),Nn&&(Z1(a),vt.consume("Tab")&&b0());const r=$1(Nn);z.update(a,Oe,r),e&&K1(),X.update(a,Oe,z),X.pushPlayer(z),document.body.classList.toggle("boss-intro",X.state==="intro"),z.state!=="dead"&&z.root.position.set(z.pos.x,z.pos.y,z.pos.z),e&&Y1(a),Nt==="playing"&&X.state==="dead"?(Tn.copy(z.pos).lerp(X.pos,.55),Tn.y=z.pos.y+2.6,Ga(a,Tn,12.6,5.2,.07)):Nt==="playing"&&z.state==="dead"?(Tn.copy(z.pos),Tn.y=z.pos.y+1.4,Ga(a,Tn,10.5,4.6,.025)):Nt==="victory"?(Tn.copy(z.pos).lerp(X.pos,.5),Tn.y=z.pos.y+2.7,Ga(a,Tn,12.8,5.3,.062,52)):Nt==="defeat"?(Tn.copy(z.pos),Tn.y=z.pos.y+1.5,Ga(a,Tn,10.5,4.8,.022,52)):y0(a,Oe,Nn),ie.update(a,Oe,bt,z.pos),ie.updateAmbient(a,Oe,kt,z.pos,e&&i),kt.update(a,Oe,z.pos,bt.position),Gl(),zt.update(Oe),e&&(Q1(),tx(Nn),z.state==="dead"?(ea+=t,ea>=1.25&&V1()):i&&(ge.quality==="auto"&&vs==="high"&&(ar+=t,ar>4.5&&(sr<38?ki+=t:ki=Math.max(0,ki-t*.5),ki>3&&(dr=!0,ki=0,fr(),J.toast("已切换至流畅画质","自动优先保证狩猎操作流畅","gold",2600)))),zt.setScene(X.state==="intro"||X.engaged?"battle":"explore"))),J.updateNumbers(t,bt,window.innerWidth,window.innerHeight)}function qs(){sa&&ii.render()}function A0(a){requestAnimationFrame(A0);const t=Math.min(.05,Math.max(.001,(a-sl)/1e3));if(sl=a,io++,Oa+=t,Oa>=.5&&(bh=io/Oa,sr=sr*.55+bh*.45,io=0,Oa=0),!sa)return;if(al){vt.endFrame(),qs();return}if(Nt==="paused"){vt.endFrame();return}if(Nt==="transition"){vt.endFrame(),qs();return}if(Oe+=t,Nt==="title"){ix(t),vt.endFrame(),qs();return}if(Nt==="cinematic"){sx(t),vt.endFrame(),qs();return}let e=t;sn>0&&(sn=Math.max(0,sn-t),e*=.12),ax(e,t),vt.endFrame(),qs()}function rx(){Le("btn-start").addEventListener("click",()=>lr()),Le("btn-guide").addEventListener("click",()=>Rh("title")),Le("btn-sound").addEventListener("click",()=>{G1()}),Le("btn-resume").addEventListener("click",()=>Ah()),Le("btn-guide-pause").addEventListener("click",()=>Rh("paused")),Le("btn-restart").addEventListener("click",()=>Ha()),Le("btn-title").addEventListener("click",()=>ao()),Le("btn-guide-close").addEventListener("click",()=>Ch()),Le("btn-again").addEventListener("click",()=>Ha()),Le("btn-retry").addEventListener("click",()=>Ha()),Le("btn-victory-title").addEventListener("click",()=>ao()),Le("btn-defeat-title").addEventListener("click",()=>ao());const a=()=>{ge.sensitivity=Number(Le("sens-range").value),ge.music=Number(Le("music-range").value),ge.sfx=Number(Le("sfx-range").value),zt.setVolumes(ge.music,ge.sfx),zt.setMuted(ge.muted),J.syncSettings(ge),ir()};for(const t of["sens-range","music-range","sfx-range"])Le(t).addEventListener("input",a);for(const t of J.qualityEls)t.addEventListener("click",()=>{const e=t.dataset.quality;e!=="auto"&&e!=="high"&&e!=="performance"||(ge.quality=e,dr=!1,fr(),ir(),J.syncSettings(ge),zt.uiToggle(),J.toast("画质已更新",e==="high"?"电影画质 · 泛光与高分辨率阴影":e==="performance"?"流畅优先 · 降低渲染分辨率":"自动 · 帧率不足时自动优化","gold",2200))});window.addEventListener("keydown",t=>{const e=t.target;if(e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT")||t.repeat)return;const n=t.code;if(Wn!==null){(n==="Escape"||n==="KeyP"||n==="Enter")&&(t.preventDefault(),Ch());return}if(Nt==="playing"){(n==="Escape"||n==="KeyP")&&(t.preventDefault(),cl());return}if(Nt==="paused"){if(n==="Escape"&&performance.now()<x0)return;(n==="Escape"||n==="KeyP"||n==="Enter")&&(t.preventDefault(),Ah());return}if(Nt==="title"){(n==="Enter"||n==="NumpadEnter")&&(t.preventDefault(),lr());return}(Nt==="victory"||Nt==="defeat")&&(n==="Enter"||n==="KeyR")&&(t.preventDefault(),Ha())}),Ul.addEventListener("click",()=>{Nt==="playing"&&!oi&&!vt.pointerLocked&&(zt.init(),vt.requestLock())}),document.addEventListener("visibilitychange",()=>{document.hidden&&Nt==="playing"&&cl()}),window.addEventListener("blur",()=>{Nt==="playing"&&vt.pointerLocked&&vt.exitLock()})}function ox(){if(!oi)return;document.body.classList.add("touch-device");const a=Le("joystick-zone"),t=Le("joystick-knob"),e=l=>{const c=a.getBoundingClientRect(),u=c.left+c.width/2,h=c.top+c.height/2;let f=l.clientX-u,d=l.clientY-h;const g=c.width*.34,x=Math.hypot(f,d);x>g&&(f=f/x*g,d=d/x*g),t.style.transform=`translate(calc(-50% + ${f}px), calc(-50% + ${d}px))`,pn.x=f/g,pn.z=-d/g,pn.active=!0},n=l=>{pn.pointerId!==-1&&l.pointerId!==pn.pointerId||(pn.x=0,pn.z=0,pn.active=!1,pn.pointerId=-1,t.style.transform="translate(-50%, -50%)")};a.addEventListener("pointerdown",l=>{l.preventDefault(),pn.pointerId=l.pointerId;try{a.setPointerCapture(l.pointerId)}catch{}e(l)}),a.addEventListener("pointermove",l=>{pn.active&&l.pointerId===pn.pointerId&&e(l)}),a.addEventListener("pointerup",n),a.addEventListener("pointercancel",n),a.addEventListener("lostpointercapture",n);const i=(l,c)=>{const u=Le(l);u.addEventListener("pointerdown",h=>{h.preventDefault(),h.stopPropagation();try{u.setPointerCapture(h.pointerId)}catch{}vt.triggerVirtual(c)})};i("tbtn-light","KeyJ"),i("tbtn-dodge","Space"),i("tbtn-potion","KeyE"),i("tbtn-lock","Tab");const s=Le("tbtn-heavy"),r=l=>{l.preventDefault(),l.stopPropagation();try{s.setPointerCapture(l.pointerId)}catch{}vt.setVirtual("KeyK",!0)},o=l=>{l.preventDefault(),vt.setVirtual("KeyK",!1)};s.addEventListener("pointerdown",r),s.addEventListener("pointerup",o),s.addEventListener("pointercancel",o),s.addEventListener("lostpointercapture",o)}async function lx(){try{Ba(.01,"点燃引擎"),z1(),await so(),zt=new C1,zt.setVolumes(ge.music,ge.sfx),zt.setMuted(ge.muted),await Promise.race([document.fonts.ready,Eh(1200)]),kt=new u1(ni),await kt.build(async(a,t)=>{Ba(a,t),await so()}),ie=new m1(ni),z=new S1(ni,kt,ie,zt,ex),X=new T1(ni,kt,ie,zt,nx),J=new P1(kt),vt=new L1(Ul),J.syncSettings(ge),J.setTitleRecord(kn),sa=!0,fr(),await so(),ll(!1),rx(),ox(),vt.onPointerLockLost=()=>{Nt==="playing"&&cl()},zl(0),Ba(1,"准备就绪"),await Eh(260),J.showLoading(!1),S0(),sl=performance.now(),cx(),requestAnimationFrame(A0)}catch(a){console.error("[VoxelHunt] boot failed",a);const t=document.getElementById("loading-label");t&&(t.textContent="载入失败 · 请刷新页面，并确认浏览器已启用 WebGL 2"),Ba(.14,"载入失败 · 请刷新页面，并确认浏览器已启用 WebGL 2")}}function cx(){const a={version:"1.0.0",get mode(){return Nt},state(){const t=X.attack;return{mode:Nt,modeTime:hn,quality:vs,fps:Math.round(sr),area:na,lockOn:Je,pointerLocked:vt.pointerLocked,hitstop:sn,player:{hp:z.hp,maxHp:z.maxHp,stamina:z.stamina,state:z.state,potions:z.potions,x:z.pos.x,y:z.pos.y,z:z.pos.z,yaw:z.facingYaw},boss:{state:X.state,hp:X.hp,maxHp:X.maxHp,hornHp:X.hornHp,phase:X.phase,engaged:X.engaged,introTime:X.introTime,deadTime:X.deadTime,attack:X.attackKind,x:X.pos.x,z:X.pos.z},attackDetail:t?{kind:t.kind,t:Math.round(t.t*100)/100,windup:t.windup,active:t.active,recovery:t.recovery,hitDone:t.hitDone}:null,cam:{yaw:Y.yaw,pitch:Y.pitch,dist:Y.dist},stats:{...ze},camPos:[Math.round(bt.position.x*10)/10,Math.round(bt.position.y*10)/10,Math.round(bt.position.z*10)/10],camClear:(()=>{let e={name:"",dist:999};for(const i of kt.colliders){const s=Math.hypot(bt.position.x-i.x,bt.position.z-i.z)-i.r;s<e.dist&&(e={name:"collider",dist:Math.round(s*10)/10})}const n=Math.hypot(bt.position.x-X.pos.x,bt.position.z-X.pos.z);return{nearestCollider:e,bossDist:Math.round(n*10)/10,playerDist:Math.round(bt.position.distanceTo(z.pos)*10)/10}})(),instances:kt.instanceCount,trees:kt.treeCount,grass:kt.grassCount,save:{...kn}}},start(){Nt==="title"&&(zt.init(),lr())},skipCinematic(){return Nt==="cinematic"?(w0(),!0):Nt==="playing"&&X.state==="intro"?(X.introTime=2.2,!0):!1},gotoBoss(){if(Nt!=="playing")return!1;Je=!1,Gi=[],X.resetHunt(),Ol();const t=kt.gate,e=t.x-t.dirX*6,n=t.z-t.dirZ*6;return z.pos.set(e,kt.getHeight(e,n),n),z.facingYaw=Math.atan2(t.dirX,t.dirZ),Y.yaw=Math.atan2(-t.dirX,-t.dirZ),Y.pitch=.2,Y.dist=9.5,Ys(),!0},moveTo(t,e){if(!["playing","title"].includes(Nt))return!1;const n=kt.getHeight(t,e);return z.pos.set(t,n,e),z.root.position.copy(z.pos),Ys(),!0},damageBoss(t){if(!X.canBeHit())return null;const e=new R(X.pos.x+Math.sin(X.facingYaw)*3,X.pos.y+2,X.pos.z+Math.cos(X.facingYaw)*3);return X.takeDamage(t,e,{heavy:!1,charged:!1})},defeatBoss(){if(Nt!=="playing"||!X.canBeHit())return!1;const t=new R(X.pos.x+Math.sin(X.facingYaw)*3,X.pos.y+2,X.pos.z+Math.cos(X.facingYaw)*3);return X.takeDamage(X.hp+80,t,{heavy:!0,charged:!0}),!0},hurtPlayer(t){return Nt!=="playing"?!1:z.applyDamage(t,z.pos.x+1,z.pos.z,0)},setGod(t){g0=t},freeze(t=!0){return al=t,al},toggleLock(){Nt==="playing"&&b0()},hidePickups(t=!0){for(const e of kt.pickups)e.group.visible=!t},_dbg(){return{scene:ni,camera:bt,renderer:qe,composer:ii,bloomPass:Ts,boss:X,player:z,effects:ie,world:kt,audio:zt}},audioState(){return{ready:zt.ready,scene:zt.getScene(),muted:ge.muted,music:ge.music,sfx:ge.sfx}},inspect(t=Y.yaw,e=4.4,n=.1,i=0){return Nt!=="playing"?!1:(Je=!1,Y.yaw=t,Y.pitch=n,Y.dist=e,Y.lockManual=0,z.facingYaw=t+Math.PI+i,z.root.rotation.y=z.facingYaw,Ys(),!0)},setBloom(t){Ts.enabled=t},setQuality(t){ge.quality=t,dr=!1,fr(),ir(),J.syncSettings(ge)},setHud(t){J.setHudVisible(t)},setBossPhase(t){Nt==="playing"&&X.state!=="dead"&&(X.hp=t===3?Math.max(1,X.maxHp*.2):Math.max(1,X.maxHp*.5),X.phase=t)},pick(t,e){const n=new sd;return n.setFromCamera(new It(t/window.innerWidth*2-1,-(e/window.innerHeight)*2+1),bt),n.intersectObjects(ni.children,!0).slice(0,6).map(s=>{const r=s.object,o=Array.isArray(r.material)?r.material:[r.material];return{name:s.object.name,parent:s.object.parent?.name,type:s.object.type,dist:Math.round(s.distance*10)/10,mat:o.map(l=>`${l?.name||l?.type}`).join(","),instance:s.instanceId??null,point:[Math.round(s.point.x*10)/10,Math.round(s.point.y*10)/10,Math.round(s.point.z*10)/10]}})},skipToGate(){if(Nt!=="playing")return!1;const t=kt.gate,e=t.x-t.dirX*9,n=t.z-t.dirZ*9;return z.pos.set(e,kt.getHeight(e,n),n),z.facingYaw=Math.atan2(t.dirX,t.dirZ),Y.yaw=Math.atan2(-t.dirX,-t.dirZ),Y.pitch=.2,Y.dist=9.5,Ys(),!0},startAtBossForTest(){return Nt!=="playing"?!1:(this.gotoBoss(),!0)}};window.__voxelHunt=a}lx();
