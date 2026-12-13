/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Fa=0,vi=1,Oa=2;var Me=1,qa=2,Bt=3,H9=0,qP=1,xP=2,Ue=0,zt=1,xe=2,ei=3,ti=4,Ra=5;var ye=100,Ka=101,Za=102,Va=103,Ha=104,Ja=200,Na=201,Xa=202,_a=203,ri=204,si=205,$a=206,A0=207,P0=208,v0=209,e0=210,t0=211,r0=212,s0=213,D0=214,T8=0,l8=1,L8=2,Pt=3,I8=4,h8=5,M8=6,U8=7,_8=0,i0=1,o0=2,Dv=0,Di=1,ii=2,oi=3,fe=4,ai=5,ni=6,ci=7,SD="attached",a0="detached",wi=300,je=301,ut=302,$8=303,As=304,k9=1e3,p9=1001,vt=1002,GP=1003,Ps=1004;var Ye=1005;var kP=1006,bt=1007;var P9=1008;var L9=1009,gi=1010,Ci=1011,Et=1012,vs=1013,J9=1014,Y9=1015,N9=1016,es=1017,ts=1018,me=1020,Qi=35902,Bi=35899,zi=1021,ui=1022,W9=1023,Tv=1026,jv=1027,rs=1028,ss=1029,Pe=1030,Ds=1031;var is=1033,hr=33776,Mr=33777,Ur=33778,xr=33779,os=35840,as=35841,ns=35842,cs=35843,ws=36196,gs=37492,Cs=37496,Qs=37488,Bs=37489,yr=37490,zs=37491,us=37808,bs=37809,Es=37810,Ts=37811,ls=37812,Ls=37813,Is=37814,hs=37815,Ms=37816,Us=37817,xs=37818,ys=37819,fs=37820,js=37821,Ys=36492,ms=36494,ds=36495,ps=36283,Gs=36284,fr=36285,ks=36286;var ge=2300,Ce=2301,b8=2302,FD=2303,OD=2400,qD=2401,RD=2402,n0=2500;var bi=0,jr=1,Tt=2,c0=3200;var Yr=0,w0=1,Yv="",BP="srgb",Q9="srgb-linear",Nt="linear",bP="srgb";var E8=7680;var g0=519,C0=512,Q0=513,B0=514,Ei=515,z0=516,u0=517,Ti=518,li=519,Li=35044;var Ii="300 es",G9=2e3,et=2001;function v7(e){for(let A=e.length-1;A>=0;--A)if(e[A]>=65535)return!0;return!1}function e7(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function tt(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function b0(){let e=tt("canvas");return e.style.display="block",e}var Jo={},rt=null;function Xt(...e){let A="THREE."+e.shift();rt?rt("log",A,...e):console.log(A,...e)}function E0(e){let A=e[0];if(typeof A=="string"&&A.startsWith("TSL:")){let P=e[1];P&&P.isStackTrace?e[0]+=" "+P.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function GA(...e){e=E0(e);let A="THREE."+e.shift();if(rt)rt("warn",A,...e);else{let P=e[0];P&&P.isStackTrace?console.warn(P.getError(A)):console.warn(A,...e)}}function ZA(...e){e=E0(e);let A="THREE."+e.shift();if(rt)rt("error",A,...e);else{let P=e[0];P&&P.isStackTrace?console.error(P.getError(A)):console.error(A,...e)}}function we(...e){let A=e.join(" ");A in Jo||(Jo[A]=!0,GA(...e))}function T0(e,A,P){return new Promise(function(v,t){function r(){switch(e.clientWaitSync(A,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:t();break;case e.TIMEOUT_EXPIRED:setTimeout(r,P);break;default:v()}}setTimeout(r,P)})}var l0={[T8]:T8,[L8]:M8,[I8]:I8,[Pt]:h8,[l8]:l8,[M8]:L8,[U8]:U8,[h8]:Pt},ev=class{addEventListener(A,P){this._listeners===void 0&&(this._listeners={});let v=this._listeners;v[A]===void 0&&(v[A]=[]),v[A].indexOf(P)===-1&&v[A].push(P)}hasEventListener(A,P){let v=this._listeners;return v===void 0?!1:v[A]!==void 0&&v[A].indexOf(P)!==-1}removeEventListener(A,P){let v=this._listeners;if(v===void 0)return;let t=v[A];if(t!==void 0){let r=t.indexOf(P);r!==-1&&t.splice(r,1)}}dispatchEvent(A){let P=this._listeners;if(P===void 0)return;let v=P[A.type];if(v!==void 0){A.target=this;let t=v.slice(0);for(let r=0,s=t.length;r<s;r++)t[r].call(this,A);A.target=null}}},o9=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],No=1234567,Zt=Math.PI/180,Qe=180/Math.PI;function X9(){let e=Math.random()*4294967295|0,A=Math.random()*4294967295|0,P=Math.random()*4294967295|0,v=Math.random()*4294967295|0;return(o9[e&255]+o9[e>>8&255]+o9[e>>16&255]+o9[e>>24&255]+"-"+o9[A&255]+o9[A>>8&255]+"-"+o9[A>>16&15|64]+o9[A>>24&255]+"-"+o9[P&63|128]+o9[P>>8&255]+"-"+o9[P>>16&255]+o9[P>>24&255]+o9[v&255]+o9[v>>8&255]+o9[v>>16&255]+o9[v>>24&255]).toLowerCase()}function iP(e,A,P){return Math.max(A,Math.min(P,e))}function hi(e,A){return(e%A+A)%A}function t7(e,A,P,v,t){return v+(e-A)*(t-v)/(P-A)}function r7(e,A,P){return e!==A?(P-e)/(A-e):0}function Vt(e,A,P){return(1-P)*e+P*A}function s7(e,A,P,v){return Vt(e,A,1-Math.exp(-P*v))}function D7(e,A=1){return A-Math.abs(hi(e,A*2)-A)}function i7(e,A,P){return e<=A?0:e>=P?1:(e=(e-A)/(P-A),e*e*(3-2*e))}function o7(e,A,P){return e<=A?0:e>=P?1:(e=(e-A)/(P-A),e*e*e*(e*(e*6-15)+10))}function a7(e,A){return e+Math.floor(Math.random()*(A-e+1))}function n7(e,A){return e+Math.random()*(A-e)}function c7(e){return e*(.5-Math.random())}function w7(e){e!==void 0&&(No=e);let A=No+=1831565813;return A=Math.imul(A^A>>>15,A|1),A^=A+Math.imul(A^A>>>7,A|61),((A^A>>>14)>>>0)/4294967296}function g7(e){return e*Zt}function C7(e){return e*Qe}function Q7(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function B7(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Mi(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function z7(e,A,P,v,t){let r=Math.cos,s=Math.sin,D=r(P/2),i=s(P/2),o=r((A+v)/2),a=s((A+v)/2),c=r((A-v)/2),w=s((A-v)/2),n=r((v-A)/2),Q=s((v-A)/2);switch(t){case"XYX":e.set(D*a,i*c,i*w,D*o);break;case"YZY":e.set(i*w,D*a,i*c,D*o);break;case"ZXZ":e.set(i*c,i*w,D*a,D*o);break;case"XZX":e.set(D*a,i*Q,i*n,D*o);break;case"YXY":e.set(i*n,D*a,i*Q,D*o);break;case"ZYZ":e.set(i*Q,i*n,D*a,D*o);break;default:GA("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+t)}}function Ws(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ui(e,A){if(A.constructor===Float32Array)return e;let P=Ws(A);if(P===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/P,-1)}function xi(e,A){if(A.constructor===Float32Array)return e;let P=Ws(A);if(P===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*P)}var Ss={DEG2RAD:Zt,RAD2DEG:Qe,generateUUID:X9,clamp:iP,euclideanModulo:hi,mapLinear:t7,inverseLerp:r7,lerp:Vt,damp:s7,pingpong:D7,smoothstep:i7,smootherstep:o7,randInt:a7,randFloat:n7,randFloatSpread:c7,seededRandom:w7,degToRad:g7,radToDeg:C7,isPowerOfTwo:Q7,ceilPowerOfTwo:B7,floorPowerOfTwo:Mi,setQuaternionFromProperEuler:z7,normalize:xi,denormalize:Ui},oA=class{static{this.prototype.isVector2=!0}constructor(A=0,P=0){this.x=A,this.y=P}get width(){return this.x}set width(A){this.x=A}get height(){return this.y}set height(A){this.y=A}set(A,P){return this.x=A,this.y=P,this}setScalar(A){return this.x=A,this.y=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setComponent(A,P){switch(A){case 0:this.x=P;break;case 1:this.y=P;break;default:throw new Error("THREE.Vector2: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y)}copy(A){return this.x=A.x,this.y=A.y,this}add(A){return this.x+=A.x,this.y+=A.y,this}addScalar(A){return this.x+=A,this.y+=A,this}addVectors(A,P){return this.x=A.x+P.x,this.y=A.y+P.y,this}addScaledVector(A,P){return this.x+=A.x*P,this.y+=A.y*P,this}sub(A){return this.x-=A.x,this.y-=A.y,this}subScalar(A){return this.x-=A,this.y-=A,this}subVectors(A,P){return this.x=A.x-P.x,this.y=A.y-P.y,this}multiply(A){return this.x*=A.x,this.y*=A.y,this}multiplyScalar(A){return this.x*=A,this.y*=A,this}divide(A){return this.x/=A.x,this.y/=A.y,this}divideScalar(A){return this.multiplyScalar(1/A)}applyMatrix3(A){let P=this.x,v=this.y,t=A.elements;return this.x=t[0]*P+t[3]*v+t[6],this.y=t[1]*P+t[4]*v+t[7],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this}clamp(A,P){return this.x=iP(this.x,A.x,P.x),this.y=iP(this.y,A.y,P.y),this}clampScalar(A,P){return this.x=iP(this.x,A,P),this.y=iP(this.y,A,P),this}clampLength(A,P){let v=this.length();return this.divideScalar(v||1).multiplyScalar(iP(v,A,P))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(A){return this.x*A.x+this.y*A.y}cross(A){return this.x*A.y-this.y*A.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(A){let P=Math.sqrt(this.lengthSq()*A.lengthSq());if(P===0)return Math.PI/2;let v=this.dot(A)/P;return Math.acos(iP(v,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let P=this.x-A.x,v=this.y-A.y;return P*P+v*v}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,P){return this.x+=(A.x-this.x)*P,this.y+=(A.y-this.y)*P,this}lerpVectors(A,P,v){return this.x=A.x+(P.x-A.x)*v,this.y=A.y+(P.y-A.y)*v,this}equals(A){return A.x===this.x&&A.y===this.y}fromArray(A,P=0){return this.x=A[P],this.y=A[P+1],this}toArray(A=[],P=0){return A[P]=this.x,A[P+1]=this.y,A}fromBufferAttribute(A,P){return this.x=A.getX(P),this.y=A.getY(P),this}rotateAround(A,P){let v=Math.cos(P),t=Math.sin(P),r=this.x-A.x,s=this.y-A.y;return this.x=r*v-s*t+A.x,this.y=r*t+s*v+A.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},YP=class{constructor(A=0,P=0,v=0,t=1){this.isQuaternion=!0,this._x=A,this._y=P,this._z=v,this._w=t}static slerpFlat(A,P,v,t,r,s,D){let i=v[t+0],o=v[t+1],a=v[t+2],c=v[t+3],w=r[s+0],n=r[s+1],Q=r[s+2],u=r[s+3];if(c!==u||i!==w||o!==n||a!==Q){let C=i*w+o*n+a*Q+c*u;C<0&&(w=-w,n=-n,Q=-Q,u=-u,C=-C);let g=1-D;if(C<.9995){let B=Math.acos(C),b=Math.sin(B);g=Math.sin(g*B)/b,D=Math.sin(D*B)/b,i=i*g+w*D,o=o*g+n*D,a=a*g+Q*D,c=c*g+u*D}else{i=i*g+w*D,o=o*g+n*D,a=a*g+Q*D,c=c*g+u*D;let B=1/Math.sqrt(i*i+o*o+a*a+c*c);i*=B,o*=B,a*=B,c*=B}}A[P]=i,A[P+1]=o,A[P+2]=a,A[P+3]=c}static multiplyQuaternionsFlat(A,P,v,t,r,s){let D=v[t],i=v[t+1],o=v[t+2],a=v[t+3],c=r[s],w=r[s+1],n=r[s+2],Q=r[s+3];return A[P]=D*Q+a*c+i*n-o*w,A[P+1]=i*Q+a*w+o*c-D*n,A[P+2]=o*Q+a*n+D*w-i*c,A[P+3]=a*Q-D*c-i*w-o*n,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,P,v,t){return this._x=A,this._y=P,this._z=v,this._w=t,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,P=!0){let v=A._x,t=A._y,r=A._z,s=A._order,D=Math.cos,i=Math.sin,o=D(v/2),a=D(t/2),c=D(r/2),w=i(v/2),n=i(t/2),Q=i(r/2);switch(s){case"XYZ":this._x=w*a*c+o*n*Q,this._y=o*n*c-w*a*Q,this._z=o*a*Q+w*n*c,this._w=o*a*c-w*n*Q;break;case"YXZ":this._x=w*a*c+o*n*Q,this._y=o*n*c-w*a*Q,this._z=o*a*Q-w*n*c,this._w=o*a*c+w*n*Q;break;case"ZXY":this._x=w*a*c-o*n*Q,this._y=o*n*c+w*a*Q,this._z=o*a*Q+w*n*c,this._w=o*a*c-w*n*Q;break;case"ZYX":this._x=w*a*c-o*n*Q,this._y=o*n*c+w*a*Q,this._z=o*a*Q-w*n*c,this._w=o*a*c+w*n*Q;break;case"YZX":this._x=w*a*c+o*n*Q,this._y=o*n*c+w*a*Q,this._z=o*a*Q-w*n*c,this._w=o*a*c-w*n*Q;break;case"XZY":this._x=w*a*c-o*n*Q,this._y=o*n*c-w*a*Q,this._z=o*a*Q+w*n*c,this._w=o*a*c+w*n*Q;break;default:GA("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return P===!0&&this._onChangeCallback(),this}setFromAxisAngle(A,P){let v=P/2,t=Math.sin(v);return this._x=A.x*t,this._y=A.y*t,this._z=A.z*t,this._w=Math.cos(v),this._onChangeCallback(),this}setFromRotationMatrix(A){let P=A.elements,v=P[0],t=P[4],r=P[8],s=P[1],D=P[5],i=P[9],o=P[2],a=P[6],c=P[10],w=v+D+c;if(w>0){let n=.5/Math.sqrt(w+1);this._w=.25/n,this._x=(a-i)*n,this._y=(r-o)*n,this._z=(s-t)*n}else if(v>D&&v>c){let n=2*Math.sqrt(1+v-D-c);this._w=(a-i)/n,this._x=.25*n,this._y=(t+s)/n,this._z=(r+o)/n}else if(D>c){let n=2*Math.sqrt(1+D-v-c);this._w=(r-o)/n,this._x=(t+s)/n,this._y=.25*n,this._z=(i+a)/n}else{let n=2*Math.sqrt(1+c-v-D);this._w=(s-t)/n,this._x=(r+o)/n,this._y=(i+a)/n,this._z=.25*n}return this._onChangeCallback(),this}setFromUnitVectors(A,P){let v=A.dot(P)+1;return v<1e-8?(v=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=v):(this._x=0,this._y=-A.z,this._z=A.y,this._w=v)):(this._x=A.y*P.z-A.z*P.y,this._y=A.z*P.x-A.x*P.z,this._z=A.x*P.y-A.y*P.x,this._w=v),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(iP(this.dot(A),-1,1)))}rotateTowards(A,P){let v=this.angleTo(A);if(v===0)return this;let t=Math.min(1,P/v);return this.slerp(A,t),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A){return this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,P){let v=A._x,t=A._y,r=A._z,s=A._w,D=P._x,i=P._y,o=P._z,a=P._w;return this._x=v*a+s*D+t*o-r*i,this._y=t*a+s*i+r*D-v*o,this._z=r*a+s*o+v*i-t*D,this._w=s*a-v*D-t*i-r*o,this._onChangeCallback(),this}slerp(A,P){let v=A._x,t=A._y,r=A._z,s=A._w,D=this.dot(A);D<0&&(v=-v,t=-t,r=-r,s=-s,D=-D);let i=1-P;if(D<.9995){let o=Math.acos(D),a=Math.sin(o);i=Math.sin(i*o)/a,P=Math.sin(P*o)/a,this._x=this._x*i+v*P,this._y=this._y*i+t*P,this._z=this._z*i+r*P,this._w=this._w*i+s*P,this._onChangeCallback()}else this._x=this._x*i+v*P,this._y=this._y*i+t*P,this._z=this._z*i+r*P,this._w=this._w*i+s*P,this.normalize();return this}slerpQuaternions(A,P,v){return this.copy(A).slerp(P,v)}random(){let A=2*Math.PI*Math.random(),P=2*Math.PI*Math.random(),v=Math.random(),t=Math.sqrt(1-v),r=Math.sqrt(v);return this.set(t*Math.sin(A),t*Math.cos(A),r*Math.sin(P),r*Math.cos(P))}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,P=0){return this._x=A[P],this._y=A[P+1],this._z=A[P+2],this._w=A[P+3],this._onChangeCallback(),this}toArray(A=[],P=0){return A[P]=this._x,A[P+1]=this._y,A[P+2]=this._z,A[P+3]=this._w,A}fromBufferAttribute(A,P){return this._x=A.getX(P),this._y=A.getY(P),this._z=A.getZ(P),this._w=A.getW(P),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(A=0,P=0,v=0){this.x=A,this.y=P,this.z=v}set(A,P,v){return v===void 0&&(v=this.z),this.x=A,this.y=P,this.z=v,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setComponent(A,P){switch(A){case 0:this.x=P;break;case 1:this.y=P;break;case 2:this.z=P;break;default:throw new Error("THREE.Vector3: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this}addVectors(A,P){return this.x=A.x+P.x,this.y=A.y+P.y,this.z=A.z+P.z,this}addScaledVector(A,P){return this.x+=A.x*P,this.y+=A.y*P,this.z+=A.z*P,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this}subVectors(A,P){return this.x=A.x-P.x,this.y=A.y-P.y,this.z=A.z-P.z,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this}multiplyVectors(A,P){return this.x=A.x*P.x,this.y=A.y*P.y,this.z=A.z*P.z,this}applyEuler(A){return this.applyQuaternion(Xo.setFromEuler(A))}applyAxisAngle(A,P){return this.applyQuaternion(Xo.setFromAxisAngle(A,P))}applyMatrix3(A){let P=this.x,v=this.y,t=this.z,r=A.elements;return this.x=r[0]*P+r[3]*v+r[6]*t,this.y=r[1]*P+r[4]*v+r[7]*t,this.z=r[2]*P+r[5]*v+r[8]*t,this}applyNormalMatrix(A){return this.applyMatrix3(A).normalize()}applyMatrix4(A){let P=this.x,v=this.y,t=this.z,r=A.elements,s=1/(r[3]*P+r[7]*v+r[11]*t+r[15]);return this.x=(r[0]*P+r[4]*v+r[8]*t+r[12])*s,this.y=(r[1]*P+r[5]*v+r[9]*t+r[13])*s,this.z=(r[2]*P+r[6]*v+r[10]*t+r[14])*s,this}applyQuaternion(A){let P=this.x,v=this.y,t=this.z,r=A.x,s=A.y,D=A.z,i=A.w,o=2*(s*t-D*v),a=2*(D*P-r*t),c=2*(r*v-s*P);return this.x=P+i*o+s*c-D*a,this.y=v+i*a+D*o-r*c,this.z=t+i*c+r*a-s*o,this}project(A){return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix)}unproject(A){return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld)}transformDirection(A){let P=this.x,v=this.y,t=this.z,r=A.elements;return this.x=r[0]*P+r[4]*v+r[8]*t,this.y=r[1]*P+r[5]*v+r[9]*t,this.z=r[2]*P+r[6]*v+r[10]*t,this.normalize()}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this}divideScalar(A){return this.multiplyScalar(1/A)}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this}clamp(A,P){return this.x=iP(this.x,A.x,P.x),this.y=iP(this.y,A.y,P.y),this.z=iP(this.z,A.z,P.z),this}clampScalar(A,P){return this.x=iP(this.x,A,P),this.y=iP(this.y,A,P),this.z=iP(this.z,A,P),this}clampLength(A,P){let v=this.length();return this.divideScalar(v||1).multiplyScalar(iP(v,A,P))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,P){return this.x+=(A.x-this.x)*P,this.y+=(A.y-this.y)*P,this.z+=(A.z-this.z)*P,this}lerpVectors(A,P,v){return this.x=A.x+(P.x-A.x)*v,this.y=A.y+(P.y-A.y)*v,this.z=A.z+(P.z-A.z)*v,this}cross(A){return this.crossVectors(this,A)}crossVectors(A,P){let v=A.x,t=A.y,r=A.z,s=P.x,D=P.y,i=P.z;return this.x=t*i-r*D,this.y=r*s-v*i,this.z=v*D-t*s,this}projectOnVector(A){let P=A.lengthSq();if(P===0)return this.set(0,0,0);let v=A.dot(this)/P;return this.copy(A).multiplyScalar(v)}projectOnPlane(A){return wD.copy(this).projectOnVector(A),this.sub(wD)}reflect(A){return this.sub(wD.copy(A).multiplyScalar(2*this.dot(A)))}angleTo(A){let P=Math.sqrt(this.lengthSq()*A.lengthSq());if(P===0)return Math.PI/2;let v=this.dot(A)/P;return Math.acos(iP(v,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let P=this.x-A.x,v=this.y-A.y,t=this.z-A.z;return P*P+v*v+t*t}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)+Math.abs(this.z-A.z)}setFromSpherical(A){return this.setFromSphericalCoords(A.radius,A.phi,A.theta)}setFromSphericalCoords(A,P,v){let t=Math.sin(P)*A;return this.x=t*Math.sin(v),this.y=Math.cos(P)*A,this.z=t*Math.cos(v),this}setFromCylindrical(A){return this.setFromCylindricalCoords(A.radius,A.theta,A.y)}setFromCylindricalCoords(A,P,v){return this.x=A*Math.sin(P),this.y=v,this.z=A*Math.cos(P),this}setFromMatrixPosition(A){let P=A.elements;return this.x=P[12],this.y=P[13],this.z=P[14],this}setFromMatrixScale(A){let P=this.setFromMatrixColumn(A,0).length(),v=this.setFromMatrixColumn(A,1).length(),t=this.setFromMatrixColumn(A,2).length();return this.x=P,this.y=v,this.z=t,this}setFromMatrixColumn(A,P){return this.fromArray(A.elements,P*4)}setFromMatrix3Column(A,P){return this.fromArray(A.elements,P*3)}setFromEuler(A){return this.x=A._x,this.y=A._y,this.z=A._z,this}setFromColor(A){return this.x=A.r,this.y=A.g,this.z=A.b,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z}fromArray(A,P=0){return this.x=A[P],this.y=A[P+1],this.z=A[P+2],this}toArray(A=[],P=0){return A[P]=this.x,A[P+1]=this.y,A[P+2]=this.z,A}fromBufferAttribute(A,P){return this.x=A.getX(P),this.y=A.getY(P),this.z=A.getZ(P),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let A=Math.random()*Math.PI*2,P=Math.random()*2-1,v=Math.sqrt(1-P*P);return this.x=v*Math.cos(A),this.y=P,this.z=v*Math.sin(A),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wD=new k,Xo=new YP,JA=class{static{this.prototype.isMatrix3=!0}constructor(A,P,v,t,r,s,D,i,o){this.elements=[1,0,0,0,1,0,0,0,1],A!==void 0&&this.set(A,P,v,t,r,s,D,i,o)}set(A,P,v,t,r,s,D,i,o){let a=this.elements;return a[0]=A,a[1]=t,a[2]=D,a[3]=P,a[4]=r,a[5]=i,a[6]=v,a[7]=s,a[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(A){let P=this.elements,v=A.elements;return P[0]=v[0],P[1]=v[1],P[2]=v[2],P[3]=v[3],P[4]=v[4],P[5]=v[5],P[6]=v[6],P[7]=v[7],P[8]=v[8],this}extractBasis(A,P,v){return A.setFromMatrix3Column(this,0),P.setFromMatrix3Column(this,1),v.setFromMatrix3Column(this,2),this}setFromMatrix4(A){let P=A.elements;return this.set(P[0],P[4],P[8],P[1],P[5],P[9],P[2],P[6],P[10]),this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,P){let v=A.elements,t=P.elements,r=this.elements,s=v[0],D=v[3],i=v[6],o=v[1],a=v[4],c=v[7],w=v[2],n=v[5],Q=v[8],u=t[0],C=t[3],g=t[6],B=t[1],b=t[4],z=t[7],l=t[2],I=t[5],E=t[8];return r[0]=s*u+D*B+i*l,r[3]=s*C+D*b+i*I,r[6]=s*g+D*z+i*E,r[1]=o*u+a*B+c*l,r[4]=o*C+a*b+c*I,r[7]=o*g+a*z+c*E,r[2]=w*u+n*B+Q*l,r[5]=w*C+n*b+Q*I,r[8]=w*g+n*z+Q*E,this}multiplyScalar(A){let P=this.elements;return P[0]*=A,P[3]*=A,P[6]*=A,P[1]*=A,P[4]*=A,P[7]*=A,P[2]*=A,P[5]*=A,P[8]*=A,this}determinant(){let A=this.elements,P=A[0],v=A[1],t=A[2],r=A[3],s=A[4],D=A[5],i=A[6],o=A[7],a=A[8];return P*s*a-P*D*o-v*r*a+v*D*i+t*r*o-t*s*i}invert(){let A=this.elements,P=A[0],v=A[1],t=A[2],r=A[3],s=A[4],D=A[5],i=A[6],o=A[7],a=A[8],c=a*s-D*o,w=D*i-a*r,n=o*r-s*i,Q=P*c+v*w+t*n;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0);let u=1/Q;return A[0]=c*u,A[1]=(t*o-a*v)*u,A[2]=(D*v-t*s)*u,A[3]=w*u,A[4]=(a*P-t*i)*u,A[5]=(t*r-D*P)*u,A[6]=n*u,A[7]=(v*i-o*P)*u,A[8]=(s*P-v*r)*u,this}transpose(){let A,P=this.elements;return A=P[1],P[1]=P[3],P[3]=A,A=P[2],P[2]=P[6],P[6]=A,A=P[5],P[5]=P[7],P[7]=A,this}getNormalMatrix(A){return this.setFromMatrix4(A).invert().transpose()}transposeIntoArray(A){let P=this.elements;return A[0]=P[0],A[1]=P[3],A[2]=P[6],A[3]=P[1],A[4]=P[4],A[5]=P[7],A[6]=P[2],A[7]=P[5],A[8]=P[8],this}setUvTransform(A,P,v,t,r,s,D){let i=Math.cos(r),o=Math.sin(r);return this.set(v*i,v*o,-v*(i*s+o*D)+s+A,-t*o,t*i,-t*(-o*s+i*D)+D+P,0,0,1),this}scale(A,P){return we("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gD.makeScale(A,P)),this}rotate(A){return we("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gD.makeRotation(-A)),this}translate(A,P){return we("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gD.makeTranslation(A,P)),this}makeTranslation(A,P){return A.isVector2?this.set(1,0,A.x,0,1,A.y,0,0,1):this.set(1,0,A,0,1,P,0,0,1),this}makeRotation(A){let P=Math.cos(A),v=Math.sin(A);return this.set(P,-v,0,v,P,0,0,0,1),this}makeScale(A,P){return this.set(A,0,0,0,P,0,0,0,1),this}equals(A){let P=this.elements,v=A.elements;for(let t=0;t<9;t++)if(P[t]!==v[t])return!1;return!0}fromArray(A,P=0){for(let v=0;v<9;v++)this.elements[v]=A[v+P];return this}toArray(A=[],P=0){let v=this.elements;return A[P]=v[0],A[P+1]=v[1],A[P+2]=v[2],A[P+3]=v[3],A[P+4]=v[4],A[P+5]=v[5],A[P+6]=v[6],A[P+7]=v[7],A[P+8]=v[8],A}clone(){return new this.constructor().fromArray(this.elements)}},gD=new JA,_o=new JA().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$o=new JA().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function u7(){let e={enabled:!0,workingColorSpace:Q9,spaces:{},convert:function(t,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===bP&&(t.r=Ev(t.r),t.g=Ev(t.g),t.b=Ev(t.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(t.applyMatrix3(this.spaces[r].toXYZ),t.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===bP&&(t.r=At(t.r),t.g=At(t.g),t.b=At(t.b))),t},workingToColorSpace:function(t,r){return this.convert(t,this.workingColorSpace,r)},colorSpaceToWorking:function(t,r){return this.convert(t,r,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===Yv?Nt:this.spaces[t].transfer},getToneMappingMode:function(t){return this.spaces[t].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(t,r=this.workingColorSpace){return t.fromArray(this.spaces[r].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,r,s){return t.copy(this.spaces[s].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}},A=[.64,.33,.3,.6,.15,.06],P=[.2126,.7152,.0722],v=[.3127,.329];return e.define({[Q9]:{primaries:A,whitePoint:v,transfer:Nt,toXYZ:_o,fromXYZ:$o,luminanceCoefficients:P,workingColorSpaceConfig:{unpackColorSpace:BP},outputColorSpaceConfig:{drawingBufferColorSpace:BP}},[BP]:{primaries:A,whitePoint:v,transfer:bP,toXYZ:_o,fromXYZ:$o,luminanceCoefficients:P,outputColorSpaceConfig:{drawingBufferColorSpace:BP}}}),e}var tP=u7();function Ev(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function At(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Se,x8=class{static getDataURL(A,P="image/png"){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement>"u")return A.src;let v;if(A instanceof HTMLCanvasElement)v=A;else{Se===void 0&&(Se=tt("canvas")),Se.width=A.width,Se.height=A.height;let t=Se.getContext("2d");A instanceof ImageData?t.putImageData(A,0,0):t.drawImage(A,0,0,A.width,A.height),v=Se}return v.toDataURL(P)}static sRGBToLinear(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let P=tt("canvas");P.width=A.width,P.height=A.height;let v=P.getContext("2d");v.drawImage(A,0,0,A.width,A.height);let t=v.getImageData(0,0,A.width,A.height),r=t.data;for(let s=0;s<r.length;s++)r[s]=Ev(r[s]/255)*255;return v.putImageData(t,0,0),P}else if(A.data){let P=A.data.slice(0);for(let v=0;v<P.length;v++)P instanceof Uint8Array||P instanceof Uint8ClampedArray?P[v]=Math.floor(Ev(P[v]/255)*255):P[v]=Ev(P[v]);return{data:P,width:A.width,height:A.height}}else return GA("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),A}},b7=0,st=class{constructor(A=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:b7++}),this.uuid=X9(),this.data=A,this.dataReady=!0,this.version=0}getSize(A){let P=this.data;return typeof HTMLVideoElement<"u"&&P instanceof HTMLVideoElement?A.set(P.videoWidth,P.videoHeight,0):typeof VideoFrame<"u"&&P instanceof VideoFrame?A.set(P.displayWidth,P.displayHeight,0):P!==null?A.set(P.width||0,P.height||0,P.depth||0):A.set(0,0,0),A}set needsUpdate(A){A===!0&&this.version++}toJSON(A){let P=A===void 0||typeof A=="string";if(!P&&A.images[this.uuid]!==void 0)return A.images[this.uuid];let v={uuid:this.uuid,url:""},t=this.data;if(t!==null){let r;if(Array.isArray(t)){r=[];for(let s=0,D=t.length;s<D;s++)t[s].isDataTexture?r.push(CD(t[s].image)):r.push(CD(t[s]))}else r=CD(t);v.url=r}return P||(A.images[this.uuid]=v),v}};function CD(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?x8.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(GA("Texture: Unable to serialize Texture."),{})}var E7=0,QD=new k,JP=class e extends ev{constructor(A=e.DEFAULT_IMAGE,P=e.DEFAULT_MAPPING,v=p9,t=p9,r=kP,s=P9,D=W9,i=L9,o=e.DEFAULT_ANISOTROPY,a=Yv){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E7++}),this.uuid=X9(),this.name="",this.source=new st(A),this.mipmaps=[],this.mapping=P,this.channel=0,this.wrapS=v,this.wrapT=t,this.magFilter=r,this.minFilter=s,this.anisotropy=o,this.format=D,this.internalFormat=null,this.type=i,this.offset=new oA(0,0),this.repeat=new oA(1,1),this.center=new oA(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new JA,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=a,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(A&&A.depth&&A.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(QD).x}get height(){return this.source.getSize(QD).y}get depth(){return this.source.getSize(QD).z}get image(){return this.source.data}set image(A){this.source.data=A}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(A,P){this.updateRanges.push({start:A,count:P})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(A){return this.name=A.name,this.source=A.source,this.mipmaps=A.mipmaps.slice(0),this.mapping=A.mapping,this.channel=A.channel,this.wrapS=A.wrapS,this.wrapT=A.wrapT,this.magFilter=A.magFilter,this.minFilter=A.minFilter,this.anisotropy=A.anisotropy,this.format=A.format,this.internalFormat=A.internalFormat,this.type=A.type,this.normalized=A.normalized,this.offset.copy(A.offset),this.repeat.copy(A.repeat),this.center.copy(A.center),this.rotation=A.rotation,this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrix.copy(A.matrix),this.generateMipmaps=A.generateMipmaps,this.mipmapsAutoUpdate=A.mipmapsAutoUpdate,this.premultiplyAlpha=A.premultiplyAlpha,this.flipY=A.flipY,this.unpackAlignment=A.unpackAlignment,this.colorSpace=A.colorSpace,this.renderTarget=A.renderTarget,this.isRenderTargetTexture=A.isRenderTargetTexture,this.isPMREMTexture=A.isPMREMTexture,this.isArrayTexture=A.isArrayTexture,this.userData=JSON.parse(JSON.stringify(A.userData)),this.needsUpdate=!0,this}setValues(A){for(let P in A){let v=A[P];if(v===void 0){GA(`Texture.setValues(): parameter '${P}' has value of undefined.`);continue}let t=this[P];if(t===void 0){GA(`Texture.setValues(): property '${P}' does not exist.`);continue}t&&v&&t.isVector2&&v.isVector2||t&&v&&t.isVector3&&v.isVector3||t&&v&&t.isMatrix3&&v.isMatrix3?t.copy(v):this[P]=v}}toJSON(A){let P=A===void 0||typeof A=="string";if(!P&&A.textures[this.uuid]!==void 0)return A.textures[this.uuid];let v={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(A).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(v.userData=this.userData),P||(A.textures[this.uuid]=v),v}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(A){if(this.mapping!==wi)return A;if(A.applyMatrix3(this.matrix),A.x<0||A.x>1)switch(this.wrapS){case k9:A.x=A.x-Math.floor(A.x);break;case p9:A.x=A.x<0?0:1;break;case vt:Math.abs(Math.floor(A.x)%2)===1?A.x=Math.ceil(A.x)-A.x:A.x=A.x-Math.floor(A.x);break}if(A.y<0||A.y>1)switch(this.wrapT){case k9:A.y=A.y-Math.floor(A.y);break;case p9:A.y=A.y<0?0:1;break;case vt:Math.abs(Math.floor(A.y)%2)===1?A.y=Math.ceil(A.y)-A.y:A.y=A.y-Math.floor(A.y);break}return this.flipY&&(A.y=1-A.y),A}set needsUpdate(A){A===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(A){A===!0&&this.pmremVersion++}};JP.DEFAULT_IMAGE=null;JP.DEFAULT_MAPPING=wi;JP.DEFAULT_ANISOTROPY=1;var LP=class{static{this.prototype.isVector4=!0}constructor(A=0,P=0,v=0,t=1){this.x=A,this.y=P,this.z=v,this.w=t}get width(){return this.z}set width(A){this.z=A}get height(){return this.w}set height(A){this.w=A}set(A,P,v,t){return this.x=A,this.y=P,this.z=v,this.w=t,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this.w=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setW(A){return this.w=A,this}setComponent(A,P){switch(A){case 0:this.x=P;break;case 1:this.y=P;break;case 2:this.z=P;break;case 3:this.w=P;break;default:throw new Error("THREE.Vector4: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this.w=A.w!==void 0?A.w:1,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this.w+=A.w,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this.w+=A,this}addVectors(A,P){return this.x=A.x+P.x,this.y=A.y+P.y,this.z=A.z+P.z,this.w=A.w+P.w,this}addScaledVector(A,P){return this.x+=A.x*P,this.y+=A.y*P,this.z+=A.z*P,this.w+=A.w*P,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this.w-=A.w,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this.w-=A,this}subVectors(A,P){return this.x=A.x-P.x,this.y=A.y-P.y,this.z=A.z-P.z,this.w=A.w-P.w,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this.w*=A.w,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this.w*=A,this}applyMatrix4(A){let P=this.x,v=this.y,t=this.z,r=this.w,s=A.elements;return this.x=s[0]*P+s[4]*v+s[8]*t+s[12]*r,this.y=s[1]*P+s[5]*v+s[9]*t+s[13]*r,this.z=s[2]*P+s[6]*v+s[10]*t+s[14]*r,this.w=s[3]*P+s[7]*v+s[11]*t+s[15]*r,this}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this.w/=A.w,this}divideScalar(A){return this.multiplyScalar(1/A)}setAxisAngleFromQuaternion(A){this.w=2*Math.acos(A.w);let P=Math.sqrt(1-A.w*A.w);return P<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=A.x/P,this.y=A.y/P,this.z=A.z/P),this}setAxisAngleFromRotationMatrix(A){let P,v,t,r,i=A.elements,o=i[0],a=i[4],c=i[8],w=i[1],n=i[5],Q=i[9],u=i[2],C=i[6],g=i[10];if(Math.abs(a-w)<.01&&Math.abs(c-u)<.01&&Math.abs(Q-C)<.01){if(Math.abs(a+w)<.1&&Math.abs(c+u)<.1&&Math.abs(Q+C)<.1&&Math.abs(o+n+g-3)<.1)return this.set(1,0,0,0),this;P=Math.PI;let b=(o+1)/2,z=(n+1)/2,l=(g+1)/2,I=(a+w)/4,E=(c+u)/4,T=(Q+C)/4;return b>z&&b>l?b<.01?(v=0,t=.707106781,r=.707106781):(v=Math.sqrt(b),t=I/v,r=E/v):z>l?z<.01?(v=.707106781,t=0,r=.707106781):(t=Math.sqrt(z),v=I/t,r=T/t):l<.01?(v=.707106781,t=.707106781,r=0):(r=Math.sqrt(l),v=E/r,t=T/r),this.set(v,t,r,P),this}let B=Math.sqrt((C-Q)*(C-Q)+(c-u)*(c-u)+(w-a)*(w-a));return Math.abs(B)<.001&&(B=1),this.x=(C-Q)/B,this.y=(c-u)/B,this.z=(w-a)/B,this.w=Math.acos((o+n+g-1)/2),this}setFromMatrixPosition(A){let P=A.elements;return this.x=P[12],this.y=P[13],this.z=P[14],this.w=P[15],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this.w=Math.min(this.w,A.w),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this.w=Math.max(this.w,A.w),this}clamp(A,P){return this.x=iP(this.x,A.x,P.x),this.y=iP(this.y,A.y,P.y),this.z=iP(this.z,A.z,P.z),this.w=iP(this.w,A.w,P.w),this}clampScalar(A,P){return this.x=iP(this.x,A,P),this.y=iP(this.y,A,P),this.z=iP(this.z,A,P),this.w=iP(this.w,A,P),this}clampLength(A,P){let v=this.length();return this.divideScalar(v||1).multiplyScalar(iP(v,A,P))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z+this.w*A.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,P){return this.x+=(A.x-this.x)*P,this.y+=(A.y-this.y)*P,this.z+=(A.z-this.z)*P,this.w+=(A.w-this.w)*P,this}lerpVectors(A,P,v){return this.x=A.x+(P.x-A.x)*v,this.y=A.y+(P.y-A.y)*v,this.z=A.z+(P.z-A.z)*v,this.w=A.w+(P.w-A.w)*v,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z&&A.w===this.w}fromArray(A,P=0){return this.x=A[P],this.y=A[P+1],this.z=A[P+2],this.w=A[P+3],this}toArray(A=[],P=0){return A[P]=this.x,A[P+1]=this.y,A[P+2]=this.z,A[P+3]=this.w,A}fromBufferAttribute(A,P){return this.x=A.getX(P),this.y=A.getY(P),this.z=A.getZ(P),this.w=A.getW(P),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},y8=class extends ev{constructor(A=1,P=1,v={}){super(),v=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kP,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},v),this.isRenderTarget=!0,this.width=A,this.height=P,this.depth=v.depth,this.scissor=new LP(0,0,A,P),this.scissorTest=!1,this.viewport=new LP(0,0,A,P),this.textures=[];let t=v.count;for(let r=0;r<t;r++)this.textures[r]=new JP({width:A,height:P,depth:v.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(v),this.depthBuffer=v.depthBuffer,this.stencilBuffer=v.stencilBuffer,this.resolveColorBuffer=v.resolveColorBuffer,this.resolveDepthBuffer=v.resolveDepthBuffer,this.resolveStencilBuffer=v.resolveStencilBuffer,this.storeMultisampledColorBuffer=v.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=v.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=v.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=v.depthTexture,this.samples=v.samples,this.multiview=v.multiview,this.useArrayDepthTexture=v.useArrayDepthTexture}_setTextureOptions(A={}){let P={minFilter:kP,generateMipmaps:!1,flipY:!1,internalFormat:null};A.mapping!==void 0&&(P.mapping=A.mapping),A.wrapS!==void 0&&(P.wrapS=A.wrapS),A.wrapT!==void 0&&(P.wrapT=A.wrapT),A.wrapR!==void 0&&(P.wrapR=A.wrapR),A.magFilter!==void 0&&(P.magFilter=A.magFilter),A.minFilter!==void 0&&(P.minFilter=A.minFilter),A.format!==void 0&&(P.format=A.format),A.type!==void 0&&(P.type=A.type),A.anisotropy!==void 0&&(P.anisotropy=A.anisotropy),A.colorSpace!==void 0&&(P.colorSpace=A.colorSpace),A.flipY!==void 0&&(P.flipY=A.flipY),A.generateMipmaps!==void 0&&(P.generateMipmaps=A.generateMipmaps),A.mipmapsAutoUpdate!==void 0&&(P.mipmapsAutoUpdate=A.mipmapsAutoUpdate),A.internalFormat!==void 0&&(P.internalFormat=A.internalFormat);for(let v=0;v<this.textures.length;v++)this.textures[v].setValues(P)}get texture(){return this.textures[0]}set texture(A){this.textures[0]=A}set depthTexture(A){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),A!==null&&A.renderTarget===null&&(A.renderTarget=this),this._depthTexture=A}get depthTexture(){return this._depthTexture}setSize(A,P,v=1){if(this.width!==A||this.height!==P||this.depth!==v){this.width=A,this.height=P,this.depth=v;for(let t=0,r=this.textures.length;t<r;t++)this.textures[t].image.width=A,this.textures[t].image.height=P,this.textures[t].image.depth=v,this.textures[t].isData3DTexture!==!0&&(this.textures[t].isArrayTexture=this.textures[t].image.depth>1);this.dispose()}this.viewport.set(0,0,A,P),this.scissor.set(0,0,A,P)}clone(){return new this.constructor().copy(this)}copy(A){this.width=A.width,this.height=A.height,this.depth=A.depth,this.scissor.copy(A.scissor),this.scissorTest=A.scissorTest,this.viewport.copy(A.viewport),this.textures.length=0;for(let P=0,v=A.textures.length;P<v;P++){this.textures[P]=A.textures[P].clone(),this.textures[P].isRenderTargetTexture=!0,this.textures[P].renderTarget=this;let t=Object.assign({},A.textures[P].image);this.textures[P].source=new st(t)}if(this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveColorBuffer=A.resolveColorBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,this.storeMultisampledColorBuffer=A.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=A.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=A.storeMultisampledStencilBuffer,A.depthTexture!==null)if(A.depthTexture.renderTarget===A){let P=A.depthTexture.clone();P.renderTarget=null,this.depthTexture=P}else this.depthTexture=A.depthTexture;else this.depthTexture=null;return this.samples=A.samples,this.multiview=A.multiview,this.useArrayDepthTexture=A.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},x9=class extends y8{constructor(A=1,P=1,v={}){super(A,P,v),this.isWebGLRenderTarget=!0}},_t=class extends JP{constructor(A=null,P=1,v=1,t=1){super(null),this.isDataArrayTexture=!0,this.image={data:A,width:P,height:v,depth:t},this.magFilter=GP,this.minFilter=GP,this.wrapR=p9,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(A){return super.copy(A),this.wrapR=A.wrapR,this}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}};var f8=class extends JP{constructor(A=null,P=1,v=1,t=1){super(null),this.isData3DTexture=!0,this.image={data:A,width:P,height:v,depth:t},this.magFilter=GP,this.minFilter=GP,this.wrapR=p9,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(A){return super.copy(A),this.wrapR=A.wrapR,this}};var VA=class e{static{this.prototype.isMatrix4=!0}constructor(A,P,v,t,r,s,D,i,o,a,c,w,n,Q,u,C){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],A!==void 0&&this.set(A,P,v,t,r,s,D,i,o,a,c,w,n,Q,u,C)}set(A,P,v,t,r,s,D,i,o,a,c,w,n,Q,u,C){let g=this.elements;return g[0]=A,g[4]=P,g[8]=v,g[12]=t,g[1]=r,g[5]=s,g[9]=D,g[13]=i,g[2]=o,g[6]=a,g[10]=c,g[14]=w,g[3]=n,g[7]=Q,g[11]=u,g[15]=C,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(A){let P=this.elements,v=A.elements;return P[0]=v[0],P[1]=v[1],P[2]=v[2],P[3]=v[3],P[4]=v[4],P[5]=v[5],P[6]=v[6],P[7]=v[7],P[8]=v[8],P[9]=v[9],P[10]=v[10],P[11]=v[11],P[12]=v[12],P[13]=v[13],P[14]=v[14],P[15]=v[15],this}copyPosition(A){let P=this.elements,v=A.elements;return P[12]=v[12],P[13]=v[13],P[14]=v[14],this}setFromMatrix3(A){let P=A.elements;return this.set(P[0],P[3],P[6],0,P[1],P[4],P[7],0,P[2],P[5],P[8],0,0,0,0,1),this}extractBasis(A,P,v){return this.determinantAffine()===0?(A.set(1,0,0),P.set(0,1,0),v.set(0,0,1),this):(A.setFromMatrixColumn(this,0),P.setFromMatrixColumn(this,1),v.setFromMatrixColumn(this,2),this)}makeBasis(A,P,v){return this.set(A.x,P.x,v.x,0,A.y,P.y,v.y,0,A.z,P.z,v.z,0,0,0,0,1),this}extractRotation(A){if(A.determinantAffine()===0)return this.identity();let P=this.elements,v=A.elements,t=1/Fe.setFromMatrixColumn(A,0).length(),r=1/Fe.setFromMatrixColumn(A,1).length(),s=1/Fe.setFromMatrixColumn(A,2).length();return P[0]=v[0]*t,P[1]=v[1]*t,P[2]=v[2]*t,P[3]=0,P[4]=v[4]*r,P[5]=v[5]*r,P[6]=v[6]*r,P[7]=0,P[8]=v[8]*s,P[9]=v[9]*s,P[10]=v[10]*s,P[11]=0,P[12]=0,P[13]=0,P[14]=0,P[15]=1,this}makeRotationFromEuler(A){let P=this.elements,v=A.x,t=A.y,r=A.z,s=Math.cos(v),D=Math.sin(v),i=Math.cos(t),o=Math.sin(t),a=Math.cos(r),c=Math.sin(r);if(A.order==="XYZ"){let w=s*a,n=s*c,Q=D*a,u=D*c;P[0]=i*a,P[4]=-i*c,P[8]=o,P[1]=n+Q*o,P[5]=w-u*o,P[9]=-D*i,P[2]=u-w*o,P[6]=Q+n*o,P[10]=s*i}else if(A.order==="YXZ"){let w=i*a,n=i*c,Q=o*a,u=o*c;P[0]=w+u*D,P[4]=Q*D-n,P[8]=s*o,P[1]=s*c,P[5]=s*a,P[9]=-D,P[2]=n*D-Q,P[6]=u+w*D,P[10]=s*i}else if(A.order==="ZXY"){let w=i*a,n=i*c,Q=o*a,u=o*c;P[0]=w-u*D,P[4]=-s*c,P[8]=Q+n*D,P[1]=n+Q*D,P[5]=s*a,P[9]=u-w*D,P[2]=-s*o,P[6]=D,P[10]=s*i}else if(A.order==="ZYX"){let w=s*a,n=s*c,Q=D*a,u=D*c;P[0]=i*a,P[4]=Q*o-n,P[8]=w*o+u,P[1]=i*c,P[5]=u*o+w,P[9]=n*o-Q,P[2]=-o,P[6]=D*i,P[10]=s*i}else if(A.order==="YZX"){let w=s*i,n=s*o,Q=D*i,u=D*o;P[0]=i*a,P[4]=u-w*c,P[8]=Q*c+n,P[1]=c,P[5]=s*a,P[9]=-D*a,P[2]=-o*a,P[6]=n*c+Q,P[10]=w-u*c}else if(A.order==="XZY"){let w=s*i,n=s*o,Q=D*i,u=D*o;P[0]=i*a,P[4]=-c,P[8]=o*a,P[1]=w*c+u,P[5]=s*a,P[9]=n*c-Q,P[2]=Q*c-n,P[6]=D*a,P[10]=u*c+w}return P[3]=0,P[7]=0,P[11]=0,P[12]=0,P[13]=0,P[14]=0,P[15]=1,this}makeRotationFromQuaternion(A){return this.compose(T7,A,l7)}lookAt(A,P,v){let t=this.elements;return M9.subVectors(A,P),M9.lengthSq()===0&&(M9.z=1),M9.normalize(),Wv.crossVectors(v,M9),Wv.lengthSq()===0&&(Math.abs(v.z)===1?M9.x+=1e-4:M9.z+=1e-4,M9.normalize(),Wv.crossVectors(v,M9)),Wv.normalize(),Vr.crossVectors(M9,Wv),t[0]=Wv.x,t[4]=Vr.x,t[8]=M9.x,t[1]=Wv.y,t[5]=Vr.y,t[9]=M9.y,t[2]=Wv.z,t[6]=Vr.z,t[10]=M9.z,this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,P){let v=A.elements,t=P.elements,r=this.elements,s=v[0],D=v[4],i=v[8],o=v[12],a=v[1],c=v[5],w=v[9],n=v[13],Q=v[2],u=v[6],C=v[10],g=v[14],B=v[3],b=v[7],z=v[11],l=v[15],I=t[0],E=t[4],T=t[8],y=t[12],M=t[1],j=t[5],S=t[9],m=t[13],U=t[2],Y=t[6],F=t[10],p=t[14],V=t[3],O=t[7],J=t[11],_=t[15];return r[0]=s*I+D*M+i*U+o*V,r[4]=s*E+D*j+i*Y+o*O,r[8]=s*T+D*S+i*F+o*J,r[12]=s*y+D*m+i*p+o*_,r[1]=a*I+c*M+w*U+n*V,r[5]=a*E+c*j+w*Y+n*O,r[9]=a*T+c*S+w*F+n*J,r[13]=a*y+c*m+w*p+n*_,r[2]=Q*I+u*M+C*U+g*V,r[6]=Q*E+u*j+C*Y+g*O,r[10]=Q*T+u*S+C*F+g*J,r[14]=Q*y+u*m+C*p+g*_,r[3]=B*I+b*M+z*U+l*V,r[7]=B*E+b*j+z*Y+l*O,r[11]=B*T+b*S+z*F+l*J,r[15]=B*y+b*m+z*p+l*_,this}multiplyScalar(A){let P=this.elements;return P[0]*=A,P[4]*=A,P[8]*=A,P[12]*=A,P[1]*=A,P[5]*=A,P[9]*=A,P[13]*=A,P[2]*=A,P[6]*=A,P[10]*=A,P[14]*=A,P[3]*=A,P[7]*=A,P[11]*=A,P[15]*=A,this}determinant(){let A=this.elements,P=A[0],v=A[4],t=A[8],r=A[12],s=A[1],D=A[5],i=A[9],o=A[13],a=A[2],c=A[6],w=A[10],n=A[14],Q=A[3],u=A[7],C=A[11],g=A[15],B=i*n-o*w,b=D*n-o*c,z=D*w-i*c,l=s*n-o*a,I=s*w-i*a,E=s*c-D*a;return P*(u*B-C*b+g*z)-v*(Q*B-C*l+g*I)+t*(Q*b-u*l+g*E)-r*(Q*z-u*I+C*E)}determinantAffine(){let A=this.elements,P=A[0],v=A[4],t=A[8],r=A[1],s=A[5],D=A[9],i=A[2],o=A[6],a=A[10];return P*(s*a-D*o)-v*(r*a-D*i)+t*(r*o-s*i)}transpose(){let A=this.elements,P;return P=A[1],A[1]=A[4],A[4]=P,P=A[2],A[2]=A[8],A[8]=P,P=A[6],A[6]=A[9],A[9]=P,P=A[3],A[3]=A[12],A[12]=P,P=A[7],A[7]=A[13],A[13]=P,P=A[11],A[11]=A[14],A[14]=P,this}setPosition(A,P,v){let t=this.elements;return A.isVector3?(t[12]=A.x,t[13]=A.y,t[14]=A.z):(t[12]=A,t[13]=P,t[14]=v),this}invert(){let A=this.elements,P=A[0],v=A[1],t=A[2],r=A[3],s=A[4],D=A[5],i=A[6],o=A[7],a=A[8],c=A[9],w=A[10],n=A[11],Q=A[12],u=A[13],C=A[14],g=A[15],B=P*D-v*s,b=P*i-t*s,z=P*o-r*s,l=v*i-t*D,I=v*o-r*D,E=t*o-r*i,T=a*u-c*Q,y=a*C-w*Q,M=a*g-n*Q,j=c*C-w*u,S=c*g-n*u,m=w*g-n*C,U=B*m-b*S+z*j+l*M-I*y+E*T;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/U;return A[0]=(D*m-i*S+o*j)*Y,A[1]=(t*S-v*m-r*j)*Y,A[2]=(u*E-C*I+g*l)*Y,A[3]=(w*I-c*E-n*l)*Y,A[4]=(i*M-s*m-o*y)*Y,A[5]=(P*m-t*M+r*y)*Y,A[6]=(C*z-Q*E-g*b)*Y,A[7]=(a*E-w*z+n*b)*Y,A[8]=(s*S-D*M+o*T)*Y,A[9]=(v*M-P*S-r*T)*Y,A[10]=(Q*I-u*z+g*B)*Y,A[11]=(c*z-a*I-n*B)*Y,A[12]=(D*y-s*j-i*T)*Y,A[13]=(P*j-v*y+t*T)*Y,A[14]=(u*b-Q*l-C*B)*Y,A[15]=(a*l-c*b+w*B)*Y,this}scale(A){let P=this.elements,v=A.x,t=A.y,r=A.z;return P[0]*=v,P[4]*=t,P[8]*=r,P[1]*=v,P[5]*=t,P[9]*=r,P[2]*=v,P[6]*=t,P[10]*=r,P[3]*=v,P[7]*=t,P[11]*=r,this}getMaxScaleOnAxis(){let A=this.elements,P=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],v=A[4]*A[4]+A[5]*A[5]+A[6]*A[6],t=A[8]*A[8]+A[9]*A[9]+A[10]*A[10];return Math.sqrt(Math.max(P,v,t))}makeTranslation(A,P,v){return A.isVector3?this.set(1,0,0,A.x,0,1,0,A.y,0,0,1,A.z,0,0,0,1):this.set(1,0,0,A,0,1,0,P,0,0,1,v,0,0,0,1),this}makeRotationX(A){let P=Math.cos(A),v=Math.sin(A);return this.set(1,0,0,0,0,P,-v,0,0,v,P,0,0,0,0,1),this}makeRotationY(A){let P=Math.cos(A),v=Math.sin(A);return this.set(P,0,v,0,0,1,0,0,-v,0,P,0,0,0,0,1),this}makeRotationZ(A){let P=Math.cos(A),v=Math.sin(A);return this.set(P,-v,0,0,v,P,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(A,P){let v=Math.cos(P),t=Math.sin(P),r=1-v,s=A.x,D=A.y,i=A.z,o=r*s,a=r*D;return this.set(o*s+v,o*D-t*i,o*i+t*D,0,o*D+t*i,a*D+v,a*i-t*s,0,o*i-t*D,a*i+t*s,r*i*i+v,0,0,0,0,1),this}makeScale(A,P,v){return this.set(A,0,0,0,0,P,0,0,0,0,v,0,0,0,0,1),this}makeShear(A,P,v,t,r,s){return this.set(1,v,r,0,A,1,s,0,P,t,1,0,0,0,0,1),this}compose(A,P,v){let t=this.elements,r=P._x,s=P._y,D=P._z,i=P._w,o=r+r,a=s+s,c=D+D,w=r*o,n=r*a,Q=r*c,u=s*a,C=s*c,g=D*c,B=i*o,b=i*a,z=i*c,l=v.x,I=v.y,E=v.z;return t[0]=(1-(u+g))*l,t[1]=(n+z)*l,t[2]=(Q-b)*l,t[3]=0,t[4]=(n-z)*I,t[5]=(1-(w+g))*I,t[6]=(C+B)*I,t[7]=0,t[8]=(Q+b)*E,t[9]=(C-B)*E,t[10]=(1-(w+u))*E,t[11]=0,t[12]=A.x,t[13]=A.y,t[14]=A.z,t[15]=1,this}decompose(A,P,v){let t=this.elements;A.x=t[12],A.y=t[13],A.z=t[14];let r=this.determinantAffine();if(r===0)return v.set(1,1,1),P.identity(),this;let s=Fe.set(t[0],t[1],t[2]).length(),D=Fe.set(t[4],t[5],t[6]).length(),i=Fe.set(t[8],t[9],t[10]).length();r<0&&(s=-s),q9.copy(this);let o=1/s,a=1/D,c=1/i;return q9.elements[0]*=o,q9.elements[1]*=o,q9.elements[2]*=o,q9.elements[4]*=a,q9.elements[5]*=a,q9.elements[6]*=a,q9.elements[8]*=c,q9.elements[9]*=c,q9.elements[10]*=c,P.setFromRotationMatrix(q9),v.x=s,v.y=D,v.z=i,this}makePerspective(A,P,v,t,r,s,D=G9,i=!1){let o=this.elements,a=2*r/(P-A),c=2*r/(v-t),w=(P+A)/(P-A),n=(v+t)/(v-t),Q,u;if(i)Q=r/(s-r),u=s*r/(s-r);else if(D===G9)Q=-(s+r)/(s-r),u=-2*s*r/(s-r);else if(D===et)Q=-s/(s-r),u=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+D);return o[0]=a,o[4]=0,o[8]=w,o[12]=0,o[1]=0,o[5]=c,o[9]=n,o[13]=0,o[2]=0,o[6]=0,o[10]=Q,o[14]=u,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(A,P,v,t,r,s,D=G9,i=!1){let o=this.elements,a=2/(P-A),c=2/(v-t),w=-(P+A)/(P-A),n=-(v+t)/(v-t),Q,u;if(i)Q=1/(s-r),u=s/(s-r);else if(D===G9)Q=-2/(s-r),u=-(s+r)/(s-r);else if(D===et)Q=-1/(s-r),u=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+D);return o[0]=a,o[4]=0,o[8]=0,o[12]=w,o[1]=0,o[5]=c,o[9]=0,o[13]=n,o[2]=0,o[6]=0,o[10]=Q,o[14]=u,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(A){let P=this.elements,v=A.elements;for(let t=0;t<16;t++)if(P[t]!==v[t])return!1;return!0}fromArray(A,P=0){for(let v=0;v<16;v++)this.elements[v]=A[v+P];return this}toArray(A=[],P=0){let v=this.elements;return A[P]=v[0],A[P+1]=v[1],A[P+2]=v[2],A[P+3]=v[3],A[P+4]=v[4],A[P+5]=v[5],A[P+6]=v[6],A[P+7]=v[7],A[P+8]=v[8],A[P+9]=v[9],A[P+10]=v[10],A[P+11]=v[11],A[P+12]=v[12],A[P+13]=v[13],A[P+14]=v[14],A[P+15]=v[15],A}},Fe=new k,q9=new VA,T7=new k(0,0,0),l7=new k(1,1,1),Wv=new k,Vr=new k,M9=new k,Aa=new VA,Pa=new YP,tv=class e{constructor(A=0,P=0,v=0,t=e.DEFAULT_ORDER){this.isEuler=!0,this._x=A,this._y=P,this._z=v,this._order=t}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get order(){return this._order}set order(A){this._order=A,this._onChangeCallback()}set(A,P,v,t=this._order){return this._x=A,this._y=P,this._z=v,this._order=t,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(A){return this._x=A._x,this._y=A._y,this._z=A._z,this._order=A._order,this._onChangeCallback(),this}setFromRotationMatrix(A,P=this._order,v=!0){let t=A.elements,r=t[0],s=t[4],D=t[8],i=t[1],o=t[5],a=t[9],c=t[2],w=t[6],n=t[10];switch(P){case"XYZ":this._y=Math.asin(iP(D,-1,1)),Math.abs(D)<.9999999?(this._x=Math.atan2(-a,n),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(w,o),this._z=0);break;case"YXZ":this._x=Math.asin(-iP(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(D,n),this._z=Math.atan2(i,o)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(iP(w,-1,1)),Math.abs(w)<.9999999?(this._y=Math.atan2(-c,n),this._z=Math.atan2(-s,o)):(this._y=0,this._z=Math.atan2(i,r));break;case"ZYX":this._y=Math.asin(-iP(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(w,n),this._z=Math.atan2(i,r)):(this._x=0,this._z=Math.atan2(-s,o));break;case"YZX":this._z=Math.asin(iP(i,-1,1)),Math.abs(i)<.9999999?(this._x=Math.atan2(-a,o),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(D,n));break;case"XZY":this._z=Math.asin(-iP(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(w,o),this._y=Math.atan2(D,r)):(this._x=Math.atan2(-a,n),this._y=0);break;default:GA("Euler: .setFromRotationMatrix() encountered an unknown order: "+P)}return this._order=P,v===!0&&this._onChangeCallback(),this}setFromQuaternion(A,P,v){return Aa.makeRotationFromQuaternion(A),this.setFromRotationMatrix(Aa,P,v)}setFromVector3(A,P=this._order){return this.set(A.x,A.y,A.z,P)}reorder(A){return Pa.setFromEuler(this),this.setFromQuaternion(Pa,A)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._order===this._order}fromArray(A){return this._x=A[0],this._y=A[1],this._z=A[2],A[3]!==void 0&&(this._order=A[3]),this._onChangeCallback(),this}toArray(A=[],P=0){return A[P]=this._x,A[P+1]=this._y,A[P+2]=this._z,A[P+3]=this._order,A}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tv.DEFAULT_ORDER="XYZ";var $t=class{constructor(){this.mask=1}set(A){this.mask=(1<<A|0)>>>0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}isEnabled(A){return(this.mask&(1<<A|0))!==0}},L7=0,va=new k,Oe=new YP,Cv=new VA,Hr=new k,pt=new k,I7=new k,h7=new YP,ea=new k(1,0,0),ta=new k(0,1,0),ra=new k(0,0,1),sa={type:"added"},M7={type:"removed"},qe={type:"childadded",child:null},BD={type:"childremoved",child:null},mP=class e extends ev{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:L7++}),this.uuid=X9(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let A=new k,P=new tv,v=new YP,t=new k(1,1,1);function r(){v.setFromEuler(P,!1)}function s(){P.setFromQuaternion(v,void 0,!1)}P._onChange(r),v._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:A},rotation:{configurable:!0,enumerable:!0,value:P},quaternion:{configurable:!0,enumerable:!0,value:v},scale:{configurable:!0,enumerable:!0,value:t},modelViewMatrix:{value:new VA},normalMatrix:{value:new JA}}),this.matrix=new VA,this.matrixWorld=new VA,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $t,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(A){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(A),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(A){return this.quaternion.premultiply(A),this}setRotationFromAxisAngle(A,P){this.quaternion.setFromAxisAngle(A,P)}setRotationFromEuler(A){this.quaternion.setFromEuler(A,!0)}setRotationFromMatrix(A){this.quaternion.setFromRotationMatrix(A)}setRotationFromQuaternion(A){this.quaternion.copy(A)}rotateOnAxis(A,P){return Oe.setFromAxisAngle(A,P),this.quaternion.multiply(Oe),this}rotateOnWorldAxis(A,P){return Oe.setFromAxisAngle(A,P),this.quaternion.premultiply(Oe),this}rotateX(A){return this.rotateOnAxis(ea,A)}rotateY(A){return this.rotateOnAxis(ta,A)}rotateZ(A){return this.rotateOnAxis(ra,A)}translateOnAxis(A,P){return va.copy(A).applyQuaternion(this.quaternion),this.position.add(va.multiplyScalar(P)),this}translateX(A){return this.translateOnAxis(ea,A)}translateY(A){return this.translateOnAxis(ta,A)}translateZ(A){return this.translateOnAxis(ra,A)}localToWorld(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(this.matrixWorld)}worldToLocal(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(Cv.copy(this.matrixWorld).invert())}lookAt(A,P,v){A.isVector3?Hr.copy(A):Hr.set(A,P,v);let t=this.parent;this.updateWorldMatrix(!0,!1),pt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cv.lookAt(pt,Hr,this.up):Cv.lookAt(Hr,pt,this.up),this.quaternion.setFromRotationMatrix(Cv),t&&(Cv.extractRotation(t.matrixWorld),Oe.setFromRotationMatrix(Cv),this.quaternion.premultiply(Oe.invert()))}add(A){if(arguments.length>1){for(let P=0;P<arguments.length;P++)this.add(arguments[P]);return this}return A===this?(ZA("Object3D.add: object can't be added as a child of itself.",A),this):(A&&A.isObject3D?(A.removeFromParent(),A.parent=this,this.children.push(A),A.dispatchEvent(sa),qe.child=A,this.dispatchEvent(qe),qe.child=null):ZA("Object3D.add: object not an instance of THREE.Object3D.",A),this)}remove(A){if(arguments.length>1){for(let v=0;v<arguments.length;v++)this.remove(arguments[v]);return this}let P=this.children.indexOf(A);return P!==-1&&(A.parent=null,this.children.splice(P,1),A.dispatchEvent(M7),BD.child=A,this.dispatchEvent(BD),BD.child=null),this}removeFromParent(){let A=this.parent;return A!==null&&A.remove(this),this}clear(){return this.remove(...this.children)}attach(A){return this.updateWorldMatrix(!0,!1),Cv.copy(this.matrixWorld).invert(),A.parent!==null&&(A.parent.updateWorldMatrix(!0,!1),Cv.multiply(A.parent.matrixWorld)),A.applyMatrix4(Cv),A.removeFromParent(),A.parent=this,this.children.push(A),A.updateWorldMatrix(!1,!0),A.dispatchEvent(sa),qe.child=A,this.dispatchEvent(qe),qe.child=null,this}getObjectById(A){return this.getObjectByProperty("id",A)}getObjectByName(A){return this.getObjectByProperty("name",A)}getObjectByProperty(A,P){if(this[A]===P)return this;for(let v=0,t=this.children.length;v<t;v++){let s=this.children[v].getObjectByProperty(A,P);if(s!==void 0)return s}}getObjectsByProperty(A,P,v=[]){this[A]===P&&v.push(this);let t=this.children;for(let r=0,s=t.length;r<s;r++)t[r].getObjectsByProperty(A,P,v);return v}getWorldPosition(A){return this.updateWorldMatrix(!0,!1),A.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pt,A,I7),A}getWorldScale(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pt,h7,A),A}getWorldDirection(A){this.updateWorldMatrix(!0,!1);let P=this.matrixWorld.elements;return A.set(P[8],P[9],P[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(A){A(this);let P=this.children;for(let v=0,t=P.length;v<t;v++)P[v].traverse(A)}traverseVisible(A){if(this.visible===!1)return;A(this);let P=this.children;for(let v=0,t=P.length;v<t;v++)P[v].traverseVisible(A)}traverseAncestors(A){let P=this.parent;P!==null&&(A(P),P.traverseAncestors(A))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let A=this.pivot;if(A!==null){let P=A.x,v=A.y,t=A.z,r=this.matrix.elements;r[12]+=P-r[0]*P-r[4]*v-r[8]*t,r[13]+=v-r[1]*P-r[5]*v-r[9]*t,r[14]+=t-r[2]*P-r[6]*v-r[10]*t}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(A){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0);let P=this.children;for(let v=0,t=P.length;v<t;v++)P[v].updateMatrixWorld(A)}updateWorldMatrix(A,P,v=!1){let t=this.parent;if(A===!0&&t!==null&&t.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||v)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,v=!0),P===!0){let r=this.children;for(let s=0,D=r.length;s<D;s++)r[s].updateWorldMatrix(!1,!0,v)}}toJSON(A){let P=A===void 0||typeof A=="string",v={};P&&(A={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},v.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let t={};t.uuid=this.uuid,t.type=this.type,t.name=this.name,t.castShadow=this.castShadow,t.receiveShadow=this.receiveShadow,t.visible=this.visible,t.frustumCulled=this.frustumCulled,t.renderOrder=this.renderOrder,t.static=this.static,t.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(t.userData=this.userData),t.layers=this.layers.mask,t.matrix=this.matrix.toArray(),t.up=this.up.toArray(),this.pivot!==null&&(t.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(t.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(t.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(t.type="InstancedMesh",t.count=this.count,t.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(t.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(t.type="BatchedMesh",t.perObjectFrustumCulled=this.perObjectFrustumCulled,t.sortObjects=this.sortObjects,t.drawRanges=this._drawRanges,t.reservedRanges=this._reservedRanges,t.geometryInfo=this._geometryInfo.map(D=>({...D,boundingBox:D.boundingBox?D.boundingBox.toJSON():void 0,boundingSphere:D.boundingSphere?D.boundingSphere.toJSON():void 0})),t.instanceInfo=this._instanceInfo.map(D=>({...D})),t.availableInstanceIds=this._availableInstanceIds.slice(),t.availableGeometryIds=this._availableGeometryIds.slice(),t.nextIndexStart=this._nextIndexStart,t.nextVertexStart=this._nextVertexStart,t.geometryCount=this._geometryCount,t.maxInstanceCount=this._maxInstanceCount,t.maxVertexCount=this._maxVertexCount,t.maxIndexCount=this._maxIndexCount,t.geometryInitialized=this._geometryInitialized,t.matricesTexture=this._matricesTexture.toJSON(A),t.indirectTexture=this._indirectTexture.toJSON(A),this._colorsTexture!==null&&(t.colorsTexture=this._colorsTexture.toJSON(A)),this.boundingSphere!==null&&(t.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(t.boundingBox=this.boundingBox.toJSON()));function r(D,i){return D[i.uuid]===void 0&&(D[i.uuid]=i.toJSON(A)),i.uuid}if(this.isScene)this.background&&(this.background.isColor?t.background=this.background.toJSON():this.background.isTexture&&(t.background=this.background.toJSON(A).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(t.environment=this.environment.toJSON(A).uuid);else if(this.isMesh||this.isLine||this.isPoints){t.geometry=r(A.geometries,this.geometry);let D=this.geometry.parameters;if(D!==void 0&&D.shapes!==void 0){let i=D.shapes;if(Array.isArray(i))for(let o=0,a=i.length;o<a;o++){let c=i[o];r(A.shapes,c)}else r(A.shapes,i)}}if(this.isSkinnedMesh&&(t.bindMode=this.bindMode,t.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(A.skeletons,this.skeleton),t.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let D=[];for(let i=0,o=this.material.length;i<o;i++)D.push(r(A.materials,this.material[i]));t.material=D}else t.material=r(A.materials,this.material);if(this.children.length>0){t.children=[];for(let D=0;D<this.children.length;D++)t.children.push(this.children[D].toJSON(A).object)}if(this.animations.length>0){t.animations=[];for(let D=0;D<this.animations.length;D++){let i=this.animations[D];t.animations.push(r(A.animations,i))}}if(P){let D=s(A.geometries),i=s(A.materials),o=s(A.textures),a=s(A.images),c=s(A.shapes),w=s(A.skeletons),n=s(A.animations),Q=s(A.nodes);D.length>0&&(v.geometries=D),i.length>0&&(v.materials=i),o.length>0&&(v.textures=o),a.length>0&&(v.images=a),c.length>0&&(v.shapes=c),w.length>0&&(v.skeletons=w),n.length>0&&(v.animations=n),Q.length>0&&(v.nodes=Q)}return v.object=t,v;function s(D){let i=[];for(let o in D){let a=D[o];delete a.metadata,i.push(a)}return i}}clone(A){return new this.constructor().copy(this,A)}copy(A,P=!0){if(this.name=A.name,this.up.copy(A.up),this.position.copy(A.position),this.rotation.order=A.rotation.order,this.quaternion.copy(A.quaternion),this.scale.copy(A.scale),this.pivot=A.pivot!==null?A.pivot.clone():null,this.matrix.copy(A.matrix),this.matrixWorld.copy(A.matrixWorld),this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrixWorldAutoUpdate=A.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=A.matrixWorldNeedsUpdate,this.layers.mask=A.layers.mask,this.visible=A.visible,this.castShadow=A.castShadow,this.receiveShadow=A.receiveShadow,this.frustumCulled=A.frustumCulled,this.renderOrder=A.renderOrder,this.static=A.static,this.animations=A.animations.slice(),this.userData=JSON.parse(JSON.stringify(A.userData)),P===!0)for(let v=0;v<A.children.length;v++){let t=A.children[v];this.add(t.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};mP.DEFAULT_UP=new k(0,1,0);mP.DEFAULT_MATRIX_AUTO_UPDATE=!0;mP.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var C9=class extends mP{constructor(){super(),this.isGroup=!0,this.type="Group"}},U7={type:"move"},Dt=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new C9,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new C9,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new C9,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(A){return this._targetRay!==null&&this._targetRay.dispatchEvent(A),this._grip!==null&&this._grip.dispatchEvent(A),this._hand!==null&&this._hand.dispatchEvent(A),this}connect(A){if(A&&A.hand){let P=this._hand;if(P)for(let v of A.hand.values())this._getHandJoint(P,v)}return this.dispatchEvent({type:"connected",data:A}),this}disconnect(A){return this.dispatchEvent({type:"disconnected",data:A}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(A,P,v){let t=null,r=null,s=null,D=this._targetRay,i=this._grip,o=this._hand;if(A&&P.session.visibilityState!=="visible-blurred"){if(o&&A.hand){s=!0;for(let u of A.hand.values()){let C=P.getJointPose(u,v),g=this._getHandJoint(o,u);C!==null&&(g.matrix.fromArray(C.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=C.radius),g.visible=C!==null}let a=o.joints["index-finger-tip"],c=o.joints["thumb-tip"],w=a.position.distanceTo(c.position),n=.02,Q=.005;o.inputState.pinching&&w>n+Q?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:A.handedness,target:this})):!o.inputState.pinching&&w<=n-Q&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:A.handedness,target:this}))}else i!==null&&A.gripSpace&&(r=P.getPose(A.gripSpace,v),r!==null&&(i.matrix.fromArray(r.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,r.linearVelocity?(i.hasLinearVelocity=!0,i.linearVelocity.copy(r.linearVelocity)):i.hasLinearVelocity=!1,r.angularVelocity?(i.hasAngularVelocity=!0,i.angularVelocity.copy(r.angularVelocity)):i.hasAngularVelocity=!1,i.eventsEnabled&&i.dispatchEvent({type:"gripUpdated",data:A,target:this})));D!==null&&(t=P.getPose(A.targetRaySpace,v),t===null&&r!==null&&(t=r),t!==null&&(D.matrix.fromArray(t.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.matrixWorldNeedsUpdate=!0,t.linearVelocity?(D.hasLinearVelocity=!0,D.linearVelocity.copy(t.linearVelocity)):D.hasLinearVelocity=!1,t.angularVelocity?(D.hasAngularVelocity=!0,D.angularVelocity.copy(t.angularVelocity)):D.hasAngularVelocity=!1,this.dispatchEvent(U7)))}return D!==null&&(D.visible=t!==null),i!==null&&(i.visible=r!==null),o!==null&&(o.visible=s!==null),this}_getHandJoint(A,P){if(A.joints[P.jointName]===void 0){let v=new C9;v.matrixAutoUpdate=!1,v.visible=!1,A.joints[P.jointName]=v,A.add(v)}return A.joints[P.jointName]}},L0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sv={h:0,s:0,l:0},Jr={h:0,s:0,l:0};function zD(e,A,P){return P<0&&(P+=1),P>1&&(P-=1),P<1/6?e+(A-e)*6*P:P<1/2?A:P<2/3?e+(A-e)*6*(2/3-P):e}var YA=class{constructor(A,P,v){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(A,P,v)}set(A,P,v){if(P===void 0&&v===void 0){let t=A;t&&t.isColor?this.copy(t):typeof t=="number"?this.setHex(t):typeof t=="string"&&this.setStyle(t)}else this.setRGB(A,P,v);return this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A,P=BP){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,tP.colorSpaceToWorking(this,P),this}setRGB(A,P,v,t=tP.workingColorSpace){return this.r=A,this.g=P,this.b=v,tP.colorSpaceToWorking(this,t),this}setHSL(A,P,v,t=tP.workingColorSpace){if(A=hi(A,1),P=iP(P,0,1),v=iP(v,0,1),P===0)this.r=this.g=this.b=v;else{let r=v<=.5?v*(1+P):v+P-v*P,s=2*v-r;this.r=zD(s,r,A+1/3),this.g=zD(s,r,A),this.b=zD(s,r,A-1/3)}return tP.colorSpaceToWorking(this,t),this}setStyle(A,P=BP){function v(r){r!==void 0&&parseFloat(r)<1&&GA("Color: Alpha component of "+A+" will be ignored.")}let t;if(t=/^(\w+)\(([^\)]*)\)/.exec(A)){let r,s=t[1],D=t[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(D))return v(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,P);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(D))return v(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,P);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(D))return v(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,P);break;default:GA("Color: Unknown color model "+A)}}else if(t=/^\#([A-Fa-f\d]+)$/.exec(A)){let r=t[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,P);if(s===6)return this.setHex(parseInt(r,16),P);GA("Color: Invalid hex color "+A)}else if(A&&A.length>0)return this.setColorName(A,P);return this}setColorName(A,P=BP){let v=L0[A.toLowerCase()];return v!==void 0?this.setHex(v,P):GA("Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copySRGBToLinear(A){return this.r=Ev(A.r),this.g=Ev(A.g),this.b=Ev(A.b),this}copyLinearToSRGB(A){return this.r=At(A.r),this.g=At(A.g),this.b=At(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(A=BP){return tP.workingToColorSpace(a9.copy(this),A),Math.round(iP(a9.r*255,0,255))*65536+Math.round(iP(a9.g*255,0,255))*256+Math.round(iP(a9.b*255,0,255))}getHexString(A=BP){return("000000"+this.getHex(A).toString(16)).slice(-6)}getHSL(A,P=tP.workingColorSpace){tP.workingToColorSpace(a9.copy(this),P);let v=a9.r,t=a9.g,r=a9.b,s=Math.max(v,t,r),D=Math.min(v,t,r),i,o,a=(D+s)/2;if(D===s)i=0,o=0;else{let c=s-D;switch(o=a<=.5?c/(s+D):c/(2-s-D),s){case v:i=(t-r)/c+(t<r?6:0);break;case t:i=(r-v)/c+2;break;case r:i=(v-t)/c+4;break}i/=6}return A.h=i,A.s=o,A.l=a,A}getRGB(A,P=tP.workingColorSpace){return tP.workingToColorSpace(a9.copy(this),P),A.r=a9.r,A.g=a9.g,A.b=a9.b,A}getStyle(A=BP){tP.workingToColorSpace(a9.copy(this),A);let P=a9.r,v=a9.g,t=a9.b;return A!==BP?`color(${A} ${P.toFixed(3)} ${v.toFixed(3)} ${t.toFixed(3)})`:`rgb(${Math.round(P*255)},${Math.round(v*255)},${Math.round(t*255)})`}offsetHSL(A,P,v){return this.getHSL(Sv),this.setHSL(Sv.h+A,Sv.s+P,Sv.l+v)}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,P){return this.r=A.r+P.r,this.g=A.g+P.g,this.b=A.b+P.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,P){return this.r+=(A.r-this.r)*P,this.g+=(A.g-this.g)*P,this.b+=(A.b-this.b)*P,this}lerpColors(A,P,v){return this.r=A.r+(P.r-A.r)*v,this.g=A.g+(P.g-A.g)*v,this.b=A.b+(P.b-A.b)*v,this}lerpHSL(A,P){this.getHSL(Sv),A.getHSL(Jr);let v=Vt(Sv.h,Jr.h,P),t=Vt(Sv.s,Jr.s,P),r=Vt(Sv.l,Jr.l,P);return this.setHSL(v,t,r),this}setFromVector3(A){return this.r=A.x,this.g=A.y,this.b=A.z,this}applyMatrix3(A){let P=this.r,v=this.g,t=this.b,r=A.elements;return this.r=r[0]*P+r[3]*v+r[6]*t,this.g=r[1]*P+r[4]*v+r[7]*t,this.b=r[2]*P+r[5]*v+r[8]*t,this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,P=0){return this.r=A[P],this.g=A[P+1],this.b=A[P+2],this}toArray(A=[],P=0){return A[P]=this.r,A[P+1]=this.g,A[P+2]=this.b,A}fromBufferAttribute(A,P){return this.r=A.getX(P),this.g=A.getY(P),this.b=A.getZ(P),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},a9=new YA;YA.NAMES=L0;var Zv=class e{constructor(A,P=1,v=1e3){this.isFog=!0,this.name="",this.color=new YA(A),this.near=P,this.far=v}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vv=class extends mP{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tv,this.environmentIntensity=1,this.environmentRotation=new tv,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,P){return super.copy(A,P),this.background=A.background!==null?A.background.clone():null,this.environment=A.environment!==null?A.environment.clone():null,this.fog=A.fog!==null?A.fog.clone():null,this.backgroundBlurriness=A.backgroundBlurriness,this.backgroundIntensity=A.backgroundIntensity,this.backgroundRotation.copy(A.backgroundRotation),this.environmentIntensity=A.environmentIntensity,this.environmentRotation.copy(A.environmentRotation),this.overrideMaterial=A.overrideMaterial!==null?A.overrideMaterial.clone():null,this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){let P=super.toJSON(A);return this.fog!==null&&(P.object.fog=this.fog.toJSON()),P.object.backgroundBlurriness=this.backgroundBlurriness,P.object.backgroundIntensity=this.backgroundIntensity,P.object.backgroundRotation=this.backgroundRotation.toArray(),P.object.environmentIntensity=this.environmentIntensity,P.object.environmentRotation=this.environmentRotation.toArray(),P}},R9=new k,Qv=new k,uD=new k,Bv=new k,Re=new k,Ke=new k,Da=new k,bD=new k,ED=new k,TD=new k,lD=new LP,LD=new LP,ID=new LP,Kv=class e{constructor(A=new k,P=new k,v=new k){this.a=A,this.b=P,this.c=v}static getNormal(A,P,v,t){t.subVectors(v,P),R9.subVectors(A,P),t.cross(R9);let r=t.lengthSq();return r>0?t.multiplyScalar(1/Math.sqrt(r)):t.set(0,0,0)}static getBarycoord(A,P,v,t,r){R9.subVectors(t,P),Qv.subVectors(v,P),uD.subVectors(A,P);let s=R9.dot(R9),D=R9.dot(Qv),i=R9.dot(uD),o=Qv.dot(Qv),a=Qv.dot(uD),c=s*o-D*D;if(c===0)return r.set(0,0,0),null;let w=1/c,n=(o*i-D*a)*w,Q=(s*a-D*i)*w;return r.set(1-n-Q,Q,n)}static containsPoint(A,P,v,t){return this.getBarycoord(A,P,v,t,Bv)===null?!1:Bv.x>=0&&Bv.y>=0&&Bv.x+Bv.y<=1}static getInterpolation(A,P,v,t,r,s,D,i){return this.getBarycoord(A,P,v,t,Bv)===null?(i.x=0,i.y=0,"z"in i&&(i.z=0),"w"in i&&(i.w=0),null):(i.setScalar(0),i.addScaledVector(r,Bv.x),i.addScaledVector(s,Bv.y),i.addScaledVector(D,Bv.z),i)}static getInterpolatedAttribute(A,P,v,t,r,s){return lD.setScalar(0),LD.setScalar(0),ID.setScalar(0),lD.fromBufferAttribute(A,P),LD.fromBufferAttribute(A,v),ID.fromBufferAttribute(A,t),s.setScalar(0),s.addScaledVector(lD,r.x),s.addScaledVector(LD,r.y),s.addScaledVector(ID,r.z),s}static isFrontFacing(A,P,v,t){return R9.subVectors(v,P),Qv.subVectors(A,P),R9.cross(Qv).dot(t)<0}set(A,P,v){return this.a.copy(A),this.b.copy(P),this.c.copy(v),this}setFromPointsAndIndices(A,P,v,t){return this.a.copy(A[P]),this.b.copy(A[v]),this.c.copy(A[t]),this}setFromAttributeAndIndices(A,P,v,t){return this.a.fromBufferAttribute(A,P),this.b.fromBufferAttribute(A,v),this.c.fromBufferAttribute(A,t),this}clone(){return new this.constructor().copy(this)}copy(A){return this.a.copy(A.a),this.b.copy(A.b),this.c.copy(A.c),this}getArea(){return R9.subVectors(this.c,this.b),Qv.subVectors(this.a,this.b),R9.cross(Qv).length()*.5}getMidpoint(A){return A.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(A){return e.getNormal(this.a,this.b,this.c,A)}getPlane(A){return A.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(A,P){return e.getBarycoord(A,this.a,this.b,this.c,P)}getInterpolation(A,P,v,t,r){return e.getInterpolation(A,this.a,this.b,this.c,P,v,t,r)}containsPoint(A){return e.containsPoint(A,this.a,this.b,this.c)}isFrontFacing(A){return e.isFrontFacing(this.a,this.b,this.c,A)}intersectsBox(A){return A.intersectsTriangle(this)}closestPointToPoint(A,P){let v=this.a,t=this.b,r=this.c,s,D;Re.subVectors(t,v),Ke.subVectors(r,v),bD.subVectors(A,v);let i=Re.dot(bD),o=Ke.dot(bD);if(i<=0&&o<=0)return P.copy(v);ED.subVectors(A,t);let a=Re.dot(ED),c=Ke.dot(ED);if(a>=0&&c<=a)return P.copy(t);let w=i*c-a*o;if(w<=0&&i>=0&&a<=0&&i-a>0)return s=i/(i-a),P.copy(v).addScaledVector(Re,s);TD.subVectors(A,r);let n=Re.dot(TD),Q=Ke.dot(TD);if(Q>=0&&n<=Q)return P.copy(r);let u=n*o-i*Q;if(u<=0&&o>=0&&Q<=0)return D=o/(o-Q),P.copy(v).addScaledVector(Ke,D);let C=a*Q-n*c;if(C<=0&&c-a>=0&&n-Q>=0)return Da.subVectors(r,t),D=(c-a)/(c-a+(n-Q)),P.copy(t).addScaledVector(Da,D);let g=1/(C+u+w);return s=u*g,D=w*g,P.copy(v).addScaledVector(Re,s).addScaledVector(Ke,D)}equals(A){return A.a.equals(this.a)&&A.b.equals(this.b)&&A.c.equals(this.c)}},B9=class{constructor(A=new k(1/0,1/0,1/0),P=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=A,this.max=P}set(A,P){return this.min.copy(A),this.max.copy(P),this}setFromArray(A){this.makeEmpty();for(let P=0,v=A.length;P<v;P+=3)this.expandByPoint(K9.fromArray(A,P));return this}setFromBufferAttribute(A){this.makeEmpty();for(let P=0,v=A.count;P<v;P++)this.expandByPoint(K9.fromBufferAttribute(A,P));return this}setFromPoints(A){this.makeEmpty();for(let P=0,v=A.length;P<v;P++)this.expandByPoint(A[P]);return this}setFromCenterAndSize(A,P){let v=K9.copy(P).multiplyScalar(.5);return this.min.copy(A).sub(v),this.max.copy(A).add(v),this}setFromObject(A,P=!1){return this.makeEmpty(),this.expandByObject(A,P)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A,P=!1){A.updateWorldMatrix(!1,!1);let v=A.geometry;if(v!==void 0){let r=v.getAttribute("position");if(P===!0&&r!==void 0&&A.isInstancedMesh!==!0&&A.isBatchedMesh!==!0)for(let s=0,D=r.count;s<D;s++)A.isMesh===!0?A.getVertexPosition(s,K9):K9.fromBufferAttribute(r,s),K9.applyMatrix4(A.matrixWorld),this.expandByPoint(K9);else A.boundingBox!==void 0?(A.boundingBox===null&&A.computeBoundingBox(),Nr.copy(A.boundingBox)):(v.boundingBox===null&&v.computeBoundingBox(),Nr.copy(v.boundingBox)),Nr.applyMatrix4(A.matrixWorld),this.union(Nr)}let t=A.children;for(let r=0,s=t.length;r<s;r++)this.expandByObject(t[r],P);return this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y&&A.z>=this.min.z&&A.z<=this.max.z}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,P){return P.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y&&A.max.z>=this.min.z&&A.min.z<=this.max.z}intersectsSphere(A){return this.clampPoint(A.center,K9),K9.distanceToSquared(A.center)<=A.radius*A.radius}intersectsPlane(A){let P,v;return A.normal.x>0?(P=A.normal.x*this.min.x,v=A.normal.x*this.max.x):(P=A.normal.x*this.max.x,v=A.normal.x*this.min.x),A.normal.y>0?(P+=A.normal.y*this.min.y,v+=A.normal.y*this.max.y):(P+=A.normal.y*this.max.y,v+=A.normal.y*this.min.y),A.normal.z>0?(P+=A.normal.z*this.min.z,v+=A.normal.z*this.max.z):(P+=A.normal.z*this.max.z,v+=A.normal.z*this.min.z),P<=-A.constant&&v>=-A.constant}intersectsTriangle(A){if(this.isEmpty())return!1;this.getCenter(Gt),Xr.subVectors(this.max,Gt),Ze.subVectors(A.a,Gt),Ve.subVectors(A.b,Gt),He.subVectors(A.c,Gt),Fv.subVectors(Ve,Ze),Ov.subVectors(He,Ve),oe.subVectors(Ze,He);let P=[0,-Fv.z,Fv.y,0,-Ov.z,Ov.y,0,-oe.z,oe.y,Fv.z,0,-Fv.x,Ov.z,0,-Ov.x,oe.z,0,-oe.x,-Fv.y,Fv.x,0,-Ov.y,Ov.x,0,-oe.y,oe.x,0];return!hD(P,Ze,Ve,He,Xr)||(P=[1,0,0,0,1,0,0,0,1],!hD(P,Ze,Ve,He,Xr))?!1:(_r.crossVectors(Fv,Ov),P=[_r.x,_r.y,_r.z],hD(P,Ze,Ve,He,Xr))}clampPoint(A,P){return P.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,K9).distanceTo(A)}getBoundingSphere(A){return this.isEmpty()?A.makeEmpty():(this.getCenter(A.center),A.radius=this.getSize(K9).length()*.5),A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(zv[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),zv[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),zv[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),zv[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),zv[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),zv[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),zv[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),zv[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(zv),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(A){return this.min.fromArray(A.min),this.max.fromArray(A.max),this}},zv=[new k,new k,new k,new k,new k,new k,new k,new k],K9=new k,Nr=new B9,Ze=new k,Ve=new k,He=new k,Fv=new k,Ov=new k,oe=new k,Gt=new k,Xr=new k,_r=new k,ae=new k;function hD(e,A,P,v,t){for(let r=0,s=e.length-3;r<=s;r+=3){ae.fromArray(e,r);let D=t.x*Math.abs(ae.x)+t.y*Math.abs(ae.y)+t.z*Math.abs(ae.z),i=A.dot(ae),o=P.dot(ae),a=v.dot(ae);if(Math.max(-Math.max(i,o,a),Math.min(i,o,a))>D)return!1}return!0}var VP=new k,$r=new oA,x7=0,SP=class extends ev{constructor(A,P,v=!1){if(super(),Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x7++}),this.name="",this.array=A,this.itemSize=P,this.count=A!==void 0?A.length/P:0,this.normalized=v,this.usage=Li,this.updateRanges=[],this.gpuType=Y9,this.version=0,this._normalizationScale=A!==void 0?Ws(A):void 0}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,P){this.updateRanges.push({start:A,count:P})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this.gpuType=A.gpuType,this._normalizationScale=A._normalizationScale,this}copyAt(A,P,v){A*=this.itemSize,v*=P.itemSize;for(let t=0,r=this.itemSize;t<r;t++)this.array[A+t]=P.array[v+t];return this}copyArray(A){return this.array.set(A),this}applyMatrix3(A){if(this.itemSize===2)for(let P=0,v=this.count;P<v;P++)$r.fromBufferAttribute(this,P),$r.applyMatrix3(A),this.setXY(P,$r.x,$r.y);else if(this.itemSize===3)for(let P=0,v=this.count;P<v;P++)VP.fromBufferAttribute(this,P),VP.applyMatrix3(A),this.setXYZ(P,VP.x,VP.y,VP.z);return this}applyMatrix4(A){for(let P=0,v=this.count;P<v;P++)VP.fromBufferAttribute(this,P),VP.applyMatrix4(A),this.setXYZ(P,VP.x,VP.y,VP.z);return this}applyNormalMatrix(A){for(let P=0,v=this.count;P<v;P++)VP.fromBufferAttribute(this,P),VP.applyNormalMatrix(A),this.setXYZ(P,VP.x,VP.y,VP.z);return this}transformDirection(A){for(let P=0,v=this.count;P<v;P++)VP.fromBufferAttribute(this,P),VP.transformDirection(A),this.setXYZ(P,VP.x,VP.y,VP.z);return this}set(A,P=0){return this.array.set(A,P),this}getComponent(A,P){let v=this.array[A*this.itemSize+P];return this.normalized&&(v=this._denormalize(v)),v}setComponent(A,P,v){return this.normalized&&(v=this._normalize(v)),this.array[A*this.itemSize+P]=v,this}getX(A){let P=this.array[A*this.itemSize];return this.normalized&&(P=this._denormalize(P)),P}setX(A,P){return this.normalized&&(P=this._normalize(P)),this.array[A*this.itemSize]=P,this}getY(A){let P=this.array[A*this.itemSize+1];return this.normalized&&(P=this._denormalize(P)),P}setY(A,P){return this.normalized&&(P=this._normalize(P)),this.array[A*this.itemSize+1]=P,this}getZ(A){let P=this.array[A*this.itemSize+2];return this.normalized&&(P=this._denormalize(P)),P}setZ(A,P){return this.normalized&&(P=this._normalize(P)),this.array[A*this.itemSize+2]=P,this}getW(A){let P=this.array[A*this.itemSize+3];return this.normalized&&(P=this._denormalize(P)),P}setW(A,P){return this.normalized&&(P=this._normalize(P)),this.array[A*this.itemSize+3]=P,this}setXY(A,P,v){return A*=this.itemSize,this.normalized&&(P=this._normalize(P),v=this._normalize(v)),this.array[A+0]=P,this.array[A+1]=v,this}setXYZ(A,P,v,t){return A*=this.itemSize,this.normalized&&(P=this._normalize(P),v=this._normalize(v),t=this._normalize(t)),this.array[A+0]=P,this.array[A+1]=v,this.array[A+2]=t,this}setXYZW(A,P,v,t,r){return A*=this.itemSize,this.normalized&&(P=this._normalize(P),v=this._normalize(v),t=this._normalize(t),r=this._normalize(r)),this.array[A+0]=P,this.array[A+1]=v,this.array[A+2]=t,this.array[A+3]=r,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return A.name=this.name,A.usage=this.usage,A.gpuType=this.gpuType,A}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(A){let P=this._normalizationScale;return P!==void 0?Math.max(A/P,-1):Ui(A,this.array)}_normalize(A){let P=this._normalizationScale;return P!==void 0?Math.round(A*P):xi(A,this.array)}};var Ar=class extends SP{constructor(A,P,v){super(new Uint16Array(A),P,v)}};var Pr=class extends SP{constructor(A,P,v){super(new Uint32Array(A),P,v)}};var AP=class extends SP{constructor(A,P,v){super(new Float32Array(A),P,v)}},y7=new B9,kt=new k,MD=new k,E9=class{constructor(A=new k,P=-1){this.isSphere=!0,this.center=A,this.radius=P}set(A,P){return this.center.copy(A),this.radius=P,this}setFromPoints(A,P){let v=this.center;P!==void 0?v.copy(P):y7.setFromPoints(A).getCenter(v);let t=0;for(let r=0,s=A.length;r<s;r++)t=Math.max(t,v.distanceToSquared(A[r]));return this.radius=Math.sqrt(t),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){let P=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=P*P}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,P){let v=this.center.distanceToSquared(A);return P.copy(A),v>this.radius*this.radius&&(P.sub(this.center).normalize(),P.multiplyScalar(this.radius).add(this.center)),P}getBoundingBox(A){return this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){if(this.isEmpty())return this.center.copy(A),this.radius=0,this;kt.subVectors(A,this.center);let P=kt.lengthSq();if(P>this.radius*this.radius){let v=Math.sqrt(P),t=(v-this.radius)*.5;this.center.addScaledVector(kt,t/v),this.radius+=t}return this}union(A){return A.isEmpty()?this:this.isEmpty()?(this.copy(A),this):(this.center.equals(A.center)===!0?this.radius=Math.max(this.radius,A.radius):(MD.subVectors(A.center,this.center).setLength(A.radius),this.expandByPoint(kt.copy(A.center).add(MD)),this.expandByPoint(kt.copy(A.center).sub(MD))),this)}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(A){return this.radius=A.radius,this.center.fromArray(A.center),this}},f7=0,d9=new VA,UD=new mP,Je=new k,U9=new B9,Wt=new B9,A9=new k,EP=class e extends ev{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f7++}),this.uuid=X9(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(A){return Array.isArray(A)?this.index=new(v7(A)?Pr:Ar)(A,1):this.index=A,this}setIndirect(A,P=0){return this.indirect=A,this.indirectOffset=P,this}getIndirect(){return this.indirect}getAttribute(A){return this.attributes[A]}setAttribute(A,P){return this.attributes[A]=P,this}deleteAttribute(A){return delete this.attributes[A],this}hasAttribute(A){return this.attributes[A]!==void 0}addGroup(A,P,v=0){this.groups.push({start:A,count:P,materialIndex:v})}clearGroups(){this.groups=[]}setDrawRange(A,P){this.drawRange.start=A,this.drawRange.count=P}applyMatrix4(A){let P=this.attributes.position;P!==void 0&&(P.applyMatrix4(A),P.needsUpdate=!0);let v=this.attributes.normal;if(v!==void 0){let r=new JA().getNormalMatrix(A);v.applyNormalMatrix(r),v.needsUpdate=!0}let t=this.attributes.tangent;return t!==void 0&&(t.transformDirection(A),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(A){return d9.makeRotationFromQuaternion(A),this.applyMatrix4(d9),this}rotateX(A){return d9.makeRotationX(A),this.applyMatrix4(d9),this}rotateY(A){return d9.makeRotationY(A),this.applyMatrix4(d9),this}rotateZ(A){return d9.makeRotationZ(A),this.applyMatrix4(d9),this}translate(A,P,v){return d9.makeTranslation(A,P,v),this.applyMatrix4(d9),this}scale(A,P,v){return d9.makeScale(A,P,v),this.applyMatrix4(d9),this}lookAt(A){return UD.lookAt(A),UD.updateMatrix(),this.applyMatrix4(UD.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Je).negate(),this.translate(Je.x,Je.y,Je.z),this}setFromPoints(A){let P=this.getAttribute("position");if(P===void 0){let v=[];for(let t=0,r=A.length;t<r;t++){let s=A[t];v.push(s.x,s.y,s.z||0)}this.setAttribute("position",new AP(v,3))}else{let v=Math.min(A.length,P.count);for(let t=0;t<v;t++){let r=A[t];P.setXYZ(t,r.x,r.y,r.z||0)}A.length>P.count&&GA("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),P.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new B9);let A=this.attributes.position,P=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){ZA("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(A!==void 0){if(this.boundingBox.setFromBufferAttribute(A),P)for(let v=0,t=P.length;v<t;v++){let r=P[v];U9.setFromBufferAttribute(r),this.morphTargetsRelative?(A9.addVectors(this.boundingBox.min,U9.min),this.boundingBox.expandByPoint(A9),A9.addVectors(this.boundingBox.max,U9.max),this.boundingBox.expandByPoint(A9)):(this.boundingBox.expandByPoint(U9.min),this.boundingBox.expandByPoint(U9.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ZA('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new E9);let A=this.attributes.position,P=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){ZA("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(A){let v=this.boundingSphere.center;if(U9.setFromBufferAttribute(A),P)for(let r=0,s=P.length;r<s;r++){let D=P[r];Wt.setFromBufferAttribute(D),this.morphTargetsRelative?(A9.addVectors(U9.min,Wt.min),U9.expandByPoint(A9),A9.addVectors(U9.max,Wt.max),U9.expandByPoint(A9)):(U9.expandByPoint(Wt.min),U9.expandByPoint(Wt.max))}U9.getCenter(v);let t=0;for(let r=0,s=A.count;r<s;r++)A9.fromBufferAttribute(A,r),t=Math.max(t,v.distanceToSquared(A9));if(P)for(let r=0,s=P.length;r<s;r++){let D=P[r],i=this.morphTargetsRelative;for(let o=0,a=D.count;o<a;o++)A9.fromBufferAttribute(D,o),i&&(Je.fromBufferAttribute(A,o),A9.add(Je)),t=Math.max(t,v.distanceToSquared(A9))}this.boundingSphere.radius=Math.sqrt(t),isNaN(this.boundingSphere.radius)&&ZA('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let A=this.index,P=this.attributes;if(A===null||P.position===void 0||P.normal===void 0||P.uv===void 0){ZA("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let v=P.position,t=P.normal,r=P.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==v.count)&&(s=new SP(new Float32Array(4*v.count),4),this.setAttribute("tangent",s));let D=[],i=[],o=new Uint8Array(v.count);for(let y=0;y<v.count;y++)D[y]=new k,i[y]=new k;let a=new k,c=new k,w=new k,n=new oA,Q=new oA,u=new oA,C=new k,g=new k;function B(y,M,j){o[y]=o[M]=o[j]=1,a.fromBufferAttribute(v,y),c.fromBufferAttribute(v,M),w.fromBufferAttribute(v,j),n.fromBufferAttribute(r,y),Q.fromBufferAttribute(r,M),u.fromBufferAttribute(r,j),c.sub(a),w.sub(a),Q.sub(n),u.sub(n);let S=1/(Q.x*u.y-u.x*Q.y);isFinite(S)&&(C.copy(c).multiplyScalar(u.y).addScaledVector(w,-Q.y).multiplyScalar(S),g.copy(w).multiplyScalar(Q.x).addScaledVector(c,-u.x).multiplyScalar(S),D[y].add(C),D[M].add(C),D[j].add(C),i[y].add(g),i[M].add(g),i[j].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:A.count}]);for(let y=0,M=b.length;y<M;++y){let j=b[y],S=j.start,m=j.count;for(let U=S,Y=S+m;U<Y;U+=3)B(A.getX(U+0),A.getX(U+1),A.getX(U+2))}let z=new k,l=new k,I=new k,E=new k;function T(y){I.fromBufferAttribute(t,y),E.copy(I);let M=D[y];z.copy(M),z.sub(I.multiplyScalar(I.dot(M))).normalize(),l.crossVectors(E,M);let S=l.dot(i[y])<0?-1:1;s.setXYZW(y,z.x,z.y,z.z,S)}for(let y=0,M=v.count;y<M;++y)o[y]&&T(y);this._transformed=!0}computeVertexNormals(){let A=this.index,P=this.getAttribute("position");if(P!==void 0){let v=this.getAttribute("normal");if(v===void 0||v.count!==P.count)v=new SP(new Float32Array(P.count*3),3),this.setAttribute("normal",v);else for(let w=0,n=v.count;w<n;w++)v.setXYZ(w,0,0,0);let t=new k,r=new k,s=new k,D=new k,i=new k,o=new k,a=new k,c=new k;if(A)for(let w=0,n=A.count;w<n;w+=3){let Q=A.getX(w+0),u=A.getX(w+1),C=A.getX(w+2);t.fromBufferAttribute(P,Q),r.fromBufferAttribute(P,u),s.fromBufferAttribute(P,C),a.subVectors(s,r),c.subVectors(t,r),a.cross(c),D.fromBufferAttribute(v,Q),i.fromBufferAttribute(v,u),o.fromBufferAttribute(v,C),D.add(a),i.add(a),o.add(a),v.setXYZ(Q,D.x,D.y,D.z),v.setXYZ(u,i.x,i.y,i.z),v.setXYZ(C,o.x,o.y,o.z)}else for(let w=0,n=P.count;w<n;w+=3)t.fromBufferAttribute(P,w+0),r.fromBufferAttribute(P,w+1),s.fromBufferAttribute(P,w+2),a.subVectors(s,r),c.subVectors(t,r),a.cross(c),v.setXYZ(w+0,a.x,a.y,a.z),v.setXYZ(w+1,a.x,a.y,a.z),v.setXYZ(w+2,a.x,a.y,a.z);this.normalizeNormals(),v.needsUpdate=!0}}normalizeNormals(){let A=this.attributes.normal;for(let P=0,v=A.count;P<v;P++)A9.fromBufferAttribute(A,P),A9.normalize(),A.setXYZ(P,A9.x,A9.y,A9.z)}toNonIndexed(){function A(D,i){let o=D.array,a=D.itemSize,c=D.normalized,w=new o.constructor(i.length*a),n=0,Q=0;for(let u=0,C=i.length;u<C;u++){D.isInterleavedBufferAttribute?n=i[u]*D.data.stride+D.offset:n=i[u]*a;for(let g=0;g<a;g++)w[Q++]=o[n++]}return new SP(w,a,c)}if(this.index===null)return GA("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let P=new e,v=this.index.array,t=this.attributes;for(let D in t){let i=t[D],o=A(i,v);P.setAttribute(D,o)}let r=this.morphAttributes;for(let D in r){let i=[],o=r[D];for(let a=0,c=o.length;a<c;a++){let w=o[a],n=A(w,v);i.push(n)}P.morphAttributes[D]=i}P.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let D=0,i=s.length;D<i;D++){let o=s[D];P.addGroup(o.start,o.count,o.materialIndex)}return P}toJSON(){let A={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(A.uuid=this.uuid,A.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,A.name=this.name,Object.keys(this.userData).length>0&&(A.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let i=this.parameters;for(let o in i)i[o]!==void 0&&(A[o]=i[o]);return A}A.data={attributes:{}};let P=this.index;P!==null&&(A.data.index={type:P.array.constructor.name,array:Array.prototype.slice.call(P.array)});let v=this.attributes;for(let i in v){let o=v[i];A.data.attributes[i]=o.toJSON(A.data)}let t={},r=!1;for(let i in this.morphAttributes){let o=this.morphAttributes[i],a=[];for(let c=0,w=o.length;c<w;c++){let n=o[c];a.push(n.toJSON(A.data))}a.length>0&&(t[i]=a,r=!0)}r&&(A.data.morphAttributes=t,A.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(A.data.groups=JSON.parse(JSON.stringify(s)));let D=this.boundingSphere;return D!==null&&(A.data.boundingSphere=D.toJSON()),A}clone(){return new this.constructor().copy(this)}copy(A){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let P={};this.name=A.name;let v=A.index;v!==null&&this.setIndex(v.clone());let t=A.attributes;for(let o in t){let a=t[o];this.setAttribute(o,a.clone(P))}let r=A.morphAttributes;for(let o in r){let a=[],c=r[o];for(let w=0,n=c.length;w<n;w++)a.push(c[w].clone(P));this.morphAttributes[o]=a}this.morphTargetsRelative=A.morphTargetsRelative;let s=A.groups;for(let o=0,a=s.length;o<a;o++){let c=s[o];this.addGroup(c.start,c.count,c.materialIndex)}let D=A.boundingBox;D!==null&&(this.boundingBox=D.clone());let i=A.boundingSphere;return i!==null&&(this.boundingSphere=i.clone()),this.drawRange.start=A.drawRange.start,this.drawRange.count=A.drawRange.count,this.userData=A.userData,this._transformed=A._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},it=class{constructor(A,P){this.isInterleavedBuffer=!0,this.array=A,this.stride=P,this.count=A!==void 0?A.length/P:0,this.usage=Li,this.updateRanges=[],this.version=0,this.uuid=X9()}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,P){this.updateRanges.push({start:A,count:P})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.array=new A.array.constructor(A.array),this.count=A.count,this.stride=A.stride,this.usage=A.usage,this}copyAt(A,P,v){A*=this.stride,v*=P.stride;for(let t=0,r=this.stride;t<r;t++)this.array[A+t]=P.array[v+t];return this}set(A,P=0){return this.array.set(A,P),this}clone(A){A.arrayBuffers===void 0&&(A.arrayBuffers={});let P=ia(this.array);A.arrayBuffers[P]===void 0&&(A.arrayBuffers[P]=this.array.slice(0).buffer);let v=new this.array.constructor(A.arrayBuffers[P]),t=new this.constructor(v,this.stride);return t.setUsage(this.usage),t}onUpload(A){return this.onUploadCallback=A,this}toJSON(A){A.arrayBuffers===void 0&&(A.arrayBuffers={});let P=ia(this.array);A.arrayBuffers[P]===void 0&&(A.arrayBuffers[P]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let v={uuid:this.uuid,buffer:P,type:this.array.constructor.name,stride:this.stride};return v.usage=this.usage,v}};function ia(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=X9()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var g9=new k,ot=class e{constructor(A,P,v,t=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=A,this.itemSize=P,this.offset=v,this.normalized=t,this._normalizationScale=A!==void 0?Ws(A.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(A){this.data.needsUpdate=A}applyMatrix4(A){for(let P=0,v=this.data.count;P<v;P++)g9.fromBufferAttribute(this,P),g9.applyMatrix4(A),this.setXYZ(P,g9.x,g9.y,g9.z);return this}applyNormalMatrix(A){for(let P=0,v=this.count;P<v;P++)g9.fromBufferAttribute(this,P),g9.applyNormalMatrix(A),this.setXYZ(P,g9.x,g9.y,g9.z);return this}transformDirection(A){for(let P=0,v=this.count;P<v;P++)g9.fromBufferAttribute(this,P),g9.transformDirection(A),this.setXYZ(P,g9.x,g9.y,g9.z);return this}getComponent(A,P){let v=this.array[A*this.data.stride+this.offset+P];return this.normalized&&(v=this._denormalize(v)),v}setComponent(A,P,v){return this.normalized&&(v=this._normalize(v)),this.data.array[A*this.data.stride+this.offset+P]=v,this}setX(A,P){return this.normalized&&(P=this._normalize(P)),this.data.array[A*this.data.stride+this.offset]=P,this}setY(A,P){return this.normalized&&(P=this._normalize(P)),this.data.array[A*this.data.stride+this.offset+1]=P,this}setZ(A,P){return this.normalized&&(P=this._normalize(P)),this.data.array[A*this.data.stride+this.offset+2]=P,this}setW(A,P){return this.normalized&&(P=this._normalize(P)),this.data.array[A*this.data.stride+this.offset+3]=P,this}getX(A){let P=this.data.array[A*this.data.stride+this.offset];return this.normalized&&(P=this._denormalize(P)),P}getY(A){let P=this.data.array[A*this.data.stride+this.offset+1];return this.normalized&&(P=this._denormalize(P)),P}getZ(A){let P=this.data.array[A*this.data.stride+this.offset+2];return this.normalized&&(P=this._denormalize(P)),P}getW(A){let P=this.data.array[A*this.data.stride+this.offset+3];return this.normalized&&(P=this._denormalize(P)),P}setXY(A,P,v){return A=A*this.data.stride+this.offset,this.normalized&&(P=this._normalize(P),v=this._normalize(v)),this.data.array[A+0]=P,this.data.array[A+1]=v,this}setXYZ(A,P,v,t){return A=A*this.data.stride+this.offset,this.normalized&&(P=this._normalize(P),v=this._normalize(v),t=this._normalize(t)),this.data.array[A+0]=P,this.data.array[A+1]=v,this.data.array[A+2]=t,this}setXYZW(A,P,v,t,r){return A=A*this.data.stride+this.offset,this.normalized&&(P=this._normalize(P),v=this._normalize(v),t=this._normalize(t),r=this._normalize(r)),this.data.array[A+0]=P,this.data.array[A+1]=v,this.data.array[A+2]=t,this.data.array[A+3]=r,this}clone(A){if(A===void 0){Xt("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let P=[];for(let v=0;v<this.count;v++){let t=v*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)P.push(this.data.array[t+r])}return new SP(new this.array.constructor(P),this.itemSize,this.normalized)}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.clone(A)),new e(A.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(A){if(A===void 0){Xt("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let P=[];for(let v=0;v<this.count;v++){let t=v*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)P.push(this.data.array[t+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:P,normalized:this.normalized}}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.toJSON(A)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(A){let P=this._normalizationScale;return P!==void 0?Math.max(A/P,-1):Ui(A,this.data.array)}_normalize(A){let P=this._normalizationScale;return P!==void 0?Math.round(A*P):xi(A,this.data.array)}},xD=new k,j7=new k,Y7=new JA,Z9=class{constructor(A=new k(1,0,0),P=0){this.isPlane=!0,this.normal=A,this.constant=P}set(A,P){return this.normal.copy(A),this.constant=P,this}setComponents(A,P,v,t){return this.normal.set(A,P,v),this.constant=t,this}setFromNormalAndCoplanarPoint(A,P){return this.normal.copy(A),this.constant=-P.dot(this.normal),this}setFromCoplanarPoints(A,P,v){let t=xD.subVectors(v,P).cross(j7.subVectors(A,P)).normalize();return this.setFromNormalAndCoplanarPoint(t,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){let A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,P){return P.copy(A).addScaledVector(this.normal,-this.distanceToPoint(A))}intersectLine(A,P,v=!0){let t=A.delta(xD),r=this.normal.dot(t);if(r===0)return this.distanceToPoint(A.start)===0?P.copy(A.start):null;let s=-(A.start.dot(this.normal)+this.constant)/r;return v===!0&&(s<0||s>1)?null:P.copy(A.start).addScaledVector(t,s)}intersectsLine(A){let P=this.distanceToPoint(A.start),v=this.distanceToPoint(A.end);return P<0&&v>0||v<0&&P>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,P){let v=P||Y7.getNormalMatrix(A),t=this.coplanarPoint(xD).applyMatrix4(A),r=this.normal.applyMatrix3(v).normalize();return this.constant=-t.dot(r),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(A){return this.normal.fromArray(A.normal),this.constant=A.constant,this}},m7=0,z9=class extends ev{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m7++}),this.uuid=X9(),this.name="",this.type="Material",this.blending=zt,this.side=H9,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ri,this.blendDst=si,this.blendEquation=ye,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new YA(0,0,0),this.blendAlpha=0,this.depthFunc=Pt,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=g0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=E8,this.stencilZFail=E8,this.stencilZPass=E8,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(A){this._alphaTest>0!=A>0&&this.version++,this._alphaTest=A}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(A){if(A!==void 0)for(let P in A){let v=A[P];if(v===void 0){GA(`Material: parameter '${P}' has value of undefined.`);continue}let t=this[P];if(t===void 0){GA(`Material: '${P}' is not a property of THREE.${this.type}.`);continue}t&&t.isColor?t.set(v):t&&t.isVector2&&v&&v.isVector2||t&&t.isEuler&&v&&v.isEuler||t&&t.isVector3&&v&&v.isVector3?t.copy(v):this[P]=v}}toJSON(A){let P=A===void 0||typeof A=="string";P&&(A={textures:{},images:{}});let v={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};v.uuid=this.uuid,v.type=this.type,v.blending=this.blending,v.side=this.side,v.shadowSide=this.shadowSide,v.vertexColors=this.vertexColors,v.opacity=this.opacity,v.transparent=this.transparent,v.blendSrc=this.blendSrc,v.blendDst=this.blendDst,v.blendEquation=this.blendEquation,v.blendSrcAlpha=this.blendSrcAlpha,v.blendDstAlpha=this.blendDstAlpha,v.blendEquationAlpha=this.blendEquationAlpha,v.blendColor=this.blendColor.getHex(),v.blendAlpha=this.blendAlpha,v.depthFunc=this.depthFunc,v.depthTest=this.depthTest,v.depthWrite=this.depthWrite,v.colorWrite=this.colorWrite,v.clipIntersection=this.clipIntersection,v.clipShadows=this.clipShadows,v.stencilWriteMask=this.stencilWriteMask,v.stencilFunc=this.stencilFunc,v.stencilRef=this.stencilRef,v.stencilFuncMask=this.stencilFuncMask,v.stencilFail=this.stencilFail,v.stencilZFail=this.stencilZFail,v.stencilZPass=this.stencilZPass,v.stencilWrite=this.stencilWrite,v.polygonOffset=this.polygonOffset,v.polygonOffsetFactor=this.polygonOffsetFactor,v.polygonOffsetUnits=this.polygonOffsetUnits,v.dithering=this.dithering,v.alphaTest=this.alphaTest,v.alphaHash=this.alphaHash,v.alphaToCoverage=this.alphaToCoverage,v.premultipliedAlpha=this.premultipliedAlpha,v.forceSinglePass=this.forceSinglePass,v.allowOverride=this.allowOverride,v.visible=this.visible,v.toneMapped=this.toneMapped,v.name=this.name,this.color&&this.color.isColor&&(v.color=this.color.getHex()),this.roughness!==void 0&&(v.roughness=this.roughness),this.metalness!==void 0&&(v.metalness=this.metalness),this.sheen!==void 0&&(v.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(v.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(v.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(v.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(v.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(v.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(v.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(v.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(v.shininess=this.shininess),this.clearcoat!==void 0&&(v.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(v.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(v.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(v.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(A).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(v.clearcoatMap=this.clearcoatMap.toJSON(A).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(v.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(A).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(v.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(A).uuid,v.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(v.sheenColorMap=this.sheenColorMap.toJSON(A).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(v.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(A).uuid),this.dispersion!==void 0&&(v.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(v.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(v.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(v.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(v.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(v.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(v.iridescenceMap=this.iridescenceMap.toJSON(A).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(v.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(A).uuid),this.anisotropy!==void 0&&(v.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(v.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(v.anisotropyMap=this.anisotropyMap.toJSON(A).uuid),this.map&&this.map.isTexture&&(v.map=this.map.toJSON(A).uuid),this.matcap&&this.matcap.isTexture&&(v.matcap=this.matcap.toJSON(A).uuid),this.alphaMap&&this.alphaMap.isTexture&&(v.alphaMap=this.alphaMap.toJSON(A).uuid),this.lightMap&&this.lightMap.isTexture&&(v.lightMap=this.lightMap.toJSON(A).uuid,v.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(v.aoMap=this.aoMap.toJSON(A).uuid,v.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(v.bumpMap=this.bumpMap.toJSON(A).uuid,v.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(v.normalMap=this.normalMap.toJSON(A).uuid,v.normalMapType=this.normalMapType,v.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(v.displacementMap=this.displacementMap.toJSON(A).uuid,v.displacementScale=this.displacementScale,v.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(v.roughnessMap=this.roughnessMap.toJSON(A).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(v.metalnessMap=this.metalnessMap.toJSON(A).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(v.emissiveMap=this.emissiveMap.toJSON(A).uuid),this.specularMap&&this.specularMap.isTexture&&(v.specularMap=this.specularMap.toJSON(A).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(v.specularIntensityMap=this.specularIntensityMap.toJSON(A).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(v.specularColorMap=this.specularColorMap.toJSON(A).uuid),this.envMap&&this.envMap.isTexture&&(v.envMap=this.envMap.toJSON(A).uuid,this.combine!==void 0&&(v.combine=this.combine)),this.envMapRotation!==void 0&&(v.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(v.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(v.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(v.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(v.gradientMap=this.gradientMap.toJSON(A).uuid),this.transmission!==void 0&&(v.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(v.transmissionMap=this.transmissionMap.toJSON(A).uuid),this.thickness!==void 0&&(v.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(v.thicknessMap=this.thicknessMap.toJSON(A).uuid),this.attenuationDistance!==void 0&&(v.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(v.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(v.size=this.size),this.sizeAttenuation!==void 0&&(v.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(v.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(v.rotation=this.rotation),this.depthPacking!==void 0&&(v.depthPacking=this.depthPacking),this.linewidth!==void 0&&(v.linewidth=this.linewidth),this.linecap!==void 0&&(v.linecap=this.linecap),this.linejoin!==void 0&&(v.linejoin=this.linejoin),this.dashSize!==void 0&&(v.dashSize=this.dashSize),this.gapSize!==void 0&&(v.gapSize=this.gapSize),this.scale!==void 0&&(v.scale=this.scale),this.wireframe!==void 0&&(v.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(v.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(v.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(v.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(v.flatShading=this.flatShading),this.fog!==void 0&&(v.fog=this.fog),Object.keys(this.userData).length>0&&(v.userData=this.userData);function t(r){let s=[];for(let D in r){let i=r[D];delete i.metadata,s.push(i)}return s}if(P){let r=t(A.textures),s=t(A.images);r.length>0&&(v.textures=r),s.length>0&&(v.images=s)}return v}fromJSON(A,P){if(A.uuid!==void 0&&(this.uuid=A.uuid),A.name!==void 0&&(this.name=A.name),A.color!==void 0&&this.color!==void 0&&this.color.setHex(A.color),A.roughness!==void 0&&(this.roughness=A.roughness),A.metalness!==void 0&&(this.metalness=A.metalness),A.sheen!==void 0&&(this.sheen=A.sheen),A.sheenColor!==void 0&&(this.sheenColor=new YA().setHex(A.sheenColor)),A.sheenRoughness!==void 0&&(this.sheenRoughness=A.sheenRoughness),A.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(A.emissive),A.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(A.specular),A.specularIntensity!==void 0&&(this.specularIntensity=A.specularIntensity),A.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(A.specularColor),A.shininess!==void 0&&(this.shininess=A.shininess),A.clearcoat!==void 0&&(this.clearcoat=A.clearcoat),A.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=A.clearcoatRoughness),A.diffuseRoughness!==void 0&&(this.diffuseRoughness=A.diffuseRoughness),A.dispersion!==void 0&&(this.dispersion=A.dispersion),A.retroreflectivity!==void 0&&(this.retroreflectivity=A.retroreflectivity),A.iridescence!==void 0&&(this.iridescence=A.iridescence),A.iridescenceIOR!==void 0&&(this.iridescenceIOR=A.iridescenceIOR),A.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=A.iridescenceThicknessMinimum),A.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=A.iridescenceThicknessMaximum),A.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=A.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=A.iridescenceThicknessRange[1]),A.transmission!==void 0&&(this.transmission=A.transmission),A.thickness!==void 0&&(this.thickness=A.thickness),A.attenuationDistance!==void 0&&(this.attenuationDistance=A.attenuationDistance),A.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(A.attenuationColor),A.anisotropy!==void 0&&(this.anisotropy=A.anisotropy),A.anisotropyRotation!==void 0&&(this.anisotropyRotation=A.anisotropyRotation),A.fog!==void 0&&(this.fog=A.fog),A.flatShading!==void 0&&(this.flatShading=A.flatShading),A.blending!==void 0&&(this.blending=A.blending),A.combine!==void 0&&(this.combine=A.combine),A.side!==void 0&&(this.side=A.side),A.shadowSide!==void 0&&(this.shadowSide=A.shadowSide),A.opacity!==void 0&&(this.opacity=A.opacity),A.transparent!==void 0&&(this.transparent=A.transparent),A.alphaTest!==void 0&&(this.alphaTest=A.alphaTest),A.alphaHash!==void 0&&(this.alphaHash=A.alphaHash),A.depthFunc!==void 0&&(this.depthFunc=A.depthFunc),A.depthTest!==void 0&&(this.depthTest=A.depthTest),A.depthWrite!==void 0&&(this.depthWrite=A.depthWrite),A.colorWrite!==void 0&&(this.colorWrite=A.colorWrite),A.clippingPlanes!==void 0&&(this.clippingPlanes=A.clippingPlanes.map(v=>new Z9().fromJSON(v))),A.clipIntersection!==void 0&&(this.clipIntersection=A.clipIntersection),A.clipShadows!==void 0&&(this.clipShadows=A.clipShadows),A.depthPacking!==void 0&&(this.depthPacking=A.depthPacking),A.blendSrc!==void 0&&(this.blendSrc=A.blendSrc),A.blendDst!==void 0&&(this.blendDst=A.blendDst),A.blendEquation!==void 0&&(this.blendEquation=A.blendEquation),A.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=A.blendSrcAlpha),A.blendDstAlpha!==void 0&&(this.blendDstAlpha=A.blendDstAlpha),A.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=A.blendEquationAlpha),A.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(A.blendColor),A.blendAlpha!==void 0&&(this.blendAlpha=A.blendAlpha),A.stencilWriteMask!==void 0&&(this.stencilWriteMask=A.stencilWriteMask),A.stencilFunc!==void 0&&(this.stencilFunc=A.stencilFunc),A.stencilRef!==void 0&&(this.stencilRef=A.stencilRef),A.stencilFuncMask!==void 0&&(this.stencilFuncMask=A.stencilFuncMask),A.stencilFail!==void 0&&(this.stencilFail=A.stencilFail),A.stencilZFail!==void 0&&(this.stencilZFail=A.stencilZFail),A.stencilZPass!==void 0&&(this.stencilZPass=A.stencilZPass),A.stencilWrite!==void 0&&(this.stencilWrite=A.stencilWrite),A.wireframe!==void 0&&(this.wireframe=A.wireframe),A.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=A.wireframeLinewidth),A.wireframeLinecap!==void 0&&(this.wireframeLinecap=A.wireframeLinecap),A.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=A.wireframeLinejoin),A.rotation!==void 0&&(this.rotation=A.rotation),A.linewidth!==void 0&&(this.linewidth=A.linewidth),A.linecap!==void 0&&(this.linecap=A.linecap),A.linejoin!==void 0&&(this.linejoin=A.linejoin),A.dashSize!==void 0&&(this.dashSize=A.dashSize),A.gapSize!==void 0&&(this.gapSize=A.gapSize),A.scale!==void 0&&(this.scale=A.scale),A.polygonOffset!==void 0&&(this.polygonOffset=A.polygonOffset),A.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=A.polygonOffsetFactor),A.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=A.polygonOffsetUnits),A.dithering!==void 0&&(this.dithering=A.dithering),A.alphaToCoverage!==void 0&&(this.alphaToCoverage=A.alphaToCoverage),A.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=A.premultipliedAlpha),A.forceSinglePass!==void 0&&(this.forceSinglePass=A.forceSinglePass),A.allowOverride!==void 0&&(this.allowOverride=A.allowOverride),A.visible!==void 0&&(this.visible=A.visible),A.toneMapped!==void 0&&(this.toneMapped=A.toneMapped),A.userData!==void 0&&(this.userData=A.userData),A.vertexColors!==void 0&&(typeof A.vertexColors=="number"?this.vertexColors=A.vertexColors>0:this.vertexColors=A.vertexColors),A.size!==void 0&&(this.size=A.size),A.sizeAttenuation!==void 0&&(this.sizeAttenuation=A.sizeAttenuation),A.map!==void 0&&(this.map=P[A.map]||null),A.matcap!==void 0&&(this.matcap=P[A.matcap]||null),A.alphaMap!==void 0&&(this.alphaMap=P[A.alphaMap]||null),A.bumpMap!==void 0&&(this.bumpMap=P[A.bumpMap]||null),A.bumpScale!==void 0&&(this.bumpScale=A.bumpScale),A.normalMap!==void 0&&(this.normalMap=P[A.normalMap]||null),A.normalMapType!==void 0&&(this.normalMapType=A.normalMapType),A.normalScale!==void 0){let v=A.normalScale;Array.isArray(v)===!1&&(v=[v,v]),this.normalScale=new oA().fromArray(v)}return A.displacementMap!==void 0&&(this.displacementMap=P[A.displacementMap]||null),A.displacementScale!==void 0&&(this.displacementScale=A.displacementScale),A.displacementBias!==void 0&&(this.displacementBias=A.displacementBias),A.roughnessMap!==void 0&&(this.roughnessMap=P[A.roughnessMap]||null),A.metalnessMap!==void 0&&(this.metalnessMap=P[A.metalnessMap]||null),A.emissiveMap!==void 0&&(this.emissiveMap=P[A.emissiveMap]||null),A.emissiveIntensity!==void 0&&(this.emissiveIntensity=A.emissiveIntensity),A.specularMap!==void 0&&(this.specularMap=P[A.specularMap]||null),A.specularIntensityMap!==void 0&&(this.specularIntensityMap=P[A.specularIntensityMap]||null),A.specularColorMap!==void 0&&(this.specularColorMap=P[A.specularColorMap]||null),A.envMap!==void 0&&(this.envMap=P[A.envMap]||null),A.envMapRotation!==void 0&&this.envMapRotation.fromArray(A.envMapRotation),A.envMapIntensity!==void 0&&(this.envMapIntensity=A.envMapIntensity),A.reflectivity!==void 0&&(this.reflectivity=A.reflectivity),A.refractionRatio!==void 0&&(this.refractionRatio=A.refractionRatio),A.lightMap!==void 0&&(this.lightMap=P[A.lightMap]||null),A.lightMapIntensity!==void 0&&(this.lightMapIntensity=A.lightMapIntensity),A.aoMap!==void 0&&(this.aoMap=P[A.aoMap]||null),A.aoMapIntensity!==void 0&&(this.aoMapIntensity=A.aoMapIntensity),A.gradientMap!==void 0&&(this.gradientMap=P[A.gradientMap]||null),A.clearcoatMap!==void 0&&(this.clearcoatMap=P[A.clearcoatMap]||null),A.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=P[A.clearcoatRoughnessMap]||null),A.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=P[A.clearcoatNormalMap]||null),A.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oA().fromArray(A.clearcoatNormalScale)),A.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=P[A.diffuseRoughnessMap]||null),A.iridescenceMap!==void 0&&(this.iridescenceMap=P[A.iridescenceMap]||null),A.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=P[A.iridescenceThicknessMap]||null),A.transmissionMap!==void 0&&(this.transmissionMap=P[A.transmissionMap]||null),A.thicknessMap!==void 0&&(this.thicknessMap=P[A.thicknessMap]||null),A.anisotropyMap!==void 0&&(this.anisotropyMap=P[A.anisotropyMap]||null),A.sheenColorMap!==void 0&&(this.sheenColorMap=P[A.sheenColorMap]||null),A.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=P[A.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(A){this.name=A.name,this.blending=A.blending,this.side=A.side,this.vertexColors=A.vertexColors,this.opacity=A.opacity,this.transparent=A.transparent,this.blendSrc=A.blendSrc,this.blendDst=A.blendDst,this.blendEquation=A.blendEquation,this.blendSrcAlpha=A.blendSrcAlpha,this.blendDstAlpha=A.blendDstAlpha,this.blendEquationAlpha=A.blendEquationAlpha,this.blendColor.copy(A.blendColor),this.blendAlpha=A.blendAlpha,this.depthFunc=A.depthFunc,this.depthTest=A.depthTest,this.depthWrite=A.depthWrite,this.stencilWriteMask=A.stencilWriteMask,this.stencilFunc=A.stencilFunc,this.stencilRef=A.stencilRef,this.stencilFuncMask=A.stencilFuncMask,this.stencilFail=A.stencilFail,this.stencilZFail=A.stencilZFail,this.stencilZPass=A.stencilZPass,this.stencilWrite=A.stencilWrite;let P=A.clippingPlanes,v=null;if(P!==null){let t=P.length;v=new Array(t);for(let r=0;r!==t;++r)v[r]=P[r].clone()}return this.clippingPlanes=v,this.clipIntersection=A.clipIntersection,this.clipShadows=A.clipShadows,this.shadowSide=A.shadowSide,this.colorWrite=A.colorWrite,this.precision=A.precision,this.polygonOffset=A.polygonOffset,this.polygonOffsetFactor=A.polygonOffsetFactor,this.polygonOffsetUnits=A.polygonOffsetUnits,this.dithering=A.dithering,this.alphaTest=A.alphaTest,this.alphaHash=A.alphaHash,this.alphaToCoverage=A.alphaToCoverage,this.premultipliedAlpha=A.premultipliedAlpha,this.forceSinglePass=A.forceSinglePass,this.allowOverride=A.allowOverride,this.visible=A.visible,this.toneMapped=A.toneMapped,this.userData=JSON.parse(JSON.stringify(A.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(A){A===!0&&this.version++}};var uv=new k,yD=new k,A8=new k,P8=new k,Be=class{constructor(A=new k,P=new k(0,0,-1)){this.origin=A,this.direction=P}set(A,P){return this.origin.copy(A),this.direction.copy(P),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,P){return P.copy(this.origin).addScaledVector(this.direction,A)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,uv)),this}closestPointToPoint(A,P){P.subVectors(A,this.origin);let v=P.dot(this.direction);return v<0?P.copy(this.origin):P.copy(this.origin).addScaledVector(this.direction,v)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){let P=uv.subVectors(A,this.origin).dot(this.direction);return P<0?this.origin.distanceToSquared(A):(uv.copy(this.origin).addScaledVector(this.direction,P),uv.distanceToSquared(A))}distanceSqToSegment(A,P,v,t){yD.copy(A).add(P).multiplyScalar(.5),A8.copy(P).sub(A).normalize(),P8.copy(this.origin).sub(yD);let r=A.distanceTo(P)*.5,s=-this.direction.dot(A8),D=P8.dot(this.direction),i=-P8.dot(A8),o=P8.lengthSq(),a=Math.abs(1-s*s),c,w,n,Q;if(a>0)if(c=s*i-D,w=s*D-i,Q=r*a,c>=0)if(w>=-Q)if(w<=Q){let u=1/a;c*=u,w*=u,n=c*(c+s*w+2*D)+w*(s*c+w+2*i)+o}else w=r,c=Math.max(0,-(s*w+D)),n=-c*c+w*(w+2*i)+o;else w=-r,c=Math.max(0,-(s*w+D)),n=-c*c+w*(w+2*i)+o;else w<=-Q?(c=Math.max(0,-(-s*r+D)),w=c>0?-r:Math.min(Math.max(-r,-i),r),n=-c*c+w*(w+2*i)+o):w<=Q?(c=0,w=Math.min(Math.max(-r,-i),r),n=w*(w+2*i)+o):(c=Math.max(0,-(s*r+D)),w=c>0?r:Math.min(Math.max(-r,-i),r),n=-c*c+w*(w+2*i)+o);else w=s>0?-r:r,c=Math.max(0,-(s*w+D)),n=-c*c+w*(w+2*i)+o;return v&&v.copy(this.origin).addScaledVector(this.direction,c),t&&t.copy(yD).addScaledVector(A8,w),n}intersectSphere(A,P){if(A.radius<0)return null;uv.subVectors(A.center,this.origin);let v=uv.dot(this.direction),t=uv.dot(uv)-v*v,r=A.radius*A.radius;if(t>r)return null;let s=Math.sqrt(r-t),D=v-s,i=v+s;return i<0?null:D<0?this.at(i,P):this.at(D,P)}intersectsSphere(A){return A.radius<0?!1:this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){let P=A.normal.dot(this.direction);if(P===0)return A.distanceToPoint(this.origin)===0?0:null;let v=-(this.origin.dot(A.normal)+A.constant)/P;return v>=0?v:null}intersectPlane(A,P){let v=this.distanceToPlane(A);return v===null?null:this.at(v,P)}intersectsPlane(A){let P=A.distanceToPoint(this.origin);return P===0||A.normal.dot(this.direction)*P<0}intersectBox(A,P){let v,t,r,s,D,i,o=1/this.direction.x,a=1/this.direction.y,c=1/this.direction.z,w=this.origin;return o>=0?(v=(A.min.x-w.x)*o,t=(A.max.x-w.x)*o):(v=(A.max.x-w.x)*o,t=(A.min.x-w.x)*o),a>=0?(r=(A.min.y-w.y)*a,s=(A.max.y-w.y)*a):(r=(A.max.y-w.y)*a,s=(A.min.y-w.y)*a),v>s||r>t||((r>v||isNaN(v))&&(v=r),(s<t||isNaN(t))&&(t=s),c>=0?(D=(A.min.z-w.z)*c,i=(A.max.z-w.z)*c):(D=(A.max.z-w.z)*c,i=(A.min.z-w.z)*c),v>i||D>t)||((D>v||v!==v)&&(v=D),(i<t||t!==t)&&(t=i),t<0)?null:this.at(v>=0?v:t,P)}intersectsBox(A){return this.intersectBox(A,uv)!==null}intersectTriangle(A,P,v,t,r){let s=this.origin,D=this.direction,i=D.x,o=D.y,a=D.z,c=A.x-s.x,w=A.y-s.y,n=A.z-s.z,Q=P.x-s.x,u=P.y-s.y,C=P.z-s.z,g=v.x-s.x,B=v.y-s.y,b=v.z-s.z,z=Math.abs(i),l=Math.abs(o),I=Math.abs(a),E,T,y,M,j,S,m,U,Y,F,p,V;if(z>=l&&z>=I?(y=i,S=c,Y=Q,V=g,i>=0?(E=o,T=a,M=w,j=n,m=u,U=C,F=B,p=b):(E=a,T=o,M=n,j=w,m=C,U=u,F=b,p=B)):l>=I?(y=o,S=w,Y=u,V=B,o>=0?(E=a,T=i,M=n,j=c,m=C,U=Q,F=b,p=g):(E=i,T=a,M=c,j=n,m=Q,U=C,F=g,p=b)):(y=a,S=n,Y=C,V=b,a>=0?(E=i,T=o,M=c,j=w,m=Q,U=u,F=g,p=B):(E=o,T=i,M=w,j=c,m=u,U=Q,F=B,p=g)),y===0)return null;let O=E/y,J=T/y,_=1/y,aA=M-O*S,MA=j-J*S,Z=m-O*Y,BA=U-J*Y,UA=F-O*V,FA=p-J*V,zA=UA*BA-FA*Z,WA=aA*FA-MA*UA,hP=Z*MA-BA*aA;if(t){if(zA<0||WA<0||hP<0)return null}else if((zA<0||WA<0||hP<0)&&(zA>0||WA>0||hP>0))return null;let OA=zA+WA+hP;if(OA===0)return null;let NA=_*(zA*S+WA*Y+hP*V);return(OA>0?NA<0:NA>0)?null:this.at(NA/OA,r)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},OP=class extends z9{constructor(A){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new YA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tv,this.combine=_8,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}},oa=new VA,ne=new Be,v8=new E9,aa=new k,e8=new k,t8=new k,r8=new k,fD=new k,s8=new k,na=new k,D8=new k,e9=class extends mP{constructor(A=new EP,P=new OP){super(),this.isMesh=!0,this.type="Mesh",this.geometry=A,this.material=P,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(A,P){return super.copy(A,P),A.morphTargetInfluences!==void 0?this.morphTargetInfluences=A.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,A.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}updateMorphTargets(){let P=this.geometry.morphAttributes,v=Object.keys(P);if(v.length>0){let t=P[v[0]];if(t!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=t.length;r<s;r++){let D=t[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[D]=r}}}}getVertexPosition(A,P){let v=this.geometry,t=v.attributes.position,r=v.morphAttributes.position,s=v.morphTargetsRelative;P.fromBufferAttribute(t,A);let D=this.morphTargetInfluences;if(r&&D){s8.set(0,0,0);for(let i=0,o=r.length;i<o;i++){let a=D[i],c=r[i];a!==0&&(fD.fromBufferAttribute(c,A),s?s8.addScaledVector(fD,a):s8.addScaledVector(fD.sub(P),a))}P.add(s8)}return P}intersectsFrustum(A){return A.intersectsObject(this)}raycast(A,P){let v=this.geometry,t=this.material,r=this.matrixWorld;t!==void 0&&(v.boundingSphere===null&&v.computeBoundingSphere(),v8.copy(v.boundingSphere),v8.applyMatrix4(r),ne.copy(A.ray).recast(A.near),!(v8.containsPoint(ne.origin)===!1&&(ne.intersectSphere(v8,aa)===null||ne.origin.distanceToSquared(aa)>(A.far-A.near)**2))&&(oa.copy(r).invert(),ne.copy(A.ray).applyMatrix4(oa),!(v.boundingBox!==null&&ne.intersectsBox(v.boundingBox)===!1)&&this._computeIntersections(A,P,ne)))}_computeIntersections(A,P,v){let t,r=this.geometry,s=this.material,D=r.index,i=r.attributes.position,o=r.attributes.uv,a=r.attributes.uv1,c=r.attributes.normal,w=r.groups,n=r.drawRange;if(D!==null)if(Array.isArray(s))for(let Q=0,u=w.length;Q<u;Q++){let C=w[Q],g=s[C.materialIndex],B=Math.max(C.start,n.start),b=Math.min(D.count,Math.min(C.start+C.count,n.start+n.count));for(let z=B,l=b;z<l;z+=3){let I=D.getX(z),E=D.getX(z+1),T=D.getX(z+2);t=i8(this,g,A,v,o,a,c,I,E,T),t&&(t.faceIndex=Math.floor(z/3),t.face.materialIndex=C.materialIndex,P.push(t))}}else{let Q=Math.max(0,n.start),u=Math.min(D.count,n.start+n.count);for(let C=Q,g=u;C<g;C+=3){let B=D.getX(C),b=D.getX(C+1),z=D.getX(C+2);t=i8(this,s,A,v,o,a,c,B,b,z),t&&(t.faceIndex=Math.floor(C/3),P.push(t))}}else if(i!==void 0)if(Array.isArray(s))for(let Q=0,u=w.length;Q<u;Q++){let C=w[Q],g=s[C.materialIndex],B=Math.max(C.start,n.start),b=Math.min(i.count,Math.min(C.start+C.count,n.start+n.count));for(let z=B,l=b;z<l;z+=3){let I=z,E=z+1,T=z+2;t=i8(this,g,A,v,o,a,c,I,E,T),t&&(t.faceIndex=Math.floor(z/3),t.face.materialIndex=C.materialIndex,P.push(t))}}else{let Q=Math.max(0,n.start),u=Math.min(i.count,n.start+n.count);for(let C=Q,g=u;C<g;C+=3){let B=C,b=C+1,z=C+2;t=i8(this,s,A,v,o,a,c,B,b,z),t&&(t.faceIndex=Math.floor(C/3),P.push(t))}}}};function d7(e,A,P,v,t,r,s,D){let i;if(A.side===qP?i=v.intersectTriangle(s,r,t,!0,D):i=v.intersectTriangle(t,r,s,A.side===H9,D),i===null)return null;D8.copy(D),D8.applyMatrix4(e.matrixWorld);let o=P.ray.origin.distanceTo(D8);return o<P.near||o>P.far?null:{distance:o,point:D8.clone(),object:e}}function i8(e,A,P,v,t,r,s,D,i,o){e.getVertexPosition(D,e8),e.getVertexPosition(i,t8),e.getVertexPosition(o,r8);let a=d7(e,A,P,v,e8,t8,r8,na);if(a){let c=new k;Kv.getBarycoord(na,e8,t8,r8,c),t&&(a.uv=Kv.getInterpolatedAttribute(t,D,i,o,c,new oA)),r&&(a.uv1=Kv.getInterpolatedAttribute(r,D,i,o,c,new oA)),s&&(a.normal=Kv.getInterpolatedAttribute(s,D,i,o,c,new k),a.normal.dot(v.direction)>0&&a.normal.multiplyScalar(-1));let w={a:D,b:i,c:o,normal:new k,materialIndex:0};Kv.getNormal(e8,t8,r8,w.normal),a.face=w,a.barycoord=c}return a}var St=new LP,ca=new LP,wa=new LP,p7=new LP,ga=new VA,o8=new k,jD=new E9,Ca=new VA,YD=new Be,vr=class extends e9{constructor(A,P){super(A,P),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=SD,this.bindMatrix=new VA,this.bindMatrixInverse=new VA,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let A=this.geometry;this.boundingBox===null&&(this.boundingBox=new B9),this.boundingBox.makeEmpty();let P=A.getAttribute("position");for(let v=0;v<P.count;v++)this.getVertexPosition(v,o8),this.boundingBox.expandByPoint(o8)}computeBoundingSphere(){let A=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new E9),this.boundingSphere.makeEmpty();let P=A.getAttribute("position");for(let v=0;v<P.count;v++)this.getVertexPosition(v,o8),this.boundingSphere.expandByPoint(o8)}copy(A,P){return super.copy(A,P),this.bindMode=A.bindMode,this.bindMatrix.copy(A.bindMatrix),this.bindMatrixInverse.copy(A.bindMatrixInverse),this.skeleton=A.skeleton,this.boundingBox=A.boundingBox!==null?A.boundingBox.clone():null,this.boundingSphere=A.boundingSphere!==null?A.boundingSphere.clone():null,this}raycast(A,P){let v=this.material,t=this.matrixWorld;v!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jD.copy(this.boundingSphere),jD.applyMatrix4(t),A.ray.intersectsSphere(jD)!==!1&&(Ca.copy(t).invert(),YD.copy(A.ray).applyMatrix4(Ca),!(this.boundingBox!==null&&YD.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(A,P,YD)))}getVertexPosition(A,P){return super.getVertexPosition(A,P),this.applyBoneTransform(A,P),P}bind(A,P){this.skeleton=A,P===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),P=this.matrixWorld),this.bindMatrix.copy(P),this.bindMatrixInverse.copy(P).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let A=new LP,P=this.geometry.attributes.skinWeight;for(let v=0,t=P.count;v<t;v++){A.fromBufferAttribute(P,v);let r=1/A.manhattanLength();r!==1/0?A.multiplyScalar(r):A.set(1,0,0,0),P.setXYZW(v,A.x,A.y,A.z,A.w)}}updateMatrixWorld(A){super.updateMatrixWorld(A),this.bindMode===SD?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===a0?this.bindMatrixInverse.copy(this.bindMatrix).invert():GA("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(A,P){let v=this.skeleton,t=this.geometry;ca.fromBufferAttribute(t.attributes.skinIndex,A),wa.fromBufferAttribute(t.attributes.skinWeight,A),P.isVector4?(St.copy(P),P.set(0,0,0,0)):(St.set(P.x,P.y,P.z,1),P.set(0,0,0)),St.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let s=wa.getComponent(r);if(s!==0){let D=ca.getComponent(r);ga.multiplyMatrices(v.bones[D].matrixWorld,v.boneInverses[D]),P.addScaledVector(p7.copy(St).applyMatrix4(ga),s)}}return P.isVector4&&(P.w=St.w),P.applyMatrix4(this.bindMatrixInverse)}},at=class extends mP{constructor(){super(),this.isBone=!0,this.type="Bone"}},ze=class extends JP{constructor(A=null,P=1,v=1,t,r,s,D,i,o=GP,a=GP,c,w){super(null,s,D,i,o,a,t,r,c,w),this.isDataTexture=!0,this.image={data:A,width:P,height:v},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qa=new VA,G7=new VA,er=class e{constructor(A=[],P=[]){this.uuid=X9(),this.bones=A.slice(0),this.boneInverses=P,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let A=this.bones,P=this.boneInverses;if(this.boneMatrices=new Float32Array(A.length*16),P.length===0)this.calculateInverses();else if(A.length!==P.length){GA("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let v=0,t=this.bones.length;v<t;v++)this.boneInverses.push(new VA)}}calculateInverses(){this.boneInverses.length=0;for(let A=0,P=this.bones.length;A<P;A++){let v=new VA;this.bones[A]&&v.copy(this.bones[A].matrixWorld).invert(),this.boneInverses.push(v)}}pose(){for(let A=0,P=this.bones.length;A<P;A++){let v=this.bones[A];v&&v.matrixWorld.copy(this.boneInverses[A]).invert()}for(let A=0,P=this.bones.length;A<P;A++){let v=this.bones[A];v&&(v.parent&&v.parent.isBone?(v.matrix.copy(v.parent.matrixWorld).invert(),v.matrix.multiply(v.matrixWorld)):v.matrix.copy(v.matrixWorld),v.matrix.decompose(v.position,v.quaternion,v.scale))}}update(){let A=this.bones,P=this.boneInverses,v=this.boneMatrices,t=this.boneTexture;for(let r=0,s=A.length;r<s;r++){let D=A[r]?A[r].matrixWorld:G7;Qa.multiplyMatrices(D,P[r]),Qa.toArray(v,r*16)}t!==null&&(t.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let A=Math.sqrt(this.bones.length*4);A=Math.ceil(A/4)*4,A=Math.max(A,4);let P=new Float32Array(A*A*4);P.set(this.boneMatrices);let v=new ze(P,A,A,W9,Y9);return v.needsUpdate=!0,this.boneMatrices=P,this.boneTexture=v,this}getBoneByName(A){for(let P=0,v=this.bones.length;P<v;P++){let t=this.bones[P];if(t.name===A)return t}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(A,P){this.uuid=A.uuid;for(let v=0,t=A.bones.length;v<t;v++){let r=A.bones[v],s=P[r];s===void 0&&(GA("Skeleton: No bone found with UUID:",r),s=new at),this.bones.push(s),this.boneInverses.push(new VA().fromArray(A.boneInverses[v]))}return this.init(),this}toJSON(){let A={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};A.uuid=this.uuid;let P=this.bones,v=this.boneInverses;for(let t=0,r=P.length;t<r;t++){let s=P[t];A.bones.push(s.uuid);let D=v[t];A.boneInverses.push(D.toArray())}return A}},lv=class extends SP{constructor(A,P,v,t=1){super(A,P,v),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=t}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}toJSON(){let A=super.toJSON();return A.meshPerAttribute=this.meshPerAttribute,A.isInstancedBufferAttribute=!0,A}},Ne=new VA,Ba=new VA,a8=[],za=new B9,k7=new VA,Ft=new e9,Ot=new E9,Lv=class extends e9{constructor(A,P,v){super(A,P),this.isInstancedMesh=!0,this.instanceMatrix=new lv(new Float32Array(v*16),16),this.instanceColor=null,this.morphTexture=null,this.count=v,this.boundingBox=null,this.boundingSphere=null;for(let t=0;t<v;t++)this.setMatrixAt(t,k7)}computeBoundingBox(){let A=this.geometry,P=this.count;this.boundingBox===null&&(this.boundingBox=new B9),A.boundingBox===null&&A.computeBoundingBox(),this.boundingBox.makeEmpty();for(let v=0;v<P;v++)this.getMatrixAt(v,Ne),za.copy(A.boundingBox).applyMatrix4(Ne),this.boundingBox.union(za)}computeBoundingSphere(){let A=this.geometry,P=this.count;this.boundingSphere===null&&(this.boundingSphere=new E9),A.boundingSphere===null&&A.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let v=0;v<P;v++)this.getMatrixAt(v,Ne),Ot.copy(A.boundingSphere).applyMatrix4(Ne),this.boundingSphere.union(Ot)}copy(A,P){return super.copy(A,P),this.instanceMatrix.copy(A.instanceMatrix),this.morphTexture=A.morphTexture!==null?A.morphTexture.clone():null,this.instanceColor=A.instanceColor!==null?A.instanceColor.clone():null,this.count=A.count,this.boundingBox=A.boundingBox!==null?A.boundingBox.clone():null,this.boundingSphere=A.boundingSphere!==null?A.boundingSphere.clone():null,this}getColorAt(A,P){return this.instanceColor===null?P.setRGB(1,1,1):P.fromArray(this.instanceColor.array,A*3)}getMatrixAt(A,P){return P.fromArray(this.instanceMatrix.array,A*16)}getMorphAt(A,P){let v=P.morphTargetInfluences,t=this.morphTexture.source.data.data,r=v.length+1,s=A*r+1;for(let D=0;D<v.length;D++)v[D]=t[s+D]}raycast(A,P){let v=this.matrixWorld,t=this.count;if(Ft.geometry=this.geometry,Ft.material=this.material,Ft.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ot.copy(this.boundingSphere),Ot.applyMatrix4(v),A.ray.intersectsSphere(Ot)!==!1))for(let r=0;r<t;r++){this.getMatrixAt(r,Ne),Ba.multiplyMatrices(v,Ne),Ft.matrixWorld=Ba,Ft.raycast(A,a8);for(let s=0,D=a8.length;s<D;s++){let i=a8[s];i.instanceId=r,i.object=this,P.push(i)}a8.length=0}}setColorAt(A,P){return this.instanceColor===null&&(this.instanceColor=new lv(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),P.toArray(this.instanceColor.array,A*3),this}setMatrixAt(A,P){return P.toArray(this.instanceMatrix.array,A*16),this}setMorphAt(A,P){let v=P.morphTargetInfluences,t=v.length+1;this.morphTexture===null&&(this.morphTexture=new ze(new Float32Array(t*this.count),t,this.count,rs,Y9));let r=this.morphTexture.source.data.data,s=0;for(let o=0;o<v.length;o++)s+=v[o];let D=this.geometry.morphTargetsRelative?1:1-s,i=t*A;return r[i]=D,r.set(v,i+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ce=new E9,W7=new oA(.5,.5),n8=new k,Hv=class{constructor(A=new Z9,P=new Z9,v=new Z9,t=new Z9,r=new Z9,s=new Z9){this.planes=[A,P,v,t,r,s]}set(A,P,v,t,r,s){let D=this.planes;return D[0].copy(A),D[1].copy(P),D[2].copy(v),D[3].copy(t),D[4].copy(r),D[5].copy(s),this}copy(A){let P=this.planes;for(let v=0;v<6;v++)P[v].copy(A.planes[v]);return this}setFromProjectionMatrix(A,P=G9,v=!1){let t=this.planes,r=A.elements,s=r[0],D=r[1],i=r[2],o=r[3],a=r[4],c=r[5],w=r[6],n=r[7],Q=r[8],u=r[9],C=r[10],g=r[11],B=r[12],b=r[13],z=r[14],l=r[15];if(t[0].setComponents(o-s,n-a,g-Q,l-B).normalize(),t[1].setComponents(o+s,n+a,g+Q,l+B).normalize(),t[2].setComponents(o+D,n+c,g+u,l+b).normalize(),t[3].setComponents(o-D,n-c,g-u,l-b).normalize(),v)t[4].setComponents(i,w,C,z).normalize(),t[5].setComponents(o-i,n-w,g-C,l-z).normalize();else if(t[4].setComponents(o-i,n-w,g-C,l-z).normalize(),P===G9)t[5].setComponents(o+i,n+w,g+C,l+z).normalize();else if(P===et)t[5].setComponents(i,w,C,z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+P);return this}intersectsObject(A){if(A.boundingSphere!==void 0)A.boundingSphere===null&&A.computeBoundingSphere(),ce.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);else{let P=A.geometry;P.boundingSphere===null&&P.computeBoundingSphere(),ce.copy(P.boundingSphere).applyMatrix4(A.matrixWorld)}return this.intersectsSphere(ce)}intersectsSprite(A){ce.center.set(0,0,0);let P=W7.distanceTo(A.center);return ce.radius=.7071067811865476+P,ce.applyMatrix4(A.matrixWorld),this.intersectsSphere(ce)}intersectsSphere(A){let P=this.planes,v=A.center,t=-A.radius;for(let r=0;r<6;r++)if(P[r].distanceToPoint(v)<t)return!1;return!0}intersectsBox(A){let P=this.planes;for(let v=0;v<6;v++){let t=P[v];if(n8.x=t.normal.x>0?A.max.x:A.min.x,n8.y=t.normal.y>0?A.max.y:A.min.y,n8.z=t.normal.z>0?A.max.z:A.min.z,t.distanceToPoint(n8)<0)return!1}return!0}containsPoint(A){let P=this.planes;for(let v=0;v<6;v++)if(P[v].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ua=new VA,j8=class e{constructor(){this.coordinateSystem=G9,this._frustums=[],this._count=0}setFromArrayCamera(A){let P=A.cameras,v=this._frustums;for(let t=0;t<P.length;t++){let r=P[t];ua.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),v[t]===void 0&&(v[t]=new Hv),v[t].setFromProjectionMatrix(ua,r.coordinateSystem,r.reversedDepth)}return this._count=P.length,this}getFrustum(A){return this._frustums[A]}intersectsObject(A){let P=this._frustums;for(let v=0;v<this._count;v++)if(P[v].intersectsObject(A))return!0;return!1}intersectsSprite(A){let P=this._frustums;for(let v=0;v<this._count;v++)if(P[v].intersectsSprite(A))return!0;return!1}intersectsSphere(A){let P=this._frustums;for(let v=0;v<this._count;v++)if(P[v].intersectsSphere(A))return!0;return!1}intersectsBox(A){let P=this._frustums;for(let v=0;v<this._count;v++)if(P[v].intersectsBox(A))return!0;return!1}containsPoint(A){let P=this._frustums;for(let v=0;v<this._count;v++)if(P[v].containsPoint(A))return!0;return!1}copy(A){this.coordinateSystem=A.coordinateSystem;let P=this._frustums,v=A._frustums;for(let t=0;t<A._count;t++)P[t]===void 0&&(P[t]=new Hv),P[t].copy(v[t]);return this._count=A._count,this}clone(){return new e().copy(this)}};var Jv=class extends z9{constructor(A){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new YA(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.linewidth=A.linewidth,this.linecap=A.linecap,this.linejoin=A.linejoin,this.fog=A.fog,this}},Y8=new k,m8=new k,ba=new VA,qt=new Be,c8=new E9,mD=new k,Ea=new k,ue=class extends mP{constructor(A=new EP,P=new Jv){super(),this.isLine=!0,this.type="Line",this.geometry=A,this.material=P,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(A,P){return super.copy(A,P),A.morphTargetInfluences!==void 0?this.morphTargetInfluences=A.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,A.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}computeLineDistances(){let A=this.geometry;if(A.index===null){let P=A.attributes.position,v=[0];for(let t=1,r=P.count;t<r;t++)Y8.fromBufferAttribute(P,t-1),m8.fromBufferAttribute(P,t),v[t]=v[t-1],v[t]+=Y8.distanceTo(m8);A.setAttribute("lineDistance",new AP(v,1))}else GA("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(A){return A.intersectsObject(this)}raycast(A,P){let v=this.geometry,t=this.matrixWorld,r=A.params.Line.threshold,s=v.drawRange;if(v.boundingSphere===null&&v.computeBoundingSphere(),c8.copy(v.boundingSphere),c8.applyMatrix4(t),c8.radius+=r,A.ray.intersectsSphere(c8)===!1)return;ba.copy(t).invert(),qt.copy(A.ray).applyMatrix4(ba);let D=r/((this.scale.x+this.scale.y+this.scale.z)/3),i=D*D,o=this.isLineSegments?2:1,a=v.index,w=v.attributes.position;if(a!==null){let n=Math.max(0,s.start),Q=Math.min(a.count,s.start+s.count);for(let u=n,C=Q-1;u<C;u+=o){let g=a.getX(u),B=a.getX(u+1),b=w8(this,A,qt,i,g,B,u);b&&P.push(b)}if(this.isLineLoop){let u=a.getX(Q-1),C=a.getX(n),g=w8(this,A,qt,i,u,C,Q-1);g&&P.push(g)}}else{let n=Math.max(0,s.start),Q=Math.min(w.count,s.start+s.count);for(let u=n,C=Q-1;u<C;u+=o){let g=w8(this,A,qt,i,u,u+1,u);g&&P.push(g)}if(this.isLineLoop){let u=w8(this,A,qt,i,Q-1,n,Q-1);u&&P.push(u)}}}updateMorphTargets(){let P=this.geometry.morphAttributes,v=Object.keys(P);if(v.length>0){let t=P[v[0]];if(t!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=t.length;r<s;r++){let D=t[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[D]=r}}}}};function w8(e,A,P,v,t,r,s){let D=e.geometry.attributes.position;if(Y8.fromBufferAttribute(D,t),m8.fromBufferAttribute(D,r),P.distanceSqToSegment(Y8,m8,mD,Ea)>v)return;mD.applyMatrix4(e.matrixWorld);let o=A.ray.origin.distanceTo(mD);if(!(o<A.near||o>A.far))return{distance:o,point:Ea.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}var Ta=new k,la=new k,be=class extends ue{constructor(A,P){super(A,P),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let A=this.geometry;if(A.index===null){let P=A.attributes.position,v=[];for(let t=0,r=P.count;t<r;t+=2)Ta.fromBufferAttribute(P,t),la.fromBufferAttribute(P,t+1),v[t]=t===0?0:v[t-1],v[t+1]=v[t]+Ta.distanceTo(la);A.setAttribute("lineDistance",new AP(v,1))}else GA("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},tr=class extends ue{constructor(A,P){super(A,P),this.isLineLoop=!0,this.type="LineLoop"}},Nv=class extends z9{constructor(A){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new YA(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.size=A.size,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},La=new VA,KD=new Be,g8=new E9,C8=new k,Ee=class extends mP{constructor(A=new EP,P=new Nv){super(),this.isPoints=!0,this.type="Points",this.geometry=A,this.material=P,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(A,P){return super.copy(A,P),A.morphTargetInfluences!==void 0?this.morphTargetInfluences=A.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,A.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}intersectsFrustum(A){return A.intersectsObject(this)}raycast(A,P){let v=this.geometry,t=this.matrixWorld,r=A.params.Points.threshold,s=v.drawRange;if(v.boundingSphere===null&&v.computeBoundingSphere(),g8.copy(v.boundingSphere),g8.applyMatrix4(t),g8.radius+=r,A.ray.intersectsSphere(g8)===!1)return;La.copy(t).invert(),KD.copy(A.ray).applyMatrix4(La);let D=r/((this.scale.x+this.scale.y+this.scale.z)/3),i=D*D,o=v.index,c=v.attributes.position;if(o!==null){let w=Math.max(0,s.start),n=Math.min(o.count,s.start+s.count);for(let Q=w,u=n;Q<u;Q++){let C=o.getX(Q);C8.fromBufferAttribute(c,C),Ia(C8,C,i,t,A,P,this)}}else{let w=Math.max(0,s.start),n=Math.min(c.count,s.start+s.count);for(let Q=w,u=n;Q<u;Q++)C8.fromBufferAttribute(c,Q),Ia(C8,Q,i,t,A,P,this)}}updateMorphTargets(){let P=this.geometry.morphAttributes,v=Object.keys(P);if(v.length>0){let t=P[v[0]];if(t!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=t.length;r<s;r++){let D=t[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[D]=r}}}}};function Ia(e,A,P,v,t,r,s){let D=KD.distanceSqToPoint(e);if(D<P){let i=new k;KD.closestPointToPoint(e,i),i.applyMatrix4(v);let o=t.ray.origin.distanceTo(i);if(o<t.near||o>t.far)return;r.push({distance:o,distanceToRay:Math.sqrt(D),point:i,index:A,face:null,faceIndex:null,barycoord:null,object:s})}}var rr=class extends JP{constructor(A=[],P=je,v,t,r,s,D,i,o,a){super(A,P,v,t,r,s,D,i,o,a),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}},t9=class extends JP{constructor(A,P,v,t,r,s,D,i,o){super(A,P,v,t,r,s,D,i,o),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Iv=class extends JP{constructor(A,P,v=J9,t,r,s,D=GP,i=GP,o,a=Tv,c=1){if(a!==Tv&&a!==jv)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let w={width:A,height:P,depth:c};super(w,t,r,s,D,i,a,v,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(A){return super.copy(A),this.source=new st(Object.assign({},A.image)),this.compareFunction=A.compareFunction,this}toJSON(A){let P=super.toJSON(A);return P.compareFunction=this.compareFunction,P}},sr=class extends Iv{constructor(A,P=J9,v=je,t,r,s=GP,D=GP,i,o=Tv){let a={width:A,height:A,depth:1},c=[a,a,a,a,a,a];super(A,A,P,v,t,r,s,D,i,o),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(A){this.image=A}},Dr=class extends JP{constructor(A=null){super(),this.sourceTexture=A,this.isExternalTexture=!0}copy(A){return super.copy(A),this.sourceTexture=A.sourceTexture,this}},Xv=class e extends EP{constructor(A=1,P=1,v=1,t=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:A,height:P,depth:v,widthSegments:t,heightSegments:r,depthSegments:s};let D=this;t=Math.floor(t),r=Math.floor(r),s=Math.floor(s);let i=[],o=[],a=[],c=[],w=0,n=0;Q("z","y","x",-1,-1,v,P,A,s,r,0),Q("z","y","x",1,-1,v,P,-A,s,r,1),Q("x","z","y",1,1,A,v,P,t,s,2),Q("x","z","y",1,-1,A,v,-P,t,s,3),Q("x","y","z",1,-1,A,P,v,t,r,4),Q("x","y","z",-1,-1,A,P,-v,t,r,5),this.setIndex(i),this.setAttribute("position",new AP(o,3)),this.setAttribute("normal",new AP(a,3)),this.setAttribute("uv",new AP(c,2));function Q(u,C,g,B,b,z,l,I,E,T,y){let M=z/E,j=l/T,S=z/2,m=l/2,U=I/2,Y=E+1,F=T+1,p=0,V=0,O=new k;for(let J=0;J<F;J++){let _=J*j-m;for(let aA=0;aA<Y;aA++){let MA=aA*M-S;O[u]=MA*B,O[C]=_*b,O[g]=U,o.push(O.x,O.y,O.z),O[u]=0,O[C]=0,O[g]=I>0?1:-1,a.push(O.x,O.y,O.z),c.push(aA/E),c.push(1-J/T),p+=1}}for(let J=0;J<T;J++)for(let _=0;_<E;_++){let aA=w+_+Y*J,MA=w+_+Y*(J+1),Z=w+(_+1)+Y*(J+1),BA=w+(_+1)+Y*J;i.push(aA,MA,BA),i.push(MA,Z,BA),V+=6}D.addGroup(n,V,y),n+=V,w+=p}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new e(A.width,A.height,A.depth,A.widthSegments,A.heightSegments,A.depthSegments)}};var Te=class e extends EP{constructor(A=1,P=1,v=1,t=32,r=1,s=!1,D=0,i=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:A,radiusBottom:P,height:v,radialSegments:t,heightSegments:r,openEnded:s,thetaStart:D,thetaLength:i};let o=this;t=Math.floor(t),r=Math.floor(r);let a=[],c=[],w=[],n=[],Q=0,u=[],C=v/2,g=0;B(),s===!1&&(A>0&&b(!0),P>0&&b(!1)),this.setIndex(a),this.setAttribute("position",new AP(c,3)),this.setAttribute("normal",new AP(w,3)),this.setAttribute("uv",new AP(n,2));function B(){let z=new k,l=new k,I=0,E=(P-A)/v;for(let T=0;T<=r;T++){let y=[],M=T/r,j=M*(P-A)+A;for(let S=0;S<=t;S++){let m=S/t,U=m*i+D,Y=Math.sin(U),F=Math.cos(U);l.x=j*Y,l.y=-M*v+C,l.z=j*F,c.push(l.x,l.y,l.z),z.set(Y,E,F).normalize(),w.push(z.x,z.y,z.z),n.push(m,1-M),y.push(Q++)}u.push(y)}for(let T=0;T<t;T++)for(let y=0;y<r;y++){let M=u[y][T],j=u[y+1][T],S=u[y+1][T+1],m=u[y][T+1];(A>0||y!==0)&&(a.push(M,j,m),I+=3),(P>0||y!==r-1)&&(a.push(j,S,m),I+=3)}o.addGroup(g,I,0),g+=I}function b(z){let l=Q,I=new oA,E=new k,T=0,y=z===!0?A:P,M=z===!0?1:-1;for(let S=1;S<=t;S++)c.push(0,C*M,0),w.push(0,M,0),n.push(.5,.5),Q++;let j=Q;for(let S=0;S<=t;S++){let U=S/t*i+D,Y=Math.cos(U),F=Math.sin(U);E.x=y*F,E.y=C*M,E.z=y*Y,c.push(E.x,E.y,E.z),w.push(0,M,0),I.x=Y*.5+.5,I.y=F*.5*M+.5,n.push(I.x,I.y),Q++}for(let S=0;S<t;S++){let m=l+S,U=j+S;z===!0?a.push(U,U+1,m):a.push(U+1,U,m),T+=3}o.addGroup(g,T,z===!0?1:2),g+=T}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new e(A.radiusTop,A.radiusBottom,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}};var d8=class e extends EP{constructor(A=[],P=[],v=1,t=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:A,indices:P,radius:v,detail:t};let r=[],s=[];D(t),o(v),a(),this.setAttribute("position",new AP(r,3)),this.setAttribute("normal",new AP(r.slice(),3)),this.setAttribute("uv",new AP(s,2)),t===0?this.computeVertexNormals():this.normalizeNormals();function D(B){let b=new k,z=new k,l=new k;for(let I=0;I<P.length;I+=3)n(P[I+0],b),n(P[I+1],z),n(P[I+2],l),i(b,z,l,B)}function i(B,b,z,l){let I=l+1,E=[];for(let T=0;T<=I;T++){E[T]=[];let y=B.clone().lerp(z,T/I),M=b.clone().lerp(z,T/I),j=I-T;for(let S=0;S<=j;S++)S===0&&T===I?E[T][S]=y:E[T][S]=y.clone().lerp(M,S/j)}for(let T=0;T<I;T++)for(let y=0;y<2*(I-T)-1;y++){let M=Math.floor(y/2);y%2===0?(w(E[T][M+1]),w(E[T+1][M]),w(E[T][M])):(w(E[T][M+1]),w(E[T+1][M+1]),w(E[T+1][M]))}}function o(B){let b=new k;for(let z=0;z<r.length;z+=3)b.x=r[z+0],b.y=r[z+1],b.z=r[z+2],b.normalize().multiplyScalar(B),r[z+0]=b.x,r[z+1]=b.y,r[z+2]=b.z}function a(){let B=new k;for(let b=0;b<r.length;b+=3){B.x=r[b+0],B.y=r[b+1],B.z=r[b+2];let z=C(B)/2/Math.PI+.5,l=g(B)/Math.PI+.5;s.push(z,1-l)}Q(),c()}function c(){for(let B=0;B<s.length;B+=6){let b=s[B+0],z=s[B+2],l=s[B+4],I=Math.max(b,z,l),E=Math.min(b,z,l);I>.9&&E<.1&&(b<.2&&(s[B+0]+=1),z<.2&&(s[B+2]+=1),l<.2&&(s[B+4]+=1))}}function w(B){r.push(B.x,B.y,B.z)}function n(B,b){let z=B*3;b.x=A[z+0],b.y=A[z+1],b.z=A[z+2]}function Q(){let B=new k,b=new k,z=new k,l=new k,I=new oA,E=new oA,T=new oA;for(let y=0,M=0;y<r.length;y+=9,M+=6){B.set(r[y+0],r[y+1],r[y+2]),b.set(r[y+3],r[y+4],r[y+5]),z.set(r[y+6],r[y+7],r[y+8]),I.set(s[M+0],s[M+1]),E.set(s[M+2],s[M+3]),T.set(s[M+4],s[M+5]),l.copy(B).add(b).add(z).divideScalar(3);let j=C(l);u(I,M+0,B,j),u(E,M+2,b,j),u(T,M+4,z,j)}}function u(B,b,z,l){l<0&&B.x===1&&(s[b]=B.x-1),z.x===0&&z.z===0&&(s[b]=l/2/Math.PI+.5)}function C(B){return Math.atan2(B.z,-B.x)}function g(B){return Math.atan2(-B.y,Math.sqrt(B.x*B.x+B.z*B.z))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new e(A.vertices,A.indices,A.radius,A.detail)}};var y9=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){GA("Curve: .getPoint() not implemented.")}getPointAt(A,P){let v=this.getUtoTmapping(A);return this.getPoint(v,P)}getPoints(A=5){let P=[];for(let v=0;v<=A;v++)P.push(this.getPoint(v/A));return P}getSpacedPoints(A=5){let P=[];for(let v=0;v<=A;v++)P.push(this.getPointAt(v/A));return P}getLength(){let A=this.getLengths();return A[A.length-1]}getLengths(A=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===A+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let P=[],v,t=this.getPoint(0),r=0;P.push(0);for(let s=1;s<=A;s++)v=this.getPoint(s/A),r+=v.distanceTo(t),P.push(r),t=v;return this.cacheArcLengths=P,P}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(A,P=null){let v=this.getLengths(),t=0,r=v.length,s;P?s=P:s=A*v[r-1];let D=0,i=r-1,o;for(;D<=i;)if(t=Math.floor(D+(i-D)/2),o=v[t]-s,o<0)D=t+1;else if(o>0)i=t-1;else{i=t;break}if(t=i,v[t]===s)return t/(r-1);let a=v[t],w=v[t+1]-a,n=(s-a)/w;return(t+n)/(r-1)}getTangent(A,P){let t=A-1e-4,r=A+1e-4;t<0&&(t=0),r>1&&(r=1);let s=this.getPoint(t),D=this.getPoint(r),i=P||(s.isVector2?new oA:new k);return i.copy(D).sub(s).normalize(),i}getTangentAt(A,P){let v=this.getUtoTmapping(A);return this.getTangent(v,P)}computeFrenetFrames(A,P=!1){let v=new k,t=[],r=[],s=[],D=new k,i=new VA;for(let n=0;n<=A;n++){let Q=n/A;t[n]=this.getTangentAt(Q,new k)}r[0]=new k,s[0]=new k;let o=Number.MAX_VALUE,a=Math.abs(t[0].x),c=Math.abs(t[0].y),w=Math.abs(t[0].z);a<=o&&(o=a,v.set(1,0,0)),c<=o&&(o=c,v.set(0,1,0)),w<=o&&v.set(0,0,1),D.crossVectors(t[0],v).normalize(),r[0].crossVectors(t[0],D),s[0].crossVectors(t[0],r[0]);for(let n=1;n<=A;n++){if(r[n]=r[n-1].clone(),s[n]=s[n-1].clone(),D.crossVectors(t[n-1],t[n]),D.length()>Number.EPSILON){D.normalize();let Q=Math.acos(iP(t[n-1].dot(t[n]),-1,1));r[n].applyMatrix4(i.makeRotationAxis(D,Q))}s[n].crossVectors(t[n],r[n])}if(P===!0){let n=Math.acos(iP(r[0].dot(r[A]),-1,1));n/=A,t[0].dot(D.crossVectors(r[0],r[A]))>0&&(n=-n);for(let Q=1;Q<=A;Q++)r[Q].applyMatrix4(i.makeRotationAxis(t[Q],n*Q)),s[Q].crossVectors(t[Q],r[Q])}return{tangents:t,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(A){return this.arcLengthDivisions=A.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let A={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return A.arcLengthDivisions=this.arcLengthDivisions,A.type=this.type,A}fromJSON(A){return this.arcLengthDivisions=A.arcLengthDivisions,this.cacheArcLengths=null,this}},nt=class extends y9{constructor(A=0,P=0,v=1,t=1,r=0,s=Math.PI*2,D=!1,i=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=A,this.aY=P,this.xRadius=v,this.yRadius=t,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=D,this.aRotation=i}getPoint(A,P=new oA){let v=P,t=Math.PI*2,r=this.aEndAngle-this.aStartAngle,s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=t;for(;r>t;)r-=t;r<Number.EPSILON&&(s?r=0:r=t),this.aClockwise===!0&&!s&&(r===t?r=-t:r=r-t);let D=this.aStartAngle+A*r,i=this.aX+this.xRadius*Math.cos(D),o=this.aY+this.yRadius*Math.sin(D);if(this.aRotation!==0){let a=Math.cos(this.aRotation),c=Math.sin(this.aRotation),w=i-this.aX,n=o-this.aY;i=w*a-n*c+this.aX,o=w*c+n*a+this.aY}return v.set(i,o)}copy(A){return super.copy(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}toJSON(){let A=super.toJSON();return A.aX=this.aX,A.aY=this.aY,A.xRadius=this.xRadius,A.yRadius=this.yRadius,A.aStartAngle=this.aStartAngle,A.aEndAngle=this.aEndAngle,A.aClockwise=this.aClockwise,A.aRotation=this.aRotation,A}fromJSON(A){return super.fromJSON(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}},p8=class extends nt{constructor(A,P,v,t,r,s){super(A,P,v,v,t,r,s),this.isArcCurve=!0,this.type="ArcCurve"}};function yi(){let e=0,A=0,P=0,v=0;function t(r,s,D,i){e=r,A=D,P=-3*r+3*s-2*D-i,v=2*r-2*s+D+i}return{initCatmullRom:function(r,s,D,i,o){t(s,D,o*(D-r),o*(i-s))},initNonuniformCatmullRom:function(r,s,D,i,o,a,c){let w=(s-r)/o-(D-r)/(o+a)+(D-s)/a,n=(D-s)/a-(i-s)/(a+c)+(i-D)/c;w*=a,n*=a,t(s,D,w,n)},calc:function(r){let s=r*r,D=s*r;return e+A*r+P*s+v*D}}}var ha=new k,Ma=new k,dD=new yi,pD=new yi,GD=new yi,ir=class extends y9{constructor(A=[],P=!1,v="centripetal",t=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=A,this.closed=P,this.curveType=v,this.tension=t}getPoint(A,P=new k){let v=P,t=this.points,r=t.length,s=(r-(this.closed?0:1))*A,D=Math.floor(s),i=s-D;this.closed?D+=D>0?0:(Math.floor(Math.abs(D)/r)+1)*r:i===0&&D===r-1&&(D=r-2,i=1);let o,a;this.closed||D>0?o=t[(D-1)%r]:(Ma.subVectors(t[0],t[1]).add(t[0]),o=Ma);let c=t[D%r],w=t[(D+1)%r];if(this.closed||D+2<r?a=t[(D+2)%r]:(ha.subVectors(t[r-1],t[r-2]).add(t[r-1]),a=ha),this.curveType==="centripetal"||this.curveType==="chordal"){let n=this.curveType==="chordal"?.5:.25,Q=Math.pow(o.distanceToSquared(c),n),u=Math.pow(c.distanceToSquared(w),n),C=Math.pow(w.distanceToSquared(a),n);u<1e-4&&(u=1),Q<1e-4&&(Q=u),C<1e-4&&(C=u),dD.initNonuniformCatmullRom(o.x,c.x,w.x,a.x,Q,u,C),pD.initNonuniformCatmullRom(o.y,c.y,w.y,a.y,Q,u,C),GD.initNonuniformCatmullRom(o.z,c.z,w.z,a.z,Q,u,C)}else this.curveType==="catmullrom"&&(dD.initCatmullRom(o.x,c.x,w.x,a.x,this.tension),pD.initCatmullRom(o.y,c.y,w.y,a.y,this.tension),GD.initCatmullRom(o.z,c.z,w.z,a.z,this.tension));return v.set(dD.calc(i),pD.calc(i),GD.calc(i)),v}copy(A){super.copy(A),this.points=[];for(let P=0,v=A.points.length;P<v;P++){let t=A.points[P];this.points.push(t.clone())}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}toJSON(){let A=super.toJSON();A.points=[];for(let P=0,v=this.points.length;P<v;P++){let t=this.points[P];A.points.push(t.toArray())}return A.closed=this.closed,A.curveType=this.curveType,A.tension=this.tension,A}fromJSON(A){super.fromJSON(A),this.points=[];for(let P=0,v=A.points.length;P<v;P++){let t=A.points[P];this.points.push(new k().fromArray(t))}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}};function Ua(e,A,P,v,t){let r=(v-A)*.5,s=(t-P)*.5,D=e*e,i=e*D;return(2*P-2*v+r+s)*i+(-3*P+3*v-2*r-s)*D+r*e+P}function S7(e,A){let P=1-e;return P*P*A}function F7(e,A){return 2*(1-e)*e*A}function O7(e,A){return e*e*A}function Ht(e,A,P,v){return S7(e,A)+F7(e,P)+O7(e,v)}function q7(e,A){let P=1-e;return P*P*P*A}function R7(e,A){let P=1-e;return 3*P*P*e*A}function K7(e,A){return 3*(1-e)*e*e*A}function Z7(e,A){return e*e*e*A}function Jt(e,A,P,v,t){return q7(e,A)+R7(e,P)+K7(e,v)+Z7(e,t)}var or=class extends y9{constructor(A=new oA,P=new oA,v=new oA,t=new oA){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=A,this.v1=P,this.v2=v,this.v3=t}getPoint(A,P=new oA){let v=P,t=this.v0,r=this.v1,s=this.v2,D=this.v3;return v.set(Jt(A,t.x,r.x,s.x,D.x),Jt(A,t.y,r.y,s.y,D.y)),v}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},G8=class extends y9{constructor(A=new k,P=new k,v=new k,t=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=A,this.v1=P,this.v2=v,this.v3=t}getPoint(A,P=new k){let v=P,t=this.v0,r=this.v1,s=this.v2,D=this.v3;return v.set(Jt(A,t.x,r.x,s.x,D.x),Jt(A,t.y,r.y,s.y,D.y),Jt(A,t.z,r.z,s.z,D.z)),v}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},ar=class extends y9{constructor(A=new oA,P=new oA){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=A,this.v2=P}getPoint(A,P=new oA){let v=P;return A===1?v.copy(this.v2):(v.copy(this.v2).sub(this.v1),v.multiplyScalar(A).add(this.v1)),v}getPointAt(A,P){return this.getPoint(A,P)}getTangent(A,P=new oA){return P.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,P){return this.getTangent(A,P)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},k8=class extends y9{constructor(A=new k,P=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=A,this.v2=P}getPoint(A,P=new k){let v=P;return A===1?v.copy(this.v2):(v.copy(this.v2).sub(this.v1),v.multiplyScalar(A).add(this.v1)),v}getPointAt(A,P){return this.getPoint(A,P)}getTangent(A,P=new k){return P.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,P){return this.getTangent(A,P)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},nr=class extends y9{constructor(A=new oA,P=new oA,v=new oA){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=A,this.v1=P,this.v2=v}getPoint(A,P=new oA){let v=P,t=this.v0,r=this.v1,s=this.v2;return v.set(Ht(A,t.x,r.x,s.x),Ht(A,t.y,r.y,s.y)),v}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},W8=class extends y9{constructor(A=new k,P=new k,v=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=A,this.v1=P,this.v2=v}getPoint(A,P=new k){let v=P,t=this.v0,r=this.v1,s=this.v2;return v.set(Ht(A,t.x,r.x,s.x),Ht(A,t.y,r.y,s.y),Ht(A,t.z,r.z,s.z)),v}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},cr=class extends y9{constructor(A=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=A}getPoint(A,P=new oA){let v=P,t=this.points,r=(t.length-1)*A,s=Math.floor(r),D=r-s,i=t[s===0?s:s-1],o=t[s],a=t[s>t.length-2?t.length-1:s+1],c=t[s>t.length-3?t.length-1:s+2];return v.set(Ua(D,i.x,o.x,a.x,c.x),Ua(D,i.y,o.y,a.y,c.y)),v}copy(A){super.copy(A),this.points=[];for(let P=0,v=A.points.length;P<v;P++){let t=A.points[P];this.points.push(t.clone())}return this}toJSON(){let A=super.toJSON();A.points=[];for(let P=0,v=this.points.length;P<v;P++){let t=this.points[P];A.points.push(t.toArray())}return A}fromJSON(A){super.fromJSON(A),this.points=[];for(let P=0,v=A.points.length;P<v;P++){let t=A.points[P];this.points.push(new oA().fromArray(t))}return this}},ZD=Object.freeze({__proto__:null,ArcCurve:p8,CatmullRomCurve3:ir,CubicBezierCurve:or,CubicBezierCurve3:G8,EllipseCurve:nt,LineCurve:ar,LineCurve3:k8,QuadraticBezierCurve:nr,QuadraticBezierCurve3:W8,SplineCurve:cr}),S8=class extends y9{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(A){this.curves.push(A)}closePath(){let A=this.curves[0].getPoint(0),P=this.curves[this.curves.length-1].getPoint(1);if(!A.equals(P)){let v=A.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ZD[v](P,A))}return this}getPoint(A,P){let v=A*this.getLength(),t=this.getCurveLengths(),r=0;for(;r<t.length;){if(t[r]>=v){let s=t[r]-v,D=this.curves[r],i=D.getLength(),o=i===0?0:1-s/i;return D.getPointAt(o,P)}r++}return null}getLength(){let A=this.getCurveLengths();return A[A.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let A=[],P=0;for(let v=0,t=this.curves.length;v<t;v++)P+=this.curves[v].getLength(),A.push(P);return this.cacheLengths=A,A}getSpacedPoints(A=40){let P=[];for(let v=0;v<=A;v++)P.push(this.getPoint(v/A));return this.autoClose&&P.push(P[0]),P}getPoints(A=12){let P=[],v;for(let t=0,r=this.curves;t<r.length;t++){let s=r[t],D=s.isEllipseCurve?A*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?A*s.points.length:A,i=s.getPoints(D);for(let o=0;o<i.length;o++){let a=i[o];v&&v.equals(a)||(P.push(a),v=a)}}return this.autoClose&&P.length>1&&!P[P.length-1].equals(P[0])&&P.push(P[0]),P}copy(A){super.copy(A),this.curves=[];for(let P=0,v=A.curves.length;P<v;P++){let t=A.curves[P];this.curves.push(t.clone())}return this.autoClose=A.autoClose,this.cacheLengths=null,this}toJSON(){let A=super.toJSON();A.autoClose=this.autoClose,A.curves=[];for(let P=0,v=this.curves.length;P<v;P++){let t=this.curves[P];A.curves.push(t.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.autoClose=A.autoClose,this.curves=[];for(let P=0,v=A.curves.length;P<v;P++){let t=A.curves[P];this.curves.push(new ZD[t.type]().fromJSON(t))}return this.cacheLengths=null,this}},wr=class extends S8{constructor(A){super(),this.type="Path",this.currentPoint=new oA,A&&this.setFromPoints(A)}setFromPoints(A){this.moveTo(A[0].x,A[0].y);for(let P=1,v=A.length;P<v;P++)this.lineTo(A[P].x,A[P].y);return this}moveTo(A,P){return this.currentPoint.set(A,P),this}lineTo(A,P){let v=new ar(this.currentPoint.clone(),new oA(A,P));return this.curves.push(v),this.currentPoint.set(A,P),this}quadraticCurveTo(A,P,v,t){let r=new nr(this.currentPoint.clone(),new oA(A,P),new oA(v,t));return this.curves.push(r),this.currentPoint.set(v,t),this}bezierCurveTo(A,P,v,t,r,s){let D=new or(this.currentPoint.clone(),new oA(A,P),new oA(v,t),new oA(r,s));return this.curves.push(D),this.currentPoint.set(r,s),this}splineThru(A){let P=[this.currentPoint.clone()].concat(A),v=new cr(P);return this.curves.push(v),this.currentPoint.copy(A[A.length-1]),this}arc(A,P,v,t,r,s){let D=this.currentPoint.x,i=this.currentPoint.y;return this.absarc(A+D,P+i,v,t,r,s),this}absarc(A,P,v,t,r,s){return this.absellipse(A,P,v,v,t,r,s),this}ellipse(A,P,v,t,r,s,D,i){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absellipse(A+o,P+a,v,t,r,s,D,i),this}absellipse(A,P,v,t,r,s,D,i){let o=new nt(A,P,v,t,r,s,D,i);if(this.curves.length>0){let c=o.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(o);let a=o.getPoint(1);return this.currentPoint.copy(a),this}copy(A){return super.copy(A),this.currentPoint.copy(A.currentPoint),this}toJSON(){let A=super.toJSON();return A.currentPoint=this.currentPoint.toArray(),A}fromJSON(A){return super.fromJSON(A),this.currentPoint.fromArray(A.currentPoint),this}},_v=class extends wr{constructor(A){super(A),this.uuid=X9(),this.type="Shape",this.holes=[]}getPointsHoles(A){let P=[];for(let v=0,t=this.holes.length;v<t;v++)P[v]=this.holes[v].getPoints(A);return P}extractPoints(A){return{shape:this.getPoints(A),holes:this.getPointsHoles(A)}}copy(A){super.copy(A),this.holes=[];for(let P=0,v=A.holes.length;P<v;P++){let t=A.holes[P];this.holes.push(t.clone())}return this}toJSON(){let A=super.toJSON();A.uuid=this.uuid,A.holes=[];for(let P=0,v=this.holes.length;P<v;P++){let t=this.holes[P];A.holes.push(t.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.uuid=A.uuid,this.holes=[];for(let P=0,v=A.holes.length;P<v;P++){let t=A.holes[P];this.holes.push(new wr().fromJSON(t))}return this}};function V7(e,A,P=2){let v=A&&A.length,t=v?A[0]*P:e.length,r=I0(e,0,t,P,!0),s=[];if(!r||r.next===r.prev)return s;let D,i,o;if(v&&(r=_7(e,A,r,P)),e.length>80*P){D=e[0],i=e[1];let a=D,c=i;for(let w=P;w<t;w+=P){let n=e[w],Q=e[w+1];n<D&&(D=n),Q<i&&(i=Q),n>a&&(a=n),Q>c&&(c=Q)}o=Math.max(a-D,c-i),o=o!==0?32767/o:0}return gr(r,s,P,D,i,o,0),s}function I0(e,A,P,v,t){let r;if(t===oc(e,A,P,v)>0)for(let s=A;s<P;s+=v)r=xa(s/v|0,e[s],e[s+1],r);else for(let s=P-v;s>=A;s-=v)r=xa(s/v|0,e[s],e[s+1],r);return r&&ct(r,r.next)&&(Qr(r),r=r.next),r}function le(e,A){if(!e)return e;A||(A=e);let P=e,v;do if(v=!1,!P.steiner&&(ct(P,P.next)||pP(P.prev,P,P.next)===0)){if(Qr(P),P=A=P.prev,P===P.next)break;v=!0}else P=P.next;while(v||P!==A);return A}function gr(e,A,P,v,t,r,s){if(!e)return;!s&&r&&ec(e,v,t,r);let D=e;for(;e.prev!==e.next;){let i=e.prev,o=e.next;if(r?J7(e,v,t,r):H7(e)){A.push(i.i,e.i,o.i),Qr(e),e=o.next,D=o.next;continue}if(e=o,e===D){s?s===1?(e=N7(le(e),A),gr(e,A,P,v,t,r,2)):s===2&&X7(e,A,P,v,t,r):gr(le(e),A,P,v,t,r,1);break}}}function H7(e){let A=e.prev,P=e,v=e.next;if(pP(A,P,v)>=0)return!1;let t=A.x,r=P.x,s=v.x,D=A.y,i=P.y,o=v.y,a=Math.min(t,r,s),c=Math.min(D,i,o),w=Math.max(t,r,s),n=Math.max(D,i,o),Q=v.next;for(;Q!==A;){if(Q.x>=a&&Q.x<=w&&Q.y>=c&&Q.y<=n&&Rt(t,D,r,i,s,o,Q.x,Q.y)&&pP(Q.prev,Q,Q.next)>=0)return!1;Q=Q.next}return!0}function J7(e,A,P,v){let t=e.prev,r=e,s=e.next;if(pP(t,r,s)>=0)return!1;let D=t.x,i=r.x,o=s.x,a=t.y,c=r.y,w=s.y,n=Math.min(D,i,o),Q=Math.min(a,c,w),u=Math.max(D,i,o),C=Math.max(a,c,w),g=VD(n,Q,A,P,v),B=VD(u,C,A,P,v),b=e.prevZ,z=e.nextZ;for(;b&&b.z>=g&&z&&z.z<=B;){if(b.x>=n&&b.x<=u&&b.y>=Q&&b.y<=C&&b!==t&&b!==s&&Rt(D,a,i,c,o,w,b.x,b.y)&&pP(b.prev,b,b.next)>=0||(b=b.prevZ,z.x>=n&&z.x<=u&&z.y>=Q&&z.y<=C&&z!==t&&z!==s&&Rt(D,a,i,c,o,w,z.x,z.y)&&pP(z.prev,z,z.next)>=0))return!1;z=z.nextZ}for(;b&&b.z>=g;){if(b.x>=n&&b.x<=u&&b.y>=Q&&b.y<=C&&b!==t&&b!==s&&Rt(D,a,i,c,o,w,b.x,b.y)&&pP(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;z&&z.z<=B;){if(z.x>=n&&z.x<=u&&z.y>=Q&&z.y<=C&&z!==t&&z!==s&&Rt(D,a,i,c,o,w,z.x,z.y)&&pP(z.prev,z,z.next)>=0)return!1;z=z.nextZ}return!0}function N7(e,A){let P=e;do{let v=P.prev,t=P.next.next;!ct(v,t)&&M0(v,P,P.next,t)&&Cr(v,t)&&Cr(t,v)&&(A.push(v.i,P.i,t.i),Qr(P),Qr(P.next),P=e=t),P=P.next}while(P!==e);return le(P)}function X7(e,A,P,v,t,r){let s=e;do{let D=s.next.next;for(;D!==s.prev;){if(s.i!==D.i&&sc(s,D)){let i=U0(s,D);s=le(s,s.next),i=le(i,i.next),gr(s,A,P,v,t,r,0),gr(i,A,P,v,t,r,0);return}D=D.next}s=s.next}while(s!==e)}function _7(e,A,P,v){let t=[];for(let r=0,s=A.length;r<s;r++){let D=A[r]*v,i=r<s-1?A[r+1]*v:e.length,o=I0(e,D,i,v,!1);o===o.next&&(o.steiner=!0),t.push(rc(o))}t.sort($7);for(let r=0;r<t.length;r++)P=Ac(t[r],P);return P}function $7(e,A){let P=e.x-A.x;if(P===0&&(P=e.y-A.y,P===0)){let v=(e.next.y-e.y)/(e.next.x-e.x),t=(A.next.y-A.y)/(A.next.x-A.x);P=v-t}return P}function Ac(e,A){let P=Pc(e,A);if(!P)return A;let v=U0(P,e);return le(v,v.next),le(P,P.next)}function Pc(e,A){let P=A,v=e.x,t=e.y,r=-1/0,s;if(ct(e,P))return P;do{if(ct(e,P.next))return P.next;if(t<=P.y&&t>=P.next.y&&P.next.y!==P.y){let c=P.x+(t-P.y)*(P.next.x-P.x)/(P.next.y-P.y);if(c<=v&&c>r&&(r=c,s=P.x<P.next.x?P:P.next,c===v))return s}P=P.next}while(P!==A);if(!s)return null;let D=s,i=s.x,o=s.y,a=1/0;P=s;do{if(v>=P.x&&P.x>=i&&v!==P.x&&h0(t<o?v:r,t,i,o,t<o?r:v,t,P.x,P.y)){let c=Math.abs(t-P.y)/(v-P.x);Cr(P,e)&&(c<a||c===a&&(P.x>s.x||P.x===s.x&&vc(s,P)))&&(s=P,a=c)}P=P.next}while(P!==D);return s}function vc(e,A){return pP(e.prev,e,A.prev)<0&&pP(A.next,e,e.next)<0}function ec(e,A,P,v){let t=e;do t.z===0&&(t.z=VD(t.x,t.y,A,P,v)),t.prevZ=t.prev,t.nextZ=t.next,t=t.next;while(t!==e);t.prevZ.nextZ=null,t.prevZ=null,tc(t)}function tc(e){let A,P=1;do{let v=e,t;e=null;let r=null;for(A=0;v;){A++;let s=v,D=0;for(let o=0;o<P&&(D++,s=s.nextZ,!!s);o++);let i=P;for(;D>0||i>0&&s;)D!==0&&(i===0||!s||v.z<=s.z)?(t=v,v=v.nextZ,D--):(t=s,s=s.nextZ,i--),r?r.nextZ=t:e=t,t.prevZ=r,r=t;v=s}r.nextZ=null,P*=2}while(A>1);return e}function VD(e,A,P,v,t){return e=(e-P)*t|0,A=(A-v)*t|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,A=(A|A<<8)&16711935,A=(A|A<<4)&252645135,A=(A|A<<2)&858993459,A=(A|A<<1)&1431655765,e|A<<1}function rc(e){let A=e,P=e;do(A.x<P.x||A.x===P.x&&A.y<P.y)&&(P=A),A=A.next;while(A!==e);return P}function h0(e,A,P,v,t,r,s,D){return(t-s)*(A-D)>=(e-s)*(r-D)&&(e-s)*(v-D)>=(P-s)*(A-D)&&(P-s)*(r-D)>=(t-s)*(v-D)}function Rt(e,A,P,v,t,r,s,D){return!(e===s&&A===D)&&h0(e,A,P,v,t,r,s,D)}function sc(e,A){return e.next.i!==A.i&&e.prev.i!==A.i&&!Dc(e,A)&&(Cr(e,A)&&Cr(A,e)&&ic(e,A)&&(pP(e.prev,e,A.prev)||pP(e,A.prev,A))||ct(e,A)&&pP(e.prev,e,e.next)>0&&pP(A.prev,A,A.next)>0)}function pP(e,A,P){return(A.y-e.y)*(P.x-A.x)-(A.x-e.x)*(P.y-A.y)}function ct(e,A){return e.x===A.x&&e.y===A.y}function M0(e,A,P,v){let t=B8(pP(e,A,P)),r=B8(pP(e,A,v)),s=B8(pP(P,v,e)),D=B8(pP(P,v,A));return!!(t!==r&&s!==D||t===0&&Q8(e,P,A)||r===0&&Q8(e,v,A)||s===0&&Q8(P,e,v)||D===0&&Q8(P,A,v))}function Q8(e,A,P){return A.x<=Math.max(e.x,P.x)&&A.x>=Math.min(e.x,P.x)&&A.y<=Math.max(e.y,P.y)&&A.y>=Math.min(e.y,P.y)}function B8(e){return e>0?1:e<0?-1:0}function Dc(e,A){let P=e;do{if(P.i!==e.i&&P.next.i!==e.i&&P.i!==A.i&&P.next.i!==A.i&&M0(P,P.next,e,A))return!0;P=P.next}while(P!==e);return!1}function Cr(e,A){return pP(e.prev,e,e.next)<0?pP(e,A,e.next)>=0&&pP(e,e.prev,A)>=0:pP(e,A,e.prev)<0||pP(e,e.next,A)<0}function ic(e,A){let P=e,v=!1,t=(e.x+A.x)/2,r=(e.y+A.y)/2;do P.y>r!=P.next.y>r&&P.next.y!==P.y&&t<(P.next.x-P.x)*(r-P.y)/(P.next.y-P.y)+P.x&&(v=!v),P=P.next;while(P!==e);return v}function U0(e,A){let P=HD(e.i,e.x,e.y),v=HD(A.i,A.x,A.y),t=e.next,r=A.prev;return e.next=A,A.prev=e,P.next=t,t.prev=P,v.next=P,P.prev=v,r.next=v,v.prev=r,v}function xa(e,A,P,v){let t=HD(e,A,P);return v?(t.next=v.next,t.prev=v,v.next.prev=t,v.next=t):(t.prev=t,t.next=t),t}function Qr(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function HD(e,A,P){return{i:e,x:A,y:P,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function oc(e,A,P,v){let t=0;for(let r=A,s=P-v;r<P;r+=v)t+=(e[s]-e[r])*(e[r+1]+e[s+1]),s=r;return t}var JD=class{static triangulate(A,P,v=2){return V7(A,P,v)}},Pv=class e{static area(A){let P=A.length,v=0;for(let t=P-1,r=0;r<P;t=r++)v+=A[t].x*A[r].y-A[r].x*A[t].y;return v*.5}static isClockWise(A){return e.area(A)<0}static triangulateShape(A,P){let v=[],t=[],r=[];ya(A),fa(v,A);let s=A.length;P.forEach(ya);for(let i=0;i<P.length;i++)t.push(s),s+=P[i].length,fa(v,P[i]);let D=JD.triangulate(v,t);for(let i=0;i<D.length;i+=3)r.push(D.slice(i,i+3));return r}};function ya(e){let A=e.length;A>2&&e[A-1].equals(e[0])&&e.pop()}function fa(e,A){for(let P=0;P<A.length;P++)e.push(A[P].x),e.push(A[P].y)}var wt=class e extends EP{constructor(A=new _v([new oA(.5,.5),new oA(-.5,.5),new oA(-.5,-.5),new oA(.5,-.5)]),P={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:A,options:P},A=Array.isArray(A)?A:[A];let v=this,t=[],r=[];for(let D=0,i=A.length;D<i;D++){let o=A[D];s(o)}this.setAttribute("position",new AP(t,3)),this.setAttribute("uv",new AP(r,2)),this.computeVertexNormals();function s(D){let i=[],o=P.curveSegments!==void 0?P.curveSegments:12,a=P.steps!==void 0?P.steps:1,c=P.depth!==void 0?P.depth:1,w=P.bevelEnabled!==void 0?P.bevelEnabled:!0,n=P.bevelThickness!==void 0?P.bevelThickness:.2,Q=P.bevelSize!==void 0?P.bevelSize:n-.1,u=P.bevelOffset!==void 0?P.bevelOffset:0,C=P.bevelSegments!==void 0?P.bevelSegments:3,g=P.extrudePath,B=P.UVGenerator!==void 0?P.UVGenerator:ac,b,z=!1,l,I,E,T;if(g){b=g.getSpacedPoints(a),z=!0,w=!1;let vA=g.isCatmullRomCurve3?g.closed:!1;l=g.computeFrenetFrames(a,vA),I=new k,E=new k,T=new k}w||(C=0,n=0,Q=0,u=0);let y=D.extractPoints(o),M=y.shape,j=y.holes;if(!Pv.isClockWise(M)){M=M.reverse();for(let vA=0,cA=j.length;vA<cA;vA++){let nA=j[vA];Pv.isClockWise(nA)&&(j[vA]=nA.reverse())}}function m(vA){let nA=10000000000000001e-36,hA=vA[0];for(let uA=1;uA<=vA.length;uA++){let HA=uA%vA.length,mA=vA[HA],DP=mA.x-hA.x,aP=mA.y-hA.y,gP=DP*DP+aP*aP,W=Math.max(Math.abs(mA.x),Math.abs(mA.y),Math.abs(hA.x),Math.abs(hA.y)),jP=nA*W*W;if(gP<=jP){vA.splice(HA,1),uA--;continue}hA=mA}}m(M),j.forEach(m);let U=j.length,Y=M;for(let vA=0;vA<U;vA++){let cA=j[vA];M=M.concat(cA)}function F(vA,cA,nA){return cA||ZA("ExtrudeGeometry: vec does not exist"),vA.clone().addScaledVector(cA,nA)}let p=M.length;function V(vA,cA,nA){let hA,uA,HA,mA=vA.x-cA.x,DP=vA.y-cA.y,aP=nA.x-vA.x,gP=nA.y-vA.y,W=mA*mA+DP*DP,jP=mA*gP-DP*aP;if(Math.abs(jP)>Number.EPSILON){let vP=Math.sqrt(W),uP=Math.sqrt(aP*aP+gP*gP),DA=cA.x-DP/vP,yP=cA.y+mA/vP,pA=nA.x-gP/uP,KA=nA.y+aP/uP,x=((pA-DA)*gP-(KA-yP)*aP)/(mA*gP-DP*aP);hA=DA+mA*x-vA.x,uA=yP+DP*x-vA.y;let L=hA*hA+uA*uA;if(L<=2)return new oA(hA,uA);HA=Math.sqrt(L/2)}else{let vP=!1;mA>Number.EPSILON?aP>Number.EPSILON&&(vP=!0):mA<-Number.EPSILON?aP<-Number.EPSILON&&(vP=!0):Math.sign(DP)===Math.sign(gP)&&(vP=!0),vP?(hA=-DP,uA=mA,HA=Math.sqrt(W)):(hA=mA,uA=DP,HA=Math.sqrt(W/2))}return new oA(hA/HA,uA/HA)}let O=[];for(let vA=0,cA=Y.length,nA=cA-1,hA=vA+1;vA<cA;vA++,nA++,hA++)nA===cA&&(nA=0),hA===cA&&(hA=0),O[vA]=V(Y[vA],Y[nA],Y[hA]);let J=[],_,aA=O.concat();for(let vA=0,cA=U;vA<cA;vA++){let nA=j[vA];_=[];for(let hA=0,uA=nA.length,HA=uA-1,mA=hA+1;hA<uA;hA++,HA++,mA++)HA===uA&&(HA=0),mA===uA&&(mA=0),_[hA]=V(nA[hA],nA[HA],nA[mA]);J.push(_),aA=aA.concat(_)}let MA;if(C===0)MA=Pv.triangulateShape(Y,j);else{let vA=[],cA=[];for(let nA=0;nA<C;nA++){let hA=nA/C,uA=n*Math.cos(hA*Math.PI/2),HA=Q*Math.sin(hA*Math.PI/2)+u;for(let mA=0,DP=Y.length;mA<DP;mA++){let aP=F(Y[mA],O[mA],HA);WA(aP.x,aP.y,-uA),hA===0&&vA.push(aP)}for(let mA=0,DP=U;mA<DP;mA++){let aP=j[mA];_=J[mA];let gP=[];for(let W=0,jP=aP.length;W<jP;W++){let vP=F(aP[W],_[W],HA);WA(vP.x,vP.y,-uA),hA===0&&gP.push(vP)}hA===0&&cA.push(gP)}}MA=Pv.triangulateShape(vA,cA)}let Z=MA.length,BA=Q+u;for(let vA=0;vA<p;vA++){let cA=w?F(M[vA],aA[vA],BA):M[vA];z?(E.copy(l.normals[0]).multiplyScalar(cA.x),I.copy(l.binormals[0]).multiplyScalar(cA.y),T.copy(b[0]).add(E).add(I),WA(T.x,T.y,T.z)):WA(cA.x,cA.y,0)}for(let vA=1;vA<=a;vA++)for(let cA=0;cA<p;cA++){let nA=w?F(M[cA],aA[cA],BA):M[cA];z?(E.copy(l.normals[vA]).multiplyScalar(nA.x),I.copy(l.binormals[vA]).multiplyScalar(nA.y),T.copy(b[vA]).add(E).add(I),WA(T.x,T.y,T.z)):WA(nA.x,nA.y,c/a*vA)}for(let vA=C-1;vA>=0;vA--){let cA=vA/C,nA=n*Math.cos(cA*Math.PI/2),hA=Q*Math.sin(cA*Math.PI/2)+u;for(let uA=0,HA=Y.length;uA<HA;uA++){let mA=F(Y[uA],O[uA],hA);WA(mA.x,mA.y,c+nA)}for(let uA=0,HA=j.length;uA<HA;uA++){let mA=j[uA];_=J[uA];for(let DP=0,aP=mA.length;DP<aP;DP++){let gP=F(mA[DP],_[DP],hA);z?WA(gP.x,gP.y+b[a-1].y,b[a-1].x+nA):WA(gP.x,gP.y,c+nA)}}}UA(),FA();function UA(){let vA=t.length/3;if(w){let cA=0,nA=p*cA;for(let hA=0;hA<Z;hA++){let uA=MA[hA];hP(uA[2]+nA,uA[1]+nA,uA[0]+nA)}cA=a+C*2,nA=p*cA;for(let hA=0;hA<Z;hA++){let uA=MA[hA];hP(uA[0]+nA,uA[1]+nA,uA[2]+nA)}}else{for(let cA=0;cA<Z;cA++){let nA=MA[cA];hP(nA[2],nA[1],nA[0])}for(let cA=0;cA<Z;cA++){let nA=MA[cA];hP(nA[0]+p*a,nA[1]+p*a,nA[2]+p*a)}}v.addGroup(vA,t.length/3-vA,0)}function FA(){let vA=t.length/3,cA=0;zA(Y,cA),cA+=Y.length;for(let nA=0,hA=j.length;nA<hA;nA++){let uA=j[nA];zA(uA,cA),cA+=uA.length}v.addGroup(vA,t.length/3-vA,1)}function zA(vA,cA){let nA=vA.length;for(;--nA>=0;){let hA=nA,uA=nA-1;uA<0&&(uA=vA.length-1);for(let HA=0,mA=a+C*2;HA<mA;HA++){let DP=p*HA,aP=p*(HA+1),gP=cA+hA+DP,W=cA+uA+DP,jP=cA+uA+aP,vP=cA+hA+aP;OA(gP,W,jP,vP)}}}function WA(vA,cA,nA){i.push(vA),i.push(cA),i.push(nA)}function hP(vA,cA,nA){NA(vA),NA(cA),NA(nA);let hA=t.length/3,uA=B.generateTopUV(v,t,hA-3,hA-2,hA-1);sP(uA[0]),sP(uA[1]),sP(uA[2])}function OA(vA,cA,nA,hA){NA(vA),NA(cA),NA(hA),NA(cA),NA(nA),NA(hA);let uA=t.length/3,HA=B.generateSideWallUV(v,t,uA-6,uA-3,uA-2,uA-1);sP(HA[0]),sP(HA[1]),sP(HA[3]),sP(HA[1]),sP(HA[2]),sP(HA[3])}function NA(vA){t.push(i[vA*3+0]),t.push(i[vA*3+1]),t.push(i[vA*3+2])}function sP(vA){r.push(vA.x),r.push(vA.y)}}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}toJSON(){let A=super.toJSON(),P=this.parameters.shapes,v=this.parameters.options;return nc(P,v,A)}static fromJSON(A,P){let v=[];for(let r=0,s=A.shapes.length;r<s;r++){let D=P[A.shapes[r]];v.push(D)}let t=A.options.extrudePath;return t!==void 0&&(A.options.extrudePath=new ZD[t.type]().fromJSON(t)),new e(v,A.options)}},ac={generateTopUV:function(e,A,P,v,t){let r=A[P*3],s=A[P*3+1],D=A[v*3],i=A[v*3+1],o=A[t*3],a=A[t*3+1];return[new oA(r,s),new oA(D,i),new oA(o,a)]},generateSideWallUV:function(e,A,P,v,t,r){let s=A[P*3],D=A[P*3+1],i=A[P*3+2],o=A[v*3],a=A[v*3+1],c=A[v*3+2],w=A[t*3],n=A[t*3+1],Q=A[t*3+2],u=A[r*3],C=A[r*3+1],g=A[r*3+2];return Math.abs(D-a)<Math.abs(s-o)?[new oA(s,1-i),new oA(o,1-c),new oA(w,1-Q),new oA(u,1-g)]:[new oA(D,1-i),new oA(a,1-c),new oA(n,1-Q),new oA(C,1-g)]}};function nc(e,A,P){if(P.shapes=[],Array.isArray(e))for(let v=0,t=e.length;v<t;v++){let r=e[v];P.shapes.push(r.uuid)}else P.shapes.push(e.uuid);return P.options=Object.assign({},A),A.extrudePath!==void 0&&(P.options.extrudePath=A.extrudePath.toJSON()),P}var Br=class e extends d8{constructor(A=1,P=0){let v=(1+Math.sqrt(5))/2,t=[-1,v,0,1,v,0,-1,-v,0,1,-v,0,0,-1,v,0,1,v,0,-1,-v,0,1,-v,v,0,-1,v,0,1,-v,0,-1,-v,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(t,r,A,P),this.type="IcosahedronGeometry",this.parameters={radius:A,detail:P}}static fromJSON(A){return new e(A.radius,A.detail)}};var r9=class e extends EP{constructor(A=1,P=1,v=1,t=1){super(),this.type="PlaneGeometry",this.parameters={width:A,height:P,widthSegments:v,heightSegments:t};let r=A/2,s=P/2,D=Math.floor(v),i=Math.floor(t),o=D+1,a=i+1,c=A/D,w=P/i,n=[],Q=[],u=[],C=[];for(let g=0;g<a;g++){let B=g*w-s;for(let b=0;b<o;b++){let z=b*c-r;Q.push(z,-B,0),u.push(0,0,1),C.push(b/D),C.push(1-g/i)}}for(let g=0;g<i;g++)for(let B=0;B<D;B++){let b=B+o*g,z=B+o*(g+1),l=B+1+o*(g+1),I=B+1+o*g;n.push(b,z,I),n.push(z,l,I)}this.setIndex(n),this.setAttribute("position",new AP(Q,3)),this.setAttribute("normal",new AP(u,3)),this.setAttribute("uv",new AP(C,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new e(A.width,A.height,A.widthSegments,A.heightSegments)}};var zr=class e extends EP{constructor(A=new _v([new oA(0,.5),new oA(-.5,-.5),new oA(.5,-.5)]),P=12){super(),this.type="ShapeGeometry",this.parameters={shapes:A,curveSegments:P};let v=[],t=[],r=[],s=[],D=0,i=0;if(Array.isArray(A)===!1)o(A);else for(let a=0;a<A.length;a++)o(A[a]),this.addGroup(D,i,a),D+=i,i=0;this.setIndex(v),this.setAttribute("position",new AP(t,3)),this.setAttribute("normal",new AP(r,3)),this.setAttribute("uv",new AP(s,2));function o(a){let c=t.length/3,w=a.extractPoints(P),n=w.shape,Q=w.holes;Pv.isClockWise(n)===!1&&(n=n.reverse());for(let C=0,g=Q.length;C<g;C++){let B=Q[C];Pv.isClockWise(B)===!0&&(Q[C]=B.reverse())}let u=Pv.triangulateShape(n,Q);for(let C=0,g=Q.length;C<g;C++){let B=Q[C];n=n.concat(B)}for(let C=0,g=n.length;C<g;C++){let B=n[C];t.push(B.x,B.y,0),r.push(0,0,1),s.push(B.x,B.y)}for(let C=0,g=u.length;C<g;C++){let B=u[C],b=B[0]+c,z=B[1]+c,l=B[2]+c;v.push(b,z,l),i+=3}}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}toJSON(){let A=super.toJSON(),P=this.parameters.shapes;return cc(P,A)}static fromJSON(A,P){let v=[];for(let t=0,r=A.shapes.length;t<r;t++){let s=P[A.shapes[t]];v.push(s)}return new e(v,A.curveSegments)}};function cc(e,A){if(A.shapes=[],Array.isArray(e))for(let P=0,v=e.length;P<v;P++){let t=e[P];A.shapes.push(t.uuid)}else A.shapes.push(e.uuid);return A}var f9=class e extends EP{constructor(A=1,P=32,v=16,t=0,r=Math.PI*2,s=0,D=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:A,widthSegments:P,heightSegments:v,phiStart:t,phiLength:r,thetaStart:s,thetaLength:D},P=Math.max(3,Math.floor(P)),v=Math.max(2,Math.floor(v));let i=Math.min(s+D,Math.PI),o=0,a=[],c=new k,w=new k,n=[],Q=[],u=[],C=[];for(let g=0;g<=v;g++){let B=[],b=g/v,z=s+b*D,l=A*Math.cos(z),I=Math.sqrt(A*A-l*l),E=0;g===0&&s===0?E=.5/P:g===v&&i===Math.PI&&(E=-.5/P);for(let T=0;T<=P;T++){let y=T/P,M=t+y*r;c.x=-I*Math.cos(M),c.y=l,c.z=I*Math.sin(M),Q.push(c.x,c.y,c.z),w.copy(c).normalize(),u.push(w.x,w.y,w.z),C.push(y+E,1-b),B.push(o++)}a.push(B)}for(let g=0;g<v;g++)for(let B=0;B<P;B++){let b=a[g][B+1],z=a[g][B],l=a[g+1][B],I=a[g+1][B+1];(g!==0||s>0)&&n.push(b,z,I),(g!==v-1||i<Math.PI)&&n.push(z,l,I)}this.setIndex(n),this.setAttribute("position",new AP(Q,3)),this.setAttribute("normal",new AP(u,3)),this.setAttribute("uv",new AP(C,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new e(A.radius,A.widthSegments,A.heightSegments,A.phiStart,A.phiLength,A.thetaStart,A.thetaLength)}};var ur=class e extends EP{constructor(A=1,P=.4,v=12,t=48,r=Math.PI*2,s=0,D=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:A,tube:P,radialSegments:v,tubularSegments:t,arc:r,thetaStart:s,thetaLength:D},v=Math.floor(v),t=Math.floor(t);let i=[],o=[],a=[],c=[],w=new k,n=new k,Q=new k;for(let u=0;u<=v;u++){let C=s+u/v*D;for(let g=0;g<=t;g++){let B=g/t*r;n.x=(A+P*Math.cos(C))*Math.cos(B),n.y=(A+P*Math.cos(C))*Math.sin(B),n.z=P*Math.sin(C),o.push(n.x,n.y,n.z),w.x=A*Math.cos(B),w.y=A*Math.sin(B),Q.subVectors(n,w).normalize(),a.push(Q.x,Q.y,Q.z),c.push(g/t),c.push(u/v)}}for(let u=1;u<=v;u++)for(let C=1;C<=t;C++){let g=(t+1)*u+C-1,B=(t+1)*(u-1)+C-1,b=(t+1)*(u-1)+C,z=(t+1)*u+C;i.push(g,B,z),i.push(B,b,z)}this.setIndex(i),this.setAttribute("position",new AP(o,3)),this.setAttribute("normal",new AP(a,3)),this.setAttribute("uv",new AP(c,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new e(A.radius,A.tube,A.radialSegments,A.tubularSegments,A.arc,A.thetaStart,A.thetaLength)}};function de(e){let A={};for(let P in e){A[P]={};for(let v in e[P]){let t=e[P][v];if(ja(t))t.isRenderTargetTexture?(GA("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),A[P][v]=null):A[P][v]=t.clone();else if(Array.isArray(t))if(ja(t[0])){let r=[];for(let s=0,D=t.length;s<D;s++)r[s]=t[s].clone();A[P][v]=r}else A[P][v]=t.slice();else A[P][v]=t}}return A}function n9(e){let A={};for(let P=0;P<e.length;P++){let v=de(e[P]);for(let t in v)A[t]=v[t]}return A}function ja(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function wc(e){let A=[];for(let P=0;P<e.length;P++)A.push(e[P].clone());return A}function fi(e){let A=e.getRenderTarget();return A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:tP.workingColorSpace}var x0={clone:de,merge:n9},gc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,T9=class extends z9{constructor(A){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gc,this.fragmentShader=Cc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&this.setValues(A)}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=de(A.uniforms),this.uniformsGroups=wc(A.uniformsGroups),this.defines=Object.assign({},A.defines),this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.fog=A.fog,this.lights=A.lights,this.clipping=A.clipping,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this.defaultAttributeValues=Object.assign({},A.defaultAttributeValues),this.index0AttributeName=A.index0AttributeName,this.uniformsNeedUpdate=A.uniformsNeedUpdate,this}toJSON(A){let P=super.toJSON(A);P.glslVersion=this.glslVersion,P.uniforms={};for(let t in this.uniforms){let s=this.uniforms[t].value;s&&s.isTexture?P.uniforms[t]={type:"t",value:s.toJSON(A).uuid}:s&&s.isColor?P.uniforms[t]={type:"c",value:s.getHex()}:s&&s.isVector2?P.uniforms[t]={type:"v2",value:s.toArray()}:s&&s.isVector3?P.uniforms[t]={type:"v3",value:s.toArray()}:s&&s.isVector4?P.uniforms[t]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?P.uniforms[t]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?P.uniforms[t]={type:"m4",value:s.toArray()}:P.uniforms[t]={value:s}}Object.keys(this.defines).length>0&&(P.defines=this.defines),P.vertexShader=this.vertexShader,P.fragmentShader=this.fragmentShader,P.lights=this.lights,P.clipping=this.clipping;let v={};for(let t in this.extensions)this.extensions[t]===!0&&(v[t]=!0);return Object.keys(v).length>0&&(P.extensions=v),P}fromJSON(A,P){if(super.fromJSON(A,P),A.uniforms!==void 0)for(let v in A.uniforms){let t=A.uniforms[v];switch(this.uniforms[v]={},t.type){case"t":this.uniforms[v].value=P[t.value]||null;break;case"c":this.uniforms[v].value=new YA().setHex(t.value);break;case"v2":this.uniforms[v].value=new oA().fromArray(t.value);break;case"v3":this.uniforms[v].value=new k().fromArray(t.value);break;case"v4":this.uniforms[v].value=new LP().fromArray(t.value);break;case"m3":this.uniforms[v].value=new JA().fromArray(t.value);break;case"m4":this.uniforms[v].value=new VA().fromArray(t.value);break;default:this.uniforms[v].value=t.value}}if(A.defines!==void 0&&(this.defines=A.defines),A.vertexShader!==void 0&&(this.vertexShader=A.vertexShader),A.fragmentShader!==void 0&&(this.fragmentShader=A.fragmentShader),A.glslVersion!==void 0&&(this.glslVersion=A.glslVersion),A.extensions!==void 0)for(let v in A.extensions)this.extensions[v]=A.extensions[v];return A.lights!==void 0&&(this.lights=A.lights),A.clipping!==void 0&&(this.clipping=A.clipping),this}},F8=class extends T9{constructor(A){super(A),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Le=class extends z9{constructor(A){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new YA(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new YA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yr,this.normalScale=new oA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tv,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.defines={STANDARD:""},this.color.copy(A.color),this.roughness=A.roughness,this.metalness=A.metalness,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.roughnessMap=A.roughnessMap,this.metalnessMap=A.metalnessMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.envMapIntensity=A.envMapIntensity,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},u9=class extends Le{constructor(A){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oA(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return iP(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(P){this.ior=(1+.4*P)/(1-.4*P)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new YA(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new YA(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new YA(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(A)}get anisotropy(){return this._anisotropy}set anisotropy(A){this._anisotropy>0!=A>0&&this.version++,this._anisotropy=A}get clearcoat(){return this._clearcoat}set clearcoat(A){this._clearcoat>0!=A>0&&this.version++,this._clearcoat=A}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(A){this._diffuseRoughness>0!=A>0&&this.version++,this._diffuseRoughness=A}get iridescence(){return this._iridescence}set iridescence(A){this._iridescence>0!=A>0&&this.version++,this._iridescence=A}get dispersion(){return this._dispersion}set dispersion(A){this._dispersion>0!=A>0&&this.version++,this._dispersion=A}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(A){this._retroreflectivity>0!=A>0&&this.version++,this._retroreflectivity=A}get sheen(){return this._sheen}set sheen(A){this._sheen>0!=A>0&&this.version++,this._sheen=A}get transmission(){return this._transmission}set transmission(A){this._transmission>0!=A>0&&this.version++,this._transmission=A}get iridescenceThicknessRange(){return we('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(A){we('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=A[0],this.iridescenceThicknessMaximum=A[1]}copy(A){return super.copy(A),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=A.anisotropy,this.anisotropyRotation=A.anisotropyRotation,this.anisotropyMap=A.anisotropyMap,this.clearcoat=A.clearcoat,this.clearcoatMap=A.clearcoatMap,this.clearcoatRoughness=A.clearcoatRoughness,this.clearcoatRoughnessMap=A.clearcoatRoughnessMap,this.clearcoatNormalMap=A.clearcoatNormalMap,this.clearcoatNormalScale.copy(A.clearcoatNormalScale),this.diffuseRoughness=A.diffuseRoughness,this.diffuseRoughnessMap=A.diffuseRoughnessMap,this.dispersion=A.dispersion,this.ior=A.ior,this.iridescence=A.iridescence,this.iridescenceMap=A.iridescenceMap,this.iridescenceIOR=A.iridescenceIOR,this.iridescenceThicknessMinimum=A.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=A.iridescenceThicknessMaximum,this.iridescenceThicknessMap=A.iridescenceThicknessMap,this.retroreflectivity=A.retroreflectivity,this.sheen=A.sheen,this.sheenColor.copy(A.sheenColor),this.sheenColorMap=A.sheenColorMap,this.sheenRoughness=A.sheenRoughness,this.sheenRoughnessMap=A.sheenRoughnessMap,this.transmission=A.transmission,this.transmissionMap=A.transmissionMap,this.thickness=A.thickness,this.thicknessMap=A.thicknessMap,this.attenuationDistance=A.attenuationDistance,this.attenuationColor.copy(A.attenuationColor),this.specularIntensity=A.specularIntensity,this.specularIntensityMap=A.specularIntensityMap,this.specularColor.copy(A.specularColor),this.specularColorMap=A.specularColorMap,this}};var j9=class extends z9{constructor(A){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new YA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new YA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yr,this.normalScale=new oA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tv,this.combine=_8,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.envMapIntensity=A.envMapIntensity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},O8=class extends z9{constructor(A){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=c0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}},q8=class extends z9{constructor(A){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(A)}copy(A){return super.copy(A),this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}};function Rv(e,A){return!e||e.constructor===A?e:typeof A.BYTES_PER_ELEMENT=="number"?new A(e):Array.prototype.slice.call(e)}function Kt(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Qc(e){function A(t,r){return e[t]-e[r]}let P=e.length,v=new Array(P);for(let t=0;t!==P;++t)v[t]=t;return v.sort(A),v}function Ya(e,A,P){let v=e.length,t=new e.constructor(v);for(let r=0,s=0;s!==v;++r){let D=P[r]*A;for(let i=0;i!==A;++i)t[s++]=e[D+i]}return t}function Bc(e,A,P,v){let t=1,r=e[0];for(;r!==void 0&&r[v]===void 0;)r=e[t++];if(r===void 0)return;let s=r[v];if(s!==void 0)if(Array.isArray(s))do s=r[v],s!==void 0&&(A.push(r.time),P.push(...s)),r=e[t++];while(r!==void 0);else if(s.toArray!==void 0)do s=r[v],s!==void 0&&(A.push(r.time),s.toArray(P,P.length)),r=e[t++];while(r!==void 0);else do s=r[v],s!==void 0&&(A.push(r.time),P.push(s)),r=e[t++];while(r!==void 0)}var rv=class{constructor(A,P,v,t){this.parameterPositions=A,this._cachedIndex=0,this.resultBuffer=t!==void 0?t:new P.constructor(v),this.sampleValues=P,this.valueSize=v,this.settings=null,this.DefaultSettings_={}}evaluate(A){let P=this.parameterPositions,v=this._cachedIndex,t=P[v],r=P[v-1];v:{A:{let s;P:{e:if(!(A<t)){for(let D=v+2;;){if(t===void 0){if(A<r)break e;return v=P.length,this._cachedIndex=v,this.copySampleValue_(v-1)}if(v===D)break;if(r=t,t=P[++v],A<t)break A}s=P.length;break P}if(!(A>=r)){let D=P[1];A<D&&(v=2,r=D);for(let i=v-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(v===i)break;if(t=r,r=P[--v-1],A>=r)break A}s=v,v=0;break P}break v}for(;v<s;){let D=v+s>>>1;A<P[D]?s=D:v=D+1}if(t=P[v],r=P[v-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(t===void 0)return v=P.length,this._cachedIndex=v,this.copySampleValue_(v-1)}this._cachedIndex=v,this.intervalChanged_(v,r,t)}return this.interpolate_(v,r,A,t)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(A){let P=this.resultBuffer,v=this.sampleValues,t=this.valueSize,r=A*t;for(let s=0;s!==t;++s)P[s]=v[r+s];return P}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},R8=class extends rv{constructor(A,P,v,t){super(A,P,v,t),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:OD,endingEnd:OD}}intervalChanged_(A,P,v){let t=this.parameterPositions,r=A-2,s=A+1,D=t[r],i=t[s];if(D===void 0)switch(this.getSettings_().endingStart){case qD:r=A,D=2*P-v;break;case RD:r=t.length-2,D=P+t[r]-t[r+1];break;default:r=A,D=v}if(i===void 0)switch(this.getSettings_().endingEnd){case qD:s=A,i=2*v-P;break;case RD:s=1,i=v+t[1]-t[0];break;default:s=A-1,i=P}let o=(v-P)*.5,a=this.valueSize;this._weightPrev=o/(P-D),this._weightNext=o/(i-v),this._offsetPrev=r*a,this._offsetNext=s*a}interpolate_(A,P,v,t){let r=this.resultBuffer,s=this.sampleValues,D=this.valueSize,i=A*D,o=i-D,a=this._offsetPrev,c=this._offsetNext,w=this._weightPrev,n=this._weightNext,Q=(v-P)/(t-P),u=Q*Q,C=u*Q,g=-w*C+2*w*u-w*Q,B=(1+w)*C+(-1.5-2*w)*u+(-.5+w)*Q+1,b=(-1-n)*C+(1.5+n)*u+.5*Q,z=n*C-n*u;for(let l=0;l!==D;++l)r[l]=g*s[a+l]+B*s[o+l]+b*s[i+l]+z*s[c+l];return r}},K8=class extends rv{constructor(A,P,v,t){super(A,P,v,t)}interpolate_(A,P,v,t){let r=this.resultBuffer,s=this.sampleValues,D=this.valueSize,i=A*D,o=i-D,a=(v-P)/(t-P),c=1-a;for(let w=0;w!==D;++w)r[w]=s[o+w]*c+s[i+w]*a;return r}},Z8=class extends rv{constructor(A,P,v,t){super(A,P,v,t)}interpolate_(A){return this.copySampleValue_(A-1)}},V8=class extends rv{interpolate_(A,P,v,t){let r=this.resultBuffer,s=this.sampleValues,D=this.valueSize,i=A*D,o=i-D,a=this.inTangents,c=this.outTangents;if(!a||!c){let Q=(v-P)/(t-P),u=1-Q;for(let C=0;C!==D;++C)r[C]=s[o+C]*u+s[i+C]*Q;return r}let w=D*2,n=A-1;for(let Q=0;Q!==D;++Q){let u=s[o+Q],C=s[i+Q],g=n*w+Q*2,B=c[g],b=c[g+1],z=A*w+Q*2,l=a[z],I=a[z+1],E=uc(v,P,B,l,t);r[Q]=y0(E,u,b,I,C)}return r}};function y0(e,A,P,v,t){let r=1-e;return r*r*r*A+3*r*r*e*P+3*r*e*e*v+e*e*e*t}function zc(e,A,P,v,t){let r=1-e;return 3*r*r*(P-A)+6*r*e*(v-P)+3*e*e*(t-v)}function uc(e,A,P,v,t){let r=(e-A)/(t-A);for(let s=0;s<8;s++){let D=y0(r,A,P,v,t)-e;if(Math.abs(D)<1e-10)break;let i=zc(r,A,P,v,t);if(Math.abs(i)<1e-10)break;r=Math.max(0,Math.min(1,r-D/i))}return r}var l9=class{constructor(A,P,v,t){if(A===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(P===void 0||P.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+A);this.name=A,this.times=Rv(P,this.TimeBufferType),this.values=Rv(v,this.ValueBufferType),this.setInterpolation(t||this.DefaultInterpolation)}static toJSON(A){let P=A.constructor,v;if(P.toJSON!==this.toJSON)v=P.toJSON(A);else{v={name:A.name,times:Rv(A.times,Array),values:Rv(A.values,Array)};let t=A.getInterpolation();t!==A.DefaultInterpolation&&(v.interpolation=t),Kt(A.settings)&&(v.settings={inTangents:Rv(A.settings.inTangents,Array),outTangents:Rv(A.settings.outTangents,Array)})}return v.type=A.ValueTypeName,v}InterpolantFactoryMethodDiscrete(A){return new Z8(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodLinear(A){return new K8(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodSmooth(A){return new R8(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodBezier(A){let P=new V8(this.times,this.values,this.getValueSize(),A);return this.settings&&(P.inTangents=this.settings.inTangents,P.outTangents=this.settings.outTangents),P}setInterpolation(A){let P;switch(A){case ge:P=this.InterpolantFactoryMethodDiscrete;break;case Ce:P=this.InterpolantFactoryMethodLinear;break;case b8:P=this.InterpolantFactoryMethodSmooth;break;case FD:P=this.InterpolantFactoryMethodBezier;break}if(P===void 0){let v="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(A!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(v);return GA("KeyframeTrack:",v),this}return this.createInterpolant=P,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ge;case this.InterpolantFactoryMethodLinear:return Ce;case this.InterpolantFactoryMethodSmooth:return b8;case this.InterpolantFactoryMethodBezier:return FD}}getValueSize(){return this.values.length/this.times.length}shift(A){if(A!==0){let P=this.times;for(let v=0,t=P.length;v!==t;++v)P[v]+=A;Kt(this.settings)&&(ma(this.settings.inTangents,A),ma(this.settings.outTangents,A))}return this}scale(A){if(A!==1){let P=this.times;for(let v=0,t=P.length;v!==t;++v)P[v]*=A;Kt(this.settings)&&(da(this.settings.inTangents,A),da(this.settings.outTangents,A))}return this}trim(A,P){let v=this.times,t=v.length,r=0,s=t-1;for(;r!==t&&v[r]<A;)++r;for(;s!==-1&&v[s]>P;)--s;if(++s,r!==0||s!==t){r>=s&&(s=Math.max(s,1),r=s-1);let D=this.getValueSize();this.times=v.slice(r,s),this.values=this.values.slice(r*D,s*D)}return this}validate(){let A=!0,P=this.getValueSize();P-Math.floor(P)!==0&&(ZA("KeyframeTrack: Invalid value size in track.",this),A=!1);let v=this.times,t=this.values,r=v.length;r===0&&(ZA("KeyframeTrack: Track is empty.",this),A=!1);let s=null;for(let D=0;D!==r;D++){let i=v[D];if(typeof i=="number"&&isNaN(i)){ZA("KeyframeTrack: Time is not a valid number.",this,D,i),A=!1;break}if(s!==null&&s>i){ZA("KeyframeTrack: Out of order keys.",this,D,i,s),A=!1;break}s=i}if(t!==void 0&&e7(t))for(let D=0,i=t.length;D!==i;++D){let o=t[D];if(isNaN(o)){ZA("KeyframeTrack: Value is not a valid number.",this,D,o),A=!1;break}}return A}optimize(){let A=this.times.slice(),P=this.values.slice(),v=this.getValueSize(),t=this.getInterpolation()===b8,r=A.length-1,s=1;for(let D=1;D<r;++D){let i=!1,o=A[D],a=A[D+1];if(o!==a&&(D!==1||o!==A[0]))if(t)i=!0;else{let c=D*v,w=c-v,n=c+v;for(let Q=0;Q!==v;++Q){let u=P[c+Q];if(u!==P[w+Q]||u!==P[n+Q]){i=!0;break}}}if(i){if(D!==s){A[s]=A[D];let c=D*v,w=s*v;for(let n=0;n!==v;++n)P[w+n]=P[c+n]}++s}}if(r>0){A[s]=A[r];for(let D=r*v,i=s*v,o=0;o!==v;++o)P[i+o]=P[D+o];++s}return s!==A.length?(this.times=A.slice(0,s),this.values=P.slice(0,s*v)):(this.times=A,this.values=P),this}clone(){let A=this.times.slice(),P=this.values.slice(),v=this.constructor,t=new v(this.name,A,P);return t.createInterpolant=this.createInterpolant,Kt(this.settings)&&(t.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),t}};function ma(e,A){for(let P=0,v=e.length;P!==v;P+=2)e[P]+=A}function da(e,A){for(let P=0,v=e.length;P!==v;P+=2)e[P]*=A}l9.prototype.ValueTypeName="";l9.prototype.TimeBufferType=Float32Array;l9.prototype.ValueBufferType=Float32Array;l9.prototype.DefaultInterpolation=Ce;var hv=class extends l9{constructor(A,P,v){super(A,P,v)}};hv.prototype.ValueTypeName="bool";hv.prototype.ValueBufferType=Array;hv.prototype.DefaultInterpolation=ge;hv.prototype.InterpolantFactoryMethodLinear=void 0;hv.prototype.InterpolantFactoryMethodSmooth=void 0;var br=class extends l9{constructor(A,P,v,t){super(A,P,v,t)}};br.prototype.ValueTypeName="color";var Mv=class extends l9{constructor(A,P,v,t){super(A,P,v,t)}};Mv.prototype.ValueTypeName="number";var H8=class extends rv{constructor(A,P,v,t){super(A,P,v,t)}interpolate_(A,P,v,t){let r=this.resultBuffer,s=this.sampleValues,D=this.valueSize,i=(v-P)/(t-P),o=A*D;for(let a=o+D;o!==a;o+=4)YP.slerpFlat(r,0,s,o-D,s,o,i);return r}},Uv=class extends l9{constructor(A,P,v,t){super(A,P,v,t)}InterpolantFactoryMethodLinear(A){return new H8(this.times,this.values,this.getValueSize(),A)}};Uv.prototype.ValueTypeName="quaternion";Uv.prototype.InterpolantFactoryMethodSmooth=void 0;var xv=class extends l9{constructor(A,P,v){super(A,P,v)}};xv.prototype.ValueTypeName="string";xv.prototype.ValueBufferType=Array;xv.prototype.DefaultInterpolation=ge;xv.prototype.InterpolantFactoryMethodLinear=void 0;xv.prototype.InterpolantFactoryMethodSmooth=void 0;var $v=class extends l9{constructor(A,P,v,t){super(A,P,v,t)}};$v.prototype.ValueTypeName="vector";var Er=class{constructor(A="",P=-1,v=[],t=n0){this.name=A,this.tracks=v,this.duration=P,this.blendMode=t,this.uuid=X9(),this.userData={},this.duration<0&&this.resetDuration()}static parse(A){let P=[],v=A.tracks,t=1/(A.fps||1);for(let s=0,D=v.length;s!==D;++s)P.push(Ec(v[s]).scale(t));let r=new this(A.name,A.duration,P,A.blendMode);return r.uuid=A.uuid,r.userData=JSON.parse(A.userData||"{}"),r}static toJSON(A){let P=[],v=A.tracks,t={name:A.name,duration:A.duration,tracks:P,uuid:A.uuid,blendMode:A.blendMode,userData:JSON.stringify(A.userData)};for(let r=0,s=v.length;r!==s;++r)P.push(l9.toJSON(v[r]));return t}static CreateFromMorphTargetSequence(A,P,v,t){let r=P.length,s=[];for(let D=0;D<r;D++){let i=[],o=[];i.push((D+r-1)%r,D,(D+1)%r),o.push(0,1,0);let a=Qc(i);i=Ya(i,1,a),o=Ya(o,1,a),!t&&i[0]===0&&(i.push(r),o.push(o[0])),s.push(new Mv(".morphTargetInfluences["+P[D].name+"]",i,o).scale(1/v))}return new this(A,-1,s)}static findByName(A,P){let v=A;if(!Array.isArray(A)){let t=A;v=t.geometry&&t.geometry.animations||t.animations}for(let t=0;t<v.length;t++)if(v[t].name===P)return v[t];return null}static CreateClipsFromMorphTargetSequences(A,P,v){let t={},r=/^([\w-]*?)([\d]+)$/;for(let D=0,i=A.length;D<i;D++){let o=A[D],a=o.name.match(r);if(a&&a.length>1){let c=a[1],w=t[c];w||(t[c]=w=[]),w.push(o)}}let s=[];for(let D in t)s.push(this.CreateFromMorphTargetSequence(D,t[D],P,v));return s}resetDuration(){let A=this.tracks,P=0;for(let v=0,t=A.length;v!==t;++v){let r=this.tracks[v];P=Math.max(P,r.times[r.times.length-1])}return this.duration=P,this}trim(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].trim(0,this.duration);return this}validate(){let A=!0;for(let P=0;P<this.tracks.length;P++)A=A&&this.tracks[P].validate();return A}optimize(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].optimize();return this}clone(){let A=[];for(let v=0;v<this.tracks.length;v++)A.push(this.tracks[v].clone());let P=new this.constructor(this.name,this.duration,A,this.blendMode);return P.userData=JSON.parse(JSON.stringify(this.userData)),P}toJSON(){return this.constructor.toJSON(this)}};function bc(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Mv;case"vector":case"vector2":case"vector3":case"vector4":return $v;case"color":return br;case"quaternion":return Uv;case"bool":case"boolean":return hv;case"string":return xv}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function Ec(e){if(e.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let A=bc(e.type);if(e.times===void 0){let v=[],t=[];Bc(e.keys,v,t,"value"),e.times=v,e.values=t}let P;return A.parse!==void 0?P=A.parse(e):P=new A(e.name,e.times,e.values,e.interpolation),Kt(e.settings)&&(P.settings={inTangents:Rv(e.settings.inTangents,Float32Array),outTangents:Rv(e.settings.outTangents,Float32Array)}),P}var vv={enabled:!1,files:{},add:function(e,A){this.enabled!==!1&&(pa(e)||(this.files[e]=A))},get:function(e){if(this.enabled!==!1&&!pa(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function pa(e){try{let A=e.slice(e.indexOf(":")+1);return new URL(A).protocol==="blob:"}catch{return!1}}var J8=class{constructor(A,P,v){let t=this,r=!1,s=0,D=0,i,o=[];this.onStart=void 0,this.onLoad=A,this.onProgress=P,this.onError=v,this._abortController=null,this.itemStart=function(a){D++,r===!1&&t.onStart!==void 0&&t.onStart(a,s,D),r=!0},this.itemEnd=function(a){s++,t.onProgress!==void 0&&t.onProgress(a,s,D),s===D&&(r=!1,t.onLoad!==void 0&&t.onLoad())},this.itemError=function(a){t.onError!==void 0&&t.onError(a)},this.resolveURL=function(a){return a=a.normalize("NFC"),i?i(a):a},this.setURLModifier=function(a){return i=a,this},this.addHandler=function(a,c){return o.push(a,c),this},this.removeHandler=function(a){let c=o.indexOf(a);return c!==-1&&o.splice(c,2),this},this.getHandler=function(a){for(let c=0,w=o.length;c<w;c+=2){let n=o[c],Q=o[c+1];if(n.global&&(n.lastIndex=0),n.test(a))return Q}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},f0=new J8,sv=class{constructor(A){this.manager=A!==void 0?A:f0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(A,P){let v=this;return new Promise(function(t,r){v.load(A,t,P,r)})}parse(){}setCrossOrigin(A){return this.crossOrigin=A,this}setWithCredentials(A){return this.withCredentials=A,this}setPath(A){return this.path=A,this}setResourcePath(A){return this.resourcePath=A,this}setRequestHeader(A){return this.requestHeader=A,this}setPriority(A){return this.priority=A,this}setCache(A){return this.cache=A,this}abort(){return this}};sv.DEFAULT_MATERIAL_NAME="__DEFAULT";var bv={},ND=class extends Error{constructor(A,P){super(A),this.response=P}},gt=class extends sv{constructor(A){super(A),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(A,P,v,t){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let r=vv.get(`file:${A}`);if(r!==void 0){this.manager.itemStart(A),setTimeout(()=>{P&&P(r),this.manager.itemEnd(A)},0);return}if(bv[A]!==void 0){bv[A].push({onLoad:P,onProgress:v,onError:t});return}bv[A]=[],bv[A].push({onLoad:P,onProgress:v,onError:t});let s=new Request(A,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),D=this.mimeType,i=this.responseType;fetch(s).then(o=>{if(o.status===200||o.status===0){if(o.status===0&&GA("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||o.body===void 0||o.body.getReader===void 0)return o;let a=bv[A],c=o.body.getReader(),w=o.headers.get("X-File-Size")||o.headers.get("Content-Length"),n=w?parseInt(w):0,Q=n!==0,u=0,C=new ReadableStream({start(g){B();function B(){c.read().then(({done:b,value:z})=>{if(b)g.close();else{u+=z.byteLength;let l=new ProgressEvent("progress",{lengthComputable:Q,loaded:u,total:n});for(let I=0,E=a.length;I<E;I++){let T=a[I];T.onProgress&&T.onProgress(l)}g.enqueue(z),B()}},b=>{g.error(b)})}}});return new Response(C)}else throw new ND(`fetch for "${o.url}" responded with ${o.status}: ${o.statusText}`,o)}).then(o=>{switch(i){case"arraybuffer":return o.arrayBuffer();case"blob":return o.blob();case"document":return o.text().then(a=>new DOMParser().parseFromString(a,D));case"json":return o.json();default:if(D==="")return o.text();{let c=/charset="?([^;"\s]*)"?/i.exec(D),w=c&&c[1]?c[1].toLowerCase():void 0,n=new TextDecoder(w);return o.arrayBuffer().then(Q=>n.decode(Q))}}}).then(o=>{vv.add(`file:${A}`,o);let a=bv[A];delete bv[A];for(let c=0,w=a.length;c<w;c++){let n=a[c];n.onLoad&&n.onLoad(o)}}).catch(o=>{let a=bv[A];if(a===void 0)throw this.manager.itemError(A),o;delete bv[A];for(let c=0,w=a.length;c<w;c++){let n=a[c];n.onError&&n.onError(o)}this.manager.itemError(A)}).finally(()=>{this.manager.itemEnd(A)}),this.manager.itemStart(A)}setResponseType(A){return this.responseType=A,this}setMimeType(A){return this.mimeType=A,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Xe=new WeakMap,N8=class extends sv{constructor(A){super(A)}load(A,P,v,t){this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let r=this,s=vv.get(`image:${A}`);if(s!==void 0){if(s.complete===!0)r.manager.itemStart(A),setTimeout(function(){P&&P(s),r.manager.itemEnd(A)},0);else{let c=Xe.get(s);c===void 0&&(c=[],Xe.set(s,c)),c.push({onLoad:P,onError:t})}return s}let D=tt("img");function i(){a(),P&&P(this);let c=Xe.get(this)||[];for(let w=0;w<c.length;w++){let n=c[w];n.onLoad&&n.onLoad(this)}Xe.delete(this),r.manager.itemEnd(A)}function o(c){a(),t&&t(c),vv.remove(`image:${A}`);let w=Xe.get(this)||[];for(let n=0;n<w.length;n++){let Q=w[n];Q.onError&&Q.onError(c)}Xe.delete(this),r.manager.itemError(A),r.manager.itemEnd(A)}function a(){D.removeEventListener("load",i,!1),D.removeEventListener("error",o,!1)}return D.addEventListener("load",i,!1),D.addEventListener("error",o,!1),A.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(D.crossOrigin=this.crossOrigin),vv.add(`image:${A}`,D),r.manager.itemStart(A),D.fetchPriority=this.priority,D.src=A,D}};var Tr=class extends sv{constructor(A){super(A)}load(A,P,v,t){let r=new JP,s=new N8(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(A,function(D){r.image=D,r.needsUpdate=!0,P!==void 0&&P(r)},v,t),r}},Ie=class extends mP{static registerNode(A){this.prototype._lightNode=A}constructor(A,P=1){super(),this.isLight=!0,this.type="Light",this.color=new YA(A),this.intensity=P}copy(A,P){return super.copy(A,P),this.color.copy(A.color),this.intensity=A.intensity,this}toJSON(A){let P=super.toJSON(A);return P.object.color=this.color.getHex(),P.object.intensity=this.intensity,P}},Ae=class extends Ie{constructor(A,P,v){super(A,v),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mP.DEFAULT_UP),this.updateMatrix(),this.groundColor=new YA(P)}copy(A,P){return super.copy(A,P),this.groundColor.copy(A.groundColor),this}toJSON(A){let P=super.toJSON(A);return P.object.groundColor=this.groundColor.getHex(),P}},kD=new VA,Ga=new k,ka=new k,Ct=class{constructor(A){this.camera=A,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oA(512,512),this.mapType=L9,this.map=null,this.mapPass=null,this.matrix=new VA,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hv,this._frameExtents=new oA(1,1),this._viewportCount=1,this._viewports=[new LP(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(A){let P=this.camera;Ga.setFromMatrixPosition(A.matrixWorld),P.position.copy(Ga),ka.setFromMatrixPosition(A.target.matrixWorld),P.lookAt(ka),P.updateMatrixWorld(),this._updateMatrix(P,this.matrix,this._frustum)}_updateMatrix(A,P,v,t){kD.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),v.setFromProjectionMatrix(kD,A.coordinateSystem,A.reversedDepth);let r=this._frameExtents,s=t?t.z/r.x:1,D=t?t.w/r.y:1,i=t?t.x/r.x:0,o=t?t.y/r.y:0;A.coordinateSystem===et||A.reversedDepth?P.set(.5*s,0,0,.5*s+i,0,.5*D,0,.5*D+o,0,0,1,0,0,0,0,1):P.set(.5*s,0,0,.5*s+i,0,.5*D,0,.5*D+o,0,0,.5,.5,0,0,0,1),P.multiply(kD)}getViewport(A){return this._viewports[A]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(A){return this.camera=A.camera.clone(),this.intensity=A.intensity,this.bias=A.bias,this.radius=A.radius,this.autoUpdate=A.autoUpdate,this.needsUpdate=A.needsUpdate,this.normalBias=A.normalBias,this.blurSamples=A.blurSamples,this.mapSize.copy(A.mapSize),this.mapType=A.mapType,this.biasNode=A.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let A={};return A.intensity=this.intensity,A.bias=this.bias,A.normalBias=this.normalBias,A.radius=this.radius,A.blurSamples=this.blurSamples,A.mapSize=this.mapSize.toArray(),A.mapType=this.mapType,A.camera=this.camera.toJSON(!1).object,delete A.camera.matrix,A}},z8=new k,u8=new YP,Av=new k,lr=class extends mP{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new VA,this.projectionMatrix=new VA,this.projectionMatrixInverse=new VA,this.coordinateSystem=G9,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(A,P){return super.copy(A,P),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this.coordinateSystem=A.coordinateSystem,this}getWorldDirection(A){return super.getWorldDirection(A).negate()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorld.decompose(z8,u8,Av),Av.x===1&&Av.y===1&&Av.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(z8,u8,Av.set(1,1,1)).invert()}updateWorldMatrix(A,P,v=!1){super.updateWorldMatrix(A,P,v),this.matrixWorld.decompose(z8,u8,Av),Av.x===1&&Av.y===1&&Av.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(z8,u8,Av.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},qv=new k,Wa=new oA,Sa=new oA,FP=class extends lr{constructor(A=50,P=1,v=.1,t=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=v,this.far=t,this.focus=10,this.aspect=P,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,P){return super.copy(A,P),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){let P=.5*this.getFilmHeight()/A;this.fov=Qe*2*Math.atan(P),this.updateProjectionMatrix()}getFocalLength(){let A=Math.tan(Zt*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return Qe*2*Math.atan(Math.tan(Zt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(A,P,v){qv.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),P.set(qv.x,qv.y).multiplyScalar(-A/qv.z),qv.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),v.set(qv.x,qv.y).multiplyScalar(-A/qv.z)}getViewSize(A,P){return this.getViewBounds(A,Wa,Sa),P.subVectors(Sa,Wa)}setViewOffset(A,P,v,t,r,s){this.aspect=A/P,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=P,this.view.offsetX=v,this.view.offsetY=t,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=this.near,P=A*Math.tan(Zt*.5*this.fov)/this.zoom,v=2*P,t=this.aspect*v,r=-.5*t,s=this.view;if(this.view!==null&&this.view.enabled){let i=s.fullWidth,o=s.fullHeight;r+=s.offsetX*t/i,P-=s.offsetY*v/o,t*=s.width/i,v*=s.height/o}let D=this.filmOffset;D!==0&&(r+=A*D/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+t,P,P-v,A,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let P=super.toJSON(A);return P.object.fov=this.fov,P.object.zoom=this.zoom,P.object.near=this.near,P.object.far=this.far,P.object.focus=this.focus,P.object.aspect=this.aspect,this.view!==null&&(P.object.view=Object.assign({},this.view)),P.object.filmGauge=this.filmGauge,P.object.filmOffset=this.filmOffset,P}},XD=class extends Ct{constructor(){super(new FP(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(A){let P=this.camera,v=Qe*2*A.angle*this.focus,t=this.mapSize.width/this.mapSize.height*this.aspect,r=A.distance||P.far;(v!==P.fov||t!==P.aspect||r!==P.far)&&(P.fov=v,P.aspect=t,P.far=r,P.updateProjectionMatrix()),super.updateMatrices(A)}copy(A){return super.copy(A),this.focus=A.focus,this.aspect=A.aspect,this}toJSON(){let A=super.toJSON();return A.focus=this.focus,A.aspect=this.aspect,A}},Lr=class extends Ie{constructor(A,P,v=0,t=Math.PI/3,r=0,s=2){super(A,P),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mP.DEFAULT_UP),this.updateMatrix(),this.target=new mP,this.distance=v,this.angle=t,this.penumbra=r,this.decay=s,this.map=null,this.shadow=new XD}get power(){return this.intensity*Math.PI}set power(A){this.intensity=A/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(A,P){return super.copy(A,P),this.distance=A.distance,this.angle=A.angle,this.penumbra=A.penumbra,this.decay=A.decay,this.target=A.target.clone(),this.map=A.map,this.shadow=A.shadow.clone(),this}toJSON(A){let P=super.toJSON(A);return P.object.distance=this.distance,P.object.angle=this.angle,P.object.decay=this.decay,P.object.penumbra=this.penumbra,P.object.target=this.target.uuid,this.map&&this.map.isTexture&&(P.object.map=this.map.toJSON(A).uuid),P.object.shadow=this.shadow.toJSON(),P}},_D=class extends Ct{constructor(){super(new FP(90,1,.5,500)),this.isPointLightShadow=!0}},yv=class extends Ie{constructor(A,P,v=0,t=2){super(A,P),this.isPointLight=!0,this.type="PointLight",this.distance=v,this.decay=t,this.shadow=new _D}get power(){return this.intensity*4*Math.PI}set power(A){this.intensity=A/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(A,P){return super.copy(A,P),this.distance=A.distance,this.decay=A.decay,this.shadow=A.shadow.clone(),this}toJSON(A){let P=super.toJSON(A);return P.object.distance=this.distance,P.object.decay=this.decay,P.object.shadow=this.shadow.toJSON(),P}},he=class extends lr{constructor(A=-1,P=1,v=1,t=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=P,this.top=v,this.bottom=t,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(A,P){return super.copy(A,P),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,P,v,t,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=P,this.view.offsetX=v,this.view.offsetY=t,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=(this.right-this.left)/(2*this.zoom),P=(this.top-this.bottom)/(2*this.zoom),v=(this.right+this.left)/2,t=(this.top+this.bottom)/2,r=v-A,s=v+A,D=t+P,i=t-P;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,a=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,s=r+o*this.view.width,D-=a*this.view.offsetY,i=D-a*this.view.height}this.projectionMatrix.makeOrthographic(r,s,D,i,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let P=super.toJSON(A);return P.object.zoom=this.zoom,P.object.left=this.left,P.object.right=this.right,P.object.top=this.top,P.object.bottom=this.bottom,P.object.near=this.near,P.object.far=this.far,this.view!==null&&(P.object.view=Object.assign({},this.view)),P}},$D=class extends Ct{constructor(){super(new he(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},V9=class extends Ie{constructor(A,P){super(A,P),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mP.DEFAULT_UP),this.updateMatrix(),this.target=new mP,this.shadow=new $D}dispose(){super.dispose(),this.shadow.dispose()}copy(A){return super.copy(A),this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}toJSON(A){let P=super.toJSON(A);return P.object.shadow=this.shadow.toJSON(),P.object.target=this.target.uuid,P}};var fv=class{static extractUrlBase(A){let P=A.lastIndexOf("/");return P===-1?"./":A.slice(0,P+1)}static resolveURL(A,P){return typeof A!="string"||A===""?"":(/^https?:\/\//i.test(P)&&/^\//.test(A)&&(P=P.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(A)||/^data:.*,.*$/i.test(A)||/^blob:.*$/i.test(A)?A:P+A)}};var WD=new WeakMap,Ir=class extends sv{constructor(A){super(A),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&GA("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&GA("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(A){return this.options=A,this}load(A,P,v,t){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let r=this,s=vv.get(`image-bitmap:${A}`);if(s!==void 0){if(r.manager.itemStart(A),s.then){s.then(o=>{WD.has(s)===!0?(t&&t(WD.get(s)),r.manager.itemError(A),r.manager.itemEnd(A)):(P&&P(o),r.manager.itemEnd(A))});return}setTimeout(function(){P&&P(s),r.manager.itemEnd(A)},0);return}let D={};D.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",D.headers=this.requestHeader,D.priority=this.priority,D.cache=this.cache,D.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let i=fetch(A,D).then(function(o){return o.blob()}).then(function(o){return createImageBitmap(o,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(o){return vv.add(`image-bitmap:${A}`,o),P&&P(o),r.manager.itemEnd(A),o}).catch(function(o){t&&t(o),WD.set(i,o),vv.remove(`image-bitmap:${A}`),r.manager.itemError(A),r.manager.itemEnd(A)});vv.add(`image-bitmap:${A}`,i),r.manager.itemStart(A)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _e=-90,$e=1,Qt=class extends mP{constructor(A,P,v){super(),this.type="CubeCamera",this.renderTarget=v,this.coordinateSystem=null,this.activeMipmapLevel=0;let t=new FP(_e,$e,A,P);t.layers=this.layers,this.add(t);let r=new FP(_e,$e,A,P);r.layers=this.layers,this.add(r);let s=new FP(_e,$e,A,P);s.layers=this.layers,this.add(s);let D=new FP(_e,$e,A,P);D.layers=this.layers,this.add(D);let i=new FP(_e,$e,A,P);i.layers=this.layers,this.add(i);let o=new FP(_e,$e,A,P);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let A=this.coordinateSystem,P=this.children.concat(),[v,t,r,s,D,i]=P;for(let o of P)this.remove(o);if(A===G9)v.up.set(0,1,0),v.lookAt(1,0,0),t.up.set(0,1,0),t.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),D.up.set(0,1,0),D.lookAt(0,0,1),i.up.set(0,1,0),i.lookAt(0,0,-1);else if(A===et)v.up.set(0,-1,0),v.lookAt(-1,0,0),t.up.set(0,-1,0),t.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),D.up.set(0,-1,0),D.lookAt(0,0,1),i.up.set(0,-1,0),i.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+A);for(let o of P)this.add(o),o.updateMatrixWorld()}update(A,P){this.parent===null&&this.updateMatrixWorld();let{renderTarget:v,activeMipmapLevel:t}=this;this.coordinateSystem!==A.coordinateSystem&&(this.coordinateSystem=A.coordinateSystem,this.updateCoordinateSystem());let[r,s,D,i,o,a]=this.children,c=A.getRenderTarget(),w=A.getActiveCubeFace(),n=A.getActiveMipmapLevel(),Q=A.xr.enabled;A.xr.enabled=!1;let u=v.texture.mipmapsAutoUpdate;v.texture.mipmapsAutoUpdate=!1;let C=!1;A.isWebGLRenderer===!0?C=A.state.buffers.depth.getReversed():C=A.reversedDepthBuffer,A.setRenderTarget(v,0,t),C&&A.autoClear===!1&&A.clearDepth(),A.render(P,r),A.setRenderTarget(v,1,t),C&&A.autoClear===!1&&A.clearDepth(),A.render(P,s),A.setRenderTarget(v,2,t),C&&A.autoClear===!1&&A.clearDepth(),A.render(P,D),A.setRenderTarget(v,3,t),C&&A.autoClear===!1&&A.clearDepth(),A.render(P,i),A.setRenderTarget(v,4,t),C&&A.autoClear===!1&&A.clearDepth(),A.render(P,o),v.texture.mipmapsAutoUpdate=u,A.setRenderTarget(v,5,t),C&&A.autoClear===!1&&A.clearDepth(),A.render(P,a),A.setRenderTarget(c,w,n),A.xr.enabled=Q,v.texture.needsPMREMUpdate=!0}},X8=class extends FP{constructor(A=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=A,this.perCameraFrustumCulled=!1}};var ji="\\[\\]\\.:\\/",Tc=new RegExp("["+ji+"]","g"),Yi="[^"+ji+"]",lc="[^"+ji.replace("\\.","")+"]",Lc=/((?:WC+[\/:])*)/.source.replace("WC",Yi),Ic=/(WCOD+)?/.source.replace("WCOD",lc),hc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yi),Mc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yi),Uc=new RegExp("^"+Lc+Ic+hc+Mc+"$"),xc=["material","materials","bones","map"],Ai=class{constructor(A,P,v){let t=v||UP.parseTrackName(P);this._targetGroup=A,this._bindings=A.subscribe_(P,t)}getValue(A,P){this.bind();let v=this._targetGroup.nCachedObjects_,t=this._bindings[v];t!==void 0&&t.getValue(A,P)}setValue(A,P){let v=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=v.length;t!==r;++t)v[t].setValue(A,P)}bind(){let A=this._bindings;for(let P=this._targetGroup.nCachedObjects_,v=A.length;P!==v;++P)A[P].bind()}unbind(){let A=this._bindings;for(let P=this._targetGroup.nCachedObjects_,v=A.length;P!==v;++P)A[P].unbind()}},UP=class e{constructor(A,P,v){this.path=P,this.parsedPath=v||e.parseTrackName(P),this.node=e.findNode(A,this.parsedPath.nodeName),this.rootNode=A,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(A,P,v){return A&&A.isAnimationObjectGroup?new e.Composite(A,P,v):new e(A,P,v)}static sanitizeNodeName(A){return A.replace(/\s/g,"_").replace(Tc,"")}static parseTrackName(A){let P=Uc.exec(A);if(P===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+A);let v={nodeName:P[2],objectName:P[3],objectIndex:P[4],propertyName:P[5],propertyIndex:P[6]},t=v.nodeName&&v.nodeName.lastIndexOf(".");if(t!==void 0&&t!==-1){let r=v.nodeName.substring(t+1);xc.indexOf(r)!==-1&&(v.nodeName=v.nodeName.substring(0,t),v.objectName=r)}if(v.propertyName===null||v.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+A);return v}static findNode(A,P){if(P===void 0||P===""||P==="."||P===-1||P===A.name||P===A.uuid)return A;if(A.skeleton){let v=A.skeleton.getBoneByName(P);if(v!==void 0)return v}if(A.children){let v=function(r){for(let s=0;s<r.length;s++){let D=r[s];if(D.name===P||D.uuid===P)return D;let i=v(D.children);if(i)return i}return null},t=v(A.children);if(t)return t}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(A,P){A[P]=this.targetObject[this.propertyName]}_getValue_array(A,P){let v=this.resolvedProperty;for(let t=0,r=v.length;t!==r;++t)A[P++]=v[t]}_getValue_arrayElement(A,P){A[P]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(A,P){this.resolvedProperty.toArray(A,P)}_setValue_direct(A,P){this.targetObject[this.propertyName]=A[P]}_setValue_direct_setNeedsUpdate(A,P){this.targetObject[this.propertyName]=A[P],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(A,P){this.targetObject[this.propertyName]=A[P],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(A,P){let v=this.resolvedProperty;for(let t=0,r=v.length;t!==r;++t)v[t]=A[P++]}_setValue_array_setNeedsUpdate(A,P){let v=this.resolvedProperty;for(let t=0,r=v.length;t!==r;++t)v[t]=A[P++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(A,P){let v=this.resolvedProperty;for(let t=0,r=v.length;t!==r;++t)v[t]=A[P++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(A,P){this.resolvedProperty[this.propertyIndex]=A[P]}_setValue_arrayElement_setNeedsUpdate(A,P){this.resolvedProperty[this.propertyIndex]=A[P],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(A,P){this.resolvedProperty[this.propertyIndex]=A[P],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(A,P){this.resolvedProperty.fromArray(A,P)}_setValue_fromArray_setNeedsUpdate(A,P){this.resolvedProperty.fromArray(A,P),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(A,P){this.resolvedProperty.fromArray(A,P),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(A,P){this.bind(),this.getValue(A,P)}_setValue_unbound(A,P){this.bind(),this.setValue(A,P)}bind(){let A=this.node,P=this.parsedPath,v=P.objectName,t=P.propertyName,r=P.propertyIndex;if(A||(A=e.findNode(this.rootNode,P.nodeName),this.node=A),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!A){GA("PropertyBinding: No target node found for track: "+this.path+".");return}if(v){let o=P.objectIndex;switch(v){case"materials":if(!A.material){ZA("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.materials){ZA("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}A=A.material.materials;break;case"bones":if(!A.skeleton){ZA("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}A=A.skeleton.bones;for(let a=0;a<A.length;a++)if(A[a].name===o){o=a;break}break;case"map":if("map"in A){A=A.map;break}if(!A.material){ZA("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.map){ZA("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}A=A.material.map;break;default:if(A[v]===void 0){ZA("PropertyBinding: Can not bind to objectName of node undefined.",this);return}A=A[v]}if(o!==void 0){if(A[o]===void 0){ZA("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,A);return}A=A[o]}}let s=A[t];if(s===void 0){let o=P.nodeName;ZA("PropertyBinding: Trying to update property for track: "+o+"."+t+" but it wasn't found.",A);return}let D=this.Versioning.None;this.targetObject=A,A.isMaterial===!0?D=this.Versioning.NeedsUpdate:A.isObject3D===!0&&(D=this.Versioning.MatrixWorldNeedsUpdate);let i=this.BindingType.Direct;if(r!==void 0){if(t==="morphTargetInfluences"){if(!A.geometry){ZA("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!A.geometry.morphAttributes){ZA("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}A.morphTargetDictionary[r]!==void 0&&(r=A.morphTargetDictionary[r])}i=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(i=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(i=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=t;this.getValue=this.GetterByBindingType[i],this.setValue=this.SetterByBindingTypeAndVersioning[i][D]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};UP.Composite=Ai;UP.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};UP.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};UP.prototype.GetterByBindingType=[UP.prototype._getValue_direct,UP.prototype._getValue_array,UP.prototype._getValue_arrayElement,UP.prototype._getValue_toArray];UP.prototype.SetterByBindingTypeAndVersioning=[[UP.prototype._setValue_direct,UP.prototype._setValue_direct_setNeedsUpdate,UP.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[UP.prototype._setValue_array,UP.prototype._setValue_array_setNeedsUpdate,UP.prototype._setValue_array_setMatrixWorldNeedsUpdate],[UP.prototype._setValue_arrayElement,UP.prototype._setValue_arrayElement_setNeedsUpdate,UP.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[UP.prototype._setValue_fromArray,UP.prototype._setValue_fromArray_setNeedsUpdate,UP.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tz=new Float32Array(1);var Pi=class{static{this.prototype.isMatrix2=!0}constructor(A,P,v,t){this.elements=[1,0,0,1],A!==void 0&&this.set(A,P,v,t)}identity(){return this.set(1,0,0,1),this}fromArray(A,P=0){for(let v=0;v<4;v++)this.elements[v]=A[v+P];return this}set(A,P,v,t){let r=this.elements;return r[0]=A,r[2]=P,r[1]=v,r[3]=t,this}};function mi(e,A,P,v){let t=yc(v);switch(P){case zi:return e*A;case rs:return e*A/t.components*t.byteLength;case ss:return e*A/t.components*t.byteLength;case Pe:return e*A*2/t.components*t.byteLength;case Ds:return e*A*2/t.components*t.byteLength;case ui:return e*A*3/t.components*t.byteLength;case W9:return e*A*4/t.components*t.byteLength;case is:return e*A*4/t.components*t.byteLength;case hr:case Mr:return Math.floor((e+3)/4)*Math.floor((A+3)/4)*8;case Ur:case xr:return Math.floor((e+3)/4)*Math.floor((A+3)/4)*16;case as:case cs:return Math.max(e,16)*Math.max(A,8)/4;case os:case ns:return Math.max(e,8)*Math.max(A,8)/2;case ws:case gs:case Qs:case Bs:return Math.floor((e+3)/4)*Math.floor((A+3)/4)*8;case Cs:case yr:case zs:return Math.floor((e+3)/4)*Math.floor((A+3)/4)*16;case us:return Math.floor((e+3)/4)*Math.floor((A+3)/4)*16;case bs:return Math.floor((e+4)/5)*Math.floor((A+3)/4)*16;case Es:return Math.floor((e+4)/5)*Math.floor((A+4)/5)*16;case Ts:return Math.floor((e+5)/6)*Math.floor((A+4)/5)*16;case ls:return Math.floor((e+5)/6)*Math.floor((A+5)/6)*16;case Ls:return Math.floor((e+7)/8)*Math.floor((A+4)/5)*16;case Is:return Math.floor((e+7)/8)*Math.floor((A+5)/6)*16;case hs:return Math.floor((e+7)/8)*Math.floor((A+7)/8)*16;case Ms:return Math.floor((e+9)/10)*Math.floor((A+4)/5)*16;case Us:return Math.floor((e+9)/10)*Math.floor((A+5)/6)*16;case xs:return Math.floor((e+9)/10)*Math.floor((A+7)/8)*16;case ys:return Math.floor((e+9)/10)*Math.floor((A+9)/10)*16;case fs:return Math.floor((e+11)/12)*Math.floor((A+9)/10)*16;case js:return Math.floor((e+11)/12)*Math.floor((A+11)/12)*16;case Ys:case ms:case ds:return Math.ceil(e/4)*Math.ceil(A/4)*16;case ps:case Gs:return Math.ceil(e/4)*Math.ceil(A/4)*8;case fr:case ks:return Math.ceil(e/4)*Math.ceil(A/4)*16}throw new Error(`Unable to determine texture byte length for ${P} format.`)}function yc(e){switch(e){case L9:case gi:return{byteLength:1,components:1};case Et:case Ci:case N9:return{byteLength:2,components:1};case es:case ts:return{byteLength:2,components:4};case J9:case vs:case Y9:return{byteLength:4,components:1};case Qi:case Bi:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?GA("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $0(){let e=null,A=!1,P=null,v=null;function t(r,s){v=e.requestAnimationFrame(t),P(r,s)}return{start:function(){A!==!0&&P!==null&&e!==null&&(v=e.requestAnimationFrame(t),A=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(v),A=!1},setAnimationLoop:function(r){P=r},setContext:function(r){e=r}}}function mc(e){let A=new WeakMap;function P(D,i){let o=D.array,a=D.usage,c=o.byteLength,w=e.createBuffer();e.bindBuffer(i,w),e.bufferData(i,o,a),D.onUploadCallback();let n;if(o instanceof Float32Array)n=e.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)n=e.HALF_FLOAT;else if(o instanceof Uint16Array)D.isFloat16BufferAttribute?n=e.HALF_FLOAT:n=e.UNSIGNED_SHORT;else if(o instanceof Int16Array)n=e.SHORT;else if(o instanceof Uint32Array)n=e.UNSIGNED_INT;else if(o instanceof Int32Array)n=e.INT;else if(o instanceof Int8Array)n=e.BYTE;else if(o instanceof Uint8Array)n=e.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)n=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:w,type:n,bytesPerElement:o.BYTES_PER_ELEMENT,version:D.version,size:c}}function v(D,i,o){let a=i.array,c=i.updateRanges;if(e.bindBuffer(o,D),c.length===0)e.bufferSubData(o,0,a);else{c.sort((n,Q)=>n.start-Q.start);let w=0;for(let n=1;n<c.length;n++){let Q=c[w],u=c[n];u.start<=Q.start+Q.count+1?Q.count=Math.max(Q.count,u.start+u.count-Q.start):(++w,c[w]=u)}c.length=w+1;for(let n=0,Q=c.length;n<Q;n++){let u=c[n];e.bufferSubData(o,u.start*a.BYTES_PER_ELEMENT,a,u.start,u.count)}i.clearUpdateRanges()}i.onUploadCallback()}function t(D){return D.isInterleavedBufferAttribute&&(D=D.data),A.get(D)}function r(D){D.isInterleavedBufferAttribute&&(D=D.data);let i=A.get(D);i&&(e.deleteBuffer(i.buffer),A.delete(D))}function s(D,i){if(D.isInterleavedBufferAttribute&&(D=D.data),D.isGLBufferAttribute){let a=A.get(D);(!a||a.version<D.version)&&A.set(D,{buffer:D.buffer,type:D.type,bytesPerElement:D.elementSize,version:D.version});return}let o=A.get(D);if(o===void 0)A.set(D,P(D,i));else if(o.version<D.version){if(o.size!==D.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");v(o.buffer,D,i),o.version=D.version}}return{get:t,remove:r,update:s}}var dc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pc=`#ifdef USE_ALPHAHASH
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
#endif`,Gc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fc=`#ifdef USE_AOMAP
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
#endif`,Oc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qc=`#ifdef USE_BATCHING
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
#endif`,Rc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hc=`#ifdef USE_IRIDESCENCE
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
#endif`,Jc=`#ifdef USE_BUMPMAP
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
#endif`,Nc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_c=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$c=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Aw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ew=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tw=`#define PI 3.141592653589793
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
} // validated`,rw=`vec3 transformedNormal = objectNormal;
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
#endif`,sw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ow=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,aw="gl_FragColor = linearToOutputTexel( gl_FragColor );",nw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cw=`#ifdef USE_ENVMAP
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
#endif`,ww=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gw=`#ifdef USE_ENVMAP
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
#endif`,Cw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qw=`#ifdef USE_ENVMAP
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
#endif`,Bw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ew=`#ifdef USE_GRADIENTMAP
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
}`,Tw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Iw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hw=`#ifdef USE_ENVMAP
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
#endif`,Mw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fw=`PhysicalMaterial material;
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
#endif`,jw=`uniform sampler2D dfgLUT;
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
}`,Yw=`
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
#endif`,mw=`#if defined( RE_IndirectDiffuse )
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
#endif`,dw=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pw=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ww=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ow=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rw=`#if defined( USE_POINTS_UV )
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
#endif`,Kw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hw=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nw=`#ifdef USE_MORPHTARGETS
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
#endif`,Xw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_w=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$w=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,eg=`#ifdef USE_NORMALMAP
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
#endif`,tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ug=`float getShadowMask() {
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
}`,bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Eg=`#ifdef USE_SKINNING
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
#endif`,Tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,Lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`uniform float backgroundBlurriness;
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`#include <common>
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
}`,Fg=`#if DEPTH_PACKING == 3200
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
}`,Og=`#define DISTANCE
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
}`,qg=`#define DISTANCE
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`uniform float scale;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Ng=`#define LAMBERT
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
}`,Xg=`#define LAMBERT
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
}`,_g=`#define MATCAP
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
}`,$g=`#define MATCAP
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
}`,AC=`#define NORMAL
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
}`,PC=`#define NORMAL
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
}`,vC=`#define PHONG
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
}`,eC=`#define PHONG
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
}`,tC=`#define STANDARD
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
}`,rC=`#define STANDARD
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
}`,sC=`#define TOON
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
}`,DC=`#define TOON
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
}`,iC=`uniform float size;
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
}`,oC=`uniform vec3 diffuse;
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
}`,aC=`#include <common>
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
}`,nC=`uniform vec3 color;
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
}`,cC=`uniform float rotation;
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
}`,wC=`uniform vec3 diffuse;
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
}`,rP={alphahash_fragment:dc,alphahash_pars_fragment:pc,alphamap_fragment:Gc,alphamap_pars_fragment:kc,alphatest_fragment:Wc,alphatest_pars_fragment:Sc,aomap_fragment:Fc,aomap_pars_fragment:Oc,batching_pars_vertex:qc,batching_vertex:Rc,begin_vertex:Kc,beginnormal_vertex:Zc,bsdfs:Vc,iridescence_fragment:Hc,bumpmap_pars_fragment:Jc,clipping_planes_fragment:Nc,clipping_planes_pars_fragment:Xc,clipping_planes_pars_vertex:_c,clipping_planes_vertex:$c,color_fragment:Aw,color_pars_fragment:Pw,color_pars_vertex:vw,color_vertex:ew,common:tw,defaultnormal_vertex:rw,displacementmap_pars_vertex:sw,displacementmap_vertex:Dw,emissivemap_fragment:iw,emissivemap_pars_fragment:ow,colorspace_fragment:aw,colorspace_pars_fragment:nw,envmap_fragment:cw,envmap_common_pars_fragment:ww,envmap_pars_fragment:gw,envmap_pars_vertex:Cw,envmap_physical_pars_fragment:hw,envmap_vertex:Qw,fog_vertex:Bw,fog_pars_vertex:zw,fog_fragment:uw,fog_pars_fragment:bw,gradientmap_pars_fragment:Ew,lightmap_pars_fragment:Tw,lights_lambert_fragment:lw,lights_lambert_pars_fragment:Lw,lights_pars_begin:Iw,lights_toon_fragment:Mw,lights_toon_pars_fragment:Uw,lights_phong_fragment:xw,lights_phong_pars_fragment:yw,lights_physical_fragment:fw,lights_physical_pars_fragment:jw,lights_fragment_begin:Yw,lights_fragment_maps:mw,lights_fragment_end:dw,lightprobes_pars_fragment:pw,logdepthbuf_fragment:Gw,logdepthbuf_pars_fragment:kw,logdepthbuf_pars_vertex:Ww,logdepthbuf_vertex:Sw,map_fragment:Fw,map_pars_fragment:Ow,map_particle_fragment:qw,map_particle_pars_fragment:Rw,metalnessmap_fragment:Kw,metalnessmap_pars_fragment:Zw,morphinstance_vertex:Vw,morphcolor_vertex:Hw,morphnormal_vertex:Jw,morphtarget_pars_vertex:Nw,morphtarget_vertex:Xw,normal_fragment_begin:_w,normal_fragment_maps:$w,normal_pars_fragment:Ag,normal_pars_vertex:Pg,normal_vertex:vg,normalmap_pars_fragment:eg,clearcoat_normal_fragment_begin:tg,clearcoat_normal_fragment_maps:rg,clearcoat_pars_fragment:sg,iridescence_pars_fragment:Dg,opaque_fragment:ig,packing:og,premultiplied_alpha_fragment:ag,project_vertex:ng,dithering_fragment:cg,dithering_pars_fragment:wg,roughnessmap_fragment:gg,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Qg,shadowmap_pars_vertex:Bg,shadowmap_vertex:zg,shadowmask_pars_fragment:ug,skinbase_vertex:bg,skinning_pars_vertex:Eg,skinning_vertex:Tg,skinnormal_vertex:lg,specularmap_fragment:Lg,specularmap_pars_fragment:Ig,tonemapping_fragment:hg,tonemapping_pars_fragment:Mg,transmission_fragment:Ug,transmission_pars_fragment:xg,uv_pars_fragment:yg,uv_pars_vertex:fg,uv_vertex:jg,worldpos_vertex:Yg,background_vert:mg,background_frag:dg,backgroundCube_vert:pg,backgroundCube_frag:Gg,cube_vert:kg,cube_frag:Wg,depth_vert:Sg,depth_frag:Fg,distance_vert:Og,distance_frag:qg,equirect_vert:Rg,equirect_frag:Kg,linedashed_vert:Zg,linedashed_frag:Vg,meshbasic_vert:Hg,meshbasic_frag:Jg,meshlambert_vert:Ng,meshlambert_frag:Xg,meshmatcap_vert:_g,meshmatcap_frag:$g,meshnormal_vert:AC,meshnormal_frag:PC,meshphong_vert:vC,meshphong_frag:eC,meshphysical_vert:tC,meshphysical_frag:rC,meshtoon_vert:sC,meshtoon_frag:DC,points_vert:iC,points_frag:oC,shadow_vert:aC,shadow_frag:nC,sprite_vert:cC,sprite_frag:wC},LA={common:{diffuse:{value:new YA(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new JA},alphaMap:{value:null},alphaMapTransform:{value:new JA},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new JA}},envmap:{envMap:{value:null},envMapRotation:{value:new JA},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new JA}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new JA}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new JA},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new JA},normalScale:{value:new oA(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new JA},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new JA}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new JA}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new JA}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new YA(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new YA(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new JA},alphaTest:{value:0},uvTransform:{value:new JA}},sprite:{diffuse:{value:new YA(16777215)},opacity:{value:1},center:{value:new oA(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new JA},alphaMap:{value:null},alphaMapTransform:{value:new JA},alphaTest:{value:0}}},ov={basic:{uniforms:n9([LA.common,LA.specularmap,LA.envmap,LA.aomap,LA.lightmap,LA.fog]),vertexShader:rP.meshbasic_vert,fragmentShader:rP.meshbasic_frag},lambert:{uniforms:n9([LA.common,LA.specularmap,LA.envmap,LA.aomap,LA.lightmap,LA.emissivemap,LA.bumpmap,LA.normalmap,LA.displacementmap,LA.fog,LA.lights,{emissive:{value:new YA(0)},envMapIntensity:{value:1}}]),vertexShader:rP.meshlambert_vert,fragmentShader:rP.meshlambert_frag},phong:{uniforms:n9([LA.common,LA.specularmap,LA.envmap,LA.aomap,LA.lightmap,LA.emissivemap,LA.bumpmap,LA.normalmap,LA.displacementmap,LA.fog,LA.lights,{emissive:{value:new YA(0)},specular:{value:new YA(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rP.meshphong_vert,fragmentShader:rP.meshphong_frag},standard:{uniforms:n9([LA.common,LA.envmap,LA.aomap,LA.lightmap,LA.emissivemap,LA.bumpmap,LA.normalmap,LA.displacementmap,LA.roughnessmap,LA.metalnessmap,LA.fog,LA.lights,{emissive:{value:new YA(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rP.meshphysical_vert,fragmentShader:rP.meshphysical_frag},toon:{uniforms:n9([LA.common,LA.aomap,LA.lightmap,LA.emissivemap,LA.bumpmap,LA.normalmap,LA.displacementmap,LA.gradientmap,LA.fog,LA.lights,{emissive:{value:new YA(0)}}]),vertexShader:rP.meshtoon_vert,fragmentShader:rP.meshtoon_frag},matcap:{uniforms:n9([LA.common,LA.bumpmap,LA.normalmap,LA.displacementmap,LA.fog,{matcap:{value:null}}]),vertexShader:rP.meshmatcap_vert,fragmentShader:rP.meshmatcap_frag},points:{uniforms:n9([LA.points,LA.fog]),vertexShader:rP.points_vert,fragmentShader:rP.points_frag},dashed:{uniforms:n9([LA.common,LA.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rP.linedashed_vert,fragmentShader:rP.linedashed_frag},depth:{uniforms:n9([LA.common,LA.displacementmap]),vertexShader:rP.depth_vert,fragmentShader:rP.depth_frag},normal:{uniforms:n9([LA.common,LA.bumpmap,LA.normalmap,LA.displacementmap,{opacity:{value:1}}]),vertexShader:rP.meshnormal_vert,fragmentShader:rP.meshnormal_frag},sprite:{uniforms:n9([LA.sprite,LA.fog]),vertexShader:rP.sprite_vert,fragmentShader:rP.sprite_frag},background:{uniforms:{uvTransform:{value:new JA},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rP.background_vert,fragmentShader:rP.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new JA}},vertexShader:rP.backgroundCube_vert,fragmentShader:rP.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rP.cube_vert,fragmentShader:rP.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rP.equirect_vert,fragmentShader:rP.equirect_frag},distance:{uniforms:n9([LA.common,LA.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rP.distance_vert,fragmentShader:rP.distance_frag},shadow:{uniforms:n9([LA.lights,LA.fog,{color:{value:new YA(0)},opacity:{value:1}}]),vertexShader:rP.shadow_vert,fragmentShader:rP.shadow_frag}};ov.physical={uniforms:n9([ov.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new JA},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new JA},clearcoatNormalScale:{value:new oA(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new JA},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new JA},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new JA},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new JA},sheen:{value:0},sheenColor:{value:new YA(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new JA},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new JA},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new JA},transmissionSamplerSize:{value:new oA},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new JA},attenuationDistance:{value:0},attenuationColor:{value:new YA(0)},specularColor:{value:new YA(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new JA},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new JA},anisotropyVector:{value:new oA},anisotropyMap:{value:null},anisotropyMapTransform:{value:new JA}}]),vertexShader:rP.meshphysical_vert,fragmentShader:rP.meshphysical_frag};var Fs={r:0,b:0,g:0},gC=new VA,An=new JA;An.set(-1,0,0,0,1,0,0,0,1);function CC(e,A,P,v,t,r){let s=new YA(0),D=t===!0?0:1,i,o,a=null,c=0,w=null;function n(B){let b=B.isScene===!0?B.background:null;if(b&&b.isTexture){let z=B.backgroundBlurriness>0;b=A.get(b,z)}return b}function Q(B){let b=!1,z=n(B);z===null?C(s,D):z&&z.isColor&&(C(z,1),b=!0);let l=e.xr.getEnvironmentBlendMode();l==="additive"?P.buffers.color.setClear(0,0,0,1,r):l==="alpha-blend"&&P.buffers.color.setClear(0,0,0,0,r),(e.autoClear||b)&&(P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function u(B,b){let z=n(b);z&&z.isCubeTexture?(o===void 0&&(o=new e9(new Xv(1,1,1),new T9({name:"BackgroundCubeMaterial",uniforms:de(ov.backgroundCube.uniforms),vertexShader:ov.backgroundCube.vertexShader,fragmentShader:ov.backgroundCube.fragmentShader,side:qP,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(l,I,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),v.update(o)),o.material.uniforms.envMap.value=z,o.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(gC.makeRotationFromEuler(b.backgroundRotation)).transpose(),z.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(An),o.material.toneMapped=tP.getTransfer(z.colorSpace)!==bP,(a!==z||c!==z.version||w!==e.toneMapping)&&(o.material.needsUpdate=!0,a=z,c=z.version,w=e.toneMapping),o.layers.enableAll(),B.unshift(o,o.geometry,o.material,0,0,null)):z&&z.isTexture&&(i===void 0&&(i=new e9(new r9(2,2),new T9({name:"BackgroundMaterial",uniforms:de(ov.background.uniforms),vertexShader:ov.background.vertexShader,fragmentShader:ov.background.fragmentShader,side:H9,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),i.geometry.deleteAttribute("normal"),Object.defineProperty(i.material,"map",{get:function(){return this.uniforms.t2D.value}}),v.update(i)),i.material.uniforms.t2D.value=z,i.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,i.material.toneMapped=tP.getTransfer(z.colorSpace)!==bP,z.matrixAutoUpdate===!0&&z.updateMatrix(),i.material.uniforms.uvTransform.value.copy(z.matrix),(a!==z||c!==z.version||w!==e.toneMapping)&&(i.material.needsUpdate=!0,a=z,c=z.version,w=e.toneMapping),i.layers.enableAll(),B.unshift(i,i.geometry,i.material,0,0,null))}function C(B,b){B.getRGB(Fs,fi(e)),P.buffers.color.setClear(Fs.r,Fs.g,Fs.b,b,r)}function g(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),i!==void 0&&(i.geometry.dispose(),i.material.dispose(),i=void 0)}return{getClearColor:function(){return s},setClearColor:function(B,b=1){s.set(B),D=b,C(s,D)},getClearAlpha:function(){return D},setClearAlpha:function(B){D=B,C(s,D)},render:Q,addToRenderList:u,dispose:g}}function QC(e,A){let P=e.getParameter(e.MAX_VERTEX_ATTRIBS),v={},t=w(null),r=t,s=!1;function D(j,S,m,U,Y){let F=!1,p=c(j,U,m,S);r!==p&&(r=p,o(r.object)),F=n(j,U,m,Y),F&&Q(j,U,m,Y),Y!==null&&A.update(Y,e.ELEMENT_ARRAY_BUFFER),(F||s)&&(s=!1,z(j,S,m,U),Y!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,A.get(Y).buffer))}function i(){return e.createVertexArray()}function o(j){return e.bindVertexArray(j)}function a(j){return e.deleteVertexArray(j)}function c(j,S,m,U){let Y=U.wireframe===!0,F=v[S.id];F===void 0&&(F={},v[S.id]=F);let p=j.isInstancedMesh===!0?j.id:0,V=F[p];V===void 0&&(V={},F[p]=V);let O=V[m.id];O===void 0&&(O={},V[m.id]=O);let J=O[Y];return J===void 0&&(J=w(i()),O[Y]=J),J}function w(j){let S=[],m=[],U=[];for(let Y=0;Y<P;Y++)S[Y]=0,m[Y]=0,U[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:m,attributeDivisors:U,object:j,attributes:{},index:null}}function n(j,S,m,U){let Y=r.attributes,F=S.attributes,p=0,V=m.getAttributes();for(let O in V)if(V[O].location>=0){let _=Y[O],aA=F[O];if(aA===void 0&&(O==="instanceMatrix"&&j.instanceMatrix&&(aA=j.instanceMatrix),O==="instanceColor"&&j.instanceColor&&(aA=j.instanceColor)),_===void 0||_.attribute!==aA||aA&&_.data!==aA.data)return!0;p++}return r.attributesNum!==p||r.index!==U}function Q(j,S,m,U){let Y={},F=S.attributes,p=0,V=m.getAttributes();for(let O in V)if(V[O].location>=0){let _=F[O];_===void 0&&(O==="instanceMatrix"&&j.instanceMatrix&&(_=j.instanceMatrix),O==="instanceColor"&&j.instanceColor&&(_=j.instanceColor));let aA={};aA.attribute=_,_&&_.data&&(aA.data=_.data),Y[O]=aA,p++}r.attributes=Y,r.attributesNum=p,r.index=U}function u(){let j=r.newAttributes;for(let S=0,m=j.length;S<m;S++)j[S]=0}function C(j){g(j,0)}function g(j,S){let m=r.newAttributes,U=r.enabledAttributes,Y=r.attributeDivisors;m[j]=1,U[j]===0&&(e.enableVertexAttribArray(j),U[j]=1),Y[j]!==S&&(e.vertexAttribDivisor(j,S),Y[j]=S)}function B(){let j=r.newAttributes,S=r.enabledAttributes;for(let m=0,U=S.length;m<U;m++)S[m]!==j[m]&&(e.disableVertexAttribArray(m),S[m]=0)}function b(j,S,m,U,Y,F,p){p===!0?e.vertexAttribIPointer(j,S,m,Y,F):e.vertexAttribPointer(j,S,m,U,Y,F)}function z(j,S,m,U){u();let Y=U.attributes,F=m.getAttributes(),p=S.defaultAttributeValues;for(let V in F){let O=F[V];if(O.location>=0){let J=Y[V];if(J===void 0&&(V==="instanceMatrix"&&j.instanceMatrix&&(J=j.instanceMatrix),V==="instanceColor"&&j.instanceColor&&(J=j.instanceColor)),J!==void 0){let _=J.normalized,aA=J.itemSize,MA=A.get(J);if(MA===void 0)continue;let Z=MA.buffer,BA=MA.type,UA=MA.bytesPerElement,FA=BA===e.INT||BA===e.UNSIGNED_INT||J.gpuType===vs;if(J.isInterleavedBufferAttribute){let zA=J.data,WA=zA.isInterleavedBuffer===!0?zA.stride:zA.itemSize,hP=J.offset;if(zA.isInstancedInterleavedBuffer||zA.isInstancedBufferAttribute){for(let OA=0;OA<O.locationSize;OA++)g(O.location+OA,zA.meshPerAttribute);j.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=zA.meshPerAttribute*zA.count)}else for(let OA=0;OA<O.locationSize;OA++)C(O.location+OA);e.bindBuffer(e.ARRAY_BUFFER,Z);for(let OA=0;OA<O.locationSize;OA++)b(O.location+OA,aA/O.locationSize,BA,_,WA*UA,(hP+aA/O.locationSize*OA)*UA,FA)}else{if(J.isInstancedBufferAttribute){for(let zA=0;zA<O.locationSize;zA++)g(O.location+zA,J.meshPerAttribute);j.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let zA=0;zA<O.locationSize;zA++)C(O.location+zA);e.bindBuffer(e.ARRAY_BUFFER,Z);for(let zA=0;zA<O.locationSize;zA++)b(O.location+zA,aA/O.locationSize,BA,_,aA*UA,aA/O.locationSize*zA*UA,FA)}}else if(p!==void 0){let _=p[V];if(_!==void 0)switch(_.length){case 2:e.vertexAttrib2fv(O.location,_);break;case 3:e.vertexAttrib3fv(O.location,_);break;case 4:e.vertexAttrib4fv(O.location,_);break;default:e.vertexAttrib1fv(O.location,_)}}}}B()}function l(){y();for(let j in v){let S=v[j];for(let m in S){let U=S[m];for(let Y in U){let F=U[Y];for(let p in F)a(F[p].object),delete F[p];delete U[Y]}}delete v[j]}}function I(j){if(v[j.id]===void 0)return;let S=v[j.id];for(let m in S){let U=S[m];for(let Y in U){let F=U[Y];for(let p in F)a(F[p].object),delete F[p];delete U[Y]}}delete v[j.id]}function E(j){for(let S in v){let m=v[S];for(let U in m){let Y=m[U];if(Y[j.id]===void 0)continue;let F=Y[j.id];for(let p in F)a(F[p].object),delete F[p];delete Y[j.id]}}}function T(j){for(let S in v){let m=v[S],U=j.isInstancedMesh===!0?j.id:0,Y=m[U];if(Y!==void 0){for(let F in Y){let p=Y[F];for(let V in p)a(p[V].object),delete p[V];delete Y[F]}delete m[U],Object.keys(m).length===0&&delete v[S]}}}function y(){M(),s=!0,r!==t&&(r=t,o(r.object))}function M(){t.geometry=null,t.program=null,t.wireframe=!1}return{setup:D,reset:y,resetDefaultState:M,dispose:l,releaseStatesOfGeometry:I,releaseStatesOfObject:T,releaseStatesOfProgram:E,initAttributes:u,enableAttribute:C,disableUnusedAttributes:B}}function BC(e,A,P){let v;function t(i){v=i}function r(i,o){e.drawArrays(v,i,o),P.update(o,v,1)}function s(i,o,a){a!==0&&(e.drawArraysInstanced(v,i,o,a),P.update(o,v,a))}function D(i,o,a){if(a===0)return;A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(v,i,0,o,0,a);let w=0;for(let n=0;n<a;n++)w+=o[n];P.update(w,v,1)}this.setMode=t,this.render=r,this.renderInstances=s,this.renderMultiDraw=D}function zC(e,A,P,v){let t;function r(){if(t!==void 0)return t;if(A.has("EXT_texture_filter_anisotropic")===!0){let E=A.get("EXT_texture_filter_anisotropic");t=e.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else t=0;return t}function s(E){return!(E!==W9&&v.convert(E)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function D(E){let T=E===N9&&(A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float"));return!(E!==L9&&E!==Y9&&!T&&v.convert(E)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function i(E){if(E==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=P.precision!==void 0?P.precision:"highp",a=i(o);a!==o&&(GA("WebGLRenderer:",o,"not supported, using",a,"instead."),o=a);let c=P.reversedDepthBuffer===!0&&A.has("EXT_clip_control"),w=P.logarithmicDepthBuffer===!0&&c===!1;P.reversedDepthBuffer===!0&&c===!1&&GA("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),P.logarithmicDepthBuffer===!0&&c===!0&&GA("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let n=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),Q=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=e.getParameter(e.MAX_TEXTURE_SIZE),C=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),g=e.getParameter(e.MAX_VERTEX_ATTRIBS),B=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),z=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),l=e.getParameter(e.MAX_SAMPLES),I=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:i,textureFormatReadable:s,textureTypeReadable:D,precision:o,logarithmicDepthBuffer:w,reversedDepthBuffer:c,maxTextures:n,maxVertexTextures:Q,maxTextureSize:u,maxCubemapSize:C,maxAttributes:g,maxVertexUniforms:B,maxVaryings:b,maxFragmentUniforms:z,maxSamples:l,samples:I}}function uC(e){let A=this,P=null,v=0,t=!1,r=!1,s=new Z9,D=new JA,i={value:null,needsUpdate:!1};this.uniform=i,this.numPlanes=0,this.numIntersection=0,this.init=function(c,w){let n=c.length!==0||w||v!==0||t;return t=w,v=c.length,n},this.beginShadows=function(){r=!0,a(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,w){P=a(c,w,0)},this.setState=function(c,w,n){let Q=c.clippingPlanes,u=c.clipIntersection,C=c.clipShadows,g=e.get(c);if(!t||Q===null||Q.length===0||r&&!C)r?a(null):o();else{let B=r?0:v,b=B*4,z=g.clippingState||null;i.value=z,z=a(Q,w,b,n);for(let l=0;l!==b;++l)z[l]=P[l];g.clippingState=z,this.numIntersection=u?this.numPlanes:0,this.numPlanes+=B}};function o(){i.value!==P&&(i.value=P,i.needsUpdate=v>0),A.numPlanes=v,A.numIntersection=0}function a(c,w,n,Q){let u=c!==null?c.length:0,C=null;if(u!==0){if(C=i.value,Q!==!0||C===null){let g=n+u*4,B=w.matrixWorldInverse;D.getNormalMatrix(B),(C===null||C.length<g)&&(C=new Float32Array(g));for(let b=0,z=n;b!==u;++b,z+=4)s.copy(c[b]).applyMatrix4(B,D),s.normal.toArray(C,z),C[z+3]=s.constant}i.value=C,i.needsUpdate=!0}return A.numPlanes=u,A.numIntersection=0,C}}var pr=class extends x9{constructor(A=1,P={}){super(A,A,P),this.isWebGLCubeRenderTarget=!0;let v={width:A,height:A,depth:1},t=[v,v,v,v,v,v];this.texture=new rr(t),this._setTextureOptions(P),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(A,P){this.texture.type=P.type,this.texture.colorSpace=P.colorSpace,this.texture.generateMipmaps=P.generateMipmaps,this.texture.minFilter=P.minFilter,this.texture.magFilter=P.magFilter;let v={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},t=new Xv(5,5,5),r=new T9({name:"CubemapFromEquirect",uniforms:de(v.uniforms),vertexShader:v.vertexShader,fragmentShader:v.fragmentShader,side:qP,blending:Ue});r.uniforms.tEquirect.value=P;let s=new e9(t,r),D=P.minFilter;return P.minFilter===P9&&(P.minFilter=kP),new Qt(1,10,this).update(A,s),P.minFilter=D,s.geometry.dispose(),s.material.dispose(),this}clear(A,P=!0,v=!0,t=!0){let r=A.getRenderTarget();for(let s=0;s<6;s++)A.setRenderTarget(this,s),A.clear(P,v,t);A.setRenderTarget(r)}},j0=256,bC=3,EC=20,Pn=256,vn=16,TC=3,lC=new k,LC=new YA,qs=class e{constructor(A){this._renderer=A,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Qt(1,10,null),this._boxMesh=new e9(new Xv(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(A,P=0,v=.1,t=100,r={}){let{size:s=256,position:D=lC}=r,i=this._renderer;this._setSize(s);let o=this._allocateTarget(),a=this._getSourceTarget(!0);P>0&&(a.texture.mipmapsAutoUpdate=!1);let c=i.autoClear,w=i.autoClearColor,n=i.autoClearDepth,Q=i.autoClearStencil,u=A.background;i.autoClear=!0,i.autoClearColor=!0,i.autoClearDepth=!0,i.autoClearStencil=!0,u===null&&(A.background=i.getClearColor(LC));let C=new Qt(v,t,a);return C.position.copy(D),C.update(i,A),i.autoClear=c,i.autoClearColor=w,i.autoClearDepth=n,i.autoClearStencil=Q,A.background=u,P>0&&(a.texture.mipmapsAutoUpdate=!0,this._blur(o,P)),this._applyPMREM(o),o}fromEquirectangular(A,P=null){return this._fromTexture(A,P)}fromCubemap(A,P=null){return this._fromTexture(A,P)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=d0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=m0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(A,P){return P>0?1-Math.sqrt(1-A/P):0}_setSize(A){this._cubeSize=Math.max(j0,Mi(A))}_fromTexture(A,P){A.mapping===je||A.mapping===ut?this._setSize(A.image.length===0?j0:A.image[0].width||A.image[0].image.width):this._setSize(A.image.width/4);let v=P||this._allocateTarget();return this._textureToCubemap(A),this._applyPMREM(v),v}_allocateTarget(){let A=this._cubeSize,P=Y0(A,!1,!1),v=Math.log2(A)-bC;for(let t=0;t<=v;t++)P.texture.mipmaps.push({width:A>>t,height:A>>t});return P.texture.name="PMREM",P.texture.isPMREMTexture=!0,P}_getSourceTarget(A=!1){let P=this._cubeSize,v=this._sourceTarget;return(v===null||v.width!==P||A&&v.depthBuffer===!1)&&(v!==null&&v.dispose(),this._sourceTarget=Y0(P,!0,A)),this._sourceTarget}_compileMaterial(A){this._boxMesh.material=A,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(A,P,v){let t=this._boxMesh,r=this._cubeCamera;t.material=v,r.renderTarget=A,r.activeMipmapLevel=P;let s=A.width>>P;A.viewport.set(0,0,s,s),r.update(this._renderer,t),A.viewport.set(0,0,A.width,A.height)}_textureToCubemap(A){let P;A.mapping===je||A.mapping===ut?(this._cubemapMaterial===null&&(this._cubemapMaterial=d0()),P=this._cubemapMaterial,P.uniforms.flipEnvMap.value=A.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=m0()),P=this._equirectMaterial),P.uniforms.envMap.value=A,this._renderCube(this._getSourceTarget(),0,P)}_applyPMREM(A){this._ggxMaterial===null&&(this._ggxMaterial=IC(),this._integrationMaterial=hC());let P=this._cubeSize,v=A.texture.mipmaps.length-1,t=this._ggxMaterial.uniforms;t.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(P/vn);for(let s=0;s<=v;s++){let D=e.lodToRoughness(s,v);if(s>v-TC)r.roughness.value=D,this._renderCube(A,s,this._integrationMaterial);else{let i=D>0?Math.log2(P)+.5*Math.log2(6/(Pn*Math.pow(D,4)))+.5:0;t.roughness.value=D,t.lodBias.value=i,this._renderCube(A,s,this._ggxMaterial)}}}_blur(A,P){this._blurMaterial===null&&(this._blurMaterial=MC());let v=this._blurMaterial,t=v.uniforms,r=this._sourceTarget;t.sigma.value=Math.min(P,Math.PI)/Math.SQRT2,t.envMap.value=r.texture,this._renderCube(A,0,v),t.envMap.value=A.texture,this._renderCube(r,0,v)}};function Y0(e,A,P){return new pr(e,{minFilter:P9,generateMipmaps:A,type:N9,colorSpace:Q9,depthBuffer:P})}function Gr(e,A,P){return new T9({name:e,uniforms:A,vertexShader:rP.cube_vert,fragmentShader:P,side:qP,blending:Ue,depthTest:!1,depthWrite:!1})}function IC(){return Gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pn}u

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
	`)}function hC(){return Gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vn}},`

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
	`)}function MC(){return Gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${EC}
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
	`)}function m0(){return Gr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function d0(){return Gr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function UC(e){let A=new WeakMap,P=new WeakMap,v=null;function t(w,n=!1){return w==null?null:n?s(w):r(w)}function r(w){if(w&&w.isTexture){let n=w.mapping;if(n===$8||n===As)if(A.has(w)){let Q=A.get(w).texture;return D(Q,w.mapping)}else{let Q=w.image;if(Q&&Q.height>0){let u=new pr(Q.height);return u.fromEquirectangularTexture(e,w),A.set(w,u),w.addEventListener("dispose",o),D(u.texture,w.mapping)}else return null}}return w}function s(w){if(w&&w.isTexture&&w.isPMREMTexture!==!0){let n=w.mapping,Q=n===$8||n===As,u=n===je||n===ut;if(Q||u){let C=P.get(w),g=C!==void 0?C.texture.pmremVersion:0;if(w.isRenderTargetTexture&&w.pmremVersion!==g)return v===null&&(v=new qs(e)),C=Q?v.fromEquirectangular(w,C):v.fromCubemap(w,C),C.texture.pmremVersion=w.pmremVersion,P.set(w,C),C.texture;if(C!==void 0)return C.texture;{let B=w.image;return Q&&B&&B.height>0||u&&B&&i(B)?(v===null&&(v=new qs(e)),C=Q?v.fromEquirectangular(w):v.fromCubemap(w),C.texture.pmremVersion=w.pmremVersion,P.set(w,C),w.addEventListener("dispose",a),C.texture):null}}}return w}function D(w,n){return n===$8?w.mapping=je:n===As&&(w.mapping=ut),w}function i(w){let n=0,Q=6;for(let u=0;u<Q;u++)w[u]!==void 0&&n++;return n===Q}function o(w){let n=w.target;n.removeEventListener("dispose",o);let Q=A.get(n);Q!==void 0&&(A.delete(n),Q.dispose())}function a(w){let n=w.target;n.removeEventListener("dispose",a);let Q=P.get(n);Q!==void 0&&(P.delete(n),Q.dispose())}function c(){A=new WeakMap,P=new WeakMap,v!==null&&(v.dispose(),v=null)}return{get:t,dispose:c}}function xC(e){let A={};function P(v){if(A[v]!==void 0)return A[v];let t=e.getExtension(v);return A[v]=t,t}return{has:function(v){return P(v)!==null},init:function(){P("EXT_color_buffer_float"),P("WEBGL_clip_cull_distance"),P("OES_texture_float_linear"),P("EXT_color_buffer_half_float"),P("WEBGL_multisampled_render_to_texture"),P("WEBGL_render_shared_exponent")},get:function(v){let t=P(v);return t===null&&we("WebGLRenderer: "+v+" extension not supported."),t}}}function yC(e,A,P,v){let t={},r=new WeakMap,s=new FinalizationRegistry(Q=>delete t[Q]);function D(Q){i(Q.target)}function i(Q){Q.index!==null&&A.remove(Q.index);for(let C in Q.attributes)A.remove(Q.attributes[C]);Q.removeEventListener("dispose",D),delete t[Q.id],s.unregister(Q);let u=r.get(Q);u&&(A.remove(u),r.delete(Q)),v.releaseStatesOfGeometry(Q),Q.isInstancedBufferGeometry===!0&&delete Q._maxInstanceCount,P.memory.geometries--}function o(Q,u){return t[u.id]!==void 0||(u.addEventListener("dispose",D),t[u.id]=new WeakRef(u),s.register(u,u.id,u),P.memory.geometries++),u}function a(Q){let u=Q.attributes;for(let C in u)A.update(u[C],e.ARRAY_BUFFER)}function c(Q){let u=Q.index,C=Q.attributes.position,g=0;if(C===void 0)return;let B=u!==null?u.array.length:C.array.length/3-1,b=C.count>=65535?Pr:Ar,z=new b(Math.ceil(B/3)*6,1),l=z.array;if(u!==null){let E=u.array;g=u.version;for(let T=0,y=0;T<B;T+=3){let M=E[T+0],j=E[T+1],S=E[T+2];l[y++]=M,l[y++]=j,l[y++]=j,l[y++]=S,l[y++]=S,l[y++]=M}}else{g=C.version;for(let E=0,T=0;E<B;E+=3){let y=E+0,M=E+1,j=E+2;l[T++]=y,l[T++]=M,l[T++]=M,l[T++]=j,l[T++]=j,l[T++]=y}}z.version=g;let I=r.get(Q);I&&A.remove(I),r.set(Q,z)}function w(Q){let u=r.get(Q);if(u){let C=Q.index;C!==null&&u.version<C.version&&c(Q)}else c(Q);return r.get(Q)}function n(){for(let Q in t){let u=t[Q].deref();u!==void 0&&i(u)}}return{get:o,update:a,getWireframeAttribute:w,dispose:n}}function fC(e,A,P){let v;function t(c){v=c}let r,s;function D(c){r=c.type,s=c.bytesPerElement}function i(c,w){e.drawElements(v,w,r,c*s),P.update(w,v,1)}function o(c,w,n){n!==0&&(e.drawElementsInstanced(v,w,r,c*s,n),P.update(w,v,n))}function a(c,w,n){if(n===0)return;A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(v,w,0,r,c,0,n);let u=0;for(let C=0;C<n;C++)u+=w[C];P.update(u,v,1)}this.setMode=t,this.setIndex=D,this.render=i,this.renderInstances=o,this.renderMultiDraw=a}function jC(e){let A={geometries:0,textures:0},P={frame:0,calls:0,triangles:0,points:0,lines:0};function v(r,s,D){switch(P.calls++,s){case e.TRIANGLES:P.triangles+=D*(r/3);break;case e.LINES:P.lines+=D*(r/2);break;case e.LINE_STRIP:P.lines+=D*(r-1);break;case e.LINE_LOOP:P.lines+=D*r;break;case e.POINTS:P.points+=D*r;break;default:ZA("WebGLInfo: Unknown draw mode:",s);break}}function t(){P.calls=0,P.triangles=0,P.points=0,P.lines=0}return{memory:A,render:P,programs:null,autoReset:!0,reset:t,update:v}}function YC(e,A,P){let v=new WeakMap,t=new LP;function r(s,D,i){let o=s.morphTargetInfluences,a=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,c=a!==void 0?a.length:0,w=v.get(D);if(w===void 0||w.count!==c){let y=function(){E.dispose(),v.delete(D),D.removeEventListener("dispose",y)};w!==void 0&&w.texture.dispose();let n=D.morphAttributes.position!==void 0,Q=D.morphAttributes.normal!==void 0,u=D.morphAttributes.color!==void 0,C=D.morphAttributes.position||[],g=D.morphAttributes.normal||[],B=D.morphAttributes.color||[],b=0;n===!0&&(b=1),Q===!0&&(b=2),u===!0&&(b=3);let z=D.attributes.position.count*b,l=1;z>A.maxTextureSize&&(l=Math.ceil(z/A.maxTextureSize),z=A.maxTextureSize);let I=new Float32Array(z*l*4*c),E=new _t(I,z,l,c);E.type=Y9,E.needsUpdate=!0;let T=b*4;for(let M=0;M<c;M++){let j=C[M],S=g[M],m=B[M],U=z*l*4*M;for(let Y=0;Y<j.count;Y++){let F=Y*T;n===!0&&(t.fromBufferAttribute(j,Y),I[U+F+0]=t.x,I[U+F+1]=t.y,I[U+F+2]=t.z,I[U+F+3]=0),Q===!0&&(t.fromBufferAttribute(S,Y),I[U+F+4]=t.x,I[U+F+5]=t.y,I[U+F+6]=t.z,I[U+F+7]=0),u===!0&&(t.fromBufferAttribute(m,Y),I[U+F+8]=t.x,I[U+F+9]=t.y,I[U+F+10]=t.z,I[U+F+11]=m.itemSize===4?t.w:1)}}w={count:c,texture:E,size:new oA(z,l)},v.set(D,w),D.addEventListener("dispose",y)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)i.getUniforms().setValue(e,"morphTexture",s.morphTexture,P);else{let n=0;for(let u=0;u<o.length;u++)n+=o[u];let Q=D.morphTargetsRelative?1:1-n;i.getUniforms().setValue(e,"morphTargetBaseInfluence",Q),i.getUniforms().setValue(e,"morphTargetInfluences",o)}i.getUniforms().setValue(e,"morphTargetsTexture",w.texture,P),i.getUniforms().setValue(e,"morphTargetsTextureSize",w.size)}return{update:r}}function mC(e,A,P,v,t){let r=new WeakMap;function s(o){let a=t.render.frame,c=o.geometry,w=A.get(o,c);if(r.get(w)!==a&&(A.update(w),r.set(w,a)),o.isInstancedMesh&&(o.hasEventListener("dispose",i)===!1&&o.addEventListener("dispose",i),r.get(o)!==a&&(P.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&P.update(o.instanceColor,e.ARRAY_BUFFER),r.set(o,a))),o.isSkinnedMesh){let n=o.skeleton;r.get(n)!==a&&(n.update(),r.set(n,a))}return w}function D(){r=new WeakMap}function i(o){let a=o.target;a.removeEventListener("dispose",i),v.releaseStatesOfObject(a),P.remove(a.instanceMatrix),a.instanceColor!==null&&P.remove(a.instanceColor)}return{update:s,dispose:D}}var dC={[Di]:"LINEAR_TONE_MAPPING",[ii]:"REINHARD_TONE_MAPPING",[oi]:"CINEON_TONE_MAPPING",[fe]:"ACES_FILMIC_TONE_MAPPING",[ni]:"AGX_TONE_MAPPING",[ci]:"NEUTRAL_TONE_MAPPING",[ai]:"CUSTOM_TONE_MAPPING"};function pC(e,A,P,v,t,r){let s=new x9(A,P,{type:e,depthBuffer:t,stencilBuffer:r,samples:v?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),D=null,i=null,o=null,a=new EP;a.setAttribute("position",new AP([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new AP([0,2,0,0,2,0],2));let c=new F8({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),w=new e9(a,c),n=new he(-1,1,1,-1,0,1),Q=null,u=null,C=!1,g,B=null,b=[],z=!1;this.setSize=function(l,I){s.setSize(l,I),D!==null&&D.setSize(l,I),i!==null&&i.setSize(l,I);for(let E=0;E<b.length;E++){let T=b[E];T.setSize&&T.setSize(l,I)}},this.setEffects=function(l){b=l,z=b.length>0&&b[0].isRenderPass===!0;let I=s.width,E=s.height;b.length>0&&D===null&&(D=new x9(I,E,{type:N9,depthBuffer:!1,stencilBuffer:!1}),i=new x9(I,E,{type:N9,depthBuffer:!1,stencilBuffer:!1}));let T=t===!0&&b.some(y=>y.needsDepthTexture===!0);T!==(s.depthTexture!==null)&&(T===!0&&o===null&&(o=new Iv(I,E),r===!0&&(o.format=jv,o.type=me)),s.dispose(),s.depthTexture=T?o:null,s.resolveDepthBuffer=T,s.storeMultisampledDepthBuffer=T);for(let y=0;y<b.length;y++){let M=b[y];M.setSize&&M.setSize(I,E),T&&M.needsDepthTexture===!0&&M.setDepthTexture&&M.setDepthTexture(o)}},this.begin=function(l,I){if(C||l.toneMapping===Dv&&b.length===0)return!1;if(B=I,I!==null){let E=I.width,T=I.height;(s.width!==E||s.height!==T)&&this.setSize(E,T)}return z===!1&&l.setRenderTarget(s),g=l.toneMapping,l.toneMapping=Dv,!0},this.hasRenderPass=function(){return z},this.end=function(l,I){l.toneMapping=g,C=!0;let E=s,T=D;for(let y=0;y<b.length;y++){let M=b[y];M.enabled!==!1&&(M.render(l,T,E,I),M.needsSwap!==!1&&(E=T,T=T===D?i:D))}if(Q!==l.outputColorSpace||u!==l.toneMapping){Q=l.outputColorSpace,u=l.toneMapping,c.defines={},tP.getTransfer(Q)===bP&&(c.defines.SRGB_TRANSFER="");let y=dC[u];y&&(c.defines[y]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=E.texture,l.setRenderTarget(B),l.render(w,n),B=null,C=!1},this.isCompositing=function(){return C},this.dispose=function(){s.dispose(),D!==null&&D.dispose(),i!==null&&i.dispose(),a.dispose(),c.dispose()}}var en=new JP,tn=new Iv(1,1),rn=new sr(1),sn=new _t,Dn=new f8,on=new rr,p0=[],G0=[],k0=new Float32Array(16),W0=new Float32Array(9),S0=new Float32Array(4);function It(e,A,P){let v=e[0];if(v<=0||v>0)return e;let t=A*P,r=p0[t];if(r===void 0&&(r=new Float32Array(t),p0[t]=r),A!==0){v.toArray(r,0);for(let s=1,D=0;s!==A;++s)D+=P,e[s].toArray(r,D)}return r}function NP(e,A){if(e.length!==A.length)return!1;for(let P=0,v=e.length;P<v;P++)if(e[P]!==A[P])return!1;return!0}function XP(e,A){for(let P=0,v=A.length;P<v;P++)e[P]=A[P]}function Rs(e,A){let P=G0[A];P===void 0&&(P=new Int32Array(A),G0[A]=P);for(let v=0;v!==A;++v)P[v]=e.allocateTextureUnit();return P}function GC(e,A){let P=this.cache;P[0]!==A&&(e.uniform1f(this.addr,A),P[0]=A)}function kC(e,A){let P=this.cache;if(A.x!==void 0)(P[0]!==A.x||P[1]!==A.y)&&(e.uniform2f(this.addr,A.x,A.y),P[0]=A.x,P[1]=A.y);else{if(NP(P,A))return;e.uniform2fv(this.addr,A),XP(P,A)}}function WC(e,A){let P=this.cache;if(A.x!==void 0)(P[0]!==A.x||P[1]!==A.y||P[2]!==A.z)&&(e.uniform3f(this.addr,A.x,A.y,A.z),P[0]=A.x,P[1]=A.y,P[2]=A.z);else if(A.r!==void 0)(P[0]!==A.r||P[1]!==A.g||P[2]!==A.b)&&(e.uniform3f(this.addr,A.r,A.g,A.b),P[0]=A.r,P[1]=A.g,P[2]=A.b);else{if(NP(P,A))return;e.uniform3fv(this.addr,A),XP(P,A)}}function SC(e,A){let P=this.cache;if(A.x!==void 0)(P[0]!==A.x||P[1]!==A.y||P[2]!==A.z||P[3]!==A.w)&&(e.uniform4f(this.addr,A.x,A.y,A.z,A.w),P[0]=A.x,P[1]=A.y,P[2]=A.z,P[3]=A.w);else{if(NP(P,A))return;e.uniform4fv(this.addr,A),XP(P,A)}}function FC(e,A){let P=this.cache,v=A.elements;if(v===void 0){if(NP(P,A))return;e.uniformMatrix2fv(this.addr,!1,A),XP(P,A)}else{if(NP(P,v))return;S0.set(v),e.uniformMatrix2fv(this.addr,!1,S0),XP(P,v)}}function OC(e,A){let P=this.cache,v=A.elements;if(v===void 0){if(NP(P,A))return;e.uniformMatrix3fv(this.addr,!1,A),XP(P,A)}else{if(NP(P,v))return;W0.set(v),e.uniformMatrix3fv(this.addr,!1,W0),XP(P,v)}}function qC(e,A){let P=this.cache,v=A.elements;if(v===void 0){if(NP(P,A))return;e.uniformMatrix4fv(this.addr,!1,A),XP(P,A)}else{if(NP(P,v))return;k0.set(v),e.uniformMatrix4fv(this.addr,!1,k0),XP(P,v)}}function RC(e,A){let P=this.cache;P[0]!==A&&(e.uniform1i(this.addr,A),P[0]=A)}function KC(e,A){let P=this.cache;if(A.x!==void 0)(P[0]!==A.x||P[1]!==A.y)&&(e.uniform2i(this.addr,A.x,A.y),P[0]=A.x,P[1]=A.y);else{if(NP(P,A))return;e.uniform2iv(this.addr,A),XP(P,A)}}function ZC(e,A){let P=this.cache;if(A.x!==void 0)(P[0]!==A.x||P[1]!==A.y||P[2]!==A.z)&&(e.uniform3i(this.addr,A.x,A.y,A.z),P[0]=A.x,P[1]=A.y,P[2]=A.z);else{if(NP(P,A))return;e.uniform3iv(this.addr,A),XP(P,A)}}function VC(e,A){let P=this.cache;if(A.x!==void 0)(P[0]!==A.x||P[1]!==A.y||P[2]!==A.z||P[3]!==A.w)&&(e.uniform4i(this.addr,A.x,A.y,A.z,A.w),P[0]=A.x,P[1]=A.y,P[2]=A.z,P[3]=A.w);else{if(NP(P,A))return;e.uniform4iv(this.addr,A),XP(P,A)}}function HC(e,A){let P=this.cache;P[0]!==A&&(e.uniform1ui(this.addr,A),P[0]=A)}function JC(e,A){let P=this.cache;if(A.x!==void 0)(P[0]!==A.x||P[1]!==A.y)&&(e.uniform2ui(this.addr,A.x,A.y),P[0]=A.x,P[1]=A.y);else{if(NP(P,A))return;e.uniform2uiv(this.addr,A),XP(P,A)}}function NC(e,A){let P=this.cache;if(A.x!==void 0)(P[0]!==A.x||P[1]!==A.y||P[2]!==A.z)&&(e.uniform3ui(this.addr,A.x,A.y,A.z),P[0]=A.x,P[1]=A.y,P[2]=A.z);else{if(NP(P,A))return;e.uniform3uiv(this.addr,A),XP(P,A)}}function XC(e,A){let P=this.cache;if(A.x!==void 0)(P[0]!==A.x||P[1]!==A.y||P[2]!==A.z||P[3]!==A.w)&&(e.uniform4ui(this.addr,A.x,A.y,A.z,A.w),P[0]=A.x,P[1]=A.y,P[2]=A.z,P[3]=A.w);else{if(NP(P,A))return;e.uniform4uiv(this.addr,A),XP(P,A)}}function Ks(e){return e.version===0&&(e.compareFunction=li,e.needsUpdate=!0),e}function _C(e,A,P){let v=this.cache,t=P.allocateTextureUnit();v[0]!==t&&(e.uniform1i(this.addr,t),v[0]=t);let r;this.type===e.SAMPLER_2D_SHADOW?r=Ks(tn):r=en,P.setTexture2D(A||r,t)}function $C(e,A,P){let v=this.cache,t=P.allocateTextureUnit();v[0]!==t&&(e.uniform1i(this.addr,t),v[0]=t),P.setTexture3D(A||Dn,t)}function AQ(e,A,P){let v=this.cache,t=P.allocateTextureUnit();v[0]!==t&&(e.uniform1i(this.addr,t),v[0]=t);let r;this.type===e.SAMPLER_CUBE_SHADOW?r=Ks(rn):r=on,P.setTextureCube(A||r,t)}function PQ(e,A,P){let v=this.cache,t=P.allocateTextureUnit();v[0]!==t&&(e.uniform1i(this.addr,t),v[0]=t),P.setTexture2DArray(A||sn,t)}function vQ(e){switch(e){case 5126:return GC;case 35664:return kC;case 35665:return WC;case 35666:return SC;case 35674:return FC;case 35675:return OC;case 35676:return qC;case 5124:case 35670:return RC;case 35667:case 35671:return KC;case 35668:case 35672:return ZC;case 35669:case 35673:return VC;case 5125:return HC;case 36294:return JC;case 36295:return NC;case 36296:return XC;case 35678:case 36198:case 36298:case 36306:case 35682:return _C;case 35679:case 36299:case 36307:return $C;case 35680:case 36300:case 36308:case 36293:return AQ;case 36289:case 36303:case 36311:case 36292:return PQ}}function eQ(e,A){e.uniform1fv(this.addr,A)}function tQ(e,A){let P=It(A,this.size,2);e.uniform2fv(this.addr,P)}function rQ(e,A){let P=It(A,this.size,3);e.uniform3fv(this.addr,P)}function sQ(e,A){let P=It(A,this.size,4);e.uniform4fv(this.addr,P)}function DQ(e,A){let P=It(A,this.size,4);e.uniformMatrix2fv(this.addr,!1,P)}function iQ(e,A){let P=It(A,this.size,9);e.uniformMatrix3fv(this.addr,!1,P)}function oQ(e,A){let P=It(A,this.size,16);e.uniformMatrix4fv(this.addr,!1,P)}function aQ(e,A){e.uniform1iv(this.addr,A)}function nQ(e,A){e.uniform2iv(this.addr,A)}function cQ(e,A){e.uniform3iv(this.addr,A)}function wQ(e,A){e.uniform4iv(this.addr,A)}function gQ(e,A){e.uniform1uiv(this.addr,A)}function CQ(e,A){e.uniform2uiv(this.addr,A)}function QQ(e,A){e.uniform3uiv(this.addr,A)}function BQ(e,A){e.uniform4uiv(this.addr,A)}function zQ(e,A,P){let v=this.cache,t=A.length,r=Rs(P,t);NP(v,r)||(e.uniform1iv(this.addr,r),XP(v,r));let s;this.type===e.SAMPLER_2D_SHADOW?s=Ks(tn):s=en;for(let D=0;D!==t;++D)P.setTexture2D(A[D]||s,r[D])}function uQ(e,A,P){let v=this.cache,t=A.length,r=Rs(P,t);NP(v,r)||(e.uniform1iv(this.addr,r),XP(v,r));for(let s=0;s!==t;++s)P.setTexture3D(A[s]||Dn,r[s])}function bQ(e,A,P){let v=this.cache,t=A.length,r=Rs(P,t);NP(v,r)||(e.uniform1iv(this.addr,r),XP(v,r));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Ks(rn):s=on;for(let D=0;D!==t;++D)P.setTextureCube(A[D]||s,r[D])}function EQ(e,A,P){let v=this.cache,t=A.length,r=Rs(P,t);NP(v,r)||(e.uniform1iv(this.addr,r),XP(v,r));for(let s=0;s!==t;++s)P.setTexture2DArray(A[s]||sn,r[s])}function TQ(e){switch(e){case 5126:return eQ;case 35664:return tQ;case 35665:return rQ;case 35666:return sQ;case 35674:return DQ;case 35675:return iQ;case 35676:return oQ;case 5124:case 35670:return aQ;case 35667:case 35671:return nQ;case 35668:case 35672:return cQ;case 35669:case 35673:return wQ;case 5125:return gQ;case 36294:return CQ;case 36295:return QQ;case 36296:return BQ;case 35678:case 36198:case 36298:case 36306:case 35682:return zQ;case 35679:case 36299:case 36307:return uQ;case 35680:case 36300:case 36308:case 36293:return bQ;case 36289:case 36303:case 36311:case 36292:return EQ}}var Gi=class{constructor(A,P,v){this.id=A,this.addr=v,this.cache=[],this.type=P.type,this.setValue=vQ(P.type)}},ki=class{constructor(A,P,v){this.id=A,this.addr=v,this.cache=[],this.type=P.type,this.size=P.size,this.setValue=TQ(P.type)}},Wi=class{constructor(A){this.id=A,this.seq=[],this.map={}}setValue(A,P,v){let t=this.seq;for(let r=0,s=t.length;r!==s;++r){let D=t[r];D.setValue(A,P[D.id],v)}}},di=/(\w+)(\])?(\[|\.)?/g;function F0(e,A){e.seq.push(A),e.map[A.id]=A}function lQ(e,A,P){let v=e.name,t=v.length;for(di.lastIndex=0;;){let r=di.exec(v),s=di.lastIndex,D=r[1],i=r[2]==="]",o=r[3];if(i&&(D=D|0),o===void 0||o==="["&&s+2===t){F0(P,o===void 0?new Gi(D,e,A):new ki(D,e,A));break}else{let c=P.map[D];c===void 0&&(c=new Wi(D),F0(P,c)),P=c}}}var lt=class{constructor(A,P){this.seq=[],this.map={};let v=A.getProgramParameter(P,A.ACTIVE_UNIFORMS);for(let s=0;s<v;++s){let D=A.getActiveUniform(P,s),i=A.getUniformLocation(P,D.name);lQ(D,i,this)}let t=[],r=[];for(let s of this.seq)s.type===A.SAMPLER_2D_SHADOW||s.type===A.SAMPLER_CUBE_SHADOW||s.type===A.SAMPLER_2D_ARRAY_SHADOW?t.push(s):r.push(s);t.length>0&&(this.seq=t.concat(r))}setValue(A,P,v,t){let r=this.map[P];r!==void 0&&r.setValue(A,v,t)}setOptional(A,P,v){let t=P[v];t!==void 0&&this.setValue(A,v,t)}static upload(A,P,v,t){for(let r=0,s=P.length;r!==s;++r){let D=P[r],i=v[D.id];i.needsUpdate!==!1&&D.setValue(A,i.value,t)}}static seqWithValue(A,P){let v=[];for(let t=0,r=A.length;t!==r;++t){let s=A[t];s.id in P&&v.push(s)}return v}};function O0(e,A,P){let v=e.createShader(A);return e.shaderSource(v,P),e.compileShader(v),v}var LQ=37297,IQ=0;function hQ(e,A){let P=e.split(`
`),v=[],t=Math.max(A-6,0),r=Math.min(A+6,P.length);for(let s=t;s<r;s++){let D=s+1;v.push(`${D===A?">":" "} ${D}: ${P[s]}`)}return v.join(`
`)}var q0=new JA;function MQ(e){tP._getMatrix(q0,tP.workingColorSpace,e);let A=`mat3( ${q0.elements.map(P=>P.toFixed(4))} )`;switch(tP.getTransfer(e)){case Nt:return[A,"LinearTransferOETF"];case bP:return[A,"sRGBTransferOETF"];default:return GA("WebGLProgram: Unsupported color space: ",e),[A,"LinearTransferOETF"]}}function R0(e,A,P){let v=e.getShaderParameter(A,e.COMPILE_STATUS),r=(e.getShaderInfoLog(A)||"").trim();if(v&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let D=parseInt(s[1]);return P.toUpperCase()+`

`+r+`

`+hQ(e.getShaderSource(A),D)}else return r}function UQ(e,A){let P=MQ(A);return[`vec4 ${e}( vec4 value ) {`,`	return ${P[1]}( vec4( ${P[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xQ={[Di]:"Linear",[ii]:"Reinhard",[oi]:"Cineon",[fe]:"ACESFilmic",[ni]:"AgX",[ci]:"Neutral",[ai]:"Custom"};function yQ(e,A){let P=xQ[A];return P===void 0?(GA("WebGLProgram: Unsupported toneMapping:",A),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+P+"ToneMapping( color ); }"}var Os=new k;function fQ(){tP.getLuminanceCoefficients(Os);let e=Os.x.toFixed(4),A=Os.y.toFixed(4),P=Os.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${A}, ${P} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jQ(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dr).join(`
`)}function YQ(e){let A=[];for(let P in e){let v=e[P];v!==!1&&A.push("#define "+P+" "+v)}return A.join(`
`)}function mQ(e,A){let P={},v=e.getProgramParameter(A,e.ACTIVE_ATTRIBUTES);for(let t=0;t<v;t++){let r=e.getActiveAttrib(A,t),s=r.name,D=1;r.type===e.FLOAT_MAT2&&(D=2),r.type===e.FLOAT_MAT3&&(D=3),r.type===e.FLOAT_MAT4&&(D=4),P[s]={type:r.type,location:e.getAttribLocation(A,s),locationSize:D}}return P}function dr(e){return e!==""}function K0(e,A){let P=A.numSpotLightShadows+A.numSpotLightMaps-A.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,A.numSunLights).replace(/NUM_DIR_LIGHTS/g,A.numDirLights).replace(/NUM_SPOT_LIGHTS/g,A.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,A.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,P).replace(/NUM_RECT_AREA_LIGHTS/g,A.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,A.numPointLights).replace(/NUM_HEMI_LIGHTS/g,A.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,A.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,A.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,A.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,A.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,A.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,A.numLightProbeGrids)}function Z0(e,A){return e.replace(/NUM_CLIPPING_PLANES/g,A.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,A.numClippingPlanes-A.numClipIntersection)}var dQ=/^[ \t]*#include +<([\w\d./]+)>/gm;function Si(e){return e.replace(dQ,pQ)}function pQ(e,A){let P=rP[A];if(P===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+A+">");return Si(P)}var GQ=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function V0(e){return e.replace(GQ,kQ)}function kQ(e,A,P,v){let t="";for(let r=parseInt(A);r<parseInt(P);r++)t+=v.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return t}function H0(e){let A=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?A+=`
#define HIGH_PRECISION`:e.precision==="mediump"?A+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(A+=`
#define LOW_PRECISION`),A}var WQ={[Me]:"SHADOWMAP_TYPE_PCF",[Bt]:"SHADOWMAP_TYPE_VSM"};function SQ(e){return WQ[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var FQ={[ut]:"ENVMAP_MODE_REFRACTION"};function OQ(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":FQ[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qQ={[_8]:"ENVMAP_BLENDING_MULTIPLY",[i0]:"ENVMAP_BLENDING_MIX",[o0]:"ENVMAP_BLENDING_ADD"};function RQ(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":qQ[e.combine]||"ENVMAP_BLENDING_NONE"}function KQ(e,A,P,v){let t=e.getContext(),r=P.defines,s=P.vertexShader,D=P.fragmentShader,i=SQ(P),o=P.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",a=OQ(P),c=RQ(P),w=jQ(P),n=YQ(r),Q=t.createProgram(),u,C,g=P.glslVersion?"#version "+P.glslVersion+`
`:"";P.isRawShaderMaterial?(u=["#define SHADER_TYPE "+P.shaderType,"#define SHADER_NAME "+P.shaderName,n].filter(dr).join(`
`),u.length>0&&(u+=`
`),C=["#define SHADER_TYPE "+P.shaderType,"#define SHADER_NAME "+P.shaderName,n].filter(dr).join(`
`),C.length>0&&(C+=`
`)):(u=[H0(P),"#define SHADER_TYPE "+P.shaderType,"#define SHADER_NAME "+P.shaderName,n,P.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",P.batching?"#define USE_BATCHING":"",P.batchingColor?"#define USE_BATCHING_COLOR":"",P.instancing?"#define USE_INSTANCING":"",P.instancingColor?"#define USE_INSTANCING_COLOR":"",P.instancingMorph?"#define USE_INSTANCING_MORPH":"",P.useFog&&P.fog?"#define USE_FOG":"",P.useFog&&P.fogExp2?"#define FOG_EXP2":"",P.map?"#define USE_MAP":"",P.envMap?"#define USE_ENVMAP":"",P.envMap?"#define "+a:"",P.lightMap?"#define USE_LIGHTMAP":"",P.aoMap?"#define USE_AOMAP":"",P.bumpMap?"#define USE_BUMPMAP":"",P.normalMap?"#define USE_NORMALMAP":"",P.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",P.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",P.displacementMap?"#define USE_DISPLACEMENTMAP":"",P.emissiveMap?"#define USE_EMISSIVEMAP":"",P.anisotropy?"#define USE_ANISOTROPY":"",P.anisotropyMap?"#define USE_ANISOTROPYMAP":"",P.clearcoatMap?"#define USE_CLEARCOATMAP":"",P.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",P.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",P.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",P.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",P.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",P.specularMap?"#define USE_SPECULARMAP":"",P.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",P.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",P.roughnessMap?"#define USE_ROUGHNESSMAP":"",P.metalnessMap?"#define USE_METALNESSMAP":"",P.alphaMap?"#define USE_ALPHAMAP":"",P.alphaHash?"#define USE_ALPHAHASH":"",P.transmission?"#define USE_TRANSMISSION":"",P.transmissionMap?"#define USE_TRANSMISSIONMAP":"",P.thicknessMap?"#define USE_THICKNESSMAP":"",P.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",P.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",P.mapUv?"#define MAP_UV "+P.mapUv:"",P.alphaMapUv?"#define ALPHAMAP_UV "+P.alphaMapUv:"",P.lightMapUv?"#define LIGHTMAP_UV "+P.lightMapUv:"",P.aoMapUv?"#define AOMAP_UV "+P.aoMapUv:"",P.emissiveMapUv?"#define EMISSIVEMAP_UV "+P.emissiveMapUv:"",P.bumpMapUv?"#define BUMPMAP_UV "+P.bumpMapUv:"",P.normalMapUv?"#define NORMALMAP_UV "+P.normalMapUv:"",P.displacementMapUv?"#define DISPLACEMENTMAP_UV "+P.displacementMapUv:"",P.metalnessMapUv?"#define METALNESSMAP_UV "+P.metalnessMapUv:"",P.roughnessMapUv?"#define ROUGHNESSMAP_UV "+P.roughnessMapUv:"",P.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+P.anisotropyMapUv:"",P.clearcoatMapUv?"#define CLEARCOATMAP_UV "+P.clearcoatMapUv:"",P.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+P.clearcoatNormalMapUv:"",P.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+P.clearcoatRoughnessMapUv:"",P.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+P.diffuseRoughnessMapUv:"",P.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+P.iridescenceMapUv:"",P.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+P.iridescenceThicknessMapUv:"",P.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+P.sheenColorMapUv:"",P.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+P.sheenRoughnessMapUv:"",P.specularMapUv?"#define SPECULARMAP_UV "+P.specularMapUv:"",P.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+P.specularColorMapUv:"",P.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+P.specularIntensityMapUv:"",P.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+P.transmissionMapUv:"",P.thicknessMapUv?"#define THICKNESSMAP_UV "+P.thicknessMapUv:"",P.vertexTangents&&P.flatShading===!1?"#define USE_TANGENT":"",P.vertexNormals?"#define HAS_NORMAL":"",P.vertexColors?"#define USE_COLOR":"",P.vertexAlphas?"#define USE_COLOR_ALPHA":"",P.vertexUv1s?"#define USE_UV1":"",P.vertexUv2s?"#define USE_UV2":"",P.vertexUv3s?"#define USE_UV3":"",P.pointsUvs?"#define USE_POINTS_UV":"",P.flatShading?"#define FLAT_SHADED":"",P.skinning?"#define USE_SKINNING":"",P.morphTargets?"#define USE_MORPHTARGETS":"",P.morphNormals&&P.flatShading===!1?"#define USE_MORPHNORMALS":"",P.morphColors?"#define USE_MORPHCOLORS":"",P.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+P.morphTextureStride:"",P.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+P.morphTargetsCount:"",P.doubleSided?"#define DOUBLE_SIDED":"",P.flipSided?"#define FLIP_SIDED":"",P.shadowMapEnabled?"#define USE_SHADOWMAP":"",P.shadowMapEnabled?"#define "+i:"",P.sizeAttenuation?"#define USE_SIZEATTENUATION":"",P.numLightProbes>0?"#define USE_LIGHT_PROBES":"",P.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",P.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),C=[H0(P),"#define SHADER_TYPE "+P.shaderType,"#define SHADER_NAME "+P.shaderName,n,P.useFog&&P.fog?"#define USE_FOG":"",P.useFog&&P.fogExp2?"#define FOG_EXP2":"",P.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",P.map?"#define USE_MAP":"",P.matcap?"#define USE_MATCAP":"",P.envMap?"#define USE_ENVMAP":"",P.envMap?"#define "+o:"",P.envMap?"#define "+a:"",P.envMap?"#define "+c:"",P.envMapPMREM?"#define ENVMAP_MAX_LOD "+P.envMapMaxLod+".0":"",P.envMapPMREM?"#define ENVMAP_SIZE "+P.envMapSize+".0":"",P.lightMap?"#define USE_LIGHTMAP":"",P.aoMap?"#define USE_AOMAP":"",P.bumpMap?"#define USE_BUMPMAP":"",P.normalMap?"#define USE_NORMALMAP":"",P.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",P.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",P.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",P.emissiveMap?"#define USE_EMISSIVEMAP":"",P.anisotropy?"#define USE_ANISOTROPY":"",P.anisotropyMap?"#define USE_ANISOTROPYMAP":"",P.clearcoat?"#define USE_CLEARCOAT":"",P.clearcoatMap?"#define USE_CLEARCOATMAP":"",P.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",P.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",P.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",P.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",P.dispersion?"#define USE_DISPERSION":"",P.retroreflection?"#define USE_RETROREFLECTION":"",P.iridescence?"#define USE_IRIDESCENCE":"",P.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",P.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",P.specularMap?"#define USE_SPECULARMAP":"",P.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",P.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",P.roughnessMap?"#define USE_ROUGHNESSMAP":"",P.metalnessMap?"#define USE_METALNESSMAP":"",P.alphaMap?"#define USE_ALPHAMAP":"",P.alphaTest?"#define USE_ALPHATEST":"",P.alphaHash?"#define USE_ALPHAHASH":"",P.sheen?"#define USE_SHEEN":"",P.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",P.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",P.transmission?"#define USE_TRANSMISSION":"",P.transmissionMap?"#define USE_TRANSMISSIONMAP":"",P.thicknessMap?"#define USE_THICKNESSMAP":"",P.vertexTangents&&P.flatShading===!1?"#define USE_TANGENT":"",P.vertexColors||P.instancingColor?"#define USE_COLOR":"",P.vertexAlphas||P.batchingColor?"#define USE_COLOR_ALPHA":"",P.vertexUv1s?"#define USE_UV1":"",P.vertexUv2s?"#define USE_UV2":"",P.vertexUv3s?"#define USE_UV3":"",P.pointsUvs?"#define USE_POINTS_UV":"",P.gradientMap?"#define USE_GRADIENTMAP":"",P.flatShading?"#define FLAT_SHADED":"",P.doubleSided?"#define DOUBLE_SIDED":"",P.flipSided?"#define FLIP_SIDED":"",P.shadowMapEnabled?"#define USE_SHADOWMAP":"",P.shadowMapEnabled?"#define "+i:"",P.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",P.numLightProbes>0?"#define USE_LIGHT_PROBES":"",P.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",P.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",P.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",P.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",P.toneMapping!==Dv?"#define TONE_MAPPING":"",P.toneMapping!==Dv?rP.tonemapping_pars_fragment:"",P.toneMapping!==Dv?yQ("toneMapping",P.toneMapping):"",P.dithering?"#define DITHERING":"",P.opaque?"#define OPAQUE":"",rP.colorspace_pars_fragment,UQ("linearToOutputTexel",P.outputColorSpace),fQ(),P.useDepthPacking?"#define DEPTH_PACKING "+P.depthPacking:"",`
`].filter(dr).join(`
`)),s=Si(s),s=K0(s,P),s=Z0(s,P),D=Si(D),D=K0(D,P),D=Z0(D,P),s=V0(s),D=V0(D),P.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,u=[w,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,C=["#define varying in",P.glslVersion===Ii?"":"layout(location = 0) out highp vec4 pc_fragColor;",P.glslVersion===Ii?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+C);let B=g+u+s,b=g+C+D,z=O0(t,t.VERTEX_SHADER,B),l=O0(t,t.FRAGMENT_SHADER,b);t.attachShader(Q,z),t.attachShader(Q,l),P.index0AttributeName!==void 0?t.bindAttribLocation(Q,0,P.index0AttributeName):P.hasPositionAttribute===!0&&t.bindAttribLocation(Q,0,"position"),t.linkProgram(Q);function I(M){if(e.debug.checkShaderErrors){let j=t.getProgramInfoLog(Q)||"",S=t.getShaderInfoLog(z)||"",m=t.getShaderInfoLog(l)||"",U=j.trim(),Y=S.trim(),F=m.trim(),p=!0,V=!0;if(t.getProgramParameter(Q,t.LINK_STATUS)===!1)if(p=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(t,Q,z,l);else{let O=R0(t,z,"vertex"),J=R0(t,l,"fragment");ZA("WebGLProgram: Shader Error "+t.getError()+" - VALIDATE_STATUS "+t.getProgramParameter(Q,t.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+U+`
`+O+`
`+J)}else U!==""?GA("WebGLProgram: Program Info Log:",U):(Y===""||F==="")&&(V=!1);V&&(M.diagnostics={runnable:p,programLog:U,vertexShader:{log:Y,prefix:u},fragmentShader:{log:F,prefix:C}})}t.deleteShader(z),t.deleteShader(l),E=new lt(t,Q),T=mQ(t,Q)}let E;this.getUniforms=function(){return E===void 0&&I(this),E};let T;this.getAttributes=function(){return T===void 0&&I(this),T};let y=P.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=t.getProgramParameter(Q,LQ)),y},this.destroy=function(){v.releaseStatesOfProgram(this),t.deleteProgram(Q),this.program=void 0},this.type=P.shaderType,this.name=P.shaderName,this.id=IQ++,this.cacheKey=A,this.usedTimes=1,this.program=Q,this.vertexShader=z,this.fragmentShader=l,this}var ZQ=0,Fi=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(A,P,v){let t=this._getShaderCacheForMaterial(A);return t.has(P)===!1&&(t.add(P),P.usedTimes++),t.has(v)===!1&&(t.add(v),v.usedTimes++),this}remove(A){let P=this.materialCache.get(A);for(let v of P)v.usedTimes--,v.usedTimes===0&&this.shaderCache.delete(v.code);return this.materialCache.delete(A),this}getVertexShaderStage(A){return this._getShaderStage(A.vertexShader)}getFragmentShaderStage(A){return this._getShaderStage(A.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(A){let P=this.materialCache,v=P.get(A);return v===void 0&&(v=new Set,P.set(A,v)),v}_getShaderStage(A){let P=this.shaderCache,v=P.get(A);return v===void 0&&(v=new Oi(A),P.set(A,v)),v}},Oi=class{constructor(A){this.id=ZQ++,this.code=A,this.usedTimes=0}};function VQ(e){return e===Pe||e===yr||e===fr}function HQ(e,A,P,v,t,r){let s=new $t,D=new Fi,i=new Set,o=[],a=new Map,c=v.logarithmicDepthBuffer,w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function n(E){return i.add(E),E===0?"uv":`uv${E}`}function Q(E,T,y,M,j,S){let m=M.fog,U=j.geometry,Y=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?M.environment:null,F=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,p=A.get(E.envMap||Y,F),V=w[E.type],O=v.precision;E.precision!==null&&(O=v.getMaxPrecision(E.precision),O!==E.precision&&GA("WebGLProgram.getParameters:",E.precision,"not supported, using",O,"instead."));let J=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,_=J!==void 0?J.length:0,aA=0;U.morphAttributes.position!==void 0&&(aA=1),U.morphAttributes.normal!==void 0&&(aA=2),U.morphAttributes.color!==void 0&&(aA=3);let MA,Z,BA,UA;if(V){let lA=ov[V];MA=lA.vertexShader,Z=lA.fragmentShader}else{MA=E.vertexShader,Z=E.fragmentShader;let lA=D.getVertexShaderStage(E),lP=D.getFragmentShaderStage(E);D.update(E,lA,lP),BA=lA.id,UA=lP.id}let FA=e.getRenderTarget(),zA=e.state.buffers.depth.getReversed(),WA=j.isInstancedMesh===!0,hP=j.isBatchedMesh===!0,OA=!!E.map,NA=!!E.matcap,sP=!!p,vA=sP&&p.isPMREMTexture===!0,cA=!!E.aoMap,nA=!!E.lightMap,hA=!!E.bumpMap&&E.wireframe===!1,uA=!!E.normalMap,HA=!!E.displacementMap,mA=!!E.emissiveMap,DP=!!E.metalnessMap,aP=!!E.roughnessMap,gP=E.anisotropy>0,W=E.clearcoat>0,jP=E.diffuseRoughness>0,vP=E.dispersion>0,uP=E.retroreflectivity>0,DA=E.iridescence>0,yP=E.sheen>0,pA=E.transmission>0,KA=gP&&!!E.anisotropyMap,x=W&&!!E.clearcoatMap,L=W&&!!E.clearcoatNormalMap,q=W&&!!E.clearcoatRoughnessMap,eA=jP&&!!E.diffuseRoughnessMap,AA=DA&&!!E.iridescenceMap,sA=DA&&!!E.iridescenceThicknessMap,wA=yP&&!!E.sheenColorMap,N=yP&&!!E.sheenRoughnessMap,$=!!E.specularMap,CA=!!E.specularColorMap,d=!!E.specularIntensityMap,PA=pA&&!!E.transmissionMap,X=pA&&!!E.thicknessMap,QA=!!E.gradientMap,iA=!!E.alphaMap,gA=E.alphaTest>0,SA=!!E.alphaHash,eP=!!E.extensions,rA=Dv;E.toneMapped&&(FA===null||FA.isXRRenderTarget===!0)&&(rA=e.toneMapping);let qA=vA?p.isCompressedCubeTexture?p.image[0].mipmaps:p.mipmaps:null,PP={shaderID:V,shaderType:E.type,shaderName:E.name,vertexShader:MA,fragmentShader:Z,defines:E.defines,customVertexShaderID:BA,customFragmentShaderID:UA,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:O,batching:hP,batchingColor:hP&&j._colorsTexture!==null,instancing:WA,instancingColor:WA&&j.instanceColor!==null,instancingMorph:WA&&j.morphTexture!==null,outputColorSpace:FA===null?e.outputColorSpace:FA.isXRRenderTarget===!0?FA.texture.colorSpace:tP.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:OA,matcap:NA,envMap:sP,envMapMode:sP&&p.mapping,envMapPMREM:vA,envMapMaxLod:vA?qA.length-1:null,envMapSize:vA?qA[0].width:null,aoMap:cA,lightMap:nA,bumpMap:hA,normalMap:uA,displacementMap:HA,emissiveMap:mA,normalMapObjectSpace:uA&&E.normalMapType===w0,normalMapTangentSpace:uA&&E.normalMapType===Yr,packedNormalMap:uA&&E.normalMapType===Yr&&VQ(E.normalMap.format),metalnessMap:DP,roughnessMap:aP,anisotropy:gP,anisotropyMap:KA,clearcoat:W,clearcoatMap:x,clearcoatNormalMap:L,clearcoatRoughnessMap:q,diffuseRoughness:jP,diffuseRoughnessMap:eA,dispersion:vP,retroreflection:uP,iridescence:DA,iridescenceMap:AA,iridescenceThicknessMap:sA,sheen:yP,sheenColorMap:wA,sheenRoughnessMap:N,specularMap:$,specularColorMap:CA,specularIntensityMap:d,transmission:pA,transmissionMap:PA,thicknessMap:X,gradientMap:QA,opaque:E.transparent===!1&&E.blending===zt&&E.alphaToCoverage===!1,alphaMap:iA,alphaTest:gA,alphaHash:SA,combine:E.combine,mapUv:OA&&n(E.map.channel),aoMapUv:cA&&n(E.aoMap.channel),lightMapUv:nA&&n(E.lightMap.channel),bumpMapUv:hA&&n(E.bumpMap.channel),normalMapUv:uA&&n(E.normalMap.channel),displacementMapUv:HA&&n(E.displacementMap.channel),emissiveMapUv:mA&&n(E.emissiveMap.channel),metalnessMapUv:DP&&n(E.metalnessMap.channel),roughnessMapUv:aP&&n(E.roughnessMap.channel),anisotropyMapUv:KA&&n(E.anisotropyMap.channel),clearcoatMapUv:x&&n(E.clearcoatMap.channel),clearcoatNormalMapUv:L&&n(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&n(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:eA&&n(E.diffuseRoughnessMap.channel),iridescenceMapUv:AA&&n(E.iridescenceMap.channel),iridescenceThicknessMapUv:sA&&n(E.iridescenceThicknessMap.channel),sheenColorMapUv:wA&&n(E.sheenColorMap.channel),sheenRoughnessMapUv:N&&n(E.sheenRoughnessMap.channel),specularMapUv:$&&n(E.specularMap.channel),specularColorMapUv:CA&&n(E.specularColorMap.channel),specularIntensityMapUv:d&&n(E.specularIntensityMap.channel),transmissionMapUv:PA&&n(E.transmissionMap.channel),thicknessMapUv:X&&n(E.thicknessMap.channel),alphaMapUv:iA&&n(E.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(uA||gP),vertexNormals:!!U.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!U.attributes.uv&&(OA||iA),fog:!!m,useFog:E.fog===!0,fogExp2:!!m&&m.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||U.attributes.normal===void 0&&uA===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:zA,skinning:j.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:_,morphTextureStride:aA,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:S.filter(lA=>lA.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:E.dithering,shadowMapEnabled:e.shadowMap.enabled&&y.length>0,shadowMapType:e.shadowMap.type,toneMapping:rA,decodeVideoTexture:OA&&E.map.isVideoTexture===!0&&tP.getTransfer(E.map.colorSpace)===bP,decodeVideoTextureEmissive:mA&&E.emissiveMap.isVideoTexture===!0&&tP.getTransfer(E.emissiveMap.colorSpace)===bP,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===xP,flipSided:E.side===qP,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:eP&&E.extensions.clipCullDistance===!0&&P.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(eP&&E.extensions.multiDraw===!0||hP)&&P.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:P.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return PP.vertexUv1s=i.has(1),PP.vertexUv2s=i.has(2),PP.vertexUv3s=i.has(3),i.clear(),PP}function u(E){let T=[];if(E.shaderID?T.push(E.shaderID):(T.push(E.customVertexShaderID),T.push(E.customFragmentShaderID)),E.defines!==void 0)for(let y in E.defines)T.push(y),T.push(E.defines[y]);return E.isRawShaderMaterial===!1&&(C(T,E),g(T,E),T.push(e.outputColorSpace)),T.push(E.customProgramCacheKey),T.join()}function C(E,T){E.push(T.precision),E.push(T.outputColorSpace),E.push(T.envMapMode),E.push(T.envMapPMREM),E.push(T.envMapMaxLod),E.push(T.envMapSize),E.push(T.mapUv),E.push(T.alphaMapUv),E.push(T.lightMapUv),E.push(T.aoMapUv),E.push(T.bumpMapUv),E.push(T.normalMapUv),E.push(T.displacementMapUv),E.push(T.emissiveMapUv),E.push(T.metalnessMapUv),E.push(T.roughnessMapUv),E.push(T.anisotropyMapUv),E.push(T.clearcoatMapUv),E.push(T.clearcoatNormalMapUv),E.push(T.clearcoatRoughnessMapUv),E.push(T.diffuseRoughnessMapUv),E.push(T.iridescenceMapUv),E.push(T.iridescenceThicknessMapUv),E.push(T.sheenColorMapUv),E.push(T.sheenRoughnessMapUv),E.push(T.specularMapUv),E.push(T.specularColorMapUv),E.push(T.specularIntensityMapUv),E.push(T.transmissionMapUv),E.push(T.thicknessMapUv),E.push(T.combine),E.push(T.fogExp2),E.push(T.sizeAttenuation),E.push(T.morphTargetsCount),E.push(T.numSunLights),E.push(T.numDirLights),E.push(T.numPointLights),E.push(T.numSpotLights),E.push(T.numSpotLightMaps),E.push(T.numHemiLights),E.push(T.numRectAreaLights),E.push(T.numSunLightShadows),E.push(T.numDirLightShadows),E.push(T.numPointLightShadows),E.push(T.numSpotLightShadows),E.push(T.numSpotLightShadowsWithMaps),E.push(T.numLightProbes),E.push(T.numLightProbeGrids),E.push(T.shadowMapType),E.push(T.toneMapping),E.push(T.numClippingPlanes),E.push(T.numClipIntersection),E.push(T.depthPacking)}function g(E,T){s.disableAll(),T.instancing&&s.enable(0),T.instancingColor&&s.enable(1),T.instancingMorph&&s.enable(2),T.matcap&&s.enable(3),T.envMap&&s.enable(4),T.normalMapObjectSpace&&s.enable(5),T.normalMapTangentSpace&&s.enable(6),T.clearcoat&&s.enable(7),T.iridescence&&s.enable(8),T.alphaTest&&s.enable(9),T.vertexColors&&s.enable(10),T.vertexAlphas&&s.enable(11),T.vertexUv1s&&s.enable(12),T.vertexUv2s&&s.enable(13),T.vertexUv3s&&s.enable(14),T.vertexTangents&&s.enable(15),T.anisotropy&&s.enable(16),T.alphaHash&&s.enable(17),T.batching&&s.enable(18),T.dispersion&&s.enable(19),T.retroreflection&&s.enable(24),T.diffuseRoughness&&s.enable(25),T.batchingColor&&s.enable(20),T.gradientMap&&s.enable(21),T.packedNormalMap&&s.enable(22),T.vertexNormals&&s.enable(23),E.push(s.mask),s.disableAll(),T.fog&&s.enable(0),T.useFog&&s.enable(1),T.flatShading&&s.enable(2),T.logarithmicDepthBuffer&&s.enable(3),T.reversedDepthBuffer&&s.enable(4),T.skinning&&s.enable(5),T.morphTargets&&s.enable(6),T.morphNormals&&s.enable(7),T.morphColors&&s.enable(8),T.premultipliedAlpha&&s.enable(9),T.shadowMapEnabled&&s.enable(10),T.doubleSided&&s.enable(11),T.flipSided&&s.enable(12),T.useDepthPacking&&s.enable(13),T.dithering&&s.enable(14),T.transmission&&s.enable(15),T.sheen&&s.enable(16),T.opaque&&s.enable(17),T.pointsUvs&&s.enable(18),T.decodeVideoTexture&&s.enable(19),T.decodeVideoTextureEmissive&&s.enable(20),T.alphaToCoverage&&s.enable(21),T.numLightProbeGrids>0&&s.enable(22),T.hasPositionAttribute&&s.enable(23),E.push(s.mask)}function B(E){let T=w[E.type],y;if(T){let M=ov[T];y=x0.clone(M.uniforms)}else y=E.uniforms;return y}function b(E,T){let y=a.get(T);return y!==void 0?++y.usedTimes:(y=new KQ(e,T,E,t),o.push(y),a.set(T,y)),y}function z(E){if(--E.usedTimes===0){let T=o.indexOf(E);o[T]=o[o.length-1],o.pop(),a.delete(E.cacheKey),E.destroy()}}function l(E){D.remove(E)}function I(){D.dispose()}return{getParameters:Q,getProgramCacheKey:u,getUniforms:B,acquireProgram:b,releaseProgram:z,releaseShaderCache:l,programs:o,dispose:I}}function JQ(){let e=new WeakMap;function A(s){return e.has(s)}function P(s){let D=e.get(s);return D===void 0&&(D={},e.set(s,D)),D}function v(s){e.delete(s)}function t(s,D,i){e.get(s)[D]=i}function r(){e=new WeakMap}return{has:A,get:P,remove:v,update:t,dispose:r}}function NQ(e,A){return e.groupOrder!==A.groupOrder?e.groupOrder-A.groupOrder:e.renderOrder!==A.renderOrder?e.renderOrder-A.renderOrder:e.material.id!==A.material.id?e.material.id-A.material.id:e.materialVariant!==A.materialVariant?e.materialVariant-A.materialVariant:e.z!==A.z?e.z-A.z:e.id-A.id}function J0(e,A){return e.groupOrder!==A.groupOrder?e.groupOrder-A.groupOrder:e.renderOrder!==A.renderOrder?e.renderOrder-A.renderOrder:e.z!==A.z?A.z-e.z:e.id-A.id}function N0(){let e=[],A=0,P=[],v=[],t=[];function r(){A=0,P.length=0,v.length=0,t.length=0}function s(w){let n=0;return w.isInstancedMesh&&(n+=2),w.isSkinnedMesh&&(n+=1),n}function D(w,n,Q,u,C,g){let B=e[A];return B===void 0?(B={id:w.id,object:w,geometry:n,material:Q,materialVariant:s(w),groupOrder:u,renderOrder:w.renderOrder,z:C,group:g},e[A]=B):(B.id=w.id,B.object=w,B.geometry=n,B.material=Q,B.materialVariant=s(w),B.groupOrder=u,B.renderOrder=w.renderOrder,B.z=C,B.group=g),A++,B}function i(w,n,Q,u,C,g,B){B.reversedDepth===!0&&(C=-C);let b=D(w,n,Q,u,C,g);Q.transmission>0?v.push(b):Q.transparent===!0?t.push(b):P.push(b)}function o(w,n,Q,u,C,g){let B=D(w,n,Q,u,C,g);Q.transmission>0?v.unshift(B):Q.transparent===!0?t.unshift(B):P.unshift(B)}function a(w,n){P.length>1&&P.sort(w||NQ),v.length>1&&v.sort(n||J0),t.length>1&&t.sort(n||J0)}function c(){for(let w=A,n=e.length;w<n;w++){let Q=e[w];if(Q.id===null)break;Q.id=null,Q.object=null,Q.geometry=null,Q.material=null,Q.group=null}}return{opaque:P,transmissive:v,transparent:t,init:r,push:i,unshift:o,finish:c,sort:a}}function XQ(){let e=new WeakMap;function A(v,t){let r=e.get(v),s;return r===void 0?(s=new N0,e.set(v,[s])):t>=r.length?(s=new N0,r.push(s)):s=r[t],s}function P(){e=new WeakMap}return{get:A,dispose:P}}function _Q(){let e={};return{get:function(A){if(e[A.id]!==void 0)return e[A.id];let P;switch(A.type){case"SunLight":case"DirectionalLight":P={direction:new k,color:new YA};break;case"SpotLight":P={position:new k,direction:new k,color:new YA,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":P={position:new k,color:new YA,distance:0,decay:0};break;case"HemisphereLight":P={direction:new k,skyColor:new YA,groundColor:new YA};break;case"RectAreaLight":P={color:new YA,position:new k,halfWidth:new k,halfHeight:new k};break}return e[A.id]=P,P}}}function $Q(){let e={};return{get:function(A){if(e[A.id]!==void 0)return e[A.id];let P;switch(A.type){case"SunLight":case"DirectionalLight":P={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oA};break;case"SpotLight":P={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oA};break;case"PointLight":P={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oA,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[A.id]=P,P}}}var AB=0;function PB(e,A){return(A.castShadow?2:0)-(e.castShadow?2:0)+(A.map?1:0)-(e.map?1:0)}function vB(e){let A=new _Q,P=$Q(),v={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)v.probe.push(new k);let t=new k,r=new VA,s=new VA;function D(o){let a=0,c=0,w=0;for(let S=0;S<9;S++)v.probe[S].set(0,0,0);let n=0,Q=0,u=0,C=0,g=0,B=0,b=0,z=0,l=0,I=0,E=0,T=0,y=0,M=0;o.sort(PB);for(let S=0,m=o.length;S<m;S++){let U=o[S],Y=U.color,F=U.intensity,p=U.distance,V=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Pe?V=U.shadow.map.texture:V=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)a+=Y.r*F,c+=Y.g*F,w+=Y.b*F;else if(U.isLightProbe){for(let O=0;O<9;O++)v.probe[O].addScaledVector(U.sh.coefficients[O],F);M++}else if(U.isSunLight){let O=A.get(U);if(O.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let J=U.shadow,_=P.get(U);_.shadowIntensity=J.intensity,_.shadowBias=J.bias,_.shadowNormalBias=J.normalBias,_.shadowRadius=J.radius,_.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),v.sunShadow[Q]=_,v.sunShadowMap[Q]=V;let aA=J.getViewportCount();for(let MA=0;MA<aA;MA++)v.sunShadowMatrix[u+MA]=J.getMatrix(MA),v.sunShadowCascade[u+MA]=J._cascadeData[MA];u+=aA,Q++}v.sun[n]=O,n++}else if(U.isDirectionalLight){let O=A.get(U);if(O.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let J=U.shadow,_=P.get(U);_.shadowIntensity=J.intensity,_.shadowBias=J.bias,_.shadowNormalBias=J.normalBias,_.shadowRadius=J.radius,_.shadowMapSize=J.mapSize,v.directionalShadow[C]=_,v.directionalShadowMap[C]=V,v.directionalShadowMatrix[C]=U.shadow.matrix,l++}v.directional[C]=O,C++}else if(U.isSpotLight){let O=A.get(U);O.position.setFromMatrixPosition(U.matrixWorld),O.color.copy(Y).multiplyScalar(F),O.distance=p,O.coneCos=Math.cos(U.angle),O.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),O.decay=U.decay,v.spot[B]=O;let J=U.shadow;if(U.map&&(v.spotLightMap[T]=U.map,T++,J.updateMatrices(U),U.castShadow&&y++),v.spotLightMatrix[B]=J.matrix,U.castShadow){let _=P.get(U);_.shadowIntensity=J.intensity,_.shadowBias=J.bias,_.shadowNormalBias=J.normalBias,_.shadowRadius=J.radius,_.shadowMapSize=J.mapSize,v.spotShadow[B]=_,v.spotShadowMap[B]=V,E++}B++}else if(U.isRectAreaLight){let O=A.get(U);O.color.copy(Y).multiplyScalar(F),O.halfWidth.set(U.width*.5,0,0),O.halfHeight.set(0,U.height*.5,0),v.rectArea[b]=O,b++}else if(U.isPointLight){let O=A.get(U);if(O.color.copy(U.color).multiplyScalar(U.intensity),O.distance=U.distance,O.decay=U.decay,U.castShadow){let J=U.shadow,_=P.get(U);_.shadowIntensity=J.intensity,_.shadowBias=J.bias,_.shadowNormalBias=J.normalBias,_.shadowRadius=J.radius,_.shadowMapSize=J.mapSize,_.shadowCameraNear=J.camera.near,_.shadowCameraFar=J.camera.far,v.pointShadow[g]=_,v.pointShadowMap[g]=V,v.pointShadowMatrix[g]=U.shadow.matrix,I++}v.point[g]=O,g++}else if(U.isHemisphereLight){let O=A.get(U);O.skyColor.copy(U.color).multiplyScalar(F),O.groundColor.copy(U.groundColor).multiplyScalar(F),v.hemi[z]=O,z++}}b>0&&(e.has("OES_texture_float_linear")===!0?(v.rectAreaLTC1=LA.LTC_FLOAT_1,v.rectAreaLTC2=LA.LTC_FLOAT_2):(v.rectAreaLTC1=LA.LTC_HALF_1,v.rectAreaLTC2=LA.LTC_HALF_2)),v.ambient[0]=a,v.ambient[1]=c,v.ambient[2]=w;let j=v.hash;(j.sunLength!==n||j.directionalLength!==C||j.pointLength!==g||j.spotLength!==B||j.rectAreaLength!==b||j.hemiLength!==z||j.numSunShadows!==Q||j.numDirectionalShadows!==l||j.numPointShadows!==I||j.numSpotShadows!==E||j.numSpotMaps!==T||j.numLightProbes!==M)&&(v.sun.length=n,v.directional.length=C,v.spot.length=B,v.rectArea.length=b,v.point.length=g,v.hemi.length=z,v.sunShadow.length=Q,v.sunShadowMap.length=Q,v.sunShadowMatrix.length=u,v.sunShadowCascade.length=u,v.directionalShadow.length=l,v.directionalShadowMap.length=l,v.directionalShadowMatrix.length=l,v.pointShadow.length=I,v.pointShadowMap.length=I,v.pointShadowMatrix.length=I,v.spotShadow.length=E,v.spotShadowMap.length=E,v.spotLightMatrix.length=E+T-y,v.spotLightMap.length=T,v.numSpotLightShadowsWithMaps=y,v.numLightProbes=M,j.sunLength=n,j.directionalLength=C,j.pointLength=g,j.spotLength=B,j.rectAreaLength=b,j.hemiLength=z,j.numSunShadows=Q,j.numDirectionalShadows=l,j.numPointShadows=I,j.numSpotShadows=E,j.numSpotMaps=T,j.numLightProbes=M,v.version=AB++)}function i(o,a){let c=0,w=0,n=0,Q=0,u=0,C=0,g=a.matrixWorldInverse;for(let B=0,b=o.length;B<b;B++){let z=o[B];if(z.isSunLight){let l=v.sun[c];l.direction.setFromMatrixPosition(z.matrixWorld),l.direction.transformDirection(g),c++}else if(z.isDirectionalLight){let l=v.directional[w];l.direction.setFromMatrixPosition(z.matrixWorld),t.setFromMatrixPosition(z.target.matrixWorld),l.direction.sub(t),l.direction.transformDirection(g),w++}else if(z.isSpotLight){let l=v.spot[Q];l.position.setFromMatrixPosition(z.matrixWorld),l.position.applyMatrix4(g),l.direction.setFromMatrixPosition(z.matrixWorld),t.setFromMatrixPosition(z.target.matrixWorld),l.direction.sub(t),l.direction.transformDirection(g),Q++}else if(z.isRectAreaLight){let l=v.rectArea[u];l.position.setFromMatrixPosition(z.matrixWorld),l.position.applyMatrix4(g),s.identity(),r.copy(z.matrixWorld),r.premultiply(g),s.extractRotation(r),l.halfWidth.set(z.width*.5,0,0),l.halfHeight.set(0,z.height*.5,0),l.halfWidth.applyMatrix4(s),l.halfHeight.applyMatrix4(s),u++}else if(z.isPointLight){let l=v.point[n];l.position.setFromMatrixPosition(z.matrixWorld),l.position.applyMatrix4(g),n++}else if(z.isHemisphereLight){let l=v.hemi[C];l.direction.setFromMatrixPosition(z.matrixWorld),l.direction.transformDirection(g),C++}}}return{setup:D,setupView:i,state:v}}function X0(e){let A=new vB(e),P=[],v=[],t=[];function r(c){a.camera=c,P.length=0,v.length=0,t.length=0}function s(c){c.isLightProbeGrid?t.push(c):P.push(c)}function D(c){v.push(c)}function i(){A.setup(P),t.sort((c,w)=>c.priority-w.priority||c.id-w.id)}function o(c){A.setupView(P,c)}let a={lightsArray:P,shadowsArray:v,lightProbeGridArray:t,camera:null,lights:A,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:a,setupLights:i,setupLightsView:o,pushLight:s,pushShadow:D}}function eB(e){let A=new WeakMap;function P(t,r=0){let s=A.get(t),D;return s===void 0?(D=new X0(e),A.set(t,[D])):r>=s.length?(D=new X0(e),s.push(D)):D=s[r],D}function v(){A=new WeakMap}return{get:P,dispose:v}}var tB=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rB=`uniform sampler2D shadow_pass;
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
}`,sB=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],DB=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],_0=new VA,mr=new k,pi=new k;function iB(e,A,P){let v=new Hv,t=new oA,r=new oA,s=new LP,D=new O8,i=new q8,o={},a=P.maxTextureSize,c={[H9]:qP,[qP]:H9,[xP]:xP},w=new T9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oA},radius:{value:4}},vertexShader:tB,fragmentShader:rB}),n=w.clone();n.defines.HORIZONTAL_PASS=1;let Q=new EP;Q.setAttribute("position",new SP(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let u=new e9(Q,w),C=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Me;let g=this.type;this.render=function(I,E,T){if(C.enabled===!1||C.autoUpdate===!1&&C.needsUpdate===!1||I.length===0)return;this.type===qa&&(GA("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Me);let y=e.getRenderTarget(),M=e.getActiveCubeFace(),j=e.getActiveMipmapLevel(),S=e.state;S.setBlending(Ue),S.buffers.depth.getReversed()===!0?S.buffers.color.setClear(0,0,0,0):S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let m=g!==this.type;m&&E.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(Y=>Y.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,Y=I.length;U<Y;U++){let F=I[U],p=F.shadow;if(p===void 0){GA("WebGLShadowMap:",F,"has no shadow.");continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;t.copy(p.mapSize);let V=p.getFrameExtents();t.multiply(V),r.copy(p.mapSize),(t.x>a||t.y>a)&&(t.x>a&&(r.x=Math.floor(a/V.x),t.x=r.x*V.x,p.mapSize.x=r.x),t.y>a&&(r.y=Math.floor(a/V.y),t.y=r.y*V.y,p.mapSize.y=r.y));let O=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=O,p.map===null||m===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===Bt){if(F.isPointLight){GA("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}p.map=new x9(t.x,t.y,{format:Pe,type:N9,minFilter:kP,magFilter:kP,generateMipmaps:!1}),p.map.texture.name=F.name+".shadowMap",p.map.depthTexture=new Iv(t.x,t.y,Y9),p.map.depthTexture.name=F.name+".shadowMapDepth",p.map.depthTexture.format=Tv,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=GP,p.map.depthTexture.magFilter=GP}else F.isPointLight?(p.map=new pr(t.x),p.map.depthTexture=new sr(t.x,J9)):(p.map=new x9(t.x,t.y),p.map.depthTexture=new Iv(t.x,t.y,J9)),p.map.depthTexture.name=F.name+".shadowMap",p.map.depthTexture.format=Tv,this.type===Me?(p.map.depthTexture.compareFunction=O?Ti:Ei,p.map.depthTexture.minFilter=kP,p.map.depthTexture.magFilter=kP):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=GP,p.map.depthTexture.magFilter=GP);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==t.x||p.map.height!==t.y)&&p.map.setSize(t.x,t.y);let J=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();F.isPointLight!==!0&&p.updateMatrices(F,T);let _=(p.camera.layers.mask&4294967294)!==0?p.camera.layers:T.layers;for(let aA=0;aA<J;aA++){let MA=p.getCamera(aA);if(F.isPointLight){let Z=p.camera,BA=p.matrix,UA=F.distance||Z.far;UA!==Z.far&&(Z.far=UA,Z.updateProjectionMatrix()),mr.setFromMatrixPosition(F.matrixWorld),Z.position.copy(mr),pi.copy(Z.position),pi.add(sB[aA]),Z.up.copy(DB[aA]),Z.lookAt(pi),Z.updateMatrixWorld(),BA.makeTranslation(-mr.x,-mr.y,-mr.z),_0.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),p._frustum.setFromProjectionMatrix(_0,Z.coordinateSystem,Z.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,aA),e.clear();else{aA===0&&(e.setRenderTarget(p.map),e.clear());let Z=p.getViewport(aA);s.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),S.viewport(s)}v=p.getFrustum(aA),z(E,T,MA,F,_,this.type)}p.isPointLightShadow!==!0&&this.type===Bt&&B(p,T),p.needsUpdate=!1}g=this.type,C.needsUpdate=!1,e.setRenderTarget(y,M,j)};function B(I,E){let T=A.update(u);w.defines.VSM_SAMPLES!==I.blurSamples&&(w.defines.VSM_SAMPLES=I.blurSamples,n.defines.VSM_SAMPLES=I.blurSamples,w.needsUpdate=!0,n.needsUpdate=!0),I.mapPass===null?I.mapPass=new x9(t.x,t.y,{format:Pe,type:N9}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),w.uniforms.shadow_pass.value=I.map.depthTexture,w.uniforms.resolution.value.set(I.map.width,I.map.height),w.uniforms.radius.value=I.radius,e.setRenderTarget(I.mapPass),e.clear(),e.renderBufferDirect(E,null,T,w,u,null),n.uniforms.shadow_pass.value=I.mapPass.texture,n.uniforms.resolution.value.set(I.map.width,I.map.height),n.uniforms.radius.value=I.radius,e.setRenderTarget(I.map),e.clear(),e.renderBufferDirect(E,null,T,n,u,null)}function b(I,E,T,y){let M=null,j=T.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(j!==void 0)M=j;else if(M=T.isPointLight===!0?i:D,e.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let S=M.uuid,m=E.uuid,U=o[S];U===void 0&&(U={},o[S]=U);let Y=U[m];Y===void 0&&(Y=M.clone(),U[m]=Y,E.addEventListener("dispose",l)),M=Y}if(M.visible=E.visible,M.wireframe=E.wireframe,y===Bt?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:c[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let S=e.properties.get(M);S.light=T}return M}function z(I,E,T,y,M,j){if(I.visible===!1)return;if(I.layers.test(M)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&j===Bt)&&(!I.frustumCulled||I.intersectsFrustum(v))){I.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,I.matrixWorld);let U=A.update(I),Y=I.material;if(Array.isArray(Y)){let F=U.groups;for(let p=0,V=F.length;p<V;p++){let O=F[p],J=Y[O.materialIndex];if(J&&J.visible){let _=b(I,J,y,j);I.onBeforeShadow(e,I,E,T,U,_,O),e.renderBufferDirect(T,null,U,_,I,O),I.onAfterShadow(e,I,E,T,U,_,O)}}}else if(Y.visible){let F=b(I,Y,y,j);I.onBeforeShadow(e,I,E,T,U,F,null),e.renderBufferDirect(T,null,U,F,I,null),I.onAfterShadow(e,I,E,T,U,F,null)}}let m=I.children;for(let U=0,Y=m.length;U<Y;U++)z(m[U],E,T,y,M,j)}function l(I){I.target.removeEventListener("dispose",l);for(let T in o){let y=o[T],M=I.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}function oB(e,A){function P(){let d=!1,PA=new LP,X=null,QA=new LP(0,0,0,0);return{setMask:function(iA){X!==iA&&!d&&(e.colorMask(iA,iA,iA,iA),X=iA)},setLocked:function(iA){d=iA},setClear:function(iA,gA,SA,eP,rA){rA===!0&&(iA*=eP,gA*=eP,SA*=eP),PA.set(iA,gA,SA,eP),QA.equals(PA)===!1&&(e.clearColor(iA,gA,SA,eP),QA.copy(PA))},reset:function(){d=!1,X=null,QA.set(-1,0,0,0)}}}function v(){let d=!1,PA=!1,X=null,QA=null,iA=null;return{setReversed:function(gA){if(PA!==gA){let SA=A.get("EXT_clip_control");gA?SA.clipControlEXT(SA.LOWER_LEFT_EXT,SA.ZERO_TO_ONE_EXT):SA.clipControlEXT(SA.LOWER_LEFT_EXT,SA.NEGATIVE_ONE_TO_ONE_EXT),PA=gA;let eP=iA;iA=null,this.setClear(eP)}},getReversed:function(){return PA},setTest:function(gA){gA?zA(e.DEPTH_TEST):WA(e.DEPTH_TEST)},setMask:function(gA){X!==gA&&!d&&(e.depthMask(gA),X=gA)},setFunc:function(gA){if(PA&&(gA=l0[gA]),QA!==gA){switch(gA){case T8:e.depthFunc(e.NEVER);break;case l8:e.depthFunc(e.ALWAYS);break;case L8:e.depthFunc(e.LESS);break;case Pt:e.depthFunc(e.LEQUAL);break;case I8:e.depthFunc(e.EQUAL);break;case h8:e.depthFunc(e.GEQUAL);break;case M8:e.depthFunc(e.GREATER);break;case U8:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}QA=gA}},setLocked:function(gA){d=gA},setClear:function(gA){iA!==gA&&(iA=gA,PA&&(gA=1-gA),e.clearDepth(gA))},reset:function(){d=!1,X=null,QA=null,iA=null,PA=!1}}}function t(){let d=!1,PA=null,X=null,QA=null,iA=null,gA=null,SA=null,eP=null,rA=null;return{setTest:function(qA){d||(qA?zA(e.STENCIL_TEST):WA(e.STENCIL_TEST))},setMask:function(qA){PA!==qA&&!d&&(e.stencilMask(qA),PA=qA)},setFunc:function(qA,PP,lA){(X!==qA||QA!==PP||iA!==lA)&&(e.stencilFunc(qA,PP,lA),X=qA,QA=PP,iA=lA)},setOp:function(qA,PP,lA){(gA!==qA||SA!==PP||eP!==lA)&&(e.stencilOp(qA,PP,lA),gA=qA,SA=PP,eP=lA)},setLocked:function(qA){d=qA},setClear:function(qA){rA!==qA&&(e.clearStencil(qA),rA=qA)},reset:function(){d=!1,PA=null,X=null,QA=null,iA=null,gA=null,SA=null,eP=null,rA=null}}}let r=new P,s=new v,D=new t,i={},o=new WeakMap,a={},c={},w={},n=new WeakMap,Q=[],u=null,C=!1,g=null,B=null,b=null,z=null,l=null,I=null,E=null,T=new YA(0,0,0),y=0,M=!1,j=null,S=null,m=null,U=null,Y=null,F=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),p=!1,V=0,O=e.getParameter(e.VERSION);O.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(O)[1]),p=V>=1):O.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),p=V>=2);let J=null,_={},aA=e.getParameter(e.SCISSOR_BOX),MA=e.getParameter(e.VIEWPORT),Z=new LP().fromArray(aA),BA=new LP().fromArray(MA);function UA(d,PA,X,QA){let iA=new Uint8Array(4),gA=e.createTexture();e.bindTexture(d,gA),e.texParameteri(d,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(d,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let SA=0;SA<X;SA++)d===e.TEXTURE_3D||d===e.TEXTURE_2D_ARRAY?e.texImage3D(PA,0,e.RGBA,1,1,QA,0,e.RGBA,e.UNSIGNED_BYTE,iA):e.texImage2D(PA+SA,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,iA);return gA}let FA={};FA[e.TEXTURE_2D]=UA(e.TEXTURE_2D,e.TEXTURE_2D,1),FA[e.TEXTURE_CUBE_MAP]=UA(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),FA[e.TEXTURE_2D_ARRAY]=UA(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),FA[e.TEXTURE_3D]=UA(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),D.setClear(0),zA(e.DEPTH_TEST),s.setFunc(Pt),hA(!1),uA(vi),zA(e.CULL_FACE),cA(Ue);function zA(d){a[d]!==!0&&(e.enable(d),a[d]=!0)}function WA(d){a[d]!==!1&&(e.disable(d),a[d]=!1)}function hP(d,PA){return w[d]!==PA?(e.bindFramebuffer(d,PA),w[d]=PA,d===e.DRAW_FRAMEBUFFER&&(w[e.FRAMEBUFFER]=PA),d===e.FRAMEBUFFER&&(w[e.DRAW_FRAMEBUFFER]=PA),!0):!1}function OA(d,PA){let X=Q,QA=!1;if(d){X=n.get(PA),X===void 0&&(X=[],n.set(PA,X));let iA=d.textures;if(X.length!==iA.length||X[0]!==e.COLOR_ATTACHMENT0){for(let gA=0,SA=iA.length;gA<SA;gA++)X[gA]=e.COLOR_ATTACHMENT0+gA;X.length=iA.length,QA=!0}}else X[0]!==e.BACK&&(X[0]=e.BACK,QA=!0);QA&&e.drawBuffers(X)}function NA(d){return u!==d?(e.useProgram(d),u=d,!0):!1}let sP={[ye]:e.FUNC_ADD,[Ka]:e.FUNC_SUBTRACT,[Za]:e.FUNC_REVERSE_SUBTRACT};sP[Va]=e.MIN,sP[Ha]=e.MAX;let vA={[Ja]:e.ZERO,[Na]:e.ONE,[Xa]:e.SRC_COLOR,[ri]:e.SRC_ALPHA,[e0]:e.SRC_ALPHA_SATURATE,[P0]:e.DST_COLOR,[$a]:e.DST_ALPHA,[_a]:e.ONE_MINUS_SRC_COLOR,[si]:e.ONE_MINUS_SRC_ALPHA,[v0]:e.ONE_MINUS_DST_COLOR,[A0]:e.ONE_MINUS_DST_ALPHA,[t0]:e.CONSTANT_COLOR,[r0]:e.ONE_MINUS_CONSTANT_COLOR,[s0]:e.CONSTANT_ALPHA,[D0]:e.ONE_MINUS_CONSTANT_ALPHA};function cA(d,PA,X,QA,iA,gA,SA,eP,rA,qA){if(d===Ue){C===!0&&(WA(e.BLEND),C=!1);return}if(C===!1&&(zA(e.BLEND),C=!0),d!==Ra){if(d!==g||qA!==M){if((B!==ye||l!==ye)&&(e.blendEquation(e.FUNC_ADD),B=ye,l=ye),qA)switch(d){case zt:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case xe:e.blendFunc(e.ONE,e.ONE);break;case ei:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ti:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ZA("WebGLState: Invalid blending: ",d);break}else switch(d){case zt:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case xe:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ei:ZA("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ti:ZA("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ZA("WebGLState: Invalid blending: ",d);break}b=null,z=null,I=null,E=null,T.set(0,0,0),y=0,g=d,M=qA}return}iA=iA||PA,gA=gA||X,SA=SA||QA,(PA!==B||iA!==l)&&(e.blendEquationSeparate(sP[PA],sP[iA]),B=PA,l=iA),(X!==b||QA!==z||gA!==I||SA!==E)&&(e.blendFuncSeparate(vA[X],vA[QA],vA[gA],vA[SA]),b=X,z=QA,I=gA,E=SA),(eP.equals(T)===!1||rA!==y)&&(e.blendColor(eP.r,eP.g,eP.b,rA),T.copy(eP),y=rA),g=d,M=!1}function nA(d,PA){d.side===xP?WA(e.CULL_FACE):zA(e.CULL_FACE);let X=d.side===qP;PA&&(X=!X),hA(X),d.blending===zt&&d.transparent===!1?cA(Ue):cA(d.blending,d.blendEquation,d.blendSrc,d.blendDst,d.blendEquationAlpha,d.blendSrcAlpha,d.blendDstAlpha,d.blendColor,d.blendAlpha,d.premultipliedAlpha),s.setFunc(d.depthFunc),s.setTest(d.depthTest),s.setMask(d.depthWrite),r.setMask(d.colorWrite);let QA=d.stencilWrite;D.setTest(QA),QA&&(D.setMask(d.stencilWriteMask),D.setFunc(d.stencilFunc,d.stencilRef,d.stencilFuncMask),D.setOp(d.stencilFail,d.stencilZFail,d.stencilZPass)),mA(d.polygonOffset,d.polygonOffsetFactor,d.polygonOffsetUnits),d.alphaToCoverage===!0?zA(e.SAMPLE_ALPHA_TO_COVERAGE):WA(e.SAMPLE_ALPHA_TO_COVERAGE)}function hA(d){j!==d&&(d?e.frontFace(e.CW):e.frontFace(e.CCW),j=d)}function uA(d){d!==Fa?(zA(e.CULL_FACE),d!==S&&(d===vi?e.cullFace(e.BACK):d===Oa?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):WA(e.CULL_FACE),S=d}function HA(d){d!==m&&(p&&e.lineWidth(d),m=d)}function mA(d,PA,X){d?(zA(e.POLYGON_OFFSET_FILL),(U!==PA||Y!==X)&&(U=PA,Y=X,s.getReversed()&&(PA=-PA,X=-X),e.polygonOffset(PA,X))):WA(e.POLYGON_OFFSET_FILL)}function DP(d){d?zA(e.SCISSOR_TEST):WA(e.SCISSOR_TEST)}function aP(d){d===void 0&&(d=e.TEXTURE0+F-1),J!==d&&(e.activeTexture(d),J=d)}function gP(d,PA,X){X===void 0&&(J===null?X=e.TEXTURE0+F-1:X=J);let QA=_[X];QA===void 0&&(QA={type:void 0,texture:void 0},_[X]=QA),(QA.type!==d||QA.texture!==PA)&&(J!==X&&(e.activeTexture(X),J=X),e.bindTexture(d,PA||FA[d]),QA.type=d,QA.texture=PA)}function W(){let d=_[J];d!==void 0&&d.type!==void 0&&(e.bindTexture(d.type,null),d.type=void 0,d.texture=void 0)}function jP(){try{e.compressedTexImage2D(...arguments)}catch(d){ZA("WebGLState:",d)}}function vP(){try{e.compressedTexImage3D(...arguments)}catch(d){ZA("WebGLState:",d)}}function uP(){try{e.texSubImage2D(...arguments)}catch(d){ZA("WebGLState:",d)}}function DA(){try{e.texSubImage3D(...arguments)}catch(d){ZA("WebGLState:",d)}}function yP(){try{e.compressedTexSubImage2D(...arguments)}catch(d){ZA("WebGLState:",d)}}function pA(){try{e.compressedTexSubImage3D(...arguments)}catch(d){ZA("WebGLState:",d)}}function KA(){try{e.texStorage2D(...arguments)}catch(d){ZA("WebGLState:",d)}}function x(){try{e.texStorage3D(...arguments)}catch(d){ZA("WebGLState:",d)}}function L(){try{e.texImage2D(...arguments)}catch(d){ZA("WebGLState:",d)}}function q(){try{e.texImage3D(...arguments)}catch(d){ZA("WebGLState:",d)}}function eA(d){return c[d]!==void 0?c[d]:e.getParameter(d)}function AA(d,PA){c[d]!==PA&&(e.pixelStorei(d,PA),c[d]=PA)}function sA(d){Z.equals(d)===!1&&(e.scissor(d.x,d.y,d.z,d.w),Z.copy(d))}function wA(d){BA.equals(d)===!1&&(e.viewport(d.x,d.y,d.z,d.w),BA.copy(d))}function N(d,PA){let X=o.get(PA);X===void 0&&(X=new WeakMap,o.set(PA,X));let QA=X.get(d);QA===void 0&&(QA=e.getUniformBlockIndex(PA,d.name),e.uniformBlockBinding(PA,QA,QA),X.set(d,QA))}function $(d,PA,X){let iA=o.get(PA).get(d);i[iA]!==X&&(e.bindBufferBase(e.UNIFORM_BUFFER,iA,X),i[iA]=X)}function CA(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),a={},c={},J=null,_={},w={},i={},n=new WeakMap,Q=[],u=null,C=!1,g=null,B=null,b=null,z=null,l=null,I=null,E=null,T=new YA(0,0,0),y=0,M=!1,j=null,S=null,m=null,U=null,Y=null,Z.set(0,0,e.canvas.width,e.canvas.height),BA.set(0,0,e.canvas.width,e.canvas.height),r.reset(),s.reset(),D.reset()}return{buffers:{color:r,depth:s,stencil:D},enable:zA,disable:WA,bindFramebuffer:hP,drawBuffers:OA,useProgram:NA,setBlending:cA,setMaterial:nA,setFlipSided:hA,setCullFace:uA,setLineWidth:HA,setPolygonOffset:mA,setScissorTest:DP,activeTexture:aP,bindTexture:gP,unbindTexture:W,compressedTexImage2D:jP,compressedTexImage3D:vP,texImage2D:L,texImage3D:q,pixelStorei:AA,getParameter:eA,updateUBOMapping:N,uniformBlockBinding:$,texStorage2D:KA,texStorage3D:x,texSubImage2D:uP,texSubImage3D:DA,compressedTexSubImage2D:yP,compressedTexSubImage3D:pA,scissor:sA,viewport:wA,reset:CA}}function aB(e,A,P,v,t,r,s){let D=A.has("WEBGL_multisampled_render_to_texture")?A.get("WEBGL_multisampled_render_to_texture"):null,i=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new oA,a=new WeakMap,c=new Set,w,n=new WeakMap,Q=new Set,u=new FinalizationRegistry(x=>Q.delete(x)),C=!1;try{C=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(x,L){return C?new OffscreenCanvas(x,L):tt("canvas")}function B(x,L,q){let eA=1,AA=KA(x);if((AA.width>q||AA.height>q)&&(eA=q/Math.max(AA.width,AA.height)),eA<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){let sA=Math.floor(eA*AA.width),wA=Math.floor(eA*AA.height);w===void 0&&(w=g(sA,wA));let N=L?g(sA,wA):w;return N.width=sA,N.height=wA,N.getContext("2d").drawImage(x,0,0,sA,wA),GA("WebGLRenderer: Texture has been resized from ("+AA.width+"x"+AA.height+") to ("+sA+"x"+wA+")."),N}else return"data"in x&&GA("WebGLRenderer: Image in DataTexture is too big ("+AA.width+"x"+AA.height+")."),x;return x}function b(x){return x.generateMipmaps}function z(x){e.generateMipmap(x)}function l(x){return x.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?e.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function I(x,L,q,eA,AA,sA=!1){if(x!==null){if(e[x]!==void 0)return e[x];GA("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let wA;eA&&(wA=A.get("EXT_texture_norm16"),wA||GA("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let N=L;if(L===e.RED&&(q===e.FLOAT&&(N=e.R32F),q===e.HALF_FLOAT&&(N=e.R16F),q===e.UNSIGNED_BYTE&&(N=e.R8),q===e.UNSIGNED_SHORT&&wA&&(N=wA.R16_EXT),q===e.SHORT&&wA&&(N=wA.R16_SNORM_EXT)),L===e.RED_INTEGER&&(q===e.UNSIGNED_BYTE&&(N=e.R8UI),q===e.UNSIGNED_SHORT&&(N=e.R16UI),q===e.UNSIGNED_INT&&(N=e.R32UI),q===e.BYTE&&(N=e.R8I),q===e.SHORT&&(N=e.R16I),q===e.INT&&(N=e.R32I)),L===e.RG&&(q===e.FLOAT&&(N=e.RG32F),q===e.HALF_FLOAT&&(N=e.RG16F),q===e.UNSIGNED_BYTE&&(N=e.RG8),q===e.UNSIGNED_SHORT&&wA&&(N=wA.RG16_EXT),q===e.SHORT&&wA&&(N=wA.RG16_SNORM_EXT)),L===e.RG_INTEGER&&(q===e.UNSIGNED_BYTE&&(N=e.RG8UI),q===e.UNSIGNED_SHORT&&(N=e.RG16UI),q===e.UNSIGNED_INT&&(N=e.RG32UI),q===e.BYTE&&(N=e.RG8I),q===e.SHORT&&(N=e.RG16I),q===e.INT&&(N=e.RG32I)),L===e.RGB_INTEGER&&(q===e.UNSIGNED_BYTE&&(N=e.RGB8UI),q===e.UNSIGNED_SHORT&&(N=e.RGB16UI),q===e.UNSIGNED_INT&&(N=e.RGB32UI),q===e.BYTE&&(N=e.RGB8I),q===e.SHORT&&(N=e.RGB16I),q===e.INT&&(N=e.RGB32I)),L===e.RGBA_INTEGER&&(q===e.UNSIGNED_BYTE&&(N=e.RGBA8UI),q===e.UNSIGNED_SHORT&&(N=e.RGBA16UI),q===e.UNSIGNED_INT&&(N=e.RGBA32UI),q===e.BYTE&&(N=e.RGBA8I),q===e.SHORT&&(N=e.RGBA16I),q===e.INT&&(N=e.RGBA32I)),L===e.RGB&&(q===e.UNSIGNED_SHORT&&wA&&(N=wA.RGB16_EXT),q===e.SHORT&&wA&&(N=wA.RGB16_SNORM_EXT),q===e.UNSIGNED_INT_5_9_9_9_REV&&(N=e.RGB9_E5),q===e.UNSIGNED_INT_10F_11F_11F_REV&&(N=e.R11F_G11F_B10F)),L===e.RGBA){let $=sA?Nt:tP.getTransfer(AA);q===e.FLOAT&&(N=e.RGBA32F),q===e.HALF_FLOAT&&(N=e.RGBA16F),q===e.UNSIGNED_BYTE&&(N=$===bP?e.SRGB8_ALPHA8:e.RGBA8),q===e.UNSIGNED_SHORT&&wA&&(N=wA.RGBA16_EXT),q===e.SHORT&&wA&&(N=wA.RGBA16_SNORM_EXT),q===e.UNSIGNED_SHORT_4_4_4_4&&(N=e.RGBA4),q===e.UNSIGNED_SHORT_5_5_5_1&&(N=e.RGB5_A1)}return(N===e.R16F||N===e.R32F||N===e.RG16F||N===e.RG32F||N===e.RGBA16F||N===e.RGBA32F)&&A.get("EXT_color_buffer_float"),N}function E(x,L){let q;return x?L===null||L===J9||L===me?q=e.DEPTH24_STENCIL8:L===Y9?q=e.DEPTH32F_STENCIL8:L===Et&&(q=e.DEPTH24_STENCIL8,GA("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===J9||L===me?q=e.DEPTH_COMPONENT24:L===Y9?q=e.DEPTH_COMPONENT32F:L===Et&&(q=e.DEPTH_COMPONENT16),q}function T(x,L){return b(x)===!0||x.isFramebufferTexture&&x.minFilter!==GP&&x.minFilter!==kP?Math.log2(Math.max(L.width,L.height))+1:x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?L.mipmaps.length:1}function y(x){let L=new WeakRef(x);v.get(x).__ref=L,Q.add(L),u.register(x,L,L)}function M(x){let L=v.get(x).__ref;L!==void 0&&(Q.delete(L),u.unregister(L))}function j(x){m(x.target)}function S(x){U(x.target)}function m(x){x.removeEventListener("dispose",j),M(x),F(x),x.isVideoTexture&&a.delete(x),x.isHTMLTexture&&c.delete(x)}function U(x){x.removeEventListener("dispose",S),M(x),V(x)}function Y(){for(let x of Q){let L=x.deref();L!==void 0&&(L.isRenderTarget===!0?U(L):m(L))}Q.clear(),c.clear()}function F(x){let L=v.get(x);if(L.__webglInit===void 0)return;let q=x.source,eA=n.get(q);if(eA){let AA=eA[L.__cacheKey];AA.usedTimes--,AA.usedTimes===0&&p(x),Object.keys(eA).length===0&&n.delete(q)}v.remove(x)}function p(x){let L=v.get(x);e.deleteTexture(L.__webglTexture);let q=x.source,eA=n.get(q);delete eA[L.__cacheKey],s.memory.textures--}function V(x){let L=v.get(x);L.__depthDisposeCallback&&L.__depthDisposeCallback();let q=x.depthTexture;if(q&&q.renderTarget===x&&m(q),x.isWebGLCubeRenderTarget)for(let AA=0;AA<6;AA++){if(Array.isArray(L.__webglFramebuffer[AA]))for(let sA=0;sA<L.__webglFramebuffer[AA].length;sA++)e.deleteFramebuffer(L.__webglFramebuffer[AA][sA]);else e.deleteFramebuffer(L.__webglFramebuffer[AA]);L.__webglDepthbuffer&&e.deleteRenderbuffer(L.__webglDepthbuffer[AA])}else{if(Array.isArray(L.__webglFramebuffer))for(let AA=0;AA<L.__webglFramebuffer.length;AA++)e.deleteFramebuffer(L.__webglFramebuffer[AA]);else e.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&e.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&e.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let AA=0;AA<L.__webglColorRenderbuffer.length;AA++)L.__webglColorRenderbuffer[AA]&&e.deleteRenderbuffer(L.__webglColorRenderbuffer[AA]);L.__webglDepthRenderbuffer&&e.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let eA=x.textures;for(let AA=0,sA=eA.length;AA<sA;AA++){let wA=v.get(eA[AA]);wA.__webglTexture&&(e.deleteTexture(wA.__webglTexture),s.memory.textures--),v.remove(eA[AA])}v.remove(x)}let O=0;function J(){O=0}function _(){return O}function aA(x){O=x}function MA(){let x=O;return x>=t.maxTextures&&GA("WebGLTextures: Trying to use "+(x+1)+" texture units while this GPU supports only "+t.maxTextures),O+=1,x}function Z(x){let L=[];return L.push(x.wrapS),L.push(x.wrapT),L.push(x.wrapR||0),L.push(x.magFilter),L.push(x.minFilter),L.push(x.anisotropy),L.push(x.internalFormat),L.push(x.format),L.push(x.type),L.push(x.generateMipmaps),L.push(x.mipmapsAutoUpdate),L.push(x.premultiplyAlpha),L.push(x.flipY),L.push(x.unpackAlignment),L.push(x.colorSpace),L.join()}function BA(x,L){let q=v.get(x);if(x.isVideoTexture&&yP(x),x.isRenderTargetTexture===!1&&x.isExternalTexture!==!0&&x.version>0&&q.__version!==x.version){let eA=x.image;if(eA===null)GA("WebGLRenderer: Texture marked for update but no image data found.");else if(eA.complete===!1)GA("WebGLRenderer: Texture marked for update but image is incomplete");else{nA(q,x,L);return}}else x.isExternalTexture&&(q.__webglTexture=x.sourceTexture?x.sourceTexture:null);P.bindTexture(e.TEXTURE_2D,q.__webglTexture,e.TEXTURE0+L)}function UA(x,L){let q=v.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&q.__version!==x.version){nA(q,x,L);return}else x.isExternalTexture&&(q.__webglTexture=x.sourceTexture?x.sourceTexture:null);P.bindTexture(e.TEXTURE_2D_ARRAY,q.__webglTexture,e.TEXTURE0+L)}function FA(x,L){let q=v.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&q.__version!==x.version){nA(q,x,L);return}P.bindTexture(e.TEXTURE_3D,q.__webglTexture,e.TEXTURE0+L)}function zA(x,L){let q=v.get(x);if(x.version>0&&q.__version!==x.version){hA(q,x,L);return}P.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture,e.TEXTURE0+L)}let WA={[k9]:e.REPEAT,[p9]:e.CLAMP_TO_EDGE,[vt]:e.MIRRORED_REPEAT},hP={[GP]:e.NEAREST,[Ps]:e.NEAREST_MIPMAP_NEAREST,[Ye]:e.NEAREST_MIPMAP_LINEAR,[kP]:e.LINEAR,[bt]:e.LINEAR_MIPMAP_NEAREST,[P9]:e.LINEAR_MIPMAP_LINEAR},OA={[C0]:e.NEVER,[li]:e.ALWAYS,[Q0]:e.LESS,[Ei]:e.LEQUAL,[B0]:e.EQUAL,[Ti]:e.GEQUAL,[z0]:e.GREATER,[u0]:e.NOTEQUAL};function NA(x,L){if(L.type===Y9&&A.has("OES_texture_float_linear")===!1&&(L.magFilter===kP||L.magFilter===bt||L.magFilter===Ye||L.magFilter===P9||L.minFilter===kP||L.minFilter===bt||L.minFilter===Ye||L.minFilter===P9)&&GA("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(x,e.TEXTURE_WRAP_S,WA[L.wrapS]),e.texParameteri(x,e.TEXTURE_WRAP_T,WA[L.wrapT]),(x===e.TEXTURE_3D||x===e.TEXTURE_2D_ARRAY)&&e.texParameteri(x,e.TEXTURE_WRAP_R,WA[L.wrapR]),e.texParameteri(x,e.TEXTURE_MAG_FILTER,hP[L.magFilter]),e.texParameteri(x,e.TEXTURE_MIN_FILTER,hP[L.minFilter]),L.compareFunction&&(e.texParameteri(x,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(x,e.TEXTURE_COMPARE_FUNC,OA[L.compareFunction])),A.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===GP||L.minFilter!==Ye&&L.minFilter!==P9||L.type===Y9&&A.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||v.get(L).__currentAnisotropy){let q=A.get("EXT_texture_filter_anisotropic");e.texParameterf(x,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,t.getMaxAnisotropy())),v.get(L).__currentAnisotropy=L.anisotropy}}}function sP(x,L){let q=!1;x.__webglInit===void 0&&(x.__webglInit=!0,L.addEventListener("dispose",j),y(L));let eA=L.source,AA=n.get(eA);AA===void 0&&(AA={},n.set(eA,AA));let sA=Z(L);if(sA!==x.__cacheKey){AA[sA]===void 0&&(AA[sA]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,q=!0),AA[sA].usedTimes++;let wA=AA[x.__cacheKey];wA!==void 0&&(AA[x.__cacheKey].usedTimes--,wA.usedTimes===0&&p(L)),x.__cacheKey=sA,x.__webglTexture=AA[sA].texture}return q}function vA(x,L,q){return Math.floor(Math.floor(x/q)/L)}function cA(x,L,q,eA){let sA=x.updateRanges;if(sA.length===0)P.texSubImage2D(e.TEXTURE_2D,0,0,0,L.width,L.height,q,eA,L.data);else{sA.sort((d,PA)=>d.start-PA.start);let wA=0;for(let d=1;d<sA.length;d++){let PA=sA[wA],X=sA[d],QA=PA.start+PA.count,iA=vA(X.start,L.width,4),gA=vA(PA.start,L.width,4);X.start<=QA+1&&iA===gA&&vA(X.start+X.count-1,L.width,4)===iA?PA.count=Math.max(PA.count,X.start+X.count-PA.start):(++wA,sA[wA]=X)}sA.length=wA+1;let N=P.getParameter(e.UNPACK_ROW_LENGTH),$=P.getParameter(e.UNPACK_SKIP_PIXELS),CA=P.getParameter(e.UNPACK_SKIP_ROWS);P.pixelStorei(e.UNPACK_ROW_LENGTH,L.width);for(let d=0,PA=sA.length;d<PA;d++){let X=sA[d],QA=Math.floor(X.start/4),iA=Math.ceil(X.count/4),gA=QA%L.width,SA=Math.floor(QA/L.width),eP=iA,rA=1;P.pixelStorei(e.UNPACK_SKIP_PIXELS,gA),P.pixelStorei(e.UNPACK_SKIP_ROWS,SA),P.texSubImage2D(e.TEXTURE_2D,0,gA,SA,eP,rA,q,eA,L.data)}x.clearUpdateRanges(),P.pixelStorei(e.UNPACK_ROW_LENGTH,N),P.pixelStorei(e.UNPACK_SKIP_PIXELS,$),P.pixelStorei(e.UNPACK_SKIP_ROWS,CA)}}function nA(x,L,q){let eA=e.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(eA=e.TEXTURE_2D_ARRAY),L.isData3DTexture&&(eA=e.TEXTURE_3D);let AA=sP(x,L),sA=L.source;P.bindTexture(eA,x.__webglTexture,e.TEXTURE0+q);let wA=v.get(sA);if(sA.version!==wA.__version||AA===!0){if(P.activeTexture(e.TEXTURE0+q),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let rA=tP.getPrimaries(tP.workingColorSpace),qA=L.colorSpace===Yv?null:tP.getPrimaries(L.colorSpace),PP=L.colorSpace===Yv||rA===qA?e.NONE:e.BROWSER_DEFAULT_WEBGL;P.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,L.flipY),P.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),P.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,PP)}P.pixelStorei(e.UNPACK_ALIGNMENT,L.unpackAlignment);let $=B(L.image,!1,t.maxTextureSize);$=pA(L,$);let CA=r.convert(L.format,L.colorSpace),d=r.convert(L.type),PA=I(L.internalFormat,CA,d,L.normalized,L.colorSpace,L.isVideoTexture);NA(eA,L);let X,QA=L.mipmaps,iA=L.isVideoTexture!==!0,gA=wA.__version===void 0||AA===!0,SA=sA.dataReady,eP=T(L,$);if(L.isDepthTexture)PA=E(L.format===jv,L.type),gA&&(iA?P.texStorage2D(e.TEXTURE_2D,1,PA,$.width,$.height):P.texImage2D(e.TEXTURE_2D,0,PA,$.width,$.height,0,CA,d,null));else if(L.isDataTexture)if(QA.length>0){iA&&gA&&P.texStorage2D(e.TEXTURE_2D,eP,PA,QA[0].width,QA[0].height);for(let rA=0,qA=QA.length;rA<qA;rA++)X=QA[rA],iA?SA&&P.texSubImage2D(e.TEXTURE_2D,rA,0,0,X.width,X.height,CA,d,X.data):P.texImage2D(e.TEXTURE_2D,rA,PA,X.width,X.height,0,CA,d,X.data);L.generateMipmaps=!1}else iA?(gA&&P.texStorage2D(e.TEXTURE_2D,eP,PA,$.width,$.height),SA&&cA(L,$,CA,d)):P.texImage2D(e.TEXTURE_2D,0,PA,$.width,$.height,0,CA,d,$.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){iA&&gA&&P.texStorage3D(e.TEXTURE_2D_ARRAY,eP,PA,QA[0].width,QA[0].height,$.depth);for(let rA=0,qA=QA.length;rA<qA;rA++)if(X=QA[rA],L.format!==W9)if(CA!==null)if(iA){if(SA)if(L.layerUpdates.size>0){let PP=mi(X.width,X.height,L.format,L.type);for(let lA of L.layerUpdates){let lP=X.data.subarray(lA*PP/X.data.BYTES_PER_ELEMENT,(lA+1)*PP/X.data.BYTES_PER_ELEMENT);P.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,rA,0,0,lA,X.width,X.height,1,CA,lP)}}else P.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,rA,0,0,0,X.width,X.height,$.depth,CA,X.data)}else P.compressedTexImage3D(e.TEXTURE_2D_ARRAY,rA,PA,X.width,X.height,$.depth,0,X.data,0,0);else GA("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else iA?SA&&P.texSubImage3D(e.TEXTURE_2D_ARRAY,rA,0,0,0,X.width,X.height,$.depth,CA,d,X.data):P.texImage3D(e.TEXTURE_2D_ARRAY,rA,PA,X.width,X.height,$.depth,0,CA,d,X.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{iA&&gA&&P.texStorage2D(e.TEXTURE_2D,eP,PA,QA[0].width,QA[0].height);for(let rA=0,qA=QA.length;rA<qA;rA++)X=QA[rA],L.format!==W9?CA!==null?iA?SA&&P.compressedTexSubImage2D(e.TEXTURE_2D,rA,0,0,X.width,X.height,CA,X.data):P.compressedTexImage2D(e.TEXTURE_2D,rA,PA,X.width,X.height,0,X.data):GA("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):iA?SA&&P.texSubImage2D(e.TEXTURE_2D,rA,0,0,X.width,X.height,CA,d,X.data):P.texImage2D(e.TEXTURE_2D,rA,PA,X.width,X.height,0,CA,d,X.data)}else if(L.isDataArrayTexture)if(iA){if(gA&&P.texStorage3D(e.TEXTURE_2D_ARRAY,eP,PA,$.width,$.height,$.depth),SA)if(L.layerUpdates.size>0){let rA=mi($.width,$.height,L.format,L.type);for(let qA of L.layerUpdates){let PP=$.data.subarray(qA*rA/$.data.BYTES_PER_ELEMENT,(qA+1)*rA/$.data.BYTES_PER_ELEMENT);P.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,qA,$.width,$.height,1,CA,d,PP)}L.clearLayerUpdates()}else P.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,CA,d,$.data)}else P.texImage3D(e.TEXTURE_2D_ARRAY,0,PA,$.width,$.height,$.depth,0,CA,d,$.data);else if(L.isData3DTexture)iA?(gA&&P.texStorage3D(e.TEXTURE_3D,eP,PA,$.width,$.height,$.depth),SA&&P.texSubImage3D(e.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,CA,d,$.data)):P.texImage3D(e.TEXTURE_3D,0,PA,$.width,$.height,$.depth,0,CA,d,$.data);else if(L.isFramebufferTexture){if(gA)if(iA)P.texStorage2D(e.TEXTURE_2D,eP,PA,$.width,$.height);else{let rA=$.width,qA=$.height;for(let PP=0;PP<eP;PP++)P.texImage2D(e.TEXTURE_2D,PP,PA,rA,qA,0,CA,d,null),rA>>=1,qA>>=1}}else if(L.isHTMLTexture){if("texElementImage2D"in e){let rA=e.canvas;if(rA.hasAttribute("layoutsubtree")||rA.setAttribute("layoutsubtree","true"),$.parentNode!==rA){rA.appendChild($),c.add(L),rA.onpaint=qA=>{let PP=qA.changedElements;for(let lA of c)PP.includes(lA.image)&&(lA.needsUpdate=!0)},rA.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,$);else{let PP=e.RGBA,lA=e.RGBA,lP=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,PP,lA,lP,$)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(QA.length>0){if(iA&&gA){let rA=KA(QA[0]);P.texStorage2D(e.TEXTURE_2D,eP,PA,rA.width,rA.height)}for(let rA=0,qA=QA.length;rA<qA;rA++)X=QA[rA],iA?SA&&P.texSubImage2D(e.TEXTURE_2D,rA,0,0,CA,d,X):P.texImage2D(e.TEXTURE_2D,rA,PA,CA,d,X);L.generateMipmaps=!1}else if(iA){if(gA){let rA=KA($);P.texStorage2D(e.TEXTURE_2D,eP,PA,rA.width,rA.height)}SA&&P.texSubImage2D(e.TEXTURE_2D,0,0,0,CA,d,$)}else P.texImage2D(e.TEXTURE_2D,0,PA,CA,d,$);b(L)&&L.mipmapsAutoUpdate===!0&&z(eA),wA.__version=sA.version,L.onUpdate&&L.onUpdate(L)}x.__version=L.version}function hA(x,L,q){if(L.image.length!==6)return;let eA=sP(x,L),AA=L.source;P.bindTexture(e.TEXTURE_CUBE_MAP,x.__webglTexture,e.TEXTURE0+q);let sA=v.get(AA);if(AA.version!==sA.__version||eA===!0){P.activeTexture(e.TEXTURE0+q);let wA=tP.getPrimaries(tP.workingColorSpace),N=L.colorSpace===Yv?null:tP.getPrimaries(L.colorSpace),$=L.colorSpace===Yv||wA===N?e.NONE:e.BROWSER_DEFAULT_WEBGL;P.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,L.flipY),P.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),P.pixelStorei(e.UNPACK_ALIGNMENT,L.unpackAlignment),P.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let CA=L.isCompressedTexture||L.image[0].isCompressedTexture,d=L.image[0]&&L.image[0].isDataTexture,PA=[];for(let lA=0;lA<6;lA++)!CA&&!d?PA[lA]=B(L.image[lA],!0,t.maxCubemapSize):PA[lA]=d?L.image[lA].image:L.image[lA],PA[lA]=pA(L,PA[lA]);let X=PA[0],QA=r.convert(L.format,L.colorSpace),iA=r.convert(L.type),gA=I(L.internalFormat,QA,iA,L.normalized,L.colorSpace),SA=L.isVideoTexture!==!0,eP=sA.__version===void 0||eA===!0,rA=AA.dataReady,qA=T(L,X);NA(e.TEXTURE_CUBE_MAP,L);let PP;if(L.isDepthTexture){if(gA=E(L.format===jv,L.type),eP)if(SA)P.texStorage2D(e.TEXTURE_CUBE_MAP,1,gA,X.width,X.height);else for(let lA=0;lA<6;lA++)P.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lA,0,gA,X.width,X.height,0,QA,iA,null)}else if(CA){SA&&eP&&P.texStorage2D(e.TEXTURE_CUBE_MAP,qA,gA,X.width,X.height);for(let lA=0;lA<6;lA++){PP=PA[lA].mipmaps;for(let lP=0;lP<PP.length;lP++){let _P=PP[lP];L.format!==W9?QA!==null?SA?rA&&P.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lA,lP,0,0,_P.width,_P.height,QA,_P.data):P.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lA,lP,gA,_P.width,_P.height,0,_P.data):GA("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):SA?rA&&P.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lA,lP,0,0,_P.width,_P.height,QA,iA,_P.data):P.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lA,lP,gA,_P.width,_P.height,0,QA,iA,_P.data)}}}else{if(PP=L.mipmaps,SA&&eP){PP.length>0&&qA++;let lA=KA(PA[0]);P.texStorage2D(e.TEXTURE_CUBE_MAP,qA,gA,lA.width,lA.height)}for(let lA=0;lA<6;lA++)if(d){SA?rA&&P.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lA,0,0,0,PA[lA].width,PA[lA].height,QA,iA,PA[lA].data):P.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lA,0,gA,PA[lA].width,PA[lA].height,0,QA,iA,PA[lA].data);for(let lP=0;lP<PP.length;lP++){let Gv=PP[lP].image[lA].image;SA?rA&&P.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lA,lP+1,0,0,Gv.width,Gv.height,QA,iA,Gv.data):P.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lA,lP+1,gA,Gv.width,Gv.height,0,QA,iA,Gv.data)}}else{SA?rA&&P.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lA,0,0,0,QA,iA,PA[lA]):P.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lA,0,gA,QA,iA,PA[lA]);for(let lP=0;lP<PP.length;lP++){let _P=PP[lP];SA?rA&&P.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lA,lP+1,0,0,QA,iA,_P.image[lA]):P.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+lA,lP+1,gA,QA,iA,_P.image[lA])}}}b(L)&&L.mipmapsAutoUpdate===!0&&z(e.TEXTURE_CUBE_MAP),sA.__version=AA.version,L.onUpdate&&L.onUpdate(L)}x.__version=L.version}function uA(x,L,q,eA,AA,sA){let wA=r.convert(q.format,q.colorSpace),N=r.convert(q.type),$=I(q.internalFormat,wA,N,q.normalized,q.colorSpace),CA=v.get(L),d=v.get(q);if(d.__renderTarget=L,!CA.__hasExternalTextures){let PA=Math.max(1,L.width>>sA),X=Math.max(1,L.height>>sA);AA===e.TEXTURE_3D||AA===e.TEXTURE_2D_ARRAY?P.texImage3D(AA,sA,$,PA,X,L.depth,0,wA,N,null):P.texImage2D(AA,sA,$,PA,X,0,wA,N,null)}P.bindFramebuffer(e.FRAMEBUFFER,x),DA(L)?D.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,eA,AA,d.__webglTexture,0,uP(L)):(AA===e.TEXTURE_2D||AA>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&AA<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,eA,AA,d.__webglTexture,sA),P.bindFramebuffer(e.FRAMEBUFFER,null)}function HA(x,L,q){if(e.bindRenderbuffer(e.RENDERBUFFER,x),L.depthBuffer){let eA=L.depthTexture,AA=eA&&eA.isDepthTexture?eA.type:null,sA=E(L.stencilBuffer,AA),wA=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;DA(L)?D.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,uP(L),sA,L.width,L.height):q?e.renderbufferStorageMultisample(e.RENDERBUFFER,uP(L),sA,L.width,L.height):e.renderbufferStorage(e.RENDERBUFFER,sA,L.width,L.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,wA,e.RENDERBUFFER,x)}else{let eA=L.textures;for(let AA=0;AA<eA.length;AA++){let sA=eA[AA],wA=r.convert(sA.format,sA.colorSpace),N=r.convert(sA.type),$=I(sA.internalFormat,wA,N,sA.normalized,sA.colorSpace);DA(L)?D.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,uP(L),$,L.width,L.height):q?e.renderbufferStorageMultisample(e.RENDERBUFFER,uP(L),$,L.width,L.height):e.renderbufferStorage(e.RENDERBUFFER,$,L.width,L.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function mA(x,L,q){let eA=L.isWebGLCubeRenderTarget===!0;if(P.bindFramebuffer(e.FRAMEBUFFER,x),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let AA=v.get(L.depthTexture);AA.__renderTarget=L;let sA=eA?L.depthTexture.image[0]:L.depthTexture.image;(!AA.__webglTexture||sA.width!==L.width||sA.height!==L.height)&&(sA.width=L.width,sA.height=L.height,L.depthTexture.needsUpdate=!0),eA?zA(L.depthTexture,0):BA(L.depthTexture,0);let wA=AA.__webglTexture,N=uP(L),$=eA?e.TEXTURE_CUBE_MAP_POSITIVE_X+q:e.TEXTURE_2D,CA=L.depthTexture.format===jv?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(L.depthTexture.format===Tv)DA(L)?D.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,CA,$,wA,0,N):e.framebufferTexture2D(e.FRAMEBUFFER,CA,$,wA,0);else if(L.depthTexture.format===jv)DA(L)?D.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,CA,$,wA,0,N):e.framebufferTexture2D(e.FRAMEBUFFER,CA,$,wA,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function DP(x){let L=v.get(x),q=x.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==x.depthTexture){let eA=x.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),eA){let AA=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,eA.removeEventListener("dispose",AA)};eA.addEventListener("dispose",AA),L.__depthDisposeCallback=AA}L.__boundDepthTexture=eA}if(x.depthTexture&&!L.__autoAllocateDepthBuffer)if(q)for(let eA=0;eA<6;eA++)mA(L.__webglFramebuffer[eA],x,eA);else x.texture.mipmaps.length>0?mA(L.__webglFramebuffer[0],x,0):mA(L.__webglFramebuffer,x,0);else if(q){L.__webglDepthbuffer=[];for(let eA=0;eA<6;eA++)if(P.bindFramebuffer(e.FRAMEBUFFER,L.__webglFramebuffer[eA]),L.__webglDepthbuffer[eA]===void 0)L.__webglDepthbuffer[eA]=e.createRenderbuffer(),HA(L.__webglDepthbuffer[eA],x,!1);else{let AA=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,sA=L.__webglDepthbuffer[eA];e.bindRenderbuffer(e.RENDERBUFFER,sA),e.framebufferRenderbuffer(e.FRAMEBUFFER,AA,e.RENDERBUFFER,sA)}}else if(x.texture.mipmaps.length>0?P.bindFramebuffer(e.FRAMEBUFFER,L.__webglFramebuffer[0]):P.bindFramebuffer(e.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=e.createRenderbuffer(),HA(L.__webglDepthbuffer,x,!1);else{let AA=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,sA=L.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,sA),e.framebufferRenderbuffer(e.FRAMEBUFFER,AA,e.RENDERBUFFER,sA)}P.bindFramebuffer(e.FRAMEBUFFER,null)}function aP(x,L,q){let eA=v.get(x);L!==void 0&&uA(eA.__webglFramebuffer,x,x.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),q!==void 0&&DP(x)}function gP(x){let L=x.texture,q=v.get(x),eA=v.get(L);x.addEventListener("dispose",S),y(x);let AA=x.textures,sA=x.isWebGLCubeRenderTarget===!0,wA=AA.length>1;if(wA||(eA.__webglTexture===void 0&&(eA.__webglTexture=e.createTexture()),eA.__version=L.version,s.memory.textures++),sA){q.__webglFramebuffer=[];for(let N=0;N<6;N++)if(L.mipmaps.length>0){q.__webglFramebuffer[N]=[];for(let $=0;$<L.mipmaps.length;$++)q.__webglFramebuffer[N][$]=e.createFramebuffer()}else q.__webglFramebuffer[N]=e.createFramebuffer()}else{if(L.mipmaps.length>0){q.__webglFramebuffer=[];for(let N=0;N<L.mipmaps.length;N++)q.__webglFramebuffer[N]=e.createFramebuffer()}else q.__webglFramebuffer=e.createFramebuffer();if(wA)for(let N=0,$=AA.length;N<$;N++){let CA=v.get(AA[N]);CA.__webglTexture===void 0&&(CA.__webglTexture=e.createTexture(),s.memory.textures++)}if(x.samples>0&&DA(x)===!1){q.__webglMultisampledFramebuffer=e.createFramebuffer(),q.__webglColorRenderbuffer=[],P.bindFramebuffer(e.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let N=0;N<AA.length;N++){let $=AA[N];q.__webglColorRenderbuffer[N]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,q.__webglColorRenderbuffer[N]);let CA=r.convert($.format,$.colorSpace),d=r.convert($.type),PA=I($.internalFormat,CA,d,$.normalized,$.colorSpace,x.isXRRenderTarget===!0),X=uP(x);e.renderbufferStorageMultisample(e.RENDERBUFFER,X,PA,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+N,e.RENDERBUFFER,q.__webglColorRenderbuffer[N])}e.bindRenderbuffer(e.RENDERBUFFER,null),x.depthBuffer&&(q.__webglDepthRenderbuffer=e.createRenderbuffer(),HA(q.__webglDepthRenderbuffer,x,!0)),P.bindFramebuffer(e.FRAMEBUFFER,null)}}if(sA){P.bindTexture(e.TEXTURE_CUBE_MAP,eA.__webglTexture),NA(e.TEXTURE_CUBE_MAP,L);for(let N=0;N<6;N++)if(L.mipmaps.length>0)for(let $=0;$<L.mipmaps.length;$++)uA(q.__webglFramebuffer[N][$],x,L,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+N,$);else uA(q.__webglFramebuffer[N],x,L,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);b(L)?z(e.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),P.unbindTexture()}else if(wA){for(let N=0,$=AA.length;N<$;N++){let CA=AA[N],d=v.get(CA),PA=e.TEXTURE_2D;(x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(PA=x.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),P.bindTexture(PA,d.__webglTexture),NA(PA,CA),uA(q.__webglFramebuffer,x,CA,e.COLOR_ATTACHMENT0+N,PA,0),b(CA)&&z(PA)}P.unbindTexture()}else{let N=e.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(N=x.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),P.bindTexture(N,eA.__webglTexture),NA(N,L),L.mipmaps.length>0)for(let $=0;$<L.mipmaps.length;$++)uA(q.__webglFramebuffer[$],x,L,e.COLOR_ATTACHMENT0,N,$);else uA(q.__webglFramebuffer,x,L,e.COLOR_ATTACHMENT0,N,0);b(L)?z(N):L.mipmaps.length>0&&e.texParameteri(N,e.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),P.unbindTexture()}x.depthBuffer&&DP(x)}function W(x){let L=x.textures;for(let q=0,eA=L.length;q<eA;q++){let AA=L[q];if(b(AA)&&AA.mipmapsAutoUpdate===!0){let sA=l(x),wA=v.get(AA).__webglTexture;P.bindTexture(sA,wA),z(sA),P.unbindTexture()}}}let jP=[];function vP(x){if(x.samples>0){if(DA(x)===!1){let L=x.textures,q=x.width,eA=x.height,AA=e.COLOR_BUFFER_BIT,sA=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,wA=v.get(x),N=L.length>1;if(N)for(let CA=0;CA<L.length;CA++)P.bindFramebuffer(e.FRAMEBUFFER,wA.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+CA,e.RENDERBUFFER,null),P.bindFramebuffer(e.FRAMEBUFFER,wA.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+CA,e.TEXTURE_2D,null,0);P.bindFramebuffer(e.READ_FRAMEBUFFER,wA.__webglMultisampledFramebuffer),x.texture.mipmaps.length>0?P.bindFramebuffer(e.DRAW_FRAMEBUFFER,wA.__webglFramebuffer[0]):P.bindFramebuffer(e.DRAW_FRAMEBUFFER,wA.__webglFramebuffer);for(let CA=0;CA<L.length;CA++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(AA|=e.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(AA|=e.STENCIL_BUFFER_BIT)),N){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,wA.__webglColorRenderbuffer[CA]);let d=v.get(L[CA]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,d,0)}e.blitFramebuffer(0,0,q,eA,0,0,q,eA,AA,e.NEAREST),i===!0&&(jP.length=0,jP.push(e.COLOR_ATTACHMENT0+CA),x.depthBuffer&&x.storeMultisampledDepthBuffer===!1&&jP.push(sA),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,jP))}if(P.bindFramebuffer(e.READ_FRAMEBUFFER,null),P.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),N)for(let CA=0;CA<L.length;CA++){P.bindFramebuffer(e.FRAMEBUFFER,wA.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+CA,e.RENDERBUFFER,wA.__webglColorRenderbuffer[CA]);let d=v.get(L[CA]).__webglTexture;P.bindFramebuffer(e.FRAMEBUFFER,wA.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+CA,e.TEXTURE_2D,d,0)}P.bindFramebuffer(e.DRAW_FRAMEBUFFER,wA.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.storeMultisampledDepthBuffer===!1&&i){let L=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[L])}}}function uP(x){return Math.min(t.maxSamples,x.samples)}function DA(x){let L=v.get(x);return x.samples>0&&A.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function yP(x){let L=s.render.frame;a.get(x)!==L&&(a.set(x,L),x.update())}function pA(x,L){let q=x.colorSpace,eA=x.format,AA=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||q!==Q9&&q!==Yv&&(tP.getTransfer(q)===bP?(eA!==W9||AA!==L9)&&GA("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ZA("WebGLTextures: Unsupported texture color space:",q)),L}function KA(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(o.width=x.naturalWidth||x.width,o.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(o.width=x.displayWidth,o.height=x.displayHeight):(o.width=x.width,o.height=x.height),o}this.allocateTextureUnit=MA,this.resetTextureUnits=J,this.getTextureUnits=_,this.setTextureUnits=aA,this.setTexture2D=BA,this.setTexture2DArray=UA,this.setTexture3D=FA,this.setTextureCube=zA,this.rebindTextures=aP,this.setupRenderTarget=gP,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=vP,this.setupDepthRenderbuffer=DP,this.setupFrameBufferTexture=uA,this.useMultisampledRTT=DA,this.dispose=Y}function nB(e,A){function P(v,t=Yv){let r,s=tP.getTransfer(t);if(v===L9)return e.UNSIGNED_BYTE;if(v===es)return e.UNSIGNED_SHORT_4_4_4_4;if(v===ts)return e.UNSIGNED_SHORT_5_5_5_1;if(v===Qi)return e.UNSIGNED_INT_5_9_9_9_REV;if(v===Bi)return e.UNSIGNED_INT_10F_11F_11F_REV;if(v===gi)return e.BYTE;if(v===Ci)return e.SHORT;if(v===Et)return e.UNSIGNED_SHORT;if(v===vs)return e.INT;if(v===J9)return e.UNSIGNED_INT;if(v===Y9)return e.FLOAT;if(v===N9)return e.HALF_FLOAT;if(v===zi)return e.ALPHA;if(v===ui)return e.RGB;if(v===W9)return e.RGBA;if(v===Tv)return e.DEPTH_COMPONENT;if(v===jv)return e.DEPTH_STENCIL;if(v===rs)return e.RED;if(v===ss)return e.RED_INTEGER;if(v===Pe)return e.RG;if(v===Ds)return e.RG_INTEGER;if(v===is)return e.RGBA_INTEGER;if(v===hr||v===Mr||v===Ur||v===xr)if(s===bP)if(r=A.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(v===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(v===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(v===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(v===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=A.get("WEBGL_compressed_texture_s3tc"),r!==null){if(v===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(v===Mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(v===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(v===xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(v===os||v===as||v===ns||v===cs)if(r=A.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(v===os)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(v===as)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(v===ns)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(v===cs)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(v===ws||v===gs||v===Cs||v===Qs||v===Bs||v===yr||v===zs)if(r=A.get("WEBGL_compressed_texture_etc"),r!==null){if(v===ws||v===gs)return s===bP?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(v===Cs)return s===bP?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(v===Qs)return r.COMPRESSED_R11_EAC;if(v===Bs)return r.COMPRESSED_SIGNED_R11_EAC;if(v===yr)return r.COMPRESSED_RG11_EAC;if(v===zs)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(v===us||v===bs||v===Es||v===Ts||v===ls||v===Ls||v===Is||v===hs||v===Ms||v===Us||v===xs||v===ys||v===fs||v===js)if(r=A.get("WEBGL_compressed_texture_astc"),r!==null){if(v===us)return s===bP?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(v===bs)return s===bP?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(v===Es)return s===bP?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(v===Ts)return s===bP?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(v===ls)return s===bP?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(v===Ls)return s===bP?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(v===Is)return s===bP?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(v===hs)return s===bP?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(v===Ms)return s===bP?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(v===Us)return s===bP?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(v===xs)return s===bP?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(v===ys)return s===bP?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(v===fs)return s===bP?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(v===js)return s===bP?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(v===Ys||v===ms||v===ds)if(r=A.get("EXT_texture_compression_bptc"),r!==null){if(v===Ys)return s===bP?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(v===ms)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(v===ds)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(v===ps||v===Gs||v===fr||v===ks)if(r=A.get("EXT_texture_compression_rgtc"),r!==null){if(v===ps)return r.COMPRESSED_RED_RGTC1_EXT;if(v===Gs)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(v===fr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(v===ks)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return v===me?e.UNSIGNED_INT_24_8:e[v]!==void 0?e[v]:null}return{convert:P}}var cB=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wB=`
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

}`,qi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(A,P){if(this.texture===null){let v=new Dr(A.texture);(A.depthNear!==P.depthNear||A.depthFar!==P.depthFar)&&(this.depthNear=A.depthNear,this.depthFar=A.depthFar),this.texture=v}}getMesh(A){if(this.texture!==null&&this.mesh===null){let P=A.cameras[0].viewport,v=new T9({vertexShader:cB,fragmentShader:wB,uniforms:{depthColor:{value:this.texture},depthWidth:{value:P.z},depthHeight:{value:P.w}}});this.mesh=new e9(new r9(20,20),v)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ri=class extends ev{constructor(A,P){super();let v=this,t=null,r=1,s=null,D="local-floor",i=1,o=null,a=null,c=null,w=null,n=null,Q=null,u=typeof XRWebGLBinding<"u",C=new qi,g={},B=P.getContextAttributes(),b=null,z=null,l=[],I=[],E=new oA,T=null,y=null,M=new FP;M.viewport=new LP;let j=new FP;j.viewport=new LP;let S=[M,j],m=new X8,U=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let BA=l[Z];return BA===void 0&&(BA=new Dt,l[Z]=BA),BA.getTargetRaySpace()},this.getControllerGrip=function(Z){let BA=l[Z];return BA===void 0&&(BA=new Dt,l[Z]=BA),BA.getGripSpace()},this.getHand=function(Z){let BA=l[Z];return BA===void 0&&(BA=new Dt,l[Z]=BA),BA.getHandSpace()};function F(Z){let BA=I.indexOf(Z.inputSource);if(BA===-1)return;let UA=l[BA];UA!==void 0&&(UA.update(Z.inputSource,Z.frame,o||s),UA.dispatchEvent({type:Z.type,data:Z.inputSource}))}function p(){t.removeEventListener("select",F),t.removeEventListener("selectstart",F),t.removeEventListener("selectend",F),t.removeEventListener("squeeze",F),t.removeEventListener("squeezestart",F),t.removeEventListener("squeezeend",F),t.removeEventListener("end",p),t.removeEventListener("inputsourceschange",V);for(let Z=0;Z<l.length;Z++){let BA=I[Z];BA!==null&&(I[Z]=null,l[Z].disconnect(BA))}U=null,Y=null,C.reset();for(let Z in g)delete g[Z];if(A.setRenderTarget(b),n=null,w=null,c=null,t=null,z=null,MA.stop(),v.isPresenting=!1,A.setPixelRatio(T),A.setSize(E.width,E.height,!1),y!==null){let Z=y.camera;Z.fov=y.fov,Z.zoom=y.zoom,Z.updateProjectionMatrix(),y=null}v.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,v.isPresenting===!0&&GA("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){D=Z,v.isPresenting===!0&&GA("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||s},this.setReferenceSpace=function(Z){o=Z},this.getBaseLayer=function(){return w!==null?w:n},this.getBinding=function(){return c===null&&u&&(c=new XRWebGLBinding(t,P)),c},this.getFrame=function(){return Q},this.getSession=function(){return t},this.setSession=async function(Z){if(t=Z,t!==null){if(b=A.getRenderTarget(),t.addEventListener("select",F),t.addEventListener("selectstart",F),t.addEventListener("selectend",F),t.addEventListener("squeeze",F),t.addEventListener("squeezestart",F),t.addEventListener("squeezeend",F),t.addEventListener("end",p),t.addEventListener("inputsourceschange",V),B.xrCompatible!==!0&&await P.makeXRCompatible(),T=A.getPixelRatio(),A.getSize(E),u&&"createProjectionLayer"in XRWebGLBinding.prototype){let UA=null,FA=null,zA=null;B.depth&&(zA=B.stencil?P.DEPTH24_STENCIL8:P.DEPTH_COMPONENT24,UA=B.stencil?jv:Tv,FA=B.stencil?me:J9);let WA={colorFormat:P.RGBA8,depthFormat:zA,scaleFactor:r};c=this.getBinding(),w=c.createProjectionLayer(WA),t.updateRenderState({layers:[w]}),A.setPixelRatio(1),A.setSize(w.textureWidth,w.textureHeight,!1),z=new x9(w.textureWidth,w.textureHeight,{format:W9,type:L9,depthTexture:new Iv(w.textureWidth,w.textureHeight,FA,void 0,void 0,void 0,void 0,void 0,void 0,UA),stencilBuffer:B.stencil,colorSpace:A.outputColorSpace,samples:B.antialias?4:0,resolveDepthBuffer:w.ignoreDepthValues===!1,resolveStencilBuffer:w.ignoreDepthValues===!1,storeMultisampledDepthBuffer:w.ignoreDepthValues===!1,storeMultisampledStencilBuffer:w.ignoreDepthValues===!1})}else{let UA={antialias:B.antialias,alpha:!0,depth:B.depth,stencil:B.stencil,framebufferScaleFactor:r};n=new XRWebGLLayer(t,P,UA),t.updateRenderState({baseLayer:n}),A.setPixelRatio(1),A.setSize(n.framebufferWidth,n.framebufferHeight,!1),z=new x9(n.framebufferWidth,n.framebufferHeight,{format:W9,type:L9,colorSpace:A.outputColorSpace,stencilBuffer:B.stencil,resolveDepthBuffer:n.ignoreDepthValues===!1,resolveStencilBuffer:n.ignoreDepthValues===!1,storeMultisampledDepthBuffer:n.ignoreDepthValues===!1,storeMultisampledStencilBuffer:n.ignoreDepthValues===!1})}z.isXRRenderTarget=!0,this.setFoveation(i),o=null,s=await t.requestReferenceSpace(D),MA.setContext(t),MA.start(),v.isPresenting=!0,v.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(t!==null)return t.environmentBlendMode},this.getDepthTexture=function(){return C.getDepthTexture()};function V(Z){for(let BA=0;BA<Z.removed.length;BA++){let UA=Z.removed[BA],FA=I.indexOf(UA);FA>=0&&(I[FA]=null,l[FA].disconnect(UA))}for(let BA=0;BA<Z.added.length;BA++){let UA=Z.added[BA],FA=I.indexOf(UA);if(FA===-1){for(let WA=0;WA<l.length;WA++)if(WA>=I.length){I.push(UA),FA=WA;break}else if(I[WA]===null){I[WA]=UA,FA=WA;break}if(FA===-1)break}let zA=l[FA];zA&&zA.connect(UA)}}function O(Z,BA){BA===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(BA.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(t===null)return;let BA=Z.near,UA=Z.far;C.texture!==null&&(C.depthNear>0&&(BA=C.depthNear),C.depthFar>0&&(UA=C.depthFar)),m.near=j.near=M.near=BA,m.far=j.far=M.far=UA,(U!==m.near||Y!==m.far)&&(t.updateRenderState({depthNear:m.near,depthFar:m.far}),U=m.near,Y=m.far),m.layers.mask=Z.layers.mask|6,M.layers.mask=m.layers.mask&-5,j.layers.mask=m.layers.mask&-3;let FA=Z.parent,zA=m.cameras;O(m,FA);for(let WA=0;WA<zA.length;WA++)O(zA[WA],FA);m.projectionMatrix.copy(M.projectionMatrix),m.projectionMatrixInverse.copy(M.projectionMatrixInverse),y===null&&Z.isPerspectiveCamera&&(y={camera:Z,fov:Z.fov,zoom:Z.zoom}),J(Z,m,FA)};function J(Z,BA,UA){UA===null?Z.matrix.copy(BA.matrixWorld):(Z.matrix.copy(UA.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(BA.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(BA.projectionMatrix),Z.projectionMatrixInverse.copy(BA.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Qe*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return m},this.getFoveation=function(){if(!(w===null&&n===null))return i},this.setFoveation=function(Z){i=Z,w!==null&&(w.fixedFoveation=Z),n!==null&&n.fixedFoveation!==void 0&&(n.fixedFoveation=Z)},this.hasDepthSensing=function(){return C.texture!==null},this.getDepthSensingMesh=function(){return C.getMesh(m)},this.getCameraTexture=function(Z){return g[Z]};let _=null;function aA(Z,BA){if(a=BA.getViewerPose(o||s),Q=BA,a!==null){let UA=a.views;n!==null&&(A.setRenderTargetFramebuffer(z,n.framebuffer),A.setRenderTarget(z));let FA=!1;UA.length!==m.cameras.length&&(m.cameras.length=0,FA=!0);for(let OA=0;OA<UA.length;OA++){let NA=UA[OA],sP=null;if(n!==null)sP=n.getViewport(NA);else{let cA=c.getViewSubImage(w,NA);sP=cA.viewport,OA===0&&(A.setRenderTargetTextures(z,cA.colorTexture,cA.depthStencilTexture),A.setRenderTarget(z))}let vA=S[OA];vA===void 0&&(vA=new FP,vA.layers.enable(OA),vA.viewport=new LP,S[OA]=vA),vA.matrix.fromArray(NA.transform.matrix),vA.matrix.decompose(vA.position,vA.quaternion,vA.scale),vA.projectionMatrix.fromArray(NA.projectionMatrix),vA.projectionMatrixInverse.copy(vA.projectionMatrix).invert(),vA.viewport.set(sP.x,sP.y,sP.width,sP.height),OA===0&&(m.matrix.copy(vA.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale)),FA===!0&&m.cameras.push(vA)}let zA=t.enabledFeatures;if(zA&&zA.includes("depth-sensing")&&t.depthUsage=="gpu-optimized"&&u){c=v.getBinding();let OA=c.getDepthInformation(UA[0]);OA&&OA.isValid&&OA.texture&&C.init(OA,t.renderState)}if(zA&&zA.includes("camera-access")&&u){A.state.unbindTexture(),c=v.getBinding();for(let OA=0;OA<UA.length;OA++){let NA=UA[OA].camera;if(NA){let sP=g[NA];sP||(sP=new Dr,g[NA]=sP);let vA=c.getCameraImage(NA);sP.sourceTexture=vA}}}}for(let UA=0;UA<l.length;UA++){let FA=I[UA],zA=l[UA];FA!==null&&zA!==void 0&&zA.update(FA,BA,o||s)}_&&_(Z,BA),BA.detectedPlanes&&v.dispatchEvent({type:"planesdetected",data:BA}),Q=null}let MA=new $0;MA.setAnimationLoop(aA),this.setAnimationLoop=function(Z){_=Z},this.dispose=function(){}}},gB=new VA,an=new JA;an.set(-1,0,0,0,1,0,0,0,1);function CB(e,A){function P(C,g){C.matrixAutoUpdate===!0&&C.updateMatrix(),g.value.copy(C.matrix)}function v(C,g){g.color.getRGB(C.fogColor.value,fi(e)),g.isFog?(C.fogNear.value=g.near,C.fogFar.value=g.far):g.isFogExp2&&(C.fogDensity.value=g.density)}function t(C,g,B,b,z){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(C,g):g.isMeshLambertMaterial?(r(C,g),g.envMap&&(C.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(C,g),c(C,g)):g.isMeshPhongMaterial?(r(C,g),a(C,g),g.envMap&&(C.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(C,g),w(C,g),g.isMeshPhysicalMaterial&&n(C,g,z)):g.isMeshMatcapMaterial?(r(C,g),Q(C,g)):g.isMeshDepthMaterial?r(C,g):g.isMeshDistanceMaterial?(r(C,g),u(C,g)):g.isMeshNormalMaterial?r(C,g):g.isLineBasicMaterial?(s(C,g),g.isLineDashedMaterial&&D(C,g)):g.isPointsMaterial?i(C,g,B,b):g.isSpriteMaterial?o(C,g):g.isShadowMaterial?(C.color.value.copy(g.color),C.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(C,g){C.opacity.value=g.opacity,g.color&&C.diffuse.value.copy(g.color),g.emissive&&C.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(C.map.value=g.map,P(g.map,C.mapTransform)),g.alphaMap&&(C.alphaMap.value=g.alphaMap,P(g.alphaMap,C.alphaMapTransform)),g.bumpMap&&(C.bumpMap.value=g.bumpMap,P(g.bumpMap,C.bumpMapTransform),C.bumpScale.value=g.bumpScale,g.side===qP&&(C.bumpScale.value*=-1)),g.normalMap&&(C.normalMap.value=g.normalMap,P(g.normalMap,C.normalMapTransform),C.normalScale.value.copy(g.normalScale),g.side===qP&&C.normalScale.value.negate()),g.displacementMap&&(C.displacementMap.value=g.displacementMap,P(g.displacementMap,C.displacementMapTransform),C.displacementScale.value=g.displacementScale,C.displacementBias.value=g.displacementBias),g.emissiveMap&&(C.emissiveMap.value=g.emissiveMap,P(g.emissiveMap,C.emissiveMapTransform)),g.specularMap&&(C.specularMap.value=g.specularMap,P(g.specularMap,C.specularMapTransform)),g.alphaTest>0&&(C.alphaTest.value=g.alphaTest);let B=A.get(g),b=B.envMap,z=B.envMapRotation;b&&(C.envMap.value=b,C.envMapRotation.value.setFromMatrix4(gB.makeRotationFromEuler(z)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&C.envMapRotation.value.premultiply(an),C.reflectivity.value=g.reflectivity,C.ior.value=g.ior,C.refractionRatio.value=g.refractionRatio),g.lightMap&&(C.lightMap.value=g.lightMap,C.lightMapIntensity.value=g.lightMapIntensity,P(g.lightMap,C.lightMapTransform)),g.aoMap&&(C.aoMap.value=g.aoMap,C.aoMapIntensity.value=g.aoMapIntensity,P(g.aoMap,C.aoMapTransform))}function s(C,g){C.diffuse.value.copy(g.color),C.opacity.value=g.opacity,g.map&&(C.map.value=g.map,P(g.map,C.mapTransform))}function D(C,g){C.dashSize.value=g.dashSize,C.totalSize.value=g.dashSize+g.gapSize,C.scale.value=g.scale}function i(C,g,B,b){C.diffuse.value.copy(g.color),C.opacity.value=g.opacity,C.size.value=g.size*B,C.scale.value=b*.5,g.map&&(C.map.value=g.map,P(g.map,C.uvTransform)),g.alphaMap&&(C.alphaMap.value=g.alphaMap,P(g.alphaMap,C.alphaMapTransform)),g.alphaTest>0&&(C.alphaTest.value=g.alphaTest)}function o(C,g){C.diffuse.value.copy(g.color),C.opacity.value=g.opacity,C.rotation.value=g.rotation,g.map&&(C.map.value=g.map,P(g.map,C.mapTransform)),g.alphaMap&&(C.alphaMap.value=g.alphaMap,P(g.alphaMap,C.alphaMapTransform)),g.alphaTest>0&&(C.alphaTest.value=g.alphaTest)}function a(C,g){C.specular.value.copy(g.specular),C.shininess.value=Math.max(g.shininess,1e-4)}function c(C,g){g.gradientMap&&(C.gradientMap.value=g.gradientMap)}function w(C,g){C.metalness.value=g.metalness,g.metalnessMap&&(C.metalnessMap.value=g.metalnessMap,P(g.metalnessMap,C.metalnessMapTransform)),C.roughness.value=g.roughness,g.roughnessMap&&(C.roughnessMap.value=g.roughnessMap,P(g.roughnessMap,C.roughnessMapTransform)),g.envMap&&(C.envMapIntensity.value=g.envMapIntensity)}function n(C,g,B){C.ior.value=g.ior,g.diffuseRoughness>0&&(C.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(C.diffuseRoughnessMap.value=g.diffuseRoughnessMap,P(g.diffuseRoughnessMap,C.diffuseRoughnessMapTransform))),g.sheen>0&&(C.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),C.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(C.sheenColorMap.value=g.sheenColorMap,P(g.sheenColorMap,C.sheenColorMapTransform)),g.sheenRoughnessMap&&(C.sheenRoughnessMap.value=g.sheenRoughnessMap,P(g.sheenRoughnessMap,C.sheenRoughnessMapTransform))),g.clearcoat>0&&(C.clearcoat.value=g.clearcoat,C.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(C.clearcoatMap.value=g.clearcoatMap,P(g.clearcoatMap,C.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(C.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,P(g.clearcoatRoughnessMap,C.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(C.clearcoatNormalMap.value=g.clearcoatNormalMap,P(g.clearcoatNormalMap,C.clearcoatNormalMapTransform),C.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===qP&&C.clearcoatNormalScale.value.negate())),g.dispersion>0&&(C.dispersion.value=g.dispersion),g.retroreflectivity>0&&(C.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(C.iridescence.value=g.iridescence,C.iridescenceIOR.value=g.iridescenceIOR,C.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,C.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(C.iridescenceMap.value=g.iridescenceMap,P(g.iridescenceMap,C.iridescenceMapTransform)),g.iridescenceThicknessMap&&(C.iridescenceThicknessMap.value=g.iridescenceThicknessMap,P(g.iridescenceThicknessMap,C.iridescenceThicknessMapTransform))),g.transmission>0&&(C.transmission.value=g.transmission,C.transmissionSamplerMap.value=B.texture,C.transmissionSamplerSize.value.set(B.width,B.height),g.transmissionMap&&(C.transmissionMap.value=g.transmissionMap,P(g.transmissionMap,C.transmissionMapTransform)),C.thickness.value=g.thickness,g.thicknessMap&&(C.thicknessMap.value=g.thicknessMap,P(g.thicknessMap,C.thicknessMapTransform)),C.attenuationDistance.value=g.attenuationDistance,C.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(C.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(C.anisotropyMap.value=g.anisotropyMap,P(g.anisotropyMap,C.anisotropyMapTransform))),C.specularIntensity.value=g.specularIntensity,C.specularColor.value.copy(g.specularColor),g.specularColorMap&&(C.specularColorMap.value=g.specularColorMap,P(g.specularColorMap,C.specularColorMapTransform)),g.specularIntensityMap&&(C.specularIntensityMap.value=g.specularIntensityMap,P(g.specularIntensityMap,C.specularIntensityMapTransform))}function Q(C,g){g.matcap&&(C.matcap.value=g.matcap)}function u(C,g){let B=A.get(g).light;C.referencePosition.value.setFromMatrixPosition(B.matrixWorld),C.nearDistance.value=B.shadow.camera.near,C.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:v,refreshMaterialUniforms:t}}function QB(e,A,P,v){let t={},r={};function s(B,b){let z=b.program;v.uniformBlockBinding(B,z,t[B.id])}function D(B,b){let z=t[B.id];z===void 0&&(Q(B),z=i(B),t[B.id]=z,B.addEventListener("dispose",C));let l=b.program;v.updateUBOMapping(B,l);let I=A.render.frame;r[B.id]!==I&&(o(B),r[B.id]=I)}function i(B){let b=e.createBuffer(),z=B.__size,l=B.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,z,l),e.bindBuffer(e.UNIFORM_BUFFER,null),b}function o(B){let b=t[B.id],z=B.uniforms,l=B.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let I=0,E=z.length;I<E;I++){let T=z[I];if(Array.isArray(T))for(let y=0,M=T.length;y<M;y++)a(T[y],I,y,l);else a(T,I,0,l)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function a(B,b,z,l){if(w(B,b,z,l)===!0){let I=B.__offset,E=B.value;if(Array.isArray(E)){let T=0;for(let y=0;y<E.length;y++){let M=E[y],j=u(M,!0);c(M,B.__data,T),T+=j.storage/Float32Array.BYTES_PER_ELEMENT}}else c(E,B.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,I,B.__data)}}function c(B,b,z){typeof B=="number"||typeof B=="boolean"?b[z]=B:B.isMatrix3?(b[z]=B.elements[0],b[z+1]=B.elements[1],b[z+2]=B.elements[2],b[z+3]=0,b[z+4]=B.elements[3],b[z+5]=B.elements[4],b[z+6]=B.elements[5],b[z+7]=0,b[z+8]=B.elements[6],b[z+9]=B.elements[7],b[z+10]=B.elements[8],b[z+11]=0):ArrayBuffer.isView(B)?b.set(B.subarray(0,b.length-z),z):B.toArray(b,z)}function w(B,b,z,l){let I=B.value,E=b+"_"+z;if(Array.isArray(I)){l[E]===void 0&&(l[E]=[]);let T=l[E],y=!1;for(let M=0;M<I.length;M++)n(I[M],T,M)===!0&&(y=!0);return y}return n(I,l,E)}function n(B,b,z){if(b[z]===void 0)return typeof B=="number"||typeof B=="boolean"?b[z]=B:ArrayBuffer.isView(B)?b[z]=B.slice():b[z]=B.clone(),!0;{let l=b[z];if(typeof B=="number"||typeof B=="boolean"){if(l!==B)return b[z]=B,!0}else{if(ArrayBuffer.isView(B))return!0;if(l.equals(B)===!1)return l.copy(B),!0}}return!1}function Q(B){let b=B.uniforms,z=0,l=16;for(let E=0,T=b.length;E<T;E++){let y=Array.isArray(b[E])?b[E]:[b[E]];for(let M=0,j=y.length;M<j;M++){let S=y[M],m=Array.isArray(S.value)?S.value:[S.value],U=Array.isArray(b[E])||Array.isArray(S.value),Y=z;for(let p=0,V=m.length;p<V;p++){let O=m[p],J=u(O,U),_=z%l,aA=_%J.boundary,MA=_+aA;z+=aA,MA!==0&&l-MA<J.storage&&(z+=l-MA),p===0&&(Y=z),z+=J.storage}let F=S.type==="int"?Int32Array:S.type==="uint"?Uint32Array:Float32Array;S.__data=new F((z-Y)/Float32Array.BYTES_PER_ELEMENT),S.__offset=Y}}let I=z%l;return I>0&&(z+=l-I),B.__size=z,B.__cache={},this}function u(B,b){let z={boundary:0,storage:0};return typeof B=="number"||typeof B=="boolean"?(z.boundary=4,z.storage=4):B.isVector2?(z.boundary=8,z.storage=8):B.isVector3||B.isColor?(z.boundary=16,z.storage=12):B.isVector4?(z.boundary=16,z.storage=16):B.isMatrix3?(z.boundary=16,z.storage=48):B.isMatrix4?(z.boundary=16,z.storage=64):B.isTexture?GA("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(B)?(z.boundary=16,z.storage=B.byteLength):GA("WebGLRenderer: Unsupported uniform value type.",B),b===!0&&(z.boundary=16,z.storage=Math.ceil(z.storage/16)*16),z}function C(B){let b=B.target;b.removeEventListener("dispose",C),e.deleteBuffer(t[b.id]),delete t[b.id],delete r[b.id]}function g(){for(let B in t)e.deleteBuffer(t[B]);t={},r={}}return{bind:s,update:D,dispose:g}}var BB=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),iv=null;function zB(){return iv===null&&(iv=new ze(BB,16,16,Pe,N9),iv.name="DFG_LUT",iv.minFilter=kP,iv.magFilter=kP,iv.wrapS=p9,iv.wrapT=p9,iv.generateMipmaps=!1,iv.needsUpdate=!0),iv}var Lt=class{constructor(A={}){let{canvas:P=b0(),context:v=null,depth:t=!0,stencil:r=!1,alpha:s=!1,antialias:D=!1,premultipliedAlpha:i=!0,preserveDrawingBuffer:o=!1,powerPreference:a="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:w=!1,outputBufferType:n=L9}=A;this.isWebGLRenderer=!0;let Q;if(v!==null){if(typeof WebGLRenderingContext<"u"&&v instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");Q=v.getContextAttributes().alpha}else Q=s;let u=n,C=new Set([is,Ds,ss]),g=new Set([L9,J9,Et,me,es,ts]),B=new Uint32Array(4),b=new Int32Array(4),z={textures:[],min:[],max:[],resolution:[]},l=null,I=null,E=[],T=[],y=null;this.domElement=P,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dv,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,j=!1,S=null,m=null,U=null,Y=null;this._outputColorSpace=BP;let F=0,p=0,V=null,O=-1,J=null,_=new LP,aA=new LP,MA=null,Z=new YA(0),BA=0,UA=P.width,FA=P.height,zA=1,WA=null,hP=null,OA=new LP(0,0,UA,FA),NA=new LP(0,0,UA,FA),sP=!1,vA=new Hv,cA=new j8,nA=!1,hA=!1,uA=new VA,HA=new k,mA=new LP,DP={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},aP=!1;function gP(){return V===null?zA:1}let W=v;function jP(h,G){return P.getContext(h,G)}let vP,uP,DA,yP,pA,KA,x,L,q,eA,AA,sA,wA,N,$,CA,d,PA,X,QA,iA,gA,SA;try{let h={alpha:!0,depth:t,stencil:r,antialias:D,premultipliedAlpha:i,preserveDrawingBuffer:o,powerPreference:a,failIfMajorPerformanceCaveat:c};if("setAttribute"in P&&P.setAttribute("data-engine",`three.js r${"187"}`),P.addEventListener("webglcontextlost",qA,!1),P.addEventListener("webglcontextrestored",PP,!1),P.addEventListener("webglcontextcreationerror",lA,!1),W===null){let G="webgl2";if(W=jP(G,h),W===null)throw jP(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}eP()}catch(h){throw P.removeEventListener("webglcontextlost",qA,!1),P.removeEventListener("webglcontextrestored",PP,!1),P.removeEventListener("webglcontextcreationerror",lA,!1),ZA("WebGLRenderer: "+h.message),h}function eP(){vP=new xC(W),vP.init(),iA=new nB(W,vP),uP=new zC(W,vP,A,iA),DA=new oB(W,vP),uP.reversedDepthBuffer&&w&&DA.buffers.depth.setReversed(!0),m=W.createFramebuffer(),U=W.createFramebuffer(),Y=W.createFramebuffer(),yP=new jC(W),pA=new JQ,KA=new aB(W,vP,DA,pA,uP,iA,yP),x=new UC(M),L=new mc(W),gA=new QC(W,L),q=new yC(W,L,yP,gA),eA=new mC(W,q,L,gA,yP),PA=new YC(W,uP,KA),$=new uC(pA),AA=new HQ(M,x,vP,uP,gA,$),sA=new CB(M,pA),wA=new XQ,N=new eB(vP),d=new CC(M,x,DA,eA,Q,i),CA=new iB(M,eA,uP),SA=new QB(W,yP,uP,DA),X=new BC(W,vP,yP),QA=new fC(W,vP,yP),yP.programs=AA.programs,M.capabilities=uP,M.extensions=vP,M.properties=pA,M.renderLists=wA,M.shadowMap=CA,M.state=DA,M.info=yP}u!==L9&&(y=new pC(u,P.width,P.height,D,t,r));let rA=new Ri(M,W);this.xr=rA,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let h=vP.get("WEBGL_lose_context");h&&h.loseContext()},this.forceContextRestore=function(){let h=vP.get("WEBGL_lose_context");h&&h.restoreContext()},this.getPixelRatio=function(){return zA},this.setPixelRatio=function(h){h!==void 0&&(zA=h,this.setSize(UA,FA,!1))},this.getSize=function(h){return h.set(UA,FA)},this.setSize=function(h,G,H=!0){if(rA.isPresenting){GA("WebGLRenderer: Can't change size while VR device is presenting.");return}UA=h,FA=G,P.width=Math.floor(h*zA),P.height=Math.floor(G*zA),H===!0&&(P.style.width=h+"px",P.style.height=G+"px"),y!==null&&y.setSize(P.width,P.height),this.setViewport(0,0,h,G)},this.getDrawingBufferSize=function(h){return h.set(UA*zA,FA*zA).floor()},this.setDrawingBufferSize=function(h,G,H){UA=h,FA=G,zA=H,P.width=Math.floor(h*H),P.height=Math.floor(G*H),this.setViewport(0,0,h,G)},this.setEffects=function(h){if(u===L9){ZA("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(h){for(let G=0;G<h.length;G++)if(h[G].isOutputPass===!0){GA("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(h||[])},this.getCurrentViewport=function(h){return h.copy(_)},this.getViewport=function(h){return h.copy(OA)},this.setViewport=function(h,G,H,R){h.isVector4?OA.set(h.x,h.y,h.z,h.w):OA.set(h,G,H,R),DA.viewport(_.copy(OA).multiplyScalar(gP()).round())},this.getScissor=function(h){return h.copy(NA)},this.setScissor=function(h,G,H,R){h.isVector4?NA.set(h.x,h.y,h.z,h.w):NA.set(h,G,H,R),DA.scissor(aA.copy(NA).multiplyScalar(gP()).round())},this.getScissorTest=function(){return sP},this.setScissorTest=function(h){DA.setScissorTest(sP=h)},this.setOpaqueSort=function(h){WA=h},this.setTransparentSort=function(h){hP=h},this.getClearColor=function(h){return h.copy(d.getClearColor())},this.setClearColor=function(){d.setClearColor(...arguments)},this.getClearAlpha=function(){return d.getClearAlpha()},this.setClearAlpha=function(){d.setClearAlpha(...arguments)},this.clear=function(h=!0,G=!0,H=!0){let R=0;if(h){let K=!1;if(V!==null){let TA=V.texture.format;K=C.has(TA)}if(K){let TA=V.texture.type,yA=g.has(TA),bA=d.getClearColor(),IA=d.getClearAlpha(),dA=bA.r,XA=bA.g,nP=bA.b;yA?(B[0]=dA,B[1]=XA,B[2]=nP,B[3]=IA,W.clearBufferuiv(W.COLOR,0,B)):(b[0]=dA,b[1]=XA,b[2]=nP,b[3]=IA,W.clearBufferiv(W.COLOR,0,b))}else R|=W.COLOR_BUFFER_BIT}G&&(R|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(R|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R!==0&&W.clear(R)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(h){h.setRenderer(this),S=h},this.dispose=function(){P.removeEventListener("webglcontextlost",qA,!1),P.removeEventListener("webglcontextrestored",PP,!1),P.removeEventListener("webglcontextcreationerror",lA,!1),d.dispose(),wA.dispose(),N.dispose(),KA.dispose(),pA.dispose(),x.dispose(),eA.dispose(),q.dispose(),gA.dispose(),SA.dispose(),AA.dispose(),rA.dispose(),rA.removeEventListener("sessionstart",Wo),rA.removeEventListener("sessionend",So),se.stop()};function qA(h){h.preventDefault(),Xt("WebGLRenderer: Context Lost."),j=!0}function PP(){Xt("WebGLRenderer: Context Restored."),j=!1;let h=yP.autoReset,G=CA.enabled,H=CA.autoUpdate,R=CA.needsUpdate,K=CA.type;eP(),yP.autoReset=h,CA.enabled=G,CA.autoUpdate=H,CA.needsUpdate=R,CA.type=K}function lA(h){ZA("WebGLRenderer: A WebGL context could not be created. Reason: ",h.statusMessage)}function lP(h){let G=h.target;G.removeEventListener("dispose",lP),_P(G)}function _P(h){Gv(h),pA.remove(h)}function Gv(h){let G=pA.get(h).programs;G!==void 0&&(G.forEach(function(H){AA.releaseProgram(H)}),h.isShaderMaterial&&AA.releaseShaderCache(h))}this.renderBufferDirect=function(h,G,H,R,K,TA){G===null&&(G=DP);let yA=K.isMesh&&K.matrixWorld.determinantAffine()<0,bA=$n(h,G,H,R,K);DA.setMaterial(R,yA);let IA=H.index,dA=1;if(R.wireframe===!0){if(IA=q.getWireframeAttribute(H),IA===void 0)return;dA=2}let XA=H.drawRange,nP=H.attributes.position,fA=XA.start*dA,cP=(XA.start+XA.count)*dA;TA!==null&&(fA=Math.max(fA,TA.start*dA),cP=Math.min(cP,(TA.start+TA.count)*dA)),IA!==null?(fA=Math.max(fA,0),cP=Math.min(cP,IA.count)):nP!=null&&(fA=Math.max(fA,0),cP=Math.min(cP,nP.count));let ZP=cP-fA;if(ZP<0||ZP===1/0)return;gA.setup(K,R,bA,H,IA);let fP,MP=X;if(IA!==null&&(fP=L.get(IA),MP=QA,MP.setIndex(fP)),K.isMesh)R.wireframe===!0?(DA.setLineWidth(R.wireframeLinewidth*gP()),MP.setMode(W.LINES)):MP.setMode(W.TRIANGLES);else if(K.isLine){let D9=R.linewidth;D9===void 0&&(D9=1),DA.setLineWidth(D9*gP()),K.isLineSegments?MP.setMode(W.LINES):K.isLineLoop?MP.setMode(W.LINE_LOOP):MP.setMode(W.LINE_STRIP)}else K.isPoints?MP.setMode(W.POINTS):K.isSprite&&MP.setMode(W.TRIANGLES);if(K.isBatchedMesh)if(vP.get("WEBGL_multi_draw"))MP.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let D9=K._multiDrawStarts,jA=K._multiDrawCounts,w9=K._multiDrawCount,zP=IA?L.get(IA).bytesPerElement:1,De=pA.get(R).currentProgram.getUniforms();for(let i9=0;i9<w9;i9++)De.setValue(W,"_gl_DrawID",i9),MP.render(D9[i9]/zP,jA[i9])}else if(K.isInstancedMesh)MP.renderInstances(fA,ZP,K.count);else if(H.isInstancedBufferGeometry){let D9=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,jA=Math.min(H.instanceCount,D9);MP.renderInstances(fA,ZP,jA)}else MP.render(fA,ZP)};function ko(h,G,H,R){S!==null&&h.isNodeMaterial&&S.setObject(R,h),nA===!0&&$.setState(h,H,!1),h.transparent===!0&&h.side===xP&&h.forceSinglePass===!1?(h.side=qP,h.needsUpdate=!0,dt(h,G,R),h.side=H9,h.needsUpdate=!0,dt(h,G,R),h.side=xP):dt(h,G,R)}this.compile=function(h,G,H=null){H===null&&(H=h),S!==null&&S.renderStart(h,G,H),I=N.get(H),I.init(G),T.push(I),H.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(I.pushLight(K),K.castShadow&&I.pushShadow(K))}),h!==H&&h.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(I.pushLight(K),K.castShadow&&I.pushShadow(K))}),I.setupLights(),S!==null&&S.updateLights(I.state.lightsArray),hA=this.localClippingEnabled,nA=$.init(this.clippingPlanes,hA),nA===!0&&$.setGlobalState(this.clippingPlanes,G),S!==null&&CA.render(I.state.shadowsArray,H,G);let R=new Set;return h.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let TA=K.material;if(TA)if(Array.isArray(TA))for(let yA=0;yA<TA.length;yA++){let bA=TA[yA];ko(bA,H,G,K),R.add(bA)}else ko(TA,H,G,K),R.add(TA)}),I=T.pop(),S!==null&&S.renderEnd(),R},this.compileAsync=function(h,G,H=null){let R=this.compile(h,G,H);return new Promise(K=>{function TA(){if(R.forEach(function(yA){let IA=pA.get(yA).currentProgram;(IA===void 0||IA.isReady())&&R.delete(yA)}),R.size===0){K(h);return}setTimeout(TA,10)}vP.get("KHR_parallel_shader_compile")!==null?TA():setTimeout(TA,10)})};let nD=null;function Xn(h){nD&&nD(h)}function Wo(){se.stop()}function So(){se.start()}let se=new $0;se.setAnimationLoop(Xn),typeof self<"u"&&se.setContext(self),this.setAnimationLoop=function(h){nD=h,rA.setAnimationLoop(h),h===null?se.stop():se.start()},rA.addEventListener("sessionstart",Wo),rA.addEventListener("sessionend",So),this.render=function(h,G){if(G!==void 0&&G.isCamera!==!0){ZA("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;S!==null&&S.renderStart(h,G);let H=rA.enabled===!0&&rA.isPresenting===!0,R=y!==null&&(V===null||H)&&y.begin(M,V);if(h.matrixWorldAutoUpdate===!0&&h.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),rA.enabled===!0&&rA.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(rA.cameraAutoUpdate===!0&&rA.updateCamera(G),G=rA.getCamera()),h.isScene===!0&&h.onBeforeRender(M,h,G,V),I=N.get(h,T.length),I.init(G),I.state.textureUnits=KA.getTextureUnits(),T.push(I),uA.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?cA.setFromArrayCamera(G):vA.setFromProjectionMatrix(uA,G9,G.reversedDepth),hA=this.localClippingEnabled,nA=$.init(this.clippingPlanes,hA),l=wA.get(h,E.length),l.init(),E.push(l),this.info.render.frame++,rA.enabled===!0&&rA.isPresenting===!0){let yA=M.xr.getDepthSensingMesh();yA!==null&&cD(yA,G,-1/0,M.sortObjects)}cD(h,G,0,M.sortObjects),l.finish(),S!==null&&S.updateLights(I.state.lightsArray),M.sortObjects===!0&&l.sort(WA,hP),aP=rA.enabled===!1||rA.isPresenting===!1||rA.hasDepthSensing()===!1,aP&&d.addToRenderList(l,h),this.info.autoReset===!0&&this.info.reset(),nA===!0&&$.beginShadows();let K=I.state.shadowsArray;if(CA.render(K,h,G),nA===!0&&$.endShadows(),(R&&y.hasRenderPass())===!1){let yA=l.opaque,bA=l.transmissive;if(I.setupLights(),G.isArrayCamera){let IA=G.cameras;if(bA.length>0)for(let dA=0,XA=IA.length;dA<XA;dA++){let nP=IA[dA];Oo(yA,bA,h,nP)}aP&&d.render(h);for(let dA=0,XA=IA.length;dA<XA;dA++){let nP=IA[dA];Fo(l,h,nP,nP.viewport)}}else bA.length>0&&Oo(yA,bA,h,G),aP&&d.render(h),Fo(l,h,G)}V!==null&&p===0&&(KA.updateMultisampleRenderTarget(V),KA.updateRenderTargetMipmap(V)),R&&y.end(M),h.isScene===!0&&h.onAfterRender(M,h,G),gA.resetDefaultState(),O=-1,J=null,T.pop(),T.length>0?(I=T[T.length-1],KA.setTextureUnits(I.state.textureUnits),nA===!0&&$.setGlobalState(M.clippingPlanes,I.state.camera)):I=null,E.pop(),E.length>0?l=E[E.length-1]:l=null,S!==null&&S.renderEnd()};function cD(h,G,H,R){if(h.visible===!1)return;if(h.layers.test(G.layers)){if(h.isGroup)H=h.renderOrder;else if(h.isLOD)h.autoUpdate===!0&&h.update(G);else if(h.isLight)I.pushLight(h),h.castShadow&&I.pushShadow(h);else if(h.isSprite){let yA=G.isArrayCamera?cA:vA;if(!h.frustumCulled||h.intersectsFrustum(yA)){R&&mA.setFromMatrixPosition(h.matrixWorld).applyMatrix4(uA);let bA=eA.update(h),IA=h.material;IA.visible&&l.push(h,bA,IA,H,mA.z,null,G)}}else if(h.isMesh||h.isLine||h.isPoints){let yA=G.isArrayCamera?cA:vA;if(!h.frustumCulled||h.intersectsFrustum(yA)){let bA=eA.update(h),IA=h.material;if(R&&(h.boundingSphere!==void 0?(h.boundingSphere===null&&h.computeBoundingSphere(),mA.copy(h.boundingSphere.center)):(bA.boundingSphere===null&&bA.computeBoundingSphere(),mA.copy(bA.boundingSphere.center)),mA.applyMatrix4(h.matrixWorld).applyMatrix4(uA)),Array.isArray(IA)){let dA=bA.groups;for(let XA=0,nP=dA.length;XA<nP;XA++){let fA=dA[XA],cP=IA[fA.materialIndex];cP&&cP.visible&&l.push(h,bA,cP,H,mA.z,fA,G)}}else IA.visible&&l.push(h,bA,IA,H,mA.z,null,G)}}}let TA=h.children;for(let yA=0,bA=TA.length;yA<bA;yA++)cD(TA[yA],G,H,R)}function Fo(h,G,H,R){let{opaque:K,transmissive:TA,transparent:yA}=h;I.setupLightsView(H),nA===!0&&$.setGlobalState(M.clippingPlanes,H),R&&DA.viewport(_.copy(R)),K.length>0&&Kr(K,G,H),TA.length>0&&Kr(TA,G,H),yA.length>0&&Kr(yA,G,H),DA.buffers.depth.setTest(!0),DA.buffers.depth.setMask(!0),DA.buffers.color.setMask(!0),DA.setPolygonOffset(!1)}function Oo(h,G,H,R){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[R.id]===void 0){let fA=vP.has("EXT_color_buffer_half_float")||vP.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[R.id]=new x9(1,1,{generateMipmaps:!0,type:fA?N9:L9,minFilter:P9,samples:Math.max(4,uP.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tP.workingColorSpace})}let TA=I.state.transmissionRenderTarget[R.id],yA=R.viewport||_;TA.setSize(yA.z*M.transmissionResolutionScale,yA.w*M.transmissionResolutionScale);let bA=M.getRenderTarget(),IA=M.getActiveCubeFace(),dA=M.getActiveMipmapLevel();M.setRenderTarget(TA),M.getClearColor(Z),BA=M.getClearAlpha(),BA<1&&M.setClearColor(16777215,.5),M.clear(),aP&&d.render(H);let XA=M.toneMapping;M.toneMapping=Dv;let nP=R.viewport;if(R.viewport!==void 0&&(R.viewport=void 0),I.setupLightsView(R),nA===!0&&$.setGlobalState(M.clippingPlanes,R),Kr(h,H,R),KA.updateMultisampleRenderTarget(TA),KA.updateRenderTargetMipmap(TA),vP.has("WEBGL_multisampled_render_to_texture")===!1){let fA=!1;for(let cP=0,ZP=G.length;cP<ZP;cP++){let fP=G[cP],{object:MP,geometry:D9,material:jA,group:w9}=fP;if(jA.side===xP&&MP.layers.test(R.layers)){let zP=jA.side;jA.side=qP,jA.needsUpdate=!0,qo(MP,H,R,D9,jA,w9),jA.side=zP,jA.needsUpdate=!0,fA=!0}}fA===!0&&(KA.updateMultisampleRenderTarget(TA),KA.updateRenderTargetMipmap(TA))}M.setRenderTarget(bA,IA,dA),M.setClearColor(Z,BA),nP!==void 0&&(R.viewport=nP),M.toneMapping=XA}function Kr(h,G,H){let R=G.isScene===!0?G.overrideMaterial:null;for(let K=0,TA=h.length;K<TA;K++){let yA=h[K],{object:bA,geometry:IA,group:dA}=yA,XA=yA.material;XA.allowOverride===!0&&R!==null&&(XA=R),bA.layers.test(H.layers)&&qo(bA,G,H,IA,XA,dA)}}function qo(h,G,H,R,K,TA){S!==null&&K.isNodeMaterial&&S.setObject(h,K),h.onBeforeRender(M,G,H,R,K,TA),h.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,h.matrixWorld),h.normalMatrix.getNormalMatrix(h.modelViewMatrix),K.onBeforeRender(M,G,H,R,h,TA),K.transparent===!0&&K.side===xP&&K.forceSinglePass===!1?(K.side=qP,K.needsUpdate=!0,M.renderBufferDirect(H,G,R,K,h,TA),K.side=H9,K.needsUpdate=!0,M.renderBufferDirect(H,G,R,K,h,TA),K.side=xP):M.renderBufferDirect(H,G,R,K,h,TA),h.onAfterRender(M,G,H,R,K,TA)}function Ro(h){let G=0;for(let H of h)H.texture!==null&&G++;return G}function dt(h,G,H){G.isScene!==!0&&(G=DP);let R=pA.get(h),K=I.state.lights,TA=I.state.shadowsArray,yA=K.state.version,bA=AA.getParameters(h,K.state,TA,G,H,I.state.lightProbeGridArray),IA=AA.getProgramCacheKey(bA),dA=R.programs;R.environment=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?G.environment:null,R.fog=G.fog;let XA=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap;R.envMap=x.get(h.envMap||R.environment,XA),R.envMapRotation=R.environment!==null&&h.envMap===null?G.environmentRotation:h.envMapRotation,dA===void 0&&(h.addEventListener("dispose",lP),dA=new Map,R.programs=dA,R.programVariants=new Map);let nP=dA.get(IA);if(nP!==void 0){if(R.currentProgram===nP&&R.lightsStateVersion===yA)return Zo(h,bA),nP}else bA.uniforms=AA.getUniforms(h),S!==null&&h.isNodeMaterial&&S.build(h,H,bA),h.onBeforeCompile(bA,M),nP=AA.acquireProgram(bA,IA),dA.set(IA,nP),R.uniforms=bA.uniforms;let fA=R.uniforms;return(!h.isShaderMaterial&&!h.isRawShaderMaterial||h.clipping===!0)&&(fA.clippingPlanes=$.uniform),Zo(h,bA),R.needsLights=P7(h),R.lightsStateVersion=yA,R.needsLights&&(fA.ambientLightColor.value=K.state.ambient,fA.lightProbe.value=K.state.probe,fA.sunLights.value=K.state.sun,fA.sunLightShadows.value=K.state.sunShadow,fA.directionalLights.value=K.state.directional,fA.directionalLightShadows.value=K.state.directionalShadow,fA.spotLights.value=K.state.spot,fA.spotLightShadows.value=K.state.spotShadow,fA.rectAreaLights.value=K.state.rectArea,fA.ltc_1.value=K.state.rectAreaLTC1,fA.ltc_2.value=K.state.rectAreaLTC2,fA.pointLights.value=K.state.point,fA.pointLightShadows.value=K.state.pointShadow,fA.hemisphereLights.value=K.state.hemi,fA.sunShadowMatrix.value=K.state.sunShadowMatrix,fA.sunShadowCascade.value=K.state.sunShadowCascade,fA.directionalShadowMatrix.value=K.state.directionalShadowMatrix,fA.spotLightMatrix.value=K.state.spotLightMatrix,fA.spotLightMap.value=K.state.spotLightMap,fA.pointShadowMatrix.value=K.state.pointShadowMatrix),R.numLightProbeGrids=Ro(I.state.lightProbeGridArray),R.currentProgram=nP,R.uniformsList=null,nP}function _n(h,G,H,R,K){let TA=pA.get(h),yA=TA.currentProgram.id+","+R+","+K,bA=TA.programVariants.get(yA);return bA===void 0?(bA=dt(h,G,H),TA.programVariants.set(yA,bA)):(TA.currentProgram=bA,TA.uniformsList=null,TA.outputColorSpace=R,TA.toneMapping=K),bA}function Ko(h){if(h.uniformsList===null){let G=h.currentProgram.getUniforms();h.uniformsList=lt.seqWithValue(G.seq,h.uniforms)}return h.uniformsList}function Zo(h,G){let H=pA.get(h);H.outputColorSpace=G.outputColorSpace,H.batching=G.batching,H.batchingColor=G.batchingColor,H.instancing=G.instancing,H.instancingColor=G.instancingColor,H.instancingMorph=G.instancingMorph,H.skinning=G.skinning,H.morphTargets=G.morphTargets,H.morphNormals=G.morphNormals,H.morphColors=G.morphColors,H.morphTargetsCount=G.morphTargetsCount,H.numClippingPlanes=G.numClippingPlanes,H.numIntersection=G.numClipIntersection,H.vertexAlphas=G.vertexAlphas,H.vertexTangents=G.vertexTangents,H.toneMapping=G.toneMapping}function $n(h,G,H,R,K){G.isScene!==!0&&(G=DP),KA.resetTextureUnits();let TA=G.fog,yA=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,bA=V===null?M.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:tP.workingColorSpace,IA=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap,dA=x.get(R.envMap||yA,IA),XA=R.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,nP=!!H.attributes.tangent&&(!!R.normalMap||R.anisotropy>0),fA=!!H.morphAttributes.position,cP=!!H.morphAttributes.normal,ZP=!!H.morphAttributes.color,fP=Dv;R.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(fP=M.toneMapping);let MP=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,D9=MP!==void 0?MP.length:0,jA=pA.get(R),w9=I.state.lights;if(nA===!0&&(hA===!0||h!==J)){let dP=h===J&&R.id===O;$.setState(R,h,dP)}let zP=!1,De=!1;R.version===jA.__version?jA.needsLights&&jA.lightsStateVersion!==w9.state.version||K.isBatchedMesh&&jA.batching===!1||!K.isBatchedMesh&&jA.batching===!0||K.isBatchedMesh&&jA.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&jA.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&jA.instancing===!1||!K.isInstancedMesh&&jA.instancing===!0||K.isSkinnedMesh&&jA.skinning===!1||!K.isSkinnedMesh&&jA.skinning===!0||K.isInstancedMesh&&jA.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&jA.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&jA.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&jA.instancingMorph===!1&&K.morphTexture!==null||jA.envMap!==dA||R.fog===!0&&jA.fog!==TA||jA.numClippingPlanes!==void 0&&(jA.numClippingPlanes!==$.numPlanes||jA.numIntersection!==$.numIntersection)||jA.vertexAlphas!==XA||jA.vertexTangents!==nP||jA.morphTargets!==fA||jA.morphNormals!==cP||jA.morphColors!==ZP||jA.morphTargetsCount!==D9||jA.numLightProbeGrids!==Ro(I.state.lightProbeGridArray)?zP=!0:(jA.outputColorSpace!==bA||jA.toneMapping!==fP)&&(De=!0):(zP=!0,jA.__version=R.version);let i9=jA.currentProgram;(zP===!0||De===!0)&&(i9=De===!0?_n(R,G,K,bA,fP):dt(R,G,K),S&&R.isNodeMaterial&&S.onUpdateProgram(R,i9,jA));let Zr=!1,kv=!1,ie=!1,QP=i9.getUniforms(),v9=jA.uniforms;if(DA.useProgram(i9.program)&&(Zr=!0,kv=!0,ie=!0),R.id!==O&&(O=R.id,kv=!0),Zr||J!==h){DA.buffers.depth.getReversed()&&h.reversedDepth!==!0&&(h._reversedDepth=!0,h.updateProjectionMatrix()),QP.setValue(W,"projectionMatrix",h.projectionMatrix),QP.setValue(W,"viewMatrix",h.matrixWorldInverse);let $P=QP.map.cameraPosition;$P!==void 0&&$P.setValue(W,HA.setFromMatrixPosition(h.matrixWorld)),uP.logarithmicDepthBuffer&&QP.setValue(W,"logDepthBufFC",2/(Math.log(h.far+1)/Math.LN2)),(R.isMeshPhongMaterial||R.isMeshToonMaterial||R.isMeshLambertMaterial||R.isMeshBasicMaterial||R.isMeshStandardMaterial||R.isShaderMaterial)&&QP.setValue(W,"isOrthographic",h.isOrthographicCamera===!0),J!==h&&(J=h,kv=!0,ie=!0)}if(jA.needsLights&&(w9.state.sunShadowMap.length>0&&QP.setValue(W,"sunShadowMap",w9.state.sunShadowMap,KA),w9.state.directionalShadowMap.length>0&&QP.setValue(W,"directionalShadowMap",w9.state.directionalShadowMap,KA),w9.state.spotShadowMap.length>0&&QP.setValue(W,"spotShadowMap",w9.state.spotShadowMap,KA),w9.state.pointShadowMap.length>0&&QP.setValue(W,"pointShadowMap",w9.state.pointShadowMap,KA)),K.isSkinnedMesh){QP.setOptional(W,K,"bindMatrix"),QP.setOptional(W,K,"bindMatrixInverse");let dP=K.skeleton;dP&&(dP.boneTexture===null&&dP.computeBoneTexture(),QP.setValue(W,"boneTexture",dP.boneTexture,KA))}K.isBatchedMesh&&(QP.setOptional(W,K,"batchingTexture"),QP.setValue(W,"batchingTexture",K._matricesTexture,KA),QP.setOptional(W,K,"batchingIdTexture"),QP.setValue(W,"batchingIdTexture",K._indirectTexture,KA),QP.setOptional(W,K,"batchingColorTexture"),K._colorsTexture!==null&&QP.setValue(W,"batchingColorTexture",K._colorsTexture,KA));let O9=H.morphAttributes;if((O9.position!==void 0||O9.normal!==void 0||O9.color!==void 0)&&PA.update(K,H,i9),(kv||jA.receiveShadow!==K.receiveShadow)&&(jA.receiveShadow=K.receiveShadow,QP.setValue(W,"receiveShadow",K.receiveShadow)),(R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial)&&R.envMap===null&&G.environment!==null&&(v9.envMapIntensity.value=G.environmentIntensity),v9.dfgLUT!==void 0&&(v9.dfgLUT.value=zB()),kv){if(QP.setValue(W,"toneMappingExposure",M.toneMappingExposure),jA.needsLights&&A7(v9,ie),TA&&R.fog===!0&&sA.refreshFogUniforms(v9,TA),sA.refreshMaterialUniforms(v9,R,zA,FA,I.state.transmissionRenderTarget[h.id]),jA.needsLights&&jA.numLightProbeGrids>0){let dP=z,$P=0;for(let gv of I.state.lightProbeGridArray)gv.texture!==null&&(dP.textures[$P]=gv.texture,dP.min[$P]=gv.boundingBox.min,dP.max[$P]=gv.boundingBox.max,dP.resolution[$P]=gv.resolution,$P++);for(let gv in dP)dP[gv].length=$P;v9.probesSH.value=dP.textures,v9.probesMin.value=dP.min,v9.probesMax.value=dP.max,v9.probesResolution.value=dP.resolution}lt.upload(W,Ko(jA),v9,KA)}if(R.isShaderMaterial&&R.uniformsNeedUpdate===!0&&(lt.upload(W,Ko(jA),v9,KA),R.uniformsNeedUpdate=!1),R.isSpriteMaterial&&QP.setValue(W,"center",K.center),QP.setValue(W,"modelViewMatrix",K.modelViewMatrix),QP.setValue(W,"normalMatrix",K.normalMatrix),QP.setValue(W,"modelMatrix",K.matrixWorld),R.uniformsGroups!==void 0){let dP=R.uniformsGroups;for(let $P=0,gv=dP.length;$P<gv;$P++){let Ho=dP[$P];SA.update(Ho,i9),SA.bind(Ho,i9)}}return i9}function A7(h,G){h.ambientLightColor.needsUpdate=G,h.lightProbe.needsUpdate=G,h.sunLights.needsUpdate=G,h.sunLightShadows.needsUpdate=G,h.directionalLights.needsUpdate=G,h.directionalLightShadows.needsUpdate=G,h.pointLights.needsUpdate=G,h.pointLightShadows.needsUpdate=G,h.spotLights.needsUpdate=G,h.spotLightShadows.needsUpdate=G,h.rectAreaLights.needsUpdate=G,h.hemisphereLights.needsUpdate=G}function P7(h){return h.isMeshLambertMaterial||h.isMeshToonMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isShadowMaterial||h.isShaderMaterial&&h.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return p},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(h,G,H){let R=pA.get(h);R.__autoAllocateDepthBuffer=h.resolveDepthBuffer===!1,R.__autoAllocateDepthBuffer===!1&&(R.__useRenderToTexture=!1),pA.get(h.texture).__webglTexture=G,pA.get(h.depthTexture).__webglTexture=R.__autoAllocateDepthBuffer?void 0:H,R.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(h,G){let H=pA.get(h);H.__webglFramebuffer=G,H.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(h,G=0,H=0){V=h,F=G,p=H;let R=null,K=!1,TA=!1;if(h){let bA=pA.get(h);if(bA.__useDefaultFramebuffer!==void 0){DA.bindFramebuffer(W.FRAMEBUFFER,bA.__webglFramebuffer),_.copy(h.viewport),aA.copy(h.scissor),MA=h.scissorTest,DA.viewport(_),DA.scissor(aA),DA.setScissorTest(MA),O=-1;return}else if(bA.__webglFramebuffer===void 0)KA.setupRenderTarget(h);else if(bA.__hasExternalTextures)KA.rebindTextures(h,pA.get(h.texture).__webglTexture,pA.get(h.depthTexture).__webglTexture);else if(h.depthBuffer){let XA=h.depthTexture;if(bA.__boundDepthTexture!==XA){if(XA!==null&&pA.has(XA)&&(h.width!==XA.image.width||h.height!==XA.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");KA.setupDepthRenderbuffer(h)}}let IA=h.texture;(IA.isData3DTexture||IA.isDataArrayTexture||IA.isCompressedArrayTexture)&&(TA=!0);let dA=pA.get(h).__webglFramebuffer;h.isWebGLCubeRenderTarget?(Array.isArray(dA[G])?R=dA[G][H]:R=dA[G],K=!0):h.samples>0&&KA.useMultisampledRTT(h)===!1?R=pA.get(h).__webglMultisampledFramebuffer:Array.isArray(dA)?R=dA[H]:R=dA,_.copy(h.viewport),aA.copy(h.scissor),MA=h.scissorTest}else _.copy(OA).multiplyScalar(zA).floor(),aA.copy(NA).multiplyScalar(zA).floor(),MA=sP;if(H!==0&&(R=m),DA.bindFramebuffer(W.FRAMEBUFFER,R)&&DA.drawBuffers(h,R),DA.viewport(_),DA.scissor(aA),DA.setScissorTest(MA),K){let bA=pA.get(h.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+G,bA.__webglTexture,H)}else if(TA){let bA=G;for(let IA=0;IA<h.textures.length;IA++){let dA=pA.get(h.textures[IA]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+IA,dA.__webglTexture,H,bA)}}else if(h!==null&&H!==0){let bA=pA.get(h.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,bA.__webglTexture,H)}O=-1};function Vo(h){let G=pA.get(h);return(G.__readFormat!==h.format||G.__readType!==h.type)&&(G.__readFormat=h.format,G.__readType=h.type,G.__formatReadable=uP.textureFormatReadable(h.format),G.__typeReadable=uP.textureTypeReadable(h.type)),G}this.readRenderTargetPixels=function(h,G,H,R,K,TA,yA,bA=0){if(!(h&&h.isWebGLRenderTarget)){ZA("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let IA=pA.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&yA!==void 0&&(IA=IA[yA],Array.isArray(IA)&&(IA=IA[0])),IA){DA.bindFramebuffer(W.FRAMEBUFFER,IA);try{let dA=h.textures[bA],XA=dA.format,nP=dA.type;h.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+bA);let fA=Vo(dA);if(fA.__formatReadable===!1){ZA("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fA.__typeReadable===!1){ZA("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=h.width-R&&H>=0&&H<=h.height-K&&W.readPixels(G,H,R,K,iA.convert(XA),iA.convert(nP),TA)}finally{let dA=V!==null?pA.get(V).__webglFramebuffer:null;DA.bindFramebuffer(W.FRAMEBUFFER,dA)}}},this.readRenderTargetPixelsAsync=async function(h,G,H,R,K,TA,yA,bA=0){if(!(h&&h.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let IA=pA.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&yA!==void 0&&(IA=IA[yA],Array.isArray(IA)&&(IA=IA[0])),IA)if(G>=0&&G<=h.width-R&&H>=0&&H<=h.height-K){DA.bindFramebuffer(W.FRAMEBUFFER,IA);let dA=h.textures[bA],XA=dA.format,nP=dA.type;h.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+bA);let fA=Vo(dA);if(fA.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fA.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let cP=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,cP),W.bufferData(W.PIXEL_PACK_BUFFER,TA.byteLength,W.STREAM_READ),W.readPixels(G,H,R,K,iA.convert(XA),iA.convert(nP),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let ZP=V!==null?pA.get(V).__webglFramebuffer:null;DA.bindFramebuffer(W.FRAMEBUFFER,ZP);let fP=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await T0(W,fP,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,cP),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,TA),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(cP),W.deleteSync(fP),TA}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(h,G=null,H=0){let R=Math.pow(2,-H),K=Math.floor(h.image.width*R),TA=Math.floor(h.image.height*R),yA=G!==null?G.x:0,bA=G!==null?G.y:0;KA.setTexture2D(h,0),W.copyTexSubImage2D(W.TEXTURE_2D,H,0,0,yA,bA,K,TA),DA.unbindTexture()},this.copyTextureToTexture=function(h,G,H=null,R=null,K=0,TA=0){let yA,bA,IA,dA,XA,nP,fA,cP,ZP,fP=h.isCompressedTexture?h.mipmaps[TA]:h.image;if(H!==null)yA=H.max.x-H.min.x,bA=H.max.y-H.min.y,IA=H.isBox3?H.max.z-H.min.z:1,dA=H.min.x,XA=H.min.y,nP=H.isBox3?H.min.z:0;else{let QP=Math.pow(2,-K);yA=Math.floor(fP.width*QP),bA=Math.floor(fP.height*QP),h.isDataArrayTexture?IA=fP.depth:h.isData3DTexture?IA=Math.floor(fP.depth*QP):IA=1,dA=0,XA=0,nP=0}R!==null?(fA=R.x,cP=R.y,ZP=R.z):(fA=0,cP=0,ZP=0);let MP=iA.convert(G.format),D9=iA.convert(G.type),jA;G.isData3DTexture?(KA.setTexture3D(G,0),jA=W.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(KA.setTexture2DArray(G,0),jA=W.TEXTURE_2D_ARRAY):(KA.setTexture2D(G,0),jA=W.TEXTURE_2D),DA.activeTexture(W.TEXTURE0),DA.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,G.flipY),DA.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),DA.pixelStorei(W.UNPACK_ALIGNMENT,G.unpackAlignment);let w9=DA.getParameter(W.UNPACK_ROW_LENGTH),zP=DA.getParameter(W.UNPACK_IMAGE_HEIGHT),De=DA.getParameter(W.UNPACK_SKIP_PIXELS),i9=DA.getParameter(W.UNPACK_SKIP_ROWS),Zr=DA.getParameter(W.UNPACK_SKIP_IMAGES);DA.pixelStorei(W.UNPACK_ROW_LENGTH,fP.width),DA.pixelStorei(W.UNPACK_IMAGE_HEIGHT,fP.height),DA.pixelStorei(W.UNPACK_SKIP_PIXELS,dA),DA.pixelStorei(W.UNPACK_SKIP_ROWS,XA),DA.pixelStorei(W.UNPACK_SKIP_IMAGES,nP);let kv=h.isDataArrayTexture||h.isData3DTexture,ie=G.isDataArrayTexture||G.isData3DTexture;if(h.isDepthTexture){let QP=pA.get(h),v9=pA.get(G),O9=pA.get(QP.__renderTarget),dP=pA.get(v9.__renderTarget);DA.bindFramebuffer(W.READ_FRAMEBUFFER,O9.__webglFramebuffer),DA.bindFramebuffer(W.DRAW_FRAMEBUFFER,dP.__webglFramebuffer);for(let $P=0;$P<IA;$P++)kv&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,pA.get(h).__webglTexture,K,nP+$P),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,pA.get(G).__webglTexture,TA,ZP+$P)),W.blitFramebuffer(dA,XA,dA+yA,XA+bA,fA,cP,fA+yA,cP+bA,W.DEPTH_BUFFER_BIT,W.NEAREST);DA.bindFramebuffer(W.READ_FRAMEBUFFER,null),DA.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(K!==0||h.isRenderTargetTexture||pA.has(h)){let QP=pA.get(h),v9=pA.get(G);DA.bindFramebuffer(W.READ_FRAMEBUFFER,U),DA.bindFramebuffer(W.DRAW_FRAMEBUFFER,Y);for(let O9=0;O9<IA;O9++)kv?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,QP.__webglTexture,K,nP+O9):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,QP.__webglTexture,K),ie?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,v9.__webglTexture,TA,ZP+O9):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,v9.__webglTexture,TA),K!==0?W.blitFramebuffer(dA,XA,dA+yA,XA+bA,fA,cP,fA+yA,cP+bA,W.COLOR_BUFFER_BIT,W.NEAREST):ie?W.copyTexSubImage3D(jA,TA,fA,cP,ZP+O9,dA,XA,yA,bA):W.copyTexSubImage2D(jA,TA,fA,cP,dA,XA,yA,bA);DA.bindFramebuffer(W.READ_FRAMEBUFFER,null),DA.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ie?h.isDataTexture||h.isData3DTexture?W.texSubImage3D(jA,TA,fA,cP,ZP,yA,bA,IA,MP,D9,fP.data):G.isCompressedArrayTexture?W.compressedTexSubImage3D(jA,TA,fA,cP,ZP,yA,bA,IA,MP,fP.data):W.texSubImage3D(jA,TA,fA,cP,ZP,yA,bA,IA,MP,D9,fP):h.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,TA,fA,cP,yA,bA,MP,D9,fP.data):h.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,TA,fA,cP,fP.width,fP.height,MP,fP.data):W.texSubImage2D(W.TEXTURE_2D,TA,fA,cP,yA,bA,MP,D9,fP);DA.pixelStorei(W.UNPACK_ROW_LENGTH,w9),DA.pixelStorei(W.UNPACK_IMAGE_HEIGHT,zP),DA.pixelStorei(W.UNPACK_SKIP_PIXELS,De),DA.pixelStorei(W.UNPACK_SKIP_ROWS,i9),DA.pixelStorei(W.UNPACK_SKIP_IMAGES,Zr),TA===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&W.generateMipmap(jA),DA.unbindTexture()},this.initRenderTarget=function(h){pA.get(h).__webglFramebuffer===void 0&&KA.setupRenderTarget(h)},this.initTexture=function(h){h.isCubeTexture?KA.setTextureCube(h,0):h.isData3DTexture?KA.setTexture3D(h,0):h.isDataArrayTexture||h.isCompressedArrayTexture?KA.setTexture2DArray(h,0):KA.setTexture2D(h,0),DA.unbindTexture()},this.resetState=function(){F=0,p=0,V=null,DA.reset(),gA.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return G9}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(A){this._outputColorSpace=A;let P=this.getContext();P.drawingBufferColorSpace=tP._getDrawingBufferColorSpace(A),P.unpackColorSpace=tP._getUnpackColorSpace()}};var uB=Math.PI*2,tA=(e,A,P)=>new k(e,A,P),HP=(e,A=0,P=1)=>Math.max(A,Math.min(P,e)),_A=e=>(e=HP(e),e*e*(3-2*e)),Mt=(e,A,P)=>e+(A-e)*P,EA=e=>{let A=Math.sin(e*94.473+13.7)*43758.5453;return A-Math.floor(A)};function RA(e,A=0,P=0,v=0){let t=new C9;return t.position.set(A,P,v),e.add(t),t}var kA=(e,A)=>new j9({color:e,map:A??null}),I9=e=>new OP({color:e}),bB=new Xv;function TP(e,A,P,v,t,r){let s=new e9(A,P);return s.position.set(v,t,r),e.add(s),s}function f(e,A,P,v,t,r,s,D){let i=TP(e,bB,A,P,v,t);return i.scale.set(r,s,D),i}function mv(e,A,P,v,t,r,s,D,i=12){let o=TP(e,new f9(1,i,8),A,P,v,t);return o.scale.set(r,s,D),o}function xA(e,A,P,v,t,r,s,D,i=10){return TP(e,new Te(r,s,D,i),A,P,v,t)}function cn(e,A=12){let P=[],v=[],t=[];for(let D=0;D<e.length;D++){let[i,o,a,c=0]=e[D];for(let w=0;w<=A;w++){let n=uB*w/A;if(P.push(Math.sin(n)*o,i,Math.cos(n)*a+c),t.push(w/A,D/(e.length-1)),D&&w){let Q=D*(A+1)+w;v.push(Q,Q-1,Q-A-2,Q,Q-A-2,Q-A-1)}}}let r=new EP;r.setAttribute("position",new AP(P,3)),r.setAttribute("uv",new AP(t,2)),r.setIndex(v),r.computeVertexNormals();let s=r.attributes.normal;for(let D=0;D<e.length;D++){let i=D*(A+1),o=i+A,a=tA(s.getX(i)+s.getX(o),s.getY(i)+s.getY(o),s.getZ(i)+s.getZ(o)).normalize();s.setXYZ(i,a.x,a.y,a.z),s.setXYZ(o,a.x,a.y,a.z)}return r}function dv(e,A,P=0,v=96){let t=document.createElement("canvas");t.width=t.height=v;let r=t.getContext("2d"),s=A==="cloth"?1:2;r.fillStyle=e,r.fillRect(0,0,v,v);for(let i=0;i<v;i+=s)for(let o=0;o<v;o+=s){let a=EA(P+o*11+i*131);r.fillStyle=a>.5?"rgba(247,223,183,"+(a-.5)*(A==="cloth"?.11:.2)+")":"rgba(7,12,27,"+(.5-a)*(A==="cloth"?.15:.28)+")",r.fillRect(o,i,s,s)}if(A==="stone"||A==="brick")for(let i=0;i<6;i++){let o=i*v/6;r.fillStyle="#18171d35",r.fillRect(0,o,v,1),r.fillStyle="#fff1d330",r.fillRect(0,o+1,v,1);for(let a=-1;a<3;a++){let c=(a+i%2*.5)*v/2;r.fillStyle="#2b262631",r.fillRect(c,o,1,v/6)}}else if(A==="road")for(let i=0;i<220;i++){let o=EA(i*31+P);r.fillStyle=i%2?"#413d401d":"#d7d0c624",r.fillRect(EA(i+3)*v,EA(i+37)*v,1+o*5,1+o*2)}else if(A==="wood")for(let i=0;i<39;i++)r.fillStyle=i%2?"#25151c35":"#f6c08425",r.fillRect(0,EA(i)*v,v,.5+EA(i+2));else if(A==="cloth")for(let i=2;i<v;i+=5)r.fillStyle="#ded4c30d",r.fillRect(i,0,.6,v);let D=new t9(t);return D.colorSpace=BP,D.wrapS=D.wrapT=k9,D.magFilter=kP,D.minFilter=P9,D.anisotropy=1,D}var Zb=cn([[-.57,.097,.092],[-.21,.09,.083],[.22,.075,.069],[.58,.065,.062]],11),Vb=cn([[-.6,.065,.063],[-.27,.067,.064],[.17,.058,.054],[.57,.052,.05]],11),EB=()=>{let e=document.createElement("canvas");e.width=e.height=64;let A=e.getContext("2d"),P=A.createRadialGradient(32,32,4,32,32,31);return P.addColorStop(0,"#100c14a0"),P.addColorStop(.52,"#100c1468"),P.addColorStop(1,"#100c1400"),A.fillStyle=P,A.fillRect(0,0,64,64),new t9(e)},nn;function kr(e,A,P,v,t,r){nn??=EB();let s=TP(e,new r9(t,r),new OP({map:nn,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),A,P,v);return s.rotation.x=-Math.PI/2,s}var Hb=tA(-.045,-.028,.067);var Ki=new Map;function wn(e,A,P,v){let t=[e,A,P,v].join("/");if(Ki.has(t))return Ki.get(t);let r=v?["#766270","#826d73","#676a7e","#7f7275","#6b6473"]:["#857879","#a38674","#897a78","#939093","#827986"],s=document.createElement("canvas");s.width=64,s.height=128;let D=document.createElement("canvas");D.width=s.width,D.height=s.height;let i=s.getContext("2d"),o=D.getContext("2d");i.fillStyle=r[e%r.length],i.fillRect(0,0,64,128),o.fillStyle="#000",o.fillRect(0,0,64,128);for(let C=0;C<520;C++){let g=EA(C*47+e*211),B=64*EA(C*81),b=128*EA(C*13+27);i.fillStyle=g>.47?"rgba(218,195,173,.11)":"rgba(40,32,49,.15)",i.fillRect(B,b,2+4*g,1+g)}let a=P||A===1?3:4,c=A===0?6:A===1?7:8,w=110/c,n=56/a;for(let C=0;C<c;C++){let g=9+w*C;i.fillStyle="rgba(40,32,42,.40)",i.fillRect(0,Math.round(g-2),64,2),i.fillStyle="rgba(225,203,176,.34)",i.fillRect(0,Math.round(g),64,1.5);for(let B=0;B<a;B++){let b=4+n*(B+.5),z=A===2?n*.71:n*.58,l=w*.55;i.fillStyle="#4a404a",i.fillRect(b-z*.5-1,g+3,z+2,l+2);let I=EA(e*199+A*41+P*87+C*157+B*13);i.fillStyle=I>.77?v?"#ba9570":"#9c8173":I>.33?"#676371":"#514e59",i.fillRect(b-z*.5,g+4,z,l),i.fillStyle="rgba(209,193,182,.25)",i.fillRect(b-z*.5,g+4,z,2),i.fillStyle="#554c53",i.fillRect(b-.6,g+3,1.2,l+.5),v&&I>.78&&(o.fillStyle=I>.91?"#e9b67b":"#a38572",o.fillRect(b-z*.5+1,g+5,z-2,l-1),o.fillStyle="#130d14",o.fillRect(b-.6,g+5,1.2,l-1)),A===0&&(C+B+e)%4===0&&(i.fillStyle="#b3a095",i.fillRect(b-z*.73,g+l+5,z*1.46,1.8),i.fillStyle="#67545b",i.fillRect(b-z*.66,g+l+7,z*1.32,1.7))}}i.fillStyle="rgba(48,37,55,.52)",i.fillRect(0,121,64,7),i.fillRect(0,0,64,4),i.fillStyle="rgba(203,176,151,.33)",i.fillRect(1,6,2,116),i.fillRect(61,6,2,116),A===1&&(i.fillStyle="rgba(190,176,176,.36)",i.fillRect(12,4,3,118),i.fillRect(49,4,3,118));let Q=C=>{let g=new t9(C);return g.colorSpace=BP,g.magFilter=GP,g.minFilter=P9,g.anisotropy=2,g},u=new j9({map:Q(s),...v?{emissive:13938322,emissiveIntensity:.51,emissiveMap:Q(D)}:{}});return Ki.set(t,u),u}var TB=[5524309,7233636,6510950].map(e=>kA(e)),lB=[9994871,10324611,8550274].map(e=>kA(e));function Wr(e,{x:A,y:P,z:v,w:t,h:r,d:s,seed:D=0,night:i=!1,far:o=!1,turn:a=0}){let c=RA(e,A,P,v);c.rotation.y=a;let w=Math.floor(EA(D*6+5)*3),n=Math.floor(EA(D*19+11)*15),Q=wn(n,w,0,i),u=wn(n,w,1,i),C=lB[w],g=TB[w],B=[u,u,g,g,Q,Q],b=r*(w===1?.8:w===2?.91:1);if(f(c,B,0,b*.5,0,t,b,s),f(c,C,0,b-.12,0,t+.11,.2,s+.09),w===1)f(c,B,-t*.08,b+(r-b)*.5,-s*.075,t*.65,r-b,s*.72),f(c,C,-t*.08,r-.09,-s*.075,t*.69,.19,s*.76),f(c,g,-t*.15,r+.18,-s*.16,t*.25,.37,s*.36);else if(w===2)f(c,B,t*.15,b+(r-b)*.5,-s*.16,t*.66,r-b,s*.62),f(c,g,-t*.31,b+.46,-s*.22,t*.13,.95,s*.17);else{let z=f(c,g,-.11*t,r+.29,-s*.17,t*.42,.59,s*.47);z.rotation.y=.025,f(c,C,.21*t,r+.36,s*.13,t*.15,.72,s*.18)}if(!o){for(let z of[-1,1])f(c,C,z*t*.47,b*.5,s*.5+.03,.095,b,.075);for(let z of[.27,.59,.83])f(c,C,0,b*z,s*.5+.04,t+.025,.052,.105);w===2&&(f(c,g,-t*.26,b+1.01,-s*.15,.041,1.6,.041),f(c,g,-t*.26,b+1.53,-s*.15,.57,.04,.044))}return c}function Zs(e,{zenith:A,horizon:P,under:v,direction:t,glow:r=0,disc:s=0,cloud:D=.2,skyRise:i=.61}){let o=new T9({side:qP,depthWrite:!1,fog:!1,uniforms:{top:{value:new YA(A)},base:{value:new YA(P)},under:{value:new YA(v)},sun:{value:t.clone().normalize()},air:{value:r},disc:{value:s},cloud:{value:D},rise:{value:i}},vertexShader:["varying vec3 dir;","void main(){dir=position; vec4 view=viewMatrix*vec4(position,0.); gl_Position=projectionMatrix*vec4(view.xyz,1.);}"].join(`
`),fragmentShader:["varying vec3 dir; uniform vec3 top,base,under,sun; uniform float air,disc,cloud,rise;","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}","float noise(vec2 p){vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(a),hash(a+vec2(1.,0.)),f.x),mix(hash(a+vec2(0.,1.)),hash(a+1.),f.x),f.y);}","void main(){vec3 q=normalize(dir); float h=q.y;","  vec3 c=mix(base,top,smoothstep(-.045,rise,h)); c=mix(c,under,smoothstep(-.005,.51,-h));","  float a=max(dot(q,sun),0.); float width=1.-a;","  float airlight=(exp(-width*20.)*.088+exp(-width*272.)*.25+exp(-width*1450.)*.28)*air;","  c+=vec3(1.,.50,.22)*airlight*smoothstep(-.21,.03,h);","  vec2 p=vec2(atan(q.x,-q.z)*4.3,h*43.);","  float layers=noise(p+vec2(12.,21.))*.66+noise(p*2.19+9.)*.23+noise(p*4.3+7.)*.11;","  float band=smoothstep(-.04,.078,h)*(1.-smoothstep(.35,.59,h));","  float density=smoothstep(.43,.72,layers)*band*cloud;","  vec3 tint=mix(top*.63,vec3(.75,.31,.21),pow(a,24.)*.54);","  c=mix(c,tint,density*.65); c+=vec3(.95,.45,.19)*density*exp(-width*65.)*.25*air;","  float mutedCore=exp(-width*4600.)*.32+(1.-smoothstep(.000022,.000080,width))*.38;","  c+=vec3(1.,.74,.44)*disc*mutedCore*(1.-density*.38);","  gl_FragColor=vec4(c,1.);","  #include <tonemapping_fragment>","  #include <colorspace_fragment>","}"].join(`
`)}),a=TP(e,new f9(142,24,16),o,0,0,0);return a.renderOrder=-100,a.frustumCulled=!1,a}var pe=kA(16777215,dv("#6d6762","stone",9)),Hi=kA(16777215,dv("#82574b","brick",8)),c9=kA(16777215,dv("#a18e76","stone",7)),CP=kA(3423562),av=kA(2435380),Vs=kA(2173239),Sr=kA(8468548),LB=kA(15248727),Fr=I9(16763780),vE=I9(6864594),Zi=[16758382,16764300,12292990,7710653,3356236].map(I9),gn=[pe,Hi,c9,kA(6845304),kA(5462388)],IB=new Te(1,1,1,6);function wP(e,A,P,v,t=.018){let r=v.clone().sub(P),s=TP(e,IB,A,0,0,0);return s.position.copy(P).lerp(v,.5),s.quaternion.setFromUnitVectors(tA(0,1,0),r.clone().normalize()),s.scale.set(t,r.length(),t),s}function h9(e,A,P,v,t,r,s,D="#332444",i="#ffd28a",o="#7a6a77"){let a=document.createElement("canvas");a.width=256,a.height=64;let c=a.getContext("2d");c.fillStyle=D,c.fillRect(0,0,256,64),c.strokeStyle=o,c.lineWidth=2,c.strokeRect(3,3,250,58),c.fillStyle=i,c.font="bold 27px Arial",c.textAlign="center",c.textBaseline="middle",c.fillText(A,128,33,236);let w=new t9(a);return w.colorSpace=BP,TP(e,new r9(r,s),new OP({map:w,side:xP}),P,v,t)}function hB(e,A,P){let v=new T9({side:qP,depthWrite:!1,fog:!1,uniforms:{top:{value:new YA(A)},base:{value:new YA(P)}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,base;void main(){vec3 v=normalize(d);float y=pow(clamp((v.y+.07)*2.8,0.,1.),.58);gl_FragColor=vec4(mix(base,top,y),1.);
 #include <colorspace_fragment>
}`}),t=TP(e,new f9(145,20,16),v,0,0,0);t.renderOrder=-20}function Ji(e){let A=new Vv,P={street:[2434887,6841730,3882593,12,78,10793948,6046782,1.5,16760723,1.71,-4,7,2],tram:[3555933,10060157,4412269,13,48,12437979,6771525,1.67,16767916,1.67,-5,5,3],hill:[11893125,15574388,11115167,13,122,14797253,8481627,1.38,16763012,3.16,-.41,.204,-.9]},[v,t,r,s,D,i,o,a,c,w,n,Q,u]=P[e],C=e==="hill",g=tA(n,Q,u).normalize();C?Zs(A,{zenith:v,horizon:t,under:9204611,direction:g,glow:1.06,disc:.79,cloud:.34,skyRise:.5}):hB(A,v,t),A.fog=new Zv(r,s,D),A.add(new Ae(i,o,a));let B=new V9(c,w);if(B.position.set(n,Q,u),A.add(B),C){B.position.copy(g).multiplyScalar(25),B.castShadow=!0;let b=new V9(15194060,.57);b.position.set(2,3,5),A.add(b);let z=B.shadow,l=z.camera;z.mapSize.set(1024,1024),z.intensity=.79,z.bias=-18e-5,z.normalBias=.018,z.radius=2,l.left=-8,l.right=8,l.top=8,l.bottom=-8,l.near=.5,l.far=47,l.updateProjectionMatrix()}return A}function Ge(e,A,P,v,t,r,s,D,i=5,o=12){let a=dv(A,P,24);a.repeat.set(i,o);let c=TP(e,new r9(s,D),kA(16777215,a),v,t,r);return c.rotation.x=-Math.PI/2,c}function Ut(e,A,P,v,t,r,s){let D=document.createElement("canvas");D.width=D.height=64;let i=D.getContext("2d"),o=i.createRadialGradient(32,32,2,32,32,31);o.addColorStop(0,s+"95"),o.addColorStop(.24,s+"62"),o.addColorStop(.7,s+"20"),o.addColorStop(1,s+"00"),i.fillStyle=o,i.fillRect(0,0,64,64);let a=new t9(D);a.colorSpace=BP;let c=new OP({map:a,transparent:!0,depthWrite:!1,blending:xe});return TP(e,new r9(t,r),c,A,P,v)}function Ni(e,A,P,v,t,r,s=0,D=0,i=0){let o=RA(e,A,i,P);o.rotation.y=D;let a=gn[s%gn.length];f(o,a,0,t/2,0,v,t,r),f(o,c9,0,.22,r/2+.028,v,.44,.09),f(o,pe,0,t-.11,r/2+.1,v+.15,.21,.2),f(o,CP,v*.28,t+.21,-r*.12,v*.23,.42,r*.44);let c=Math.max(2,Math.floor(t/1.31)),w=Math.max(2,Math.floor(v/1.05));for(let n=1;n<c;n++){let Q=n*t/c+.44;f(o,c9,0,Q-.47,r/2+.015,v,.055,.065);for(let u=0;u<w;u++){let C=(u+.5-w/2)*v/w;f(o,av,C,Q,r/2+.017,.65,.82,.045),f(o,Zi[Math.floor(EA(n*59+u*13+Math.floor(200+A*13+P*71))*5)],C,Q+.012,r/2+.045,.54,.69,.012),f(o,CP,C,Q,r/2+.063,.028,.73,.026),f(o,c9,C,Q-.42,r/2+.073,.74,.08,.1)}}for(let n=0;n<Math.max(2,Math.round(v/1.5));n++){let Q=-v/2+(n+.5)*(v/Math.max(2,Math.round(v/1.5)));f(o,av,Q,.9,r/2+.02,1.06,1.55,.08),f(o,n%2?Zi[2]:Zi[4],Q,.98,r/2+.07,.93,1.27,.021),f(o,CP,Q,.9,r/2+.092,.065,1.54,.018)}return o}function Bn(e,A,P,v,t,r){let s=P/2,D=t===1?kA(6772049):t===0?kA(8746094):kA(6514026),i=kA(4932933),o=kA(6578539),a=kA(6906451),c=kA(7625027);for(let w of[-1,1])f(e,D,w*(A*.5-.086),v*.5,s+.064,.166,v,.14),f(e,i,w*(A*.5-.24),.56,s+.108,.09,1.12,.17),wP(e,o,tA(w*(A*.5-.31),.2,s+.14),tA(w*(A*.5-.31),v-.1,s+.14),.023);if(t!==2){for(let w=1.94;w<v;w+=1.17)f(e,D,0,w,s+.077,A,.048,.086);for(let w=0;w<4;w++){let n=(w-1.5)*A/4;f(e,D,n,1.07,s+.105,.075,1.8,.17)}}if(v>6.3){let w=(EA(r)-.5)*A*.44;f(e,i,w,v+.35,-P*.2,A*.22,.68,P*.26);for(let n=0;n<5;n++)f(e,o,w,v+.48-n*.06,-P*.054,A*.17,.01,.013);wP(e,o,tA(w,v+.3,-P*.1),tA(w+.015,v+1.23,-P*.1),.018),wP(e,o,tA(w-.33,v+.95,-P*.1),tA(w+.33,v+.95,-P*.1),.013)}if(t===0||t===1){let w=t===0?r%2?"M. VALE RADIO":"TRADE & REPAIR":r%2?"MORROW CAFE":"LATE GROCER",n=t===0?"#383f4c":"#63394a";f(e,Vs,0,1.98,s+.095,A-.34,.33,.18),h9(e,w,0,1.98,s+.194,A-.41,.31,n,"#ddd0a7",t===1?"#b07567":"#9e9b90");for(let Q of[-1,1]){let u=Q*A*.24;f(e,o,u,.96,s+.122,A*.37,1.37,.063),f(e,kA(t===1?8806457:4481127),u,.95,s+.16,A*.35,1.24,.018);for(let C=0;C<3;C++){f(e,c,u,.62+C*.27,s+.18,A*.32,.022,.035);for(let g=0;g<6;g++){let B=EA(r+C*31+g*39);f(e,kA([9400160,12301201,7819088,7501660,5861753][g%5]),u+(g-2.5)*A*.049,.685+C*.27+B*.026,s+.174,A*.033,.07+B*.08,.025)}}for(let C of[-.176,0,.176])f(e,i,u+C*A,.967,s+.206,.028,1.28,.025);f(e,i,u,.54,s+.207,A*.35,.042,.024)}f(e,a,0,.77,s+.22,.43,1.45,.076),f(e,i,0,.82,s+.267,.34,1.27,.021),f(e,o,.11,.8,s+.288,.045,.09,.028)}}function Vi(e,A,P,v=.076){let t=RA(e,A,v,P);f(t,CP,0,.19,0,.39,.35,.4),f(t,kA(6448746),0,.52,0,.31,.53,.33),f(t,av,0,.79,0,.43,.09,.43);for(let r=0;r<6;r++)f(t,av,0,.34+r*.058,.17,.278,.022,.02);return t}function Cn(e,A,P,v,t=0){h9(e,A,P,.014,v,1.08,.33,"#534d4f","#b9ad98","#534d4f").rotation.set(-Math.PI/2,0,t)}function zn(e,A,P){let v=[I9(12535182),I9(6595260),I9(16424801)],t=Math.abs(A)%3,r=(A%4-1.5)*.51,s=v[t];f(e,av,r,3.23,P+.23,.278,1.34,.165),f(e,s,r,3.23,P+.32,.039,1.17,.025),f(e,s,r+.13,2.71,P+.32,.254,.031,.025),Ut(e,r,3.2,P+.345,.67,1.95,["#b44981","#735daf","#b98855"][t])}function MB(e,A,P,v,t=1){xA(e,CP,A,P+1.75,v,.031,.051,3.5,8),wP(e,CP,tA(A,P+3.21,v),tA(A+t*.55,P+3.49,v),.028),f(e,Vs,A+t*.58,P+3.47,v,.28,.12,.16),f(e,Fr,A+t*.58,P+3.4,v,.23,.022,.13),Ut(e,A+t*.58,P+3.4,v-.03,1.05,.57,"#ffbe65")}function Or(e,A,P,v,t=!1){let r=RA(e,A,P,v),s=kA(t?4610121:10855322),D=kA(t?3490360:8553598),i=kA(3159611),o=kA(11184801),a=kA(2434858),c=kA(3487288),w=kA(4542550),n=I9(15389351),Q=I9(10897461),u=I9(13010768),C=kA(13813416),g=(m,U)=>{let Y=new EP,F=[];Y.setAttribute("position",new AP(m.flat(),3));for(let p=1;p+1<m.length;p++)F.push(0,p,p+1);return Y.setIndex(F),Y.computeVertexNormals(),U.side!==xP&&(U.side=xP),TP(r,Y,U,0,0,0)},B=[[-2.06,.692,.69],[-1.94,.785,.78],[-1.6,.811,.818],[-.71,.853,.84],[.8,.837,.833],[1.38,.782,.815],[1.91,.655,.774],[2.03,.58,.699]],b=m=>{let U=B.findIndex(V=>V[0]>=m);if(U<=0)return B[U===0?0:B.length-1].slice(1);let Y=B[U-1],F=B[U],p=(m-Y[0])/(F[0]-Y[0]);return[Mt(Y[1],F[1],p),Mt(Y[2],F[2],p)]},z=[-1.22,1.24],l=.361,I=.305,E=.316,T=[...B.map(m=>m[0]),...z.flatMap(m=>Array.from({length:11},(U,Y)=>m+l*Math.cos(Math.PI*Y/10)))].sort((m,U)=>m-U),y=m=>{let U=Math.min(...z.map(Y=>Math.abs(m-Y)));return U>l+1e-4?.247:E+Math.sqrt(Math.max(0,l*l-U*U))};for(let m=1;m<T.length;m++){let U=T[m-1],Y=T[m],[F,p]=b(U),[V,O]=b(Y),J=y(U),_=y(Y),aA=Math.max(F-.15,J+.02),MA=Math.max(V-.15,_+.02);for(let Z of[-1,1])g([[p*Z,F-.055,U],[O*Z,V-.055,Y],[(O+.012)*Z,MA,Y],[(p+.012)*Z,aA,U]],s),g([[(p+.012)*Z,aA,U],[(O+.012)*Z,MA,Y],[(O-.027)*Z,_,Y],[(p-.027)*Z,J,U]],D),g([[(p-.027)*Z,J,U],[(O-.027)*Z,_,Y],[(O-.086)*Z,_-.021,Y],[(p-.086)*Z,J-.021,U]],i),g([[p*Z,F-.055,U],[O*Z,V-.055,Y],[(O-.095)*Z,V,Y],[(p-.095)*Z,F,U]],s);g([[-p+.095,F,U],[p-.095,F,U],[O-.095,V,Y],[-O+.095,V,Y]],s)}for(let m of[-1,1]){let U=m>0,Y=U?2.03:-2.06,[F,p]=b(Y);g([[-p+.094,F,Y],[p-.094,F,Y],[p,F-.055,Y],[-p,F-.055,Y]],s),f(r,i,0,.334,Y,2*p,.148,.16),f(r,D,0,.452,Y,2*p-.08,.14,.125);let V=U?.477:.551;for(let O of[-1,1])f(r,i,O*.51,V,Y+m*.06,.335,.115,.06),f(r,U?n:Q,O*.49,V,Y+m*.095,.243,.087,.008),f(r,u,O*.642,V,Y+m*.095,.048,.087,.008);if(f(r,U?a:o,0,V,Y+m*.069,.55,.083,.035),U)for(let O=0;O<4;O++)f(r,c,0,V-.03+O*.019,Y+m*.092,.48,.006,.008);f(r,C,0,.333,Y+m*.085,.259,.073,.013);for(let O=0;O<6;O++)f(r,a,(O-2.5)*.031,.333,Y+m*.094,.013,.031,.005)}let M=[[-.707,.811,.92],[.707,.811,.92],[.63,1.191,.416],[-.63,1.191,.416]],j=[[-.719,.827,-1.083],[.719,.827,-1.083],[.629,1.193,-.638],[-.629,1.193,-.638]],S=(m,U,Y=.064)=>{let F=m.reduce((V,O)=>V.add(tA(...O)),tA(0,0,0)).multiplyScalar(.25),p=m.map(V=>tA(...V).lerp(F,Y).toArray());g(p,U);for(let V=0;V<4;V++){let O=(V+1)%4;g([m[V],m[O],p[O],p[V]],i)}};S(M,w,.075),S(j,w,.082),g([[-.644,1.188,.429],[.644,1.188,.429],[.643,1.188,-.653],[-.643,1.188,-.653]],s),g([[-.643,1.189,-.651],[.643,1.189,-.651],[.572,1.221,-.559],[-.572,1.221,-.559]],s),g([[-.643,1.188,.426],[.643,1.188,.426],[.572,1.221,.355],[-.572,1.221,.355]],s),g([[-.572,1.221,.355],[.572,1.221,.355],[.572,1.221,-.559],[-.572,1.221,-.559]],s);for(let m of[-1,1]){S([[m*.787,.842,.94],[m*.785,.848,-.118],[m*.647,1.183,-.126],[m*.642,1.183,.412]],w,.086),S([[m*.785,.848,-.148],[m*.766,.826,-1.087],[m*.638,1.183,-.635],[m*.647,1.183,-.151]],w,.118),g([[m*.707,.811,.92],[m*.63,1.191,.416],[m*.645,1.193,.416],[m*.787,.842,.94]],s),g([[m*.766,.826,-1.087],[m*.638,1.183,-.635],[m*.628,1.193,-.638],[m*.719,.827,-1.083]],s),g([[m*.643,1.188,-.653],[m*.643,1.188,.429],[m*.573,1.221,.355],[m*.573,1.221,-.559]],s),wP(r,i,tA(m*.828,.789,-.83),tA(m*.85,.797,.87),.01),wP(r,i,tA(m*.851,.789,-.127),tA(m*.835,.319,-.15),.008),wP(r,i,tA(m*.852,.788,.779),tA(m*.839,.327,.857),.007),f(r,i,m*.853,.744,-.32,.025,.028,.129),f(r,o,m*.869,.746,-.32,.011,.012,.083),f(r,i,m*.853,.745,-.83,.023,.022,.103),f(r,o,m*.869,.745,-.83,.01,.01,.073);let U=f(r,i,m*.867,.842,.689,.169,.08,.118);U.rotation.y=-m*.2,f(r,w,m*.879,.843,.633,.129,.054,.008);for(let Y of z){let F=RA(r,m*.736,I,Y),p=xA(F,a,0,0,0,.305,.305,.234,22);p.rotation.z=Math.PI/2;for(let aA of[-1,1]){let MA=xA(F,c,aA*.112,0,0,.291,.305,.034,22);MA.rotation.z=-aA*Math.PI/2}let V=xA(F,i,m*.132,0,0,.201,.201,.016,20);V.rotation.z=Math.PI/2;let O=new ur(.187,.014,5,20),J=TP(F,O,o,m*.145,0,0);J.rotation.y=Math.PI/2;let _=xA(F,o,m*.143,0,0,.074,.074,.021,14);_.rotation.z=Math.PI/2;for(let aA=0;aA<5;aA++){let MA=aA*Math.PI*2/5+.22,Z=f(F,o,m*.15,.119*Math.sin(MA),.119*Math.cos(MA),.02,.035,.137);Z.rotation.x=-MA;let BA=xA(F,i,m*.157,.045*Math.sin(MA),.045*Math.cos(MA),.009,.009,.006,7);BA.rotation.z=Math.PI/2}r.userData.wheels??=[],r.userData.wheels.push(F)}}return kr(r,0,.015,0,2.31,4.37),r}function un(){let e=Ji("street");Ge(e,"#3b383e","road",0,0,-24,16,94,7,31),Ge(e,"#68636a","stone",-8,.075,-24,5,94,3,32),Ge(e,"#69616b","stone",8,.075,-24,5,94,3,32);for(let C of[-1,1]){f(e,pe,5.52*C,.055,-26,.15,.12,88);for(let g=0;g<11;g++){let B=-g*6.2-2,b=Ni(e,C*(9.5+EA(g)*.4),B,6,5.1+EA(g*7+C)*10,4.4,(g+(C>0?2:0))%5,-C*Math.PI/2);if(g<8&&g%2===0&&zn(b,g*17+C,2.27),g<5&&Bn(b,6,4.4,5.1+EA(g*7+C)*10,(g+(C>0?2:0))%3,17+g*3+C),g<5&&MB(e,C*5.83,.08,B+2.1,-C),g===0||g===2){let z=f(b,g===0?Sr:CP,0,2.04,2.53,3.4,.19,1.05);z.rotation.x=.2,h9(b,g===0?C>0?"NIGHT CAFE":"BAY 07":"REPAIRS",0,2.28,2.44,2.82,.4,g===0?"#55233e":"#283446")}}}for(let C=0;C<26;C++)if(f(e,c9,0,.009,-C*2.7+4,.1,.012,1.02),f(e,CP,-1.37,.013,-C*3+4,.052,.014,3.02),f(e,CP,1.37,.013,-C*3+4,.052,.014,3.02),C<13){let g=-C*5+4;wP(e,CP,tA(-7,4.78,g),tA(7,4.85,g),.011),wP(e,CP,tA(-.52,4.78,g),tA(-.52,4.78,g-5),.012)}let A=RA(e,-4.4,.08,-1.42);A.rotation.y=.14;let P=kA(16777215,dv("#7d5645","wood",52));f(A,pe,0,.52,0,2.38,1.04,1.03),f(A,P,0,1.07,0,2.55,.14,1.21);for(let C of[-1,1])for(let g of[-.54,.51])f(A,CP,C*1.16,1.21,g,.08,2.42,.08);for(let C=0;C<10;C++){let g=f(A,C%2?Sr:c9,-1.14+C*.253,2.33,.125,.245,.075,1.77);g.rotation.x=.069}f(A,CP,0,2.37,.26,2.67,.1,1.64),f(A,Fr,.1,2.265,.28,1.29,.037,.092),h9(A,"LAST STOP",0,2.55,.52,1.5,.35,"#28333b");for(let C=0;C<5;C++)xA(A,C%2?Qn():LB,-.77+C*.18,1.23,.18,.065,.056,.16,10),xA(A,c9,-.77+C*.18,1.315,.18,.068,.068,.012,10);let v=kA(3887186),t=kA(10192228),r=kA(6905942);f(A,v,0,.51,-.514,2.4,1.02,.08),f(A,v,0,1.6,-.516,2.4,1.01,.09),f(A,t,0,.126,.535,2.27,.081,.046);for(let C=0;C<8;C++)f(A,v,-1.09+C*.31,.615,.549,.26,.82,.016);for(let C of[-1,1])f(A,v,C*1.15,1.47,-.236,.078,.81,.6),f(A,P,C*1.13,1.07,.049,.072,.082,.72);for(let C=0;C<3;C++){f(A,P,0,1.29+C*.29,-.368,2.14,.042,.26);for(let g=0;g<8;g++){let B=.076+EA(g*29+C)*.087,b=[t,Sr,Qn(),r][(g+C)%4];xA(A,b,-.94+g*.253,1.313+C*.29+B*.5,-.37,.041,.033,B,8)}}let s=RA(A,.689,1.22,.285);mv(s,t,0,0,0,.128,.11,.097),xA(s,CP,0,.092,0,.069,.069,.026,10),wP(s,CP,tA(.08,.008,.01),tA(.18,.07,.02),.022),h9(A,"TEA  /  COFFEE",-.81,1.61,.6,.593,.212,"#3a3e39","#d1b37f","#887862"),f(A,Hi,.73,1.147,.42,.251,.029,.204),f(A,c9,.73,1.164,.42,.191,.008,.149);let D=RA(A,-.71,1.196,.15);f(D,v,0,0,0,.35,.17,.148);for(let C=0;C<6;C++)f(D,Vs,-.11+C*.028,.015,.079,.009,.069,.012);mv(D,t,.105,.026,.08,.035,.035,.008,9);for(let C of[-1,1])for(let g=0;g<8;g++){let B=2.1-g*3.1+EA(g*7)*.35;f(e,c9,C*5.493,.114,B,.19,.033,.063),g%3===0&&Vi(e,C*6.11,B-.23)}[["#d3954f",-3.66,-1.1,1.44],["#953b67",-5.19,-4.6,.65],["#7871ae",4.38,-9.2,2.5],["#a06e54",4.09,-15.8,2]].forEach(([C,g,B,b],z)=>{for(let l=0;l<8;l++){let I=.16+EA(l*19+z*2)*.19,E=Ut(e,g+(l-4)*b*.13,.023,B+.24*(l%3),b*I,3.3+l*.26,C);E.rotation.x=-Math.PI/2,E.material.opacity=.38+l%3*.14}});for(let C=0;C<10;C++)f(e,c9,(C-4.5)*.7,.015,-17.2,.36,.013,1.91);for(let C of[-1,1])for(let g=0;g<5;g++)f(e,CP,C*(4.66+.13*g),.018,-.5-g*.36,.18,.015,.035);let o=Or(e,2.16,0,-13.1,!0);o.rotation.y=Math.PI;let a=new EP,c=240,w=new Float32Array(c*6);a.setAttribute("position",new SP(w,3));let n=new be(a,new Jv({color:10664922,transparent:!0,opacity:.3,depthWrite:!1}));n.frustumCulled=!1,e.add(n),[Ut(e,-3.5,.018,-.68,2,7.2,"#e78c56"),Ut(e,3,.019,-3.5,2.8,8.8,"#b94495"),Ut(e,-4.9,.021,-7.1,1.9,6.5,"#61a1c7")].forEach(C=>C.rotation.x=-Math.PI/2);let u=new C9;e.add(u);for(let C=0;C<40;C++){let g=EA(C*197)*8-4,B=EA(C*113)*29-20,b=f(u,I9(C%2?7691606:5330293),g,.026,B,.06+EA(C)*.36,.006,.016+EA(C+2)*.09);b.rotation.y=C*1.44}return{scene:e,shop:A,van:o,weather(C){for(let g=0;g<c;g++){let B=((EA(g*19)*7-C*(4+EA(g*23)*1))%7+7)%7,b=EA(g*12)*17-8.5+(B-3)*.12,z=EA(g*51)*29-20;w.set([b,B,z,b+.028,B+.16+EA(g*7)*.17,z-.02],g*6)}a.attributes.position.needsUpdate=!0}}}function Qn(){return kA(11111010)}function bn(){let e=Ji("tram"),A=RA(e);Ge(A,"#64656a","road",0,0,0,3,15,3,12),f(A,kA(9012350),0,2.49,0,3.03,.14,15),f(A,CP,0,2.55,-7.45,3,5.1,.16);let P=kA(11116942),v=kA(16777215,dv("#5e5268","cloth",48));for(let a of[-1,1]){f(A,P,a*1.5,.43,0,.11,.88,15),f(A,P,a*1.5,2.33,0,.12,.35,15);for(let c=0;c<7;c++){let w=6-c*2;f(A,av,a*1.48,1.63,w,.14,1.41,.08),wP(A,CP,tA(a*.96,0,w+.21),tA(a*.96,2.43,w+.21),.021)}}for(let a=0;a<7;a++){let c=5.8-a*2;f(A,CP,0,2.4,c,.51,.073,1.05),f(A,Fr,0,2.35,c,.4,.024,.92),wP(A,CP,tA(-.82,2.25,c),tA(.82,2.25,c),.025);for(let w of[-1,1]){let n=w*.68;for(let[Q,u]of[[[n-.1,2.07,c],[n+.1,2.07,c]],[[n-.1,2.07,c],[n,2.24,c]],[[n+.1,2.07,c],[n,2.24,c]]])wP(A,c9,tA(...Q),tA(...u),.014)}}let t=kA(3617589),r=kA(11774102),s=kA(9603702),D=new OP({color:6386315,opacity:.095,transparent:!0,side:xP,depthWrite:!1});for(let a of[-1,1]){f(A,s,a*1.437,.944,0,.064,.086,14.86),f(A,t,a*1.421,1.02,0,.074,.126,14.86),f(A,t,a*1.421,2.02,0,.086,.119,14.86),f(A,Vs,a*1.32,.093,0,.094,.12,14.85),f(A,r,a*1.147,2.367,0,.45,.068,14.85),f(A,t,a*.66,.017,0,.026,.019,14.8),wP(A,s,tA(a*.88,2.228,7.3),tA(a*.88,2.228,-7.33),.026);for(let c=0;c<7;c++){let w=5-c*2,n=TP(A,new r9(1.88,.955),D,a*1.45,1.53,w);n.rotation.y=a*Math.PI/2,f(A,t,a*1.424,1.545,w-1,.084,1.16,.11);for(let u of[w-.8,w+.75])f(A,s,a*1.445,1.53,u,.051,1.054,.068);if(Math.abs(c-3)%3!==2){let u=RA(A,a*1.158,0,w+.04);f(u,s,0,.179,0,.35,.34,1.17),f(u,v,0,.445,0,.57,.195,1.26);let C=f(u,v,a*.214,.708,0,.151,.5,1.26);C.rotation.z=a*-.15;for(let g of[-1,1])f(u,s,-a*.228,.59,g*.59,.074,.34,.048),f(u,t,-a*.133,.728,g*.59,.267,.051,.082)}else if(f(A,r,a*1.411,.524,w,.086,.84,1.79),f(A,t,a*1.364,.53,w,.02,.74,.038),f(A,s,a*1.349,1.11,w+.137,.065,.097,.056),f(A,Sr,a*1.31,1.119,w+.137,.039,.044,.04),c===2||c===5){let u=h9(A,"EXIT",a*1.347,2.101,w,.261,.108,"#39332f","#d2bb81");u.rotation.y=-a*Math.PI/2}f(A,t,a*.277,2.407,w,.274,.028,1.82);for(let u=0;u<9;u++)f(A,s,a*.277,2.389,w-.63+u*.158,.24,.014,.017)}}for(let a=0;a<10;a++)f(A,t,0,.012,6.4-a*1.38,2.56,.01,.014);f(A,s,0,1.11,-7.345,1.62,2.17,.085),f(A,t,0,1.131,-7.28,1.43,2.034,.065),f(A,D,0,1.572,-7.235,.83,.654,.057);let i=RA(A,0,0,-7.245);for(let a=0;a<8;a++)f(i,s,-.486+a*.139,.265,0,.063,.025,.02);for(let a=0;a<6;a++){let c=new yv(a%2?16769974:16765841,1.95,5.4,1.45);c.position.set(0,2.2,6.02-a*2.42),A.add(c)}h9(A,"NIGHT SERVICE",0,2.05,-7.34,1.06,.25,"#282830","#ffbf73");let o=RA(e);for(let a of[-1,1]){for(let c=-4;c<11;c++){let w=5+EA(c*38+a)*9,n=Ni(o,7.4*a,c*7,6.9,w,4.2,(c+13)%5,-a*Math.PI/2);c>=-3&&c<=4&&(Bn(n,6.9,4.2,w,(c+8)%2,c+51),zn(n,c*31+a,2.12))}Ge(e,"#45424d","road",5*a,-.03,0,7,65,4,25)}return{scene:e,outer:o}}function UB(e,A,P,v,t){let r=RA(e,A,P,v);r.scale.setScalar(t);let s=kA(6114366),D=[4808794,5269082,6713691].map(i=>new j9({color:i,flatShading:!0}));xA(r,s,0,.92,0,.058,.125,1.85,7);for(let i=0;i<6;i++){let o=i*Math.PI*2/6,a=tA(Math.sin(o)*.64,1.4+EA(i*33)*.57,Math.cos(o)*.45);wP(r,s,tA(0,1,0),a,.053),TP(r,new Br(1,1),D[i%3],a.x,a.y+.28,a.z).scale.set(.57,.64,.53)}}function En(){let e=Ji("hill");Ge(e,"#88766a","stone",0,0,1,28,34,12,12).receiveShadow=!0;let A=RA(e,0,0,-5);f(A,pe,0,.38,0,20,.76,.31),f(A,c9,0,.78,0,20,.105,.46);for(let n=0;n<9;n++){let Q=-8.4+n*2.1;f(A,pe,Q,.88,0,.14,.22,.15),n<8&&wP(A,CP,tA(Q,1.03,0),tA(Q+2.1,1.03,0),.026)}for(let n=0;n<2;n++)for(let Q=0;Q<13;Q++){let u=Q*3.6-23,C=-13-n*8.3;Ni(e,u,C,2.55+EA(Q+n*95)*1.3,2.5+EA(Q*38+n*91)*5.1,4,(Q+n)%5,.09*Math.sin(Q),-6.5-n*.34)}for(let n of[0,1,6,7])UB(e,-11+n*2.9,0,-4.28,.68+EA(n*9)*.25);let P=RA(e,3.1,0,-1.65);for(let n of[-1.23,1.23])for(let Q of[-.62,.38])f(P,CP,n,1.21,Q,.068,2.42,.068);f(P,CP,0,2.46,-.14,2.74,.125,1.25),f(P,Fr,.08,2.372,-.12,1.5,.027,.084),f(P,Hi,0,.43,-.39,2.17,.089,.46);for(let n of[-.76,.76])f(P,CP,n,.22,-.39,.08,.45,.33);h9(P,"RIDGE TERMINAL",0,2.15,-.69,2.15,.36,"#3a4146","#fee3a2"),Ge(e,"#646166","road",-3.4,.021,1.1,7.8,6.6,6,8).receiveShadow=!0,f(e,c9,-3.36,.052,-2.22,7.94,.102,.172),f(e,c9,.5,.052,1.17,.164,.102,6.82);for(let n=0;n<4;n++)f(e,CP,-.38,.064,.019+n*.41,.27,.019,.175);Cn(e,"P  04",-4.31,1.6),Cn(e,"P  05",-2.2,1.6);let v=[];for(let n of[-6.11,-.14,5.4]){let C=RA(e,n,.01,-4.51);v.push(C),xA(C,CP,0,1.89,0,.042,.068,3.78,10),xA(C,CP,0,.27,0,.09,.101,.55,10);for(let g of[-1,1])wP(C,CP,tA(0,3.63,0),tA(g*.49,3.69,0),.023),f(C,CP,g*.52,3.69,0,.31,.099,.196),f(C,Fr,g*.52,3.631,0,.253,.021,.149);kr(e,n,.024,-4.51,1.44,1.11)}let t=new OP({color:7963018,opacity:.18,transparent:!0,depthWrite:!1,side:xP});for(let n of[-.811,0,.811]){f(P,CP,n,1.29,-.57,.049,1.89,.05);let Q=TP(P,new r9(.76,1.71),t,n,1.28,-.579);Q.renderOrder=3}h9(P,"6   /   9   /   N2",.83,1.538,-.54,.49,.17,"#4b493d","#e7ca97").scale.set(1,1.6,1),f(P,av,-.823,.56,-.39,.057,.17,.434),f(P,av,.823,.56,-.39,.057,.17,.434),f(P,c9,0,.712,-.536,2.13,.126,.064);for(let n of[-.91,-.74,.74,.91])s(n);function s(n){f(P,CP,n,.084,-.39,.098,.028,.135)}Vi(e,4.7,-1.22,0),Vi(e,5.28,-1.2,0);let D=RA(e,1.376,0,-2.13);f(D,CP,0,.129,0,.49,.25,.43),f(D,kA(5729906),0,.81,0,.44,1.35,.319),f(D,av,0,1.125,.163,.375,.47,.049),f(D,I9(9544865),-.025,1.239,.193,.215,.133,.013),f(D,pe,.117,1.055,.195,.062,.093,.013),f(D,av,0,.695,.166,.31,.121,.026);for(let n=0;n<3;n++)f(D,Sr,-.056+n*.053,1.056,.197,.032,.035,.018);h9(D,"TICKETS",0,1.462,.17,.355,.12,"#393d3e","#dcb580");let i=[-6.55,-7.1,-7.68,-8.21],o=[-26,-39,-55,-74],a=kA(7628142),c=kA(9602180);for(let n=0;n<4;n++){let Q=i[n],u=o[n];f(e,a,0,Q-.51,u,112,1,n>1?15:12),f(e,c,0,Q-.03,u+3.19,112,.05,1.56);for(let C=0;C<21;C++){if((C+n*2)%9===3)continue;let g=n*83+C*15,B=C*5.32-52+n%2*1.65,b=u+(EA(g)-.5)*4.4,z=4.7+EA(g+8)*(n>1?15.9:8.2),l=2.7+EA(g+42)*2.1;Wr(e,{x:B,y:Q,z:b,w:l,h:z,d:3.4+EA(g+71)*1.48,seed:g,far:n>1,turn:.08*Math.sin(C*.49+n)})}}for(let n=0;n<3;n++){let Q=-10+n*8,u=-23-n*7,C=3.78+EA(n*8)*3.7;wP(e,CP,tA(Q,-1,u),tA(Q,C,u),.03),wP(e,CP,tA(Q-.34,C-.48,u),tA(Q+.34,C-.48,u),.021)}let w=Or(e,-3.1,0,-.9);w.rotation.y=-1.1;for(let n=0;n<5;n++)f(e,c9,-4.8-n*.85,.01,1.7,.032,.012,2.1);return{scene:e,shelter:P,car:w,fixtures:v}}function Xi(e,A){if(A===bi)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(A===Tt||A===jr){let P=e.getIndex();if(P===null){let r=[],s=e.getAttribute("position");if(s!==void 0){for(let D=0;D<s.count;D++)r.push(D);e.setIndex(r),P=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}let v=P.count-2,t=[];if(A===Tt)for(let r=1;r<=v;r++)t.push(P.getX(0)),t.push(P.getX(r)),t.push(P.getX(r+1));else for(let r=0;r<v;r++)r%2===0?(t.push(P.getX(r)),t.push(P.getX(r+1)),t.push(P.getX(r+2))):(t.push(P.getX(r+2)),t.push(P.getX(r+1)),t.push(P.getX(r)));return t.length/3!==v&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),e.setIndex(t),e.clearGroups(),e}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",A),e}function Hs(e){let A=new Map,P=new Map,v=e.clone();return Tn(e,v,function(t,r){A.set(r,t),P.set(t,r)}),v.traverse(function(t){if(!t.isSkinnedMesh)return;let r=t,s=A.get(t),D=s.skeleton.bones;r.skeleton=s.skeleton.clone(),r.bindMatrix.copy(s.bindMatrix),r.skeleton.bones=D.map(function(i){return P.get(i)}),r.bind(r.skeleton,r.bindMatrix)}),v}function Tn(e,A,P){P(e,A);for(let v=0;v<e.children.length;v++)Tn(e.children[v],A.children[v],P)}var Js=class extends sv{constructor(A){super(A),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(P){return new to(P)}),this.register(function(P){return new ro(P)}),this.register(function(P){return new so(P)}),this.register(function(P){return new Co(P)}),this.register(function(P){return new Qo(P)}),this.register(function(P){return new Bo(P)}),this.register(function(P){return new io(P)}),this.register(function(P){return new oo(P)}),this.register(function(P){return new ao(P)}),this.register(function(P){return new no(P)}),this.register(function(P){return new eo(P)}),this.register(function(P){return new co(P)}),this.register(function(P){return new Do(P)}),this.register(function(P){return new go(P)}),this.register(function(P){return new wo(P)}),this.register(function(P){return new Po(P)}),this.register(function(P){return new Ns(P,oP.EXT_MESHOPT_COMPRESSION)}),this.register(function(P){return new Ns(P,oP.KHR_MESHOPT_COMPRESSION)}),this.register(function(P){return new zo(P)})}load(A,P,v,t){let r=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let o=fv.extractUrlBase(A);s=fv.resolveURL(o,this.path)}else s=fv.extractUrlBase(A);this.manager.itemStart(A);let D=function(o){t?t(o):console.error(o),r.manager.itemError(A),r.manager.itemEnd(A)},i=new gt(this.manager);i.setPriority(this.priority),i.setCache(this.cache),i.setPath(this.path),i.setResponseType("arraybuffer"),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials),i.load(A,function(o){try{r.parse(o,s,function(a){P(a),r.manager.itemEnd(A)},D)}catch(a){D(a)}},v,D)}setDRACOLoader(A){return this.dracoLoader=A,this}setKTX2Loader(A){return this.ktx2Loader=A,this}setMeshoptDecoder(A){return this.meshoptDecoder=A,this}register(A){return this.pluginCallbacks.indexOf(A)===-1&&this.pluginCallbacks.push(A),this}unregister(A){return this.pluginCallbacks.indexOf(A)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(A),1),this}parse(A,P,v,t){let r,s={},D={},i=new TextDecoder;if(typeof A=="string")r=JSON.parse(A);else if(A instanceof ArrayBuffer)if(i.decode(new Uint8Array(A,0,4))===Mn){try{s[oP.KHR_BINARY_GLTF]=new uo(A)}catch(c){t&&t(c);return}r=JSON.parse(s[oP.KHR_BINARY_GLTF].content)}else r=JSON.parse(i.decode(A));else r=A;if(r.asset===void 0||r.asset.version[0]<2){t&&t(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let o=new ho(r,{path:P||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});o.fileLoader.setRequestHeader(this.requestHeader);for(let a=0;a<this.pluginCallbacks.length;a++){let c=this.pluginCallbacks[a](o);c.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),D[c.name]=c,s[c.name]=!0}if(r.extensionsUsed)for(let a=0;a<r.extensionsUsed.length;++a){let c=r.extensionsUsed[a],w=r.extensionsRequired||[];switch(c){case oP.KHR_MATERIALS_UNLIT:s[c]=new vo;break;case oP.KHR_DRACO_MESH_COMPRESSION:s[c]=new bo(r,this.dracoLoader);break;case oP.KHR_TEXTURE_TRANSFORM:s[c]=new Eo;break;case oP.KHR_MESH_QUANTIZATION:s[c]=new To;break;default:w.indexOf(c)>=0&&D[c]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+c+'".')}}o.setExtensions(s),o.setPlugins(D),o.parse(v,t)}parseAsync(A,P){let v=this;return new Promise(function(t,r){v.parse(A,P,t,r)})}};function xB(){let e={};return{get:function(A){return e[A]},add:function(A,P){e[A]=P},remove:function(A){delete e[A]},removeAll:function(){e={}}}}function WP(e,A,P){let v=e.json.materials[A];return v.extensions&&v.extensions[P]?v.extensions[P]:null}var oP={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Po=class{constructor(A){this.parser=A,this.name=oP.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let A=this.parser,P=this.parser.json.nodes||[];for(let v=0,t=P.length;v<t;v++){let r=P[v];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&A._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(A){let P=this.parser,v="light:"+A,t=P.cache.get(v);if(t)return t;let r=P.json,i=((r.extensions&&r.extensions[this.name]||{}).lights||[])[A],o,a=new YA(16777215);i.color!==void 0&&a.setRGB(i.color[0],i.color[1],i.color[2],Q9);let c=i.range!==void 0?i.range:0;switch(i.type){case"directional":o=new V9(a),o.target.position.set(0,0,-1),o.add(o.target);break;case"point":o=new yv(a),o.distance=c;break;case"spot":o=new Lr(a),o.distance=c,i.spot=i.spot||{},i.spot.innerConeAngle=i.spot.innerConeAngle!==void 0?i.spot.innerConeAngle:0,i.spot.outerConeAngle=i.spot.outerConeAngle!==void 0?i.spot.outerConeAngle:Math.PI/4,o.angle=i.spot.outerConeAngle,o.penumbra=1-i.spot.innerConeAngle/i.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+i.type)}return o.position.set(0,0,0),nv(o,i),i.intensity!==void 0&&(o.intensity=i.intensity),o.name=P.createUniqueName(i.name||"light_"+A),t=Promise.resolve(o),P.cache.add(v,t),t}getDependency(A,P){if(A==="light")return this._loadLight(P)}createNodeAttachment(A){let P=this,v=this.parser,r=v.json.nodes[A],D=(r.extensions&&r.extensions[this.name]||{}).light;return D===void 0?null:this._loadLight(D).then(function(i){return v._getNodeRef(P.cache,D,i)})}},vo=class{constructor(){this.name=oP.KHR_MATERIALS_UNLIT}getMaterialType(){return OP}extendParams(A,P,v){let t=[];A.color=new YA(1,1,1),A.opacity=1;let r=P.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let s=r.baseColorFactor;A.color.setRGB(s[0],s[1],s[2],Q9),A.opacity=s[3]}r.baseColorTexture!==void 0&&t.push(v.assignTexture(A,"map",r.baseColorTexture,BP))}return Promise.all(t)}},eo=class{constructor(A){this.parser=A,this.name=oP.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(A,P){let v=WP(this.parser,A,this.name);return v===null||v.emissiveStrength!==void 0&&(P.emissiveIntensity=v.emissiveStrength),Promise.resolve()}},to=class{constructor(A){this.parser=A,this.name=oP.KHR_MATERIALS_CLEARCOAT}getMaterialType(A){return WP(this.parser,A,this.name)!==null?u9:null}extendMaterialParams(A,P){let v=WP(this.parser,A,this.name);if(v===null)return Promise.resolve();let t=[];if(v.clearcoatFactor!==void 0&&(P.clearcoat=v.clearcoatFactor),v.clearcoatTexture!==void 0&&t.push(this.parser.assignTexture(P,"clearcoatMap",v.clearcoatTexture)),v.clearcoatRoughnessFactor!==void 0&&(P.clearcoatRoughness=v.clearcoatRoughnessFactor),v.clearcoatRoughnessTexture!==void 0&&t.push(this.parser.assignTexture(P,"clearcoatRoughnessMap",v.clearcoatRoughnessTexture)),v.clearcoatNormalTexture!==void 0&&(t.push(this.parser.assignTexture(P,"clearcoatNormalMap",v.clearcoatNormalTexture)),v.clearcoatNormalTexture.scale!==void 0)){let r=v.clearcoatNormalTexture.scale;P.clearcoatNormalScale=new oA(r,r)}return Promise.all(t)}},ro=class{constructor(A){this.parser=A,this.name=oP.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(A){return WP(this.parser,A,this.name)!==null?u9:null}extendMaterialParams(A,P){let v=WP(this.parser,A,this.name);if(v===null)return Promise.resolve();let t=[];return P.diffuseRoughness=v.diffuseRoughnessFactor!==void 0?v.diffuseRoughnessFactor:0,v.diffuseRoughnessTexture!==void 0&&t.push(this.parser.assignTexture(P,"diffuseRoughnessMap",v.diffuseRoughnessTexture)),Promise.all(t)}},so=class{constructor(A){this.parser=A,this.name=oP.KHR_MATERIALS_DISPERSION}getMaterialType(A){return WP(this.parser,A,this.name)!==null?u9:null}extendMaterialParams(A,P){let v=WP(this.parser,A,this.name);return v===null||(P.dispersion=v.dispersion!==void 0?v.dispersion:0),Promise.resolve()}},Do=class{constructor(A){this.parser=A,this.name=oP.KHR_MATERIALS_IRIDESCENCE}getMaterialType(A){return WP(this.parser,A,this.name)!==null?u9:null}extendMaterialParams(A,P){let v=WP(this.parser,A,this.name);if(v===null)return Promise.resolve();let t=[];return v.iridescenceFactor!==void 0&&(P.iridescence=v.iridescenceFactor),v.iridescenceTexture!==void 0&&t.push(this.parser.assignTexture(P,"iridescenceMap",v.iridescenceTexture)),v.iridescenceIor!==void 0&&(P.iridescenceIOR=v.iridescenceIor),v.iridescenceThicknessMinimum!==void 0&&(P.iridescenceThicknessMinimum=v.iridescenceThicknessMinimum),v.iridescenceThicknessMaximum!==void 0&&(P.iridescenceThicknessMaximum=v.iridescenceThicknessMaximum),v.iridescenceThicknessTexture!==void 0&&t.push(this.parser.assignTexture(P,"iridescenceThicknessMap",v.iridescenceThicknessTexture)),Promise.all(t)}},io=class{constructor(A){this.parser=A,this.name=oP.KHR_MATERIALS_SHEEN}getMaterialType(A){return WP(this.parser,A,this.name)!==null?u9:null}extendMaterialParams(A,P){let v=WP(this.parser,A,this.name);if(v===null)return Promise.resolve();let t=[];if(P.sheenColor=new YA(0,0,0),P.sheenRoughness=0,P.sheen=1,v.sheenColorFactor!==void 0){let r=v.sheenColorFactor;P.sheenColor.setRGB(r[0],r[1],r[2],Q9)}return v.sheenRoughnessFactor!==void 0&&(P.sheenRoughness=v.sheenRoughnessFactor),v.sheenColorTexture!==void 0&&t.push(this.parser.assignTexture(P,"sheenColorMap",v.sheenColorTexture,BP)),v.sheenRoughnessTexture!==void 0&&t.push(this.parser.assignTexture(P,"sheenRoughnessMap",v.sheenRoughnessTexture)),Promise.all(t)}},oo=class{constructor(A){this.parser=A,this.name=oP.KHR_MATERIALS_TRANSMISSION}getMaterialType(A){return WP(this.parser,A,this.name)!==null?u9:null}extendMaterialParams(A,P){let v=WP(this.parser,A,this.name);if(v===null)return Promise.resolve();let t=[];return v.transmissionFactor!==void 0&&(P.transmission=v.transmissionFactor),v.transmissionTexture!==void 0&&t.push(this.parser.assignTexture(P,"transmissionMap",v.transmissionTexture)),Promise.all(t)}},ao=class{constructor(A){this.parser=A,this.name=oP.KHR_MATERIALS_VOLUME}getMaterialType(A){return WP(this.parser,A,this.name)!==null?u9:null}extendMaterialParams(A,P){let v=WP(this.parser,A,this.name);if(v===null)return Promise.resolve();let t=[];P.thickness=v.thicknessFactor!==void 0?v.thicknessFactor:0,v.thicknessTexture!==void 0&&t.push(this.parser.assignTexture(P,"thicknessMap",v.thicknessTexture)),P.attenuationDistance=v.attenuationDistance||1/0;let r=v.attenuationColor||[1,1,1];return P.attenuationColor=new YA().setRGB(r[0],r[1],r[2],Q9),Promise.all(t)}},no=class{constructor(A){this.parser=A,this.name=oP.KHR_MATERIALS_IOR}getMaterialType(A){return WP(this.parser,A,this.name)!==null?u9:null}extendMaterialParams(A,P){let v=WP(this.parser,A,this.name);return v===null||(P.ior=v.ior!==void 0?v.ior:1.5,P.ior===0&&(P.ior=1e3)),Promise.resolve()}},co=class{constructor(A){this.parser=A,this.name=oP.KHR_MATERIALS_SPECULAR}getMaterialType(A){return WP(this.parser,A,this.name)!==null?u9:null}extendMaterialParams(A,P){let v=WP(this.parser,A,this.name);if(v===null)return Promise.resolve();let t=[];P.specularIntensity=v.specularFactor!==void 0?v.specularFactor:1,v.specularTexture!==void 0&&t.push(this.parser.assignTexture(P,"specularIntensityMap",v.specularTexture));let r=v.specularColorFactor||[1,1,1];return P.specularColor=new YA().setRGB(r[0],r[1],r[2],Q9),v.specularColorTexture!==void 0&&t.push(this.parser.assignTexture(P,"specularColorMap",v.specularColorTexture,BP)),Promise.all(t)}},wo=class{constructor(A){this.parser=A,this.name=oP.EXT_MATERIALS_BUMP}getMaterialType(A){return WP(this.parser,A,this.name)!==null?u9:null}extendMaterialParams(A,P){let v=WP(this.parser,A,this.name);if(v===null)return Promise.resolve();let t=[];return P.bumpScale=v.bumpFactor!==void 0?v.bumpFactor:1,v.bumpTexture!==void 0&&t.push(this.parser.assignTexture(P,"bumpMap",v.bumpTexture)),Promise.all(t)}},go=class{constructor(A){this.parser=A,this.name=oP.KHR_MATERIALS_ANISOTROPY}getMaterialType(A){return WP(this.parser,A,this.name)!==null?u9:null}extendMaterialParams(A,P){let v=WP(this.parser,A,this.name);if(v===null)return Promise.resolve();let t=[];return v.anisotropyStrength!==void 0&&(P.anisotropy=v.anisotropyStrength),v.anisotropyRotation!==void 0&&(P.anisotropyRotation=v.anisotropyRotation),v.anisotropyTexture!==void 0&&t.push(this.parser.assignTexture(P,"anisotropyMap",v.anisotropyTexture)),Promise.all(t)}},Co=class{constructor(A){this.parser=A,this.name=oP.KHR_TEXTURE_BASISU}loadTexture(A){let P=this.parser,v=P.json,t=v.textures[A];if(!t.extensions||!t.extensions[this.name])return null;let r=t.extensions[this.name],s=P.options.ktx2Loader;if(!s){if(v.extensionsRequired&&v.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return P.loadTextureImage(A,r.source,s)}},Qo=class{constructor(A){this.parser=A,this.name=oP.EXT_TEXTURE_WEBP}loadTexture(A){let P=this.name,v=this.parser,t=v.json,r=t.textures[A];if(!r.extensions||!r.extensions[P])return null;let s=r.extensions[P],D=t.images[s.source],i=v.textureLoader;if(D.uri){let o=v.options.manager.getHandler(D.uri);o!==null&&(i=o)}return v.loadTextureImage(A,s.source,i)}},Bo=class{constructor(A){this.parser=A,this.name=oP.EXT_TEXTURE_AVIF}loadTexture(A){let P=this.name,v=this.parser,t=v.json,r=t.textures[A];if(!r.extensions||!r.extensions[P])return null;let s=r.extensions[P],D=t.images[s.source],i=v.textureLoader;if(D.uri){let o=v.options.manager.getHandler(D.uri);o!==null&&(i=o)}return v.loadTextureImage(A,s.source,i)}},Ns=class{constructor(A,P){this.name=P,this.parser=A}loadBufferView(A){let P=this.parser.json,v=P.bufferViews[A];if(v.extensions&&v.extensions[this.name]){let t=v.extensions[this.name],r=this.parser.getDependency("buffer",t.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(P.extensionsRequired&&P.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(D){let i=t.byteOffset||0,o=t.byteLength||0,a=t.count,c=t.byteStride,w=new Uint8Array(D,i,o);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(a,c,w,t.mode,t.filter).then(function(n){return n.buffer}):s.ready.then(function(){let n=new ArrayBuffer(a*c);return s.decodeGltfBuffer(new Uint8Array(n),a,c,w,t.mode,t.filter),n})})}else return null}},zo=class{constructor(A){this.name=oP.EXT_MESH_GPU_INSTANCING,this.parser=A}createNodeMesh(A){let P=this.parser.json,v=P.nodes[A];if(!v.extensions||!v.extensions[this.name]||v.mesh===void 0)return null;let t=P.meshes[v.mesh];for(let o of t.primitives)if(o.mode!==S9.TRIANGLES&&o.mode!==S9.TRIANGLE_STRIP&&o.mode!==S9.TRIANGLE_FAN&&o.mode!==void 0)return null;let s=v.extensions[this.name].attributes,D=[],i={};for(let o in s)D.push(this.parser.getDependency("accessor",s[o]).then(a=>(i[o]=a,i[o])));return D.length<1?null:(D.push(this.parser.createNodeMesh(A)),Promise.all(D).then(o=>{let a=o.pop(),c=a.isGroup?a.children:[a],w=o[0].count,n=[];for(let Q of c){let u=new VA,C=new k,g=new YP,B=new k(1,1,1),b=new Lv(Q.geometry,Q.material,w);for(let l=0;l<w;l++)i.TRANSLATION&&C.fromBufferAttribute(i.TRANSLATION,l),i.ROTATION&&g.fromBufferAttribute(i.ROTATION,l),i.SCALE&&B.fromBufferAttribute(i.SCALE,l),b.setMatrixAt(l,u.compose(C,g,B));let z=null;for(let l in i)if(l==="_COLOR_0"){let I=i[l];b.instanceColor=new lv(I.array,I.itemSize,I.normalized)}else if(l!=="TRANSLATION"&&l!=="ROTATION"&&l!=="SCALE"){if(z===null){let E=b.geometry;z=new EP,z.name=E.name;for(let T in E.attributes)z.setAttribute(T,E.attributes[T]);for(let T in E.morphAttributes)z.morphAttributes[T]=E.morphAttributes[T];E.index!==null&&z.setIndex(E.index),z.morphTargetsRelative=E.morphTargetsRelative;for(let T of E.groups)z.addGroup(T.start,T.count,T.materialIndex);E.boundingBox!==null&&(z.boundingBox=E.boundingBox.clone()),E.boundingSphere!==null&&(z.boundingSphere=E.boundingSphere.clone()),z.drawRange.start=E.drawRange.start,z.drawRange.count=E.drawRange.count,z.userData=Object.assign({},E.userData),b.geometry=z}let I=i[l];z.setAttribute(l,new lv(I.array,I.itemSize,I.normalized))}mP.prototype.copy.call(b,Q),this.parser.assignFinalMaterial(b),n.push(b)}return a.isGroup?(a.clear(),a.add(...n),a):n[0]}))}},Mn="glTF",qr=12,ln={JSON:1313821514,BIN:5130562},uo=class{constructor(A){this.name=oP.KHR_BINARY_GLTF,this.content=null,this.body=null;let P=new DataView(A,0,qr),v=new TextDecoder;if(this.header={magic:v.decode(new Uint8Array(A.slice(0,4))),version:P.getUint32(4,!0),length:P.getUint32(8,!0)},this.header.magic!==Mn)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let t=this.header.length-qr,r=new DataView(A,qr),s=0;for(;s<t;){let D=r.getUint32(s,!0);s+=4;let i=r.getUint32(s,!0);if(s+=4,i===ln.JSON){let o=new Uint8Array(A,qr+s,D);this.content=v.decode(o)}else if(i===ln.BIN){let o=qr+s;this.body=A.slice(o,o+D)}s+=D}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bo=class{constructor(A,P){if(!P)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=oP.KHR_DRACO_MESH_COMPRESSION,this.json=A,this.dracoLoader=P,this.dracoLoader.preload()}decodePrimitive(A,P){let v=this.json,t=this.dracoLoader,r=A.extensions[this.name].bufferView,s=A.extensions[this.name].attributes,D={},i={},o={};for(let a in s){let c=Lo[a]||a.toLowerCase();D[c]=s[a]}for(let a in A.attributes){let c=Lo[a]||a.toLowerCase();if(s[a]!==void 0){let w=v.accessors[A.attributes[a]],n=xt[w.componentType];o[c]=n.name,i[c]=w.normalized===!0}}return P.getDependency("bufferView",r).then(function(a){return new Promise(function(c,w){t.decodeDracoFile(a,function(n){for(let Q in n.attributes){let u=n.attributes[Q],C=i[Q];C!==void 0&&(u.normalized=C)}c(n)},D,o,Q9,w)})})}},Eo=class{constructor(){this.name=oP.KHR_TEXTURE_TRANSFORM}extendTexture(A,P){if((P.texCoord===void 0||P.texCoord===A.channel)&&P.offset===void 0&&P.rotation===void 0&&P.scale===void 0)return A;if(A=A.clone(),P.texCoord!==void 0&&(A.channel=P.texCoord),P.offset!==void 0&&A.offset.fromArray(P.offset),P.rotation!==void 0&&(A.rotation=P.rotation),P.scale!==void 0&&A.repeat.fromArray(P.scale),P.rotation!==void 0){let v=Math.cos(A.rotation),t=Math.sin(A.rotation);A.matrix.set(A.repeat.x*v,A.repeat.y*t,A.offset.x,-A.repeat.x*t,A.repeat.y*v,A.offset.y,0,0,1),A.matrixAutoUpdate=!1}return A.needsUpdate=!0,A}},To=class{constructor(){this.name=oP.KHR_MESH_QUANTIZATION}},Xs=class extends rv{constructor(A,P,v,t){super(A,P,v,t)}copySampleValue_(A){let P=this.resultBuffer,v=this.sampleValues,t=this.valueSize,r=A*t*3+t;for(let s=0;s!==t;s++)P[s]=v[r+s];return P}interpolate_(A,P,v,t){let r=this.resultBuffer,s=this.sampleValues,D=this.valueSize,i=D*2,o=D*3,a=t-P,c=(v-P)/a,w=c*c,n=w*c,Q=A*o,u=Q-o,C=-2*n+3*w,g=n-w,B=1-C,b=g-w+c;for(let z=0;z!==D;z++){let l=s[u+z+D],I=s[u+z+i]*a,E=s[Q+z+D],T=s[Q+z]*a;r[z]=B*l+b*I+C*E+g*T}return r}},yB=new YP,lo=class extends Xs{interpolate_(A,P,v,t){let r=super.interpolate_(A,P,v,t);return yB.fromArray(r).normalize().toArray(r),r}},S9={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},xt={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ln={9728:GP,9729:kP,9984:Ps,9985:bt,9986:Ye,9987:P9},In={33071:p9,33648:vt,10497:k9},_i={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Lo={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ve={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},fB={CUBICSPLINE:void 0,LINEAR:Ce,STEP:ge},$i={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function jB(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Le({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:H9})),e.DefaultMaterial}function ke(e,A,P){for(let v in P.extensions)e[v]===void 0&&(A.userData.gltfExtensions=A.userData.gltfExtensions||{},A.userData.gltfExtensions[v]=P.extensions[v])}function nv(e,A){A.extras!==void 0&&(typeof A.extras=="object"?Object.assign(e.userData,A.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+A.extras))}function YB(e,A,P){let v=!1,t=!1,r=!1;for(let o=0,a=A.length;o<a;o++){let c=A[o];if(c.POSITION!==void 0&&(v=!0),c.NORMAL!==void 0&&(t=!0),c.COLOR_0!==void 0&&(r=!0),v&&t&&r)break}if(!v&&!t&&!r)return Promise.resolve(e);let s=[],D=[],i=[];for(let o=0,a=A.length;o<a;o++){let c=A[o];if(v){let w=c.POSITION!==void 0?P.getDependency("accessor",c.POSITION):e.attributes.position;s.push(w)}if(t){let w=c.NORMAL!==void 0?P.getDependency("accessor",c.NORMAL):e.attributes.normal;D.push(w)}if(r){let w=c.COLOR_0!==void 0?P.getDependency("accessor",c.COLOR_0):e.attributes.color;i.push(w)}}return Promise.all([Promise.all(s),Promise.all(D),Promise.all(i)]).then(function(o){let a=o[0],c=o[1],w=o[2];return v&&(e.morphAttributes.position=a),t&&(e.morphAttributes.normal=c),r&&(e.morphAttributes.color=w),e.morphTargetsRelative=!0,e})}function mB(e,A){if(e.updateMorphTargets(),A.weights!==void 0)for(let P=0,v=A.weights.length;P<v;P++)e.morphTargetInfluences[P]=A.weights[P];if(A.extras&&Array.isArray(A.extras.targetNames)){let P=A.extras.targetNames;if(e.morphTargetInfluences.length===P.length){e.morphTargetDictionary={};for(let v=0,t=P.length;v<t;v++)e.morphTargetDictionary[P[v]]=v}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function dB(e){let A,P=e.extensions&&e.extensions[oP.KHR_DRACO_MESH_COMPRESSION];if(P?A="draco:"+P.bufferView+":"+P.indices+":"+Ao(P.attributes):A=e.indices+":"+Ao(e.attributes)+":"+e.mode,e.targets!==void 0)for(let v=0,t=e.targets.length;v<t;v++)A+=":"+Ao(e.targets[v]);return A}function Ao(e){let A="",P=Object.keys(e).sort();for(let v=0,t=P.length;v<t;v++)A+=P[v]+":"+e[P[v]]+";";return A}function Io(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function pB(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var GB=new VA,ho=class{constructor(A={},P={}){this.json=A,this.extensions={},this.plugins={},this.options=P,this.cache=new xB,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let v=!1,t=-1,r=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let D=navigator.userAgent;v=/^((?!chrome|android).)*safari/i.test(D)===!0;let i=D.match(/Version\/(\d+)/);t=v&&i?parseInt(i[1],10):-1,r=D.indexOf("Firefox")>-1,s=r?D.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||v&&t<17||r&&s<98?(this.textureLoader=new Tr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ir(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new gt(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(A){this.extensions=A}setPlugins(A){this.plugins=A}parse(A,P){let v=this,t=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([v.getDependencies("scene"),v.getDependencies("animation"),v.getDependencies("camera")])}).then(function(s){let D={scene:s[0][t.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:t.asset,parser:v,userData:{}};return ke(r,D,t),nv(D,t),Promise.all(v._invokeAll(function(i){return i.afterRoot&&i.afterRoot(D)})).then(function(){for(let i of D.scenes)i.updateMatrixWorld();A(D)})}).catch(P)}_markDefs(){let A=this.json.nodes||[],P=this.json.skins||[],v=this.json.meshes||[];for(let t=0,r=P.length;t<r;t++){let s=P[t].joints;for(let D=0,i=s.length;D<i;D++)A[s[D]].isBone=!0}for(let t=0,r=A.length;t<r;t++){let s=A[t];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(v[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(A,P){P!==void 0&&(A.refs[P]===void 0&&(A.refs[P]=A.uses[P]=0),A.refs[P]++)}_getNodeRef(A,P,v){if(A.refs[P]<=1)return v;let t=v.clone(),r=(s,D)=>{let i=this.associations.get(s);i!=null&&this.associations.set(D,i);for(let[o,a]of s.children.entries())r(a,D.children[o])};return r(v,t),t.name+="_instance_"+A.uses[P]++,t}_invokeOne(A){let P=Object.values(this.plugins);P.push(this);for(let v=0;v<P.length;v++){let t=A(P[v]);if(t)return t}return null}_invokeAll(A){let P=Object.values(this.plugins);P.unshift(this);let v=[];for(let t=0;t<P.length;t++){let r=A(P[t]);r&&v.push(r)}return v}getDependency(A,P){let v=A+":"+P,t=this.cache.get(v);if(!t){switch(A){case"scene":t=this.loadScene(P);break;case"node":t=this._invokeOne(function(r){return r.loadNode&&r.loadNode(P)});break;case"mesh":t=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(P)});break;case"accessor":t=this.loadAccessor(P);break;case"bufferView":t=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(P)});break;case"buffer":t=this.loadBuffer(P);break;case"material":t=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(P)});break;case"texture":t=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(P)});break;case"skin":t=this.loadSkin(P);break;case"animation":t=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(P)});break;case"camera":t=this.loadCamera(P);break;default:if(t=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(A,P)}),!t)throw new Error("Unknown type: "+A);break}this.cache.add(v,t)}return t}getDependencies(A){let P=this.cache.get(A);if(!P){let v=this,t=this.json[A+(A==="mesh"?"es":"s")]||[];P=Promise.all(t.map(function(r,s){return v.getDependency(A,s)})),this.cache.add(A,P)}return P}loadBuffer(A){let P=this.json.buffers[A],v=this.fileLoader;if(P.type&&P.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+P.type+" buffer type is not supported.");if(P.uri===void 0&&A===0)return Promise.resolve(this.extensions[oP.KHR_BINARY_GLTF].body);let t=this.options;return new Promise(function(r,s){v.load(fv.resolveURL(P.uri,t.path),r,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+P.uri+'".'))})})}loadBufferView(A){let P=this.json.bufferViews[A];return this.getDependency("buffer",P.buffer).then(function(v){let t=P.byteLength||0,r=P.byteOffset||0;return v.slice(r,r+t)})}loadAccessor(A){let P=this,v=this.json,t=this.json.accessors[A];if(t.bufferView===void 0&&t.sparse===void 0){let s=_i[t.type],D=xt[t.componentType],i=t.normalized===!0,o=new D(t.count*s);return Promise.resolve(new SP(o,s,i))}let r=[];return t.bufferView!==void 0?r.push(this.getDependency("bufferView",t.bufferView)):r.push(null),t.sparse!==void 0&&(r.push(this.getDependency("bufferView",t.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",t.sparse.values.bufferView))),Promise.all(r).then(function(s){let D=s[0],i=_i[t.type],o=xt[t.componentType],a=o.BYTES_PER_ELEMENT,c=a*i,w=t.byteOffset||0,n=t.bufferView!==void 0?v.bufferViews[t.bufferView].byteStride:void 0,Q=t.normalized===!0,u,C;if(n&&n!==c){let g=Math.floor(w/n),B="InterleavedBuffer:"+t.bufferView+":"+t.componentType+":"+g+":"+t.count,b=P.cache.get(B);b||(u=new o(D,g*n,t.count*n/a),b=new it(u,n/a),P.cache.add(B,b)),C=new ot(b,i,w%n/a,Q)}else D===null?u=new o(t.count*i):u=new o(D,w,t.count*i),C=new SP(u,i,Q);if(t.sparse!==void 0){let g=_i.SCALAR,B=xt[t.sparse.indices.componentType],b=t.sparse.indices.byteOffset||0,z=t.sparse.values.byteOffset||0,l=new B(s[1],b,t.sparse.count*g),I=new o(s[2],z,t.sparse.count*i);D!==null&&(C=new SP(C.array.slice(),C.itemSize,C.normalized)),C.normalized=!1;for(let E=0,T=l.length;E<T;E++){let y=l[E];if(C.setX(y,I[E*i]),i>=2&&C.setY(y,I[E*i+1]),i>=3&&C.setZ(y,I[E*i+2]),i>=4&&C.setW(y,I[E*i+3]),i>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}C.normalized=Q}return C})}loadTexture(A){let P=this.json,v=this.options,r=P.textures[A].source,s=P.images[r],D=this.textureLoader;if(s.uri){let i=v.manager.getHandler(s.uri);i!==null&&(D=i)}return this.loadTextureImage(A,r,D)}loadTextureImage(A,P,v){let t=this,r=this.json,s=r.textures[A],D=r.images[P],i=(D.uri||D.bufferView)+":"+s.sampler;if(this.textureCache[i])return this.textureCache[i];let o=this.loadImageSource(P,v).then(function(a){a.flipY=!1,a.name=s.name||D.name||"",a.name===""&&typeof D.uri=="string"&&D.uri.startsWith("data:image/")===!1&&(a.name=D.uri);let w=(r.samplers||{})[s.sampler]||{};return a.magFilter=Ln[w.magFilter]||kP,a.minFilter=Ln[w.minFilter]||P9,a.wrapS=In[w.wrapS]||k9,a.wrapT=In[w.wrapT]||k9,a.generateMipmaps=!a.isCompressedTexture&&a.minFilter!==GP&&a.minFilter!==kP,t.associations.set(a,{textures:A}),a}).catch(function(){return null});return this.textureCache[i]=o,o}loadImageSource(A,P){let v=this,t=this.json,r=this.options;if(this.sourceCache[A]!==void 0)return this.sourceCache[A].then(w=>w.clone());let s=t.images[A],D=self.URL||self.webkitURL,i=s.uri||"",o=!1,a;if(P.isKTX2Loader===!0&&s.bufferView!==void 0)a=v.getDependency("bufferView",s.bufferView).then(function(w){return new Promise(function(n,Q){P.parse(w,n,Q)})});else{if(s.bufferView!==void 0)i=v.getDependency("bufferView",s.bufferView).then(function(w){o=!0;let n=new Blob([w],{type:s.mimeType});return i=D.createObjectURL(n),i});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+A+" is missing URI and bufferView");a=Promise.resolve(i).then(function(w){return new Promise(function(n,Q){let u=n;P.isImageBitmapLoader===!0&&(u=function(C){let g=new JP(C);g.needsUpdate=!0,n(g)}),P.load(fv.resolveURL(w,r.path),u,void 0,Q)})})}let c=a.then(function(w){return o===!0&&D.revokeObjectURL(i),nv(w,s),w.userData.mimeType=s.mimeType||pB(s.uri),w}).catch(function(w){throw console.error("THREE.GLTFLoader: Couldn't load texture",i),w});return this.sourceCache[A]=c,c}assignTexture(A,P,v,t){let r=this;return this.getDependency("texture",v.index).then(function(s){if(!s)return null;if(v.texCoord!==void 0&&v.texCoord>0&&(s=s.clone(),s.channel=v.texCoord),r.extensions[oP.KHR_TEXTURE_TRANSFORM]){let D=v.extensions!==void 0?v.extensions[oP.KHR_TEXTURE_TRANSFORM]:void 0;if(D){let i=r.associations.get(s);s=r.extensions[oP.KHR_TEXTURE_TRANSFORM].extendTexture(s,D),r.associations.set(s,i)}}return t!==void 0&&(s.colorSpace=t),A[P]=s,s})}assignFinalMaterial(A){let P=A.geometry,v=A.material,t=P.attributes.tangent===void 0,r=P.attributes.color!==void 0,s=P.attributes.normal===void 0;if(A.isPoints){let D="PointsMaterial:"+v.uuid,i=this.cache.get(D);i||(i=new Nv,z9.prototype.copy.call(i,v),i.color.copy(v.color),i.map=v.map,i.sizeAttenuation=!1,this.cache.add(D,i)),v=i}else if(A.isLine){let D="LineBasicMaterial:"+v.uuid,i=this.cache.get(D);i||(i=new Jv,z9.prototype.copy.call(i,v),i.color.copy(v.color),i.map=v.map,this.cache.add(D,i)),v=i}if(t||r||s){let D="ClonedMaterial:"+v.uuid+":";t&&(D+="derivative-tangents:"),r&&(D+="vertex-colors:"),s&&(D+="flat-shading:");let i=this.cache.get(D);i||(i=v.clone(),r&&(i.vertexColors=!0),s&&(i.flatShading=!0),t&&(i.normalScale&&(i.normalScale.y*=-1),i.clearcoatNormalScale&&(i.clearcoatNormalScale.y*=-1)),this.cache.add(D,i),this.associations.set(i,this.associations.get(v))),v=i}A.material=v}getMaterialType(){return Le}loadMaterial(A){let P=this,v=this.json,t=this.extensions,r=v.materials[A],s,D={},i=r.extensions||{},o=[];if(i[oP.KHR_MATERIALS_UNLIT]){let c=t[oP.KHR_MATERIALS_UNLIT];s=c.getMaterialType(),o.push(c.extendParams(D,r,P))}else{let c=r.pbrMetallicRoughness||{};if(D.color=new YA(1,1,1),D.opacity=1,Array.isArray(c.baseColorFactor)){let w=c.baseColorFactor;D.color.setRGB(w[0],w[1],w[2],Q9),D.opacity=w[3]}c.baseColorTexture!==void 0&&o.push(P.assignTexture(D,"map",c.baseColorTexture,BP)),D.metalness=c.metallicFactor!==void 0?c.metallicFactor:1,D.roughness=c.roughnessFactor!==void 0?c.roughnessFactor:1,c.metallicRoughnessTexture!==void 0&&(o.push(P.assignTexture(D,"metalnessMap",c.metallicRoughnessTexture)),o.push(P.assignTexture(D,"roughnessMap",c.metallicRoughnessTexture))),s=this._invokeOne(function(w){return w.getMaterialType&&w.getMaterialType(A)}),o.push(Promise.all(this._invokeAll(function(w){return w.extendMaterialParams&&w.extendMaterialParams(A,D)})))}r.doubleSided===!0&&(D.side=xP);let a=r.alphaMode||$i.OPAQUE;if(a===$i.BLEND?(D.transparent=!0,D.depthWrite=!1):(D.transparent=!1,a===$i.MASK&&(D.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&s!==OP&&(o.push(P.assignTexture(D,"normalMap",r.normalTexture)),D.normalScale=new oA(1,1),r.normalTexture.scale!==void 0)){let c=r.normalTexture.scale;D.normalScale.set(c,c)}if(r.occlusionTexture!==void 0&&s!==OP&&(o.push(P.assignTexture(D,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(D.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&s!==OP){let c=r.emissiveFactor;D.emissive=new YA().setRGB(c[0],c[1],c[2],Q9)}return r.emissiveTexture!==void 0&&s!==OP&&o.push(P.assignTexture(D,"emissiveMap",r.emissiveTexture,BP)),Promise.all(o).then(function(){let c=new s(D);return r.name&&(c.name=r.name),nv(c,r),P.associations.set(c,{materials:A}),r.extensions&&ke(t,c,r),c})}createUniqueName(A){let P=UP.sanitizeNodeName(A||"");return P in this.nodeNamesUsed?P+"_"+ ++this.nodeNamesUsed[P]:(this.nodeNamesUsed[P]=0,P)}loadGeometries(A){let P=this,v=this.extensions,t=this.primitiveCache;function r(D){return v[oP.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(D,P).then(function(i){return hn(i,D,P)})}let s=[];for(let D=0,i=A.length;D<i;D++){let o=A[D],a=dB(o),c=t[a];if(c)s.push(c.promise);else{let w;o.extensions&&o.extensions[oP.KHR_DRACO_MESH_COMPRESSION]?w=r(o):w=hn(new EP,o,P),o.mode===S9.TRIANGLE_STRIP?w=w.then(n=>Xi(n,jr)):o.mode===S9.TRIANGLE_FAN&&(w=w.then(n=>Xi(n,Tt))),t[a]={primitive:o,promise:w},s.push(w)}}return Promise.all(s)}loadMesh(A){let P=this,v=this.json,t=this.extensions,r=v.meshes[A],s=r.primitives,D=[];for(let i=0,o=s.length;i<o;i++){let a=s[i].material===void 0?jB(this.cache):this.getDependency("material",s[i].material);D.push(a)}return D.push(P.loadGeometries(s)),Promise.all(D).then(async function(i){let o=i.slice(0,i.length-1),a=i[i.length-1],c=[];for(let n=0,Q=a.length;n<Q;n++){let u=a[n],C=s[n],g,B=o[n];if(C.mode===S9.TRIANGLES||C.mode===S9.TRIANGLE_STRIP||C.mode===S9.TRIANGLE_FAN||C.mode===void 0){let b=r.isSkinnedMesh===!0,z=u.hasAttribute("skinIndex")&&u.hasAttribute("skinWeight");b&&z===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=b&&z?new vr(u,B):new e9(u,B),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(C.mode===S9.LINES)g=new be(u,B);else if(C.mode===S9.LINE_STRIP)g=new ue(u,B);else if(C.mode===S9.LINE_LOOP)g=new tr(u,B);else if(C.mode===S9.POINTS)g=new Ee(u,B);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+C.mode);Object.keys(g.geometry.morphAttributes).length>0&&mB(g,r),g.name=P.createUniqueName(r.name||"mesh_"+A),nv(g,r),C.extensions&&ke(t,g,C),P.assignFinalMaterial(g),c.push(g)}for(let n=0,Q=c.length;n<Q;n++)P.associations.set(c[n],{meshes:A,primitives:n});if(c.length===1)return r.extensions&&ke(t,c[0],r),c[0];let w=new C9;r.extensions&&ke(t,w,r),P.associations.set(w,{meshes:A});for(let n=0,Q=c.length;n<Q;n++)w.add(c[n]);return w})}loadCamera(A){let P,v=this.json.cameras[A],t=v[v.type];if(!t){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return v.type==="perspective"?P=new FP(Ss.radToDeg(t.yfov),t.aspectRatio||1,t.znear||1,t.zfar||2e6):v.type==="orthographic"&&(P=new he(-t.xmag,t.xmag,t.ymag,-t.ymag,t.znear,t.zfar)),v.name&&(P.name=this.createUniqueName(v.name)),nv(P,v),Promise.resolve(P)}loadSkin(A){let P=this.json.skins[A],v=[];for(let t=0,r=P.joints.length;t<r;t++)v.push(this._loadNodeShallow(P.joints[t]));return P.inverseBindMatrices!==void 0?v.push(this.getDependency("accessor",P.inverseBindMatrices)):v.push(null),Promise.all(v).then(function(t){let r=t.pop(),s=t,D=[],i=[];for(let o=0,a=s.length;o<a;o++){let c=s[o];if(c){D.push(c);let w=new VA;r!==null&&w.fromArray(r.array,o*16),i.push(w)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',P.joints[o])}return new er(D,i)})}loadAnimation(A){let P=this.json,v=this,t=P.animations[A],r=t.name?t.name:"animation_"+A,s=[],D=[],i=[],o=[],a=[];for(let c=0,w=t.channels.length;c<w;c++){let n=t.channels[c],Q=t.samplers[n.sampler],u=n.target,C=u.node,g=t.parameters!==void 0?t.parameters[Q.input]:Q.input,B=t.parameters!==void 0?t.parameters[Q.output]:Q.output;u.node!==void 0&&(s.push(this.getDependency("node",C)),D.push(this.getDependency("accessor",g)),i.push(this.getDependency("accessor",B)),o.push(Q),a.push(u))}return Promise.all([Promise.all(s),Promise.all(D),Promise.all(i),Promise.all(o),Promise.all(a)]).then(function(c){let w=c[0],n=c[1],Q=c[2],u=c[3],C=c[4],g=[];for(let b=0,z=w.length;b<z;b++){let l=w[b],I=n[b],E=Q[b],T=u[b],y=C[b];if(l===void 0)continue;l.updateMatrix&&l.updateMatrix();let M=v._createAnimationTracks(l,I,E,T,y);if(M)for(let j=0;j<M.length;j++)g.push(M[j])}let B=new Er(r,void 0,g);return nv(B,t),B})}createNodeMesh(A){let P=this.json,v=this,t=P.nodes[A];return t.mesh===void 0?null:v.getDependency("mesh",t.mesh).then(function(r){let s=v._getNodeRef(v.meshCache,t.mesh,r);return t.weights!==void 0&&s.traverse(function(D){if(D.isMesh)for(let i=0,o=t.weights.length;i<o;i++)D.morphTargetInfluences[i]=t.weights[i]}),s})}loadNode(A){let P=this.json,v=this,t=P.nodes[A],r=v._loadNodeShallow(A),s=[],D=t.children||[];for(let o=0,a=D.length;o<a;o++)s.push(v.getDependency("node",D[o]));let i=t.skin===void 0?Promise.resolve(null):v.getDependency("skin",t.skin);return Promise.all([r,Promise.all(s),i]).then(function(o){let a=o[0],c=o[1],w=o[2];w!==null&&a.traverse(function(n){n.isSkinnedMesh&&n.bind(w,GB)});for(let n=0,Q=c.length;n<Q;n++)a.add(c[n]);if(a.userData.pivot!==void 0&&c.length>0){let n=a.userData.pivot,Q=c[0];a.pivot=new k().fromArray(n),a.position.x-=n[0],a.position.y-=n[1],a.position.z-=n[2],Q.position.set(0,0,0),delete a.userData.pivot}return a})}_loadNodeShallow(A){let P=this.json,v=this.extensions,t=this;if(this.nodeCache[A]!==void 0)return this.nodeCache[A];let r=P.nodes[A],s=r.name?t.createUniqueName(r.name):"",D=[],i=t._invokeOne(function(o){return o.createNodeMesh&&o.createNodeMesh(A)});return i&&D.push(i),r.camera!==void 0&&D.push(t.getDependency("camera",r.camera).then(function(o){return t._getNodeRef(t.cameraCache,r.camera,o)})),t._invokeAll(function(o){return o.createNodeAttachment&&o.createNodeAttachment(A)}).forEach(function(o){D.push(o)}),this.nodeCache[A]=Promise.all(D).then(function(o){let a;if(r.isBone===!0?a=new at:o.length>1?a=new C9:o.length===1?a=o[0]:a=new mP,a!==o[0])for(let c=0,w=o.length;c<w;c++)a.add(o[c]);if(r.name&&(a.userData.name=r.name,a.name=s),nv(a,r),r.extensions&&ke(v,a,r),r.matrix!==void 0){let c=new VA;c.fromArray(r.matrix),a.applyMatrix4(c)}else r.translation!==void 0&&a.position.fromArray(r.translation),r.rotation!==void 0&&a.quaternion.fromArray(r.rotation),r.scale!==void 0&&a.scale.fromArray(r.scale);if(!t.associations.has(a))t.associations.set(a,{});else if(r.mesh!==void 0&&t.meshCache.refs[r.mesh]>1){let c=t.associations.get(a);t.associations.set(a,{...c})}return t.associations.get(a).nodes=A,a}),this.nodeCache[A]}loadScene(A){let P=this.extensions,v=this.json.scenes[A],t=this,r=new C9;v.name&&(r.name=t.createUniqueName(v.name)),nv(r,v),v.extensions&&ke(P,r,v);let s=v.nodes||[],D=[];for(let i=0,o=s.length;i<o;i++)D.push(t.getDependency("node",s[i]));return Promise.all(D).then(function(i){for(let a=0,c=i.length;a<c;a++){let w=i[a];w.parent!==null?r.add(Hs(w)):r.add(w)}let o=a=>{let c=new Map;for(let[w,n]of t.associations)(w instanceof z9||w instanceof JP)&&c.set(w,n);return a.traverse(w=>{let n=t.associations.get(w);n!=null&&c.set(w,n)}),c};return t.associations=o(r),r})}_createAnimationTracks(A,P,v,t,r){let s=[],D=A.name?A.name:A.uuid,i=[];function o(n){n.morphTargetInfluences&&i.push(n.name?n.name:n.uuid)}ve[r.path]===ve.weights?(o(A),A.isGroup&&A.children.forEach(o)):i.push(D);let a;switch(ve[r.path]){case ve.weights:a=Mv;break;case ve.rotation:a=Uv;break;case ve.translation:case ve.scale:a=$v;break;default:v.itemSize===1?a=Mv:a=$v;break}let c=t.interpolation!==void 0?fB[t.interpolation]:Ce,w=this._getArrayFromAccessor(v);for(let n=0,Q=i.length;n<Q;n++){let u=new a(i[n]+"."+ve[r.path],P.array,w,c);t.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(u),s.push(u)}return s}_getArrayFromAccessor(A){let P=A.array;if(A.normalized){let v=Io(P.constructor),t=new Float32Array(P.length);for(let r=0,s=P.length;r<s;r++)t[r]=P[r]*v;P=t}return P}_createCubicSplineTrackInterpolant(A){A.createInterpolant=function(v){let t=this instanceof Uv?lo:Xs;return new t(this.times,this.values,this.getValueSize()/3,v)},A.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function kB(e,A,P){let v=A.attributes,t=new B9;if(v.POSITION!==void 0){let D=P.json.accessors[v.POSITION],i=D.min,o=D.max;if(i!==void 0&&o!==void 0){if(t.set(new k(i[0],i[1],i[2]),new k(o[0],o[1],o[2])),D.normalized){let a=Io(xt[D.componentType]);t.min.multiplyScalar(a),t.max.multiplyScalar(a)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=A.targets;if(r!==void 0){let D=new k,i=new k;for(let o=0,a=r.length;o<a;o++){let c=r[o];if(c.POSITION!==void 0){let w=P.json.accessors[c.POSITION],n=w.min,Q=w.max;if(n!==void 0&&Q!==void 0){if(i.setX(Math.max(Math.abs(n[0]),Math.abs(Q[0]))),i.setY(Math.max(Math.abs(n[1]),Math.abs(Q[1]))),i.setZ(Math.max(Math.abs(n[2]),Math.abs(Q[2]))),w.normalized){let u=Io(xt[w.componentType]);i.multiplyScalar(u)}D.max(i)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}t.expandByVector(D)}e.boundingBox=t;let s=new E9;t.getCenter(s.center),s.radius=t.min.distanceTo(t.max)/2,e.boundingSphere=s}function hn(e,A,P){let v=A.attributes,t=[];function r(s,D){return P.getDependency("accessor",s).then(function(i){e.setAttribute(D,i)})}for(let s in v){let D=Lo[s]||s.toLowerCase();D in e.attributes||t.push(r(v[s],D))}if(A.indices!==void 0&&!e.index){let s=P.getDependency("accessor",A.indices).then(function(D){e.setIndex(D)});t.push(s)}return tP.workingColorSpace!==Q9&&"COLOR_0"in v&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tP.workingColorSpace}" not supported.`),nv(e,A),kB(e,A,P),Promise.all(t).then(function(){return A.targets!==void 0?YB(e,A.targets,P):e})}var Mo=(function(){var e="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",A="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",P=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),v=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t=WebAssembly.validate(P)?D(A):D(e),r,s=WebAssembly.instantiate(t,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function D(g){for(var B=new Uint8Array(g.length),b=0;b<g.length;++b){var z=g.charCodeAt(b);B[b]=z>96?z-97:z>64?z-39:z+4}for(var l=0,b=0;b<g.length;++b)B[l++]=B[b]<60?v[B[b]]:(B[b]-60)*64+B[++b];return B.buffer.slice(0,l)}function i(g,B,b,z,l,I,E){var T=g.exports.sbrk,y=z+3&-4,M=T(y*l),j=T(I.length),S=new Uint8Array(g.exports.memory.buffer);S.set(I,j);var m=B(M,z,l,j,I.length);if(m==0&&E&&E(M,y,l),b.set(S.subarray(M,M+z*l)),T(M-T(0)),m!=0)throw new Error("Malformed buffer data: "+m)}var o={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},a={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},c=[],w=0;function n(g){var B={object:new Worker(g),pending:0,requests:{}};return B.object.onmessage=function(b){var z=b.data;B.pending-=z.count,B.requests[z.id][z.action](z.value),delete B.requests[z.id]},B}function Q(g){for(var B="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(t)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+C.name+";"+i.toString()+C.toString(),b=new Blob([B],{type:"text/javascript"}),z=URL.createObjectURL(b),l=c.length;l<g;++l)c[l]=n(z);for(var l=g;l<c.length;++l)c[l].object.postMessage({});c.length=g,URL.revokeObjectURL(z)}function u(g,B,b,z,l){for(var I=c[0],E=1;E<c.length;++E)c[E].pending<I.pending&&(I=c[E]);return new Promise(function(T,y){var M=new Uint8Array(b),j=++w;I.pending+=g,I.requests[j]={resolve:T,reject:y},I.object.postMessage({id:j,count:g,size:B,source:M,mode:z,filter:l},[M.buffer])})}function C(g){var B=g.data;self.ready.then(function(b){if(!B.id)return self.close();try{var z=new Uint8Array(B.count*B.size);i(b,b.exports[B.mode],z,B.count,B.size,B.source,b.exports[B.filter]),self.postMessage({id:B.id,count:B.count,action:"resolve",value:z},[z.buffer])}catch(l){self.postMessage({id:B.id,count:B.count,action:"reject",value:l})}})}return{ready:s,supported:!0,useWorkers:function(g){Q(g)},decodeVertexBuffer:function(g,B,b,z,l){i(r,r.exports.meshopt_decodeVertexBuffer,g,B,b,z,r.exports[o[l]])},decodeIndexBuffer:function(g,B,b,z){i(r,r.exports.meshopt_decodeIndexBuffer,g,B,b,z)},decodeIndexSequence:function(g,B,b,z){i(r,r.exports.meshopt_decodeIndexSequence,g,B,b,z)},decodeGltfBuffer:function(g,B,b,z,l,I){i(r,r.exports[a[l]],g,B,b,z,r.exports[o[I]])},decodeGltfBufferAsync:function(g,B,b,z,l){return c.length>0?u(g,B,b,a[z],o[l]):s.then(function(){var I=new Uint8Array(g*B);return i(r,r.exports[a[z]],I,g,B,b,r.exports[o[l]]),I})}}})();var b9={commute:"Male_Adult_17",lookout:"Male_Adult_01",winter:"Male_Adult_07",winterFriend:"Female_Adult_01",coast:"Male_Adult_02",coastFriend:"Male_Adult_11",crowd:["Business_Male_02","Business_Male_03","Male_Adult_09","Female_Adult_06","Sports_Male_04","Female_Adult_01"]},jn=new Map,Uo=new WeakMap,Yn={},mn={},_s=new Map;var xo=[...new Set([...Object.values(b9).filter(e=>typeof e=="string"),...b9.crowd])];var $s=e=>e.replace(/[\s_]/g,"").toLowerCase();function WB(e){if(!e?.image||!e.image.width||e.image.width<384)return e;if(Uo.has(e))return Uo.get(e);let A=e.image,P=384/Math.max(A.width,A.height),v=document.createElement("canvas");v.width=Math.max(1,Math.round(A.width*P)),v.height=Math.max(1,Math.round(A.height*P)),v.getContext("2d").drawImage(A,0,0,v.width,v.height);let t=new t9(v);return t.colorSpace=e.colorSpace,t.flipY=e.flipY,t.magFilter=kP,t.minFilter=P9,t.wrapS=e.wrapS,t.wrapT=e.wrapT,Uo.set(e,t),t}async function SB(e){let A=new URL(e,globalThis.location?.href??"http://127.0.0.1:7788/");if(A.pathname.endsWith("/")||(A.pathname+="/"),_s.has(A.href))return _s.get(A.href);let P=(async()=>{await Mo.ready;let v=new Js().setMeshoptDecoder(Mo),t=i=>v.loadAsync(new URL(i,A).href),[r,s,...D]=await Promise.all([t("rocketbox-anims-male.glb"),t("rocketbox-anims-female.glb"),...xo.map(i=>t(i+".low.glb"))]);for(let[i,o]of[["m",r],["f",s]]){let a=o.scene.getObjectByName("Bip01Pelvis")??o.scene.getObjectByName("Bip01_Pelvis");Yn[i]=new Map(o.animations.map(c=>[c.name,c])),mn[i]=a?.position.clone()??tA(0,.895,0)}for(let[i,o]of D.entries()){let a=o.scene,c=new B9().setFromObject(a),w=c.max.y-c.min.y;a.traverse(n=>{if(!n.isSkinnedMesh)return;let Q=n.material;n.material=new j9({map:WB(Q.map),color:Q.color,side:Q.side,alphaTest:Q.transparent||Q.alphaTest>.05?.24:0}),n.frustumCulled=!1,n.castShadow=!1,n.receiveShadow=!1}),jn.set(xo[i],{model:a,height:w,ground:c.min.y,tag:xo[i].startsWith("Female")?"f":"m"})}})().catch(v=>{throw _s.delete(A.href),v});return _s.set(A.href,P),P}var vD=new YP,Un=new YP,xn=new VA,yn=new VA,_9=e=>e.getWorldPosition(tA());function fn(e,A,P){P.lengthSq()<1e-10||A.lengthSq()<1e-10||(vD.setFromUnitVectors(A.normalize(),P.normalize()),Un.copy(e.parent.getWorldQuaternion(new YP)).invert().multiply(vD).multiply(e.getWorldQuaternion(new YP)),e.quaternion.copy(Un),e.updateWorldMatrix(!1,!0))}function AD(e,A,P,v,t,r=1){let s=_9(e),D=_9(A).sub(s).normalize(),i=_9(P).sub(s);i.addScaledVector(D,-i.dot(D)).normalize();let o=v.clone().normalize(),a=t.clone().addScaledVector(o,-t.dot(o)).normalize();if(i.lengthSq()<.01||a.lengthSq()<.01)return;xn.makeBasis(D,i,D.clone().cross(i).normalize()),yn.makeBasis(o,a,o.clone().cross(a).normalize()),vD.setFromRotationMatrix(yn.multiply(xn.invert()));let c=e.getWorldQuaternion(new YP),w=e.parent.getWorldQuaternion(new YP).invert().multiply(vD.multiply(c));e.quaternion.slerp(w,r),e.updateWorldMatrix(!1,!0)}function PD(e,A,P){let{upper:v,fore:t,wrist:r}=e,s=_9(v),D=_9(t),i=_9(r),o=A.clone().sub(s),a=s.distanceTo(D),c=D.distanceTo(i);if(o.lengthSq()<1e-7)return;let w=HP(o.length(),.116,a+c-.002),n=o.normalize(),Q=(a*a+w*w-c*c)/(2*w),u=P.clone().sub(s);u.addScaledVector(n,-u.dot(n)).normalize();let C=s.clone().addScaledVector(n,Q).addScaledVector(u,Math.sqrt(Math.max(0,a*a-Q*Q)));fn(v,D.sub(s),C.sub(s));let g=_9(t);fn(t,_9(r).sub(g),s.addScaledVector(n,w).sub(g))}function yo(e,A,P){if(!e||Math.abs(P)<1e-4)return;let v=e.parent.getWorldQuaternion(new YP),t=e.getWorldQuaternion(new YP);e.quaternion.copy(v.invert().multiply(new YP().setFromAxisAngle(A,P)).multiply(t)),e.updateWorldMatrix(!1,!0)}function ee(e,A={}){let P=A.asset??b9.crowd[0],v=jn.get(P);if(!v)throw Error("PS2 Rocketbox source not prepared: "+P);let t=RA(e),r=Hs(v.model),s=kr(t,0,.012,0,.77,.68),D=new Map,i=[];t.add(r);let o=(A.size??1)*1.77/v.height;r.scale.setScalar(o),r.position.y=-v.ground*o,r.traverse(U=>{U.isBone&&D.set($s(U.name),U),U.morphTargetDictionary&&i.push(U)});let a=U=>D.get("bip01"+$s(U)),c=a("Head"),w=a("Spine1"),n=a("Neck"),Q=a("Pelvis"),u=U=>({upper:a(U+"UpperArm"),fore:a(U+"Forearm"),wrist:a(U+"Hand"),middle:a(U+"Finger2"),thumb:a(U+"Finger0"),little:a(U+"Finger4")}),C=u("R"),g=u("L");if(!c||!C.middle||!g.middle)throw Error("Incomplete Rocketbox cast rig: "+P);let B=[...D.values()].map(U=>[U,U.position.clone(),U.quaternion.clone(),U.scale.clone()]),b=Q.position.clone(),z=Yn[v.tag],l=new Map,I=U=>{if(l.has(U))return l.get(U);let Y=z.get(U);if(!Y)throw Error("Unknown PS2 Rocketbox motion "+U);let F=Y.tracks.map(V=>{let O=V.name.lastIndexOf("."),J=D.get($s(V.name.slice(0,O))),_=V.name.slice(O+1),aA=V.createInterpolant();return{o:J,property:_,g:aA}}).filter(V=>V.o),p={c:Y,ts:F};return l.set(U,p),p},E=RA(C.wrist),T=RA(t);xA(T,kA(11041363),0,0,0,.046,.036,.108,16),xA(T,kA(12103062),0,.055,0,.051,.048,.01,16),xA(T,kA(2169885),0,.061,0,.038,.038,.003,16),f(T,kA(12692626),0,-.005,.044,.046,.03,.004),T.visible=!1;let y=(U,Y)=>{let F=U.toLowerCase();for(let p of i)for(let[V,O]of Object.entries(p.morphTargetDictionary))V.toLowerCase().includes(F)&&(p.morphTargetInfluences[O]=Y)},M=(U,Y,F,p,V,O,J)=>{for(let _ of i)_.morphTargetInfluences.fill(0);if(y("EyeBlink",U),y(Y>0?"EyeLookOutLeft":"EyeLookInLeft",Math.abs(Y)*.15),y(Y>0?"EyeLookInRight":"EyeLookOutRight",Math.abs(Y)*.15),J&&y(J>0?"EyeLookDown":"EyeLookUp",Math.abs(J)*.25),(F==="warm"||F==="relieved")&&(y("MouthSmile",.15+p*.25+V*.09),y("CheekSquint",.11+.13*V)),F==="focused"&&(y("BrowDown",.19+p*.15),y("EyeSquint",.09)),F==="alert"&&(y("BrowInnerUp",.2+.21*p),y("EyeWide",.08+.21*p)),O){let _=HP(O.jaw??0),aA=HP(O.close??0),MA=HP(O.round??0),Z=HP(O.wide??0);y("JawOpen",_*(1-.82*aA)*.61),y("VI_10_aa",HP(O.open??0)*.52*(1-aA)),y("VI_13_O",MA*.58*(1-aA)),y("VI_11_E",Z*.52*(1-aA)),y("VI_01_PP",aA*.76),y("VI_02_FF",HP(O.teeth??0)*.49)}},j=(U,Y,F,p,V,O,J,_)=>U==="wave"?Math.min(Y.duration-.015,Y.duration*.27+_*Y.duration*.42):U==="stroll"||U==="walk"?((F*(.55+V*.46)+p)%Y.duration+Y.duration)%Y.duration:((F*(J?.68:.71)+p*.33)%Y.duration+Y.duration)%Y.duration,S=()=>t.getWorldPosition(tA());function m(U,{x:Y=0,y:F=0,z:p=0,yaw:V=0,walk:O=0,travel:J=0,phase:_=0,look:aA=0,nod:MA=0,hold:Z=0,react:BA=0,blink:UA=1.7,lean:FA=0,sit:zA=0,reach:WA=null,leftReach:hP=null,gesture:OA=0,soft:NA=0,offset:sP=0,faceCue:vA="neutral",strideTime:cA=null,stand:nA="relaxed",motion:hA=null,motionTime:uA=null,motionProgress:HA=null,speech:mA=null,gaze:DP=null,gazeDown:aP=0,blinkAmount:gP=null}={}){t.position.set(Y+sP,F,p),t.rotation.y=V;let W=hA??(zA>.4?"sit_chair_idle":O>.22?J>.72?"walk":"stroll":OA>.29?"wave":nA==="ready"?"idle_breathe":"idle"),{c:jP,ts:vP}=I(W),uP=HA!==null?HP(HA)*Math.max(0,jP.duration-.001):uA!==null?HP(uA,0,Math.max(0,jP.duration-.001)):j(W,jP,cA??U,_,J,O,zA,OA);for(let[L,q,eA,AA]of B)L.position.copy(q),L.quaternion.copy(eA),L.scale.copy(AA);for(let{o:L,property:q,g:eA}of vP)if(q==="quaternion"&&L.quaternion.fromArray(eA.evaluate(uP)).normalize(),q==="position"&&L===Q){let AA=eA.evaluate(uP),sA=AA[1]+b.y-mn[v.tag].y;Number.isFinite(sA)&&(Q.position.y=zA>.4?HP(sA,.42,.63):b.y+HP(sA-b.y,-.032,.032),zA>.4&&(Q.position.z=b.z+HP(AA[2],-.12,.12)))}t.updateMatrixWorld(!0);let DA=tA(1,0,0).applyQuaternion(t.quaternion),yP=tA(0,1,0),pA=tA(0,0,1).applyQuaternion(t.quaternion);yo(w,DA,FA*.96),yo(c,yP,aA*.82),yo(c,DA,MA*.8-.052*BA),M(gP??_A(1-Math.abs(U-UA)/.108),DP??aA,vA,BA,NA,mA,aP),T.visible=Z>.055&&!WA;let KA=(L,q,eA)=>t.localToWorld(tA(L,q,eA)),x=S();if(T.visible){let L=I("drink");for(let N of L.ts)N.property==="quaternion"&&/bip01rfinger/.test($s(N.o.name))&&N.o.quaternion.fromArray(N.g.evaluate(L.c.duration*.46)).normalize();let q=KA(-.135,1.015+(.24+.065*NA)*Z-(zA>.4?.29:0),.11+.265*Z);PD(C,q,KA(-.5,.94,.06));let eA=DA.clone().multiplyScalar(.87).addScaledVector(pA,.4);AD(C.wrist,C.middle,C.thumb,eA,yP,.96);let AA=_9(C.wrist),sA=_9(C.middle).sub(AA).normalize(),wA=AA.clone().addScaledVector(sA,.094).addScaledVector(pA,.021).add(tA(0,.018,0));if(T.position.copy(t.worldToLocal(wA.clone())),Z>.47&&NA>.49){let N=wA.clone().addScaledVector(DA,.085).addScaledVector(pA,-.022).add(tA(0,-.038,0)),$=_A((NA-.49)/.37);PD(g,_9(g.wrist).lerp(N,$),KA(.47,.96,.09)),AD(g.wrist,g.middle,g.thumb,DA.clone().negate(),yP,.92*$)}}if(WA){let L=tA(...WA);PD(C,L,KA(-.48,.89,-.05)),AD(C.wrist,C.middle,C.thumb,pA,DA,.82)}if(hP){let L=tA(...hP);PD(g,L,KA(.46,.88,.07)),AD(g.wrist,g.middle,g.thumb,pA,DA.clone().negate(),.78)}t.updateMatrixWorld(!0),s.scale.set(1+.15*O,1+.11*O,1)}return{root:t,pose:m,head:c,cup:T,grip:E,bones:D,setFaceShape:y,support:()=>0}}var Gn=[[0,"Rain at street level","street",43],[2.2,"Walk to the lit kiosk","street",49],[4.2,"Cup in hand","street",43],[6.1,"Night tram aisle","tram",43],[8.33,"Window-side profile","tram",44],[10.37,"The ridge terminus","hill",45],[12.57,"Recognize a familiar face","hill",49],[14.47,"Answer the look","hill",46],[16.53,"Two figures above the city","hill",45]],kn=[[0,"Waiting by the shelter","hill",44],[2.53,"Over the waiting shoulder","hill",44],[4.87,"The other look","hill",42],[6.97,"Glance down at the cup","hill",44],[9.5,"Hold on the reaction","hill",42]],dn=(e,A,P,v)=>({study:e,width:A,height:P,fps:30,durationInFrames:v,scenes:(e==="montage"?Gn:kn).map(([t,r],s,D)=>({name:r,t0:t,t1:D[s+1]?.[0]??v/30}))}),eD={montage:dn("montage",540,960,558),dialogue:dn("dialogue",640,480,360)};function pn(e,A=[]){e.updateMatrixWorld(!0);let P=new Map,v=e.matrixWorld.clone().invert();for(let t of e.children.slice())A.includes(t)||t.traverse(r=>{if(!r.isMesh||r.geometry.type!=="BoxGeometry"||Array.isArray(r.material)||r.material.transparent)return;let s=r.material.uuid;P.has(s)||P.set(s,[]),P.get(s).push(r)});for(let t of P.values())if(t.length>2){let r=new Lv(t[0].geometry,t[0].material,t.length);for(let[s,D]of t.entries())r.setMatrixAt(s,v.clone().multiply(D.matrixWorld)),D.removeFromParent();r.instanceMatrix.needsUpdate=!0,e.add(r)}}function Wn(e,A=eD.montage){let P=A.study??"montage",v=eD[P],t=P==="montage"?Gn:kn,r=e.getContext("2d",{alpha:!1}),s=document.createElement("canvas"),D=P==="montage"?672:432,i=Math.round(D*(A.width??e.width)/(A.height??e.height)),o=new Lt({canvas:s,antialias:!1,preserveDrawingBuffer:!0,alpha:!1,powerPreference:"high-performance"});o.shadowMap.enabled=!0,o.shadowMap.type=Me,o.setPixelRatio(1),o.setSize(i,D,!1),o.outputColorSpace=BP,o.toneMapping=fe,o.toneMappingExposure=1.12;let a=new FP(44,i/D,.05,160),c={},w=!1;function n(B){if(c[B])return c[B];let b=B==="street"?un():B==="tram"?bn():En();if(pn(b.scene,[b.outer,b.van,b.car,b.shelter,...b.fixtures??[]].filter(Boolean)),b.outer&&pn(b.outer),b.a=ee(b.scene,{asset:b9.commute}),b.b=ee(b.scene,{asset:b9.lookout,size:.98}),b.extra=Array.from({length:B==="street"?13:B==="tram"?4:5},(z,l)=>ee(b.scene,{asset:b9.crowd[(l+(B==="street"?0:2))%b9.crowd.length],size:.89+EA(l*37)*.18})),B==="street"&&(b.umbrellas=[5519696,4215920,6179406].map(z=>{let l=RA(b.scene),I=kA(z);return I.side=xP,TP(l,new f9(1,9,4,0,Math.PI*2,0,Math.PI/2),I,0,0,0).scale.set(.54,.21,.54),xA(l,kA(7694692),0,-.36,0,.012,.013,.73,7),l})),B==="hill"){for(let l of[b.car,b.shelter,...b.fixtures,b.a.root,b.b.root,...b.extra.map(I=>I.root)])l.traverse(I=>{I.isMesh&&!I.material.transparent&&(I.castShadow=!0)});let z=RA(b.scene,3.26,.5,-1.95);z.visible=!1}return c[B]=b,b}let Q=(B,b,z,l,I,E,T,y=0)=>{a.position.set(B,b,z),a.up.set(0,1,0),a.lookAt(l,I,E),a.rotateZ(y),a.fov=T,a.updateProjectionMatrix()};function u(B,b,z){let[l,,I,E]=t[B],T=n(I),y=b-l;if(T.a.root.visible=!0,T.b.root.visible=!1,I==="street"){T.weather(b),T.van.position.z=-14+1.32*b,T.van.rotation.y=0,T.van.userData.wheels.forEach(M=>M.rotation.x=1.32*b/.305);for(let M=0;M<T.extra.length;M++){let j=M%2?1:-1,S=M<5?2.8-M*.97:-2-M*1.25,m=M%3===1?1:-1,U=j*(5.82+EA(M*3)*1.52),Y=S+b*m*.65;if(T.extra[M].pose(b,{x:U,y:.077,z:Y,yaw:m===1?0:Math.PI,walk:1,travel:.65,phase:M*.317,hold:M<3?.72:0}),M<3){T.extra[M].cup.visible=!1;let F=T.extra[M].grip;F.updateWorldMatrix(!0,!1);let p=F.getWorldPosition(tA());T.umbrellas[M].position.set(p.x,p.y+.76,p.z),T.umbrellas[M].rotation.z=.028*Math.sin(b*5+M)}}}if(I==="tram"&&(T.outer.position.z=y*3.9+(B===4?8.55:0),T.extra.forEach((M,j)=>M.pose(b,{x:j===2?-.52:j%2?1.1:-1.01,z:[-.97,-1.13,-3.47,-3.04][j],yaw:j===2?.17:j%2?-1.48:1.48,hold:j===1?.46:0,sit:j===2?0:1,look:.12*Math.sin(b+j),blink:6.8+j*.7}))),I==="hill"&&(T.extra.forEach((M,j)=>M.pose(b,{x:j<2?-5.7+j*.93:3.5+(j-2)*1.32,z:-3.65-j%2*.31+b*.055,yaw:j%2?Math.PI:1.3,walk:j%2?0:.5,travel:.16,phase:j*.33})),T.b.root.visible=!0),P==="montage")if(B===0)T.a.pose(b,{x:-2.82,y:.012,z:2.2-b*.93,yaw:Math.PI-.25,walk:1,travel:.96,phase:.15}),Q(2.7-.64*z,2.75-.16*z,6.25-.14*z,-2.29,1.19,-.4,E+4,-.007);else if(B===1){let M=.25-y*.83;T.a.pose(b,{x:-2.82,y:.012,z:M,yaw:Math.PI-.36,walk:1,travel:.83,phase:.15,look:.16}),Q(-2.08-.35*z,1.42+.025*Math.sin(y*11),M+2.85,-3.3,1.08,M-.59,E,-.011)}else if(B===2){let M=_A(y/.5);T.a.pose(b,{x:-3,z:-1.3,yaw:.55,hold:.25+M*.75,look:-.26+.17*M,nod:.21-.21*M,blink:5.61}),Q(-2.18+.22*z,1.44,-.03-.09*z,-2.98,1.33,-1.3,E,.005)}else if(B===3)T.a.pose(b,{x:.2,z:.6,yaw:-.15,hold:.88,look:.29,lean:.028*Math.sin(b*2.4),blink:7.6}),Q(-.37+.1*z,1.53,3.94-.17*z,-.04,1.26,-.23,E+5,-.006);else if(B===4){let M=_A((y-.3)/.66);T.a.pose(b,{x:.33,z:.83,yaw:-.28,hold:.92,look:.12+M*.61,nod:-.025*M,lean:.023*Math.sin(b*2.4),blink:9.66}),Q(-.76+.05*z,1.54,1.36-.05*z,.34,1.47,.82,E+1,0)}else{let M=B>=6,j=_A((b-12.7)/.71),S=M?-.74:-1.73+.45*y;T.a.pose(b,{x:S,z:M?.35:.61-y*.12,yaw:M?1.28:1.43,hold:.85,walk:M?0:1,travel:.47,look:.19,blink:14.12,react:B===6?.5*j:0}),T.b.pose(b,{x:.69,z:.14,yaw:-1.04,hold:0,look:M?-.11:-.24,react:B===7?.58*_A((y-.12)/.32)*_A((2-y)/.5):0,blink:15.73}),B===5&&Q(4.55-.7*z,2.66,7.8-.23*z,-1.06,1.02,-1.9,E,-.004),B===6&&Q(1.67,1.61,2.03-.14*z,-.73,1.49,.34,E,.008),B===7&&Q(-1.6+.06*z,1.51,1.5,.69,1.49,.17,E,-.007),B===8&&Q(.47+.26*z,1.18+.13*z,5.15,-.01,1.14,-.28,E,0)}else{let M=B===1?_A((y-.13)/.38):B===3?_A(y/.4):0,j=B===2?.56*_A(y/.38)*_A((2.1-y)/.4):B===4?.38*_A((y-.4)/.59):0;T.a.pose(b,{x:-.7,z:.34,yaw:1.26,look:.18,nod:B===3?.16*M:0,hold:.7+.27*M,react:.32*M,blink:4.11}),T.b.pose(b,{x:.65,z:.12,yaw:-1.08,look:-.14,nod:B===4?.2*j:0,react:j,blink:10.7}),B===0&&Q(.42-.29*z,1.35,4.3,.04,1.14,-.48,E),B===1&&Q(1.03,1.61,1.53-.065*z,-.69,1.49,.34,E,.002),B===2&&Q(-1.13,1.56,1.63,.66,1.48,.13,E,-.003),B===3&&Q(.24,1.46,2.46,.01,1.18,.15,E),B===4&&Q(-.575,1.56,1.09-.08*z,.65,1.54,.125,E)}o.render(T.scene,a)}function C(B){if(w)return;let b=HP(B,0,v.durationInFrames-1)/30,z=Math.max(0,t.findLastIndex(T=>T[0]<=b)),l=HP((b-t[z][0])/((t[z+1]?.[0]??v.durationInFrames/30)-t[z][0]));u(z,b,l);let I=e.width,E=e.height;r.fillStyle="#171b28",r.fillRect(0,0,I,E),r.imageSmoothingEnabled=!0,r.imageSmoothingQuality="medium",r.drawImage(s,0,0,I,E)}function g(){w=!0;let B=new Set,b=z=>{z&&!B.has(z)&&(B.add(z),z.dispose?.())};for(let{scene:z}of Object.values(c))z.traverse(l=>{l.isInstancedMesh&&b(l),b(l.geometry);let I=Array.isArray(l.material)?l.material:[l.material];for(let E of I)b(E?.map),b(E?.emissiveMap),b(E)});o.dispose(),o.forceContextLoss()}return{drawFrame:C,dispose:g}}var IP=e=>kA(e),tD=e=>I9(e),te=Math.PI*2,$A=IP(3421241),fE=IP(2368556),jE=IP(6842225),ft=IP(11113051),pv=IP(13285018),Yt=tD(16764040),sD=IP(7958112),$9=IP(13878440),Go=IP(8863547),re=IP(14014684),FB=e=>Math.abs(e)%5,s9=(e,A,P)=>kA(16777215,dv(e,A,P)),We=s9("#785958","brick",12),wv=s9("#b5a58e","stone",23),RP=s9("#7b7485","stone",37),KP=s9("#795943","wood",45),Yo=s9("#a89983","cloth",77),Rn=s9("#5f6068","road",29),fo=s9("#c3c0d0","road",8),OB=s9("#a98270","stone",27),YE=s9("#595d61","cloth",8),qB=[tD(13345143),tD(15845762),IP(5134703),tD(10385256),IP(4346471)];function iD(e,A,P,v,t,r,s,D){let i=new Vv,o=document.createElement("canvas");o.width=8,o.height=224;let a=o.getContext("2d"),c=a.createLinearGradient(0,0,0,224);for(let[Q,u]of[[0,e],[.42,e],[.526,A],[.68,A],[1,A]])c.addColorStop(Q,u);a.fillStyle=c,a.fillRect(0,0,8,224);let w=new t9(o);w.colorSpace=BP,TP(i,new f9(143,24,16),new OP({map:w,side:qP,depthWrite:!1,fog:!1}),0,0,0).renderOrder=-100,i.fog=new Zv(new YA(A),P[0],P[1]),i.add(new Ae(v,t,1.62));let n=new V9(r,s);return n.position.set(...D),i.add(n),i}function cv(e,A,P,v,t,r,s,D=4,i=9){let o=A.clone();o.map&&(o.map=o.map.clone(),o.map.repeat.set(D,i),o.map.needsUpdate=!0);let a=TP(e,new r9(r,s),o,P,v,t);return a.rotation.x=-Math.PI/2,a}function mt(e,A,P,v,t,r=5,s=10){let D=new yv(A,r,s,1.64);return e.add(D),D.position.set(P,v,t),D}var jo;function oD(e,A,P,v,t,r,s,D=!1){if(!jo){let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),c=a.createRadialGradient(32,32,0,32,32,32);c.addColorStop(0,"#ffffffa8"),c.addColorStop(.21,"#ffffff76"),c.addColorStop(.55,"#ffffff33"),c.addColorStop(1,"#ffffff00"),a.fillStyle=c,a.fillRect(0,0,64,64),jo=new t9(o)}let i=TP(e,new r9(r,s),new OP({map:jo,color:A,transparent:!0,depthWrite:!1,blending:xe,side:xP}),P,v,t);return D&&(i.rotation.x=-Math.PI/2),i}function jt(e,A,P,v,t=0,r=!1){let s=RA(e,A,P,v);xA(s,$A,0,.27,0,.087,.11,.54,9),xA(s,$A,0,1.48,0,.034,.052,2.7,9),xA(s,$A,0,2.77,0,.19,.106,.15,6),xA(s,Yt,0,2.97,0,.116,.164,.28,6);for(let D=0;D<6;D++){let i=D*te/6;wP(s,$A,tA(Math.sin(i)*.16,2.83,Math.cos(i)*.16),tA(Math.sin(i)*.123,3.12,Math.cos(i)*.123),.013)}return xA(s,$A,0,3.14,0,.012,.196,.15,6),r&&(mt(s,16756066,0,2.74,0,5,4.5),oD(s,10842432,0,.018,0,2.05,3.5,!0)),s}function Kn(e,A,P,v,t,r,s,D=!0){let i=qB[FB(s)];D&&f(e,RP,A,P,v-.025,t+.115,r+.105,.113),f(e,$A,A,P,v,t,r,.063),f(e,i,A,P,v+.04,t*.84,r*.83,.026),f(e,sD,A,P-.07*r,v+.06,t*.9,.025,.026),f(e,$A,A,P,v+.06,.024,r*.91,.021),f(e,pv,A,P-r*.52,v+.017,t+.1,.056,.17)}function mo(e,A,P,v,t,r,s,D,i=!1){let o=RA(e,A,P,v),a=i?wv:[We,RP,wv,Yo][Math.abs(D)%4];f(o,a,0,r*.5,0,t,r,s),f(o,RP,0,.31,s*.5+.07,t,.62,.14),f(o,pv,0,r-.09,s*.5+.03,t+.14,.125,.16),f(o,$A,0,r+.16,0,t+.08,.32,s+.1);for(let n of[-1,1]){f(o,pv,n*(t/2-.13),r*.5,s/2+.055,.2,r,.11);for(let Q=0;Q<4&&i;Q++)f(o,RP,n*(t/2-.156),.52+Q*.45,s/2+.105,.29,.25,.18)}let c=Math.max(2,Math.floor(r/1.27)),w=Math.max(2,Math.floor(t/.91));for(let n=0;n<c;n++){let Q=.96+n*(r-1.14)/c;f(o,pv,0,Q-.45,s*.5+.055,t-.19,.082,.136);for(let u=0;u<w;u++)Kn(o,t*((u+.5)/w-.5),Q,s*.5+.05,.56,.7,D+u*11+n*13,i||n===0)}if(i){for(let n=0;n<7;n++){let Q=t*((n+.5)/7-.5);f(o,RP,Q,r+.36,s*.5+.13,.3,.41,.24)}f(o,wv,0,r+.55,-s*.15,t*.46,1.1,s*.46),xA(o,$A,0,r+1.13,-s*.15,.22,t*.28,.73,4).rotation.y=Math.PI/4}return o}function Sn(e,A,P,v,t,r,s=0){let D=xA(e,r,A,P,v,t,t,.042,32);return D.rotation.x=Math.PI*.5,D.rotation.z=s,D}function RB(e,A,P,v,t){Sn(e,A,P,v,t*1.11,$A),Sn(e,A,P,v+.025,t,Yt);for(let r=0;r<12;r++){let s=r*te/12,D=f(e,$A,A+Math.sin(s)*t*.83,P+Math.cos(s)*t*.83,v+.052,t*.1,t*.21,.021);D.rotation.z=-s}wP(e,$A,tA(A,P,v+.059),tA(A+.36*t,P+.2*t,v+.059),t*.04),wP(e,$A,tA(A,P,v+.059),tA(A-.34*t,P+.63*t,v+.059),t*.032)}function KB(e){let P=new Float32Array(1410),v=new EP;v.setAttribute("position",new SP(P,3));let t=new Ee(v,new Nv({color:15326701,size:.042,transparent:!0,opacity:.71,depthWrite:!1}));return t.frustumCulled=!1,e.add(t),r=>{for(let s=0;s<470;s++){let D=((EA(s*19)*13-r*(.68+EA(s*41)*.62))%13+13)%13;P[s*3]=EA(s*27)*24-12+(D-4)*.18,P[s*3+1]=D,P[s*3+2]=EA(s*71)*45-33+.32*Math.sin(r*.5+s)}v.attributes.position.needsUpdate=!0}}function rD(e,A,P,v,t=1,r=!1){let s=RA(e,A,P,v);s.scale.setScalar(t),xA(s,KP,0,1.1,0,.04,.087,2.2,8);for(let D=0;D<5;D++){let i=1.05-D*.144;xA(s,[IP(3296331),IP(4216916),IP(5399386)][D%3],0,.72+D*.4,0,.008,i,1.3-D*.114,9),r&&xA(s,re,0,1.01+D*.39,0,.008,i*.7,.92-D*.085,9)}return s}function ZB(){let e=iD("#292c58","#8b7b99",[18,118],12038619,7364981,12635391,1.22,[-9,10,6]);cv(e,IP(4868719),0,-3.7,-14,172,165,1,1),cv(e,fo,0,.012,-61.31,125,53.85,18,16),cv(e,RP,0,.01,-35.75,124,2.92,23,1.2),cv(e,fo,0,.012,31.12,126,36.25,19,15);for(let t=0;t<29;t++){let r=(t-14)*4.41;f(e,RP,r,-1.99,-34.3,4.43,3.99,1.55),f(e,pv,r,-.15,-33.49,4.43,.33,.49),f(e,re,r,.036,-33.41,4.43,.043,.54),t%2===0&&jt(e,r,0,-35.39,0,!1),t%3===0&&Math.abs(r)>6&&rD(e,r,.02,-37.64,.72+EA(t*4)*.31,!0)}cv(e,fo,0,0,-11,7.88,49,7,15),cv(e,Rn,1.65,.016,-11,4.56,49,3,16);for(let t=0;t<18;t++){let r=11-t*2.64;f(e,IP(9734539),-.58,.03,r,.065,.025,2.52),f(e,IP(10588577),3.91,.03,r,.071,.027,2.56),t%2===0&&f(e,$9,1.5,.029,r,.061,.012,.85);for(let s of[-3.85,3.95]){f(e,RP,s,.14,r,.31,.28,2.72),f(e,wv,s,.835,r,.24,.093,2.69),f(e,re,s,.893,r,.28,.024,2.66),t%3===0&&f(e,RP,s,.53,r+.145,.365,1.08,.4);for(let D=0;D<6;D++){let i=r+(D-2.5)*.422;f(e,RP,s,.48,i,.11,.56,.096),wP(e,RP,tA(s,.42,i-.174),tA(s,.73,i+.04),.038),wP(e,RP,tA(s,.42,i+.174),tA(s,.73,i-.042),.038)}}t%3===0&&jt(e,-3.5,0,r-.2,0,t<7)}for(let t=0;t<18;t++){let r=(t-9)*6.3,s=-42.2+Math.sin(t*.31)*1.8,D=mo(e,r,.019,s,5.4,6.6+EA(t*31)*4.9,3.1,t+30,t%3!==1);D.rotation.y=.1*Math.cos(t*.8)}let A=mo(e,4.55,.02,-43,3.9,14.95,3.4,25,!0);RB(A,0,13.08,1.83,.769),f(A,wv,0,15.88,-.15,2.68,1.11,2.38),f(A,RP,0,16.37,-.15,2.79,.25,2.47),xA(A,$A,0,17.29,-.15,.16,1.9,1.8,4).rotation.y=Math.PI/4,xA(A,ft,0,18.55,-.15,.015,.068,1.18,8);for(let t=0;t<29;t++){let r=EA(t*14),s=oD(e,t%5?10779489:9857450,(t-15)*2.52,-3.656,-21+EA(t*43)*5,.18+r*.55,2.1+r*4.2,!0);s.material.opacity=.37}let P=RA(e,-2.86,.024,-23.4);jt(P,0,0,0,0,!0),h9(P,"RIVER GATE",.22,1.93,.28,.98,.25,"#363d46","#eee0c1"),rD(e,-3.49,.025,-26.1,.43,!0);for(let t=0;t<6;t++)rD(e,-5.2-t*2.16,.018,-39.14+t*.32,.42+EA(t+91)*.32,!0);let v=RA(e,-1.82,0,-24);f(v,We,-.41,.64,0,1.9,1.27,1.39),f(v,KP,-.41,1.29,0,2.06,.11,1.55);for(let t of[-1.33,.5])f(v,$A,t,1.67,.58,.062,.92,.07);f(v,$A,-.41,2.16,-.08,2.34,.16,1.87),f(v,re,-.41,2.251,-.08,2.36,.032,1.84);for(let t=0;t<6;t++){let r=-1.1+t*.27;xA(v,t%2?$9:Go,r,1.434,.64,.053,.045,.18,9),xA(v,$A,r,1.526,.64,.058,.054,.02,12)}return mt(v,16754244,-.44,1.98,.96,4.6,4.7),{scene:e,update:KB(e)}}function VB(e,A,P,v,t,r,s,D){let i=[],o=[],a=[];for(let n=0;n<=22;n++){let Q=n*Math.PI/22,u=A+Math.cos(Q)*P/2,C=v+Math.sin(Q)*t;if(i.push(u,C,r,u,C,s),a.push(n/22*4,0,n/22*4,5),n){let g=n*2;o.push(g-2,g-1,g+1,g-2,g+1,g)}}let w=new EP;w.setAttribute("position",new AP(i,3)),w.setAttribute("uv",new AP(a,2)),w.setIndex(o),w.computeVertexNormals(),TP(e,w,D,0,0,0)}function Fn(e,A,P,v,t,r,s,D=.1,i=.21){let o=new _v;for(let a=0;a<=20;a++){let c=a*Math.PI/20,w=A+Math.cos(c)*P/2,n=v+Math.sin(c)*t;a?o.lineTo(w,n):o.moveTo(w,n)}for(let a=20;a>=0;a--){let c=a*Math.PI/20;o.lineTo(A+Math.cos(c)*(P/2-D),v+Math.sin(c)*(t-D))}return o.closePath(),TP(e,new wt(o,{depth:i,bevelEnabled:!1}),s,0,0,r-i/2)}function HB(){let e=iD("#171f34","#352c33",[18,78],14141879,6641483,16768442,1.3,[2,5,4]);cv(e,OB,0,.012,-11,8.3,50,8,18);for(let s=0;s<16;s++){let D=9-s*2.64;for(let i of[-3.11,1.65])f(e,pv,i,.025,D,.068,.013,2.4);if(s%2===0)for(let i=0;i<4;i++)f(e,re,2.37+i*.29,.031,D,.16,.015,.04);f(e,$9,2.83,.032,D,.18,.017,2.65)}let A=wv.clone();A.side=xP,VB(e,.35,10.8,2.8,2.44,-44,14,A),f(e,wv,-5.04,1.48,-14,.3,2.96,57),f(e,We,-4.88,.36,-14,.32,.72,57),f(e,RP,5.71,1.43,-14,.31,2.86,57);for(let s=0;s<12;s++){let D=9-s*4.55;Fn(e,.35,10.84,2.8,2.49,D,wv,.24,.28),Fn(e,.35,10.5,2.8,2.25,D,pv,.075,.11);for(let o of[-4.8,5.37])f(e,wv,o,1.45,D,.395,2.9,.43),f(e,sD,o,.195,D,.61,.39,.68),f(e,pv,o,2.72,D,.55,.265,.6),f(e,RP,o,2.57,D,.48,.067,.52);let i=RA(e,.28,3.51,D-.14);xA(i,ft,0,.66,0,.04,.038,1.3,9),xA(i,ft,0,.02,0,.47,.4,.09,12),xA(i,$A,0,-.059,0,.28,.25,.082,12);for(let o=0;o<8;o++){let a=te*o/8,c=Math.sin(a)*.48,w=Math.cos(a)*.48;wP(i,ft,tA(c*.62,.021,w*.62),tA(c,.145,w),.018),xA(i,Yt,c,.225,w,.048,.061,.174,8)}if(s<5&&mt(i,16767886,0,-.26,0,14,8.8),s%2===0){let o=RA(e,-4.7,1.52,D-1.01);o.rotation.y=Math.PI*.5,f(o,$A,0,0,0,1.32,.88,.072),h9(o,"RIVER GATE",0,.267,.039,1.23,.25,"#6a5149","#f4dcac");for(let c=0;c<6;c++)f(o,c%3===0?Go:$9,0,.08-c*.064,.041,1.1,.017,.012);let a=RA(e,-3.97,0,D-.45);for(let c=0;c<5;c++)f(a,KP,-.17+c*.083,.465,0,.079,.075,1.4);for(let c of[-.56,.56])f(a,$A,0,.213,c,.31,.42,.084)}}let P=RA(e,4.25,0,-13.2),v=s9("#38576e","cloth",28),t=IP(8166300);for(let s=0;s<6;s++){let D=14-s*5.64;f(P,v,0,.83,D,1.89,1.76,5.55),f(P,v,0,2.17,D,1.89,.86,5.55),f(P,$A,0,2.64,D,1.69,.12,5.56),f(P,t,-.943,1.177,D,.026,.088,5.56);for(let i of[-1.71,-.6,.64,1.73])f(P,$A,-.955,1.78,D+i,.076,.699,.91),f(P,Yt,-.999,1.806,D+i,.019,.546,.758),f(P,sD,-1.013,1.796,D+i,.024,.546,.023),f(P,v,-1.021,1.64,D+i,.016,.111,.736),i<0&&f(P,$A,-.99,.88,D+i,.038,.042,.681);for(let i of[-1,1])f(P,t,-.965,1.197,D+i*.019,.035,2.31,.016);f(P,$A,-.966,1.184,D,.038,2.2,.031)}let r=RA(e,4.25,-.255,-14);for(let s of[-.64,.64])f(r,$A,s,.09,0,.08,.114,47);return{scene:e,train:P,update(s){P.position.z=-16.4+Math.min(s,1.6)*.04+Math.max(0,s-5.8)**1.3*.27}}}function Zn(e,A,P,v,t,r,s="#337e88"){let D=document.createElement("canvas");D.width=256,D.height=128;let i=D.getContext("2d");i.fillStyle=s,i.fillRect(0,0,256,128);for(let c=0;c<970;c++)i.fillStyle=["#bbc8b523","#162f5c34","#285a7838","#68b4ad45"][c%4],i.fillRect(EA(c*87)*256,EA(c*43)*128,4+EA(c*22)*21,1+EA(c*93)*2);let o=new t9(D);o.colorSpace=BP,o.wrapS=o.wrapT=k9,o.repeat.set(t/5,r/5);let a=TP(e,new r9(t,r),new j9({map:o,color:16777215}),A,P,v);return a.rotation.x=-Math.PI/2,o}var F9=e=>3*Math.sin(.044*e)+1.5*Math.sin(.084*e+.17),yt=e=>.016*-e+.33*Math.sin(e*.044);function Rr(e,A,P,v,t,r,s=1.45){let D=[],i=[],o=[],a=0;for(let n=t;n<r+s*.25;n+=s,a++){let Q=P(n,A);D.push(...Q[0],...Q[1]),i.push(0,a*.245,1,a*.245),a&&o.push(a*2-2,a*2,a*2+1,a*2-2,a*2+1,a*2-1)}let c=new EP;c.setAttribute("position",new AP(D,3)),c.setAttribute("uv",new AP(i,2)),c.setIndex(o),c.computeVertexNormals();let w=v.clone();w.side=xP,TP(e,c,w,0,0,0)}function JB(){let e=iD("#3685bd","#aec7cc",[29,139],12838129,8812654,16766631,2.33,[8,12,8]),A=Zn(e,-69,-8.13,-42,180,204),P=IP(12034186),v=s9("#747153","road",71),t=["#a98c74","#8a7668","#a08571","#a89076","#a88870"].map((n,Q)=>s9(n,"stone",Q+27)),r=(n,Q,u=0)=>[F9(n)+Q,yt(n)+u,n];Rr(e,[-3.55,3.55],(n,Q)=>Q.map(u=>r(n,u)),Rn,-115,23);let s=n=>2.7+1.3*Math.cos(n*.16),D=(n,Q)=>Q<17?s(n)*(Q-3.55)/13.45:s(n)+Math.min(6,(Q-17)*.13)*(1+.22*Math.sin(n*.16));for(let n of[[3.55,8],[8,17],[17,23],[23,30],[30,55]])Rr(e,n,(Q,u)=>u.map(C=>r(Q,C,D(Q,C))),v,-115,23);Rr(e,[-6.1,-3.55],(n,Q)=>Q.map(u=>r(n,u,u<-4?-.32:.06)),v,-115,23);let i=(n,Q)=>{let u=Q/7,C=Mt(yt(n)-.31,-8,u);return[F9(n)-6.1-3.04*u+Math.sin(n*.29+u*1.9)*(.23+.34*u)*Math.sin(u*Math.PI/2),C,n]};for(let n=0;n<7;n++)Rr(e,[n,n+1],(Q,u)=>u.map(C=>i(Q,C)),t[n===0?0:n%3+2],-115,23,1.45);Rr(e,[7,9.55],(n,Q)=>Q.map(u=>u===7?i(n,7):[i(n,7)[0]-1.9-.32*Math.sin(n*.39),-8.1,n]),P,-115,23,1.45);let o=[];for(let n=0;n<129;n++){let Q=20-n*1.04,u=F9(Q)-11.5+EA(n*13)*.87,C=oD(e,n%3?10475472:6469304,u,-8.068,Q,1.1+EA(n*14)*.86,1.52+EA(n*22)*1.12,!0);o.push([C,u])}for(let n=0;n<63;n++){let Q=18-n*2.05,u=F9(Q),C=yt(Q),g=RA(e,u,C,Q);g.rotation.y=Math.atan2(F9(Q+1)-u,1),xA(g,$A,-3.94,.31,0,.032,.039,.66,8);let B=Q-2.08;wP(e,sD,tA(u-3.94,C+.53,Q),tA(F9(B)-3.94,yt(B)+.53,B),.042),f(g,$9,0,.02,0,.087,.021,1.02);for(let b of[-3.39,3.37])f(g,IP(11381658),b,.015,0,.064,.015,2.1);if(n%3===0){let b=5.28+EA(n*81)*3.9,z=C+D(Q,b);for(let l=0;l<3;l++)rD(e,u+b+l*.83,z,Q+EA(n*7+l*81)*2,.63+EA(n*17+l)*1.44,!1);f(g,RP,3.83,.268,0,.57,.52,1.65)}if(n%8===0){let b=F9(Q)-5.35;for(let z=0;z<7;z++){let l=z*te/7;wP(e,IP(5796692),tA(b,C-.24,Q),tA(b+Math.sin(l)*.62,C-.18+EA(n+z)*.58,Q+Math.cos(l)*.41),.028)}}}let a=new _v;[[-56,-130],[-34,-116],[-31,-99],[-37,-88],[-34,-79],[-24,-74],[-14,-78],[-9,-86],[8,-99],[5,-130]].forEach(([n,Q],u)=>{u?a.lineTo(n,Q):a.moveTo(n,Q)}),a.closePath();let c=TP(e,new wt(a,{depth:2.16,bevelEnabled:!1}),t[0],0,-5.92,0);c.rotation.x=Math.PI/2;let w=TP(e,new zr(a),v.clone(),0,-5.915,0);w.material.side=xP,w.rotation.x=Math.PI/2;for(let n=0;n<3;n++)for(let Q=0;Q<9;Q++){let u=-29.4+Q*2.16+n%2*.7,C=-86.5-n*3.1+Math.cos(Q*.35)*1.45;Wr(e,{x:u,y:-5.915,z:C,w:1.6+EA(Q*23+n)*.35,h:1.67+EA(Q*43+n*67)*2.61,d:1.55+n*.18,seed:50+Q*37+n*201,far:!0,turn:.13*Math.sin(Q+n)})}for(let n=0;n<8;n++){let Q=-23-EA(n*27)*22,u=-18-n*8.5,C=RA(e,Q,-8.04,u),g=mv(C,re,0,.035,0,.31,.115,1.16,12);xA(C,$A,0,.66,0,.018,.018,1.25,7);let B=new EP;B.setAttribute("position",new AP([0,.27,-.66,0,.27,.48,0,1.26,0],3)),B.computeVertexNormals();let b=re.clone();b.side=xP,TP(C,B,b,0,0,0),C.rotation.y=EA(n*11)*.6}return{scene:e,update(n){A.offset.set(n*.037,n*.024),o.forEach(([Q,u],C)=>{Q.position.x=u+.49*Math.sin(n*1.2+C*.34),Q.material.opacity=.32+.21*Math.sin(n*2.1+C*.39)})}}}function DD(e,A,P,v,t=KP){let r=RA(e,A,0,P);r.rotation.y=v,f(r,t,0,.443,0,.45,.089,.44);for(let s of[-1,1]){for(let D of[-.182,.182])f(r,t,s*.183,.218,D,.051,.435,.054);f(r,t,s*.181,.706,-.189,.055,.65,.052)}for(let s=0;s<3;s++)f(r,t,0,.934-s*.1,-.189,.39,.06,.056);return r}var NB=e=>[15655871,14400082,5533336,10832196,8410754,5013596,10844752,2499884][e];function Vn(e,A,P,v,t=5989969){let r=RA(e,A,P,v),s=IP(t);return xA(r,s,0,.1,0,.047,.049,.194,10),xA(r,s,0,.213,0,.022,.047,.042,10),xA(r,s,0,.267,0,.021,.023,.075,10),xA(r,$9,0,.113,0,.049,.049,.055,11),xA(r,ft,0,.31,0,.024,.024,.029,10),r}function po(e,A,P,v){let t=RA(e,A,P,v);return xA(t,IP(10316598),0,.084,0,.052,.041,.168,12),xA(t,$9,0,.177,0,.054,.052,.022,12),xA(t,re,0,.018,0,.041,.041,.015,12),t}function On(e,A,P,v){let t=RA(e,A,P,v);xA(t,$A,0,.15,0,.041,.043,.3,9);let r=RA(t,0,-.01,0);xA(r,ft,0,0,0,.102,.1,.062,10);for(let s=0;s<4;s++){let D=RA(r);D.rotation.y=s*te/4;let i=f(D,KP,.333,0,.028,.49,.025,.136);i.rotation.y=.095}return r}function XB(){let e=iD("#33363d","#52444c",[21,67],12892083,6773062,16762770,1.25,[-7,10,3]),A=s9("#547257","cloth",18),P=s9("#72503c","wood",41),v=s9("#685247","brick",47);cv(e,v,0,0,-3,10.9,16,7,10),f(e,Yo,0,3.12,-3,11,.195,16),f(e,KP,0,.74,-10.98,10.98,1.49,.18),f(e,We,0,2.18,-10.98,10.98,1.5,.19);for(let w of[-5.4,5.4]){f(e,KP,w,.53,-2.95,.19,1.08,15.94),f(e,Yo,w,2.84,-2.95,.19,.44,15.94);for(let n=0;n<5;n++){let Q=4.45-n*3.51;if(f(e,We,w,1.91,Q,.36,1.72,.4),w>0&&f(e,We,w,1.91,Q-1.71,.17,1.73,3.15),w<0){f(e,IP(5141374),w-.052,1.8,Q-1.72,.055,1.47,3.05),f(e,$A,w+.027,1.78,Q-1.71,.061,.023,3.07);for(let u=0;u<4;u++)f(e,KP,w+.054,1.81,Q-1.71+(u-1.5)*.745,.063,1.49,.0285)}}}for(let w=0;w<5;w++){let n=4.1-3.39*w;f(e,KP,0,2.97,n,10.9,.173,.135)}let t=[On(e,-2.69,2.77,1),On(e,2.62,2.77,-5.21)];for(let w of[1.01,-2.32,-5.54]){let n=RA(e,-.43,2.37,w);f(n,IP(4347208),0,0,0,1.22,.19,.304),f(n,Yt,0,-.104,0,1.07,.03,.258);for(let Q of[-.53,.53])wP(n,$A,tA(Q,.081,0),tA(Q,.64,0),.012);mt(n,16768147,0,-.23,0,7,6.5)}for(let w of[-4.08,3.91])for(let n of[-.65,-3.46,-6.62]){let Q=RA(e,w,0,n);xA(Q,KP,0,.731,0,.58,.58,.093,14),xA(Q,$A,0,.37,0,.045,.059,.71,9),xA(Q,$A,0,.062,0,.23,.24,.071,13),po(Q,-.18,.777,.18),po(Q,.17,.777,-.19),f(Q,$9,.11,.785,.21,.139,.01,.119),DD(e,w+.39,n+.69,Math.PI*.42),DD(e,w-.39,n-.7,Math.PI*1.46)}let r=RA(e,0,0,-8.76);f(r,KP,0,.6,0,6.91,1.19,.89),f(r,P,0,1.22,.012,7.09,.126,1.09),f(r,$A,0,.205,.578,6.92,.064,.064);for(let w=0;w<9;w++)f(r,P,(w-4)*.73,.669,.465,.615,.768,.041);for(let w=0;w<3;w++){f(r,P,0,1.37+w*.46,-1.61,6.74,.046,.36);for(let n=0;n<21;n++){let Q=(n+5*w)%4;Vn(r,-3.04+n*.304,1.39+w*.46,-1.62,[6582339,8540730,7564631,6515541][Q])}}for(let w=0;w<6;w++){let n=(w-2.5)*.91;xA(r,$A,n,.353,1.08,.045,.055,.703,8),xA(r,Go,n,.752,1.08,.26,.25,.103,13)}for(let w of[-3.27,2.69])h9(r,w<0?"HARBOUR ROOM":"BILLIARDS",w,2.62,-1.55,1.34,.25,"#554638","#e1c89e","#947e63");let s=RA(e,-.4,0,-2.25);f(s,P,0,.751,0,1.65,.19,2.77),f(s,A,0,.857,0,1.44,.033,2.51);for(let w of[-.748,.748])f(s,P,w,.896,0,.139,.097,2.73);for(let w of[-1.253,1.253])f(s,P,0,.896,w,1.48,.1,.137);for(let w of[-.57,.57])for(let n of[-.96,.96])xA(s,KP,w,.349,n,.113,.086,.68,10),xA(s,$A,w,.084,n,.106,.11,.11,10);for(let w of[-.682,.682])for(let n of[-1.21,0,1.21])xA(s,$A,w,.906,n,.084,.07,.045,12);let D=Array.from({length:8},(w,n)=>mv(s,IP(NB(n)),0,.919,0,.049,.049,.049,12)),i=[[-.25,-.32],[.35,-.69],[.12,.04],[-.23,.43],[.39,.34],[-.58,-.54],[.05,-.96]],o=tA(.16,.943,.91),a=tA(.16,.96,1.9),c=RA(s);return wP(c,$9,o,a,.015),wP(c,KP,tA(.16,.959,1.58),tA(.16,.962,2.06),.022),{scene:e,table:s,balls:D,cue:c,moving:t,update(w){t.forEach((g,B)=>g.rotation.y=w*(1.05+B*.34));let n=_A((w-3.86)/.42),Q=_A((w-4.17)/.66),u=_A((w-4.86)/1.5),C=_A((w-3.71)/.18);D[0].position.set(.154-.049*Q,.919,.697-.62*n-.092*Q);for(let g=1;g<D.length;g++){let[B,b]=i[g-1];D[g].position.set(B+(g===3?.295*Q-.042*u:0),.919,b-(g===3?.72*Q-.028*u:0))}c.position.set(0,0,.082*Math.sin(w*4)*_B(w,2.31,3.68)-.19*C+.23*_A((w-4.26)/.52)),c.visible=w>.8&&w<6.2}}}var _B=(e,A,P)=>e>=A&&e<=P?1:0;function $B(){let e=tA(-.48,.073,-.87).normalize(),A=new Vv;Zs(A,{zenith:2505826,horizon:11897225,under:5593202,direction:e,glow:.31,disc:0,cloud:.33,skyRise:.27}),A.fog=new Zv(9867425,14,114),A.add(new Ae(10726605,8810856,1.37));let P=new V9(16760979,1.69);P.position.copy(e).multiplyScalar(20),A.add(P),mt(A,16760967,-1.2,2.65,-3.91,3.8,7.3);let v=Zn(A,-12,-6.01,-38,148,146,"#5b6379");cv(A,RP,-3,-5.58,-56,107,64,15,12),cv(A,s9("#9a7768","stone",77),0,.012,.4,12.1,10.2,8,9);let t=s9("#6c4555","cloth",27);f(A,We,4.7,1.41,1.45,2.36,2.81,7.01),f(A,KP,4.1,2.93,1.25,3,.17,7.52),f(A,$A,4.03,1.38,-2.11,1.21,2.11,.124),Kn(A,3.91,1.65,-2.184,.77,1.26,1);for(let D=0;D<10;D++){let i=-5.48+D*1.15;f(A,RP,i,.263,-4.35,1.19,.51,.277),f(A,pv,i,.553,-4.35,1.19,.092,.37),xA(A,$A,i,.692,-4.35,.033,.035,.248,8),D<9&&wP(A,$A,tA(i,.831,-4.35),tA(i+1.18,.831,-4.35),.028)}for(let D=0;D<6;D++){let i=-5.01+D*1.95,o=-3.22+EA(D*21)*.44;if(D%2===0){let a=RA(A,i,0,o);f(a,RP,0,.247,0,.62,.498,.5),f(a,KP,0,.502,0,.56,.03,.43);for(let c=0;c<24;c++){let w=EA(c*13+D*3)*te,n=.16+EA(c*17)*.19,Q=.51+EA(c*6)*.37,u=tA(Math.cos(w)*n,Q,Math.sin(w)*n);wP(a,IP(6517062),tA(0,.52,0),u,.018),mv(a,c%3?IP(10508906):IP(12806262),u.x,Q+.051,u.z,.075,.051,.058,7)}}}for(let D of[-3.41,2.19])for(let i of[.97,-1.88]){let o=RA(A,D,0,i);xA(o,KP,0,.736,0,.62,.62,.09,14),xA(o,$A,0,.36,0,.056,.068,.72,9);for(let n=0;n<3;n++)wP(o,$A,tA(0,.061,0),tA(.3*Math.cos(n*te/3),.055,.3*Math.sin(n*te/3)),.025);let a=xA(o,t,0,.779,0,.615,.615,.026,15),c=f(o,$9,.16,.796,.141,.258,.013,.366);c.rotation.y=.18,po(o,-.227,.799,-.14),Vn(o,.119,.798,-.22,5793096),DD(A,D-.75,i+.14,Math.PI*.49,KP),DD(A,D+.67,i-.21,-Math.PI*.44,KP);let w=RA(o,0,0,0);D>0&&(xA(w,$A,0,1.36,0,.021,.021,2.72,8),xA(w,t,0,2.56,0,.027,1.36,.49,9))}for(let D=0;D<11;D++){let i=D-5,o=2.67+.13*(Math.cos(i*.54)-1),a=mv(A,Yt,i*.94,o,-4.13,.042,.064,.04,7);D<10&&wP(A,$A,tA(i*.94,o+.066,-4.13),tA((i+1)*.94,2.735+.13*(Math.cos((i+1)*.54)-1),-4.13),.009)}jt(A,-5.75,0,-4.12,0,!0),jt(A,5.79,0,-4.12,0,!0),mt(A,16755815,3.8,2.2,-1.1,6.2,7);for(let D=0;D<4;D++)for(let i=0;i<18;i++){let o=2.5+EA(i*81+D*93)*(D<2?6.8:17.1),a=i*4.5-42+D*.47,c=-20-D*9+Math.sin(i*.33)*3;if(D<2){let w=mo(A,a,-5.49,c,3.8,o,2.7,i+D*17,!1);if(w.rotation.y=.18*Math.cos(i*.49),D===0){f(A,wv,a,-5.811,c+.62,4.56,.64,3.82),f(A,RP,a,-5.49,c+2.38,4.56,.11,.36);for(let n of[-1.53,1.54])xA(A,$A,a+n,-5.32,c+2.27,.039,.046,.31,9),i%2===0&&jt(A,a+n,-5.43,c+1.79,0,!1);if(i%3===0)for(let n=0;n<5;n++)f(A,RP,a,-5.53-n*.093,c+2.45+n*.2,1.33,.14,.31)}}else{let w=i*73+D*193;if((i+D)%9===0)continue;Wr(A,{x:a+(EA(w+8)-.5)*.73,y:-5.58,z:c,w:3+EA(w)*1.24,h:o,d:3.25+EA(w+12)*1.15,seed:w,night:!0,far:D>2,turn:.095*Math.sin(i*.43+D)})}}let r=RA(A,-8,-5.89,-14.5);mv(r,KP,0,0,0,.73,.23,2.16,13),f(r,KP,0,.17,-.16,1.09,.084,2.61),f(r,$9,0,.97,-.501,1.33,.1,1.91);for(let D of[-.55,.55])for(let i of[-1.21,.31])wP(r,KP,tA(D,.19,i),tA(D,.94,i),.026);let s=[];for(let D=0;D<14;D++)s.push(oD(A,11117232,-8,-5.976,-14.5+D*.23,.72+D*.11,1.3+D*.15,!0));return{scene:A,moving:[r],update(D){v.offset.set(D*.018,D*.011),r.position.x=-12+D*.25,r.position.z=-12-D*.28,r.rotation.y=-.46,s.forEach((i,o)=>{i.position.x=r.position.x-o*.119,i.position.z=r.position.z+1.9+o*.37,i.material.opacity=.19+(1-o/15)*(.24+.09*Math.cos(D*2+o))})}}}var Hn=[[0,"Clock above the snowy river","bridge"],[2.8,"Follow the crossing footpath","bridge"],[5.63,"Past the railing and winter lantern","bridge"],[8.2,"Kiosk light at the end of the bridge","bridge"],[10.8,"Down on the vaulted platform","station"],[13.37,"Follow under the chandeliers","station"],[16,"Passengers wait along the carriage","station"],[18.7,"Recognize someone across the platform","station"],[21.23,"Return the look","station"],[23.87,"Train clears the platform","station"],[26.7,"Back in the cold by the kiosk","bridge"],[29.2,"Hands warm around a cup","bridge"],[31.67,"The river turns quiet","bridge"]],Jn=[[0,"High above the coastline","road"],[2.77,"Follow the sedan into the bend","road"],[5.43,"Roadside pass with guardrail parallax","road"],[8.13,"The occupied billiards room","pool"],[10.73,"Sight down the table","pool"],[12.97,"Cue contact and the ball crosses the felt","pool"],[15.37,"The other player looks up","pool"],[17.7,"Leave the warm room behind","pool"],[20.33,"Harbor terrace at dusk","terrace"],[22.97,"Track the skiff across the harbor","terrace"],[25.43,"Meet at the railing","terrace"],[28.37,"Glance toward the far lights","terrace"],[31.23,"Hold on the lit waterfront","terrace"]];function qn(e,A,P){return{study:e,width:540,height:960,fps:30,durationInFrames:Math.round(P*30),scenes:A.map(([v,t],r)=>({name:t,t0:v,t1:A[r+1]?.[0]??P}))}}var aD={winter:qn("winter",Hn,34.4),coast:qn("coast",Jn,34.1)};function Az(e,A=[]){e.updateMatrixWorld(!0);let P=new Map;for(let v of e.children.slice())A.includes(v)||v.traverse(t=>{if(!t.isMesh||Array.isArray(t.material)||t.material.transparent||t.isInstancedMesh||!["BoxGeometry","CylinderGeometry"].includes(t.geometry.type))return;for(let s=t;s&&s!==e;s=s.parent)if(A.includes(s))return;let r=t.material.uuid+"|"+t.geometry.uuid;P.has(r)||P.set(r,[]),P.get(r).push(t)});for(let v of P.values())if(v.length>3){let t=new Lv(v[0].geometry,v[0].material,v.length);for(let r=0;r<v.length;r++)t.setMatrixAt(r,v[r].matrixWorld),v[r].removeFromParent();t.instanceMatrix.needsUpdate=!0,e.add(t)}}function Nn(e,A){let P=A.study,v=aD[P],t=P==="winter"?Hn:Jn,r=e.getContext("2d",{alpha:!1}),s=document.createElement("canvas"),D=704,i=Math.round(D*(A.width??e.width)/(A.height??e.height)),o=new Lt({canvas:s,antialias:!1,preserveDrawingBuffer:!0,alpha:!1,powerPreference:"high-performance"});o.setSize(i,D,!1),o.outputColorSpace=BP,o.toneMapping=fe,o.toneMappingExposure=1.07;let a=new FP(45,i/D,.045,153),c={};function w(g){if(c[g])return c[g];let B=g==="bridge"?ZB():g==="station"?HB():g==="road"?JB():g==="pool"?XB():$B();if(Az(B.scene,[B.train,B.table,...B.moving??[]].filter(Boolean)),g==="road")B.car=Or(B.scene,0,0,0),B.car.scale.setScalar(1.02),B.oncoming=Or(B.scene,0,0,0,!0);else{B.a=ee(B.scene,{asset:P==="winter"?b9.winter:b9.coast}),B.b=ee(B.scene,{asset:P==="winter"?b9.winterFriend:b9.coastFriend,size:.99});let b=P==="winter"?["Male_Adult_07","Male_Adult_17","Female_Adult_01","Business_Male_02","Male_Adult_02","Business_Male_03"]:b9.crowd;B.people=Array.from({length:g==="bridge"?12:g==="station"?16:g==="pool"?9:7},(z,l)=>ee(B.scene,{asset:b[(l+(g==="station"?2:0))%b.length],size:.9+EA(l*81)*.15}))}return c[g]=B}let n=(g,B,b,z,l,I,E,T=0)=>{a.position.set(g,B,b),a.up.set(0,1,0),a.lookAt(z,l,I),a.rotateZ(T),a.fov=E,a.updateProjectionMatrix()};function Q(g,B,b,z,l){g.position.set(F9(B)+b,yt(B)+.012,B);let I=z*.12,E=F9(B+I)-F9(B);g.rotation.set(0,Math.atan2(E,I),.017*Math.sin(B*.22)),g.userData.wheels.forEach(T=>T.rotation.x=l)}function u(g,B,b,z,l,I){if(l.a.root.visible=!0,l.b.root.visible=g>5,I==="bridge"){l.update(B);let E=g===3||g>9,T=3.08-B*.73,y=HP(b/1.43),M=_A(y),j=E?-2.88:-2.59,S=E?-21.21:T;g===3&&(j+=.08*M,S-=.98*M),g===10&&(S-=.9*M,j+=.084*M),g>=11&&(S=-22.11,j=-2.796);for(let[Y,F]of l.people.entries()){let p=Y%3?1:-1,V=(E?-17.3:8.7)-Y*2.44+B*.34*p,O=_A(1-Math.abs(V+23.6)/2.1),_=Y%6===3?3.51:(p>0?-1.66:-2.61)+(Y%2?.12:.08)*(EA(Y*19)-.5)+O*.75;if(E&&Math.abs(V+22)<2.65&&_<-.84||!E&&p<0&&Math.abs(V-S)<1.58){F.root.visible=!1;continue}F.root.visible=!0,F.pose(B,{x:_,z:V,walk:1,travel:.34,yaw:p===1?.02:Math.PI+.04,phase:Y*.391,look:.15*Math.sin(Y),stand:"idle"})}let m=g===3?_A((b-.42)/.59):g===10?_A((b-.86)/.6):1,U=g===11?_A((b-.12)/.53)*_A((2.64-b)/.49):0;l.a.pose(B,{x:j,z:S,yaw:E?Mt(Math.PI-.21,g===11?.24:g===12?.66:2.22,m):Math.PI+.04,walk:g<=2?1:g===3||g===10?1-_A((b-.42)/.91):0,travel:.73,phase:.15,hold:g>=10?.76:0,soft:g===11?.11+.92*U:0,look:g===11?-.22+.19*U:g===3?.31*m:.09,nod:g===11?.05+.255*U:.026,blink:g===11?30.68:1.43,faceCue:g===11?"relieved":"focused",react:g===11?.34*U:0,stand:"ready"}),g>=10&&l.b.pose(B,{x:-1.02,z:-22.72,yaw:-.88,hold:g===10?.44:0,look:-.12,gesture:g===10?.48*_A((b-.69)/.53):0,react:.33,faceCue:"warm",blink:29.67,offset:.039,stand:"relaxed"}),g===0&&n(-5.95+.69*z,4.63-.25*z,10.5-1.25*z,1.06,5.8,-31.2,49,.005),g===1&&n(-2.15+.11*z,1.41+.021*Math.sin(b*10),S+3.56,-2.41,1.82,S-5.72,46,-.007),g===2&&n(-1.05-z*.26,1.78,1.32-b*.83,-3.17,1.35,-3.63-b*.83,49,.008),g===3&&n(-.43-z*.27,1.63,-18.36-z*.59,-2.59,1.35,-22.67,43,-.01),g===10&&n(-1.7-z*.18,1.77,-18.2-.46*z,-1.95,1.32,-22.62,44),g===11&&n(-2.35+.13*z,1.48,-20.01-.15*z,-2.76,1.35,S,39,.008),g===12&&n(-5.81-.39*z,2.7+.34*z,-18.4+.15*z,.51,1.16,-33.1,49)}else{let E=B-10.8;l.update(E);for(let[M,j]of l.people.entries()){let S=M%3!==0,m=-3.47+EA(M*7+2)*5.67,U=-.39-M*2.41+(S?E*(M%2?.42:-.4):0);j.pose(E,{x:g===6&&Math.abs(U-.6)<1.8?Math.min(m,.17):m,z:U,yaw:S?M%2?0:Math.PI:1.49,walk:+S,travel:.42,phase:M*.48,look:-.14+.2*EA(M)})}let T=g<=5?[-.61,-.64-b*.63]:[-.27,-3.12],y=[1.27,-3.99];l.a.pose(B,{x:T[0],z:T[1],yaw:g<=5?Math.PI:1.19,walk:g===5?1:0,travel:.63,look:g>=7?.14:-.15,hold:0,blink:20.7,react:g===7?.54*_A((b-.12)/.53):0,faceCue:g>=7?"alert":"focused",gesture:g===7?.44*_A((b-.68)/.53)*_A((2.64-b)/.38):0}),l.b.pose(B,{x:y[0],z:y[1],yaw:-1.03,look:g===8?-.14:-.25,hold:0,blink:22.94,react:g===8?.7*_A(b/.64)*_A((2.51-b)/.6):.17,faceCue:"warm",gesture:g===8?.48*_A((b-.35)/.72)*_A((2.4-b)/.46):0}),g===4&&n(-2.67+.48*z,1.63,6.83-1.51*z,0,2.68,-22.47,45),g===5&&n(-.64+.11*z,1.6+.025*Math.sin(b*10),T[1]+3.27,-.3,1.72,T[1]-6.1,47,-.006),g===6&&n(2.16-.14*z,1.69,.78-.28*z,2.77,1.19,-6,47),g===7&&n(1.55-.13*z,1.65,-1.55-.17*z,-.35,1.49,-3.19,45,.006),g===8&&n(-.47+.14*z,1.57,-2.21-.19*z,1.27,1.54,-3.97,45,-.006),g===9&&n(.63+.32*z,1.37,-.44-.78*z,3.6,1.72,-11.3,43)}}function C(g,B,b,z,l,I){if(I==="road"){l.update(B);let T=5.1-4.35*B,y=F9(T),M=yt(T);Q(l.car,T,-1,-1,B*4.35/.305),Q(l.oncoming,-51+B*4.81,1.69,1,B*4.81/.305),g===0&&n(y-12.5+z*1.91,M+12.2-z*1.88,T+8.2,F9(T-21)-4.4,M-4.05,T-24,52,.008),g===1&&n(y-1.47-.21*z,M+2.39+.09*Math.sin(b*3),T+5.6,y-.9,M+.54,T-2.17,52,-.012),g===2&&n(y-5.82+z*.25,M+1.86+.24*z,T-2.54+.51*z,y-.47,M+.55,T-.34,47,0);return}if(l.a.root.visible=!0,l.b.root.visible=!0,I==="pool"){l.update(B-9.17);let T=[[-3.69,.04,1.32],[3.52,-1.35,-1.7],[-3.69,-2.77,1.32],[4.3,-5.93,-1.43],[-4.47,-7.32,1.8],[3.52,-.35,-1.24]];for(let[F,p]of l.people.entries()){let[V,O,J]=T[F]??[2.53+F%2*.43,-7.49+(F-6)*.69,.4+F%2*.77];p.pose(B,{x:V,z:O,yaw:J,sit:F<6?1:0,look:.12*Math.sin(B+F),gesture:F===3?.21*_A((B-15)/.64):0,blink:14+F*.57,hold:0})}let M=g===4||g===5?_A((B-10.63)/.74)*_A((15.45-B)/.65):0,j=.535*M,S=.062-.1*M,m=-.345+l.cue.position.z,U=M>.81?[-.204,.948,m]:null,Y=M>.81?[-.474,.868,-1.013]:null;l.a.pose(B,{x:-.37,z:S,yaw:Math.PI-.08,lean:j,hold:0,look:.104,nod:.34*j,reach:U,leftReach:Y,faceCue:"focused",stand:"ready",offset:.035*M,blink:16.29,react:g===5?.19:0}),l.b.pose(B,{x:.92,z:-3.53,yaw:-.52,look:-.21,nod:.19-.13*_A((B-15.47)/.54),lean:.09,blink:16.5,faceCue:g===6?"warm":"focused",gesture:g===6?.34*_A((b-.61)/.53):0,react:g===6?.54*_A(b/.74):0}),g===3&&n(-2.46+.2*z,1.7,3.72-.46*z,-.16,1.12,-3.76,46),g===4&&n(-.93+.035*z,1.31-.055*z,-.39-.04*z,-.26,.93,-1.59,48,-.004),g===5&&n(.57-.14*z,1.24-.05*z,-.735-.22*z,-.263,.921,-2.23-.33*z,45,.008),g===6&&n(-.14+.16*z,1.56,-1.74-.15*z,.92,1.53,-3.56,44,.007),g===7&&n(-2.12-z*.36,1.75,1.96+.24*z,-.21,1.06,-3.97,49,-.01);return}l.update(B-20.33);let E=[[-4.16,1.11,1.55],[2.86,.76,-1.39],[-2.74,-2.09,-1.17],[1.44,-1.74,1.63],[-3.91,-3.62,-2.31],[-2.22,-3.57,2.09],[3.46,-2.91,-1.64]];for(let[T,y]of l.people.entries()){let[M,j,S]=E[T];y.pose(B,{x:M,z:j,yaw:S,sit:T<4?1:0,look:.13*Math.sin(B*.8+T),hold:T===3?.44:0,gesture:T===6?.16:0,blink:23.57+T*.78,stand:"idle"})}l.a.pose(B,{x:g===8?-.91+.42*b:.19,z:g===8?1.67-.61*b:-3.17,yaw:g===8?2.63:3.02,walk:g===8?1:0,travel:.74,hold:.57,look:-.19,faceCue:"relieved",soft:g>=10?.41:0,blink:28.31}),l.b.pose(B,{x:1.3,z:-3.24,yaw:2.37,look:g===11?.36:0,nod:-.052,react:g===11?.54*_A(b/.58)*_A((2.8-b)/.73):.15,faceCue:"warm",gesture:g===11?.31*_A((b-.35)/.71):0,blink:29.62}),g===8&&n(-2.05-.42*z,2.29,5.67-.74*z,.93,1.49,-7.24,49,-.005),g===9&&n(-3.56-.38*z,1.87+.1*z,-4.43,-10.8+.59*z,-5.51,-13.74,48,.008),g===10&&n(-3.77+.18*z,1.64,.185-.28*z,.93,1.29,-3.81,41,.006),g===11&&n(.25+.1*z,1.55,-4.03+z*.06,1.25,1.54,-3.2,43,-.006),g===12&&n(-1.74-.42*z,2.22+.12*z,-.41+.37*z,.15,1.3,-12.08,48,0)}return{drawFrame(g){let B=HP(g,0,v.durationInFrames-1)/30,b=Math.max(0,t.findLastIndex(y=>y[0]<=B)),[z,,l]=t[b],I=w(l),E=B-z,T=E/((t[b+1]?.[0]??v.durationInFrames/30)-z);(P==="winter"?u:C)(b,B,E,T,I,l),o.render(I.scene,a),r.imageSmoothingEnabled=!0,r.imageSmoothingQuality="medium",r.drawImage(s,0,0,e.width,e.height)},dispose(){let g=new Set,B=b=>{b&&!g.has(b)&&(g.add(b),b.dispose?.())};for(let b of Object.values(c))b.scene.traverse(z=>{z.isInstancedMesh&&B(z),B(z.geometry);for(let l of Array.isArray(z.material)?z.material:[z.material])B(l?.map),B(l?.emissiveMap),B(l)});o.dispose(),o.forceContextLoss()}}}var Pz=e=>e-Math.floor(e),vz=e=>Pz(Math.sin(e*127.517+81.37)*43758.5453)*2-1,m9=(e,A,P,v=.13)=>Math.max(0,Math.min(1,(e-A)/v,(P-e)/v));function ez(e="montage"){let A=e==="montage",P=e==="winter",v=e==="coast",t=P?34.4:v?34.1:A?18.6:12,r=Math.round(t*24e3),s=new ArrayBuffer(44+r*2),D=new DataView(s),i=(Q,u)=>[...u].forEach((C,g)=>D.setUint8(Q+g,C.charCodeAt())),o=(Q,u)=>D.setUint32(Q,u,!0),a=(Q,u)=>D.setUint16(Q,u,!0);i(0,"RIFF"),o(4,36+r*2),i(8,"WAVE"),i(12,"fmt "),o(16,16),a(20,1),a(22,1),o(24,24e3),o(28,24e3*2),a(32,2),a(34,16),i(36,"data"),o(40,r*2);let c=0,w=0,n=[.41,.95,1.48,2.44,2.98,3.55,10.69,11.22,11.77];for(let Q=0;Q<r;Q++){let u=Q/24e3,C=2*Math.PI,g=vz(Q);c=c*.82+g*.18,w=w*.965+g*.035;let B=A?m9(u,0,6.1):0,b=A?m9(u,6.1,10.37):0,z=A?m9(u,10.37,18.6):m9(u,0,12),l=B*(.036*(g-c)+.15*c+.029*Math.sin(C*40*u))+b*(.033*Math.sin(C*50*u+.27*Math.sin(C*1.7*u))+.023*Math.sin(C*99.7*u)+.17*w+.023*Math.sin(C*129*u)*Math.pow(Math.max(0,Math.cos(C*3.04*u)),12))+z*(.134*w+.012*Math.sin(C*46*u)+.008*Math.sin(C*64*u));if(A)for(let I of n){let E=u-I;E>=0&&E<.11&&(l+=Math.exp(-E*42)*(.052*Math.sin(C*(75-105*E)*E)+.065*c)*(1+Math.sin(I*11)*.14))}for(let I of A?[4.43,6.11,10.39,15.02]:[3.02,7.51,10.36]){let E=u-I;E>=0&&E<.21&&(l+=Math.exp(-E*27)*(.032*c+.018*Math.sin(C*322*E)))}if(P){let I=m9(u,0,10.83,.23)+m9(u,26.68,34.4,.3),E=m9(u,10.72,26.78,.2),T=m9(u,22.8,27.03,.74);l=I*(.11*w+.049*c+.013*Math.sin(C*38*u+.54*Math.sin(u*.81)))+E*(.105*w+.026*Math.sin(C*48*u)+.011*Math.sin(C*89*u+.31*Math.sin(u*1.8)))+T*(.018*Math.sin(C*129*u+.92*Math.sin(C*5.2*u))+.024*Math.sin(C*80*u));for(let y of[3,3.58,4.16,4.74,5.32,8.43,8.99,9.56,13.63,14.27,14.91,15.55,26.89,27.46,28.03]){let M=u-y;M>=0&&M<.18&&(l+=Math.exp(-M*33)*(.069*c+.027*Math.sin(C*(80-115*M)*M)))}}if(v){let I=m9(u,0,8.22,.23),E=m9(u,8.04,20.4,.22),T=m9(u,20.27,34.1,.3),y=u<5.43?1.81:2.13-3.6*m9(u,5.55,8.1,.4);l=I*(.016*Math.sin(C*(55+y*u)*u)+.015*Math.sin(C*102*u+.21*Math.sin(u*1.8))+.24*w+.063*c)+E*(.12*w+.016*Math.sin(C*47*u)+.007*Math.sin(C*94*u))+T*((.178+.084*Math.sin(u*1.8))*w+.049*c+.013*Math.sin(C*32*u));for(let M of[12.98,13.35,13.85,17.81,18.45,20.58,21.18,21.77]){let j=u-M;j>=0&&j<.16&&(l+=Math.exp(-j*37)*(.037*c+.026*Math.sin(C*(M<14?688:125)*j)))}}D.setInt16(44+Q*2,Math.round(32767*l*m9(u,0,t,.12)),!0)}return s}var WE={...eD,...aD},SE=(e,A)=>aD[A?.study]?Nn(e,A):Wn(e,A);export{SE as createPS2Scene,SB as preparePS2Cast,ez as ps2Mix,WE as ps2Studies,b9 as rocketManifest};
