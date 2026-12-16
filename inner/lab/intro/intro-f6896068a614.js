/*!
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var di={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Hi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},WH=0,Ld=1,OH=2;var vd=1,ec=2,Lt=3,Ft=0,kl=1,vl=2,Qt=0,Ri=1,F$=2,Ed=3,Kd=4,lc=5,Wt=100,tc=101,ic=102,ac=103,$c=104,nc=200,rc=201,dc=202,Hc=203,cn=204,sn=205,cc=206,sc=207,mc=208,Bc=209,Ic=210,oc=211,fc=212,hc=213,Fc=214,Qn=0,bn=1,Cn=2,Ni=3,Tn=4,yn=5,qn=6,kn=7,Md=0,uc=1,pc=2,bt=0,Dc=1,Ac=2,Rc=3,Nc=4,Lc=5,vc=6,Ec=7;var Jd=300,Xi=301,ji=302,Vn=303,Yn=304,u$=306,mn=1e3,zt=1001,sa=1002,Tl=1003,Kc=1004;var p$=1005;var Ol=1006,xn=1007;var ci=1008;var vt=1009,Sd=1010,Zd=1011,Na=1012,wn=1013,si=1014,Et=1015,La=1016,_n=1017,Un=1018,va=1020,gd=35902,Xd=35899,jd=1021,Pd=1022,st=1023,ma=1026,Ea=1027,Qd=1028,Gn=1029,bd=1030,zn=1031;var Wn=1033,D$=33776,A$=33777,R$=33778,N$=33779,On=35840,er=35841,lr=35842,tr=35843,ir=36196,ar=37492,$r=37496,nr=37808,rr=37809,dr=37810,Hr=37811,cr=37812,sr=37813,mr=37814,Br=37815,Ir=37816,or=37817,fr=37818,hr=37819,Fr=37820,ur=37821,pr=36492,Dr=36494,Ar=36495,Rr=36283,Nr=36284,Lr=36285,vr=36286;var Ya=2300,Bn=2301,dn=2302,Bd=2400,Id=2401,od=2402;var Mc=3200,Jc=3201;var Sc=0,Zc=1,Ct="",Cl="srgb",Li="srgb-linear",xa="linear",$l="srgb";var Ai=7680;var fd=519,gc=512,Xc=513,jc=514,Cd=515,Pc=516,Qc=517,bc=518,Cc=519,hd=35044;var Td="300 es",ft=2e3,wa=2001;var Rt=class{addEventListener(e,l){this._listeners===void 0&&(this._listeners={});let t=this._listeners;t[e]===void 0&&(t[e]=[]),t[e].indexOf(l)===-1&&t[e].push(l)}hasEventListener(e,l){let t=this._listeners;return t===void 0?!1:t[e]!==void 0&&t[e].indexOf(l)!==-1}removeEventListener(e,l){let t=this._listeners;if(t===void 0)return;let a=t[e];if(a!==void 0){let $=a.indexOf(l);$!==-1&&a.splice($,1)}}dispatchEvent(e){let l=this._listeners;if(l===void 0)return;let t=l[e.type];if(t!==void 0){e.target=this;let a=t.slice(0);for(let $=0,n=a.length;$<n;$++)a[$].call(this,e);e.target=null}}},Zl=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vH=1234567,ya=Math.PI/180,Ba=180/Math.PI;function Pi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,l=Math.random()*4294967295|0,t=Math.random()*4294967295|0;return(Zl[i&255]+Zl[i>>8&255]+Zl[i>>16&255]+Zl[i>>24&255]+"-"+Zl[e&255]+Zl[e>>8&255]+"-"+Zl[e>>16&15|64]+Zl[e>>24&255]+"-"+Zl[l&63|128]+Zl[l>>8&255]+"-"+Zl[l>>16&255]+Zl[l>>24&255]+Zl[t&255]+Zl[t>>8&255]+Zl[t>>16&255]+Zl[t>>24&255]).toLowerCase()}function we(i,e,l){return Math.max(e,Math.min(l,i))}function yd(i,e){return(i%e+e)%e}function lm(i,e,l,t,a){return t+(i-e)*(a-t)/(l-e)}function tm(i,e,l){return i!==e?(l-i)/(e-i):0}function qa(i,e,l){return(1-l)*i+l*e}function im(i,e,l,t){return qa(i,e,1-Math.exp(-l*t))}function am(i,e=1){return e-Math.abs(yd(i,e*2)-e)}function $m(i,e,l){return i<=e?0:i>=l?1:(i=(i-e)/(l-e),i*i*(3-2*i))}function nm(i,e,l){return i<=e?0:i>=l?1:(i=(i-e)/(l-e),i*i*i*(i*(i*6-15)+10))}function rm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function dm(i,e){return i+Math.random()*(e-i)}function Hm(i){return i*(.5-Math.random())}function cm(i){i!==void 0&&(vH=i);let e=vH+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sm(i){return i*ya}function mm(i){return i*Ba}function Bm(i){return(i&i-1)===0&&i!==0}function Im(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function om(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fm(i,e,l,t,a){let $=Math.cos,n=Math.sin,r=$(l/2),d=n(l/2),H=$((e+t)/2),c=n((e+t)/2),s=$((e-t)/2),B=n((e-t)/2),m=$((t-e)/2),f=n((t-e)/2);switch(a){case"XYX":i.set(r*c,d*s,d*B,r*H);break;case"YZY":i.set(d*B,r*c,d*s,r*H);break;case"ZXZ":i.set(d*s,d*B,r*c,r*H);break;case"XZX":i.set(r*c,d*f,d*m,r*H);break;case"YXY":i.set(d*m,r*c,d*f,r*H);break;case"ZYZ":i.set(d*f,d*m,r*c,r*H);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Ha(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bl(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var qd={DEG2RAD:ya,RAD2DEG:Ba,generateUUID:Pi,clamp:we,euclideanModulo:yd,mapLinear:lm,inverseLerp:tm,lerp:qa,damp:im,pingpong:am,smoothstep:$m,smootherstep:nm,randInt:rm,randFloat:dm,randFloatSpread:Hm,seededRandom:cm,degToRad:sm,radToDeg:mm,isPowerOfTwo:Bm,ceilPowerOfTwo:Im,floorPowerOfTwo:om,setQuaternionFromProperEuler:fm,normalize:bl,denormalize:Ha},ce=class i{constructor(e=0,l=0){i.prototype.isVector2=!0,this.x=e,this.y=l}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,l){return this.x=e,this.y=l,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,l){switch(e){case 0:this.x=l;break;case 1:this.y=l;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,l){return this.x=e.x+l.x,this.y=e.y+l.y,this}addScaledVector(e,l){return this.x+=e.x*l,this.y+=e.y*l,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,l){return this.x=e.x-l.x,this.y=e.y-l.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let l=this.x,t=this.y,a=e.elements;return this.x=a[0]*l+a[3]*t+a[6],this.y=a[1]*l+a[4]*t+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,l){return this.x=we(this.x,e.x,l.x),this.y=we(this.y,e.y,l.y),this}clampScalar(e,l){return this.x=we(this.x,e,l),this.y=we(this.y,e,l),this}clampLength(e,l){let t=this.length();return this.divideScalar(t||1).multiplyScalar(we(t,e,l))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let l=Math.sqrt(this.lengthSq()*e.lengthSq());if(l===0)return Math.PI/2;let t=this.dot(e)/l;return Math.acos(we(t,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let l=this.x-e.x,t=this.y-e.y;return l*l+t*t}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,l){return this.x+=(e.x-this.x)*l,this.y+=(e.y-this.y)*l,this}lerpVectors(e,l,t){return this.x=e.x+(l.x-e.x)*t,this.y=e.y+(l.y-e.y)*t,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,l=0){return this.x=e[l],this.y=e[l+1],this}toArray(e=[],l=0){return e[l]=this.x,e[l+1]=this.y,e}fromBufferAttribute(e,l){return this.x=e.getX(l),this.y=e.getY(l),this}rotateAround(e,l){let t=Math.cos(l),a=Math.sin(l),$=this.x-e.x,n=this.y-e.y;return this.x=$*t-n*a+e.x,this.y=$*a+n*t+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yl=class{constructor(e=0,l=0,t=0,a=1){this.isQuaternion=!0,this._x=e,this._y=l,this._z=t,this._w=a}static slerpFlat(e,l,t,a,$,n,r){let d=t[a+0],H=t[a+1],c=t[a+2],s=t[a+3],B=$[n+0],m=$[n+1],f=$[n+2],h=$[n+3];if(r===0){e[l+0]=d,e[l+1]=H,e[l+2]=c,e[l+3]=s;return}if(r===1){e[l+0]=B,e[l+1]=m,e[l+2]=f,e[l+3]=h;return}if(s!==h||d!==B||H!==m||c!==f){let o=1-r,I=d*B+H*m+c*f+s*h,N=I>=0?1:-1,R=1-I*I;if(R>Number.EPSILON){let v=Math.sqrt(R),E=Math.atan2(v,I*N);o=Math.sin(o*E)/v,r=Math.sin(r*E)/v}let u=r*N;if(d=d*o+B*u,H=H*o+m*u,c=c*o+f*u,s=s*o+h*u,o===1-r){let v=1/Math.sqrt(d*d+H*H+c*c+s*s);d*=v,H*=v,c*=v,s*=v}}e[l]=d,e[l+1]=H,e[l+2]=c,e[l+3]=s}static multiplyQuaternionsFlat(e,l,t,a,$,n){let r=t[a],d=t[a+1],H=t[a+2],c=t[a+3],s=$[n],B=$[n+1],m=$[n+2],f=$[n+3];return e[l]=r*f+c*s+d*m-H*B,e[l+1]=d*f+c*B+H*s-r*m,e[l+2]=H*f+c*m+r*B-d*s,e[l+3]=c*f-r*s-d*B-H*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,l,t,a){return this._x=e,this._y=l,this._z=t,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,l=!0){let t=e._x,a=e._y,$=e._z,n=e._order,r=Math.cos,d=Math.sin,H=r(t/2),c=r(a/2),s=r($/2),B=d(t/2),m=d(a/2),f=d($/2);switch(n){case"XYZ":this._x=B*c*s+H*m*f,this._y=H*m*s-B*c*f,this._z=H*c*f+B*m*s,this._w=H*c*s-B*m*f;break;case"YXZ":this._x=B*c*s+H*m*f,this._y=H*m*s-B*c*f,this._z=H*c*f-B*m*s,this._w=H*c*s+B*m*f;break;case"ZXY":this._x=B*c*s-H*m*f,this._y=H*m*s+B*c*f,this._z=H*c*f+B*m*s,this._w=H*c*s-B*m*f;break;case"ZYX":this._x=B*c*s-H*m*f,this._y=H*m*s+B*c*f,this._z=H*c*f-B*m*s,this._w=H*c*s+B*m*f;break;case"YZX":this._x=B*c*s+H*m*f,this._y=H*m*s+B*c*f,this._z=H*c*f-B*m*s,this._w=H*c*s-B*m*f;break;case"XZY":this._x=B*c*s-H*m*f,this._y=H*m*s-B*c*f,this._z=H*c*f+B*m*s,this._w=H*c*s+B*m*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return l===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,l){let t=l/2,a=Math.sin(t);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(t),this._onChangeCallback(),this}setFromRotationMatrix(e){let l=e.elements,t=l[0],a=l[4],$=l[8],n=l[1],r=l[5],d=l[9],H=l[2],c=l[6],s=l[10],B=t+r+s;if(B>0){let m=.5/Math.sqrt(B+1);this._w=.25/m,this._x=(c-d)*m,this._y=($-H)*m,this._z=(n-a)*m}else if(t>r&&t>s){let m=2*Math.sqrt(1+t-r-s);this._w=(c-d)/m,this._x=.25*m,this._y=(a+n)/m,this._z=($+H)/m}else if(r>s){let m=2*Math.sqrt(1+r-t-s);this._w=($-H)/m,this._x=(a+n)/m,this._y=.25*m,this._z=(d+c)/m}else{let m=2*Math.sqrt(1+s-t-r);this._w=(n-a)/m,this._x=($+H)/m,this._y=(d+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,l){let t=e.dot(l)+1;return t<1e-8?(t=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=t):(this._x=0,this._y=-e.z,this._z=e.y,this._w=t)):(this._x=e.y*l.z-e.z*l.y,this._y=e.z*l.x-e.x*l.z,this._z=e.x*l.y-e.y*l.x,this._w=t),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(we(this.dot(e),-1,1)))}rotateTowards(e,l){let t=this.angleTo(e);if(t===0)return this;let a=Math.min(1,l/t);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,l){let t=e._x,a=e._y,$=e._z,n=e._w,r=l._x,d=l._y,H=l._z,c=l._w;return this._x=t*c+n*r+a*H-$*d,this._y=a*c+n*d+$*r-t*H,this._z=$*c+n*H+t*d-a*r,this._w=n*c-t*r-a*d-$*H,this._onChangeCallback(),this}slerp(e,l){if(l===0)return this;if(l===1)return this.copy(e);let t=this._x,a=this._y,$=this._z,n=this._w,r=n*e._w+t*e._x+a*e._y+$*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=n,this._x=t,this._y=a,this._z=$,this;let d=1-r*r;if(d<=Number.EPSILON){let m=1-l;return this._w=m*n+l*this._w,this._x=m*t+l*this._x,this._y=m*a+l*this._y,this._z=m*$+l*this._z,this.normalize(),this}let H=Math.sqrt(d),c=Math.atan2(H,r),s=Math.sin((1-l)*c)/H,B=Math.sin(l*c)/H;return this._w=n*s+this._w*B,this._x=t*s+this._x*B,this._y=a*s+this._y*B,this._z=$*s+this._z*B,this._onChangeCallback(),this}slerpQuaternions(e,l,t){return this.copy(e).slerp(l,t)}random(){let e=2*Math.PI*Math.random(),l=2*Math.PI*Math.random(),t=Math.random(),a=Math.sqrt(1-t),$=Math.sqrt(t);return this.set(a*Math.sin(e),a*Math.cos(e),$*Math.sin(l),$*Math.cos(l))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,l=0){return this._x=e[l],this._y=e[l+1],this._z=e[l+2],this._w=e[l+3],this._onChangeCallback(),this}toArray(e=[],l=0){return e[l]=this._x,e[l+1]=this._y,e[l+2]=this._z,e[l+3]=this._w,e}fromBufferAttribute(e,l){return this._x=e.getX(l),this._y=e.getY(l),this._z=e.getZ(l),this._w=e.getW(l),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class i{constructor(e=0,l=0,t=0){i.prototype.isVector3=!0,this.x=e,this.y=l,this.z=t}set(e,l,t){return t===void 0&&(t=this.z),this.x=e,this.y=l,this.z=t,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,l){switch(e){case 0:this.x=l;break;case 1:this.y=l;break;case 2:this.z=l;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,l){return this.x=e.x+l.x,this.y=e.y+l.y,this.z=e.z+l.z,this}addScaledVector(e,l){return this.x+=e.x*l,this.y+=e.y*l,this.z+=e.z*l,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,l){return this.x=e.x-l.x,this.y=e.y-l.y,this.z=e.z-l.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,l){return this.x=e.x*l.x,this.y=e.y*l.y,this.z=e.z*l.z,this}applyEuler(e){return this.applyQuaternion(EH.setFromEuler(e))}applyAxisAngle(e,l){return this.applyQuaternion(EH.setFromAxisAngle(e,l))}applyMatrix3(e){let l=this.x,t=this.y,a=this.z,$=e.elements;return this.x=$[0]*l+$[3]*t+$[6]*a,this.y=$[1]*l+$[4]*t+$[7]*a,this.z=$[2]*l+$[5]*t+$[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let l=this.x,t=this.y,a=this.z,$=e.elements,n=1/($[3]*l+$[7]*t+$[11]*a+$[15]);return this.x=($[0]*l+$[4]*t+$[8]*a+$[12])*n,this.y=($[1]*l+$[5]*t+$[9]*a+$[13])*n,this.z=($[2]*l+$[6]*t+$[10]*a+$[14])*n,this}applyQuaternion(e){let l=this.x,t=this.y,a=this.z,$=e.x,n=e.y,r=e.z,d=e.w,H=2*(n*a-r*t),c=2*(r*l-$*a),s=2*($*t-n*l);return this.x=l+d*H+n*s-r*c,this.y=t+d*c+r*H-$*s,this.z=a+d*s+$*c-n*H,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let l=this.x,t=this.y,a=this.z,$=e.elements;return this.x=$[0]*l+$[4]*t+$[8]*a,this.y=$[1]*l+$[5]*t+$[9]*a,this.z=$[2]*l+$[6]*t+$[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,l){return this.x=we(this.x,e.x,l.x),this.y=we(this.y,e.y,l.y),this.z=we(this.z,e.z,l.z),this}clampScalar(e,l){return this.x=we(this.x,e,l),this.y=we(this.y,e,l),this.z=we(this.z,e,l),this}clampLength(e,l){let t=this.length();return this.divideScalar(t||1).multiplyScalar(we(t,e,l))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,l){return this.x+=(e.x-this.x)*l,this.y+=(e.y-this.y)*l,this.z+=(e.z-this.z)*l,this}lerpVectors(e,l,t){return this.x=e.x+(l.x-e.x)*t,this.y=e.y+(l.y-e.y)*t,this.z=e.z+(l.z-e.z)*t,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,l){let t=e.x,a=e.y,$=e.z,n=l.x,r=l.y,d=l.z;return this.x=a*d-$*r,this.y=$*n-t*d,this.z=t*r-a*n,this}projectOnVector(e){let l=e.lengthSq();if(l===0)return this.set(0,0,0);let t=e.dot(this)/l;return this.copy(e).multiplyScalar(t)}projectOnPlane(e){return kr.copy(this).projectOnVector(e),this.sub(kr)}reflect(e){return this.sub(kr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let l=Math.sqrt(this.lengthSq()*e.lengthSq());if(l===0)return Math.PI/2;let t=this.dot(e)/l;return Math.acos(we(t,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let l=this.x-e.x,t=this.y-e.y,a=this.z-e.z;return l*l+t*t+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,l,t){let a=Math.sin(l)*e;return this.x=a*Math.sin(t),this.y=Math.cos(l)*e,this.z=a*Math.cos(t),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,l,t){return this.x=e*Math.sin(l),this.y=t,this.z=e*Math.cos(l),this}setFromMatrixPosition(e){let l=e.elements;return this.x=l[12],this.y=l[13],this.z=l[14],this}setFromMatrixScale(e){let l=this.setFromMatrixColumn(e,0).length(),t=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=l,this.y=t,this.z=a,this}setFromMatrixColumn(e,l){return this.fromArray(e.elements,l*4)}setFromMatrix3Column(e,l){return this.fromArray(e.elements,l*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,l=0){return this.x=e[l],this.y=e[l+1],this.z=e[l+2],this}toArray(e=[],l=0){return e[l]=this.x,e[l+1]=this.y,e[l+2]=this.z,e}fromBufferAttribute(e,l){return this.x=e.getX(l),this.y=e.getY(l),this.z=e.getZ(l),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,l=Math.random()*2-1,t=Math.sqrt(1-l*l);return this.x=t*Math.cos(e),this.y=l,this.z=t*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kr=new Z,EH=new yl,Ye=class i{constructor(e,l,t,a,$,n,r,d,H){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,l,t,a,$,n,r,d,H)}set(e,l,t,a,$,n,r,d,H){let c=this.elements;return c[0]=e,c[1]=a,c[2]=r,c[3]=l,c[4]=$,c[5]=d,c[6]=t,c[7]=n,c[8]=H,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let l=this.elements,t=e.elements;return l[0]=t[0],l[1]=t[1],l[2]=t[2],l[3]=t[3],l[4]=t[4],l[5]=t[5],l[6]=t[6],l[7]=t[7],l[8]=t[8],this}extractBasis(e,l,t){return e.setFromMatrix3Column(this,0),l.setFromMatrix3Column(this,1),t.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let l=e.elements;return this.set(l[0],l[4],l[8],l[1],l[5],l[9],l[2],l[6],l[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,l){let t=e.elements,a=l.elements,$=this.elements,n=t[0],r=t[3],d=t[6],H=t[1],c=t[4],s=t[7],B=t[2],m=t[5],f=t[8],h=a[0],o=a[3],I=a[6],N=a[1],R=a[4],u=a[7],v=a[2],E=a[5],M=a[8];return $[0]=n*h+r*N+d*v,$[3]=n*o+r*R+d*E,$[6]=n*I+r*u+d*M,$[1]=H*h+c*N+s*v,$[4]=H*o+c*R+s*E,$[7]=H*I+c*u+s*M,$[2]=B*h+m*N+f*v,$[5]=B*o+m*R+f*E,$[8]=B*I+m*u+f*M,this}multiplyScalar(e){let l=this.elements;return l[0]*=e,l[3]*=e,l[6]*=e,l[1]*=e,l[4]*=e,l[7]*=e,l[2]*=e,l[5]*=e,l[8]*=e,this}determinant(){let e=this.elements,l=e[0],t=e[1],a=e[2],$=e[3],n=e[4],r=e[5],d=e[6],H=e[7],c=e[8];return l*n*c-l*r*H-t*$*c+t*r*d+a*$*H-a*n*d}invert(){let e=this.elements,l=e[0],t=e[1],a=e[2],$=e[3],n=e[4],r=e[5],d=e[6],H=e[7],c=e[8],s=c*n-r*H,B=r*d-c*$,m=H*$-n*d,f=l*s+t*B+a*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let h=1/f;return e[0]=s*h,e[1]=(a*H-c*t)*h,e[2]=(r*t-a*n)*h,e[3]=B*h,e[4]=(c*l-a*d)*h,e[5]=(a*$-r*l)*h,e[6]=m*h,e[7]=(t*d-H*l)*h,e[8]=(n*l-t*$)*h,this}transpose(){let e,l=this.elements;return e=l[1],l[1]=l[3],l[3]=e,e=l[2],l[2]=l[6],l[6]=e,e=l[5],l[5]=l[7],l[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let l=this.elements;return e[0]=l[0],e[1]=l[3],e[2]=l[6],e[3]=l[1],e[4]=l[4],e[5]=l[7],e[6]=l[2],e[7]=l[5],e[8]=l[8],this}setUvTransform(e,l,t,a,$,n,r){let d=Math.cos($),H=Math.sin($);return this.set(t*d,t*H,-t*(d*n+H*r)+n+e,-a*H,a*d,-a*(-H*n+d*r)+r+l,0,0,1),this}scale(e,l){return this.premultiply(Vr.makeScale(e,l)),this}rotate(e){return this.premultiply(Vr.makeRotation(-e)),this}translate(e,l){return this.premultiply(Vr.makeTranslation(e,l)),this}makeTranslation(e,l){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,l,0,0,1),this}makeRotation(e){let l=Math.cos(e),t=Math.sin(e);return this.set(l,-t,0,t,l,0,0,0,1),this}makeScale(e,l){return this.set(e,0,0,0,l,0,0,0,1),this}equals(e){let l=this.elements,t=e.elements;for(let a=0;a<9;a++)if(l[a]!==t[a])return!1;return!0}fromArray(e,l=0){for(let t=0;t<9;t++)this.elements[t]=e[t+l];return this}toArray(e=[],l=0){let t=this.elements;return e[l]=t[0],e[l+1]=t[1],e[l+2]=t[2],e[l+3]=t[3],e[l+4]=t[4],e[l+5]=t[5],e[l+6]=t[6],e[l+7]=t[7],e[l+8]=t[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vr=new Ye;function kd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tc(){let i=Ia("canvas");return i.style.display="block",i}var KH={};function oa(i){i in KH||(KH[i]=!0,console.warn(i))}function yc(i,e,l){return new Promise(function(t,a){function $(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout($,l);break;default:t()}}setTimeout($,l)})}var MH=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),JH=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hm(){let i={enabled:!0,workingColorSpace:Li,spaces:{},convert:function(a,$,n){return this.enabled===!1||$===n||!$||!n||(this.spaces[$].transfer===$l&&(a.r=Pt(a.r),a.g=Pt(a.g),a.b=Pt(a.b)),this.spaces[$].primaries!==this.spaces[n].primaries&&(a.applyMatrix3(this.spaces[$].toXYZ),a.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===$l&&(a.r=ca(a.r),a.g=ca(a.g),a.b=ca(a.b))),a},workingToColorSpace:function(a,$){return this.convert(a,this.workingColorSpace,$)},colorSpaceToWorking:function(a,$){return this.convert(a,$,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ct?xa:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,$=this.workingColorSpace){return a.fromArray(this.spaces[$].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,$,n){return a.copy(this.spaces[$].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,$){return oa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(a,$)},toWorkingColorSpace:function(a,$){return oa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(a,$)}},e=[.64,.33,.3,.6,.15,.06],l=[.2126,.7152,.0722],t=[.3127,.329];return i.define({[Li]:{primaries:e,whitePoint:t,transfer:xa,toXYZ:MH,fromXYZ:JH,luminanceCoefficients:l,workingColorSpaceConfig:{unpackColorSpace:Cl},outputColorSpaceConfig:{drawingBufferColorSpace:Cl}},[Cl]:{primaries:e,whitePoint:t,transfer:$l,toXYZ:MH,fromXYZ:JH,luminanceCoefficients:l,outputColorSpaceConfig:{drawingBufferColorSpace:Cl}}}),i}var ll=hm();function Pt(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ca(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gi,In=class{static getDataURL(e,l="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Gi===void 0&&(Gi=Ia("canvas")),Gi.width=e.width,Gi.height=e.height;let a=Gi.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),t=Gi}return t.toDataURL(l)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let l=Ia("canvas");l.width=e.width,l.height=e.height;let t=l.getContext("2d");t.drawImage(e,0,0,e.width,e.height);let a=t.getImageData(0,0,e.width,e.height),$=a.data;for(let n=0;n<$.length;n++)$[n]=Pt($[n]/255)*255;return t.putImageData(a,0,0),l}else if(e.data){let l=e.data.slice(0);for(let t=0;t<l.length;t++)l instanceof Uint8Array||l instanceof Uint8ClampedArray?l[t]=Math.floor(Pt(l[t]/255)*255):l[t]=Pt(l[t]);return{data:l,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fm=0,fa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let l=this.data;return typeof HTMLVideoElement<"u"&&l instanceof HTMLVideoElement?e.set(l.videoWidth,l.videoHeight,0):l instanceof VideoFrame?e.set(l.displayHeight,l.displayWidth,0):l!==null?e.set(l.width,l.height,l.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let l=e===void 0||typeof e=="string";if(!l&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let t={uuid:this.uuid,url:""},a=this.data;if(a!==null){let $;if(Array.isArray(a)){$=[];for(let n=0,r=a.length;n<r;n++)a[n].isDataTexture?$.push(Yr(a[n].image)):$.push(Yr(a[n]))}else $=Yr(a);t.url=$}return l||(e.images[this.uuid]=t),t}};function Yr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?In.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var um=0,xr=new Z,ql=class i extends Rt{constructor(e=i.DEFAULT_IMAGE,l=i.DEFAULT_MAPPING,t=zt,a=zt,$=Ol,n=ci,r=st,d=vt,H=i.DEFAULT_ANISOTROPY,c=Ct){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Pi(),this.name="",this.source=new fa(e),this.mipmaps=[],this.mapping=l,this.channel=0,this.wrapS=t,this.wrapT=a,this.magFilter=$,this.minFilter=n,this.anisotropy=H,this.format=r,this.internalFormat=null,this.type=d,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xr).x}get height(){return this.source.getSize(xr).y}get depth(){return this.source.getSize(xr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,l){this.updateRanges.push({start:e,count:l})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let l in e){let t=e[l];if(t===void 0){console.warn(`THREE.Texture.setValues(): parameter '${l}' has value of undefined.`);continue}let a=this[l];if(a===void 0){console.warn(`THREE.Texture.setValues(): property '${l}' does not exist.`);continue}a&&t&&a.isVector2&&t.isVector2||a&&t&&a.isVector3&&t.isVector3||a&&t&&a.isMatrix3&&t.isMatrix3?a.copy(t):this[l]=t}}toJSON(e){let l=e===void 0||typeof e=="string";if(!l&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let t={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(t.userData=this.userData),l||(e.textures[this.uuid]=t),t}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mn:e.x=e.x-Math.floor(e.x);break;case zt:e.x=e.x<0?0:1;break;case sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mn:e.y=e.y-Math.floor(e.y);break;case zt:e.y=e.y<0?0:1;break;case sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ql.DEFAULT_IMAGE=null;ql.DEFAULT_MAPPING=Jd;ql.DEFAULT_ANISOTROPY=1;var ol=class i{constructor(e=0,l=0,t=0,a=1){i.prototype.isVector4=!0,this.x=e,this.y=l,this.z=t,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,l,t,a){return this.x=e,this.y=l,this.z=t,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,l){switch(e){case 0:this.x=l;break;case 1:this.y=l;break;case 2:this.z=l;break;case 3:this.w=l;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,l){return this.x=e.x+l.x,this.y=e.y+l.y,this.z=e.z+l.z,this.w=e.w+l.w,this}addScaledVector(e,l){return this.x+=e.x*l,this.y+=e.y*l,this.z+=e.z*l,this.w+=e.w*l,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,l){return this.x=e.x-l.x,this.y=e.y-l.y,this.z=e.z-l.z,this.w=e.w-l.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let l=this.x,t=this.y,a=this.z,$=this.w,n=e.elements;return this.x=n[0]*l+n[4]*t+n[8]*a+n[12]*$,this.y=n[1]*l+n[5]*t+n[9]*a+n[13]*$,this.z=n[2]*l+n[6]*t+n[10]*a+n[14]*$,this.w=n[3]*l+n[7]*t+n[11]*a+n[15]*$,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let l=Math.sqrt(1-e.w*e.w);return l<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/l,this.y=e.y/l,this.z=e.z/l),this}setAxisAngleFromRotationMatrix(e){let l,t,a,$,d=e.elements,H=d[0],c=d[4],s=d[8],B=d[1],m=d[5],f=d[9],h=d[2],o=d[6],I=d[10];if(Math.abs(c-B)<.01&&Math.abs(s-h)<.01&&Math.abs(f-o)<.01){if(Math.abs(c+B)<.1&&Math.abs(s+h)<.1&&Math.abs(f+o)<.1&&Math.abs(H+m+I-3)<.1)return this.set(1,0,0,0),this;l=Math.PI;let R=(H+1)/2,u=(m+1)/2,v=(I+1)/2,E=(c+B)/4,M=(s+h)/4,S=(f+o)/4;return R>u&&R>v?R<.01?(t=0,a=.707106781,$=.707106781):(t=Math.sqrt(R),a=E/t,$=M/t):u>v?u<.01?(t=.707106781,a=0,$=.707106781):(a=Math.sqrt(u),t=E/a,$=S/a):v<.01?(t=.707106781,a=.707106781,$=0):($=Math.sqrt(v),t=M/$,a=S/$),this.set(t,a,$,l),this}let N=Math.sqrt((o-f)*(o-f)+(s-h)*(s-h)+(B-c)*(B-c));return Math.abs(N)<.001&&(N=1),this.x=(o-f)/N,this.y=(s-h)/N,this.z=(B-c)/N,this.w=Math.acos((H+m+I-1)/2),this}setFromMatrixPosition(e){let l=e.elements;return this.x=l[12],this.y=l[13],this.z=l[14],this.w=l[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,l){return this.x=we(this.x,e.x,l.x),this.y=we(this.y,e.y,l.y),this.z=we(this.z,e.z,l.z),this.w=we(this.w,e.w,l.w),this}clampScalar(e,l){return this.x=we(this.x,e,l),this.y=we(this.y,e,l),this.z=we(this.z,e,l),this.w=we(this.w,e,l),this}clampLength(e,l){let t=this.length();return this.divideScalar(t||1).multiplyScalar(we(t,e,l))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,l){return this.x+=(e.x-this.x)*l,this.y+=(e.y-this.y)*l,this.z+=(e.z-this.z)*l,this.w+=(e.w-this.w)*l,this}lerpVectors(e,l,t){return this.x=e.x+(l.x-e.x)*t,this.y=e.y+(l.y-e.y)*t,this.z=e.z+(l.z-e.z)*t,this.w=e.w+(l.w-e.w)*t,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,l=0){return this.x=e[l],this.y=e[l+1],this.z=e[l+2],this.w=e[l+3],this}toArray(e=[],l=0){return e[l]=this.x,e[l+1]=this.y,e[l+2]=this.z,e[l+3]=this.w,e}fromBufferAttribute(e,l){return this.x=e.getX(l),this.y=e.getY(l),this.z=e.getZ(l),this.w=e.getW(l),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},on=class extends Rt{constructor(e=1,l=1,t={}){super(),t=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ol,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},t),this.isRenderTarget=!0,this.width=e,this.height=l,this.depth=t.depth,this.scissor=new ol(0,0,e,l),this.scissorTest=!1,this.viewport=new ol(0,0,e,l);let a={width:e,height:l,depth:t.depth},$=new ql(a);this.textures=[];let n=t.count;for(let r=0;r<n;r++)this.textures[r]=$.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(t),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=t.depthTexture,this.samples=t.samples,this.multiview=t.multiview}_setTextureOptions(e={}){let l={minFilter:Ol,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(l.mapping=e.mapping),e.wrapS!==void 0&&(l.wrapS=e.wrapS),e.wrapT!==void 0&&(l.wrapT=e.wrapT),e.wrapR!==void 0&&(l.wrapR=e.wrapR),e.magFilter!==void 0&&(l.magFilter=e.magFilter),e.minFilter!==void 0&&(l.minFilter=e.minFilter),e.format!==void 0&&(l.format=e.format),e.type!==void 0&&(l.type=e.type),e.anisotropy!==void 0&&(l.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(l.colorSpace=e.colorSpace),e.flipY!==void 0&&(l.flipY=e.flipY),e.generateMipmaps!==void 0&&(l.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(l.internalFormat=e.internalFormat);for(let t=0;t<this.textures.length;t++)this.textures[t].setValues(l)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,l,t=1){if(this.width!==e||this.height!==l||this.depth!==t){this.width=e,this.height=l,this.depth=t;for(let a=0,$=this.textures.length;a<$;a++)this.textures[a].image.width=e,this.textures[a].image.height=l,this.textures[a].image.depth=t,this.textures[a].isArrayTexture=this.textures[a].image.depth>1;this.dispose()}this.viewport.set(0,0,e,l),this.scissor.set(0,0,e,l)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let l=0,t=e.textures.length;l<t;l++){this.textures[l]=e.textures[l].clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;let a=Object.assign({},e.textures[l].image);this.textures[l].source=new fa(a)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ht=class extends on{constructor(e=1,l=1,t={}){super(e,l,t),this.isWebGLRenderTarget=!0}},_a=class extends ql{constructor(e=null,l=1,t=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:l,height:t,depth:a},this.magFilter=Tl,this.minFilter=Tl,this.wrapR=zt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fn=class extends ql{constructor(e=null,l=1,t=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:l,height:t,depth:a},this.magFilter=Tl,this.minFilter=Tl,this.wrapR=zt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ot=class{constructor(e=new Z(1/0,1/0,1/0),l=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=l}set(e,l){return this.min.copy(e),this.max.copy(l),this}setFromArray(e){this.makeEmpty();for(let l=0,t=e.length;l<t;l+=3)this.expandByPoint(Bt.fromArray(e,l));return this}setFromBufferAttribute(e){this.makeEmpty();for(let l=0,t=e.count;l<t;l++)this.expandByPoint(Bt.fromBufferAttribute(e,l));return this}setFromPoints(e){this.makeEmpty();for(let l=0,t=e.length;l<t;l++)this.expandByPoint(e[l]);return this}setFromCenterAndSize(e,l){let t=Bt.copy(l).multiplyScalar(.5);return this.min.copy(e).sub(t),this.max.copy(e).add(t),this}setFromObject(e,l=!1){return this.makeEmpty(),this.expandByObject(e,l)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,l=!1){e.updateWorldMatrix(!1,!1);let t=e.geometry;if(t!==void 0){let $=t.getAttribute("position");if(l===!0&&$!==void 0&&e.isInstancedMesh!==!0)for(let n=0,r=$.count;n<r;n++)e.isMesh===!0?e.getVertexPosition(n,Bt):Bt.fromBufferAttribute($,n),Bt.applyMatrix4(e.matrixWorld),this.expandByPoint(Bt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),b$.copy(e.boundingBox)):(t.boundingBox===null&&t.computeBoundingBox(),b$.copy(t.boundingBox)),b$.applyMatrix4(e.matrixWorld),this.union(b$)}let a=e.children;for(let $=0,n=a.length;$<n;$++)this.expandByObject(a[$],l);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,l){return l.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bt),Bt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let l,t;return e.normal.x>0?(l=e.normal.x*this.min.x,t=e.normal.x*this.max.x):(l=e.normal.x*this.max.x,t=e.normal.x*this.min.x),e.normal.y>0?(l+=e.normal.y*this.min.y,t+=e.normal.y*this.max.y):(l+=e.normal.y*this.max.y,t+=e.normal.y*this.min.y),e.normal.z>0?(l+=e.normal.z*this.min.z,t+=e.normal.z*this.max.z):(l+=e.normal.z*this.max.z,t+=e.normal.z*this.min.z),l<=-e.constant&&t>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pa),C$.subVectors(this.max,Pa),zi.subVectors(e.a,Pa),Wi.subVectors(e.b,Pa),Oi.subVectors(e.c,Pa),Vt.subVectors(Wi,zi),Yt.subVectors(Oi,Wi),Fi.subVectors(zi,Oi);let l=[0,-Vt.z,Vt.y,0,-Yt.z,Yt.y,0,-Fi.z,Fi.y,Vt.z,0,-Vt.x,Yt.z,0,-Yt.x,Fi.z,0,-Fi.x,-Vt.y,Vt.x,0,-Yt.y,Yt.x,0,-Fi.y,Fi.x,0];return!wr(l,zi,Wi,Oi,C$)||(l=[1,0,0,0,1,0,0,0,1],!wr(l,zi,Wi,Oi,C$))?!1:(T$.crossVectors(Vt,Yt),l=[T$.x,T$.y,T$.z],wr(l,zi,Wi,Oi,C$))}clampPoint(e,l){return l.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(St[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),St[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),St[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),St[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),St[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),St[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),St[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),St[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(St),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},St=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Bt=new Z,b$=new Ot,zi=new Z,Wi=new Z,Oi=new Z,Vt=new Z,Yt=new Z,Fi=new Z,Pa=new Z,C$=new Z,T$=new Z,ui=new Z;function wr(i,e,l,t,a){for(let $=0,n=i.length-3;$<=n;$+=3){ui.fromArray(i,$);let r=a.x*Math.abs(ui.x)+a.y*Math.abs(ui.y)+a.z*Math.abs(ui.z),d=e.dot(ui),H=l.dot(ui),c=t.dot(ui);if(Math.max(-Math.max(d,H,c),Math.min(d,H,c))>r)return!1}return!0}var pm=new Ot,Qa=new Z,_r=new Z,vi=class{constructor(e=new Z,l=-1){this.isSphere=!0,this.center=e,this.radius=l}set(e,l){return this.center.copy(e),this.radius=l,this}setFromPoints(e,l){let t=this.center;l!==void 0?t.copy(l):pm.setFromPoints(e).getCenter(t);let a=0;for(let $=0,n=e.length;$<n;$++)a=Math.max(a,t.distanceToSquared(e[$]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let l=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=l*l}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,l){let t=this.center.distanceToSquared(e);return l.copy(e),t>this.radius*this.radius&&(l.sub(this.center).normalize(),l.multiplyScalar(this.radius).add(this.center)),l}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qa.subVectors(e,this.center);let l=Qa.lengthSq();if(l>this.radius*this.radius){let t=Math.sqrt(l),a=(t-this.radius)*.5;this.center.addScaledVector(Qa,a/t),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_r.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qa.copy(e.center).add(_r)),this.expandByPoint(Qa.copy(e.center).sub(_r))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zt=new Z,Ur=new Z,y$=new Z,xt=new Z,Gr=new Z,q$=new Z,zr=new Z,ei=class{constructor(e=new Z,l=new Z(0,0,-1)){this.origin=e,this.direction=l}set(e,l){return this.origin.copy(e),this.direction.copy(l),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,l){return l.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zt)),this}closestPointToPoint(e,l){l.subVectors(e,this.origin);let t=l.dot(this.direction);return t<0?l.copy(this.origin):l.copy(this.origin).addScaledVector(this.direction,t)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let l=Zt.subVectors(e,this.origin).dot(this.direction);return l<0?this.origin.distanceToSquared(e):(Zt.copy(this.origin).addScaledVector(this.direction,l),Zt.distanceToSquared(e))}distanceSqToSegment(e,l,t,a){Ur.copy(e).add(l).multiplyScalar(.5),y$.copy(l).sub(e).normalize(),xt.copy(this.origin).sub(Ur);let $=e.distanceTo(l)*.5,n=-this.direction.dot(y$),r=xt.dot(this.direction),d=-xt.dot(y$),H=xt.lengthSq(),c=Math.abs(1-n*n),s,B,m,f;if(c>0)if(s=n*d-r,B=n*r-d,f=$*c,s>=0)if(B>=-f)if(B<=f){let h=1/c;s*=h,B*=h,m=s*(s+n*B+2*r)+B*(n*s+B+2*d)+H}else B=$,s=Math.max(0,-(n*B+r)),m=-s*s+B*(B+2*d)+H;else B=-$,s=Math.max(0,-(n*B+r)),m=-s*s+B*(B+2*d)+H;else B<=-f?(s=Math.max(0,-(-n*$+r)),B=s>0?-$:Math.min(Math.max(-$,-d),$),m=-s*s+B*(B+2*d)+H):B<=f?(s=0,B=Math.min(Math.max(-$,-d),$),m=B*(B+2*d)+H):(s=Math.max(0,-(n*$+r)),B=s>0?$:Math.min(Math.max(-$,-d),$),m=-s*s+B*(B+2*d)+H);else B=n>0?-$:$,s=Math.max(0,-(n*B+r)),m=-s*s+B*(B+2*d)+H;return t&&t.copy(this.origin).addScaledVector(this.direction,s),a&&a.copy(Ur).addScaledVector(y$,B),m}intersectSphere(e,l){Zt.subVectors(e.center,this.origin);let t=Zt.dot(this.direction),a=Zt.dot(Zt)-t*t,$=e.radius*e.radius;if(a>$)return null;let n=Math.sqrt($-a),r=t-n,d=t+n;return d<0?null:r<0?this.at(d,l):this.at(r,l)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let l=e.normal.dot(this.direction);if(l===0)return e.distanceToPoint(this.origin)===0?0:null;let t=-(this.origin.dot(e.normal)+e.constant)/l;return t>=0?t:null}intersectPlane(e,l){let t=this.distanceToPlane(e);return t===null?null:this.at(t,l)}intersectsPlane(e){let l=e.distanceToPoint(this.origin);return l===0||e.normal.dot(this.direction)*l<0}intersectBox(e,l){let t,a,$,n,r,d,H=1/this.direction.x,c=1/this.direction.y,s=1/this.direction.z,B=this.origin;return H>=0?(t=(e.min.x-B.x)*H,a=(e.max.x-B.x)*H):(t=(e.max.x-B.x)*H,a=(e.min.x-B.x)*H),c>=0?($=(e.min.y-B.y)*c,n=(e.max.y-B.y)*c):($=(e.max.y-B.y)*c,n=(e.min.y-B.y)*c),t>n||$>a||(($>t||isNaN(t))&&(t=$),(n<a||isNaN(a))&&(a=n),s>=0?(r=(e.min.z-B.z)*s,d=(e.max.z-B.z)*s):(r=(e.max.z-B.z)*s,d=(e.min.z-B.z)*s),t>d||r>a)||((r>t||t!==t)&&(t=r),(d<a||a!==a)&&(a=d),a<0)?null:this.at(t>=0?t:a,l)}intersectsBox(e){return this.intersectBox(e,Zt)!==null}intersectTriangle(e,l,t,a,$){Gr.subVectors(l,e),q$.subVectors(t,e),zr.crossVectors(Gr,q$);let n=this.direction.dot(zr),r;if(n>0){if(a)return null;r=1}else if(n<0)r=-1,n=-n;else return null;xt.subVectors(this.origin,e);let d=r*this.direction.dot(q$.crossVectors(xt,q$));if(d<0)return null;let H=r*this.direction.dot(Gr.cross(xt));if(H<0||d+H>n)return null;let c=-r*xt.dot(zr);return c<0?null:this.at(c/n,$)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Il=class i{constructor(e,l,t,a,$,n,r,d,H,c,s,B,m,f,h,o){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,l,t,a,$,n,r,d,H,c,s,B,m,f,h,o)}set(e,l,t,a,$,n,r,d,H,c,s,B,m,f,h,o){let I=this.elements;return I[0]=e,I[4]=l,I[8]=t,I[12]=a,I[1]=$,I[5]=n,I[9]=r,I[13]=d,I[2]=H,I[6]=c,I[10]=s,I[14]=B,I[3]=m,I[7]=f,I[11]=h,I[15]=o,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let l=this.elements,t=e.elements;return l[0]=t[0],l[1]=t[1],l[2]=t[2],l[3]=t[3],l[4]=t[4],l[5]=t[5],l[6]=t[6],l[7]=t[7],l[8]=t[8],l[9]=t[9],l[10]=t[10],l[11]=t[11],l[12]=t[12],l[13]=t[13],l[14]=t[14],l[15]=t[15],this}copyPosition(e){let l=this.elements,t=e.elements;return l[12]=t[12],l[13]=t[13],l[14]=t[14],this}setFromMatrix3(e){let l=e.elements;return this.set(l[0],l[3],l[6],0,l[1],l[4],l[7],0,l[2],l[5],l[8],0,0,0,0,1),this}extractBasis(e,l,t){return e.setFromMatrixColumn(this,0),l.setFromMatrixColumn(this,1),t.setFromMatrixColumn(this,2),this}makeBasis(e,l,t){return this.set(e.x,l.x,t.x,0,e.y,l.y,t.y,0,e.z,l.z,t.z,0,0,0,0,1),this}extractRotation(e){let l=this.elements,t=e.elements,a=1/ea.setFromMatrixColumn(e,0).length(),$=1/ea.setFromMatrixColumn(e,1).length(),n=1/ea.setFromMatrixColumn(e,2).length();return l[0]=t[0]*a,l[1]=t[1]*a,l[2]=t[2]*a,l[3]=0,l[4]=t[4]*$,l[5]=t[5]*$,l[6]=t[6]*$,l[7]=0,l[8]=t[8]*n,l[9]=t[9]*n,l[10]=t[10]*n,l[11]=0,l[12]=0,l[13]=0,l[14]=0,l[15]=1,this}makeRotationFromEuler(e){let l=this.elements,t=e.x,a=e.y,$=e.z,n=Math.cos(t),r=Math.sin(t),d=Math.cos(a),H=Math.sin(a),c=Math.cos($),s=Math.sin($);if(e.order==="XYZ"){let B=n*c,m=n*s,f=r*c,h=r*s;l[0]=d*c,l[4]=-d*s,l[8]=H,l[1]=m+f*H,l[5]=B-h*H,l[9]=-r*d,l[2]=h-B*H,l[6]=f+m*H,l[10]=n*d}else if(e.order==="YXZ"){let B=d*c,m=d*s,f=H*c,h=H*s;l[0]=B+h*r,l[4]=f*r-m,l[8]=n*H,l[1]=n*s,l[5]=n*c,l[9]=-r,l[2]=m*r-f,l[6]=h+B*r,l[10]=n*d}else if(e.order==="ZXY"){let B=d*c,m=d*s,f=H*c,h=H*s;l[0]=B-h*r,l[4]=-n*s,l[8]=f+m*r,l[1]=m+f*r,l[5]=n*c,l[9]=h-B*r,l[2]=-n*H,l[6]=r,l[10]=n*d}else if(e.order==="ZYX"){let B=n*c,m=n*s,f=r*c,h=r*s;l[0]=d*c,l[4]=f*H-m,l[8]=B*H+h,l[1]=d*s,l[5]=h*H+B,l[9]=m*H-f,l[2]=-H,l[6]=r*d,l[10]=n*d}else if(e.order==="YZX"){let B=n*d,m=n*H,f=r*d,h=r*H;l[0]=d*c,l[4]=h-B*s,l[8]=f*s+m,l[1]=s,l[5]=n*c,l[9]=-r*c,l[2]=-H*c,l[6]=m*s+f,l[10]=B-h*s}else if(e.order==="XZY"){let B=n*d,m=n*H,f=r*d,h=r*H;l[0]=d*c,l[4]=-s,l[8]=H*c,l[1]=B*s+h,l[5]=n*c,l[9]=m*s-f,l[2]=f*s-m,l[6]=r*c,l[10]=h*s+B}return l[3]=0,l[7]=0,l[11]=0,l[12]=0,l[13]=0,l[14]=0,l[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dm,e,Am)}lookAt(e,l,t){let a=this.elements;return Gl.subVectors(e,l),Gl.lengthSq()===0&&(Gl.z=1),Gl.normalize(),wt.crossVectors(t,Gl),wt.lengthSq()===0&&(Math.abs(t.z)===1?Gl.x+=1e-4:Gl.z+=1e-4,Gl.normalize(),wt.crossVectors(t,Gl)),wt.normalize(),k$.crossVectors(Gl,wt),a[0]=wt.x,a[4]=k$.x,a[8]=Gl.x,a[1]=wt.y,a[5]=k$.y,a[9]=Gl.y,a[2]=wt.z,a[6]=k$.z,a[10]=Gl.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,l){let t=e.elements,a=l.elements,$=this.elements,n=t[0],r=t[4],d=t[8],H=t[12],c=t[1],s=t[5],B=t[9],m=t[13],f=t[2],h=t[6],o=t[10],I=t[14],N=t[3],R=t[7],u=t[11],v=t[15],E=a[0],M=a[4],S=a[8],D=a[12],p=a[1],J=a[5],X=a[9],C=a[13],k=a[2],w=a[6],x=a[10],ne=a[14],Y=a[3],se=a[7],me=a[11],he=a[15];return $[0]=n*E+r*p+d*k+H*Y,$[4]=n*M+r*J+d*w+H*se,$[8]=n*S+r*X+d*x+H*me,$[12]=n*D+r*C+d*ne+H*he,$[1]=c*E+s*p+B*k+m*Y,$[5]=c*M+s*J+B*w+m*se,$[9]=c*S+s*X+B*x+m*me,$[13]=c*D+s*C+B*ne+m*he,$[2]=f*E+h*p+o*k+I*Y,$[6]=f*M+h*J+o*w+I*se,$[10]=f*S+h*X+o*x+I*me,$[14]=f*D+h*C+o*ne+I*he,$[3]=N*E+R*p+u*k+v*Y,$[7]=N*M+R*J+u*w+v*se,$[11]=N*S+R*X+u*x+v*me,$[15]=N*D+R*C+u*ne+v*he,this}multiplyScalar(e){let l=this.elements;return l[0]*=e,l[4]*=e,l[8]*=e,l[12]*=e,l[1]*=e,l[5]*=e,l[9]*=e,l[13]*=e,l[2]*=e,l[6]*=e,l[10]*=e,l[14]*=e,l[3]*=e,l[7]*=e,l[11]*=e,l[15]*=e,this}determinant(){let e=this.elements,l=e[0],t=e[4],a=e[8],$=e[12],n=e[1],r=e[5],d=e[9],H=e[13],c=e[2],s=e[6],B=e[10],m=e[14],f=e[3],h=e[7],o=e[11],I=e[15];return f*(+$*d*s-a*H*s-$*r*B+t*H*B+a*r*m-t*d*m)+h*(+l*d*m-l*H*B+$*n*B-a*n*m+a*H*c-$*d*c)+o*(+l*H*s-l*r*m-$*n*s+t*n*m+$*r*c-t*H*c)+I*(-a*r*c-l*d*s+l*r*B+a*n*s-t*n*B+t*d*c)}transpose(){let e=this.elements,l;return l=e[1],e[1]=e[4],e[4]=l,l=e[2],e[2]=e[8],e[8]=l,l=e[6],e[6]=e[9],e[9]=l,l=e[3],e[3]=e[12],e[12]=l,l=e[7],e[7]=e[13],e[13]=l,l=e[11],e[11]=e[14],e[14]=l,this}setPosition(e,l,t){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=l,a[14]=t),this}invert(){let e=this.elements,l=e[0],t=e[1],a=e[2],$=e[3],n=e[4],r=e[5],d=e[6],H=e[7],c=e[8],s=e[9],B=e[10],m=e[11],f=e[12],h=e[13],o=e[14],I=e[15],N=s*o*H-h*B*H+h*d*m-r*o*m-s*d*I+r*B*I,R=f*B*H-c*o*H-f*d*m+n*o*m+c*d*I-n*B*I,u=c*h*H-f*s*H+f*r*m-n*h*m-c*r*I+n*s*I,v=f*s*d-c*h*d-f*r*B+n*h*B+c*r*o-n*s*o,E=l*N+t*R+a*u+$*v;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/E;return e[0]=N*M,e[1]=(h*B*$-s*o*$-h*a*m+t*o*m+s*a*I-t*B*I)*M,e[2]=(r*o*$-h*d*$+h*a*H-t*o*H-r*a*I+t*d*I)*M,e[3]=(s*d*$-r*B*$-s*a*H+t*B*H+r*a*m-t*d*m)*M,e[4]=R*M,e[5]=(c*o*$-f*B*$+f*a*m-l*o*m-c*a*I+l*B*I)*M,e[6]=(f*d*$-n*o*$-f*a*H+l*o*H+n*a*I-l*d*I)*M,e[7]=(n*B*$-c*d*$+c*a*H-l*B*H-n*a*m+l*d*m)*M,e[8]=u*M,e[9]=(f*s*$-c*h*$-f*t*m+l*h*m+c*t*I-l*s*I)*M,e[10]=(n*h*$-f*r*$+f*t*H-l*h*H-n*t*I+l*r*I)*M,e[11]=(c*r*$-n*s*$-c*t*H+l*s*H+n*t*m-l*r*m)*M,e[12]=v*M,e[13]=(c*h*a-f*s*a+f*t*B-l*h*B-c*t*o+l*s*o)*M,e[14]=(f*r*a-n*h*a-f*t*d+l*h*d+n*t*o-l*r*o)*M,e[15]=(n*s*a-c*r*a+c*t*d-l*s*d-n*t*B+l*r*B)*M,this}scale(e){let l=this.elements,t=e.x,a=e.y,$=e.z;return l[0]*=t,l[4]*=a,l[8]*=$,l[1]*=t,l[5]*=a,l[9]*=$,l[2]*=t,l[6]*=a,l[10]*=$,l[3]*=t,l[7]*=a,l[11]*=$,this}getMaxScaleOnAxis(){let e=this.elements,l=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],t=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(l,t,a))}makeTranslation(e,l,t){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,l,0,0,1,t,0,0,0,1),this}makeRotationX(e){let l=Math.cos(e),t=Math.sin(e);return this.set(1,0,0,0,0,l,-t,0,0,t,l,0,0,0,0,1),this}makeRotationY(e){let l=Math.cos(e),t=Math.sin(e);return this.set(l,0,t,0,0,1,0,0,-t,0,l,0,0,0,0,1),this}makeRotationZ(e){let l=Math.cos(e),t=Math.sin(e);return this.set(l,-t,0,0,t,l,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,l){let t=Math.cos(l),a=Math.sin(l),$=1-t,n=e.x,r=e.y,d=e.z,H=$*n,c=$*r;return this.set(H*n+t,H*r-a*d,H*d+a*r,0,H*r+a*d,c*r+t,c*d-a*n,0,H*d-a*r,c*d+a*n,$*d*d+t,0,0,0,0,1),this}makeScale(e,l,t){return this.set(e,0,0,0,0,l,0,0,0,0,t,0,0,0,0,1),this}makeShear(e,l,t,a,$,n){return this.set(1,t,$,0,e,1,n,0,l,a,1,0,0,0,0,1),this}compose(e,l,t){let a=this.elements,$=l._x,n=l._y,r=l._z,d=l._w,H=$+$,c=n+n,s=r+r,B=$*H,m=$*c,f=$*s,h=n*c,o=n*s,I=r*s,N=d*H,R=d*c,u=d*s,v=t.x,E=t.y,M=t.z;return a[0]=(1-(h+I))*v,a[1]=(m+u)*v,a[2]=(f-R)*v,a[3]=0,a[4]=(m-u)*E,a[5]=(1-(B+I))*E,a[6]=(o+N)*E,a[7]=0,a[8]=(f+R)*M,a[9]=(o-N)*M,a[10]=(1-(B+h))*M,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,l,t){let a=this.elements,$=ea.set(a[0],a[1],a[2]).length(),n=ea.set(a[4],a[5],a[6]).length(),r=ea.set(a[8],a[9],a[10]).length();this.determinant()<0&&($=-$),e.x=a[12],e.y=a[13],e.z=a[14],It.copy(this);let H=1/$,c=1/n,s=1/r;return It.elements[0]*=H,It.elements[1]*=H,It.elements[2]*=H,It.elements[4]*=c,It.elements[5]*=c,It.elements[6]*=c,It.elements[8]*=s,It.elements[9]*=s,It.elements[10]*=s,l.setFromRotationMatrix(It),t.x=$,t.y=n,t.z=r,this}makePerspective(e,l,t,a,$,n,r=ft,d=!1){let H=this.elements,c=2*$/(l-e),s=2*$/(t-a),B=(l+e)/(l-e),m=(t+a)/(t-a),f,h;if(d)f=$/(n-$),h=n*$/(n-$);else if(r===ft)f=-(n+$)/(n-$),h=-2*n*$/(n-$);else if(r===wa)f=-n/(n-$),h=-n*$/(n-$);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return H[0]=c,H[4]=0,H[8]=B,H[12]=0,H[1]=0,H[5]=s,H[9]=m,H[13]=0,H[2]=0,H[6]=0,H[10]=f,H[14]=h,H[3]=0,H[7]=0,H[11]=-1,H[15]=0,this}makeOrthographic(e,l,t,a,$,n,r=ft,d=!1){let H=this.elements,c=2/(l-e),s=2/(t-a),B=-(l+e)/(l-e),m=-(t+a)/(t-a),f,h;if(d)f=1/(n-$),h=n/(n-$);else if(r===ft)f=-2/(n-$),h=-(n+$)/(n-$);else if(r===wa)f=-1/(n-$),h=-$/(n-$);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return H[0]=c,H[4]=0,H[8]=0,H[12]=B,H[1]=0,H[5]=s,H[9]=0,H[13]=m,H[2]=0,H[6]=0,H[10]=f,H[14]=h,H[3]=0,H[7]=0,H[11]=0,H[15]=1,this}equals(e){let l=this.elements,t=e.elements;for(let a=0;a<16;a++)if(l[a]!==t[a])return!1;return!0}fromArray(e,l=0){for(let t=0;t<16;t++)this.elements[t]=e[t+l];return this}toArray(e=[],l=0){let t=this.elements;return e[l]=t[0],e[l+1]=t[1],e[l+2]=t[2],e[l+3]=t[3],e[l+4]=t[4],e[l+5]=t[5],e[l+6]=t[6],e[l+7]=t[7],e[l+8]=t[8],e[l+9]=t[9],e[l+10]=t[10],e[l+11]=t[11],e[l+12]=t[12],e[l+13]=t[13],e[l+14]=t[14],e[l+15]=t[15],e}},ea=new Z,It=new Il,Dm=new Z(0,0,0),Am=new Z(1,1,1),wt=new Z,k$=new Z,Gl=new Z,SH=new Il,ZH=new yl,ct=class i{constructor(e=0,l=0,t=0,a=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=l,this._z=t,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,l,t,a=this._order){return this._x=e,this._y=l,this._z=t,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,l=this._order,t=!0){let a=e.elements,$=a[0],n=a[4],r=a[8],d=a[1],H=a[5],c=a[9],s=a[2],B=a[6],m=a[10];switch(l){case"XYZ":this._y=Math.asin(we(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-n,$)):(this._x=Math.atan2(B,H),this._z=0);break;case"YXZ":this._x=Math.asin(-we(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(r,m),this._z=Math.atan2(d,H)):(this._y=Math.atan2(-s,$),this._z=0);break;case"ZXY":this._x=Math.asin(we(B,-1,1)),Math.abs(B)<.9999999?(this._y=Math.atan2(-s,m),this._z=Math.atan2(-n,H)):(this._y=0,this._z=Math.atan2(d,$));break;case"ZYX":this._y=Math.asin(-we(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(B,m),this._z=Math.atan2(d,$)):(this._x=0,this._z=Math.atan2(-n,H));break;case"YZX":this._z=Math.asin(we(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-c,H),this._y=Math.atan2(-s,$)):(this._x=0,this._y=Math.atan2(r,m));break;case"XZY":this._z=Math.asin(-we(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(B,H),this._y=Math.atan2(r,$)):(this._x=Math.atan2(-c,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+l)}return this._order=l,t===!0&&this._onChangeCallback(),this}setFromQuaternion(e,l,t){return SH.makeRotationFromQuaternion(e),this.setFromRotationMatrix(SH,l,t)}setFromVector3(e,l=this._order){return this.set(e.x,e.y,e.z,l)}reorder(e){return ZH.setFromEuler(this),this.setFromQuaternion(ZH,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],l=0){return e[l]=this._x,e[l+1]=this._y,e[l+2]=this._z,e[l+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ct.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rm=0,gH=new Z,la=new yl,gt=new Il,V$=new Z,ba=new Z,Nm=new Z,Lm=new yl,XH=new Z(1,0,0),jH=new Z(0,1,0),PH=new Z(0,0,1),QH={type:"added"},vm={type:"removed"},ta={type:"childadded",child:null},Wr={type:"childremoved",child:null},et=class i extends Rt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Z,l=new ct,t=new yl,a=new Z(1,1,1);function $(){t.setFromEuler(l,!1)}function n(){l.setFromQuaternion(t,void 0,!1)}l._onChange($),t._onChange(n),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:l},quaternion:{configurable:!0,enumerable:!0,value:t},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Il},normalMatrix:{value:new Ye}}),this.matrix=new Il,this.matrixWorld=new Il,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,l){this.quaternion.setFromAxisAngle(e,l)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,l){return la.setFromAxisAngle(e,l),this.quaternion.multiply(la),this}rotateOnWorldAxis(e,l){return la.setFromAxisAngle(e,l),this.quaternion.premultiply(la),this}rotateX(e){return this.rotateOnAxis(XH,e)}rotateY(e){return this.rotateOnAxis(jH,e)}rotateZ(e){return this.rotateOnAxis(PH,e)}translateOnAxis(e,l){return gH.copy(e).applyQuaternion(this.quaternion),this.position.add(gH.multiplyScalar(l)),this}translateX(e){return this.translateOnAxis(XH,e)}translateY(e){return this.translateOnAxis(jH,e)}translateZ(e){return this.translateOnAxis(PH,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gt.copy(this.matrixWorld).invert())}lookAt(e,l,t){e.isVector3?V$.copy(e):V$.set(e,l,t);let a=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gt.lookAt(ba,V$,this.up):gt.lookAt(V$,ba,this.up),this.quaternion.setFromRotationMatrix(gt),a&&(gt.extractRotation(a.matrixWorld),la.setFromRotationMatrix(gt),this.quaternion.premultiply(la.invert()))}add(e){if(arguments.length>1){for(let l=0;l<arguments.length;l++)this.add(arguments[l]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(QH),ta.child=e,this.dispatchEvent(ta),ta.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}let l=this.children.indexOf(e);return l!==-1&&(e.parent=null,this.children.splice(l,1),e.dispatchEvent(vm),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gt.multiply(e.parent.matrixWorld)),e.applyMatrix4(gt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(QH),ta.child=e,this.dispatchEvent(ta),ta.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,l){if(this[e]===l)return this;for(let t=0,a=this.children.length;t<a;t++){let n=this.children[t].getObjectByProperty(e,l);if(n!==void 0)return n}}getObjectsByProperty(e,l,t=[]){this[e]===l&&t.push(this);let a=this.children;for(let $=0,n=a.length;$<n;$++)a[$].getObjectsByProperty(e,l,t);return t}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,e,Nm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,Lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let l=this.matrixWorld.elements;return e.set(l[8],l[9],l[10]).normalize()}raycast(){}traverse(e){e(this);let l=this.children;for(let t=0,a=l.length;t<a;t++)l[t].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let l=this.children;for(let t=0,a=l.length;t<a;t++)l[t].traverseVisible(e)}traverseAncestors(e){let l=this.parent;l!==null&&(e(l),l.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let l=this.children;for(let t=0,a=l.length;t<a;t++)l[t].updateMatrixWorld(e)}updateWorldMatrix(e,l){let t=this.parent;if(e===!0&&t!==null&&t.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),l===!0){let a=this.children;for(let $=0,n=a.length;$<n;$++)a[$].updateWorldMatrix(!1,!0)}}toJSON(e){let l=e===void 0||typeof e=="string",t={};l&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},t.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(r=>({...r})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function $(r,d){return r[d.uuid]===void 0&&(r[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=$(e.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let d=r.shapes;if(Array.isArray(d))for(let H=0,c=d.length;H<c;H++){let s=d[H];$(e.shapes,s)}else $(e.shapes,d)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&($(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let d=0,H=this.material.length;d<H;d++)r.push($(e.materials,this.material[d]));a.material=r}else a.material=$(e.materials,this.material);if(this.children.length>0){a.children=[];for(let r=0;r<this.children.length;r++)a.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let r=0;r<this.animations.length;r++){let d=this.animations[r];a.animations.push($(e.animations,d))}}if(l){let r=n(e.geometries),d=n(e.materials),H=n(e.textures),c=n(e.images),s=n(e.shapes),B=n(e.skeletons),m=n(e.animations),f=n(e.nodes);r.length>0&&(t.geometries=r),d.length>0&&(t.materials=d),H.length>0&&(t.textures=H),c.length>0&&(t.images=c),s.length>0&&(t.shapes=s),B.length>0&&(t.skeletons=B),m.length>0&&(t.animations=m),f.length>0&&(t.nodes=f)}return t.object=a,t;function n(r){let d=[];for(let H in r){let c=r[H];delete c.metadata,d.push(c)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,l=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),l===!0)for(let t=0;t<e.children.length;t++){let a=e.children[t];this.add(a.clone())}return this}};et.DEFAULT_UP=new Z(0,1,0);et.DEFAULT_MATRIX_AUTO_UPDATE=!0;et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ot=new Z,Xt=new Z,Or=new Z,jt=new Z,ia=new Z,aa=new Z,bH=new Z,ed=new Z,ld=new Z,td=new Z,id=new ol,ad=new ol,$d=new ol,Gt=class i{constructor(e=new Z,l=new Z,t=new Z){this.a=e,this.b=l,this.c=t}static getNormal(e,l,t,a){a.subVectors(t,l),ot.subVectors(e,l),a.cross(ot);let $=a.lengthSq();return $>0?a.multiplyScalar(1/Math.sqrt($)):a.set(0,0,0)}static getBarycoord(e,l,t,a,$){ot.subVectors(a,l),Xt.subVectors(t,l),Or.subVectors(e,l);let n=ot.dot(ot),r=ot.dot(Xt),d=ot.dot(Or),H=Xt.dot(Xt),c=Xt.dot(Or),s=n*H-r*r;if(s===0)return $.set(0,0,0),null;let B=1/s,m=(H*d-r*c)*B,f=(n*c-r*d)*B;return $.set(1-m-f,f,m)}static containsPoint(e,l,t,a){return this.getBarycoord(e,l,t,a,jt)===null?!1:jt.x>=0&&jt.y>=0&&jt.x+jt.y<=1}static getInterpolation(e,l,t,a,$,n,r,d){return this.getBarycoord(e,l,t,a,jt)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector($,jt.x),d.addScaledVector(n,jt.y),d.addScaledVector(r,jt.z),d)}static getInterpolatedAttribute(e,l,t,a,$,n){return id.setScalar(0),ad.setScalar(0),$d.setScalar(0),id.fromBufferAttribute(e,l),ad.fromBufferAttribute(e,t),$d.fromBufferAttribute(e,a),n.setScalar(0),n.addScaledVector(id,$.x),n.addScaledVector(ad,$.y),n.addScaledVector($d,$.z),n}static isFrontFacing(e,l,t,a){return ot.subVectors(t,l),Xt.subVectors(e,l),ot.cross(Xt).dot(a)<0}set(e,l,t){return this.a.copy(e),this.b.copy(l),this.c.copy(t),this}setFromPointsAndIndices(e,l,t,a){return this.a.copy(e[l]),this.b.copy(e[t]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,l,t,a){return this.a.fromBufferAttribute(e,l),this.b.fromBufferAttribute(e,t),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ot.subVectors(this.c,this.b),Xt.subVectors(this.a,this.b),ot.cross(Xt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,l){return i.getBarycoord(e,this.a,this.b,this.c,l)}getInterpolation(e,l,t,a,$){return i.getInterpolation(e,this.a,this.b,this.c,l,t,a,$)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,l){let t=this.a,a=this.b,$=this.c,n,r;ia.subVectors(a,t),aa.subVectors($,t),ed.subVectors(e,t);let d=ia.dot(ed),H=aa.dot(ed);if(d<=0&&H<=0)return l.copy(t);ld.subVectors(e,a);let c=ia.dot(ld),s=aa.dot(ld);if(c>=0&&s<=c)return l.copy(a);let B=d*s-c*H;if(B<=0&&d>=0&&c<=0)return n=d/(d-c),l.copy(t).addScaledVector(ia,n);td.subVectors(e,$);let m=ia.dot(td),f=aa.dot(td);if(f>=0&&m<=f)return l.copy($);let h=m*H-d*f;if(h<=0&&H>=0&&f<=0)return r=H/(H-f),l.copy(t).addScaledVector(aa,r);let o=c*f-m*s;if(o<=0&&s-c>=0&&m-f>=0)return bH.subVectors($,a),r=(s-c)/(s-c+(m-f)),l.copy(a).addScaledVector(bH,r);let I=1/(o+h+B);return n=h*I,r=B*I,l.copy(t).addScaledVector(ia,n).addScaledVector(aa,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_t={h:0,s:0,l:0},Y$={h:0,s:0,l:0};function nd(i,e,l){return l<0&&(l+=1),l>1&&(l-=1),l<1/6?i+(e-i)*6*l:l<1/2?e:l<2/3?i+(e-i)*6*(2/3-l):i}var el=class{constructor(e,l,t){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,l,t)}set(e,l,t){if(l===void 0&&t===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,l,t);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,l=Cl){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ll.colorSpaceToWorking(this,l),this}setRGB(e,l,t,a=ll.workingColorSpace){return this.r=e,this.g=l,this.b=t,ll.colorSpaceToWorking(this,a),this}setHSL(e,l,t,a=ll.workingColorSpace){if(e=yd(e,1),l=we(l,0,1),t=we(t,0,1),l===0)this.r=this.g=this.b=t;else{let $=t<=.5?t*(1+l):t+l-t*l,n=2*t-$;this.r=nd(n,$,e+1/3),this.g=nd(n,$,e),this.b=nd(n,$,e-1/3)}return ll.colorSpaceToWorking(this,a),this}setStyle(e,l=Cl){function t($){$!==void 0&&parseFloat($)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let $,n=a[1],r=a[2];switch(n){case"rgb":case"rgba":if($=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return t($[4]),this.setRGB(Math.min(255,parseInt($[1],10))/255,Math.min(255,parseInt($[2],10))/255,Math.min(255,parseInt($[3],10))/255,l);if($=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return t($[4]),this.setRGB(Math.min(100,parseInt($[1],10))/100,Math.min(100,parseInt($[2],10))/100,Math.min(100,parseInt($[3],10))/100,l);break;case"hsl":case"hsla":if($=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return t($[4]),this.setHSL(parseFloat($[1])/360,parseFloat($[2])/100,parseFloat($[3])/100,l);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let $=a[1],n=$.length;if(n===3)return this.setRGB(parseInt($.charAt(0),16)/15,parseInt($.charAt(1),16)/15,parseInt($.charAt(2),16)/15,l);if(n===6)return this.setHex(parseInt($,16),l);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,l);return this}setColorName(e,l=Cl){let t=qc[e.toLowerCase()];return t!==void 0?this.setHex(t,l):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pt(e.r),this.g=Pt(e.g),this.b=Pt(e.b),this}copyLinearToSRGB(e){return this.r=ca(e.r),this.g=ca(e.g),this.b=ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cl){return ll.workingToColorSpace(gl.copy(this),e),Math.round(we(gl.r*255,0,255))*65536+Math.round(we(gl.g*255,0,255))*256+Math.round(we(gl.b*255,0,255))}getHexString(e=Cl){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,l=ll.workingColorSpace){ll.workingToColorSpace(gl.copy(this),l);let t=gl.r,a=gl.g,$=gl.b,n=Math.max(t,a,$),r=Math.min(t,a,$),d,H,c=(r+n)/2;if(r===n)d=0,H=0;else{let s=n-r;switch(H=c<=.5?s/(n+r):s/(2-n-r),n){case t:d=(a-$)/s+(a<$?6:0);break;case a:d=($-t)/s+2;break;case $:d=(t-a)/s+4;break}d/=6}return e.h=d,e.s=H,e.l=c,e}getRGB(e,l=ll.workingColorSpace){return ll.workingToColorSpace(gl.copy(this),l),e.r=gl.r,e.g=gl.g,e.b=gl.b,e}getStyle(e=Cl){ll.workingToColorSpace(gl.copy(this),e);let l=gl.r,t=gl.g,a=gl.b;return e!==Cl?`color(${e} ${l.toFixed(3)} ${t.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(l*255)},${Math.round(t*255)},${Math.round(a*255)})`}offsetHSL(e,l,t){return this.getHSL(_t),this.setHSL(_t.h+e,_t.s+l,_t.l+t)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,l){return this.r=e.r+l.r,this.g=e.g+l.g,this.b=e.b+l.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,l){return this.r+=(e.r-this.r)*l,this.g+=(e.g-this.g)*l,this.b+=(e.b-this.b)*l,this}lerpColors(e,l,t){return this.r=e.r+(l.r-e.r)*t,this.g=e.g+(l.g-e.g)*t,this.b=e.b+(l.b-e.b)*t,this}lerpHSL(e,l){this.getHSL(_t),e.getHSL(Y$);let t=qa(_t.h,Y$.h,l),a=qa(_t.s,Y$.s,l),$=qa(_t.l,Y$.l,l);return this.setHSL(t,a,$),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let l=this.r,t=this.g,a=this.b,$=e.elements;return this.r=$[0]*l+$[3]*t+$[6]*a,this.g=$[1]*l+$[4]*t+$[7]*a,this.b=$[2]*l+$[5]*t+$[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,l=0){return this.r=e[l],this.g=e[l+1],this.b=e[l+2],this}toArray(e=[],l=0){return e[l]=this.r,e[l+1]=this.g,e[l+2]=this.b,e}fromBufferAttribute(e,l){return this.r=e.getX(l),this.g=e.getY(l),this.b=e.getZ(l),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gl=new el;el.NAMES=qc;var Em=0,li=class extends Rt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=Ri,this.side=Ft,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cn,this.blendDst=sn,this.blendEquation=Wt,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new el(0,0,0),this.blendAlpha=0,this.depthFunc=Ni,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let l in e){let t=e[l];if(t===void 0){console.warn(`THREE.Material: parameter '${l}' has value of undefined.`);continue}let a=this[l];if(a===void 0){console.warn(`THREE.Material: '${l}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(t):a&&a.isVector3&&t&&t.isVector3?a.copy(t):this[l]=t}}toJSON(e){let l=e===void 0||typeof e=="string";l&&(e={textures:{},images:{}});let t={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen!==void 0&&(t.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(t.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(t.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(t.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(t.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(t.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(t.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(t.dispersion=this.dispersion),this.iridescence!==void 0&&(t.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(t.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(t.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(t.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(t.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(t.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(t.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(t.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(e).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(e).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(e).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(e).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(e).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(t.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(t.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapRotation!==void 0&&(t.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(t.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(t.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(t.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(t.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(t.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(t.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(t.blending=this.blending),this.side!==Ft&&(t.side=this.side),this.vertexColors===!0&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=!0),this.blendSrc!==cn&&(t.blendSrc=this.blendSrc),this.blendDst!==sn&&(t.blendDst=this.blendDst),this.blendEquation!==Wt&&(t.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(t.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(t.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(t.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(t.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(t.blendAlpha=this.blendAlpha),this.depthFunc!==Ni&&(t.depthFunc=this.depthFunc),this.depthTest===!1&&(t.depthTest=this.depthTest),this.depthWrite===!1&&(t.depthWrite=this.depthWrite),this.colorWrite===!1&&(t.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(t.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fd&&(t.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(t.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(t.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(t.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(t.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(t.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(t.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaHash===!0&&(t.alphaHash=!0),this.alphaToCoverage===!0&&(t.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=!0),this.forceSinglePass===!0&&(t.forceSinglePass=!0),this.wireframe===!0&&(t.wireframe=!0),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(t.flatShading=!0),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),this.fog===!1&&(t.fog=!1),Object.keys(this.userData).length>0&&(t.userData=this.userData);function a($){let n=[];for(let r in $){let d=$[r];delete d.metadata,n.push(d)}return n}if(l){let $=a(e.textures),n=a(e.images);$.length>0&&(t.textures=$),n.length>0&&(t.images=n)}return t}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let l=e.clippingPlanes,t=null;if(l!==null){let a=l.length;t=new Array(a);for(let $=0;$!==a;++$)t[$]=l[$].clone()}return this.clippingPlanes=t,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ei=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new el(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ct,this.combine=Md,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nl=new Z,x$=new ce,Km=0,Wl=class{constructor(e,l,t=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Km++}),this.name="",this.array=e,this.itemSize=l,this.count=e!==void 0?e.length/l:0,this.normalized=t,this.usage=hd,this.updateRanges=[],this.gpuType=Et,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,l){this.updateRanges.push({start:e,count:l})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,l,t){e*=this.itemSize,t*=l.itemSize;for(let a=0,$=this.itemSize;a<$;a++)this.array[e+a]=l.array[t+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let l=0,t=this.count;l<t;l++)x$.fromBufferAttribute(this,l),x$.applyMatrix3(e),this.setXY(l,x$.x,x$.y);else if(this.itemSize===3)for(let l=0,t=this.count;l<t;l++)Nl.fromBufferAttribute(this,l),Nl.applyMatrix3(e),this.setXYZ(l,Nl.x,Nl.y,Nl.z);return this}applyMatrix4(e){for(let l=0,t=this.count;l<t;l++)Nl.fromBufferAttribute(this,l),Nl.applyMatrix4(e),this.setXYZ(l,Nl.x,Nl.y,Nl.z);return this}applyNormalMatrix(e){for(let l=0,t=this.count;l<t;l++)Nl.fromBufferAttribute(this,l),Nl.applyNormalMatrix(e),this.setXYZ(l,Nl.x,Nl.y,Nl.z);return this}transformDirection(e){for(let l=0,t=this.count;l<t;l++)Nl.fromBufferAttribute(this,l),Nl.transformDirection(e),this.setXYZ(l,Nl.x,Nl.y,Nl.z);return this}set(e,l=0){return this.array.set(e,l),this}getComponent(e,l){let t=this.array[e*this.itemSize+l];return this.normalized&&(t=Ha(t,this.array)),t}setComponent(e,l,t){return this.normalized&&(t=bl(t,this.array)),this.array[e*this.itemSize+l]=t,this}getX(e){let l=this.array[e*this.itemSize];return this.normalized&&(l=Ha(l,this.array)),l}setX(e,l){return this.normalized&&(l=bl(l,this.array)),this.array[e*this.itemSize]=l,this}getY(e){let l=this.array[e*this.itemSize+1];return this.normalized&&(l=Ha(l,this.array)),l}setY(e,l){return this.normalized&&(l=bl(l,this.array)),this.array[e*this.itemSize+1]=l,this}getZ(e){let l=this.array[e*this.itemSize+2];return this.normalized&&(l=Ha(l,this.array)),l}setZ(e,l){return this.normalized&&(l=bl(l,this.array)),this.array[e*this.itemSize+2]=l,this}getW(e){let l=this.array[e*this.itemSize+3];return this.normalized&&(l=Ha(l,this.array)),l}setW(e,l){return this.normalized&&(l=bl(l,this.array)),this.array[e*this.itemSize+3]=l,this}setXY(e,l,t){return e*=this.itemSize,this.normalized&&(l=bl(l,this.array),t=bl(t,this.array)),this.array[e+0]=l,this.array[e+1]=t,this}setXYZ(e,l,t,a){return e*=this.itemSize,this.normalized&&(l=bl(l,this.array),t=bl(t,this.array),a=bl(a,this.array)),this.array[e+0]=l,this.array[e+1]=t,this.array[e+2]=a,this}setXYZW(e,l,t,a,$){return e*=this.itemSize,this.normalized&&(l=bl(l,this.array),t=bl(t,this.array),a=bl(a,this.array),$=bl($,this.array)),this.array[e+0]=l,this.array[e+1]=t,this.array[e+2]=a,this.array[e+3]=$,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hd&&(e.usage=this.usage),e}};var Ua=class extends Wl{constructor(e,l,t){super(new Uint16Array(e),l,t)}};var Ga=class extends Wl{constructor(e,l,t){super(new Uint32Array(e),l,t)}};var We=class extends Wl{constructor(e,l,t){super(new Float32Array(e),l,t)}},Mm=0,rt=new Il,rd=new et,$a=new Z,zl=new Ot,Ca=new Ot,Jl=new Z,fl=class i extends Rt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kd(e)?Ga:Ua)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,l){return this.attributes[e]=l,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,l,t=0){this.groups.push({start:e,count:l,materialIndex:t})}clearGroups(){this.groups=[]}setDrawRange(e,l){this.drawRange.start=e,this.drawRange.count=l}applyMatrix4(e){let l=this.attributes.position;l!==void 0&&(l.applyMatrix4(e),l.needsUpdate=!0);let t=this.attributes.normal;if(t!==void 0){let $=new Ye().getNormalMatrix(e);t.applyNormalMatrix($),t.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return rt.makeRotationFromQuaternion(e),this.applyMatrix4(rt),this}rotateX(e){return rt.makeRotationX(e),this.applyMatrix4(rt),this}rotateY(e){return rt.makeRotationY(e),this.applyMatrix4(rt),this}rotateZ(e){return rt.makeRotationZ(e),this.applyMatrix4(rt),this}translate(e,l,t){return rt.makeTranslation(e,l,t),this.applyMatrix4(rt),this}scale(e,l,t){return rt.makeScale(e,l,t),this.applyMatrix4(rt),this}lookAt(e){return rd.lookAt(e),rd.updateMatrix(),this.applyMatrix4(rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($a).negate(),this.translate($a.x,$a.y,$a.z),this}setFromPoints(e){let l=this.getAttribute("position");if(l===void 0){let t=[];for(let a=0,$=e.length;a<$;a++){let n=e[a];t.push(n.x,n.y,n.z||0)}this.setAttribute("position",new We(t,3))}else{let t=Math.min(e.length,l.count);for(let a=0;a<t;a++){let $=e[a];l.setXYZ(a,$.x,$.y,$.z||0)}e.length>l.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),l.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ot);let e=this.attributes.position,l=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),l)for(let t=0,a=l.length;t<a;t++){let $=l[t];zl.setFromBufferAttribute($),this.morphTargetsRelative?(Jl.addVectors(this.boundingBox.min,zl.min),this.boundingBox.expandByPoint(Jl),Jl.addVectors(this.boundingBox.max,zl.max),this.boundingBox.expandByPoint(Jl)):(this.boundingBox.expandByPoint(zl.min),this.boundingBox.expandByPoint(zl.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let e=this.attributes.position,l=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let t=this.boundingSphere.center;if(zl.setFromBufferAttribute(e),l)for(let $=0,n=l.length;$<n;$++){let r=l[$];Ca.setFromBufferAttribute(r),this.morphTargetsRelative?(Jl.addVectors(zl.min,Ca.min),zl.expandByPoint(Jl),Jl.addVectors(zl.max,Ca.max),zl.expandByPoint(Jl)):(zl.expandByPoint(Ca.min),zl.expandByPoint(Ca.max))}zl.getCenter(t);let a=0;for(let $=0,n=e.count;$<n;$++)Jl.fromBufferAttribute(e,$),a=Math.max(a,t.distanceToSquared(Jl));if(l)for(let $=0,n=l.length;$<n;$++){let r=l[$],d=this.morphTargetsRelative;for(let H=0,c=r.count;H<c;H++)Jl.fromBufferAttribute(r,H),d&&($a.fromBufferAttribute(e,H),Jl.add($a)),a=Math.max(a,t.distanceToSquared(Jl))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,l=this.attributes;if(e===null||l.position===void 0||l.normal===void 0||l.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let t=l.position,a=l.normal,$=l.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wl(new Float32Array(4*t.count),4));let n=this.getAttribute("tangent"),r=[],d=[];for(let S=0;S<t.count;S++)r[S]=new Z,d[S]=new Z;let H=new Z,c=new Z,s=new Z,B=new ce,m=new ce,f=new ce,h=new Z,o=new Z;function I(S,D,p){H.fromBufferAttribute(t,S),c.fromBufferAttribute(t,D),s.fromBufferAttribute(t,p),B.fromBufferAttribute($,S),m.fromBufferAttribute($,D),f.fromBufferAttribute($,p),c.sub(H),s.sub(H),m.sub(B),f.sub(B);let J=1/(m.x*f.y-f.x*m.y);isFinite(J)&&(h.copy(c).multiplyScalar(f.y).addScaledVector(s,-m.y).multiplyScalar(J),o.copy(s).multiplyScalar(m.x).addScaledVector(c,-f.x).multiplyScalar(J),r[S].add(h),r[D].add(h),r[p].add(h),d[S].add(o),d[D].add(o),d[p].add(o))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let S=0,D=N.length;S<D;++S){let p=N[S],J=p.start,X=p.count;for(let C=J,k=J+X;C<k;C+=3)I(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let R=new Z,u=new Z,v=new Z,E=new Z;function M(S){v.fromBufferAttribute(a,S),E.copy(v);let D=r[S];R.copy(D),R.sub(v.multiplyScalar(v.dot(D))).normalize(),u.crossVectors(E,D);let J=u.dot(d[S])<0?-1:1;n.setXYZW(S,R.x,R.y,R.z,J)}for(let S=0,D=N.length;S<D;++S){let p=N[S],J=p.start,X=p.count;for(let C=J,k=J+X;C<k;C+=3)M(e.getX(C+0)),M(e.getX(C+1)),M(e.getX(C+2))}}computeVertexNormals(){let e=this.index,l=this.getAttribute("position");if(l!==void 0){let t=this.getAttribute("normal");if(t===void 0)t=new Wl(new Float32Array(l.count*3),3),this.setAttribute("normal",t);else for(let B=0,m=t.count;B<m;B++)t.setXYZ(B,0,0,0);let a=new Z,$=new Z,n=new Z,r=new Z,d=new Z,H=new Z,c=new Z,s=new Z;if(e)for(let B=0,m=e.count;B<m;B+=3){let f=e.getX(B+0),h=e.getX(B+1),o=e.getX(B+2);a.fromBufferAttribute(l,f),$.fromBufferAttribute(l,h),n.fromBufferAttribute(l,o),c.subVectors(n,$),s.subVectors(a,$),c.cross(s),r.fromBufferAttribute(t,f),d.fromBufferAttribute(t,h),H.fromBufferAttribute(t,o),r.add(c),d.add(c),H.add(c),t.setXYZ(f,r.x,r.y,r.z),t.setXYZ(h,d.x,d.y,d.z),t.setXYZ(o,H.x,H.y,H.z)}else for(let B=0,m=l.count;B<m;B+=3)a.fromBufferAttribute(l,B+0),$.fromBufferAttribute(l,B+1),n.fromBufferAttribute(l,B+2),c.subVectors(n,$),s.subVectors(a,$),c.cross(s),t.setXYZ(B+0,c.x,c.y,c.z),t.setXYZ(B+1,c.x,c.y,c.z),t.setXYZ(B+2,c.x,c.y,c.z);this.normalizeNormals(),t.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let l=0,t=e.count;l<t;l++)Jl.fromBufferAttribute(e,l),Jl.normalize(),e.setXYZ(l,Jl.x,Jl.y,Jl.z)}toNonIndexed(){function e(r,d){let H=r.array,c=r.itemSize,s=r.normalized,B=new H.constructor(d.length*c),m=0,f=0;for(let h=0,o=d.length;h<o;h++){r.isInterleavedBufferAttribute?m=d[h]*r.data.stride+r.offset:m=d[h]*c;for(let I=0;I<c;I++)B[f++]=H[m++]}return new Wl(B,c,s)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let l=new i,t=this.index.array,a=this.attributes;for(let r in a){let d=a[r],H=e(d,t);l.setAttribute(r,H)}let $=this.morphAttributes;for(let r in $){let d=[],H=$[r];for(let c=0,s=H.length;c<s;c++){let B=H[c],m=e(B,t);d.push(m)}l.morphAttributes[r]=d}l.morphTargetsRelative=this.morphTargetsRelative;let n=this.groups;for(let r=0,d=n.length;r<d;r++){let H=n[r];l.addGroup(H.start,H.count,H.materialIndex)}return l}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let d=this.parameters;for(let H in d)d[H]!==void 0&&(e[H]=d[H]);return e}e.data={attributes:{}};let l=this.index;l!==null&&(e.data.index={type:l.array.constructor.name,array:Array.prototype.slice.call(l.array)});let t=this.attributes;for(let d in t){let H=t[d];e.data.attributes[d]=H.toJSON(e.data)}let a={},$=!1;for(let d in this.morphAttributes){let H=this.morphAttributes[d],c=[];for(let s=0,B=H.length;s<B;s++){let m=H[s];c.push(m.toJSON(e.data))}c.length>0&&(a[d]=c,$=!0)}$&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let n=this.groups;n.length>0&&(e.data.groups=JSON.parse(JSON.stringify(n)));let r=this.boundingSphere;return r!==null&&(e.data.boundingSphere=r.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let l={};this.name=e.name;let t=e.index;t!==null&&this.setIndex(t.clone());let a=e.attributes;for(let H in a){let c=a[H];this.setAttribute(H,c.clone(l))}let $=e.morphAttributes;for(let H in $){let c=[],s=$[H];for(let B=0,m=s.length;B<m;B++)c.push(s[B].clone(l));this.morphAttributes[H]=c}this.morphTargetsRelative=e.morphTargetsRelative;let n=e.groups;for(let H=0,c=n.length;H<c;H++){let s=n[H];this.addGroup(s.start,s.count,s.materialIndex)}let r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());let d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},CH=new Il,pi=new ei,w$=new vi,TH=new Z,_$=new Z,U$=new Z,G$=new Z,dd=new Z,z$=new Z,yH=new Z,W$=new Z,cl=class extends et{constructor(e=new fl,l=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=l,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,l){return super.copy(e,l),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let l=this.geometry.morphAttributes,t=Object.keys(l);if(t.length>0){let a=l[t[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let $=0,n=a.length;$<n;$++){let r=a[$].name||String($);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=$}}}}getVertexPosition(e,l){let t=this.geometry,a=t.attributes.position,$=t.morphAttributes.position,n=t.morphTargetsRelative;l.fromBufferAttribute(a,e);let r=this.morphTargetInfluences;if($&&r){z$.set(0,0,0);for(let d=0,H=$.length;d<H;d++){let c=r[d],s=$[d];c!==0&&(dd.fromBufferAttribute(s,e),n?z$.addScaledVector(dd,c):z$.addScaledVector(dd.sub(l),c))}l.add(z$)}return l}raycast(e,l){let t=this.geometry,a=this.material,$=this.matrixWorld;a!==void 0&&(t.boundingSphere===null&&t.computeBoundingSphere(),w$.copy(t.boundingSphere),w$.applyMatrix4($),pi.copy(e.ray).recast(e.near),!(w$.containsPoint(pi.origin)===!1&&(pi.intersectSphere(w$,TH)===null||pi.origin.distanceToSquared(TH)>(e.far-e.near)**2))&&(CH.copy($).invert(),pi.copy(e.ray).applyMatrix4(CH),!(t.boundingBox!==null&&pi.intersectsBox(t.boundingBox)===!1)&&this._computeIntersections(e,l,pi)))}_computeIntersections(e,l,t){let a,$=this.geometry,n=this.material,r=$.index,d=$.attributes.position,H=$.attributes.uv,c=$.attributes.uv1,s=$.attributes.normal,B=$.groups,m=$.drawRange;if(r!==null)if(Array.isArray(n))for(let f=0,h=B.length;f<h;f++){let o=B[f],I=n[o.materialIndex],N=Math.max(o.start,m.start),R=Math.min(r.count,Math.min(o.start+o.count,m.start+m.count));for(let u=N,v=R;u<v;u+=3){let E=r.getX(u),M=r.getX(u+1),S=r.getX(u+2);a=O$(this,I,e,t,H,c,s,E,M,S),a&&(a.faceIndex=Math.floor(u/3),a.face.materialIndex=o.materialIndex,l.push(a))}}else{let f=Math.max(0,m.start),h=Math.min(r.count,m.start+m.count);for(let o=f,I=h;o<I;o+=3){let N=r.getX(o),R=r.getX(o+1),u=r.getX(o+2);a=O$(this,n,e,t,H,c,s,N,R,u),a&&(a.faceIndex=Math.floor(o/3),l.push(a))}}else if(d!==void 0)if(Array.isArray(n))for(let f=0,h=B.length;f<h;f++){let o=B[f],I=n[o.materialIndex],N=Math.max(o.start,m.start),R=Math.min(d.count,Math.min(o.start+o.count,m.start+m.count));for(let u=N,v=R;u<v;u+=3){let E=u,M=u+1,S=u+2;a=O$(this,I,e,t,H,c,s,E,M,S),a&&(a.faceIndex=Math.floor(u/3),a.face.materialIndex=o.materialIndex,l.push(a))}}else{let f=Math.max(0,m.start),h=Math.min(d.count,m.start+m.count);for(let o=f,I=h;o<I;o+=3){let N=o,R=o+1,u=o+2;a=O$(this,n,e,t,H,c,s,N,R,u),a&&(a.faceIndex=Math.floor(o/3),l.push(a))}}}};function Jm(i,e,l,t,a,$,n,r){let d;if(e.side===kl?d=t.intersectTriangle(n,$,a,!0,r):d=t.intersectTriangle(a,$,n,e.side===Ft,r),d===null)return null;W$.copy(r),W$.applyMatrix4(i.matrixWorld);let H=l.ray.origin.distanceTo(W$);return H<l.near||H>l.far?null:{distance:H,point:W$.clone(),object:i}}function O$(i,e,l,t,a,$,n,r,d,H){i.getVertexPosition(r,_$),i.getVertexPosition(d,U$),i.getVertexPosition(H,G$);let c=Jm(i,e,l,t,_$,U$,G$,yH);if(c){let s=new Z;Gt.getBarycoord(yH,_$,U$,G$,s),a&&(c.uv=Gt.getInterpolatedAttribute(a,r,d,H,s,new ce)),$&&(c.uv1=Gt.getInterpolatedAttribute($,r,d,H,s,new ce)),n&&(c.normal=Gt.getInterpolatedAttribute(n,r,d,H,s,new Z),c.normal.dot(t.direction)>0&&c.normal.multiplyScalar(-1));let B={a:r,b:d,c:H,normal:new Z,materialIndex:0};Gt.getNormal(_$,U$,G$,B.normal),c.face=B,c.barycoord=s}return c}var ti=class i extends fl{constructor(e=1,l=1,t=1,a=1,$=1,n=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:l,depth:t,widthSegments:a,heightSegments:$,depthSegments:n};let r=this;a=Math.floor(a),$=Math.floor($),n=Math.floor(n);let d=[],H=[],c=[],s=[],B=0,m=0;f("z","y","x",-1,-1,t,l,e,n,$,0),f("z","y","x",1,-1,t,l,-e,n,$,1),f("x","z","y",1,1,e,t,l,a,n,2),f("x","z","y",1,-1,e,t,-l,a,n,3),f("x","y","z",1,-1,e,l,t,a,$,4),f("x","y","z",-1,-1,e,l,-t,a,$,5),this.setIndex(d),this.setAttribute("position",new We(H,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(s,2));function f(h,o,I,N,R,u,v,E,M,S,D){let p=u/M,J=v/S,X=u/2,C=v/2,k=E/2,w=M+1,x=S+1,ne=0,Y=0,se=new Z;for(let me=0;me<x;me++){let he=me*J-C;for(let Se=0;Se<w;Se++){let ye=Se*p-X;se[h]=ye*N,se[o]=he*R,se[I]=k,H.push(se.x,se.y,se.z),se[h]=0,se[o]=0,se[I]=E>0?1:-1,c.push(se.x,se.y,se.z),s.push(Se/M),s.push(1-me/S),ne+=1}}for(let me=0;me<S;me++)for(let he=0;he<M;he++){let Se=B+he+w*me,ye=B+he+w*(me+1),Ke=B+(he+1)+w*(me+1),ke=B+(he+1)+w*me;d.push(Se,ye,ke),d.push(ye,Ke,ke),Y+=6}r.addGroup(m,Y,D),m+=Y,B+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Qi(i){let e={};for(let l in i){e[l]={};for(let t in i[l]){let a=i[l][t];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[l][t]=null):e[l][t]=a.clone():Array.isArray(a)?e[l][t]=a.slice():e[l][t]=a}}return e}function jl(i){let e={};for(let l=0;l<i.length;l++){let t=Qi(i[l]);for(let a in t)e[a]=t[a]}return e}function Sm(i){let e=[];for(let l=0;l<i.length;l++)e.push(i[l].clone());return e}function Vd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ll.workingColorSpace}var kc={clone:Qi,merge:jl},Zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sl=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zm,this.fragmentShader=gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=Sm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let l=super.toJSON(e);l.glslVersion=this.glslVersion,l.uniforms={};for(let a in this.uniforms){let n=this.uniforms[a].value;n&&n.isTexture?l.uniforms[a]={type:"t",value:n.toJSON(e).uuid}:n&&n.isColor?l.uniforms[a]={type:"c",value:n.getHex()}:n&&n.isVector2?l.uniforms[a]={type:"v2",value:n.toArray()}:n&&n.isVector3?l.uniforms[a]={type:"v3",value:n.toArray()}:n&&n.isVector4?l.uniforms[a]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?l.uniforms[a]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?l.uniforms[a]={type:"m4",value:n.toArray()}:l.uniforms[a]={value:n}}Object.keys(this.defines).length>0&&(l.defines=this.defines),l.vertexShader=this.vertexShader,l.fragmentShader=this.fragmentShader,l.lights=this.lights,l.clipping=this.clipping;let t={};for(let a in this.extensions)this.extensions[a]===!0&&(t[a]=!0);return Object.keys(t).length>0&&(l.extensions=t),l}},za=class extends et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Il,this.projectionMatrix=new Il,this.projectionMatrixInverse=new Il,this.coordinateSystem=ft,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,l){return super.copy(e,l),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,l){super.updateWorldMatrix(e,l),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ut=new Z,qH=new ce,kH=new ce,Xl=class extends za{constructor(e=50,l=1,t=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=t,this.far=a,this.focus=10,this.aspect=l,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,l){return super.copy(e,l),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let l=.5*this.getFilmHeight()/e;this.fov=Ba*2*Math.atan(l),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ba*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,l,t){Ut.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),l.set(Ut.x,Ut.y).multiplyScalar(-e/Ut.z),Ut.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ut.x,Ut.y).multiplyScalar(-e/Ut.z)}getViewSize(e,l){return this.getViewBounds(e,qH,kH),l.subVectors(kH,qH)}setViewOffset(e,l,t,a,$,n){this.aspect=e/l,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=l,this.view.offsetX=t,this.view.offsetY=a,this.view.width=$,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,l=e*Math.tan(ya*.5*this.fov)/this.zoom,t=2*l,a=this.aspect*t,$=-.5*a,n=this.view;if(this.view!==null&&this.view.enabled){let d=n.fullWidth,H=n.fullHeight;$+=n.offsetX*a/d,l-=n.offsetY*t/H,a*=n.width/d,t*=n.height/H}let r=this.filmOffset;r!==0&&($+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective($,$+a,l,l-t,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let l=super.toJSON(e);return l.object.fov=this.fov,l.object.zoom=this.zoom,l.object.near=this.near,l.object.far=this.far,l.object.focus=this.focus,l.object.aspect=this.aspect,this.view!==null&&(l.object.view=Object.assign({},this.view)),l.object.filmGauge=this.filmGauge,l.object.filmOffset=this.filmOffset,l}},na=-90,ra=1,hn=class extends et{constructor(e,l,t){super(),this.type="CubeCamera",this.renderTarget=t,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new Xl(na,ra,e,l);a.layers=this.layers,this.add(a);let $=new Xl(na,ra,e,l);$.layers=this.layers,this.add($);let n=new Xl(na,ra,e,l);n.layers=this.layers,this.add(n);let r=new Xl(na,ra,e,l);r.layers=this.layers,this.add(r);let d=new Xl(na,ra,e,l);d.layers=this.layers,this.add(d);let H=new Xl(na,ra,e,l);H.layers=this.layers,this.add(H)}updateCoordinateSystem(){let e=this.coordinateSystem,l=this.children.concat(),[t,a,$,n,r,d]=l;for(let H of l)this.remove(H);if(e===ft)t.up.set(0,1,0),t.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),$.up.set(0,0,-1),$.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===wa)t.up.set(0,-1,0),t.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),$.up.set(0,0,1),$.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let H of l)this.add(H),H.updateMatrixWorld()}update(e,l){this.parent===null&&this.updateMatrixWorld();let{renderTarget:t,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[$,n,r,d,H,c]=this.children,s=e.getRenderTarget(),B=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let h=t.texture.generateMipmaps;t.texture.generateMipmaps=!1,e.setRenderTarget(t,0,a),e.render(l,$),e.setRenderTarget(t,1,a),e.render(l,n),e.setRenderTarget(t,2,a),e.render(l,r),e.setRenderTarget(t,3,a),e.render(l,d),e.setRenderTarget(t,4,a),e.render(l,H),t.texture.generateMipmaps=h,e.setRenderTarget(t,5,a),e.render(l,c),e.setRenderTarget(s,B,m),e.xr.enabled=f,t.texture.needsPMREMUpdate=!0}},Wa=class extends ql{constructor(e=[],l=Xi,t,a,$,n,r,d,H,c){super(e,l,t,a,$,n,r,d,H,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fn=class extends Ht{constructor(e=1,l={}){super(e,e,l),this.isWebGLCubeRenderTarget=!0;let t={width:e,height:e,depth:1},a=[t,t,t,t,t,t];this.texture=new Wa(a),this._setTextureOptions(l),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,l){this.texture.type=l.type,this.texture.colorSpace=l.colorSpace,this.texture.generateMipmaps=l.generateMipmaps,this.texture.minFilter=l.minFilter,this.texture.magFilter=l.magFilter;let t={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new ti(5,5,5),$=new sl({name:"CubemapFromEquirect",uniforms:Qi(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:kl,blending:Qt});$.uniforms.tEquirect.value=l;let n=new cl(a,$),r=l.minFilter;return l.minFilter===ci&&(l.minFilter=Ol),new hn(1,10,this).update(e,n),l.minFilter=r,n.geometry.dispose(),n.material.dispose(),this}clear(e,l=!0,t=!0,a=!0){let $=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(l,t,a);e.setRenderTarget($)}},ht=class extends et{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xm={type:"move"},Fa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let l=this._hand;if(l)for(let t of e.hand.values())this._getHandJoint(l,t)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,l,t){let a=null,$=null,n=null,r=this._targetRay,d=this._grip,H=this._hand;if(e&&l.session.visibilityState!=="visible-blurred"){if(H&&e.hand){n=!0;for(let h of e.hand.values()){let o=l.getJointPose(h,t),I=this._getHandJoint(H,h);o!==null&&(I.matrix.fromArray(o.transform.matrix),I.matrix.decompose(I.position,I.rotation,I.scale),I.matrixWorldNeedsUpdate=!0,I.jointRadius=o.radius),I.visible=o!==null}let c=H.joints["index-finger-tip"],s=H.joints["thumb-tip"],B=c.position.distanceTo(s.position),m=.02,f=.005;H.inputState.pinching&&B>m+f?(H.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!H.inputState.pinching&&B<=m-f&&(H.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&($=l.getPose(e.gripSpace,t),$!==null&&(d.matrix.fromArray($.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,$.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy($.linearVelocity)):d.hasLinearVelocity=!1,$.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy($.angularVelocity)):d.hasAngularVelocity=!1));r!==null&&(a=l.getPose(e.targetRaySpace,t),a===null&&$!==null&&(a=$),a!==null&&(r.matrix.fromArray(a.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,a.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(a.linearVelocity)):r.hasLinearVelocity=!1,a.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(a.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Xm)))}return r!==null&&(r.visible=a!==null),d!==null&&(d.visible=$!==null),H!==null&&(H.visible=n!==null),this}_getHandJoint(e,l){if(e.joints[l.jointName]===void 0){let t=new ht;t.matrixAutoUpdate=!1,t.visible=!1,e.joints[l.jointName]=t,e.add(t)}return e.joints[l.jointName]}};var Ki=class extends et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ct,this.environmentIntensity=1,this.environmentRotation=new ct,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,l){return super.copy(e,l),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let l=super.toJSON(e);return this.fog!==null&&(l.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(l.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(l.object.backgroundIntensity=this.backgroundIntensity),l.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(l.object.environmentIntensity=this.environmentIntensity),l.object.environmentRotation=this.environmentRotation.toArray(),l}};var Hd=new Z,jm=new Z,Pm=new Ye,dt=class{constructor(e=new Z(1,0,0),l=0){this.isPlane=!0,this.normal=e,this.constant=l}set(e,l){return this.normal.copy(e),this.constant=l,this}setComponents(e,l,t,a){return this.normal.set(e,l,t),this.constant=a,this}setFromNormalAndCoplanarPoint(e,l){return this.normal.copy(e),this.constant=-l.dot(this.normal),this}setFromCoplanarPoints(e,l,t){let a=Hd.subVectors(t,l).cross(jm.subVectors(e,l)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,l){return l.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,l){let t=e.delta(Hd),a=this.normal.dot(t);if(a===0)return this.distanceToPoint(e.start)===0?l.copy(e.start):null;let $=-(e.start.dot(this.normal)+this.constant)/a;return $<0||$>1?null:l.copy(e.start).addScaledVector(t,$)}intersectsLine(e){let l=this.distanceToPoint(e.start),t=this.distanceToPoint(e.end);return l<0&&t>0||t<0&&l>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,l){let t=l||Pm.getNormalMatrix(e),a=this.coplanarPoint(Hd).applyMatrix4(e),$=this.normal.applyMatrix3(t).normalize();return this.constant=-a.dot($),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Di=new vi,Qm=new ce(.5,.5),en=new Z,Oa=class{constructor(e=new dt,l=new dt,t=new dt,a=new dt,$=new dt,n=new dt){this.planes=[e,l,t,a,$,n]}set(e,l,t,a,$,n){let r=this.planes;return r[0].copy(e),r[1].copy(l),r[2].copy(t),r[3].copy(a),r[4].copy($),r[5].copy(n),this}copy(e){let l=this.planes;for(let t=0;t<6;t++)l[t].copy(e.planes[t]);return this}setFromProjectionMatrix(e,l=ft,t=!1){let a=this.planes,$=e.elements,n=$[0],r=$[1],d=$[2],H=$[3],c=$[4],s=$[5],B=$[6],m=$[7],f=$[8],h=$[9],o=$[10],I=$[11],N=$[12],R=$[13],u=$[14],v=$[15];if(a[0].setComponents(H-n,m-c,I-f,v-N).normalize(),a[1].setComponents(H+n,m+c,I+f,v+N).normalize(),a[2].setComponents(H+r,m+s,I+h,v+R).normalize(),a[3].setComponents(H-r,m-s,I-h,v-R).normalize(),t)a[4].setComponents(d,B,o,u).normalize(),a[5].setComponents(H-d,m-B,I-o,v-u).normalize();else if(a[4].setComponents(H-d,m-B,I-o,v-u).normalize(),l===ft)a[5].setComponents(H+d,m+B,I+o,v+u).normalize();else if(l===wa)a[5].setComponents(d,B,o,u).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+l);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let l=e.geometry;l.boundingSphere===null&&l.computeBoundingSphere(),Di.copy(l.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){Di.center.set(0,0,0);let l=Qm.distanceTo(e.center);return Di.radius=.7071067811865476+l,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){let l=this.planes,t=e.center,a=-e.radius;for(let $=0;$<6;$++)if(l[$].distanceToPoint(t)<a)return!1;return!0}intersectsBox(e){let l=this.planes;for(let t=0;t<6;t++){let a=l[t];if(en.x=a.normal.x>0?e.max.x:e.min.x,en.y=a.normal.y>0?e.max.y:e.min.y,en.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(en)<0)return!1}return!0}containsPoint(e){let l=this.planes;for(let t=0;t<6;t++)if(l[t].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var un=class extends li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new el(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},VH=new Il,Fd=new ei,ln=new vi,tn=new Z,ii=class extends et{constructor(e=new fl,l=new un){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=l,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,l){return super.copy(e,l),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,l){let t=this.geometry,a=this.matrixWorld,$=e.params.Points.threshold,n=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),ln.copy(t.boundingSphere),ln.applyMatrix4(a),ln.radius+=$,e.ray.intersectsSphere(ln)===!1)return;VH.copy(a).invert(),Fd.copy(e.ray).applyMatrix4(VH);let r=$/((this.scale.x+this.scale.y+this.scale.z)/3),d=r*r,H=t.index,s=t.attributes.position;if(H!==null){let B=Math.max(0,n.start),m=Math.min(H.count,n.start+n.count);for(let f=B,h=m;f<h;f++){let o=H.getX(f);tn.fromBufferAttribute(s,o),YH(tn,o,d,a,e,l,this)}}else{let B=Math.max(0,n.start),m=Math.min(s.count,n.start+n.count);for(let f=B,h=m;f<h;f++)tn.fromBufferAttribute(s,f),YH(tn,f,d,a,e,l,this)}}updateMorphTargets(){let l=this.geometry.morphAttributes,t=Object.keys(l);if(t.length>0){let a=l[t[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let $=0,n=a.length;$<n;$++){let r=a[$].name||String($);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=$}}}}};function YH(i,e,l,t,a,$,n){let r=Fd.distanceSqToPoint(i);if(r<l){let d=new Z;Fd.closestPointToPoint(i,d),d.applyMatrix4(t);let H=a.ray.origin.distanceTo(d);if(H<a.near||H>a.far)return;$.push({distance:H,distanceToRay:Math.sqrt(r),point:d,index:e,face:null,faceIndex:null,barycoord:null,object:n})}}var e$=class extends ql{constructor(e,l,t,a,$,n,r,d,H){super(e,l,t,a,$,n,r,d,H),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mi=class extends ql{constructor(e,l,t=si,a,$,n,r=Tl,d=Tl,H,c=ma,s=1){if(c!==ma&&c!==Ea)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let B={width:e,height:l,depth:s};super(B,a,$,n,r,d,c,t,H),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let l=super.toJSON(e);return this.compareFunction!==null&&(l.compareFunction=this.compareFunction),l}},l$=class extends ql{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ua=class i extends fl{constructor(e=1,l=1,t=1,a=32,$=1,n=!1,r=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:l,height:t,radialSegments:a,heightSegments:$,openEnded:n,thetaStart:r,thetaLength:d};let H=this;a=Math.floor(a),$=Math.floor($);let c=[],s=[],B=[],m=[],f=0,h=[],o=t/2,I=0;N(),n===!1&&(e>0&&R(!0),l>0&&R(!1)),this.setIndex(c),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(B,3)),this.setAttribute("uv",new We(m,2));function N(){let u=new Z,v=new Z,E=0,M=(l-e)/t;for(let S=0;S<=$;S++){let D=[],p=S/$,J=p*(l-e)+e;for(let X=0;X<=a;X++){let C=X/a,k=C*d+r,w=Math.sin(k),x=Math.cos(k);v.x=J*w,v.y=-p*t+o,v.z=J*x,s.push(v.x,v.y,v.z),u.set(w,M,x).normalize(),B.push(u.x,u.y,u.z),m.push(C,1-p),D.push(f++)}h.push(D)}for(let S=0;S<a;S++)for(let D=0;D<$;D++){let p=h[D][S],J=h[D+1][S],X=h[D+1][S+1],C=h[D][S+1];(e>0||D!==0)&&(c.push(p,J,C),E+=3),(l>0||D!==$-1)&&(c.push(J,X,C),E+=3)}H.addGroup(I,E,0),I+=E}function R(u){let v=f,E=new ce,M=new Z,S=0,D=u===!0?e:l,p=u===!0?1:-1;for(let X=1;X<=a;X++)s.push(0,o*p,0),B.push(0,p,0),m.push(.5,.5),f++;let J=f;for(let X=0;X<=a;X++){let k=X/a*d+r,w=Math.cos(k),x=Math.sin(k);M.x=D*x,M.y=o*p,M.z=D*w,s.push(M.x,M.y,M.z),B.push(0,p,0),E.x=w*.5+.5,E.y=x*.5*p+.5,m.push(E.x,E.y),f++}for(let X=0;X<a;X++){let C=v+X,k=J+X;u===!0?c.push(k,k+1,C):c.push(k+1,k,C),S+=3}H.addGroup(I,S,u===!0?1:2),I+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var t$=class i extends fl{constructor(e=[],l=[],t=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:l,radius:t,detail:a};let $=[],n=[];r(a),H(t),c(),this.setAttribute("position",new We($,3)),this.setAttribute("normal",new We($.slice(),3)),this.setAttribute("uv",new We(n,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function r(N){let R=new Z,u=new Z,v=new Z;for(let E=0;E<l.length;E+=3)m(l[E+0],R),m(l[E+1],u),m(l[E+2],v),d(R,u,v,N)}function d(N,R,u,v){let E=v+1,M=[];for(let S=0;S<=E;S++){M[S]=[];let D=N.clone().lerp(u,S/E),p=R.clone().lerp(u,S/E),J=E-S;for(let X=0;X<=J;X++)X===0&&S===E?M[S][X]=D:M[S][X]=D.clone().lerp(p,X/J)}for(let S=0;S<E;S++)for(let D=0;D<2*(E-S)-1;D++){let p=Math.floor(D/2);D%2===0?(B(M[S][p+1]),B(M[S+1][p]),B(M[S][p])):(B(M[S][p+1]),B(M[S+1][p+1]),B(M[S+1][p]))}}function H(N){let R=new Z;for(let u=0;u<$.length;u+=3)R.x=$[u+0],R.y=$[u+1],R.z=$[u+2],R.normalize().multiplyScalar(N),$[u+0]=R.x,$[u+1]=R.y,$[u+2]=R.z}function c(){let N=new Z;for(let R=0;R<$.length;R+=3){N.x=$[R+0],N.y=$[R+1],N.z=$[R+2];let u=o(N)/2/Math.PI+.5,v=I(N)/Math.PI+.5;n.push(u,1-v)}f(),s()}function s(){for(let N=0;N<n.length;N+=6){let R=n[N+0],u=n[N+2],v=n[N+4],E=Math.max(R,u,v),M=Math.min(R,u,v);E>.9&&M<.1&&(R<.2&&(n[N+0]+=1),u<.2&&(n[N+2]+=1),v<.2&&(n[N+4]+=1))}}function B(N){$.push(N.x,N.y,N.z)}function m(N,R){let u=N*3;R.x=e[u+0],R.y=e[u+1],R.z=e[u+2]}function f(){let N=new Z,R=new Z,u=new Z,v=new Z,E=new ce,M=new ce,S=new ce;for(let D=0,p=0;D<$.length;D+=9,p+=6){N.set($[D+0],$[D+1],$[D+2]),R.set($[D+3],$[D+4],$[D+5]),u.set($[D+6],$[D+7],$[D+8]),E.set(n[p+0],n[p+1]),M.set(n[p+2],n[p+3]),S.set(n[p+4],n[p+5]),v.copy(N).add(R).add(u).divideScalar(3);let J=o(v);h(E,p+0,N,J),h(M,p+2,R,J),h(S,p+4,u,J)}}function h(N,R,u,v){v<0&&N.x===1&&(n[R]=N.x-1),u.x===0&&u.z===0&&(n[R]=v/2/Math.PI+.5)}function o(N){return Math.atan2(N.z,-N.x)}function I(N){return Math.atan2(-N.y,Math.sqrt(N.x*N.x+N.z*N.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},i$=class i extends t${constructor(e=1,l=0){let t=(1+Math.sqrt(5))/2,a=1/t,$=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-t,0,-a,t,0,a,-t,0,a,t,-a,-t,0,-a,t,0,a,-t,0,a,t,0,-t,0,-a,t,0,-a,-t,0,a,t,0,a],n=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super($,n,e,l),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:l}}static fromJSON(e){return new i(e.radius,e.detail)}};var lt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,l){let t=this.getUtoTmapping(e);return this.getPoint(t,l)}getPoints(e=5){let l=[];for(let t=0;t<=e;t++)l.push(this.getPoint(t/e));return l}getSpacedPoints(e=5){let l=[];for(let t=0;t<=e;t++)l.push(this.getPointAt(t/e));return l}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let l=[],t,a=this.getPoint(0),$=0;l.push(0);for(let n=1;n<=e;n++)t=this.getPoint(n/e),$+=t.distanceTo(a),l.push($),a=t;return this.cacheArcLengths=l,l}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,l=null){let t=this.getLengths(),a=0,$=t.length,n;l?n=l:n=e*t[$-1];let r=0,d=$-1,H;for(;r<=d;)if(a=Math.floor(r+(d-r)/2),H=t[a]-n,H<0)r=a+1;else if(H>0)d=a-1;else{d=a;break}if(a=d,t[a]===n)return a/($-1);let c=t[a],B=t[a+1]-c,m=(n-c)/B;return(a+m)/($-1)}getTangent(e,l){let a=e-1e-4,$=e+1e-4;a<0&&(a=0),$>1&&($=1);let n=this.getPoint(a),r=this.getPoint($),d=l||(n.isVector2?new ce:new Z);return d.copy(r).sub(n).normalize(),d}getTangentAt(e,l){let t=this.getUtoTmapping(e);return this.getTangent(t,l)}computeFrenetFrames(e,l=!1){let t=new Z,a=[],$=[],n=[],r=new Z,d=new Il;for(let m=0;m<=e;m++){let f=m/e;a[m]=this.getTangentAt(f,new Z)}$[0]=new Z,n[0]=new Z;let H=Number.MAX_VALUE,c=Math.abs(a[0].x),s=Math.abs(a[0].y),B=Math.abs(a[0].z);c<=H&&(H=c,t.set(1,0,0)),s<=H&&(H=s,t.set(0,1,0)),B<=H&&t.set(0,0,1),r.crossVectors(a[0],t).normalize(),$[0].crossVectors(a[0],r),n[0].crossVectors(a[0],$[0]);for(let m=1;m<=e;m++){if($[m]=$[m-1].clone(),n[m]=n[m-1].clone(),r.crossVectors(a[m-1],a[m]),r.length()>Number.EPSILON){r.normalize();let f=Math.acos(we(a[m-1].dot(a[m]),-1,1));$[m].applyMatrix4(d.makeRotationAxis(r,f))}n[m].crossVectors(a[m],$[m])}if(l===!0){let m=Math.acos(we($[0].dot($[e]),-1,1));m/=e,a[0].dot(r.crossVectors($[0],$[e]))>0&&(m=-m);for(let f=1;f<=e;f++)$[f].applyMatrix4(d.makeRotationAxis(a[f],m*f)),n[f].crossVectors(a[f],$[f])}return{tangents:a,normals:$,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},pa=class extends lt{constructor(e=0,l=0,t=1,a=1,$=0,n=Math.PI*2,r=!1,d=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=l,this.xRadius=t,this.yRadius=a,this.aStartAngle=$,this.aEndAngle=n,this.aClockwise=r,this.aRotation=d}getPoint(e,l=new ce){let t=l,a=Math.PI*2,$=this.aEndAngle-this.aStartAngle,n=Math.abs($)<Number.EPSILON;for(;$<0;)$+=a;for(;$>a;)$-=a;$<Number.EPSILON&&(n?$=0:$=a),this.aClockwise===!0&&!n&&($===a?$=-a:$=$-a);let r=this.aStartAngle+e*$,d=this.aX+this.xRadius*Math.cos(r),H=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){let c=Math.cos(this.aRotation),s=Math.sin(this.aRotation),B=d-this.aX,m=H-this.aY;d=B*c-m*s+this.aX,H=B*s+m*c+this.aY}return t.set(d,H)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pn=class extends pa{constructor(e,l,t,a,$,n){super(e,l,t,t,a,$,n),this.isArcCurve=!0,this.type="ArcCurve"}};function Yd(){let i=0,e=0,l=0,t=0;function a($,n,r,d){i=$,e=r,l=-3*$+3*n-2*r-d,t=2*$-2*n+r+d}return{initCatmullRom:function($,n,r,d,H){a(n,r,H*(r-$),H*(d-n))},initNonuniformCatmullRom:function($,n,r,d,H,c,s){let B=(n-$)/H-(r-$)/(H+c)+(r-n)/c,m=(r-n)/c-(d-n)/(c+s)+(d-r)/s;B*=c,m*=c,a(n,r,B,m)},calc:function($){let n=$*$,r=n*$;return i+e*$+l*n+t*r}}}var an=new Z,cd=new Yd,sd=new Yd,md=new Yd,Dn=class extends lt{constructor(e=[],l=!1,t="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=l,this.curveType=t,this.tension=a}getPoint(e,l=new Z){let t=l,a=this.points,$=a.length,n=($-(this.closed?0:1))*e,r=Math.floor(n),d=n-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/$)+1)*$:d===0&&r===$-1&&(r=$-2,d=1);let H,c;this.closed||r>0?H=a[(r-1)%$]:(an.subVectors(a[0],a[1]).add(a[0]),H=an);let s=a[r%$],B=a[(r+1)%$];if(this.closed||r+2<$?c=a[(r+2)%$]:(an.subVectors(a[$-1],a[$-2]).add(a[$-1]),c=an),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,f=Math.pow(H.distanceToSquared(s),m),h=Math.pow(s.distanceToSquared(B),m),o=Math.pow(B.distanceToSquared(c),m);h<1e-4&&(h=1),f<1e-4&&(f=h),o<1e-4&&(o=h),cd.initNonuniformCatmullRom(H.x,s.x,B.x,c.x,f,h,o),sd.initNonuniformCatmullRom(H.y,s.y,B.y,c.y,f,h,o),md.initNonuniformCatmullRom(H.z,s.z,B.z,c.z,f,h,o)}else this.curveType==="catmullrom"&&(cd.initCatmullRom(H.x,s.x,B.x,c.x,this.tension),sd.initCatmullRom(H.y,s.y,B.y,c.y,this.tension),md.initCatmullRom(H.z,s.z,B.z,c.z,this.tension));return t.set(cd.calc(d),sd.calc(d),md.calc(d)),t}copy(e){super.copy(e),this.points=[];for(let l=0,t=e.points.length;l<t;l++){let a=e.points[l];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let l=0,t=this.points.length;l<t;l++){let a=this.points[l];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let l=0,t=e.points.length;l<t;l++){let a=e.points[l];this.points.push(new Z().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xH(i,e,l,t,a){let $=(t-e)*.5,n=(a-l)*.5,r=i*i,d=i*r;return(2*l-2*t+$+n)*d+(-3*l+3*t-2*$-n)*r+$*i+l}function bm(i,e){let l=1-i;return l*l*e}function Cm(i,e){return 2*(1-i)*i*e}function Tm(i,e){return i*i*e}function ka(i,e,l,t){return bm(i,e)+Cm(i,l)+Tm(i,t)}function ym(i,e){let l=1-i;return l*l*l*e}function qm(i,e){let l=1-i;return 3*l*l*i*e}function km(i,e){return 3*(1-i)*i*i*e}function Vm(i,e){return i*i*i*e}function Va(i,e,l,t,a){return ym(i,e)+qm(i,l)+km(i,t)+Vm(i,a)}var a$=class extends lt{constructor(e=new ce,l=new ce,t=new ce,a=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=l,this.v2=t,this.v3=a}getPoint(e,l=new ce){let t=l,a=this.v0,$=this.v1,n=this.v2,r=this.v3;return t.set(Va(e,a.x,$.x,n.x,r.x),Va(e,a.y,$.y,n.y,r.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},An=class extends lt{constructor(e=new Z,l=new Z,t=new Z,a=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=l,this.v2=t,this.v3=a}getPoint(e,l=new Z){let t=l,a=this.v0,$=this.v1,n=this.v2,r=this.v3;return t.set(Va(e,a.x,$.x,n.x,r.x),Va(e,a.y,$.y,n.y,r.y),Va(e,a.z,$.z,n.z,r.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$$=class extends lt{constructor(e=new ce,l=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=l}getPoint(e,l=new ce){let t=l;return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,l){return this.getPoint(e,l)}getTangent(e,l=new ce){return l.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,l){return this.getTangent(e,l)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rn=class extends lt{constructor(e=new Z,l=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=l}getPoint(e,l=new Z){let t=l;return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,l){return this.getPoint(e,l)}getTangent(e,l=new Z){return l.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,l){return this.getTangent(e,l)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},n$=class extends lt{constructor(e=new ce,l=new ce,t=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=l,this.v2=t}getPoint(e,l=new ce){let t=l,a=this.v0,$=this.v1,n=this.v2;return t.set(ka(e,a.x,$.x,n.x),ka(e,a.y,$.y,n.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nn=class extends lt{constructor(e=new Z,l=new Z,t=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=l,this.v2=t}getPoint(e,l=new Z){let t=l,a=this.v0,$=this.v1,n=this.v2;return t.set(ka(e,a.x,$.x,n.x),ka(e,a.y,$.y,n.y),ka(e,a.z,$.z,n.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},r$=class extends lt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,l=new ce){let t=l,a=this.points,$=(a.length-1)*e,n=Math.floor($),r=$-n,d=a[n===0?n:n-1],H=a[n],c=a[n>a.length-2?a.length-1:n+1],s=a[n>a.length-3?a.length-1:n+2];return t.set(xH(r,d.x,H.x,c.x,s.x),xH(r,d.y,H.y,c.y,s.y)),t}copy(e){super.copy(e),this.points=[];for(let l=0,t=e.points.length;l<t;l++){let a=e.points[l];this.points.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let l=0,t=this.points.length;l<t;l++){let a=this.points[l];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let l=0,t=e.points.length;l<t;l++){let a=e.points[l];this.points.push(new ce().fromArray(a))}return this}},ud=Object.freeze({__proto__:null,ArcCurve:pn,CatmullRomCurve3:Dn,CubicBezierCurve:a$,CubicBezierCurve3:An,EllipseCurve:pa,LineCurve:$$,LineCurve3:Rn,QuadraticBezierCurve:n$,QuadraticBezierCurve3:Nn,SplineCurve:r$}),Ln=class extends lt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),l=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(l)){let t=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ud[t](l,e))}return this}getPoint(e,l){let t=e*this.getLength(),a=this.getCurveLengths(),$=0;for(;$<a.length;){if(a[$]>=t){let n=a[$]-t,r=this.curves[$],d=r.getLength(),H=d===0?0:1-n/d;return r.getPointAt(H,l)}$++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],l=0;for(let t=0,a=this.curves.length;t<a;t++)l+=this.curves[t].getLength(),e.push(l);return this.cacheLengths=e,e}getSpacedPoints(e=40){let l=[];for(let t=0;t<=e;t++)l.push(this.getPoint(t/e));return this.autoClose&&l.push(l[0]),l}getPoints(e=12){let l=[],t;for(let a=0,$=this.curves;a<$.length;a++){let n=$[a],r=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,d=n.getPoints(r);for(let H=0;H<d.length;H++){let c=d[H];t&&t.equals(c)||(l.push(c),t=c)}}return this.autoClose&&l.length>1&&!l[l.length-1].equals(l[0])&&l.push(l[0]),l}copy(e){super.copy(e),this.curves=[];for(let l=0,t=e.curves.length;l<t;l++){let a=e.curves[l];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let l=0,t=this.curves.length;l<t;l++){let a=this.curves[l];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let l=0,t=e.curves.length;l<t;l++){let a=e.curves[l];this.curves.push(new ud[a.type]().fromJSON(a))}return this}},Ji=class extends Ln{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let l=1,t=e.length;l<t;l++)this.lineTo(e[l].x,e[l].y);return this}moveTo(e,l){return this.currentPoint.set(e,l),this}lineTo(e,l){let t=new $$(this.currentPoint.clone(),new ce(e,l));return this.curves.push(t),this.currentPoint.set(e,l),this}quadraticCurveTo(e,l,t,a){let $=new n$(this.currentPoint.clone(),new ce(e,l),new ce(t,a));return this.curves.push($),this.currentPoint.set(t,a),this}bezierCurveTo(e,l,t,a,$,n){let r=new a$(this.currentPoint.clone(),new ce(e,l),new ce(t,a),new ce($,n));return this.curves.push(r),this.currentPoint.set($,n),this}splineThru(e){let l=[this.currentPoint.clone()].concat(e),t=new r$(l);return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,l,t,a,$,n){let r=this.currentPoint.x,d=this.currentPoint.y;return this.absarc(e+r,l+d,t,a,$,n),this}absarc(e,l,t,a,$,n){return this.absellipse(e,l,t,t,a,$,n),this}ellipse(e,l,t,a,$,n,r,d){let H=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+H,l+c,t,a,$,n,r,d),this}absellipse(e,l,t,a,$,n,r,d){let H=new pa(e,l,t,a,$,n,r,d);if(this.curves.length>0){let s=H.getPoint(0);s.equals(this.currentPoint)||this.lineTo(s.x,s.y)}this.curves.push(H);let c=H.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Nt=class extends Ji{constructor(e){super(e),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let l=[];for(let t=0,a=this.holes.length;t<a;t++)l[t]=this.holes[t].getPoints(e);return l}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let l=0,t=e.holes.length;l<t;l++){let a=e.holes[l];this.holes.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let l=0,t=this.holes.length;l<t;l++){let a=this.holes[l];e.holes.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let l=0,t=e.holes.length;l<t;l++){let a=e.holes[l];this.holes.push(new Ji().fromJSON(a))}return this}};function Ym(i,e,l=2){let t=e&&e.length,a=t?e[0]*l:i.length,$=Vc(i,0,a,l,!0),n=[];if(!$||$.next===$.prev)return n;let r,d,H;if(t&&($=Gm(i,e,$,l)),i.length>80*l){r=1/0,d=1/0;let c=-1/0,s=-1/0;for(let B=l;B<a;B+=l){let m=i[B],f=i[B+1];m<r&&(r=m),f<d&&(d=f),m>c&&(c=m),f>s&&(s=f)}H=Math.max(c-r,s-d),H=H!==0?32767/H:0}return d$($,n,l,r,d,H,0),n}function Vc(i,e,l,t,a){let $;if(a===r6(i,e,l,t)>0)for(let n=e;n<l;n+=t)$=wH(n/t|0,i[n],i[n+1],$);else for(let n=l-t;n>=e;n-=t)$=wH(n/t|0,i[n],i[n+1],$);return $&&Da($,$.next)&&(c$($),$=$.next),$}function Si(i,e){if(!i)return i;e||(e=i);let l=i,t;do if(t=!1,!l.steiner&&(Da(l,l.next)||ul(l.prev,l,l.next)===0)){if(c$(l),l=e=l.prev,l===l.next)break;t=!0}else l=l.next;while(t||l!==e);return e}function d$(i,e,l,t,a,$,n){if(!i)return;!n&&$&&l6(i,t,a,$);let r=i;for(;i.prev!==i.next;){let d=i.prev,H=i.next;if($?wm(i,t,a,$):xm(i)){e.push(d.i,i.i,H.i),c$(i),i=H.next,r=H.next;continue}if(i=H,i===r){n?n===1?(i=_m(Si(i),e),d$(i,e,l,t,a,$,2)):n===2&&Um(i,e,l,t,a,$):d$(Si(i),e,l,t,a,$,1);break}}}function xm(i){let e=i.prev,l=i,t=i.next;if(ul(e,l,t)>=0)return!1;let a=e.x,$=l.x,n=t.x,r=e.y,d=l.y,H=t.y,c=Math.min(a,$,n),s=Math.min(r,d,H),B=Math.max(a,$,n),m=Math.max(r,d,H),f=t.next;for(;f!==e;){if(f.x>=c&&f.x<=B&&f.y>=s&&f.y<=m&&Ta(a,r,$,d,n,H,f.x,f.y)&&ul(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function wm(i,e,l,t){let a=i.prev,$=i,n=i.next;if(ul(a,$,n)>=0)return!1;let r=a.x,d=$.x,H=n.x,c=a.y,s=$.y,B=n.y,m=Math.min(r,d,H),f=Math.min(c,s,B),h=Math.max(r,d,H),o=Math.max(c,s,B),I=pd(m,f,e,l,t),N=pd(h,o,e,l,t),R=i.prevZ,u=i.nextZ;for(;R&&R.z>=I&&u&&u.z<=N;){if(R.x>=m&&R.x<=h&&R.y>=f&&R.y<=o&&R!==a&&R!==n&&Ta(r,c,d,s,H,B,R.x,R.y)&&ul(R.prev,R,R.next)>=0||(R=R.prevZ,u.x>=m&&u.x<=h&&u.y>=f&&u.y<=o&&u!==a&&u!==n&&Ta(r,c,d,s,H,B,u.x,u.y)&&ul(u.prev,u,u.next)>=0))return!1;u=u.nextZ}for(;R&&R.z>=I;){if(R.x>=m&&R.x<=h&&R.y>=f&&R.y<=o&&R!==a&&R!==n&&Ta(r,c,d,s,H,B,R.x,R.y)&&ul(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;u&&u.z<=N;){if(u.x>=m&&u.x<=h&&u.y>=f&&u.y<=o&&u!==a&&u!==n&&Ta(r,c,d,s,H,B,u.x,u.y)&&ul(u.prev,u,u.next)>=0)return!1;u=u.nextZ}return!0}function _m(i,e){let l=i;do{let t=l.prev,a=l.next.next;!Da(t,a)&&xc(t,l,l.next,a)&&H$(t,a)&&H$(a,t)&&(e.push(t.i,l.i,a.i),c$(l),c$(l.next),l=i=a),l=l.next}while(l!==i);return Si(l)}function Um(i,e,l,t,a,$){let n=i;do{let r=n.next.next;for(;r!==n.prev;){if(n.i!==r.i&&a6(n,r)){let d=wc(n,r);n=Si(n,n.next),d=Si(d,d.next),d$(n,e,l,t,a,$,0),d$(d,e,l,t,a,$,0);return}r=r.next}n=n.next}while(n!==i)}function Gm(i,e,l,t){let a=[];for(let $=0,n=e.length;$<n;$++){let r=e[$]*t,d=$<n-1?e[$+1]*t:i.length,H=Vc(i,r,d,t,!1);H===H.next&&(H.steiner=!0),a.push(i6(H))}a.sort(zm);for(let $=0;$<a.length;$++)l=Wm(a[$],l);return l}function zm(i,e){let l=i.x-e.x;if(l===0&&(l=i.y-e.y,l===0)){let t=(i.next.y-i.y)/(i.next.x-i.x),a=(e.next.y-e.y)/(e.next.x-e.x);l=t-a}return l}function Wm(i,e){let l=Om(i,e);if(!l)return e;let t=wc(l,i);return Si(t,t.next),Si(l,l.next)}function Om(i,e){let l=e,t=i.x,a=i.y,$=-1/0,n;if(Da(i,l))return l;do{if(Da(i,l.next))return l.next;if(a<=l.y&&a>=l.next.y&&l.next.y!==l.y){let s=l.x+(a-l.y)*(l.next.x-l.x)/(l.next.y-l.y);if(s<=t&&s>$&&($=s,n=l.x<l.next.x?l:l.next,s===t))return n}l=l.next}while(l!==e);if(!n)return null;let r=n,d=n.x,H=n.y,c=1/0;l=n;do{if(t>=l.x&&l.x>=d&&t!==l.x&&Yc(a<H?t:$,a,d,H,a<H?$:t,a,l.x,l.y)){let s=Math.abs(a-l.y)/(t-l.x);H$(l,i)&&(s<c||s===c&&(l.x>n.x||l.x===n.x&&e6(n,l)))&&(n=l,c=s)}l=l.next}while(l!==r);return n}function e6(i,e){return ul(i.prev,i,e.prev)<0&&ul(e.next,i,i.next)<0}function l6(i,e,l,t){let a=i;do a.z===0&&(a.z=pd(a.x,a.y,e,l,t)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==i);a.prevZ.nextZ=null,a.prevZ=null,t6(a)}function t6(i){let e,l=1;do{let t=i,a;i=null;let $=null;for(e=0;t;){e++;let n=t,r=0;for(let H=0;H<l&&(r++,n=n.nextZ,!!n);H++);let d=l;for(;r>0||d>0&&n;)r!==0&&(d===0||!n||t.z<=n.z)?(a=t,t=t.nextZ,r--):(a=n,n=n.nextZ,d--),$?$.nextZ=a:i=a,a.prevZ=$,$=a;t=n}$.nextZ=null,l*=2}while(e>1);return i}function pd(i,e,l,t,a){return i=(i-l)*a|0,e=(e-t)*a|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function i6(i){let e=i,l=i;do(e.x<l.x||e.x===l.x&&e.y<l.y)&&(l=e),e=e.next;while(e!==i);return l}function Yc(i,e,l,t,a,$,n,r){return(a-n)*(e-r)>=(i-n)*($-r)&&(i-n)*(t-r)>=(l-n)*(e-r)&&(l-n)*($-r)>=(a-n)*(t-r)}function Ta(i,e,l,t,a,$,n,r){return!(i===n&&e===r)&&Yc(i,e,l,t,a,$,n,r)}function a6(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!$6(i,e)&&(H$(i,e)&&H$(e,i)&&n6(i,e)&&(ul(i.prev,i,e.prev)||ul(i,e.prev,e))||Da(i,e)&&ul(i.prev,i,i.next)>0&&ul(e.prev,e,e.next)>0)}function ul(i,e,l){return(e.y-i.y)*(l.x-e.x)-(e.x-i.x)*(l.y-e.y)}function Da(i,e){return i.x===e.x&&i.y===e.y}function xc(i,e,l,t){let a=nn(ul(i,e,l)),$=nn(ul(i,e,t)),n=nn(ul(l,t,i)),r=nn(ul(l,t,e));return!!(a!==$&&n!==r||a===0&&$n(i,l,e)||$===0&&$n(i,t,e)||n===0&&$n(l,i,t)||r===0&&$n(l,e,t))}function $n(i,e,l){return e.x<=Math.max(i.x,l.x)&&e.x>=Math.min(i.x,l.x)&&e.y<=Math.max(i.y,l.y)&&e.y>=Math.min(i.y,l.y)}function nn(i){return i>0?1:i<0?-1:0}function $6(i,e){let l=i;do{if(l.i!==i.i&&l.next.i!==i.i&&l.i!==e.i&&l.next.i!==e.i&&xc(l,l.next,i,e))return!0;l=l.next}while(l!==i);return!1}function H$(i,e){return ul(i.prev,i,i.next)<0?ul(i,e,i.next)>=0&&ul(i,i.prev,e)>=0:ul(i,e,i.prev)<0||ul(i,i.next,e)<0}function n6(i,e){let l=i,t=!1,a=(i.x+e.x)/2,$=(i.y+e.y)/2;do l.y>$!=l.next.y>$&&l.next.y!==l.y&&a<(l.next.x-l.x)*($-l.y)/(l.next.y-l.y)+l.x&&(t=!t),l=l.next;while(l!==i);return t}function wc(i,e){let l=Dd(i.i,i.x,i.y),t=Dd(e.i,e.x,e.y),a=i.next,$=e.prev;return i.next=e,e.prev=i,l.next=a,a.prev=l,t.next=l,l.prev=t,$.next=t,t.prev=$,t}function wH(i,e,l,t){let a=Dd(i,e,l);return t?(a.next=t.next,a.prev=t,t.next.prev=a,t.next=a):(a.prev=a,a.next=a),a}function c$(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dd(i,e,l){return{i,x:e,y:l,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function r6(i,e,l,t){let a=0;for(let $=e,n=l-t;$<l;$+=t)a+=(i[n]-i[$])*(i[$+1]+i[n+1]),n=$;return a}var Ad=class{static triangulate(e,l,t=2){return Ym(e,l,t)}},At=class i{static area(e){let l=e.length,t=0;for(let a=l-1,$=0;$<l;a=$++)t+=e[a].x*e[$].y-e[$].x*e[a].y;return t*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,l){let t=[],a=[],$=[];_H(e),UH(t,e);let n=e.length;l.forEach(_H);for(let d=0;d<l.length;d++)a.push(n),n+=l[d].length,UH(t,l[d]);let r=Ad.triangulate(t,a);for(let d=0;d<r.length;d+=3)$.push(r.slice(d,d+3));return $}};function _H(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function UH(i,e){for(let l=0;l<e.length;l++)i.push(e[l].x),i.push(e[l].y)}var Zi=class i extends fl{constructor(e=new Nt([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),l={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:l},e=Array.isArray(e)?e:[e];let t=this,a=[],$=[];for(let r=0,d=e.length;r<d;r++){let H=e[r];n(H)}this.setAttribute("position",new We(a,3)),this.setAttribute("uv",new We($,2)),this.computeVertexNormals();function n(r){let d=[],H=l.curveSegments!==void 0?l.curveSegments:12,c=l.steps!==void 0?l.steps:1,s=l.depth!==void 0?l.depth:1,B=l.bevelEnabled!==void 0?l.bevelEnabled:!0,m=l.bevelThickness!==void 0?l.bevelThickness:.2,f=l.bevelSize!==void 0?l.bevelSize:m-.1,h=l.bevelOffset!==void 0?l.bevelOffset:0,o=l.bevelSegments!==void 0?l.bevelSegments:3,I=l.extrudePath,N=l.UVGenerator!==void 0?l.UVGenerator:d6,R,u=!1,v,E,M,S;I&&(R=I.getSpacedPoints(c),u=!0,B=!1,v=I.computeFrenetFrames(c,!1),E=new Z,M=new Z,S=new Z),B||(o=0,m=0,f=0,h=0);let D=r.extractPoints(H),p=D.shape,J=D.holes;if(!At.isClockWise(p)){p=p.reverse();for(let le=0,ee=J.length;le<ee;le++){let O=J[le];At.isClockWise(O)&&(J[le]=O.reverse())}}function C(le){let O=10000000000000001e-36,G=le[0];for(let oe=1;oe<=le.length;oe++){let de=oe%le.length,Be=le[de],Pe=Be.x-G.x,Xe=Be.y-G.y,L=Pe*Pe+Xe*Xe,F=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(G.x),Math.abs(G.y)),b=O*F*F;if(L<=b){le.splice(de,1),oe--;continue}G=Be}}C(p),J.forEach(C);let k=J.length,w=p;for(let le=0;le<k;le++){let ee=J[le];p=p.concat(ee)}function x(le,ee,O){return ee||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(ee,O)}let ne=p.length;function Y(le,ee,O){let G,oe,de,Be=le.x-ee.x,Pe=le.y-ee.y,Xe=O.x-le.x,L=O.y-le.y,F=Be*Be+Pe*Pe,b=Be*L-Pe*Xe;if(Math.abs(b)>Number.EPSILON){let T=Math.sqrt(F),ie=Math.sqrt(Xe*Xe+L*L),_=ee.x-Pe/T,j=ee.y+Be/T,V=O.x-L/ie,$e=O.y+Xe/ie,fe=((V-_)*L-($e-j)*Xe)/(Be*L-Pe*Xe);G=_+Be*fe-le.x,oe=j+Pe*fe-le.y;let U=G*G+oe*oe;if(U<=2)return new ce(G,oe);de=Math.sqrt(U/2)}else{let T=!1;Be>Number.EPSILON?Xe>Number.EPSILON&&(T=!0):Be<-Number.EPSILON?Xe<-Number.EPSILON&&(T=!0):Math.sign(Pe)===Math.sign(L)&&(T=!0),T?(G=-Pe,oe=Be,de=Math.sqrt(F)):(G=Be,oe=Pe,de=Math.sqrt(F/2))}return new ce(G/de,oe/de)}let se=[];for(let le=0,ee=w.length,O=ee-1,G=le+1;le<ee;le++,O++,G++)O===ee&&(O=0),G===ee&&(G=0),se[le]=Y(w[le],w[O],w[G]);let me=[],he,Se=se.concat();for(let le=0,ee=k;le<ee;le++){let O=J[le];he=[];for(let G=0,oe=O.length,de=oe-1,Be=G+1;G<oe;G++,de++,Be++)de===oe&&(de=0),Be===oe&&(Be=0),he[G]=Y(O[G],O[de],O[Be]);me.push(he),Se=Se.concat(he)}let ye;if(o===0)ye=At.triangulateShape(w,J);else{let le=[],ee=[];for(let O=0;O<o;O++){let G=O/o,oe=m*Math.cos(G*Math.PI/2),de=f*Math.sin(G*Math.PI/2)+h;for(let Be=0,Pe=w.length;Be<Pe;Be++){let Xe=x(w[Be],se[Be],de);Je(Xe.x,Xe.y,-oe),G===0&&le.push(Xe)}for(let Be=0,Pe=k;Be<Pe;Be++){let Xe=J[Be];he=me[Be];let L=[];for(let F=0,b=Xe.length;F<b;F++){let T=x(Xe[F],he[F],de);Je(T.x,T.y,-oe),G===0&&L.push(T)}G===0&&ee.push(L)}}ye=At.triangulateShape(le,ee)}let Ke=ye.length,ke=f+h;for(let le=0;le<ne;le++){let ee=B?x(p[le],Se[le],ke):p[le];u?(M.copy(v.normals[0]).multiplyScalar(ee.x),E.copy(v.binormals[0]).multiplyScalar(ee.y),S.copy(R[0]).add(M).add(E),Je(S.x,S.y,S.z)):Je(ee.x,ee.y,0)}for(let le=1;le<=c;le++)for(let ee=0;ee<ne;ee++){let O=B?x(p[ee],Se[ee],ke):p[ee];u?(M.copy(v.normals[le]).multiplyScalar(O.x),E.copy(v.binormals[le]).multiplyScalar(O.y),S.copy(R[le]).add(M).add(E),Je(S.x,S.y,S.z)):Je(O.x,O.y,s/c*le)}for(let le=o-1;le>=0;le--){let ee=le/o,O=m*Math.cos(ee*Math.PI/2),G=f*Math.sin(ee*Math.PI/2)+h;for(let oe=0,de=w.length;oe<de;oe++){let Be=x(w[oe],se[oe],G);Je(Be.x,Be.y,s+O)}for(let oe=0,de=J.length;oe<de;oe++){let Be=J[oe];he=me[oe];for(let Pe=0,Xe=Be.length;Pe<Xe;Pe++){let L=x(Be[Pe],he[Pe],G);u?Je(L.x,L.y+R[c-1].y,R[c-1].x+O):Je(L.x,L.y,s+O)}}}z(),te();function z(){let le=a.length/3;if(B){let ee=0,O=ne*ee;for(let G=0;G<Ke;G++){let oe=ye[G];Le(oe[2]+O,oe[1]+O,oe[0]+O)}ee=c+o*2,O=ne*ee;for(let G=0;G<Ke;G++){let oe=ye[G];Le(oe[0]+O,oe[1]+O,oe[2]+O)}}else{for(let ee=0;ee<Ke;ee++){let O=ye[ee];Le(O[2],O[1],O[0])}for(let ee=0;ee<Ke;ee++){let O=ye[ee];Le(O[0]+ne*c,O[1]+ne*c,O[2]+ne*c)}}t.addGroup(le,a.length/3-le,0)}function te(){let le=a.length/3,ee=0;Ae(w,ee),ee+=w.length;for(let O=0,G=J.length;O<G;O++){let oe=J[O];Ae(oe,ee),ee+=oe.length}t.addGroup(le,a.length/3-le,1)}function Ae(le,ee){let O=le.length;for(;--O>=0;){let G=O,oe=O-1;oe<0&&(oe=le.length-1);for(let de=0,Be=c+o*2;de<Be;de++){let Pe=ne*de,Xe=ne*(de+1),L=ee+G+Pe,F=ee+oe+Pe,b=ee+oe+Xe,T=ee+G+Xe;je(L,F,b,T)}}}function Je(le,ee,O){d.push(le),d.push(ee),d.push(O)}function Le(le,ee,O){Ue(le),Ue(ee),Ue(O);let G=a.length/3,oe=N.generateTopUV(t,a,G-3,G-2,G-1);K(oe[0]),K(oe[1]),K(oe[2])}function je(le,ee,O,G){Ue(le),Ue(ee),Ue(G),Ue(ee),Ue(O),Ue(G);let oe=a.length/3,de=N.generateSideWallUV(t,a,oe-6,oe-3,oe-2,oe-1);K(de[0]),K(de[1]),K(de[3]),K(de[1]),K(de[2]),K(de[3])}function Ue(le){a.push(d[le*3+0]),a.push(d[le*3+1]),a.push(d[le*3+2])}function K(le){$.push(le.x),$.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),l=this.parameters.shapes,t=this.parameters.options;return H6(l,t,e)}static fromJSON(e,l){let t=[];for(let $=0,n=e.shapes.length;$<n;$++){let r=l[e.shapes[$]];t.push(r)}let a=e.options.extrudePath;return a!==void 0&&(e.options.extrudePath=new ud[a.type]().fromJSON(a)),new i(t,e.options)}},d6={generateTopUV:function(i,e,l,t,a){let $=e[l*3],n=e[l*3+1],r=e[t*3],d=e[t*3+1],H=e[a*3],c=e[a*3+1];return[new ce($,n),new ce(r,d),new ce(H,c)]},generateSideWallUV:function(i,e,l,t,a,$){let n=e[l*3],r=e[l*3+1],d=e[l*3+2],H=e[t*3],c=e[t*3+1],s=e[t*3+2],B=e[a*3],m=e[a*3+1],f=e[a*3+2],h=e[$*3],o=e[$*3+1],I=e[$*3+2];return Math.abs(r-c)<Math.abs(n-H)?[new ce(n,1-d),new ce(H,1-s),new ce(B,1-f),new ce(h,1-I)]:[new ce(r,1-d),new ce(c,1-s),new ce(m,1-f),new ce(o,1-I)]}};function H6(i,e,l){if(l.shapes=[],Array.isArray(i))for(let t=0,a=i.length;t<a;t++){let $=i[t];l.shapes.push($.uuid)}else l.shapes.push(i.uuid);return l.options=Object.assign({},e),e.extrudePath!==void 0&&(l.options.extrudePath=e.extrudePath.toJSON()),l}var s$=class i extends t${constructor(e=1,l=0){let t=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(t,a,e,l),this.type="OctahedronGeometry",this.parameters={radius:e,detail:l}}static fromJSON(e){return new i(e.radius,e.detail)}},tt=class i extends fl{constructor(e=1,l=1,t=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:l,widthSegments:t,heightSegments:a};let $=e/2,n=l/2,r=Math.floor(t),d=Math.floor(a),H=r+1,c=d+1,s=e/r,B=l/d,m=[],f=[],h=[],o=[];for(let I=0;I<c;I++){let N=I*B-n;for(let R=0;R<H;R++){let u=R*s-$;f.push(u,-N,0),h.push(0,0,1),o.push(R/r),o.push(1-I/d)}}for(let I=0;I<d;I++)for(let N=0;N<r;N++){let R=N+H*I,u=N+H*(I+1),v=N+1+H*(I+1),E=N+1+H*I;m.push(R,u,E),m.push(u,v,E)}this.setIndex(m),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var m$=class i extends fl{constructor(e=new Nt([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),l=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:l};let t=[],a=[],$=[],n=[],r=0,d=0;if(Array.isArray(e)===!1)H(e);else for(let c=0;c<e.length;c++)H(e[c]),this.addGroup(r,d,c),r+=d,d=0;this.setIndex(t),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We($,3)),this.setAttribute("uv",new We(n,2));function H(c){let s=a.length/3,B=c.extractPoints(l),m=B.shape,f=B.holes;At.isClockWise(m)===!1&&(m=m.reverse());for(let o=0,I=f.length;o<I;o++){let N=f[o];At.isClockWise(N)===!0&&(f[o]=N.reverse())}let h=At.triangulateShape(m,f);for(let o=0,I=f.length;o<I;o++){let N=f[o];m=m.concat(N)}for(let o=0,I=m.length;o<I;o++){let N=m[o];a.push(N.x,N.y,0),$.push(0,0,1),n.push(N.x,N.y)}for(let o=0,I=h.length;o<I;o++){let N=h[o],R=N[0]+s,u=N[1]+s,v=N[2]+s;t.push(R,u,v),d+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),l=this.parameters.shapes;return c6(l,e)}static fromJSON(e,l){let t=[];for(let a=0,$=e.shapes.length;a<$;a++){let n=l[e.shapes[a]];t.push(n)}return new i(t,e.curveSegments)}};function c6(i,e){if(e.shapes=[],Array.isArray(i))for(let l=0,t=i.length;l<t;l++){let a=i[l];e.shapes.push(a.uuid)}else e.shapes.push(i.uuid);return e}var B$=class i extends fl{constructor(e=1,l=.4,t=12,a=48,$=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:l,radialSegments:t,tubularSegments:a,arc:$},t=Math.floor(t),a=Math.floor(a);let n=[],r=[],d=[],H=[],c=new Z,s=new Z,B=new Z;for(let m=0;m<=t;m++)for(let f=0;f<=a;f++){let h=f/a*$,o=m/t*Math.PI*2;s.x=(e+l*Math.cos(o))*Math.cos(h),s.y=(e+l*Math.cos(o))*Math.sin(h),s.z=l*Math.sin(o),r.push(s.x,s.y,s.z),c.x=e*Math.cos(h),c.y=e*Math.sin(h),B.subVectors(s,c).normalize(),d.push(B.x,B.y,B.z),H.push(f/a),H.push(m/t)}for(let m=1;m<=t;m++)for(let f=1;f<=a;f++){let h=(a+1)*m+f-1,o=(a+1)*(m-1)+f-1,I=(a+1)*(m-1)+f,N=(a+1)*m+f;n.push(h,o,N),n.push(o,I,N)}this.setIndex(n),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(H,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Aa=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vn=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rn(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function s6(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var gi=class{constructor(e,l,t,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new l.constructor(t),this.sampleValues=l,this.valueSize=t,this.settings=null,this.DefaultSettings_={}}evaluate(e){let l=this.parameterPositions,t=this._cachedIndex,a=l[t],$=l[t-1];t:{e:{let n;l:{i:if(!(e<a)){for(let r=t+2;;){if(a===void 0){if(e<$)break i;return t=l.length,this._cachedIndex=t,this.copySampleValue_(t-1)}if(t===r)break;if($=a,a=l[++t],e<a)break e}n=l.length;break l}if(!(e>=$)){let r=l[1];e<r&&(t=2,$=r);for(let d=t-2;;){if($===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(t===d)break;if(a=$,$=l[--t-1],e>=$)break e}n=t,t=0;break l}break t}for(;t<n;){let r=t+n>>>1;e<l[r]?n=r:t=r+1}if(a=l[t],$=l[t-1],$===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return t=l.length,this._cachedIndex=t,this.copySampleValue_(t-1)}this._cachedIndex=t,this.intervalChanged_(t,$,a)}return this.interpolate_(t,$,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let l=this.resultBuffer,t=this.sampleValues,a=this.valueSize,$=e*a;for(let n=0;n!==a;++n)l[n]=t[$+n];return l}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},En=class extends gi{constructor(e,l,t,a){super(e,l,t,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bd,endingEnd:Bd}}intervalChanged_(e,l,t){let a=this.parameterPositions,$=e-2,n=e+1,r=a[$],d=a[n];if(r===void 0)switch(this.getSettings_().endingStart){case Id:$=e,r=2*l-t;break;case od:$=a.length-2,r=l+a[$]-a[$+1];break;default:$=e,r=t}if(d===void 0)switch(this.getSettings_().endingEnd){case Id:n=e,d=2*t-l;break;case od:n=1,d=t+a[1]-a[0];break;default:n=e-1,d=l}let H=(t-l)*.5,c=this.valueSize;this._weightPrev=H/(l-r),this._weightNext=H/(d-t),this._offsetPrev=$*c,this._offsetNext=n*c}interpolate_(e,l,t,a){let $=this.resultBuffer,n=this.sampleValues,r=this.valueSize,d=e*r,H=d-r,c=this._offsetPrev,s=this._offsetNext,B=this._weightPrev,m=this._weightNext,f=(t-l)/(a-l),h=f*f,o=h*f,I=-B*o+2*B*h-B*f,N=(1+B)*o+(-1.5-2*B)*h+(-.5+B)*f+1,R=(-1-m)*o+(1.5+m)*h+.5*f,u=m*o-m*h;for(let v=0;v!==r;++v)$[v]=I*n[c+v]+N*n[H+v]+R*n[d+v]+u*n[s+v];return $}},Kn=class extends gi{constructor(e,l,t,a){super(e,l,t,a)}interpolate_(e,l,t,a){let $=this.resultBuffer,n=this.sampleValues,r=this.valueSize,d=e*r,H=d-r,c=(t-l)/(a-l),s=1-c;for(let B=0;B!==r;++B)$[B]=n[H+B]*s+n[d+B]*c;return $}},Mn=class extends gi{constructor(e,l,t,a){super(e,l,t,a)}interpolate_(e){return this.copySampleValue_(e-1)}},it=class{constructor(e,l,t,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(l===void 0||l.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rn(l,this.TimeBufferType),this.values=rn(t,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let l=e.constructor,t;if(l.toJSON!==this.toJSON)t=l.toJSON(e);else{t={name:e.name,times:rn(e.times,Array),values:rn(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(t.interpolation=a)}return t.type=e.ValueTypeName,t}InterpolantFactoryMethodDiscrete(e){return new Mn(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kn(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new En(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let l;switch(e){case Ya:l=this.InterpolantFactoryMethodDiscrete;break;case Bn:l=this.InterpolantFactoryMethodLinear;break;case dn:l=this.InterpolantFactoryMethodSmooth;break}if(l===void 0){let t="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(t);return console.warn("THREE.KeyframeTrack:",t),this}return this.createInterpolant=l,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ya;case this.InterpolantFactoryMethodLinear:return Bn;case this.InterpolantFactoryMethodSmooth:return dn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let l=this.times;for(let t=0,a=l.length;t!==a;++t)l[t]+=e}return this}scale(e){if(e!==1){let l=this.times;for(let t=0,a=l.length;t!==a;++t)l[t]*=e}return this}trim(e,l){let t=this.times,a=t.length,$=0,n=a-1;for(;$!==a&&t[$]<e;)++$;for(;n!==-1&&t[n]>l;)--n;if(++n,$!==0||n!==a){$>=n&&(n=Math.max(n,1),$=n-1);let r=this.getValueSize();this.times=t.slice($,n),this.values=this.values.slice($*r,n*r)}return this}validate(){let e=!0,l=this.getValueSize();l-Math.floor(l)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let t=this.times,a=this.values,$=t.length;$===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let r=0;r!==$;r++){let d=t[r];if(typeof d=="number"&&isNaN(d)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,d),e=!1;break}if(n!==null&&n>d){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,d,n),e=!1;break}n=d}if(a!==void 0&&s6(a))for(let r=0,d=a.length;r!==d;++r){let H=a[r];if(isNaN(H)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,H),e=!1;break}}return e}optimize(){let e=this.times.slice(),l=this.values.slice(),t=this.getValueSize(),a=this.getInterpolation()===dn,$=e.length-1,n=1;for(let r=1;r<$;++r){let d=!1,H=e[r],c=e[r+1];if(H!==c&&(r!==1||H!==e[0]))if(a)d=!0;else{let s=r*t,B=s-t,m=s+t;for(let f=0;f!==t;++f){let h=l[s+f];if(h!==l[B+f]||h!==l[m+f]){d=!0;break}}}if(d){if(r!==n){e[n]=e[r];let s=r*t,B=n*t;for(let m=0;m!==t;++m)l[B+m]=l[s+m]}++n}}if($>0){e[n]=e[$];for(let r=$*t,d=n*t,H=0;H!==t;++H)l[d+H]=l[r+H];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=l.slice(0,n*t)):(this.times=e,this.values=l),this}clone(){let e=this.times.slice(),l=this.values.slice(),t=this.constructor,a=new t(this.name,e,l);return a.createInterpolant=this.createInterpolant,a}};it.prototype.ValueTypeName="";it.prototype.TimeBufferType=Float32Array;it.prototype.ValueBufferType=Float32Array;it.prototype.DefaultInterpolation=Bn;var ai=class extends it{constructor(e,l,t){super(e,l,t)}};ai.prototype.ValueTypeName="bool";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=Ya;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Jn=class extends it{constructor(e,l,t,a){super(e,l,t,a)}};Jn.prototype.ValueTypeName="color";var Sn=class extends it{constructor(e,l,t,a){super(e,l,t,a)}};Sn.prototype.ValueTypeName="number";var Zn=class extends gi{constructor(e,l,t,a){super(e,l,t,a)}interpolate_(e,l,t,a){let $=this.resultBuffer,n=this.sampleValues,r=this.valueSize,d=(t-l)/(a-l),H=e*r;for(let c=H+r;H!==c;H+=4)yl.slerpFlat($,0,n,H-r,n,H,d);return $}},I$=class extends it{constructor(e,l,t,a){super(e,l,t,a)}InterpolantFactoryMethodLinear(e){return new Zn(this.times,this.values,this.getValueSize(),e)}};I$.prototype.ValueTypeName="quaternion";I$.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends it{constructor(e,l,t){super(e,l,t)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Ya;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var gn=class extends it{constructor(e,l,t,a){super(e,l,t,a)}};gn.prototype.ValueTypeName="vector";var Hn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Xn=class{constructor(e,l,t){let a=this,$=!1,n=0,r=0,d,H=[];this.onStart=void 0,this.onLoad=e,this.onProgress=l,this.onError=t,this.abortController=new AbortController,this.itemStart=function(c){r++,$===!1&&a.onStart!==void 0&&a.onStart(c,n,r),$=!0},this.itemEnd=function(c){n++,a.onProgress!==void 0&&a.onProgress(c,n,r),n===r&&($=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(c){a.onError!==void 0&&a.onError(c)},this.resolveURL=function(c){return d?d(c):c},this.setURLModifier=function(c){return d=c,this},this.addHandler=function(c,s){return H.push(c,s),this},this.removeHandler=function(c){let s=H.indexOf(c);return s!==-1&&H.splice(s,2),this},this.getHandler=function(c){for(let s=0,B=H.length;s<B;s+=2){let m=H[s],f=H[s+1];if(m.global&&(m.lastIndex=0),m.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},_c=new Xn,Ra=class{constructor(e){this.manager=e!==void 0?e:_c,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,l){let t=this;return new Promise(function(a,$){t.load(e,a,l,$)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ra.DEFAULT_MATERIAL_NAME="__DEFAULT";var da=new WeakMap,jn=class extends Ra{constructor(e){super(e)}load(e,l,t,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let $=this,n=Hn.get(`image:${e}`);if(n!==void 0){if(n.complete===!0)$.manager.itemStart(e),setTimeout(function(){l&&l(n),$.manager.itemEnd(e)},0);else{let s=da.get(n);s===void 0&&(s=[],da.set(n,s)),s.push({onLoad:l,onError:a})}return n}let r=Ia("img");function d(){c(),l&&l(this);let s=da.get(this)||[];for(let B=0;B<s.length;B++){let m=s[B];m.onLoad&&m.onLoad(this)}da.delete(this),$.manager.itemEnd(e)}function H(s){c(),a&&a(s),Hn.remove(`image:${e}`);let B=da.get(this)||[];for(let m=0;m<B.length;m++){let f=B[m];f.onError&&f.onError(s)}da.delete(this),$.manager.itemError(e),$.manager.itemEnd(e)}function c(){r.removeEventListener("load",d,!1),r.removeEventListener("error",H,!1)}return r.addEventListener("load",d,!1),r.addEventListener("error",H,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),Hn.add(`image:${e}`,r),$.manager.itemStart(e),r.src=e,r}};var o$=class extends Ra{constructor(e){super(e)}load(e,l,t,a){let $=new ql,n=new jn(this.manager);return n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(e,function(r){$.image=r,$.needsUpdate=!0,l!==void 0&&l($)},t,a),$}};var ni=class extends za{constructor(e=-1,l=1,t=1,a=-1,$=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=l,this.top=t,this.bottom=a,this.near=$,this.far=n,this.updateProjectionMatrix()}copy(e,l){return super.copy(e,l),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,l,t,a,$,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=l,this.view.offsetX=t,this.view.offsetY=a,this.view.width=$,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),l=(this.top-this.bottom)/(2*this.zoom),t=(this.right+this.left)/2,a=(this.top+this.bottom)/2,$=t-e,n=t+e,r=a+l,d=a-l;if(this.view!==null&&this.view.enabled){let H=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;$+=H*this.view.offsetX,n=$+H*this.view.width,r-=c*this.view.offsetY,d=r-c*this.view.height}this.projectionMatrix.makeOrthographic($,n,r,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let l=super.toJSON(e);return l.object.zoom=this.zoom,l.object.left=this.left,l.object.right=this.right,l.object.top=this.top,l.object.bottom=this.bottom,l.object.near=this.near,l.object.far=this.far,this.view!==null&&(l.object.view=Object.assign({},this.view)),l}};var Pn=class extends Xl{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var xd="\\[\\]\\.:\\/",m6=new RegExp("["+xd+"]","g"),wd="[^"+xd+"]",B6="[^"+xd.replace("\\.","")+"]",I6=/((?:WC+[\/:])*)/.source.replace("WC",wd),o6=/(WCOD+)?/.source.replace("WCOD",B6),f6=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wd),h6=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wd),F6=new RegExp("^"+I6+o6+f6+h6+"$"),u6=["material","materials","bones","map"],Rd=class{constructor(e,l,t){let a=t||Bl.parseTrackName(l);this._targetGroup=e,this._bindings=e.subscribe_(l,a)}getValue(e,l){this.bind();let t=this._targetGroup.nCachedObjects_,a=this._bindings[t];a!==void 0&&a.getValue(e,l)}setValue(e,l){let t=this._bindings;for(let a=this._targetGroup.nCachedObjects_,$=t.length;a!==$;++a)t[a].setValue(e,l)}bind(){let e=this._bindings;for(let l=this._targetGroup.nCachedObjects_,t=e.length;l!==t;++l)e[l].bind()}unbind(){let e=this._bindings;for(let l=this._targetGroup.nCachedObjects_,t=e.length;l!==t;++l)e[l].unbind()}},Bl=class i{constructor(e,l,t){this.path=l,this.parsedPath=t||i.parseTrackName(l),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,l,t){return e&&e.isAnimationObjectGroup?new i.Composite(e,l,t):new i(e,l,t)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(m6,"")}static parseTrackName(e){let l=F6.exec(e);if(l===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let t={nodeName:l[2],objectName:l[3],objectIndex:l[4],propertyName:l[5],propertyIndex:l[6]},a=t.nodeName&&t.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let $=t.nodeName.substring(a+1);u6.indexOf($)!==-1&&(t.nodeName=t.nodeName.substring(0,a),t.objectName=$)}if(t.propertyName===null||t.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return t}static findNode(e,l){if(l===void 0||l===""||l==="."||l===-1||l===e.name||l===e.uuid)return e;if(e.skeleton){let t=e.skeleton.getBoneByName(l);if(t!==void 0)return t}if(e.children){let t=function($){for(let n=0;n<$.length;n++){let r=$[n];if(r.name===l||r.uuid===l)return r;let d=t(r.children);if(d)return d}return null},a=t(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,l){e[l]=this.targetObject[this.propertyName]}_getValue_array(e,l){let t=this.resolvedProperty;for(let a=0,$=t.length;a!==$;++a)e[l++]=t[a]}_getValue_arrayElement(e,l){e[l]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,l){this.resolvedProperty.toArray(e,l)}_setValue_direct(e,l){this.targetObject[this.propertyName]=e[l]}_setValue_direct_setNeedsUpdate(e,l){this.targetObject[this.propertyName]=e[l],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,l){this.targetObject[this.propertyName]=e[l],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,l){let t=this.resolvedProperty;for(let a=0,$=t.length;a!==$;++a)t[a]=e[l++]}_setValue_array_setNeedsUpdate(e,l){let t=this.resolvedProperty;for(let a=0,$=t.length;a!==$;++a)t[a]=e[l++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,l){let t=this.resolvedProperty;for(let a=0,$=t.length;a!==$;++a)t[a]=e[l++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,l){this.resolvedProperty[this.propertyIndex]=e[l]}_setValue_arrayElement_setNeedsUpdate(e,l){this.resolvedProperty[this.propertyIndex]=e[l],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,l){this.resolvedProperty[this.propertyIndex]=e[l],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,l){this.resolvedProperty.fromArray(e,l)}_setValue_fromArray_setNeedsUpdate(e,l){this.resolvedProperty.fromArray(e,l),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,l){this.resolvedProperty.fromArray(e,l),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,l){this.bind(),this.getValue(e,l)}_setValue_unbound(e,l){this.bind(),this.setValue(e,l)}bind(){let e=this.node,l=this.parsedPath,t=l.objectName,a=l.propertyName,$=l.propertyIndex;if(e||(e=i.findNode(this.rootNode,l.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(t){let H=l.objectIndex;switch(t){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===H){H=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[t]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[t]}if(H!==void 0){if(e[H]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[H]}}let n=e[a];if(n===void 0){let H=l.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+H+"."+a+" but it wasn't found.",e);return}let r=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?r=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if($!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[$]!==void 0&&($=e.morphTargetDictionary[$])}d=this.BindingType.ArrayElement,this.resolvedProperty=n,this.propertyIndex=$}else n.fromArray!==void 0&&n.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=n):Array.isArray(n)?(d=this.BindingType.EntireArray,this.resolvedProperty=n):this.propertyName=a;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bl.Composite=Rd;Bl.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bl.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bl.prototype.GetterByBindingType=[Bl.prototype._getValue_direct,Bl.prototype._getValue_array,Bl.prototype._getValue_arrayElement,Bl.prototype._getValue_toArray];Bl.prototype.SetterByBindingTypeAndVersioning=[[Bl.prototype._setValue_direct,Bl.prototype._setValue_direct_setNeedsUpdate,Bl.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bl.prototype._setValue_array,Bl.prototype._setValue_array_setNeedsUpdate,Bl.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bl.prototype._setValue_arrayElement,Bl.prototype._setValue_arrayElement_setNeedsUpdate,Bl.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bl.prototype._setValue_fromArray,Bl.prototype._setValue_fromArray_setNeedsUpdate,Bl.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ef=new Float32Array(1);var GH=new Il,f$=class{constructor(e,l,t=0,a=1/0){this.ray=new ei(e,l),this.near=t,this.far=a,this.camera=null,this.layers=new ha,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,l){this.ray.set(e,l)}setFromCamera(e,l){l.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(l.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(l).sub(this.ray.origin).normalize(),this.camera=l):l.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(l.near+l.far)/(l.near-l.far)).unproject(l),this.ray.direction.set(0,0,-1).transformDirection(l.matrixWorld),this.camera=l):console.error("THREE.Raycaster: Unsupported camera type: "+l.type)}setFromXRController(e){return GH.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(GH),this}intersectObject(e,l=!0,t=[]){return Nd(e,this,t,l),t.sort(zH),t}intersectObjects(e,l=!0,t=[]){for(let a=0,$=e.length;a<$;a++)Nd(e[a],this,t,l);return t.sort(zH),t}};function zH(i,e){return i.distance-e.distance}function Nd(i,e,l,t){let a=!0;if(i.layers.test(e.layers)&&i.raycast(e,l)===!1&&(a=!1),a===!0&&t===!0){let $=i.children;for(let n=0,r=$.length;n<r;n++)Nd($[n],e,l,!0)}}var ri=class{constructor(e=1,l=0,t=0){this.radius=e,this.phi=l,this.theta=t}set(e,l,t){return this.radius=e,this.phi=l,this.theta=t,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=we(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,l,t){return this.radius=Math.sqrt(e*e+l*l+t*t),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,t),this.phi=Math.acos(we(l/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var h$=class extends Rt{constructor(e,l=null){super(),this.object=e,this.domElement=l,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function _d(i,e,l,t){let a=p6(t);switch(l){case jd:return i*e;case Qd:return i*e/a.components*a.byteLength;case Gn:return i*e/a.components*a.byteLength;case bd:return i*e*2/a.components*a.byteLength;case zn:return i*e*2/a.components*a.byteLength;case Pd:return i*e*3/a.components*a.byteLength;case st:return i*e*4/a.components*a.byteLength;case Wn:return i*e*4/a.components*a.byteLength;case D$:case A$:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case R$:case N$:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case er:case tr:return Math.max(i,16)*Math.max(e,8)/4;case On:case lr:return Math.max(i,8)*Math.max(e,8)/2;case ir:case ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rr:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case dr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Hr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case cr:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sr:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mr:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Br:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ir:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case or:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fr:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hr:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fr:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ur:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pr:case Dr:case Ar:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Rr:case Nr:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Lr:case vr:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${l} format.`)}function p6(i){switch(i){case vt:case Sd:return{byteLength:1,components:1};case Na:case Zd:case La:return{byteLength:2,components:1};case _n:case Un:return{byteLength:2,components:4};case si:case wn:case Et:return{byteLength:4,components:1};case gd:case Xd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fs(){let i=null,e=!1,l=null,t=null;function a($,n){l($,n),t=i.requestAnimationFrame(a)}return{start:function(){e!==!0&&l!==null&&(t=i.requestAnimationFrame(a),e=!0)},stop:function(){i.cancelAnimationFrame(t),e=!1},setAnimationLoop:function($){l=$},setContext:function($){i=$}}}function A6(i){let e=new WeakMap;function l(r,d){let H=r.array,c=r.usage,s=H.byteLength,B=i.createBuffer();i.bindBuffer(d,B),i.bufferData(d,H,c),r.onUploadCallback();let m;if(H instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&H instanceof Float16Array)m=i.HALF_FLOAT;else if(H instanceof Uint16Array)r.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(H instanceof Int16Array)m=i.SHORT;else if(H instanceof Uint32Array)m=i.UNSIGNED_INT;else if(H instanceof Int32Array)m=i.INT;else if(H instanceof Int8Array)m=i.BYTE;else if(H instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(H instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+H);return{buffer:B,type:m,bytesPerElement:H.BYTES_PER_ELEMENT,version:r.version,size:s}}function t(r,d,H){let c=d.array,s=d.updateRanges;if(i.bindBuffer(H,r),s.length===0)i.bufferSubData(H,0,c);else{s.sort((m,f)=>m.start-f.start);let B=0;for(let m=1;m<s.length;m++){let f=s[B],h=s[m];h.start<=f.start+f.count+1?f.count=Math.max(f.count,h.start+h.count-f.start):(++B,s[B]=h)}s.length=B+1;for(let m=0,f=s.length;m<f;m++){let h=s[m];i.bufferSubData(H,h.start*c.BYTES_PER_ELEMENT,c,h.start,h.count)}d.clearUpdateRanges()}d.onUploadCallback()}function a(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function $(r){r.isInterleavedBufferAttribute&&(r=r.data);let d=e.get(r);d&&(i.deleteBuffer(d.buffer),e.delete(r))}function n(r,d){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let c=e.get(r);(!c||c.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let H=e.get(r);if(H===void 0)e.set(r,l(r,d));else if(H.version<r.version){if(H.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");t(H.buffer,r,d),H.version=r.version}}return{get:a,remove:$,update:n}}var R6=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N6=`#ifdef USE_ALPHAHASH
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
#endif`,L6=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v6=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E6=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K6=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M6=`#ifdef USE_AOMAP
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
#endif`,J6=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S6=`#ifdef USE_BATCHING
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
#endif`,Z6=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g6=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X6=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j6=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P6=`#ifdef USE_IRIDESCENCE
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
#endif`,Q6=`#ifdef USE_BUMPMAP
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
#endif`,b6=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C6=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T6=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y6=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q6=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,k6=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,V6=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Y6=`#if defined( USE_COLOR_ALPHA )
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
#endif`,x6=`#define PI 3.141592653589793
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
} // validated`,w6=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_6=`vec3 transformedNormal = objectNormal;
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
#endif`,U6=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G6=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z6=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W6=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O6="gl_FragColor = linearToOutputTexel( gl_FragColor );",eB=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lB=`#ifdef USE_ENVMAP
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
#endif`,tB=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,iB=`#ifdef USE_ENVMAP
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
#endif`,aB=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$B=`#ifdef USE_ENVMAP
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
#endif`,nB=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rB=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dB=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,HB=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cB=`#ifdef USE_GRADIENTMAP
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
}`,sB=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mB=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,BB=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,IB=`uniform bool receiveShadow;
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
#endif`,oB=`#ifdef USE_ENVMAP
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
#endif`,fB=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hB=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,FB=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uB=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pB=`PhysicalMaterial material;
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
#endif`,DB=`struct PhysicalMaterial {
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
}`,AB=`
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
#endif`,RB=`#if defined( RE_IndirectDiffuse )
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
#endif`,NB=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,LB=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vB=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,EB=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KB=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,MB=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,JB=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,SB=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ZB=`#if defined( USE_POINTS_UV )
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
#endif`,gB=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,XB=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jB=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,PB=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,QB=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bB=`#ifdef USE_MORPHTARGETS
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
#endif`,CB=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TB=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yB=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qB=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kB=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,VB=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,YB=`#ifdef USE_NORMALMAP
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
#endif`,xB=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wB=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_B=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,UB=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,GB=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zB=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,WB=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,OB=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r0=`float getShadowMask() {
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
}`,d0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,c0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,m0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R0=`uniform sampler2D t2D;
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`#include <common>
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
}`,M0=`#if DEPTH_PACKING == 3200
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
}`,J0=`#define DISTANCE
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
}`,S0=`#define DISTANCE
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`uniform float scale;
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
}`,j0=`uniform vec3 diffuse;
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
}`,P0=`#include <common>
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
}`,Q0=`uniform vec3 diffuse;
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
}`,b0=`#define LAMBERT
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
}`,C0=`#define LAMBERT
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
}`,T0=`#define MATCAP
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
}`,y0=`#define MATCAP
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
}`,q0=`#define NORMAL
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
}`,k0=`#define NORMAL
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
}`,V0=`#define PHONG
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
}`,Y0=`#define PHONG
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
}`,x0=`#define STANDARD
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
}`,w0=`#define STANDARD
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
}`,_0=`#define TOON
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
}`,U0=`#define TOON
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
}`,G0=`uniform float size;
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
}`,z0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,O0=`uniform vec3 color;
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
}`,eI=`uniform float rotation;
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
}`,lI=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:R6,alphahash_pars_fragment:N6,alphamap_fragment:L6,alphamap_pars_fragment:v6,alphatest_fragment:E6,alphatest_pars_fragment:K6,aomap_fragment:M6,aomap_pars_fragment:J6,batching_pars_vertex:S6,batching_vertex:Z6,begin_vertex:g6,beginnormal_vertex:X6,bsdfs:j6,iridescence_fragment:P6,bumpmap_pars_fragment:Q6,clipping_planes_fragment:b6,clipping_planes_pars_fragment:C6,clipping_planes_pars_vertex:T6,clipping_planes_vertex:y6,color_fragment:q6,color_pars_fragment:k6,color_pars_vertex:V6,color_vertex:Y6,common:x6,cube_uv_reflection_fragment:w6,defaultnormal_vertex:_6,displacementmap_pars_vertex:U6,displacementmap_vertex:G6,emissivemap_fragment:z6,emissivemap_pars_fragment:W6,colorspace_fragment:O6,colorspace_pars_fragment:eB,envmap_fragment:lB,envmap_common_pars_fragment:tB,envmap_pars_fragment:iB,envmap_pars_vertex:aB,envmap_physical_pars_fragment:oB,envmap_vertex:$B,fog_vertex:nB,fog_pars_vertex:rB,fog_fragment:dB,fog_pars_fragment:HB,gradientmap_pars_fragment:cB,lightmap_pars_fragment:sB,lights_lambert_fragment:mB,lights_lambert_pars_fragment:BB,lights_pars_begin:IB,lights_toon_fragment:fB,lights_toon_pars_fragment:hB,lights_phong_fragment:FB,lights_phong_pars_fragment:uB,lights_physical_fragment:pB,lights_physical_pars_fragment:DB,lights_fragment_begin:AB,lights_fragment_maps:RB,lights_fragment_end:NB,logdepthbuf_fragment:LB,logdepthbuf_pars_fragment:vB,logdepthbuf_pars_vertex:EB,logdepthbuf_vertex:KB,map_fragment:MB,map_pars_fragment:JB,map_particle_fragment:SB,map_particle_pars_fragment:ZB,metalnessmap_fragment:gB,metalnessmap_pars_fragment:XB,morphinstance_vertex:jB,morphcolor_vertex:PB,morphnormal_vertex:QB,morphtarget_pars_vertex:bB,morphtarget_vertex:CB,normal_fragment_begin:TB,normal_fragment_maps:yB,normal_pars_fragment:qB,normal_pars_vertex:kB,normal_vertex:VB,normalmap_pars_fragment:YB,clearcoat_normal_fragment_begin:xB,clearcoat_normal_fragment_maps:wB,clearcoat_pars_fragment:_B,iridescence_pars_fragment:UB,opaque_fragment:GB,packing:zB,premultiplied_alpha_fragment:WB,project_vertex:OB,dithering_fragment:e0,dithering_pars_fragment:l0,roughnessmap_fragment:t0,roughnessmap_pars_fragment:i0,shadowmap_pars_fragment:a0,shadowmap_pars_vertex:$0,shadowmap_vertex:n0,shadowmask_pars_fragment:r0,skinbase_vertex:d0,skinning_pars_vertex:H0,skinning_vertex:c0,skinnormal_vertex:s0,specularmap_fragment:m0,specularmap_pars_fragment:B0,tonemapping_fragment:I0,tonemapping_pars_fragment:o0,transmission_fragment:f0,transmission_pars_fragment:h0,uv_pars_fragment:F0,uv_pars_vertex:u0,uv_vertex:p0,worldpos_vertex:D0,background_vert:A0,background_frag:R0,backgroundCube_vert:N0,backgroundCube_frag:L0,cube_vert:v0,cube_frag:E0,depth_vert:K0,depth_frag:M0,distanceRGBA_vert:J0,distanceRGBA_frag:S0,equirect_vert:Z0,equirect_frag:g0,linedashed_vert:X0,linedashed_frag:j0,meshbasic_vert:P0,meshbasic_frag:Q0,meshlambert_vert:b0,meshlambert_frag:C0,meshmatcap_vert:T0,meshmatcap_frag:y0,meshnormal_vert:q0,meshnormal_frag:k0,meshphong_vert:V0,meshphong_frag:Y0,meshphysical_vert:x0,meshphysical_frag:w0,meshtoon_vert:_0,meshtoon_frag:U0,points_vert:G0,points_frag:z0,shadow_vert:W0,shadow_frag:O0,sprite_vert:eI,sprite_frag:lI},De={common:{diffuse:{value:new el(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new el(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new el(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new el(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Kt={basic:{uniforms:jl([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:jl([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new el(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:jl([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new el(0)},specular:{value:new el(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:jl([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new el(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:jl([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new el(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:jl([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:jl([De.points,De.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:jl([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:jl([De.common,De.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:jl([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:jl([De.sprite,De.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:jl([De.common,De.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:jl([De.lights,De.fog,{color:{value:new el(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Kt.physical={uniforms:jl([Kt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new el(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new el(0)},specularColor:{value:new el(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var Er={r:0,b:0,g:0},bi=new ct,tI=new Il;function iI(i,e,l,t,a,$,n){let r=new el(0),d=$===!0?0:1,H,c,s=null,B=0,m=null;function f(R){let u=R.isScene===!0?R.background:null;return u&&u.isTexture&&(u=(R.backgroundBlurriness>0?l:e).get(u)),u}function h(R){let u=!1,v=f(R);v===null?I(r,d):v&&v.isColor&&(I(v,1),u=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,n):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,n),(i.autoClear||u)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function o(R,u){let v=f(u);v&&(v.isCubeTexture||v.mapping===u$)?(c===void 0&&(c=new cl(new ti(1,1,1),new sl({name:"BackgroundCubeMaterial",uniforms:Qi(Kt.backgroundCube.uniforms),vertexShader:Kt.backgroundCube.vertexShader,fragmentShader:Kt.backgroundCube.fragmentShader,side:kl,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(c)),bi.copy(u.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tI.makeRotationFromEuler(bi)),c.material.toneMapped=ll.getTransfer(v.colorSpace)!==$l,(s!==v||B!==v.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,s=v,B=v.version,m=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(H===void 0&&(H=new cl(new tt(2,2),new sl({name:"BackgroundMaterial",uniforms:Qi(Kt.background.uniforms),vertexShader:Kt.background.vertexShader,fragmentShader:Kt.background.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),H.geometry.deleteAttribute("normal"),Object.defineProperty(H.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(H)),H.material.uniforms.t2D.value=v,H.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,H.material.toneMapped=ll.getTransfer(v.colorSpace)!==$l,v.matrixAutoUpdate===!0&&v.updateMatrix(),H.material.uniforms.uvTransform.value.copy(v.matrix),(s!==v||B!==v.version||m!==i.toneMapping)&&(H.material.needsUpdate=!0,s=v,B=v.version,m=i.toneMapping),H.layers.enableAll(),R.unshift(H,H.geometry,H.material,0,0,null))}function I(R,u){R.getRGB(Er,Vd(i)),t.buffers.color.setClear(Er.r,Er.g,Er.b,u,n)}function N(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),H!==void 0&&(H.geometry.dispose(),H.material.dispose(),H=void 0)}return{getClearColor:function(){return r},setClearColor:function(R,u=1){r.set(R),d=u,I(r,d)},getClearAlpha:function(){return d},setClearAlpha:function(R){d=R,I(r,d)},render:h,addToRenderList:o,dispose:N}}function aI(i,e){let l=i.getParameter(i.MAX_VERTEX_ATTRIBS),t={},a=B(null),$=a,n=!1;function r(p,J,X,C,k){let w=!1,x=s(C,X,J);$!==x&&($=x,H($.object)),w=m(p,C,X,k),w&&f(p,C,X,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(w||n)&&(n=!1,u(p,J,X,C),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function d(){return i.createVertexArray()}function H(p){return i.bindVertexArray(p)}function c(p){return i.deleteVertexArray(p)}function s(p,J,X){let C=X.wireframe===!0,k=t[p.id];k===void 0&&(k={},t[p.id]=k);let w=k[J.id];w===void 0&&(w={},k[J.id]=w);let x=w[C];return x===void 0&&(x=B(d()),w[C]=x),x}function B(p){let J=[],X=[],C=[];for(let k=0;k<l;k++)J[k]=0,X[k]=0,C[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:X,attributeDivisors:C,object:p,attributes:{},index:null}}function m(p,J,X,C){let k=$.attributes,w=J.attributes,x=0,ne=X.getAttributes();for(let Y in ne)if(ne[Y].location>=0){let me=k[Y],he=w[Y];if(he===void 0&&(Y==="instanceMatrix"&&p.instanceMatrix&&(he=p.instanceMatrix),Y==="instanceColor"&&p.instanceColor&&(he=p.instanceColor)),me===void 0||me.attribute!==he||he&&me.data!==he.data)return!0;x++}return $.attributesNum!==x||$.index!==C}function f(p,J,X,C){let k={},w=J.attributes,x=0,ne=X.getAttributes();for(let Y in ne)if(ne[Y].location>=0){let me=w[Y];me===void 0&&(Y==="instanceMatrix"&&p.instanceMatrix&&(me=p.instanceMatrix),Y==="instanceColor"&&p.instanceColor&&(me=p.instanceColor));let he={};he.attribute=me,me&&me.data&&(he.data=me.data),k[Y]=he,x++}$.attributes=k,$.attributesNum=x,$.index=C}function h(){let p=$.newAttributes;for(let J=0,X=p.length;J<X;J++)p[J]=0}function o(p){I(p,0)}function I(p,J){let X=$.newAttributes,C=$.enabledAttributes,k=$.attributeDivisors;X[p]=1,C[p]===0&&(i.enableVertexAttribArray(p),C[p]=1),k[p]!==J&&(i.vertexAttribDivisor(p,J),k[p]=J)}function N(){let p=$.newAttributes,J=$.enabledAttributes;for(let X=0,C=J.length;X<C;X++)J[X]!==p[X]&&(i.disableVertexAttribArray(X),J[X]=0)}function R(p,J,X,C,k,w,x){x===!0?i.vertexAttribIPointer(p,J,X,k,w):i.vertexAttribPointer(p,J,X,C,k,w)}function u(p,J,X,C){h();let k=C.attributes,w=X.getAttributes(),x=J.defaultAttributeValues;for(let ne in w){let Y=w[ne];if(Y.location>=0){let se=k[ne];if(se===void 0&&(ne==="instanceMatrix"&&p.instanceMatrix&&(se=p.instanceMatrix),ne==="instanceColor"&&p.instanceColor&&(se=p.instanceColor)),se!==void 0){let me=se.normalized,he=se.itemSize,Se=e.get(se);if(Se===void 0)continue;let ye=Se.buffer,Ke=Se.type,ke=Se.bytesPerElement,z=Ke===i.INT||Ke===i.UNSIGNED_INT||se.gpuType===wn;if(se.isInterleavedBufferAttribute){let te=se.data,Ae=te.stride,Je=se.offset;if(te.isInstancedInterleavedBuffer){for(let Le=0;Le<Y.locationSize;Le++)I(Y.location+Le,te.meshPerAttribute);p.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Le=0;Le<Y.locationSize;Le++)o(Y.location+Le);i.bindBuffer(i.ARRAY_BUFFER,ye);for(let Le=0;Le<Y.locationSize;Le++)R(Y.location+Le,he/Y.locationSize,Ke,me,Ae*ke,(Je+he/Y.locationSize*Le)*ke,z)}else{if(se.isInstancedBufferAttribute){for(let te=0;te<Y.locationSize;te++)I(Y.location+te,se.meshPerAttribute);p.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let te=0;te<Y.locationSize;te++)o(Y.location+te);i.bindBuffer(i.ARRAY_BUFFER,ye);for(let te=0;te<Y.locationSize;te++)R(Y.location+te,he/Y.locationSize,Ke,me,he*ke,he/Y.locationSize*te*ke,z)}}else if(x!==void 0){let me=x[ne];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(Y.location,me);break;case 3:i.vertexAttrib3fv(Y.location,me);break;case 4:i.vertexAttrib4fv(Y.location,me);break;default:i.vertexAttrib1fv(Y.location,me)}}}}N()}function v(){S();for(let p in t){let J=t[p];for(let X in J){let C=J[X];for(let k in C)c(C[k].object),delete C[k];delete J[X]}delete t[p]}}function E(p){if(t[p.id]===void 0)return;let J=t[p.id];for(let X in J){let C=J[X];for(let k in C)c(C[k].object),delete C[k];delete J[X]}delete t[p.id]}function M(p){for(let J in t){let X=t[J];if(X[p.id]===void 0)continue;let C=X[p.id];for(let k in C)c(C[k].object),delete C[k];delete X[p.id]}}function S(){D(),n=!0,$!==a&&($=a,H($.object))}function D(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:r,reset:S,resetDefaultState:D,dispose:v,releaseStatesOfGeometry:E,releaseStatesOfProgram:M,initAttributes:h,enableAttribute:o,disableUnusedAttributes:N}}function $I(i,e,l){let t;function a(H){t=H}function $(H,c){i.drawArrays(t,H,c),l.update(c,t,1)}function n(H,c,s){s!==0&&(i.drawArraysInstanced(t,H,c,s),l.update(c,t,s))}function r(H,c,s){if(s===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(t,H,0,c,0,s);let m=0;for(let f=0;f<s;f++)m+=c[f];l.update(m,t,1)}function d(H,c,s,B){if(s===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<H.length;f++)n(H[f],c[f],B[f]);else{m.multiDrawArraysInstancedWEBGL(t,H,0,c,0,B,0,s);let f=0;for(let h=0;h<s;h++)f+=c[h]*B[h];l.update(f,t,1)}}this.setMode=a,this.render=$,this.renderInstances=n,this.renderMultiDraw=r,this.renderMultiDrawInstances=d}function nI(i,e,l,t){let a;function $(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function n(M){return!(M!==st&&t.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(M){let S=M===La&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==vt&&t.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Et&&!S)}function d(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let H=l.precision!==void 0?l.precision:"highp",c=d(H);c!==H&&(console.warn("THREE.WebGLRenderer:",H,"not supported, using",c,"instead."),H=c);let s=l.logarithmicDepthBuffer===!0,B=l.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_TEXTURE_SIZE),o=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),I=i.getParameter(i.MAX_VERTEX_ATTRIBS),N=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),u=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:$,getMaxPrecision:d,textureFormatReadable:n,textureTypeReadable:r,precision:H,logarithmicDepthBuffer:s,reversedDepthBuffer:B,maxTextures:m,maxVertexTextures:f,maxTextureSize:h,maxCubemapSize:o,maxAttributes:I,maxVertexUniforms:N,maxVaryings:R,maxFragmentUniforms:u,vertexTextures:v,maxSamples:E}}function rI(i){let e=this,l=null,t=0,a=!1,$=!1,n=new dt,r=new Ye,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(s,B){let m=s.length!==0||B||t!==0||a;return a=B,t=s.length,m},this.beginShadows=function(){$=!0,c(null)},this.endShadows=function(){$=!1},this.setGlobalState=function(s,B){l=c(s,B,0)},this.setState=function(s,B,m){let f=s.clippingPlanes,h=s.clipIntersection,o=s.clipShadows,I=i.get(s);if(!a||f===null||f.length===0||$&&!o)$?c(null):H();else{let N=$?0:t,R=N*4,u=I.clippingState||null;d.value=u,u=c(f,B,R,m);for(let v=0;v!==R;++v)u[v]=l[v];I.clippingState=u,this.numIntersection=h?this.numPlanes:0,this.numPlanes+=N}};function H(){d.value!==l&&(d.value=l,d.needsUpdate=t>0),e.numPlanes=t,e.numIntersection=0}function c(s,B,m,f){let h=s!==null?s.length:0,o=null;if(h!==0){if(o=d.value,f!==!0||o===null){let I=m+h*4,N=B.matrixWorldInverse;r.getNormalMatrix(N),(o===null||o.length<I)&&(o=new Float32Array(I));for(let R=0,u=m;R!==h;++R,u+=4)n.copy(s[R]).applyMatrix4(N,r),n.normal.toArray(o,u),o[u+3]=n.constant}d.value=o,d.needsUpdate=!0}return e.numPlanes=h,e.numIntersection=0,o}}function dI(i){let e=new WeakMap;function l(n,r){return r===Vn?n.mapping=Xi:r===Yn&&(n.mapping=ji),n}function t(n){if(n&&n.isTexture){let r=n.mapping;if(r===Vn||r===Yn)if(e.has(n)){let d=e.get(n).texture;return l(d,n.mapping)}else{let d=n.image;if(d&&d.height>0){let H=new Fn(d.height);return H.fromEquirectangularTexture(i,n),e.set(n,H),n.addEventListener("dispose",a),l(H.texture,n.mapping)}else return null}}return n}function a(n){let r=n.target;r.removeEventListener("dispose",a);let d=e.get(r);d!==void 0&&(e.delete(r),d.dispose())}function $(){e=new WeakMap}return{get:t,dispose:$}}var Ma=4,Uc=[.125,.215,.35,.446,.526,.582],yi=20,Ud=new ni,Gc=new el,Gd=null,zd=0,Wd=0,Od=!1,Ti=(1+Math.sqrt(5))/2,Ka=1/Ti,zc=[new Z(-Ti,Ka,0),new Z(Ti,Ka,0),new Z(-Ka,0,Ti),new Z(Ka,0,Ti),new Z(0,Ti,-Ka),new Z(0,Ti,Ka),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],HI=new Z,Jr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,l=0,t=.1,a=100,$={}){let{size:n=256,position:r=HI}=$;Gd=this._renderer.getRenderTarget(),zd=this._renderer.getActiveCubeFace(),Wd=this._renderer.getActiveMipmapLevel(),Od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(n);let d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(e,t,a,d,r),l>0&&this._blur(d,0,0,l),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(e,l=null){return this._fromTexture(e,l)}fromCubemap(e,l=null){return this._fromTexture(e,l)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=es(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Gd,zd,Wd),this._renderer.xr.enabled=Od,e.scissorTest=!1,Kr(e,0,0,e.width,e.height)}_fromTexture(e,l){e.mapping===Xi||e.mapping===ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Gd=this._renderer.getRenderTarget(),zd=this._renderer.getActiveCubeFace(),Wd=this._renderer.getActiveMipmapLevel(),Od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let t=l||this._allocateTargets();return this._textureToCubeUV(e,t),this._applyPMREM(t),this._cleanup(t),t}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),l=4*this._cubeSize,t={magFilter:Ol,minFilter:Ol,generateMipmaps:!1,type:La,format:st,colorSpace:Li,depthBuffer:!1},a=Wc(e,l,t);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==l){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wc(e,l,t);let{_lodMax:$}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cI($)),this._blurMaterial=sI($,e,l)}return a}_compileMaterial(e){let l=new cl(this._lodPlanes[0],e);this._renderer.compile(l,Ud)}_sceneToCubeUV(e,l,t,a,$){let d=new Xl(90,1,l,t),H=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],s=this._renderer,B=s.autoClear,m=s.toneMapping;s.getClearColor(Gc),s.toneMapping=bt,s.autoClear=!1,s.state.buffers.depth.getReversed()&&(s.setRenderTarget(a),s.clearDepth(),s.setRenderTarget(null));let h=new Ei({name:"PMREM.Background",side:kl,depthWrite:!1,depthTest:!1}),o=new cl(new ti,h),I=!1,N=e.background;N?N.isColor&&(h.color.copy(N),e.background=null,I=!0):(h.color.copy(Gc),I=!0);for(let R=0;R<6;R++){let u=R%3;u===0?(d.up.set(0,H[R],0),d.position.set($.x,$.y,$.z),d.lookAt($.x+c[R],$.y,$.z)):u===1?(d.up.set(0,0,H[R]),d.position.set($.x,$.y,$.z),d.lookAt($.x,$.y+c[R],$.z)):(d.up.set(0,H[R],0),d.position.set($.x,$.y,$.z),d.lookAt($.x,$.y,$.z+c[R]));let v=this._cubeSize;Kr(a,u*v,R>2?v:0,v,v),s.setRenderTarget(a),I&&s.render(o,d),s.render(e,d)}o.geometry.dispose(),o.material.dispose(),s.toneMapping=m,s.autoClear=B,e.background=N}_textureToCubeUV(e,l){let t=this._renderer,a=e.mapping===Xi||e.mapping===ji;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=es()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Oc());let $=a?this._cubemapMaterial:this._equirectMaterial,n=new cl(this._lodPlanes[0],$),r=$.uniforms;r.envMap.value=e;let d=this._cubeSize;Kr(l,0,0,3*d,2*d),t.setRenderTarget(l),t.render(n,Ud)}_applyPMREM(e){let l=this._renderer,t=l.autoClear;l.autoClear=!1;let a=this._lodPlanes.length;for(let $=1;$<a;$++){let n=Math.sqrt(this._sigmas[$]*this._sigmas[$]-this._sigmas[$-1]*this._sigmas[$-1]),r=zc[(a-$-1)%zc.length];this._blur(e,$-1,$,n,r)}l.autoClear=t}_blur(e,l,t,a,$){let n=this._pingPongRenderTarget;this._halfBlur(e,n,l,t,a,"latitudinal",$),this._halfBlur(n,e,t,t,a,"longitudinal",$)}_halfBlur(e,l,t,a,$,n,r){let d=this._renderer,H=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,s=new cl(this._lodPlanes[a],H),B=H.uniforms,m=this._sizeLods[t]-1,f=isFinite($)?Math.PI/(2*m):2*Math.PI/(2*yi-1),h=$/f,o=isFinite($)?1+Math.floor(c*h):yi;o>yi&&console.warn(`sigmaRadians, ${$}, is too large and will clip, as it requested ${o} samples when the maximum is set to ${yi}`);let I=[],N=0;for(let M=0;M<yi;++M){let S=M/h,D=Math.exp(-S*S/2);I.push(D),M===0?N+=D:M<o&&(N+=2*D)}for(let M=0;M<I.length;M++)I[M]=I[M]/N;B.envMap.value=e.texture,B.samples.value=o,B.weights.value=I,B.latitudinal.value=n==="latitudinal",r&&(B.poleAxis.value=r);let{_lodMax:R}=this;B.dTheta.value=f,B.mipInt.value=R-t;let u=this._sizeLods[a],v=3*u*(a>R-Ma?a-R+Ma:0),E=4*(this._cubeSize-u);Kr(l,v,E,3*u,2*u),d.setRenderTarget(l),d.render(s,Ud)}};function cI(i){let e=[],l=[],t=[],a=i,$=i-Ma+1+Uc.length;for(let n=0;n<$;n++){let r=Math.pow(2,a);l.push(r);let d=1/r;n>i-Ma?d=Uc[n-i+Ma-1]:n===0&&(d=0),t.push(d);let H=1/(r-2),c=-H,s=1+H,B=[c,c,s,c,s,s,c,c,s,s,c,s],m=6,f=6,h=3,o=2,I=1,N=new Float32Array(h*f*m),R=new Float32Array(o*f*m),u=new Float32Array(I*f*m);for(let E=0;E<m;E++){let M=E%3*2/3-1,S=E>2?0:-1,D=[M,S,0,M+2/3,S,0,M+2/3,S+1,0,M,S,0,M+2/3,S+1,0,M,S+1,0];N.set(D,h*f*E),R.set(B,o*f*E);let p=[E,E,E,E,E,E];u.set(p,I*f*E)}let v=new fl;v.setAttribute("position",new Wl(N,h)),v.setAttribute("uv",new Wl(R,o)),v.setAttribute("faceIndex",new Wl(u,I)),e.push(v),a>Ma&&a--}return{lodPlanes:e,sizeLods:l,sigmas:t}}function Wc(i,e,l){let t=new Ht(i,e,l);return t.texture.mapping=u$,t.texture.name="PMREM.cubeUv",t.scissorTest=!0,t}function Kr(i,e,l,t,a){i.viewport.set(e,l,t,a),i.scissor.set(e,l,t,a)}function sI(i,e,l){let t=new Float32Array(yi),a=new Z(0,1,0);return new sl({name:"SphericalGaussianBlur",defines:{n:yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:t},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:HH(),fragmentShader:`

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
		`,blending:Qt,depthTest:!1,depthWrite:!1})}function Oc(){return new sl({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:HH(),fragmentShader:`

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
		`,blending:Qt,depthTest:!1,depthWrite:!1})}function es(){return new sl({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:HH(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qt,depthTest:!1,depthWrite:!1})}function HH(){return`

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
	`}function mI(i){let e=new WeakMap,l=null;function t(r){if(r&&r.isTexture){let d=r.mapping,H=d===Vn||d===Yn,c=d===Xi||d===ji;if(H||c){let s=e.get(r),B=s!==void 0?s.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==B)return l===null&&(l=new Jr(i)),s=H?l.fromEquirectangular(r,s):l.fromCubemap(r,s),s.texture.pmremVersion=r.pmremVersion,e.set(r,s),s.texture;if(s!==void 0)return s.texture;{let m=r.image;return H&&m&&m.height>0||c&&m&&a(m)?(l===null&&(l=new Jr(i)),s=H?l.fromEquirectangular(r):l.fromCubemap(r),s.texture.pmremVersion=r.pmremVersion,e.set(r,s),r.addEventListener("dispose",$),s.texture):null}}}return r}function a(r){let d=0,H=6;for(let c=0;c<H;c++)r[c]!==void 0&&d++;return d===H}function $(r){let d=r.target;d.removeEventListener("dispose",$);let H=e.get(d);H!==void 0&&(e.delete(d),H.dispose())}function n(){e=new WeakMap,l!==null&&(l.dispose(),l=null)}return{get:t,dispose:n}}function BI(i){let e={};function l(t){if(e[t]!==void 0)return e[t];let a;switch(t){case"WEBGL_depth_texture":a=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=i.getExtension(t)}return e[t]=a,a}return{has:function(t){return l(t)!==null},init:function(){l("EXT_color_buffer_float"),l("WEBGL_clip_cull_distance"),l("OES_texture_float_linear"),l("EXT_color_buffer_half_float"),l("WEBGL_multisampled_render_to_texture"),l("WEBGL_render_shared_exponent")},get:function(t){let a=l(t);return a===null&&oa("THREE.WebGLRenderer: "+t+" extension not supported."),a}}}function II(i,e,l,t){let a={},$=new WeakMap;function n(s){let B=s.target;B.index!==null&&e.remove(B.index);for(let f in B.attributes)e.remove(B.attributes[f]);B.removeEventListener("dispose",n),delete a[B.id];let m=$.get(B);m&&(e.remove(m),$.delete(B)),t.releaseStatesOfGeometry(B),B.isInstancedBufferGeometry===!0&&delete B._maxInstanceCount,l.memory.geometries--}function r(s,B){return a[B.id]===!0||(B.addEventListener("dispose",n),a[B.id]=!0,l.memory.geometries++),B}function d(s){let B=s.attributes;for(let m in B)e.update(B[m],i.ARRAY_BUFFER)}function H(s){let B=[],m=s.index,f=s.attributes.position,h=0;if(m!==null){let N=m.array;h=m.version;for(let R=0,u=N.length;R<u;R+=3){let v=N[R+0],E=N[R+1],M=N[R+2];B.push(v,E,E,M,M,v)}}else if(f!==void 0){let N=f.array;h=f.version;for(let R=0,u=N.length/3-1;R<u;R+=3){let v=R+0,E=R+1,M=R+2;B.push(v,E,E,M,M,v)}}else return;let o=new(kd(B)?Ga:Ua)(B,1);o.version=h;let I=$.get(s);I&&e.remove(I),$.set(s,o)}function c(s){let B=$.get(s);if(B){let m=s.index;m!==null&&B.version<m.version&&H(s)}else H(s);return $.get(s)}return{get:r,update:d,getWireframeAttribute:c}}function oI(i,e,l){let t;function a(B){t=B}let $,n;function r(B){$=B.type,n=B.bytesPerElement}function d(B,m){i.drawElements(t,m,$,B*n),l.update(m,t,1)}function H(B,m,f){f!==0&&(i.drawElementsInstanced(t,m,$,B*n,f),l.update(m,t,f))}function c(B,m,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(t,m,0,$,B,0,f);let o=0;for(let I=0;I<f;I++)o+=m[I];l.update(o,t,1)}function s(B,m,f,h){if(f===0)return;let o=e.get("WEBGL_multi_draw");if(o===null)for(let I=0;I<B.length;I++)H(B[I]/n,m[I],h[I]);else{o.multiDrawElementsInstancedWEBGL(t,m,0,$,B,0,h,0,f);let I=0;for(let N=0;N<f;N++)I+=m[N]*h[N];l.update(I,t,1)}}this.setMode=a,this.setIndex=r,this.render=d,this.renderInstances=H,this.renderMultiDraw=c,this.renderMultiDrawInstances=s}function fI(i){let e={geometries:0,textures:0},l={frame:0,calls:0,triangles:0,points:0,lines:0};function t($,n,r){switch(l.calls++,n){case i.TRIANGLES:l.triangles+=r*($/3);break;case i.LINES:l.lines+=r*($/2);break;case i.LINE_STRIP:l.lines+=r*($-1);break;case i.LINE_LOOP:l.lines+=r*$;break;case i.POINTS:l.points+=r*$;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n);break}}function a(){l.calls=0,l.triangles=0,l.points=0,l.lines=0}return{memory:e,render:l,programs:null,autoReset:!0,reset:a,update:t}}function hI(i,e,l){let t=new WeakMap,a=new ol;function $(n,r,d){let H=n.morphTargetInfluences,c=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,s=c!==void 0?c.length:0,B=t.get(r);if(B===void 0||B.count!==s){let D=function(){M.dispose(),t.delete(r),r.removeEventListener("dispose",D)};B!==void 0&&B.texture.dispose();let m=r.morphAttributes.position!==void 0,f=r.morphAttributes.normal!==void 0,h=r.morphAttributes.color!==void 0,o=r.morphAttributes.position||[],I=r.morphAttributes.normal||[],N=r.morphAttributes.color||[],R=0;m===!0&&(R=1),f===!0&&(R=2),h===!0&&(R=3);let u=r.attributes.position.count*R,v=1;u>e.maxTextureSize&&(v=Math.ceil(u/e.maxTextureSize),u=e.maxTextureSize);let E=new Float32Array(u*v*4*s),M=new _a(E,u,v,s);M.type=Et,M.needsUpdate=!0;let S=R*4;for(let p=0;p<s;p++){let J=o[p],X=I[p],C=N[p],k=u*v*4*p;for(let w=0;w<J.count;w++){let x=w*S;m===!0&&(a.fromBufferAttribute(J,w),E[k+x+0]=a.x,E[k+x+1]=a.y,E[k+x+2]=a.z,E[k+x+3]=0),f===!0&&(a.fromBufferAttribute(X,w),E[k+x+4]=a.x,E[k+x+5]=a.y,E[k+x+6]=a.z,E[k+x+7]=0),h===!0&&(a.fromBufferAttribute(C,w),E[k+x+8]=a.x,E[k+x+9]=a.y,E[k+x+10]=a.z,E[k+x+11]=C.itemSize===4?a.w:1)}}B={count:s,texture:M,size:new ce(u,v)},t.set(r,B),r.addEventListener("dispose",D)}if(n.isInstancedMesh===!0&&n.morphTexture!==null)d.getUniforms().setValue(i,"morphTexture",n.morphTexture,l);else{let m=0;for(let h=0;h<H.length;h++)m+=H[h];let f=r.morphTargetsRelative?1:1-m;d.getUniforms().setValue(i,"morphTargetBaseInfluence",f),d.getUniforms().setValue(i,"morphTargetInfluences",H)}d.getUniforms().setValue(i,"morphTargetsTexture",B.texture,l),d.getUniforms().setValue(i,"morphTargetsTextureSize",B.size)}return{update:$}}function FI(i,e,l,t){let a=new WeakMap;function $(d){let H=t.render.frame,c=d.geometry,s=e.get(d,c);if(a.get(s)!==H&&(e.update(s),a.set(s,H)),d.isInstancedMesh&&(d.hasEventListener("dispose",r)===!1&&d.addEventListener("dispose",r),a.get(d)!==H&&(l.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&l.update(d.instanceColor,i.ARRAY_BUFFER),a.set(d,H))),d.isSkinnedMesh){let B=d.skeleton;a.get(B)!==H&&(B.update(),a.set(B,H))}return s}function n(){a=new WeakMap}function r(d){let H=d.target;H.removeEventListener("dispose",r),l.remove(H.instanceMatrix),H.instanceColor!==null&&l.remove(H.instanceColor)}return{update:$,dispose:n}}var us=new ql,ls=new Mi(1,1),ps=new _a,Ds=new fn,As=new Wa,ts=[],is=[],as=new Float32Array(16),$s=new Float32Array(9),ns=new Float32Array(4);function Sa(i,e,l){let t=i[0];if(t<=0||t>0)return i;let a=e*l,$=ts[a];if($===void 0&&($=new Float32Array(a),ts[a]=$),e!==0){t.toArray($,0);for(let n=1,r=0;n!==e;++n)r+=l,i[n].toArray($,r)}return $}function El(i,e){if(i.length!==e.length)return!1;for(let l=0,t=i.length;l<t;l++)if(i[l]!==e[l])return!1;return!0}function Kl(i,e){for(let l=0,t=e.length;l<t;l++)i[l]=e[l]}function Zr(i,e){let l=is[e];l===void 0&&(l=new Int32Array(e),is[e]=l);for(let t=0;t!==e;++t)l[t]=i.allocateTextureUnit();return l}function uI(i,e){let l=this.cache;l[0]!==e&&(i.uniform1f(this.addr,e),l[0]=e)}function pI(i,e){let l=this.cache;if(e.x!==void 0)(l[0]!==e.x||l[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),l[0]=e.x,l[1]=e.y);else{if(El(l,e))return;i.uniform2fv(this.addr,e),Kl(l,e)}}function DI(i,e){let l=this.cache;if(e.x!==void 0)(l[0]!==e.x||l[1]!==e.y||l[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),l[0]=e.x,l[1]=e.y,l[2]=e.z);else if(e.r!==void 0)(l[0]!==e.r||l[1]!==e.g||l[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),l[0]=e.r,l[1]=e.g,l[2]=e.b);else{if(El(l,e))return;i.uniform3fv(this.addr,e),Kl(l,e)}}function AI(i,e){let l=this.cache;if(e.x!==void 0)(l[0]!==e.x||l[1]!==e.y||l[2]!==e.z||l[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),l[0]=e.x,l[1]=e.y,l[2]=e.z,l[3]=e.w);else{if(El(l,e))return;i.uniform4fv(this.addr,e),Kl(l,e)}}function RI(i,e){let l=this.cache,t=e.elements;if(t===void 0){if(El(l,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kl(l,e)}else{if(El(l,t))return;ns.set(t),i.uniformMatrix2fv(this.addr,!1,ns),Kl(l,t)}}function NI(i,e){let l=this.cache,t=e.elements;if(t===void 0){if(El(l,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kl(l,e)}else{if(El(l,t))return;$s.set(t),i.uniformMatrix3fv(this.addr,!1,$s),Kl(l,t)}}function LI(i,e){let l=this.cache,t=e.elements;if(t===void 0){if(El(l,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kl(l,e)}else{if(El(l,t))return;as.set(t),i.uniformMatrix4fv(this.addr,!1,as),Kl(l,t)}}function vI(i,e){let l=this.cache;l[0]!==e&&(i.uniform1i(this.addr,e),l[0]=e)}function EI(i,e){let l=this.cache;if(e.x!==void 0)(l[0]!==e.x||l[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),l[0]=e.x,l[1]=e.y);else{if(El(l,e))return;i.uniform2iv(this.addr,e),Kl(l,e)}}function KI(i,e){let l=this.cache;if(e.x!==void 0)(l[0]!==e.x||l[1]!==e.y||l[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),l[0]=e.x,l[1]=e.y,l[2]=e.z);else{if(El(l,e))return;i.uniform3iv(this.addr,e),Kl(l,e)}}function MI(i,e){let l=this.cache;if(e.x!==void 0)(l[0]!==e.x||l[1]!==e.y||l[2]!==e.z||l[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),l[0]=e.x,l[1]=e.y,l[2]=e.z,l[3]=e.w);else{if(El(l,e))return;i.uniform4iv(this.addr,e),Kl(l,e)}}function JI(i,e){let l=this.cache;l[0]!==e&&(i.uniform1ui(this.addr,e),l[0]=e)}function SI(i,e){let l=this.cache;if(e.x!==void 0)(l[0]!==e.x||l[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),l[0]=e.x,l[1]=e.y);else{if(El(l,e))return;i.uniform2uiv(this.addr,e),Kl(l,e)}}function ZI(i,e){let l=this.cache;if(e.x!==void 0)(l[0]!==e.x||l[1]!==e.y||l[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),l[0]=e.x,l[1]=e.y,l[2]=e.z);else{if(El(l,e))return;i.uniform3uiv(this.addr,e),Kl(l,e)}}function gI(i,e){let l=this.cache;if(e.x!==void 0)(l[0]!==e.x||l[1]!==e.y||l[2]!==e.z||l[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),l[0]=e.x,l[1]=e.y,l[2]=e.z,l[3]=e.w);else{if(El(l,e))return;i.uniform4uiv(this.addr,e),Kl(l,e)}}function XI(i,e,l){let t=this.cache,a=l.allocateTextureUnit();t[0]!==a&&(i.uniform1i(this.addr,a),t[0]=a);let $;this.type===i.SAMPLER_2D_SHADOW?(ls.compareFunction=Cd,$=ls):$=us,l.setTexture2D(e||$,a)}function jI(i,e,l){let t=this.cache,a=l.allocateTextureUnit();t[0]!==a&&(i.uniform1i(this.addr,a),t[0]=a),l.setTexture3D(e||Ds,a)}function PI(i,e,l){let t=this.cache,a=l.allocateTextureUnit();t[0]!==a&&(i.uniform1i(this.addr,a),t[0]=a),l.setTextureCube(e||As,a)}function QI(i,e,l){let t=this.cache,a=l.allocateTextureUnit();t[0]!==a&&(i.uniform1i(this.addr,a),t[0]=a),l.setTexture2DArray(e||ps,a)}function bI(i){switch(i){case 5126:return uI;case 35664:return pI;case 35665:return DI;case 35666:return AI;case 35674:return RI;case 35675:return NI;case 35676:return LI;case 5124:case 35670:return vI;case 35667:case 35671:return EI;case 35668:case 35672:return KI;case 35669:case 35673:return MI;case 5125:return JI;case 36294:return SI;case 36295:return ZI;case 36296:return gI;case 35678:case 36198:case 36298:case 36306:case 35682:return XI;case 35679:case 36299:case 36307:return jI;case 35680:case 36300:case 36308:case 36293:return PI;case 36289:case 36303:case 36311:case 36292:return QI}}function CI(i,e){i.uniform1fv(this.addr,e)}function TI(i,e){let l=Sa(e,this.size,2);i.uniform2fv(this.addr,l)}function yI(i,e){let l=Sa(e,this.size,3);i.uniform3fv(this.addr,l)}function qI(i,e){let l=Sa(e,this.size,4);i.uniform4fv(this.addr,l)}function kI(i,e){let l=Sa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,l)}function VI(i,e){let l=Sa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,l)}function YI(i,e){let l=Sa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,l)}function xI(i,e){i.uniform1iv(this.addr,e)}function wI(i,e){i.uniform2iv(this.addr,e)}function _I(i,e){i.uniform3iv(this.addr,e)}function UI(i,e){i.uniform4iv(this.addr,e)}function GI(i,e){i.uniform1uiv(this.addr,e)}function zI(i,e){i.uniform2uiv(this.addr,e)}function WI(i,e){i.uniform3uiv(this.addr,e)}function OI(i,e){i.uniform4uiv(this.addr,e)}function eo(i,e,l){let t=this.cache,a=e.length,$=Zr(l,a);El(t,$)||(i.uniform1iv(this.addr,$),Kl(t,$));for(let n=0;n!==a;++n)l.setTexture2D(e[n]||us,$[n])}function lo(i,e,l){let t=this.cache,a=e.length,$=Zr(l,a);El(t,$)||(i.uniform1iv(this.addr,$),Kl(t,$));for(let n=0;n!==a;++n)l.setTexture3D(e[n]||Ds,$[n])}function to(i,e,l){let t=this.cache,a=e.length,$=Zr(l,a);El(t,$)||(i.uniform1iv(this.addr,$),Kl(t,$));for(let n=0;n!==a;++n)l.setTextureCube(e[n]||As,$[n])}function io(i,e,l){let t=this.cache,a=e.length,$=Zr(l,a);El(t,$)||(i.uniform1iv(this.addr,$),Kl(t,$));for(let n=0;n!==a;++n)l.setTexture2DArray(e[n]||ps,$[n])}function ao(i){switch(i){case 5126:return CI;case 35664:return TI;case 35665:return yI;case 35666:return qI;case 35674:return kI;case 35675:return VI;case 35676:return YI;case 5124:case 35670:return xI;case 35667:case 35671:return wI;case 35668:case 35672:return _I;case 35669:case 35673:return UI;case 5125:return GI;case 36294:return zI;case 36295:return WI;case 36296:return OI;case 35678:case 36198:case 36298:case 36306:case 35682:return eo;case 35679:case 36299:case 36307:return lo;case 35680:case 36300:case 36308:case 36293:return to;case 36289:case 36303:case 36311:case 36292:return io}}var lH=class{constructor(e,l,t){this.id=e,this.addr=t,this.cache=[],this.type=l.type,this.setValue=bI(l.type)}},tH=class{constructor(e,l,t){this.id=e,this.addr=t,this.cache=[],this.type=l.type,this.size=l.size,this.setValue=ao(l.type)}},iH=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,l,t){let a=this.seq;for(let $=0,n=a.length;$!==n;++$){let r=a[$];r.setValue(e,l[r.id],t)}}},eH=/(\w+)(\])?(\[|\.)?/g;function rs(i,e){i.seq.push(e),i.map[e.id]=e}function $o(i,e,l){let t=i.name,a=t.length;for(eH.lastIndex=0;;){let $=eH.exec(t),n=eH.lastIndex,r=$[1],d=$[2]==="]",H=$[3];if(d&&(r=r|0),H===void 0||H==="["&&n+2===a){rs(l,H===void 0?new lH(r,i,e):new tH(r,i,e));break}else{let s=l.map[r];s===void 0&&(s=new iH(r),rs(l,s)),l=s}}}var Ja=class{constructor(e,l){this.seq=[],this.map={};let t=e.getProgramParameter(l,e.ACTIVE_UNIFORMS);for(let a=0;a<t;++a){let $=e.getActiveUniform(l,a),n=e.getUniformLocation(l,$.name);$o($,n,this)}}setValue(e,l,t,a){let $=this.map[l];$!==void 0&&$.setValue(e,t,a)}setOptional(e,l,t){let a=l[t];a!==void 0&&this.setValue(e,t,a)}static upload(e,l,t,a){for(let $=0,n=l.length;$!==n;++$){let r=l[$],d=t[r.id];d.needsUpdate!==!1&&r.setValue(e,d.value,a)}}static seqWithValue(e,l){let t=[];for(let a=0,$=e.length;a!==$;++a){let n=e[a];n.id in l&&t.push(n)}return t}};function ds(i,e,l){let t=i.createShader(e);return i.shaderSource(t,l),i.compileShader(t),t}var no=37297,ro=0;function Ho(i,e){let l=i.split(`
`),t=[],a=Math.max(e-6,0),$=Math.min(e+6,l.length);for(let n=a;n<$;n++){let r=n+1;t.push(`${r===e?">":" "} ${r}: ${l[n]}`)}return t.join(`
`)}var Hs=new Ye;function co(i){ll._getMatrix(Hs,ll.workingColorSpace,i);let e=`mat3( ${Hs.elements.map(l=>l.toFixed(4))} )`;switch(ll.getTransfer(i)){case xa:return[e,"LinearTransferOETF"];case $l:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cs(i,e,l){let t=i.getShaderParameter(e,i.COMPILE_STATUS),$=(i.getShaderInfoLog(e)||"").trim();if(t&&$==="")return"";let n=/ERROR: 0:(\d+)/.exec($);if(n){let r=parseInt(n[1]);return l.toUpperCase()+`

`+$+`

`+Ho(i.getShaderSource(e),r)}else return $}function so(i,e){let l=co(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${l[1]}( vec4( value.rgb * ${l[0]}, value.a ) );`,"}"].join(`
`)}function mo(i,e){let l;switch(e){case Dc:l="Linear";break;case Ac:l="Reinhard";break;case Rc:l="Cineon";break;case Nc:l="ACESFilmic";break;case vc:l="AgX";break;case Ec:l="Neutral";break;case Lc:l="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),l="Linear"}return"vec3 "+i+"( vec3 color ) { return "+l+"ToneMapping( color ); }"}var Mr=new Z;function Bo(){ll.getLuminanceCoefficients(Mr);let i=Mr.x.toFixed(4),e=Mr.y.toFixed(4),l=Mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${l} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Io(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(L$).join(`
`)}function oo(i){let e=[];for(let l in i){let t=i[l];t!==!1&&e.push("#define "+l+" "+t)}return e.join(`
`)}function fo(i,e){let l={},t=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<t;a++){let $=i.getActiveAttrib(e,a),n=$.name,r=1;$.type===i.FLOAT_MAT2&&(r=2),$.type===i.FLOAT_MAT3&&(r=3),$.type===i.FLOAT_MAT4&&(r=4),l[n]={type:$.type,location:i.getAttribLocation(e,n),locationSize:r}}return l}function L$(i){return i!==""}function ss(i,e){let l=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,l).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ms(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ho=/^[ \t]*#include +<([\w\d./]+)>/gm;function aH(i){return i.replace(ho,uo)}var Fo=new Map;function uo(i,e){let l=_e[e];if(l===void 0){let t=Fo.get(e);if(t!==void 0)l=_e[t],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,t);else throw new Error("Can not resolve #include <"+e+">")}return aH(l)}var po=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bs(i){return i.replace(po,Do)}function Do(i,e,l,t){let a="";for(let $=parseInt(e);$<parseInt(l);$++)a+=t.replace(/\[\s*i\s*\]/g,"[ "+$+" ]").replace(/UNROLLED_LOOP_INDEX/g,$);return a}function Is(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ao(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===vd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ec?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Lt&&(e="SHADOWMAP_TYPE_VSM"),e}function Ro(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xi:case ji:e="ENVMAP_TYPE_CUBE";break;case u$:e="ENVMAP_TYPE_CUBE_UV";break}return e}function No(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ji:e="ENVMAP_MODE_REFRACTION";break}return e}function Lo(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Md:e="ENVMAP_BLENDING_MULTIPLY";break;case uc:e="ENVMAP_BLENDING_MIX";break;case pc:e="ENVMAP_BLENDING_ADD";break}return e}function vo(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let l=Math.log2(e)-2,t=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,l),112)),texelHeight:t,maxMip:l}}function Eo(i,e,l,t){let a=i.getContext(),$=l.defines,n=l.vertexShader,r=l.fragmentShader,d=Ao(l),H=Ro(l),c=No(l),s=Lo(l),B=vo(l),m=Io(l),f=oo($),h=a.createProgram(),o,I,N=l.glslVersion?"#version "+l.glslVersion+`
`:"";l.isRawShaderMaterial?(o=["#define SHADER_TYPE "+l.shaderType,"#define SHADER_NAME "+l.shaderName,f].filter(L$).join(`
`),o.length>0&&(o+=`
`),I=["#define SHADER_TYPE "+l.shaderType,"#define SHADER_NAME "+l.shaderName,f].filter(L$).join(`
`),I.length>0&&(I+=`
`)):(o=[Is(l),"#define SHADER_TYPE "+l.shaderType,"#define SHADER_NAME "+l.shaderName,f,l.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",l.batching?"#define USE_BATCHING":"",l.batchingColor?"#define USE_BATCHING_COLOR":"",l.instancing?"#define USE_INSTANCING":"",l.instancingColor?"#define USE_INSTANCING_COLOR":"",l.instancingMorph?"#define USE_INSTANCING_MORPH":"",l.useFog&&l.fog?"#define USE_FOG":"",l.useFog&&l.fogExp2?"#define FOG_EXP2":"",l.map?"#define USE_MAP":"",l.envMap?"#define USE_ENVMAP":"",l.envMap?"#define "+c:"",l.lightMap?"#define USE_LIGHTMAP":"",l.aoMap?"#define USE_AOMAP":"",l.bumpMap?"#define USE_BUMPMAP":"",l.normalMap?"#define USE_NORMALMAP":"",l.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",l.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",l.displacementMap?"#define USE_DISPLACEMENTMAP":"",l.emissiveMap?"#define USE_EMISSIVEMAP":"",l.anisotropy?"#define USE_ANISOTROPY":"",l.anisotropyMap?"#define USE_ANISOTROPYMAP":"",l.clearcoatMap?"#define USE_CLEARCOATMAP":"",l.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",l.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",l.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",l.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",l.specularMap?"#define USE_SPECULARMAP":"",l.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",l.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",l.roughnessMap?"#define USE_ROUGHNESSMAP":"",l.metalnessMap?"#define USE_METALNESSMAP":"",l.alphaMap?"#define USE_ALPHAMAP":"",l.alphaHash?"#define USE_ALPHAHASH":"",l.transmission?"#define USE_TRANSMISSION":"",l.transmissionMap?"#define USE_TRANSMISSIONMAP":"",l.thicknessMap?"#define USE_THICKNESSMAP":"",l.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",l.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",l.mapUv?"#define MAP_UV "+l.mapUv:"",l.alphaMapUv?"#define ALPHAMAP_UV "+l.alphaMapUv:"",l.lightMapUv?"#define LIGHTMAP_UV "+l.lightMapUv:"",l.aoMapUv?"#define AOMAP_UV "+l.aoMapUv:"",l.emissiveMapUv?"#define EMISSIVEMAP_UV "+l.emissiveMapUv:"",l.bumpMapUv?"#define BUMPMAP_UV "+l.bumpMapUv:"",l.normalMapUv?"#define NORMALMAP_UV "+l.normalMapUv:"",l.displacementMapUv?"#define DISPLACEMENTMAP_UV "+l.displacementMapUv:"",l.metalnessMapUv?"#define METALNESSMAP_UV "+l.metalnessMapUv:"",l.roughnessMapUv?"#define ROUGHNESSMAP_UV "+l.roughnessMapUv:"",l.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+l.anisotropyMapUv:"",l.clearcoatMapUv?"#define CLEARCOATMAP_UV "+l.clearcoatMapUv:"",l.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+l.clearcoatNormalMapUv:"",l.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+l.clearcoatRoughnessMapUv:"",l.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+l.iridescenceMapUv:"",l.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+l.iridescenceThicknessMapUv:"",l.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+l.sheenColorMapUv:"",l.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+l.sheenRoughnessMapUv:"",l.specularMapUv?"#define SPECULARMAP_UV "+l.specularMapUv:"",l.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+l.specularColorMapUv:"",l.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+l.specularIntensityMapUv:"",l.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+l.transmissionMapUv:"",l.thicknessMapUv?"#define THICKNESSMAP_UV "+l.thicknessMapUv:"",l.vertexTangents&&l.flatShading===!1?"#define USE_TANGENT":"",l.vertexColors?"#define USE_COLOR":"",l.vertexAlphas?"#define USE_COLOR_ALPHA":"",l.vertexUv1s?"#define USE_UV1":"",l.vertexUv2s?"#define USE_UV2":"",l.vertexUv3s?"#define USE_UV3":"",l.pointsUvs?"#define USE_POINTS_UV":"",l.flatShading?"#define FLAT_SHADED":"",l.skinning?"#define USE_SKINNING":"",l.morphTargets?"#define USE_MORPHTARGETS":"",l.morphNormals&&l.flatShading===!1?"#define USE_MORPHNORMALS":"",l.morphColors?"#define USE_MORPHCOLORS":"",l.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+l.morphTextureStride:"",l.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+l.morphTargetsCount:"",l.doubleSided?"#define DOUBLE_SIDED":"",l.flipSided?"#define FLIP_SIDED":"",l.shadowMapEnabled?"#define USE_SHADOWMAP":"",l.shadowMapEnabled?"#define "+d:"",l.sizeAttenuation?"#define USE_SIZEATTENUATION":"",l.numLightProbes>0?"#define USE_LIGHT_PROBES":"",l.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",l.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(L$).join(`
`),I=[Is(l),"#define SHADER_TYPE "+l.shaderType,"#define SHADER_NAME "+l.shaderName,f,l.useFog&&l.fog?"#define USE_FOG":"",l.useFog&&l.fogExp2?"#define FOG_EXP2":"",l.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",l.map?"#define USE_MAP":"",l.matcap?"#define USE_MATCAP":"",l.envMap?"#define USE_ENVMAP":"",l.envMap?"#define "+H:"",l.envMap?"#define "+c:"",l.envMap?"#define "+s:"",B?"#define CUBEUV_TEXEL_WIDTH "+B.texelWidth:"",B?"#define CUBEUV_TEXEL_HEIGHT "+B.texelHeight:"",B?"#define CUBEUV_MAX_MIP "+B.maxMip+".0":"",l.lightMap?"#define USE_LIGHTMAP":"",l.aoMap?"#define USE_AOMAP":"",l.bumpMap?"#define USE_BUMPMAP":"",l.normalMap?"#define USE_NORMALMAP":"",l.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",l.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",l.emissiveMap?"#define USE_EMISSIVEMAP":"",l.anisotropy?"#define USE_ANISOTROPY":"",l.anisotropyMap?"#define USE_ANISOTROPYMAP":"",l.clearcoat?"#define USE_CLEARCOAT":"",l.clearcoatMap?"#define USE_CLEARCOATMAP":"",l.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",l.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",l.dispersion?"#define USE_DISPERSION":"",l.iridescence?"#define USE_IRIDESCENCE":"",l.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",l.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",l.specularMap?"#define USE_SPECULARMAP":"",l.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",l.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",l.roughnessMap?"#define USE_ROUGHNESSMAP":"",l.metalnessMap?"#define USE_METALNESSMAP":"",l.alphaMap?"#define USE_ALPHAMAP":"",l.alphaTest?"#define USE_ALPHATEST":"",l.alphaHash?"#define USE_ALPHAHASH":"",l.sheen?"#define USE_SHEEN":"",l.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",l.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",l.transmission?"#define USE_TRANSMISSION":"",l.transmissionMap?"#define USE_TRANSMISSIONMAP":"",l.thicknessMap?"#define USE_THICKNESSMAP":"",l.vertexTangents&&l.flatShading===!1?"#define USE_TANGENT":"",l.vertexColors||l.instancingColor||l.batchingColor?"#define USE_COLOR":"",l.vertexAlphas?"#define USE_COLOR_ALPHA":"",l.vertexUv1s?"#define USE_UV1":"",l.vertexUv2s?"#define USE_UV2":"",l.vertexUv3s?"#define USE_UV3":"",l.pointsUvs?"#define USE_POINTS_UV":"",l.gradientMap?"#define USE_GRADIENTMAP":"",l.flatShading?"#define FLAT_SHADED":"",l.doubleSided?"#define DOUBLE_SIDED":"",l.flipSided?"#define FLIP_SIDED":"",l.shadowMapEnabled?"#define USE_SHADOWMAP":"",l.shadowMapEnabled?"#define "+d:"",l.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",l.numLightProbes>0?"#define USE_LIGHT_PROBES":"",l.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",l.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",l.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",l.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",l.toneMapping!==bt?"#define TONE_MAPPING":"",l.toneMapping!==bt?_e.tonemapping_pars_fragment:"",l.toneMapping!==bt?mo("toneMapping",l.toneMapping):"",l.dithering?"#define DITHERING":"",l.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,so("linearToOutputTexel",l.outputColorSpace),Bo(),l.useDepthPacking?"#define DEPTH_PACKING "+l.depthPacking:"",`
`].filter(L$).join(`
`)),n=aH(n),n=ss(n,l),n=ms(n,l),r=aH(r),r=ss(r,l),r=ms(r,l),n=Bs(n),r=Bs(r),l.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,o=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+o,I=["#define varying in",l.glslVersion===Td?"":"layout(location = 0) out highp vec4 pc_fragColor;",l.glslVersion===Td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+I);let R=N+o+n,u=N+I+r,v=ds(a,a.VERTEX_SHADER,R),E=ds(a,a.FRAGMENT_SHADER,u);a.attachShader(h,v),a.attachShader(h,E),l.index0AttributeName!==void 0?a.bindAttribLocation(h,0,l.index0AttributeName):l.morphTargets===!0&&a.bindAttribLocation(h,0,"position"),a.linkProgram(h);function M(J){if(i.debug.checkShaderErrors){let X=a.getProgramInfoLog(h)||"",C=a.getShaderInfoLog(v)||"",k=a.getShaderInfoLog(E)||"",w=X.trim(),x=C.trim(),ne=k.trim(),Y=!0,se=!0;if(a.getProgramParameter(h,a.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,h,v,E);else{let me=cs(a,v,"vertex"),he=cs(a,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(h,a.VALIDATE_STATUS)+`

Material Name: `+J.name+`
Material Type: `+J.type+`

Program Info Log: `+w+`
`+me+`
`+he)}else w!==""?console.warn("THREE.WebGLProgram: Program Info Log:",w):(x===""||ne==="")&&(se=!1);se&&(J.diagnostics={runnable:Y,programLog:w,vertexShader:{log:x,prefix:o},fragmentShader:{log:ne,prefix:I}})}a.deleteShader(v),a.deleteShader(E),S=new Ja(a,h),D=fo(a,h)}let S;this.getUniforms=function(){return S===void 0&&M(this),S};let D;this.getAttributes=function(){return D===void 0&&M(this),D};let p=l.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return p===!1&&(p=a.getProgramParameter(h,no)),p},this.destroy=function(){t.releaseStatesOfProgram(this),a.deleteProgram(h),this.program=void 0},this.type=l.shaderType,this.name=l.shaderName,this.id=ro++,this.cacheKey=e,this.usedTimes=1,this.program=h,this.vertexShader=v,this.fragmentShader=E,this}var Ko=0,$H=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let l=e.vertexShader,t=e.fragmentShader,a=this._getShaderStage(l),$=this._getShaderStage(t),n=this._getShaderCacheForMaterial(e);return n.has(a)===!1&&(n.add(a),a.usedTimes++),n.has($)===!1&&(n.add($),$.usedTimes++),this}remove(e){let l=this.materialCache.get(e);for(let t of l)t.usedTimes--,t.usedTimes===0&&this.shaderCache.delete(t.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let l=this.materialCache,t=l.get(e);return t===void 0&&(t=new Set,l.set(e,t)),t}_getShaderStage(e){let l=this.shaderCache,t=l.get(e);return t===void 0&&(t=new nH(e),l.set(e,t)),t}},nH=class{constructor(e){this.id=Ko++,this.code=e,this.usedTimes=0}};function Mo(i,e,l,t,a,$,n){let r=new ha,d=new $H,H=new Set,c=[],s=a.logarithmicDepthBuffer,B=a.vertexTextures,m=a.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(D){return H.add(D),D===0?"uv":`uv${D}`}function o(D,p,J,X,C){let k=X.fog,w=C.geometry,x=D.isMeshStandardMaterial?X.environment:null,ne=(D.isMeshStandardMaterial?l:e).get(D.envMap||x),Y=ne&&ne.mapping===u$?ne.image.height:null,se=f[D.type];D.precision!==null&&(m=a.getMaxPrecision(D.precision),m!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",m,"instead."));let me=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,he=me!==void 0?me.length:0,Se=0;w.morphAttributes.position!==void 0&&(Se=1),w.morphAttributes.normal!==void 0&&(Se=2),w.morphAttributes.color!==void 0&&(Se=3);let ye,Ke,ke,z;if(se){let xe=Kt[se];ye=xe.vertexShader,Ke=xe.fragmentShader}else ye=D.vertexShader,Ke=D.fragmentShader,d.update(D),ke=d.getVertexShaderID(D),z=d.getFragmentShaderID(D);let te=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Je=C.isInstancedMesh===!0,Le=C.isBatchedMesh===!0,je=!!D.map,Ue=!!D.matcap,K=!!ne,le=!!D.aoMap,ee=!!D.lightMap,O=!!D.bumpMap,G=!!D.normalMap,oe=!!D.displacementMap,de=!!D.emissiveMap,Be=!!D.metalnessMap,Pe=!!D.roughnessMap,Xe=D.anisotropy>0,L=D.clearcoat>0,F=D.dispersion>0,b=D.iridescence>0,T=D.sheen>0,ie=D.transmission>0,_=Xe&&!!D.anisotropyMap,j=L&&!!D.clearcoatMap,V=L&&!!D.clearcoatNormalMap,$e=L&&!!D.clearcoatRoughnessMap,fe=b&&!!D.iridescenceMap,U=b&&!!D.iridescenceThicknessMap,Fe=T&&!!D.sheenColorMap,ve=T&&!!D.sheenRoughnessMap,Re=!!D.specularMap,ue=!!D.specularColorMap,Ce=!!D.specularIntensityMap,g=ie&&!!D.transmissionMap,ae=ie&&!!D.thicknessMap,He=!!D.gradientMap,pe=!!D.alphaMap,re=D.alphaTest>0,W=!!D.alphaHash,Ee=!!D.extensions,Qe=bt;D.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Qe=i.toneMapping);let Oe={shaderID:se,shaderType:D.type,shaderName:D.name,vertexShader:ye,fragmentShader:Ke,defines:D.defines,customVertexShaderID:ke,customFragmentShaderID:z,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:m,batching:Le,batchingColor:Le&&C._colorsTexture!==null,instancing:Je,instancingColor:Je&&C.instanceColor!==null,instancingMorph:Je&&C.morphTexture!==null,supportsVertexTextures:B,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Li,alphaToCoverage:!!D.alphaToCoverage,map:je,matcap:Ue,envMap:K,envMapMode:K&&ne.mapping,envMapCubeUVHeight:Y,aoMap:le,lightMap:ee,bumpMap:O,normalMap:G,displacementMap:B&&oe,emissiveMap:de,normalMapObjectSpace:G&&D.normalMapType===Zc,normalMapTangentSpace:G&&D.normalMapType===Sc,metalnessMap:Be,roughnessMap:Pe,anisotropy:Xe,anisotropyMap:_,clearcoat:L,clearcoatMap:j,clearcoatNormalMap:V,clearcoatRoughnessMap:$e,dispersion:F,iridescence:b,iridescenceMap:fe,iridescenceThicknessMap:U,sheen:T,sheenColorMap:Fe,sheenRoughnessMap:ve,specularMap:Re,specularColorMap:ue,specularIntensityMap:Ce,transmission:ie,transmissionMap:g,thicknessMap:ae,gradientMap:He,opaque:D.transparent===!1&&D.blending===Ri&&D.alphaToCoverage===!1,alphaMap:pe,alphaTest:re,alphaHash:W,combine:D.combine,mapUv:je&&h(D.map.channel),aoMapUv:le&&h(D.aoMap.channel),lightMapUv:ee&&h(D.lightMap.channel),bumpMapUv:O&&h(D.bumpMap.channel),normalMapUv:G&&h(D.normalMap.channel),displacementMapUv:oe&&h(D.displacementMap.channel),emissiveMapUv:de&&h(D.emissiveMap.channel),metalnessMapUv:Be&&h(D.metalnessMap.channel),roughnessMapUv:Pe&&h(D.roughnessMap.channel),anisotropyMapUv:_&&h(D.anisotropyMap.channel),clearcoatMapUv:j&&h(D.clearcoatMap.channel),clearcoatNormalMapUv:V&&h(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$e&&h(D.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&h(D.iridescenceMap.channel),iridescenceThicknessMapUv:U&&h(D.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&h(D.sheenColorMap.channel),sheenRoughnessMapUv:ve&&h(D.sheenRoughnessMap.channel),specularMapUv:Re&&h(D.specularMap.channel),specularColorMapUv:ue&&h(D.specularColorMap.channel),specularIntensityMapUv:Ce&&h(D.specularIntensityMap.channel),transmissionMapUv:g&&h(D.transmissionMap.channel),thicknessMapUv:ae&&h(D.thicknessMap.channel),alphaMapUv:pe&&h(D.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(G||Xe),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!w.attributes.uv&&(je||pe),fog:!!k,useFog:D.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:D.flatShading===!0&&D.wireframe===!1,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:s,reversedDepthBuffer:Ae,skinning:C.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Se,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbes:p.numLightProbes,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:D.dithering,shadowMapEnabled:i.shadowMap.enabled&&J.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qe,decodeVideoTexture:je&&D.map.isVideoTexture===!0&&ll.getTransfer(D.map.colorSpace)===$l,decodeVideoTextureEmissive:de&&D.emissiveMap.isVideoTexture===!0&&ll.getTransfer(D.emissiveMap.colorSpace)===$l,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===vl,flipSided:D.side===kl,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:Ee&&D.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&D.extensions.multiDraw===!0||Le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return Oe.vertexUv1s=H.has(1),Oe.vertexUv2s=H.has(2),Oe.vertexUv3s=H.has(3),H.clear(),Oe}function I(D){let p=[];if(D.shaderID?p.push(D.shaderID):(p.push(D.customVertexShaderID),p.push(D.customFragmentShaderID)),D.defines!==void 0)for(let J in D.defines)p.push(J),p.push(D.defines[J]);return D.isRawShaderMaterial===!1&&(N(p,D),R(p,D),p.push(i.outputColorSpace)),p.push(D.customProgramCacheKey),p.join()}function N(D,p){D.push(p.precision),D.push(p.outputColorSpace),D.push(p.envMapMode),D.push(p.envMapCubeUVHeight),D.push(p.mapUv),D.push(p.alphaMapUv),D.push(p.lightMapUv),D.push(p.aoMapUv),D.push(p.bumpMapUv),D.push(p.normalMapUv),D.push(p.displacementMapUv),D.push(p.emissiveMapUv),D.push(p.metalnessMapUv),D.push(p.roughnessMapUv),D.push(p.anisotropyMapUv),D.push(p.clearcoatMapUv),D.push(p.clearcoatNormalMapUv),D.push(p.clearcoatRoughnessMapUv),D.push(p.iridescenceMapUv),D.push(p.iridescenceThicknessMapUv),D.push(p.sheenColorMapUv),D.push(p.sheenRoughnessMapUv),D.push(p.specularMapUv),D.push(p.specularColorMapUv),D.push(p.specularIntensityMapUv),D.push(p.transmissionMapUv),D.push(p.thicknessMapUv),D.push(p.combine),D.push(p.fogExp2),D.push(p.sizeAttenuation),D.push(p.morphTargetsCount),D.push(p.morphAttributeCount),D.push(p.numDirLights),D.push(p.numPointLights),D.push(p.numSpotLights),D.push(p.numSpotLightMaps),D.push(p.numHemiLights),D.push(p.numRectAreaLights),D.push(p.numDirLightShadows),D.push(p.numPointLightShadows),D.push(p.numSpotLightShadows),D.push(p.numSpotLightShadowsWithMaps),D.push(p.numLightProbes),D.push(p.shadowMapType),D.push(p.toneMapping),D.push(p.numClippingPlanes),D.push(p.numClipIntersection),D.push(p.depthPacking)}function R(D,p){r.disableAll(),p.supportsVertexTextures&&r.enable(0),p.instancing&&r.enable(1),p.instancingColor&&r.enable(2),p.instancingMorph&&r.enable(3),p.matcap&&r.enable(4),p.envMap&&r.enable(5),p.normalMapObjectSpace&&r.enable(6),p.normalMapTangentSpace&&r.enable(7),p.clearcoat&&r.enable(8),p.iridescence&&r.enable(9),p.alphaTest&&r.enable(10),p.vertexColors&&r.enable(11),p.vertexAlphas&&r.enable(12),p.vertexUv1s&&r.enable(13),p.vertexUv2s&&r.enable(14),p.vertexUv3s&&r.enable(15),p.vertexTangents&&r.enable(16),p.anisotropy&&r.enable(17),p.alphaHash&&r.enable(18),p.batching&&r.enable(19),p.dispersion&&r.enable(20),p.batchingColor&&r.enable(21),p.gradientMap&&r.enable(22),D.push(r.mask),r.disableAll(),p.fog&&r.enable(0),p.useFog&&r.enable(1),p.flatShading&&r.enable(2),p.logarithmicDepthBuffer&&r.enable(3),p.reversedDepthBuffer&&r.enable(4),p.skinning&&r.enable(5),p.morphTargets&&r.enable(6),p.morphNormals&&r.enable(7),p.morphColors&&r.enable(8),p.premultipliedAlpha&&r.enable(9),p.shadowMapEnabled&&r.enable(10),p.doubleSided&&r.enable(11),p.flipSided&&r.enable(12),p.useDepthPacking&&r.enable(13),p.dithering&&r.enable(14),p.transmission&&r.enable(15),p.sheen&&r.enable(16),p.opaque&&r.enable(17),p.pointsUvs&&r.enable(18),p.decodeVideoTexture&&r.enable(19),p.decodeVideoTextureEmissive&&r.enable(20),p.alphaToCoverage&&r.enable(21),D.push(r.mask)}function u(D){let p=f[D.type],J;if(p){let X=Kt[p];J=kc.clone(X.uniforms)}else J=D.uniforms;return J}function v(D,p){let J;for(let X=0,C=c.length;X<C;X++){let k=c[X];if(k.cacheKey===p){J=k,++J.usedTimes;break}}return J===void 0&&(J=new Eo(i,p,D,$),c.push(J)),J}function E(D){if(--D.usedTimes===0){let p=c.indexOf(D);c[p]=c[c.length-1],c.pop(),D.destroy()}}function M(D){d.remove(D)}function S(){d.dispose()}return{getParameters:o,getProgramCacheKey:I,getUniforms:u,acquireProgram:v,releaseProgram:E,releaseShaderCache:M,programs:c,dispose:S}}function Jo(){let i=new WeakMap;function e(n){return i.has(n)}function l(n){let r=i.get(n);return r===void 0&&(r={},i.set(n,r)),r}function t(n){i.delete(n)}function a(n,r,d){i.get(n)[r]=d}function $(){i=new WeakMap}return{has:e,get:l,remove:t,update:a,dispose:$}}function So(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function os(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fs(){let i=[],e=0,l=[],t=[],a=[];function $(){e=0,l.length=0,t.length=0,a.length=0}function n(s,B,m,f,h,o){let I=i[e];return I===void 0?(I={id:s.id,object:s,geometry:B,material:m,groupOrder:f,renderOrder:s.renderOrder,z:h,group:o},i[e]=I):(I.id=s.id,I.object=s,I.geometry=B,I.material=m,I.groupOrder=f,I.renderOrder=s.renderOrder,I.z=h,I.group=o),e++,I}function r(s,B,m,f,h,o){let I=n(s,B,m,f,h,o);m.transmission>0?t.push(I):m.transparent===!0?a.push(I):l.push(I)}function d(s,B,m,f,h,o){let I=n(s,B,m,f,h,o);m.transmission>0?t.unshift(I):m.transparent===!0?a.unshift(I):l.unshift(I)}function H(s,B){l.length>1&&l.sort(s||So),t.length>1&&t.sort(B||os),a.length>1&&a.sort(B||os)}function c(){for(let s=e,B=i.length;s<B;s++){let m=i[s];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:l,transmissive:t,transparent:a,init:$,push:r,unshift:d,finish:c,sort:H}}function Zo(){let i=new WeakMap;function e(t,a){let $=i.get(t),n;return $===void 0?(n=new fs,i.set(t,[n])):a>=$.length?(n=new fs,$.push(n)):n=$[a],n}function l(){i=new WeakMap}return{get:e,dispose:l}}function go(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let l;switch(e.type){case"DirectionalLight":l={direction:new Z,color:new el};break;case"SpotLight":l={position:new Z,direction:new Z,color:new el,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":l={position:new Z,color:new el,distance:0,decay:0};break;case"HemisphereLight":l={direction:new Z,skyColor:new el,groundColor:new el};break;case"RectAreaLight":l={color:new el,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[e.id]=l,l}}}function Xo(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let l;switch(e.type){case"DirectionalLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=l,l}}}var jo=0;function Po(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Qo(i){let e=new go,l=Xo(),t={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let H=0;H<9;H++)t.probe.push(new Z);let a=new Z,$=new Il,n=new Il;function r(H){let c=0,s=0,B=0;for(let D=0;D<9;D++)t.probe[D].set(0,0,0);let m=0,f=0,h=0,o=0,I=0,N=0,R=0,u=0,v=0,E=0,M=0;H.sort(Po);for(let D=0,p=H.length;D<p;D++){let J=H[D],X=J.color,C=J.intensity,k=J.distance,w=J.shadow&&J.shadow.map?J.shadow.map.texture:null;if(J.isAmbientLight)c+=X.r*C,s+=X.g*C,B+=X.b*C;else if(J.isLightProbe){for(let x=0;x<9;x++)t.probe[x].addScaledVector(J.sh.coefficients[x],C);M++}else if(J.isDirectionalLight){let x=e.get(J);if(x.color.copy(J.color).multiplyScalar(J.intensity),J.castShadow){let ne=J.shadow,Y=l.get(J);Y.shadowIntensity=ne.intensity,Y.shadowBias=ne.bias,Y.shadowNormalBias=ne.normalBias,Y.shadowRadius=ne.radius,Y.shadowMapSize=ne.mapSize,t.directionalShadow[m]=Y,t.directionalShadowMap[m]=w,t.directionalShadowMatrix[m]=J.shadow.matrix,N++}t.directional[m]=x,m++}else if(J.isSpotLight){let x=e.get(J);x.position.setFromMatrixPosition(J.matrixWorld),x.color.copy(X).multiplyScalar(C),x.distance=k,x.coneCos=Math.cos(J.angle),x.penumbraCos=Math.cos(J.angle*(1-J.penumbra)),x.decay=J.decay,t.spot[h]=x;let ne=J.shadow;if(J.map&&(t.spotLightMap[v]=J.map,v++,ne.updateMatrices(J),J.castShadow&&E++),t.spotLightMatrix[h]=ne.matrix,J.castShadow){let Y=l.get(J);Y.shadowIntensity=ne.intensity,Y.shadowBias=ne.bias,Y.shadowNormalBias=ne.normalBias,Y.shadowRadius=ne.radius,Y.shadowMapSize=ne.mapSize,t.spotShadow[h]=Y,t.spotShadowMap[h]=w,u++}h++}else if(J.isRectAreaLight){let x=e.get(J);x.color.copy(X).multiplyScalar(C),x.halfWidth.set(J.width*.5,0,0),x.halfHeight.set(0,J.height*.5,0),t.rectArea[o]=x,o++}else if(J.isPointLight){let x=e.get(J);if(x.color.copy(J.color).multiplyScalar(J.intensity),x.distance=J.distance,x.decay=J.decay,J.castShadow){let ne=J.shadow,Y=l.get(J);Y.shadowIntensity=ne.intensity,Y.shadowBias=ne.bias,Y.shadowNormalBias=ne.normalBias,Y.shadowRadius=ne.radius,Y.shadowMapSize=ne.mapSize,Y.shadowCameraNear=ne.camera.near,Y.shadowCameraFar=ne.camera.far,t.pointShadow[f]=Y,t.pointShadowMap[f]=w,t.pointShadowMatrix[f]=J.shadow.matrix,R++}t.point[f]=x,f++}else if(J.isHemisphereLight){let x=e.get(J);x.skyColor.copy(J.color).multiplyScalar(C),x.groundColor.copy(J.groundColor).multiplyScalar(C),t.hemi[I]=x,I++}}o>0&&(i.has("OES_texture_float_linear")===!0?(t.rectAreaLTC1=De.LTC_FLOAT_1,t.rectAreaLTC2=De.LTC_FLOAT_2):(t.rectAreaLTC1=De.LTC_HALF_1,t.rectAreaLTC2=De.LTC_HALF_2)),t.ambient[0]=c,t.ambient[1]=s,t.ambient[2]=B;let S=t.hash;(S.directionalLength!==m||S.pointLength!==f||S.spotLength!==h||S.rectAreaLength!==o||S.hemiLength!==I||S.numDirectionalShadows!==N||S.numPointShadows!==R||S.numSpotShadows!==u||S.numSpotMaps!==v||S.numLightProbes!==M)&&(t.directional.length=m,t.spot.length=h,t.rectArea.length=o,t.point.length=f,t.hemi.length=I,t.directionalShadow.length=N,t.directionalShadowMap.length=N,t.pointShadow.length=R,t.pointShadowMap.length=R,t.spotShadow.length=u,t.spotShadowMap.length=u,t.directionalShadowMatrix.length=N,t.pointShadowMatrix.length=R,t.spotLightMatrix.length=u+v-E,t.spotLightMap.length=v,t.numSpotLightShadowsWithMaps=E,t.numLightProbes=M,S.directionalLength=m,S.pointLength=f,S.spotLength=h,S.rectAreaLength=o,S.hemiLength=I,S.numDirectionalShadows=N,S.numPointShadows=R,S.numSpotShadows=u,S.numSpotMaps=v,S.numLightProbes=M,t.version=jo++)}function d(H,c){let s=0,B=0,m=0,f=0,h=0,o=c.matrixWorldInverse;for(let I=0,N=H.length;I<N;I++){let R=H[I];if(R.isDirectionalLight){let u=t.directional[s];u.direction.setFromMatrixPosition(R.matrixWorld),a.setFromMatrixPosition(R.target.matrixWorld),u.direction.sub(a),u.direction.transformDirection(o),s++}else if(R.isSpotLight){let u=t.spot[m];u.position.setFromMatrixPosition(R.matrixWorld),u.position.applyMatrix4(o),u.direction.setFromMatrixPosition(R.matrixWorld),a.setFromMatrixPosition(R.target.matrixWorld),u.direction.sub(a),u.direction.transformDirection(o),m++}else if(R.isRectAreaLight){let u=t.rectArea[f];u.position.setFromMatrixPosition(R.matrixWorld),u.position.applyMatrix4(o),n.identity(),$.copy(R.matrixWorld),$.premultiply(o),n.extractRotation($),u.halfWidth.set(R.width*.5,0,0),u.halfHeight.set(0,R.height*.5,0),u.halfWidth.applyMatrix4(n),u.halfHeight.applyMatrix4(n),f++}else if(R.isPointLight){let u=t.point[B];u.position.setFromMatrixPosition(R.matrixWorld),u.position.applyMatrix4(o),B++}else if(R.isHemisphereLight){let u=t.hemi[h];u.direction.setFromMatrixPosition(R.matrixWorld),u.direction.transformDirection(o),h++}}}return{setup:r,setupView:d,state:t}}function hs(i){let e=new Qo(i),l=[],t=[];function a(c){H.camera=c,l.length=0,t.length=0}function $(c){l.push(c)}function n(c){t.push(c)}function r(){e.setup(l)}function d(c){e.setupView(l,c)}let H={lightsArray:l,shadowsArray:t,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:H,setupLights:r,setupLightsView:d,pushLight:$,pushShadow:n}}function bo(i){let e=new WeakMap;function l(a,$=0){let n=e.get(a),r;return n===void 0?(r=new hs(i),e.set(a,[r])):$>=n.length?(r=new hs(i),n.push(r)):r=n[$],r}function t(){e=new WeakMap}return{get:l,dispose:t}}var Co=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,To=`uniform sampler2D shadow_pass;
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
}`;function yo(i,e,l){let t=new Oa,a=new ce,$=new ce,n=new ol,r=new Aa({depthPacking:Jc}),d=new vn,H={},c=l.maxTextureSize,s={[Ft]:kl,[kl]:Ft,[vl]:vl},B=new sl({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Co,fragmentShader:To}),m=B.clone();m.defines.HORIZONTAL_PASS=1;let f=new fl;f.setAttribute("position",new Wl(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new cl(f,B),o=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vd;let I=this.type;this.render=function(E,M,S){if(o.enabled===!1||o.autoUpdate===!1&&o.needsUpdate===!1||E.length===0)return;let D=i.getRenderTarget(),p=i.getActiveCubeFace(),J=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Qt),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let C=I!==Lt&&this.type===Lt,k=I===Lt&&this.type!==Lt;for(let w=0,x=E.length;w<x;w++){let ne=E[w],Y=ne.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;a.copy(Y.mapSize);let se=Y.getFrameExtents();if(a.multiply(se),$.copy(Y.mapSize),(a.x>c||a.y>c)&&(a.x>c&&($.x=Math.floor(c/se.x),a.x=$.x*se.x,Y.mapSize.x=$.x),a.y>c&&($.y=Math.floor(c/se.y),a.y=$.y*se.y,Y.mapSize.y=$.y)),Y.map===null||C===!0||k===!0){let he=this.type!==Lt?{minFilter:Tl,magFilter:Tl}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Ht(a.x,a.y,he),Y.map.texture.name=ne.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let me=Y.getViewportCount();for(let he=0;he<me;he++){let Se=Y.getViewport(he);n.set($.x*Se.x,$.y*Se.y,$.x*Se.z,$.y*Se.w),X.viewport(n),Y.updateMatrices(ne,he),t=Y.getFrustum(),u(M,S,Y.camera,ne,this.type)}Y.isPointLightShadow!==!0&&this.type===Lt&&N(Y,S),Y.needsUpdate=!1}I=this.type,o.needsUpdate=!1,i.setRenderTarget(D,p,J)};function N(E,M){let S=e.update(h);B.defines.VSM_SAMPLES!==E.blurSamples&&(B.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,B.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ht(a.x,a.y)),B.uniforms.shadow_pass.value=E.map.texture,B.uniforms.resolution.value=E.mapSize,B.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(M,null,S,B,h,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(M,null,S,m,h,null)}function R(E,M,S,D){let p=null,J=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(J!==void 0)p=J;else if(p=S.isPointLight===!0?d:r,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let X=p.uuid,C=M.uuid,k=H[X];k===void 0&&(k={},H[X]=k);let w=k[C];w===void 0&&(w=p.clone(),k[C]=w,M.addEventListener("dispose",v)),p=w}if(p.visible=M.visible,p.wireframe=M.wireframe,D===Lt?p.side=M.shadowSide!==null?M.shadowSide:M.side:p.side=M.shadowSide!==null?M.shadowSide:s[M.side],p.alphaMap=M.alphaMap,p.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,p.map=M.map,p.clipShadows=M.clipShadows,p.clippingPlanes=M.clippingPlanes,p.clipIntersection=M.clipIntersection,p.displacementMap=M.displacementMap,p.displacementScale=M.displacementScale,p.displacementBias=M.displacementBias,p.wireframeLinewidth=M.wireframeLinewidth,p.linewidth=M.linewidth,S.isPointLight===!0&&p.isMeshDistanceMaterial===!0){let X=i.properties.get(p);X.light=S}return p}function u(E,M,S,D,p){if(E.visible===!1)return;if(E.layers.test(M.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&p===Lt)&&(!E.frustumCulled||t.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let C=e.update(E),k=E.material;if(Array.isArray(k)){let w=C.groups;for(let x=0,ne=w.length;x<ne;x++){let Y=w[x],se=k[Y.materialIndex];if(se&&se.visible){let me=R(E,se,D,p);E.onBeforeShadow(i,E,M,S,C,me,Y),i.renderBufferDirect(S,null,C,me,E,Y),E.onAfterShadow(i,E,M,S,C,me,Y)}}}else if(k.visible){let w=R(E,k,D,p);E.onBeforeShadow(i,E,M,S,C,w,null),i.renderBufferDirect(S,null,C,w,E,null),E.onAfterShadow(i,E,M,S,C,w,null)}}let X=E.children;for(let C=0,k=X.length;C<k;C++)u(X[C],M,S,D,p)}function v(E){E.target.removeEventListener("dispose",v);for(let S in H){let D=H[S],p=E.target.uuid;p in D&&(D[p].dispose(),delete D[p])}}}var qo={[Qn]:bn,[Cn]:qn,[Tn]:kn,[Ni]:yn,[bn]:Qn,[qn]:Cn,[kn]:Tn,[yn]:Ni};function ko(i,e){function l(){let g=!1,ae=new ol,He=null,pe=new ol(0,0,0,0);return{setMask:function(re){He!==re&&!g&&(i.colorMask(re,re,re,re),He=re)},setLocked:function(re){g=re},setClear:function(re,W,Ee,Qe,Oe){Oe===!0&&(re*=Qe,W*=Qe,Ee*=Qe),ae.set(re,W,Ee,Qe),pe.equals(ae)===!1&&(i.clearColor(re,W,Ee,Qe),pe.copy(ae))},reset:function(){g=!1,He=null,pe.set(-1,0,0,0)}}}function t(){let g=!1,ae=!1,He=null,pe=null,re=null;return{setReversed:function(W){if(ae!==W){let Ee=e.get("EXT_clip_control");W?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),ae=W;let Qe=re;re=null,this.setClear(Qe)}},getReversed:function(){return ae},setTest:function(W){W?te(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(W){He!==W&&!g&&(i.depthMask(W),He=W)},setFunc:function(W){if(ae&&(W=qo[W]),pe!==W){switch(W){case Qn:i.depthFunc(i.NEVER);break;case bn:i.depthFunc(i.ALWAYS);break;case Cn:i.depthFunc(i.LESS);break;case Ni:i.depthFunc(i.LEQUAL);break;case Tn:i.depthFunc(i.EQUAL);break;case yn:i.depthFunc(i.GEQUAL);break;case qn:i.depthFunc(i.GREATER);break;case kn:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=W}},setLocked:function(W){g=W},setClear:function(W){re!==W&&(ae&&(W=1-W),i.clearDepth(W),re=W)},reset:function(){g=!1,He=null,pe=null,re=null,ae=!1}}}function a(){let g=!1,ae=null,He=null,pe=null,re=null,W=null,Ee=null,Qe=null,Oe=null;return{setTest:function(xe){g||(xe?te(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(xe){ae!==xe&&!g&&(i.stencilMask(xe),ae=xe)},setFunc:function(xe,Jt,Dt){(He!==xe||pe!==Jt||re!==Dt)&&(i.stencilFunc(xe,Jt,Dt),He=xe,pe=Jt,re=Dt)},setOp:function(xe,Jt,Dt){(W!==xe||Ee!==Jt||Qe!==Dt)&&(i.stencilOp(xe,Jt,Dt),W=xe,Ee=Jt,Qe=Dt)},setLocked:function(xe){g=xe},setClear:function(xe){Oe!==xe&&(i.clearStencil(xe),Oe=xe)},reset:function(){g=!1,ae=null,He=null,pe=null,re=null,W=null,Ee=null,Qe=null,Oe=null}}}let $=new l,n=new t,r=new a,d=new WeakMap,H=new WeakMap,c={},s={},B=new WeakMap,m=[],f=null,h=!1,o=null,I=null,N=null,R=null,u=null,v=null,E=null,M=new el(0,0,0),S=0,D=!1,p=null,J=null,X=null,C=null,k=null,w=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),x=!1,ne=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Y)[1]),x=ne>=1):Y.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),x=ne>=2);let se=null,me={},he=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),ye=new ol().fromArray(he),Ke=new ol().fromArray(Se);function ke(g,ae,He,pe){let re=new Uint8Array(4),W=i.createTexture();i.bindTexture(g,W),i.texParameteri(g,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(g,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<He;Ee++)g===i.TEXTURE_3D||g===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(ae+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return W}let z={};z[i.TEXTURE_2D]=ke(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=ke(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=ke(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=ke(i.TEXTURE_3D,i.TEXTURE_3D,1,1),$.setClear(0,0,0,1),n.setClear(1),r.setClear(0),te(i.DEPTH_TEST),n.setFunc(Ni),O(!1),G(Ld),te(i.CULL_FACE),le(Qt);function te(g){c[g]!==!0&&(i.enable(g),c[g]=!0)}function Ae(g){c[g]!==!1&&(i.disable(g),c[g]=!1)}function Je(g,ae){return s[g]!==ae?(i.bindFramebuffer(g,ae),s[g]=ae,g===i.DRAW_FRAMEBUFFER&&(s[i.FRAMEBUFFER]=ae),g===i.FRAMEBUFFER&&(s[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function Le(g,ae){let He=m,pe=!1;if(g){He=B.get(ae),He===void 0&&(He=[],B.set(ae,He));let re=g.textures;if(He.length!==re.length||He[0]!==i.COLOR_ATTACHMENT0){for(let W=0,Ee=re.length;W<Ee;W++)He[W]=i.COLOR_ATTACHMENT0+W;He.length=re.length,pe=!0}}else He[0]!==i.BACK&&(He[0]=i.BACK,pe=!0);pe&&i.drawBuffers(He)}function je(g){return f!==g?(i.useProgram(g),f=g,!0):!1}let Ue={[Wt]:i.FUNC_ADD,[tc]:i.FUNC_SUBTRACT,[ic]:i.FUNC_REVERSE_SUBTRACT};Ue[ac]=i.MIN,Ue[$c]=i.MAX;let K={[nc]:i.ZERO,[rc]:i.ONE,[dc]:i.SRC_COLOR,[cn]:i.SRC_ALPHA,[Ic]:i.SRC_ALPHA_SATURATE,[mc]:i.DST_COLOR,[cc]:i.DST_ALPHA,[Hc]:i.ONE_MINUS_SRC_COLOR,[sn]:i.ONE_MINUS_SRC_ALPHA,[Bc]:i.ONE_MINUS_DST_COLOR,[sc]:i.ONE_MINUS_DST_ALPHA,[oc]:i.CONSTANT_COLOR,[fc]:i.ONE_MINUS_CONSTANT_COLOR,[hc]:i.CONSTANT_ALPHA,[Fc]:i.ONE_MINUS_CONSTANT_ALPHA};function le(g,ae,He,pe,re,W,Ee,Qe,Oe,xe){if(g===Qt){h===!0&&(Ae(i.BLEND),h=!1);return}if(h===!1&&(te(i.BLEND),h=!0),g!==lc){if(g!==o||xe!==D){if((I!==Wt||u!==Wt)&&(i.blendEquation(i.FUNC_ADD),I=Wt,u=Wt),xe)switch(g){case Ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case F$:i.blendFunc(i.ONE,i.ONE);break;case Ed:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",g);break}else switch(g){case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case F$:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ed:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",g);break}N=null,R=null,v=null,E=null,M.set(0,0,0),S=0,o=g,D=xe}return}re=re||ae,W=W||He,Ee=Ee||pe,(ae!==I||re!==u)&&(i.blendEquationSeparate(Ue[ae],Ue[re]),I=ae,u=re),(He!==N||pe!==R||W!==v||Ee!==E)&&(i.blendFuncSeparate(K[He],K[pe],K[W],K[Ee]),N=He,R=pe,v=W,E=Ee),(Qe.equals(M)===!1||Oe!==S)&&(i.blendColor(Qe.r,Qe.g,Qe.b,Oe),M.copy(Qe),S=Oe),o=g,D=!1}function ee(g,ae){g.side===vl?Ae(i.CULL_FACE):te(i.CULL_FACE);let He=g.side===kl;ae&&(He=!He),O(He),g.blending===Ri&&g.transparent===!1?le(Qt):le(g.blending,g.blendEquation,g.blendSrc,g.blendDst,g.blendEquationAlpha,g.blendSrcAlpha,g.blendDstAlpha,g.blendColor,g.blendAlpha,g.premultipliedAlpha),n.setFunc(g.depthFunc),n.setTest(g.depthTest),n.setMask(g.depthWrite),$.setMask(g.colorWrite);let pe=g.stencilWrite;r.setTest(pe),pe&&(r.setMask(g.stencilWriteMask),r.setFunc(g.stencilFunc,g.stencilRef,g.stencilFuncMask),r.setOp(g.stencilFail,g.stencilZFail,g.stencilZPass)),de(g.polygonOffset,g.polygonOffsetFactor,g.polygonOffsetUnits),g.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function O(g){p!==g&&(g?i.frontFace(i.CW):i.frontFace(i.CCW),p=g)}function G(g){g!==WH?(te(i.CULL_FACE),g!==J&&(g===Ld?i.cullFace(i.BACK):g===OH?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),J=g}function oe(g){g!==X&&(x&&i.lineWidth(g),X=g)}function de(g,ae,He){g?(te(i.POLYGON_OFFSET_FILL),(C!==ae||k!==He)&&(i.polygonOffset(ae,He),C=ae,k=He)):Ae(i.POLYGON_OFFSET_FILL)}function Be(g){g?te(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function Pe(g){g===void 0&&(g=i.TEXTURE0+w-1),se!==g&&(i.activeTexture(g),se=g)}function Xe(g,ae,He){He===void 0&&(se===null?He=i.TEXTURE0+w-1:He=se);let pe=me[He];pe===void 0&&(pe={type:void 0,texture:void 0},me[He]=pe),(pe.type!==g||pe.texture!==ae)&&(se!==He&&(i.activeTexture(He),se=He),i.bindTexture(g,ae||z[g]),pe.type=g,pe.texture=ae)}function L(){let g=me[se];g!==void 0&&g.type!==void 0&&(i.bindTexture(g.type,null),g.type=void 0,g.texture=void 0)}function F(){try{i.compressedTexImage2D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function b(){try{i.compressedTexImage3D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function T(){try{i.texSubImage2D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function ie(){try{i.texSubImage3D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function _(){try{i.compressedTexSubImage2D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function j(){try{i.compressedTexSubImage3D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function V(){try{i.texStorage2D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function $e(){try{i.texStorage3D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function fe(){try{i.texImage2D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function U(){try{i.texImage3D(...arguments)}catch(g){console.error("THREE.WebGLState:",g)}}function Fe(g){ye.equals(g)===!1&&(i.scissor(g.x,g.y,g.z,g.w),ye.copy(g))}function ve(g){Ke.equals(g)===!1&&(i.viewport(g.x,g.y,g.z,g.w),Ke.copy(g))}function Re(g,ae){let He=H.get(ae);He===void 0&&(He=new WeakMap,H.set(ae,He));let pe=He.get(g);pe===void 0&&(pe=i.getUniformBlockIndex(ae,g.name),He.set(g,pe))}function ue(g,ae){let pe=H.get(ae).get(g);d.get(ae)!==pe&&(i.uniformBlockBinding(ae,pe,g.__bindingPointIndex),d.set(ae,pe))}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},se=null,me={},s={},B=new WeakMap,m=[],f=null,h=!1,o=null,I=null,N=null,R=null,u=null,v=null,E=null,M=new el(0,0,0),S=0,D=!1,p=null,J=null,X=null,C=null,k=null,ye.set(0,0,i.canvas.width,i.canvas.height),Ke.set(0,0,i.canvas.width,i.canvas.height),$.reset(),n.reset(),r.reset()}return{buffers:{color:$,depth:n,stencil:r},enable:te,disable:Ae,bindFramebuffer:Je,drawBuffers:Le,useProgram:je,setBlending:le,setMaterial:ee,setFlipSided:O,setCullFace:G,setLineWidth:oe,setPolygonOffset:de,setScissorTest:Be,activeTexture:Pe,bindTexture:Xe,unbindTexture:L,compressedTexImage2D:F,compressedTexImage3D:b,texImage2D:fe,texImage3D:U,updateUBOMapping:Re,uniformBlockBinding:ue,texStorage2D:V,texStorage3D:$e,texSubImage2D:T,texSubImage3D:ie,compressedTexSubImage2D:_,compressedTexSubImage3D:j,scissor:Fe,viewport:ve,reset:Ce}}function Vo(i,e,l,t,a,$,n){let r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),H=new ce,c=new WeakMap,s,B=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(L,F){return m?new OffscreenCanvas(L,F):Ia("canvas")}function h(L,F,b){let T=1,ie=Xe(L);if((ie.width>b||ie.height>b)&&(T=b/Math.max(ie.width,ie.height)),T<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let _=Math.floor(T*ie.width),j=Math.floor(T*ie.height);s===void 0&&(s=f(_,j));let V=F?f(_,j):s;return V.width=_,V.height=j,V.getContext("2d").drawImage(L,0,0,_,j),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+_+"x"+j+")."),V}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),L;return L}function o(L){return L.generateMipmaps}function I(L){i.generateMipmap(L)}function N(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(L,F,b,T,ie=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let _=F;if(F===i.RED&&(b===i.FLOAT&&(_=i.R32F),b===i.HALF_FLOAT&&(_=i.R16F),b===i.UNSIGNED_BYTE&&(_=i.R8)),F===i.RED_INTEGER&&(b===i.UNSIGNED_BYTE&&(_=i.R8UI),b===i.UNSIGNED_SHORT&&(_=i.R16UI),b===i.UNSIGNED_INT&&(_=i.R32UI),b===i.BYTE&&(_=i.R8I),b===i.SHORT&&(_=i.R16I),b===i.INT&&(_=i.R32I)),F===i.RG&&(b===i.FLOAT&&(_=i.RG32F),b===i.HALF_FLOAT&&(_=i.RG16F),b===i.UNSIGNED_BYTE&&(_=i.RG8)),F===i.RG_INTEGER&&(b===i.UNSIGNED_BYTE&&(_=i.RG8UI),b===i.UNSIGNED_SHORT&&(_=i.RG16UI),b===i.UNSIGNED_INT&&(_=i.RG32UI),b===i.BYTE&&(_=i.RG8I),b===i.SHORT&&(_=i.RG16I),b===i.INT&&(_=i.RG32I)),F===i.RGB_INTEGER&&(b===i.UNSIGNED_BYTE&&(_=i.RGB8UI),b===i.UNSIGNED_SHORT&&(_=i.RGB16UI),b===i.UNSIGNED_INT&&(_=i.RGB32UI),b===i.BYTE&&(_=i.RGB8I),b===i.SHORT&&(_=i.RGB16I),b===i.INT&&(_=i.RGB32I)),F===i.RGBA_INTEGER&&(b===i.UNSIGNED_BYTE&&(_=i.RGBA8UI),b===i.UNSIGNED_SHORT&&(_=i.RGBA16UI),b===i.UNSIGNED_INT&&(_=i.RGBA32UI),b===i.BYTE&&(_=i.RGBA8I),b===i.SHORT&&(_=i.RGBA16I),b===i.INT&&(_=i.RGBA32I)),F===i.RGB&&(b===i.UNSIGNED_INT_5_9_9_9_REV&&(_=i.RGB9_E5),b===i.UNSIGNED_INT_10F_11F_11F_REV&&(_=i.R11F_G11F_B10F)),F===i.RGBA){let j=ie?xa:ll.getTransfer(T);b===i.FLOAT&&(_=i.RGBA32F),b===i.HALF_FLOAT&&(_=i.RGBA16F),b===i.UNSIGNED_BYTE&&(_=j===$l?i.SRGB8_ALPHA8:i.RGBA8),b===i.UNSIGNED_SHORT_4_4_4_4&&(_=i.RGBA4),b===i.UNSIGNED_SHORT_5_5_5_1&&(_=i.RGB5_A1)}return(_===i.R16F||_===i.R32F||_===i.RG16F||_===i.RG32F||_===i.RGBA16F||_===i.RGBA32F)&&e.get("EXT_color_buffer_float"),_}function u(L,F){let b;return L?F===null||F===si||F===va?b=i.DEPTH24_STENCIL8:F===Et?b=i.DEPTH32F_STENCIL8:F===Na&&(b=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):F===null||F===si||F===va?b=i.DEPTH_COMPONENT24:F===Et?b=i.DEPTH_COMPONENT32F:F===Na&&(b=i.DEPTH_COMPONENT16),b}function v(L,F){return o(L)===!0||L.isFramebufferTexture&&L.minFilter!==Tl&&L.minFilter!==Ol?Math.log2(Math.max(F.width,F.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?F.mipmaps.length:1}function E(L){let F=L.target;F.removeEventListener("dispose",E),S(F),F.isVideoTexture&&c.delete(F)}function M(L){let F=L.target;F.removeEventListener("dispose",M),p(F)}function S(L){let F=t.get(L);if(F.__webglInit===void 0)return;let b=L.source,T=B.get(b);if(T){let ie=T[F.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&D(L),Object.keys(T).length===0&&B.delete(b)}t.remove(L)}function D(L){let F=t.get(L);i.deleteTexture(F.__webglTexture);let b=L.source,T=B.get(b);delete T[F.__cacheKey],n.memory.textures--}function p(L){let F=t.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),t.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let T=0;T<6;T++){if(Array.isArray(F.__webglFramebuffer[T]))for(let ie=0;ie<F.__webglFramebuffer[T].length;ie++)i.deleteFramebuffer(F.__webglFramebuffer[T][ie]);else i.deleteFramebuffer(F.__webglFramebuffer[T]);F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer[T])}else{if(Array.isArray(F.__webglFramebuffer))for(let T=0;T<F.__webglFramebuffer.length;T++)i.deleteFramebuffer(F.__webglFramebuffer[T]);else i.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&i.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let T=0;T<F.__webglColorRenderbuffer.length;T++)F.__webglColorRenderbuffer[T]&&i.deleteRenderbuffer(F.__webglColorRenderbuffer[T]);F.__webglDepthRenderbuffer&&i.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let b=L.textures;for(let T=0,ie=b.length;T<ie;T++){let _=t.get(b[T]);_.__webglTexture&&(i.deleteTexture(_.__webglTexture),n.memory.textures--),t.remove(b[T])}t.remove(L)}let J=0;function X(){J=0}function C(){let L=J;return L>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+a.maxTextures),J+=1,L}function k(L){let F=[];return F.push(L.wrapS),F.push(L.wrapT),F.push(L.wrapR||0),F.push(L.magFilter),F.push(L.minFilter),F.push(L.anisotropy),F.push(L.internalFormat),F.push(L.format),F.push(L.type),F.push(L.generateMipmaps),F.push(L.premultiplyAlpha),F.push(L.flipY),F.push(L.unpackAlignment),F.push(L.colorSpace),F.join()}function w(L,F){let b=t.get(L);if(L.isVideoTexture&&Be(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&b.__version!==L.version){let T=L.image;if(T===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(T.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(b,L,F);return}}else L.isExternalTexture&&(b.__webglTexture=L.sourceTexture?L.sourceTexture:null);l.bindTexture(i.TEXTURE_2D,b.__webglTexture,i.TEXTURE0+F)}function x(L,F){let b=t.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&b.__version!==L.version){z(b,L,F);return}l.bindTexture(i.TEXTURE_2D_ARRAY,b.__webglTexture,i.TEXTURE0+F)}function ne(L,F){let b=t.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&b.__version!==L.version){z(b,L,F);return}l.bindTexture(i.TEXTURE_3D,b.__webglTexture,i.TEXTURE0+F)}function Y(L,F){let b=t.get(L);if(L.version>0&&b.__version!==L.version){te(b,L,F);return}l.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+F)}let se={[mn]:i.REPEAT,[zt]:i.CLAMP_TO_EDGE,[sa]:i.MIRRORED_REPEAT},me={[Tl]:i.NEAREST,[Kc]:i.NEAREST_MIPMAP_NEAREST,[p$]:i.NEAREST_MIPMAP_LINEAR,[Ol]:i.LINEAR,[xn]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},he={[gc]:i.NEVER,[Cc]:i.ALWAYS,[Xc]:i.LESS,[Cd]:i.LEQUAL,[jc]:i.EQUAL,[bc]:i.GEQUAL,[Pc]:i.GREATER,[Qc]:i.NOTEQUAL};function Se(L,F){if(F.type===Et&&e.has("OES_texture_float_linear")===!1&&(F.magFilter===Ol||F.magFilter===xn||F.magFilter===p$||F.magFilter===ci||F.minFilter===Ol||F.minFilter===xn||F.minFilter===p$||F.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,se[F.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,se[F.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,se[F.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,me[F.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,me[F.minFilter]),F.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,he[F.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(F.magFilter===Tl||F.minFilter!==p$&&F.minFilter!==ci||F.type===Et&&e.has("OES_texture_float_linear")===!1)return;if(F.anisotropy>1||t.get(F).__currentAnisotropy){let b=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,b.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(F.anisotropy,a.getMaxAnisotropy())),t.get(F).__currentAnisotropy=F.anisotropy}}}function ye(L,F){let b=!1;L.__webglInit===void 0&&(L.__webglInit=!0,F.addEventListener("dispose",E));let T=F.source,ie=B.get(T);ie===void 0&&(ie={},B.set(T,ie));let _=k(F);if(_!==L.__cacheKey){ie[_]===void 0&&(ie[_]={texture:i.createTexture(),usedTimes:0},n.memory.textures++,b=!0),ie[_].usedTimes++;let j=ie[L.__cacheKey];j!==void 0&&(ie[L.__cacheKey].usedTimes--,j.usedTimes===0&&D(F)),L.__cacheKey=_,L.__webglTexture=ie[_].texture}return b}function Ke(L,F,b){return Math.floor(Math.floor(L/b)/F)}function ke(L,F,b,T){let _=L.updateRanges;if(_.length===0)l.texSubImage2D(i.TEXTURE_2D,0,0,0,F.width,F.height,b,T,F.data);else{_.sort((U,Fe)=>U.start-Fe.start);let j=0;for(let U=1;U<_.length;U++){let Fe=_[j],ve=_[U],Re=Fe.start+Fe.count,ue=Ke(ve.start,F.width,4),Ce=Ke(Fe.start,F.width,4);ve.start<=Re+1&&ue===Ce&&Ke(ve.start+ve.count-1,F.width,4)===ue?Fe.count=Math.max(Fe.count,ve.start+ve.count-Fe.start):(++j,_[j]=ve)}_.length=j+1;let V=i.getParameter(i.UNPACK_ROW_LENGTH),$e=i.getParameter(i.UNPACK_SKIP_PIXELS),fe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,F.width);for(let U=0,Fe=_.length;U<Fe;U++){let ve=_[U],Re=Math.floor(ve.start/4),ue=Math.ceil(ve.count/4),Ce=Re%F.width,g=Math.floor(Re/F.width),ae=ue,He=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,g),l.texSubImage2D(i.TEXTURE_2D,0,Ce,g,ae,He,b,T,F.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,V),i.pixelStorei(i.UNPACK_SKIP_PIXELS,$e),i.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function z(L,F,b){let T=i.TEXTURE_2D;(F.isDataArrayTexture||F.isCompressedArrayTexture)&&(T=i.TEXTURE_2D_ARRAY),F.isData3DTexture&&(T=i.TEXTURE_3D);let ie=ye(L,F),_=F.source;l.bindTexture(T,L.__webglTexture,i.TEXTURE0+b);let j=t.get(_);if(_.version!==j.__version||ie===!0){l.activeTexture(i.TEXTURE0+b);let V=ll.getPrimaries(ll.workingColorSpace),$e=F.colorSpace===Ct?null:ll.getPrimaries(F.colorSpace),fe=F.colorSpace===Ct||V===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let U=h(F.image,!1,a.maxTextureSize);U=Pe(F,U);let Fe=$.convert(F.format,F.colorSpace),ve=$.convert(F.type),Re=R(F.internalFormat,Fe,ve,F.colorSpace,F.isVideoTexture);Se(T,F);let ue,Ce=F.mipmaps,g=F.isVideoTexture!==!0,ae=j.__version===void 0||ie===!0,He=_.dataReady,pe=v(F,U);if(F.isDepthTexture)Re=u(F.format===Ea,F.type),ae&&(g?l.texStorage2D(i.TEXTURE_2D,1,Re,U.width,U.height):l.texImage2D(i.TEXTURE_2D,0,Re,U.width,U.height,0,Fe,ve,null));else if(F.isDataTexture)if(Ce.length>0){g&&ae&&l.texStorage2D(i.TEXTURE_2D,pe,Re,Ce[0].width,Ce[0].height);for(let re=0,W=Ce.length;re<W;re++)ue=Ce[re],g?He&&l.texSubImage2D(i.TEXTURE_2D,re,0,0,ue.width,ue.height,Fe,ve,ue.data):l.texImage2D(i.TEXTURE_2D,re,Re,ue.width,ue.height,0,Fe,ve,ue.data);F.generateMipmaps=!1}else g?(ae&&l.texStorage2D(i.TEXTURE_2D,pe,Re,U.width,U.height),He&&ke(F,U,Fe,ve)):l.texImage2D(i.TEXTURE_2D,0,Re,U.width,U.height,0,Fe,ve,U.data);else if(F.isCompressedTexture)if(F.isCompressedArrayTexture){g&&ae&&l.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Re,Ce[0].width,Ce[0].height,U.depth);for(let re=0,W=Ce.length;re<W;re++)if(ue=Ce[re],F.format!==st)if(Fe!==null)if(g){if(He)if(F.layerUpdates.size>0){let Ee=_d(ue.width,ue.height,F.format,F.type);for(let Qe of F.layerUpdates){let Oe=ue.data.subarray(Qe*Ee/ue.data.BYTES_PER_ELEMENT,(Qe+1)*Ee/ue.data.BYTES_PER_ELEMENT);l.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Qe,ue.width,ue.height,1,Fe,Oe)}F.clearLayerUpdates()}else l.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,ue.width,ue.height,U.depth,Fe,ue.data)}else l.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Re,ue.width,ue.height,U.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else g?He&&l.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,ue.width,ue.height,U.depth,Fe,ve,ue.data):l.texImage3D(i.TEXTURE_2D_ARRAY,re,Re,ue.width,ue.height,U.depth,0,Fe,ve,ue.data)}else{g&&ae&&l.texStorage2D(i.TEXTURE_2D,pe,Re,Ce[0].width,Ce[0].height);for(let re=0,W=Ce.length;re<W;re++)ue=Ce[re],F.format!==st?Fe!==null?g?He&&l.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,ue.width,ue.height,Fe,ue.data):l.compressedTexImage2D(i.TEXTURE_2D,re,Re,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):g?He&&l.texSubImage2D(i.TEXTURE_2D,re,0,0,ue.width,ue.height,Fe,ve,ue.data):l.texImage2D(i.TEXTURE_2D,re,Re,ue.width,ue.height,0,Fe,ve,ue.data)}else if(F.isDataArrayTexture)if(g){if(ae&&l.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Re,U.width,U.height,U.depth),He)if(F.layerUpdates.size>0){let re=_d(U.width,U.height,F.format,F.type);for(let W of F.layerUpdates){let Ee=U.data.subarray(W*re/U.data.BYTES_PER_ELEMENT,(W+1)*re/U.data.BYTES_PER_ELEMENT);l.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,W,U.width,U.height,1,Fe,ve,Ee)}F.clearLayerUpdates()}else l.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,Fe,ve,U.data)}else l.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,U.width,U.height,U.depth,0,Fe,ve,U.data);else if(F.isData3DTexture)g?(ae&&l.texStorage3D(i.TEXTURE_3D,pe,Re,U.width,U.height,U.depth),He&&l.texSubImage3D(i.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,Fe,ve,U.data)):l.texImage3D(i.TEXTURE_3D,0,Re,U.width,U.height,U.depth,0,Fe,ve,U.data);else if(F.isFramebufferTexture){if(ae)if(g)l.texStorage2D(i.TEXTURE_2D,pe,Re,U.width,U.height);else{let re=U.width,W=U.height;for(let Ee=0;Ee<pe;Ee++)l.texImage2D(i.TEXTURE_2D,Ee,Re,re,W,0,Fe,ve,null),re>>=1,W>>=1}}else if(Ce.length>0){if(g&&ae){let re=Xe(Ce[0]);l.texStorage2D(i.TEXTURE_2D,pe,Re,re.width,re.height)}for(let re=0,W=Ce.length;re<W;re++)ue=Ce[re],g?He&&l.texSubImage2D(i.TEXTURE_2D,re,0,0,Fe,ve,ue):l.texImage2D(i.TEXTURE_2D,re,Re,Fe,ve,ue);F.generateMipmaps=!1}else if(g){if(ae){let re=Xe(U);l.texStorage2D(i.TEXTURE_2D,pe,Re,re.width,re.height)}He&&l.texSubImage2D(i.TEXTURE_2D,0,0,0,Fe,ve,U)}else l.texImage2D(i.TEXTURE_2D,0,Re,Fe,ve,U);o(F)&&I(T),j.__version=_.version,F.onUpdate&&F.onUpdate(F)}L.__version=F.version}function te(L,F,b){if(F.image.length!==6)return;let T=ye(L,F),ie=F.source;l.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+b);let _=t.get(ie);if(ie.version!==_.__version||T===!0){l.activeTexture(i.TEXTURE0+b);let j=ll.getPrimaries(ll.workingColorSpace),V=F.colorSpace===Ct?null:ll.getPrimaries(F.colorSpace),$e=F.colorSpace===Ct||j===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let fe=F.isCompressedTexture||F.image[0].isCompressedTexture,U=F.image[0]&&F.image[0].isDataTexture,Fe=[];for(let W=0;W<6;W++)!fe&&!U?Fe[W]=h(F.image[W],!0,a.maxCubemapSize):Fe[W]=U?F.image[W].image:F.image[W],Fe[W]=Pe(F,Fe[W]);let ve=Fe[0],Re=$.convert(F.format,F.colorSpace),ue=$.convert(F.type),Ce=R(F.internalFormat,Re,ue,F.colorSpace),g=F.isVideoTexture!==!0,ae=_.__version===void 0||T===!0,He=ie.dataReady,pe=v(F,ve);Se(i.TEXTURE_CUBE_MAP,F);let re;if(fe){g&&ae&&l.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Ce,ve.width,ve.height);for(let W=0;W<6;W++){re=Fe[W].mipmaps;for(let Ee=0;Ee<re.length;Ee++){let Qe=re[Ee];F.format!==st?Re!==null?g?He&&l.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ee,0,0,Qe.width,Qe.height,Re,Qe.data):l.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ee,Ce,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):g?He&&l.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ee,0,0,Qe.width,Qe.height,Re,ue,Qe.data):l.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ee,Ce,Qe.width,Qe.height,0,Re,ue,Qe.data)}}}else{if(re=F.mipmaps,g&&ae){re.length>0&&pe++;let W=Xe(Fe[0]);l.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Ce,W.width,W.height)}for(let W=0;W<6;W++)if(U){g?He&&l.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,Fe[W].width,Fe[W].height,Re,ue,Fe[W].data):l.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,Ce,Fe[W].width,Fe[W].height,0,Re,ue,Fe[W].data);for(let Ee=0;Ee<re.length;Ee++){let Oe=re[Ee].image[W].image;g?He&&l.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ee+1,0,0,Oe.width,Oe.height,Re,ue,Oe.data):l.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ee+1,Ce,Oe.width,Oe.height,0,Re,ue,Oe.data)}}else{g?He&&l.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,Re,ue,Fe[W]):l.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,Ce,Re,ue,Fe[W]);for(let Ee=0;Ee<re.length;Ee++){let Qe=re[Ee];g?He&&l.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ee+1,0,0,Re,ue,Qe.image[W]):l.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ee+1,Ce,Re,ue,Qe.image[W])}}}o(F)&&I(i.TEXTURE_CUBE_MAP),_.__version=ie.version,F.onUpdate&&F.onUpdate(F)}L.__version=F.version}function Ae(L,F,b,T,ie,_){let j=$.convert(b.format,b.colorSpace),V=$.convert(b.type),$e=R(b.internalFormat,j,V,b.colorSpace),fe=t.get(F),U=t.get(b);if(U.__renderTarget=F,!fe.__hasExternalTextures){let Fe=Math.max(1,F.width>>_),ve=Math.max(1,F.height>>_);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?l.texImage3D(ie,_,$e,Fe,ve,F.depth,0,j,V,null):l.texImage2D(ie,_,$e,Fe,ve,0,j,V,null)}l.bindFramebuffer(i.FRAMEBUFFER,L),de(F)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,T,ie,U.__webglTexture,0,oe(F)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,T,ie,U.__webglTexture,_),l.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(L,F,b){if(i.bindRenderbuffer(i.RENDERBUFFER,L),F.depthBuffer){let T=F.depthTexture,ie=T&&T.isDepthTexture?T.type:null,_=u(F.stencilBuffer,ie),j=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=oe(F);de(F)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,V,_,F.width,F.height):b?i.renderbufferStorageMultisample(i.RENDERBUFFER,V,_,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,_,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,L)}else{let T=F.textures;for(let ie=0;ie<T.length;ie++){let _=T[ie],j=$.convert(_.format,_.colorSpace),V=$.convert(_.type),$e=R(_.internalFormat,j,V,_.colorSpace),fe=oe(F);b&&de(F)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,$e,F.width,F.height):de(F)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,$e,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,$e,F.width,F.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(L,F){if(F&&F.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(l.bindFramebuffer(i.FRAMEBUFFER,L),!(F.depthTexture&&F.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let T=t.get(F.depthTexture);T.__renderTarget=F,(!T.__webglTexture||F.depthTexture.image.width!==F.width||F.depthTexture.image.height!==F.height)&&(F.depthTexture.image.width=F.width,F.depthTexture.image.height=F.height,F.depthTexture.needsUpdate=!0),w(F.depthTexture,0);let ie=T.__webglTexture,_=oe(F);if(F.depthTexture.format===ma)de(F)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,_):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(F.depthTexture.format===Ea)de(F)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,_):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function je(L){let F=t.get(L),b=L.isWebGLCubeRenderTarget===!0;if(F.__boundDepthTexture!==L.depthTexture){let T=L.depthTexture;if(F.__depthDisposeCallback&&F.__depthDisposeCallback(),T){let ie=()=>{delete F.__boundDepthTexture,delete F.__depthDisposeCallback,T.removeEventListener("dispose",ie)};T.addEventListener("dispose",ie),F.__depthDisposeCallback=ie}F.__boundDepthTexture=T}if(L.depthTexture&&!F.__autoAllocateDepthBuffer){if(b)throw new Error("target.depthTexture not supported in Cube render targets");let T=L.texture.mipmaps;T&&T.length>0?Le(F.__webglFramebuffer[0],L):Le(F.__webglFramebuffer,L)}else if(b){F.__webglDepthbuffer=[];for(let T=0;T<6;T++)if(l.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[T]),F.__webglDepthbuffer[T]===void 0)F.__webglDepthbuffer[T]=i.createRenderbuffer(),Je(F.__webglDepthbuffer[T],L,!1);else{let ie=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_=F.__webglDepthbuffer[T];i.bindRenderbuffer(i.RENDERBUFFER,_),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,_)}}else{let T=L.texture.mipmaps;if(T&&T.length>0?l.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[0]):l.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),F.__webglDepthbuffer===void 0)F.__webglDepthbuffer=i.createRenderbuffer(),Je(F.__webglDepthbuffer,L,!1);else{let ie=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_=F.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,_)}}l.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(L,F,b){let T=t.get(L);F!==void 0&&Ae(T.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),b!==void 0&&je(L)}function K(L){let F=L.texture,b=t.get(L),T=t.get(F);L.addEventListener("dispose",M);let ie=L.textures,_=L.isWebGLCubeRenderTarget===!0,j=ie.length>1;if(j||(T.__webglTexture===void 0&&(T.__webglTexture=i.createTexture()),T.__version=F.version,n.memory.textures++),_){b.__webglFramebuffer=[];for(let V=0;V<6;V++)if(F.mipmaps&&F.mipmaps.length>0){b.__webglFramebuffer[V]=[];for(let $e=0;$e<F.mipmaps.length;$e++)b.__webglFramebuffer[V][$e]=i.createFramebuffer()}else b.__webglFramebuffer[V]=i.createFramebuffer()}else{if(F.mipmaps&&F.mipmaps.length>0){b.__webglFramebuffer=[];for(let V=0;V<F.mipmaps.length;V++)b.__webglFramebuffer[V]=i.createFramebuffer()}else b.__webglFramebuffer=i.createFramebuffer();if(j)for(let V=0,$e=ie.length;V<$e;V++){let fe=t.get(ie[V]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),n.memory.textures++)}if(L.samples>0&&de(L)===!1){b.__webglMultisampledFramebuffer=i.createFramebuffer(),b.__webglColorRenderbuffer=[],l.bindFramebuffer(i.FRAMEBUFFER,b.__webglMultisampledFramebuffer);for(let V=0;V<ie.length;V++){let $e=ie[V];b.__webglColorRenderbuffer[V]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,b.__webglColorRenderbuffer[V]);let fe=$.convert($e.format,$e.colorSpace),U=$.convert($e.type),Fe=R($e.internalFormat,fe,U,$e.colorSpace,L.isXRRenderTarget===!0),ve=oe(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,Fe,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,b.__webglColorRenderbuffer[V])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(b.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(b.__webglDepthRenderbuffer,L,!0)),l.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_){l.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture),Se(i.TEXTURE_CUBE_MAP,F);for(let V=0;V<6;V++)if(F.mipmaps&&F.mipmaps.length>0)for(let $e=0;$e<F.mipmaps.length;$e++)Ae(b.__webglFramebuffer[V][$e],L,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,$e);else Ae(b.__webglFramebuffer[V],L,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);o(F)&&I(i.TEXTURE_CUBE_MAP),l.unbindTexture()}else if(j){for(let V=0,$e=ie.length;V<$e;V++){let fe=ie[V],U=t.get(fe),Fe=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Fe=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),l.bindTexture(Fe,U.__webglTexture),Se(Fe,fe),Ae(b.__webglFramebuffer,L,fe,i.COLOR_ATTACHMENT0+V,Fe,0),o(fe)&&I(Fe)}l.unbindTexture()}else{let V=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(V=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),l.bindTexture(V,T.__webglTexture),Se(V,F),F.mipmaps&&F.mipmaps.length>0)for(let $e=0;$e<F.mipmaps.length;$e++)Ae(b.__webglFramebuffer[$e],L,F,i.COLOR_ATTACHMENT0,V,$e);else Ae(b.__webglFramebuffer,L,F,i.COLOR_ATTACHMENT0,V,0);o(F)&&I(V),l.unbindTexture()}L.depthBuffer&&je(L)}function le(L){let F=L.textures;for(let b=0,T=F.length;b<T;b++){let ie=F[b];if(o(ie)){let _=N(L),j=t.get(ie).__webglTexture;l.bindTexture(_,j),I(_),l.unbindTexture()}}}let ee=[],O=[];function G(L){if(L.samples>0){if(de(L)===!1){let F=L.textures,b=L.width,T=L.height,ie=i.COLOR_BUFFER_BIT,_=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=t.get(L),V=F.length>1;if(V)for(let fe=0;fe<F.length;fe++)l.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),l.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);l.bindFramebuffer(i.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer);let $e=L.texture.mipmaps;$e&&$e.length>0?l.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer[0]):l.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let fe=0;fe<F.length;fe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),V){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,j.__webglColorRenderbuffer[fe]);let U=t.get(F[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,b,T,0,0,b,T,ie,i.NEAREST),d===!0&&(ee.length=0,O.length=0,ee.push(i.COLOR_ATTACHMENT0+fe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ee.push(_),O.push(_),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ee))}if(l.bindFramebuffer(i.READ_FRAMEBUFFER,null),l.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),V)for(let fe=0;fe<F.length;fe++){l.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,j.__webglColorRenderbuffer[fe]);let U=t.get(F[fe]).__webglTexture;l.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,U,0)}l.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&d){let F=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[F])}}}function oe(L){return Math.min(a.maxSamples,L.samples)}function de(L){let F=t.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&F.__useRenderToTexture!==!1}function Be(L){let F=n.render.frame;c.get(L)!==F&&(c.set(L,F),L.update())}function Pe(L,F){let b=L.colorSpace,T=L.format,ie=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||b!==Li&&b!==Ct&&(ll.getTransfer(b)===$l?(T!==st||ie!==vt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",b)),F}function Xe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(H.width=L.naturalWidth||L.width,H.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(H.width=L.displayWidth,H.height=L.displayHeight):(H.width=L.width,H.height=L.height),H}this.allocateTextureUnit=C,this.resetTextureUnits=X,this.setTexture2D=w,this.setTexture2DArray=x,this.setTexture3D=ne,this.setTextureCube=Y,this.rebindTextures=Ue,this.setupRenderTarget=K,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=G,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=de}function Yo(i,e){function l(t,a=Ct){let $,n=ll.getTransfer(a);if(t===vt)return i.UNSIGNED_BYTE;if(t===_n)return i.UNSIGNED_SHORT_4_4_4_4;if(t===Un)return i.UNSIGNED_SHORT_5_5_5_1;if(t===gd)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===Xd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===Sd)return i.BYTE;if(t===Zd)return i.SHORT;if(t===Na)return i.UNSIGNED_SHORT;if(t===wn)return i.INT;if(t===si)return i.UNSIGNED_INT;if(t===Et)return i.FLOAT;if(t===La)return i.HALF_FLOAT;if(t===jd)return i.ALPHA;if(t===Pd)return i.RGB;if(t===st)return i.RGBA;if(t===ma)return i.DEPTH_COMPONENT;if(t===Ea)return i.DEPTH_STENCIL;if(t===Qd)return i.RED;if(t===Gn)return i.RED_INTEGER;if(t===bd)return i.RG;if(t===zn)return i.RG_INTEGER;if(t===Wn)return i.RGBA_INTEGER;if(t===D$||t===A$||t===R$||t===N$)if(n===$l)if($=e.get("WEBGL_compressed_texture_s3tc_srgb"),$!==null){if(t===D$)return $.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===A$)return $.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===R$)return $.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===N$)return $.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if($=e.get("WEBGL_compressed_texture_s3tc"),$!==null){if(t===D$)return $.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===A$)return $.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===R$)return $.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===N$)return $.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(t===On||t===er||t===lr||t===tr)if($=e.get("WEBGL_compressed_texture_pvrtc"),$!==null){if(t===On)return $.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===er)return $.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===lr)return $.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===tr)return $.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(t===ir||t===ar||t===$r)if($=e.get("WEBGL_compressed_texture_etc"),$!==null){if(t===ir||t===ar)return n===$l?$.COMPRESSED_SRGB8_ETC2:$.COMPRESSED_RGB8_ETC2;if(t===$r)return n===$l?$.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:$.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(t===nr||t===rr||t===dr||t===Hr||t===cr||t===sr||t===mr||t===Br||t===Ir||t===or||t===fr||t===hr||t===Fr||t===ur)if($=e.get("WEBGL_compressed_texture_astc"),$!==null){if(t===nr)return n===$l?$.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:$.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===rr)return n===$l?$.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:$.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===dr)return n===$l?$.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:$.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Hr)return n===$l?$.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:$.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===cr)return n===$l?$.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:$.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===sr)return n===$l?$.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:$.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===mr)return n===$l?$.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:$.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Br)return n===$l?$.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:$.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Ir)return n===$l?$.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:$.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===or)return n===$l?$.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:$.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===fr)return n===$l?$.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:$.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===hr)return n===$l?$.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:$.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Fr)return n===$l?$.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:$.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===ur)return n===$l?$.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:$.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(t===pr||t===Dr||t===Ar)if($=e.get("EXT_texture_compression_bptc"),$!==null){if(t===pr)return n===$l?$.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:$.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Dr)return $.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Ar)return $.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(t===Rr||t===Nr||t===Lr||t===vr)if($=e.get("EXT_texture_compression_rgtc"),$!==null){if(t===Rr)return $.COMPRESSED_RED_RGTC1_EXT;if(t===Nr)return $.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Lr)return $.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===vr)return $.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return t===va?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}return{convert:l}}var xo=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wo=`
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

}`,rH=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,l){if(this.texture===null){let t=new l$(e.texture);(e.depthNear!==l.depthNear||e.depthFar!==l.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=t}}getMesh(e){if(this.texture!==null&&this.mesh===null){let l=e.cameras[0].viewport,t=new sl({vertexShader:xo,fragmentShader:wo,uniforms:{depthColor:{value:this.texture},depthWidth:{value:l.z},depthHeight:{value:l.w}}});this.mesh=new cl(new tt(20,20),t)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dH=class extends Rt{constructor(e,l){super();let t=this,a=null,$=1,n=null,r="local-floor",d=1,H=null,c=null,s=null,B=null,m=null,f=null,h=typeof XRWebGLBinding<"u",o=new rH,I={},N=l.getContextAttributes(),R=null,u=null,v=[],E=[],M=new ce,S=null,D=new Xl;D.viewport=new ol;let p=new Xl;p.viewport=new ol;let J=[D,p],X=new Pn,C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let te=v[z];return te===void 0&&(te=new Fa,v[z]=te),te.getTargetRaySpace()},this.getControllerGrip=function(z){let te=v[z];return te===void 0&&(te=new Fa,v[z]=te),te.getGripSpace()},this.getHand=function(z){let te=v[z];return te===void 0&&(te=new Fa,v[z]=te),te.getHandSpace()};function w(z){let te=E.indexOf(z.inputSource);if(te===-1)return;let Ae=v[te];Ae!==void 0&&(Ae.update(z.inputSource,z.frame,H||n),Ae.dispatchEvent({type:z.type,data:z.inputSource}))}function x(){a.removeEventListener("select",w),a.removeEventListener("selectstart",w),a.removeEventListener("selectend",w),a.removeEventListener("squeeze",w),a.removeEventListener("squeezestart",w),a.removeEventListener("squeezeend",w),a.removeEventListener("end",x),a.removeEventListener("inputsourceschange",ne);for(let z=0;z<v.length;z++){let te=E[z];te!==null&&(E[z]=null,v[z].disconnect(te))}C=null,k=null,o.reset();for(let z in I)delete I[z];e.setRenderTarget(R),m=null,B=null,s=null,a=null,u=null,ke.stop(),t.isPresenting=!1,e.setPixelRatio(S),e.setSize(M.width,M.height,!1),t.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){$=z,t.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){r=z,t.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return H||n},this.setReferenceSpace=function(z){H=z},this.getBaseLayer=function(){return B!==null?B:m},this.getBinding=function(){return s===null&&h&&(s=new XRWebGLBinding(a,l)),s},this.getFrame=function(){return f},this.getSession=function(){return a},this.setSession=async function(z){if(a=z,a!==null){if(R=e.getRenderTarget(),a.addEventListener("select",w),a.addEventListener("selectstart",w),a.addEventListener("selectend",w),a.addEventListener("squeeze",w),a.addEventListener("squeezestart",w),a.addEventListener("squeezeend",w),a.addEventListener("end",x),a.addEventListener("inputsourceschange",ne),N.xrCompatible!==!0&&await l.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(M),h&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Je=null,Le=null;N.depth&&(Le=N.stencil?l.DEPTH24_STENCIL8:l.DEPTH_COMPONENT24,Ae=N.stencil?Ea:ma,Je=N.stencil?va:si);let je={colorFormat:l.RGBA8,depthFormat:Le,scaleFactor:$};s=this.getBinding(),B=s.createProjectionLayer(je),a.updateRenderState({layers:[B]}),e.setPixelRatio(1),e.setSize(B.textureWidth,B.textureHeight,!1),u=new Ht(B.textureWidth,B.textureHeight,{format:st,type:vt,depthTexture:new Mi(B.textureWidth,B.textureHeight,Je,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:N.stencil,colorSpace:e.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:B.ignoreDepthValues===!1,resolveStencilBuffer:B.ignoreDepthValues===!1})}else{let Ae={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:$};m=new XRWebGLLayer(a,l,Ae),a.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),u=new Ht(m.framebufferWidth,m.framebufferHeight,{format:st,type:vt,colorSpace:e.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}u.isXRRenderTarget=!0,this.setFoveation(d),H=null,n=await a.requestReferenceSpace(r),ke.setContext(a),ke.start(),t.isPresenting=!0,t.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return o.getDepthTexture()};function ne(z){for(let te=0;te<z.removed.length;te++){let Ae=z.removed[te],Je=E.indexOf(Ae);Je>=0&&(E[Je]=null,v[Je].disconnect(Ae))}for(let te=0;te<z.added.length;te++){let Ae=z.added[te],Je=E.indexOf(Ae);if(Je===-1){for(let je=0;je<v.length;je++)if(je>=E.length){E.push(Ae),Je=je;break}else if(E[je]===null){E[je]=Ae,Je=je;break}if(Je===-1)break}let Le=v[Je];Le&&Le.connect(Ae)}}let Y=new Z,se=new Z;function me(z,te,Ae){Y.setFromMatrixPosition(te.matrixWorld),se.setFromMatrixPosition(Ae.matrixWorld);let Je=Y.distanceTo(se),Le=te.projectionMatrix.elements,je=Ae.projectionMatrix.elements,Ue=Le[14]/(Le[10]-1),K=Le[14]/(Le[10]+1),le=(Le[9]+1)/Le[5],ee=(Le[9]-1)/Le[5],O=(Le[8]-1)/Le[0],G=(je[8]+1)/je[0],oe=Ue*O,de=Ue*G,Be=Je/(-O+G),Pe=Be*-O;if(te.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Pe),z.translateZ(Be),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),Le[10]===-1)z.projectionMatrix.copy(te.projectionMatrix),z.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Xe=Ue+Be,L=K+Be,F=oe-Pe,b=de+(Je-Pe),T=le*K/L*Xe,ie=ee*K/L*Xe;z.projectionMatrix.makePerspective(F,b,T,ie,Xe,L),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function he(z,te){te===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(te.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(a===null)return;let te=z.near,Ae=z.far;o.texture!==null&&(o.depthNear>0&&(te=o.depthNear),o.depthFar>0&&(Ae=o.depthFar)),X.near=p.near=D.near=te,X.far=p.far=D.far=Ae,(C!==X.near||k!==X.far)&&(a.updateRenderState({depthNear:X.near,depthFar:X.far}),C=X.near,k=X.far),X.layers.mask=z.layers.mask|6,D.layers.mask=X.layers.mask&3,p.layers.mask=X.layers.mask&5;let Je=z.parent,Le=X.cameras;he(X,Je);for(let je=0;je<Le.length;je++)he(Le[je],Je);Le.length===2?me(X,D,p):X.projectionMatrix.copy(D.projectionMatrix),Se(z,X,Je)};function Se(z,te,Ae){Ae===null?z.matrix.copy(te.matrixWorld):(z.matrix.copy(Ae.matrixWorld),z.matrix.invert(),z.matrix.multiply(te.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(te.projectionMatrix),z.projectionMatrixInverse.copy(te.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Ba*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(B===null&&m===null))return d},this.setFoveation=function(z){d=z,B!==null&&(B.fixedFoveation=z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=z)},this.hasDepthSensing=function(){return o.texture!==null},this.getDepthSensingMesh=function(){return o.getMesh(X)},this.getCameraTexture=function(z){return I[z]};let ye=null;function Ke(z,te){if(c=te.getViewerPose(H||n),f=te,c!==null){let Ae=c.views;m!==null&&(e.setRenderTargetFramebuffer(u,m.framebuffer),e.setRenderTarget(u));let Je=!1;Ae.length!==X.cameras.length&&(X.cameras.length=0,Je=!0);for(let K=0;K<Ae.length;K++){let le=Ae[K],ee=null;if(m!==null)ee=m.getViewport(le);else{let G=s.getViewSubImage(B,le);ee=G.viewport,K===0&&(e.setRenderTargetTextures(u,G.colorTexture,G.depthStencilTexture),e.setRenderTarget(u))}let O=J[K];O===void 0&&(O=new Xl,O.layers.enable(K),O.viewport=new ol,J[K]=O),O.matrix.fromArray(le.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(le.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(ee.x,ee.y,ee.width,ee.height),K===0&&(X.matrix.copy(O.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Je===!0&&X.cameras.push(O)}let Le=a.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&h){s=t.getBinding();let K=s.getDepthInformation(Ae[0]);K&&K.isValid&&K.texture&&o.init(K,a.renderState)}if(Le&&Le.includes("camera-access")&&h){e.state.unbindTexture(),s=t.getBinding();for(let K=0;K<Ae.length;K++){let le=Ae[K].camera;if(le){let ee=I[le];ee||(ee=new l$,I[le]=ee);let O=s.getCameraImage(le);ee.sourceTexture=O}}}}for(let Ae=0;Ae<v.length;Ae++){let Je=E[Ae],Le=v[Ae];Je!==null&&Le!==void 0&&Le.update(Je,te,H||n)}ye&&ye(z,te),te.detectedPlanes&&t.dispatchEvent({type:"planesdetected",data:te}),f=null}let ke=new Fs;ke.setAnimationLoop(Ke),this.setAnimationLoop=function(z){ye=z},this.dispose=function(){}}},Ci=new ct,_o=new Il;function Uo(i,e){function l(o,I){o.matrixAutoUpdate===!0&&o.updateMatrix(),I.value.copy(o.matrix)}function t(o,I){I.color.getRGB(o.fogColor.value,Vd(i)),I.isFog?(o.fogNear.value=I.near,o.fogFar.value=I.far):I.isFogExp2&&(o.fogDensity.value=I.density)}function a(o,I,N,R,u){I.isMeshBasicMaterial||I.isMeshLambertMaterial?$(o,I):I.isMeshToonMaterial?($(o,I),s(o,I)):I.isMeshPhongMaterial?($(o,I),c(o,I)):I.isMeshStandardMaterial?($(o,I),B(o,I),I.isMeshPhysicalMaterial&&m(o,I,u)):I.isMeshMatcapMaterial?($(o,I),f(o,I)):I.isMeshDepthMaterial?$(o,I):I.isMeshDistanceMaterial?($(o,I),h(o,I)):I.isMeshNormalMaterial?$(o,I):I.isLineBasicMaterial?(n(o,I),I.isLineDashedMaterial&&r(o,I)):I.isPointsMaterial?d(o,I,N,R):I.isSpriteMaterial?H(o,I):I.isShadowMaterial?(o.color.value.copy(I.color),o.opacity.value=I.opacity):I.isShaderMaterial&&(I.uniformsNeedUpdate=!1)}function $(o,I){o.opacity.value=I.opacity,I.color&&o.diffuse.value.copy(I.color),I.emissive&&o.emissive.value.copy(I.emissive).multiplyScalar(I.emissiveIntensity),I.map&&(o.map.value=I.map,l(I.map,o.mapTransform)),I.alphaMap&&(o.alphaMap.value=I.alphaMap,l(I.alphaMap,o.alphaMapTransform)),I.bumpMap&&(o.bumpMap.value=I.bumpMap,l(I.bumpMap,o.bumpMapTransform),o.bumpScale.value=I.bumpScale,I.side===kl&&(o.bumpScale.value*=-1)),I.normalMap&&(o.normalMap.value=I.normalMap,l(I.normalMap,o.normalMapTransform),o.normalScale.value.copy(I.normalScale),I.side===kl&&o.normalScale.value.negate()),I.displacementMap&&(o.displacementMap.value=I.displacementMap,l(I.displacementMap,o.displacementMapTransform),o.displacementScale.value=I.displacementScale,o.displacementBias.value=I.displacementBias),I.emissiveMap&&(o.emissiveMap.value=I.emissiveMap,l(I.emissiveMap,o.emissiveMapTransform)),I.specularMap&&(o.specularMap.value=I.specularMap,l(I.specularMap,o.specularMapTransform)),I.alphaTest>0&&(o.alphaTest.value=I.alphaTest);let N=e.get(I),R=N.envMap,u=N.envMapRotation;R&&(o.envMap.value=R,Ci.copy(u),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),o.envMapRotation.value.setFromMatrix4(_o.makeRotationFromEuler(Ci)),o.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,o.reflectivity.value=I.reflectivity,o.ior.value=I.ior,o.refractionRatio.value=I.refractionRatio),I.lightMap&&(o.lightMap.value=I.lightMap,o.lightMapIntensity.value=I.lightMapIntensity,l(I.lightMap,o.lightMapTransform)),I.aoMap&&(o.aoMap.value=I.aoMap,o.aoMapIntensity.value=I.aoMapIntensity,l(I.aoMap,o.aoMapTransform))}function n(o,I){o.diffuse.value.copy(I.color),o.opacity.value=I.opacity,I.map&&(o.map.value=I.map,l(I.map,o.mapTransform))}function r(o,I){o.dashSize.value=I.dashSize,o.totalSize.value=I.dashSize+I.gapSize,o.scale.value=I.scale}function d(o,I,N,R){o.diffuse.value.copy(I.color),o.opacity.value=I.opacity,o.size.value=I.size*N,o.scale.value=R*.5,I.map&&(o.map.value=I.map,l(I.map,o.uvTransform)),I.alphaMap&&(o.alphaMap.value=I.alphaMap,l(I.alphaMap,o.alphaMapTransform)),I.alphaTest>0&&(o.alphaTest.value=I.alphaTest)}function H(o,I){o.diffuse.value.copy(I.color),o.opacity.value=I.opacity,o.rotation.value=I.rotation,I.map&&(o.map.value=I.map,l(I.map,o.mapTransform)),I.alphaMap&&(o.alphaMap.value=I.alphaMap,l(I.alphaMap,o.alphaMapTransform)),I.alphaTest>0&&(o.alphaTest.value=I.alphaTest)}function c(o,I){o.specular.value.copy(I.specular),o.shininess.value=Math.max(I.shininess,1e-4)}function s(o,I){I.gradientMap&&(o.gradientMap.value=I.gradientMap)}function B(o,I){o.metalness.value=I.metalness,I.metalnessMap&&(o.metalnessMap.value=I.metalnessMap,l(I.metalnessMap,o.metalnessMapTransform)),o.roughness.value=I.roughness,I.roughnessMap&&(o.roughnessMap.value=I.roughnessMap,l(I.roughnessMap,o.roughnessMapTransform)),I.envMap&&(o.envMapIntensity.value=I.envMapIntensity)}function m(o,I,N){o.ior.value=I.ior,I.sheen>0&&(o.sheenColor.value.copy(I.sheenColor).multiplyScalar(I.sheen),o.sheenRoughness.value=I.sheenRoughness,I.sheenColorMap&&(o.sheenColorMap.value=I.sheenColorMap,l(I.sheenColorMap,o.sheenColorMapTransform)),I.sheenRoughnessMap&&(o.sheenRoughnessMap.value=I.sheenRoughnessMap,l(I.sheenRoughnessMap,o.sheenRoughnessMapTransform))),I.clearcoat>0&&(o.clearcoat.value=I.clearcoat,o.clearcoatRoughness.value=I.clearcoatRoughness,I.clearcoatMap&&(o.clearcoatMap.value=I.clearcoatMap,l(I.clearcoatMap,o.clearcoatMapTransform)),I.clearcoatRoughnessMap&&(o.clearcoatRoughnessMap.value=I.clearcoatRoughnessMap,l(I.clearcoatRoughnessMap,o.clearcoatRoughnessMapTransform)),I.clearcoatNormalMap&&(o.clearcoatNormalMap.value=I.clearcoatNormalMap,l(I.clearcoatNormalMap,o.clearcoatNormalMapTransform),o.clearcoatNormalScale.value.copy(I.clearcoatNormalScale),I.side===kl&&o.clearcoatNormalScale.value.negate())),I.dispersion>0&&(o.dispersion.value=I.dispersion),I.iridescence>0&&(o.iridescence.value=I.iridescence,o.iridescenceIOR.value=I.iridescenceIOR,o.iridescenceThicknessMinimum.value=I.iridescenceThicknessRange[0],o.iridescenceThicknessMaximum.value=I.iridescenceThicknessRange[1],I.iridescenceMap&&(o.iridescenceMap.value=I.iridescenceMap,l(I.iridescenceMap,o.iridescenceMapTransform)),I.iridescenceThicknessMap&&(o.iridescenceThicknessMap.value=I.iridescenceThicknessMap,l(I.iridescenceThicknessMap,o.iridescenceThicknessMapTransform))),I.transmission>0&&(o.transmission.value=I.transmission,o.transmissionSamplerMap.value=N.texture,o.transmissionSamplerSize.value.set(N.width,N.height),I.transmissionMap&&(o.transmissionMap.value=I.transmissionMap,l(I.transmissionMap,o.transmissionMapTransform)),o.thickness.value=I.thickness,I.thicknessMap&&(o.thicknessMap.value=I.thicknessMap,l(I.thicknessMap,o.thicknessMapTransform)),o.attenuationDistance.value=I.attenuationDistance,o.attenuationColor.value.copy(I.attenuationColor)),I.anisotropy>0&&(o.anisotropyVector.value.set(I.anisotropy*Math.cos(I.anisotropyRotation),I.anisotropy*Math.sin(I.anisotropyRotation)),I.anisotropyMap&&(o.anisotropyMap.value=I.anisotropyMap,l(I.anisotropyMap,o.anisotropyMapTransform))),o.specularIntensity.value=I.specularIntensity,o.specularColor.value.copy(I.specularColor),I.specularColorMap&&(o.specularColorMap.value=I.specularColorMap,l(I.specularColorMap,o.specularColorMapTransform)),I.specularIntensityMap&&(o.specularIntensityMap.value=I.specularIntensityMap,l(I.specularIntensityMap,o.specularIntensityMapTransform))}function f(o,I){I.matcap&&(o.matcap.value=I.matcap)}function h(o,I){let N=e.get(I).light;o.referencePosition.value.setFromMatrixPosition(N.matrixWorld),o.nearDistance.value=N.shadow.camera.near,o.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:t,refreshMaterialUniforms:a}}function Go(i,e,l,t){let a={},$={},n=[],r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function d(N,R){let u=R.program;t.uniformBlockBinding(N,u)}function H(N,R){let u=a[N.id];u===void 0&&(f(N),u=c(N),a[N.id]=u,N.addEventListener("dispose",o));let v=R.program;t.updateUBOMapping(N,v);let E=e.render.frame;$[N.id]!==E&&(B(N),$[N.id]=E)}function c(N){let R=s();N.__bindingPointIndex=R;let u=i.createBuffer(),v=N.__size,E=N.usage;return i.bindBuffer(i.UNIFORM_BUFFER,u),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,u),u}function s(){for(let N=0;N<r;N++)if(n.indexOf(N)===-1)return n.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function B(N){let R=a[N.id],u=N.uniforms,v=N.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let E=0,M=u.length;E<M;E++){let S=Array.isArray(u[E])?u[E]:[u[E]];for(let D=0,p=S.length;D<p;D++){let J=S[D];if(m(J,E,D,v)===!0){let X=J.__offset,C=Array.isArray(J.value)?J.value:[J.value],k=0;for(let w=0;w<C.length;w++){let x=C[w],ne=h(x);typeof x=="number"||typeof x=="boolean"?(J.__data[0]=x,i.bufferSubData(i.UNIFORM_BUFFER,X+k,J.__data)):x.isMatrix3?(J.__data[0]=x.elements[0],J.__data[1]=x.elements[1],J.__data[2]=x.elements[2],J.__data[3]=0,J.__data[4]=x.elements[3],J.__data[5]=x.elements[4],J.__data[6]=x.elements[5],J.__data[7]=0,J.__data[8]=x.elements[6],J.__data[9]=x.elements[7],J.__data[10]=x.elements[8],J.__data[11]=0):(x.toArray(J.__data,k),k+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,J.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(N,R,u,v){let E=N.value,M=R+"_"+u;if(v[M]===void 0)return typeof E=="number"||typeof E=="boolean"?v[M]=E:v[M]=E.clone(),!0;{let S=v[M];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return v[M]=E,!0}else if(S.equals(E)===!1)return S.copy(E),!0}return!1}function f(N){let R=N.uniforms,u=0,v=16;for(let M=0,S=R.length;M<S;M++){let D=Array.isArray(R[M])?R[M]:[R[M]];for(let p=0,J=D.length;p<J;p++){let X=D[p],C=Array.isArray(X.value)?X.value:[X.value];for(let k=0,w=C.length;k<w;k++){let x=C[k],ne=h(x),Y=u%v,se=Y%ne.boundary,me=Y+se;u+=se,me!==0&&v-me<ne.storage&&(u+=v-me),X.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=u,u+=ne.storage}}}let E=u%v;return E>0&&(u+=v-E),N.__size=u,N.__cache={},this}function h(N){let R={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(R.boundary=4,R.storage=4):N.isVector2?(R.boundary=8,R.storage=8):N.isVector3||N.isColor?(R.boundary=16,R.storage=12):N.isVector4?(R.boundary=16,R.storage=16):N.isMatrix3?(R.boundary=48,R.storage=48):N.isMatrix4?(R.boundary=64,R.storage=64):N.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",N),R}function o(N){let R=N.target;R.removeEventListener("dispose",o);let u=n.indexOf(R.__bindingPointIndex);n.splice(u,1),i.deleteBuffer(a[R.id]),delete a[R.id],delete $[R.id]}function I(){for(let N in a)i.deleteBuffer(a[N]);n=[],a={},$={}}return{bind:d,update:H,dispose:I}}var Sr=class{constructor(e={}){let{canvas:l=Tc(),context:t=null,depth:a=!0,stencil:$=!1,alpha:n=!1,antialias:r=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:H=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:s=!1,reversedDepthBuffer:B=!1}=e;this.isWebGLRenderer=!0;let m;if(t!==null){if(typeof WebGLRenderingContext<"u"&&t instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=t.getContextAttributes().alpha}else m=n;let f=new Uint32Array(4),h=new Int32Array(4),o=null,I=null,N=[],R=[];this.domElement=l,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let u=this,v=!1;this._outputColorSpace=Cl;let E=0,M=0,S=null,D=-1,p=null,J=new ol,X=new ol,C=null,k=new el(0),w=0,x=l.width,ne=l.height,Y=1,se=null,me=null,he=new ol(0,0,x,ne),Se=new ol(0,0,x,ne),ye=!1,Ke=new Oa,ke=!1,z=!1,te=new Il,Ae=new Z,Je=new ol,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Ue(){return S===null?Y:1}let K=t;function le(A,P){return l.getContext(A,P)}try{let A={alpha:!0,depth:a,stencil:$,antialias:r,premultipliedAlpha:d,preserveDrawingBuffer:H,powerPreference:c,failIfMajorPerformanceCaveat:s};if("setAttribute"in l&&l.setAttribute("data-engine",`three.js r${"180"}`),l.addEventListener("webglcontextlost",He,!1),l.addEventListener("webglcontextrestored",pe,!1),l.addEventListener("webglcontextcreationerror",re,!1),K===null){let P="webgl2";if(K=le(P,A),K===null)throw le(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ee,O,G,oe,de,Be,Pe,Xe,L,F,b,T,ie,_,j,V,$e,fe,U,Fe,ve,Re,ue,Ce;function g(){ee=new BI(K),ee.init(),Re=new Yo(K,ee),O=new nI(K,ee,e,Re),G=new ko(K,ee),O.reversedDepthBuffer&&B&&G.buffers.depth.setReversed(!0),oe=new fI(K),de=new Jo,Be=new Vo(K,ee,G,de,O,Re,oe),Pe=new dI(u),Xe=new mI(u),L=new A6(K),ue=new aI(K,L),F=new II(K,L,oe,ue),b=new FI(K,F,L,oe),U=new hI(K,O,Be),V=new rI(de),T=new Mo(u,Pe,Xe,ee,O,ue,V),ie=new Uo(u,de),_=new Zo,j=new bo(ee),fe=new iI(u,Pe,Xe,G,b,m,d),$e=new yo(u,b,O),Ce=new Go(K,oe,O,G),Fe=new $I(K,ee,oe),ve=new oI(K,ee,oe),oe.programs=T.programs,u.capabilities=O,u.extensions=ee,u.properties=de,u.renderLists=_,u.shadowMap=$e,u.state=G,u.info=oe}g();let ae=new dH(u,K);this.xr=ae,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let A=ee.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ee.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(A){A!==void 0&&(Y=A,this.setSize(x,ne,!1))},this.getSize=function(A){return A.set(x,ne)},this.setSize=function(A,P,y=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}x=A,ne=P,l.width=Math.floor(A*Y),l.height=Math.floor(P*Y),y===!0&&(l.style.width=A+"px",l.style.height=P+"px"),this.setViewport(0,0,A,P)},this.getDrawingBufferSize=function(A){return A.set(x*Y,ne*Y).floor()},this.setDrawingBufferSize=function(A,P,y){x=A,ne=P,Y=y,l.width=Math.floor(A*y),l.height=Math.floor(P*y),this.setViewport(0,0,A,P)},this.getCurrentViewport=function(A){return A.copy(J)},this.getViewport=function(A){return A.copy(he)},this.setViewport=function(A,P,y,q){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,P,y,q),G.viewport(J.copy(he).multiplyScalar(Y).round())},this.getScissor=function(A){return A.copy(Se)},this.setScissor=function(A,P,y,q){A.isVector4?Se.set(A.x,A.y,A.z,A.w):Se.set(A,P,y,q),G.scissor(X.copy(Se).multiplyScalar(Y).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(A){G.setScissorTest(ye=A)},this.setOpaqueSort=function(A){se=A},this.setTransparentSort=function(A){me=A},this.getClearColor=function(A){return A.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(A=!0,P=!0,y=!0){let q=0;if(A){let Q=!1;if(S!==null){let Ie=S.texture.format;Q=Ie===Wn||Ie===zn||Ie===Gn}if(Q){let Ie=S.texture.type,Ne=Ie===vt||Ie===si||Ie===Na||Ie===va||Ie===_n||Ie===Un,ge=fe.getClearColor(),Me=fe.getClearAlpha(),qe=ge.r,Ve=ge.g,be=ge.b;Ne?(f[0]=qe,f[1]=Ve,f[2]=be,f[3]=Me,K.clearBufferuiv(K.COLOR,0,f)):(h[0]=qe,h[1]=Ve,h[2]=be,h[3]=Me,K.clearBufferiv(K.COLOR,0,h))}else q|=K.COLOR_BUFFER_BIT}P&&(q|=K.DEPTH_BUFFER_BIT),y&&(q|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){l.removeEventListener("webglcontextlost",He,!1),l.removeEventListener("webglcontextrestored",pe,!1),l.removeEventListener("webglcontextcreationerror",re,!1),fe.dispose(),_.dispose(),j.dispose(),de.dispose(),Pe.dispose(),Xe.dispose(),b.dispose(),ue.dispose(),Ce.dispose(),T.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Dt),ae.removeEventListener("sessionend",pH),fi.stop()};function He(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let A=oe.autoReset,P=$e.enabled,y=$e.autoUpdate,q=$e.needsUpdate,Q=$e.type;g(),oe.autoReset=A,$e.enabled=P,$e.autoUpdate=y,$e.needsUpdate=q,$e.type=Q}function re(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function W(A){let P=A.target;P.removeEventListener("dispose",W),Ee(P)}function Ee(A){Qe(A),de.remove(A)}function Qe(A){let P=de.get(A).programs;P!==void 0&&(P.forEach(function(y){T.releaseProgram(y)}),A.isShaderMaterial&&T.releaseShaderCache(A))}this.renderBufferDirect=function(A,P,y,q,Q,Ie){P===null&&(P=Le);let Ne=Q.isMesh&&Q.matrixWorld.determinant()<0,ge=Us(A,P,y,q,Q);G.setMaterial(q,Ne);let Me=y.index,qe=1;if(q.wireframe===!0){if(Me=F.getWireframeAttribute(y),Me===void 0)return;qe=2}let Ve=y.drawRange,be=y.attributes.position,ze=Ve.start*qe,rl=(Ve.start+Ve.count)*qe;Ie!==null&&(ze=Math.max(ze,Ie.start*qe),rl=Math.min(rl,(Ie.start+Ie.count)*qe)),Me!==null?(ze=Math.max(ze,0),rl=Math.min(rl,Me.count)):be!=null&&(ze=Math.max(ze,0),rl=Math.min(rl,be.count));let Dl=rl-ze;if(Dl<0||Dl===1/0)return;ue.setup(Q,q,ge,y,Me);let ml,Hl=Fe;if(Me!==null&&(ml=L.get(Me),Hl=ve,Hl.setIndex(ml)),Q.isMesh)q.wireframe===!0?(G.setLineWidth(q.wireframeLinewidth*Ue()),Hl.setMode(K.LINES)):Hl.setMode(K.TRIANGLES);else if(Q.isLine){let Te=q.linewidth;Te===void 0&&(Te=1),G.setLineWidth(Te*Ue()),Q.isLineSegments?Hl.setMode(K.LINES):Q.isLineLoop?Hl.setMode(K.LINE_LOOP):Hl.setMode(K.LINE_STRIP)}else Q.isPoints?Hl.setMode(K.POINTS):Q.isSprite&&Hl.setMode(K.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)oa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Hl.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(ee.get("WEBGL_multi_draw"))Hl.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Te=Q._multiDrawStarts,hl=Q._multiDrawCounts,tl=Q._multiDrawCount,_l=Me?L.get(Me).bytesPerElement:1,Ui=de.get(q).currentProgram.getUniforms();for(let Ul=0;Ul<tl;Ul++)Ui.setValue(K,"_gl_DrawID",Ul),Hl.render(Te[Ul]/_l,hl[Ul])}else if(Q.isInstancedMesh)Hl.renderInstances(ze,Dl,Q.count);else if(y.isInstancedBufferGeometry){let Te=y._maxInstanceCount!==void 0?y._maxInstanceCount:1/0,hl=Math.min(y.instanceCount,Te);Hl.renderInstances(ze,Dl,hl)}else Hl.render(ze,Dl)};function Oe(A,P,y){A.transparent===!0&&A.side===vl&&A.forceSinglePass===!1?(A.side=kl,A.needsUpdate=!0,Q$(A,P,y),A.side=Ft,A.needsUpdate=!0,Q$(A,P,y),A.side=vl):Q$(A,P,y)}this.compile=function(A,P,y=null){y===null&&(y=A),I=j.get(y),I.init(P),R.push(I),y.traverseVisible(function(Q){Q.isLight&&Q.layers.test(P.layers)&&(I.pushLight(Q),Q.castShadow&&I.pushShadow(Q))}),A!==y&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(P.layers)&&(I.pushLight(Q),Q.castShadow&&I.pushShadow(Q))}),I.setupLights();let q=new Set;return A.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Ie=Q.material;if(Ie)if(Array.isArray(Ie))for(let Ne=0;Ne<Ie.length;Ne++){let ge=Ie[Ne];Oe(ge,y,Q),q.add(ge)}else Oe(Ie,y,Q),q.add(Ie)}),I=R.pop(),q},this.compileAsync=function(A,P,y=null){let q=this.compile(A,P,y);return new Promise(Q=>{function Ie(){if(q.forEach(function(Ne){de.get(Ne).currentProgram.isReady()&&q.delete(Ne)}),q.size===0){Q(A);return}setTimeout(Ie,10)}ee.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let xe=null;function Jt(A){xe&&xe(A)}function Dt(){fi.stop()}function pH(){fi.start()}let fi=new Fs;fi.setAnimationLoop(Jt),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(A){xe=A,ae.setAnimationLoop(A),A===null?fi.stop():fi.start()},ae.addEventListener("sessionstart",Dt),ae.addEventListener("sessionend",pH),this.render=function(A,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(P),P=ae.getCamera()),A.isScene===!0&&A.onBeforeRender(u,A,P,S),I=j.get(A,R.length),I.init(P),R.push(I),te.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Ke.setFromProjectionMatrix(te,ft,P.reversedDepth),z=this.localClippingEnabled,ke=V.init(this.clippingPlanes,z),o=_.get(A,N.length),o.init(),N.push(o),ae.enabled===!0&&ae.isPresenting===!0){let Ie=u.xr.getDepthSensingMesh();Ie!==null&&yr(Ie,P,-1/0,u.sortObjects)}yr(A,P,0,u.sortObjects),o.finish(),u.sortObjects===!0&&o.sort(se,me),je=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,je&&fe.addToRenderList(o,A),this.info.render.frame++,ke===!0&&V.beginShadows();let y=I.state.shadowsArray;$e.render(y,A,P),ke===!0&&V.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=o.opaque,Q=o.transmissive;if(I.setupLights(),P.isArrayCamera){let Ie=P.cameras;if(Q.length>0)for(let Ne=0,ge=Ie.length;Ne<ge;Ne++){let Me=Ie[Ne];AH(q,Q,A,Me)}je&&fe.render(A);for(let Ne=0,ge=Ie.length;Ne<ge;Ne++){let Me=Ie[Ne];DH(o,A,Me,Me.viewport)}}else Q.length>0&&AH(q,Q,A,P),je&&fe.render(A),DH(o,A,P);S!==null&&M===0&&(Be.updateMultisampleRenderTarget(S),Be.updateRenderTargetMipmap(S)),A.isScene===!0&&A.onAfterRender(u,A,P),ue.resetDefaultState(),D=-1,p=null,R.pop(),R.length>0?(I=R[R.length-1],ke===!0&&V.setGlobalState(u.clippingPlanes,I.state.camera)):I=null,N.pop(),N.length>0?o=N[N.length-1]:o=null};function yr(A,P,y,q){if(A.visible===!1)return;if(A.layers.test(P.layers)){if(A.isGroup)y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(P);else if(A.isLight)I.pushLight(A),A.castShadow&&I.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ke.intersectsSprite(A)){q&&Je.setFromMatrixPosition(A.matrixWorld).applyMatrix4(te);let Ne=b.update(A),ge=A.material;ge.visible&&o.push(A,Ne,ge,y,Je.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ke.intersectsObject(A))){let Ne=b.update(A),ge=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Je.copy(A.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Je.copy(Ne.boundingSphere.center)),Je.applyMatrix4(A.matrixWorld).applyMatrix4(te)),Array.isArray(ge)){let Me=Ne.groups;for(let qe=0,Ve=Me.length;qe<Ve;qe++){let be=Me[qe],ze=ge[be.materialIndex];ze&&ze.visible&&o.push(A,Ne,ze,y,Je.z,be)}}else ge.visible&&o.push(A,Ne,ge,y,Je.z,null)}}let Ie=A.children;for(let Ne=0,ge=Ie.length;Ne<ge;Ne++)yr(Ie[Ne],P,y,q)}function DH(A,P,y,q){let Q=A.opaque,Ie=A.transmissive,Ne=A.transparent;I.setupLightsView(y),ke===!0&&V.setGlobalState(u.clippingPlanes,y),q&&G.viewport(J.copy(q)),Q.length>0&&P$(Q,P,y),Ie.length>0&&P$(Ie,P,y),Ne.length>0&&P$(Ne,P,y),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function AH(A,P,y,q){if((y.isScene===!0?y.overrideMaterial:null)!==null)return;I.state.transmissionRenderTarget[q.id]===void 0&&(I.state.transmissionRenderTarget[q.id]=new Ht(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float")?La:vt,minFilter:ci,samples:4,stencilBuffer:$,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ll.workingColorSpace}));let Ie=I.state.transmissionRenderTarget[q.id],Ne=q.viewport||J;Ie.setSize(Ne.z*u.transmissionResolutionScale,Ne.w*u.transmissionResolutionScale);let ge=u.getRenderTarget(),Me=u.getActiveCubeFace(),qe=u.getActiveMipmapLevel();u.setRenderTarget(Ie),u.getClearColor(k),w=u.getClearAlpha(),w<1&&u.setClearColor(16777215,.5),u.clear(),je&&fe.render(y);let Ve=u.toneMapping;u.toneMapping=bt;let be=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),I.setupLightsView(q),ke===!0&&V.setGlobalState(u.clippingPlanes,q),P$(A,y,q),Be.updateMultisampleRenderTarget(Ie),Be.updateRenderTargetMipmap(Ie),ee.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let rl=0,Dl=P.length;rl<Dl;rl++){let ml=P[rl],Hl=ml.object,Te=ml.geometry,hl=ml.material,tl=ml.group;if(hl.side===vl&&Hl.layers.test(q.layers)){let _l=hl.side;hl.side=kl,hl.needsUpdate=!0,RH(Hl,y,q,Te,hl,tl),hl.side=_l,hl.needsUpdate=!0,ze=!0}}ze===!0&&(Be.updateMultisampleRenderTarget(Ie),Be.updateRenderTargetMipmap(Ie))}u.setRenderTarget(ge,Me,qe),u.setClearColor(k,w),be!==void 0&&(q.viewport=be),u.toneMapping=Ve}function P$(A,P,y){let q=P.isScene===!0?P.overrideMaterial:null;for(let Q=0,Ie=A.length;Q<Ie;Q++){let Ne=A[Q],ge=Ne.object,Me=Ne.geometry,qe=Ne.group,Ve=Ne.material;Ve.allowOverride===!0&&q!==null&&(Ve=q),ge.layers.test(y.layers)&&RH(ge,P,y,Me,Ve,qe)}}function RH(A,P,y,q,Q,Ie){A.onBeforeRender(u,P,y,q,Q,Ie),A.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(u,P,y,q,A,Ie),Q.transparent===!0&&Q.side===vl&&Q.forceSinglePass===!1?(Q.side=kl,Q.needsUpdate=!0,u.renderBufferDirect(y,P,q,Q,A,Ie),Q.side=Ft,Q.needsUpdate=!0,u.renderBufferDirect(y,P,q,Q,A,Ie),Q.side=vl):u.renderBufferDirect(y,P,q,Q,A,Ie),A.onAfterRender(u,P,y,q,Q,Ie)}function Q$(A,P,y){P.isScene!==!0&&(P=Le);let q=de.get(A),Q=I.state.lights,Ie=I.state.shadowsArray,Ne=Q.state.version,ge=T.getParameters(A,Q.state,Ie,P,y),Me=T.getProgramCacheKey(ge),qe=q.programs;q.environment=A.isMeshStandardMaterial?P.environment:null,q.fog=P.fog,q.envMap=(A.isMeshStandardMaterial?Xe:Pe).get(A.envMap||q.environment),q.envMapRotation=q.environment!==null&&A.envMap===null?P.environmentRotation:A.envMapRotation,qe===void 0&&(A.addEventListener("dispose",W),qe=new Map,q.programs=qe);let Ve=qe.get(Me);if(Ve!==void 0){if(q.currentProgram===Ve&&q.lightsStateVersion===Ne)return LH(A,ge),Ve}else ge.uniforms=T.getUniforms(A),A.onBeforeCompile(ge,u),Ve=T.acquireProgram(ge,Me),qe.set(Me,Ve),q.uniforms=ge.uniforms;let be=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(be.clippingPlanes=V.uniform),LH(A,ge),q.needsLights=zs(A),q.lightsStateVersion=Ne,q.needsLights&&(be.ambientLightColor.value=Q.state.ambient,be.lightProbe.value=Q.state.probe,be.directionalLights.value=Q.state.directional,be.directionalLightShadows.value=Q.state.directionalShadow,be.spotLights.value=Q.state.spot,be.spotLightShadows.value=Q.state.spotShadow,be.rectAreaLights.value=Q.state.rectArea,be.ltc_1.value=Q.state.rectAreaLTC1,be.ltc_2.value=Q.state.rectAreaLTC2,be.pointLights.value=Q.state.point,be.pointLightShadows.value=Q.state.pointShadow,be.hemisphereLights.value=Q.state.hemi,be.directionalShadowMap.value=Q.state.directionalShadowMap,be.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,be.spotShadowMap.value=Q.state.spotShadowMap,be.spotLightMatrix.value=Q.state.spotLightMatrix,be.spotLightMap.value=Q.state.spotLightMap,be.pointShadowMap.value=Q.state.pointShadowMap,be.pointShadowMatrix.value=Q.state.pointShadowMatrix),q.currentProgram=Ve,q.uniformsList=null,Ve}function NH(A){if(A.uniformsList===null){let P=A.currentProgram.getUniforms();A.uniformsList=Ja.seqWithValue(P.seq,A.uniforms)}return A.uniformsList}function LH(A,P){let y=de.get(A);y.outputColorSpace=P.outputColorSpace,y.batching=P.batching,y.batchingColor=P.batchingColor,y.instancing=P.instancing,y.instancingColor=P.instancingColor,y.instancingMorph=P.instancingMorph,y.skinning=P.skinning,y.morphTargets=P.morphTargets,y.morphNormals=P.morphNormals,y.morphColors=P.morphColors,y.morphTargetsCount=P.morphTargetsCount,y.numClippingPlanes=P.numClippingPlanes,y.numIntersection=P.numClipIntersection,y.vertexAlphas=P.vertexAlphas,y.vertexTangents=P.vertexTangents,y.toneMapping=P.toneMapping}function Us(A,P,y,q,Q){P.isScene!==!0&&(P=Le),Be.resetTextureUnits();let Ie=P.fog,Ne=q.isMeshStandardMaterial?P.environment:null,ge=S===null?u.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Li,Me=(q.isMeshStandardMaterial?Xe:Pe).get(q.envMap||Ne),qe=q.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,Ve=!!y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),be=!!y.morphAttributes.position,ze=!!y.morphAttributes.normal,rl=!!y.morphAttributes.color,Dl=bt;q.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Dl=u.toneMapping);let ml=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,Hl=ml!==void 0?ml.length:0,Te=de.get(q),hl=I.state.lights;if(ke===!0&&(z===!0||A!==p)){let Ql=A===p&&q.id===D;V.setState(q,A,Ql)}let tl=!1;q.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==hl.state.version||Te.outputColorSpace!==ge||Q.isBatchedMesh&&Te.batching===!1||!Q.isBatchedMesh&&Te.batching===!0||Q.isBatchedMesh&&Te.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Te.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Te.instancing===!1||!Q.isInstancedMesh&&Te.instancing===!0||Q.isSkinnedMesh&&Te.skinning===!1||!Q.isSkinnedMesh&&Te.skinning===!0||Q.isInstancedMesh&&Te.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Te.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Te.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Te.instancingMorph===!1&&Q.morphTexture!==null||Te.envMap!==Me||q.fog===!0&&Te.fog!==Ie||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==V.numPlanes||Te.numIntersection!==V.numIntersection)||Te.vertexAlphas!==qe||Te.vertexTangents!==Ve||Te.morphTargets!==be||Te.morphNormals!==ze||Te.morphColors!==rl||Te.toneMapping!==Dl||Te.morphTargetsCount!==Hl)&&(tl=!0):(tl=!0,Te.__version=q.version);let _l=Te.currentProgram;tl===!0&&(_l=Q$(q,P,Q));let Ui=!1,Ul=!1,ja=!1,Fl=_l.getUniforms(),$t=Te.uniforms;if(G.useProgram(_l.program)&&(Ui=!0,Ul=!0,ja=!0),q.id!==D&&(D=q.id,Ul=!0),Ui||p!==A){G.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Fl.setValue(K,"projectionMatrix",A.projectionMatrix),Fl.setValue(K,"viewMatrix",A.matrixWorldInverse);let Vl=Fl.map.cameraPosition;Vl!==void 0&&Vl.setValue(K,Ae.setFromMatrixPosition(A.matrixWorld)),O.logarithmicDepthBuffer&&Fl.setValue(K,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Fl.setValue(K,"isOrthographic",A.isOrthographicCamera===!0),p!==A&&(p=A,Ul=!0,ja=!0)}if(Q.isSkinnedMesh){Fl.setOptional(K,Q,"bindMatrix"),Fl.setOptional(K,Q,"bindMatrixInverse");let Ql=Q.skeleton;Ql&&(Ql.boneTexture===null&&Ql.computeBoneTexture(),Fl.setValue(K,"boneTexture",Ql.boneTexture,Be))}Q.isBatchedMesh&&(Fl.setOptional(K,Q,"batchingTexture"),Fl.setValue(K,"batchingTexture",Q._matricesTexture,Be),Fl.setOptional(K,Q,"batchingIdTexture"),Fl.setValue(K,"batchingIdTexture",Q._indirectTexture,Be),Fl.setOptional(K,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Fl.setValue(K,"batchingColorTexture",Q._colorsTexture,Be));let nt=y.morphAttributes;if((nt.position!==void 0||nt.normal!==void 0||nt.color!==void 0)&&U.update(Q,y,_l),(Ul||Te.receiveShadow!==Q.receiveShadow)&&(Te.receiveShadow=Q.receiveShadow,Fl.setValue(K,"receiveShadow",Q.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&($t.envMap.value=Me,$t.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&P.environment!==null&&($t.envMapIntensity.value=P.environmentIntensity),Ul&&(Fl.setValue(K,"toneMappingExposure",u.toneMappingExposure),Te.needsLights&&Gs($t,ja),Ie&&q.fog===!0&&ie.refreshFogUniforms($t,Ie),ie.refreshMaterialUniforms($t,q,Y,ne,I.state.transmissionRenderTarget[A.id]),Ja.upload(K,NH(Te),$t,Be)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ja.upload(K,NH(Te),$t,Be),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Fl.setValue(K,"center",Q.center),Fl.setValue(K,"modelViewMatrix",Q.modelViewMatrix),Fl.setValue(K,"normalMatrix",Q.normalMatrix),Fl.setValue(K,"modelMatrix",Q.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Ql=q.uniformsGroups;for(let Vl=0,qr=Ql.length;Vl<qr;Vl++){let hi=Ql[Vl];Ce.update(hi,_l),Ce.bind(hi,_l)}}return _l}function Gs(A,P){A.ambientLightColor.needsUpdate=P,A.lightProbe.needsUpdate=P,A.directionalLights.needsUpdate=P,A.directionalLightShadows.needsUpdate=P,A.pointLights.needsUpdate=P,A.pointLightShadows.needsUpdate=P,A.spotLights.needsUpdate=P,A.spotLightShadows.needsUpdate=P,A.rectAreaLights.needsUpdate=P,A.hemisphereLights.needsUpdate=P}function zs(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(A,P,y){let q=de.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),de.get(A.texture).__webglTexture=P,de.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:y,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,P){let y=de.get(A);y.__webglFramebuffer=P,y.__useDefaultFramebuffer=P===void 0};let Ws=K.createFramebuffer();this.setRenderTarget=function(A,P=0,y=0){S=A,E=P,M=y;let q=!0,Q=null,Ie=!1,Ne=!1;if(A){let Me=de.get(A);if(Me.__useDefaultFramebuffer!==void 0)G.bindFramebuffer(K.FRAMEBUFFER,null),q=!1;else if(Me.__webglFramebuffer===void 0)Be.setupRenderTarget(A);else if(Me.__hasExternalTextures)Be.rebindTextures(A,de.get(A.texture).__webglTexture,de.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let be=A.depthTexture;if(Me.__boundDepthTexture!==be){if(be!==null&&de.has(be)&&(A.width!==be.image.width||A.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(A)}}let qe=A.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ne=!0);let Ve=de.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ve[P])?Q=Ve[P][y]:Q=Ve[P],Ie=!0):A.samples>0&&Be.useMultisampledRTT(A)===!1?Q=de.get(A).__webglMultisampledFramebuffer:Array.isArray(Ve)?Q=Ve[y]:Q=Ve,J.copy(A.viewport),X.copy(A.scissor),C=A.scissorTest}else J.copy(he).multiplyScalar(Y).floor(),X.copy(Se).multiplyScalar(Y).floor(),C=ye;if(y!==0&&(Q=Ws),G.bindFramebuffer(K.FRAMEBUFFER,Q)&&q&&G.drawBuffers(A,Q),G.viewport(J),G.scissor(X),G.setScissorTest(C),Ie){let Me=de.get(A.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+P,Me.__webglTexture,y)}else if(Ne){let Me=P;for(let qe=0;qe<A.textures.length;qe++){let Ve=de.get(A.textures[qe]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+qe,Ve.__webglTexture,y,Me)}}else if(A!==null&&y!==0){let Me=de.get(A.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Me.__webglTexture,y)}D=-1},this.readRenderTargetPixels=function(A,P,y,q,Q,Ie,Ne,ge=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=de.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ne!==void 0&&(Me=Me[Ne]),Me){G.bindFramebuffer(K.FRAMEBUFFER,Me);try{let qe=A.textures[ge],Ve=qe.format,be=qe.type;if(!O.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!O.textureTypeReadable(be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=A.width-q&&y>=0&&y<=A.height-Q&&(A.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+ge),K.readPixels(P,y,q,Q,Re.convert(Ve),Re.convert(be),Ie))}finally{let qe=S!==null?de.get(S).__webglFramebuffer:null;G.bindFramebuffer(K.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(A,P,y,q,Q,Ie,Ne,ge=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=de.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ne!==void 0&&(Me=Me[Ne]),Me)if(P>=0&&P<=A.width-q&&y>=0&&y<=A.height-Q){G.bindFramebuffer(K.FRAMEBUFFER,Me);let qe=A.textures[ge],Ve=qe.format,be=qe.type;if(!O.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,ze),K.bufferData(K.PIXEL_PACK_BUFFER,Ie.byteLength,K.STREAM_READ),A.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+ge),K.readPixels(P,y,q,Q,Re.convert(Ve),Re.convert(be),0);let rl=S!==null?de.get(S).__webglFramebuffer:null;G.bindFramebuffer(K.FRAMEBUFFER,rl);let Dl=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await yc(K,Dl,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,ze),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Ie),K.deleteBuffer(ze),K.deleteSync(Dl),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,P=null,y=0){let q=Math.pow(2,-y),Q=Math.floor(A.image.width*q),Ie=Math.floor(A.image.height*q),Ne=P!==null?P.x:0,ge=P!==null?P.y:0;Be.setTexture2D(A,0),K.copyTexSubImage2D(K.TEXTURE_2D,y,0,0,Ne,ge,Q,Ie),G.unbindTexture()};let Os=K.createFramebuffer(),em=K.createFramebuffer();this.copyTextureToTexture=function(A,P,y=null,q=null,Q=0,Ie=null){Ie===null&&(Q!==0?(oa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ie=Q,Q=0):Ie=0);let Ne,ge,Me,qe,Ve,be,ze,rl,Dl,ml=A.isCompressedTexture?A.mipmaps[Ie]:A.image;if(y!==null)Ne=y.max.x-y.min.x,ge=y.max.y-y.min.y,Me=y.isBox3?y.max.z-y.min.z:1,qe=y.min.x,Ve=y.min.y,be=y.isBox3?y.min.z:0;else{let nt=Math.pow(2,-Q);Ne=Math.floor(ml.width*nt),ge=Math.floor(ml.height*nt),A.isDataArrayTexture?Me=ml.depth:A.isData3DTexture?Me=Math.floor(ml.depth*nt):Me=1,qe=0,Ve=0,be=0}q!==null?(ze=q.x,rl=q.y,Dl=q.z):(ze=0,rl=0,Dl=0);let Hl=Re.convert(P.format),Te=Re.convert(P.type),hl;P.isData3DTexture?(Be.setTexture3D(P,0),hl=K.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Be.setTexture2DArray(P,0),hl=K.TEXTURE_2D_ARRAY):(Be.setTexture2D(P,0),hl=K.TEXTURE_2D),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,P.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,P.unpackAlignment);let tl=K.getParameter(K.UNPACK_ROW_LENGTH),_l=K.getParameter(K.UNPACK_IMAGE_HEIGHT),Ui=K.getParameter(K.UNPACK_SKIP_PIXELS),Ul=K.getParameter(K.UNPACK_SKIP_ROWS),ja=K.getParameter(K.UNPACK_SKIP_IMAGES);K.pixelStorei(K.UNPACK_ROW_LENGTH,ml.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,ml.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,qe),K.pixelStorei(K.UNPACK_SKIP_ROWS,Ve),K.pixelStorei(K.UNPACK_SKIP_IMAGES,be);let Fl=A.isDataArrayTexture||A.isData3DTexture,$t=P.isDataArrayTexture||P.isData3DTexture;if(A.isDepthTexture){let nt=de.get(A),Ql=de.get(P),Vl=de.get(nt.__renderTarget),qr=de.get(Ql.__renderTarget);G.bindFramebuffer(K.READ_FRAMEBUFFER,Vl.__webglFramebuffer),G.bindFramebuffer(K.DRAW_FRAMEBUFFER,qr.__webglFramebuffer);for(let hi=0;hi<Me;hi++)Fl&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,de.get(A).__webglTexture,Q,be+hi),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,de.get(P).__webglTexture,Ie,Dl+hi)),K.blitFramebuffer(qe,Ve,Ne,ge,ze,rl,Ne,ge,K.DEPTH_BUFFER_BIT,K.NEAREST);G.bindFramebuffer(K.READ_FRAMEBUFFER,null),G.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(Q!==0||A.isRenderTargetTexture||de.has(A)){let nt=de.get(A),Ql=de.get(P);G.bindFramebuffer(K.READ_FRAMEBUFFER,Os),G.bindFramebuffer(K.DRAW_FRAMEBUFFER,em);for(let Vl=0;Vl<Me;Vl++)Fl?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,nt.__webglTexture,Q,be+Vl):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,nt.__webglTexture,Q),$t?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ql.__webglTexture,Ie,Dl+Vl):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ql.__webglTexture,Ie),Q!==0?K.blitFramebuffer(qe,Ve,Ne,ge,ze,rl,Ne,ge,K.COLOR_BUFFER_BIT,K.NEAREST):$t?K.copyTexSubImage3D(hl,Ie,ze,rl,Dl+Vl,qe,Ve,Ne,ge):K.copyTexSubImage2D(hl,Ie,ze,rl,qe,Ve,Ne,ge);G.bindFramebuffer(K.READ_FRAMEBUFFER,null),G.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else $t?A.isDataTexture||A.isData3DTexture?K.texSubImage3D(hl,Ie,ze,rl,Dl,Ne,ge,Me,Hl,Te,ml.data):P.isCompressedArrayTexture?K.compressedTexSubImage3D(hl,Ie,ze,rl,Dl,Ne,ge,Me,Hl,ml.data):K.texSubImage3D(hl,Ie,ze,rl,Dl,Ne,ge,Me,Hl,Te,ml):A.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Ie,ze,rl,Ne,ge,Hl,Te,ml.data):A.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Ie,ze,rl,ml.width,ml.height,Hl,ml.data):K.texSubImage2D(K.TEXTURE_2D,Ie,ze,rl,Ne,ge,Hl,Te,ml);K.pixelStorei(K.UNPACK_ROW_LENGTH,tl),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,_l),K.pixelStorei(K.UNPACK_SKIP_PIXELS,Ui),K.pixelStorei(K.UNPACK_SKIP_ROWS,Ul),K.pixelStorei(K.UNPACK_SKIP_IMAGES,ja),Ie===0&&P.generateMipmaps&&K.generateMipmap(hl),G.unbindTexture()},this.initRenderTarget=function(A){de.get(A).__webglFramebuffer===void 0&&Be.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Be.setTextureCube(A,0):A.isData3DTexture?Be.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Be.setTexture2DArray(A,0):Be.setTexture2D(A,0),G.unbindTexture()},this.resetState=function(){E=0,M=0,S=null,G.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ft}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let l=this.getContext();l.drawingBufferColorSpace=ll._getDrawingBufferColorSpace(e),l.unpackColorSpace=ll._getUnpackColorSpace()}};var Rs={type:"change"},sH={type:"start"},Ls={type:"end"},gr=new ei,Ns=new dt,zo=Math.cos(70*qd.DEG2RAD),Ml=new Z,Yl=2*Math.PI,dl={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},cH=1e-6,Xr=class extends h${constructor(e,l=null){super(e,l),this.state=dl.NONE,this.target=new Z,this.cursor=new Z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:di.ROTATE,MIDDLE:di.DOLLY,RIGHT:di.PAN},this.touches={ONE:Hi.ROTATE,TWO:Hi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Z,this._lastQuaternion=new yl,this._lastTargetPosition=new Z,this._quat=new yl().setFromUnitVectors(e.up,new Z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ri,this._sphericalDelta=new ri,this._scale=1,this._panOffset=new Z,this._rotateStart=new ce,this._rotateEnd=new ce,this._rotateDelta=new ce,this._panStart=new ce,this._panEnd=new ce,this._panDelta=new ce,this._dollyStart=new ce,this._dollyEnd=new ce,this._dollyDelta=new ce,this._dollyDirection=new Z,this._mouse=new ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Oo.bind(this),this._onPointerDown=Wo.bind(this),this._onPointerUp=ef.bind(this),this._onContextMenu=df.bind(this),this._onMouseWheel=af.bind(this),this._onKeyDown=$f.bind(this),this._onTouchStart=nf.bind(this),this._onTouchMove=rf.bind(this),this._onMouseDown=lf.bind(this),this._onMouseMove=tf.bind(this),this._interceptControlDown=Hf.bind(this),this._interceptControlUp=cf.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Rs),this.update(),this.state=dl.NONE}update(e=null){let l=this.object.position;Ml.copy(l).sub(this.target),Ml.applyQuaternion(this._quat),this._spherical.setFromVector3(Ml),this.autoRotate&&this.state===dl.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let t=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(t)&&isFinite(a)&&(t<-Math.PI?t+=Yl:t>Math.PI&&(t-=Yl),a<-Math.PI?a+=Yl:a>Math.PI&&(a-=Yl),t<=a?this._spherical.theta=Math.max(t,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(t+a)/2?Math.max(t,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let $=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let n=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),$=n!=this._spherical.radius}if(Ml.setFromSpherical(this._spherical),Ml.applyQuaternion(this._quatInverse),l.copy(this.target).add(Ml),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let n=null;if(this.object.isPerspectiveCamera){let r=Ml.length();n=this._clampDistance(r*this._scale);let d=r-n;this.object.position.addScaledVector(this._dollyDirection,d),this.object.updateMatrixWorld(),$=!!d}else if(this.object.isOrthographicCamera){let r=new Z(this._mouse.x,this._mouse.y,0);r.unproject(this.object);let d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),$=d!==this.object.zoom;let H=new Z(this._mouse.x,this._mouse.y,0);H.unproject(this.object),this.object.position.sub(H).add(r),this.object.updateMatrixWorld(),n=Ml.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;n!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(n).add(this.object.position):(gr.origin.copy(this.object.position),gr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(gr.direction))<zo?this.object.lookAt(this.target):(Ns.setFromNormalAndCoplanarPoint(this.object.up,this.target),gr.intersectPlane(Ns,this.target))))}else if(this.object.isOrthographicCamera){let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),n!==this.object.zoom&&(this.object.updateProjectionMatrix(),$=!0)}return this._scale=1,this._performCursorZoom=!1,$||this._lastPosition.distanceToSquared(this.object.position)>cH||8*(1-this._lastQuaternion.dot(this.object.quaternion))>cH||this._lastTargetPosition.distanceToSquared(this.target)>cH?(this.dispatchEvent(Rs),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Yl/60*this.autoRotateSpeed*e:Yl/60/60*this.autoRotateSpeed}_getZoomScale(e){let l=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*l)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,l){Ml.setFromMatrixColumn(l,0),Ml.multiplyScalar(-e),this._panOffset.add(Ml)}_panUp(e,l){this.screenSpacePanning===!0?Ml.setFromMatrixColumn(l,1):(Ml.setFromMatrixColumn(l,0),Ml.crossVectors(this.object.up,Ml)),Ml.multiplyScalar(e),this._panOffset.add(Ml)}_pan(e,l){let t=this.domElement;if(this.object.isPerspectiveCamera){let a=this.object.position;Ml.copy(a).sub(this.target);let $=Ml.length();$*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*$/t.clientHeight,this.object.matrix),this._panUp(2*l*$/t.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/t.clientWidth,this.object.matrix),this._panUp(l*(this.object.top-this.object.bottom)/this.object.zoom/t.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,l){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let t=this.domElement.getBoundingClientRect(),a=e-t.left,$=l-t.top,n=t.width,r=t.height;this._mouse.x=a/n*2-1,this._mouse.y=-($/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let l=this.domElement;this._rotateLeft(Yl*this._rotateDelta.x/l.clientHeight),this._rotateUp(Yl*this._rotateDelta.y/l.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let l=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Yl*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),l=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Yl*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),l=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Yl*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),l=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Yl*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),l=!0;break}l&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let l=this._getSecondPointerPosition(e),t=.5*(e.pageX+l.x),a=.5*(e.pageY+l.y);this._rotateStart.set(t,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let l=this._getSecondPointerPosition(e),t=.5*(e.pageX+l.x),a=.5*(e.pageY+l.y);this._panStart.set(t,a)}}_handleTouchStartDolly(e){let l=this._getSecondPointerPosition(e),t=e.pageX-l.x,a=e.pageY-l.y,$=Math.sqrt(t*t+a*a);this._dollyStart.set(0,$)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),a=.5*(e.pageX+t.x),$=.5*(e.pageY+t.y);this._rotateEnd.set(a,$)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let l=this.domElement;this._rotateLeft(Yl*this._rotateDelta.x/l.clientHeight),this._rotateUp(Yl*this._rotateDelta.y/l.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let l=this._getSecondPointerPosition(e),t=.5*(e.pageX+l.x),a=.5*(e.pageY+l.y);this._panEnd.set(t,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let l=this._getSecondPointerPosition(e),t=e.pageX-l.x,a=e.pageY-l.y,$=Math.sqrt(t*t+a*a);this._dollyEnd.set(0,$),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let n=(e.pageX+l.x)*.5,r=(e.pageY+l.y)*.5;this._updateZoomParameters(n,r)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let l=0;l<this._pointers.length;l++)if(this._pointers[l]==e.pointerId){this._pointers.splice(l,1);return}}_isTrackingPointer(e){for(let l=0;l<this._pointers.length;l++)if(this._pointers[l]==e.pointerId)return!0;return!1}_trackPointer(e){let l=this._pointerPositions[e.pointerId];l===void 0&&(l=new ce,this._pointerPositions[e.pointerId]=l),l.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let l=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[l]}_customWheelEvent(e){let l=e.deltaMode,t={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(l){case 1:t.deltaY*=16;break;case 2:t.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(t.deltaY*=10),t}};function Wo(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Oo(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function ef(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ls),this.state=dl.NONE;break;case 1:let e=this._pointers[0],l=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:l.x,pageY:l.y});break}}function lf(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case di.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=dl.DOLLY;break;case di.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=dl.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=dl.ROTATE}break;case di.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=dl.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=dl.PAN}break;default:this.state=dl.NONE}this.state!==dl.NONE&&this.dispatchEvent(sH)}function tf(i){switch(this.state){case dl.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case dl.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case dl.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function af(i){this.enabled===!1||this.enableZoom===!1||this.state!==dl.NONE||(i.preventDefault(),this.dispatchEvent(sH),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Ls))}function $f(i){this.enabled!==!1&&this._handleKeyDown(i)}function nf(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Hi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=dl.TOUCH_ROTATE;break;case Hi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=dl.TOUCH_PAN;break;default:this.state=dl.NONE}break;case 2:switch(this.touches.TWO){case Hi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=dl.TOUCH_DOLLY_PAN;break;case Hi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=dl.TOUCH_DOLLY_ROTATE;break;default:this.state=dl.NONE}break;default:this.state=dl.NONE}this.state!==dl.NONE&&this.dispatchEvent(sH)}function rf(i){switch(this._trackPointer(i),this.state){case dl.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case dl.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case dl.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case dl.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=dl.NONE}}function df(i){this.enabled!==!1&&i.preventDefault()}function Hf(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function cf(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Al=Math.PI,mt=2*Al,{sin:Ge,cos:Ll,pow:SF,abs:mH,min:yt,max:qi,sqrt:sf}=Math,K$=i=>yt(1,qi(0,i)),qt=(i,e,l)=>i+(e-i)*l,Pl=i=>(i=K$(i),i*i*(3-2*i)),BH=1237;function il(){return BH=Math.imul(1664525,BH)+1013904223>>>0,BH/4294967296}var Rl={density:{value:1},hd:{value:1},lightVP:{value:new Il},depthMap:{value:null},pixel:{value:732e-6},time:{value:0},night:{value:0},openGate:{value:0},doorZ:{value:-1e3},gateLuma:{value:0}},mf=new sl({uniforms:Rl,side:vl,vertexShader:`
 attribute vec4 tint;
 varying vec4 vC;
 varying vec3 vN,vP,vLocal;
 uniform float time;
 void main(){
  vC=tint;vN=normalize(mat3(modelMatrix)*normal);vLocal=position;
  vec4 p=modelMatrix*vec4(position,1.);
  if(tint.w>3.5 && tint.w<4.5){
   float w=clamp((.1-position.y)*.073,0.,.49);
   p.z+=w*(sin(time*2.6+p.y*1.55+p.x)*.57+sin(time*3.+p.y*3.)*.17);
   p.x+=w*(1.9+sin(time*2.2+p.y*.8+p.z)*.82);
  }
  vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;
 }`,fragmentShader:`
 varying vec4 vC;
 varying vec3 vN,vP,vLocal;
 uniform float time,night,openGate,doorZ,gateLuma;
 uniform mat4 lightVP;
 uniform sampler2D depthMap;
 uniform float pixel;
 float sun(vec3 p,vec3 n){
   vec3 u=(lightVP*vec4(p+n*.017,1.)).xyz*.5+.5;
   vec3 b=abs(u-.5);
   float f=1.-smoothstep(.398,.496,max(b.x,max(b.y,b.z)));
   if(f<.001)return 1.;
   float shade=0.;
   for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec2 st=u.xy+vec2(float(x),float(y))*pixel;
    float d=texture2D(depthMap,st).x;
    shade+=smoothstep(.00015,.00052,u.z-d);
   }
   return 1.-shade*f/9.;
 }
 float hash(vec2 p){
  vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
 }
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
   vec3 n=normalize(vN);
   vec3 V=cameraPosition-vP;float d=length(V);V/=d;
   if(dot(n,V)<0.)n=-n;
   float type=vC.w;
   vec3 L=normalize(vec3(-.77,.81,-.30));
   float nd=dot(n,L);
   float sh=nd>0.?sun(vP,n):1.;
   float lam=(smoothstep(-.18,.18,nd)*.34+max(nd,0.)*.69)*(.20+.80*sh);
   float spec=max(0.,dot(n,normalize(V+L)));
   vec3 light=mix(vec3(.545,.668,.895),vec3(1.124,1.077,.977),lam);
   light+=vec3(.018,.021,.024)*clamp(n.y,0.,1.);
   light*=.89+.11*n.y;
   vec3 dark=mix(vec3(.172,.254,.48),vec3(.588,.772,1.083),lam);
   vec3 col=vC.rgb*mix(light,dark,night);
   if(type<.5 || (type>2.5&&type<3.5)){
    vec2 st=vec2(vP.x+vP.y*.53,vP.z+vP.y*.79);
    float nv=noise(st*2.8)+.42*noise(st*13.)+.17*noise(st*76.);
    col*=.905+.068*nv;
    float marbleEdge=abs(sin(st.x*2.3+st.y*3.5+nv*3.));
    col-=vec3(.022,.017,.012)*(1.-smoothstep(.01,.105,marbleEdge));
    float line=abs(sin(st.x*1.9+st.y*.92+nv*2.1));
    col-=.036*(1.-smoothstep(0.,.17,line));
    if(type>2.5){
      float shadow=smoothstep(.045,.073,sin(vP.z*.396-vP.x*.29)*.5+.5);
      col*=mix(vec3(.77,.85,.97),vec3(1.),shadow);
      col+=pow(spec,22.)*vec3(.094,.089,.081);
      float joint=max(abs(vLocal.z)-.924,abs(vLocal.x)-1.652);
      if(abs(vLocal.z)<1.&&abs(vLocal.x)<1.75&&abs(vLocal.y)<.055)col*=1.-.11*smoothstep(.0,.085,joint);
    }
   }else if(type<1.5){
    float metalF=pow(1.-abs(dot(n,V)),3.);
    float refl=pow(spec,30.)+.28*metalF;
    vec3 R=reflect(-V,n);
    float glint=pow(max(0.,1.-abs(R.y-.21)),9.);
    col*=vec3(1.03,.968,.872)*(.905+.133*smoothstep(-.5,.6,R.y));
    col+=vec3(1.,.91,.63)*(refl*.84*sh+.26*glint);
    col+=vec3(.208,.123,.044)*night;
   }else if(type<2.5){
    col=vC.rgb*(.94+.054*sin(2.4*time+vP.y*2.)+.14*nd);
    col+=vec3(.31,.22,.123)*pow(1.-abs(dot(n,V)),2.);
    col+=openGate*.35;
   }else if(type>3.5&&type<4.5){
    // Woven streamers. Fine detail follows the local cloth coordinates.
    float warp=sin(46.*vLocal.x+1.65*vLocal.y);
    col*=.91+.09*warp;
    float band=abs(vLocal.y+1.14);
    if(band<.049||abs(band-.12)<.018||abs(vLocal.y+4.98)<.073)col=mix(vec3(1.,.80,.417),vec3(.73,.63,.35),night);
   }else if(type>6.8){
    float k=length(vec2(vLocal.x+1.62,vLocal.y-2.79));
    float mar=noise(7.*vLocal.xy)+.54*noise(28.*vLocal.xy);
    vec3 lacquer=mix(vec3(.037,.136,.207),vec3(.076,.324,.39),.42+.39*sin(vLocal.y*2.27+mar*.31));
    col=col*.30+lacquer*(.78+.07*mar)*mix(1.,.54,night);
    float specLine=1.-smoothstep(.0,.031,abs(sin(k*12.46)));
    col+=vec3(.036,.051,.066)*specLine;
    col+=vec3(.015,.10,.11)*pow(max(0.,1.-abs(k-.87)*2.1),3.);
   }else if(type>4.6&&type<5.5){
    float f=noise(vec2(vP.x*23.+vP.z*15.,vP.y*.44+time*3.));
    col=mix(col,vec3(1),.42*f*f);col+=.08;
   }
   float rim=pow(1.-abs(dot(n,V)),4.)*max(0.,nd+.3);
   col+=vec3(1.,.85,.52)*rim*.46;
   float r=length(vec3(vP.x,(vP.y-2.)*.6,vP.z-doorZ));
   col+=vec3(1.,.86,.46)*(gateLuma*.117+openGate*.86)*exp(-r*.24);
   float fog=1.-exp(-pow(max(.0,d-4.5)*.0205,1.88));
   fog=max(fog,smoothstep(9.,30.,-vP.y));
   vec3 mist=mix(vec3(.734,.865,.99),vec3(.19,.335,.757),night);
   col=mix(col,mist,min(.98,fog));
   if(type>2.5&&type<3.5){
    float shade=smoothstep(.0,.46,(abs(vP.x)-.68*(vP.z-doorZ)))*(1.-smoothstep(.0,4.,abs(vP.z-doorZ)));
    float foot=exp(-max(0.,abs(vP.z-doorZ)-.2)*2.3)*(1.-smoothstep(1.85,3.1,abs(vP.x)));
    col*=1.-(.24*foot+.061*shade)*(1.-openGate);
   }
   gl_FragColor=vec4(col,1.);
 }`}),mi=new Z,Bf=new yl,IH=new Il,If=new Z,of=new ct,vs=new Ye,ff=new Z,oH=new Map;function ga(i,e){return oH.has(i)||oH.set(i,e()),oH.get(i)}var Sl=16773850,Tt=16776690,jr=12174547,hf=8886444,Ze=15711328,v$=11892274,E$=2319490;var ut=8388084,Mt=class{constructor(){this.pos=[],this.norm=[],this.tint=[],this.idx=[]}add(e,l,t,a,$,n=0,r=0,d=0,H=0,c=1,s=1,B=1,m){IH.compose(ff.set(l,t,a),m||Bf.setFromEuler(of.set(r,d,H,"YXZ")),If.set(c,s,B)),vs.getNormalMatrix(IH);let f=e.attributes.position,h=e.attributes.normal,o=e.index,I=this.pos.length/3,N=($>>16)/255,R=($>>8&255)/255,u=($&255)/255;for(let v=0;v<f.count;v++)mi.fromBufferAttribute(f,v).applyMatrix4(IH),this.pos.push(mi.x,mi.y,mi.z),mi.fromBufferAttribute(h,v).applyMatrix3(vs).normalize(),this.norm.push(mi.x,mi.y,mi.z),this.tint.push(N,R,u,n);if(o)for(let v=0;v<o.count;v++)this.idx.push(I+o.getX(v));else for(let v=0;v<f.count;v++)this.idx.push(I+v);return this}box(e,l,t,a,$,n,r,d=0,H=0,c=0,s=0){return this.add(ga("box",()=>new ti),e,l,t,r,d,s,c,H,a,$,n)}cyl(e,l,t,a,$,n,r,d=0,H=16,c=0){return this.add(ga([a,$,n,H].join(":"),()=>new ua(a,$,n,H)),e,l,t,r,d,0,c)}gem(e,l,t,a,$,n,r,d=0,H=0,c=0){return this.add(ga("gem",()=>new s$(1)),e,l,t,r,d,0,c,H,a,$,n)}rock(e,l,t,a,$,n,r,d=0,H=0,c=0){return this.add(ga("rock",()=>new i$(1,0)),e,l,t,r,d,0,H,c,a,$,n)}ring(e,l,t,a,$,n,r=1,d=0,H=mt,c=0,s=64,B=0){return this.add(ga(["ring",a,$,H,s].join(":"),()=>new B$(a,$,10,Math.max(10,Math.round(s*1.5)),H)),e,l,t,n,r,d,B,c)}rod(e,l,t,a,$,n,r,d,H=1,c=r){let s=new Z(a-e,$-l,n-t),B=s.length();if(B<=1e-5)return this;let m=new yl().setFromUnitVectors(new Z(0,1,0),s.normalize());return this.add(ga("rod"+c/r,()=>new ua(c/r,1,1,9,1,!0)),(e+a)/2,(l+$)/2,(t+n)/2,d,H,0,0,0,r,B,r,m)}line(e,l,t,a=1){for(let $=1;$<e.length;$++)this.rod(...e[$-1],...e[$],l,t,a);return this}mesh(e){let l=new fl;for(let[a,$,n]of[["position",this.pos,3],["normal",this.norm,3],["tint",this.tint,4]])l.setAttribute(a,new We($,n));l.setIndex(this.idx),l.computeBoundingSphere();let t=new cl(l,mf);return t.layers.enable(3),e&&e.add(t),t}};function xl(i,e=0,l=0,t=0){let a=new ht;return i.add(a),a.position.set(e,l,t),a}function Pr(i){let e=new Mt;e.box(0,-.39,0,3.72,.32,1.88,hf).box(0,-.25,0,4.12,.19,1.93,jr).box(0,-.118,0,4.38,.192,1.984,Sl).box(0,-.011,0,3.46,.022,1.98,i%2?15460319:15197406,3),e.box(0,-.31,0,4.17,.057,1.95,Ze,1);for(let l of[-1,1]){e.box(l*1.75,-.015,0,.105,.043,1.98,9340014,1),e.box(l*1.97,-.019,0,.324,.12,1.97,16051935,3),e.box(l*2.151,-.016,0,.05,.109,1.986,Ze,1),e.box(l*1.52,.007,0,.026,.014,1.99,12887667,1),e.box(l*1.59,.009,0,.01,.012,1.99,12887667,1),e.box(l*.78,.002,0,.012,.003,1.98,13156273,3),e.box(l*1.967,.043,0,.033,.01,1.98,v$,1),e.gem(l*1.967,.05,0,.118,.04,.28,Ze,1),e.gem(l*1.967,.074,0,.057,.026,.155,ut,2);for(let t of[-1,1])e.rod(l*1.965,.05,.73*t,l*1.858,.05,.413*t,.012,11899480),e.rod(l*1.965,.05,.73*t,l*2.075,.05,.413*t,.012,11899480);for(let t of[-1,1])e.rod(l*1.52,.01,t*.44,l*1.22,.01,t*.77,.018,13412457),e.rod(l*1.22,.01,t*.77,l*.92,.01,t*.77,.014,13412457),e.rod(l*1.52,.011,t*.61,l*1.13,.011,t*.99,.014,13412457),e.rod(l*1.1,.011,t*.929,0,.011,t*.929,.013,12297856)}if(i%3===0){e.ring(0,.012,0,.58,.016,13014617,1,Al/2).ring(0,.01,0,.52,.009,12752211,1,Al/2);for(let l=0;l<8;l++){let t=l*Al/4,a=l%2?.432:.835;e.rod(Ge(t)*.12,.02,Ll(t)*.12,Ge(t)*a,.02,Ll(t)*a,.082,13544820,1,.003)}e.gem(0,.024,0,.24,.048,.265,Ze,1).gem(0,.05,0,.1,.04,.14,E$)}else{e.gem(0,.015,0,.075,.012,.25,12954232,1);for(let l of[-1,1])e.box(0,.008,l*.565,.018,.012,.71,12362612,1)}return e.mesh()}function M$(i=0){let e=new Mt,l=12,t=(a,$,n,r,d=0,H=$)=>e.cyl(0,a,0,$,H,n,r,d,l,Al/l);t(-20,.83,40,15460057,0,.99);for(let a=0;a<l;a++){let $=a*mt/l,n=Ge($),r=Ll($);e.box(.876*n,-16.7,.876*r,.242,31,.055,12698304,0,0,$),e.box(.893*n,-10.3,.893*r,.026,16,.015,14136436,1,0,$),a%2===0&&(e.gem(.892*n,-2.28,.892*r,.216,1.83,.117,Ze,1,0,$),e.gem(.964*n,-2.15,.964*r,.111,.96,.069,E$,0,0,$))}for(let a of[-7.25,-15.48,-24.38])t(a,.973,.29,Sl),t(a+.12,.997,.056,Ze,1),t(a-.152,.96,.06,v$,1),t(a+.36,.928,.072,Ze,1);t(-1.36,.922,.084,Ze,1),t(-1.11,1,.37,Sl,0,.855),t(-.88,1.05,.094,Ze,1),t(-.648,1.05,.365,E$),t(-.42,1.09,.09,Ze,1),t(-.25,1.31,.29,Tt,0,1.08),t(-.078,1.34,.067,Ze,1),t(.04,1.3,.15,Sl);for(let a=0;a<12;a++){let $=(a+.5)*mt/12;e.gem(Ge($)*1.03,-.65,Ll($)*1.03,.25,.31,.129,Ze,1,0,$)}if(i===1)t(.21,1,.2,Tt),t(.38,.69,.2,v$,1,1),t(.57,.71,.198,Sl),t(1.85,.03,2.4,Sl,0,.61),e.gem(0,3,0,.22,.795,.22,Ze,1),e.ring(0,1.35,0,1.47,.036,Ze,1,Al*.4);else if(i===2){t(.26,.795,.3,Tt),t(.62,.442,.47,Ze,1,.792),e.ring(0,2.14,0,1.4,.083,Ze).ring(0,2.14,0,1.21,.026,v$),e.gem(0,2.14,0,.38,.98,.38,ut,2);for(let a of[-1,1])e.gem(1.38*a,2.14,0,.28,.11,.11,Ze,1);e.gem(0,3.56,0,.177,.46,.157,Ze,1)}else if(i===3)for(let a=0;a<7;a++)e.rock(il()-.5,.14,il()-.5,.51,.21,.43,5801334,6,il()*6);if(i===2||i===3)for(let a of[-1,1]){let $=.68*a;e.rod($,.09,1.02,$,.09,1.44,.047,v$);for(let n=0;n<3;n++){let r=[],d=[],H=64;for(let s=0;s<=H;s++){let B=s/H,m=.195*(1-.95*Pl((B-.812)/.188)),f=[-1,-.904,.904,1];for(let h=0;h<2;h++)r.push($+m*f[n+h],.11-6.25*B,1.355+.039*Ge(10*B+1.6*$));if(s<H){let h=s*2;d.push(h,h+2,h+1,h+1,h+2,h+3)}}let c=new fl;c.setAttribute("position",new We(r,3)),c.setIndex(d),c.computeVertexNormals(),e.add(c,0,0,0,n===1?1083032:16573072,4)}}return e.mesh()}function fH(i){let e=new Mt,l=(i+1)*.51;for(let t=0;t<29;t++){let a=mt*t/29,$=3.4+.3*Ll(a*5.3),n=$*Ll(a),r=$*Ge(a)*.84,d=1+il()*3;e.rock(n,-1.05,r,1.3,d*.55,1.1,9872045,0,t),e.cyl(n,-d*.61-1,r,.812,.06,d*1.13,9607330,0,5,t),e.rock(n*.96,-.147,r,1.29,.35+il()*.295,1.14,t%3?8828014:6855795,6,a)}e.rock(0,-1.49,0,4.27,2.53,3.6,9675700).cyl(0,-4.4,0,2.62,.08,5.24,8492463,0,7),e.cyl(0,.053,0,3.55,3.69,.31,10534514,6,24);for(let t=0;t<7;t++){let a=(t-3)*.99,$=1.2+(.95-.95*mH(t-3)/3)*(i?1.09:0),n=-.55;if(e.cyl(a,$/2,n,.133,.18,$,Tt,0,8).cyl(a,$,n,.216,.21,.16,Sl,0,8),t!==6){let r=1-mH(t-2.5)/3,d=1.28+r*(i?1.04:0);e.ring(a+.495,d,n,.495,.098,Sl,0,0,Al,0,16),e.box(a+.495,d+.58,n,1.1,.159,.41,Tt)}}if(i)for(let[t,a,$,n]of[[0,-1,4.62,.79],[-1,-1.6,3.4,.36],[1.37,-1.59,2.9,.39]])e.cyl(t,$*.5,a,n,n*1.1,$,Sl,0,12).cyl(t,$,a,n*1.189,n,.39,Ze,1,8).cyl(t,$+n*1.63,a,.013,n*1.2,n*3.18,4361369,0,8),e.gem(t,$+3.2*n,a,.084,.37,.083,Ze,1);for(let t=0;t<39;t++){let a=t*2.4,$=2.42+il()*1.6,n=$*Ll(a),r=$*Ge(a)*.89,d=.38+il()**2*1.29;e.rock(n,.23+.43*d,r,d*.225,d*.61,.24,[3434853,6523204,4228727,7976557][t%4],6,a),e.rock(n+.1,.45+d*.5,r,d*.151,d*.34,.125,8828505,6,a)}for(let t=0;t<4;t++){let a=(t-2)*.183+1.19,$=3.56-mH(a)*.102;e.box(a,-8.56,$,.182,17.39,.105,t%2?8447999:12451071,5),e.rock(a,.056,$-.06,.2,.16,.5,11401727,5)}return e.mesh()}function Es(i){let e=new Mt;for(let[l,t,a,$,n=0]of[[-1.37,4.62,1.35,jr],[-.78,5.05,.39,Sl],[-.59,5.22,.12,Ze,1],[-.39,5.46,.3,jr],[-.15,5.65,.23,Sl],[.01,5.6,.1,15985370,3],[.11,4.64,.11,Sl],[.2,4.614,.077,15262685,3],[.27,3.84,.1,Sl],[.36,3.29,.13,15656405,3]])e.cyl(0,l,0,t,t,a,$,n,160);for(let[l,t,a]of[[.065,5.41,.036],[.065,5.11,.019],[.243,4.46,.033],[.244,3.95,.013],[.43,3.12,.044],[.427,2.96,.015],[.429,2.4,.022]])e.ring(0,l,0,t,a,Ze,1,Al/2,mt,0,96);for(let l=0;l<32;l++){let t=l*Al/16;e.gem(Ge(t)*5.25,.075,Ll(t)*5.25,.072,.021,.161,Ze,1,0,t),e.gem(Ge(t)*4.19,.252,Ll(t)*4.19,.057,.032,.19,Ze,1,0,t)}for(let l of[-1,1])for(let t=0;t<2;t++){let a=l*(3.45+.91*t),$=t?1.62:-1.9,n=t?1.05:3.25;e.cyl(a,n/2+.21,$,.202,.33,n,Tt,0,8).cyl(a,.35,$,.423,.46,.36,jr,0,8).cyl(a,.55,$,.444,.444,.075,Ze,1,8).cyl(a,n+.21,$,.32,.2,.2,Ze,1,8).gem(a,n+.64,$,.17,.353,.17,ut,2).ring(a,n+.61,$,.349,.023,Ze)}e.mesh(i)}function Ks(i){let e=xl(i,0,.44,0),l=xl(e),t=xl(e,0,3.19,-.35),a=xl(e,0,3.19,-.28),$=[],n=new Mt,r=1.62,d=4.13,H=new Mt;H.ring(0,0,0,3.29,.036,Ze,1,0,mt,0,120).ring(0,0,0,3.43,.024,Ze,1,0,mt,0,120).ring(0,0,0,3.51,.016,16774845,2,0,mt,0,120);let c=new Mt;for(let m=0;m<72;m++){let f=mt*m/72,h=Ge(f),o=Ll(f),I=m%9===0?.49:m%3===0?.17:.056;H.gem(h*3.36,o*3.36,0,I*.29,I,.038,Ze,1,-f),m%9===0&&H.gem(h*3.36,o*3.36,.038,.059,.12,.043,ut,2,-f),m%3===0&&(c.ring(0,0,0,2.97,.039,Ze,1,0,.18,f+.02,14),c.gem(2.97*h,2.97*o,0,.042,.148,.043,16772520,2,-f))}H.mesh(t),c.mesh(a);for(let[m,f,h,o,I]of[[r+.24,.23,Sl,0,0],[r+.43,.076,Ze,1,0],[r+.05,.068,Ze,1,.145],[r+.23,.069,E$,0,.186],[r+.33,.022,Ze,1,.203],[r+.158,.019,Ze,1,.22],[r+.53,.046,Ze,1,-.02]])n.ring(0,d,I,m,f,h,o,0,Al);for(let m=-7;m<=7;m++){let f=m*Al/16;n.gem(1.844*Ge(f),d+1.844*Ll(f),.25,.056,.135,.061,16769700,1,-f),m%2===0&&n.gem(2.12*Ge(f),d+2.12*Ll(f),.028,.073,.23,.064,Ze,1,-f)}for(let m of[-1,1]){let R=function(v,E,M=Ze,S=1,D=.125){N.line(v.map(([p,J])=>[p-r,J,D]),E,M,S)},u=function(v,E,M,S,D,p,J=1){N.gem(v-r,E,M,S,D,.072,p,J)},f=m*(r+.244);n.box(f,d/2,0,.47,d,.55,Sl),n.box(f,d/2,.27,.131,d,.051,E$);for(let v of[-1,1])n.cyl(f+v*.183,d/2,.254,.053,.071,d,Ze,1,10).cyl(f+v*.181,d/2,-.255,.048,.061,d,Ze,1,10);for(let[v,E,M,S,D]of[[.16,.96,.32,Sl,0],[.342,.969,.065,Ze,1],[.552,.78,.36,Sl,0],[.8,.705,.113,Ze,1],[3.83,.624,.081,Ze,1],[3.974,.736,.18,Tt,0],[4.138,.82,.119,Ze,1],[4.236,.761,.071,Tt,0]])n.box(f,v,0,E,M,E*.95,S,D);n.gem(f,2.37,.321,.157,.871,.102,Ze,1).gem(f,2.37,.42,.065,.379,.074,ut,2),n.gem(f,4.796,0,.247,.866,.213,Ze,1),n.gem(f,4.74,.111,.125,.561,.119,Tt);for(let v=0;v<3;v++){let E=2.07+v*.19,M=2.5-v*.49;n.gem(E*m,M,-.04,.124,1.61-v*.19,.16,v===1?Ze:Sl,v===1?1:0,-m*(.23+v*.116))}n.line([[m*1.88,.46,.12],[m*2.74,1.44,.1],[m*2.49,2.07,.11],[m*2.04,1.55,.105]],.048,Ze);let h=xl(e,r*m,0,0);$.push(h);let o=xl(h);o.scale.x=m;let I=new Nt;I.moveTo(-r+.011,0),I.lineTo(-.018,0),I.lineTo(-.018,d),I.absarc(-r,d,r-.018,0,Al/2),I.closePath();let N=new Mt;N.add(new Zi(I,{depth:.154,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2,curveSegments:64}),0,0,-.076,1526374,7),N.box(-r+.013,2.851,.001,.021,5.704,.19,Ze,1);for(let v=0;v<14;v++)N.gem(-r+.004,.21+v*.399,.001,.014,.11,.054,ut,2);for(let v of[.11,-.11]){for(let[E,M,S]of[[.063,.047,Ze],[.186,.014,16770731],[.345,.018,Ze]]){let D=[[E,d+sf((r-E)**2-E*E)],[E,E],[r-E,E],[r-E,d]];for(let p=1;p<=30;p++){let J=p/30*Math.acos(E/(r-E));D.push([Ll(J)*(r-E),d+Ge(J)*(r-E)])}R(D,M,S,1,v)}R([[.2,.37],[.812,1.27],[1.43,.41]],.037,Ze,1,v),R([[.19,4.99],[.76,4.16],[1.397,4.049]],.032,Ze,1,v),R([[1.42,1.29],[.997,1.874],[.759,2.827],[.994,3.593],[1.414,3.889]],.028,Ze,1,v),R([[.195,1.107],[.48,1.911],[.213,2.72],[.52,3.744],[.21,4.12]],.016,Ze,1,v),N.ring(-r,2.79,v,.88,.036,Ze,1,0,Al,-Al/2),N.ring(-r,2.79,v,.734,.013,16769442,2,0,Al,-Al/2);for(let E=-4;E<=4;E++){let M=E*Al/10,S=E%2?.85:1.27;N.rod(-r+.36*Ll(M),2.79+.36*Ge(M),v,-r+S*Ll(M),2.79+S*Ge(M),v,E%2?.022:.08,Ze,1,.003)}for(let E of[1.23,4.23])u(.8,E,v,.111,.251,16305017);u(1.33,2.8,v,.069,.492,ut,2),u(.74,2.79,v,.115,.215,Ze),N.box(-r+.036,2.806,v,.032,5.59,.068,16776146,2),R([[.044,2.19],[.322,2.79],[.044,3.39]],.053,Ze,1,v*1.7),u(.059,2.79,v*2,.073,.437,ut,2);for(let E of[.68,3.86,1.47,3.46])u(.218,E,v,.051,.13,ut,2)}for(let v of[-1,1]){let E=.119*v;for(let M of[!1,!0]){let S=[];for(let p=0;p<=24;p++){let J=p*Al/24,X=.813+.39*Ll(J),C=M?4.152+.89*Ge(J):1.313-.77*Ge(J);S.push([X,C])}R(S,.012,14265432,1,E);let D=M?4.45:.967;R([[.813,D-.276],[.967,D],[.813,D+.276],[.659,D],[.813,D-.276]],.013,Ze,1,E),u(.813,D,E,.055,.132,ut,2)}for(let M=0;M<11;M++){let S=(M-5)*.235;u(1.017*Ll(S),2.79+1.017*Ge(S),E,.026,M%2===0?.052:.033,16306297)}}N.mesh(o)}n.gem(0,6.007,0,.397,.82,.274,Ze,1).gem(0,6,.21,.195,.43,.15,ut,2),n.ring(0,6,.117,.512,.043,Ze);for(let m of[-1,1])n.gem(.625*m,5.974,.036,.087,.536,.079,Ze,1,-m*1.237);n.mesh(l);let s=new Nt;s.moveTo(-r,0),s.lineTo(r,0),s.lineTo(r,d),s.absarc(0,d,r,0,Al),s.closePath();let B=new cl(new m$(s),new sl({uniforms:Rl,side:vl,vertexShader:"varying vec2 pos;void main(){pos=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 pos; uniform float time,night,openGate;
 void main(){float k=pow(abs(pos.x)/1.62,2.)+pow(abs(pos.y-2.8)/3.,4.);
 vec3 c=mix(vec3(1.,.95,.63),vec3(.45,.92,1.),night);gl_FragColor=vec4(mix(vec3(1.),c,smoothstep(.03,1.,k)*.65),1.);}`}));return B.position.z=-.132,e.add(B),function(m,f,h){t.rotation.z=m*.067+f*.816,a.rotation.z=-m*.117-f*1.18;for(let o=0;o<2;o++)$[o].rotation.y=(o===0?-1:1)*f*1.56;e.position.y=.44-8.3*h,B.visible=f>.001}}var Ms="./sky-444ZPYR3.webp";var Js="./moon-2CHC6ZY2.webp";var Ss="./sky-3BGIO2ER.png";var Zs="./moon-NQOFBA43.png";async function gs(i){let e=new o$;function l(r){return r.wrapS=sa,r.minFilter=Ol,r.generateMipmaps=!1,r}let t=async(r,d)=>l(await e.loadAsync(r).catch(()=>e.loadAsync(d))),a=await t(Ms,Ss),$=null,n=new cl(new tt(2,2),new sl({depthTest:!1,depthWrite:!1,uniforms:{...Rl,dayMap:{value:a},nightMap:{value:a}},vertexShader:`varying vec3 ray;
 void main(){ vec2 p=position.xy;
  vec3 dir=vec3(p.x/projectionMatrix[0][0],p.y/projectionMatrix[1][1],-1.);
  ray=dir*mat3(viewMatrix);
  gl_Position=vec4(p,1.,1.);
 }`,fragmentShader:`uniform sampler2D dayMap,nightMap;uniform float night,time,hd;varying vec3 ray;
 vec3 sampleSky(sampler2D tex,vec2 xy){
  vec3 c=texture2D(tex,xy).rgb;
  if(hd<0.5)return c;
  vec2 stepPx=1.12/vec2(textureSize(tex,0));
  vec3 a=texture2D(tex,xy+stepPx.xy).rgb;
  vec3 b=texture2D(tex,xy+vec2(-stepPx.x,stepPx.y)).rgb;
  vec3 k=texture2D(tex,xy-stepPx).rgb;
  vec3 e=texture2D(tex,xy+vec2(stepPx.x,-stepPx.y)).rgb;
  vec3 edge=c-.25*(a+b+k+e);
  vec3 lo=min(c,min(min(a,b),min(k,e)));
  vec3 hi=max(c,max(max(a,b),max(k,e)));
  vec3 weight=smoothstep(vec3(.005),vec3(.065),hi-lo);
  return clamp(c+edge*(.5+.44*weight),lo-.023,hi+.021);
 }
 void main(){
  vec3 d=normalize(ray);
  float az=atan(d.x,-d.z);
  float h=atan(d.y,length(d.xz));
  float q=mod(az+.785398,1.570796)-.785398;
  vec2 uv=vec2(az*.63661977+.5,.5+atan(d.y,max(.00001,length(d.xz)*cos(q)))*.972);
  float signedY=uv.y-.5;
  uv.y=.5+sign(signedY)*(.315+.185*(1.-exp(-max(0.,abs(signedY)-.315)/.185))+min(0.,abs(signedY)-.315));
  float alt=smoothstep(.774,1.37,abs(az));
  uv.y-=alt*.084;
  vec3 sky;
  if(night>.9999)sky=sampleSky(nightMap,uv);
  else{
    sky=sampleSky(dayMap,uv);
    if(night>.0001) sky=mix(sky,sampleSky(nightMap,uv),night);
  }
  vec3 top=mix(vec3(.051,.30,.725),vec3(.015,.036,.16),night);
  vec3 bot=mix(vec3(.862,.9,.992),vec3(.197,.27,.56),night);
  vec3 dome=mix(mix(vec3(.64,.92,1.),vec3(.09,.30,.66),night),top,smoothstep(0.,.52,signedY));
  sky=mix(sky,dome,alt*.76*smoothstep(-.12,.14,signedY));
  sky=mix(sky,top,smoothstep(.438,.64,signedY));
  sky=mix(sky,bot,1.-smoothstep(-.73,-.41,signedY));
  gl_FragColor=vec4(sky,1.);
 }`}));return n.renderOrder=-999,n.frustumCulled=!1,i.add(n),async()=>{$||($=await t(Js,Zs),n.material.uniforms.nightMap.value=$)}}function Xs(i){let e=new fl,l=[],t=[];for(let c=0;c<940;c++){let s=il()*32+2,B=mt*il();l.push(Ge(B)*s,il()*21-6,-il()*62),t.push(il(),il(),il())}e.setAttribute("position",new We(l,3)),e.setAttribute("params",new We(t,3));let a=new ii(e,new sl({transparent:!0,depthWrite:!1,uniforms:Rl,vertexShader:`attribute vec3 params; uniform float time,night,density;varying float alpha,kind;
   void main(){vec3 p=position;
   p.z=mod(p.z-cameraPosition.z+time*.3,62.)-31.+cameraPosition.z;
   p.y+=sin(time*.55+p.z*.32+params.x*6.)*.65;
   p.x+=sin(time*.65+params.z*18.)*1.12;
   vec4 w=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*w;
   float d=length(w.xyz);
   kind=params.x;
   float v=.52+.48*sin(time*(.7+params.z)+params.x*53.);
   alpha=v*smoothstep(1.,4.,d)*(1.-smoothstep(18.,30.,d));
   gl_PointSize=density*clamp((47.+params.y*77.)*(.42+.64*v)/max(1.,d),1.,32.);
  }`,fragmentShader:`varying float alpha,kind;uniform float night;
   void main(){vec2 p=abs(gl_PointCoord-.5)*2.;float r=length(p);
   float k=(kind>.75)?pow(p.x,.60)+pow(p.y,.60):r*1.55;
   float a=(1.-smoothstep(.065,.92,k))+exp(-5.*r)*.62;
   gl_FragColor=vec4(mix(vec3(1.,.85,.51),vec3(1.),(1.-smoothstep(.05,.7,k))+night*.3),a*alpha);}
  `}));a.frustumCulled=!1,a.renderOrder=7,i.add(a);let $=new sl({uniforms:Rl,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v;varying float y;
   void main(){v=uv*2.-1.;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);
   y=c.z;
   c.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));
   gl_Position=projectionMatrix*c;}`,fragmentShader:`varying vec2 v;varying float y;uniform float night;
   void main(){float r=dot(v,v);float a=(1.-smoothstep(.03,1.,r))*.40*smoothstep(0.,6.,-y);
    vec3 c=mix(vec3(.895,.927,1.)+v.y*.121,vec3(.235,.355,.755)+v.y*.14,night);
    gl_FragColor=vec4(c,a);}`}),n=new tt,r=[];for(let c=0;c<56;c++){let s=new cl(n,$),B=il()*mt,m=8+il()*40;s.scale.set(14+il()*18,5+il()*8,1),s.renderOrder=1,s.position.set(m*Ge(B),-7-il()*7,m*Ll(B)),s.frustumCulled=!0,r.push([s,s.position.x,s.position.z]),i.add(s)}let d=xl(i),H=[];for(let c=0;c<9;c++){let s=xl(d),B=[];for(let m of[-1,1]){let f=new fl;f.setAttribute("position",new We([0,0,-.055,.246,.044,-.066,.47,.037,.087,.214,0,.026,0,0,.088],3)),f.setIndex([0,1,3,0,3,4,1,2,3]);let h=new cl(f,new Ei({color:16775385,side:vl}));h.scale.x=m,s.add(h),B.push(h)}H.push([s,B,il()*5])}return(c,s)=>{r.forEach(([B,m,f],h)=>{B.position.x=m+4.2*Ge(.104*c+h),B.position.z=s.position.z+f+1.35*Ge(.18*c+h*.6)}),d.position.set(22-(c*1.66+10)%53,6.04+1.5*Ge(c*.36),s.position.z-25),H.forEach(([B,m,f],h)=>{B.position.set(h*.68,1.11*Ge(c*.37+f)+h*.178,Ll(f)*2.63),B.rotation.y=1.18+Ge(f+c*.3)*.31,B.rotation.z=.21*Ge(c*.8+f),m[1].rotation.z=.18+Ge(c*3.77+f)*(.31+.23*Ge(c+f)),m[0].rotation.z=-m[1].rotation.z})}}function J$(i=2,e=16772539){let l=new sl({depthWrite:!1,transparent:!0,blending:F$,uniforms:{strength:{value:1},tint:{value:new el(e)}},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*length(modelMatrix[0].xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 v;uniform float strength;uniform vec3 tint;void main(){float r=length(v);float f=pow(max(0.,1.-r),3.7)+.45*exp(-35.*abs(v.y)-6.*abs(v.x));gl_FragColor=vec4(tint,strength*f);}"}),t=new cl(new tt,l);return t.scale.setScalar(i),t.renderOrder=6,t}var Af=[[-248,"M-1 -26 C7 -45 17 -54 29 -54 C43 -54 47 -44 50 -26 L58 16 C71 -5 80 -22 76 -33 C75 -38 69 -39 70 -46 C71 -52 76 -55 82 -55 C91 -55 95 -48 93 -39 C91 -25 76 2 56 31 C33 65 6 99 -14 99 C-27 99 -33 93 -32 85 C-32 79 -27 74 -21 74 C-10 74 -12 87 -3 87 C8 87 28 63 40 44 L26 -27 C23 -44 15 -42 4 -23 Z"],[-151,"M30 -98 L31 -102 L70 -110 L71 -108 L40 12 C35 31 40 36 48 30 C52 27 57 21 62 14 L67 17 C58 34 47 47 32 47 C14 47 12 34 16 17 L42 -83 C45 -95 42 -97 30 -98 Z"],[-73,"M-2 -25 C5 -40 17 -54 31 -54 C46 -54 50 -44 46 -29 L31 18 C27 31 31 36 38 35 C52 33 70 11 75 -8 L86 -49 L109 -54 L91 16 C87 35 95 34 110 14 L115 17 C105 35 93 47 80 47 C65 47 62 35 67 19 C57 32 43 47 25 47 C6 47 2 33 8 14 L22 -28 C27 -46 16 -40 3 -22 Z"],[49,"M-4 -25 C5 -43 17 -54 31 -54 C44 -54 49 -44 43 -26 C56 -41 69 -54 86 -54 C102 -54 108 -42 103 -24 L89 18 C83 37 94 33 108 14 L113 17 C104 34 93 47 76 47 C60 47 58 35 63 18 L78 -26 C82 -39 77 -45 67 -40 C54 -34 40 -15 35 5 L25 43 L1 46 L20 -28 C24 -44 15 -42 1 -22 Z"],[170,"M83 -54 L106 -59 L87 15 C82 35 93 34 108 13 L113 16 C102 37 89 47 75 47 C62 47 57 38 62 20 C51 34 38 47 22 47 C2 47 -5 31 -4 13 C-1 -22 31 -54 58 -54 C69 -54 76 -49 79 -42 Z","M75 -31 C76 -42 69 -47 62 -47 C43 -47 24 -12 22 13 C21 28 24 35 32 35 C44 35 62 13 67 -4 Z"]];function js(i,e){let l=e.match(/[A-Z]|-?\d+(?:\.\d+)?/g),t=0,a=()=>Number(l[t++])+i,$=()=>-Number(l[t++]),n=new Ji;for(;t<l.length;){let r=l[t++];r==="M"&&n.moveTo(a(),$()),r==="L"&&n.lineTo(a(),$()),r==="C"&&n.bezierCurveTo(a(),$(),a(),$(),a(),$()),r==="Z"&&n.closePath()}return n}function Ps(i){let e=document.createElement("canvas");e.width=1800,e.height=780;let l=e.getContext("2d",{willReadFrequently:!0});l.setTransform(3,0,0,3,900,390),l.fillStyle="white";let t=Af.map(([H,c,s])=>{let B=new Path2D(c+(s||""));l.save(),l.translate(H,0),l.fill(B,"evenodd"),l.restore();let m=js(H,c),f=new Nt;f.curves=m.curves,s&&f.holes.push(js(H,s));let h=new Zi(f,{depth:5,steps:1,bevelEnabled:!0,bevelSegments:3,bevelThickness:1.22,bevelSize:1.12,curveSegments:18});h.computeBoundingBox();let o=h.boundingBox.getCenter(new Z);return h.translate(-o.x,-o.y,-o.z),{geo:h,anchor:o}}),a=l.getImageData(0,0,1800,780).data,$=[];for(let H=0;H<780;H+=8)for(let c=0;c<1800;c+=8){let s=Math.floor(c+i()*7.5),B=Math.floor(H+i()*7.5);a[(B*1800+s)*4+3]>127&&$.push(s/3-300,130-B/3)}let n=document.createElement("canvas");n.width=1200,n.height=520;let r=n.getContext("2d");r.fillStyle="#072d64";for(let[H,c,s]of[[19,.68,8],[5,.68,5]])r.save(),r.shadowColor="rgba(3,34,85,"+c+")",r.shadowBlur=H,r.shadowOffsetY=s,r.drawImage(e,0,0,1200,520),r.restore();r.globalCompositeOperation="source-in",r.fillRect(0,0,1200,520);let d=new e$(n);return d.colorSpace=Cl,{letters:t,targets:$,shadow:d}}var ki=`
 uniform float uTime, uAge, uLaunch, uReplay, uNight, uDensity, uMotion;
 uniform vec2 uTouch;
 uniform vec4 uTrack;
 // The ring is a circular orbit inclined to the camera. x is the phase in radians.
 vec3 orbit(float x, float radial, float layer){
   float lean=uTrack.z+layer*.029;
   float A=cos(x), B=sin(x), c=cos(lean),s=sin(lean);
   float r=uTrack.x+radial+layer*12.;
   float ry=uTrack.y+radial+layer*8.;
   return vec3(mat2(c,s,-s,c)*vec2(r*A,ry*B),-sqrt(max(0.,r*r-ry*ry))*B);
 }
 float segment(float a){return fract(a*.15915494309)*6.28318530718;}
 float signal(vec2 p){return (p.x+.14*p.y+295.)/590.;}
 float fillAt(vec2 p){
   float delivery=smoothstep(.81,1.42,uAge-.80*signal(p));
   float retreat=1.-smoothstep(.015,.28,uLaunch-.21*signal(p));
   return delivery*retreat;
 }
`,Rf=`
 varying vec3 vN,vP;
 uniform vec3 anchor;
 void main(){
   vN=normalize(normalMatrix*normal);
   vP=position+anchor;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }
`;function Qs(i,e){return new sl({transparent:!0,depthWrite:!0,side:Ft,uniforms:{...i,anchor:{value:e}},vertexShader:Rf,fragmentShader:ki+`
    varying vec3 vN,vP;
    void main(){
      vec3 n=normalize(vN);
      float band=signal(vP.xy);
      float play=1.-smoothstep(.0,.33,uAge+.50-.18*band);
      float a=max(play*uReplay,fillAt(vP.xy));
      if(a<.006)discard;
      float intro=1.-smoothstep(0.,.62,abs(uAge-1.31-band*.8));
      float shine=1.-smoothstep(.0,.155,abs(fract(.121*uTime+.38)*1.81-.4-band));
      shine*=uMotion*smoothstep(2.75,3.75,uAge);
      float hover=1.-smoothstep(5.,126.,distance(vP.xy,uTouch));
      float bottom=1.-smoothstep(-71.,26.,vP.y);
      vec3 pearl=mix(vec3(1.,1.,.997),vec3(.797,.916,1.),.87*bottom+.05);
      pearl+=vec3(.035,.019,-.016)*smoothstep(-15.,85.,vP.y);
      float facing=max(0.,dot(n,normalize(vec3(-.4,.84,.25))));
      vec3 edge=mix(vec3(.285,.556,.779),vec3(.95,1.,1.),facing+.17);
      edge+=vec3(.30,.22,.135)*max(0.,n.x+.6*n.y);
      vec3 c=mix(edge,pearl,smoothstep(.72,.991,n.z));
      c=mix(c,vec3(1.,.985,.875),.7*shine+.39*hover);
      c+=vec3(.19,.21,.25)*(intro+.4*shine+hover*.16);
      gl_FragColor=vec4(c,a);
    }
    `})}function bs(i,e){return new sl({transparent:!0,depthWrite:!1,uniforms:{...i,penumbra:{value:e}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:ki+`varying vec2 vUv;uniform sampler2D penumbra;
    void main(){
      vec2 v=(vUv-.5)*vec2(600.,260.);
      float a=texture2D(penumbra,vUv).a;
      float f=smoothstep(1.22,1.61,uAge-.8*signal(v));
      f=max(uReplay*(1.-smoothstep(0.,.30,uAge+.52-.15*signal(v))),f);
      float alive=1.-smoothstep(.01,.19,uLaunch-.21*signal(v));
      gl_FragColor=vec4(.005,.119,.33,a*f*alive*(.60+.17*uNight));
    }`})}function Cs(i,e){let t=[],a=[];for(let d=0;d<=360;d++){let H=d/360*Math.PI*2;t.push(H,-1,0,H,1,0);let c=d*2;d&&a.push(c-2,c-1,c,c-1,c+1,c)}let $=new fl;$.setAttribute("position",new We(t,3)),$.setIndex(a);let n=new sl({side:vl,transparent:!0,depthWrite:!1,forceSinglePass:!0,uniforms:{...i,layer:{value:e}},vertexShader:ki+`
      uniform float layer;
      varying vec4 info;
      void main(){
        float t=position.x;
        vec3 p=orbit(t,0.,layer);
        vec2 tangent=normalize(orbit(t+.015,0.,layer).xy-orbit(t-.015,0.,layer).xy);
        p.xy+=vec2(-tangent.y,tangent.x)*position.y*11.;
        info=vec4(t,position.y,p.xy);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }
    `,fragmentShader:ki+`
      varying vec4 info;uniform float layer;
      void main(){
        float t=info.x;
        
        float x=abs(info.y)*11.;
        float d=segment(uTrack.w-t);
        float tail=exp(-d*1.9);
        float dist=length(uTouch-info.zw);
        float hot=1.-smoothstep(2.,135.,dist);
        float strength=.805+.195*cos(2.*t-.88);
        float breath=.5+.5*sin(t*3.+.63*uTime);
        float reveal=smoothstep(-.16,.61,uAge);
        float formation=1.-smoothstep(.48,1.51,uAge);
        float fade=1.-smoothstep(.19,.82,uLaunch);
        float accent=smoothstep(.24,.98,.5+.5*cos(2.*t+.64+.05*sin(.54*uTime)));
        float halfWidth=.53+1.34*accent+1.65*tail+hot*.85;
        float bright=.61+.34*accent+.13*hot;
        if(layer>.1){
          halfWidth=.39+.36*accent;
          bright=(.27+.28*breath)*(.53+.47*cos(3.*t+.22*uTime));
        }
        if(layer<-.1){
          halfWidth=.39;
          bright=(.15+.39*accent)*smoothstep(.56,1.,breath);
        }
        float aa=max(.26, .68/uDensity);
        float core=1.-smoothstep(halfWidth-aa,halfWidth+aa,x);
        float energy=exp(-x*.47)*(.12+1.29*tail+.25*formation+.18*hot);
        float alpha=clamp(core*bright+energy,0.,1.)*reveal*fade;
        alpha*=strength*(1.-.41*formation+.46*tail);
        vec3 color=mix(vec3(.46,.78,1.),vec3(.89,.978,1.),.16+core*(.29+.42*breath));
        color+=vec3(.65,.27,.17)*tail;
        color+=vec3(.12,.051,.01)*hot;
        if(layer<-.1)color=vec3(.97,.996,1.);
        gl_FragColor=vec4(color,alpha);
      }
    `}),r=new cl($,n);return r.frustumCulled=!1,r.renderOrder=3,r}function Ts(i,e,l){let t=new fl,a=[],$=[],n=e.length/2;for(let H=0;H<n+405;H++){let c=H>=n,s=c?0:e[H*2],B=c?0:e[H*2+1];a.push(s,B,l()*9),$.push(l(),l(),l(),c?1:0)}t.setAttribute("position",new We(a,3)),t.setAttribute("seed",new We($,4));let r=new sl({uniforms:i,transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:ki+`
     attribute vec4 seed;
     varying vec3 sparkle;
     void main(){
       float phi=seed.x*6.283185307;
       float q=seed.y,k=seed.z;
       float x=signal(position.xy);
       float off=uAge+.56;
       float arrive=smoothstep(.39,1.24,uAge-.73*x+.41*q);
       float dissolve=1.-smoothstep(.03,.60,off-.19*x+.06*q);
       float fade=1.-smoothstep(1.10,1.75,uAge-.80*x+.21*q);
       float twinkle=sin(3.2*uTime+phi*2.);
       float flicker=.62+.36*twinkle;
       float launch=smoothstep(.02,.83,uLaunch-.19*x+.16*q);
       float step1=sin(3.14159*arrive);
       float step2=sin(3.14159*launch);
       float focus=1.-smoothstep(.11,.83,uAge);
       float a=phi+.14*uTime+1.62*focus+q*.11;
       float scatter=(k-.5)*(7.+62.*q*q);
       vec3 p=orbit(a,scatter,0.);
       p.z+=q*43.;
       p.xy+=vec2(sin(q*55.),cos(k*44.))*q*focus*43.;
       vec3 cut=position;
       cut.xy+=vec2(sin(a)*28.,cos(a)*62.)*step1;
       p=mix(p,cut,arrive);
       p=mix(p,position,uReplay*dissolve);
       float visibilityFactor=smoothstep(-.19,.5,uAge);
       float alpha=fade*max(visibilityFactor,uReplay*(.91-.81*dissolve));
       float radius=2.+k*k*3.5;
       if(seed.w>.5){
         float d=segment(uTrack.w-phi-.11*uTime);
         float glow=exp(-d*2.);
         float jitter=pow(q,2.)*(18.+45.*k);
         p=orbit(phi+.11*uTime,(k-.5)*jitter*2.1,0.);
         p.x+=sin(phi*.3+q*100.+.8*uTime)*jitter*.56;
         p.y+=cos(phi*6.+q*45.+.67*uTime)*jitter*.61;
         p.z+=42.*k;
         alpha=visibilityFactor*(.32+.46*glow+.32*(1.-q))*(.63+.32*k);
         radius=2.45+k*k*4.3+glow*4.;
         alpha*=1.-smoothstep(.31,.78,uLaunch);
       }else{
         float depart=smoothstep(.015,.21,uLaunch-.2*x);
         alpha=max(alpha,depart);
         p=mix(p,vec3(cos(a)*6.,sin(a)*4.,0.),launch);
         p.x+=step2*sin(a)*(.35+q)*86.;
         p.y+=step2*(32.+cos(a)*69.+57.*k);
         alpha*=1.-smoothstep(.67,1.,launch);
       }
       vec2 delta=p.xy-uTouch;
       float len=length(delta);
       float repulse=1.-smoothstep(2.,94.,len);
       p.xy+=delta/max(1.,len)*repulse*(18.+29.*k);
       float freeDust=step(.63,k)*step(.85,q);
       if(seed.w<.5 && uAge>1.9 && uLaunch<.001){
         alpha=max(alpha,repulse*.68+freeDust*.09);
         p.y+=sin(phi+uTime)*repulse*10.;
         p.x+=sin(phi*7.+1.4*uTime)*repulse*7.;
       }
       float gain=seed.w>.5?.45+.72*flicker:.53+.47*flicker;
       float sz=max(1.5,radius*uDensity);
       gl_PointSize=sz;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
       sparkle=vec3(alpha*gain,k,q);
     }
    `,fragmentShader:`
     varying vec3 sparkle;
     void main(){
       vec2 s=abs(gl_PointCoord*2.-1.);
       float r=length(s);
       float star=pow(s.x,.58)+pow(s.y,.58);
       float a=mix(1.-smoothstep(.12,.99,r),1.-smoothstep(.12,1.,star),step(.74,sparkle.y));
       vec3 c=mix(vec3(.65,.871,1.),vec3(1.,1.,.94),.82*sparkle.z+.65*a);
       gl_FragColor=vec4(c,(a+exp(-4.5*r)*.37)*sparkle.x);
     }
    `}),d=new ii(t,r);return d.renderOrder=8,d.frustumCulled=!1,d}function ys(i){let e=new fl,l=[0,0,0,239,100,1,-264,-60,2,-82,109,3,83,19,4,188,-29,5,-209,34,6,274,6,7,-304,8,8];e.setAttribute("position",new We(l,3));let t=new sl({uniforms:i,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:ki+`
     varying vec3 params;
     void main(){
       float id=position.z;
       vec3 p=vec3(position.xy,14.);
       float a=1., r=1.;
       if(id==0.){
         p=orbit(uTrack.w,0.,0.);
         r=105.+36.*sin(2.1*uTime)+96.*uLaunch;
         a=smoothstep(-.16,.44,uAge);
       }else if(id<3.){
         r=(id<2.?74.:55.)*(.86+.14*sin(2.*uTime+id));
         a=smoothstep(1.05,1.94,uAge)*(.79+.17*cos(2.5*uTime+2.*id));
       }else{
         float sweep=1.-smoothstep(.0,.23,abs(fract(.121*uTime+.38)*1.81-.4-signal(position.xy)));
         float peak=1.-smoothstep(.04,.34,abs(uAge-1.08-.91*signal(position.xy)));
         a=max(sweep*sweep,peak)*smoothstep(.85,1.32,uAge);
         r=69.;
       }
       a*=1.-smoothstep(.24,.93,uLaunch);
       gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
       gl_PointSize=min(240.,r*uDensity);
       params=vec3(id,a,r);
     }
    `,fragmentShader:`
     varying vec3 params;
     void main(){
       vec2 p=gl_PointCoord*2.-1.;
       float r=length(p);
       if(r>1.)discard;
       vec2 q=abs(mat2(.98,-.198,.198,.98)*p);
       float d=pow(q.x,.61)+pow(q.y*.83,.61);
       float energy=(1.-smoothstep(.2,.72,d))+.76*exp(-5.8*r);
       energy+=.51*(exp(-q.x*60.-q.y*5.2)+exp(-q.y*78.-q.x*4.8));
       vec3 c=mix(vec3(.57,.84,1.),vec3(1.,1.,.96),smoothstep(.01,.74,energy));
       gl_FragColor=vec4(c,params.y*min(1.,energy*1.35));
     }
    `}),a=new ii(e,t);return a.frustumCulled=!1,a.renderOrder=9,a}function qs(i){let e=new sl({uniforms:i,transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 point;
    void main(){
      point=position.xy;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:ki+`
    varying vec2 point;
    float hair(float d,float s){
      float aa=.5/max(.33,uDensity);
      return 1.-smoothstep(s-aa,s+aa,abs(d));
    }
    void main(){
      float inFrame=smoothstep(1.23,2.03,uAge);
      float power=inFrame*(1.-smoothstep(.025,.31,uLaunch));
      float hover=1.-smoothstep(4.,83.,length(uTouch-vec2(239.,100.)));
      float tilt=.47+.19*sin(uTime*.81)+hover*.25;
      float a=cos(tilt), b=sin(tilt);
      vec2 p=mat2(a,-b,b,a)*point;
      float r=length(p), t=atan(p.y,p.x);
      float follow=uTime*1.19+hover*1.25+4.*(1.-inFrame);
      float rim=.42+.54*pow(.5+.5*cos(t-follow),3.);
      float R=22.5+2.*hover+10.*(1.-inFrame);
      float ring=hair(r-R,.76)*rim;
      float y=.36+.075*sin(.86*uTime);
      float ellipse=length(vec2(p.x,p.y/y));
      float loop=hair(ellipse-1.49*R,1.)*(.47+.33*sin(t-.5));
      vec2 dotP=vec2(cos(follow),y*sin(follow))*1.49*R;
      float flare=1.25*(1.-smoothstep(1.,2.6,length(p-dotP)))+.53*exp(-.34*length(p-dotP));
      float intensity=ring+loop+flare+.21*exp(-abs(r-R)*.4);
      vec3 c=mix(vec3(.57,.81,1.),vec3(.99,1.,1.),.3+.5*rim+.6*flare);
      gl_FragColor=vec4(c,min(1.,intensity)*power);
    }`}),l=new cl(new tt(112,112),e);return l.position.set(239,100,14),l.renderOrder=8.6,l}var{sin:Qr,min:Ii,max:Vi,abs:Nf}=Math,ks=i=>Ii(1,Vi(0,i)),wl=i=>(i=ks(i),i*i*(3-2*i)),Bi=(i,e,l)=>i+(e-i)*l;function Vs(i,e){let l=new Ki,t=new ni(-1,1,1,-1,1,3800);t.position.z=1620;let a=new ht;l.add(a);let $={uTime:{value:0},uAge:{value:0},uReplay:{value:0},uLaunch:{value:0},uNight:{value:0},uMotion:{value:1},uDensity:{value:1},uTouch:{value:new ce(-4e3,-4e3)},uTrack:{value:new ol(110,83,0,0)}},n=0,r=0,d=1374,H=()=>(d=1664525*d+1013904223>>>0)/4294967296,{letters:c,targets:s,shadow:B}=Ps(H),m=c.map(({geo:he,anchor:Se},ye)=>{let Ke=new cl(he,Qs($,Se));return Ke.renderOrder=4,a.add(Ke),{mesh:Ke,anchor:Se,i:ye}}),f=new cl(new tt(600,260),bs($,B));f.position.z=-15,f.renderOrder=1,a.add(f);for(let he=-1;he<=1;he++)a.add(Cs($,he));a.add(Ts($,s,H),ys($),qs($));let h=e.querySelectorAll(".phrase"),o=0,I=0,N=1,R=0,u=0,v=0,E=-.21,M=-2,S=!1,D=!1,p=0,J=0,X=!1,C=0,k=0,w=0,x=!1,ne=0;function Y(){o=innerWidth,I=innerHeight,u=i.domElement.width/o,t.left=-o/2,t.right=o/2,t.top=I/2,t.bottom=-I/2,t.updateProjectionMatrix();let he=wl((1.17-o/I)/.6),Se=I<510;N=Ii(o/704,(Se?.184:.203)*I/199),o/I<.84&&(N=Ii(o/698,.164*I/199)),R=Vi(54+115*N,I*Bi(.235,.256,he));let ye=Se?21:Ii(38,I*.053);e.style.width=Ii(.97*o,Vi(652*N,Ii(350,o*.94)))+"px",e.style.top=R-115*N+"px",e.style.height=230*N+ye+"px",e.style.setProperty("--motto-size",Vi(12,Ii(o*.037,Vi(14,N*21),I*.029))+"px"),e.style.setProperty("--line-gap",Vi(0,Ii(5.4,(o*.89-15*parseFloat(e.style.getPropertyValue("--motto-size")))/15))+"px")}function se(){return!S||x||E<.25?!1:($.uReplay.value=E>1.9?1:0,E=$.uReplay.value?-.56:-.14,e.dataset.phase="reveal",!0)}e.addEventListener("pointermove",he=>{he.pointerType!=="touch"&&(X=!0,p=he.clientX,J=he.clientY)});for(let he of["pointerleave","pointercancel","blur"])e.addEventListener(he,()=>X=!1);function me({dt:he,night:Se,isNight:ye,idle:Ke,moving:ke,observing:z,reduced:te,ax:Ae,ay:Je}){if(te!==x&&(x=te,e.setAttribute("aria-disabled",String(te))),!Ke&&!ke){S=!1;return}if(z){D=!0;return}if((o!==innerWidth||I!==innerHeight||u!==i.domElement.width/innerWidth)&&Y(),Ke&&!S&&(M=-2,E=-.22,$.uReplay.value=0),ke&&S&&(M=0,X=!1,ne=E),S=Ke,ke){if(M<0||M>1.61)return;M+=he}else D||(E+=he);D=!1,te&&(E=3.65,$.uReplay.value=0,X=!1);let Le=Ke?E>=2.99?"rest":"reveal":"release";e.dataset.phase!==Le&&(e.dataset.phase=Le);let je=Ke?0:M/1.51,Ue=wl((je-.135)/.805),K=ke?ne:E;v+=te?0:he;let le=te?2.71:v,ee=wl((K-.27)/1.24),O=wl((K+.56)/.57),G=1-$.uReplay.value*(1-O),oe=1-(1-ee)*G;C=Bi(C,X?1:0,1-Math.exp(-he*7.5));let de=X?(p-o*.5)/N:0,Be=X?(R-J)/N:0,Pe=1-Math.exp(-he*7);k=Bi(k,de,Pe),w=Bi(w,Be,Pe),X?$.uTouch.value.set(de,Be):$.uTouch.value.set(-4e3,-4e3);let Xe=te?0:1,L=Qr(.93*le)*N*3*Xe,F=(.505*I-R)*Ue;a.position.set((.15*k+Ae*21)*N*.43*(1-Ue),I*.5-R+L-F+(w*.08-Je*12)*N*(1-Ue),0);let b=1-.885*Ue;a.scale.setScalar(N*b),a.rotation.set(-.011*Xe-55e-5*w,23e-5*k+Ae*.05,-.0014*k*.16),n=te?+ye:ks(n+(ye?1:-1)*he/1.2);let T=wl(n),ie=4*T*(1-T);r!==+ye&&(r=+ye,e.setAttribute("aria-label","yluna \xB7 "+(ye?"Think Absolute":"\u6E90\u4E8E\u70ED\u7231\uFF0C\u9A71\u4E8E\u597D\u5947\uFF0C\u89C1\u4E8E\u5E7F\u9614\u3002")+" \u91CD\u64AD\u6807\u9898\u52A8\u753B"));let _=Bi(92,326,oe)+4.2*Xe*Qr(.85*le),j=Bi(74,83,oe)+3.8*Qr(.66*le)*Xe+C*6+ie*19,V=Bi(.55,.157,oe)+.015*Qr(.71*le)*Xe+19e-5*k+Ue*1.31+.134*ie,$e=wl((K+.3)/1.87),fe=le*.87+1.72+6.283185*($e-1)+3.67*Ue+6.283185*T;$.uTrack.value.set(_,j,V,fe),$.uLaunch.value=je,$.uAge.value=K,$.uTime.value=le,$.uMotion.value=Xe,$.uDensity.value=u*N*b,$.uNight.value=Se;for(let{mesh:U,anchor:Fe,i:ve}of m){let ue=(1-wl((K-.84-ve*.157)/.73))*G,Ce=X?1-wl(Nf(Fe.x-de)/144):0,g=U.userData.w||0,ae=U.userData.w=Bi(g,Ce,Pe);U.position.copy(Fe),U.position.y+=-ue*9+ae*3.5,U.rotation.set(-ue*.23,-ue*.68+ae*.044,.042*ue+.012*ae)}for(let U=0;U<h.length;U++){let Fe=U<3,ve=wl(Fe?(K-1.81-U*.235)/.67:(K-1.81)/1.09);ve=Vi(ve,$.uReplay.value*(1-wl((K+.55-U*.077)/.35))),ve*=1-wl(je/.22),ve*=Fe?1-wl((n-.061*(2-U))/.39):wl((n-.42)/.51),U===1&&h[U]._presence!==ve&&e.style.setProperty("--sky-caption",ve);let Re=h[U];Re._presence!==ve&&(Re.style.opacity=ve,Re.style.transform="translateY("+(1-ve)*9+"px)",Re.style.clipPath=ve===1?"none":"inset(0 "+(1-ve)*100+"% 0 -8%)",Re._presence=ve)}i.autoClear=!1,i.clearDepth(),i.render(l,t),i.autoClear=!0}return{draw:me,replay:se}}var pl,Xa,Cr,Lf,br=0,Yi=0,xi=!1;function Tr(i,e,l,t,a=.018){if(!pl||!xi)return;let $=pl.createGain();$.connect(Xa),$.connect(Cr),$.gain.setValueAtTime(1e-4,e),$.gain.exponentialRampToValueAtTime(t,e+a),$.gain.exponentialRampToValueAtTime(1e-4,e+l);for(let n of[1,2.003,3.997]){let r=pl.createOscillator(),d=pl.createGain();r.frequency.value=i*n,d.gain.value=n===1?.84:n<3?.104:.032,r.connect(d),d.connect($),r.start(e),r.stop(e+l+.01)}}function wi(i){xi&&[293.665,440,587.33,739.99,880,1174.66].forEach((e,l)=>Tr(e*(i===1?.75:1),pl.currentTime+l*(i===2?.126:.07),3,.104/(1+l*.19)))}function Ys(){if(!(!xi||pl.state!=="running"))for(Yi<pl.currentTime&&(Yi=pl.currentTime+.055);Yi<pl.currentTime+.35;){let i=[[38,45,54,61,64],[33,45,52,59,64],[35,42,50,57,62],[31,38,50,57,62],[38,45,54,61,66],[33,40,52,59,64],[31,38,47,54,59],[33,45,52,57,62]],e=i[Math.floor(br/8)%8],l=br%8,t=n=>440*Math.pow(2,(n-69)/12);l===0&&e.slice(0,4).forEach((n,r)=>Tr(t(n),Yi+r*.06,6.86,.044,.71));let a=[1,2,3,4,3,2,3,4][l];l!==6&&Tr(t(e[a]+(l===7?12:0)),Yi,3.66,.051,.03);let $=[78,76,73,0,71,73,76,0,74,0,69,71,73,0,0,0,78,81,85,0,83,81,76,0,74,71,69,0,73,76,0,0][br/2%32];$&&Tr(t($),Yi,3.57,.066,.14),br++,Yi+=.54}}function xs(i){if(!pl){pl=new(window.AudioContext||window.webkitAudioContext),Xa=pl.createGain(),Xa.gain.value=0,Xa.connect(pl.destination),Cr=pl.createConvolver();let e=pl.createBuffer(2,pl.sampleRate*3,pl.sampleRate);for(let t=0;t<2;t++){let a=e.getChannelData(t);for(let $=0;$<a.length;$++)a[$]=(Math.random()*2-1)*(1-$/a.length)**3}Cr.buffer=e;let l=pl.createGain();l.gain.value=.51,Cr.connect(l),l.connect(Xa),Lf=setInterval(Ys,100)}xi=i,pl.resume(),Xa.gain.setTargetAtTime(xi?.48:0,pl.currentTime,.15),xi&&(Ys(),wi(0))}function S$(i){pl&&(i?pl.suspend():xi&&pl.resume())}var al=i=>document.getElementById(i),at=al("scene"),Z$=al("logo"),ws=al("fade"),hH=al("tools");al("sky").insertAdjacentHTML("beforebegin",'<button class="tool" id="inspect" title="\u81EA\u7531\u89C2\u5BDF\u6A21\u578B (V)" aria-label="\u81EA\u7531\u89C2\u5BDF\u6A21\u578B" aria-pressed="false"><svg viewBox="0 0 24 24"><g class="off"><path d="m12 2 9 5v10l-9 5-9-5V7ZM3 7l9 5 9-5m-9 5v10"/></g><g class="on"><path d="M5 5l14 14M5 19 19 5"/></g></svg></button>');document.body.insertAdjacentHTML("beforeend",'<div id="tips" hidden></div><style>#tips{position:absolute;left:50%;bottom:7%;width:max-content;max-width:94vw;transform:translateX(-50%);border-radius:44px;color:#fffef2;background:#0b2c4ca1;text-align:center;padding:10px 23px;font:14px/1.5 system-ui;box-shadow:0 1px 10px #22324723;letter-spacing:1px;pointer-events:none;transition:opacity .6s}#inspect[aria-pressed=true]{background:#183655c4;border-color:#fbe5ac}#inspect:disabled{opacity:.5;cursor:default}body.orbit{cursor:grab}body.orbit:active{cursor:grabbing}body.orbit #scene{pointer-events:auto;touch-action:none}#resetView{font-size:16px;letter-spacing:2px;font-family:inherit;border-radius:48px;width:auto;padding:0 1em;aspect-ratio:auto;white-space:nowrap}body{touch-action:none}</style>');function g$(i,e,l){i.setAttribute("aria-pressed",String(e)),i.title=l,i.setAttribute("aria-label",l)}var oi=!1,kt=!1,nl=!1,_s,pt=!0,_i=matchMedia("(prefers-reduced-motion: reduce)"),FH=0;function X$(i){let e=al("tips");e.textContent=i,e.hidden=!1,e.style.opacity=1,clearTimeout(_s),_s=setTimeout(()=>e.style.opacity=0,4900)}al("sound").onclick=()=>{try{oi=!oi,xs(oi),g$(al("sound"),oi,oi?"\u5173\u95ED\u97F3\u4E50":"\u5F00\u542F\u97F3\u4E50")}catch{X$("\u6D4F\u89C8\u5668\u6682\u4E0D\u652F\u6301\u97F3\u9891")}};var j$=document.documentElement;!j$.requestFullscreen&&!j$.webkitRequestFullscreen&&(al("full").hidden=!0);var uH=()=>document.fullscreenElement||document.webkitFullscreenElement;al("full").onclick=async()=>{try{uH()?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):await(j$.requestFullscreen||j$.webkitRequestFullscreen).call(j$)}catch{X$("\u8BF7\u5728\u72EC\u7ACB\u7684\u6D4F\u89C8\u5668\u7A97\u53E3\u4E2D\u5F00\u542F\u5168\u5C4F")}};for(let i of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(i,()=>g$(al("full"),!!uH(),uH()?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F"));async function vf(){let i=at.getContext("webgl2",{antialias:!0,powerPreference:"high-performance",alpha:!1,stencil:!1});if(!i){window.__failGate();return}let e=new Sr({canvas:at,context:i,antialias:!0,powerPreference:"high-performance",alpha:!1}),l=Math.min(i.getParameter(i.MAX_RENDERBUFFER_SIZE),i.getParameter(i.MAX_TEXTURE_SIZE),8192);at.addEventListener("webglcontextlost",j=>{j.preventDefault(),oi&&S$(!0),window.__failGate()}),at.addEventListener("webglcontextrestored",()=>location.reload());let t=new Ki,a=new Xl(54,1,.075,240),$=new Xr(a,at);$.enabled=!1,$.enableDamping=!0,$.dampingFactor=.109,$.minDistance=2.7,$.maxDistance=44,$.enablePan=!1;let n,r,d,H,c;function s(){n=innerWidth,r=innerHeight,d=n/r,FH=window.devicePixelRatio||1;let j=pt&&!matchMedia("(pointer:coarse)").matches?yt(2,Math.sqrt(4665600/(n*r))):0,V=yt(qi(FH,j),Math.sqrt((pt?1296e4:325e4)/(n*r)),l/n,l/r,pt?4:1.65),$e=Math.max(1,Math.round(n*V)),fe=Math.max(1,Math.round(r*V));(at.width!==$e||at.height!==fe)&&e.setSize($e,fe,!1),Rl.density.value=V,Rl.hd.value=+pt,al("quality").textContent=pt?"HD":"SD",g$(al("quality"),pt,(pt?"\u9AD8\u6E05":"\u6D41\u7545")+" \xB7 "+$e+" \xD7 "+fe+" \xB7 \u70B9\u51FB\u5207\u6362\u5230"+(pt?"\u6D41\u7545":"\u9AD8\u6E05")+"\u6A21\u5F0F"),c=1-Pl((d-.52)/.78),H=54+c*16,a.aspect=d,a.fov=H,a.updateProjectionMatrix()}s(),addEventListener("resize",s),al("quality").onclick=()=>{pt=!pt,s(),X$((pt?"\u9AD8\u6E05":"\u6D41\u7545")+" \xB7 "+at.width+" \xD7 "+at.height)};let B=gs(t),m=yt(l,matchMedia("(pointer:coarse)").matches?1536:2560),f=new Ht(m,m,{depthTexture:new Mi(m,m),minFilter:Tl,magFilter:Tl}),h=new ni(-12,12,12,-12,.25,70);h.layers.set(3);let o=new Aa({side:vl});function I(j){j=Math.round(j*70)/70,h.position.set(-23.1,24.3,j-9),h.lookAt(0,0,j),h.updateMatrixWorld(),Rl.lightVP.value.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),Rl.depthMap.value=f.depthTexture,Rl.pixel.value=1.18/m,e.setRenderTarget(f),t.overrideMaterial=o,e.render(t,h),t.overrideMaterial=null,e.setRenderTarget(null)}let N=xl(t),R=xl(N),u=xl(R),v=xl(R);Es(u);let E=Ks(v),M=J$(3.05),S=J$(1.96),D=J$(12);v.add(M,S,D),M.position.set(0,3.23,.4),S.position.set(0,6.49,.51),D.position.set(0,3.22,.51);let p=[Pr(0),Pr(1),Pr(2)],J=Array.from({length:33},(j,V)=>{let $e=p[V%3].clone(),fe=J$(2.4);return N.add($e,fe),{m:$e,s:fe}}),X=[M$(0),M$(1),M$(2),M$(3)],C=[fH(0),fH(1)],k=[];function w(j,V,$e,fe,U,Fe=0,ve=0,Re=!1){if(!Re&&Math.abs(V)>14&&Math.floor(fe/8.84)%2===0)return;!Re&&Math.abs(V)<14&&(V*=1.19,U*=.93),Re&&(V*=1.29,U*=.81);let ue=j===X[1]||j===X[2]?3.75:j===C[1]?7.23:Re?2.8:.31;$e=yt($e,1.62+Math.abs(V)*.35-ue*U);let Ce=j.clone();N.add(Ce),Ce.position.set(V,$e,-fe),Ce.rotation.set(0,ve,Fe),Ce.scale.setScalar(U),k.push({el:Ce,x:V,y:$e,z:fe,k:U,isle:Re})}for(let j of[-1,1]){for(let V=0;V<12;V++){let $e=12+14*V+(j===1?3:0)+il()*2.4,fe=[15,1.3,10.6,4.3,8.2,2.22][(V+(j===1?2:0))%6],U=(7.15+il()*3.2+(V%4===0?1:0))*j;w(X[(V+(j===1?0:2))%4],U,fe,$e,.82+il()*.57,0,-j*.29)}for(let V=0;V<19;V++){let $e=3+8.84*V+il()*4,fe=j*(15+il()*23);w(X[(V+1)%4],fe,il()*24-4,$e,.85+il()*1.15,V%6===3?j*.14:0,il()*.62)}for(let V=0;V<6;V++){let $e=30+V*28+(j===1?7:0);w(C[(V+(j===1?1:0))%2],j*(16+il()*7.9),[-1.35,8.6,2.26,13.5,1.8,6][(V+(j===1?1:0))%6],$e,.95+il()*.58,0,j*.3,!0)}}let x=Xs(t),ne=Vs(e,Z$);function Y(j){ne.replay()&&wi(1),j?.detail&&Z$.blur()}Z$.onclick=Y;let se=0,me=0,he=0,Se=0,ye=0,Ke="idle",ke=0,z=0,te=0,Ae=0,Je=0,Le=!1,je=null,Ue=al("inspect");hH.insertAdjacentHTML("beforebegin",'<button id="hinge" hidden style="position:absolute;left:50%;bottom:calc(10% + 37px);transform:translateX(-50%);background:#0c324ede;border-radius:30px;border:1px solid #ffe2aa;letter-spacing:3px;padding:12px 27px;color:#fff6dc;font-size:17px">\u6253\u5F00\u95E8\u6247</button><style>#hinge[hidden]{display:none}#hinge:hover{background:#1b5c76!important}</style>');let K=!1,le=0;function ee(){K=!K,al("hinge").textContent=K?"\u5408\u4E0A\u95E8\u6247":"\u6253\u5F00\u95E8\u6247",wi(K?2:1)}al("hinge").onclick=ee;let O=new f$,G=null;at.addEventListener("pointerdown",j=>{nl&&Ke==="ready"&&(G=[j.clientX,j.clientY])}),at.addEventListener("pointerup",j=>{nl&&G&&Math.hypot(G[0]-j.clientX,G[1]-j.clientY)<5&&(O.setFromCamera(new ce(j.clientX/n*2-1,1-j.clientY/r*2),a),O.intersectObjects(v.children[0].children.slice(3,5),!0).length&&ee()),G=null});let oe=()=>Ke==="idle"||Ke==="ready";function de(){let j=Ke==="idle";Z$.classList.toggle("visible",!nl&&j),al("start").classList.toggle("visible",!nl&&j),al("enter").classList.toggle("visible",!nl&&Ke==="ready"),Ue.disabled=!oe(),document.body.classList.toggle("orbit",nl),g$(Ue,nl,nl?"\u8FD4\u56DE\u5F00\u5C4F (V)":"\u81EA\u7531\u89C2\u5BDF\u6A21\u578B (V)"),al("hinge").hidden=!nl||Ke!=="ready",at.style.pointerEvents=nl?"auto":"none"}function Be(j){Ke=j,ke=0,de()}function Pe(j,V=!0){if(!(j===nl||!oe())){if(nl=j,$.enabled=j,nl){K=!1,le=0,al("hinge").textContent="\u6253\u5F00\u95E8\u6247";let $e=Ke==="idle",fe=$e?.52:2.96;$.target.set(0,fe,$e?-me-7.6:-Se+.69),V&&($e?a.position.set(6.33,3.34,-me-1.99):a.position.set(7.9,4.64,-Se+9.3)),$.update(),X$(matchMedia("(pointer:coarse)").matches?"\u5355\u6307\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u70B9\u53F3\u4E0A\u89D2 \xD7 \u8FD4\u56DE":"\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u6309 V \u8FD4\u56DE\u5F00\u5C4F")}else al("tips").hidden=!0,K=!1,le=0,je=null,Ae=Je=z=te=0;de()}}Ue.onclick=()=>{Pe(!nl),Ue.blur()};function Xe(){if(!(nl||F)){if(_i.matches&&Ke==="ready"){window.__finishGate();return}if(Ke==="idle"){if(Se=Math.ceil((me+26)/2)*2+4,he=me,ye=Se-11.66-1.71*c,_i.matches){me=ye,Be("ready");return}Be("move"),wi(0)}else Ke==="ready"&&(Be("open"),wi(2))}}for(let j of["start","enter"])al(j).onclick=Xe;addEventListener("keydown",j=>{if(!(!document.body.classList.contains("started")||j.repeat||j.ctrlKey||j.metaKey||j.altKey||j.target.closest?.("a"))&&!(nl&&j.code==="Space"&&j.target.closest("button"))){if(j.code==="KeyR"&&Ke==="idle"&&!nl){j.preventDefault(),Y();return}if(!(j.target===Z$&&(j.key==="Enter"||j.code==="Space"))){if(j.code==="KeyQ"){al("quality").click();return}if(nl&&Ke==="ready"&&j.code==="Space"){j.preventDefault(),ee();return}if(j.code==="KeyV"){Pe(!nl);return}if(j.code==="Escape"&&nl){Pe(!1);return}if((j.key==="Enter"||j.code==="Space")&&!nl){if(hH.contains(j.target)&&j.target.matches(":focus-visible"))return;j.preventDefault(),Xe()}}}}),hH.addEventListener("click",j=>{j.detail&&j.target.closest("button")&&j.target.closest("button").blur()}),addEventListener("pointerdown",j=>{!document.body.classList.contains("started")||nl||j.target.closest("button,a")||j.button!==0||(je=[j.clientX,j.clientY,j.pointerId,Ke],Le=!1)}),addEventListener("pointermove",j=>{if(z=j.clientX/n-.5,te=j.clientY/r-.5,je&&j.pointerId===je[2]&&!nl&&oe()){let V=j.clientX-je[0],$e=j.clientY-je[1];if(V*V+$e*$e>81){Le=!0,Pe(!0,!1);let fe=a.position.clone().sub($.target),U=new ri().setFromVector3(fe);U.theta-=V*.007,U.phi-=$e*.007,U.makeSafe(),a.position.copy($.target).add(fe.setFromSpherical(U)),$.update(),at.dispatchEvent(new PointerEvent("pointerdown",{bubbles:!1,pointerId:j.pointerId,pointerType:j.pointerType,clientX:j.clientX,clientY:j.clientY,buttons:1,button:0})),je=null}}}),addEventListener("pointercancel",()=>je=null),addEventListener("pointerup",j=>{je&&j.pointerId===je[2]&&(!Le&&!nl&&!j.target.closest("button,a")&&Ke===je[3]&&Xe(),je=null)}),addEventListener("wheel",j=>{!nl&&!j.ctrlKey&&oe()&&!j.target.closest("button,a")&&Pe(!0,!1)},{passive:!0}),document.addEventListener("visibilitychange",()=>{S$(document.hidden||F),L=performance.now()});let L=performance.now(),F=!1;function b(){F=!0,document.body.classList.add("leaving"),ws.style.opacity="1",oi&&S$(!0),window.__finishGate(),setTimeout(()=>{F&&(al("portalWait").style.display="block")},1450)}addEventListener("pageshow",j=>{j.persisted&&F&&(F=!1,document.body.classList.remove("leaving"),al("portalWait").style.display="none",me=0,Se=0,Be("idle"),L=performance.now(),oi&&S$(!1),requestAnimationFrame(T))});function T(j){if(F||i.isContextLost())return;FH!==window.devicePixelRatio&&s();let V=yt(.12,qi(0,(j-L)*.001));if(L=j,document.hidden){requestAnimationFrame(T);return}se+=_i.matches?0:V,ke+=V,Rl.time.value=se,Rl.night.value=qt(Rl.night.value,+kt,1-Math.exp(-V*3.63)),Math.abs(Rl.night.value-+kt)<.001&&(Rl.night.value=+kt),al("shine").style.opacity=.64*(1-Rl.night.value);let $e=Ke==="move"?K$(ke/4.23):Ke==="idle"?0:1;Ke==="move"&&(me=he+(ye-he)*($e*.52+(3-1.04)*$e*$e+(.52-2)*$e*$e*$e),$e>=1&&Be("ready")),Ke==="idle"&&!nl&&!_i.matches&&(me+=V*2.64);let fe=Ke==="open";le=K$(le+(K?1:-1)*V/.94);let U=fe?Pl((ke-.19)/1.63):Pl(le),Fe=fe?K$((ke-.4)/2.06):0;if(fe&&(me=qt(ye,Se+1.38,_(Fe)),ke>2.41)){b();return}let ve=_i.matches?0:fe?Pl((ke-1.68)/.719):Ke==="idle"?1-Pl(ke/.74):0;ws.style.opacity=ve,R.visible=Ke!=="idle",R.position.z=-Se,Rl.doorZ.value=R.visible?-Se:-1e4;let Re=R.visible?Pl(($e-.086)/.46):0,ue=R.visible?Pl(($e-.22)/.457):0;u.position.y=-10*(1-Re),v.position.y=-10*(1-Re),E(se,U,1-ue),v.visible=ue>.001,Rl.openGate.value=U*(nl?.055:.64),Rl.gateLuma.value=ue*(.67+.25*Ge(2*se)),M.material.uniforms.strength.value=(.81+.21*Ge(2*se))*(1-U),S.material.uniforms.strength.value=.625+.3*Ge(3*se),D.material.uniforms.strength.value=fe?qi(0,U*.82+Pl(ke/.28)*.26):0;let Ce=Ke==="idle"?me+22:yt(Se-4,me+22+Pl($e/.66)*8),g=3*Math.floor(me/6)-15;for(let ae=0;ae<J.length;ae++){let{m:He,s:pe}=J[ae],re=g+ae,W=2*re,Ee=W-me,Qe=Pl((Ce-W)/9.52);R.visible&&W<=Se-4&&(Qe=qi(Qe,Pl(($e-.21)/.48)));let Oe=Qe>.001&&(Ke==="idle"||W<=Se-4.01);if(He.visible=Oe,pe.visible=Oe&&Qe<.99&&Qe>.35,!Oe)continue;let xe=1-Qe;He.position.set((re%2===0?1:-1)*xe*2.95,-7.66*xe**6+1.03*Ge(xe*Al)*xe+.086*xe,-W-1.52*xe),He.rotation.set(-xe*.14,xe*.32,(re%2===0?1:-1)*xe*.22),pe.visible&&(pe.position.set(He.position.x,He.position.y+.32,-W),pe.material.uniforms.strength.value=Ge(Qe*Al)*.61)}for(let ae of k){let{el:He,x:pe,z:re,k:W,y:Ee,isle:Qe}=ae,Oe=(re-me+45+168*1e4)%168-45,xe=Pl((119-Oe)/37)*Pl((Oe+44)/14);He.visible=xe>.01,He.visible&&(He.position.z=-me-Oe,He.position.y=Ee-(1-xe)*(37+qi(0,Ee))+(Qe?.37*Ge(se*.5+pe):0),He.position.x=pe*(1-c*.19))}if(nl)$.update();else{let ae=_i.matches?0:1;Ae=qt(Ae,z*ae,1-Math.exp(-V*2.07)),Je=qt(Je,te*ae,1-Math.exp(-V*2.07));let He=Pl($e),pe=qt(2.64,2.86,He)+.042*Ge(1.09*se)*ae-Je*.076,re=.11*Ge(.421*se)*ae+Ae*.47,W=qt(-.031,.057,He)-Je*.013;fe&&(re*=1-Fe,W*=1-Fe,pe=qt(pe,3.19,Fe)),a.position.set(re,pe,-me);let Ee=qt(16,11.42,He);a.lookAt(-Ae*.17,pe+W*Ee,-me-Ee)}x(se,a),I(-me-(R.visible?yt(Se-me,13):10)),e.render(t,a),ne.draw({dt:V,isNight:kt,night:Rl.night.value,idle:Ke==="idle",moving:Ke==="move",observing:nl,reduced:_i.matches,ax:Ae,ay:Je}),requestAnimationFrame(T)}let ie=await B;al("sky").onclick=async()=>{let j=al("sky");j.disabled=!0,j.setAttribute("aria-busy","true");try{kt||await ie(),kt=!kt,g$(j,kt,kt?"\u5207\u6362\u81F3\u767D\u663C":"\u5207\u6362\u81F3\u661F\u591C"),wi(1)}catch{X$("\u661F\u591C\u8FDC\u666F\u52A0\u8F7D\u5931\u8D25\uFF0C\u70B9\u51FB\u6708\u4EAE\u91CD\u8BD5")}finally{j.removeAttribute("aria-busy"),j.disabled=!1,j.blur()}},window.clearTimeout(window.__gateTimeout),document.body.classList.remove("fallback"),document.body.classList.add("started");function _(j){return j*j}L=performance.now(),Be("idle"),T(L),al("loading").style.opacity=0,setTimeout(()=>{document.body.classList.contains("started")&&(al("loading").hidden=!0)},1e3)}vf().catch(i=>{console.error(i),window.__failGate()});})();
