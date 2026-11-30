import{A as e,B as t,C as n,D as r,E as i,F as a,I as o,L as s,M as c,N as l,O as u,P as d,R as f,S as p,T as m,V as h,_ as g,a as _,b as v,c as y,d as b,f as x,g as S,h as C,i as w,j as T,k as E,l as D,m as O,n as k,o as A,p as j,r as M,s as N,t as P,u as F,v as I,w as L,x as R,y as ee,z as te}from"./index-CRwccPGd.js";var z={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ne={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},B=1e3,V=1001,H=1002,re=1003,ie=1004,ae=1005,oe=1006,se=1007,ce=1008,le=1009,ue=1010,de=1011,fe=1012,pe=1013,me=1014,he=1015,ge=1016,_e=1017,ve=1018,ye=1020,be=35902,xe=35899,Se=1021,Ce=1022,U=1023,we=1026,Te=1027,Ee=1028,De=1029,W=1030,Oe=1031,G=1033,ke=33776,Ae=33777,je=33778,Me=33779,Ne=35840,Pe=35841,K=35842,Fe=35843,Ie=36196,Le=37492,Re=37496,ze=37488,Be=37489,q=37490,Ve=37491,J=37808,He=37809,Ue=37810,We=37811,Ge=37812,Ke=37813,qe=37814,Je=37815,Ye=37816,Xe=37817,Ze=37818,Qe=37819,$e=37820,et=37821,tt=36492,nt=36494,rt=36495,it=36283,at=36284,ot=36285,st=36286,ct=2300,lt=2301,ut=2302,dt=2303,ft=2400,pt=2401,mt=2402,ht=3200,gt=`srgb`,_t=`srgb-linear`,vt=`linear`,yt=`srgb`,bt=7680,xt=35044,St=35048,Ct=2e3;function wt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Tt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Et(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Dt(){let e=Et(`canvas`);return e.style.display=`block`,e}var Ot={};function kt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function At(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function jt(...e){e=At(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Mt(...e){e=At(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Nt(...e){let t=e.join(` `);t in Ot||(Ot[t]=!0,jt(...e))}function Pt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Ft={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},It=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Lt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Rt=1234567,zt=Math.PI/180,Bt=180/Math.PI;function Vt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Lt[e&255]+Lt[e>>8&255]+Lt[e>>16&255]+Lt[e>>24&255]+`-`+Lt[t&255]+Lt[t>>8&255]+`-`+Lt[t>>16&15|64]+Lt[t>>24&255]+`-`+Lt[n&63|128]+Lt[n>>8&255]+`-`+Lt[n>>16&255]+Lt[n>>24&255]+Lt[r&255]+Lt[r>>8&255]+Lt[r>>16&255]+Lt[r>>24&255]).toLowerCase()}function Ht(e,t,n){return Math.max(t,Math.min(n,e))}function Ut(e,t){return(e%t+t)%t}function Wt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Gt(e,t,n){return e===t?0:(n-e)/(t-e)}function Kt(e,t,n){return(1-n)*e+n*t}function qt(e,t,n,r){return Kt(e,t,1-Math.exp(-n*r))}function Jt(e,t=1){return t-Math.abs(Ut(e,t*2)-t)}function Yt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Xt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Zt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Qt(e,t){return e+Math.random()*(t-e)}function $t(e){return e*(.5-Math.random())}function en(e){e!==void 0&&(Rt=e);let t=Rt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tn(e){return e*zt}function nn(e){return e*Bt}function rn(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function an(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function on(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function sn(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:jt(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function cn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ln(e,t){if(t.constructor===Float32Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function un(e,t){if(t.constructor===Float32Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var dn={DEG2RAD:zt,RAD2DEG:Bt,generateUUID:Vt,clamp:Ht,euclideanModulo:Ut,mapLinear:Wt,inverseLerp:Gt,lerp:Kt,damp:qt,pingpong:Jt,smoothstep:Yt,smootherstep:Xt,randInt:Zt,randFloat:Qt,randFloatSpread:$t,seededRandom:en,degToRad:tn,radToDeg:nn,isPowerOfTwo:rn,ceilPowerOfTwo:an,floorPowerOfTwo:on,setQuaternionFromProperEuler:sn,normalize:un,denormalize:ln},Y=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ht(this.x,e.x,t.x),this.y=Ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ht(this.x,e,t),this.y=Ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:jt(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ht(this.x,e.x,t.x),this.y=Ht(this.y,e.y,t.y),this.z=Ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ht(this.x,e,t),this.y=Ht(this.y,e,t),this.z=Ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pn.copy(this).projectOnVector(e),this.sub(pn)}reflect(e){return this.sub(pn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pn=new X,mn=new fn,hn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Nt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(gn.makeScale(e,t)),this}rotate(e){return Nt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(gn.makeRotation(-e)),this}translate(e,t){return Nt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(gn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gn=new hn,_n=new hn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vn=new hn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yn(){let e={enabled:!0,workingColorSpace:_t,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?vt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[_t]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:t,whitePoint:r,transfer:yt,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),e}var bn=yn();function xn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Sn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Cn,wn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cn===void 0&&(Cn=Et(`canvas`)),Cn.width=e.width,Cn.height=e.height;let t=Cn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Cn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Et(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xn(t[e]/255)*255):t[e]=xn(t[e]);return{data:t,width:e.width,height:e.height}}return jt(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Tn=0,En=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=Vt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Dn(r[t].image)):e.push(Dn(r[t]))}else e=Dn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Dn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(jt(`Texture: Unable to serialize Texture.`),{})}var On=0,kn=new X,An=class e extends It{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=V,i=V,a=oe,o=ce,s=U,c=le,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:On++}),this.uuid=Vt(),this.name=``,this.source=new En(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new Y(0,0),this.repeat=new Y(1,1),this.center=new Y(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new hn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kn).x}get height(){return this.source.getSize(kn).y}get depth(){return this.source.getSize(kn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){jt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?jt(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case B:e.x-=Math.floor(e.x);break;case V:e.x=e.x<0?0:1;break;case H:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case B:e.y-=Math.floor(e.y);break;case V:e.y=e.y<0?0:1;break;case H:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null,An.DEFAULT_MAPPING=300,An.DEFAULT_ANISOTROPY=1;var jn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ht(this.x,e.x,t.x),this.y=Ht(this.y,e.y,t.y),this.z=Ht(this.z,e.z,t.z),this.w=Ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ht(this.x,e,t),this.y=Ht(this.y,e,t),this.z=Ht(this.z,e,t),this.w=Ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mn=class extends It{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new jn(0,0,e,t),this.scissorTest=!1,this.viewport=new jn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new An({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:oe,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new En(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Nn=class extends Mn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Pn=class extends An{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=re,this.minFilter=re,this.wrapR=V,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Fn=class extends An{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=re,this.minFilter=re,this.wrapR=V,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},In=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ln.setFromMatrixColumn(e,0).length(),i=1/Ln.setFromMatrixColumn(e,1).length(),a=1/Ln.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zn,e,Bn)}lookAt(e,t,n){let r=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Vn.crossVectors(n,Un),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Vn.crossVectors(n,Un)),Vn.normalize(),Hn.crossVectors(Un,Vn),r[0]=Vn.x,r[4]=Hn.x,r[8]=Un.x,r[1]=Vn.y,r[5]=Hn.y,r[9]=Un.y,r[2]=Vn.z,r[6]=Hn.z,r[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Ln.set(r[0],r[1],r[2]).length(),o=Ln.set(r[4],r[5],r[6]).length(),s=Ln.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Rn.copy(this);let c=1/a,l=1/o,u=1/s;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=l,Rn.elements[5]*=l,Rn.elements[6]*=l,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,t.setFromRotationMatrix(Rn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ct,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ct,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ln=new X,Rn=new In,zn=new X(0,0,0),Bn=new X(1,1,1),Vn=new X,Hn=new X,Un=new X,Wn=new In,Gn=new fn,Kn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Ht(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Ht(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:jt(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gn.setFromEuler(this),this.setFromQuaternion(Gn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER=`XYZ`;var qn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Jn=0,Yn=new X,Xn=new fn,Zn=new In,Qn=new X,$n=new X,er=new X,tr=new fn,nr=new X(1,0,0),rr=new X(0,1,0),ir=new X(0,0,1),ar={type:`added`},or={type:`removed`},sr={type:`childadded`,child:null},cr={type:`childremoved`,child:null},lr=class e extends It{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jn++}),this.uuid=Vt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new X,n=new Kn,r=new fn,i=new X(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new In},normalMatrix:{value:new hn}}),this.matrix=new In,this.matrixWorld=new In,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xn.setFromAxisAngle(e,t),this.quaternion.multiply(Xn),this}rotateOnWorldAxis(e,t){return Xn.setFromAxisAngle(e,t),this.quaternion.premultiply(Xn),this}rotateX(e){return this.rotateOnAxis(nr,e)}rotateY(e){return this.rotateOnAxis(rr,e)}rotateZ(e){return this.rotateOnAxis(ir,e)}translateOnAxis(e,t){return Yn.copy(e).applyQuaternion(this.quaternion),this.position.add(Yn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nr,e)}translateY(e){return this.translateOnAxis(rr,e)}translateZ(e){return this.translateOnAxis(ir,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qn.copy(e):Qn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),$n.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt($n,Qn,this.up):Zn.lookAt(Qn,$n,this.up),this.quaternion.setFromRotationMatrix(Zn),r&&(Zn.extractRotation(r.matrixWorld),Xn.setFromRotationMatrix(Zn),this.quaternion.premultiply(Xn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(Mt(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ar),sr.child=e,this.dispatchEvent(sr),sr.child=null):Mt(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(or),cr.child=e,this.dispatchEvent(cr),cr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ar),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($n,e,er),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($n,tr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};lr.DEFAULT_UP=new X(0,1,0),lr.DEFAULT_MATRIX_AUTO_UPDATE=!0,lr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Z=class extends lr{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ur={type:`move`},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Z,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Z,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Z,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ur)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Z;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fr={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},pr={h:0,s:0,l:0},mr={h:0,s:0,l:0};function hr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var gr=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=bn.workingColorSpace){return this.r=e,this.g=t,this.b=n,bn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=bn.workingColorSpace){if(e=Ut(e,1),t=Ht(t,0,1),n=Ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=hr(i,r,e+1/3),this.g=hr(i,r,e),this.b=hr(i,r,e-1/3)}return bn.colorSpaceToWorking(this,r),this}setStyle(e,t=gt){function n(t){t!==void 0&&parseFloat(t)<1&&jt(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:jt(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);jt(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=fr[e.toLowerCase()];return n===void 0?jt(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}copyLinearToSRGB(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return bn.workingToColorSpace(_r.copy(this),e),Math.round(Ht(_r.r*255,0,255))*65536+Math.round(Ht(_r.g*255,0,255))*256+Math.round(Ht(_r.b*255,0,255))}getHexString(e=gt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bn.workingColorSpace){bn.workingToColorSpace(_r.copy(this),t);let n=_r.r,r=_r.g,i=_r.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=bn.workingColorSpace){return bn.workingToColorSpace(_r.copy(this),t),e.r=_r.r,e.g=_r.g,e.b=_r.b,e}getStyle(e=gt){bn.workingToColorSpace(_r.copy(this),e);let t=_r.r,n=_r.g,r=_r.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(pr),this.setHSL(pr.h+e,pr.s+t,pr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pr),e.getHSL(mr);let n=Kt(pr.h,mr.h,t),r=Kt(pr.s,mr.s,t),i=Kt(pr.l,mr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_r=new gr;gr.NAMES=fr;var vr=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new gr(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yr=class extends lr{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},br=new X,xr=new X,Sr=new X,Cr=new X,wr=new X,Tr=new X,Er=new X,Dr=new X,Or=new X,kr=new X,Ar=new jn,jr=new jn,Mr=new jn,Nr=class e{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),br.subVectors(e,t),r.cross(br);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){br.subVectors(r,t),xr.subVectors(n,t),Sr.subVectors(e,t);let a=br.dot(br),o=br.dot(xr),s=br.dot(Sr),c=xr.dot(xr),l=xr.dot(Sr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Cr)!==null&&Cr.x>=0&&Cr.y>=0&&Cr.x+Cr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Cr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Cr.x),s.addScaledVector(a,Cr.y),s.addScaledVector(o,Cr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Ar.setScalar(0),jr.setScalar(0),Mr.setScalar(0),Ar.fromBufferAttribute(e,t),jr.fromBufferAttribute(e,n),Mr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ar,i.x),a.addScaledVector(jr,i.y),a.addScaledVector(Mr,i.z),a}static isFrontFacing(e,t,n,r){return br.subVectors(n,t),xr.subVectors(e,t),br.cross(xr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return br.subVectors(this.c,this.b),xr.subVectors(this.a,this.b),br.cross(xr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;wr.subVectors(r,n),Tr.subVectors(i,n),Dr.subVectors(e,n);let s=wr.dot(Dr),c=Tr.dot(Dr);if(s<=0&&c<=0)return t.copy(n);Or.subVectors(e,r);let l=wr.dot(Or),u=Tr.dot(Or);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(wr,a);kr.subVectors(e,i);let f=wr.dot(kr),p=Tr.dot(kr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Tr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Er.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Er,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(wr,a).addScaledVector(Tr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pr=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ir.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ir.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ir.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ir):Ir.fromBufferAttribute(r,t),Ir.applyMatrix4(e.matrixWorld),this.expandByPoint(Ir);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Lr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Lr.copy(e.boundingBox)),Lr.applyMatrix4(e.matrixWorld),this.union(Lr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ir),Ir.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wr),Gr.subVectors(this.max,Wr),Rr.subVectors(e.a,Wr),zr.subVectors(e.b,Wr),Br.subVectors(e.c,Wr),Vr.subVectors(zr,Rr),Hr.subVectors(Br,zr),Ur.subVectors(Rr,Br);let t=[0,-Vr.z,Vr.y,0,-Hr.z,Hr.y,0,-Ur.z,Ur.y,Vr.z,0,-Vr.x,Hr.z,0,-Hr.x,Ur.z,0,-Ur.x,-Vr.y,Vr.x,0,-Hr.y,Hr.x,0,-Ur.y,Ur.x,0];return!Jr(t,Rr,zr,Br,Gr)||(t=[1,0,0,0,1,0,0,0,1],!Jr(t,Rr,zr,Br,Gr))?!1:(Kr.crossVectors(Vr,Hr),t=[Kr.x,Kr.y,Kr.z],Jr(t,Rr,zr,Br,Gr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ir).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ir).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fr=[new X,new X,new X,new X,new X,new X,new X,new X],Ir=new X,Lr=new Pr,Rr=new X,zr=new X,Br=new X,Vr=new X,Hr=new X,Ur=new X,Wr=new X,Gr=new X,Kr=new X,qr=new X;function Jr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){qr.fromArray(e,a);let o=i.x*Math.abs(qr.x)+i.y*Math.abs(qr.y)+i.z*Math.abs(qr.z),s=t.dot(qr),c=n.dot(qr),l=r.dot(qr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Yr=new X,Xr=new Y,Zr=0,Qr=class extends It{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=xt,this.updateRanges=[],this.gpuType=he,this.version=0,this._normalizationScale=e===void 0?void 0:cn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix3(e),this.setXY(t,Xr.x,Xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yr.fromBufferAttribute(this,t),Yr.applyMatrix3(e),this.setXYZ(t,Yr.x,Yr.y,Yr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yr.fromBufferAttribute(this,t),Yr.applyMatrix4(e),this.setXYZ(t,Yr.x,Yr.y,Yr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yr.fromBufferAttribute(this,t),Yr.applyNormalMatrix(e),this.setXYZ(t,Yr.x,Yr.y,Yr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yr.fromBufferAttribute(this,t),Yr.transformDirection(e),this.setXYZ(t,Yr.x,Yr.y,Yr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.array):Math.round(e*t)}},$r=class extends Qr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ei=class extends Qr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Q=class extends Qr{constructor(e,t,n){super(new Float32Array(e),t,n)}},ti=new Pr,ni=new X,ri=new X,ii=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ti.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ni.subVectors(e,this.center);let t=ni.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ni,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ri.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ni.copy(e.center).add(ri)),this.expandByPoint(ni.copy(e.center).sub(ri))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ai=0,oi=new In,si=new lr,ci=new X,li=new Pr,ui=new Pr,di=new X,fi=class e extends It{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ai++}),this.uuid=Vt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(wt(e)?ei:$r)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new hn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,n){return oi.makeTranslation(e,t,n),this.applyMatrix4(oi),this}scale(e,t,n){return oi.makeScale(e,t,n),this.applyMatrix4(oi),this}lookAt(e){return si.lookAt(e),si.updateMatrix(),this.applyMatrix4(si.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ci).negate(),this.translate(ci.x,ci.y,ci.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Q(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&jt(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Mt(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];li.setFromBufferAttribute(n),this.morphTargetsRelative?(di.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(di),di.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(di)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Mt(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Mt(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new X,1/0);else if(e){let n=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ui.setFromBufferAttribute(n),this.morphTargetsRelative?(di.addVectors(li.min,ui.min),li.expandByPoint(di),di.addVectors(li.max,ui.max),li.expandByPoint(di)):(li.expandByPoint(ui.min),li.expandByPoint(ui.max))}li.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)di.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(di));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)di.fromBufferAttribute(a,t),o&&(ci.fromBufferAttribute(e,t),di.add(ci)),r=Math.max(r,n.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Mt(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Mt(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Qr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new X,s[e]=new X;let l=new X,u=new X,d=new X,f=new Y,p=new Y,m=new Y,h=new X,g=new X;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new X,b=new X,x=new X,S=new X;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Qr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new X,i=new X,a=new X,o=new X,s=new X,c=new X,l=new X,u=new X;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)di.fromBufferAttribute(e,t),di.normalize(),e.setXYZ(t,di.x,di.y,di.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Qr(a,r,i)}if(this.index===null)return jt(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},pi=new X,mi=new X,hi=new hn,gi=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=pi.subVectors(n,t).cross(mi.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(pi),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hi.getNormalMatrix(e),r=this.coplanarPoint(pi).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_i=0,vi=class extends It{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_i++}),this.uuid=Vt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gr(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bt,this.stencilZFail=bt,this.stencilZPass=bt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){jt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?jt(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gr().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new gi().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new Y().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Y().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},yi=new X,bi=new X,xi=new X,Si=new X,Ci=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){bi.copy(e).add(t).multiplyScalar(.5),xi.copy(t).sub(e).normalize(),Si.copy(this.origin).sub(bi);let i=e.distanceTo(t)*.5,a=-this.direction.dot(xi),o=Si.dot(this.direction),s=-Si.dot(xi),c=Si.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(bi).addScaledVector(xi,d),f}intersectSphere(e,t){if(e.radius<0)return null;yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),r=yi.dot(yi)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,ee=O-P*A,te=k-F*A,z=j-P*N,ne=M-F*N,B=z*te-ne*ee,V=L*ne-R*z,H=ee*R-te*L;if(r){if(B<0||V<0||H<0)return null}else if((B<0||V<0||H<0)&&(B>0||V>0||H>0))return null;let re=B+V+H;if(re===0)return null;let ie=I*(B*D+V*A+H*N);return(re>0?ie<0:ie>0)?null:this.at(ie/re,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wi=class extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new gr(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ti=new In,Ei=new Ci,Di=new ii,Oi=new X,ki=new X,Ai=new X,ji=new X,Mi=new X,Ni=new X,Pi=new X,Fi=new X,Ii=class extends lr{constructor(e=new fi,t=new wi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Ni.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Mi.fromBufferAttribute(s,e),a?Ni.addScaledVector(Mi,r):Ni.addScaledVector(Mi.sub(t),r))}t.add(Ni)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Di.copy(n.boundingSphere),Di.applyMatrix4(i),Ei.copy(e.ray).recast(e.near),Di.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Di,Oi)===null||Ei.origin.distanceToSquared(Oi)>(e.far-e.near)**2)||(Ti.copy(i).invert(),Ei.copy(e.ray).applyMatrix4(Ti),(n.boundingBox===null||Ei.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ei)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ri(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ri(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ri(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ri(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Li(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Fi.copy(s),Fi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Fi);return l<n.near||l>n.far?null:{distance:l,point:Fi.clone(),object:e}}function Ri(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ki),e.getVertexPosition(c,Ai),e.getVertexPosition(l,ji);let u=Li(e,t,n,r,ki,Ai,ji,Pi);if(u){let e=new X;Nr.getBarycoord(Pi,ki,Ai,ji,e),i&&(u.uv=Nr.getInterpolatedAttribute(i,s,c,l,e,new Y)),a&&(u.uv1=Nr.getInterpolatedAttribute(a,s,c,l,e,new Y)),o&&(u.normal=Nr.getInterpolatedAttribute(o,s,c,l,e,new X),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new X,materialIndex:0};Nr.getNormal(ki,Ai,ji,t.normal),u.face=t,u.barycoord=e}return u}var zi=class extends An{constructor(e=null,t=1,n=1,r,i,a,o,s,c=re,l=re,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bi=class extends Qr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vi=new In,Hi=new In,Ui=[],Wi=new Pr,Gi=new In,Ki=new Ii,qi=new ii,Ji=class extends Ii{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Gi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vi),Wi.copy(e.boundingBox).applyMatrix4(Vi),this.boundingBox.union(Wi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vi),qi.copy(e.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(qi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ki.geometry=this.geometry,Ki.material=this.material,Ki.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qi.copy(this.boundingSphere),qi.applyMatrix4(n),e.ray.intersectsSphere(qi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Vi),Hi.multiplyMatrices(n,Vi),Ki.matrixWorld=Hi,Ki.raycast(e,Ui);for(let e=0,n=Ui.length;e<n;e++){let n=Ui[e];n.instanceId=i,n.object=this,t.push(n)}Ui.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new zi(new Float32Array(r*this.count),r,this.count,Ee,he));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yi=new ii,Xi=new Y(.5,.5),Zi=new X,Qi=class{constructor(e=new gi,t=new gi,n=new gi,r=new gi,i=new gi,a=new gi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ct,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476+Xi.distanceTo(e.center),Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Zi.x=r.normal.x>0?e.max.x:e.min.x,Zi.y=r.normal.y>0?e.max.y:e.min.y,Zi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Zi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$i=new In,ea=class e{constructor(){this.coordinateSystem=Ct,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];$i.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Qi),n[e].setFromProjectionMatrix($i,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Qi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ta=class extends An{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},na=class extends An{constructor(e,t,n=me,r,i,a,o=re,s=re,c,l=we,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new En(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ra=class extends na{constructor(e,t=me,n=301,r,i,a=re,o=re,s,c=we){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ia=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},aa=class e extends fi{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Q(c,3)),this.setAttribute(`normal`,new Q(l,3)),this.setAttribute(`uv`,new Q(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new X;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},oa=class e extends fi{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new X,l=new Y;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Q(a,3)),this.setAttribute(`normal`,new Q(o,3)),this.setAttribute(`uv`,new Q(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},sa=class e extends fi{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Q(u,3)),this.setAttribute(`normal`,new Q(d,3)),this.setAttribute(`uv`,new Q(f,2));function _(){let a=new X,_=new X,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new Y,m=new X,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ca=class e extends sa{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},la=class e extends fi{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Q(i,3)),this.setAttribute(`normal`,new Q(i.slice(),3)),this.setAttribute(`uv`,new Q(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new X,r=new X,i=new X;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new X;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new X;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new X,t=new X,n=new X,r=new X,o=new Y,s=new Y,c=new Y;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ua=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new Y:new X);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new X,r=[],i=[],a=[],o=new X,s=new In;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new X)}i[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Ht(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Ht(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},da=class extends ua{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new Y){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fa=class extends da{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function pa(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ma=new X,ha=new X,ga=new pa,_a=new pa,va=new pa,ya=class extends ua{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new X){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ha.subVectors(r[0],r[1]).add(r[0]),c=ha);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ma.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ma),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ga.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),_a.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),va.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ga.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),_a.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),va.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ga.calc(s),_a.calc(s),va.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new X().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ba(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function xa(e,t){let n=1-e;return n*n*t}function Sa(e,t){return 2*(1-e)*e*t}function Ca(e,t){return e*e*t}function wa(e,t,n,r){return xa(e,t)+Sa(e,n)+Ca(e,r)}function Ta(e,t){let n=1-e;return n*n*n*t}function Ea(e,t){let n=1-e;return 3*n*n*e*t}function Da(e,t){return 3*(1-e)*e*e*t}function Oa(e,t){return e*e*e*t}function ka(e,t,n,r,i){return Ta(e,t)+Ea(e,n)+Da(e,r)+Oa(e,i)}var Aa=class extends ua{constructor(e=new Y,t=new Y,n=new Y,r=new Y){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Y){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ka(e,r.x,i.x,a.x,o.x),ka(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ja=class extends ua{constructor(e=new X,t=new X,n=new X,r=new X){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new X){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ka(e,r.x,i.x,a.x,o.x),ka(e,r.y,i.y,a.y,o.y),ka(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ma=class extends ua{constructor(e=new Y,t=new Y){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new Y){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends ua{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new X){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends ua{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(wa(e,r.x,i.x,a.x),wa(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends ua{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(wa(e,r.x,i.x,a.x),wa(e,r.y,i.y,a.y),wa(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends ua{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new Y){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ba(o,s.x,c.x,l.x,u.x),ba(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Y().fromArray(n))}return this}},La=Object.freeze({__proto__:null,ArcCurve:fa,CatmullRomCurve3:ya,CubicBezierCurve:Aa,CubicBezierCurve3:ja,EllipseCurve:da,LineCurve:Ma,LineCurve3:Na,QuadraticBezierCurve:Pa,QuadraticBezierCurve3:Fa,SplineCurve:Ia}),Ra=class extends ua{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new La[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new La[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},za=class extends Ra{constructor(e){super(),this.type=`Path`,this.currentPoint=new Y,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ma(this.currentPoint.clone(),new Y(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Pa(this.currentPoint.clone(),new Y(e,t),new Y(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Aa(this.currentPoint.clone(),new Y(e,t),new Y(n,r),new Y(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Ia([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new da(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ba=class extends za{constructor(e){super(e),this.uuid=Vt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new za().fromJSON(n))}return this}};function Va(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Ha(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Ya(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Wa(a,o,n,s,c,l,0),o}function Ha(e,t,n,r,i){let a;if(i===bo(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=_o(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=_o(i/r|0,e[i],e[i+1],a);return a&&co(a,a.next)&&(vo(a),a=a.next),a}function Ua(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(co(n,n.next)||so(n.prev,n,n.next)===0)){if(vo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Wa(e,t,n,r,i,a,o){if(!e)return;!o&&a&&eo(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Ka(e,r,i,a):Ga(e))t.push(c.i,e.i,l.i),vo(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=qa(Ua(e),t),Wa(e,t,n,r,i,a,2)):o===2&&Ja(e,t,n,r,i,a):Wa(Ua(e),t,n,r,i,a,1);break}}}function Ga(e){let t=e.prev,n=e,r=e.next;if(so(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&ao(i,s,a,c,o,l,m.x,m.y)&&so(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ka(e,t,n,r){let i=e.prev,a=e,o=e.next;if(so(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=no(p,m,t,n,r),v=no(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ao(s,u,c,d,l,f,y.x,y.y)&&so(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ao(s,u,c,d,l,f,b.x,b.y)&&so(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ao(s,u,c,d,l,f,y.x,y.y)&&so(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ao(s,u,c,d,l,f,b.x,b.y)&&so(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function qa(e,t){let n=e;do{let r=n.prev,i=n.next.next;!co(r,i)&&lo(r,n,n.next,i)&&mo(r,i)&&mo(i,r)&&(t.push(r.i,n.i,i.i),vo(n),vo(n.next),n=e=i),n=n.next}while(n!==e);return Ua(n)}function Ja(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&oo(o,e)){let s=go(o,e);o=Ua(o,o.next),s=Ua(s,s.next),Wa(o,t,n,r,i,a,0),Wa(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Ya(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Ha(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(ro(o))}i.sort(Xa);for(let e=0;e<i.length;e++)n=Za(i[e],n);return n}function Xa(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Za(e,t){let n=Qa(e,t);if(!n)return t;let r=go(n,e);return Ua(r,r.next),Ua(n,n.next)}function Qa(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(co(e,n))return n;do{if(co(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&io(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);mo(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&$a(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function $a(e,t){return so(e.prev,e,t.prev)<0&&so(t.next,e,e.next)<0}function eo(e,t,n,r){let i=e;do i.z===0&&(i.z=no(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,to(i)}function to(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function no(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function ro(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function io(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ao(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&io(e,t,n,r,i,a,o,s)}function oo(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!po(e,t)&&(mo(e,t)&&mo(t,e)&&ho(e,t)&&(so(e.prev,e,t.prev)||so(e,t.prev,t))||co(e,t)&&so(e.prev,e,e.next)>0&&so(t.prev,t,t.next)>0)}function so(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function co(e,t){return e.x===t.x&&e.y===t.y}function lo(e,t,n,r){let i=fo(so(e,t,n)),a=fo(so(e,t,r)),o=fo(so(n,r,e)),s=fo(so(n,r,t));return!!(i!==a&&o!==s||i===0&&uo(e,n,t)||a===0&&uo(e,r,t)||o===0&&uo(n,e,r)||s===0&&uo(n,t,r))}function uo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function fo(e){return e>0?1:e<0?-1:0}function po(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&lo(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function mo(e,t){return so(e.prev,e,e.next)<0?so(e,t,e.next)>=0&&so(e,e.prev,t)>=0:so(e,t,e.prev)<0||so(e,e.next,t)<0}function ho(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function go(e,t){let n=yo(e.i,e.x,e.y),r=yo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function _o(e,t,n,r){let i=yo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function vo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function yo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bo(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var xo=class{static triangulate(e,t,n=2){return Va(e,t,n)}},So=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Co(e),wo(n,e);let a=e.length;t.forEach(Co);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,wo(n,t[e]);let o=xo.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Co(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function wo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var To=class e extends fi{constructor(e=new Ba([new Y(.5,.5),new Y(-.5,.5),new Y(-.5,-.5),new Y(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Q(r,3)),this.setAttribute(`uv`,new Q(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Eo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new X,b=new X,x=new X}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!So.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];So.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||Mt(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new Y(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new Y(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=So.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);z(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);z(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=So.triangulateShape(e,t)}let I=F.length,L=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],L):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),z(x.x,x.y,x.z)):z(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],L):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),z(x.x,x.y,x.z)):z(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);z(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?z(i.x,i.y+g[s-1].y,g[s-1].x+n):z(i.x,i.y,c+n)}}}R(),ee();function R(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<I;e++){let n=F[e];ne(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<I;e++){let n=F[e];ne(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<I;e++){let t=F[e];ne(t[2],t[1],t[0])}for(let e=0;e<I;e++){let t=F[e];ne(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ee(){let e=r.length/3,t=0;te(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];te(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function te(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);B(t+r+n,t+i+n,t+i+a,t+r+a)}}}function z(e,t,n){a.push(e),a.push(t),a.push(n)}function ne(e,t,i){V(e),V(t),V(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);H(o[0]),H(o[1]),H(o[2])}function B(e,t,i,a){V(e),V(t),V(a),V(t),V(i),V(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);H(s[0]),H(s[1]),H(s[3]),H(s[1]),H(s[2]),H(s[3])}function V(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function H(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Do(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new La[i.type]().fromJSON(i)),new e(r,t.options)}},Eo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new Y(a,o),new Y(s,c),new Y(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new Y(o,1-c),new Y(l,1-d),new Y(f,1-m),new Y(h,1-_)]:[new Y(s,1-c),new Y(u,1-d),new Y(p,1-m),new Y(g,1-_)]}};function Do(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Oo=class e extends la{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ko=class e extends fi{constructor(e=[new Y(0,-.5),new Y(.5,0),new Y(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ht(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new X,d=new Y,f=new X,p=new X,m=new X,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Q(a,3)),this.setAttribute(`uv`,new Q(o,2)),this.setAttribute(`normal`,new Q(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Ao=class e extends la{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},jo=class e extends fi{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Q(p,3)),this.setAttribute(`normal`,new Q(m,3)),this.setAttribute(`uv`,new Q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Mo=class e extends fi{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new X,p=new Y;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Q(s,3)),this.setAttribute(`normal`,new Q(c,3)),this.setAttribute(`uv`,new Q(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},No=class e extends fi{constructor(e=new Ba([new Y(0,.5),new Y(-.5,-.5),new Y(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Q(r,3)),this.setAttribute(`normal`,new Q(i,3)),this.setAttribute(`uv`,new Q(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;So.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];So.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=So.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Po(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function Po(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Fo=class e extends fi{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new X,f=new X,p=new X;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Q(c,3)),this.setAttribute(`normal`,new Q(l,3)),this.setAttribute(`uv`,new Q(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Io=class e extends fi{constructor(e=new Fa(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new X,s=new X,c=new Y,l=new X,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new Q(u,3)),this.setAttribute(`normal`,new Q(d,3)),this.setAttribute(`uv`,new Q(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new La[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Lo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(zo(i))i.isRenderTargetTexture?(jt(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(zo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ro(e){let t={};for(let n=0;n<e.length;n++){let r=Lo(e[n]);for(let e in r)t[e]=r[e]}return t}function zo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Bo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Vo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:bn.workingColorSpace}var Ho={clone:Lo,merge:Ro},Uo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Go=class extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uo,this.fragmentShader=Wo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Lo(e.uniforms),this.uniformsGroups=Bo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new gr().setHex(r.value);break;case`v2`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new X().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new jn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new hn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new In().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ko=class extends Go{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},qo=class extends vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new gr(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gr(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Y(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jo=class extends vi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new gr(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gr(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Y(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yo=class extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ht,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xo=class extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Qo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var $o=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},es=class extends $o{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ft,endingEnd:ft}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case pt:i=e,o=2*t-n;break;case mt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case pt:a=e,s=2*n-t;break;case mt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ts=class extends $o{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ns=class extends $o{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},rs=class extends $o{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=os(n,t,g,y,r);i[p]=is(x,o,_,b,m)}return i}};function is(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function as(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function os(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=is(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=as(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ss=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Zo(t,this.TimeBufferType),this.values=Zo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zo(e.times,Array),values:Zo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Qo(e.settings)&&(n.settings={inTangents:Zo(e.settings.inTangents,Array),outTangents:Zo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ns(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ts(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new es(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rs(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ct:t=this.InterpolantFactoryMethodDiscrete;break;case lt:t=this.InterpolantFactoryMethodLinear;break;case ut:t=this.InterpolantFactoryMethodSmooth;break;case dt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return jt(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ct;case this.InterpolantFactoryMethodLinear:return lt;case this.InterpolantFactoryMethodSmooth:return ut;case this.InterpolantFactoryMethodBezier:return dt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Qo(this.settings)&&(cs(this.settings.inTangents,e),cs(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Qo(this.settings)&&(ls(this.settings.inTangents,e),ls(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Mt(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Mt(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Mt(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Mt(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Tt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Mt(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ut,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Qo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function cs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ls(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ss.prototype.ValueTypeName=``,ss.prototype.TimeBufferType=Float32Array,ss.prototype.ValueBufferType=Float32Array,ss.prototype.DefaultInterpolation=lt;var us=class extends ss{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName=`bool`,us.prototype.ValueBufferType=Array,us.prototype.DefaultInterpolation=ct,us.prototype.InterpolantFactoryMethodLinear=void 0,us.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends ss{constructor(e,t,n,r){super(e,t,n,r)}};ds.prototype.ValueTypeName=`color`;var fs=class extends ss{constructor(e,t,n,r){super(e,t,n,r)}};fs.prototype.ValueTypeName=`number`;var ps=class extends $o{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)fn.slerpFlat(i,0,a,c-o,a,c,s);return i}},ms=class extends ss{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ps(this.times,this.values,this.getValueSize(),e)}};ms.prototype.ValueTypeName=`quaternion`,ms.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends ss{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName=`string`,hs.prototype.ValueBufferType=Array,hs.prototype.DefaultInterpolation=ct,hs.prototype.InterpolantFactoryMethodLinear=void 0,hs.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends ss{constructor(e,t,n,r){super(e,t,n,r)}};gs.prototype.ValueTypeName=`vector`;var _s=class extends lr{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new gr(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vs=class extends _s{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(lr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gr(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ys=new In,bs=new X,xs=new X,Ss=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Y(512,512),this.mapType=le,this.map=null,this.mapPass=null,this.matrix=new In,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new Y(1,1),this._viewportCount=1,this._viewports=[new jn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bs.setFromMatrixPosition(e.matrixWorld),t.position.copy(bs),xs.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xs),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ys.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ys,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ys)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cs=new X,ws=new fn,Ts=new X,Es=class extends lr{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new In,this.projectionMatrix=new In,this.projectionMatrixInverse=new In,this.coordinateSystem=Ct,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cs,ws,Ts),Ts.x===1&&Ts.y===1&&Ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cs,ws,Ts.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Cs,ws,Ts),Ts.x===1&&Ts.y===1&&Ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cs,ws,Ts.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ds=new X,Os=new Y,ks=new Y,As=class extends Es{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bt*2*Math.atan(Math.tan(zt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z)}getViewSize(e,t){return this.getViewBounds(e,Os,ks),t.subVectors(ks,Os)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},js=class extends Es{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ms=class extends Ss{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ns=class extends _s{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(lr.DEFAULT_UP),this.updateMatrix(),this.target=new lr,this.shadow=new Ms}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ps=class extends _s{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},Fs=-90,Is=1,Ls=class extends lr{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new As(Fs,Is,e,t);r.layers=this.layers,this.add(r);let i=new As(Fs,Is,e,t);i.layers=this.layers,this.add(i);let a=new As(Fs,Is,e,t);a.layers=this.layers,this.add(a);let o=new As(Fs,Is,e,t);o.layers=this.layers,this.add(o);let s=new As(Fs,Is,e,t);s.layers=this.layers,this.add(s);let c=new As(Fs,Is,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Rs=class extends As{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},zs=`\\[\\]\\.:\\/`,Bs=RegExp(`[\\[\\]\\.:\\/]`,`g`),Vs=`[^\\[\\]\\.:\\/]`,Hs=`[^`+zs.replace(`\\.`,``)+`]`,Us=`((?:WC+[\\/:])*)`.replace(`WC`,Vs),Ws=`(WCOD+)?`.replace(`WCOD`,Hs),Gs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Vs),Ks=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Vs),qs=RegExp(`^`+Us+Ws+Gs+Ks+`$`),Js=[`material`,`materials`,`bones`,`map`],Ys=class{constructor(e,t,n){let r=n||Xs.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Xs=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Bs,``)}static parseTrackName(e){let t=qs.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Js.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Mt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Mt(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Mt(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Mt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Mt(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Mt(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Mt(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Mt(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Mt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Mt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xs.Composite=Ys,Xs.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Xs.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Xs.prototype.GetterByBindingType=[Xs.prototype._getValue_direct,Xs.prototype._getValue_array,Xs.prototype._getValue_arrayElement,Xs.prototype._getValue_toArray],Xs.prototype.SetterByBindingTypeAndVersioning=[[Xs.prototype._setValue_direct,Xs.prototype._setValue_direct_setNeedsUpdate,Xs.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xs.prototype._setValue_array,Xs.prototype._setValue_array_setNeedsUpdate,Xs.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xs.prototype._setValue_arrayElement,Xs.prototype._setValue_arrayElement_setNeedsUpdate,Xs.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xs.prototype._setValue_fromArray,Xs.prototype._setValue_fromArray_setNeedsUpdate,Xs.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zs=new In,Qs=class{constructor(e,t,n=0,r=1/0){this.ray=new Ci(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new qn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Mt(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Zs.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zs),this}intersectObject(e,t=!0,n=[]){return ec(e,this,n,t),n.sort($s),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)ec(e[r],this,n,t);return n.sort($s),n}};function $s(e,t){return e.distance-t.distance}function ec(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)ec(r[e],t,n,!0)}}var tc=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=Ht(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ht(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var nc=new Y,rc=class{constructor(e=new Y(1/0,1/0),t=new Y(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=nc.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nc).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ic=class extends It{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function ac(e,t,n,r){let i=oc(r);switch(n){case Se:return e*t;case Ee:case De:return e*t/i.components*i.byteLength;case W:case Oe:return e*t*2/i.components*i.byteLength;case Ce:return e*t*3/i.components*i.byteLength;case U:case G:return e*t*4/i.components*i.byteLength;case ke:case Ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case je:case Me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Pe:case Fe:return Math.max(e,16)*Math.max(t,8)/4;case Ne:case K:return Math.max(e,8)*Math.max(t,8)/2;case Ie:case Le:case ze:case Be:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Re:case q:case Ve:case J:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case He:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ue:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case We:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ke:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case qe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Je:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ze:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Qe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case $e:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tt:case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function oc(e){switch(e){case le:case ue:return{byteLength:1,components:1};case fe:case de:case ge:return{byteLength:2,components:1};case _e:case ve:return{byteLength:2,components:4};case me:case pe:case he:return{byteLength:4,components:1};case be:case xe:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?jt(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function sc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function cc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var lc={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,lights_fragment_begin:`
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},$={common:{diffuse:{value:new gr(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new hn},alphaMap:{value:null},alphaMapTransform:{value:new hn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new hn}},envmap:{envMap:{value:null},envMapRotation:{value:new hn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new hn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new hn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new hn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new hn},normalScale:{value:new Y(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new hn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new hn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new hn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new hn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gr(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new gr(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new hn},alphaTest:{value:0},uvTransform:{value:new hn}},sprite:{diffuse:{value:new gr(0xffffff)},opacity:{value:1},center:{value:new Y(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new hn},alphaMap:{value:null},alphaMapTransform:{value:new hn},alphaTest:{value:0}}},uc={basic:{uniforms:Ro([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:lc.meshbasic_vert,fragmentShader:lc.meshbasic_frag},lambert:{uniforms:Ro([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new gr(0)},envMapIntensity:{value:1}}]),vertexShader:lc.meshlambert_vert,fragmentShader:lc.meshlambert_frag},phong:{uniforms:Ro([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new gr(0)},specular:{value:new gr(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lc.meshphong_vert,fragmentShader:lc.meshphong_frag},standard:{uniforms:Ro([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new gr(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lc.meshphysical_vert,fragmentShader:lc.meshphysical_frag},toon:{uniforms:Ro([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new gr(0)}}]),vertexShader:lc.meshtoon_vert,fragmentShader:lc.meshtoon_frag},matcap:{uniforms:Ro([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:lc.meshmatcap_vert,fragmentShader:lc.meshmatcap_frag},points:{uniforms:Ro([$.points,$.fog]),vertexShader:lc.points_vert,fragmentShader:lc.points_frag},dashed:{uniforms:Ro([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lc.linedashed_vert,fragmentShader:lc.linedashed_frag},depth:{uniforms:Ro([$.common,$.displacementmap]),vertexShader:lc.depth_vert,fragmentShader:lc.depth_frag},normal:{uniforms:Ro([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:lc.meshnormal_vert,fragmentShader:lc.meshnormal_frag},sprite:{uniforms:Ro([$.sprite,$.fog]),vertexShader:lc.sprite_vert,fragmentShader:lc.sprite_frag},background:{uniforms:{uvTransform:{value:new hn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lc.background_vert,fragmentShader:lc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new hn}},vertexShader:lc.backgroundCube_vert,fragmentShader:lc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lc.cube_vert,fragmentShader:lc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lc.equirect_vert,fragmentShader:lc.equirect_frag},distance:{uniforms:Ro([$.common,$.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lc.distance_vert,fragmentShader:lc.distance_frag},shadow:{uniforms:Ro([$.lights,$.fog,{color:{value:new gr(0)},opacity:{value:1}}]),vertexShader:lc.shadow_vert,fragmentShader:lc.shadow_frag}};uc.physical={uniforms:Ro([uc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new hn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new hn},clearcoatNormalScale:{value:new Y(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new hn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new hn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new hn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new hn},sheen:{value:0},sheenColor:{value:new gr(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new hn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new hn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new hn},transmissionSamplerSize:{value:new Y},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new hn},attenuationDistance:{value:0},attenuationColor:{value:new gr(0)},specularColor:{value:new gr(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new hn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new hn},anisotropyVector:{value:new Y},anisotropyMap:{value:null},anisotropyMapTransform:{value:new hn}}]),vertexShader:lc.meshphysical_vert,fragmentShader:lc.meshphysical_frag};var dc={r:0,b:0,g:0},fc=new In,pc=new hn;pc.set(-1,0,0,0,1,0,0,0,1);function mc(e,t,n,r,i,a){let o=new gr(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ii(new aa(1,1,1),new Go({name:`BackgroundCubeMaterial`,uniforms:Lo(uc.backgroundCube.uniforms),vertexShader:uc.backgroundCube.vertexShader,fragmentShader:uc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(pc),l.material.toneMapped=bn.getTransfer(i.colorSpace)!==yt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ii(new jo(2,2),new Go({name:`BackgroundMaterial`,uniforms:Lo(uc.background.uniforms),vertexShader:uc.background.vertexShader,fragmentShader:uc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=bn.getTransfer(i.colorSpace)!==yt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(dc,Vo(e)),n.buffers.color.setClear(dc.r,dc.g,dc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function hc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function gc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function _c(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(jt(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&jt(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&jt(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function vc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new gi,s=new hn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var yc=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ta(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new aa(5,5,5),i=new Go({name:`CubemapFromEquirect`,uniforms:Lo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ii(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=oe),new Ls(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},bc=256,xc=3,Sc=20,Cc=256,wc=16,Tc=3,Ec=new X,Dc=new gr,Oc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ls(1,10,null),this._boxMesh=new Ii(new aa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Ec}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Dc));let h=new Ls(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bc,on(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?bc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=kc(e,!1,!1),n=Math.log2(e)-xc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jc(),this._integrationMaterial=Mc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/wc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Tc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Cc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Nc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function kc(e,t,n){return new yc(e,{minFilter:ce,generateMipmaps:t,type:ge,colorSpace:_t,depthBuffer:n})}function Ac(e,t,n){return new Go({name:e,uniforms:t,vertexShader:lc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function jc(){return Ac(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cc}u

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
	`)}function Mc(){return Ac(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wc}},`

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
	`)}function Nc(){return Ac(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sc}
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
	`)}function Pc(){return Ac(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Fc(){return Ac(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ic(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new yc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Oc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Oc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Lc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Nt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Rc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?ei:$r)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function zc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Bc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Mt(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Vc(e,t,n){let r=new WeakMap,i=new jn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Pn(h,p,m,u);g.type=he,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Y(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Hc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Uc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Wc(e,t,n,r,i,a){let o=new Nn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new fi;u.setAttribute(`position`,new Q([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Q([0,2,0,0,2,0],2));let d=new Ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ii(u,d),p=new js(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Nn(t,n,{type:ge,depthBuffer:!1,stencilBuffer:!1}),c=new Nn(t,n,{type:ge,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new na(t,n),a===!0&&(l.format=Te,l.type=ye)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},bn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Uc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Gc=new An,Kc=new na(1,1),qc=new ra(1),Jc=new Pn,Yc=new Fn,Xc=new ta,Zc=[],Qc=[],$c=new Float32Array(16),el=new Float32Array(9),tl=new Float32Array(4);function nl(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Zc[i];if(a===void 0&&(a=new Float32Array(i),Zc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function rl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function il(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function al(e,t){let n=Qc[t];n===void 0&&(n=new Int32Array(t),Qc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ol(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function sl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rl(n,t))return;e.uniform2fv(this.addr,t),il(n,t)}}function cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(rl(n,t))return;e.uniform3fv(this.addr,t),il(n,t)}}function ll(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rl(n,t))return;e.uniform4fv(this.addr,t),il(n,t)}}function ul(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),il(n,t)}else{if(rl(n,r))return;tl.set(r),e.uniformMatrix2fv(this.addr,!1,tl),il(n,r)}}function dl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),il(n,t)}else{if(rl(n,r))return;el.set(r),e.uniformMatrix3fv(this.addr,!1,el),il(n,r)}}function fl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),il(n,t)}else{if(rl(n,r))return;$c.set(r),e.uniformMatrix4fv(this.addr,!1,$c),il(n,r)}}function pl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ml(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rl(n,t))return;e.uniform2iv(this.addr,t),il(n,t)}}function hl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rl(n,t))return;e.uniform3iv(this.addr,t),il(n,t)}}function gl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rl(n,t))return;e.uniform4iv(this.addr,t),il(n,t)}}function _l(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function vl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rl(n,t))return;e.uniform2uiv(this.addr,t),il(n,t)}}function yl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rl(n,t))return;e.uniform3uiv(this.addr,t),il(n,t)}}function bl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rl(n,t))return;e.uniform4uiv(this.addr,t),il(n,t)}}function xl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Sl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?xl(Kc):Gc,n.setTexture2D(t||a,i)}function Cl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Yc,i)}function wl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?xl(qc):Xc,n.setTextureCube(t||a,i)}function Tl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Jc,i)}function El(e){switch(e){case 5126:return ol;case 35664:return sl;case 35665:return cl;case 35666:return ll;case 35674:return ul;case 35675:return dl;case 35676:return fl;case 5124:case 35670:return pl;case 35667:case 35671:return ml;case 35668:case 35672:return hl;case 35669:case 35673:return gl;case 5125:return _l;case 36294:return vl;case 36295:return yl;case 36296:return bl;case 35678:case 36198:case 36298:case 36306:case 35682:return Sl;case 35679:case 36299:case 36307:return Cl;case 35680:case 36300:case 36308:case 36293:return wl;case 36289:case 36303:case 36311:case 36292:return Tl}}function Dl(e,t){e.uniform1fv(this.addr,t)}function Ol(e,t){let n=nl(t,this.size,2);e.uniform2fv(this.addr,n)}function kl(e,t){let n=nl(t,this.size,3);e.uniform3fv(this.addr,n)}function Al(e,t){let n=nl(t,this.size,4);e.uniform4fv(this.addr,n)}function jl(e,t){let n=nl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ml(e,t){let n=nl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Nl(e,t){let n=nl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Pl(e,t){e.uniform1iv(this.addr,t)}function Fl(e,t){e.uniform2iv(this.addr,t)}function Il(e,t){e.uniform3iv(this.addr,t)}function Ll(e,t){e.uniform4iv(this.addr,t)}function Rl(e,t){e.uniform1uiv(this.addr,t)}function zl(e,t){e.uniform2uiv(this.addr,t)}function Bl(e,t){e.uniform3uiv(this.addr,t)}function Vl(e,t){e.uniform4uiv(this.addr,t)}function Hl(e,t,n){let r=this.cache,i=t.length,a=al(n,i);rl(r,a)||(e.uniform1iv(this.addr,a),il(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?xl(Kc):Gc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Ul(e,t,n){let r=this.cache,i=t.length,a=al(n,i);rl(r,a)||(e.uniform1iv(this.addr,a),il(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Yc,a[e])}function Wl(e,t,n){let r=this.cache,i=t.length,a=al(n,i);rl(r,a)||(e.uniform1iv(this.addr,a),il(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?xl(qc):Xc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Gl(e,t,n){let r=this.cache,i=t.length,a=al(n,i);rl(r,a)||(e.uniform1iv(this.addr,a),il(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Jc,a[e])}function Kl(e){switch(e){case 5126:return Dl;case 35664:return Ol;case 35665:return kl;case 35666:return Al;case 35674:return jl;case 35675:return Ml;case 35676:return Nl;case 5124:case 35670:return Pl;case 35667:case 35671:return Fl;case 35668:case 35672:return Il;case 35669:case 35673:return Ll;case 5125:return Rl;case 36294:return zl;case 36295:return Bl;case 36296:return Vl;case 35678:case 36198:case 36298:case 36306:case 35682:return Hl;case 35679:case 36299:case 36307:return Ul;case 35680:case 36300:case 36308:case 36293:return Wl;case 36289:case 36303:case 36311:case 36292:return Gl}}var ql=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=El(t.type)}},Jl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kl(t.type)}},Yl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Xl=/(\w+)(\])?(\[|\.)?/g;function Zl(e,t){e.seq.push(t),e.map[t.id]=t}function Ql(e,t,n){let r=e.name,i=r.length;for(Xl.lastIndex=0;;){let a=Xl.exec(r),o=Xl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Zl(n,l===void 0?new ql(s,e,t):new Jl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Yl(s),Zl(n,e)),n=e}}}var $l=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ql(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function eu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var tu=37297,nu=0;function ru(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var iu=new hn;function au(e){bn._getMatrix(iu,bn.workingColorSpace,e);let t=`mat3( ${iu.elements.map(e=>e.toFixed(4))} )`;switch(bn.getTransfer(e)){case vt:return[t,`LinearTransferOETF`];case yt:return[t,`sRGBTransferOETF`];default:return jt(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ou(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ru(e.getShaderSource(t),r)}return i}function su(e,t){let n=au(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var cu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function lu(e,t){let n=cu[t];return n===void 0?(jt(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var uu=new X;function du(){return bn.getLuminanceCoefficients(uu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${uu.x.toFixed(4)}, ${uu.y.toFixed(4)}, ${uu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function fu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(hu).join(`
`)}function pu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function mu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function hu(e){return e!==``}function gu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _u(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vu=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(e){return e.replace(vu,bu)}function bu(e,t){let n=lc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return yu(n)}var xu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Su(e){return e.replace(xu,Cu)}function Cu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function wu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Tu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Eu(e){return Tu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Du={302:`ENVMAP_MODE_REFRACTION`};function Ou(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Du[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var ku={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Au(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ku[e.combine]||`ENVMAP_BLENDING_NONE`}function ju(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Eu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Ou(n),d=Au(n),f=fu(n),p=pu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(hu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(hu).join(`
`),g.length>0&&(g+=`
`)):(h=[wu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(hu).join(`
`),g=[wu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:lc.tonemapping_pars_fragment,n.toneMapping===0?``:lu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,lc.colorspace_pars_fragment,su(`linearToOutputTexel`,n.outputColorSpace),du(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(hu).join(`
`)),o=yu(o),o=gu(o,n),o=_u(o,n),s=yu(s),s=gu(s,n),s=_u(s,n),o=Su(o),s=Su(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=eu(i,i.VERTEX_SHADER,v),x=eu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ou(i,b,`vertex`),n=ou(i,x,`fragment`);Mt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):jt(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new $l(i,m),w=mu(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,tu)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=nu++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Mu=0,Nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pu(e),t.set(e,n)),n}},Pu=class{constructor(e){this.id=Mu++,this.code=e,this.usedTimes=0}};function Fu(e){return e===1030||e===37490||e===36285}function Iu(e,t,n,r,i,a){let o=new qn,s=new Nu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&jt(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=uc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,L=I&&b.isPMREMTexture===!0,R=!!i.aoMap,ee=!!i.lightMap,te=!!i.bumpMap&&i.wireframe===!1,z=!!i.normalMap,ne=!!i.displacementMap,B=!!i.emissiveMap,V=!!i.metalnessMap,H=!!i.roughnessMap,re=i.anisotropy>0,ie=i.clearcoat>0,ae=i.diffuseRoughness>0,oe=i.dispersion>0,se=i.retroreflectivity>0,ce=i.iridescence>0,le=i.sheen>0,ue=i.transmission>0,de=re&&!!i.anisotropyMap,fe=ie&&!!i.clearcoatMap,pe=ie&&!!i.clearcoatNormalMap,me=ie&&!!i.clearcoatRoughnessMap,he=ae&&!!i.diffuseRoughnessMap,ge=ce&&!!i.iridescenceMap,_e=ce&&!!i.iridescenceThicknessMap,ve=le&&!!i.sheenColorMap,ye=le&&!!i.sheenRoughnessMap,be=!!i.specularMap,xe=!!i.specularColorMap,Se=!!i.specularIntensityMap,Ce=ue&&!!i.transmissionMap,U=ue&&!!i.thicknessMap,we=!!i.gradientMap,Te=!!i.alphaMap,Ee=i.alphaTest>0,De=!!i.alphaHash,W=!!i.extensions,Oe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Oe=e.toneMapping);let G=L?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,ke={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:bn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:L,envMapMaxLod:L?G.length-1:null,envMapSize:L?G[0].width:null,aoMap:R,lightMap:ee,bumpMap:te,normalMap:z,displacementMap:ne,emissiveMap:B,normalMapObjectSpace:z&&i.normalMapType===1,normalMapTangentSpace:z&&i.normalMapType===0,packedNormalMap:z&&i.normalMapType===0&&Fu(i.normalMap.format),metalnessMap:V,roughnessMap:H,anisotropy:re,anisotropyMap:de,clearcoat:ie,clearcoatMap:fe,clearcoatNormalMap:pe,clearcoatRoughnessMap:me,diffuseRoughness:ae,diffuseRoughnessMap:he,dispersion:oe,retroreflection:se,iridescence:ce,iridescenceMap:ge,iridescenceThicknessMap:_e,sheen:le,sheenColorMap:ve,sheenRoughnessMap:ye,specularMap:be,specularColorMap:xe,specularIntensityMap:Se,transmission:ue,transmissionMap:Ce,thicknessMap:U,gradientMap:we,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ee,alphaHash:De,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:R&&p(i.aoMap.channel),lightMapUv:ee&&p(i.lightMap.channel),bumpMapUv:te&&p(i.bumpMap.channel),normalMapUv:z&&p(i.normalMap.channel),displacementMapUv:ne&&p(i.displacementMap.channel),emissiveMapUv:B&&p(i.emissiveMap.channel),metalnessMapUv:V&&p(i.metalnessMap.channel),roughnessMapUv:H&&p(i.roughnessMap.channel),anisotropyMapUv:de&&p(i.anisotropyMap.channel),clearcoatMapUv:fe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:pe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ye&&p(i.sheenRoughnessMap.channel),specularMapUv:be&&p(i.specularMap.channel),specularColorMapUv:xe&&p(i.specularColorMap.channel),specularIntensityMapUv:Se&&p(i.specularIntensityMap.channel),transmissionMapUv:Ce&&p(i.transmissionMap.channel),thicknessMapUv:U&&p(i.thicknessMap.channel),alphaMapUv:Te&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(z||re),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Te),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&z===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Oe,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&bn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:B&&i.emissiveMap.isVideoTexture===!0&&bn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:W&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(W&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=uc[t];n=Ho.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new ju(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Lu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Ru(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function zu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Bu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Ru),r.length>1&&r.sort(t||zu),i.length>1&&i.sort(t||zu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Vu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Bu,e.set(t,[i])):n>=r.length?(i=new Bu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Hu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new X,color:new gr};break;case`SpotLight`:n={position:new X,direction:new X,color:new gr,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new X,color:new gr,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new X,skyColor:new gr,groundColor:new gr};break;case`RectAreaLight`:n={color:new gr,position:new X,halfWidth:new X,halfHeight:new X}}return e[t.id]=n,n}}}function Uu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Wu=0;function Gu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ku(e){let t=new Hu,n=Uu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new X);let i=new X,a=new In,o=new In;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Gu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Wu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function qu(e){let t=new Ku(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Ju(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new qu(e),t.set(n,[a])):r>=i.length?(a=new qu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Yu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xu=`uniform sampler2D shadow_pass;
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
}`,Zu=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],Qu=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],$u=new In,ed=new X,td=new X;function nd(e,t,n){let r=new Qi,i=new Y,a=new Y,o=new jn,s=new Yo,c=new Xo,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Go({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Y},radius:{value:4}},vertexShader:Yu,fragmentShader:Xu}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new fi;m.setAttribute(`position`,new Qr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Ii(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(jt(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){jt(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){jt(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Nn(i.x,i.y,{format:W,type:ge,minFilter:oe,magFilter:oe,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new na(i.x,i.y,he),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=we,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=re,d.map.depthTexture.magFilter=re}else l.isPointLight?(d.map=new yc(i.x),d.map.depthTexture=new ra(i.x,me)):(d.map=new Nn(i.x,i.y),d.map.depthTexture=new na(i.x,i.y,me)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=we,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=oe,d.map.depthTexture.magFilter=oe):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=re,d.map.depthTexture.magFilter=re);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ed.setFromMatrixPosition(l.matrixWorld),e.position.copy(ed),td.copy(e.position),td.add(Zu[t]),e.up.copy(Qu[t]),e.lookAt(td),e.updateMatrixWorld(),n.makeTranslation(-ed.x,-ed.y,-ed.z),$u.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix($u,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Nn(i.x,i.y,{format:W,type:ge}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function rd(e,t){function n(){let t=!1,n=new jn,r=null,i=new jn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?V(e.DEPTH_TEST):H(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ft[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?V(e.STENCIL_TEST):H(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new gr(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,L={},R=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),te=new jn().fromArray(R),z=new jn().fromArray(ee);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let B={};B[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),B[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),B[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),V(e.DEPTH_TEST),o.setFunc(3),ue(!1),de(1),V(e.CULL_FACE),ce(0);function V(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function H(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function re(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ie(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ae(t){return h!==t&&(e.useProgram(t),h=t,!0)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(H(e.BLEND),g=!1);else if(g===!1&&(V(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Mt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Mt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Mt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Mt(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(oe[n],oe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function le(t,n){t.side===2?H(e.CULL_FACE):V(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ue(r),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?V(e.SAMPLE_ALPHA_TO_COVERAGE):H(e.SAMPLE_ALPHA_TO_COVERAGE)}function ue(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function de(t){t===0?H(e.CULL_FACE):(V(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function fe(t){t!==k&&(N&&e.lineWidth(t),k=t)}function pe(t,n,r){t?(V(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):H(e.POLYGON_OFFSET_FILL)}function me(t){t?V(e.SCISSOR_TEST):H(e.SCISSOR_TEST)}function he(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function ge(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=L[r];i===void 0&&(i={type:void 0,texture:void 0},L[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||B[t]),i.type=t,i.texture=n)}function _e(){let t=L[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function ve(){try{e.compressedTexImage2D(...arguments)}catch(e){Mt(`WebGLState:`,e)}}function ye(){try{e.compressedTexImage3D(...arguments)}catch(e){Mt(`WebGLState:`,e)}}function be(){try{e.texSubImage2D(...arguments)}catch(e){Mt(`WebGLState:`,e)}}function xe(){try{e.texSubImage3D(...arguments)}catch(e){Mt(`WebGLState:`,e)}}function Se(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Mt(`WebGLState:`,e)}}function Ce(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Mt(`WebGLState:`,e)}}function U(){try{e.texStorage2D(...arguments)}catch(e){Mt(`WebGLState:`,e)}}function we(){try{e.texStorage3D(...arguments)}catch(e){Mt(`WebGLState:`,e)}}function Te(){try{e.texImage2D(...arguments)}catch(e){Mt(`WebGLState:`,e)}}function Ee(){try{e.texImage3D(...arguments)}catch(e){Mt(`WebGLState:`,e)}}function De(t){return d[t]===void 0?e.getParameter(t):d[t]}function W(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Oe(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))}function G(t){z.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),z.copy(t))}function ke(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ae(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function je(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,L={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new gr(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,te.set(0,0,e.canvas.width,e.canvas.height),z.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:V,disable:H,bindFramebuffer:re,drawBuffers:ie,useProgram:ae,setBlending:ce,setMaterial:le,setFlipSided:ue,setCullFace:de,setLineWidth:fe,setPolygonOffset:pe,setScissorTest:me,activeTexture:he,bindTexture:ge,unbindTexture:_e,compressedTexImage2D:ve,compressedTexImage3D:ye,texImage2D:Te,texImage3D:Ee,pixelStorei:W,getParameter:De,updateUBOMapping:ke,uniformBlockBinding:Ae,texStorage2D:U,texStorage3D:we,texSubImage2D:be,texSubImage3D:xe,compressedTexSubImage2D:Se,compressedTexSubImage3D:Ce,scissor:Oe,viewport:G,reset:je}}function id(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Y,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Et(`canvas`)}function v(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),jt(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&jt(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];jt(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||jt(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?vt:bn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,jt(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function I(t,i){let a=r.get(t);if(t.isVideoTexture&&be(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)jt(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)jt(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function L(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let R={[B]:e.REPEAT,[V]:e.CLAMP_TO_EDGE,[H]:e.MIRRORED_REPEAT},ee={[re]:e.NEAREST,[ie]:e.NEAREST_MIPMAP_NEAREST,[ae]:e.NEAREST_MIPMAP_LINEAR,[oe]:e.LINEAR,[se]:e.LINEAR_MIPMAP_NEAREST,[ce]:e.LINEAR_MIPMAP_LINEAR},te={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function z(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&jt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,R[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,R[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,R[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ee[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ee[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,te[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ne(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=F(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function de(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ne(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=bn.getPrimaries(bn.workingColorSpace),r=o.colorSpace===``?null:bn.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=xe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);z(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===Te,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ue(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=ac(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else jt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?jt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=ac(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Se(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Se(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,o,s){if(o.image.length!==6)return;let c=ne(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=bn.getPrimaries(bn.workingColorSpace),r=o.colorSpace===``?null:bn.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);z(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===Te,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?jt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ve(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?L(i.depthTexture,0):I(i.depthTexture,0);let u=c.__webglTexture,d=ve(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ve(e){return Math.min(i.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(bn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&jt(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Mt(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&jt(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=I,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=L,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ye(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),me(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),z(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),z(c,a),pe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),z(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function ad(e,t){function n(n,r=``){let i,a=bn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var od=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sd=`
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

}`,cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ia(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Go({vertexShader:od,fragmentShader:sd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ii(new jo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ld=class extends It{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new cd,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new Y,C=null,w=null,T=new As;T.viewport=new jn;let E=new As;E.viewport=new jn;let D=[T,E],O=new Rs,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new dr,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new dr,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new dr,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,R.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&jt(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&jt(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Te:we,a=_.stencil?ye:me);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Nn(d.textureWidth,d.textureHeight,{format:U,type:le,depthTexture:new na(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Nn(f.framebufferWidth,f.framebufferHeight,{format:U,type:le,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),R.setContext(r),R.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Bt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let I=null;function L(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new As,o.layers.enable(n),o.viewport=new jn,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ia,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let R=new sc;R.setAnimationLoop(L),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},ud=new In,dd=new hn;dd.set(-1,0,0,0,1,0,0,0,1);function fd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Vo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ud.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(dd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function pd(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?jt(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):jt(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var md=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hd=null;function gd(){return hd===null&&(hd=new zi(md,16,16,W,ge),hd.name=`DFG_LUT`,hd.minFilter=oe,hd.magFilter=oe,hd.wrapS=V,hd.wrapT=V,hd.generateMipmaps=!1,hd.needsUpdate=!0),hd}var _d=class{constructor(e={}){let{canvas:t=Dt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=le}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([G,Oe,De]),g=new Set([le,me,fe,ye,_e,ve]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=gt;let j=0,M=0,N=null,P=-1,F=null,I=new jn,L=new jn,R=null,ee=new gr(0),te=0,z=t.width,ne=t.height,B=1,V=null,H=null,re=new jn(0,0,z,ne),ie=new jn(0,0,z,ne),ae=!1,oe=new Qi,se=new ea,ue=!1,de=!1,pe=new In,he=new X,be=new jn,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ce(){return N===null?B:1}let U=n;function we(e,n){return t.getContext(e,n)}let Te,Ee,W,ke,Ae,je,Me,Ne,Pe,K,Fe,Ie,Le,Re,ze,Be,q,Ve,J,He,Ue,We,Ge;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Je,!1),t.addEventListener(`webglcontextrestored`,Ye,!1),t.addEventListener(`webglcontextcreationerror`,Xe,!1),U===null){let t=`webgl2`;if(U=we(t,e),U===null)throw we(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Ke()}catch(e){throw t.removeEventListener(`webglcontextlost`,Je,!1),t.removeEventListener(`webglcontextrestored`,Ye,!1),t.removeEventListener(`webglcontextcreationerror`,Xe,!1),Mt(`WebGLRenderer: `+e.message),e}function Ke(){Te=new Lc(U),Te.init(),Ue=new ad(U,Te),Ee=new _c(U,Te,e,Ue),W=new rd(U,Te),Ee.reversedDepthBuffer&&d&&W.buffers.depth.setReversed(!0),O=U.createFramebuffer(),k=U.createFramebuffer(),A=U.createFramebuffer(),ke=new Bc(U),Ae=new Lu,je=new id(U,Te,W,Ae,Ee,Ue,ke),Me=new Ic(T),Ne=new cc(U),We=new hc(U,Ne),Pe=new Rc(U,Ne,ke,We),K=new Hc(U,Pe,Ne,We,ke),Ve=new Vc(U,Ee,je),ze=new vc(Ae),Fe=new Iu(T,Me,Te,Ee,We,ze),Ie=new fd(T,Ae),Le=new Vu,Re=new Ju(Te),q=new mc(T,Me,W,K,p,s),Be=new nd(T,K,Ee),Ge=new pd(U,ke,Ee,W),J=new gc(U,Te,ke),He=new zc(U,Te,ke),ke.programs=Fe.programs,T.capabilities=Ee,T.extensions=Te,T.properties=Ae,T.renderLists=Le,T.shadowMap=Be,T.state=W,T.info=ke}m!==1009&&(w=new Wc(m,t.width,t.height,o,r,i));let qe=new ld(T,U);this.xr=qe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(e){e!==void 0&&(B=e,this.setSize(z,ne,!1))},this.getSize=function(e){return e.set(z,ne)},this.setSize=function(e,n,r=!0){qe.isPresenting?jt(`WebGLRenderer: Can't change size while VR device is presenting.`):(z=e,ne=n,t.width=Math.floor(e*B),t.height=Math.floor(n*B),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(z*B,ne*B).floor()},this.setDrawingBufferSize=function(e,n,r){z=e,ne=n,B=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)Mt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){jt(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(re)},this.setViewport=function(e,t,n,r){e.isVector4?re.set(e.x,e.y,e.z,e.w):re.set(e,t,n,r),W.viewport(I.copy(re).multiplyScalar(Ce()).round())},this.getScissor=function(e){return e.copy(ie)},this.setScissor=function(e,t,n,r){e.isVector4?ie.set(e.x,e.y,e.z,e.w):ie.set(e,t,n,r),W.scissor(L.copy(ie).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(e){W.setScissorTest(ae=e)},this.setOpaqueSort=function(e){V=e},this.setTransparentSort=function(e){H=e},this.getClearColor=function(e){return e.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=q.getClearColor(),r=q.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,U.clearBufferuiv(U.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,U.clearBufferiv(U.COLOR,0,v))}else r|=U.COLOR_BUFFER_BIT}t&&(r|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&U.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Je,!1),t.removeEventListener(`webglcontextrestored`,Ye,!1),t.removeEventListener(`webglcontextcreationerror`,Xe,!1),q.dispose(),Le.dispose(),Re.dispose(),je.dispose(),Ae.dispose(),Me.dispose(),K.dispose(),Pe.dispose(),We.dispose(),Ge.dispose(),Fe.dispose(),qe.dispose(),qe.removeEventListener(`sessionstart`,rt),qe.removeEventListener(`sessionend`,it),at.stop()};function Je(e){e.preventDefault(),kt(`WebGLRenderer: Context Lost.`),E=!0}function Ye(){kt(`WebGLRenderer: Context Restored.`),E=!1;let e=ke.autoReset,t=Be.enabled,n=Be.autoUpdate,r=Be.needsUpdate,i=Be.type;Ke(),ke.autoReset=e,Be.enabled=t,Be.autoUpdate=n,Be.needsUpdate=r,Be.type=i}function Xe(e){Mt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ze(e){let t=e.target;t.removeEventListener(`dispose`,Ze),Qe(t)}function Qe(e){$e(e),Ae.remove(e)}function $e(e){let t=Ae.get(e).programs;t!==void 0&&(t.forEach(function(e){Fe.releaseProgram(e)}),e.isShaderMaterial&&Fe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=xe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=_t(e,t,n,r,i);W.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Pe.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;We.setup(i,r,s,n,c);let h,g=J;if(c!==null&&(h=Ne.get(c),g=He,g.setIndex(h)),i.isMesh)r.wireframe===!0?(W.setLineWidth(r.wireframeLinewidth*Ce()),g.setMode(U.LINES)):g.setMode(U.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),W.setLineWidth(e*Ce()),i.isLineSegments?g.setMode(U.LINES):i.isLineLoop?g.setMode(U.LINE_LOOP):g.setMode(U.LINE_STRIP)}else i.isPoints?g.setMode(U.POINTS):i.isSprite&&g.setMode(U.TRIANGLES);if(i.isBatchedMesh){if(Te.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ne.get(c).bytesPerElement:1,o=Ae.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(U,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function et(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ue===!0&&ze.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ft(e,t,r),e.side=0,e.needsUpdate=!0,ft(e,t,r),e.side=2):ft(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Re.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),de=this.localClippingEnabled,ue=ze.init(this.clippingPlanes,de),ue===!0&&ze.setGlobalState(this.clippingPlanes,t),D!==null&&Be.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];et(o,n,t,e),r.add(o)}else et(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Ae.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Te.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let tt=null;function nt(e){tt&&tt(e)}function rt(){at.stop()}function it(){at.start()}let at=new sc;at.setAnimationLoop(nt),typeof self<`u`&&at.setContext(self),this.setAnimationLoop=function(e){tt=e,qe.setAnimationLoop(e),e===null?at.stop():at.start()},qe.addEventListener(`sessionstart`,rt),qe.addEventListener(`sessionend`,it),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Mt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=qe.enabled===!0&&qe.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),qe.enabled===!0&&qe.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(qe.cameraAutoUpdate===!0&&qe.updateCamera(t),t=qe.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Re.get(e,C.length),x.init(t),x.state.textureUnits=je.getTextureUnits(),C.push(x),pe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?se.setFromArrayCamera(t):oe.setFromProjectionMatrix(pe,Ct,t.reversedDepth),de=this.localClippingEnabled,ue=ze.init(this.clippingPlanes,de),b=Le.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,qe.enabled===!0&&qe.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&ot(e,t,-1/0,T.sortObjects)}ot(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(V,H),Se=qe.enabled===!1||qe.isPresenting===!1||qe.hasDepthSensing()===!1,Se&&q.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ue===!0&&ze.beginShadows();let i=x.state.shadowsArray;if(Be.render(i,e,t),ue===!0&&ze.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ct(n,r,e,i[t]);Se&&q.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];st(b,e,n,n.viewport)}}else r.length>0&&ct(n,r,e,t),Se&&q.render(e),st(b,e,t)}N!==null&&M===0&&(je.updateMultisampleRenderTarget(N),je.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),We.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],je.setTextureUnits(x.state.textureUnits),ue===!0&&ze.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function ot(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?se:oe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&be.setFromMatrixPosition(e.matrixWorld).applyMatrix4(pe);let i=K.update(e),a=e.material;a.visible&&b.push(e,i,a,n,be.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?se:oe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=K.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),be.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),be.copy(e.boundingSphere.center)),be.applyMatrix4(e.matrixWorld).applyMatrix4(pe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,be.z,s,t)}}else a.visible&&b.push(e,i,a,n,be.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ot(i[e],t,n,r)}function st(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ue===!0&&ze.setGlobalState(T.clippingPlanes,n),r&&W.viewport(I.copy(r)),i.length>0&&lt(i,t,n),a.length>0&&lt(a,t,n),o.length>0&&lt(o,t,n),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function ct(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Te.has(`EXT_color_buffer_half_float`)||Te.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Nn(1,1,{generateMipmaps:!0,type:e?ge:le,minFilter:ce,samples:Math.max(4,Ee.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bn.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ee),te=T.getClearAlpha(),te<1&&T.setClearColor(0xffffff,.5),T.clear(),Se&&q.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ue===!0&&ze.setGlobalState(T.clippingPlanes,r),lt(e,n,r),je.updateMultisampleRenderTarget(a),je.updateRenderTargetMipmap(a),Te.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ut(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(je.updateMultisampleRenderTarget(a),je.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ee,te),d!==void 0&&(r.viewport=d),T.toneMapping=u}function lt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ut(o,t,n,s,l,c)}}function ut(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function dt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ft(e,t,n){t.isScene!==!0&&(t=xe);let r=Ae.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Fe.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Fe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Me.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ze),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ht(e,s),d}else s.uniforms=Fe.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Fe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ze.uniform),ht(e,s),r.needsLights=yt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=dt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function pt(e,t,n,r,i){let a=Ae.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ft(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function mt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=$l.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ht(e,t){let n=Ae.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function _t(e,t,n,r,i){t.isScene!==!0&&(t=xe),je.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:bn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Me.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Ae.get(r),b=x.state.lights;if(ue===!0&&(de===!0||e!==F)){let t=e===F&&r.id===P;ze.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ze.numPlanes||v.numIntersection!==ze.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===dt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?pt(r,t,i,s,h):ft(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(W.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){W.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(U,`projectionMatrix`,e.projectionMatrix),A.setValue(U,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(U,he.setFromMatrixPosition(e.matrixWorld)),Ee.logarithmicDepthBuffer&&A.setValue(U,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(U,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(U,`sunShadowMap`,b.state.sunShadowMap,je),b.state.directionalShadowMap.length>0&&A.setValue(U,`directionalShadowMap`,b.state.directionalShadowMap,je),b.state.spotShadowMap.length>0&&A.setValue(U,`spotShadowMap`,b.state.spotShadowMap,je),b.state.pointShadowMap.length>0&&A.setValue(U,`pointShadowMap`,b.state.pointShadowMap,je)),i.isSkinnedMesh){A.setOptional(U,i,`bindMatrix`),A.setOptional(U,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(U,`boneTexture`,e.boneTexture,je))}i.isBatchedMesh&&(A.setOptional(U,i,`batchingTexture`),A.setValue(U,`batchingTexture`,i._matricesTexture,je),A.setOptional(U,i,`batchingIdTexture`),A.setValue(U,`batchingIdTexture`,i._indirectTexture,je),A.setOptional(U,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(U,`batchingColorTexture`,i._colorsTexture,je));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Ve.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(U,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=gd()),O){if(A.setValue(U,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&vt(j,k),a&&r.fog===!0&&Ie.refreshFogUniforms(j,a),Ie.refreshMaterialUniforms(j,r,B,ne,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}$l.upload(U,mt(v),j,je)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&($l.upload(U,mt(v),j,je),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(U,`center`,i.center),A.setValue(U,`modelViewMatrix`,i.modelViewMatrix),A.setValue(U,`normalMatrix`,i.normalMatrix),A.setValue(U,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ge.update(n,w),Ge.bind(n,w)}}return w}function vt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function yt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=Ae.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Ae.get(e.texture).__webglTexture=t,Ae.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Ae.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=Ae.get(e);if(o.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(U.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),L.copy(e.scissor),R=e.scissorTest,W.viewport(I),W.scissor(L),W.setScissorTest(R),P=-1;return}if(o.__webglFramebuffer===void 0)je.setupRenderTarget(e);else if(o.__hasExternalTextures)je.rebindTextures(e,Ae.get(e.texture).__webglTexture,Ae.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Ae.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);je.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Ae.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&je.useMultisampledRTT(e)===!1?Ae.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),L.copy(e.scissor),R=e.scissorTest}else I.copy(re).multiplyScalar(B).floor(),L.copy(ie).multiplyScalar(B).floor(),R=ae;if(n!==0&&(r=O),W.bindFramebuffer(U.FRAMEBUFFER,r)&&W.drawBuffers(e,r),W.viewport(I),W.scissor(L),W.setScissorTest(R),i){let r=Ae.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Ae.get(e.textures[t]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Ae.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,t.__webglTexture,n)}P=-1};function bt(e){let t=Ae.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ee.textureFormatReadable(e.format),t.__typeReadable=Ee.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Mt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Ae.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){W.bindFramebuffer(U.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let u=bt(o);if(u.__formatReadable===!1){Mt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Mt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&U.readPixels(t,n,r,i,Ue.convert(c),Ue.convert(l),a)}finally{let e=N===null?null:Ae.get(N).__webglFramebuffer;W.bindFramebuffer(U.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Ae.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){W.bindFramebuffer(U.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let d=bt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,f),U.bufferData(U.PIXEL_PACK_BUFFER,a.byteLength,U.STREAM_READ),U.readPixels(t,n,r,i,Ue.convert(l),Ue.convert(u),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let p=N===null?null:Ae.get(N).__webglFramebuffer;W.bindFramebuffer(U.FRAMEBUFFER,p);let m=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Pt(U,m,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,f),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,a),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(f),U.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;je.setTexture2D(e,0),U.copyTexSubImage2D(U.TEXTURE_2D,n,0,0,o,s,i,a),W.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ue.convert(t.format),_=Ue.convert(t.type),v;t.isData3DTexture?(je.setTexture3D(t,0),v=U.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(je.setTexture2DArray(t,0),v=U.TEXTURE_2D_ARRAY):(je.setTexture2D(t,0),v=U.TEXTURE_2D),W.activeTexture(U.TEXTURE0),W.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,t.flipY),W.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),W.pixelStorei(U.UNPACK_ALIGNMENT,t.unpackAlignment);let y=W.getParameter(U.UNPACK_ROW_LENGTH),b=W.getParameter(U.UNPACK_IMAGE_HEIGHT),x=W.getParameter(U.UNPACK_SKIP_PIXELS),S=W.getParameter(U.UNPACK_SKIP_ROWS),C=W.getParameter(U.UNPACK_SKIP_IMAGES);W.pixelStorei(U.UNPACK_ROW_LENGTH,h.width),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,h.height),W.pixelStorei(U.UNPACK_SKIP_PIXELS,l),W.pixelStorei(U.UNPACK_SKIP_ROWS,u),W.pixelStorei(U.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Ae.get(e),r=Ae.get(t),h=Ae.get(n.__renderTarget),g=Ae.get(r.__renderTarget);W.bindFramebuffer(U.READ_FRAMEBUFFER,h.__webglFramebuffer),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ae.get(e).__webglTexture,i,d+n),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ae.get(t).__webglTexture,a,m+n)),U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.DEPTH_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Ae.has(e)){let n=Ae.get(e),r=Ae.get(t);W.bindFramebuffer(U.READ_FRAMEBUFFER,k),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,n.__webglTexture,i),T?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,r.__webglTexture,a),i===0?T?U.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):U.copyTexSubImage2D(v,a,f,p,l,u,o,s):U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.COLOR_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?U.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h);W.pixelStorei(U.UNPACK_ROW_LENGTH,y),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,b),W.pixelStorei(U.UNPACK_SKIP_PIXELS,x),W.pixelStorei(U.UNPACK_SKIP_ROWS,S),W.pixelStorei(U.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&U.generateMipmap(v),W.unbindTexture()},this.initRenderTarget=function(e){Ae.get(e).__webglFramebuffer===void 0&&je.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?je.setTextureCube(e,0):e.isData3DTexture?je.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?je.setTexture2DArray(e,0):je.setTexture2D(e,0),W.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,W.reset(),We.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ct}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bn._getDrawingBufferColorSpace(e),t.unpackColorSpace=bn._getUnpackColorSpace()}},vd={type:`change`},yd={type:`start`},bd={type:`end`},xd=new Ci,Sd=new gi,Cd=Math.cos(70*dn.DEG2RAD),wd=new X,Td=2*Math.PI,Ed={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Dd=1e-6,Od=class extends ic{constructor(e,t=null){super(e,t),this.state=Ed.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:z.ROTATE,MIDDLE:z.DOLLY,RIGHT:z.PAN},this.touches={ONE:ne.ROTATE,TWO:ne.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new fn,this._lastTargetPosition=new X,this._quat=new fn().setFromUnitVectors(e.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new tc,this._sphericalDelta=new tc,this._scale=1,this._panOffset=new X,this._rotateStart=new Y,this._rotateEnd=new Y,this._rotateDelta=new Y,this._panStart=new Y,this._panEnd=new Y,this._panDelta=new Y,this._dollyStart=new Y,this._dollyEnd=new Y,this._dollyDelta=new Y,this._dollyDirection=new X,this._mouse=new Y,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ad.bind(this),this._onPointerDown=kd.bind(this),this._onPointerUp=jd.bind(this),this._onContextMenu=Rd.bind(this),this._onMouseWheel=Pd.bind(this),this._onKeyDown=Fd.bind(this),this._onTouchStart=Id.bind(this),this._onTouchMove=Ld.bind(this),this._onMouseDown=Md.bind(this),this._onMouseMove=Nd.bind(this),this._interceptControlDown=zd.bind(this),this._interceptControlUp=Bd.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=Ed.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(vd),this.update(),this.state=Ed.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;wd.copy(t).sub(this.target),wd.applyQuaternion(this._quat),this._spherical.setFromVector3(wd),this.autoRotate&&this.state===Ed.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Td:n>Math.PI&&(n-=Td),r<-Math.PI?r+=Td:r>Math.PI&&(r-=Td),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(wd.setFromSpherical(this._spherical),wd.applyQuaternion(this._quatInverse),t.copy(this.target).add(wd),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=wd.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new X(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new X(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=wd.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(xd.origin.copy(this.object.position),xd.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xd.direction))<Cd?this.object.lookAt(this.target):(Sd.setFromNormalAndCoplanarPoint(this.object.up,this.target),xd.intersectPlane(Sd,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>Dd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Dd||this._lastTargetPosition.distanceToSquared(this.target)>Dd?(this.dispatchEvent(vd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?Td/60/60*this.autoRotateSpeed:Td/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){wd.setFromMatrixColumn(t,0),wd.multiplyScalar(-e),this._panOffset.add(wd)}_panUp(e,t){this.screenSpacePanning===!0?wd.setFromMatrixColumn(t,1):(wd.setFromMatrixColumn(t,0),wd.crossVectors(this.object.up,wd)),wd.multiplyScalar(e),this._panOffset.add(wd)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;wd.copy(r).sub(this.target);let i=wd.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Td*this._rotateDelta.x/t.clientHeight),this._rotateUp(Td*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Td*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Td*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Td*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Td*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Td*this._rotateDelta.x/t.clientHeight),this._rotateUp(Td*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Y,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function kd(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function Ad(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function jd(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(bd),this.state=Ed.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function Md(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case z.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Ed.DOLLY;break;case z.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Ed.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Ed.ROTATE}break;case z.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Ed.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Ed.PAN}break;default:this.state=Ed.NONE}this.state!==Ed.NONE&&this.dispatchEvent(yd)}function Nd(e){switch(this.state){case Ed.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Ed.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Ed.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function Pd(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===Ed.NONE&&(e.preventDefault(),this.dispatchEvent(yd),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(bd))}function Fd(e){this.enabled!==!1&&this._handleKeyDown(e)}function Id(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case ne.ROTATE:if(this.enableRotate===!1){this.state=Ed.NONE;break}this._handleTouchStartRotate(e),this.state=Ed.TOUCH_ROTATE;break;case ne.PAN:if(this.enablePan===!1){this.state=Ed.NONE;break}this._handleTouchStartPan(e),this.state=Ed.TOUCH_PAN;break;default:this.state=Ed.NONE}break;case 2:switch(this.touches.TWO){case ne.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Ed.TOUCH_DOLLY_PAN;break;case ne.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Ed.TOUCH_DOLLY_ROTATE;break;default:this.state=Ed.NONE}break;default:this.state=Ed.NONE}this.state!==Ed.NONE&&this.dispatchEvent(yd)}function Ld(e){switch(this._trackPointer(e),this.state){case Ed.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Ed.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Ed.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Ed.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Ed.NONE}}function Rd(e){this.enabled!==!1&&e.preventDefault()}function zd(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function Bd(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function Vd(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new fi;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Hd(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Hd(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Hd(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Qr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Ud=class{constructor(){this.id=0,this.object=null,this.z=0,this.renderOrder=0}},Wd=class{constructor(){this.id=0,this.v1=new Gd,this.v2=new Gd,this.v3=new Gd,this.normalModel=new X,this.vertexNormalsModel=[new X,new X,new X],this.vertexNormalsLength=0,this.color=new gr,this.material=null,this.uvs=[new Y,new Y,new Y],this.z=0,this.renderOrder=0}},Gd=class{constructor(){this.position=new X,this.positionWorld=new X,this.positionScreen=new jn,this.visible=!0}copy(e){this.positionWorld.copy(e.positionWorld),this.positionScreen.copy(e.positionScreen)}},Kd=class{constructor(){this.id=0,this.v1=new Gd,this.v2=new Gd,this.vertexColors=[new gr,new gr],this.material=null,this.z=0,this.renderOrder=0}},qd=class{constructor(){this.id=0,this.object=null,this.x=0,this.y=0,this.z=0,this.rotation=0,this.scale=new Y,this.material=null,this.renderOrder=0}},Jd=class{constructor(){let e,t,n=0,r,i,a=0,o,s,c=0,l,u,d=0,f,p,m=0,h,g=[],_=[],v={objects:[],lights:[],elements:[]},y=new X,b=new jn,x=new Pr(new X(-1,-1,-1),new X(1,1,1)),S=new Pr,C=[,,,],w=new In,T=new In,E=new In,D=new Qi,O=[],k=[],A=[],j=[],M=[],N=[],P=new jn,F=new jn,I=new jn,L=[],R=[null,null,null],ee=[{sign:1},{sign:-1}];function te(){let e=[],t=[],n=[],i=null,a=new hn;function s(r){i=r,a.getNormalMatrix(i.matrixWorld),e.length=0,t.length=0,n.length=0}function c(e){let t=e.position,n=e.positionWorld,r=e.positionScreen;n.copy(t).applyMatrix4(h),r.copy(n).applyMatrix4(T);let i=1/r.w;r.x*=i,r.y*=i,r.z*=i,e.visible=r.x>=-1&&r.x<=1&&r.y>=-1&&r.y<=1&&r.z>=-1&&r.z<=1}function u(e,t,n){r=re(),r.position.set(e,t,n),c(r)}function d(t,n,r){e.push(t,n,r)}function f(e,n,r){t.push(e,n,r)}function p(e,t){n.push(e,t)}function m(e,t,n){return e.visible===!0||t.visible===!0||n.visible===!0||(C[0]=e.positionScreen,C[1]=t.positionScreen,C[2]=n.positionScreen,x.intersectsBox(S.setFromPoints(C)))}function _(e,t,n){return(n.positionScreen.x-e.positionScreen.x)*(t.positionScreen.y-e.positionScreen.y)-(n.positionScreen.y-e.positionScreen.y)*(t.positionScreen.x-e.positionScreen.x)<0}function w(e,n){let r=k[e],a=k[n];r.positionScreen.copy(r.position).applyMatrix4(E),a.positionScreen.copy(a.position).applyMatrix4(E),le(r.positionScreen,a.positionScreen)===!0&&(r.positionScreen.multiplyScalar(1/r.positionScreen.w),a.positionScreen.multiplyScalar(1/a.positionScreen.w),l=ae(),l.id=i.id,l.v1.copy(r),l.v2.copy(a),l.z=Math.max(r.positionScreen.z,a.positionScreen.z),l.renderOrder=i.renderOrder,l.material=i.material,i.material.vertexColors&&(l.vertexColors[0].fromArray(t,e*3),l.vertexColors[1].fromArray(t,n*3)),v.elements.push(l))}function D(r,s,c,l){let u=k[r],d=k[s],f=k[c],p=u.positionScreen.w,h=d.positionScreen.w,x=f.positionScreen.w,S=p*(u.positionScreen.z+1),C=h*(d.positionScreen.z+1),w=x*(f.positionScreen.z+1),T=p*(1-u.positionScreen.z),E=h*(1-d.positionScreen.z),D=x*(1-f.positionScreen.z);if(S<0&&C<0&&w<0||T<0&&E<0&&D<0)return;if(S>=0&&C>=0&&w>=0&&T>=0&&E>=0&&D>=0){if(m(u,d,f)===!1)return;if(l.side===2||_(u,d,f)===!0){o=ie(),o.id=i.id,o.v1.copy(u),o.v2.copy(d),o.v3.copy(f),o.z=(u.positionScreen.z+d.positionScreen.z+f.positionScreen.z)/3,o.renderOrder=i.renderOrder,y.subVectors(f.position,d.position),b.subVectors(u.position,d.position),y.cross(b),o.normalModel.copy(y),o.normalModel.applyMatrix3(a).normalize();for(let t=0;t<3;t++){let r=o.vertexNormalsModel[t];r.fromArray(e,arguments[t]*3),r.applyMatrix3(a).normalize(),o.uvs[t].fromArray(n,arguments[t]*2)}o.vertexNormalsLength=3,o.material=l,l.vertexColors&&o.color.fromArray(t,r*3),v.elements.push(o)}return}P.set(u.positionScreen.x*p,u.positionScreen.y*p,u.positionScreen.z*p,p),F.set(d.positionScreen.x*h,d.positionScreen.y*h,d.positionScreen.z*h,h),I.set(f.positionScreen.x*x,f.positionScreen.y*x,f.positionScreen.z*x,x),R[0]=P,R[1]=F,R[2]=I;let O=ce(R);if(!(O<3)){for(let e=0;e<O;e++){let t=g[e],n=L[e];n||(n=new Gd,L[e]=n);let r=1/t.w;n.positionScreen.set(t.x*r,t.y*r,t.z*r,1),n.positionWorld.copy(u.positionWorld),n.visible=!0}for(let s=1;s<O-1;s++){let c=L[0],p=L[s],m=L[s+1];if(l.side===2||_(c,p,m)===!0){o=ie(),o.id=i.id,o.v1.copy(c),o.v2.copy(p),o.v3.copy(m),o.z=(c.positionScreen.z+p.positionScreen.z+m.positionScreen.z)/3,o.renderOrder=i.renderOrder,y.subVectors(f.position,d.position),b.subVectors(u.position,d.position),y.cross(b),o.normalModel.copy(y),o.normalModel.applyMatrix3(a).normalize();for(let t=0;t<3;t++){let r=o.vertexNormalsModel[t];r.fromArray(e,arguments[t]*3),r.applyMatrix3(a).normalize(),o.uvs[t].fromArray(n,arguments[t]*2)}o.vertexNormalsLength=3,o.material=l,l.vertexColors&&o.color.fromArray(t,r*3),v.elements.push(o)}}}}return{setObject:s,projectVertex:c,checkTriangleVisibility:m,checkBackfaceCulling:_,pushVertex:u,pushNormal:d,pushColor:f,pushUv:p,pushLine:w,pushTriangle:D}}let z=new te;function ne(e){if(e.visible===!1)return;if(e.isLight)v.lights.push(e);else if(e.isMesh||e.isLine||e.isPoints){if(e.material.visible===!1||e.frustumCulled===!0&&D.intersectsObject(e)===!1)return;B(e)}else if(e.isSprite){if(e.material.visible===!1||e.frustumCulled===!0&&D.intersectsSprite(e)===!1)return;B(e)}let t=e.children;for(let e=0,n=t.length;e<n;e++)ne(t[e])}function B(t){e=H(),e.id=t.id,e.object=t,y.setFromMatrixPosition(t.matrixWorld),y.applyMatrix4(T),e.z=y.z,e.renderOrder=t.renderOrder,v.objects.push(e)}this.projectScene=function(e,n,r,a){s=0,u=0,p=0,v.elements.length=0,e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),n.parent===null&&n.matrixWorldAutoUpdate===!0&&n.updateMatrixWorld(),w.copy(n.matrixWorldInverse),T.multiplyMatrices(n.projectionMatrix,w),D.setFromProjectionMatrix(T),t=0,v.objects.length=0,v.lights.length=0,ne(e),r===!0&&v.objects.sort(se);let o=v.objects;for(let e=0,t=o.length;e<t;e++){let t=o[e].object,r=t.geometry;if(z.setObject(t),h=t.matrixWorld,i=0,t.isMesh){let e=t.material,n=Array.isArray(e),i=r.attributes,a=r.groups;if(i.position===void 0)continue;let o=i.position.array;for(let e=0,n=o.length;e<n;e+=3){let n=o[e],i=o[e+1],a=o[e+2],s=r.morphAttributes.position;if(s!==void 0){let c=r.morphTargetsRelative,l=t.morphTargetInfluences;for(let t=0,r=s.length;t<r;t++){let r=l[t];if(r===0)continue;let u=s[t];c?(n+=u.getX(e/3)*r,i+=u.getY(e/3)*r,a+=u.getZ(e/3)*r):(n+=(u.getX(e/3)-o[e])*r,i+=(u.getY(e/3)-o[e+1])*r,a+=(u.getZ(e/3)-o[e+2])*r)}}z.pushVertex(n,i,a)}if(i.normal!==void 0){let e=i.normal.array;for(let t=0,n=e.length;t<n;t+=3)z.pushNormal(e[t],e[t+1],e[t+2])}if(i.color!==void 0){let e=i.color.array;for(let t=0,n=e.length;t<n;t+=3)z.pushColor(e[t],e[t+1],e[t+2])}if(i.uv!==void 0){let e=i.uv.array;for(let t=0,n=e.length;t<n;t+=2)z.pushUv(e[t],e[t+1])}if(r.index!==null){let i=r.index.array;if(a.length>0)for(let r=0;r<a.length;r++){let o=a[r];if(e=n===!0?t.material[o.materialIndex]:t.material,e!==void 0)for(let t=o.start,n=o.start+o.count;t<n;t+=3)z.pushTriangle(i[t],i[t+1],i[t+2],e)}else for(let t=0,n=i.length;t<n;t+=3)z.pushTriangle(i[t],i[t+1],i[t+2],e)}else if(a.length>0)for(let r=0;r<a.length;r++){let i=a[r];if(e=n===!0?t.material[i.materialIndex]:t.material,e!==void 0)for(let t=i.start,n=i.start+i.count;t<n;t+=3)z.pushTriangle(t,t+1,t+2,e)}else for(let t=0,n=o.length/3;t<n;t+=3)z.pushTriangle(t,t+1,t+2,e)}else if(t.isLine){E.multiplyMatrices(T,h);let e=r.attributes;if(e.position!==void 0){let n=e.position.array;for(let e=0,t=n.length;e<t;e+=3)z.pushVertex(n[e],n[e+1],n[e+2]);if(e.color!==void 0){let t=e.color.array;for(let e=0,n=t.length;e<n;e+=3)z.pushColor(t[e],t[e+1],t[e+2])}if(r.index!==null){let e=r.index.array;for(let t=0,n=e.length;t<n;t+=2)z.pushLine(e[t],e[t+1])}else{let e=t.isLineSegments?2:1;for(let t=0,r=n.length/3-1;t<r;t+=e)z.pushLine(t,t+1)}}}else if(t.isPoints){E.multiplyMatrices(T,h);let e=r.attributes;if(e.position!==void 0){let r=e.position.array;for(let e=0,i=r.length;e<i;e+=3)b.set(r[e],r[e+1],r[e+2],1),b.applyMatrix4(E),V(b,t,n)}}else t.isSprite&&(t.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,t.matrixWorld),b.set(h.elements[12],h.elements[13],h.elements[14],1),b.applyMatrix4(T),V(b,t,n))}return a===!0&&v.elements.sort(se),v};function V(e,t,n){let r=1/e.w;e.z*=r,e.z>=-1&&e.z<=1&&(f=oe(),f.id=t.id,f.x=e.x*r,f.y=e.y*r,f.z=e.z,f.renderOrder=t.renderOrder,f.object=t,f.rotation=t.rotation,f.scale.x=t.scale.x*Math.abs(f.x-(e.x+n.projectionMatrix.elements[0])/(e.w+n.projectionMatrix.elements[12])),f.scale.y=t.scale.y*Math.abs(f.y-(e.y+n.projectionMatrix.elements[5])/(e.w+n.projectionMatrix.elements[13])),f.material=t.material,v.elements.push(f))}function H(){if(t===n){let e=new Ud;return O.push(e),n++,t++,e}return O[t++]}function re(){if(i===a){let e=new Gd;return k.push(e),a++,i++,e}return k[i++]}function ie(){if(s===c){let e=new Wd;return A.push(e),c++,s++,e}return A[s++]}function ae(){if(u===d){let e=new Kd;return j.push(e),d++,u++,e}return j[u++]}function oe(){if(p===m){let e=new qd;return M.push(e),m++,p++,e}return M[p++]}function se(e,t){return e.renderOrder===t.renderOrder?e.z===t.z?e.id===t.id?0:e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder}function ce(e){g[0]=e[0],g[1]=e[1],g[2]=e[2];let t=3,n=0;for(let e=0;e<ee.length;e++){let r=ee[e];if(n=0,t===0)break;for(let e=0;e<t;e++){let i=g[e],a=g[(e+1)%t],o=r.sign*i.z+i.w,s=r.sign*a.z+a.w,c=o>=0,l=s>=0;if(c&&l)_[n++]=i;else if(c&&!l){_[n++]=i;let e=o/(o-s),t=N[n];t||(t=new jn,N[n]=t),t.lerpVectors(i,a,e),_[n++]=t}else if(!c&&l){let e=o/(o-s),t=N[n];t||(t=new jn,N[n]=t),t.lerpVectors(i,a,e),_[n++]=t}}let i=g;g=_,_=i,t=n}return t}function le(e,t){let n=0,r=1,i=e.z+e.w,a=t.z+t.w,o=-e.z+e.w,s=-t.z+t.w;return i>=0&&a>=0&&o>=0&&s>=0?!0:i<0&&a<0||o<0&&s<0?!1:(i<0?n=Math.max(n,i/(i-a)):a<0&&(r=Math.min(r,i/(i-a))),o<0?n=Math.max(n,o/(o-s)):s<0&&(r=Math.min(r,o/(o-s))),r<n?!1:(e.lerp(t,n),t.lerp(e,1-r),!0))}}},Yd=class{constructor(){let e,t,n,r,i,a,o,s,c,l,u,d=0,f=0,p=0,m=null,h=1,g,_,v=this,y=new rc,b=new rc,x=new gr,S=new gr,C=new gr,w=new gr,T=new gr,E=new gr,D=new X,O=new X,k=new X,A=new X,j=new hn,M=new In,N=new In,P=[],F=[],I=[],L=new Jd,R=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);this.domElement=R,this.autoClear=!0,this.sortObjects=!0,this.sortElements=!0,this.overdraw=.5,this.outputColorSpace=gt,this.info={render:{vertices:0,faces:0}},this.setQuality=function(e){switch(e){case`high`:h=1;break;case`low`:h=0}},this.setClearColor=function(e){E.set(e)},this.setPixelRatio=function(){},this.setSize=function(e,t){r=e,i=t,a=r/2,o=i/2,R.setAttribute(`viewBox`,-a+` `+-o+` `+r+` `+i),R.setAttribute(`width`,r),R.setAttribute(`height`,i),y.min.set(-a,-o),y.max.set(a,o)},this.getSize=function(){return{width:r,height:i}},this.setPrecision=function(e){m=e};function ee(){for(d=0;R.childNodes.length>0;)R.removeChild(R.childNodes[0])}function te(e){return m===null?e:e.toFixed(m)}function z(e,t){let n=e.data.renderOrder===void 0?0:e.data.renderOrder,r=t.data.renderOrder===void 0?0:t.data.renderOrder;if(n!==r)return n-r;{let n=e.data.z===void 0?0:e.data.z;return(t.data.z===void 0?0:t.data.z)-n}}this.clear=function(){ee(),R.style.backgroundColor=E.getStyle(v.outputColorSpace)},this.render=function(r,i){if(!(i instanceof Es)){console.error(`THREE.SVGRenderer.render: camera is not an instance of Camera.`);return}let u=r.background;u&&u.isColor?(ee(),R.style.backgroundColor=u.getStyle(v.outputColorSpace)):this.autoClear===!0&&this.clear(),v.info.render.vertices=0,v.info.render.faces=0,M.copy(i.matrixWorldInverse),N.multiplyMatrices(i.projectionMatrix,M),e=L.projectScene(r,i,this.sortObjects,this.sortElements),t=e.elements,n=e.lights,j.getNormalMatrix(i.matrixWorldInverse),ne(n),p=0;for(let e=0,n=t.length;e<n;e++){let n=t[e],r=n.material;r!==void 0&&r.opacity!==0&&le(p++,`element`,n,r)}f=0,r.traverseVisible(function(e){if(e.isSVGObject){if(D.setFromMatrixPosition(e.matrixWorld),D.applyMatrix4(N),D.z<-1||D.z>1)return;let t=D.x*a,n=-D.y*o,r=ce(f++);r.node=e.node,r.x=t,r.y=n,r.z=D.z,r.renderOrder=e.renderOrder,le(p++,`svgObject`,r,null)}}),I.length=p,this.sortElements&&f>0&&I.sort(z),g=``,_=``;for(let e=0;e<p;e++){let t=I[e];if(t.type===`svgObject`){oe();let e=t.data,n=e.node;n.setAttribute(`transform`,`translate(`+e.x+`,`+e.y+`)`),R.appendChild(n)}else{let e=t.data,n=t.material;b.makeEmpty(),e instanceof qd?(s=e,s.x*=a,s.y*=-o,V(s,e,n)):e instanceof Kd?(s=e.v1,c=e.v2,s.positionScreen.x*=a,s.positionScreen.y*=-o,c.positionScreen.x*=a,c.positionScreen.y*=-o,b.setFromPoints([s.positionScreen,c.positionScreen]),y.intersectsBox(b)===!0&&H(s,c,n)):e instanceof Wd&&(s=e.v1,c=e.v2,l=e.v3,s.positionScreen.x*=a,s.positionScreen.y*=-o,c.positionScreen.x*=a,c.positionScreen.y*=-o,l.positionScreen.x*=a,l.positionScreen.y*=-o,this.overdraw>0&&(ie(s.positionScreen,c.positionScreen,this.overdraw),ie(c.positionScreen,l.positionScreen,this.overdraw),ie(l.positionScreen,s.positionScreen,this.overdraw)),b.setFromPoints([s.positionScreen,c.positionScreen,l.positionScreen]),y.intersectsBox(b)===!0&&re(s,c,l,e,n))}}oe()};function ne(e){C.setRGB(0,0,0),w.setRGB(0,0,0),T.setRGB(0,0,0);for(let t=0,n=e.length;t<n;t++){let n=e[t],r=n.color;n.isAmbientLight?(C.r+=r.r,C.g+=r.g,C.b+=r.b):n.isDirectionalLight?(w.r+=r.r,w.g+=r.g,w.b+=r.b):n.isPointLight&&(T.r+=r.r,T.g+=r.g,T.b+=r.b)}}function B(e,t,n,r){for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.color;if(a.isDirectionalLight){let e=D.setFromMatrixPosition(a.matrixWorld).sub(O.setFromMatrixPosition(a.target.matrixWorld)).normalize(),t=n.dot(e);if(t<=0)continue;t*=a.intensity,r.r+=o.r*t,r.g+=o.g*t,r.b+=o.b*t}else if(a.isPointLight){let e=D.setFromMatrixPosition(a.matrixWorld),i=n.dot(D.subVectors(e,t).normalize());if(i<=0||(i*=a.distance==0?1:1-Math.min(t.distanceTo(e)/a.distance,1),i==0))continue;i*=a.intensity,r.r+=o.r*i,r.g+=o.g*i,r.b+=o.b*i}}}function V(e,t,n){let r=t.scale.x*a,i=t.scale.y*o;n.isPointsMaterial&&(r*=n.size,i*=n.size);let s=`M`+te(e.x-r*.5)+`,`+te(e.y-i*.5)+`h`+te(r)+`v`+te(i)+`h`+te(-r)+`z`,c=``;(n.isSpriteMaterial||n.isPointsMaterial)&&(c=`fill:`+n.color.getStyle(v.outputColorSpace)+`;fill-opacity:`+n.opacity),ae(c,s)}function H(e,t,n){let r=`M`+te(e.positionScreen.x)+`,`+te(e.positionScreen.y)+`L`+te(t.positionScreen.x)+`,`+te(t.positionScreen.y);if(n.isLineBasicMaterial){let e=`fill:none;stroke:`+n.color.getStyle(v.outputColorSpace)+`;stroke-opacity:`+n.opacity+`;stroke-width:`+n.linewidth+`;stroke-linecap:`+n.linecap;n.isLineDashedMaterial&&(e=e+`;stroke-dasharray:`+n.dashSize+`,`+n.gapSize),ae(e,r)}}function re(e,t,r,i,a){v.info.render.vertices+=3,v.info.render.faces++;let o=`M`+te(e.positionScreen.x)+`,`+te(e.positionScreen.y)+`L`+te(t.positionScreen.x)+`,`+te(t.positionScreen.y)+`L`+te(r.positionScreen.x)+`,`+te(r.positionScreen.y)+`z`,s=``;a.isMeshBasicMaterial?(x.copy(a.color),a.vertexColors&&x.multiply(i.color)):a.isMeshLambertMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial?(S.copy(a.color),a.vertexColors&&S.multiply(i.color),x.copy(C),k.copy(e.positionWorld).add(t.positionWorld).add(r.positionWorld).divideScalar(3),B(n,k,i.normalModel,x),x.multiply(S).add(a.emissive)):a.isMeshNormalMaterial&&(A.copy(i.normalModel).applyMatrix3(j).normalize(),x.setRGB(A.x,A.y,A.z).multiplyScalar(.5).addScalar(.5)),s=a.wireframe?`fill:none;stroke:`+x.getStyle(v.outputColorSpace)+`;stroke-opacity:`+a.opacity+`;stroke-width:`+a.wireframeLinewidth+`;stroke-linecap:`+a.wireframeLinecap+`;stroke-linejoin:`+a.wireframeLinejoin:`fill:`+x.getStyle(v.outputColorSpace)+`;fill-opacity:`+a.opacity,ae(s,o)}function ie(e,t,n){let r=t.x-e.x,i=t.y-e.y,a=r*r+i*i;if(a===0)return;let o=n/Math.sqrt(a);r*=o,i*=o,t.x+=r,t.y+=i,e.x-=r,e.y-=i}function ae(e,t){_===e?g+=t:(oe(),_=e,g=t)}function oe(){g&&(u=se(d++),u.setAttribute(`d`,g),u.setAttribute(`style`,_),R.appendChild(u)),g=``,_=``}function se(e){let t=P[e];return t===void 0&&(t=document.createElementNS(`http://www.w3.org/2000/svg`,`path`),h==0&&t.setAttribute(`shape-rendering`,`crispEdges`),P[e]=t),t}function ce(e){let t=F[e];return t===void 0&&(t={node:null,x:0,y:0,z:0,renderOrder:0},F[e]=t),t}function le(e,t,n,r){let i=I[e];return i===void 0?(i={type:t,data:n,material:r},I[e]=i,i):(i.type=t,i.data=n,i.material=r,i)}}};function Xd({scene:e,camera:t,canvas:n,roots:r=[],occluders:i=[]}={}){if(!e?.isObject3D||!t?.isCamera||!n?.parentNode)throw Error(`The vector motion layer needs a scene, camera, and attached canvas.`);let a=new Yd;a.setQuality(`low`),a.setPrecision(1),a.overdraw=.2,a.outputColorSpace=gt;let o=a.domElement;o.classList.add(`realm-motion-renderer`),o.setAttribute(`aria-hidden`,`true`),o.setAttribute(`focusable`,`false`),Object.assign(o.style,{position:`absolute`,inset:`0`,width:`100%`,height:`100%`,display:`block`,pointerEvents:`none`,backgroundColor:`transparent`}),n.parentNode.insertBefore(o,n);let s=new yr;s.background=null;let c=new WeakSet,l=new WeakMap,u=new WeakMap,d=[...new Set(r.filter(e=>e?.isObject3D))],f=[...new Set(i.filter(e=>e?.isObject3D))],p=new Set(d),m=[],h=[],g=!1,_=1,v=1,y=0,b=0,x=0,S=0,C=0,w=0,T=0,E=0,D=0,O=new In,k=new In,A=[],j=[],M=[],N=[],P=new Set,F=new Qs,I=new X,L=new X,R=new X,ee=new X,te=new X,z=new X,ne=new X,B=new X,V=new X,H=new Pr;function re(e){for(let t=e;t;t=t.parent)if(!t.visible)return!1;return!0}function ie(e){return Array.isArray(e)?e.some(ie):!!e&&e.visible!==!1&&e.opacity!==0&&e.colorWrite!==!1}function ae(e){let t=e?.getAttribute(`position`);if(!t)return null;let n=l.get(e);return n&&n.position===t&&n.version===t.version&&e.boundingBox&&e.boundingSphere||(e.computeBoundingBox(),e.computeBoundingSphere(),n={position:t,version:t.version},l.set(e,n)),n}function oe(e,t,n=null){let r=e.clone(!1);r.matrixAutoUpdate=!1,r.matrixWorldAutoUpdate=!1;let i={source:e,clone:r,parentPair:n,sourceVisible:!0,visibility:{cameraRevision:-1,occluderRevision:-1,matrix:new In,geometry:null,version:-1,blocked:!1}};t.pairs.push(i),e.isMesh&&t.meshes.push(i),c.add(e);for(let n of e.children)r.add(oe(n,t,i));return r}for(let e of d){let t=!1;for(let n=e.parent;n;n=n.parent)if(p.has(n)){t=!0;break}if(t)continue;let n={source:e,clone:null,pairs:[],meshes:[],bounds:new Pr};n.clone=oe(e,n),m.push(n),s.add(n.clone)}e.traverse(e=>{if(!e.isAmbientLight&&!e.isDirectionalLight)return;let t=e.isDirectionalLight?new Ns:new Ps;t.matrixAutoUpdate=!1,t.matrixWorldAutoUpdate=!1,t.isDirectionalLight&&(t.target.matrixAutoUpdate=!1,t.target.matrixWorldAutoUpdate=!1),h.push({source:e,clone:t}),s.add(t)});function se(){for(let e of m)for(let t of e.pairs){let{source:e,clone:n,parentPair:r}=t;t.sourceVisible=e.visible&&(r?r.sourceVisible:re(e.parent)),n.visible=t.sourceVisible,n.position.copy(e.position),n.quaternion.copy(e.quaternion),n.scale.copy(e.scale),n.matrix.copy(r?e.matrix:e.matrixWorld),n.matrixWorld.copy(e.matrixWorld),n.renderOrder=e.renderOrder,n.frustumCulled=e.frustumCulled,e.geometry&&(n.geometry=e.geometry),e.material&&(n.material=e.material)}for(let{source:e,clone:t}of h)t.visible=re(e),t.color.copy(e.color),t.intensity=e.intensity,t.matrix.copy(e.matrixWorld),t.matrixWorld.copy(e.matrixWorld),t.isDirectionalLight&&(e.target.updateWorldMatrix(!0,!1),t.target.matrix.copy(e.target.matrixWorld),t.target.matrixWorld.copy(e.target.matrixWorld))}function ce(e){if(e.visible&&!c.has(e)){e.isMesh&&ie(e.material)&&!P.has(e)&&ae(e.geometry)&&(A.push(e),P.add(e));for(let t of e.children)ce(t)}}function le(){A.length=0,P.clear();for(let e of f)re(e.parent)&&ce(e);let e=A.length!==j.length;for(let n=0;n<A.length;n++){let r=A[n];r!==j[n]&&(e=!0);let i=l.get(r.geometry),a=u.get(r);a||(a={matrix:new In,geometry:null,version:-1,cameraRevision:-1},u.set(r,a));let o=a.geometry!==r.geometry||a.version!==i.version||a.position!==i.position,s=!a.matrix.equals(r.matrixWorld);if((o||s)&&(e=!0),o||s||a.cameraRevision!==b){a.minX=a.minY=1/0,a.maxX=a.maxY=-1/0;let e=r.geometry.boundingBox;for(let n=0;n<8;n++)ee.set(n&1?e.max.x:e.min.x,n&2?e.max.y:e.min.y,n&4?e.max.z:e.min.z),ee.applyMatrix4(r.matrixWorld).project(t),a.minX=Math.min(a.minX,ee.x),a.maxX=Math.max(a.maxX,ee.x),a.minY=Math.min(a.minY,ee.y),a.maxY=Math.max(a.maxY,ee.y);a.matrix.copy(r.matrixWorld),a.geometry=r.geometry,a.position=i.position,a.version=i.version,a.cameraRevision=b}}j.length=A.length;for(let e=0;e<A.length;e++)j[e]=A[e];e&&x++}function ue(e){I.copy(e).project(t),M.length=0;let n=1/_,r=1/v;for(let e of A){let t=u.get(e);I.x>=t.minX-n&&I.x<=t.maxX+n&&I.y>=t.minY-r&&I.y<=t.maxY+r&&M.push(e)}if(!M.length)return!1;F.setFromCamera(I,t);let i=R.copy(e).sub(F.ray.origin).dot(F.ray.direction);return i<=.04?!1:(F.near=0,F.far=i-.04,N.length=0,S++,F.intersectObjects(M,!1,N),N.length>0)}function de(e){e.bounds.makeEmpty();for(let{source:t,sourceVisible:n}of e.meshes)n&&ie(t.material)&&ae(t.geometry)&&(H.copy(t.geometry.boundingBox).applyMatrix4(t.matrixWorld),e.bounds.union(H));if(e.bounds.isEmpty())return!1;e.bounds.getCenter(te),e.bounds.getSize(z).multiplyScalar(.5);let t=.04,n=Math.abs(ne.x)*z.x+Math.abs(ne.y)*z.y+Math.abs(ne.z)*z.z+t,r=Math.abs(B.x)*z.x+Math.abs(B.y)*z.y+Math.abs(B.z)*z.z+t,i=Math.abs(V.x)*z.x+Math.abs(V.y)*z.y+Math.abs(V.z)*z.z;if(te.addScaledVector(V,i),ue(te))return!0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)if((e!==0||t!==0)&&(L.copy(te).addScaledVector(ne,e*n).addScaledVector(B,t*r),ue(L)))return!0;return!1}function fe(e){let{source:t,visibility:n}=e,r=ae(t.geometry);return r?(n.cameraRevision===b&&n.occluderRevision===x&&n.geometry===t.geometry&&n.position===r.position&&n.version===r.version&&n.matrix.equals(t.matrixWorld)||(L.copy(t.geometry.boundingSphere.center).applyMatrix4(t.matrixWorld),n.blocked=ue(L),n.cameraRevision=b,n.occluderRevision=x,n.geometry=t.geometry,n.position=r.position,n.version=r.version,n.matrix.copy(t.matrixWorld)),n.blocked):!1}function pe(e,t){if(g)return;let n=Number(e),r=Number(t);_=Number.isFinite(n)?Math.max(1,n):1,v=Number.isFinite(r)?Math.max(1,r):1,a.setSize(_,v),o.style.width=`${_}px`,o.style.height=`${v}px`}function me(){if(g)return;let n=performance.now();S=w=T=E=D=0,e.updateMatrixWorld(!0),t.updateWorldMatrix(!0,!1),y&&O.equals(t.matrixWorld)&&k.equals(t.projectionMatrix)||(O.copy(t.matrixWorld),k.copy(t.projectionMatrix),b++),ne.setFromMatrixColumn(t.matrixWorld,0).normalize(),B.setFromMatrixColumn(t.matrixWorld,1).normalize(),V.setFromMatrixColumn(t.matrixWorld,2).normalize().negate(),se(),le();for(let e of m){if(!e.clone.visible)continue;let t=Number(e.source.userData.motionRadius);if(Number.isFinite(t)&&t>0){if(de(e)){e.clone.visible=!1,E++;continue}}else for(let t of e.meshes)t.sourceVisible&&ie(t.source.material)&&fe(t)&&(t.clone.visible=!1,D++);w++;for(let t of e.meshes)t.clone.visible&&ie(t.clone.material)&&T++}try{a.render(s,t),y++}finally{o.style.backgroundColor=`transparent`,C=performance.now()-n}}function he(){return{renderer:`svg-motion`,frames:y,roots:m.length,visibleRoots:w,visibleMeshes:T,occludedRoots:E,occludedMeshes:D,occluders:A.length,rayTests:S,drawCalls:o.childElementCount,triangles:a.info.render.faces,renderMilliseconds:Math.round(C*10)/10,destroyed:g}}function ge(){g||(g=!0,o.remove(),s.clear(),a.dispose?.(),m.length=h.length=d.length=f.length=0,A.length=j.length=M.length=N.length=0,p.clear(),P.clear())}return{element:o,setSize:pe,render:me,destroy:ge,getInfo:he}}var Zd=Object.freeze({desktopFov:43,portraitFov:60,portraitAspect:.85,maxDistance:1800,far:2800,horizontalMargin:.88,verticalMargin:.74,fogNear:330,fogFar:1e3,fogRetreatDistance:600}),Qd=e=>e<Zd.portraitAspect?Zd.portraitFov:Zd.desktopFov;function $d({bounds:e,target:t,offset:n,aspect:r,fov:i=Qd(r)}){let a=n.clone().normalize(),o=new X(0,1,0).cross(a).normalize(),s=a.clone().cross(o).normalize(),c=Math.tan(dn.degToRad(i/2)),l=n.length();for(let n=0;n<8;n++){let i=new X(n&1?e.maxX:e.minX,n&2?e.maxY:e.minY,n&4?e.maxZ:e.minZ).sub(t);l=Math.max(l,i.dot(a)+Math.abs(i.dot(o))/(c*r*Zd.horizontalMargin),i.dot(a)+Math.abs(i.dot(s))/(c*Zd.verticalMargin))}let u=Math.max(Zd.maxDistance,l*1.04);return{position:t.clone().addScaledVector(a,l),distance:l,maxDistance:u,far:Math.max(Zd.far,u+1e3)}}var ef=e=>Math.max(0,e-Zd.fogRetreatDistance);function tf(e,t){let n=ef(e),r=Zd.fogNear+n,i=Zd.fogFar+n;if(n&&t){let{bounds:e,position:r,target:a}=t,o=r.x-a.x,s=r.y-a.y,c=r.z-a.z,l=Math.hypot(o,s,c);if(l){let t=o>=0?e.minX:e.maxX,a=s>=0?e.minY:e.maxY,u=c>=0?e.minZ:e.maxZ,d=((r.x-t)*o+(r.y-a)*s+(r.z-u)*c)/l,f=(Zd.fogFar-Zd.fogNear)*.1,p=Math.max(0,d+f-i);i+=p*Math.min(1,n/Zd.fogNear)}}return{near:r,far:i}}var nf=e=>e*e*e*(e*(e*6-15)+10),rf=e=>e.y<-5&&Math.hypot((e.x-E.tartarus.x)/52,(e.z-E.tartarus.z)/45)<1;function af({fromPosition:e,fromTarget:t,position:n,target:r}){let i={position:e.clone(),target:t.clone()},a={position:n.clone(),target:r.clone()},o=Math.hypot(r.x-t.x,r.z-t.z),s=rf(t)!==rf(r),l=o>76||s,u=[i];if(l){let e=T.maxY+28;for(let t of[i,a]){let n={position:t.position.clone(),target:t.target.clone()};n.position.y=Math.max(n.position.y,e),n.target.y=Math.max(n.target.y,c.mainLandY+8);let r=u.at(-1);(n.position.distanceTo(r.position)>.01||n.target.distanceTo(r.target)>.01)&&u.push(n)}}let d=u.at(-1);(a.position.distanceTo(d.position)>.01||a.target.distanceTo(d.target)>.01)&&u.push(a),u.length===1&&u.push(a);let f=u.slice(1).map((e,t)=>Math.max(1,e.position.distanceTo(u[t].position),e.target.distanceTo(u[t].target))),p=f.reduce((e,t)=>e+t,0),m=0,h=f.map((e,t)=>{let n=m;return m+=e/p,{from:u[t],to:u[t+1],start:n,end:m}});return h.at(-1).end=1,{position:a.position,target:a.target,segments:h,kind:l?`crossing`:`local`,duration:l?Math.min(2100,1400+o*1.3):850}}function of(e,t,n,r){let i=dn.clamp(Number.isFinite(t)?t:0,0,1),a=e.segments.find(e=>i<=e.end)||e.segments.at(-1),o=nf(dn.clamp((i-a.start)/(a.end-a.start),0,1));return n.lerpVectors(a.from.position,a.to.position,o),r.lerpVectors(a.from.target,a.to.target,o),i===1}var sf=4800,cf=Math.PI*2,lf=Math.PI*(3-Math.sqrt(5));function uf(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0,t/4294967296)}function df(e,t){if(!Number.isFinite(e))throw TypeError(`${t} must be finite.`);return e}function ff(e,t){let n=t.map(e=>Math.max(0,Number(e.count??e.weight??1))||0),r=n.reduce((e,t)=>e+t,0);if(!r&&e)throw Error(`A nonempty population needs a positive district or route weight.`);let i=n.map(t=>r?e*t/r:0),a=i.map(Math.floor),o=e-a.reduce((e,t)=>e+t,0),s=i.map((e,t)=>({index:t,fraction:e-a[t]})).sort((e,t)=>t.fraction-e.fraction||e.index-t.index);for(let e=0;e<o;e++)a[s[e].index]++;return a}function pf(e){if(!e.id||!Array.isArray(e.points)||e.points.length<2)throw TypeError(`A procession route needs an id and at least two points.`);let t=e.points.map(t=>{if(!Array.isArray(t)||t.length!==3)throw TypeError(`Invalid point on ${e.id}.`);return t.map(t=>df(t,`Route ${e.id} coordinate`))}),n=[0];for(let r=1;r<t.length;r++){let i=t[r-1],a=t[r],o=Math.hypot(a[0]-i[0],a[1]-i[1],a[2]-i[2]);if(o<.001)throw Error(`Route ${e.id} has a zero-length segment.`);n.push(n.at(-1)+o)}let r=Math.max(.5,df(e.width??5,`Route ${e.id} width`));return{...e,points:t,width:r,cumulative:n,length:n.at(-1),speed:Math.max(0,df(e.speed??.5,`Route ${e.id} speed`))}}function mf(e,t,n=0,r={}){let i=e.length*2,a=(t%i+i)%i,o=a<=e.length,s=o?a:i-a,c=1;for(;c<e.points.length-1&&s>e.cumulative[c];)c++;let l=e.points[c-1],u=e.points[c],d=Math.min(1,Math.max(0,(s-e.cumulative[c-1])/(e.cumulative[c]-e.cumulative[c-1]))),f=u[0]-l[0],p=u[2]-l[2],m=Math.hypot(f,p)||1;return r.x=l[0]+f*d+p/m*n,r.y=l[1]+(u[1]-l[1])*d,r.z=l[2]+p*d-f/m*n,r.heading=Math.atan2(f,p)+(o?0:Math.PI),r}function hf(e,t,n={}){return e.route?(mf(e.route,e.distance+Math.max(0,t)*e.speed,e.lateral,n),n.y+=Math.sin(t*1.5+e.phase)*.025,n.heading+=Math.sin(t*.43+e.phase)*.035):(n.x=e.x,n.y=e.y,n.z=e.z,n.heading=e.heading),n}function gf({districts:e=[],routes:t=[],total:n=sf,seed:r=3173}={}){if(!Number.isInteger(n)||n<0||n>2e4)throw RangeError(`Population total must be an integer from 0 to 20000.`);let i=t.map(pf),a=[...e,...i];if(new Set(a.map(e=>e.id)).size!==a.length)throw Error(`Population district and route ids must be unique.`);if(n&&!a.length)throw Error(`Population needs at least one supported district or route.`);let o=ff(n,a),s=uf(r),c=[],l=[],u=(e,t)=>({id:`${e}:${t}`,zoneId:e,height:1.5+s()*.33,width:.86+s()*.24,phase:s()*cf,tone:Math.floor(s()*4),silhouette:Math.floor(s()*3)});return e.forEach((e,t)=>{let n=o[t],r=df(e.x,`District x`),i=df(e.y,`District y`),a=df(e.z,`District z`),d=df(e.radiusX,`District x radius`),f=df(e.radiusZ,`District z radius`);if(!e.id||d<=0||f<=0)throw Error(`A population district needs an id and positive radii.`);let p=Math.max(0,Math.min(.95,e.minRadius??0));l.push({id:e.id,kind:`district`,count:n});for(let t=0;t<n;t++){let o=u(e.id,t),l=!1;for(let c=0;c<40;c++){let u=c?s():(t+.35+s()*.3)/Math.max(1,n),m=Math.sqrt(p*p+u*(1-p*p)),h=t*lf+(s()-.5)*.38+c*1.7;if(o.x=r+Math.cos(h)*d*m,o.y=i,o.z=a+Math.sin(h)*f*m,!(e.exclusions||[]).some(e=>Math.hypot(o.x-e.x,o.z-e.z)<e.radius)){l=!0;break}}if(!l)throw Error(`No supported placement for soul in ${e.id}.`);o.heading=s()*cf,o.kind=`waiting`,o.route=null,c.push(o)}}),i.forEach((t,n)=>{let r=o[e.length+n],i=Math.max(1,Math.floor(t.width/1.15)),a=Math.max(1,Math.ceil(r/i));l.push({id:t.id,kind:`procession`,count:r});for(let e=0;e<r;e++){let n=u(t.id,e),r=e%i,o=Math.floor(e/i);n.kind=`walking`,n.route=t,n.distance=(o+.25+s()*.3)/a*t.length,r%2&&(n.distance=t.length*2-n.distance),n.lateral=((r+.5)/i-.5)*t.width*.88+(s()-.5)*.22,n.speed=t.speed*(.88+s()*.24),hf(n,0,n),c.push(n)}}),{total:c.length,records:c,routes:i,distribution:l,seed:r}}function _f(e,t=48){let n=e.records.filter(e=>e.route),r=Math.max(0,Math.min(n.length,Math.floor(t)));if(r===n.length)return n;let i=[];for(let e=0;e<r;e++)i.push(n[Math.floor((e+.5)*n.length/r)]);return i}var vf=[`#c5b9a5`,`#a79b88`,`#d5c9b8`,`#8e8577`],yf=1.7;function bf(){let e=new sa(.17,.31,1.16,5,1,!0);e.translate(0,.72,0);let t=new Ao(.2,0);t.scale(.86,1.06,.86),t.translate(0,1.48,0);let n=[e,t].map(e=>e.index?e.toNonIndexed():e.clone()),r=Vd(n,!1);return e.dispose(),t.dispose(),n.forEach(e=>e.dispose()),r}function xf(){let e=new fi;return e.setAttribute(`position`,new Q([-.31,.12,0,.31,.12,0,.19,1.28,0,-.31,.12,0,.19,1.28,0,-.19,1.28,0,0,1.7,0,-.18,1.48,0,0,1.27,0,0,1.7,0,0,1.27,0,.18,1.48,0],3)),e.computeVertexNormals(),e}function Sf({parent:e,webgl:t=!0,districts:n=[],routes:r=[],total:i=sf,seed:a=3173}={}){if(!e?.isObject3D)throw TypeError(`The population needs a native Three.js parent.`);let o=gf({districts:n,routes:r,total:i,seed:a}),s=new Z;s.name=`underworld-population`,e.add(s);let c=new Z;c.name=`waiting-and-distant-souls`,s.add(c);let l=new Z;l.name=`processions`,s.add(l);let u=new Set,d=new Set,f=[],p=new lr,m={},h=new gr,g=t?o.records.filter(e=>e.route):_f(o,48),_=new Set(g.map(e=>e.id)),v=o.records.filter(e=>!_.has(e.id)),y=t?bf():xf();u.add(y);let b=new wi({color:`#ffffff`,side:2,vertexColors:!t});d.add(b);let x=[],S=null,C=!1,w=0,T=null;function E(e,n){hf(e,n,m),p.position.set(m.x,m.y,m.z),p.rotation.set(0,m.heading+(t?0:Math.PI/4),0);let r=e.height/yf;p.scale.set(r*e.width,r,r*(e.silhouette===1?.82:1)),p.updateMatrix()}function D(e,t,n){if(!e.length)return null;let r=new Ji(y,b,e.length);return r.name=n?`walking-soul-instances`:`waiting-soul-instances`,r.castShadow=!1,r.receiveShadow=!1,n&&r.instanceMatrix.setUsage(St),e.forEach((e,t)=>{E(e,0),r.setMatrixAt(t,p.matrix),r.setColorAt(t,h.set(vf[e.tone]))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.frustumCulled=!n,n||(r.computeBoundingBox(),r.computeBoundingSphere()),t.add(r),r}if(t)D(v,c,!1),S=D(g,l,!0);else{let e=new Map;for(let t of v){let n=`${Math.floor(t.x/28)}:${Math.floor(t.z/28)}`;e.has(n)||e.set(n,[]),e.get(n).push(t)}let t=y.getAttribute(`position`);for(let[n,r]of e){let e=new Float32Array(r.length*t.array.length),i=new Float32Array(e.length),a=new X;r.forEach((n,r)=>{E(n,0),h.set(vf[n.tone]);let o=r*t.array.length;for(let n=0;n<t.count;n++)a.fromBufferAttribute(t,n).applyMatrix4(p.matrix),a.toArray(e,o+n*3),h.toArray(i,o+n*3)});let o=new fi;o.setAttribute(`position`,new Qr(e,3)),o.setAttribute(`color`,new Qr(i,3)),o.computeVertexNormals(),o.computeBoundingBox(),o.computeBoundingSphere(),u.add(o);let s=new Ii(o,b);s.name=`soul-cohort-${n}`,s.userData.population=r.length,s.castShadow=s.receiveShadow=!1,c.add(s)}let n=vf.map(e=>{let t=new wi({color:e,side:2});return d.add(t),t});for(let e of g){let t=new Ii(y,n[e.tone]);t.name=`walking-soul-${e.id}`,t.userData.motionKind=`procession`,t.castShadow=t.receiveShadow=!1,E(e,0),t.position.copy(p.position),t.rotation.copy(p.rotation),t.scale.copy(p.scale),l.add(t),f.push(t),x.push({object:t,record:e})}}function O(e=0){if(!C&&Number.isFinite(e)&&e!==T){if(T=e,w++,t&&S)g.forEach((t,n)=>{E(t,e),S.setMatrixAt(n,p.matrix)}),S.instanceMatrix.needsUpdate=!0;else for(let{object:t,record:n}of x)E(n,e),t.position.copy(p.position),t.rotation.copy(p.rotation),t.scale.copy(p.scale)}}function k(){return{total:o.total,represented:o.total,animated:g.length,waiting:v.length,renderer:t?`instanced-mesh`:`merged-vector-silhouettes`,routes:o.routes.length,districts:n.length,staticBatches:c.children.length,movingBatches:t?Number(!!S):x.length,triangles:y.getAttribute(`position`).count/3*o.total,distribution:o.distribution.map(e=>({...e})),updates:w,destroyed:C}}function A(){if(!C){C=!0,s.removeFromParent(),u.forEach(e=>e.dispose()),d.forEach(e=>e.dispose());for(let e of[...c.children,...l.children])e.dispose?.();s.clear(),c.clear(),l.clear(),x.length=f.length=0}}return{root:s,staticRoot:c,motionRoots:f,update:O,getInfo:k,dispose:A}}function Cf({parent:e,webgl:t=!0}){let n=new Z;n.name=`sovereign-underworld`,e.add(n);let r=[],i=[],a=new Set,o=(e,t={})=>{let n=new qo({color:e,roughness:.93,flatShading:!0,...t});return a.add(n),n},s={basalt:o(`#252522`),charcoal:o(`#171916`),cutStone:o(`#353732`),stone:o(`#77796d`),bone:o(`#c6c0ac`),ivory:o(`#ddd3ba`),gold:o(`#ac8851`,{metalness:t?.46:0,roughness:.66}),bronze:o(`#6b5537`,{metalness:t?.36:0,roughness:.78}),black:o(`#10120f`),clay:o(`#5c4031`),vermilion:o(`#EF4B32`),ore:o(`#d1b57a`,{emissive:`#8d6632`,emissiveIntensity:.12}),mistRock:o(`#3e4139`)},c=(e,t,n,r=0,i=0,a=0,o)=>{let s=new Ii(t,n);return s.position.set(r,i,a),o&&s.rotation.set(...o),s.castShadow=s.receiveShadow=!0,e.add(s),s},l=(e,t,n,r,i,a=0,o=0,s=0,l)=>c(e,new aa(t,n,r),i,a,o,s,l),u=(e,n,r,i,a,o,s,l)=>c(e,new aa(n,r,i,t?1:Math.ceil(n/5),1,t?1:Math.ceil(i/5)),a,o,s,l),d=(e,t,n,r,i,a=0,o=0,s=0,l=10,u)=>c(e,new sa(t,n,r,l),i,a,o,s,u),f=(e,t,n,r,i,a,o)=>{let s=c(e,new Oo(t,0),n,r,i,a);return o&&s.scale.set(...o),s},p=e=>{let t=new Z;return t.name=e,n.add(t),i.push(t),t};function m(e,n=!1){e.updateWorldMatrix(!0,!0);let i=e.matrixWorld.clone().invert(),a=new Map,o=[];e.traverse(e=>{if(!e.isMesh)return;let t=e.geometry.clone();if(t.applyMatrix4(new In().multiplyMatrices(i,e.matrixWorld)),t.index){let e=t.toNonIndexed();t.dispose(),t=e}t.getAttribute(`normal`)||t.computeVertexNormals(),t.getAttribute(`uv`)||t.setAttribute(`uv`,new Q(new Float32Array(t.getAttribute(`position`).count*2),2));for(let e of Object.keys(t.attributes))[`position`,`normal`,`uv`].includes(e)||t.deleteAttribute(e);a.has(e.material)||a.set(e.material,[]),a.get(e.material).push(t),o.push(e)}),o.forEach(e=>{e.removeFromParent(),e.geometry.dispose()});for(let[r,i]of a){let a=Vd(i,!1);if(i.forEach(e=>e.dispose()),a){let i=c(e,a,r);n&&!t&&(i.renderOrder=-8.6,i.userData.preserveRenderOrder=!0)}}r.push(e)}function h(e,t,n,r,i,a=r){let o=new X(...t),s=new X(...n),c=s.clone().sub(o),u=l(e,r,c.length(),a,i);return u.position.copy(o).add(s).multiplyScalar(.5),u.quaternion.setFromUnitVectors(new X(0,1,0),c.normalize()),u}function g(e,t,n,r,i,a,o,s){let l=new Ba;l.moveTo(-t/2,0),l.lineTo(t/2,0),l.lineTo(0,n),l.closePath();let u=new To(l,{depth:r,bevelEnabled:!1});return u.translate(0,0,-r/2),c(e,u,i,a,o,s)}function _(e,t,n,r,i,a=1.1,o=!1){l(e,a*3.1,.65,a*3.1,s.basalt,t,r+.325,n),d(e,a*1.3,a*1.46,.45,s.stone,t,r+.85,n,12);let u=new sa(a*.84,a,i-2.3,20,1),f=u.getAttribute(`position`);for(let e=0;e<f.count;e++){let t=f.getX(e),n=f.getZ(e),r=1+.045*Math.cos(Math.atan2(n,t)*10);f.setX(e,t*r),f.setZ(e,n*r)}u.computeVertexNormals(),c(e,u,s.bone,t,r+1.3+(i-2.3)/2,n),d(e,a*1.35,a*.88,.55,o?s.gold:s.ivory,t,r+i-.75,n,12),l(e,a*3.1,.55,a*2.8,s.bone,t,r+i-.21,n);for(let c of[-1,1]){let l=t+c*a*1.25;d(e,a*.43,a*.43,a*.48,o?s.gold:s.stone,l,r+i-.55,n+a*1.01,8,[Math.PI/2,0,0]),d(e,a*.19,a*.19,a*.49,s.basalt,l,r+i-.55,n+a*1.02,8,[Math.PI/2,0,0])}}function v(e,t,n,r,i,a,o=s.gold){for(let s=0;s<i;s++){let i=t+s*a*2.2;l(e,a*1.7,a*.18,.12,o,i,n+a*.6,r),l(e,a*.18,a*1.2,.12,o,i-a*.76,n,r),l(e,a*1.3,a*.18,.12,o,i-a*.2,n-a*.6,r),l(e,a*.18,a*.65,.12,o,i+a*.36,n-a*.22,r)}}function y(e,t,n,r,i=1,a=!1){let o=new ko([[0,0],[.42,.08],[.24,.24],[.53,.65],[.62,1.3],[.48,1.66],[.18,1.9],[.13,2.45],[.3,2.54],[.3,2.7]].map(([e,t])=>new Y(e*i,t*i)),8);c(e,o,a?s.bone:s.clay,t,n,r),d(e,.305*i,.305*i,.11*i,s.bronze,t,n+2.58*i,r,8),d(e,.547*i,.55*i,.17*i,a?s.basalt:s.bone,t,n+1.42*i,r,8),h(e,[t+.16*i,n+2.3*i,r],[t+.58*i,n+1.9*i,r],.11*i,a?s.bone:s.clay),h(e,[t+.58*i,n+1.9*i,r],[t+.51*i,n+1.45*i,r],.11*i,a?s.bone:s.clay)}let b=T.maxX-T.minX,x=T.minZ-110,S=p(`cavern-royal-backwall`);for(let e=0;e<22;e++){let t=T.minX-15+e*(b+30)/21,n=108+e*37%86,r=x-e*11%29,i=f(S,1,e%3?s.charcoal:s.basalt,t,n*.47,r,[23,n*.65,27]);i.rotation.y=e*.37,l(S,15+e%3*5,n*.78,17,s.cutStone,t-8,n*.35,r+17,[0,.15*Math.sin(e),.03*Math.sin(e*1.3)]),f(S,1,s.charcoal,t+5,n+28,r-8,[30,27,41]),e%3==0&&f(S,1,s.black,t,193,r+11,[13,63,19])}m(S,!0);for(let e of[-1,1]){let t=p(e<0?`cavern-west-escarpment`:`cavern-east-escarpment`);for(let n=0;n<20;n++){if(e<0&&n>=5&&n<=13)continue;let r=e>0?T.minZ+5+n*(T.maxZ-T.minZ+15)/19:n<5?T.minZ+5+n*(-290-(T.minZ+5))/4:85+(n-14)*(T.maxZ+20-85)/5,i=(e<0?T.minX-110:T.maxX+110)+e*(n*7%21),a=90+n*29%80,o=f(t,1,n%3?s.basalt:s.charcoal,i,a*.36,r,[27,a*.62,22]);o.rotation.y=n*.29,l(t,18,a*.8,15,s.cutStone,i-e*13,a*.34,r-5,[0,e*.23,.05*e]),n<8&&f(t,1,s.black,i-e*7,195+n%3*14,r,[30,40,27])}m(t,!0)}let C=p(`hanging-vault-and-distant-depth`);for(let e=0;e<10;e++){let t=T.minX+85+e*(b-170)/9,n=T.minZ-155-e%3*15;f(C,1,s.black,t,238+e%4*13,n,[72,35,75]),d(C,17,1,57+e%4*18,e%2?s.charcoal:s.basalt,t,184,n+30,5,[0,0,.12*Math.sin(e)])}for(let e=0;e<8;e++){let t=T.minX+100+e*(b-200)/7,n=T.minZ-85-e%2*14;l(C,39,9,27,s.charcoal,t,21,n);for(let r=0;r<4;r++)l(C,2.4,22+e%3*4,2.8,s.stone,t-12+r*8,37,n+8);l(C,36,2.5,5,s.cutStone,t,49+e%3*2,n+8)}m(C,!0);let w=p(`palace-of-the-two-sovereigns`);function E(e,t,n,r,i,a,o){let s=(e-n)/2;for(let e of[-1,1])u(w,s,1,t,o,20+e*(n+s)/2,i-.5,-126);let c=-126-t/2,l=-126+t/2,d=a-r/2,f=a+r/2;u(w,n,1,d-c,o,20,i-.5,(c+d)/2),u(w,n,1,l-f,o,20,i-.5,(l+f)/2)}E(103,65,98,61,26,-126,s.basalt),E(98,61,93,57,27,-126,s.basalt),E(93,57,77,43,28,-128,s.cutStone),u(w,77,.2,43,s.basalt,20,27.9,-128);for(let e of[-1,1]){let t=20+e*44;u(w,9,3,58,s.charcoal,t,29.5,-126);for(let e=0;e<6;e++)_(w,t,-151+e*9.6,31,26,1.13,e%2==0);l(w,10.5,2,61,s.cutStone,t,58,-126),l(w,11.5,.55,62,s.gold,t,59.3,-126),l(w,12.5,1.2,63,s.basalt,t,60.2,-126);for(let n=0;n<5;n++){let r=-149+n*11;l(w,.8,8.8,5.6,s.black,t-e*4.7,35.4,r),l(w,1,.42,6.2,s.bronze,t-e*5,40.1,r)}}u(w,84,4,10,s.basalt,20,30,-151);for(let e=0;e<7;e++)_(w,-18+e*12.7,-149.7,32,27,1.4,!0);l(w,87,3.1,12,s.cutStone,20,60.7,-151),l(w,89,.6,13,s.gold,20,62.6,-151),g(w,91,13,13,s.basalt,20,63,-151),g(w,76,9.7,.24,s.bronze,20,64.1,-144.35),g(w,68,8,.25,s.charcoal,20,64.6,-144.13),h(w,[-25.5,63,-144.1],[20,76,-144.1],.7,s.gold,.65),h(w,[20,76,-144.1],[65.5,63,-144.1],.7,s.gold,.65),v(w,-18,60.4,-144.85,12,2.9,s.bone),d(w,3.05,3.05,.35,s.bone,20,68.8,-143.8,16,[Math.PI/2,0,0]),d(w,2.4,2.4,.4,s.charcoal,20,68.8,-143.55,12,[Math.PI/2,0,0]),f(w,1.5,s.vermilion,20,68.4,-143.2,[1.05,1.15,.27]);for(let e=-1;e<=1;e++)d(w,.02,.22,.8,s.gold,20+e*.37,70.1,-143.2,4,[0,0,-e*.3]);for(let e of[-1,1]){let t=20+e*49;l(w,8.7,48,11,s.charcoal,t,49,-153),l(w,9.8,1.6,12.2,s.gold,t,73.5,-153),l(w,7.4,2.7,9.5,s.basalt,t,75.6,-153),g(w,9.8,5,11.5,s.cutStone,t,77,-153);for(let e=0;e<3;e++)l(w,.45,34,1.1,s.bronze,t-2.3+e*2.3,50,-147.15)}for(let e of[-1,1]){let t=20+e*24;l(w,7,3.5,7,s.basalt,t,29.75,-102),y(w,t,31.5,-102,2.4,!0);for(let t=0;t<3;t++){let n=20+e*(31+t*5.5);l(w,3.4,.7,4.2,s.cutStone,n,28.35,-103),y(w,n,28.7,-103,1.05,t%2==0)}}for(let e=0;e<36;e++){let t=3.4+(e+1)*.6,n=-54-e*1.2;l(w,30,t-3.4,1.36,s.cutStone,20,3.4+(t-3.4)/2,n),l(w,30,.15,1.36,e%4==0?s.bone:s.stone,20,t+.07,n);for(let r of[-1,1])l(w,2.2,t-3.4+2.1,1.45,s.basalt,20+r*17,3.4+(t-3.4+2.1)/2,n),e%6==0&&(l(w,3,1,3,s.bronze,20+r*17,t+2.3,n),d(w,1,.48,1.2,s.gold,20+r*17,t+3.3,n,8))}for(let e=0;e<6;e++)l(w,30-e*.2,.5,1.2,s.stone,20,25.25+e*.5,-96.8-e*1.1);m(w);let D=p(`exposed-mineral-veins`);for(let e=0;e<17;e++){let t=e%2?-1:1,n=Math.floor(e/2),r=t<0?-5-n%5*7.2:45+n%4*7.8,i=-84-Math.floor(n/5)*4,a=4.5+e%4*1.5;f(D,1,s.basalt,r,a,i,[5.3,5+e%3*2.2,5]);for(let e=0;e<3;e++)h(D,[r-2.2+e*1.3,a+2.1,i+4.2],[r-.9+e*1.4,a+5.3+e%2,i+3.6],.22,s.ore,.14);e%3==0&&(d(D,0,1.4,7,s.bronze,r+2,a+4.5,i+2,5,[0,0,.35]),d(D,0,.65,4.8,s.ore,r+1.1,a+4.9,i+3.2,5,[0,0,-.26]))}for(let e=0;e<3;e++){let t=[-23,-7,57][e];l(D,6,9,.25,s.black,t,8,-89),l(D,1,10,1,s.bronze,t-3.4,8.2,-88.4),l(D,1,10,1,s.bronze,t+3.4,8.2,-88.4),l(D,8,1,1,s.cutStone,t,13.3,-88.4)}m(D);let O=p(`road-of-memory`);for(let e=0;e<24;e++){let t=-166+e%4*9,n=40-Math.floor(e/4)*7,r=4.6+e%4,i=new Z;i.position.set(t,3.4,n),i.rotation.y=.35+(e%3-1)*.12,O.add(i),l(i,4.1,.55,2.5,s.basalt,0,.275,0),l(i,2.8,r,.82,s.stone,0,.55+r/2,0),l(i,2.15,r-1,.2,s.charcoal,0,.75+r/2,.46),g(i,3.4,1.1,1.3,s.bone,0,r+.55,0),d(i,.47,.47,.16,s.bone,0,r*.73,.62,8,[Math.PI/2,0,0]),l(i,1.1,r*.36,.16,s.bone,0,r*.44,.62),e%4==0&&y(i,2.2,.55,.5,.88,!0)}m(O);for(let e of[-1,1]){let t=p(e<0?`western-rock-cut-necropolis`:`eastern-rock-cut-necropolis`);for(let n=0;n<9;n++){if(e<0&&n>=3&&n<=7)continue;let r=e*(213+n%3*8+(e>0&&n===6?24:0)),i=-160+n*25,a=6+n%3*8,o=new Z;o.position.set(r,a,i),o.rotation.y=e<0?Math.PI/2:-Math.PI/2,t.add(o),l(o,14,19,6,s.basalt,0,9.5,0),l(o,7.5,12,.2,s.black,0,7.7,3.1);for(let e of[-5.4,5.4])_(o,e,3.6,0,15,.76,!1);l(o,14.5,1.2,3,s.stone,0,16,3.5),g(o,16,4.2,3.5,s.cutStone,0,16.6,3.5);for(let e=0;e<4;e++)l(o,14+e*1,.4,1.3,s.cutStone,0,.2-e*.4,4.8+e*1.2)}m(t)}let k=p(`bronze-underworld-boundaries`);for(let[e,t,n]of[[-72,41,0],[64,-17,.3],[75,-43,.5]]){let r=new Z;r.position.set(e,3.4,t),r.rotation.y=n,k.add(r);for(let e of[-1,1]){l(r,2.2,13,3.4,s.basalt,e*6.3,6.5,0),l(r,3,.8,4,s.gold,e*6.3,13.2,0);for(let t=0;t<4;t++)l(r,.18,9,.15,s.bronze,e*6.3-.6+t*.4,6.8,1.77)}l(r,15.5,1.4,3.5,s.cutStone,0,14.2,0),v(r,-5.5,14.1,1.82,6,.9,s.gold)}m(k);let A=0,j=0;return n.traverse(e=>{e.isMesh&&(j++,A+=(e.geometry.index?.count||e.geometry.getAttribute(`position`).count)/3)}),{root:n,occluders:r,getInfo:()=>({palace:`open-dual-throne-court`,architectureGroups:i.length,triangles:A,meshes:j})}}function wf({parent:e,webgl:t=!0}={}){if(!e?.isObject3D)throw TypeError(`Myth scenes need a Three.js parent.`);let n=new Z;n.name=`myths-of-the-underworld`,e.add(n);let r=new Z;r.name=`myth-stage-architecture`,n.add(r);let i=[],a=[],o=[],s=new Set,c=new Set,l=!1,u=0,d=new Map,p={plouton:[0,6,12],persephone:[0,15,26],orpheus:[0,5,12.5],sisyphus:[2.2,12.7,16.2],tantalus:[0,4,12],ixion:[0,5,10]},m=(e,t)=>o.push({id:e,fn:t}),h=e=>(s.add(e),e),g=(e,n=0,r=!1,i=1)=>{let a=t?new qo({color:e,roughness:.84,metalness:n,transparent:r,opacity:i}):new Jo({color:e,transparent:r,opacity:i});return c.add(a),a},_={basalt:g(`#1c1e1d`),shadow:g(`#343832`),stone:g(`#777567`),bone:g(`#d5cbb6`),face:g(`#c6bea9`),gold:g(`#b19458`,.48),red:g(`#ef4b32`),cloth:g(`#41483f`),leaf:g(`#69715c`),water:g(`#495550`,.14),shade:g(`#acb8ae`,0,!0,.78)},v={box:h(new aa(1,1,1)),cylinder:h(new sa(1,1,1,8)),robe:h(new sa(.42,.74,1,7)),cone:h(new ca(1,1,7)),ico:h(new Oo(1,0)),leaf:h(new Ao(1,0))};function y(e,n,r,i=0,a=0,o=0,s=[1,1,1]){let c=new Ii(n,r);return c.position.set(i,a,o),c.scale.set(...s),c.castShadow=t,c.receiveShadow=t,e.add(c),c}let b=(e,t,n,r,i,a=0,o=0,s=0)=>y(e,v.box,i,a,o,s,[t,n,r]),x=(e,t,n,r,i=0,a=0,o=0)=>y(e,v.cylinder,r,i,a,o,[t,n,t]),S=(e,t,n,r=0,i=0,a=0,o=[1,1,1])=>y(e,v.ico,n,r,i,a,o.map(e=>e*t));function C(e,t,n,r,i){let a=new X(...t),o=new X(...n),s=a.distanceTo(o),c=x(e,r,s,i);return c.position.copy(a).add(o).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new X(0,1,0),o.sub(a).normalize()),c}function w(e){let t=new Z;return t.name=`stage-`+e,t.position.set(...f[e].position),r.add(t),t}function T(e,t=``){let r=new Z;return r.name=`myth-`+e+(t?`-`+t:``),r.position.set(...f[e].position),r.userData.dynamic=!0,n.add(r),i.push(r),r}function E(e,t,n,r=6,i=.34){b(e,i*3,.3,i*3,_.stone,t,.15,n),x(e,i,r,_.bone,t,r/2+.3,n),b(e,i*3,.28,i*3,_.bone,t,r+.3,n),b(e,i*3.5,.18,i*3.5,_.gold,t,r+.53,n)}function D(e,t,n,r,i=1){C(e,[t,n,r],[t,n+i*1.3,r],i*.035,_.gold);for(let a of[-1,1])for(let o=0;o<3;o++){let s=y(e,v.leaf,_.gold,t+a*i*.11,n+i*(.75+o*.18),r,[i*.078,i*.18,i*.072]);s.rotation.z=a*.45}}function O(e,t,n,r,i=.45){S(e,i,_.red,t,n,r,[1,.93,1]);for(let a=0;a<5;a++){let o=a*Math.PI*2/5,s=y(e,v.cone,_.gold,t+Math.cos(o)*i*.25,n+i*.91,r+Math.sin(o)*i*.25,[i*.16,i*.35,i*.16]);s.rotation.z=Math.cos(o)*.3}}function k(e,{name:t,height:n=2.6,robe:r=_.cloth,beard:i=!1,crown:a=!1,seated:o=!1,shade:s=!1}={}){let c=new Z;c.name=t,e.add(c),c.scale.setScalar(n/3.15);let l=s?_.shade:_.face,u=s?_.shade:r;if(o){b(c,1.12,.42,1.22,u,0,.7,.35);for(let e of[-1,1])b(c,.31,.83,.35,u,e*.32,.35,.86),b(c,.35,.14,.64,l,e*.32,.03,1.05)}else{y(c,v.robe,u,0,.65,0,[.92,1.3,.83]);for(let e of[-1,1])b(c,.23,.17,.47,l,e*.27,.03,.14)}let d=new Z;d.position.y=o?1.05:1.25,c.add(d),y(d,v.robe,u,0,.5,0,[.84,1.14,.65]),b(d,.88,.12,.6,s?_.shade:_.gold,0,.16,.01),b(d,1.13,.25,.64,u,0,.96,-.05);let f=new Z;if(f.position.set(0,1.35,0),d.add(f),S(f,.34,l,0,.08,0,[.85,1.1,.85]),S(f,.35,s?_.shade:_.basalt,0,.14,-.14,[.95,1.12,.73]),b(f,.11,.19,.14,l,0,.08,.28),i){let e=y(f,v.cone,_.basalt,0,-.24,.15,[.3,.55,.23]);e.rotation.z=Math.PI}if(a){x(f,.32,.1,_.gold,0,.42,0);for(let e=0;e<5;e++){let t=e*Math.PI*2/5;b(f,.09,.3,.09,_.gold,Math.cos(t)*.27,.6,Math.sin(t)*.27)}}let p=[];for(let e of[-1,1]){let t=new Z;t.position.set(e*.55,.94,0),d.add(t),x(t,.15,.8,u,0,-.35,0),S(t,.16,l,0,-.85,.025),p.push(t)}return{root:c,waist:d,head:f,leftArm:p[0],rightArm:p[1]}}function A(e,t){b(e,4.3,.42,4.2,_.stone,t,.8,0),b(e,3.8,2.1,3.4,_.basalt,t,1.95,-.05),b(e,4,.35,3.6,_.gold,t,3.15,0),b(e,4.05,6.5,.75,_.basalt,t,6,-1.62),b(e,4.4,.34,1,_.gold,t,9.2,-1.62);for(let n of[-1,1])b(e,.25,6.7,.9,_.gold,t+n*1.95,6,-1.6),b(e,.45,1.8,2.7,_.basalt,t+n*2.02,3.4,.35),b(e,.64,.22,2.9,_.gold,t+n*2.02,4.35,.35);for(let n=0;n<3;n++)b(e,5.4+n*1.25,.28,1.25,_.stone,t,.9-n*.28,3.1+n*.75);b(e,3.7,.32,1.7,_.basalt,t,2.05,2.8)}function j(e){let t=[[0,0,0],[.2,.3,0],[.6,.48,.12],[1.05,.38,.33],[1.35,.08,.57]],n=[.03,.12,.21,.33,.5],r=[];for(let e=0;e<t.length-1;e++)for(let i=0;i<7;i++){let a=(e,r)=>[t[e][0]+Math.cos(r/7*Math.PI*2)*n[e]*.5,t[e][1]+Math.sin(r/7*Math.PI*2)*n[e],t[e][2]+n[e]*Math.cos(r/7*Math.PI*2)],o=a(e,i),s=a(e,i+1),c=a(e+1,i),l=a(e+1,i+1);r.push(...o,...s,...c,...s,...l,...c)}let i=h(new fi);i.setAttribute(`position`,new Q(r,3)),i.computeVertexNormals(),y(e,i,_.gold);for(let t=0;t<6;t++)D(e,1.3+Math.cos(t)*.21,.15,.58+Math.sin(t)*.2,.45);O(e,1.3,.3,.74,.17)}{let e=w(`plouton`);b(e,26,.5,18,_.basalt,0,-.05,1),b(e,24,.17,16,_.bone,0,.27,1),b(e,23.6,.08,15.6,_.shadow,0,.4,1);for(let t of[-6,6])A(e,t);for(let t of[-1,1])for(let n=0;n<4;n++)D(e,t*(9.5+n*.55),.5,4.7+n%2*.8,1.1);let t=T(`plouton`,`sovereigns`),n=k(t,{name:`Hades-Plouton`,height:7.3,robe:_.basalt,beard:!0,crown:!0,seated:!0});n.root.position.set(-6,2.25,.6);let r=k(t,{name:`Persephone-enthroned`,height:7,robe:_.bone,crown:!0,seated:!0});r.root.position.set(6,2.3,.6),n.leftArm.rotation.z=-.56,n.leftArm.rotation.x=-.7,n.rightArm.rotation.x=-.3;let i=new Z;i.name=`Hades-cornucopia`,i.position.set(-.25,-.85,.12),i.rotation.y=-Math.PI+.35,i.scale.setScalar(.8),n.leftArm.add(i),j(i);let a=new Z;n.rightArm.add(a),a.position.set(0,-.6,.12),x(a,.05,2.6,_.gold,0,.8,0),S(a,.14,_.gold,0,2.2,0,[1,.8,1.5]),b(a,.54,.055,.17,_.gold,0,2.2,0),y(a,v.cone,_.gold,0,2.23,.19,[.07,.13,.07]).rotation.x=Math.PI/2,r.leftArm.rotation.x=-.8,r.rightArm.rotation.x=-.6,O(r.leftArm,0,-.82,.23,.23),D(r.rightArm,0,-.7,.2,.8),m(`plouton`,e=>{n.head.rotation.y=Math.sin(e*.19)*.08,n.leftArm.rotation.z=-.56+Math.sin(e*.32)*.04,r.head.rotation.y=-.12+Math.sin(e*.22+1)*.07,r.rightArm.rotation.x=-.6+Math.sin(e*.26)*.06})}{let e=w(`persephone`);b(e,27,.7,23,_.basalt,0,-.2,0),b(e,25,.16,21,_.stone,0,.24,0),b(e,2.8,1.05,2.8,_.basalt,0,.85,1.5),b(e,3.1,.18,3.1,_.gold,0,1.47,1.5),O(e,0,2.2,1.5,.7);for(let t of[-10,10])for(let n of[-8,0,8])E(e,t,n,5.4,.27);b(e,22,.65,1.3,_.bone,0,6.3,-8),b(e,22,.14,1.4,_.gold,0,6.7,-8);for(let t of[-2.4,2.4])b(e,1.2,8.4,1.5,_.basalt,t,4.55,-8);b(e,6,1,1.7,_.bone,0,8.7,-8);let t=T(`persephone`,`garden-cycle`),n=[];for(let r of[-6.5,6.5]){C(e,[r,.3,-3],[r+.5,5,-4],.28,_.shadow);for(let i=0;i<4;i++){let a=i*1.55,o=[r+Math.cos(a)*2.6,5.4+i%2*1.3,-4+Math.sin(a)*2.4];C(e,[r+.5,4.1,-4],o,.13,_.shadow);let s=new Z;s.position.set(...o),t.add(s),y(s,v.leaf,_.leaf,0,0,0,[1.55,.6,1.1]),O(s,.45,-.5,.2,.31),n.push(s)}}for(let t of[-7,-5,-3,3,5,7])for(let n of[5,7])D(e,t,.35,n,1.2);let r=k(T(`persephone`,`return`),{name:`Persephone-returning`,height:3.5,robe:_.bone,crown:!0});r.root.position.set(3.6,.4,1),O(r.leftArm,0,-.9,.16,.2),r.leftArm.rotation.x=-.7,m(`persephone`,e=>{let t=.15+.85*(.5+.5*Math.sin(e*.24));n.forEach((n,r)=>{n.scale.setScalar(t),n.rotation.z=Math.sin(e*.35+r)*.045});let i=.5-.5*Math.cos(e*.24);r.root.position.z=2.3-i*6.2,r.root.rotation.y=Math.sin(e*.24)>=0?Math.PI:0,r.waist.rotation.z=Math.sin(e*1.4)*.025,r.rightArm.rotation.x=Math.sin(e*1.4)*.18})}{let e=w(`orpheus`);b(e,33,.55,13,_.basalt,0,-.06,0),b(e,31,.12,5.6,_.stone,0,.28,0);for(let t of[-14,-7,0,7,14])E(e,t,-4.9,6.3,.3);b(e,31,.65,1.5,_.bone,0,7.05,-4.9),b(e,31,.12,1.6,_.gold,0,7.45,-4.9);for(let t of[-14,14])b(e,.6,6.8,1.2,_.basalt,t,3.7,2.3),b(e,.17,6.8,1.28,_.gold,t,3.7,2.3);for(let t=0;t<12;t++)b(e,1.4,.05,3.3,_.bone,-14+t*2.5,.37,0);let t=T(`orpheus`,`last-glance`),n=k(t,{name:`Orpheus`,height:2.65,robe:_.bone}),r=k(t,{name:`Eurydice`,height:2.5,shade:!0}),i=new Z;i.position.set(-.05,-.58,.3),n.leftArm.add(i),n.leftArm.rotation.x=-.65,b(i,.65,.18,.2,_.gold,0,-.15,0);for(let e of[-.3,.3])b(i,.08,.83,.1,_.gold,e,.3,0);b(i,.8,.1,.14,_.gold,0,.73,0);for(let e=0;e<5;e++)b(i,.016,.8,.018,_.bone,-.22+e*.11,.28,0);let a=new Map;n.root.traverse(e=>{if(e.isMesh){if(!a.has(e.material)){let t=e.material.clone();t.transparent=!0,c.add(t),a.set(e.material,t)}e.material=a.get(e.material)}}),m(`orpheus`,e=>{let t=(e+4)%22/22,i=-10+Math.min(1,t/.68)*20;n.root.position.set(i,.42,0),n.root.rotation.y=Math.PI/2,n.waist.rotation.z=Math.sin(e*1.7)*.025,n.rightArm.rotation.x=-.75+Math.sin(e*2.8)*.16,n.head.rotation.y=t<.68?0:-Math.min(1,(t-.68)/.12)*Math.PI*.82,r.root.position.set(i-4.2,.43,.25),r.root.rotation.y=Math.PI/2;let o=t<.73?1:Math.max(0,1-(t-.73)/.16);_.shade.opacity=.78*Math.min(o,t/.06),r.root.visible=t<.9;let s=Math.min(1,t/.06,Math.max(0,(1-t)/.09));a.forEach(e=>{e.opacity=s}),n.root.visible=s>.001})}{let e=w(`sisyphus`);b(e,22,.5,20,_.basalt,0,-.06,0);let t=[[-9,.3,-5],[-9,.3,5],[9,7.3,-5],[9,7.3,5],[9,.3,-5],[9,.3,5]],n=[];for(let[e,r,i]of[[0,1,2],[1,3,2],[0,2,4],[1,5,3],[2,3,4],[3,5,4],[0,4,1],[1,4,5]])n.push(...t[e],...t[r],...t[i]);let r=h(new fi);r.setAttribute(`position`,new Q(n,3)),r.computeVertexNormals(),y(e,r,_.stone);for(let t=0;t<7;t++){let n=-8+t*2.65,r=b(e,.12,.07,9.8,_.gold,n,.3+(n+9)/18*7+.05,0);r.rotation.z=Math.atan(7/18)}let i=T(`sisyphus`,`ascent`),a=S(i,2.05,_.bone,0,0,0,[1.07,1,.93]);a.name=`sisyphus-boulder`;let o=k(i,{name:`Sisyphus`,height:2.7,robe:_.shadow});o.root.rotation.y=Math.PI/2,o.waist.rotation.x=.4,o.leftArm.rotation.x=-1.5,o.rightArm.rotation.x=-1.5;let s=e=>e*e*(3-2*e);m(`sisyphus`,e=>{let t=e%18/18,n=t<.72?s(t/.72):t<.94?1-s((t-.72)/.22):0,r=-6.4+12.8*n;a.position.set(r,.3+(r+9)/18*7+1.96,0),a.rotation.z=-r/2.05;let i=-8.4+12.8*(t<.72?n:t<.8?1:1-s(Math.min(1,(t-.8)/.14)));o.root.position.set(i,.32+(i+9)/18*7,0),o.root.rotation.y=t<.8?Math.PI/2:-Math.PI/2,o.waist.rotation.x=t<.72?.4+Math.sin(e*2.4)*.035:.12,o.leftArm.rotation.x=o.rightArm.rotation.x=t<.72?-1.5:-.3})}{let e=w(`tantalus`);x(e,9.7,.5,_.basalt,0,.05,0),x(e,8.5,.1,_.stone,0,.32,0);let t=y(e,h(new Fo(8.7,.24,4,28)),_.bone,0,.5,0);t.rotation.x=Math.PI/2,C(e,[-4,.35,-4],[-4,5.4,-4],.35,_.shadow),C(e,[-4,3,-4],[-6.5,6,-4.5],.2,_.shadow);let n=x(T(`tantalus`,`retreating-water`),6.8,.06,_.water,0,1.2,0);n.castShadow=!1;let r=T(`tantalus`,`withdrawing-fruit`),i=new Z;i.position.set(-4,5.2,-4),r.add(i),C(i,[0,0,0],[4,.3,3.8],.18,_.shadow),C(i,[1.5,.12,1.7],[5.7,1.2,1.8],.1,_.shadow);for(let e=0;e<5;e++){let t=2.3+e%3*1.2,n=1.9+Math.floor(e/3)*1.8;y(i,v.leaf,_.leaf,t,.5,n,[1.25,.36,.8]),O(i,t,.05,n,.4)}let a=k(T(`tantalus`,`reach`),{name:`Tantalus`,height:3.1,robe:_.bone,beard:!0});a.root.position.set(0,.4,0),a.root.rotation.y=Math.PI,m(`tantalus`,e=>{let t=e%16/16,r=Math.max(0,Math.sin(t*Math.PI*2)),o=Math.max(0,-Math.sin(t*Math.PI*2));a.waist.rotation.x=r*.85,a.leftArm.rotation.x=-.4-r*.8,a.rightArm.rotation.x=-.4-o*2,n.scale.x=n.scale.z=6.8*(1-r*.72),n.position.y=1.2-r*.78,i.rotation.z=o*.36,i.rotation.x=-o*.22})}{let e=w(`ixion`);b(e,18,.6,18,_.basalt,0,0,0),b(e,16,.15,16,_.stone,0,.38,0);for(let t of[-6.8,6.8])b(e,1.8,11,2,_.basalt,t,5.8,-.6),b(e,2.2,.4,2.4,_.gold,t,11.4,-.6);b(e,15,.6,1.6,_.bone,0,11.7,-.6);let t=T(`ixion`,`wheel`),n=new Z;n.position.set(0,6.3,0),t.add(n),n.name=`ixion-wheel`,y(n,h(new Fo(4.9,.27,4,28)),_.gold),y(n,h(new Fo(4.55,.08,3,28)),_.red);for(let e=0;e<8;e++){let t=e*Math.PI/4;C(n,[0,0,0],[Math.cos(t)*4.8,Math.sin(t)*4.8,0],.12,_.shadow)}let r=k(n,{name:`Ixion`,height:3.2,robe:_.bone,beard:!0});r.root.position.set(0,-1.7,.3),r.leftArm.rotation.z=-1.25,r.rightArm.rotation.z=1.25;for(let e of[-1,1])C(n,[e*1.1,.55,.4],[e*3.5,3.4,.1],.04,_.gold),C(n,[e*.35,-1.55,.4],[e*3.4,-3.5,.1],.04,_.gold);m(`ixion`,e=>{n.rotation.z=-e*.17})}for(let e of[...r.children]){e.updateMatrixWorld(!0);let t=e.matrixWorld.clone().invert(),n=new Map,r=[];e.traverse(e=>{if(!e.isMesh)return;let i=e.geometry.clone();if(i.applyMatrix4(new In().multiplyMatrices(t,e.matrixWorld)),i.index){let e=i.toNonIndexed();i.dispose(),i=e}for(let e of Object.keys(i.attributes))[`position`,`normal`].includes(e)||i.deleteAttribute(e);i.getAttribute(`normal`)||i.computeVertexNormals(),n.has(e.material)||n.set(e.material,[]),n.get(e.material).push(i),r.push(e)}),r.forEach(e=>e.removeFromParent());for(let[t,r]of n){let n=h(Vd(r,!1));r.forEach(e=>e.dispose()),n&&y(e,n,t)}a.push(e)}function M(e=0){l||(u=Number.isFinite(e)?Math.max(0,e):0,o.forEach(({id:e,fn:t})=>t(Math.max(0,u+(d.get(e)||0)))))}function N(e,t=0){if(l||!p[e])return!1;let n=Math.max(0,Math.min(2,Math.trunc(Number(t)||0)));return d.set(e,p[e][n]-u),M(u),!0}function P(){let e=0,t=0;return n.traverse(n=>{n.isMesh&&(t++,e+=(n.geometry.index?.count||n.geometry.getAttribute(`position`).count)/3)}),{tableaux:6,movingRoots:i.length,meshes:t,triangles:e,disposed:l}}function F(){l||(l=!0,n.removeFromParent(),s.forEach(e=>e?.dispose()),c.forEach(e=>e.dispose()),o.length=0)}return M(0),{root:n,staticRoot:r,motionRoots:i,occluders:a,update:M,seek:N,getInfo:P,dispose:F}}function Tf({parent:e,webgl:t=!0}={}){if(!e?.isObject3D)throw TypeError(`The shades landscape needs a Three.js parent.`);let n=new Z;n.name=`shades-and-persephone-grove`,e.add(n);let r=new Z;r.name=`shades-landscape-static`,n.add(r);let i=[],a=[],o=[],s=new Set,c=new Set,l=!1,u={flowers:0,poplars:0,willows:0,authoredShades:0},d=e=>(s.add(e),e),f=(e,n={})=>{let r={color:e,side:2,...n},i=t?new qo({roughness:.94,flatShading:!0,...r}):new Jo(r);return c.add(i),i},p={soil:f(`#484b40`),path:f(`#666859`),basalt:f(`#252a26`),bark:f(`#535950`),silver:f(`#b4b4a2`),stone:f(`#878879`),leaf:f(`#626c58`),leafLight:f(`#8b9177`),bone:f(`#d5cbb6`),shade:f(`#a6b0a4`),cloth:f(`#41483f`),gold:f(`#b19458`),water:f(`#293b37`),waterLine:f(`#7c9082`),flower:f(`#ffffff`,{vertexColors:!0})},m={box:d(new aa(1,1,1)),cylinder:d(new sa(1,1,1,6)),taper:d(new sa(.37,1,1,6)),robe:d(new sa(.36,.66,1,6)),ico:d(new Oo(1,0)),leaf:d(new Ao(1,0))},h=(e,t=r)=>{let n=new Z;return n.name=e,t.add(n),n},g=e=>{let t=h(e,n);return t.userData.dynamic=!0,i.push(t),t},_=(e,n,r,i=0,a=0,o=0,s=[1,1,1])=>{let c=new Ii(n,r);return c.position.set(i,a,o),c.scale.set(...s),c.castShadow=t,c.receiveShadow=t,e.add(c),c},v=(e,t,n,r,i,a=0,o=0,s=0)=>_(e,m.box,i,a,o,s,[t,n,r]),y=(e,t,n,r,i,a=p.basalt)=>_(e,m.ico,a,t,n,r,i),b=(e,t,n,r,i=0,a=0,o=0)=>_(e,m.cylinder,r,i,a,o,[t,n,t]);function x(e,t,n,r,i,a=!1){let o=new X(...t),s=new X(...n),c=o.distanceTo(s),l=_(e,a?m.taper:m.cylinder,i,0,0,0,[r,c,r]);return l.position.copy(o).add(s).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new X(0,1,0),s.sub(o).normalize()),l}function S(e,t=0){e.updateWorldMatrix(!0,!0);let n=e.matrixWorld.clone().invert(),r=new Map,i=[];e.traverse(e=>{if(!e.isMesh)return;let t=e.geometry.clone();if(t.applyMatrix4(new In().multiplyMatrices(n,e.matrixWorld)),t.index){let e=t;t=e.toNonIndexed(),e.dispose()}t.getAttribute(`normal`)||t.computeVertexNormals();let a=!!t.getAttribute(`color`);for(let e of Object.keys(t.attributes))e!==`position`&&e!==`normal`&&!(a&&e===`color`)&&t.deleteAttribute(e);r.has(e.material)||r.set(e.material,[]),r.get(e.material).push(t),i.push(e)});for(let e of i)e.removeFromParent();for(let[n,i]of r){let r=Vd(i,!1);if(i.forEach(e=>e.dispose()),r){let i=_(e,d(r),n);i.renderOrder=t,i.userData.preserveRenderOrder=!0}}}function C(e,t,n,r=3.43,i=p.path){let a=[];for(let e=1;e<t.length;e++){let[i,o]=t[e-1],[s,c]=t[e],l=s-i,u=c-o,d=Math.hypot(l,u),f=Math.ceil(d/4),p=-u/d*n/2,m=l/d*n/2;for(let e=0;e<f;e++){let t=e/f,n=(e+1)/f,s=[i+l*t+p,r,o+u*t+m],c=[i+l*t-p,r,o+u*t-m],d=[i+l*n+p,r,o+u*n+m],h=[i+l*n-p,r,o+u*n-m];a.push(...s,...d,...c,...c,...d,...h)}}let o=d(new fi);o.setAttribute(`position`,new Q(a,3)),o.computeVertexNormals(),_(e,o,i)}function w(e,t,n){let r=1/0;for(let i=1;i<n.length;i++){let[a,o]=n[i-1],[s,c]=n[i],l=s-a,u=c-o,d=Math.max(0,Math.min(1,((e-a)*l+(t-o)*u)/(l*l+u*u)));r=Math.min(r,Math.hypot(e-a-l*d,t-o-u*d))}return r}function T(e){let t=e>>>0;return()=>(t=1664525*t+0x3c6ef35f>>>0,t/4294967296)}function E(){let e=[],t=[],n=new gr(`#757c65`),r=new gr(`#d2c9ad`);function i(n,r,i,a){e.push(...n,...r,...i);for(let e=0;e<3;e++)t.push(a.r,a.g,a.b)}i([-.018,0,0],[.018,0,0],[.012,.87,0],n),i([-.018,0,0],[.012,.87,0],[-.012,.87,0],n),i([0,0,-.018],[0,.87,.012],[0,0,.018],n),i([0,0,-.018],[0,.87,-.012],[0,.87,.012],n),i([0,.05,0],[-.27,.53,.05],[-.11,.16,.06],n),i([0,.02,0],[.31,.4,-.05],[.12,.08,-.12],n);for(let[e,t,n,a]of[[0,.88,0,.17],[.13,.58,.04,.135]])for(let o=0;o<6;o++){let s=o*Math.PI/3,c=[e+Math.cos(s)*a,t+.035,n+Math.sin(s)*a],l=[e+Math.cos(s+.4)*a*.39,t,n+Math.sin(s+.4)*a*.39];i([e,t-.045,n],c,l,r)}let a=d(new fi);return a.setAttribute(`position`,new Q(e,3)),a.setAttribute(`color`,new Q(t,3)),a.computeVertexNormals(),a}m.flower=E();let D=h(`asphodel-native-meadow`),O=h(`asphodel-bare-paths`),k=[[-34,-24],[-58,-38],[-77,-48],[-98,-43],[-121,-34],[-146,-30],[-170,-17],[-187,-10]],A=[[-77,-48],[-84,-61],[-84,-76],[-95,-91],[-106,-101]];C(O,k,3.5),C(O,A,2.6,3.435,p.soil);let j=T(0x41535048),M=(e,t)=>e>-151&&e<-109&&t>-91&&t<-62||Math.hypot(e+77,t+48)<5.4||w(e,t,k)<2.5||w(e,t,A)<2;for(let e=0;e<790;e++){let e=-161+j()*119,t=-101+j()*92;if(M(e,t)||Math.sin((e+t*.62)*.095)<-.4&&j()<.75)continue;let n=.48+j()*.52,r=_(D,m.flower,p.flower,e,3.48,t,[n,n,n]);r.rotation.y=j()*Math.PI*2,u.flowers++}for(let[e,t,n]of[[-161,-8,1.4],[-146,-9,1],[-58,-8,1.1],[-43,-60,1.3],[-45,-85,1.8],[-112,-107,1.2],[-157,-57,1]])y(D,e,3.8,t,[n*1.7,n*.7,n],p.bark),y(D,e+n*1.9,3.65,t+.8,[n,n*.35,n*.65],p.basalt);let N=g(`asphodel-Hermes-guide`);N.position.set(-77,3.55,-48);let P=h(`Hermes-Psychopompos`,N);P.rotation.y=-.46,_(P,m.robe,p.cloth,0,1.45,0,[.8,1.55,.7]),v(P,1.02,.29,.6,p.cloth,0,2.26,-.03);for(let e of[-1,1])b(P,.14,1.13,p.bone,e*.26,.58,0),v(P,.29,.16,.54,p.bark,e*.26,.08,.15),_(P,m.leaf,p.gold,e*.43,.31,-.05,[.12,.29,.065]).rotation.z=-e*.7;let F=h(`Hermes-head`,P);F.position.set(0,2.76,0),y(F,0,0,0,[.3,.38,.29],p.bone),b(F,.54,.08,p.bark,0,.31,0),y(F,0,.37,-.02,[.32,.15,.29],p.cloth);let I=h(`Hermes-guiding-arm`,P);I.position.set(-.53,2.2,0),x(I,[0,0,0],[-.56,-.14,.19],.12,p.bone),x(I,[-.56,-.14,.19],[-.93,.1,.3],.105,p.bone),y(I,-.98,.1,.31,[.14,.11,.12],p.bone),x(P,[.49,2.15,0],[.68,1.31,.22],.12,p.bone),b(P,.045,3.1,p.gold,.72,1.65,.26),_(P,d(new Fo(.22,.032,3,10)),p.gold,.72,3.24,.26,[1,.84,1]),b(P,.045,.44,p.gold,.72,3.34,.26),o.push(e=>{F.rotation.y=-.18+Math.sin(e*.31)*.16,I.rotation.z=-.12+Math.sin(e*.42)*.09,P.rotation.y=-.46+Math.sin(e*.19)*.04});function L(e,t,n,r,i=0,a=1.7){let o=h(t,e);o.position.set(n,3.55,r),o.rotation.y=i,o.scale.setScalar(a/1.7),_(o,m.robe,p.shade,0,.66,0,[.45,1.22,.39]),y(o,0,1.47,0,[.18,.24,.18],p.bone);for(let e of[-1,1])x(o,[e*.21,1.12,0],[e*.31,.53,.13],.065,p.shade);return u.authoredShades++,o}for(let[e,t,n,r]of[[0,-80,-44,.75],[1,-83,-42,1.1],[2,-85,-46,.6]]){let i=L(g(`asphodel-near-shade-`+e),`Shade-listening-`+e,t,n,r,1.65+e*.06);o.push(t=>{i.position.y=3.55+Math.sin(t*.51+e*2)*.055,i.rotation.y=r+Math.sin(t*.28+e)*.08})}for(let[e,t]of[[-71,-53],[-69,-56],[-89,-51]])L(D,`Meadow-silent-shade`,e,t,-.5);let R=h(`persephone-grove-native-trees`),ee=h(`persephone-grove-shore`),te=[[-187,-10],[-195,-9],[-201,-5],[-208,3],[-218,8]],z=[[-201,-5],[-202,-16],[-199,-28],[-201,-37]];C(ee,te,3.6),C(ee,z,2.7,3.435,p.soil);let ne=[[-227,-21],[-220,-17],[-218,-9],[-220,-1],[-217,7],[-221,16],[-229,18]];C(ee,ne,7,3.455,p.water);for(let e=0;e<ne.length-1;e++){let[t,n]=ne[e];y(R,t+4,3.8,n,[1.2,.45,1.7],p.bark)}function B(e,t,n,r=0){u.poplars++;let i=h(`Grove-poplar-`+u.poplars,R);i.position.set(e,3.4,t);let a=r*n;x(i,[0,0,0],[a,n*.76,.35],.63,p.silver,!0);for(let e of[-1,1])x(i,[0,n*.34,.06],[a+e*2.05,n*.68,-.2],.24,p.bark,!0),x(i,[0,.35,0],[e*2.15,.05,e*.8],.25,p.bark,!0);for(let e=0;e<3;e++)v(i,.24,.12,.075,p.bark,-.1,3.5+e*3.1,.54);for(let r=0;r<4;r++){let o=n*(.47+r*.135),s=r===3?1.55:2.5-r*.17;y(i,a*o/n+Math.sin(r+e)*.4,o,Math.cos(r+t)*.3,[s,n*.17,s*.74],r%3?p.leaf:p.leafLight)}}[[-221,-34,30,-.035],[-193,-35,34,.025],[-184,-31,27,.035],[-176,-25,26,-.02],[-173,-17,31,-.025],[-177,-1,28,.025],[-183,9,32,.02],[-195,15,30,-.025],[-207,15,27,-.03],[-222,14,29,.025],[-226,-9,33,.02],[-219,-24,24,-.03],[-209,-25,31,.02],[-191,-24,29,-.02],[-186,-15,25,.03],[-213,5,28,-.025]].forEach(e=>B(...e));function V(e,t,n,r,i){let a=[];for(let o=0;o<6;o++){let s=o/6,c=(o+1)/6,l=e=>[t[0]+Math.sin(e*Math.PI*.7)*r,t[1]-n*e,t[2]+Math.sin(e*2.8)*.45],u=l(s),d=l(c),f=.38*(1-s*.75);if(a.push(u[0]-f,u[1],u[2],u[0]+f,u[1],u[2],d[0],d[1],d[2]),o%2==0){let t=_(e,m.leaf,i,u[0],u[1]-.3,u[2],[.35,1,.13]);t.rotation.z=-.2}}let o=d(new fi);o.setAttribute(`position`,new Q(a,3)),o.computeVertexNormals(),_(e,o,i)}function H(e,t,n,r,i){u.willows++;let a=h(`Grove-willow-`+u.willows,R);a.position.set(e,3.4,t),x(a,[0,0,0],[.8,n*.63,-.3],.85,p.bark,!0);for(let e of[-1,1])x(a,[.55,n*.34,0],[e*4.4,n*.72,e*.6],.34,p.bark,!0),x(a,[0,.8,0],[e*2.8,.08,e*1.1],.32,p.bark,!0);for(let e=0;e<5;e++){let t=e/5*Math.PI*2;y(a,Math.cos(t)*3.3,n*.72+Math.sin(e)*.4,Math.sin(t)*2.7,[3.7,2.5,3],e%3?p.leaf:p.leafLight)}let s=i?g(`grove-willow-bough-`+u.willows):h(`Grove-willow-still-fronds`,R);s.position.set(e,3.4+n*.73,t);for(let e=0;e<7;e++){let t=e/7*Math.PI*2+.2,r=n*(.33+e%3*.07);V(s,[Math.cos(t)*4.1,0,Math.sin(t)*3.7],r,Math.cos(t)*.7,e%3?p.leaf:p.leafLight)}i&&(S(s),o.push(e=>{s.rotation.z=Math.sin(e*.38+r)*.018,s.rotation.x=Math.sin(e*.29+r)*.013}))}H(-213,-13,17,.7,!0),H(-218,1,16,2.4,!0),H(-190,3,18,3.7,!0),H(-187,-37,15,1.5,!1),H(-178,-36,16,4.7,!1);for(let[e,t]of[[-181,-15],[-181,-6]])v(R,2.3,.4,2.3,p.basalt,e,3.6,t),b(R,.61,7.2,p.stone,e,7.4,t),v(R,1.8,.45,1.8,p.bone,e,11.2,t);v(R,1.5,.62,10.7,p.stone,-181,11.75,-10.5),v(R,1.65,.17,10.95,p.bone,-181,12.14,-10.5),v(R,2.1,.4,1.7,p.basalt,-194,3.65,-18),v(R,1.35,3.1,.65,p.stone,-194,5.35,-18),y(R,-194,7.02,-18,[.8,.54,.41],p.bone),b(R,.42,.1,p.gold,-192.5,3.85,-17.9),b(R,.21,.6,p.bark,-192.5,4.18,-17.9);let re=T(0x47524f56);for(let e=0;e<96;e++){let e=-223+re()*47,t=-37+re()*53;if(w(e,t,te)<2.5||w(e,t,z)<2||e>-208&&e<-191&&t>-15&&t<5)continue;let n=.5+re()*.36;_(R,m.flower,p.flower,e,3.48,t,[n,n,n]).rotation.y=re()*Math.PI*2,u.flowers++}for(let[e,t,n]of[[-197,-5,.7],[-200,-3,-.3],[-205,1,.5],[-190,-11,-.5]])L(R,`Grove-silent-shade`,e,t,n);let ie=g(`grove-water-and-reeds`);ie.position.set(-221,3.49,8);for(let e=0;e<5;e++){let t=v(ie,1.3+e*.35,.015,.045,p.waterLine,-.8+e*.11,.02,-1.8+e*.8);o.push(n=>{t.position.x=-.8+e*.11+Math.sin(n*.46+e)*.3})}for(let e=0;e<6;e++){let t=_(R,m.leaf,p.leafLight,-216.3+e*.27,4.17,9+e%3*.3,[.1,.8,.085]);t.rotation.z=(e%2?1:-1)*.18}S(D),S(O,-3),S(R),S(ee,-3),a.push(D,R);let ae=(()=>{let e=0,t=0,a=0;return n.traverse(t=>{t.isMesh&&(e+=(t.geometry.index?.count||t.geometry.getAttribute(`position`).count)/3)}),r.traverse(e=>{e.isMesh&&t++}),i.forEach(e=>e.traverse(e=>{e.isMesh&&a++})),Object.freeze({regions:2,triangles:e,staticMeshes:t,movingMeshes:a,movingRoots:i.length,...u})})();function oe(e){if(l)return;let t=Number.isFinite(e)?Math.max(0,e):0;for(let e of o)e(t)}function se(){if(!l){l=!0;for(let e of s)e.dispose();for(let e of c)e.dispose();n.removeFromParent(),o.length=0}}return oe(0),{root:n,staticRoot:r,motionRoots:i,occluders:a,update:oe,getInfo:()=>({...ae}),dispose:se}}Object.freeze({styx:Object.freeze({overview:{target:[103,23,-178],position:[83,48,-116],bounds:[[82,3.4,-191],[124,56,-158]]},source:{target:[103,27,-182],position:[79,38,-135],bounds:[[87,3.4,-190],[119,56,-174]]},oath:{target:[107.5,6,-162.5],position:[91,13,-139],bounds:[[103,3.4,-166],[111,9,-159]]}}),cocytus:Object.freeze({overview:{target:[-214,9,-66],position:[-204,38,-30],bounds:[[-229,3.4,-86],[-198,30,-44]]},channel:{target:[-214,4.6,-65],position:[-214,10,-38],bounds:[[-221,3.4,-79],[-204,15,-48]]},echoes:{target:[-208.6,5.2,-65],position:[-212,9,-48],bounds:[[-211,3.4,-72],[-205,9,-59]]}}),"unburied-shore":Object.freeze({overview:{target:[-204,3.2,113],position:[-166,27,157],bounds:[[-223,.6,96],[-190,14,137]]},memorial:{target:[-211.5,3.1,112.6],position:[-193,11.5,137],bounds:[[-217,.6,105],[-205,8.5,118]]},waiting:{target:[-208.5,2.2,126],position:[-188,10,145],bounds:[[-217,.6,120],[-199,6.5,134]]}})});function Ef({parent:e,webgl:t=!0}={}){if(!e?.isObject3D)throw TypeError(`The waters need a Three.js parent.`);let n=new Z;n.name=`shades-waters`,e.add(n);let r=new Z;r.name=`shades-water-landscapes`,n.add(r);let i=[],a=[],o=[],s=new Set,c=new Set,l=[],u=!1,d=0,f=0,p=e=>(s.add(e),e),m=(e,n=0)=>{let r=t?new qo({color:e,metalness:n,roughness:.86,flatShading:!0}):new Jo({color:e,flatShading:!0});return c.add(r),r},h={basalt:m(`#252824`),dark:m(`#171d1b`),cut:m(`#464b42`),stone:m(`#74786b`),bone:m(`#c9c3ad`),ivory:m(`#dfd4bb`),silver:m(`#b9c6bd`,.34),gold:m(`#b5985f`,.42),water:m(`#344541`,.18),flow:m(`#899a91`,.1),ash:m(`#595d52`),cloth:m(`#92998c`),skin:m(`#c2c5b4`),clay:m(`#735e46`),red:m(`#ef4b32`)},g={box:p(new aa(1,1,1)),cylinder:p(new sa(1,1,1,8)),robe:p(new sa(.38,.7,1,7)),cone:p(new ca(1,1,6)),rock:p(new Oo(1,0))},_=(e,n,r,i=0,a=0,o=0,s=[1,1,1])=>{let c=new Ii(n,r);return c.position.set(i,a,o),c.scale.set(...s),c.castShadow=c.receiveShadow=t,e.add(c),c},v=(e,t,n,r,i,a=0,o=0,s=0)=>_(e,g.box,i,a,o,s,[t,n,r]),y=(e,t,n,r,i=0,a=0,o=0)=>_(e,g.cylinder,r,i,a,o,[t,n,t]),b=(e,t,n,r,i,a,o,s)=>_(e,g.rock,t,n,r,i,[a,o,s]);function x(e,t,n,r,i,a=r){let o=new X(...t),s=new X(...n),c=s.clone().sub(o),l=v(e,r,c.length(),a,i);return l.position.copy(o).add(s).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new X(0,1,0),c.normalize()),l}function S(e,t){let n=new Z;return n.name=e+`-landscape`,n.position.set(...t),r.add(n),l.push(e),n}function C(e,t){let r=new Z;return r.name=e,r.position.set(...t),n.add(r),i.push(r),r}function w(e){e.updateWorldMatrix(!0,!0);let t=e.matrixWorld.clone().invert(),n=new Map,r=[];e.traverse(e=>{if(!e.isMesh)return;let i=e.geometry.clone();if(i.applyMatrix4(new In().multiplyMatrices(t,e.matrixWorld)),i.index){let e=i.toNonIndexed();i.dispose(),i=e}i.getAttribute(`normal`)||i.computeVertexNormals(),i.getAttribute(`uv`)||i.setAttribute(`uv`,new Q(new Float32Array(i.getAttribute(`position`).count*2),2)),n.has(e.material)||n.set(e.material,[]),n.get(e.material).push(i),r.push(e)}),r.forEach(e=>e.removeFromParent());for(let[t,r]of n){let n=Vd(r,!1);r.forEach(e=>e.dispose()),n&&_(e,p(n),t)}a.push(e)}function T(e,t,n,r,i,a,o,s,c=32,l=3,u=0,d=Math.PI*2){let f=p(new Mo(t,n,c,l,u,d));return f.rotateX(-Math.PI/2),_(e,f,i,a,o,s,[1,1,r])}function E(e,t,n=3,r=h.stone){for(let i=0;i<t.length-1;i++){let a=new X(...t[i]),o=new X(...t[i+1]),s=Math.ceil(a.distanceTo(o)/2.1),c=Math.atan2(o.x-a.x,o.z-a.z);for(let t=0;t<s;t++){let i=a.clone().lerp(o,(t+.5)/s);v(e,n,.08,a.distanceTo(o)/s*.88,r,i.x,i.y,i.z).rotation.y=c}}}function D(e,t,n,r,i=.7,a=0){v(e,i*3.1,.45,i*3.1,h.cut,t,a+.225,n),y(e,i*1.3,.35,h.silver,t,a+.62,n);let o=p(new sa(i*.86,i,r-1.7,16)),s=o.getAttribute(`position`);for(let e=0;e<s.count;e++){let t=Math.atan2(s.getZ(e),s.getX(e)),n=1+.045*Math.cos(t*8);s.setX(e,s.getX(e)*n),s.setZ(e,s.getZ(e)*n)}o.computeVertexNormals(),_(e,o,h.silver,t,a+.8+(r-1.7)/2,n),y(e,i*1.32,.38,h.silver,t,a+r-.64,n),v(e,i*3,.48,i*3,h.bone,t,a+r-.22,n)}function O(e,t,n,r,i,a,o,s=h.cut){let c=new Ba;c.moveTo(-t/2,0),c.lineTo(t/2,0),c.lineTo(0,n),c.closePath();let l=p(new To(c,{depth:r,bevelEnabled:!1}));l.translate(0,0,-r/2),_(e,l,s,i,a,o)}function k(e,t,n,r,i=1,a=h.clay){let o=p(new ko([[.1,0],[.27,.08],[.43,.35],[.4,.73],[.2,.93],[.16,1.2],[.25,1.3]].map(([e,t])=>new Y(e*i,t*i)),8));_(e,o,a,t,n,r),x(e,[t+.19*i,n+1.12*i,r],[t+.62*i,n+.85*i,r],.085*i,a),x(e,[t+.62*i,n+.85*i,r],[t+.39*i,n+.47*i,r],.085*i,a)}function A(e,t,n,r,i,a=1.8,o=h.cloth){f++;let s=new Z;s.name=t,s.position.set(n,r,i),s.scale.setScalar(a/1.8),e.add(s),_(s,g.robe,o,0,.62,0,[.56,1.24,.48]),v(s,.64,.22,.37,o,0,1.16,0);let c=new Z;c.position.set(0,1.47,0),s.add(c),b(c,h.skin,0,.08,0,.18,.23,.18),b(c,o,0,.14,-.09,.19,.22,.14),v(c,.065,.12,.08,h.skin,0,.09,.17);let l=[];for(let e of[-1,1]){let t=new Z;t.position.set(e*.31,1.18,0),s.add(t),y(t,.09,.49,o,0,-.21,0),b(t,h.skin,0,-.49,.015,.1,.11,.09),l.push(t)}return{root:s,head:c,left:l[0],right:l[1]}}function j(e,t,n,r,i,a,o=h.stone){v(e,a*1.5,.26,.9,h.cut,t,n+.13,r),v(e,a,i,.38,o,t,n+.26+i/2,r),O(e,a*1.2,a*.35,.45,t,n+i+.27,r,o),v(e,a*.69,i*.68,.035,h.dark,t,n+i*.55+.26,r+.208),v(e,a*.65,.065,.05,h.bone,t,n+i*.83,r+.23)}{let e=[103,3.4,-174],t=S(`styx`,e);for(let e=0;e<8;e++){let n=-17.5+e*5,r=34+e*11%23,i=-12.8-e%2*.75,a=b(t,e%3?h.basalt:h.dark,n,r*.45,i,4.3,r*.57,3);a.rotation.y=e*.22,v(t,2,r*.84,2.8,h.cut,n-.7,r*.42,i+1.7)}v(t,23,31,.6,h.dark,0,18.4,-10.6);for(let e of[-13,13])D(t,e,-8.9,32,.92);v(t,29,1.45,3.7,h.cut,0,32.6,-9),v(t,29.6,.36,4,h.silver,0,33.5,-9),O(t,30,6.2,3.6,0,33.7,-9,h.basalt),x(t,[-15,33.8,-6.95],[0,40,-6.95],.28,h.silver),x(t,[0,40,-6.95],[15,33.8,-6.95],.28,h.silver),v(t,5.2,40,.15,h.dark,0,22,-8.2);for(let e=0;e<4;e++)v(t,.7+e%2*.15,38-e*1.2,.1,h.water,-1.38+e*.9,21-e*.35,-8.01);T(t,0,11.7,.82,h.water,0,.12,1,40,4);for(let[e,n]of[[0,Math.PI-.3],[Math.PI+.3,Math.PI-.3]])T(t,11.7,12.6,.82,h.stone,0,.16,1,40,1,e,n),T(t,12.7,15,.82,h.cut,0,.11,1,40,1,e,n);E(t,[[9.3,.12,16],[11.5,.12,11.2],[13.7,.12,5.5]],4.2,h.stone);for(let e=0;e<7;e++){let n=.12+e/6*Math.PI*.86,r=Math.cos(n)*14,i=1+Math.sin(n)*11.3;v(t,1.9,.5,1.9,h.basalt,r,.3,i),y(t,.36,2.8,h.cut,r,1.9,i),y(t,.51,.12,h.silver,r,3.35,i)}y(t,.72,.33,h.basalt,4.1,.25,11.1),y(t,.4,1.4,h.stone,4.1,1.06,11.1),_(t,p(new sa(1,.59,.53,12,1,!0)),h.silver,4.1,1.94,11.1),T(t,0,.87,1,h.water,4.1,2.09,11.1,16,1);for(let e of[-17,17])b(t,h.basalt,e,2.7,-5,3,4.6,4);w(t);let n=C(`styx-descending-water`,e),r=[];for(let e=0;e<3;e++)for(let t=0;t<6;t++){let i=v(n,.12+e*.025,1.2+t%2,.08,h.flow,-1+e,5+t*6.2,-7.9);r.push({part:i,phase:(t/6+e*.11)%1})}let i=[];for(let e=0;e<3;e++){let t=T(n,1.1,1.16,.62,h.flow,0,.145,-5.6,20,1);i.push({ring:t,phase:e/3})}let a=C(`styx-oath-witnesses`,e),s=A(a,`Styx-at-the-source`,-9.8,.18,-6.2,4.7,h.dark);s.root.rotation.y=.25,s.left.rotation.x=-.78,s.left.rotation.z=-.15,s.right.rotation.x=-.23,v(s.root,.055,1.13,.035,h.silver,-.1,.67,.36);let c=A(a,`Iris-bearing-oath-water`,5,.18,12.2,3.35,h.bone);c.root.rotation.y=-.3,c.left.rotation.x=-.88,c.right.rotation.x=-.93;let l=new Z;l.name=`Iris-golden-jug`,c.root.add(l),l.position.set(-.12,.7,.45),l.rotation.x=-.12,k(l,0,0,0,.64,h.gold),o.push(e=>{r.forEach(({part:t,phase:n})=>{t.position.y=2.7+36.5*(1-(e*.095+n)%1)}),i.forEach(({ring:t,phase:n})=>{let r=(e*.19+n)%1;t.scale.set(.35+r*2.9,1,(.35+r*2.9)*.62),t.visible=r<.88}),c.head.rotation.x=.1+Math.sin(e*.3)*.08,c.head.rotation.y=Math.sin(e*.19)*.1,c.left.rotation.x=-.88+Math.sin(e*.3)*.07,l.rotation.x=-.12+Math.sin(e*.3)*.065,s.head.rotation.y=.15+Math.sin(e*.16)*.12,s.right.rotation.z=.06+Math.sin(e*.2)*.045})}{let e=[-214,3.4,-66],t=S(`cocytus`,e),n=e=>Math.sin(e*Math.PI*1.65-.7)*2.25;function r(e,r,i,a){let o=[];for(let t=0;t<48;t++){let i=t/48,s=(t+1)/48,c=-17+i*36,l=-17+s*36,u=[n(i)+e,a,c],d=[n(i)+r,a,c],f=[n(s)+e,a,l],p=[n(s)+r,a,l];o.push(...u,...f,...d,...d,...f,...p)}let s=p(new fi);s.setAttribute(`position`,new Q(o,3)),s.computeVertexNormals(),_(t,s,i)}r(-2.1,2.1,h.water,.13),r(-2.75,-2.1,h.stone,.17),r(2.1,2.75,h.stone,.17);for(let e of[-1,1])for(let n=0;n<7;n++){let r=-17+n*5.5,i=e*(10.2+Math.sin(n*1.1)*1.3),a=e<0?7.5+n%3*3.4:11.5+(n+1)%4*4;b(t,n%3?h.basalt:h.cut,i,a*.43,r,2.6,a*.58,3.2).rotation.y=e*n*.21,n%2==0&&v(t,.8,a*.6,1.6,h.stone,i-e*1.8,a*.3,r+.8)}for(let e of[-8,8])v(t,2.6,18,3.2,h.cut,e,9,-17.5),v(t,3.4,.7,4,h.bone,e,18.3,-17.5);x(t,[-8,18.8,-17.5],[-2.5,23.2,-17.5],2,h.cut,3),x(t,[8,18.8,-17.5],[2.3,23.5,-17.5],2,h.cut,3);for(let e=0;e<12;e++){let r=e/11,i=-14+r*31,a=n((i+17)/36)+4.2;v(t,2.1,.13,1.45,e%3?h.cut:h.stone,a,.14,i).rotation.y=-.1+Math.sin(r*Math.PI)*.22}for(let e=0;e<3;e++)j(t,6.3+e*.95,.12,-7+e*8,3.5+e*.8,.75,h.ash);for(let e=0;e<8;e++)b(t,h.ash,-4.8-e%2*1.3,.42,-13+e*4.4,.7,.75,.9);w(t);let i=C(`cocytus-water-reflections`,e),a=[];for(let e=0;e<10;e++){let t=v(i,.55+e%3*.38,.016,.11,h.flow,0,.16,0);a.push({line:t,phase:e/10})}let s=C(`cocytus-contemplative-shades`,e),c=[A(s,`Cocytus-standing-shade`,5.6,.24,-4.7,1.9),A(s,`Cocytus-listening-shade`,5,.24,5.2,1.75,h.ash),A(s,`Cocytus-bent-shade`,-5.5,.16,9.7,1.65)];c[0].root.rotation.y=-1.3,c[1].root.rotation.y=-1.1,c[2].root.rotation.y=.8,c[2].root.rotation.x=.14,c[0].left.rotation.x=-.7,c[1].right.rotation.x=-.8,o.push(e=>{a.forEach(({line:t,phase:r})=>{let i=(e*.022+r)%1;t.position.z=-17+36*i,t.position.x=n(i)+Math.sin(r*11)*.85,t.rotation.y=Math.sin(i*Math.PI*1.65-.7)*.12}),c.forEach((t,n)=>{t.head.rotation.y=Math.sin(e*.23+n*2)*.14,t.head.rotation.x=.12+Math.sin(e*.19+n)*.045,t.left.rotation.z=-.05+Math.sin(e*.27+n)*.04})})}{let e=[-211,.6,115],t=S(`unburied-shore`,e);E(t,[[-6,.1,21],[-3,.1,11],[1,.1,2],[4,.1,-8],[14,.1,-16]],3.4,h.ash),b(t,h.cut,-2.5,.7,-3,3.2,1.2,2.6);for(let e=0;e<7;e++){let n=e/7*Math.PI*2;b(t,e%3?h.stone:h.ash,-2.5+Math.cos(n)*2,.65,-3+Math.sin(n)*1.65,.73,.65,.79)}let n=new Z;n.name=`Elpenor-memorial-oar`,n.position.set(-2.5,1.15,-3),n.rotation.z=-.09,t.add(n),v(n,.15,4.9,.13,h.stone,0,2.45,0),v(n,.65,1.55,.14,h.bone,0,4.8,0),v(n,.25,.3,.17,h.bone,0,.13,0);for(let e of[-8.5,-2.5])v(t,1.5,.3,1.5,h.cut,e,.15,-15),y(t,.42,7,h.stone,e,3.75,-15),v(t,1.2,.45,1.4,h.bone,e,7.42,-15);v(t,8,.6,2.1,h.cut,-5.5,7.95,-15),O(t,8.7,2.1,2,-5.5,8.3,-15,h.stone);for(let[e,n,r,i]of[[-9,3,3.1,1.1],[-8,9,2.4,.9],[-6.5,14,2.7,1.05],[-6,-7,2.1,.75]])j(t,e,.08,n,r,i);for(let[e,n]of[[-8.2,2.1],[-5.6,13],[-4.5,-8]])y(t,.42,.13,h.cut,e,.21,n),b(t,h.clay,e,.37,n,.45,.17,.3),k(t,e-.65,.13,n+.2,.35);for(let e=0;e<10;e++){let n=-10.7+e%2*2.2,r=-16+e*4;b(t,e%3?h.ash:h.cut,n,.36,r,.6+e%2*.4,.5,.7)}for(let[e,n,r]of[[0,11,-.12],[6.3,12.2,.25]]){let i=v(t,3,.55,1.1,h.cut,e,.33,n);i.rotation.y=r}w(t);let r=C(`unburied-shore-remembered-shades`,e),i=A(r,`Elpenor-by-the-oar`,1.2,.14,-1.6,2,h.bone);i.root.rotation.y=.3,i.left.rotation.x=-.8,i.right.rotation.x=-.55;let a=[A(r,`Waiting-shade-remembering`,1.1,.14,8.6,1.75),A(r,`Waiting-shade-watching`,6.3,.14,9.8,1.85,h.ash),A(r,`Waiting-shade-returning`,3.4,.14,17.5,1.72)];a[0].root.rotation.y=2.7,a[1].root.rotation.y=3.4,a[2].root.rotation.y=Math.PI,a[0].right.rotation.x=-.85,o.push(e=>{i.head.rotation.y=.2+Math.sin(e*.22)*.17,i.right.rotation.x=-.55+Math.sin(e*.32)*.13,a.forEach((t,n)=>{t.head.rotation.y=Math.sin(e*.16+n*1.7)*.18,t.head.rotation.x=.08+Math.sin(e*.21+n)*.04});let t=.5-.5*Math.cos(e*.13);a[2].root.position.z=17.5-t*4.2,a[2].root.rotation.y=Math.sin(e*.13)>=0?Math.PI:0,a[2].left.rotation.x=Math.sin(e*1.2)*.12})}function M(e=0){u||(d=Number.isFinite(e)?Math.max(0,e):d,o.forEach(e=>e(d)),n.updateMatrixWorld(!0))}function N(){let e=0,t=0,a=0,o=0;return n.traverse(n=>{if(!n.isMesh)return;e++;let i=(n.geometry.index?.count||n.geometry.getAttribute(`position`).count)/3;a+=i;for(let e=n.parent;e;e=e.parent)if(e===r){t++,o+=i;break}}),{regions:[...l],figures:f,namedFigures:[`Styx`,`Iris`,`Elpenor`],meshes:e,staticMeshes:t,motionRoots:i.length,triangles:a,staticTriangles:o,elapsed:d,disposed:u}}function P(){u||(u=!0,n.removeFromParent(),s.forEach(e=>e.dispose()),c.forEach(e=>e.dispose()),s.clear(),c.clear(),o.length=0,n.clear())}return M(0),{root:n,staticRoot:r,motionRoots:i,occluders:a,update:M,getInfo:N,dispose:P}}var Df=e=>(e&&typeof e==`object`&&(Object.values(e).forEach(Df),Object.freeze(e)),e);Df({tartarus:{overview:{target:[139,-20,5],position:[196,112,106],bounds:[[94,-69,-31],[184,22,42]],portraitOffset:[0,2.3,1]},descent:{target:[133,-28,6],position:[133,38,47],bounds:[[104,-61,-20],[173,6,30]],portraitOffset:[0,2.3,1]},gates:{target:[139,-47,-7],position:[139,-13,29],bounds:[[123,-63,-13],[155,-29,-3]],portraitOffset:[0,2.3,1]}},"titan-prison":{overview:{target:[139,-40,-8],position:[139,21,43],bounds:[[105,-64,-27],[174,-9,11]],portraitOffset:[0,2.3,1]},guardians:{target:[116,-45,-1],position:[130,-24,19],bounds:[[106,-59,-9],[127,-32,7]],portraitOffset:[.05,2.3,1]},bonds:{target:[139,-51,-17],position:[139,-28,24],bounds:[[130,-57,-17.5],[148,-43.8,-11.5]],portraitOffset:[0,1.1,1]}},phlegethon:{overview:{target:[211,9,13],position:[211,47,65],bounds:[[195,3.4,-14],[228,30,40]],portraitOffset:[.1,1.3,1]},current:{target:[211,5,16],position:[211,16,38],bounds:[[204,3.4,7],[219,12,29]],portraitOffset:[0,1.4,1]},source:{target:[211,8,-5],position:[211,22,20],bounds:[[202,3.4,-14],[222,28,4]],portraitOffset:[0,1.5,1]}}});function Of({parent:e,webgl:t=!0}={}){if(!e?.isObject3D)throw TypeError(`The depths need a Three.js parent.`);let n=new Z;n.name=`depths-environments`,e.add(n);let r=new Z;r.name=`depths-static-landscapes`,n.add(r);let i=[],a=[],o=[],s=new Set,c=new Set,l=[],u=!1,d=0,f=0,p=e=>(s.add(e),e);function m(e,n=0,r=!1){let i=r?new wi({color:e,side:2}):t?new qo({color:e,metalness:n,roughness:.88,flatShading:!0}):new Jo({color:e,flatShading:!0});return c.add(i),i}let h={basalt:m(`#292723`),dark:m(`#171614`),void:m(`#100f0e`,0,!0),cut:m(`#49443b`),stone:m(`#756c5a`),bone:m(`#cbbda3`),bronze:m(`#9b8054`,.38),bronzeDark:m(`#66523a`,.25),guardian:m(`#777060`),captive:m(`#544e43`),skin:m(`#b7aa90`),water:m(`#5d2e24`,.08),red:m(`#EF4B32`,0,!0),ember:m(`#a13e2b`),steam:m(`#746d5d`),pale:m(`#d3c4a9`)},g={box:p(new aa),cylinder:p(new sa(1,1,1,6)),rock:p(new Oo(1,0)),head:p(new Ao(1,0)),robe:p(new sa(.34,.68,1,6)),link:p(new Fo(.45,.105,4,8))};function _(e,n,r,i=0,a=0,o=0,s=[1,1,1],c=0){let l=new Ii(n,r);return l.position.set(i,a,o),l.scale.set(...s),l.renderOrder=c,l.castShadow=l.receiveShadow=t,e.add(l),l}let v=(e,t,n,r,i,a=0,o=0,s=0,c=0)=>_(e,g.box,i,a,o,s,[t,n,r],c),y=(e,t,n,r,i,a,o,s,c=0)=>_(e,g.rock,t,n,r,i,[a,o,s],c);function b(e,t,n,r,i,a=r,o=0){let s=new X(...t),c=new X(...n),l=c.clone().sub(s),u=v(e,r,l.length(),a,i,0,0,0,o);return u.position.copy(s).add(c).multiplyScalar(.5),u.quaternion.setFromUnitVectors(new X(0,1,0),l.normalize()),u}function x(e,t,n=[0,0,0]){let r=new Z;return r.name=t,r.position.set(...n),e.add(r),r}function S(e,t=[0,0,0]){let r=x(n,e,t);return i.push(r),r}function C(e,t=!0){e.updateWorldMatrix(!0,!0);let n=e.matrixWorld.clone().invert(),r=new Map,i=[];e.traverse(e=>{if(!e.isMesh)return;let t=e.geometry.clone();if(t.applyMatrix4(new In().multiplyMatrices(n,e.matrixWorld)),t.index){let e=t.toNonIndexed();t.dispose(),t=e}t.getAttribute(`normal`)||t.computeVertexNormals(),t.getAttribute(`uv`)||t.setAttribute(`uv`,new Q(new Float32Array(t.getAttribute(`position`).count*2),2));let a=e.material.uuid+`:`+e.renderOrder;r.has(a)||r.set(a,{material:e.material,order:e.renderOrder,pieces:[]}),r.get(a).pieces.push(t),i.push(e)}),i.forEach(e=>e.removeFromParent());for(let{material:t,order:n,pieces:i}of r.values()){let r=Vd(i,!1);i.forEach(e=>e.dispose()),r&&_(e,p(r),t,0,0,0,[1,1,1],n)}t&&a.push(e)}function w(e,t,n,r,i,a,o,s,c=-8.1,l=.79,u=32){let d=[],f=(e,t,n)=>d.push(...e,...t,...n);for(let e=0;e<u;e++){let s=r+(i-r)*e/u,c=r+(i-r)*(e+1)/u,d=(e,t,n)=>[Math.cos(t)*e,n,Math.sin(t)*e*l],p=d(t,s,a),m=d(n,s,a),h=d(t,c,a),g=d(n,c,a);if(f(p,h,m),f(m,h,g),o){let e=d(n,s,a-o),r=d(n,c,a-o);f(m,g,e),f(g,r,e);let i=d(t,s,a-o),l=d(t,c,a-o);f(p,i,h),f(h,i,l)}}let m=p(new fi);return m.setAttribute(`position`,new Q(d,3)),m.computeVertexNormals(),_(e,m,s,0,0,0,[1,1,1],c)}function T(e,t,n,r,i,a=h.bone,o=0){f++;let s=x(e,t,[n,r,i]);return _(s,g.robe,a,0,.57,0,[.47,1.15,.42],o),y(s,h.skin,0,1.45,0,.19,.24,.18,o),b(s,[-.24,1.07,0],[-.36,.57,.07],.09,a,.09,o),b(s,[.24,1.07,0],[.38,.72,.11],.09,a,.09,o),s}{let e=x(r,`tartarus-descent`,[139,0,5]);w(e,0,39,0,Math.PI*2,-68.5,0,h.void,-8.3,.79,40);for(let[t,n,r]of[[-13,32,38.2],[-32,30,37.5],[-50,28,36]])w(e,n,r,Math.PI,Math.PI*2,t,1.5,h.cut,-8.12,.79,24),w(e,r-.22,r,Math.PI,Math.PI*2,t+.06,.17,h.bronzeDark,-8.1,.79,24);for(let t=0;t<22;t++){let n=t/22*Math.PI*2,r=40.1,i=Math.cos(n)*r,a=Math.sin(n)*r*.79,o=3.1+t%4*1.2;y(e,t%3?h.basalt:h.cut,i,3.2+o*.3,a,2.2,o,2,0).rotation.y=-n,t%2==0&&b(e,[Math.cos(n)*38.8,-4,Math.sin(n)*38.8*.79],[Math.cos(n)*36.5,-63,Math.sin(n)*36.5*.79],.16,h.ember,.18,-8.16)}for(let t=0;t<130;t++){let n=t/129,r=Math.PI-n*Math.PI*2.08,i=37.3-n*7.6,a=3.38+n*(-62.8-3.38),o=Math.cos(r)*i,s=Math.sin(r)*i*.79,c=v(e,3.5,.54,1.95,t%11==0?h.stone:h.cut,o,a-.27,s,-8.08);if(c.rotation.y=-r,t%7==0){let t=i+1.55,n=Math.cos(r)*t,o=Math.sin(r)*t*.79;v(e,.32,1.5,.32,h.bronzeDark,n,a+.75,o,-8.06),v(e,.62,.14,.62,h.bronze,n,a+1.5,o,-8.06)}}v(e,12,.55,6.5,h.stone,-41.6,3.14,0,0);for(let t of[-4.2,4.2])v(e,2.2,15,2.2,h.cut,-38.4,10.9,t,0),v(e,2.7,1,2.7,h.bronze,-38.4,18.7,t,0),v(e,.2,12.2,.24,h.bronze,-37.15,10,t,0);v(e,3.5,1.8,12.3,h.stone,-38.4,20.2,0,0),T(e,`Tartarus-rim-witness`,-44.6,3.43,1.45,h.bone,0),T(e,`Tartarus-stair-witness`,-31.8,-12.9,-11.8,h.bone,-8.03),C(e)}{let e=x(r,`titan-prison-court`,[139,0,5]);v(e,61,2.8,33,h.cut,0,-64.2,-7,-8.14);for(let t of[-15.5,15.5])v(e,4.5,31,5.5,h.basalt,t,-47.3,-12,-8.08),v(e,5.4,1.8,6,h.stone,t,-31.1,-12,-8.07),v(e,.38,27,.5,h.bronze,t,-47,-8.95,-8.06);v(e,37,3,6,h.cut,0,-28.7,-12,-8.07),v(e,35,.65,6.1,h.bronzeDark,0,-26.9,-12,-8.06);for(let t=-5;t<=5;t++)t!==0&&v(e,.55,31,.65,h.bronze,t*2.55,-47,-10.3,-8.04);for(let t of[-58,-34.5])v(e,27.5,.58,.8,h.bronzeDark,0,t,-10,-8.03);for(let t of[-9,9])y(e,h.basalt,t,-47,-25,7,17,3.7,-8.17),v(e,3.2,21,2.2,h.cut,t,-51,-22.5,-8.13);for(let[t,n]of[[-6.5,-.12],[6.5,.12]]){let r=x(e,`Bound-Titan-`+(t<0?`west`:`east`),[t,-62,-20]);r.rotation.z=n,y(r,h.captive,0,8,0,3.1,6,2.2,-8.09),y(r,h.stone,0,15.7,.1,1.15,1.6,1,-8.09),b(r,[-1.4,4,.2],[-2.1,.7,2],1.45,h.captive,1.5,-8.09),b(r,[1.4,4,.2],[2.1,.7,2],1.45,h.captive,1.5,-8.09),b(r,[-2.4,10,0],[-4.5,6.4,2],1,h.captive,.9,-8.09),b(r,[2.4,10,0],[4.5,6.4,2],1,h.captive,.9,-8.09);for(let e of[-1,1]){_(r,g.link,h.bronzeDark,e*4.4,6.3,2,[1.9,1.9,1.9],-8.05);for(let t=0;t<8;t++)_(r,g.link,h.bronzeDark,e*(4.5+t*.3),6.2+t*.72,1.8-t*.27,[.8,.8,.8],-8.05).rotation.y=t%2*Math.PI/2}}for(let[t,n,r,i,a]of[[-23,-58,-6,18,15],[21,-58,-5,19,15],[0,-32,-25,20,10]])v(e,i,2.2,a,h.cut,t,n-1.1,r,-8.1),v(e,i+.5,.4,a+.5,h.stone,t,n+.03,r,-8.09);C(e),E(`Briareos`,[-23,-57.75,-6],1,0),E(`Kottos`,[21,-57.75,-5],1.08,1),E(`Gyes`,[0,-31.75,-25],.88,2);let t=S(`titan-prison-suspended-bonds`,[139,0,5]),n=[];for(let e of[-1,1]){let r=x(t,`hanging-bronze-bond-`+e,[e*11,-35.2,-8.8]);for(let e=0;e<9;e++)_(r,g.link,h.bronzeDark,0,-e*.7,0,[.8,.8,.8],-8.02).rotation.y=e%2*Math.PI/2;n.push(r)}o.push(e=>n.forEach((t,n)=>{t.rotation.z=Math.sin(e*.24+n*1.7)*.023,t.rotation.x=Math.sin(e*.17+n)*.015}))}function E(e,t,n,i){let a=[139+t[0],t[1],5+t[2]],s=x(r,`Hundred-Hander-`+e,a);s.scale.setScalar(n);let c=S(e+`-watchful-members`,a);c.scale.setScalar(n),y(s,h.guardian,0,9.3,-.7,3.6,6,2.7,-8.04),y(s,h.cut,0,5.1,-.6,3.4,3.5,2.4,-8.04);for(let e of[-1,1])b(s,[e*1.65,5.2,0],[e*2.4,.8,1],1.7,h.guardian,1.9,-8.04),v(s,2.5,1.1,3.2,h.guardian,e*2.4,.55,1.5,-8.04);let u={name:e,arms:0,heads:0,movingArms:2,movingHeads:1,height:19.13*n},d=[];for(let t of[-1,1])for(let n=0;n<10;n++)for(let r=0;r<5;r++){let i=n===3&&r===4,a=5.8+n*.91,o=-2.1+r*.72,l=x(i?c:s,`${e}-arm-${u.arms+1}`,[t*2.35,a,o]),f=3.4+r*.56+Math.sin(n*.44)*.55,p=(n-4.5)*.18+r%2*.34;b(l,[0,0,0],[t*f*.55,p,-.15],.28,h.guardian,.35,-8.04),b(l,[t*f*.55,p,-.15],[t*f,p+.55,.35],.25,h.guardian,.3,-8.04),v(l,.56,.3,.35,h.stone,t*(f+.18),p+.57,.38,-8.03),i&&d.push(l),u.arms++}for(let e=0;e<7;e++)for(let t=0;t<7;t++){let n=(t-3)*.65,r=14.8+e*.65,i=-1.7+e*.18;_(s,g.head,h.guardian,n,r,i,[.31,.43,.29],-8.04),u.heads++}let f=x(c,e+`-principal-head`,[0,16.3,1]);y(f,h.guardian,0,0,0,.93,1.35,.82,-8.03),v(f,.24,.54,.38,h.stone,0,-.04,.84,-8.02);for(let e of[-1,1])v(f,.23,.12,.08,h.bone,e*.37,.28,.76,-8.01);u.heads++,l.push(u),C(s),d.forEach(e=>C(e,!1)),o.push(e=>{f.rotation.y=Math.sin(e*.14+i*1.8)*.12,f.rotation.x=.05+Math.sin(e*.19+i)*.035,d.forEach((t,n)=>{t.rotation.z=(n?1:-1)*Math.sin(e*.2+i+n)*.025,t.rotation.x=Math.sin(e*.16+i+n)*.025})})}{let e=[211,3.4,13],t=x(r,`phlegethon-ravine`,e),n=e=>Math.sin(e*Math.PI*1.7-.9)*2.7;function i(e,r,i,a){let o=[];for(let t=0;t<48;t++){let a=t/48,s=(t+1)/48,c=-24+a*48,l=-24+s*48;o.push(n(a)+e,i,c,n(s)+e,i,l,n(a)+r,i,c,n(a)+r,i,c,n(s)+e,i,l,n(s)+r,i,l)}let s=p(new fi);s.setAttribute(`position`,new Q(o,3)),s.computeVertexNormals(),_(t,s,a)}i(-3.2,3.2,.14,h.water),i(-3.55,-3.2,.18,h.ember),i(3.2,3.55,.18,h.ember),i(-4.2,-3.55,.22,h.cut),i(3.55,4.2,.22,h.cut);for(let e of[-1,1])for(let n=0;n<9;n++){let r=-23+n*5.7,i=e*(9.5+n%3*1.1),a=(e>0?7:4.5)+n%4*2;y(t,n%3?h.basalt:h.cut,i,a*.38,r,2.65,a*.58,3.2).rotation.y=e*n*.17,n%3==1&&b(t,[i-e*.9,.9,r-.4],[i-e*1.2,a*.72,r+.1],.15,h.red,.1)}for(let[e,n]of[[-1.5,20],[4,25],[9.5,19]])y(t,h.basalt,e,n*.45,-24.2,3.4,n*.56,3.4),v(t,1.9,n*.7,1.6,h.cut,e-.8,n*.35,-21.4);v(t,1.35,16,.12,h.water,0,8.8,-20.25),v(t,.18,14.8,.14,h.red,.18,8.6,-20.12);for(let e=0;e<15;e++){let n=-17+e*3,r=6.3+Math.sin(e*.36)*.65,i=v(t,2.7,.16,2.6,h.stone,r,.2,n);i.rotation.y=.1*Math.cos(e*.36)}for(let[e,n,r]of[[6.8,8.8,4.5],[6.3,18.7,5.5],[6.1,-5,6]])v(t,.48,r,.48,h.cut,e,r*.5,n),v(t,.93,.3,.93,h.bronzeDark,e,r+.05,n);T(t,`Phlegethon-near-witness`,6.8,.3,12.7,h.bone),T(t,`Phlegethon-distant-witness`,6.2,.3,-11,h.stone),C(t);let a=S(`phlegethon-fiery-water`,e),s=[],c=[];for(let e=0;e<15;e++){let t=x(a,`fire-water-current-`+e);v(t,.65+e%3*.36,.035,.14,e%3?h.ember:h.red,0,0,0),e%3==0&&v(t,.32,.045,.11,h.red,.2,0,-.22),s.push({g:t,phase:e/15})}for(let e=0;e<8;e++){let t=x(a,`rising-vapour-`+e);b(t,[0,0,0],[.18,1.5,.1],.06,h.steam,.07),b(t,[.18,1.5,.1],[-.15,2.2,.2],.055,h.steam,.06),c.push({g:t,phase:e/8})}let l=[];for(let e=0;e<5;e++)l.push(v(a,.14,.9,.1,h.red,.14,2+e*2.7,-19.98));o.push(e=>{s.forEach(({g:t,phase:r})=>{let i=(e*.026+r)%1;t.position.set(n(i)+Math.sin(r*17)*1.6,.23+Math.sin(e*.8+r*9)*.035,-24+i*48),t.rotation.y=Math.sin(i*7)*.16}),c.forEach(({g:t,phase:n})=>{let r=(e*.09+n)%1;t.position.set(Math.sin(n*12)*1.6+Math.sin(e*.2+n)*.25,.4+r*4,-16+n*39),t.scale.setScalar(.55+r*.6),t.visible=r<.91}),l.forEach((t,n)=>{t.position.y=1+14.5*(1-(e*.11+n/5)%1)})})}function D(e=0,t=0,r=!0){!u&&r&&(Number.isFinite(e)&&(d=Math.max(0,e)),o.forEach(e=>e(d)),n.updateMatrixWorld(!0))}function O(){let e=0,t=0,a=0,o=0,s=0;return n.traverse(n=>{if(!n.isMesh)return;e++;let i=(n.geometry.index?.count||n.geometry.getAttribute(`position`).count)/3;a+=i;let c=!1;for(let e=n.parent;e;e=e.parent)if(e===r){c=!0;break}c?(t++,o+=i):s+=i}),{regions:[`tartarus`,`titan-prison`,`phlegethon`],guardians:l.map(e=>({...e})),captiveFigures:2,observers:f,meshes:e,staticMeshes:t,triangles:a,staticTriangles:o,movingTriangles:s,motionRoots:i.length,elapsed:d,disposed:u}}function k(){u||(u=!0,n.removeFromParent(),s.forEach(e=>e.dispose()),c.forEach(e=>e.dispose()),s.clear(),c.clear(),o.length=0,n.clear())}return D(0),{root:n,staticRoot:r,motionRoots:i,occluders:a,update:D,getInfo:O,dispose:k}}Object.freeze({elysium:Object.freeze({overview:{target:[-160,20,-132],position:[-98,79,-44],bounds:[[-203,16,-168],[-120,42,-94]],portraitOffset:[.48,1.1,1]},rhadamanthys:{target:[-158,18.2,-122],position:[-143,25,-101],bounds:[[-163,16,-126],[-152,21,-117]],portraitOffset:[.35,.55,1]},breeze:{target:[-179,18.2,-137],position:[-162,28,-106],bounds:[[-190,16,-149],[-168,22.5,-127]],portraitOffset:[.25,.7,1]}}),"isles-blessed":Object.freeze({overview:{target:[-283,9,-154],position:[-369,97,-34],bounds:[[-326,-1,-210],[-242,29,-107]],portraitOffset:[.45,1.3,1]},heroes:{target:[-278,11.8,-148],position:[-300,22,-117],bounds:[[-286,9,-154],[-269,18,-139]],portraitOffset:[-.4,.7,1]},harvest:{target:[-309,8.3,-184],position:[-337,27,-151],bounds:[[-322,5.8,-199],[-296,17,-171]],portraitOffset:[-.5,.8,1]}})});function kf({parent:e,webgl:t=!0}={}){if(!e?.isObject3D)throw TypeError(`The blessed landscapes need a Three.js parent.`);let n=new Z;n.name=`elysium-and-the-blessed-islands`,e.add(n);let i=new Z;i.name=`blessed-environments-static`,n.add(i);let a=[],o=[],s=[],c=new Set,l=new Set,u={islands:0,columns:0,trees:0,grainStalks:0,authoredResidents:0},d=!1,f=0,p=e=>(c.add(e),e),m=(e,n={})=>{let r={color:e,side:2,...n},i=t?new qo({roughness:.93,flatShading:!0,...r}):new Jo(r);return l.add(i),i},h={rock:m(`#393c32`),cut:m(`#747967`),meadow:m(`#7b8065`),field:m(`#8e8a64`),path:m(`#b8ae8c`),bone:m(`#d9d0b7`),ivory:m(`#e6d9c7`),shadow:m(`#535c49`),leaf:m(`#697556`),leafLight:m(`#919578`),bark:m(`#565747`),gold:m(`#b69b61`),grain:m(`#b4a36b`),grainLight:m(`#d0bd81`),robe:m(`#b8b69c`),darkCloth:m(`#77785f`),sea:m(`#27342f`),seaLine:m(`#667b6d`),red:m(`#ef4b32`)},g={box:p(new aa),cylinder:p(new sa(1,1,1,8)),taper:p(new sa(.72,1,1,8)),robe:p(new sa(.34,.66,1,7)),rock:p(new Oo(1,0)),leaf:p(new Ao(1,0))},_=(e,t=i)=>{let n=new Z;return n.name=e,t.add(n),n},v=e=>{let t=_(e,n);return t.userData.dynamic=!0,a.push(t),t},y=(e,n,r,i=0,a=0,o=0,s=[1,1,1])=>{let c=new Ii(n,r);return c.position.set(i,a,o),c.scale.set(...s),c.castShadow=c.receiveShadow=t,e.add(c),c},b=(e,t,n,r,i,a=0,o=0,s=0)=>y(e,g.box,i,a,o,s,[t,n,r]),x=(e,t,n,r,i=0,a=0,o=0)=>y(e,g.cylinder,r,i,a,o,[t,n,t]),S=(e,t,n,r,i,a)=>y(e,g.rock,t,n,r,i,a);function C(e,t,n,r,i,a=!1){let o=new X(...t),s=new X(...n),c=o.distanceTo(s),l=y(e,a?g.taper:g.cylinder,i,0,0,0,[r,c,r]);return l.position.copy(o).add(s).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new X(0,1,0),s.sub(o).normalize()),l}function w(e,t=0){e.updateWorldMatrix(!0,!0);let n=e.matrixWorld.clone().invert(),r=new Map,i=[];e.traverse(e=>{if(!e.isMesh)return;let t=e.geometry.clone();if(t.applyMatrix4(new In().multiplyMatrices(n,e.matrixWorld)),t.index){let e=t;t=e.toNonIndexed(),e.dispose()}for(let e of Object.keys(t.attributes))[`position`,`normal`].includes(e)||t.deleteAttribute(e);t.getAttribute(`normal`)||t.computeVertexNormals(),r.has(e.material)||r.set(e.material,[]),r.get(e.material).push(t),i.push(e)}),i.forEach(e=>e.removeFromParent());for(let[n,i]of r){let r=Vd(i);i.forEach(e=>e.dispose());let a=y(e,p(r),n);a.renderOrder=t,a.userData.preserveRenderOrder=!0}}function T(e,t,n,r){let i=new Ba;t.forEach(([e,t],n)=>n?i.lineTo(e,-t):i.moveTo(e,-t)),i.closePath();let a=p(new No(i));return a.rotateX(-Math.PI/2),y(e,a,r,0,n,0)}function E(e,t,n,r=h.path){for(let i=1;i<t.length;i++){let a=new X(...t[i-1]),o=new X(...t[i]),s=a.distanceTo(o),c=Math.ceil(s/2.6),l=Math.atan2(o.x-a.x,o.z-a.z);for(let t=0;t<c;t++){let i=a.clone().lerp(o,(t+.5)/c);b(e,n,.07,s/c*.91,r,i.x,i.y,i.z).rotation.y=l}}}function D(e,t,n,r,i,a=.7){u.columns++,b(e,a*3,.38,a*3,h.cut,t,r+.19,n),x(e,a*1.25,.3,h.bone,t,r+.51,n);let o=p(new sa(a*.82,a,i-1.4,16)),s=o.getAttribute(`position`);for(let e=0;e<s.count;e++){let t=1+.06*Math.cos(8*Math.atan2(s.getZ(e),s.getX(e)));s.setX(e,s.getX(e)*t),s.setZ(e,s.getZ(e)*t)}o.computeVertexNormals(),y(e,o,h.bone,t,r+.7+(i-1.4)/2,n),x(e,a*1.23,.3,h.bone,t,r+i-.49,n),b(e,a*2.9,.4,a*2.9,h.ivory,t,r+i-.14,n)}function O(e,t,n,r,i,a,o){let s=new Ba;s.moveTo(-t/2,0),s.lineTo(t/2,0),s.lineTo(0,n),s.closePath();let c=p(new To(s,{depth:r,bevelEnabled:!1}));c.translate(0,0,-r/2),y(e,c,h.cut,i,a,o),C(e,[i-t/2,a,o+r/2+.04],[i,a+n,o+r/2+.04],.13,h.gold),C(e,[i,a+n,o+r/2+.04],[i+t/2,a,o+r/2+.04],.13,h.gold)}function k(e,t,n,r,i,a=!1){if(u.trees++,C(e,[t,n,r],[t+.2,n+i*.71,r],.27,h.bark,!0),a)for(let a=0;a<3;a++)S(e,a===1?h.leafLight:h.leaf,t+.2,n+i*(.45+a*.18),r,[i*(.14-a*.025),i*.31,i*(.12-a*.024)]);else for(let a=0;a<4;a++){let o=a*Math.PI/2;C(e,[t,n+i*.38,r],[t+Math.cos(o)*2,n+i*.72,r+Math.sin(o)*1.6],.14,h.bark,!0),S(e,a%2?h.leafLight:h.leaf,t+Math.cos(o)*1.3,n+i*.76,r+Math.sin(o),[2.4,i*.22,1.8])}}function A(){let e=[],t=(t,n,r)=>e.push(...t,...n,...r);for(let e of[0,Math.PI/2]){let n=Math.cos(e)*.025,r=Math.sin(e)*.025;t([-n,0,-r],[n,0,r],[.12+n,.9,r]),t([-n,0,-r],[.12+n,.9,r],[.12-n,.9,-r])}for(let e=0;e<3;e++)for(let n of[-1,1]){let r=.65+e*.115;t([.1,r,0],[.1+n*.2,r+.12,.045],[.12,r+.2,.015])}let n=p(new fi);return n.setAttribute(`position`,new Q(e,3)),n.computeVertexNormals(),n}g.grain=A();function j(e,t,n,r,i,a,o=.62,s=0){for(let c=0;c<i;c++)for(let l=0;l<a;l++){let d=t+(l-(a-1)/2)*o+Math.sin(c*3+l)*.12,f=r+(c-(i-1)/2)*o,p=.8+(c*7+l*11)%9*.055;y(e,g.grain,(c+l+s)%4?h.grain:h.grainLight,d,n,f,[p,p,p]).rotation.y=c*.31+l*.18,u.grainStalks++}}function M(e,t,n,r,i,a=1.7,o=0,s=h.robe){u.authoredResidents++;let c=_(t,e);c.position.set(n,r,i),c.scale.setScalar(a/1.7),c.rotation.y=o,y(c,g.robe,s,0,.63,0,[.49,1.15,.42]),b(c,.62,.22,.38,s,0,1.13,0);let l=_(t+`-head`,c);l.position.set(0,1.47,0),S(l,h.bone,0,0,0,[.19,.23,.18]),S(l,h.darkCloth,0,.07,-.08,[.2,.2,.15]),b(l,.055,.11,.09,h.bone,0,0,.17);let d=[];for(let e of[-1,1]){let n=_(t+`-arm-`+e,c);n.position.set(e*.29,1.1,0),C(n,[0,0,0],[e*.08,-.47,.05],.065,s),S(n,h.bone,e*.08,-.5,.07,[.075,.1,.075]),d.push(n),b(c,.15,.14,.28,h.darkCloth,e*.13,.06,.07)}return{actor:c,head:l,arms:d}}let N=_(`elysium-meadow-floor`),P=_(`elysium-meadow-drift-surfaces`),F=_(`elysium-meadow-paths`),I=_(`elysium-open-colonnade`),L=_(`elysium-meadow-planting`);T(N,[[-203,-109],[-199,-151],[-174,-166],[-132,-162],[-119,-141],[-127,-104],[-160,-92],[-186,-100]],16.04,h.meadow),T(P,[[-198,-144],[-178,-153],[-164,-148],[-174,-128],[-193,-123]],16.065,h.field),T(P,[[-151,-145],[-130,-143],[-126,-128],[-142,-117],[-154,-126]],16.066,h.field),E(F,[[-127,16.1,-101],[-143,16.1,-111],[-158,16.1,-122],[-164,16.1,-145],[-164,16.1,-153]],3.8),E(F,[[-158,16.1,-122],[-178,16.1,-115],[-199,16.1,-109]],2.5);for(let e=0;e<4;e++)b(I,72-e*1.2,.28,10-e*.65,e%2?h.path:h.cut,-160,16.14+e*.28,-155);for(let e=0;e<9;e++)D(I,-190+e*7.5,-152.4,17.12,12.4,.71);for(let e=0;e<5;e++)D(I,-190+e*15,-158.4,17.12,12.4,.71);b(I,65,.75,8.2,h.cut,-160,29.94,-155.4),b(I,66,.25,8.6,h.bone,-160,30.43,-155.4),O(I,23,4.3,8.8,-160,30.6,-155.4);for(let e=0;e<16;e++)b(I,.38,.56,.09,h.bone,-189+e*3.9,29.97,-151.24);for(let[e,t,n]of[[-199,-150,14],[-191,-165,18],[-129,-159,16],[-120,-142,15],[-202,-120,11],[-184,-99,10]])k(L,e,16.05,t,n,!0);for(let[e,t,n]of[[-189,-134,7],[-132,-115,6.4],[-181,-147,6.8]])k(L,e,16.05,t,n);for(let[e,t]of[[-183,-140],[-185,-129],[-176,-142],[-140,-136],[-135,-129],[-147,-128]])j(L,e,16.09,t,5,7,.62);for(let[e,t,n]of[[0,-174,-135],[1,-181,-137],[2,-173,-145]]){let r=v(`elysium-west-wind-grain-`+e);r.position.set(t,16.1,n),j(r,0,0,0,5,7,.58,e),w(r),s.push(t=>{r.rotation.z=Math.sin(t*.62+e*.85)*.043,r.rotation.x=Math.cos(t*.43+e)*.018})}let R=M(v(`elysium-Rhadamanthys-breath`),`Rhadamanthys-in-Elysium`,-158,16.1,-122,3.15,.22,h.ivory);S(R.head,h.gold,0,.13,-.09,[.2,.17,.16]),S(R.head,h.bone,0,-.14,.075,[.16,.18,.12]);let ee=x(R.actor,.035,2.4,h.gold,.49,1.2,.11);S(R.actor,h.gold,.49,2.45,.11,[.1,.15,.1]),R.arms[1].rotation.z=-.35,s.push(e=>{R.head.rotation.y=Math.sin(e*.19)*.13,R.arms[0].rotation.x=-.1+Math.sin(e*.32)*.05,ee.rotation.z=Math.sin(e*.22)*.015});let te=v(`elysium-west-wind-cloth`);te.position.set(-184,17.2,-133);let z=new Ba;z.moveTo(0,0),z.lineTo(2.9,.15),z.lineTo(3.4,-1.1),z.lineTo(.15,-1.4),z.closePath();let ne=y(te,p(new No(z)),h.path);ne.rotation.y=-.65,C(I,[-184,16.05,-133],[-184,18,-133],.07,h.gold),s.push(e=>{te.rotation.y=Math.sin(e*.36)*.13,ne.rotation.x=Math.sin(e*.57)*.11});for(let[e,t,n]of[[0,-153,-119],[1,-151,-121],[2,-163,-117],[3,-172,-113],[4,-177,-116],[5,-145,-107],[6,-143,-109],[7,-189,-111],[8,-191,-113],[9,-169,-149],[10,-172,-149],[11,-140,-145]])M(I,`Elysian-resident-`+e,t,16.1,n,1.65+e%3*.06,.5+e*.7,e%3?h.robe:h.darkCloth);let B=_(`blessed-islands-ocean`),V=_(`blessed-islands-land`),H=_(`blessed-islands-hero-precinct`),re=_(`blessed-islands-abundance`);T(B,[[-337,-221],[-303,-233],[-263,-224],[-233,-196],[-233,-130],[-249,-91],[-302,-88],[-338,-124]],-.6,h.sea);function ie({id:e,x:t,z:n,radiusX:r,radiusZ:i,top:a,outline:o}){u.islands++;let s=[];for(let e=0;e<o.length;e++){let r=o[e],i=o[(e+1)%o.length],c=-2.6;s.push(r[0],a,r[1],i[0],a,i[1],t+(i[0]-t)*.79,c,n+(i[1]-n)*.79,r[0],a,r[1],t+(i[0]-t)*.79,c,n+(i[1]-n)*.79,t+(r[0]-t)*.79,c,n+(r[1]-n)*.79)}let c=p(new fi);c.setAttribute(`position`,new Q(s,3)),c.computeVertexNormals(),y(V,c,h.rock).name=e+`-cliffs`,T(V,o,a,h.meadow).name=e+`-ground`;for(let e=0;e<8;e++){let o=e*Math.PI/4;S(V,h.cut,t+Math.cos(o)*r*.91,a*.43,n+Math.sin(o)*i*.91,[2.4,1.7,2.1])}return a}r.forEach(ie),E(H,[[-289,9.3,-136],[-278,9.3,-145],[-274,9.3,-157]],2.2);for(let e=0;e<3;e++)b(H,16-e*.9,.3,9-e*.7,h.cut,-276,9.35+e*.3,-157);for(let e of[-282,-270])D(H,e,-155,10.1,9,.54);b(H,15,.7,4,h.bone,-276,19.45,-156),O(H,16,3,4.4,-276,19.9,-156);for(let[e,t,n]of[[-280,-145,.5],[-272,-145,-.4]])b(H,4,.7,1,h.cut,e,9.55,t).rotation.y=n;for(let e of[-284,-270])x(H,.48,.34,h.gold,e,9.5,-150),x(H,.28,.72,h.cut,e,9.95,-150);let ae=v(`island-heroes-in-conversation`),oe=M(ae,`Blessed-hero-listening`,-279,9.25,-144,1.84,.8,h.ivory),se=M(ae,`Blessed-hero-speaking`,-276,9.25,-145,1.79,-.6,h.robe);s.push(e=>{oe.head.rotation.y=.1+Math.sin(e*.23)*.1,se.arms[0].rotation.z=.32+Math.sin(e*.41)*.13,se.head.rotation.x=Math.sin(e*.3)*.04});for(let[e,t,n,r]of[[0,-286,-140,9.25],[1,-288,-142,9.25],[2,-267,-149,9.25],[3,-267,-151,9.25],[4,-292,-153,9.25],[5,-313,-181,6.15],[6,-311,-180,6.15],[7,-257,-191,11.45],[8,-259,-189,11.45]])M(H,`Blessed-island-resident-`+e,t,r,n,1.67+e%3*.055,e*.83);for(let[e,t,n,r,i]of[[-292,9.2,-152,10,!0],[-265,9.2,-160,12,!0],[-295,9.2,-137,6,!1],[-270,9.2,-135,6.5,!1],[-319,6.1,-192,7,!1],[-303,6.1,-194,7,!1],[-248,11.4,-198,10,!0],[-261,11.4,-202,7,!1]])k(re,e,t,n,r,i);for(let[e,t]of[[-315,-185],[-307,-182],[-309,-192]])j(re,e,6.16,t,5,6,.55);j(re,-254,11.46,-193,6,6,.55);let ce=v(`island-harvest-breeze`);ce.position.set(-311,6.16,-187),j(ce,0,0,0,6,7,.55),w(ce),s.push(e=>{ce.rotation.z=Math.sin(e*.53+.5)*.05,ce.rotation.x=Math.sin(e*.29)*.017});let le=v(`blessed-island-water-ribbons`),ue=[];for(let e=0;e<16;e++){let t=-331+e%4*23,n=-218+Math.floor(e/4)*34;if(r.some(({x:e,z:r,radiusX:i,radiusZ:a})=>((t-e)/(i+4))**2+((n-r)/(a+4))**2<1))continue;let i=b(le,7+e%3*2,.018,.08,h.seaLine,t,-.56,n);i.rotation.y=-.3,ue.push({o:i,x:t,z:n,phase:e})}s.push(e=>{for(let{o:t,x:n,z:r,phase:i}of ue)t.position.x=n+Math.sin(e*.23+i)*1.2,t.position.z=r+Math.sin(e*.17+i)*.55,t.scale.x=7+Math.sin(e*.31+i)*1.3}),w(N,-3.2),w(P,-3.1),w(F,-3),w(I),w(L),w(B,-7),w(V,-3.5),w(H),w(re),o.push(I,L,V,H,re);let de=(()=>{let e=0,t=0,r=0;n.traverse(t=>{t.isMesh&&(e+=(t.geometry.index?.count||t.geometry.getAttribute(`position`).count)/3)}),i.traverse(e=>{e.isMesh&&t++});for(let e of a)e.traverse(e=>{e.isMesh&&r++});return Object.freeze({regions:[`elysium`,`isles-blessed`],triangles:e,staticMeshes:t,movingMeshes:r,movingRoots:a.length,...u})})();function fe(e,t=0,r=!0){if(!d&&r&&Number.isFinite(e)){f=Math.max(0,e);for(let e of s)e(f);n.updateMatrixWorld(!0)}}function pe(){d||(d=!0,c.forEach(e=>e.dispose()),l.forEach(e=>e.dispose()),n.removeFromParent(),s.length=0)}return fe(0),{root:n,staticRoot:i,motionRoots:a,occluders:o,update:fe,getInfo:()=>({...de,disposed:d}),dispose:pe}}function Af({parent:e,webgl:t=!0}={}){if(!e?.isObject3D)throw TypeError(`A Three.js parent is required.`);let n=new Z;n.name=`punishment-landscapes`,e.add(n);let r=new Z;n.add(r);let i=new Set,a=new Set,o=[],s=!1,c=e=>(i.add(e),e),l=e=>{let n=t?new qo({color:e,roughness:.95,flatShading:!0}):new Jo({color:e,flatShading:!0});return a.add(n),n},u={basalt:l(`#292723`),stone:l(`#736f62`),bone:l(`#c7bba5`),bronze:l(`#8f7449`),ash:l(`#4b4a40`)},d=c(new aa(1,1,1)),f=c(new sa(.84,1,1,8)),p=c(new Oo(1,0));function m(e,n,r,i,a,o,s=[1,1,1]){let c=new Ii(n,r);return c.position.set(i,a,o),c.scale.set(...s),c.castShadow=c.receiveShadow=t,e.add(c),c}let h=(e,t,n,r,i,a,o,s)=>m(e,d,i,a,o,s,[t,n,r]);function g(e){let t=new Z;return t.name=e,r.add(t),t}function _(e,t,n,r=5){let i=new X(...t),a=new X(...n),o=a.clone().sub(i),s=Math.ceil(o.length()/2.6);for(let t=0;t<s;t++){let n=i.clone().lerp(a,(t+.5)/s);h(e,r,.12,o.length()/s*.9,u.stone,...n).rotation.y=Math.atan2(o.x,o.z)}}let v=g(`separate-human-punishment-promenade`);_(v,[77,3.57,-36],[174,3.57,-36],6),_(v,[174,3.57,-36],[184,3.57,-13],5),_(v,[184,3.57,-13],[195,3.57,-12],5),_(v,[77,3.57,-36],[67,3.57,-15],5);for(let e=0;e<13;e++){let t=76+e*8.9,n=10+e%3*2;h(v,2.8,.7,3,u.basalt,t,3.75,-73),m(v,f,u.stone,t,4.1+n/2,-73,[.8,n,.8]),h(v,2.4,.6,2.5,u.bone,t,4.1+n,-73),e%4!=2&&h(v,8.9,.7,2,u.stone,t+4.45,4.8+n,-73)}let y=g(`sisyphus-independent-approach`);_(y,[101,3.58,-36],[101,3.58,-42],6);for(let e of[-1,1]){for(let t=0;t<4;t++)m(y,p,t%2?u.ash:u.basalt,101+e*(13+t*.7),4.4+t*.5,-45-t*5,[2.6,1.9+t*.45,3.5]);h(y,1.1,1.9,1.1,u.bronze,101+e*4,4.35,-39)}let b=g(`tantalus-independent-water-court`);_(b,[155,3.58,-36],[155,3.58,-41],6);for(let e of[-1,1])h(b,3.2,.9,15,u.ash,155+e*13.5,3.9,-53),h(b,1,1.9,1,u.bronze,155+e*4,4.35,-39);for(let e of[83,129,178]){h(v,3.2,.8,2.4,u.basalt,e,3.9,-29);let t=h(v,2.8,.18,2.2,u.bone,e,4.35,-29);t.rotation.x=.16;for(let t=0;t<3;t++)h(v,1.7-t*.2,.03,.08,u.bronze,e,4.55+t*.04,-29.6+t*.4)}for(let e of r.children){e.updateWorldMatrix(!0,!0);let t=e.matrixWorld.clone().invert(),n=new Map,r=[];e.traverse(e=>{if(!e.isMesh)return;let i=e.geometry.clone();if(i.applyMatrix4(new In().multiplyMatrices(t,e.matrixWorld)),i.index){let e=i.toNonIndexed();i.dispose(),i=e}for(let e of Object.keys(i.attributes))[`position`,`normal`].includes(e)||i.deleteAttribute(e);n.has(e.material)||n.set(e.material,[]),n.get(e.material).push(i),r.push(e)}),r.forEach(e=>e.removeFromParent());for(let[t,r]of n){let n=c(Vd(r,!1));r.forEach(e=>e.dispose()),m(e,n,t,0,0,0)}o.push(e)}function x(){let e=0,t=0;return n.traverse(n=>{n.isMesh&&(t++,e+=(n.geometry.index?.count||n.geometry.getAttribute(`position`).count)/3)}),{regions:3,tableauxReused:[`sisyphus`,`tantalus`,`ixion`],triangles:e,meshes:t,disposed:s}}function S(){s||(s=!0,n.removeFromParent(),i.forEach(e=>e.dispose()),a.forEach(e=>e.dispose()))}return{root:n,staticRoot:r,motionRoots:[],occluders:o,update(){},getInfo:x,dispose:S}}function jf({parent:e,webgl:t=!0}={}){if(!e?.isObject3D)throw TypeError(`Memory landscapes need a Three.js parent.`);let n=new Z;n.name=`memory-and-night-environments`,e.add(n);let r=new Z;r.name=`memory-environments-static`,n.add(r);let i=[],o=[],s=[],c=new Set,l=new Set,u={landforms:0,namedCharacters:0,authoredResidents:0,trees:0,waterOutlets:0},f={},p=!1,h=0,g=e=>(c.add(e),e),_=(e,n={})=>{let r={color:e,side:2,...n},i=t?new qo({roughness:.94,flatShading:!0,...r}):new Jo(r);return l.add(i),i},v=new Map,y=e=>{if(!v.has(e)){let n=e.clone();t||(n.side=0),l.add(n),v.set(e,n)}return v.get(e)},b={rock:_(`#302e2a`),cut:_(`#5e594f`),dark:_(`#171615`),stone:_(`#837a68`),bone:_(`#d2c5ad`),ivory:_(`#e6d9c7`),gold:_(`#b0945d`),bronze:_(`#8b6e47`),red:_(`#ef4b32`),night:_(`#28272d`),sleep:_(`#9e9b90`),death:_(`#4c4b47`),earth:_(`#6e6655`),dust:_(`#938875`),ash:_(`#b9ad95`),water:_(`#364440`),waterLight:_(`#869b8e`),river:_(`#9baca2`),bark:_(`#75766a`),whiteLeaf:_(`#c0c6b5`),reed:_(`#77765e`),robe:_(`#b1ad9f`),robeDark:_(`#74736c`),veil:_(`#9aa393`,{transparent:!0,opacity:.22,depthWrite:!1}),veilLight:_(`#b7b9a9`,{transparent:!0,opacity:.3,depthWrite:!1})},x={box:g(new aa),cylinder:g(new sa(1,1,1,8)),taper:g(new sa(.7,1,1,8)),robe:g(new sa(.34,.66,1,7)),rock:g(new Oo(1,0)),head:g(new Ao(1,0)),basinWall:g(new sa(1,1,1,8,1,!0)),basinRim:g(new Mo(4.1,4.8,8).rotateX(-Math.PI/2))},S=(e,t=r,n=[0,0,0])=>{let i=new Z;return i.name=e,i.position.set(...n),t.add(i),i},C=e=>{let t=a[e],n=S(`memory-region-`+e,r,[t.x,t.y,t.z]);return n.userData.regionId=e,n},w=(e,t)=>{let r=a[e],o=S(t,n,[r.x,r.y,r.z]);return o.userData.dynamic=!0,o.userData.regionId=e,i.push(o),o},T=(e,t,n=[0,0,0])=>{let r=S(t,e,n);return f[t]={regionId:e.userData.regionId,kind:`landmark`},r};function E(e,n,r,i=0,a=0,o=0,s=[1,1,1],c=0){let l=new Ii(n,r);return l.position.set(i,a,o),l.scale.set(...s),l.castShadow=l.receiveShadow=t,l.renderOrder=c,l.userData.preserveRenderOrder=!0,e.add(l),l}let D=(e,t,n,r,i,a=0,o=0,s=0,c=0)=>E(e,x.box,y(i),a,o,s,[t,n,r],c),O=(e,t,n,r,i=0,a=0,o=0,s=0)=>E(e,x.cylinder,r,i,a,o,[t,n,t],s),k=(e,t,n,r,i,a,o=0)=>E(e,x.rock,t,n,r,i,a,o);function A(e,t,n,r,i,a=!1,o=0){let s=new X(...t),c=new X(...n),l=c.clone().sub(s),u=E(e,a?x.taper:x.cylinder,i,0,0,0,[r,l.length(),r],o);return u.position.copy(s).add(c).multiplyScalar(.5),u.quaternion.setFromUnitVectors(new X(0,1,0),l.normalize()),u}function j(e,t,n,r,i=-3.3,a=[]){let o=new Ba;t.forEach(([e,t],n)=>n?o.lineTo(e,-t):o.moveTo(e,-t)),o.closePath();for(let e of a){let t=new za;e.forEach(([e,n],r)=>r?t.lineTo(e,-n):t.moveTo(e,-n)),t.closePath(),o.holes.push(t)}let s=g(new No(o));return s.rotateX(-Math.PI/2),E(e,s,r,0,n,0,[1,1,1],i)}let M=(e,t,n=32,r=0)=>Array.from({length:n},(i,a)=>{let o=a*Math.PI*2/n,s=1+Math.sin(a*2.7+r)*.035;return[Math.cos(o)*e*s,Math.sin(o)*t*s]});function N(e,t,n,r,i=b.earth,a=[]){u.landforms++,j(e,t,n,i,-3.4,a);let o=[];for(let e=0;e<t.length;e++){let i=t[e],a=t[(e+1)%t.length],s=[i[0],n,i[1]],c=[a[0],n,a[1]],l=[i[0]*.92,r,i[1]*.92],u=[a[0]*.92,r,a[1]*.92];o.push(...s,...c,...l,...c,...u,...l)}let s=g(new fi);s.setAttribute(`position`,new Q(o,3)),s.computeVertexNormals(),E(e,s,b.rock,0,0,0,[1,1,1],-5.3)}function P(e,t,n,r=b.stone,i=2.4){for(let a=1;a<t.length;a++){let o=new X(...t[a-1]),s=new X(...t[a]),c=s.clone().sub(o),l=Math.ceil(c.length()/i);for(let t=0;t<l;t++){let i=o.clone().lerp(s,(t+.5)/l);D(e,n,.1,c.length()/l*.9,r,i.x,i.y,i.z).rotation.y=Math.atan2(c.x,c.z)}}}function F(e,t=!0){e.updateWorldMatrix(!0,!0),e.traverse(e=>{if(!f[e.name])return;let t=new Pr().setFromObject(e);t.isEmpty()||(f[e.name].bounds=[t.min.toArray(),t.max.toArray()])});let n=e.matrixWorld.clone().invert(),r=new Map,i=[];e.traverse(e=>{if(!e.isMesh)return;let t=e.geometry.clone();if(t.applyMatrix4(new In().multiplyMatrices(n,e.matrixWorld)),t.index){let e=t;t=e.toNonIndexed(),e.dispose()}for(let e of Object.keys(t.attributes))[`position`,`normal`].includes(e)||t.deleteAttribute(e);t.getAttribute(`normal`)||t.computeVertexNormals();let a=e.material.uuid+`/`+e.renderOrder;r.has(a)||r.set(a,{mat:e.material,order:e.renderOrder,parts:[]}),r.get(a).parts.push(t),i.push(e)}),i.forEach(e=>e.removeFromParent());for(let{mat:t,order:n,parts:i}of r.values()){let r=Vd(i,!1);i.forEach(e=>e.dispose()),r&&E(e,g(r),t,0,0,0,[1,1,1],n)}t&&o.push(e)}function I(e,t,[n,r,i],a=1.7,o=b.robe,s=0,c=!1){u[c?`namedCharacters`:`authoredResidents`]++;let l=S(t,e,[n,r,i]);l.scale.setScalar(a/1.7),l.rotation.y=s;let d=S(t+`-body`,l);E(d,x.robe,o,0,.59,0,[.52,1.13,.44]),D(d,.63,.25,.4,o,0,1.12,0);for(let e of[-1,1])D(d,.16,.12,.3,b.rock,e*.14,.06,.08);let p=S(t+`-head`,l,[0,1.46,0]);E(p,x.head,b.bone,0,0,0,[.2,.245,.185]),D(p,.06,.11,.085,b.bone,0,-.005,.18);let m=[-1,1].map(e=>{let n=S(t+`-arm-`+e,l,[e*.3,1.11,0]);return A(n,[0,0,0],[e*.08,-.46,.05],.075,o),k(n,b.bone,e*.08,-.49,.06,[.075,.1,.075]),n});return f[t]={regionId:e.userData.regionId||e.parent?.userData.regionId,kind:c?`named-character`:`resident`,height:a},{actor:l,body:d,head:p,arms:m}}function L(e,t,n,r,i,a=!1){u.trees++,A(e,[t,n,r],[t,n+i*.86,r],.3,a?b.ivory:b.bark,!0);for(let o=0;o<4;o++)k(e,a?o%2?b.whiteLeaf:b.ivory:b.reed,t,n+i*(.32+o*.18),r,[i*(.14-o*.025),i*.28,i*(.12-o*.022)])}{let e=`night-house`,t=C(e);N(t,[[-39,24],[-40,-20],[-24,-33],[13,-35],[36,-21],[40,17],[21,31],[-16,29]],.04,-14.7,b.cut),P(t,[[0,.15,29],[0,.15,17],[0,.15,-7]],8,b.stone);for(let e of[-1,1])D(t,14,43,14,b.rock,e*23,21.6,-15),k(t,b.dark,e*28,31,-21,[10,25,13]),D(t,3.8,39,8,b.cut,e*14,19.6,-8),D(t,.38,37,.5,b.bronze,e*11.9,18.7,-3.7),D(t,6,2,10,b.stone,e*14,40,-8);D(t,34,5.4,11,b.rock,0,43.6,-9),D(t,30,.38,8.8,b.bronze,0,40.7,-6.8);for(let e of[-1,1])D(t,8,34,2,b.dark,e*10,17,-26);D(t,9,.23,4.6,b.bronze,0,.19,-3);let n=I(w(e,`night-Nyx-motion`),`Nyx-at-the-bronze-threshold`,[0,.16,2],7.8,b.night,0,!0),r=new Ba;r.moveTo(-.37,1.2),r.lineTo(-.91,.1),r.lineTo(.91,.1),r.lineTo(.37,1.2),r.closePath(),E(n.body,g(new No(r)),b.night,0,0,-.2),k(n.head,b.night,0,.03,-.06,[.26,.31,.23]),D(n.head,.2,.17,.035,b.bone,0,-.04,.178);for(let[e,t]of[[-.52,.45],[.43,.7],[-.32,.91],[.22,.31]])k(n.body,b.gold,e,t,-.23,[.025,.025,.025]);n.arms[0].rotation.z=.28,n.arms[1].rotation.z=-.28,s.push(e=>{n.head.rotation.y=Math.sin(e*.11)*.055,n.arms[0].rotation.z=.28+Math.sin(e*.13)*.025});let i=I(w(e,`night-Hypnos-breath`),`Hypnos-at-rest`,[-8.2,1.4,11],3.9,b.sleep,.12,!0);i.actor.rotation.z=-.82,i.actor.rotation.x=.22,i.head.rotation.z=.26,i.arms[0].rotation.z=.8,i.arms[1].rotation.x=-.85;for(let e of[-1,1])D(i.head,.085,.025,.04,b.rock,e*.085,.01,.183);D(t,7.8,.8,3.8,b.cut,-7.2,.48,11.1),D(t,6.4,.28,3.1,b.sleep,-7.2,1.03,11.1),s.push(e=>{i.body.scale.y=1+Math.sin(e*.3)*.012,i.head.rotation.z=.26+Math.sin(e*.18)*.016});let a=I(w(e,`night-Thanatos-watch`),`Thanatos-keeping-still`,[8,.12,10],4.9,b.death,-.18,!0);k(a.body,b.death,0,.98,-.1,[.43,.31,.28]),a.arms[0].rotation.z=.75,a.arms[1].rotation.z=-.75,a.arms.forEach(e=>e.rotation.x=-.45),s.push(e=>{a.head.rotation.y=-.06+Math.sin(e*.09)*.06});let o=w(e,`night-and-day-threshold-crossing`),c=D(o,5.8,.035,8,b.stone,-4,.34,-2,-3.05),l=D(o,5.8,.04,8,b.night,4,.35,-2,-3.04);s.push(e=>{let t=Math.sin(e*.1)*4.5;c.position.x=t,l.position.x=-t,c.scale.x=5+Math.cos(e*.1)*.6,l.scale.x=5-Math.cos(e*.1)*.6}),F(t)}{let e=`dream-gates`,t=C(e);N(t,[[-35,21],[-32,-28],[-10,-39],[18,-35],[34,-21],[35,17],[13,29],[-14,28]],.04,-11.5,b.cut),P(t,[[-23,.15,22],[-18,.15,12],[0,.15,8],[0,.15,-27]],5.2,b.bone);let n=T(t,`Homeric-white-rock`,[-22,.1,9]);k(n,b.ivory,0,9.8,0,[6.3,14,4.8]),k(n,b.bone,2.1,5.6,1,[4,7,4.2]),k(n,b.stone,-3,1.2,1.5,[5,2,5]);let r=T(t,`Homeric-gates-of-the-sun`);for(let e of[-1,1])D(r,4.1,26,7,b.cut,e*9,13.1,-8),D(r,.42,23,.3,b.gold,e*6.7,12,-4.35),k(r,b.stone,e*11,22,-9,[5,8,5]);D(r,23,2.2,6,b.stone,0,27.3,-8),D(r,13.7,.24,2,b.gold,0,26,-5),E(r,g(new Mo(3.5,4.1,24,1,0,Math.PI*1.55)),b.gold,0,30,-4.6);let i=w(e,`dream-route-procession`),a=I(i,`Hermes-at-the-sun-gates`,[0,.15,8],3.15,b.robe,.1,!0);A(a.actor,[.47,.1,.1],[.47,2.15,.1],.032,b.gold),k(a.actor,b.gold,.47,2.16,.1,[.08,.15,.08]),a.arms[1].rotation.z=-.3;let o=[[-3.1,12],[-4.9,15],[3.6,14]].map(([e,t],n)=>I(i,`Dream-route-shade-`+n,[e,.15,t],1.7+n*.04,b.robeDark,.1));s.push(e=>{a.arms[0].rotation.x=-.18+Math.sin(e*.24)*.06,a.head.rotation.y=Math.sin(e*.17)*.1,o.forEach((t,n)=>{t.actor.position.z=12+n*1.35+Math.sin(e*.14+n)*.32,t.head.rotation.y=Math.sin(e*.2+n)*.08})});let c=w(e,`land-of-dreams-veils`),l=[];f[c.name]={regionId:e,kind:`landmark`};for(let e=0;e<4;e++){let t=new Ba;t.moveTo(-7,0),t.lineTo(-9,4),t.lineTo(-4,7),t.lineTo(3,6),t.lineTo(8,2),t.lineTo(6,0),t.closePath();let n=E(c,g(new No(t)),e%2?b.veil:b.veilLight,0,2+e*.8,-19-e*4.4);n.rotation.y=e%2?.12:-.12,l.push(n)}s.push(e=>l.forEach((t,n)=>{t.position.x=Math.sin(e*.12+n*.9)*1.6,t.position.y=2+n*.8+Math.sin(e*.15+n)*.3})),F(t)}{let e=`lethe`,t=C(e);N(t,[[-39,22],[-37,-22],[-17,-33],[22,-30],[39,-16],[38,23],[16,33],[-21,31]],.04,-6.8,b.earth);for(let[e,n]of[[[[-33,-22],[-12,-28],[-3,-14],[-13,-3],[-32,-6]],b.dust],[[[7,-22],[28,-24],[34,-6],[17,0],[3,-9]],b.ash],[[[-27,20],[-7,18],[5,29],[-17,29]],b.dust]])j(t,e,.065,n);for(let e=0;e<15;e++){let n=-29+e*4.2,r=-17+Math.sin(e*1.3)*7;D(t,2.3,.018,.07,b.cut,n,.09,r,-3.2).rotation.y=.4+e*.61}let n=[];for(let e=0;e<=32;e++){let t=-34+e*68/32,r=9+Math.sin(t*.09)*2.3;n.push([t,r-1.45])}for(let e=32;e>=0;e--){let t=-34+e*68/32,r=9+Math.sin(t*.09)*2.3;n.push([t,r+1.45])}j(T(t,`Ameles-water-on-the-plain-of-Lethe`),n,.075,b.river,-3.15),P(t,[[4,.15,-29],[2,.15,-16],[1,.15,-2],[1,.15,5]],3.3,b.stone,4.5);for(let[e,n,r]of[[-31,2,1.5],[28,17,1.1],[25,-15,.8],[-24,-19,.7]])k(t,b.stone,e,.45,n,[r,.8,r*.7]);let r=w(e,`Lethe-waiting-not-forgetting-user-data`),i=I(r,`Ameles-waiting-shade`,[1,.15,15],2.65,b.robe,-.5);i.head.rotation.x=.14,i.arms[0].rotation.x=-.35;let a=I(r,`Ameles-seated-companion`,[-4,.15,17],1.72,b.robeDark,.5);a.actor.scale.y*=.72,s.push(e=>{i.head.rotation.y=-.1+Math.sin(e*.13)*.1,i.arms[0].rotation.x=-.35+Math.sin(e*.21)*.04,a.head.rotation.x=.12+Math.sin(e*.17)*.03});for(let[e,n,r]of[[0,-15,16],[1,-17,18],[2,19,15],[3,22,16],[4,-3,-10],[5,4,-18]])I(t,`Lethe-distant-shade-`+e,[n,.15,r],1.65+e%3*.05,e%2?b.robeDark:b.robe,e*.6);let o=w(e,`Ameles-slow-surface`),c=[];for(let e=0;e<12;e++){let t=-30+e*5,n=9+Math.sin(t*.09)*2.3,r=D(o,1.8,.025,.055,b.waterLight,t,.105,n,-3.05);c.push({line:r,x:t,z:n,phase:e})}s.push(e=>c.forEach(({line:t,x:n,z:r,phase:i})=>{t.position.x=n+Math.sin(e*.22+i)*.35,t.position.z=r+Math.sin(e*.13+i)*.12})),F(t)}{let e=`mnemosyne`,t=C(e);N(t,[[-28,22],[-28,-19],[-12,-29],[16,-27],[29,-12],[27,22],[7,28],[-16,26]],.04,-10.5,b.cut),P(t,[[0,.15,27],[1,.15,14],[0,.15,3]],4.5,b.bone);for(let[e,n]of[[-1,b.stone],[1,b.bone]]){let r=e*9;u.waterOutlets++;let i=T(t,`Memory-spring-outlet-`+(e<0?`west`:`east`),[r,0,0]);k(i,b.rock,0,5.8,-12,[6.4,8.3,5.2]),D(i,2.6,4.3,1.6,n,0,3.8,-7.7),D(i,.47,3.2,.1,b.waterLight,0,3.45,-6.8);for(let e of[4.8,4.1])E(i,x.basinWall,b.stone,0,.33,-4,[e,.5,e]);E(i,x.basinRim,b.stone,0,.58,-4),O(i,4.1,.06,b.water,0,.465,-4),P(t,[[0,.16,3],[e*5,.16,1],[e*8,.16,-.1]],2.2,n)}L(T(t,`Mnemosyne-white-cypress`,[-18,.1,3]),0,0,0,20,!0);let n=w(e,`memory-spring-guardians`),r=I(n,`Memory-spring-guardian-west`,[-4.5,.15,3],3.35,b.robe,-.12),i=I(n,`Memory-spring-guardian-east`,[4.5,.15,3],3.35,b.robeDark,.12);r.arms[1].rotation.z=-.45,i.arms[0].rotation.z=.45,s.push(e=>{r.head.rotation.y=Math.sin(e*.16)*.08,i.head.rotation.y=-Math.sin(e*.16)*.08,r.arms[1].rotation.x=Math.sin(e*.22)*.04}),D(t,2.5,.65,2.2,b.rock,1,.42,13),D(t,2.1,.19,1.9,b.stone,1,.86,13);let a=T(t,`Small-uninscribed-gold-tablet`,[1,1.45,13]),o=D(a,.82,1.17,.07,b.gold);o.rotation.x=-.28,D(a,.81,.055,.08,b.bronze,0,.565,-.16);let c=w(e,`memory-spring-water`),l=[];for(let e of[-1,1])for(let t=0;t<3;t++){let n=E(c,g(new Mo(1+t*.8,1.035+t*.8,20)),b.waterLight,e*9,.51,-4);n.rotation.x=-Math.PI/2,l.push({ring:n,phase:t+e})}s.push(e=>l.forEach(({ring:t,phase:n})=>{let r=1+Math.sin(e*.4+n)*.07;t.scale.set(r,r,1)})),F(t)}{let e=`acherousia`,t=C(e),n=M(47,36,40),r=a[e],i=d.outline.map(([e,t])=>[e-r.x,t-r.z]);N(t,n,.04,-6.5,b.dust,[i]),j(T(t,`Acherousian-open-water`),i,d.waterY-r.y,b.water,-3.45);let o=[];for(let e=0;e<i.length;e++){let t=i[e],n=i[(e+1)%i.length];o.push(t[0],.04,t[1],n[0],.04,n[1],t[0]*.99,-.23,t[1]*.99,n[0],.04,n[1],n[0]*.99,-.23,n[1]*.99,t[0]*.99,-.23,t[1]*.99)}let c=g(new fi);c.setAttribute(`position`,new Q(o,3)),c.computeVertexNormals(),E(t,c,b.stone,0,0,0,[1,1,1],-3.3),P(t,[[0,.15,-33],[0,.15,-27]],4.5,b.bone),P(t,[[41,.15,10],[39,.15,8],[35,.15,3]],3.8,b.bone),P(t,[[-39,.15,15],[-34,.15,15],[-29,.15,13]],3.3,b.stone);for(let[e,n,r]of[[-12,1,3.6],[15,-11,2.9],[4,17,1.7]])k(t,b.rock,e,1,n,[r,2.4,r*.8]),k(t,b.stone,e+.8,1.5,n+.1,[r*.7,1.9,r*.6]);for(let e=0;e<18;e++){let n=e/18*Math.PI*2,r=Math.cos(n)*39,i=Math.sin(n)*28;for(let e=0;e<3;e++)A(t,[r+e*.23,.1,i],[r+e*.23+.2,1.3+e*.23,i+.15],.035,b.reed)}let l=w(e,`acherousia-shore-waiting`),u=I(l,`Acherousia-waiting-shade`,[34.5,.15,4],2.9,b.robe,-.65),f=I(l,`Acherousia-near-companion`,[36.7,.15,8],1.72,b.robeDark,-.4);s.push(e=>{u.head.rotation.y=-.1+Math.sin(e*.12)*.08,u.arms[0].rotation.x=-.14+Math.sin(e*.18)*.03,f.head.rotation.x=Math.sin(e*.15)*.04});for(let[e,n,r]of[[0,-4,-28],[1,3,-29],[2,7,-29],[3,-35,15],[4,-36,18],[5,18,28],[6,22,27],[7,25,24]])I(t,`Acherousia-shore-resident-`+e,[n,.15,r],1.65+e%3*.04,e%2?b.robeDark:b.robe,e*.63);let p=w(e,`acherousia-slow-water`),m=[];for(let e=0;e<16;e++){let t=-26+e%4*16,n=-17+Math.floor(e/4)*11;if(Math.hypot(t/33,n/24)>.91)continue;let r=D(p,4+e%3,.018,.055,b.waterLight,t,-.18,n,-3.1);m.push({line:r,x:t,z:n,phase:e})}s.push(e=>m.forEach(({line:t,x:n,z:r,phase:i})=>{t.position.x=n+Math.sin(e*.12+i)*.45,t.position.z=r+Math.sin(e*.09+i)*.16,t.scale.x=4+i%3+Math.sin(e*.17+i)*.3})),F(t)}function R(e,t=0,r=!0){!p&&r&&Number.isFinite(e)&&(h=Math.max(0,e),s.forEach(e=>e(h)),n.updateMatrixWorld(!0))}R(0);for(let[e,t]of Object.entries(f)){let r=n.getObjectByName(e);if(t.position=r.getWorldPosition(new X).toArray(),!t.bounds){let e=new Pr().setFromObject(r);t.bounds=[e.min.toArray(),e.max.toArray()]}}let ee=(()=>{let e=0,t=0,a=0,o=0;return n.traverse(t=>{t.isMesh&&(e+=(t.geometry.index?.count||t.geometry.getAttribute(`position`).count)/3)}),r.traverse(e=>{e.isMesh&&(a++,t+=(e.geometry.index?.count||e.geometry.getAttribute(`position`).count)/3)}),i.forEach(e=>e.traverse(e=>{e.isMesh&&o++})),Object.freeze({regions:Object.keys(m),triangles:e,staticTriangles:t,movingTriangles:e-t,staticMeshes:a,movingMeshes:o,movingRoots:i.length,...u})})();function te(){p||(p=!0,n.removeFromParent(),s.length=0,c.forEach(e=>e.dispose()),l.forEach(e=>e.dispose()))}return{root:n,staticRoot:r,motionRoots:i,occluders:o,stats:ee,anchors:f,update:R,getInfo:()=>({...ee,clock:h,disposed:p}),dispose:te}}function Mf({parent:e,webgl:t=!0}={}){if(!e?.isObject3D)throw TypeError(`The boundary landscapes need a Three.js parent.`);let n=new Z;n.name=`boundary-environments`,e.add(n);let r=new Z;r.name=`boundary-static-landscapes`,n.add(r);let i=[],s=[],c=[],l=new Set,u=new Set,d=[],f=[],p=[`taenarum`,`oceanus`,`avernus`,`mourning-fields`],m={namedActorAppearances:0,crewFigures:0,distantShades:0,trees:0,columns:0,waterSurfaces:0},h=!1,g=0,_=e=>(l.add(e),e),v=(e,n=!1,r=0)=>{let i={color:e,side:2},a=n?new wi(i):t?new qo({...i,roughness:.94,metalness:r,flatShading:!0}):new Jo({...i,flatShading:!0});return u.add(a),a},y=new Map,b=e=>{if(!y.has(e)){let n=e.clone();t||(n.side=0),u.add(n),y.set(e,n)}return y.get(e)},x={stone:v(`#77796b`),cut:v(`#a4a18a`),dark:v(`#292d28`),rock:v(`#484f45`),ash:v(`#65695b`),earth:v(`#4d5549`),bone:v(`#d1c8b2`),ivory:v(`#e6d9c7`),skin:v(`#c3b49a`),cloth:v(`#9a9987`),shadowCloth:v(`#666b61`),mantle:v(`#854c40`),mourning:v(`#716457`),leaf:v(`#555f49`),leafLight:v(`#737b5c`),bark:v(`#4b473a`),gold:v(`#b89b60`,!1,.2),bronze:v(`#83724e`,!1,.18),lion:v(`#9a8358`),void:v(`#101412`,!0),sea:v(`#253531`,!0),lake:v(`#2b3430`,!0),flow:v(`#62786e`),glint:v(`#9b9e85`),wood:v(`#332d25`)},S={box:_(new aa),cylinder:_(new sa(1,1,1,8)),taper:_(new sa(.68,1,1,8)),rock:_(new Oo(1,0)),head:_(new Ao(1,0)),robe:_(new sa(.35,.64,1,7))};function C(e,t=r,n=[0,0,0]){let i=new Z;return i.name=e,i.position.set(...n),t.add(i),i}function w(e,t=[0,0,0]){let r=C(e,n,t);return r.userData.dynamic=!0,i.push(r),r}function T(e,t){let n=a[e];return C(t,r,[n.x,n.y,n.z])}let E=(e,n,r,i=0,a=0,o=0,s=[1,1,1],c=0)=>{let l=new Ii(n,r);return l.position.set(i,a,o),l.scale.set(...s),l.renderOrder=c,l.castShadow=l.receiveShadow=t,e.add(l),l},D=(e,t,n,r,i,a=0,o=0,s=0,c=0)=>E(e,S.box,b(i),a,o,s,[t,n,r],c),O=(e,t,n,r,i,a,o=0)=>E(e,S.rock,t,n,r,i,a,o),k=(e,t,n,r,i=0,a=0,o=0)=>E(e,S.cylinder,r,i,a,o,[t,n,t]);function A(e,t,n,r,i,a=!1){let o=new X(...t),s=new X(...n),c=o.distanceTo(s),l=E(e,a?S.taper:S.cylinder,i,0,0,0,[r,c,r]);return l.position.copy(o).add(s).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new X(0,1,0),s.sub(o).normalize()),l}function j(e,t=[]){let n=new Ba;e.forEach(([e,t],r)=>r?n.lineTo(e,-t):n.moveTo(e,-t)),n.closePath();for(let e of t){let t=new za;e.forEach(([e,n],r)=>r?t.lineTo(e,-n):t.moveTo(e,-n)),t.closePath(),n.holes.push(t)}return n}function M(e,t,n,r,i=0,a=[]){let o=_(new No(j(t,a)));return o.rotateX(-Math.PI/2),E(e,o,r,0,n,0,[1,1,1],i)}let N=(e,t,n=0,r=0,i=40)=>Array.from({length:i},(a,o)=>{let s=o/i*Math.PI*2;return[n+Math.cos(s)*e,r+Math.sin(s)*t]});function P(e,t,n,r,i,a=x.earth,o=[],s=[[r,i,-3.3]]){M(e,n,r,a,-3.2,o);for(let[t,r,i]of s){let a=[];for(let e=0;e<n.length;e++){let i=n[e],o=n[(e+1)%n.length];a.push(i[0],t,i[1],o[0],t,o[1],o[0],r,o[1],i[0],t,i[1],o[0],r,o[1],i[0],r,i[1])}let o=_(new fi);o.setAttribute(`position`,new Q(a,3)),o.computeVertexNormals(),E(e,o,x.rock,0,0,0,[1,1,1],i)}f.push({id:t,top:r+e.position.y,bottom:i+e.position.y,outline:n.map(([t,n])=>[t+e.position.x,n+e.position.z])})}function F(e,t,n=3.3,r=x.cut,i=!1){for(let a=1;a<t.length;a++){let o=new X(...t[a-1]),s=new X(...t[a]),c=s.clone().sub(o),l=Math.ceil(c.length()/2);for(let t=0;t<l;t++){let a=o.clone().lerp(s,(t+.5)/l),u=c.length()/l*.94,d=D(e,n,.12,u,r,a.x,a.y,a.z);d.rotation.y=Math.atan2(c.x,c.z),i&&a.y>.45&&(D(e,n,a.y-.25,u+.06,x.rock,a.x,(a.y+.25)/2,a.z).rotation.y=d.rotation.y)}}}function I(e,t,n,r,i,a=.45){m.columns++,D(e,a*3.1,.3,a*3.1,x.cut,t,r+.15,n),k(e,a*1.2,.23,x.bone,t,r+.42,n),E(e,S.taper,x.bone,t,r+i/2,n,[a,i-.95,a]),k(e,a*1.2,.25,x.bone,t,r+i-.32,n),D(e,a*3,.3,a*3,x.ivory,t,r+i-.1,n)}function L(e,t,n,r,i,a,o){let s=new Ba;s.moveTo(-t/2,0),s.lineTo(t/2,0),s.lineTo(0,n),s.closePath();let c=_(new To(s,{depth:r,bevelEnabled:!1}));c.translate(0,0,-r/2),E(e,c,x.cut,i,a,o),A(e,[i-t/2,a,o+r/2],[i,a+n,o+r/2],.08,x.bone),A(e,[i,a+n,o+r/2],[i+t/2,a,o+r/2],.08,x.bone)}function R(e,t,n,r,i,a=!0){m.trees++,A(e,[t,n,r],[t+.15,n+i*.72,r],a?.18:.25,x.bark,!0);for(let o=0;o<(a?4:3);o++){let s=o*Math.PI*.57,c=a?1.4:1;A(e,[t,n+i*.35,r],[t+Math.cos(s)*c,n+i*.76,r+Math.sin(s)*c],.095,x.bark,!0),O(e,o%2?x.leaf:x.leafLight,t+Math.cos(s)*c*.75,n+i*(a?.75:.6+o*.12),r+Math.sin(s)*c*.6,[a?2.5:1.15,a?i*.25:i*.31,a?2.1:1.1])}}function ee(e,t,n,r,i,a,o,s=x.cloth,{region:c=null,identity:l=null,tradition:u=null}={}){let f=C(t,e,[n,r,i]);f.scale.setScalar(a/1.7),f.rotation.y=o,E(f,S.robe,s,0,.61,0,[.49,1.12,.43]),D(f,.65,.2,.39,s,0,1.12,0);let p=C(t+`-head`,f,[0,1.46,0]);O(p,x.skin,0,0,0,[.19,.24,.18]),O(p,x.shadowCloth,0,.08,-.07,[.2,.2,.16]),D(p,.055,.11,.09,x.skin,0,0,.17);let h=[];for(let e of[-1,1]){let n=C(t+`-arm-`+e,f,[e*.3,1.1,0]);A(n,[0,0,0],[e*.06,-.47,.05],.065,s),O(n,x.skin,e*.07,-.5,.06,[.075,.1,.075]),h.push(n),D(f,.15,.14,.29,x.wood,e*.13,.06,.08)}return l&&(m.namedActorAppearances++,f.updateWorldMatrix(!0,!1),d.push({id:t,identity:l,region:c,tradition:u,height:a,position:f.getWorldPosition(new X).toArray()})),{root:f,head:p,arms:h}}function te(e,t=!0){e.updateWorldMatrix(!0,!0);let n=e.matrixWorld.clone().invert(),r=new Map,i=[];e.traverse(e=>{if(!e.isMesh)return;let t=e.geometry.clone();if(t.applyMatrix4(new In().multiplyMatrices(n,e.matrixWorld)),t.index){let e=t;t=t.toNonIndexed(),e.dispose()}for(let e of Object.keys(t.attributes))[`position`,`normal`].includes(e)||t.deleteAttribute(e);t.getAttribute(`normal`)||t.computeVertexNormals();let a=e.material.uuid+`:`+e.renderOrder;r.has(a)||r.set(a,{m:e.material,order:e.renderOrder,pieces:[]}),r.get(a).pieces.push(t),i.push(e)}),i.forEach(e=>e.removeFromParent());for(let{m:t,order:n,pieces:i}of r.values()){let r=Vd(i,!1);if(i.forEach(e=>e.dispose()),r){let i=E(e,_(r),t,0,0,0,[1,1,1],n);i.userData.preserveRenderOrder=!0}}t&&s.push(e)}function z(e){let t=a[e];return[t.x,t.y,t.z]}function ne(e,t,n,r=x.sea,i=-6){m.waterSurfaces++,M(e,t,n,r,i)}{let e=T(`taenarum`,`taenarum-coast-and-sanctuary`);P(e,`taenarum-coastal-ground`,[[-32,-9],[-24,-28],[6,-30],[28,-15],[30,10],[15,24],[-8,24],[-30,14]],0,-8,x.ash),ne(e,[[-36,13],[-30,14],[-8,24],[15,24],[33,12],[35,47],[-36,47]],o.y-e.position.y,x.sea,o.waterOrder);for(let[t,n,r,i,a]of[[-20,-12,18,7,9],[1,-13,22,6,9],[-9,-24,23,17,8],[-28,-18,14,5,7],[18,-17,12,6,6]])O(e,x.rock,t,r*.43,n,[i,r*.57,a]);O(e,x.stone,-9,17,-13,[15,5.7,9]),D(e,12.5,13,.12,x.void,-9,6.4,-9.5),D(e,11.8,.25,9,x.dark,-9,.07,-10),F(e,[[5,.18,24],[-3,.18,11],[-9,.18,-6]],4.1);for(let[t,n,r]of[[-22,16,2.4],[-15,21,1.7],[21,18,2.3],[28,8,2.1],[-30,6,3]])O(e,x.stone,t,.1,n,[r,r*.65,r*1.4]);for(let t=0;t<3;t++)D(e,14-t*.65,.28,12-t*.65,x.cut,17,.14+t*.28,1);for(let t of[12,22])for(let n of[-2,4])I(e,t,n,.84,5.6,.42);D(e,12.5,.55,8.6,x.stone,17,6.53,1),L(e,13.4,1.8,8.8,17,6.8,1),D(e,2.2,.6,1.7,x.stone,17,1.14,-.7),k(e,.23,1.9,x.bone,17,2.36,-.7),A(e,[17,2.3,-.6],[17,4.5,-.6],.055,x.bronze);for(let t of[-.38,0,.38])A(e,[17,3.7,-.6],[17+t,4,-.6],.045,x.bronze),A(e,[17+t,4,-.6],[17+t,4.65,-.6],.045,x.bronze);let t=E(e,S.taper,x.wood,-2.7,.98,5.1,[.23,2.1,.23]);t.rotation.z=-.32,O(e,x.lion,-2.4,1.91,5.1,[.32,.54,.29]),te(e);let n=ee(w(`taenarum-Heracles-tableau`,z(`taenarum`)),`Heracles-at-Taenarum`,-5,.18,4,2.45,-.48,x.bone,{region:`taenarum`,identity:`heracles`,tradition:`Greek mythographic`});O(n.root,x.lion,0,1.15,-.18,[.47,.32,.28]),O(n.root,x.lion,-.28,.92,-.2,[.2,.42,.13]),O(n.head,x.bronze,0,-.16,.03,[.16,.17,.15]),c.push(e=>{n.head.rotation.y=-.1+Math.sin(e*.24)*.12,n.arms[0].rotation.x=-.16+Math.sin(e*.31)*.045});let r=w(`taenarum-coastal-surf`,z(`taenarum`)),i=[];for(let e=0;e<6;e++){let t=D(r,8+e%3*3,.025,.1,x.glint,-26+e*10,-1.76,29+e%2*4);i.push({o:t,x:t.position.x,z:t.position.z,width:t.scale.x,phase:e})}c.push(e=>{for(let{o:t,x:n,z:r,width:a,phase:o}of i)t.position.x=n+Math.sin(e*.29+o)*1.1,t.position.z=r+Math.sin(e*.19+o)*.4,t.scale.x=a*(.85+Math.sin(e*.3+o)*.12)})}{let e=T(`oceanus`,`oceanus-cosmic-water-edge`),t=Array.from({length:8},()=>[]),n=dn.clamp;for(let e=0;e<26;e++)for(let r=0;r<38;r++){let i=-715+e*758/26,a=-715+(e+1)*758/26,o=-546+r*1100/38,s=-546+(r+1)*1100/38,c=(i+a)/2,l=(o+s)/2,u=n((c+565)/410,0,1),d=n((l+456)/290,0,1),f=n((464-l)/280,0,1),p=1-(1-n((140-Math.abs(l))/70,0,1))*n((c+25)/68,0,1),m=Math.min(8,Math.floor(Math.min(u,d,f,p)*8));m&&t[m-1].push(i,0,o,i,0,s,a,0,s,i,0,o,a,0,s,a,0,o)}t.forEach((t,n)=>{if(!t.length)return;let r=_(new fi);r.setAttribute(`position`,new Q(t,3)),r.computeVertexNormals();let i=n===7?x.sea:v(`#253531`,!0);n!==7&&(i.transparent=!0,i.opacity=(n+1)/8,i.depthWrite=!1),E(e,r,i,0,0,0,[1,1,1],-7.05)}),m.waterSurfaces++,P(e,`oceanus-eastern-shore`,[[37,-14],[55,-19],[60,-5],[60,20],[44,20],[36,11]],4.1,-7,x.ash,[],[[4.1,.9,-3.3],[.9,0,-7.025],[0,-7,-7.1]]),F(e,[[59,4.15,13],[51,4.15,10],[43,4.15,6],[39,4.15,-2]],2.8);for(let[t,n,r]of[[38,-9,4],[38,13,3.5],[57,-12,2.5]])O(e,x.stone,t,3,n,[1.6,1.8,r]);for(let t=0;t<7;t++){let n=-67+t%3*15,r=-60+t*18;D(e,34+t%3*9,.02,.06,x.flow,n,.045,r).rotation.y=-.12}te(e);let r=w(`oceanus-broad-currents`,z(`oceanus`)),i=[];for(let e=0;e<9;e++){let t=D(r,21+e%4*7,.018,.09,x.flow,-48+e%3*25,.065,-51+Math.floor(e/3)*45);t.rotation.y=-.14,i.push({o:t,x:t.position.x,z:t.position.z,w:t.scale.x,phase:e})}c.push(e=>{for(let{o:t,x:n,z:r,w:a,phase:o}of i)t.position.x=n+Math.sin(e*.1+o)*3.6,t.position.z=r+Math.sin(e*.08+o)*.5,t.scale.x=a*(.9+Math.sin(e*.13+o)*.08)});let a=ee(w(`oceanus-Odysseus-at-the-shore`,z(`oceanus`)),`Odysseus-at-Oceanus`,43,4.15,6,2,-1.5,x.cloth,{region:`oceanus`,identity:`odysseus`,tradition:`Homeric`});O(a.head,x.wood,0,-.15,.015,[.15,.15,.14]),D(a.root,.085,.72,.1,x.wood,-.31,.62,-.1).rotation.z=-.1,c.push(e=>{a.head.rotation.y=.06+Math.sin(e*.2)*.1,a.arms[0].rotation.z=-.27+Math.sin(e*.3)*.06});let o=w(`oceanus-dark-ship`,z(`oceanus`));o.position.add(new X(10,.25,6)),o.rotation.y=.45;let s=[[-8.5,.18],[-5.5,2.1],[4.7,2.2],[8.3,.22]],l=[];for(let e=1;e<s.length;e++)for(let t of[-1,1]){let[n,r]=s[e-1],[i,a]=s[e];l.push(t*r,1.25,n,t*a,1.25,i,t*a*.5,0,i,t*r,1.25,n,t*a*.5,0,i,t*r*.5,0,n)}let u=_(new fi);u.setAttribute(`position`,new Q(l,3)),u.computeVertexNormals(),E(o,u,x.wood),M(o,[[-.18,-8.5],[-2.1,-5.5],[-2.2,4.7],[-.22,8.3],[.22,8.3],[2.2,4.7],[2.1,-5.5],[.18,-8.5]],1.24,x.shadowCloth);for(let e of[-1,1])A(o,[e*2,1.4,-5.5],[e*2.05,1.4,4.7],.11,x.wood);k(o,.12,8.8,x.wood,0,5.1,-.5),A(o,[-3.3,8,-.5],[3.3,8,-.5],.1,x.wood);let d=new Ba;d.moveTo(-3.1,0),d.lineTo(3.1,0),d.lineTo(2.55,-4.3),d.lineTo(-2.55,-4.3),d.closePath(),E(o,_(new No(d)),x.shadowCloth,0,7.9,-.5);for(let e=0;e<3;e++)ee(o,`Oceanus-crew-`+e,e%2?.65:-.6,1.26,-3.5+e*3,1.67,.2+e*.6,x.shadowCloth),m.crewFigures++;te(o,!1);let f=o.position.y,p=o.position.z;c.push(e=>{o.position.y=f+Math.sin(e*.48)*.085,o.position.z=p+Math.sin(e*.12)*.8,o.rotation.z=Math.sin(e*.35)*.014})}{let e=T(`avernus`,`avernus-closed-lake-and-descent`),t=N(18.5,16.2,0,2),n=N(35,34);n[5]=[26,29],P(e,`avernus-enclosed-ground`,n,.3,-10,x.earth,[t]),ne(e,t,.1,x.lake,-3.35);for(let t=0;t<18;t++){let n=t/18*Math.PI*2,r=Math.cos(n)*26.5,i=Math.sin(n)*26;if(r>8&&i>-22)continue;let a=5+t%4*2.2;O(e,t%3?x.rock:x.dark,r,a*.4,i,[3.6,a*.6,4])}for(let[t,n,r]of[[-28,8,13],[-24,-17,16],[27,5,12],[21,23,11],[-17,26,10],[26,-22,14]])R(e,t,.3,n,r,!1);F(e,[[23,.45,28],[27,.45,15],[25,.45,1],[20,2.2,-11],[12,3.55,-17],[4,4.2,-19]],3.6,x.cut,!0);for(let t=0;t<8;t++){let n=t/7,r=4-n*6,i=-19-n*9,a=4.2-n*3.1,o=D(e,4.2,.42,1.7,x.stone,r,a-.21,i);o.rotation.y=.59,D(e,4.3,Math.max(.15,a-.3),1.8,x.rock,r,(a+.3)/2,i).rotation.y=.59}for(let[t,n,r,i]of[[-12,-27,21,6],[8,-28,25,6],[-2,-33,24,12]])O(e,x.dark,t,r*.43,n,[i,r*.57,5.6]);O(e,x.rock,-2,19,-27,[13,5,6]),D(e,11.8,12.5,.1,x.void,-2,7,-28.4),D(e,11.6,.16,5,x.dark,-2,1.04,-27);for(let t of[-7.5,3.5])D(e,.6,3.2,.65,x.rock,t,2.7,-22),k(e,.25,.25,x.bronze,t,4.38,-22),O(e,x.gold,t,4.72,-22,[.19,.5,.17]);te(e);let r=w(`avernus-Sibyl-and-Aeneas`,z(`avernus`)),i=ee(r,`Sibyl-at-Avernus`,9,3.8,-17.3,2.04,-.65,x.shadowCloth,{region:`avernus`,identity:`cumaean-sibyl`,tradition:`Roman literary`});O(i.head,x.cloth,0,.08,-.06,[.23,.29,.22]),i.arms[0].rotation.z=.65;let a=ee(r,`Aeneas-at-Avernus`,15,2.95,-13.6,2.15,-.7,x.bone,{region:`avernus`,identity:`aeneas`,tradition:`Roman literary`});O(a.root,x.mantle,0,1.05,-.2,[.4,.49,.13]),D(a.root,.55,.09,.43,x.bronze,0,.83,0);let o=C(`Aeneas-golden-bough`,a.arms[1],[.08,-.44,.1]);A(o,[0,0,0],[.12,.9,.05],.026,x.gold);for(let e=0;e<5;e++){let t=.24+e*.13,n=e%2?1:-1;A(o,[.06,t,0],[n*.27,t+.18,.02],.016,x.gold),O(o,x.gold,n*.23,t+.18,.02,[.1,.17,.035])}a.arms[1].rotation.x=-.92,a.arms[1].rotation.z=-.2,c.push(e=>{i.head.rotation.y=-.12+Math.sin(e*.21)*.075,i.arms[0].rotation.x=-.6+Math.sin(e*.29)*.06,a.head.rotation.y=Math.sin(e*.18)*.07,a.arms[1].rotation.x=-.92+Math.sin(e*.25)*.045});let s=w(`avernus-lake-ripples`,z(`avernus`)),l=[];for(let e=0;e<8;e++){let t=D(s,3+e%3*2,.018,.07,x.flow,-12+e%4*7,.14,-4+Math.floor(e/4)*10);l.push({o:t,x:t.position.x,z:t.position.z,phase:e,w:t.scale.x})}c.push(e=>{for(let{o:t,x:n,z:r,phase:i,w:a}of l)t.position.x=n+Math.sin(e*.2+i)*.45,t.position.z=r+Math.sin(e*.14+i)*.25,t.scale.x=a*(.9+Math.sin(e*.27+i)*.1)})}{let e=T(`mourning-fields`,`roman-myrtle-fields-of-mourning`);P(e,`mourning-myrtle-ground`,[[-46,-11],[-40,-34],[-20,-43],[17,-42],[39,-29],[46,-3],[40,33],[14,39],[-21,35],[-42,20]],0,-8,x.earth),M(e,[[-27,25],[-17,28],[-8,11],[-4,-1],[-12,-13],[-28,-31],[-32,-26],[-17,-8],[-13,6]],.025,x.ash,-3.05),F(e,[[36,.15,30],[23,.15,22],[8,.15,8],[-7,.15,-3],[-18,.15,-15]],2.6,x.stone);for(let[t,n,r]of[[0,-38,-20],[1,-30,-34],[2,-19,-36],[3,-4,-37],[4,15,-34],[5,31,-27],[6,39,-11],[7,37,6],[8,27,22],[9,12,32],[10,-8,31],[11,-28,27],[12,-39,9],[13,-39,-4],[14,-20,-6],[15,-15,-18],[16,0,-18],[17,21,-8],[18,18,4],[19,-27,9]])R(e,n,.02,r,6.4+t%4*1.2,!0);for(let[t,n,r]of[[0,-28,-19],[1,-31,-23],[2,27,-20],[3,29,-24],[4,34,13],[5,31,16],[6,-20,20],[7,-23,23],[8,6,-32]])ee(e,`Mourning-distant-shade-`+t,n,.07,r,1.66+t%3*.05,t*.73,x.shadowCloth),m.distantShades++;te(e);let t=w(`mourning-Dido-and-Aeneas`,z(`mourning-fields`)),n=ee(t,`Dido-turning-away`,-7,.15,-3,2.06,.65,x.mourning,{region:`mourning-fields`,identity:`dido`,tradition:`Roman literary`});O(n.head,x.dark,0,.08,-.09,[.22,.26,.18]),O(n.root,x.shadowCloth,0,1.05,-.21,[.38,.54,.12]);let r=ee(t,`Aeneas-in-Mourning`,8,.15,8,2.15,-2.2,x.bone,{region:`mourning-fields`,identity:`aeneas`,tradition:`Roman literary`});O(r.root,x.mantle,0,1.05,-.2,[.4,.49,.13]),D(r.root,.55,.09,.43,x.bronze,0,.83,0),c.push(e=>{let t=(1-Math.cos(e*.16))*.5;n.root.rotation.y=.65-t*2.9,n.head.rotation.y=-.12*t,r.arms[0].rotation.x=-.38+Math.sin(e*.23)*.065,r.head.rotation.y=.06+Math.sin(e*.18)*.06});let i=w(`mourning-myrtle-leaf-drift`,z(`mourning-fields`)),a=[];for(let e=0;e<9;e++){let t=O(i,x.leafLight,-22+e*5.1,2+e%3*.5,-17+e%4*8,[.18,.055,.11]);a.push({o:t,x:t.position.x,z:t.position.z,phase:e/9})}c.push(e=>{for(let{o:t,x:n,z:r,phase:i}of a){let a=(e*.035+i)%1;t.position.set(n+Math.sin(e*.12+i*7)*.7,.25+(1-a)*2.9,r+Math.sin(a*Math.PI)*.8),t.rotation.y=e*.17+i*6}})}function B(e=0,t=0,r=!0){if(!h&&r&&Number.isFinite(e)){g=Math.max(0,e);for(let e of c)e(g);n.updateMatrixWorld(!0)}}function V(){let e=0,t=0,n=0,a=0,o=0;r.traverse(e=>{e.isMesh&&(n++,t+=(e.geometry.index?.count||e.geometry.getAttribute(`position`).count)/3)});for(let e of i)e.traverse(e=>{e.isMesh&&(o++,a+=(e.geometry.index?.count||e.geometry.getAttribute(`position`).count)/3)});return e=t+a,{regions:[...p],...m,triangles:e,staticTriangles:t,movingTriangles:a,staticMeshes:n,movingMeshes:o,movingRoots:i.length,actors:d.map(e=>({...e,position:[...e.position]})),supports:f.map(e=>({...e,outline:e.outline.map(e=>[...e])})),elapsed:g,disposed:h}}function H(){h||(h=!0,n.removeFromParent(),l.forEach(e=>e.dispose()),u.forEach(e=>e.dispose()),l.clear(),u.clear(),c.length=0,n.clear())}return B(0),{root:n,staticRoot:r,motionRoots:i,occluders:s,update:B,getInfo:V,dispose:H}}function Nf({parent:e,webgl:t=!0}={}){if(!e?.isObject3D)throw TypeError(`Royal expansion needs a Three.js parent.`);let r=new Z;r.name=`royal-expansion-environments`,e.add(r);let i=new Z;i.name=`royal-expansion-static`,r.add(i);let a=new Set,o=new Set,s=new Map,c=[],l=[],u=[],d={},f={landforms:0,namedCharacters:0,authoredResidents:0,cattle:0,trees:0,boats:0},p=!1,m=0,g=e=>(a.add(e),e),_=(e,n={})=>{let r={color:e,side:2,...n},i=t?new qo({roughness:.94,flatShading:!0,...r}):new Jo(r);return o.add(i),i},v={rock:_(`#34332f`),dark:_(`#1c1c1b`),cut:_(`#615b50`),stone:_(`#8e8370`),bone:_(`#d6c9b2`),ivory:_(`#e6d9c4`),gold:_(`#ae8b4b`),bronze:_(`#806341`),soil:_(`#68644c`),moss:_(`#777b54`),leaf:_(`#586345`),leafLight:_(`#92966a`),red:_(`#ef4b32`),bark:_(`#5b4e3c`),wood:_(`#8c7352`),woodDark:_(`#51412e`),rope:_(`#ab9774`),grain:_(`#c5b284`),robe:_(`#b9b1a0`),robeDark:_(`#79766d`),cattle:_(`#69655b`),cattleLight:_(`#b0a58b`),horn:_(`#8d7452`),water:_(`#667c72`),dream:_(`#b8b5a5`,{transparent:!0,opacity:.22,depthWrite:!1})},y={box:g(new aa),cylinder:g(new sa(1,1,1,8)),taper:g(new sa(.65,1,1,8)),rock:g(new Oo(1,0)),head:g(new Ao(1,0)),robe:g(new sa(.32,.57,1,7)),ring:g(new Fo(1,.12,4,12))},b=(e,t=i,n=[0,0,0])=>{let r=new Z;return r.name=e,r.position.set(...n),t.add(r),r},x=e=>{let t=h[e],n=b(`royal-region-`+e,i,[t.x,t.y,t.z]);return n.userData.regionId=e,n},S=(e,t)=>{let n=h[e],i=b(t,r,[n.x,n.y,n.z]);return i.userData.regionId=e,i.userData.dynamic=!0,c.push(i),i},C=(e,t,n=[0,0,0],r=`landmark`)=>{let i=b(t,e,n);return i.userData.regionId=e.userData.regionId,d[t]={regionId:e.userData.regionId,kind:r},i};function w(e,n,r,i=0,a=0,o=0,s=[1,1,1],c=0){let l=new Ii(n,r);return l.position.set(i,a,o),l.scale.set(...s),l.renderOrder=c,l.userData.preserveRenderOrder=!0,l.castShadow=l.receiveShadow=t,e.add(l),l}let T=e=>{if(!s.has(e)){let t=e.clone();t.side=0,o.add(t),s.set(e,t)}return s.get(e)},E=(e,t,n,r,i,a=0,o=0,s=0,c=0)=>w(e,y.box,T(i),a,o,s,[t,n,r],c),D=(e,t,n,r,i=0,a=0,o=0,s=0)=>w(e,y.cylinder,r,i,a,o,[t,n,t],s),O=(e,t,n,r,i,a,o=0)=>w(e,y.rock,t,n,r,i,a,o);function k(e,t,n,r,i,a=0){let o=new X(...t),s=new X(...n),c=s.clone().sub(o),l=w(e,y.cylinder,i,0,0,0,[r,c.length(),r],a);return l.position.copy(o).add(s).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new X(0,1,0),c.normalize()),l}function A(e,t,n,r,i=-3.4){let a=new Ba;t.forEach(([e,t],n)=>n?a.lineTo(e,-t):a.moveTo(e,-t)),a.closePath();let o=g(new No(a));return o.rotateX(-Math.PI/2),w(e,o,r,0,n,0,[1,1,1],i)}function j(e,t,r=v.soil){f.landforms++;let{outline:i,top:a}=n[t],o=h[t];A(e,i,a,r,-3.4);let s=(t===`charon-dock`||t===`waystation`?.6:3.4)-o.y-.2,c=[];for(let e=0;e<i.length;e++){let t=i[e],n=i[(e+1)%i.length],r=[t[0],a,t[1]],o=[n[0],a,n[1]],l=[t[0],s,t[1]],u=[n[0],s,n[1]];c.push(...r,...o,...l,...o,...u,...l)}let l=g(new fi);l.setAttribute(`position`,new Q(c,3)),l.computeVertexNormals(),w(e,l,v.rock,0,0,0,[1,1,1],-5.3)}function M(e,t,n,r=v.stone){for(let i=1;i<t.length;i++){let a=new X(...t[i-1]),o=new X(...t[i]),s=o.clone().sub(a),c=Math.ceil(s.length()/2.7);for(let t=0;t<c;t++){let i=a.clone().lerp(o,(t+.5)/c);E(e,n,.1,s.length()/c*.93,r,i.x,i.y,i.z,-3.1).rotation.y=Math.atan2(s.x,s.z)}}}function N(e,t=!0){e.updateWorldMatrix(!0,!0),e.traverse(e=>{if(d[e.name]){let t=new Pr().setFromObject(e);t.isEmpty()||(d[e.name].bounds=[t.min.toArray(),t.max.toArray()])}});let n=e.matrixWorld.clone().invert(),r=new Map,i=[];e.traverse(e=>{if(!e.isMesh)return;let t=e.geometry.clone();if(t.applyMatrix4(new In().multiplyMatrices(n,e.matrixWorld)),t.index){let e=t;t=e.toNonIndexed(),e.dispose()}for(let e of Object.keys(t.attributes))[`position`,`normal`].includes(e)||t.deleteAttribute(e);t.getAttribute(`normal`)||t.computeVertexNormals();let a=e.material.uuid+`/`+e.renderOrder;r.has(a)||r.set(a,{mat:e.material,order:e.renderOrder,parts:[]}),r.get(a).parts.push(t),i.push(e)}),i.forEach(e=>e.removeFromParent());for(let{mat:t,order:n,parts:i}of r.values()){let r=Vd(i,!1);i.forEach(e=>e.dispose()),r&&w(e,g(r),t,0,0,0,[1,1,1],n)}t&&l.push(e)}function P(e,t,[n,r,i],a=1.7,o=v.robe,s=0,c=!1){f[c?`namedCharacters`:`authoredResidents`]++;let l=b(t,e,[n,r,i]);l.rotation.y=s,l.scale.setScalar(a/1.7);let u=b(t+`-body`,l);w(u,y.robe,o,0,.6,0,[.55,1.1,.46]),E(u,.62,.24,.4,o,0,1.13,0);for(let e of[-1,1])E(u,.16,.11,.28,v.dark,e*.14,.055,.06);let p=b(t+`-head`,l,[0,1.46,0]);w(p,y.head,v.bone,0,0,0,[.2,.245,.19]),E(p,.06,.09,.08,v.bone,0,0,.18);let m=[-1,1].map(e=>{let n=b(t+`-arm-`+e,l,[e*.3,1.12,0]);return k(n,[0,0,0],[e*.07,-.45,.05],.074,o),O(n,v.bone,e*.07,-.49,.06,[.075,.1,.075]),n});return d[t]={regionId:e.userData.regionId,kind:c?`named-character`:`resident`,height:a},{actor:l,body:u,head:p,arms:m}}function F(e,t,n,r,i=.7,a=v.wood){w(e,y.taper,a,t,n+i*.65,r,[i,i*1.3,i]),D(e,i*.64,i*.16,v.dark,t,n+i*1.33,r),w(e,y.ring,a,t,n+i*1.4,r,[i*.69,i*.69,i*.69]).rotation.x=Math.PI/2}function I(e,t,n,r,i=!1){f.trees++,k(e,[t,.05,n],[t,r*.69,n],.3,v.bark);for(let a=0;a<5;a++){let o=a*Math.PI*2/5,s=Math.cos(o)*r*.22,c=Math.sin(o)*r*.22,l=r*(.62+a%2*.09);if(k(e,[t,r*.42,n],[t+s,l,n+c],.12,v.bark),O(e,a%2?v.leafLight:v.leaf,t+s,l,n+c,[r*.24,r*.31,r*.25]),i)for(let i=0;i<3;i++)O(e,v.red,t+s+Math.sin(i*3+a)*.65,l-r*.2,n+c+Math.cos(i*2+a)*.6,[.18,.21,.18])}}function R(e,t,n,r,i,a,o=v.cut){E(e,r,i,a,o,t,i/2+.06,n);let s=Math.ceil(i/3);for(let o=1;o<s;o++)E(e,r+.015,.09,.06,v.dark,t,.06+i*o/s,n+a/2+.02);for(let o=0;o<s;o++)for(let c=1;c<3;c++){let l=t-r/2+r*(c+(o%2?-.3:0))/3;E(e,.07,i/s-.1,.06,v.dark,l,.06+i*(o+.5)/s,n+a/2+.024)}}function ee(e,t,n,r,i=v.stone){E(e,3.5,.42,3.5,v.cut,t,.26,n),D(e,1.34,.55,i,t,.75,n),w(e,y.taper,i,t,r/2+1,n,[1.06,r-1.8,1.06]),D(e,1.35,.4,v.bone,t,r+.12,n),E(e,3.2,.5,3.2,i,t,r+.56,n);for(let i=0;i<8;i++){let a=i*Math.PI/4;k(e,[t+Math.sin(a)*1.02,1.4,n+Math.cos(a)*1.02],[t+Math.sin(a)*.72,r-.4,n+Math.cos(a)*.72],.055,v.cut)}}{let e=`hades-treasury`,t=x(e);j(t,e,v.cut),M(t,[[0,.16,28],[0,.16,12],[0,.16,-13]],5.8);let n=C(t,`Treasury-rock-cut-mine`);for(let[e,t,r]of[[-27,-22,10],[-17,-25,9],[18,-25,10],[28,-20,10]])O(n,v.rock,e,10,t,[r,14,r*.75]),O(n,v.cut,e+1,7,t+3,[r*.75,10,r*.62]);E(n,19,18,1.2,v.dark,0,9,-23),R(n,-11,-18,4,20,7),R(n,11,-18,4,20,7),E(n,25,3.7,7,v.rock,0,21,-18),E(n,21,.28,5.5,v.bronze,0,18.9,-16.7);for(let e of[-1,1])k(n,[e*10.6,3,-14.3],[e*13,7,-13.4],.12,v.gold),k(n,[e*13,7,-13.4],[e*18.5,10,-14.6],.1,v.gold),k(n,[e*18.5,10,-14.6],[e*21,15,-17],.07,v.gold);let r=C(t,`Treasury-grain-and-mineral-store`,[-24,0,4]);R(r,-6,-3,2,9,16),R(r,6,-3,2,9,16),E(r,14,9,1.3,v.cut,0,4.55,-10);for(let e of[-3,0,3])for(let t of[-6,-2,2])F(r,e,.1,t,.8,v.wood);for(let e of[-3,0,3])D(r,.58,.12,v.grain,e,1.22,2);let i=C(t,`Treasury-limited-gold-ingots`,[24,0,-4]);for(let e=0;e<5;e++){E(i,4,.5,3,v.stone,0,.3+e*.52,-5+e*3.7);for(let t=0;t<3;t++)E(i,.8,.23,.55,v.gold,-1+t,.66+e*.52,-5+e*3.7)}let a=P(S(e,`treasury-workers`),`Treasury-ore-worker`,[4,.12,7],1.74,v.robeDark,-.35);k(a.arms[1],[.07,-.5,.1],[.1,.28,.3],.038,v.wood),k(a.arms[1],[-.27,.26,.3],[.4,.26,.3],.035,v.stone),O(t,v.cut,5,.6,6.5,[1.1,.7,.9]),u.push(e=>{a.arms[1].rotation.x=-.6+Math.sin(e*.62)*.25,a.head.rotation.x=.15+Math.sin(e*.62)*.05});for(let[e,n,r]of[[0,-16,13],[1,18,12],[2,-3,19],[3,20,-13]])P(t,`Treasury-resident-`+e,[n,.13,r],1.64+e*.04,e%2?v.robe:v.robeDark,e*.8);for(let e of[13,20])E(t,.65,10,.65,v.woodDark,e,5.08,7);E(t,9,.65,.7,v.wood,16.5,10,7);let o=b(`Treasury-ore-basket`,S(e,`treasury-rope-hoist`),[16.5,2,7]);F(o,0,0,0,1,v.woodDark),k(o,[0,1.4,0],[0,7.5,0],.045,v.rope),u.push(e=>{o.position.y=2+Math.sin(e*.2)*.6}),N(t)}{let e=`palace-halls`,t=x(e);j(t,e,v.cut),E(t,56,.22,48,v.stone,0,.18,-1,-3.15),M(t,[[0,.34,27],[0,.34,12],[0,.34,-18]],8,v.bone);let n=C(t,`Palace-open-cutaway-hall`);R(n,-29,-7,2,19,36),R(n,29,-7,2,19,36),E(n,60,22,2,v.cut,0,11.05,-25.5);for(let e of[-1,1])for(let t of[-16,-4,8])ee(n,e*19,t,19);for(let e of[-1,1])E(n,5,1.6,36,v.stone,e*19,21.5,-4);E(n,40,1.6,4,v.stone,0,24,-19),E(n,39,.25,.2,v.gold,0,23.4,-16.92);for(let e=0;e<9;e++)E(n,1,1.2,.18,v.bone,-16+e*4,23.5,-16.8);let r=C(t,`Palace-equal-royal-seats`);for(let e of[-1,1]){let t=b(e<0?`Hades-empty-inner-seat`:`Persephone-empty-inner-seat`,r,[e*10,.3,-13]);E(t,5.8,.7,5.6,v.bone,0,.35,0),E(t,4.3,1.8,3.7,v.cut,0,1.6,-.3),E(t,4.3,5.6,.8,v.stone,0,3.7,-2.1),E(t,5,.55,1,v.gold,0,6.75,-2.1);for(let e of[-1,1])E(t,.55,2.3,3.8,v.stone,e*2.25,2,-.3),D(t,.3,1.1,v.gold,e*2.25,3.6,.5);if(e<0){D(t,.55,.7,v.bronze,-1,.98,1.3);for(let e=0;e<4;e++)O(t,v.grain,-1+e*.2,1.35+e*.12,1.3,[.24,.19,.22])}else F(t,1,.75,1.3,.35,v.bone),O(t,v.red,1,1.35,1.3,[.24,.28,.24])}for(let e of[-1,1]){E(t,4,.035,28,e<0?v.bronze:v.leaf,e*11,.33,4,-3.05);for(let n=-7;n<17;n+=4)E(t,3.1,.03,.18,v.bone,e*11,.36,n,-3.04);E(t,6,1.4,2.4,v.woodDark,e*24,.98,5);for(let n=0;n<3;n++)F(t,e*24-1.8+n*1.8,1.7,5,.35,v.bronze)}let i=P(S(e,`palace-inner-attendance`),`Palace-inner-steward`,[-6,.34,7],1.73,v.robe,-.2);u.push(e=>{i.head.rotation.y=Math.sin(e*.17)*.13,i.arms[0].rotation.z=.22+Math.sin(e*.21)*.08});for(let[e,n,r]of[[0,-23,-12],[1,23,-12],[2,7,15],[3,-8,19]])P(t,`Palace-inner-resident-`+e,[n,.34,r],1.68+e%2*.06,v.robeDark,e*.5);N(t)}{let e=`charon-dock`,t=x(e);j(t,e,v.cut),M(t,[[0,.16,23],[0,.16,7],[8,.16,-6]],5.4);let n=C(t,`Charon-harbour-open-jetties`);for(let e of[-17,4]){for(let t=-11;t>=-31;t-=1.2)E(n,4.2,.3,1.08,v.wood,e,.18,t);for(let t of[-1,1])for(let r of[-12,-20,-29])D(n,.22,3.2,v.woodDark,e+t*1.7,-1.2,r),E(n,.4,.6,.4,v.wood,e+t*1.7,.57,r);k(n,[e-1.7,.85,-13],[e-1.7,.85,-28],.045,v.rope)}let r=C(S(e,`harbour-moored-boat-motion`),`Harbour-empty-moored-boat`,[-10,-2.05,-26]);f.boats++;let i=[[-.25,-6.5],[-1.65,-4.6],[-1.8,3.9],[-.8,6.2],[.8,6.2],[1.8,3.9],[1.65,-4.6],[.25,-6.5]];for(let e=0;e<i.length;e++){let t=i[e],n=i[(e+1)%i.length];k(r,[t[0],.9,t[1]],[n[0],.9,n[1]],.14,v.wood);let a=[t[0]*.5,0,t[1]*.92,n[0]*.5,0,n[1]*.92,t[0],.9,t[1],n[0]*.5,0,n[1]*.92,n[0],.9,n[1],t[0],.9,t[1]],o=g(new fi);o.setAttribute(`position`,new Q(a,3)),o.computeVertexNormals(),w(r,o,e%2?v.woodDark:v.wood)}E(r,1.5,.15,10,v.woodDark,0,.1,0);for(let e of[-3.5,-.2,3.3])E(r,2.8,.13,.6,v.wood,0,.77,e);k(r,[.6,.9,-4],[1.1,1.2,4],.055,v.woodDark),u.push(e=>{r.position.y=-2.05+Math.sin(e*.7)*.045,r.rotation.z=Math.sin(e*.4)*.018});let a=C(t,`Harbour-timber-crane`,[18,0,-4]);for(let e of[-1.8,1.8])k(a,[e,.05,0],[0,11,0],.35,v.woodDark);k(a,[0,10.7,0],[-7,10.7,-4],.35,v.wood),k(a,[0,6,0],[-6,10.5,-3.4],.2,v.woodDark),k(a,[-6.8,10.6,-3.8],[-6.8,2.2,-3.8],.045,v.rope),D(a,1.15,1.6,v.wood,-6.8,1.5,-3.8);let o=C(t,`Harbour-boatwright-yard`,[-18,0,13]);for(let e of[-3,3]){E(o,12,.28,.65,v.wood,0,2.7,e);for(let t of[-5,5])E(o,.45,2.7,.45,v.woodDark,t,1.4,e)}for(let e=0;e<7;e++)E(o,.5,.3,9,v.wood,-3+e,2.9,0).rotation.y=.16;for(let e=0;e<5;e++)F(t,20+e%2*2,.1,13+Math.floor(e/2)*2,.65,v.woodDark),E(t,3,.5,.8,v.wood,-23,1+e*.6,-3);let s=P(S(e,`harbour-workers`),`Harbour-rope-worker`,[8,.13,-6],1.76,v.robeDark,.2);w(s.arms[0],y.ring,v.rope,-.1,-.45,.1,[.36,.36,.36]),u.push(e=>{s.arms[0].rotation.x=-.35+Math.sin(e*.42)*.15,s.head.rotation.y=Math.sin(e*.2)*.1});for(let e=0;e<11;e++)P(t,`Harbour-waiting-shade-`+e,[-4+e%4*2.2,.13,7+Math.floor(e/4)*2.4],1.62+e%3*.05,e%2?v.robeDark:v.robe,Math.PI+e%3*.15);N(t)}{let e=`ascalaphus-orchard`,t=x(e);j(t,e,v.soil),M(t,[[0,.16,22],[1,.16,12],[7,.16,5]],3.5);let n=C(t,`Ascalaphus-removed-stone`,[-10,0,-2]);O(n,v.rock,0,2.6,0,[7,3.3,5.8]),O(n,v.cut,-1,3.1,-1,[5.4,3.2,4.3]),E(n,5,.16,4,v.dark,3,.15,1,-3.1);for(let[e,n,r]of[[-15,-16,10],[0,-15,12],[15,-14,11],[18,8,9]])I(t,e,n,r,!0);for(let e=0;e<12;e++)O(t,e%2?v.leaf:v.leafLight,-19+e%5*8,.45,17-Math.floor(e/5)*10,[1.3,.5,1.1],-3.1);let r=C(t,`Ascalaphus-owl-perch`,[8,0,3]);D(r,.55,3.9,v.bark,0,2,0),k(r,[0,2.9,0],[1,4,0],.16,v.bark);let i=C(S(e,`ascalaphus-owl-watch`),`Ascalaphus-as-owl`,[8,4.1,3],`named-character`);f.namedCharacters++,O(i,v.wood,0,.65,0,[.56,.8,.44]);let a=b(`Ascalaphus-owl-head`,i,[0,1.22,.02]);O(a,v.bone,0,0,0,[.46,.42,.36]);for(let e of[-1,1])O(a,v.dark,e*.19,.03,.28,[.15,.15,.055]),O(a,v.gold,e*.19,.03,.33,[.065,.065,.03]);O(a,v.bronze,0,-.12,.39,[.09,.14,.13]);for(let e of[-1,1])O(i,v.woodDark,e*.43,.62,-.02,[.18,.65,.37]),k(i,[e*.18,0,0],[e*.18,-.17,.1],.05,v.bronze);u.push(e=>{a.rotation.y=Math.sin(e*.27)*.42,i.scale.y=1+Math.sin(e*.4)*.018}),P(t,`Ascalaphus-orchard-reader`,[-1,.13,10],1.7,v.robe,-.4),P(t,`Ascalaphus-orchard-companion`,[-4,.13,12],1.65,v.robeDark,.3),N(t)}{let e=`menoetes-pasture`,t=x(e);j(t,e,v.soil),M(t,[[0,.16,31],[3,.16,17],[4,.16,8]],4);for(let e=0;e<9;e++){let n=-33+e%3*28,r=-23+Math.floor(e/3)*21;A(t,[[n-7,r-4],[n+6,r-5],[n+9,r+3],[n-5,r+6]],.07,e%2?v.moss:v.leafLight,-3.3)}let n=C(t,`Menoetes-open-cattle-enclosure`);for(let e of[-1,1])for(let t=-22;t<=19;t+=7)if(E(n,.35,2,.35,v.woodDark,e*34,1.05,t),t<19)for(let r of[.8,1.5])k(n,[e*34,r,t],[e*34,r,t+7],.085,v.wood);for(let e=-34;e<=29;e+=7){E(n,.35,2,.35,v.woodDark,e,1.05,-23);for(let t of[.8,1.5])k(n,[e,t,-23],[e+7,t,-23],.085,v.wood)}let r=C(t,`Menoetes-open-water-trough`,[-17,0,7]);E(r,10,.4,3,v.rock,0,.25,0);for(let e of[-1.5,1.5])E(r,10,.8,.4,v.stone,0,.6,e);for(let e of[-4.8,4.8])E(r,.4,.8,3,v.stone,e,.6,0);E(r,9.1,.035,2.5,v.water,0,.68,0);let i=(e,t,[n,r,i],a=0)=>{f.cattle++;let o=b(t,e,[n,r,i]);o.rotation.y=a,O(o,v.cattle,0,1.35,0,[1.28,.74,.64]),O(o,v.cattleLight,.35,1.7,-.05,[.73,.41,.59]);for(let e of[-.86,.78])for(let t of[-.42,.42])k(o,[e,.1,t],[e,1.25,t],.105,v.cattle),E(o,.23,.18,.27,v.dark,e,.13,t+.04);let s=b(t+`-head`,o,[1.1,1.6,0]);O(s,v.cattle,.33,-.1,0,[.57,.48,.4]),O(s,v.cattleLight,.7,-.3,0,[.35,.25,.36]);for(let e of[-1,1])k(s,[.25,.2,e*.25],[.28,.65,e*.5],.06,v.bone),O(s,v.cattleLight,.13,.15,e*.45,[.25,.1,.18]);return k(o,[-1.22,1.6,0],[-1.65,.7,0],.055,v.cattle),O(o,v.dark,-1.65,.63,0,[.11,.18,.1]),{g:o,head:s}};for(let[e,n,r,a]of[[0,-23,-12,.3],[1,-15,-4,-.1],[2,16,-13,2.4],[3,23,-3,2.8],[4,-27,19,.1],[5,21,20,-1.6],[6,-1,-17,.4]])i(t,`Menoetes-cattle-`+e,[n,.07,r],a);let a=S(e,`menoetes-herd-and-keeper`),o=P(a,`Menoetes-herdsman`,[3,.13,13],1.9,v.robeDark,-.2,!0);k(o.arms[1],[.1,-.5,.15],[.1,1,.15],.038,v.wood),o.arms[0].rotation.z=.32;let s=i(a,`Menoetes-grazing-cow-a`,[-19,.07,-2],.4),c=i(a,`Menoetes-grazing-cow-b`,[10,.07,5],2.3);u.push(e=>{o.head.rotation.y=Math.sin(e*.15)*.13,o.arms[0].rotation.z=.32+Math.sin(e*.23)*.06,s.head.rotation.z=-.26+Math.sin(e*.28)*.08,c.head.rotation.z=-.18+Math.sin(e*.31+1)*.09});for(let e=0;e<38;e++){let n=-31+e*17%61,r=-18+e*23%43;for(let e=0;e<2;e++)k(t,[n+e*.2,.09,r],[n+.2+e*.2,.55+e*.13,r+.1],.018,v.grain)}for(let[e,n,r]of[[-30,-27,10],[30,-25,12],[32,23,9]])I(t,e,n,r);N(t)}{let e=`horn-ivory-gates`,t=x(e);j(t,e,v.cut);let n=C(t,`Odyssey-nineteen-paired-dream-gates`);for(let[r,i,a]of[[-1,v.horn,`Gate-of-horn`],[1,v.ivory,`Gate-of-ivory`]]){let o=r*16,s=C(n,a,[o,0,-8]);n.userData.regionId=e;for(let e of[-1,1]){E(s,5,.6,7,i,e*6,.35,0),w(s,y.taper,i,e*6,10.8,0,[2,20.3,2.7]);for(let t=0;t<4;t++)E(s,3.5,.3,5,i,e*6,4+t*4.5,0);if(r<0){let t=[[e*6,19,0],[e*5.8,22,0],[e*4.4,25,0],[e*2.2,27,0],[e*.35,27.4,0]];for(let e=1;e<t.length;e++)k(s,t[e-1],t[e],1.2-e*.19,i)}else{E(s,17,3.8,6.2,i,0,23,0),E(s,16,.3,6.3,v.bone,0,25.1,0);for(let e=0;e<7;e++)E(s,.5,1.5,.2,v.gold,-6+e*2,23,-3.22)}}M(t,[[0,.16,27],[r*8,.16,11],[o,.16,-3],[o,.16,-24]],4.2,r<0?v.horn:v.bone);for(let e=0;e<3;e++)E(t,10,.15,1.2,i,o,.14+e*.07,-14-e*2,-3.05)}let r=S(e,`horn-ivory-passing-dreams`);for(let[e,t]of[[-1,0],[1,1.4]]){let n=b(`Dream-at-`+(e<0?`horn`:`ivory`),r,[e*16,4.3,-6]);O(n,v.dream,0,1.5,0,[1.8,3.8,.32]),O(n,v.dream,1.3,.6,.1,[1.3,2.5,.25]),u.push(e=>{n.position.y=4.3+Math.sin(e*.18+t)*.5,n.rotation.y=Math.sin(e*.12+t)*.12})}for(let[e,n,r]of[[0,-6,17],[1,3,20],[2,18,3],[3,-18,5]])P(t,`Dream-gates-witness-`+e,[n,.13,r],1.66+e%2*.05,e%2?v.robeDark:v.robe,Math.PI);N(t)}{let e=`waystation`,t=x(e);j(t,e,v.soil),M(t,[[0,.16,26],[0,.16,2],[0,.16,-24]],5.2),M(t,[[-30,.18,9],[0,.18,9],[30,.18,9]],4.5);let n=C(t,`Waystation-stone-lookout`,[-17,0,-10]);R(n,0,0,11,20,11),E(n,14,.7,14,v.stone,0,20.4,0);for(let e of[-1,1])E(n,.9,3,13,v.cut,e*6.4,22,0),E(n,13,3,.9,v.cut,0,22,e*6.4);for(let e of[-5,0,5])for(let t of[-6.4,6.4])E(n,2.2,1.4,1.1,v.stone,e,24.15,t);E(n,3.2,5.3,.08,v.dark,0,2.7,5.56),E(n,1.2,2.3,.08,v.dark,0,11,5.56);let r=C(t,`Waystation-open-travellers-shelter`,[17,0,-8]);for(let e of[-8,8])for(let t of[-7,7])E(r,.7,8,.7,v.woodDark,e,4.1,t);for(let e of[-1,1]){let t=E(r,10,.55,18,v.wood,e*4.6,9.15,0);t.rotation.z=-e*.21}E(r,19,.5,1,v.woodDark,0,8.1,7),E(r,19,.5,1,v.woodDark,0,8.1,-7);for(let e of[-4,4]){E(r,12,.35,1.6,v.wood,0,1.25,e);for(let t of[-4,4])E(r,.45,1.1,1.1,v.woodDark,t,.65,e)}let i=C(t,`Waystation-open-water-basin`,[9,0,10]);for(let e of[-2.2,2.2])E(i,.5,1.2,4.4,v.stone,e,.65,0);for(let e of[-2.2,2.2])E(i,4.6,1.2,.5,v.stone,0,.65,e);E(i,3.9,.05,3.9,v.water,0,.87,0);let a=S(e,`waystation-traveller-and-banner`),o=P(a,`Waystation-water-traveller`,[9,.13,13],1.72,v.robe,.2);F(o.arms[0],-.1,-.64,.12,.22,v.bronze),o.arms[0].rotation.x=-.4,u.push(e=>{o.arms[0].rotation.x=-.4+Math.sin(e*.24)*.12,o.head.rotation.x=Math.sin(e*.24)*.05}),k(t,[-17,23.7,-10],[-17,26.5,-10],.07,v.woodDark);let s=E(a,2.8,1.3,.04,v.red,-15.6,25.4,-10);u.push(e=>{s.rotation.y=Math.sin(e*.6)*.09});for(let e=0;e<9;e++)P(t,`Waystation-resident-`+e,[-7+e%3*5,.13,16+Math.floor(e/3)*2.4],1.6+e%3*.07,e%2?v.robeDark:v.robe,e*.67);for(let[e,n,r]of[[-29,18,8],[28,20,9]])I(t,e,n,r);for(let e=0;e<4;e++)F(t,22+e%2*2,.13,-8+Math.floor(e/2)*2,.66,v.woodDark);N(t)}function te(e,t=0,n=!0){!p&&n&&Number.isFinite(e)&&(m=Math.max(0,e),u.forEach(e=>e(m)),r.updateMatrixWorld(!0))}te(0);for(let[e,t]of Object.entries(d)){let n=r.getObjectByName(e);if(t.position=n.getWorldPosition(new X).toArray(),!t.bounds){let e=new Pr().setFromObject(n);t.bounds=[e.min.toArray(),e.max.toArray()]}}let z=(()=>{let e=0,t=0,n=0,a=0;return r.traverse(t=>{t.isMesh&&(e+=(t.geometry.index?.count||t.geometry.getAttribute(`position`).count)/3)}),i.traverse(e=>{e.isMesh&&(n++,t+=(e.geometry.index?.count||e.geometry.getAttribute(`position`).count)/3)}),c.forEach(e=>e.traverse(e=>{e.isMesh&&a++})),Object.freeze({regions:Object.keys(L),triangles:e,staticTriangles:t,movingTriangles:e-t,staticMeshes:n,movingMeshes:a,movingRoots:c.length,...f})})();function ne(){p||(p=!0,r.removeFromParent(),u.length=0,a.forEach(e=>e.dispose()),o.forEach(e=>e.dispose()))}return{root:r,staticRoot:i,motionRoots:c,occluders:l,stats:z,anchors:d,update:te,getInfo:()=>({...z,clock:m,disposed:p}),dispose:ne}}function Pf({parent:e,webgl:t=!0}={}){if(!e?.isObject3D)throw TypeError(`Story expansion needs a Three.js parent.`);let n=new Z;n.name=`story-expansion-environments`,e.add(n);let r=new Z;r.name=`story-expansion-static`,n.add(r);let i=[],a=[],o=[],s=new Set,c=new Set,l={},u={landforms:0,namedCharacters:0,authoredResidents:0,vultures:0,representativeDanaids:0,trees:0},d=!1,f=0,m=e=>(s.add(e),e),g=(e,n={})=>{let r={color:e,side:0,...n},i=t?new qo({roughness:.94,flatShading:!0,...r}):new Jo(r);return c.add(i),i},_={rock:g(`#33332f`),dark:g(`#191b1b`),cut:g(`#5d5b50`),stone:g(`#8d8774`),bone:g(`#c8bdA5`),ivory:g(`#e0d5bd`),earth:g(`#66664d`),grass:g(`#777b58`),leaf:g(`#64694f`),bark:g(`#545344`),robe:g(`#a29e8d`),pale:g(`#c2bba6`),red:g(`#984b39`),ember:g(`#ef4b32`),gold:g(`#b89d60`),bronze:g(`#87744f`),water:g(`#536e68`),glint:g(`#b0c2ac`),night:g(`#3c3b40`),feather:g(`#4b4942`)},v={box:m(new aa),cylinder:m(new sa(1,1,1,8)),taper:m(new sa(.7,1,1,8)),robe:m(new sa(.36,.67,1,7)),rock:m(new Oo(1,0)),head:m(new Ao(1,0))},y=(e,t=r,n=[0,0,0])=>{let i=new Z;return i.name=e,i.position.set(...n),t.add(i),i},b=(e,n,r,i=0,a=0,o=0,s=[1,1,1],c=0)=>{let l=new Ii(n,r);return l.position.set(i,a,o),l.scale.set(...s),l.renderOrder=c,l.userData.preserveRenderOrder=!0,l.castShadow=l.receiveShadow=t,e.add(l),l},x=(e,t,n,r,i,a=0,o=0,s=0,c=0)=>b(e,v.box,i,a,o,s,[t,n,r],c),S=(e,t,n,r,i=0,a=0,o=0,s=0)=>b(e,v.cylinder,r,i,a,o,[t,n,t],s),C=(e,t,n,r,i,a,o=0)=>b(e,v.rock,t,n,r,i,a,o);function w(e,t,n,r,i,a=0){let o=new X(...t),s=new X(...n),c=s.clone().sub(o),l=b(e,v.cylinder,i,0,0,0,[r,c.length(),r],a);return l.position.copy(o).add(s).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new X(0,1,0),c.normalize()),l}function T(e,t,n,r,i=0){let a=m(new Io(new ya(t.map(e=>new X(...e))),Math.max(8,t.length*3),n,4,!1));return b(e,a,r,0,0,0,[1,1,1],i)}function E(e,t,n,r,i=-3.4){let a=new Ba;t.forEach(([e,t],n)=>n?a.lineTo(e,-t):a.moveTo(e,-t)),a.closePath();let o=m(new No(a).rotateX(-Math.PI/2));return b(e,o,r,0,n,0,[1,1,1],i)}let D=(e,t,n=[0,0,0],r=`landmark`)=>{let i=y(t,e,n);return l[t]={regionId:e.userData.regionId,kind:r},i};function O(e,t=_.cut){let n=h[e],i=R[e],a=y(`story-region-`+e,r,[n.x,n.y,n.z]);a.userData.regionId=e,u.landforms++,E(a,i.outline,i.top,t);let o=[],s=i.base-n.y-.1;for(let e=0;e<i.outline.length;e++){let t=i.outline[e],n=i.outline[(e+1)%i.outline.length];o.push(t[0],i.top,t[1],n[0],i.top,n[1],t[0],s,t[1],n[0],i.top,n[1],n[0],s,n[1],t[0],s,t[1])}let c=m(new fi);return c.setAttribute(`position`,new Q(o,3)),c.computeVertexNormals(),b(a,c,_.rock,0,0,0,[1,1,1],-5.3),a}function k(e,t){let r=h[e],a=y(t,n,[r.x,r.y,r.z]);return a.userData.dynamic=!0,a.userData.regionId=e,i.push(a),a}function A(e,t,n=4,r=_.stone){for(let i=1;i<t.length;i++){let a=new X(...t[i-1]),o=new X(...t[i]),s=o.clone().sub(a),c=Math.ceil(s.length()/2.3);for(let t=0;t<c;t++){let i=a.clone().lerp(o,(t+.5)/c),l=x(e,n,.09,s.length()/c*.93,r,i.x,i.y,i.z,-3.1);l.rotation.y=Math.atan2(s.x,s.z)}}}function j(e,t,n,r=12,i=.8,a=.05){S(e,i*1.5,.35,_.cut,t,a+.175,n),b(e,v.taper,_.stone,t,a+.35+r/2,n,[i,r,i]),x(e,i*2.5,.5,i*2.5,_.bone,t,a+r+.6,n);for(let o=0;o<5;o++)x(e,i*1.8,.07,.06,_.cut,t,a+.8+o*(r-1)/4,n+i*.78)}function M(e,t,n,r,i=1,a=_.bronze){let o=y(`vessel`,e,[t,n,r]);o.scale.setScalar(i),S(o,.22,.1,_.cut,0,.05),b(o,v.taper,a,0,.4,0,[.36,.68,.36]),S(o,.19,.25,a,0,.84),S(o,.27,.09,_.bone,0,1);for(let e of[-1,1])T(o,[[e*.23,.76,0],[e*.45,.7,0],[e*.46,.39,0],[e*.27,.34,0]],.045,a);return o}function N(e,t,[n,r,i],a=1.7,o=_.robe,s=0,c=!1,d=!1){u[c?`namedCharacters`:`authoredResidents`]++;let f=D(e,t,[n,r,i],c?`named-character`:`resident`);f.scale.setScalar(a/1.7),f.rotation.y=s;let p=y(t+`-body`,f);b(p,v.robe,o,0,d?.85:.6,0,[.5,d?.7:1.13,.43]),x(p,.62,.25,.38,o,0,d?1.17:1.12,0);let m=y(t+`-head`,f,[0,d?1.52:1.46,0]);b(m,v.head,_.bone,0,0,0,[.2,.245,.19]),x(m,.055,.1,.08,_.bone,0,-.015,.18),C(m,o,0,.085,-.055,[.22,.21,.2]);for(let e of[-1,1])d?(w(f,[e*.18,.62,0],[e*.18,.62,.9],.12,o),w(f,[e*.18,.62,.9],[e*.18,.08,.9],.1,o),x(f,.18,.13,.31,_.rock,e*.18,.054,.94).name=t+`-foot-`+e):x(f,.16,.12,.29,_.rock,e*.14,.06,.08);let h=[-1,1].map(e=>{let n=y(t+`-arm-`+e,f,[e*.3,d?1.14:1.11,0]);return w(n,[0,0,0],[e*.07,-.45,.07],.075,o),C(n,_.bone,e*.07,-.49,.08,[.075,.1,.075]),n});return l[t].height=a,{actor:f,body:p,head:m,arms:h}}function P(e,t,n,r=10){u.trees++,w(e,[t,.1,n],[t,r*.9,n],.3,_.bark);for(let i=0;i<4;i++)C(e,i%2?_.leaf:_.grass,t,F(r,i),n,[r*(.19-i*.025),r*.27,r*(.16-i*.02)])}let F=(e,t)=>e*(.34+t*.18);function I(e,t,n,r){w(e,[t,n,r],[t,n+2.2,r],.12,_.bronze),C(e,_.ember,t,n+2.5,r,[.25,.5,.22])}function L(e){e.updateWorldMatrix(!0,!0),e.traverse(e=>{if(l[e.name]){let t=new Pr().setFromObject(e);t.isEmpty()||(l[e.name].bounds=[t.min.toArray(),t.max.toArray()])}});let t=e.matrixWorld.clone().invert(),n=new Map,r=[];e.traverse(e=>{if(!e.isMesh)return;let i=e.geometry.clone();if(i.applyMatrix4(new In().multiplyMatrices(t,e.matrixWorld)),i.index){let e=i;i=i.toNonIndexed(),e.dispose()}for(let e of Object.keys(i.attributes))[`position`,`normal`].includes(e)||i.deleteAttribute(e);i.getAttribute(`normal`)||i.computeVertexNormals();let a=e.material.uuid+`/`+e.renderOrder;n.has(a)||n.set(a,{m:e.material,order:e.renderOrder,parts:[]}),n.get(a).parts.push(i),r.push(e)}),r.forEach(e=>e.removeFromParent());for(let{m:t,order:r,parts:i}of n.values()){let n=Vd(i,!1);i.forEach(e=>e.dispose()),n&&b(e,m(n),t,0,0,0,[1,1,1],r)}a.push(e)}{let e=`orpheus-ascent`,t=O(e);for(let e of[-1,1])for(let n=0;n<5;n++){let r=e*(15+n%2*4),i=17-n*9;C(t,n%2?_.rock:_.cut,r,6+n*1.9,i,[8+n%2,10+n*1.6,7]),x(t,6,.35,4,_.stone,r,4+n*2,i+1)}let n=D(t,`Orpheus-continuous-ascent`);for(let e=0;e<28;e++){let t=.2+e*.32;x(n,8.1,t,1.42,_.stone,0,.05+t/2,20-e*1.35),x(n,8.2,.06,.13,_.bone,0,.05+t,20.61-e*1.35)}for(let e of[-1,1])x(t,3.4,15,4.8,_.rock,e*7.4,16.1,-21),x(t,.28,14,.35,_.gold,e*5.65,16.1,-18.55);x(t,18.5,2.5,5,_.cut,0,24.75,-21),x(t,12.8,.34,4.9,_.bone,0,23.35,-20.9),A(t,[[0,.15,31],[0,.15,23],[0,.15,20]],5);let r=k(e,`Orpheus-ascent-companions`),i=N(r,`Orpheus-on-the-ascent`,[0,5.39,-1.6],2.7,_.red,.05,!0),a=N(r,`Eurydice-following-the-ascent`,[1.8,3.15,7.85],2.5,_.pale,Math.PI,!0),s=y(`ascent-lyre`,i.actor,[.65,.68,.16]);C(s,_.bronze,0,0,0,[.32,.22,.12]);for(let e of[-1,1])w(s,[e*.25,.06,0],[e*.34,.72,0],.055,_.gold);w(s,[-.34,.7,0],[.34,.7,0],.05,_.gold);for(let e=0;e<7;e++)w(s,[-.22+e*.073,.12,.02],[-.22+e*.073,.68,.02],.007,_.ivory);i.arms[1].rotation.x=-.72,a.arms[0].rotation.x=-.17,o.push(e=>{i.head.rotation.y=.05+Math.sin(e*.13)*.06,i.arms[1].rotation.z=-.1+Math.sin(e*.22)*.035,a.head.rotation.y=.08+Math.sin(e*.15)*.035});for(let e=0;e<4;e++)N(t,`ascent-distant-shade-`+e,[e%2?9:-9,.1,24-e*1.7],1.65+e*.02,_.robe,e%2?-.5:.4);L(t)}{let e=`forgetfulness-seats`,t=O(e);x(t,42,.35,29,_.stone,0,.225,-3,-3.2),x(t,43,.15,2,_.bone,0,.475,12,-3.2);for(let e of[-22,-14,0,14,22])j(t,e,-18,e===0?16:12,.85,.4);x(t,44,1.1,2.5,_.cut,0,14,-18);for(let e of[-22,22])x(t,1.5,5,24,_.rock,e,2.9,-3);for(let e of[-7,7]){let n=D(t,e<0?`Theseus-vacated-seat`:`Pirithous-bound-seat`,[e,.4,-4]);x(n,3.5,.45,3.4,_.cut,0,.225,0),x(n,2.8,.6,2.125,_.stone,0,1.05,.2875),x(n,2.9,4,.65,_.rock,0,2.3,-1.1),x(n,2.5,.22,.75,_.bone,0,4.3,-1.1);for(let e of[-1,1])x(n,.35,1.6,2.7,_.bronze,e*1.45,1.4,0),C(n,_.gold,e*1.45,2.3,.9,[.3,.22,.35])}let n=k(e,`seats-separate-fates`),r=N(n,`Pirithous-still-bound`,[7,.87,-4],3,_.night,0,!0,!0);for(let e=0;e<3;e++)T(n,[[5.4,.8+e*.4,-3.6],[5.6,1.8+e*.4,-2.7],[7,2+e*.4,-2.35],[8.4,1.7+e*.4,-2.8],[8.6,.8+e*.4,-4.1]],.11,_.bronze).name=`Pirithous-serpent-binding-`+e;T(t,[[-8.5,.51,-4],[-9.3,.55,-1],[-7.8,.58,1],[-5.5,.54,.3],[-6,.52,-1]],.11,_.bronze);let i=N(n,`Theseus-rising-from-the-seat`,[-7.8,.4,2.6],2.5,_.robe,-.4,!0),a=N(n,`Heracles-helping-Theseus`,[-11,.4,4.2],3.3,_.earth,.7,!0);i.arms[0].rotation.z=.72,a.arms[1].rotation.z=-.82,a.arms[1].rotation.x=-.65,C(a.body,_.gold,0,1.08,-.12,[.4,.38,.28]),w(a.actor,[-.57,.1,-.2],[-.55,1.15,-.2],.16,_.bark),o.push(e=>{r.head.rotation.x=.18+Math.sin(e*.13)*.025,i.head.rotation.y=-.25+Math.sin(e*.17)*.04,a.arms[1].rotation.z=-.82+Math.sin(e*.16)*.035}),A(t,[[0,.15,25],[0,.15,16],[0,.47,11]],5),L(t)}{let e=`danaid-court`,t=O(e,_.earth);for(let e of[-1,1])for(let n=0;n<4;n++)j(t,e*22,-18+n*9,10+n%2*2,.65);x(t,42,1.6,3,_.cut,0,.85,-25);for(let e=0;e<9;e++)x(t,3.7,.45,3.2,e%2?_.bone:_.stone,-18+e*4.5,1.85,-25);let n=D(t,`Danaids-perforated-vessel`,[0,.05,-3]);S(n,5.3,.25,_.cut,0,.125),S(n,4.6,.1,_.water,0,.31);for(let e=0;e<12;e++){let t=e*Math.PI/6,r=x(n,2.05,2.7,.38,_.bronze,Math.sin(t)*4.05,1.95,Math.cos(t)*4.05);r.rotation.y=t}let r=m(new Fo(4.1,.24,4,24));b(n,r,_.bone,0,3.4,0).rotation.x=Math.PI/2;for(let e=0;e<6;e++){let t=e*Math.PI/3;x(n,.65,.65,.65,_.cut,Math.sin(t)*3.65,.55,Math.cos(t)*3.65)}let i=k(e,`Danaids-water-bearing`),a=[];for(let e=0;e<5;e++){let n=(-.85+e*.425)*Math.PI,r=Math.sin(n)*6,o=-3+Math.cos(n)*6;x(t,3,1,3,_.stone,r,.55,o);let s=N(i,`Danaid-water-bearer-`+e,[r,1.1,o],2.3,e%2?_.robe:_.pale,n+Math.PI,!1);u.representativeDanaids++;let c=M(s.actor,.32,1.7,.28,.72,_.bronze);c.rotation.z=-.46,c.rotation.x=-.8,s.arms.forEach(e=>e.rotation.x=-2.2),c.updateWorldMatrix(!0,!0);let l=i.worldToLocal(c.localToWorld(new X(0,1.05,0))).toArray(),d=T(i,[l,[r*.53,3.65,-3+(o+3)*.53],[r*.49,.39,-3+(o+3)*.49]].map(e=>e.map((e,t)=>e-l[t])),.043,_.glint);d.position.set(...l),a.push({stream:d,actor:s,i:e,curve:!0})}for(let e=0;e<6;e++){let t=e*Math.PI/3,n=w(i,[Math.sin(t)*3.6,.8,-3+Math.cos(t)*3.6],[Math.sin(t)*4.7,.36,-3+Math.cos(t)*4.7],.055,_.water);a.push({stream:n,i:e+5})}o.push(e=>a.forEach(({stream:t,actor:n,i:r,curve:i})=>{t.scale.x=t.scale.z=i?.985+.015*(.5+.5*Math.sin(e*.7+r)):.035+.018*(.5+.5*Math.sin(e*.7+r)),n&&(n.arms[1].rotation.x=-2.2+Math.sin(e*.28+r)*.07,n.head.rotation.x=.12+Math.sin(e*.22+r)*.04)}));for(let[e,n]of[[-16,16],[-14,-14],[17,15]])M(t,e,.1,n,1.9,_.cut);A(t,[[0,.15,28],[0,.15,19],[9,.15,10]],4.5),L(t)}{let e=`tityos-rock`,t=O(e);for(let e=0;e<7;e++)C(t,e%2?_.cut:_.rock,-28+e*9,4+e%3,-23,[8,7+e%3*3,8]);let n=D(t,`Tityos-rock-bed`);C(n,_.cut,0,1.4,-2,[25,2.4,14]),C(n,_.stone,0,2.1,-2,[21,1.7,11]);let r=D(t,`Tityos-recumbent`,[0,0,0],`named-character`);u.namedCharacters++,l[`Tityos-recumbent`].height=8,w(r,[-8,3.8,-2],[5,3.6,-2],2.25,_.night),C(r,_.bone,-12,4.3,-2,[2.3,2.15,2]),C(r,_.rock,-12.6,4.8,-2.3,[2.3,1.85,2.05]),x(r,.8,.4,.9,_.bone,-13.7,4.3,-.3);for(let e of[-1,1])w(r,[-7,3.7,-2+e*2],[0,2.9,-2+e*6],.72,_.night),w(r,[0,2.9,-2+e*6],[6,2.8,-2+e*6.2],.62,_.bone),C(r,_.bone,7,2.8,-2+e*6.2,[1.1,.55,.7]),w(r,[5,3.2,-2+e*1.2],[12,2.9,-2+e*2.4],1.05,_.night),w(r,[12,2.9,-2+e*2.4],[18,2.4,-2+e*2.8],.74,_.night),C(r,_.rock,19,2.5,-1.4+e*2.8,[1.65,.7,1]);let i=k(e,`Tityos-two-vultures`),a=[];for(let e=0;e<2;e++){u.vultures++;let t=D(i,`Tityos-vulture-`+(e+1),[e?5:-4,e?8.5:6,e?-4:1],`animal`);t.rotation.y=e?-.7:.5,C(t,_.feather,0,0,0,[1.4,.66,.8]),w(t,[0,.2,.45],[0,1.3,.8],.18,_.bone),C(t,_.bone,0,1.4,.9,[.32,.31,.38]),C(t,_.gold,0,1.3,1.24,[.13,.16,.3]);for(let n of[-1,1]){let r=y(`vulture-wing`,t,[n*.8,.15,0]);C(r,_.feather,n*1.15,0,-.16,[1.55,.18,.8]);for(let e=0;e<4;e++)C(r,_.dark,n*(1.5+e*.24),-.03,-.7+e*.21,[.75,.09,.2]);a.push({wing:r,side:n,i:e})}for(let e of[-1,1])w(t,[e*.4,-.3,0],[e*.45,-1,.14],.07,_.bronze)}o.push(e=>a.forEach(({wing:t,side:n,i:r})=>{t.rotation.z=n*(.1+Math.sin(e*.45+r)*.13)})),A(t,[[0,.15,30],[0,.15,22],[18,.15,13]],4.2);for(let e=0;e<5;e++)N(t,`Tityos-scale-witness-`+e,[-4+e*2,.1,23+e%2*2],1.65+e*.025,_.robe,e*.12-.3);L(t)}{let e=`tiresias-precinct`,t=O(e,_.earth);for(let e=0;e<7;e++){let n=Math.PI*(1.05+e*.15);C(t,e%2?_.rock:_.cut,Math.cos(n)*22,2.8+e%3,Math.sin(n)*19,[4,5+e%3,3])}let n=D(t,`Tiresias-ritual-recess`);x(n,5.8,.9,14,_.cut,-5.1,.5,0),x(n,5.8,.9,14,_.cut,5.1,.5,0),x(n,4.4,.9,4,_.cut,0,.5,-5),x(n,4.4,.9,4,_.cut,0,.5,5),x(n,4.25,.06,5.9,_.dark,0,.14,0);for(let e of[-1,1])x(n,.18,.15,6.3,_.bone,e*2.27,1.02,0);let r=k(e,`Tiresias-and-Odysseus`),i=N(r,`Tiresias-with-golden-staff`,[-4.2,.95,-.2],3,_.pale,.3,!0);w(i.actor,[-.58,0,.1],[-.58,2,.1],.055,_.gold),C(i.actor,_.gold,-.58,2,.1,[.16,.2,.13]),i.arms[0].rotation.z=.35;let a=N(r,`Odysseus-at-the-recess`,[4.8,.95,2],2.5,_.earth,-.5,!0);w(a.actor,[.5,.1,.25],[.5,1.05,.25],.055,_.bone),w(a.actor,[.32,.94,.25],[.68,.94,.25],.045,_.bronze),a.arms[1].rotation.x=-.6,o.push(e=>{i.head.rotation.y=.15+Math.sin(e*.14)*.08,i.arms[1].rotation.x=-.35+Math.sin(e*.2)*.06,a.head.rotation.y=-.2+Math.sin(e*.13)*.04});for(let e=0;e<9;e++){let n=Math.PI*(1.05+e*.11);N(t,`Tiresias-gathered-shade-`+e,[Math.cos(n)*16,.1,Math.sin(n)*14],1.6+e%3*.07,e%2?_.robe:_.night,-n-Math.PI/2)}for(let[e,n]of[[-10,7],[11,7],[-11,-4]])M(t,e,.1,n,1.4);A(t,[[0,.15,26],[0,.15,18],[0,.15,10]],4.4),x(t,9,.3,2,_.stone,0,.2,8),x(t,9,.6,2,_.stone,0,.35,6.2),L(t)}{let e=`erinyes-sanctuary`,t=O(e);for(let e=0;e<3;e++)x(t,50-e*7,.55,32-e*5,e%2?_.rock:_.cut,0,.325+e*.55,-4);for(let e=0;e<7;e++){let n=Math.PI*(1.07+e*.145),r=Math.cos(n)*24,i=Math.sin(n)*23;if(j(t,r,i,17+e%3*4,1.1,1.7),e<6){let n=Math.PI*(1.07+(e+1)*.145);w(t,[r,18.9+e%3*4,i],[Math.cos(n)*24,18.9+(e+1)%3*4,Math.sin(n)*23],.75,_.rock)}}for(let e of[-1,1])x(t,4,9,4,_.rock,e*12,4.55,18),x(t,4.7,.55,4.7,_.bronze,e*12,9.3,18),I(t,e*12,9.6,18);let n=k(e,`Erinyes-three-watchers`),r=[`Alecto`,`Megaera`,`Tisiphone`],i=[_.red,_.earth,_.night];r.forEach((e,t)=>{let r=N(n,e+`-at-the-sanctuary`,[(t-1)*8,1.7,t===1?-1:2],4+t%2*.35,i[t],(1-t)*.18,!0);for(let e=0;e<5;e++){let t=e/5*Math.PI*2;T(r.head,[[Math.cos(t)*.16,.12,Math.sin(t)*.15],[Math.cos(t)*.35,.28,Math.sin(t)*.32],[Math.cos(t+.4)*.37,.15,Math.sin(t+.4)*.36]],.038,_.bronze)}r.arms[0].rotation.z=.3+t*.2,r.arms[1].rotation.x=-.25-t*.15,o.push(e=>{r.head.rotation.y=(1-t)*.18+Math.sin(e*.11+t)*.055,r.arms[0].rotation.z=.3+t*.2+Math.sin(e*.17+t)*.035})}),A(t,[[0,.15,32],[0,.15,22],[0,.15,15]],7);for(let e=0;e<5;e++)x(t,11,.31+e*.3,1.6,_.stone,0,.05+(.31+e*.3)/2,14-e*1.55);for(let e=0;e<6;e++)N(t,`Erinyes-approach-shade-`+e,[(e%2?1:-1)*(5+e*.3),.1,28-Math.floor(e/2)*3],1.62+e%3*.06,_.robe,e%2?.2:-.2);L(t)}{let e=`warriors-meadow`,t=O(e,_.earth);for(let e=0;e<10;e++){let n=Math.PI*(1.05+e*.09);P(t,Math.cos(n)*32,Math.sin(n)*30,10+e%4*2)}for(let e=0;e<100;e++){let n=-34+e*17%69,r=-31+e*23%66;if(Math.abs(n)<7&&r>0)continue;let i=.5+e%4*.15;w(t,[n,.1,r],[n+.15,i,r+.1],.035,_.grass),w(t,[n-.12,.1,r],[n-.4,i*.8,r+.1],.028,_.leaf)}let n=D(t,`Warriors-uninscribed-memorials`);for(let e=0;e<5;e++){let t=-25+e*3.4,r=-12+e%2*4;x(n,2.2,3.4+e%2,1.1,_.cut,t,1.8+e%2*.5,r),x(n,2.6,.35,1.5,_.stone,t,3.6+e%2,r);let i=S(n,.9,.13,_.bronze,t,1.15,r+1);i.rotation.x=Math.PI/2,C(n,_.gold,t,1.15,r+1.1,[.22,.22,.12])}let r=k(e,`Warriors-encounter`),i=N(r,`Aeneas-among-the-warriors`,[3,.1,5],2.5,_.red,-.45,!0);C(i.body,_.bronze,0,.97,.16,[.3,.36,.15]);let a=[];for(let e=0;e<3;e++){let t=N(r,`warrior-veteran-`+e,[-3-e*2,.1,1+e*3],2.1+e*.06,_.robe,.4+e*.12),n=S(t.actor,.39,.08,_.bronze,-.48,.71,.23);n.rotation.x=Math.PI/2,C(t.head,_.bronze,0,.1,-.035,[.23,.22,.23]),t.arms[1].rotation.x=-.45,a.push(t)}o.push(e=>{i.head.rotation.y=-.25+Math.sin(e*.14)*.07,a.forEach((t,n)=>{t.head.rotation.y=.2+Math.sin(e*.11+n)*.06,t.arms[1].rotation.x=-.45+Math.sin(e*.16+n)*.05})});for(let e=0;e<10;e++){let n=e/10*Math.PI*2;N(t,`warriors-meadow-shade-`+e,[Math.cos(n)*20,.1,Math.sin(n)*19],1.65+e%3*.06,e%2?_.robe:_.night,-n)}A(t,[[0,.15,36],[0,.15,22],[2,.15,13],[7,.15,6],[12,.15,-8]],4),L(t)}{let e=`psyche-descent`,t=O(e),n=D(t,`Psyche-advising-tower`,[-15,.05,-14]);S(n,7,1.2,_.cut,0,.6),S(n,5.5,22,_.rock,0,12.2),S(n,6.2,1.2,_.stone,0,23.8);for(let e=0;e<8;e++){let t=e*Math.PI/4;x(n,2.2,2,2.2,_.cut,Math.sin(t)*4.8,25.4,Math.cos(t)*4.8);for(let e=0;e<6;e++){let r=x(n,3.8,.1,.07,_.stone,Math.sin(t)*5.12,3+e*3.5,Math.cos(t)*5.12);r.rotation.y=t}}x(n,2.9,5.1,.12,_.dark,0,3.75,5.54),x(n,3.8,.6,1.7,_.bone,0,6.6,5.1);for(let e of[-1,1])x(n,.65,5.8,1.5,_.cut,e*1.9,3.7,5.1);for(let e=0;e<18;e++){let n=-6.8+e*1.23,r=-14+e*.68,i=6.1-e*.33;x(t,5.1,i,1.35,_.stone,r,.05+i/2,n)}for(let e=0;e<4;e++)C(t,e%2?_.cut:_.rock,16+e%2*5,6+e,-19+e*6,[7,9+e,7]);let r=N(k(e,`Psyche-entrusted-box`),`Psyche-carrying-the-closed-box`,[3,.1,5],2.6,_.pale,.05,!0);r.arms.forEach(e=>e.rotation.x=-1.05);let i=y(`Psyche-closed-coffer`,r.actor,[0,.8,.44]);x(i,.7,.35,.44,_.bronze,0,.175),x(i,.76,.09,.49,_.gold,0,.395);for(let e of[-1,1])x(i,.06,.39,.46,_.gold,e*.22,.2);x(i,.1,.12,.05,_.dark,0,.29,.25),o.push(e=>{r.head.rotation.y=Math.sin(e*.14)*.055,r.arms[0].rotation.x=-1.05+Math.sin(e*.2)*.025});let a=D(t,`Psyche-two-barley-cakes`,[10,.1,11]);x(a,3.3,1.3,2.3,_.cut,0,.65);for(let e of[-.55,.55])S(a,.38,.16,_.gold,e,1.42,0);A(t,[[0,.15,31],[2,.15,21],[3,.15,14],[3,.15,8],[-2,.15,13]],4.6),I(t,-5,.1,17),I(t,10,.1,21);for(let e=0;e<5;e++)N(t,`Psyche-path-shade-`+e,[14+e%2*3,.1,26-e*3],1.62+e*.025,_.robe,-.3);L(t)}function ee(e,t=0,r=!0){!d&&r&&Number.isFinite(e)&&(f=Math.max(0,e),o.forEach(e=>e(f)),n.updateMatrixWorld(!0))}ee(0);for(let[e,t]of Object.entries(l)){let r=n.getObjectByName(e);if(t.position=r.getWorldPosition(new X).toArray(),!t.bounds){let e=new Pr().setFromObject(r);t.bounds=[e.min.toArray(),e.max.toArray()]}}let te=(()=>{let e=0,t=0,a=0,o=0;return n.traverse(t=>{t.isMesh&&(e+=(t.geometry.index?.count||t.geometry.getAttribute(`position`).count)/3)}),r.traverse(e=>{e.isMesh&&(a++,t+=(e.geometry.index?.count||e.geometry.getAttribute(`position`).count)/3)}),i.forEach(e=>e.traverse(e=>{e.isMesh&&o++})),Object.freeze({regions:Object.keys(p),triangles:e,staticTriangles:t,movingTriangles:e-t,staticMeshes:a,movingMeshes:o,movingRoots:i.length,...u})})();function z(){d||(d=!0,n.removeFromParent(),o.length=0,s.forEach(e=>e.dispose()),c.forEach(e=>e.dispose()))}return{root:n,staticRoot:r,motionRoots:i,occluders:a,stats:te,anchors:l,update:ee,getInfo:()=>({...te,clock:f,disposed:d}),dispose:z}}var Ff=(e,t,n,r,i)=>e.push(...t,...r,...n,...n,...r,...i);function If(e,t=e=>[e.left,e.right]){let n=[];for(let r=1;r<e.length;r++){let[i,a]=t(e[r-1]),[o,s]=t(e[r]);Ff(n,i,a,o,s)}return n}function Lf(e,t,n,r){let i=[],a=[0,.25,.52,.78,1].map((i,a)=>C(e,t*i).map(([e,t],a)=>{let o=r+(n-r)*(1-i)*(1-i*.24)+Math.sin(a*1.21)*Math.sin(i*Math.PI)*Math.min(1.1,(n-r)*.12);return[e,j(e,o,t,r),t]}));for(let e=1;e<a.length;e++)for(let t=0;t<a[e].length;t++){let n=(t+1)%a[e].length;Ff(i,a[e-1][t],a[e-1][n],a[e][t],a[e][n])}return i}function Rf({world:e,roads:t,mesh:n,box:r,stone:i,mat:a,M:o,occluders:s,motionRoots:c,animations:l}){let u=e=>a(e,{side:2}),d=u(`#3b4036`),f=u(`#4b4d3f`),p=u(`#8a8773`),m=u(`#43473b`),h={cocytus:u(`#344541`),styx:u(`#344541`),phlegethon:u(`#5d2e24`),ameles:u(`#9baca2`)},v={cocytus:u(`#51594d`),styx:u(`#51594d`),phlegethon:u(`#a13e2b`),ameles:u(`#62665a`)};function b(e,t,r,i,a){if(!r.length)return null;let o=new fi;o.setAttribute(`position`,new Q(r,3)),o.computeVertexNormals();let s=n(e,o,i);return s.name=t,s.renderOrder=a,s}let C=[];for(let e of N)C.push(...Lf(e.outline,e.reach,e.top-.025,e.base+.014));for(let e of _){let t=[.08,.24,.46,.7,1].map(t=>O(e,t).map(([n,r],i)=>{let a=e.base+.014+(e.top-e.base)*(1-t*t)*(1-t*.23)+Math.sin(i*1.3)*Math.sin(t*Math.PI)*.65;return[n,j(n,a,r,e.base+.014),r]}));for(let e=1;e<t.length;e++)for(let n=0;n<t[e].length;n++){let r=(n+1)%t[e].length;Ff(C,t[e-1][n],t[e-1][r],t[e][n],t[e][r])}let n=t[0];for(let t=0;t<n.length;t++)C.push(e.x,j(e.x,e.top+.014,e.z,e.base+.014),e.z,...n[t],...n[(t+1)%n.length])}let w=b(e,`connected-terrain-relief`,C,d,-3.9);s.push(w);let T=[],E=[],D=[];for(let e of y){let n=I(e.points,e.width,2.5);T.push(...If(n));for(let t of[`left`,`right`]){let r=n.map(n=>{let r=n[t],i=n.center,a=r[0]-i[0],o=r[2]-i[2],s=Math.hypot(a,o)||1,c=e.bridge?0:Math.min(3.5,Math.max(.4,(r[1]-e.base)*.3));return{left:r,right:[r[0]+a/s*c,e.bridge?r[1]-.32:Math.min(r[1]-.08,e.base),r[2]+o/s*c]}});E.push(...If(r))}if(e.bridge){for(let i=0;i<n.length;i+=5){let[a,s,c]=n[i].center;x(a,c)&&r(t,e.width*.64,s-e.base,1.5,o.rock,a,(s+e.base)/2,c)}for(let e of[`left`,`right`]){let i=n.map(t=>({left:t[e].map((e,t)=>t===1?e+.68:e),right:t[e].map((e,t)=>t===1?e+.86:e)}));D.push(...If(i));for(let i=0;i<n.length;i+=3){let[a,s,c]=n[i][e];r(t,.2,.9,.2,o.stone,a,s+.45,c)}}}}b(t,`continuous-road-decks`,T,p,0),b(t,`continuous-road-shoulders`,E,f,0),b(t,`bridge-parapets`,D,p,0);for(let t of A){let u=I(t.points,t.width,2),d=b(e,t.id,If(u),h[t.kind],-3.75);if(d.castShadow=!1,c&&l){let n=S(t.points),i=[],o=Math.max(2,Math.min(7,Math.ceil(n.length/15))),s=a(t.kind===`phlegethon`?`#d57552`:`#a2b3a5`,{transparent:!0,opacity:.45,depthWrite:!1,side:2},!0);for(let a=0;a<o;a++){let l=new Z;l.name=t.id+`-flow-`+a,l.userData.motionRadius=Math.min(2,t.width*.45),e.add(l),c.push(l);let u=r(l,Math.min(4,t.width*.8),.025,.09,s);u.castShadow=!1,u.renderOrder=-3.6,i.push({root:l,streak:u,offset:(a+.3)*n.length/o,lane:(a%3-1)*t.width*.21})}let u=e=>i.forEach(({root:r,streak:i,offset:a,lane:o})=>{let{position:s,direction:c,fraction:l}=g(n,a+e*(t.kind===`phlegethon`?1.5:1.9)),u=Math.hypot(c[0],c[2])||1;r.position.set(s[0]-c[2]/u*o,s[1]+.085,s[2]+c[0]/u*o),r.quaternion.setFromUnitVectors(new X(1,0,0),new X(...c).normalize()),i.scale.x=Math.max(.015,Math.min(1,l*18,(1-l)*18))});u(0),l.push(u)}let f=[];for(let e of[`left`,`right`]){let t=u.map(t=>{let n=t[e],r=t.center,i=n[0]-r[0],a=n[2]-r[2],o=Math.hypot(i,a)||1;return{left:[n[0],n[1]+.04,n[2]],right:[n[0]+i/o*1.1,n[1]+.45,n[2]+a/o*1.1]}});f.push(...If(t));let n=t.map(({right:e},t)=>{let n=u[t].center,r=e[0]-n[0],i=e[2]-n[2],a=Math.hypot(r,i)||1,o=Math.min(3.414,e[1]-.18);return{left:e,right:[e[0]+r/a*2.4,o,e[2]+i/a*2.4]}});f.push(...If(n))}if(s.push(b(e,t.id+`-banks`,f,v[t.kind],-3.7)),t.end){let r=t.end===`spring`?t.points[0]:t.points.at(-1),a=t.end===`spring`?t.points[1]:t.points.at(-2),c=r[0]-a[0],l=r[2]-a[2],u=Math.hypot(c,l)||1,d=c/u,f=l/u,p=Math.max(2,t.width*.68),g=Math.max(.12,r[1]-3.4-.02),_=n(e,new sa(p*1.1,p*1.6,g,20),m,r[0],r[1]-.02-g/2,r[2]);_.name=t.id+`-terminal-ground`,_.renderOrder=-3.85,s.push(_);let v=new oa(p,20);v.rotateX(-Math.PI/2);let y=n(e,v,h[t.kind],r[0],r[1]-.006,r[2]);y.name=t.id+`-terminal-pool`,y.renderOrder=-3.76,y.castShadow=!1;let b=new Z;b.name=t.id+`-rock-terminal`,e.add(b);for(let e of[-1,1]){let t=r[0]+d*p-f*e*p,n=r[2]+f*p+d*e*p;i(b,p,o.rock,t,r[1]+p*.54,n,[1.1,1.5,1.15])}i(b,p,o.rock,r[0]+d*p*1.35,r[1]+p*1.6,r[2]+f*p*1.35,[1.65,.85,1.65]),s.push(b)}}}var zf=l(-88),Bf=(e,t,n,r,i=0,a=1,o=0)=>Object.freeze({id:e,region:t,kind:n,position:Object.freeze(r),rotation:i,scale:a,order:o}),Vf=Object.freeze([Bf(`threshold-west-cut-stone`,`threshold`,`portal-remnant`,[-144,.6,115],.12,1.15),Bf(`threshold-east-cut-stone`,`threshold`,`portal-remnant`,[-116,.6,115],-.12,.92),Bf(`acheron-near-bollard`,`acheron`,`mooring`,[-103.5,.8,zf+12.9],0,.8),Bf(`acheron-far-bollard`,`acheron`,`mooring`,[-74.5,3.6,zf-12.5],Math.PI,.8),Bf(`cerberus-west-pylon-stonework`,`cerberus-gate`,`gate-ashlar`,[-83.76,3.4,26.29]),Bf(`cerberus-east-pylon-stonework`,`cerberus-gate`,`gate-ashlar`,[7.76,3.4,26.29]),Bf(`cerberus-west-guard-post`,`cerberus-gate`,`guard-marker`,[-51,3.4,37.5],0,1.25),Bf(`cerberus-east-guard-post`,`cerberus-gate`,`guard-marker`,[-25,3.4,37.5],0,1.25),Bf(`judgement-court-inlay`,`judgement`,`inlay`,[24,3.52,3],0,1.1),Bf(`judgement-west-vessel`,`judgement`,`vessel-cluster`,[5,3.4,-5.5],.3,.85),Bf(`asphodel-flowering-drift`,`asphodel`,`flower-drift`,[-64,3.4,-39],.5,1.15),Bf(`asphodel-silent-bank`,`asphodel`,`flower-drift`,[-117,3.4,-22],-.3,.95),Bf(`palace-west-pylon-masonry`,`palace`,`palace-ashlar`,[-29,25.1,-147.46]),Bf(`palace-east-pylon-masonry`,`palace`,`palace-ashlar`,[69,25.1,-147.46]),Bf(`palace-west-court-mosaic`,`palace`,`inlay`,[-7,28.015,-116],Math.PI/2,1.25,-2.8),Bf(`palace-east-court-mosaic`,`palace`,`inlay`,[47,28.015,-116],Math.PI/2,1.25,-2.8),Bf(`palace-west-vessel-ensemble`,`palace`,`royal-vessels`,[-12,28.02,-128],.2,1.35),Bf(`palace-east-vessel-ensemble`,`palace`,`royal-vessels`,[52,28.02,-128],-.2,1.35),Bf(`grove-offering-vessels`,`persephone-garden`,`vessel-cluster`,[-190.8,3.4,-18.5],.5,.75),Bf(`grove-low-leaf-litter`,`persephone-garden`,`leaf-bed`,[-204,3.4,-11],-.25,.8),Bf(`styx-silver-witness-plinth`,`styx`,`silver-plinth`,[118.6,3.4,-159.5],-.25,1),Bf(`cocytus-exposed-strata`,`cocytus`,`cold-strata`,[-223,3.4,-55],.15,1),Bf(`unburied-shore-offerings`,`unburied-shore`,`vessel-cluster`,[-217,.6,129],.2,.65),Bf(`tartarus-threshold-bronze-west`,`tartarus`,`bronze-studs`,[100.6,6.1,10.34],0,1.2),Bf(`titan-prison-west-rivets`,`titan-prison`,`bronze-studs`,[123.5,-60.5,-4.21],0,2.1,-8.055),Bf(`titan-prison-east-rivets`,`titan-prison`,`bronze-studs`,[154.5,-60.5,-4.21],0,2.1,-8.055),Bf(`phlegethon-scorched-bank`,`phlegethon`,`scorched-strata`,[219.3,3.4,20],-.15,1),Bf(`punishments-fallen-column`,`punishments`,`broken-column`,[125,3.4,-67],.35,1.35),Bf(`sisyphus-weathered-scree`,`sisyphus-slope`,`scree`,[89,3.4,-51],.15,.85),Bf(`tantalus-west-court-coping`,`tantalus-pool`,`wall-coping`,[141.5,4.35,-53],0,1),Bf(`tantalus-east-court-coping`,`tantalus-pool`,`wall-coping`,[168.5,4.35,-53],0,1),Bf(`elysium-rest-ensemble`,`elysium`,`rest-seat`,[-174,16.05,-106],.12,1.1),Bf(`elysium-colonnade-base-detail`,`elysium`,`vessel-cluster`,[-184,17.12,-153.3],.3,.7),Bf(`blessed-harvest-tools`,`isles-blessed`,`harvest-tools`,[-313,6.1,-177],.2,1),Bf(`blessed-hero-isle-vessels`,`isles-blessed`,`vessel-cluster`,[-285,9.2,-146],-.3,.8),Bf(`night-west-tower-masonry`,`night-house`,`night-ashlar`,[133,18.1,-122.96]),Bf(`night-east-tower-masonry`,`night-house`,`night-ashlar`,[179,18.1,-122.96]),Bf(`night-west-bronze-studs`,`night-house`,`bronze-studs`,[144.1,24,-118.4],0,2.5),Bf(`night-east-bronze-studs`,`night-house`,`bronze-studs`,[167.9,24,-118.4],0,2.5),Bf(`dream-west-pillar-masonry`,`dream-gates`,`dream-ashlar`,[257,10.1,-284.46]),Bf(`dream-east-pillar-masonry`,`dream-gates`,`dream-ashlar`,[275,10.1,-284.46]),Bf(`dream-gate-west-inlay`,`dream-gates`,`gold-studs`,[259.3,14,-284.16],0,2),Bf(`dream-gate-east-inlay`,`dream-gates`,`gold-studs`,[272.7,14,-284.16],0,2),Bf(`lethe-desiccated-ground`,`lethe`,`dry-cracks`,[289,4.275,-153],.35,1.4,-2.9),Bf(`lethe-weathered-ground`,`lethe`,`dry-cracks`,[332,4.275,-157],-.45,1.15,-2.9),Bf(`memory-west-vessels`,`mnemosyne`,`silver-vessels`,[173,12.04,-288],.2,.8),Bf(`memory-east-vessels`,`mnemosyne`,`silver-vessels`,[203,12.04,-288],-.2,.8),Bf(`acherousia-east-bank-reeds`,`acherousia`,`reed-bank`,[72,.64,139],.1,.85),Bf(`acherousia-north-bank-reeds`,`acherousia`,`reed-bank`,[20,.64,122],-.2,.9),Bf(`taenarum-shrine-offerings`,`taenarum`,`vessel-cluster`,[-300,1.44,123.5],.1,.65),Bf(`oceanus-shore-mooring`,`oceanus`,`mooring`,[-342,2.61,-92],.2,1),Bf(`avernus-crater-strata`,`avernus`,`cold-strata`,[-326,6.3,-278],.7,1),Bf(`mourning-leaf-litter`,`mourning-fields`,`leaf-bed`,[-114,10.02,-270],-.35,1.3),Bf(`mourning-low-seat`,`mourning-fields`,`rest-seat`,[-78,10.02,-275],.8,.8)]);function Hf({parent:e,webgl:t=!0}={}){if(!e?.isObject3D)throw TypeError(`Regional details require a Three.js parent`);let n=new Z;n.name=`art-directed-regional-details`,e.add(n);let r=new Set,i=new Set,a=[],o=e=>(r.add(e),e),s=e=>{let n=t?new qo({color:e,roughness:.91,flatShading:!0}):new Jo({color:e,flatShading:!0});return i.add(n),n},c={basalt:s(`#33342f`),cut:s(`#57574b`),stone:s(`#85816c`),bone:s(`#cbbfa7`),dark:s(`#252521`),bronze:s(`#8c714b`),gold:s(`#b79b63`),silver:s(`#a9b5b0`),clay:s(`#865d47`),clayDark:s(`#5e4d3e`),wood:s(`#514237`),rope:s(`#9a8b6c`),moss:s(`#687059`),leaf:s(`#8f9476`),grain:s(`#b5a277`),flower:s(`#c9c2a8`),ember:s(`#9a4c34`),ash:s(`#706b5a`)},l={box:o(new aa),shaft:o(new sa(.86,1,1,8)),round:o(new sa(1,1,1,12)),rock:o(new Oo(1,0)),ring:o(new Fo(1,.13,4,12)),jar:o(new ko([[.2,0],[.3,.07],[.42,.25],[.43,.48],[.3,.69],[.15,.81],[.14,.94],[.2,1],[.14,1],[.1,.91]].map(([e,t])=>new Y(e,t)),12)),bowl:o(new ko([[.1,0],[.26,.04],[.46,.2],[.5,.34],[.48,.36],[.43,.32],[.36,.18],[.12,.1],[.1,0]].map(([e,t])=>new Y(e,t)),12)),leaf:o(new Ao(1,0))};function u(e,n,r,i=0,a=0,o=0,s=[1,1,1]){let c=new Ii(n,r);return c.position.set(i,a,o),c.scale.set(...s),c.castShadow=c.receiveShadow=t,e.add(c),c}let d=(e,t,n,r,i,a=0,o=0,s=0)=>u(e,l.box,i,a,o,s,[t,n,r]),f=(e,t,n,r,i,a,o,s=!1)=>u(e,s?l.shaft:l.round,r,i,a,o,[t,n,t]),p=(e,t,n,r,i,a)=>u(e,l.rock,t,n,r,i,a);function m(e,t,n,r,i){let a=new X(...t),o=new X(...n),s=o.clone().sub(a),c=d(e,r,s.length(),r,i);return c.position.copy(a).add(o).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new X(0,1,0),s.normalize()),c}function h(e,t,n,r,i,a,o=!1){let s=u(e,l.ring,t,n,r,i,[a,a,a]);return o&&(s.rotation.x=Math.PI/2),s}function g(e,t,n,r,i=c.clay,a=0){u(e,l.jar,i,t,a,n,[r,r,r]),f(e,.19*r,.055*r,c.bronze,t,a+r*.975,n);for(let o of[-1,1])h(e,i,t+o*.27*r,a+.69*r,n,.17*r).scale.set(.12*r,.2*r,.11*r);f(e,.32*r,.055*r,c.clayDark,t,a+.1*r,n),f(e,.405*r,.045*r,c.clayDark,t,a+.43*r,n)}function _(e,t,n,r,i=c.clay,a=0){u(e,l.bowl,i,t,a,n,[r,r,r]),h(e,c.bronze,t,a+.34*r,n,.47*r,!0)}function v(e,t,n,r=3,i=c.cut){for(let a of[-1,1])d(e,.55,.44,.72,i,t+r*.34*a,.22,n);d(e,r,.2,.88,c.stone,t,.54,n),d(e,r*.96,.05,.8,c.bone,t,.665,n)}function y(e,t=c.cut,n=!1){for(let r=0;r<5;r++){let i=-1.65+r*.83,a=Math.sin(r*1.6)*.52,o=.28+r%3*.17,s=p(e,r%2?c.basalt:t,i,o*.53,a,[.85,o,.6]);s.rotation.y=r*.44,d(e,1.15,.09,.62,r%2?c.stone:t,i+.1,o*.91,a-.12).rotation.set(.05*Math.cos(r),r*.25,.07*Math.sin(r)),n&&m(e,[i-.35,o*.55,a+.43],[i+.42,o*.68,a+.34],.035,c.ember)}}function b(e){d(e,2.2,.22,1.8,c.basalt,0,.11,0);for(let t=0;t<4;t++)for(let n=0;n<2;n++){let r=t===3?.68:.9,i=(n-.5)*.98+(t%2?.13:-.13);d(e,r,.36,.95-t%2*.08,t%2?c.stone:c.cut,i,.4+t*.38,-.08)}d(e,2.05,.14,1.15,c.bone,0,1.83,-.08);for(let t of[-.65,.65])d(e,.09,.76,.08,c.dark,t,1.05,.43);y(e)}function x(e){d(e,1.75,.22,1.75,c.basalt,0,.11,0),d(e,1.3,.18,1.3,c.cut,0,.31,0),f(e,.49,.95,c.stone,0,.875,0,!0),f(e,.62,.18,c.bone,0,1.44,0),d(e,1.32,.11,1.32,c.cut,0,1.59,0),u(e,l.bowl,c.bronze,0,1.65,0,[.9,.9,.9]);for(let t=0;t<6;t++)f(e,.04,.32,c.bronze,Math.sin(t*Math.PI/3)*.42,1.91,Math.cos(t*Math.PI/3)*.42)}function S(e){for(let t=0;t<9;t++){let n=(t-4)*.68;d(e,.65,.028,.75,t%2?c.stone:c.cut,n,.025,0),d(e,.56,.035,.075,c.bone,n,.047,-.36),d(e,.075,.035,.46,c.bronze,n-.25,.047,-.12),d(e,.39,.035,.075,c.bronze,n-.08,.047,.08)}for(let t of[-.46,.46])d(e,6.2,.038,.075,c.bone,0,.043,t)}function C(e){d(e,.75,.1,.65,c.wood,0,.05,0),f(e,.21,.65,c.wood,0,.37,0,!0),f(e,.3,.15,c.bronze,0,.72,0),d(e,.76,.18,.21,c.wood,0,.57,0),h(e,c.bronze,0,.42,.23,.15);for(let t=0;t<4;t++){let n=h(e,c.rope,.75,.048+t*.017,.12,.33-t*.064,!0);n.scale.z=.66}m(e,[.75,.09,.36],[.32,.24,.14],.052,c.rope),m(e,[.32,.24,.14],[.1,.48,.21],.052,c.rope)}function w(e,t){let n=t===`silver-vessels`,r=t===`royal-vessels`,i=n?c.silver:r?c.bronze:c.clay;r&&d(e,2.75,.18,1.6,c.cut,0,.09,0);let a=r?.18:0;g(e,-.75,-.1,r?1.38:.88,i,a),g(e,.3,-.45,r?.91:.64,r?c.gold:c.clayDark,a),_(e,.72,.4,r?1:.68,n?c.silver:c.clay,a),d(e,.58,.08,.42,c.cut,-.02,a+.04,.44)}function T(e,t){for(let n=0;n<26;n++){let r=n*2.399963,i=.2+Math.sqrt(n/26)*2.1,a=Math.cos(r)*i,o=Math.sin(r)*i*.68,s=u(e,l.leaf,n%3?c.leaf:c.moss,a,.045,o,[.15+n%3*.04,.024,.075]);if(s.rotation.y=r,t&&n%2==0){m(e,[a,.025,o],[a+.08,.31+n%3*.055,o+.02],.025,c.moss);for(let t=0;t<4;t++){let r=t*Math.PI/2;u(e,l.leaf,c.flower,a+.08+Math.cos(r)*.085,.35+n%3*.055,o+.02+Math.sin(r)*.085,[.09,.025,.038]).rotation.y=-r}}}}function E(e){for(let t=0;t<13;t++){let n=t*2.39996,r=.22+Math.sqrt(t/13)*.84,i=Math.cos(n)*r,a=Math.sin(n)*r*.48,o=.5+t%5*.15;m(e,[i,0,a],[i+.08,o,a+.07],.034,c.moss),u(e,l.leaf,c.grain,i+.08,o+.03,a+.07,[.05,.14,.05]),t%2==0&&m(e,[i,o*.4,a],[i+.2,o*.7,a+.12],.027,c.leaf)}}function D(e){v(e,-.45,0,2.8),g(e,1.35,.35,.6),_(e,1.35,-.3,.62),T(e,!1)}function O(e,t){for(let n=0;n<5;n++){let r=n*1.65,i=f(e,.14,.055,t,0,r+.18,0);i.rotation.x=Math.PI/2;let a=p(e,t,0,r+.18,.052,[.11,.11,.08]);a.rotation.y=n*.42;for(let t of[-.16,.16])d(e,.04,.04,.065,c.dark,t,r+.18,.025)}}function k(e,t){let{w:n,h:r,rows:i,cols:a,accent:o}={"gate-ashlar":{w:5.54,h:20,rows:6,cols:2,accent:c.stone},"palace-ashlar":{w:8.45,h:47.7,rows:8,cols:3,accent:c.bronze},"night-ashlar":{w:13.65,h:42.7,rows:8,cols:3,accent:c.cut},"dream-ashlar":{w:3.88,h:25.7,rows:7,cols:2,accent:c.gold}}[t],s=r/i;for(let t=1;t<i;t++){let r=t*s;d(e,n,.062,.07,c.dark,0,r,.025),t%3!=0&&d(e,n*.86,.045,.085,c.cut,-n*.035,r+.065,.034);for(let i=1;i<a;i++){let o=-n/2+i*n/a+(t%2?.15:-.15)*n/a;d(e,.06,s*.94,.065,c.dark,o,r-s/2,.025)}}for(let i of[-1,1]){let a=i*(n*.5-.13);d(e,.13,r*.94,.1,c.cut,a,r*.5,.035),(t===`palace-ashlar`||t===`dream-ashlar`)&&d(e,.055,r*.87,.1,o,a-i*.18,r*.5,.049)}for(let t of[.35,r-.35])d(e,n,.17,.13,o,0,t,.04)}function A(e,t){if(t.endsWith(`-ashlar`))k(e,t);else if(t===`portal-remnant`)b(e);else if(t===`guard-marker`)x(e);else if(t===`inlay`)S(e);else if(t===`mooring`)C(e);else if([`vessel-cluster`,`royal-vessels`,`silver-vessels`].includes(t))w(e,t);else if(t===`flower-drift`||t===`leaf-bed`)T(e,t===`flower-drift`);else if(t===`silver-plinth`)d(e,1.38,.22,1.25,c.basalt,0,.11,0),d(e,1.05,.24,1.02,c.cut,0,.34,0),f(e,.42,.78,c.stone,0,.85,0,!0),f(e,.49,.12,c.silver,0,1.3,0),_(e,0,0,.86,c.silver,1.36);else if(t===`cold-strata`||t===`scorched-strata`||t===`scree`)y(e,t===`cold-strata`?c.stone:c.cut,t===`scorched-strata`);else if(t===`bronze-studs`||t===`gold-studs`)O(e,t===`bronze-studs`?c.bronze:c.gold);else if(t===`broken-column`){for(let t=0;t<4;t++)f(e,.38+t%2*.055,.56,c.stone,(t-1.5)*.68,.42,Math.sin(t)*.27).rotation.set(.1,0,Math.PI/2+.07*t);d(e,1.1,.22,1.1,c.cut,-1.7,.11,.3),y(e,c.cut)}else if(t===`wall-coping`)for(let t=0;t<5;t++)d(e,2.85,.16,2.05,t%2?c.stone:c.cut,0,.08,(t-2)*2.1),d(e,2.65,.05,1.88,c.bone,0,.185,(t-2)*2.1);else if(t===`rest-seat`)D(e);else if(t===`harvest-tools`){_(e,-.6,.1,1.35,c.grain);for(let t=0;t<9;t++){let n=t*.68;m(e,[.4,0,.3],[.4+Math.cos(n)*.7,.2+t%3*.08,.3+Math.sin(n)*.7],.044,c.grain)}g(e,.8,-.4,.74),m(e,[-1.2,.08,-.2],[-.2,.16,-1.3],.075,c.wood),m(e,[-.2,.16,-1.3],[.05,.16,-1.35],.09,c.bronze)}else if(t===`dry-cracks`)for(let t=0;t<10;t++){let n=t*2.4,r=Math.cos(n)*Math.sqrt(t+1)*.52,i=Math.sin(n)*Math.sqrt(t+1)*.42;m(e,[r,.025,i],[r+.35*Math.cos(n+.6),.027,i+.35*Math.sin(n+.6)],.035,c.dark),m(e,[r,.025,i],[r+.45*Math.cos(n-1),.027,i+.45*Math.sin(n-1)],.027,c.ash)}else if(t===`reed-bank`)E(e);else throw Error(`Unknown detail kind `+t)}let j=0;for(let e of Vf){let t=new Z;t.name=`detail-`+e.id,t.userData.regionId=e.region,t.position.set(...e.position),t.rotation.y=e.rotation,t.scale.setScalar(e.scale),n.add(t),A(t,e.kind),t.updateWorldMatrix(!0,!0);let r=t.matrixWorld.clone().invert(),i=new Map,s=[];t.traverse(e=>{if(!e.isMesh)return;j++;let t=e.geometry.clone();if(t.applyMatrix4(new In().multiplyMatrices(r,e.matrixWorld)),t.index){let e=t.toNonIndexed();t.dispose(),t=e}for(let e of Object.keys(t.attributes))[`position`,`normal`].includes(e)||t.deleteAttribute(e);t.getAttribute(`normal`)||t.computeVertexNormals(),i.has(e.material)||i.set(e.material,[]),i.get(e.material).push(t),s.push(e)}),s.forEach(e=>e.removeFromParent());for(let[n,r]of i){let i=o(Vd(r,!1));r.forEach(e=>e.dispose());let a=u(t,i,n);a.renderOrder=e.order}a.push(t)}let M=!1;function N(){let e=0,t=0;return n.traverse(n=>{n.isMesh&&(e++,t+=(n.geometry.index?.count||n.geometry.getAttribute(`position`).count)/3)}),{regions:[...new Set(Vf.map(e=>e.region))],sites:Vf.length,pieces:j,meshes:e,triangles:t,disposed:M}}function P(){M||(M=!0,n.removeFromParent(),r.forEach(e=>e.dispose()),i.forEach(e=>e.dispose()),n.clear())}return{root:n,occluders:a,getInfo:N,dispose:P}}var Uf=new Map(t.map(e=>[e.id,e.parent]));function Wf(e,t=null){let n=new Set;if(t&&e.some(e=>e.object?.userData?.id===t)){let e=Uf.get(t);for(;e&&!n.has(e);)n.add(e),e=Uf.get(e)}let r=null;for(let t of e){let e=t.object?.userData?.id;e&&!n.has(e)&&(!r||t.distance<r.distance)&&(r=t)}return r?.object.userData.id||null}var Gf={red:`#EF4B32`,dark:`#131211`,charcoal:`#292723`,bone:`#E6D9C7`,ink:`#F2EDE5`},Kf=new Set(t.filter(e=>e.local).map(e=>e.id));function qf({canvas:n,onSelect:r,onHover:o,onReady:d,onError:p,onLabels:m,motion:g,onMotionChange:_,onViewChange:y,onCameraChange:x}={}){if(!n?.parentNode)throw Error(`An attached canvas is required for the underworld.`);let S=window.matchMedia(`(prefers-reduced-motion: reduce)`),C=window.matchMedia(`(max-width: 900px)`),O=window.matchMedia(`(max-width: 1100px)`),A=typeof g==`boolean`?g:null,j=()=>A??!S.matches,N,I=null,L=null,R=!0,B=1,V=1,H=0,re=!1,ie=!1,ae=!1,oe=!1,se=!0,ce=!1,le=-1/0,ue=-1/0,de=null,fe=1.5,pe=null,me=null,he=null,ge=null,_e=0,ve=`pan`,ye=`arrival`,be=null,xe=null,Se=!0,Ce=!1,U=Math.min(window.devicePixelRatio||1,C.matches?1.25:1.5),we=new Set,Te=[],Ee=[],De=[],W=[],Oe=new yr;Oe.background=new gr(Gf.dark),Oe.fog=new vr(Gf.dark,Zd.fogNear,Zd.fogFar);try{let e={antialias:!0,alpha:!1,powerPreference:`high-performance`},t=n.getContext(`webgl2`,e);if(!t)throw Error(`WebGL 2 is unavailable.`);N=new _d({canvas:n,context:t,...e})}catch{R=!1,N=new Yd,N.setQuality(`low`),N.setPrecision(1),N.overdraw=.3,I=N.domElement,I.classList.add(`realm-svg-renderer`),I.setAttribute(`aria-hidden`,`true`),I.setAttribute(`focusable`,`false`),Object.assign(I.style,{position:`absolute`,inset:`0`,width:`100%`,height:`100%`,pointerEvents:`none`,display:`block`}),n.parentNode.insertBefore(I,n),n.style.background=`transparent`}n.dataset.renderer=R?`webgl`:`svg`,N.setPixelRatio(U),N.outputColorSpace=gt,N.toneMapping=4,N.toneMappingExposure=1.08,R&&(N.shadowMap.enabled=!0,N.shadowMap.type=2);let G=new As(Zd.desktopFov,1,.2,Zd.far),ke=new X(-47,1,-39),Ae=new X(15,27,-87),je=new X(151,112,224),Me=new X(290,365,520),Ne=new X(225,540,685);G.position.copy(ke).add(Me),G.lookAt(ke);let Pe=G.position.clone(),K=new Od(G,n);K.target.copy(ke),K.enableDamping=R&&j(),K.dampingFactor=.09,K.screenSpacePanning=!1,K.minPolarAngle=Math.PI*.13,K.maxPolarAngle=Math.PI*.43,K.minDistance=12,K.maxDistance=Zd.maxDistance,K.rotateSpeed=.42,K.panSpeed=.88,K.zoomSpeed=.9,K.mouseButtons={LEFT:z.PAN,MIDDLE:z.DOLLY,RIGHT:z.ROTATE},K.touches={ONE:ne.PAN,TWO:ne.DOLLY_PAN};let Fe=K.target.clone();function Ie(){se=!0,Se=!0,ie&&!ce&&zn()}function Le(){Ce&&!Yt&&(Math.abs(K.target.x-Fe.x)>1e-5||Math.abs(K.target.z-Fe.z)>1e-5)&&gn(),Fe.copy(K.target),Ie()}K.addEventListener(`change`,Le),Oe.add(new vs(`#c9c6b5`,`#11140f`,1.1));let Re=new Ns(Gf.ink,R?2.25:.72);Re.position.set(-140,255,165),Re.castShadow=R,Re.shadow.mapSize.set(C.matches?1024:2048,C.matches?1024:2048),Object.assign(Re.shadow.camera,{left:-255,right:255,top:255,bottom:-255,near:1,far:850}),Re.shadow.camera.updateProjectionMatrix(),Re.shadow.normalBias=.06,Re.shadow.bias=-2e-4,Oe.add(Re);let ze=new Ns(`#bea77b`,R?1.1:.3);ze.position.set(175,190,-245),Oe.add(ze),R||Oe.add(new Ps(`#858a7b`,.52));function Be(e,t={},n=!1){let r=n?new wi({color:e,...t}):new qo({color:e,roughness:.94,flatShading:!0,...t});return we.add(r),r}let q={bone:Be(Gf.bone),light:Be(Gf.ink),stone:Be(`#aaa895`),shade:Be(`#666a5f`),dark:Be(Gf.charcoal),night:Be(Gf.dark),rock:Be(`#35392f`),ground:Be(`#292c25`),paleGround:Be(`#6d7464`),ash:Be(`#4d5145`),pale:Be(`#c8c2ab`),wood:Be(`#3c382f`),woodEdge:Be(`#8a7c69`),red:Be(Gf.red),redDark:Be(`#873d30`),leaf:Be(`#514f46`),blackDog:Be(`#282724`),dogEdge:Be(`#514b43`),face:Be(`#cfc2af`),cloth:Be(`#73695b`),ember:Be(Gf.red,{emissive:Gf.red,emissiveIntensity:.55}),water:Be(`#1d1b18`,{side:2},!0),waterEdge:Be(`#34312b`,{side:2},!0),stream:Be(`#b4a999`,{transparent:!0,opacity:.35,side:2,depthWrite:!1},!0),eyes:Be(Gf.bone,{},!0),void:Be(`#0d0d0c`,{side:2},!0)},Ve=(e,t,n,r=0,i=0,a=0,o)=>{let s=new Ii(t,n);return s.position.set(r,i,a),o&&s.rotation.set(...o),s.castShadow=!0,s.receiveShadow=!0,e.add(s),s},J=(e,t,n,r,i,a=0,o=0,s=0,c)=>Ve(e,new aa(t,n,r),i,a,o,s,c),He=(e,t,n,r,i,a=0,o=0,s=0,c=8,l)=>Ve(e,new sa(t,n,r,R?c:Math.min(c,8)),i,a,o,s,l),Ue=(e,t,n,r=0,i=0,a=0,o)=>{let s=Ve(e,new Oo(t,0),n,r,i,a);return o&&s.scale.set(...o),s};function We(e,t=0){e.updateWorldMatrix(!0,!0);let n=e.matrixWorld.clone().invert(),r=new Map,i=[];e.traverse(e=>{if(!e.isMesh||e.userData.dynamic||e.userData.preserveRenderOrder||Array.isArray(e.material))return;let t=e.geometry.clone();if(t.applyMatrix4(new In().multiplyMatrices(n,e.matrixWorld)),t.index){let e=t.toNonIndexed();t.dispose(),t=e}t.getAttribute(`normal`)||t.computeVertexNormals(),t.getAttribute(`uv`)||t.setAttribute(`uv`,new Q(new Float32Array(t.getAttribute(`position`).count*2),2));for(let e of Object.keys(t.attributes))[`position`,`normal`,`uv`].includes(e)||t.deleteAttribute(e);r.has(e.material)||r.set(e.material,[]),r.get(e.material).push(t),i.push(e)});for(let e of i)e.removeFromParent(),e.geometry.dispose();for(let[n,i]of r){let r=Vd(i,!1);if(i.forEach(e=>e.dispose()),r){let i=Ve(e,r,n);i.renderOrder=t}}}let Ge=new Z;Oe.add(Ge);let Ke=413,qe=()=>(Ke=1664525*Ke+0x3c6ef35f>>>0,Ke/4294967296),Je=e.waterY,Ye=l;function Xe(e,t=[]){let n=new Ba;e.forEach(([e,t],r)=>r?n.lineTo(e,-t):n.moveTo(e,-t)),n.closePath();for(let e of t){let t=new za;e.forEach(([e,n],r)=>r?t.lineTo(e,-n):t.moveTo(e,-n)),t.closePath(),n.holes.push(t)}return n}function Ze(e,t,n,r=!1,i=1,a=.99){let o=[];e.forEach(([s,c],l)=>{let[u,d]=e[(l+1)%e.length],f=[s*i,t,c*i],p=[u*i,t,d*i],m=[s*a,n,c*a],h=[u*a,n,d*a];o.push(...f,...r?m:p,...r?p:m,...p,...r?m:h,...r?h:m)});let s=new fi;return s.setAttribute(`position`,new Q(o,3)),s.computeVertexNormals(),s}function Qe(e,t,n,r,i=[],a=-68.6,o=null){let s=new No(Xe(e,i));s.rotateX(-Math.PI/2);let c=Ve(Ge,s,r,0,t,0);c.renderOrder=-4;let l=Be(`#34312c`,{side:2}),u=[];if(o&&o.y>n&&o.y<t){let r=1-.01*(t-o.y)/(t-n),i=Ve(Ge,Ze(e,t,o.y,!1,1,r),l);i.renderOrder=o.upperOrder;let a=Ve(Ge,Ze(e,o.y,n,!1,r,.99),l);a.renderOrder=o.lowerOrder,u.push(i,a)}else{let r=Ve(Ge,Ze(e,t,n),l);r.renderOrder=-5,u.push(r)}Ee.push(c,...u);for(let e of a===null?[]:i){let n=Ve(Ge,Ze(e,t,a,!0),Be(`#45413b`,{side:0}));n.renderOrder=-8.2,Ee.push(n)}}for(let e of D)Qe(e.outline,e.top,e.bottom,q[e.material],e.holes,e.holeBottom,e.waterline);Qe(w,25,3.4,q.rock),Qe(M,16,3.4,q.paleGround);function $e(e,t,n,r){let i=[],a=[];P.forEach(([t,r,o],s)=>{let c=F(t)+e;if(i.push(t,r+n,o-c,t,r+n,o+c),s<P.length-1){let e=s*2;a.push(e,e+2,e+1,e+1,e+2,e+3)}});let o=new fi;o.setAttribute(`position`,new Q(i,3)),o.setIndex(a),o.computeVertexNormals();let s=Ve(Ge,o,t);s.renderOrder=r,s.castShadow=!1}$e(.9,q.waterEdge,-.04,-7),$e(0,q.water,0,-6);let[et,tt,nt]=P.at(-1),rt=new fi;rt.setAttribute(`position`,new Q([et,tt,nt-3.4,et+4,8,nt-2,et,tt,nt+3.4,et,tt,nt+3.4,et+4,8,nt-2,et+4,8,nt+2],3)),rt.computeVertexNormals();let it=Ve(Ge,rt,q.water);it.name=`acheron-headwater-fall`,it.renderOrder=-3.6,it.castShadow=!1;for(let e of[-1,1])Ue(Ge,6,q.rock,et+4,3,nt+e*6,[1,1.6,1.1]);Ue(Ge,5,q.rock,et+6,9,nt,[1.05,1.1,1.8]);let at=Ve(Oe,new jo(2400,2400),Be(`#171613`,{},!0),0,-104,0,[-Math.PI/2,0,0]);at.renderOrder=-9;let ot=new Z;Ge.add(ot);for(let e=0;e<100;e++){let t=-233+e*4.7,n=e%2?1:-1;if(n>0&&t>-40)continue;let r=Ue(ot,.6+qe()*2,e%3?q.rock:q.shade,t,.3,Ye(t)+n*(16.2+qe()*1.3),[1.6,1.1,1]);r.rotation.y=qe()*Math.PI}function st(e,t=4,n=q.stone,r=!1){let i=new ya(e.map(([e,t,n])=>new X(e,t,n))),a=Math.max(8,Math.ceil(i.getLength()/(r?5:3)));for(let e=0;e<a;e++){let o=i.getPoint(e/a),s=i.getTangent(e/a);J(ot,t,.1,r?1.2:3.4,n,o.x,o.y,o.z,[0,Math.atan2(s.x,s.z),0])}}st([[-130,.68,117],[-128,.68,91],[-110,.68,77]],7.4,q.pale),st([[-76,3.48,35],[-63,3.48,31],[-38,3.48,28]],8,q.pale),st([[-38,3.48,18],[-10,3.48,5],[24,3.48,-3]],9,q.pale),st([[10,3.48,-17],[-30,3.48,-23],[-92,3.48,-48]],5.2,q.stone,!0),st([[-105,3.48,-62],[-116,3.48,-80],[-127,16.1,-101]],5,q.stone,!0),st([[24,3.48,-32],[21,3.48,-48],[20,3.48,-60]],8.5,q.stone),st([[47,3.48,-10],[68,3.48,0],[E.tartarus.x-E.tartarus.radius-3,3.48,E.tartarus.z]],5.8,q.shade,!0);for(let[e,t,n]of[[[-116,3.4,-80],[-127,16,-101],8]]){let r=new X(...e),i=new X(...t),a=i.clone().sub(r),o=Math.ceil(Math.hypot(a.x,a.z)/1.8);for(let e=0;e<o;e++){let t=r.clone().lerp(i,(e+.5)/o),s=t.y-3.4;J(ot,n,Math.max(.15,s),2,q.rock,t.x,3.4+s/2,t.z,[0,Math.atan2(a.x,a.z),0])}}st([[67,3.48,29],[56,3.48,14],[41,3.48,0]],6.2,q.stone),Rf({world:Ge,roads:ot,mesh:Ve,box:J,stone:Ue,mat:Be,M:q,occluders:Ee,motionRoots:Te,animations:W});for(let e=0;e<14;e++){let t=-27+e*4.1,n=16-e*1.45;for(let r of[-1,1])J(ot,1.4,.38,1.4,q.shade,t,3.6,n+r*7),He(ot,.33,.48,3.8+e%3*.25,q.stone,t,5.6,n+r*7,6),J(ot,1.1,.22,1.1,q.pale,t,7.61+e%3*.25,n+r*7)}for(let e=0;e<24;e++){let t=-192+qe()*112,n=-5-qe()*87,r=qe()*Math.PI;J(ot,1.1+qe()*1.5,.5+qe()*1.4,.55,e%4?q.shade:q.stone,t,3.8,n,[0,r,(qe()-.5)*.22])}We(ot),Ee.push(ot);let ct=new Map;function lt(e,t){let n=E[e],r=new Z,i=new Z,a=new Z;r.name=`underworld-`+e,r.position.set(n.x,n.y,n.z),r.scale.setScalar(n.scale),Ge.add(r),r.add(i,a),t(i,a),We(i),Ee.push(i),a.children.length&&Te.push(a),ct.set(e,{...n,group:r,statics:i,moving:a});let o=n.radius/n.scale,s=Math.max(3,(n.height-n.y)/n.scale),c=Ve(r,new sa(o,o,s,12),Be(`#ffffff`,{transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1},!0),0,s/2-.2,0);c.userData.id=e,De.push(c)}function ut(e,t,n,r=3,i=0){for(let a=0;a<r;a++)J(e,t-a*.32,.22,n-a*.32,a?q.bone:q.shade,0,i+a*.22+.11,0);return i+r*.22}function dt(e,t,n,r,i,a=.32){He(e,a*.79,a,i-.25,q.bone,t,r+(i-.25)/2,n,10),He(e,a*1.25,a*.8,.15,q.light,t,r+i-.18,n,8),J(e,a*2.8,.14,a*2.8,q.light,t,r+i-.035,n)}function ft(e,t,n,r,i,a){He(e,.12,.19,1.1,q.shade,n,r+.55,i,6),He(e,.3,.14,.2,q.dark,n,r+1.13,i,6);let o=He(t,.01,.2,.72,q.ember,n,r+1.57,i,5);W.push(e=>{o.scale.y=.86+Math.sin(e*5.2+a)*.15,o.rotation.z=Math.sin(e*2.8+a)*.09})}function pt(e,t,n,r=1,i=0){He(e,.12*r,.22*r,2.1*r,q.shade,t,i+1.05*r,n,5),Ue(e,1,q.pale,t,i+3.3*r,n,[.72*r,2.2*r,.68*r]),Ue(e,.72,q.stone,t+.15,i+4.5*r,n,[.75*r,1.5*r,.7*r])}lt(`threshold`,(e,t)=>{for(let t of[-1,1])Ue(e,2.4,q.stone,t*3.1,2.45,-1.2,[.85,1.6,1.15]),Ue(e,1.6,q.shade,t*4.25,1.3,-.35,[1,1.15,1.1]),pt(e,t*4.5,3,t<0?.75:.6);Ue(e,2.9,q.pale,0,5.35,-1.4,[1.6,.7,.9]),J(e,3.5,4.8,.15,q.void,0,2.4,-1.75);for(let t=0;t<5;t++)J(e,3.3,.14,.65,t%2?q.stone:q.pale,0,.08+t*.09,2.6-t*.65);ft(e,t,-2.35,.1,1.1,.4),ft(e,t,2.35,.1,1.1,2.1)}),lt(`acheron`,e=>{for(let[t,n,r,i]of[[-13,16,-1,1.9],[11,-16,1,4.7]]){for(let a=0;a<15;a++)J(e,5.6,.2,.72,a%3?q.wood:q.woodEdge,t,i,n+r*a*.68);for(let a of[-1,1])for(let o of[0,3,6,9])He(e,.17,.24,i+3,q.wood,t+a*2.9,(i-3)/2,n+r*o,6);for(let a of[-1,1])J(e,.18,.2,10.4,q.woodEdge,t+a*2.9,i+.85,n+r*4.5);J(e,7.2,.45,4,q.stone,t,i+.02,n-r*1.3);for(let a=0;a<6;a++)J(e,5.2,.18,.6,q.wood,t,i-.16-a*.35,n+r*(10.1+a*.52))}for(let t=0;t<9;t++)dt(e,-32+t*3.2,21,1.9,5.6,.38),J(e,3.25,.38,2.1,q.shade,-32+t*3.2,7.7,21);J(e,29,.25,5.6,q.rock,-19.3,1.72,21)});let mt=new Z;mt.name=`acheron-charon-crossing`,mt.userData.motionKind=`ferry`,Oe.add(mt),Te.push(mt);let ht=new Ba;ht.moveTo(0,-2.75),ht.lineTo(-.8,-1.75),ht.lineTo(-.85,1.7),ht.lineTo(0,2.7),ht.lineTo(.85,1.7),ht.lineTo(.8,-1.75),ht.closePath();let _t=new To(ht,{depth:.38,bevelEnabled:!1});_t.rotateX(-Math.PI/2),Ve(mt,_t,q.wood),J(mt,1.25,.12,3.5,q.dark,0,.43,0);for(let e of[-1.2,.75])J(mt,1.5,.12,.23,q.woodEdge,0,.55,e);for(let e of[-1,1])J(mt,.12,.18,3.5,q.woodEdge,e*.8,.47,0);He(mt,.29,.42,1.05,q.cloth,0,1.12,.72,7);for(let e of[-1,1])J(mt,.17,.48,.2,q.face,e*.19,.66,.76);Ue(mt,.32,q.face,0,1.86,.75,[.9,1.12,.9]),He(mt,.26,.02,.48,q.pale,0,1.57,1.02,5,[.15,0,0]),He(mt,.26,.36,.17,q.dark,0,2.16,.72,8),J(mt,.52,.08,.2,q.shade,0,2.1,1);for(let e of[-1,1])He(mt,.09,.11,.65,q.face,e*.38,1.43,.95,5,[.5,0,-e*.8]);We(mt);let vt=new Z;vt.position.set(.76,1.35,.85),mt.add(vt),J(vt,.09,.09,3.5,q.woodEdge,.08,-.25,.5,[.18,-.6,-.15]),J(vt,.31,.08,.65,q.stone,.94,-.48,1.77,[.18,-.6,-.15]),We(vt);let yt=new X(-101,Je+.14,Ye(-101)+8.5),bt=new X(-77,Je+.14,Ye(-77)-8.5),xt=Math.atan2(bt.x-yt.x,bt.z-yt.z);W.push(e=>{let t=(e+10)*Math.PI*2/44,n=.5-Math.cos(t)*.5;mt.position.lerpVectors(yt,bt,n),mt.position.y+=Math.sin(e*1.15)*.055,mt.rotation.set(Math.sin(e*.8)*.02,xt,Math.sin(e*.93)*.035),vt.rotation.y=Math.sin(e*1.7)*.35,vt.rotation.x=Math.sin(e*1.7+.4)*.15});let St=Be(`#d2c5b2`,{transparent:!0,opacity:.79,side:2}),Ct=Be(`#a89b88`,{transparent:!0,opacity:.6,side:2}),wt=[];for(let e=0;e<12;e++){let t=new Z;t.name=`acheron-shade-`+(e+1),t.userData.motionRadius=.75,Oe.add(t),Te.push(t),He(t,.28,.52,1.25,St,0,.82,0,6),Ue(t,.38,St,0,1.65,0,[.9,1.2,.85]);let n=Ve(t,new oa(.15,6),q.void,0,1.64,.31);n.scale.y=1.3,He(t,.3,0,.7,Ct,0,.05,-.15,5,[.28,0,0]),We(t),t.scale.setScalar(.78+e%4*.085),wt.push({shade:t,x:-137+e*9.4,lane:(e%3-1)*5.1,phase:e*1.63})}W.push(e=>{for(let t of wt){let n=-145+(t.x+145+e*(.25+t.phase%.12))%126;t.shade.position.set(n,Je+.25+Math.sin(e*1.4+t.phase)*.14,Ye(n)+t.lane+Math.sin(e*.3+t.phase)*.28),t.shade.rotation.set(0,.55+Math.sin(e*.32+t.phase)*.25,Math.sin(e*.7+t.phase)*.04)}});let Tt=[];for(let e=0;e<27;e++){let t=new Z;t.name=`acheron-current-`+e,t.userData.motionRadius=.8,Oe.add(t),Te.push(t);let n=J(t,8.8+e%3*3,.01,.13,q.stream);n.castShadow=!1,n.renderOrder=-6,Tt.push({root:t,stripe:n,offset:e*(k.maxX-k.minX)/27,lane:e%2?.54:-.54})}W.push(e=>Tt.forEach(({root:t,stripe:n,offset:r,lane:i})=>{let a=k.maxX-k.minX,o=(r+e*1.72)%a,s=k.maxX-o;t.position.set(s,b(s)+.06,Ye(s)+i*F(s)),t.rotation.y=-Math.atan(Math.cos(s*.018)*.216),n.scale.x=Math.max(.015,Math.min(1,o/12,(a-o)/12,F(s)/15.3))})),lt(`cerberus-gate`,(e,t)=>{let n=ut(e,10.1,5.3,3);for(let t of[-1,1]){for(let n=0;n<5;n++){let r=t*(6.2+n*1.8);dt(e,r,-2.1,.2,4.2,.31),J(e,1.85,.36,2.6,q.stone,r,4.55,-2.1),J(e,1.85,.23,3.5,q.rock,r,.12,-2.1)}J(e,1.8,6.3,3.1,q.rock,t*14.3,3.15,-2.1),J(e,2.2,.3,3.5,q.bone,t*14.3,6.45,-2.1)}for(let t of[-3.5,3.5])for(let r of[-1.5,1.2])dt(e,t,r,n,4.65,.48);J(e,8.4,.65,3.8,q.bone,0,n+4.8,-.15),J(e,8.8,.19,4.1,q.light,0,n+5.22,-.15);for(let t=-3.6;t<=3.6;t+=.8)J(e,.15,.39,.08,q.shade,t,n+4.83,1.8);for(let r of[-1,1])J(e,2.4,2.4,1.25,q.dark,r*5.2,1.4,-.7),J(e,2.65,.2,1.5,q.stone,r*5.2,2.69,-.7),J(e,.34,4,2.7,q.wood,r*2.55,n+2,-1.7,[0,r*.38,0]),J(e,.08,3.5,.14,q.redDark,r*2.74,n+2,-.4),ft(e,t,r*4.2,n,2.2,r*1.9);let r=new Z;r.position.set(.35,n+.1,3.15),t.add(r),r.name=`three-headed-cerberus`;let i=Ue(r,1,q.blackDog,0,1.35,-.4,[1.55,.85,1.05]);Ue(r,.9,q.dogEdge,0,1.24,-1.1,[1.25,.83,1]);for(let e of[-1,1])for(let t of[-1.1,.3])J(r,.39,1.05,.45,q.blackDog,e,.67,t,[.05,0,e*.08]),Ue(r,.33,q.dogEdge,e,.22,t+.22,[.95,.55,1.5]);let a=[];for(let e of[-1,0,1]){let t=new Z;r.add(t),t.position.set(e*.95,1.95+(e?0:.28),.7-Math.abs(e)*.15),t.rotation.y=e*.24,He(t,.39,.5,.85,q.blackDog,0,-.3,-.15,6,[.35,0,0]),Ue(t,.6,q.blackDog,0,.23,.11,[.83,1,1.12]),J(t,.57,.36,.65,q.dogEdge,0,.01,.7),J(t,.44,.14,.08,q.night,0,.12,1.04),J(t,.46,.055,.47,q.night,0,-.14,.72);for(let e of[-.34,.34])He(t,.015,.22,.56,q.blackDog,e,.85,-.05,4,[.05,0,-e*.5]),Ve(t,new oa(.065,5),q.eyes,e*.8,.37,.61);We(t),a.push({head:t,side:e})}let o=new Z;o.position.set(.2,1.45,-1.3),r.add(o);let s=new ya([new X(0,0,0),new X(.8,.4,-.8),new X(1.35,1.3,-.6),new X(1.05,1.8,0),new X(.65,1.55,.25)]);Ve(o,new Io(s,12,.12,4,!1),q.dogEdge),Ue(o,.21,q.blackDog,.65,1.55,.3,[1.25,.7,1]),We(o),W.push(e=>{i.scale.y=.85+Math.sin(e*1.7)*.026,a.forEach(({head:t,side:n})=>{t.rotation.y=n*.24+Math.sin(e*.51+n*1.8)*.11,t.rotation.x=Math.sin(e*.72+n*2)*.045}),o.rotation.z=Math.sin(e*.62)*.075})}),lt(`judgement`,(e,t)=>{let n=ut(e,11.8,7.3,3);for(let t of[-1,1]){for(let n=0;n<5;n++)dt(e,t*8.6,-5.7+n*2.2,0,4.6,.28),J(e,.9,.4,2.3,q.bone,t*8.6,4.8,-5.7+n*2.2);for(let n=0;n<3;n++)J(e,2.3,.25+n*.23,8.4,q.shade,t*(6.2+n*.7),(.25+n*.23)/2,-.6)}for(let t=-3;t<=3;t++)dt(e,t*2.4,-6.8,0,4.6,.28),J(e,2.45,.4,.9,q.bone,t*2.4,4.8,-6.8);for(let t of[-5,-2.5,2.5,5])dt(e,t,-2.65,n,4.05,.29);J(e,11.1,.4,.72,q.bone,0,n+4.16,-2.65),J(e,11.3,.14,.9,q.light,0,n+4.43,-2.65);for(let[t,r]of[-3.6,0,3.6].entries()){let i=t===1?.33:0;J(e,2.35,.32+i,2.7,q.stone,r,n+(.32+i)/2,-.25),J(e,1.7,.24,1.6,q.shade,r,n+.82+i,-.45),J(e,1.7,2.6,.28,q.dark,r,n+1.7+i,-1.18);for(let t of[-1,1])J(e,.18,1.38,1.55,q.stone,r+t*.86,n+1.05+i,-.45),J(e,.27,.16,1.75,q.bone,r+t*.86,n+1.75+i,-.45);He(e,.39,.72,1.55,t===1?q.bone:q.stone,r,n+1.58+i,-.33,7),J(e,1.05,.35,.98,q.bone,r,n+.75+i,.22),Ue(e,.33,q.face,r,n+2.55+i,-.22,[.9,1.15,.92]),He(e,.22,.02,.5,q.pale,r,n+2.26+i,.02,5,[.15,0,0]),He(e,.34,.34,.065,q.shade,r,n+2.74+i,-.2,10),t===1?(He(e,.045,.05,2.7,q.woodEdge,r+.72,n+1.65+i,.6,5),Ue(e,.14,q.bone,r+.72,n+3.06+i,.6)):t===0?(He(e,.1,.1,.9,q.light,r,n+1.25+i,.55,6,[0,0,Math.PI/2]),J(e,.6,.1,.55,q.pale,r,n+1.25+i,.55,[.15,0,0])):J(e,.7,.1,.6,q.dark,r,n+1.27+i,.59,[-.2,0,0])}ft(e,t,-5.2,n,2.65,1.3),ft(e,t,5.2,n,2.65,3.6);for(let t of[-2.3,0,2.3])J(e,.55,.07,1.1,q.pale,t,.08,4.2)});for(let e of[`asphodel`,`persephone-garden`,`styx`,`cocytus`,`unburied-shore`])lt(e,()=>{});lt(`palace`,()=>{});for(let e of[`tartarus`,`titan-prison`,`phlegethon`,`punishments`,`sisyphus-slope`,`tantalus-pool`,`elysium`,`isles-blessed`])lt(e,()=>{});for(let e of Object.keys(a))lt(e,()=>{});for(let e of Object.keys(h))lt(e,()=>{});let Et=new Z;Ge.add(Et);for(let[e,t,n]of[[-179,-60,3.4],[91,-157,3.4]])for(let r=0;r<7;r++)dt(Et,e+r*3.7,t,n,5.1+r%2*1.1,.5),r%3&&J(Et,3.8,.5,1.7,q.shade,e+r*3.7+1.8,n+6.4,t);We(Et),Ee.push(Et);let Dt=Cf({parent:Ge,webgl:R});Ee.push(...Dt.occluders);let Ot=Tf({parent:Ge,webgl:R}),kt=Ef({parent:Ge,webgl:R}),At=Of({parent:Ge,webgl:R}),jt=kf({parent:Ge,webgl:R}),Mt=Af({parent:Ge,webgl:R}),Nt=jf({parent:Ge,webgl:R}),Pt=Mf({parent:Ge,webgl:R}),Ft=Nf({parent:Ge,webgl:R}),It=Pf({parent:Ge,webgl:R}),Lt=[Ot,kt,At,jt,Mt,Nt,Pt,Ft,It];for(let e of Lt)Te.push(...e.motionRoots),Ee.push(...e.occluders),W.push(t=>e.update(t));let Rt=Hf({parent:Ge,webgl:R});Ee.push(...Rt.occluders);let zt=wf({parent:Ge,webgl:R});Te.push(...zt.motionRoots),Ee.push(...zt.occluders),W.push(e=>zt.update(e));for(let e of s){let t=f[e.id],n=Ve(Ge,new sa(5.5,5.5,10,8),Be(`#ffffff`,{transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1},!0),t.position[0],t.position[1]+5,t.position[2]);n.userData.id=`myth:`+e.id,De.push(n)}let Bt=Sf({parent:Ge,webgl:R,districts:i,routes:u,total:4800});Te.push(...Bt.motionRoots),W.push(e=>Bt.update(e));let Vt=Be(Gf.red,{transparent:!0,opacity:.6,depthWrite:!1,side:2},!0),Ht=Be(Gf.bone,{transparent:!0,opacity:.38,depthWrite:!1,side:2},!0),Ut=Ve(Oe,new Mo(.993,1,64),Vt,0,.7,0,[-Math.PI/2,0,0]),Wt=Ve(Oe,new Mo(.995,1,56),Ht,0,.69,0,[-Math.PI/2,0,0]);Ut.visible=Wt.visible=!1,Ut.castShadow=Wt.castShadow=!1,R||(L=Xd({scene:Oe,camera:G,canvas:n,roots:Te,occluders:Ee}));function Gt(e,t){let n=E[t];if(e.visible=!!n,!n)return;let r=t===`acheron`?Je+.08:t===`tartarus`?3.55:n.y+.16;e.renderOrder=t===`titan-prison`?-8.05:0,e.position.set(n.x,r,n.z),e.scale.setScalar(n.radius)}function Kt(e){pe=E[e]?e:null,Gt(Ut,pe),Wt.visible=!!E[he]&&he!==pe,Ie()}let qt=new X;function Jt(){if(!m||re)return;G.updateMatrixWorld();let e=Object.entries(E).map(([e,t])=>{qt.set(t.x,t.height,t.z).project(G);let n=!Kf.has(e)||me===e||ye!==`overview`&&G.position.distanceTo(K.target)<340;return{id:e,x:(qt.x*.5+.5)*B,y:(-qt.y*.5+.5)*V,visible:n&&ye!==`myth`&&(!me||e===me)&&qt.z>-1&&qt.z<1&&Math.abs(qt.x)<1.02&&Math.abs(qt.y)<1.02}});if(!me){let t=[],n=[[0,0]],r=O.matches,i=r?46:146,a=r?46:43;for(let e of[24,46,68])for(let[t,r]of[[0,-1],[1,0],[-1,0],[0,1],[1,-1],[-1,-1],[1,1],[-1,1]])n.push([t*e,r*e]);for(let r of e)if(r.visible){for(let[e,o]of n){let n=r.x+e,s=r.y+o;if(!(n<24||n>B-24||s<24||s>V-24||t.some(e=>Math.abs(n-e.x)<i&&Math.abs(s-e.y)<a))){r.x=n,r.y=s;break}}t.push(r)}}let t=ye!==`myth`&&ye!==`overview`&&G.position.distanceTo(K.target)<270;for(let n of s){let r=f[n.id].position;qt.set(r[0],r[1]+(n.id===`plouton`?13:9),r[2]).project(G),e.push({id:`myth:`+n.id,x:(qt.x*.5+.5)*B,y:(-qt.y*.5+.5)*V,visible:t&&(!me||n.regionId===me)&&qt.z>-1&&qt.z<1&&Math.abs(qt.x)<.94&&Math.abs(qt.y)<.94})}m(e)}let Yt=null,Xt=-1/0,Zt=new X(.64,.69,1).normalize();function Qt(e=!1){!x||!e&&performance.now()-Xt<85||(Xt=performance.now(),Se=!1,x({focused:me,view:ye,regionViewIndex:xe,mythId:be?.id||null,shotIndex:be?.shotIndex??null,mode:ve,distance:Math.round(G.position.distanceTo(K.target)*10)/10,target:{x:K.target.x,y:K.target.y,z:K.target.z},heading:K.getAzimuthalAngle(),elevation:K.getPolarAngle(),bounds:T}))}function $t(){let e=je.clone();return C.matches&&e.set(108,112,220),Ae.clone().add(e)}function en(){return Pe.clone()}function tn(e,t,r=!0){n.setAttribute(`aria-busy`,`true`),r&&ie&&j()&&ae?Yt={...af({fromPosition:G.position,fromTarget:K.target,position:e,target:t}),elapsed:0,lastFrame:null}:(Yt=null,K.target.copy(t),G.position.copy(e),K.update(),G.updateMatrixWorld(),Jt(),Qt(!0)),Ie()}function nn(){Yt=null,K.target.copy(ke),G.position.copy(en()),G.zoom=1}function rn(){Yt=null,K.target.copy(Ae),G.position.copy($t()),G.zoom=1}function an(e){let t=E[e],n=new X(t.x,e===`tartarus`?-10:t.y+Math.min(15,t.scale*2),t.z),r=Math.tan(dn.degToRad(G.fov/2)),i=Math.max(.35,B/V),a=t.span*(i<.85?.8:1),o=dn.clamp(Math.max(a/(2*r*i),a*.72/(2*r))*1.06,K.minDistance,K.maxDistance);return{target:n,position:n.clone().addScaledVector(Zt,o)}}function on(e){if(!E[e]){mn();return}if(ee(e))return un(e,0);be=null,xe=null,G.clearViewOffset(),me=e,ye=`region`,Kt(e);let t=an(e);tn(t.position,t.target),y?.(e)}function sn(e,t){zt.root.updateWorldMatrix(!0,!0);let n=e===`plouton`?t===0?[`Hades-Plouton`,`Persephone-enthroned`]:t===1?[`Hades-Plouton`]:[`Persephone-enthroned`]:e===`persephone`?[`Persephone-returning`]:e===`orpheus`?[`Orpheus`,`Eurydice`]:e===`sisyphus`?[`Sisyphus`,`sisyphus-boulder`]:e===`tantalus`?[`Tantalus`]:[`myth-ixion-wheel`],r=new Pr;for(let e of n){let t=zt.root.getObjectByName(e);t&&r.union(new Pr().setFromObject(t,!0))}if(r.isEmpty())return null;if(e===`persephone`)r.set(new X(86.6,3.6,-118.1),new X(94.2,9,-109.1));else if(e===`orpheus`)r.set(new X(-145.1,3.8,-79),new X(-118.8,6.8,-76.7));else if(e===`sisyphus`)r.set(new X(91.4,3.8,-55.1),new X(109.9,13.8,-50.9));else if(e===`tantalus`){let e=new X(155,t===1?5.6:7,-52),n=t===1?new X(5.5,5,5):new X(10.5,8.5,7);r.setFromCenterAndSize(e,n)}return r.expandByScalar(.35)}function cn(e,t,n=!1){let r=e.getCenter(new X),i=new tc().setFromVector3(t);i.phi=dn.clamp(i.phi,K.minPolarAngle,K.maxPolarAngle);let a=new X().setFromSpherical(i).normalize(),o=new X(0,1,0).cross(a).normalize(),s=a.clone().cross(o).normalize(),c=n?Math.min(190,V*.34):Math.min(140,V*.175),l=V*(n?.5:.48),u=Math.max(.45,(B-48)/B),d=(l-c)/V,f=Math.tan(dn.degToRad(G.fov/2)),p=B/V,m=14;for(let t=0;t<8;t++){let n=new X(t&1?e.max.x:e.min.x,t&2?e.max.y:e.min.y,t&4?e.max.z:e.min.z).sub(r);m=Math.max(m,n.dot(a)+Math.abs(n.dot(o))/(f*p*u),n.dot(a)+Math.abs(n.dot(s))/(f*d))}return G.setViewOffset(B,V,0,V/2-(c+l)/2,B,V),{target:r,position:r.clone().addScaledVector(a,m*1.045)}}function ln(e,t){let n=v(e,t);if(!n)return null;let r=new X(...n.camera.target),i=new X(...n.camera.position);if(B/V<.85&&n.bounds){let t=new Pr(new X(...n.bounds[0]),new X(...n.bounds[1])),a=i.clone().sub(r);return n.portraitOffset?a.set(...n.portraitOffset):e===`cocytus`&&a.set(0,1.05,1),cn(t,a,!0)}return G.clearViewOffset(),{target:r,position:i}}function un(e,t=0){if(!E[e]||!v(e,t))return!1;let n=v(e,t);n?.mythId&&zt.seek(n.mythId,n.mythShot||0);let r=ln(e,t);return r?(be=null,xe=t,me=e,ye=`region`,Kt(e),Wt.visible=!1,tn(r.position,r.target),y?.(e,t),!0):!1}function fn(e,t){let n=te(e)?.shots[t];if(!n?.camera)return null;let r=new X(...n.camera.target),i=new X(...n.camera.position).clone().sub(r),a=B/V;if(a<.85){let n=sn(e,t);if(e===`persephone`&&i.set(t===1?-.2:t===2?-.08:.1,.55,1),e===`orpheus`&&i.set(.2,.55,1),e===`sisyphus`&&i.set(t===1?.3:.18,.37,1),n)return cn(n,i)}return G.clearViewOffset(),a<1.35&&(r.y-=i.length()*.045),{target:r,position:r.clone().add(i)}}function pn(e,t=0){if(!Number.isInteger(t)||t<0||!te(e)?.shots[t])return!1;zt.seek?.(e,t);let n=fn(e,t);return n?(be={id:e,shotIndex:t},xe=null,me=null,ye=`myth`,Kt(null),Wt.visible=!1,tn(n.position,n.target),y?.(null),!0):!1}function mn(){be=null,xe=null,G.clearViewOffset(),me=null,ye=`overview`,tn(en(),ke),y?.(null)}function hn(e){if(!Number.isFinite(Number(e))||!Number(e))return;Yt=null;let t=G.position.clone().sub(K.target),n=dn.clamp(t.length()*(e>0?.8:1.25),K.minDistance,K.maxDistance);G.position.copy(K.target).add(t.setLength(n)),K.update(),Jt(),Qt(!0),Ie()}function gn(){(me!==null||ye!==`free`)&&(be=null,xe=null,G.clearViewOffset(),me=null,ye=`free`,y?.(null),Jt(),Qt(!0))}function _n(e=0,t=0){if(!Number.isFinite(e)||!Number.isFinite(t)||!e&&!t)return;Yt=null,gn();let n=G.position.distanceTo(K.target),r=Math.max(1.25,n*.055),i=new X().setFromMatrixColumn(G.matrix,0);i.y=0,i.normalize();let a=new X().crossVectors(i,G.up).normalize();a.y=0,a.normalize();let o=i.multiplyScalar(e*r).addScaledVector(a,t*r);K.target.add(o),G.position.add(o),K.update(),Ie()}function vn(e){ve=e===`orbit`?`orbit`:`pan`,K.mouseButtons.LEFT=ve===`orbit`?z.ROTATE:z.PAN,K.mouseButtons.RIGHT=ve===`orbit`?z.PAN:z.ROTATE,K.touches.ONE=ve===`orbit`?ne.ROTATE:ne.PAN,n.dataset.navigation=ve,Qt(!0)}function yn(){Yt=null,Ce=!0,Fe.copy(K.target)}function bn(){Ce=!1}K.addEventListener(`start`,yn),K.addEventListener(`end`,bn);function xn(){if(re)return;let e=n.getBoundingClientRect();B=Math.max(1,e.width),V=Math.max(1,e.height);let t=C.matches?`mobile`:`desktop`,r=ge===null;G.aspect=B/V;let i=Qd(G.aspect),a=i!==G.fov;G.fov=i;let o=$d({bounds:T,target:ke,offset:C.matches?Ne:Me,aspect:G.aspect,fov:G.fov});if(Pe.copy(o.position),K.maxDistance=o.maxDistance,G.far=o.far,ye===`myth`&&be){let e=fn(be.id,be.shotIndex);e&&tn(e.position,e.target,!1)}else if(me&&xe!==null){let e=ln(me,xe);e&&tn(e.position,e.target,!1)}else if(me){let e=an(me);tn(e.position,e.target,!1)}else ye===`overview`?nn():(r||t!==ge||a)&&ye===`arrival`&&rn();ge=t,G.updateProjectionMatrix(),K.update(),N.setSize(B,V,!1),L?.setSize(B,V),I&&(I.style.width=B+`px`,I.style.height=V+`px`),Jt(),Qt(!0),Ie()}let Sn=new ResizeObserver(xn);Sn.observe(n),xn();let Cn=new Qs,wn=new Y,Tn=new Set,En=null,Dn=!1;function On(e){let t=n.getBoundingClientRect();return wn.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),Cn.setFromCamera(wn,G),Wf(Cn.intersectObjects(De,!1),me)}function kn(e){he!==e&&(he=e,Gt(Wt,e),Wt.visible=!!E[e]&&e!==pe,n.style.cursor=e?`pointer`:Dn?`grabbing`:`grab`,o?.(e),Ie())}function An(e){Tn.add(e.pointerId),e.button!==0||Tn.size>1?(En=null,Dn=!0):(En={x:e.clientX,y:e.clientY,id:e.pointerId},Dn=!1)}function jn(e){En&&Math.hypot(e.clientX-En.x,e.clientY-En.y)>=7&&(Dn=!0,kn(null),n.style.cursor=`grabbing`),!Dn&&e.pointerType!==`touch`&&kn(On(e))}function Mn(e){let t=En&&En.id===e.pointerId&&!Dn&&Tn.size===1&&Math.hypot(e.clientX-En.x,e.clientY-En.y)<7;if(Tn.delete(e.pointerId),t){let t=On(e);t&&(Kt(t),r?.(t))}En=null,Tn.size||(Dn=!1),n.style.cursor=he?`pointer`:`grab`}function Nn(e){Tn.delete(e.pointerId),En=null,Dn=!1}function Pn(){Dn||kn(null)}let Fn={pointerdown:An,pointermove:jn,pointerup:Mn,pointercancel:Nn,pointerleave:Pn};Object.entries(Fn).forEach(([e,t])=>n.addEventListener(e,t)),n.style.touchAction=`none`,n.style.cursor=`grab`;function Ln(){return{renderer:R?`webgl`:`svg`,webgl:R,revision:`187`,regions:t.length,detailedRegions:t.filter(e=>e.status===`ready`).length,souls:Bt.getInfo().total+12,population:Bt.getInfo(),architecture:Dt.getInfo(),myths:zt.getInfo(),shadesLandscape:Ot.getInfo(),shadesWaters:kt.getInfo(),depths:At.getInfo(),blessed:jt.getInfo(),punishmentLandscapes:Mt.getInfo(),memory:Nt.getInfo(),boundaries:Pt.getInfo(),regionalDetails:Rt.getInfo(),royalExpansion:Ft.getInfo(),storyExpansion:It.getInfo(),worldWidth:c.width,worldDepth:c.depth,humanHeight:c.ordinarySoulHeight,tartarusDepth:c.tartarusDepth,focused:me,view:ye,regionViewIndex:xe,mythId:be?.id||null,shotIndex:be?.shotIndex??null,navigationMode:ve,cameraDistance:Math.round(G.position.distanceTo(K.target)),motion:j(),reducedMotion:S.matches,staticPose:!j(),renderMilliseconds:Math.round(_e),triangles:R?N.info.render.triangles:N.info.render.faces,vectorMotion:L?.getInfo()}}function Rn(e){if(H=0,re||oe||document.hidden)return;if(ce=!0,Yt){Yt.lastFrame!==null&&(Yt.elapsed+=Math.min(150,Math.max(0,e-Yt.lastFrame))),Yt.lastFrame=e;let t=Math.min(1,Yt.elapsed/Yt.duration);of(Yt,t,G.position,K.target),se=!0,Se=!0,t===1&&(Yt=null)}Yt||K.update();let t=dn.clamp(K.target.x,T.minX,T.maxX),r=dn.clamp(K.target.z,T.minZ,T.maxZ);G.position.x+=t-K.target.x,G.position.z+=r-K.target.z,K.target.x=t,K.target.z=r,G.lookAt(K.target);let i=j(),a=se||!ae;if(!R&&(a&&e-le<80||!a&&i&&e-ue<1e3/15)){ce=!1,H=requestAnimationFrame(Rn);return}if(!a&&!i){ce=!1,de=null;return}i&&de!==null&&(fe+=Math.min(.15,Math.max(0,(e-de)/1e3))),de=i?e:null,W.forEach(e=>e(fe));let o=performance.now();try{if(R){let e=tf(G.position.distanceTo(K.target),ye===`overview`||ye===`free`?{bounds:T,position:G.position,target:K.target}:void 0);Oe.fog.near=e.near,Oe.fog.far=e.far,N.render(Oe,G)}else{if(a){let t=Te.map(e=>e.visible);Te.forEach(e=>{e.visible=!1});try{N.render(Oe,G)}finally{Te.forEach((e,n)=>{e.visible=t[n]})}le=e}L.render()}}catch(e){ce=!1,oe=!0,p?.(e);return}_e=performance.now()-o,ue=e,se=!1,Yt||n.setAttribute(`aria-busy`,`false`),(a||!ae)&&Jt(),Se&&Qt(),ae||(ae=!0,d?.(Ln())),ce=!1,(i||se||Yt)&&(H=requestAnimationFrame(Rn))}function zn(){re||oe||document.hidden||H||(H=requestAnimationFrame(Rn))}function Bn(e){oe=!!e,de=null,Yt&&(Yt.lastFrame=null),oe&&H?(cancelAnimationFrame(H),H=0):zn()}function Vn(){let e=j();!e&&Yt&&(K.target.copy(Yt.target),G.position.copy(Yt.position),Yt=null),K.enableDamping=R&&e,de=null,n.dataset.motion=e?`playing`:`paused`,_?.(e),Ie()}function Hn(e){A=typeof e==`boolean`?e:null,Vn()}function Un(){de=null,Yt&&(Yt.lastFrame=null),document.hidden?(H&&cancelAnimationFrame(H),H=0):zn()}function Wn(e){e.preventDefault(),Bn(!0),p?.(Error(`The graphics context was interrupted. The codex and destinations remain available.`))}S.addEventListener(`change`,Vn),document.addEventListener(`visibilitychange`,Un),R&&n.addEventListener(`webglcontextlost`,Wn),ie=!0,Vn(),zn();function Gn(){if(re)return;re=!0,H&&cancelAnimationFrame(H),K.removeEventListener(`change`,Le),K.removeEventListener(`start`,yn),K.removeEventListener(`end`,bn),K.dispose(),Sn.disconnect(),S.removeEventListener(`change`,Vn),document.removeEventListener(`visibilitychange`,Un),n.removeEventListener(`webglcontextlost`,Wn),Object.entries(Fn).forEach(([e,t])=>n.removeEventListener(e,t)),L?.destroy(),Bt.dispose(),zt.dispose(),Lt.forEach(e=>e.dispose()),Rt.dispose();let e=new Set,t=new Set;Oe.traverse(n=>{n.geometry&&!e.has(n.geometry)&&(n.geometry.dispose(),e.add(n.geometry));for(let e of Array.isArray(n.material)?n.material:n.material?[n.material]:[])t.has(e)||(e.dispose(),t.add(e))}),we.forEach(e=>{t.has(e)||e.dispose()}),N.dispose?.(),I?.remove(),delete n.dataset.renderer,delete n.dataset.motion,delete n.dataset.navigation}return{select:Kt,focus:on,focusMyth:pn,focusRegionView:un,resetCamera:mn,zoom:hn,pan:_n,setNavigationMode:vn,setMotion:Hn,setPaused:Bn,destroy:Gn,getInfo:Ln}}export{qf as createUnderworldScene};