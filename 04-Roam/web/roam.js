(()=>{var ap=0,sf=1,lp=2;var of=1,$c=2,Nr=3,Zr=0,Gn=1,An=2,es=0,io=1,ns=2,af=3,lf=4,cp=5,As=100,up=101,hp=102,fp=103,dp=104,pp=200,mp=201,gp=202,xp=203,vc=204,_c=205,yp=206,vp=207,_p=208,bp=209,Mp=210,Sp=211,wp=212,Tp=213,Ap=214,Zc=0,Kc=1,Jc=2,ro=3,jc=4,Qc=5,tu=6,eu=7,dl=0,Ep=1,Cp=2,is=0,Rp=1,Ip=2,Pp=3,nu=4,Lp=5,Dp=6,Up=7,qh="attached",Np="detached",cf=300,fo=301,po=302,iu=303,ru=304,pl=306,bc=1e3,Ts=1001,Mc=1002,Ni=1003,kp=1004;var ml=1005;var Oi=1006,su=1007;var Ls=1008;var Mr=1009,uf=1010,hf=1011,la=1012,ou=1013,Ds=1014,rr=1015,Us=1016,au=1017,lu=1018,ca=1020,ff=35902,df=1021,pf=1022,Ci=1023,na=1026,ua=1027,cu=1028,uu=1029,mf=1030,hu=1031;var fu=1033,gl=33776,xl=33777,yl=33778,vl=33779,du=35840,pu=35841,mu=35842,gu=35843,xu=36196,yu=37492,vu=37496,_u=37808,bu=37809,Mu=37810,Su=37811,wu=37812,Tu=37813,Au=37814,Eu=37815,Cu=37816,Ru=37817,Iu=37818,Pu=37819,Lu=37820,Du=37821,_l=36492,Uu=36494,Nu=36495,gf=36283,ku=36284,Fu=36285,Bu=36286;var Wa=2300,Sc=2301,yc=2302,Yh=2400,$h=2401,Zh=2402;var Fp=3200,Bp=3201;var bl=0,Op=1,rs="",yn="srgb",Kr="srgb-linear",Xa="linear",sn="srgb";var no=7680;var Kh=519,zp=512,Vp=513,Gp=514,xf=515,Hp=516,Wp=517,Xp=518,qp=519,Jh=35044,ha=35048;var yf="300 es",vr=2e3,qa=2001;var Jr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ed=1234567,za=Math.PI/180,so=180/Math.PI;function mo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(di[n&255]+di[n>>8&255]+di[n>>16&255]+di[n>>24&255]+"-"+di[t&255]+di[t>>8&255]+"-"+di[t>>16&15|64]+di[t>>24&255]+"-"+di[e&63|128]+di[e>>8&255]+"-"+di[e>>16&255]+di[e>>24&255]+di[i&255]+di[i>>8&255]+di[i>>16&255]+di[i>>24&255]).toLowerCase()}function Be(n,t,e){return Math.max(t,Math.min(e,n))}function vf(n,t){return(n%t+t)%t}function a1(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function l1(n,t,e){return n!==t?(e-n)/(t-n):0}function Va(n,t,e){return(1-e)*n+e*t}function c1(n,t,e,i){return Va(n,t,1-Math.exp(-e*i))}function u1(n,t=1){return t-Math.abs(vf(n,t*2)-t)}function h1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function f1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function d1(n,t){return n+Math.floor(Math.random()*(t-n+1))}function p1(n,t){return n+Math.random()*(t-n)}function m1(n){return n*(.5-Math.random())}function g1(n){n!==void 0&&(Ed=n);let t=Ed+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function x1(n){return n*za}function y1(n){return n*so}function v1(n){return(n&n-1)===0&&n!==0}function _1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function b1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function M1(n,t,e,i,r){let s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+i)/2),h=o((t+i)/2),u=s((t-i)/2),p=o((t-i)/2),f=s((i-t)/2),g=o((i-t)/2);switch(r){case"XYX":n.set(a*h,c*u,c*p,a*l);break;case"YZY":n.set(c*p,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*p,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ta(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function wi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var an={DEG2RAD:za,RAD2DEG:so,generateUUID:mo,clamp:Be,euclideanModulo:vf,mapLinear:a1,inverseLerp:l1,lerp:Va,damp:c1,pingpong:u1,smoothstep:h1,smootherstep:f1,randInt:d1,randFloat:p1,randFloatSpread:m1,seededRandom:g1,degToRad:x1,radToDeg:y1,isPowerOfTwo:v1,ceilPowerOfTwo:_1,floorPowerOfTwo:b1,setQuaternionFromProperEuler:M1,normalize:wi,denormalize:ta},me=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Be(this.x,t.x,e.x),this.y=Be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Be(this.x,t,e),this.y=Be(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],p=s[o+0],f=s[o+1],g=s[o+2],y=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=f,t[e+2]=g,t[e+3]=y;return}if(u!==y||c!==p||l!==f||h!==g){let d=1-a,m=c*p+l*f+h*g+u*y,S=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let b=Math.sqrt(w),_=Math.atan2(b,m*S);d=Math.sin(d*_)/b,a=Math.sin(a*_)/b}let x=a*S;if(c=c*d+p*x,l=l*d+f*x,h=h*d+g*x,u=u*d+y*x,d===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[o],p=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*u+c*f-l*p,t[e+1]=c*g+h*p+l*u-a*f,t[e+2]=l*g+h*f+a*p-c*u,t[e+3]=h*g-a*u-c*p-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(s/2),p=c(i/2),f=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=p*h*u+l*f*g,this._y=l*f*u-p*h*g,this._z=l*h*g+p*f*u,this._w=l*h*u-p*f*g;break;case"YXZ":this._x=p*h*u+l*f*g,this._y=l*f*u-p*h*g,this._z=l*h*g-p*f*u,this._w=l*h*u+p*f*g;break;case"ZXY":this._x=p*h*u-l*f*g,this._y=l*f*u+p*h*g,this._z=l*h*g+p*f*u,this._w=l*h*u-p*f*g;break;case"ZYX":this._x=p*h*u-l*f*g,this._y=l*f*u+p*h*g,this._z=l*h*g-p*f*u,this._w=l*h*u+p*f*g;break;case"YZX":this._x=p*h*u+l*f*g,this._y=l*f*u+p*h*g,this._z=l*h*g-p*f*u,this._w=l*h*u-p*f*g;break;case"XZY":this._x=p*h*u-l*f*g,this._y=l*f*u-p*h*g,this._z=l*h*g+p*f*u,this._w=l*h*u+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],p=i+a+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*r+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=o*u+this._w*p,this._x=i*u+this._x*p,this._y=r*u+this._y*p,this._z=s*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*i),h=2*(a*e-s*r),u=2*(s*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Be(this.x,t.x,e.x),this.y=Be(this.y,t.y,e.y),this.z=Be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Be(this.x,t,e),this.y=Be(this.y,t,e),this.z=Be(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yh.copy(this).projectOnVector(t),this.sub(yh)}reflect(t){return this.sub(yh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yh=new X,Cd=new Un,Ce=class n{constructor(t,e,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l)}set(t,e,i,r,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],p=i[2],f=i[5],g=i[8],y=r[0],d=r[3],m=r[6],S=r[1],w=r[4],x=r[7],b=r[2],_=r[5],R=r[8];return s[0]=o*y+a*S+c*b,s[3]=o*d+a*w+c*_,s[6]=o*m+a*x+c*R,s[1]=l*y+h*S+u*b,s[4]=l*d+h*w+u*_,s[7]=l*m+h*x+u*R,s[2]=p*y+f*S+g*b,s[5]=p*d+f*w+g*_,s[8]=p*m+f*x+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,p=a*c-h*s,f=l*s-o*c,g=e*u+i*p+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(r*l-h*i)*y,t[2]=(a*i-r*o)*y,t[3]=p*y,t[4]=(h*e-r*c)*y,t[5]=(r*s-a*e)*y,t[6]=f*y,t[7]=(i*c-l*e)*y,t[8]=(o*e-i*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(vh.makeScale(t,e)),this}rotate(t){return this.premultiply(vh.makeRotation(-t)),this}translate(t,e){return this.premultiply(vh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vh=new Ce;function _f(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ya(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yp(){let n=Ya("canvas");return n.style.display="block",n}var Rd={};function oo(n){n in Rd||(Rd[n]=!0,console.warn(n))}function $p(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Id=new Ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pd=new Ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function S1(){let n={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===sn&&(r.r=$r(r.r),r.g=$r(r.g),r.b=$r(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===sn&&(r.r=ea(r.r),r.g=ea(r.g),r.b=ea(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===rs?Xa:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return oo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return oo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Kr]:{primaries:t,whitePoint:i,transfer:Xa,toXYZ:Id,fromXYZ:Pd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:i,transfer:sn,toXYZ:Id,fromXYZ:Pd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),n}var $e=S1();function $r(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ea(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Vo,wc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Vo===void 0&&(Vo=Ya("canvas")),Vo.width=t.width,Vo.height=t.height;let r=Vo.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Vo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ya("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=$r(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($r(e[i]/255)*255):e[i]=$r(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},w1=0,ia=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=mo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(_h(r[o].image)):s.push(_h(r[o]))}else s=_h(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function _h(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var T1=0,bh=new X,Ti=class n extends Jr{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ts,r=Ts,s=Oi,o=Ls,a=Ci,c=Mr,l=n.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=mo(),this.name="",this.source=new ia(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bh).x}get height(){return this.source.getSize(bh).y}get depth(){return this.source.getSize(bh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bc:t.x=t.x-Math.floor(t.x);break;case Ts:t.x=t.x<0?0:1;break;case Mc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bc:t.y=t.y-Math.floor(t.y);break;case Ts:t.y=t.y<0?0:1;break;case Mc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ti.DEFAULT_IMAGE=null;Ti.DEFAULT_MAPPING=cf;Ti.DEFAULT_ANISOTROPY=1;var Xe=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,c=t.elements,l=c[0],h=c[4],u=c[8],p=c[1],f=c[5],g=c[9],y=c[2],d=c[6],m=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-y)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+y)<.1&&Math.abs(g+d)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,x=(f+1)/2,b=(m+1)/2,_=(h+p)/4,R=(u+y)/4,I=(g+d)/4;return w>x&&w>b?w<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(w),r=_/i,s=R/i):x>b?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=_/r,s=I/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=R/s,r=I/s),this.set(i,r,s,e),this}let S=Math.sqrt((d-g)*(d-g)+(u-y)*(u-y)+(p-h)*(p-h));return Math.abs(S)<.001&&(S=1),this.x=(d-g)/S,this.y=(u-y)/S,this.z=(p-h)/S,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Be(this.x,t.x,e.x),this.y=Be(this.y,t.y,e.y),this.z=Be(this.z,t.z,e.z),this.w=Be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Be(this.x,t,e),this.y=Be(this.y,t,e),this.z=Be(this.z,t,e),this.w=Be(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tc=class extends Jr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e);let r={width:t,height:e,depth:i.depth},s=new Ti(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new ia(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},er=class extends Tc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},$a=class extends Ti{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Ni,this.minFilter=Ni,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ac=class extends Ti{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Ni,this.minFilter=Ni,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(mr.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(mr.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=mr.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,mr):mr.fromBufferAttribute(s,o),mr.applyMatrix4(t.matrixWorld),this.expandByPoint(mr);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zl.copy(i.boundingBox)),Zl.applyMatrix4(t.matrixWorld),this.union(Zl)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mr),mr.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Da),Kl.subVectors(this.max,Da),Go.subVectors(t.a,Da),Ho.subVectors(t.b,Da),Wo.subVectors(t.c,Da),vs.subVectors(Ho,Go),_s.subVectors(Wo,Ho),js.subVectors(Go,Wo);let e=[0,-vs.z,vs.y,0,-_s.z,_s.y,0,-js.z,js.y,vs.z,0,-vs.x,_s.z,0,-_s.x,js.z,0,-js.x,-vs.y,vs.x,0,-_s.y,_s.x,0,-js.y,js.x,0];return!Mh(e,Go,Ho,Wo,Kl)||(e=[1,0,0,0,1,0,0,0,1],!Mh(e,Go,Ho,Wo,Kl))?!1:(Jl.crossVectors(vs,_s),e=[Jl.x,Jl.y,Jl.z],Mh(e,Go,Ho,Wo,Kl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mr).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mr).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hr=[new X,new X,new X,new X,new X,new X,new X,new X],mr=new X,Zl=new ri,Go=new X,Ho=new X,Wo=new X,vs=new X,_s=new X,js=new X,Da=new X,Kl=new X,Jl=new X,Qs=new X;function Mh(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Qs.fromArray(n,s);let a=r.x*Math.abs(Qs.x)+r.y*Math.abs(Qs.y)+r.z*Math.abs(Qs.z),c=t.dot(Qs),l=e.dot(Qs),h=i.dot(Qs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var A1=new ri,Ua=new X,Sh=new X,Ai=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):A1.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ua.subVectors(t,this.center);let e=Ua.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Ua,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ua.copy(t.center).add(Sh)),this.expandByPoint(Ua.copy(t.center).sub(Sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wr=new X,wh=new X,jl=new X,bs=new X,Th=new X,Ql=new X,Ah=new X,jr=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wr.copy(this.origin).addScaledVector(this.direction,e),Wr.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){wh.copy(t).add(e).multiplyScalar(.5),jl.copy(e).sub(t).normalize(),bs.copy(this.origin).sub(wh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(jl),a=bs.dot(this.direction),c=-bs.dot(jl),l=bs.lengthSq(),h=Math.abs(1-o*o),u,p,f,g;if(h>0)if(u=o*c-a,p=o*a-c,g=s*h,u>=0)if(p>=-g)if(p<=g){let y=1/h;u*=y,p*=y,f=u*(u+o*p+2*a)+p*(o*u+p+2*c)+l}else p=s,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*c)+l;else p=-s,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*c)+l;else p<=-g?(u=Math.max(0,-(-o*s+a)),p=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+p*(p+2*c)+l):p<=g?(u=0,p=Math.min(Math.max(-s,-c),s),f=p*(p+2*c)+l):(u=Math.max(0,-(o*s+a)),p=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+p*(p+2*c)+l);else p=o>0?-s:s,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(wh).addScaledVector(jl,p),f}intersectSphere(t,e){Wr.subVectors(t.center,this.origin);let i=Wr.dot(this.direction),r=Wr.dot(Wr)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(i=(t.min.x-p.x)*l,r=(t.max.x-p.x)*l):(i=(t.max.x-p.x)*l,r=(t.min.x-p.x)*l),h>=0?(s=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(s=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-p.z)*u,c=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,c=(t.min.z-p.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Wr)!==null}intersectTriangle(t,e,i,r,s){Th.subVectors(e,t),Ql.subVectors(i,t),Ah.crossVectors(Th,Ql);let o=this.direction.dot(Ah),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bs.subVectors(this.origin,t);let c=a*this.direction.dot(Ql.crossVectors(bs,Ql));if(c<0)return null;let l=a*this.direction.dot(Th.cross(bs));if(l<0||c+l>o)return null;let h=-a*bs.dot(Ah);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class n{constructor(t,e,i,r,s,o,a,c,l,h,u,p,f,g,y,d){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l,h,u,p,f,g,y,d)}set(t,e,i,r,s,o,a,c,l,h,u,p,f,g,y,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=p,m[3]=f,m[7]=g,m[11]=y,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/Xo.setFromMatrixColumn(t,0).length(),s=1/Xo.setFromMatrixColumn(t,1).length(),o=1/Xo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let p=o*h,f=o*u,g=a*h,y=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=p-y*l,e[9]=-a*c,e[2]=y-p*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*h,f=c*u,g=l*h,y=l*u;e[0]=p+y*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=y+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*h,f=c*u,g=l*h,y=l*u;e[0]=p-y*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=y-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*h,f=o*u,g=a*h,y=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=p*l+y,e[1]=c*u,e[5]=y*l+p,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,f=o*l,g=a*c,y=a*l;e[0]=c*h,e[4]=y-p*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=p-y*u}else if(t.order==="XZY"){let p=o*c,f=o*l,g=a*c,y=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=p*u+y,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=y*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(E1,t,C1)}lookAt(t,e,i){let r=this.elements;return Fi.subVectors(t,e),Fi.lengthSq()===0&&(Fi.z=1),Fi.normalize(),Ms.crossVectors(i,Fi),Ms.lengthSq()===0&&(Math.abs(i.z)===1?Fi.x+=1e-4:Fi.z+=1e-4,Fi.normalize(),Ms.crossVectors(i,Fi)),Ms.normalize(),tc.crossVectors(Fi,Ms),r[0]=Ms.x,r[4]=tc.x,r[8]=Fi.x,r[1]=Ms.y,r[5]=tc.y,r[9]=Fi.y,r[2]=Ms.z,r[6]=tc.z,r[10]=Fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],p=i[9],f=i[13],g=i[2],y=i[6],d=i[10],m=i[14],S=i[3],w=i[7],x=i[11],b=i[15],_=r[0],R=r[4],I=r[8],M=r[12],v=r[1],E=r[5],B=r[9],G=r[13],z=r[2],$=r[6],T=r[10],N=r[14],U=r[3],tt=r[7],rt=r[11],Ct=r[15];return s[0]=o*_+a*v+c*z+l*U,s[4]=o*R+a*E+c*$+l*tt,s[8]=o*I+a*B+c*T+l*rt,s[12]=o*M+a*G+c*N+l*Ct,s[1]=h*_+u*v+p*z+f*U,s[5]=h*R+u*E+p*$+f*tt,s[9]=h*I+u*B+p*T+f*rt,s[13]=h*M+u*G+p*N+f*Ct,s[2]=g*_+y*v+d*z+m*U,s[6]=g*R+y*E+d*$+m*tt,s[10]=g*I+y*B+d*T+m*rt,s[14]=g*M+y*G+d*N+m*Ct,s[3]=S*_+w*v+x*z+b*U,s[7]=S*R+w*E+x*$+b*tt,s[11]=S*I+w*B+x*T+b*rt,s[15]=S*M+w*G+x*N+b*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],p=t[10],f=t[14],g=t[3],y=t[7],d=t[11],m=t[15];return g*(+s*c*u-r*l*u-s*a*p+i*l*p+r*a*f-i*c*f)+y*(+e*c*f-e*l*p+s*o*p-r*o*f+r*l*h-s*c*h)+d*(+e*l*u-e*a*f-s*o*u+i*o*f+s*a*h-i*l*h)+m*(-r*a*h-e*c*u+e*a*p+r*o*u-i*o*p+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],p=t[10],f=t[11],g=t[12],y=t[13],d=t[14],m=t[15],S=u*d*l-y*p*l+y*c*f-a*d*f-u*c*m+a*p*m,w=g*p*l-h*d*l-g*c*f+o*d*f+h*c*m-o*p*m,x=h*y*l-g*u*l+g*a*f-o*y*f-h*a*m+o*u*m,b=g*u*c-h*y*c-g*a*p+o*y*p+h*a*d-o*u*d,_=e*S+i*w+r*x+s*b;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/_;return t[0]=S*R,t[1]=(y*p*s-u*d*s-y*r*f+i*d*f+u*r*m-i*p*m)*R,t[2]=(a*d*s-y*c*s+y*r*l-i*d*l-a*r*m+i*c*m)*R,t[3]=(u*c*s-a*p*s-u*r*l+i*p*l+a*r*f-i*c*f)*R,t[4]=w*R,t[5]=(h*d*s-g*p*s+g*r*f-e*d*f-h*r*m+e*p*m)*R,t[6]=(g*c*s-o*d*s-g*r*l+e*d*l+o*r*m-e*c*m)*R,t[7]=(o*p*s-h*c*s+h*r*l-e*p*l-o*r*f+e*c*f)*R,t[8]=x*R,t[9]=(g*u*s-h*y*s-g*i*f+e*y*f+h*i*m-e*u*m)*R,t[10]=(o*y*s-g*a*s+g*i*l-e*y*l-o*i*m+e*a*m)*R,t[11]=(h*a*s-o*u*s-h*i*l+e*u*l+o*i*f-e*a*f)*R,t[12]=b*R,t[13]=(h*y*r-g*u*r+g*i*p-e*y*p-h*i*d+e*u*d)*R,t[14]=(g*a*r-o*y*r-g*i*c+e*y*c+o*i*d-e*a*d)*R,t[15]=(o*u*r-h*a*r+h*i*c-e*u*c-o*i*p+e*a*p)*R,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,u=a+a,p=s*l,f=s*h,g=s*u,y=o*h,d=o*u,m=a*u,S=c*l,w=c*h,x=c*u,b=i.x,_=i.y,R=i.z;return r[0]=(1-(y+m))*b,r[1]=(f+x)*b,r[2]=(g-w)*b,r[3]=0,r[4]=(f-x)*_,r[5]=(1-(p+m))*_,r[6]=(d+S)*_,r[7]=0,r[8]=(g+w)*R,r[9]=(d-S)*R,r[10]=(1-(p+y))*R,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=Xo.set(r[0],r[1],r[2]).length(),o=Xo.set(r[4],r[5],r[6]).length(),a=Xo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],gr.copy(this);let l=1/s,h=1/o,u=1/a;return gr.elements[0]*=l,gr.elements[1]*=l,gr.elements[2]*=l,gr.elements[4]*=h,gr.elements[5]*=h,gr.elements[6]*=h,gr.elements[8]*=u,gr.elements[9]*=u,gr.elements[10]*=u,e.setFromRotationMatrix(gr),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=vr,c=!1){let l=this.elements,h=2*s/(e-t),u=2*s/(i-r),p=(e+t)/(e-t),f=(i+r)/(i-r),g,y;if(c)g=s/(o-s),y=o*s/(o-s);else if(a===vr)g=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===qa)g=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=vr,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-r),p=-(e+t)/(e-t),f=-(i+r)/(i-r),g,y;if(c)g=1/(o-s),y=o/(o-s);else if(a===vr)g=-2/(o-s),y=-(o+s)/(o-s);else if(a===qa)g=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Xo=new X,gr=new Ae,E1=new X(0,0,0),C1=new X(1,1,1),Ms=new X,tc=new X,Fi=new X,Ld=new Ae,Dd=new Un,On=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],p=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Be(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ld.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ld,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dd.setFromEuler(this),this.setFromQuaternion(Dd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},R1=0,Ud=new X,qo=new Un,Xr=new Ae,ec=new X,Na=new X,I1=new X,P1=new Un,Nd=new X(1,0,0),kd=new X(0,1,0),Fd=new X(0,0,1),Bd={type:"added"},L1={type:"removed"},Yo={type:"childadded",child:null},Eh={type:"childremoved",child:null},cn=class n extends Jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=mo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new X,e=new On,i=new Un,r=new X(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Ce}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qo.setFromAxisAngle(t,e),this.quaternion.multiply(qo),this}rotateOnWorldAxis(t,e){return qo.setFromAxisAngle(t,e),this.quaternion.premultiply(qo),this}rotateX(t){return this.rotateOnAxis(Nd,t)}rotateY(t){return this.rotateOnAxis(kd,t)}rotateZ(t){return this.rotateOnAxis(Fd,t)}translateOnAxis(t,e){return Ud.copy(t).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nd,t)}translateY(t){return this.translateOnAxis(kd,t)}translateZ(t){return this.translateOnAxis(Fd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xr.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ec.copy(t):ec.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xr.lookAt(Na,ec,this.up):Xr.lookAt(ec,Na,this.up),this.quaternion.setFromRotationMatrix(Xr),r&&(Xr.extractRotation(r.matrixWorld),qo.setFromRotationMatrix(Xr),this.quaternion.premultiply(qo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bd),Yo.child=t,this.dispatchEvent(Yo),Yo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(L1),Eh.child=t,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bd),Yo.child=t,this.dispatchEvent(Yo),Yo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,t,I1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,P1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};cn.DEFAULT_UP=new X(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xr=new X,qr=new X,Ch=new X,Yr=new X,$o=new X,Zo=new X,Od=new X,Rh=new X,Ih=new X,Ph=new X,Lh=new Xe,Dh=new Xe,Uh=new Xe,yr=class n{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),xr.subVectors(t,e),r.cross(xr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){xr.subVectors(r,e),qr.subVectors(i,e),Ch.subVectors(t,e);let o=xr.dot(xr),a=xr.dot(qr),c=xr.dot(Ch),l=qr.dot(qr),h=qr.dot(Ch),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let p=1/u,f=(l*c-a*h)*p,g=(o*h-a*c)*p;return s.set(1-f-g,g,f)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Yr)===null?!1:Yr.x>=0&&Yr.y>=0&&Yr.x+Yr.y<=1}static getInterpolation(t,e,i,r,s,o,a,c){return this.getBarycoord(t,e,i,r,Yr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Yr.x),c.addScaledVector(o,Yr.y),c.addScaledVector(a,Yr.z),c)}static getInterpolatedAttribute(t,e,i,r,s,o){return Lh.setScalar(0),Dh.setScalar(0),Uh.setScalar(0),Lh.fromBufferAttribute(t,e),Dh.fromBufferAttribute(t,i),Uh.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Lh,s.x),o.addScaledVector(Dh,s.y),o.addScaledVector(Uh,s.z),o}static isFrontFacing(t,e,i,r){return xr.subVectors(i,e),qr.subVectors(t,e),xr.cross(qr).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xr.subVectors(this.c,this.b),qr.subVectors(this.a,this.b),xr.cross(qr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;$o.subVectors(r,i),Zo.subVectors(s,i),Rh.subVectors(t,i);let c=$o.dot(Rh),l=Zo.dot(Rh);if(c<=0&&l<=0)return e.copy(i);Ih.subVectors(t,r);let h=$o.dot(Ih),u=Zo.dot(Ih);if(h>=0&&u<=h)return e.copy(r);let p=c*u-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector($o,o);Ph.subVectors(t,s);let f=$o.dot(Ph),g=Zo.dot(Ph);if(g>=0&&f<=g)return e.copy(s);let y=f*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Zo,a);let d=h*g-f*u;if(d<=0&&u-h>=0&&f-g>=0)return Od.subVectors(s,r),a=(u-h)/(u-h+(f-g)),e.copy(r).addScaledVector(Od,a);let m=1/(d+y+p);return o=y*m,a=p*m,e.copy(i).addScaledVector($o,o).addScaledVector(Zo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},nc={h:0,s:0,l:0};function Nh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var se=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$e.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=$e.workingColorSpace){return this.r=t,this.g=e,this.b=i,$e.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=$e.workingColorSpace){if(t=vf(t,1),e=Be(e,0,1),i=Be(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Nh(o,s,t+1/3),this.g=Nh(o,s,t),this.b=Nh(o,s,t-1/3)}return $e.colorSpaceToWorking(this,r),this}setStyle(t,e=yn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){let i=Zp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$r(t.r),this.g=$r(t.g),this.b=$r(t.b),this}copyLinearToSRGB(t){return this.r=ea(t.r),this.g=ea(t.g),this.b=ea(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return $e.workingToColorSpace(pi.copy(this),t),Math.round(Be(pi.r*255,0,255))*65536+Math.round(Be(pi.g*255,0,255))*256+Math.round(Be(pi.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$e.workingColorSpace){$e.workingToColorSpace(pi.copy(this),e);let i=pi.r,r=pi.g,s=pi.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=$e.workingColorSpace){return $e.workingToColorSpace(pi.copy(this),e),t.r=pi.r,t.g=pi.g,t.b=pi.b,t}getStyle(t=yn){$e.workingToColorSpace(pi.copy(this),t);let e=pi.r,i=pi.g,r=pi.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Ss),this.setHSL(Ss.h+t,Ss.s+e,Ss.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ss),t.getHSL(nc);let i=Va(Ss.h,nc.h,e),r=Va(Ss.s,nc.s,e),s=Va(Ss.l,nc.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pi=new se;se.NAMES=Zp;var D1=0,_r=class extends Jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=mo(),this.name="",this.type="Material",this.blending=io,this.side=Zr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=_c,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=no,this.stencilZFail=no,this.stencilZPass=no,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==io&&(i.blending=this.blending),this.side!==Zr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==vc&&(i.blendSrc=this.blendSrc),this.blendDst!==_c&&(i.blendDst=this.blendDst),this.blendEquation!==As&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ro&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==no&&(i.stencilFail=this.stencilFail),this.stencilZFail!==no&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==no&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ze=class extends _r{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ln=new X,ic=new me,U1=0,on=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Jh,this.updateRanges=[],this.gpuType=rr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ic.fromBufferAttribute(this,e),ic.applyMatrix3(t),this.setXY(e,ic.x,ic.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix3(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ta(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=wi(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ta(e,this.array)),e}setX(t,e){return this.normalized&&(e=wi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ta(e,this.array)),e}setY(t,e){return this.normalized&&(e=wi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ta(e,this.array)),e}setZ(t,e){return this.normalized&&(e=wi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ta(e,this.array)),e}setW(t,e){return this.normalized&&(e=wi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=wi(e,this.array),i=wi(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=wi(e,this.array),i=wi(i,this.array),r=wi(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=wi(e,this.array),i=wi(i,this.array),r=wi(r,this.array),s=wi(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jh&&(t.usage=this.usage),t}};var ao=class extends on{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Za=class extends on{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ee=class extends on{constructor(t,e,i){super(new Float32Array(t),e,i)}},N1=0,Qi=new Ae,kh=new cn,Ko=new X,Bi=new ri,ka=new ri,Kn=new X,Ge=class n extends Jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N1++}),this.uuid=mo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_f(t)?Za:ao)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ce().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qi.makeRotationFromQuaternion(t),this.applyMatrix4(Qi),this}rotateX(t){return Qi.makeRotationX(t),this.applyMatrix4(Qi),this}rotateY(t){return Qi.makeRotationY(t),this.applyMatrix4(Qi),this}rotateZ(t){return Qi.makeRotationZ(t),this.applyMatrix4(Qi),this}translate(t,e,i){return Qi.makeTranslation(t,e,i),this.applyMatrix4(Qi),this}scale(t,e,i){return Qi.makeScale(t,e,i),this.applyMatrix4(Qi),this}lookAt(t){return kh.lookAt(t),kh.updateMatrix(),this.applyMatrix4(kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ko).negate(),this.translate(Ko.x,Ko.y,Ko.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Bi.setFromBufferAttribute(s),this.morphTargetsRelative?(Kn.addVectors(this.boundingBox.min,Bi.min),this.boundingBox.expandByPoint(Kn),Kn.addVectors(this.boundingBox.max,Bi.max),this.boundingBox.expandByPoint(Kn)):(this.boundingBox.expandByPoint(Bi.min),this.boundingBox.expandByPoint(Bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(Bi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];ka.setFromBufferAttribute(a),this.morphTargetsRelative?(Kn.addVectors(Bi.min,ka.min),Bi.expandByPoint(Kn),Kn.addVectors(Bi.max,ka.max),Bi.expandByPoint(Kn)):(Bi.expandByPoint(ka.min),Bi.expandByPoint(ka.max))}Bi.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Kn.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Kn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Kn.fromBufferAttribute(a,l),c&&(Ko.fromBufferAttribute(t,l),Kn.add(Ko)),r=Math.max(r,i.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new X,c[I]=new X;let l=new X,h=new X,u=new X,p=new me,f=new me,g=new me,y=new X,d=new X;function m(I,M,v){l.fromBufferAttribute(i,I),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,v),p.fromBufferAttribute(s,I),f.fromBufferAttribute(s,M),g.fromBufferAttribute(s,v),h.sub(l),u.sub(l),f.sub(p),g.sub(p);let E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(E),d.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(E),a[I].add(y),a[M].add(y),a[v].add(y),c[I].add(d),c[M].add(d),c[v].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,M=S.length;I<M;++I){let v=S[I],E=v.start,B=v.count;for(let G=E,z=E+B;G<z;G+=3)m(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let w=new X,x=new X,b=new X,_=new X;function R(I){b.fromBufferAttribute(r,I),_.copy(b);let M=a[I];w.copy(M),w.sub(b.multiplyScalar(b.dot(M))).normalize(),x.crossVectors(_,M);let E=x.dot(c[I])<0?-1:1;o.setXYZW(I,w.x,w.y,w.z,E)}for(let I=0,M=S.length;I<M;++I){let v=S[I],E=v.start,B=v.count;for(let G=E,z=E+B;G<z;G+=3)R(t.getX(G+0)),R(t.getX(G+1)),R(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);let r=new X,s=new X,o=new X,a=new X,c=new X,l=new X,h=new X,u=new X;if(t)for(let p=0,f=t.count;p<f;p+=3){let g=t.getX(p+0),y=t.getX(p+1),d=t.getX(p+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,y),o.fromBufferAttribute(e,d),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,d),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(d,l.x,l.y,l.z)}else for(let p=0,f=e.count;p<f;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Kn.fromBufferAttribute(t,e),Kn.normalize(),t.setXYZ(e,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,p=new l.constructor(c.length*h),f=0,g=0;for(let y=0,d=c.length;y<d;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*h;for(let m=0;m<h;m++)p[g++]=l[f++]}return new on(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=t(c,i);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let p=l[h],f=t(p,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],u=s[l];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zd=new Ae,to=new jr,rc=new Ai,Vd=new X,sc=new X,oc=new X,ac=new X,Fh=new X,lc=new X,Gd=new X,cc=new X,ve=class extends cn{constructor(t=new Ge,e=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){lc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(Fh.fromBufferAttribute(u,t),o?lc.addScaledVector(Fh,h):lc.addScaledVector(Fh.sub(e),h))}e.add(lc)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rc.copy(i.boundingSphere),rc.applyMatrix4(s),to.copy(t.ray).recast(t.near),!(rc.containsPoint(to.origin)===!1&&(to.intersectSphere(rc,Vd)===null||to.origin.distanceToSquared(Vd)>(t.far-t.near)**2))&&(zd.copy(s).invert(),to.copy(t.ray).applyMatrix4(zd),!(i.boundingBox!==null&&to.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,to)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,p=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let d=p[g],m=o[d.materialIndex],S=Math.max(d.start,f.start),w=Math.min(a.count,Math.min(d.start+d.count,f.start+f.count));for(let x=S,b=w;x<b;x+=3){let _=a.getX(x),R=a.getX(x+1),I=a.getX(x+2);r=uc(this,m,t,i,l,h,u,_,R,I),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let d=g,m=y;d<m;d+=3){let S=a.getX(d),w=a.getX(d+1),x=a.getX(d+2);r=uc(this,o,t,i,l,h,u,S,w,x),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let d=p[g],m=o[d.materialIndex],S=Math.max(d.start,f.start),w=Math.min(c.count,Math.min(d.start+d.count,f.start+f.count));for(let x=S,b=w;x<b;x+=3){let _=x,R=x+1,I=x+2;r=uc(this,m,t,i,l,h,u,_,R,I),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{let g=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let d=g,m=y;d<m;d+=3){let S=d,w=d+1,x=d+2;r=uc(this,o,t,i,l,h,u,S,w,x),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}}};function k1(n,t,e,i,r,s,o,a){let c;if(t.side===Gn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,t.side===Zr,a),c===null)return null;cc.copy(a),cc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(cc);return l<e.near||l>e.far?null:{distance:l,point:cc.clone(),object:n}}function uc(n,t,e,i,r,s,o,a,c,l){n.getVertexPosition(a,sc),n.getVertexPosition(c,oc),n.getVertexPosition(l,ac);let h=k1(n,t,e,i,sc,oc,ac,Gd);if(h){let u=new X;yr.getBarycoord(Gd,sc,oc,ac,u),r&&(h.uv=yr.getInterpolatedAttribute(r,a,c,l,u,new me)),s&&(h.uv1=yr.getInterpolatedAttribute(s,a,c,l,u,new me)),o&&(h.normal=yr.getInterpolatedAttribute(o,a,c,l,u,new X),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new X,materialIndex:0};yr.getNormal(sc,oc,ac,p.normal),h.face=p,h.barycoord=u}return h}var bn=class n extends Ge{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],p=0,f=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2));function g(y,d,m,S,w,x,b,_,R,I,M){let v=x/R,E=b/I,B=x/2,G=b/2,z=_/2,$=R+1,T=I+1,N=0,U=0,tt=new X;for(let rt=0;rt<T;rt++){let Ct=rt*E-G;for(let ft=0;ft<$;ft++){let j=ft*v-B;tt[y]=j*S,tt[d]=Ct*w,tt[m]=z,l.push(tt.x,tt.y,tt.z),tt[y]=0,tt[d]=0,tt[m]=_>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(ft/R),u.push(1-rt/I),N+=1}}for(let rt=0;rt<I;rt++)for(let Ct=0;Ct<R;Ct++){let ft=p+Ct+$*rt,j=p+Ct+$*(rt+1),at=p+(Ct+1)+$*(rt+1),J=p+(Ct+1)+$*rt;c.push(ft,j,J),c.push(j,at,J),U+=6}a.addGroup(f,U,M),f+=U,p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function go(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function xi(n){let t={};for(let e=0;e<n.length;e++){let i=go(n[e]);for(let r in i)t[r]=i[r]}return t}function F1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function bf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$e.workingColorSpace}var Kp={clone:go,merge:xi},B1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends _r{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B1,this.fragmentShader=O1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=go(t.uniforms),this.uniformsGroups=F1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ka=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=vr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ws=new X,Hd=new me,Wd=new me,Dn=class extends Ka{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=so*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(za*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return so*2*Math.atan(Math.tan(za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ws.x,ws.y).multiplyScalar(-t/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ws.x,ws.y).multiplyScalar(-t/ws.z)}getViewSize(t,e){return this.getViewBounds(t,Hd,Wd),e.subVectors(Wd,Hd)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(za*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Jo=-90,jo=1,Ec=class extends cn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Dn(Jo,jo,t,e);r.layers=this.layers,this.add(r);let s=new Dn(Jo,jo,t,e);s.layers=this.layers,this.add(s);let o=new Dn(Jo,jo,t,e);o.layers=this.layers,this.add(o);let a=new Dn(Jo,jo,t,e);a.layers=this.layers,this.add(a);let c=new Dn(Jo,jo,t,e);c.layers=this.layers,this.add(c);let l=new Dn(Jo,jo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===vr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===qa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ja=class extends Ti{constructor(t=[],e=fo,i,r,s,o,a,c,l,h){super(t,e,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cc=class extends er{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Ja(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bn(5,5,5),s=new mi({name:"CubemapFromEquirect",uniforms:go(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gn,blending:es});s.uniforms.tEquirect.value=e;let o=new ve(r,s),a=e.minFilter;return e.minFilter===Ls&&(e.minFilter=Oi),new Ec(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},qe=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},z1={type:"move"},sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let d=e.getJointPose(y,i),m=this._getHandJoint(l,y);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&p>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(z1)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new qe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ja=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new se(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Qa=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Xd=new X,qd=new Xe,Yd=new Xe,V1=new X,$d=new Ae,hc=new X,Bh=new Ai,Zd=new Ae,Oh=new jr,tl=class extends ve{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qh,this.bindMatrix=new Ae,this.bindMatrixInverse=new Ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,hc),this.boundingBox.expandByPoint(hc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ai),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,hc),this.boundingSphere.expandByPoint(hc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bh.copy(this.boundingSphere),Bh.applyMatrix4(r),t.ray.intersectsSphere(Bh)!==!1&&(Zd.copy(r).invert(),Oh.copy(t.ray).applyMatrix4(Zd),!(this.boundingBox!==null&&Oh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Oh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Xe,e=this.geometry.attributes.skinWeight;for(let i=0,r=e.count;i<r;i++){t.fromBufferAttribute(e,i);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Np?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,r=this.geometry;qd.fromBufferAttribute(r.attributes.skinIndex,t),Yd.fromBufferAttribute(r.attributes.skinWeight,t),Xd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let o=Yd.getComponent(s);if(o!==0){let a=qd.getComponent(s);$d.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(V1.copy(Xd).applyMatrix4($d),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},oa=class extends cn{constructor(){super(),this.isBone=!0,this.type="Bone"}},lo=class extends Ti{constructor(t=null,e=1,i=1,r,s,o,a,c,l=Ni,h=Ni,u,p){super(null,o,a,c,l,h,r,s,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Kd=new Ae,G1=new Ae,el=class n{constructor(t=[],e=[]){this.uuid=mo(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ae)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Ae;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:G1;Kd.multiplyMatrices(a,e[s]),Kd.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new lo(e,t,t,Ci,rr);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let r=this.bones[e];if(r.name===t)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,r=t.bones.length;i<r;i++){let s=t.bones[i],o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new oa),this.bones.push(o),this.boneInverses.push(new Ae().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let r=0,s=e.length;r<s;r++){let o=e[r];t.bones.push(o.uuid);let a=i[r];t.boneInverses.push(a.toArray())}return t}},Es=class extends on{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qo=new Ae,Jd=new Ae,fc=[],jd=new ri,H1=new Ae,Fa=new ve,Ba=new Ai,br=class extends ve{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Es(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,H1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qo),jd.copy(t.boundingBox).applyMatrix4(Qo),this.boundingBox.union(jd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qo),Ba.copy(t.boundingSphere).applyMatrix4(Qo),this.boundingSphere.union(Ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(Fa.geometry=this.geometry,Fa.material=this.material,Fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(i),t.ray.intersectsSphere(Ba)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Qo),Jd.multiplyMatrices(i,Qo),Fa.matrixWorld=Jd,Fa.raycast(t,fc);for(let o=0,a=fc.length;o<a;o++){let c=fc[o];c.instanceId=s,c.object=this,e.push(c)}fc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new lo(new Float32Array(r*this.count),r,this.count,cu,rr));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zh=new X,W1=new X,X1=new Ce,tr=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=zh.subVectors(i,e).cross(W1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(zh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||X1.getNormalMatrix(t),r=this.coplanarPoint(zh).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},eo=new Ai,q1=new me(.5,.5),dc=new X,aa=class{constructor(t=new tr,e=new tr,i=new tr,r=new tr,s=new tr,o=new tr){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vr,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],p=s[6],f=s[7],g=s[8],y=s[9],d=s[10],m=s[11],S=s[12],w=s[13],x=s[14],b=s[15];if(r[0].setComponents(l-o,f-h,m-g,b-S).normalize(),r[1].setComponents(l+o,f+h,m+g,b+S).normalize(),r[2].setComponents(l+a,f+u,m+y,b+w).normalize(),r[3].setComponents(l-a,f-u,m-y,b-w).normalize(),i)r[4].setComponents(c,p,d,x).normalize(),r[5].setComponents(l-c,f-p,m-d,b-x).normalize();else if(r[4].setComponents(l-c,f-p,m-d,b-x).normalize(),e===vr)r[5].setComponents(l+c,f+p,m+d,b+x).normalize();else if(e===qa)r[5].setComponents(c,p,d,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),eo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),eo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(eo)}intersectsSprite(t){eo.center.set(0,0,0);let e=q1.distanceTo(t.center);return eo.radius=.7071067811865476+e,eo.applyMatrix4(t.matrixWorld),this.intersectsSphere(eo)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(dc.x=r.normal.x>0?t.max.x:t.min.x,dc.y=r.normal.y>0?t.max.y:t.min.y,dc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(dc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cs=class extends _r{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qd=new Ae,jh=new jr,pc=new Ai,mc=new X,Qr=class extends cn{constructor(t=new Ge,e=new Cs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pc.copy(i.boundingSphere),pc.applyMatrix4(r),pc.radius+=s,t.ray.intersectsSphere(pc)===!1)return;Qd.copy(r).invert(),jh.copy(t.ray).applyMatrix4(Qd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let p=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=p,y=f;g<y;g++){let d=l.getX(g);mc.fromBufferAttribute(u,d),tp(mc,d,c,r,t,e,this)}}else{let p=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=p,y=f;g<y;g++)mc.fromBufferAttribute(u,g),tp(mc,g,c,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function tp(n,t,e,i,r,s,o){let a=jh.distanceSqToPoint(n);if(a<e){let c=new X;jh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var gi=class extends Ti{constructor(t,e,i,r,s,o,a,c,l){super(t,e,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},nl=class extends Ti{constructor(t,e,i=Ds,r,s,o,a=Ni,c=Ni,l,h=na,u=1){if(h!==na&&h!==ua)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ia(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var il=class n extends Ge{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],c=[],l=new X,h=new me;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let f=i+u/e*r;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},zn=class n extends Ge{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],p=[],f=[],g=0,y=[],d=i/2,m=0;S(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(p,3)),this.setAttribute("uv",new Ee(f,2));function S(){let x=new X,b=new X,_=0,R=(e-t)/i;for(let I=0;I<=s;I++){let M=[],v=I/s,E=v*(e-t)+t;for(let B=0;B<=r;B++){let G=B/r,z=G*c+a,$=Math.sin(z),T=Math.cos(z);b.x=E*$,b.y=-v*i+d,b.z=E*T,u.push(b.x,b.y,b.z),x.set($,R,T).normalize(),p.push(x.x,x.y,x.z),f.push(G,1-v),M.push(g++)}y.push(M)}for(let I=0;I<r;I++)for(let M=0;M<s;M++){let v=y[M][I],E=y[M+1][I],B=y[M+1][I+1],G=y[M][I+1];(t>0||M!==0)&&(h.push(v,E,G),_+=3),(e>0||M!==s-1)&&(h.push(E,B,G),_+=3)}l.addGroup(m,_,0),m+=_}function w(x){let b=g,_=new me,R=new X,I=0,M=x===!0?t:e,v=x===!0?1:-1;for(let B=1;B<=r;B++)u.push(0,d*v,0),p.push(0,v,0),f.push(.5,.5),g++;let E=g;for(let B=0;B<=r;B++){let z=B/r*c+a,$=Math.cos(z),T=Math.sin(z);R.x=M*T,R.y=d*v,R.z=M*$,u.push(R.x,R.y,R.z),p.push(0,v,0),_.x=$*.5+.5,_.y=T*.5*v+.5,f.push(_.x,_.y),g++}for(let B=0;B<r;B++){let G=b+B,z=E+B;x===!0?h.push(z,z+1,G):h.push(z+1,z,G),I+=3}l.addGroup(m,I,x===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},co=class n extends zn{constructor(t=1,e=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var nr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let h=i[r],p=i[r+1]-h,f=(o-h)/p;return(r+f)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new me:new X);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new X,r=[],s=[],o=[],a=new X,c=new Ae;for(let f=0;f<=t;f++){let g=f/t;r[f]=this.getTangentAt(g,new X)}s[0]=new X,o[0]=new X;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Be(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(Be(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},rl=class extends nr{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new me){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*h-f*u+this.aX,l=p*u+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Rc=class extends rl{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mf(){let n=0,t=0,e=0,i=0;function r(s,o,a,c){n=s,t=a,e=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let p=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;p*=h,f*=h,r(o,a,p,f)},calc:function(s){let o=s*s,a=o*s;return n+t*s+e*o+i*a}}}var gc=new X,Vh=new Mf,Gh=new Mf,Hh=new Mf,Rs=class extends nr{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new X){let i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(gc.subVectors(r[0],r[1]).add(r[0]),l=gc);let u=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(gc.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=gc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(p),f),d=Math.pow(p.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),d<1e-4&&(d=y),Vh.initNonuniformCatmullRom(l.x,u.x,p.x,h.x,g,y,d),Gh.initNonuniformCatmullRom(l.y,u.y,p.y,h.y,g,y,d),Hh.initNonuniformCatmullRom(l.z,u.z,p.z,h.z,g,y,d)}else this.curveType==="catmullrom"&&(Vh.initCatmullRom(l.x,u.x,p.x,h.x,this.tension),Gh.initCatmullRom(l.y,u.y,p.y,h.y,this.tension),Hh.initCatmullRom(l.z,u.z,p.z,h.z,this.tension));return i.set(Vh.calc(c),Gh.calc(c),Hh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new X().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ep(n,t,e,i,r){let s=(i-t)*.5,o=(r-e)*.5,a=n*n,c=n*a;return(2*e-2*i+s+o)*c+(-3*e+3*i-2*s-o)*a+s*n+e}function Y1(n,t){let e=1-n;return e*e*t}function $1(n,t){return 2*(1-n)*n*t}function Z1(n,t){return n*n*t}function Ga(n,t,e,i){return Y1(n,t)+$1(n,e)+Z1(n,i)}function K1(n,t){let e=1-n;return e*e*e*t}function J1(n,t){let e=1-n;return 3*e*e*n*t}function j1(n,t){return 3*(1-n)*n*n*t}function Q1(n,t){return n*n*n*t}function Ha(n,t,e,i,r){return K1(n,t)+J1(n,e)+j1(n,i)+Q1(n,r)}var Ic=class extends nr{constructor(t=new me,e=new me,i=new me,r=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new me){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ha(t,r.x,s.x,o.x,a.x),Ha(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pc=class extends nr{constructor(t=new X,e=new X,i=new X,r=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new X){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ha(t,r.x,s.x,o.x,a.x),Ha(t,r.y,s.y,o.y,a.y),Ha(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lc=class extends nr{constructor(t=new me,e=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new me){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new me){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dc=class extends nr{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uc=class extends nr{constructor(t=new me,e=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new me){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Ga(t,r.x,s.x,o.x),Ga(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends nr{constructor(t=new X,e=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new X){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Ga(t,r.x,s.x,o.x),Ga(t,r.y,s.y,o.y),Ga(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nc=class extends nr{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new me){let i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(ep(a,c.x,l.x,h.x,u.x),ep(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new me().fromArray(r))}return this}},t2=Object.freeze({__proto__:null,ArcCurve:Rc,CatmullRomCurve3:Rs,CubicBezierCurve:Ic,CubicBezierCurve3:Pc,EllipseCurve:rl,LineCurve:Lc,LineCurve3:Dc,QuadraticBezierCurve:Uc,QuadraticBezierCurve3:sl,SplineCurve:Nc});var ol=class n extends Ge{constructor(t=[new me(0,-.5),new me(.5,0),new me(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=Be(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/e,u=new X,p=new me,f=new X,g=new X,y=new X,d=0,m=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:d=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,f.x=m*1,f.y=-d,f.z=m*0,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(y.x,y.y,y.z);break;default:d=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,f.x=m*1,f.y=-d,f.z=m*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(g)}for(let S=0;S<=e;S++){let w=i+S*h*r,x=Math.sin(w),b=Math.cos(w);for(let _=0;_<=t.length-1;_++){u.x=t[_].x*x,u.y=t[_].y,u.z=t[_].x*b,o.push(u.x,u.y,u.z),p.x=S/e,p.y=_/(t.length-1),a.push(p.x,p.y);let R=c[3*_+0]*x,I=c[3*_+1],M=c[3*_+0]*b;l.push(R,I,M)}}for(let S=0;S<e;S++)for(let w=0;w<t.length-1;w++){let x=w+S*t.length,b=x,_=x+t.length,R=x+t.length+1,I=x+1;s.push(b,_,I),s.push(R,I,_)}this.setIndex(s),this.setAttribute("position",new Ee(o,3)),this.setAttribute("uv",new Ee(a,2)),this.setAttribute("normal",new Ee(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Mn=class n extends Ge{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=t/a,p=e/c,f=[],g=[],y=[],d=[];for(let m=0;m<h;m++){let S=m*p-o;for(let w=0;w<l;w++){let x=w*u-s;g.push(x,-S,0),y.push(0,0,1),d.push(w/a),d.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<a;S++){let w=S+l*m,x=S+l*(m+1),b=S+1+l*(m+1),_=S+1+l*m;f.push(w,x,_),f.push(x,b,_)}this.setIndex(f),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(y,3)),this.setAttribute("uv",new Ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var zi=class n extends Ge{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new X,p=new X,f=[],g=[],y=[],d=[];for(let m=0;m<=i;m++){let S=[],w=m/i,x=0;m===0&&o===0?x=.5/e:m===i&&c===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let _=b/e;u.x=-t*Math.cos(r+_*s)*Math.sin(o+w*a),u.y=t*Math.cos(o+w*a),u.z=t*Math.sin(r+_*s)*Math.sin(o+w*a),g.push(u.x,u.y,u.z),p.copy(u).normalize(),y.push(p.x,p.y,p.z),d.push(_+x,1-w),S.push(l++)}h.push(S)}for(let m=0;m<i;m++)for(let S=0;S<e;S++){let w=h[m][S+1],x=h[m][S],b=h[m+1][S],_=h[m+1][S+1];(m!==0||o>0)&&f.push(w,x,_),(m!==i-1||c<Math.PI)&&f.push(x,b,_)}this.setIndex(f),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(y,3)),this.setAttribute("uv",new Ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ir=class n extends Ge{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new X,u=new X,p=new X;for(let f=0;f<=i;f++)for(let g=0;g<=r;g++){let y=g/r*s,d=f/i*Math.PI*2;u.x=(t+e*Math.cos(d))*Math.cos(y),u.y=(t+e*Math.cos(d))*Math.sin(y),u.z=e*Math.sin(d),a.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),p.subVectors(u,h).normalize(),c.push(p.x,p.y,p.z),l.push(g/r),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=r;g++){let y=(r+1)*f+g-1,d=(r+1)*(f-1)+g-1,m=(r+1)*(f-1)+g,S=(r+1)*f+g;o.push(y,d,S),o.push(d,m,S)}this.setIndex(o),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var al=class n extends Ge{constructor(t=new sl(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new X,c=new X,l=new me,h=new X,u=[],p=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(p,3)),this.setAttribute("uv",new Ee(f,2));function y(){for(let w=0;w<e;w++)d(w);d(s===!1?e:0),S(),m()}function d(w){h=t.getPointAt(w/e,h);let x=o.normals[w],b=o.binormals[w];for(let _=0;_<=r;_++){let R=_/r*Math.PI*2,I=Math.sin(R),M=-Math.cos(R);c.x=M*x.x+I*b.x,c.y=M*x.y+I*b.y,c.z=M*x.z+I*b.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let w=1;w<=e;w++)for(let x=1;x<=r;x++){let b=(r+1)*(w-1)+(x-1),_=(r+1)*w+(x-1),R=(r+1)*w+x,I=(r+1)*(w-1)+x;g.push(b,_,I),g.push(_,R,I)}}function S(){for(let w=0;w<=e;w++)for(let x=0;x<=r;x++)l.x=w/e,l.y=x/r,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new t2[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Nn=class extends _r{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bl,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Vn=class extends _r{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new se(16777215),this.specular=new se(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bl,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ei=class extends _r{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bl,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},kc=class extends _r{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fc=class extends _r{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xc(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function e2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var uo=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bc=class extends uo{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yh,endingEnd:Yh}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case $h:s=t,a=2*e-i;break;case Zh:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case $h:o=t,c=2*i-e;break;case Zh:o=1,c=i+r[1]-r[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(i-e)/(r-e),y=g*g,d=y*g,m=-p*d+2*p*y-p*g,S=(1+p)*d+(-1.5-2*p)*y+(-.5+p)*g+1,w=(-1-f)*d+(1.5+f)*y+.5*g,x=f*d-f*y;for(let b=0;b!==a;++b)s[b]=m*o[h+b]+S*o[l+b]+w*o[c+b]+x*o[u+b];return s}},Oc=class extends uo{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(r-e),u=1-h;for(let p=0;p!==a;++p)s[p]=o[l+p]*u+o[c+p]*h;return s}},zc=class extends uo{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Vi=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xc(e,this.TimeBufferType),this.values=xc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:xc(t.times,Array),values:xc(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Wa:e=this.InterpolantFactoryMethodDiscrete;break;case Sc:e=this.InterpolantFactoryMethodLinear;break;case yc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wa;case this.InterpolantFactoryMethodLinear:return Sc;case this.InterpolantFactoryMethodSmooth:return yc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&e2(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===yc,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(r)c=!0;else{let u=a*i,p=u-i,f=u+i;for(let g=0;g!==i;++g){let y=e[u+g];if(y!==e[p+g]||y!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,p=o*i;for(let f=0;f!==i;++f)e[p+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};Vi.prototype.ValueTypeName="";Vi.prototype.TimeBufferType=Float32Array;Vi.prototype.ValueBufferType=Float32Array;Vi.prototype.DefaultInterpolation=Sc;var Is=class extends Vi{constructor(t,e,i){super(t,e,i)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Wa;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends Vi{constructor(t,e,i,r){super(t,e,i,r)}};Vc.prototype.ValueTypeName="color";var Gc=class extends Vi{constructor(t,e,i,r){super(t,e,i,r)}};Gc.prototype.ValueTypeName="number";var Hc=class extends uo{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(r-e),l=t*a;for(let h=l+a;l!==h;l+=4)Un.slerpFlat(s,0,o,l-a,o,l,c);return s}},ll=class extends Vi{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new Hc(this.times,this.values,this.getValueSize(),t)}};ll.prototype.ValueTypeName="quaternion";ll.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends Vi{constructor(t,e,i){super(t,e,i)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Wa;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends Vi{constructor(t,e,i,r){super(t,e,i,r)}};Wc.prototype.ValueTypeName="vector";var Xc=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=l.length;u<p;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Jp=new Xc,qc=class{constructor(t){this.manager=t!==void 0?t:Jp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};qc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ho=class extends cn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},cl=class extends ho{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Wh=new Ae,np=new X,ip=new X,ul=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=Mr,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new aa,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;np.setFromMatrixPosition(t.matrixWorld),e.position.copy(np),ip.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ip),e.updateMatrixWorld(),Wh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Wh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Qh=class extends ul{constructor(){super(new Dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=so*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(i!==e.fov||r!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=r,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},hl=class extends ho{constructor(t,e,i=0,r=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Qh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},rp=new Ae,Oa=new X,Xh=new X,tf=class extends ul{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new Xe(2,1,1,1),new Xe(0,1,1,1),new Xe(3,1,1,1),new Xe(1,1,1,1),new Xe(3,0,1,1),new Xe(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Oa.setFromMatrixPosition(t.matrixWorld),i.position.copy(Oa),Xh.copy(i.position),Xh.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Xh),i.updateMatrixWorld(),r.makeTranslation(-Oa.x,-Oa.y,-Oa.z),rp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rp,i.coordinateSystem,i.reversedDepth)}},Gi=class extends ho{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new tf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},fl=class extends Ka{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ef=class extends ul{constructor(){super(new fl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ur=class extends ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new ef}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Yc=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Sf="\\[\\]\\.:\\/",n2=new RegExp("["+Sf+"]","g"),wf="[^"+Sf+"]",i2="[^"+Sf.replace("\\.","")+"]",r2=/((?:WC+[\/:])*)/.source.replace("WC",wf),s2=/(WCOD+)?/.source.replace("WCOD",i2),o2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wf),a2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wf),l2=new RegExp("^"+r2+s2+o2+a2+"$"),c2=["material","materials","bones","map"],nf=class{constructor(t,e,i){let r=i||xn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},xn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(n2,"")}static parseTrackName(t){let e=l2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);c2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[r];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xn.Composite=nf;xn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xn.prototype.GetterByBindingType=[xn.prototype._getValue_direct,xn.prototype._getValue_array,xn.prototype._getValue_arrayElement,xn.prototype._getValue_toArray];xn.prototype.SetterByBindingTypeAndVersioning=[[xn.prototype._setValue_direct,xn.prototype._setValue_direct_setNeedsUpdate,xn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xn.prototype._setValue_array,xn.prototype._setValue_array_setNeedsUpdate,xn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xn.prototype._setValue_arrayElement,xn.prototype._setValue_arrayElement_setNeedsUpdate,xn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xn.prototype._setValue_fromArray,xn.prototype._setValue_fromArray_setNeedsUpdate,xn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w_=new Float32Array(1);var sp=new Ae,ts=class{constructor(t,e,i=0,r=1/0){this.ray=new jr(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new ra,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return sp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sp),this}intersectObject(t,e=!0,i=[]){return rf(t,this,i,e),i.sort(op),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)rf(t[r],this,i,e);return i.sort(op),i}};function op(n,t){return n.distance-t.distance}function rf(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)rf(s[o],t,e,!0)}}function Tf(n,t,e,i){let r=u2(i);switch(e){case df:return n*t;case cu:return n*t/r.components*r.byteLength;case uu:return n*t/r.components*r.byteLength;case mf:return n*t*2/r.components*r.byteLength;case hu:return n*t*2/r.components*r.byteLength;case pf:return n*t*3/r.components*r.byteLength;case Ci:return n*t*4/r.components*r.byteLength;case fu:return n*t*4/r.components*r.byteLength;case gl:case xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case yl:case vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pu:case gu:return Math.max(n,16)*Math.max(t,8)/4;case du:case mu:return Math.max(n,8)*Math.max(t,8)/2;case xu:case yu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case vu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _u:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Mu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Su:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case wu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Tu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Au:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Eu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Cu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ru:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Iu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Pu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Lu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Du:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case _l:case Uu:case Nu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case gf:case ku:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Fu:case Bu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function u2(n){switch(n){case Mr:case uf:return{byteLength:1,components:1};case la:case hf:case Us:return{byteLength:2,components:1};case au:case lu:return{byteLength:2,components:4};case Ds:case ou:case rr:return{byteLength:4,components:1};case ff:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");function b0(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function x2(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<u.length;f++){let g=u[p],y=u[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++p,u[p]=y)}u.length=p+1;for(let f=0,g=u.length;f<g;f++){let y=u[f];n.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var y2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v2=`#ifdef USE_ALPHAHASH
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
#endif`,_2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w2=`#ifdef USE_AOMAP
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
#endif`,T2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A2=`#ifdef USE_BATCHING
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
#endif`,E2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P2=`#ifdef USE_IRIDESCENCE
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
#endif`,L2=`#ifdef USE_BUMPMAP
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
#endif`,D2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,U2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,O2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,z2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,V2=`#define PI 3.141592653589793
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
} // validated`,G2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,H2=`vec3 transformedNormal = objectNormal;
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
#endif`,W2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$2="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K2=`#ifdef USE_ENVMAP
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
#endif`,J2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,j2=`#ifdef USE_ENVMAP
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
#endif`,Q2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sg=`#ifdef USE_GRADIENTMAP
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
}`,og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cg=`uniform bool receiveShadow;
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
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,hg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mg=`PhysicalMaterial material;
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
#endif`,gg=`struct PhysicalMaterial {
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
}`,xg=`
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
#endif`,yg=`#if defined( RE_IndirectDiffuse )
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
#endif`,vg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_g=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Eg=`#if defined( USE_POINTS_UV )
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
#endif`,Cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zg=`#ifdef USE_NORMALMAP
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
#endif`,Vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ex=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nx=`float getShadowMask() {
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
}`,ix=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rx=`#ifdef USE_SKINNING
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
#endif`,sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ox=`#ifdef USE_SKINNING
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
#endif`,ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ux=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hx=`#ifdef USE_TRANSMISSION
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
#endif`,fx=`#ifdef USE_TRANSMISSION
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yx=`uniform sampler2D t2D;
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`#include <common>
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
}`,wx=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSEDEPTHBUF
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
}`,Tx=`#define DISTANCE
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
}`,Ax=`#define DISTANCE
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`uniform float scale;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,Px=`#include <common>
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Dx=`#define LAMBERT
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
}`,Ux=`#define LAMBERT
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
}`,Nx=`#define MATCAP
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
}`,kx=`#define MATCAP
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
}`,Fx=`#define NORMAL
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
}`,Bx=`#define NORMAL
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
}`,Ox=`#define PHONG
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
}`,zx=`#define PHONG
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
}`,Vx=`#define STANDARD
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
}`,Gx=`#define STANDARD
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
}`,Hx=`#define TOON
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
}`,Wx=`#define TOON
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
}`,Xx=`uniform float size;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,$x=`uniform vec3 color;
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
}`,Zx=`uniform float rotation;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:y2,alphahash_pars_fragment:v2,alphamap_fragment:_2,alphamap_pars_fragment:b2,alphatest_fragment:M2,alphatest_pars_fragment:S2,aomap_fragment:w2,aomap_pars_fragment:T2,batching_pars_vertex:A2,batching_vertex:E2,begin_vertex:C2,beginnormal_vertex:R2,bsdfs:I2,iridescence_fragment:P2,bumpmap_pars_fragment:L2,clipping_planes_fragment:D2,clipping_planes_pars_fragment:U2,clipping_planes_pars_vertex:N2,clipping_planes_vertex:k2,color_fragment:F2,color_pars_fragment:B2,color_pars_vertex:O2,color_vertex:z2,common:V2,cube_uv_reflection_fragment:G2,defaultnormal_vertex:H2,displacementmap_pars_vertex:W2,displacementmap_vertex:X2,emissivemap_fragment:q2,emissivemap_pars_fragment:Y2,colorspace_fragment:$2,colorspace_pars_fragment:Z2,envmap_fragment:K2,envmap_common_pars_fragment:J2,envmap_pars_fragment:j2,envmap_pars_vertex:Q2,envmap_physical_pars_fragment:ug,envmap_vertex:tg,fog_vertex:eg,fog_pars_vertex:ng,fog_fragment:ig,fog_pars_fragment:rg,gradientmap_pars_fragment:sg,lightmap_pars_fragment:og,lights_lambert_fragment:ag,lights_lambert_pars_fragment:lg,lights_pars_begin:cg,lights_toon_fragment:hg,lights_toon_pars_fragment:fg,lights_phong_fragment:dg,lights_phong_pars_fragment:pg,lights_physical_fragment:mg,lights_physical_pars_fragment:gg,lights_fragment_begin:xg,lights_fragment_maps:yg,lights_fragment_end:vg,logdepthbuf_fragment:_g,logdepthbuf_pars_fragment:bg,logdepthbuf_pars_vertex:Mg,logdepthbuf_vertex:Sg,map_fragment:wg,map_pars_fragment:Tg,map_particle_fragment:Ag,map_particle_pars_fragment:Eg,metalnessmap_fragment:Cg,metalnessmap_pars_fragment:Rg,morphinstance_vertex:Ig,morphcolor_vertex:Pg,morphnormal_vertex:Lg,morphtarget_pars_vertex:Dg,morphtarget_vertex:Ug,normal_fragment_begin:Ng,normal_fragment_maps:kg,normal_pars_fragment:Fg,normal_pars_vertex:Bg,normal_vertex:Og,normalmap_pars_fragment:zg,clearcoat_normal_fragment_begin:Vg,clearcoat_normal_fragment_maps:Gg,clearcoat_pars_fragment:Hg,iridescence_pars_fragment:Wg,opaque_fragment:Xg,packing:qg,premultiplied_alpha_fragment:Yg,project_vertex:$g,dithering_fragment:Zg,dithering_pars_fragment:Kg,roughnessmap_fragment:Jg,roughnessmap_pars_fragment:jg,shadowmap_pars_fragment:Qg,shadowmap_pars_vertex:tx,shadowmap_vertex:ex,shadowmask_pars_fragment:nx,skinbase_vertex:ix,skinning_pars_vertex:rx,skinning_vertex:sx,skinnormal_vertex:ox,specularmap_fragment:ax,specularmap_pars_fragment:lx,tonemapping_fragment:cx,tonemapping_pars_fragment:ux,transmission_fragment:hx,transmission_pars_fragment:fx,uv_pars_fragment:dx,uv_pars_vertex:px,uv_vertex:mx,worldpos_vertex:gx,background_vert:xx,background_frag:yx,backgroundCube_vert:vx,backgroundCube_frag:_x,cube_vert:bx,cube_frag:Mx,depth_vert:Sx,depth_frag:wx,distanceRGBA_vert:Tx,distanceRGBA_frag:Ax,equirect_vert:Ex,equirect_frag:Cx,linedashed_vert:Rx,linedashed_frag:Ix,meshbasic_vert:Px,meshbasic_frag:Lx,meshlambert_vert:Dx,meshlambert_frag:Ux,meshmatcap_vert:Nx,meshmatcap_frag:kx,meshnormal_vert:Fx,meshnormal_frag:Bx,meshphong_vert:Ox,meshphong_frag:zx,meshphysical_vert:Vx,meshphysical_frag:Gx,meshtoon_vert:Hx,meshtoon_frag:Wx,points_vert:Xx,points_frag:qx,shadow_vert:Yx,shadow_frag:$x,sprite_vert:Zx,sprite_frag:Kx},oe={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ce}},envmap:{envMap:{value:null},envMapRotation:{value:new Ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ce},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0},uvTransform:{value:new Ce}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}}},kr={basic:{uniforms:xi([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:xi([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new se(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:xi([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:xi([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:xi([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new se(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:xi([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:xi([oe.points,oe.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:xi([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:xi([oe.common,oe.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:xi([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:xi([oe.sprite,oe.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ce}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:xi([oe.common,oe.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:xi([oe.lights,oe.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};kr.physical={uniforms:xi([kr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ce},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ce},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ce},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ce},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ce},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ce}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var Ou={r:0,b:0,g:0},xo=new On,Jx=new Ae;function jx(n,t,e,i,r,s,o){let a=new se(0),c=s===!0?0:1,l,h,u=null,p=0,f=null;function g(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?e:t).get(x)),x}function y(w){let x=!1,b=g(w);b===null?m(a,c):b&&b.isColor&&(m(b,1),x=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(w,x){let b=g(x);b&&(b.isCubeTexture||b.mapping===pl)?(h===void 0&&(h=new ve(new bn(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:go(kr.backgroundCube.uniforms),vertexShader:kr.backgroundCube.vertexShader,fragmentShader:kr.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),xo.copy(x.backgroundRotation),xo.x*=-1,xo.y*=-1,xo.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(xo.y*=-1,xo.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(xo)),h.material.toneMapped=$e.getTransfer(b.colorSpace)!==sn,(u!==b||p!==b.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=b,p=b.version,f=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ve(new Mn(2,2),new mi({name:"BackgroundMaterial",uniforms:go(kr.background.uniforms),vertexShader:kr.background.vertexShader,fragmentShader:kr.background.fragmentShader,side:Zr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=$e.getTransfer(b.colorSpace)!==sn,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||p!==b.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,p=b.version,f=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,x){w.getRGB(Ou,bf(n)),i.buffers.color.setClear(Ou.r,Ou.g,Ou.b,x,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,x=1){a.set(w),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,m(a,c)},render:y,addToRenderList:d,dispose:S}}function Qx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null),s=r,o=!1;function a(v,E,B,G,z){let $=!1,T=u(G,B,E);s!==T&&(s=T,l(s.object)),$=f(v,G,B,z),$&&g(v,G,B,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,x(v,E,B,G),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return n.createVertexArray()}function l(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function u(v,E,B){let G=B.wireframe===!0,z=i[v.id];z===void 0&&(z={},i[v.id]=z);let $=z[E.id];$===void 0&&($={},z[E.id]=$);let T=$[G];return T===void 0&&(T=p(c()),$[G]=T),T}function p(v){let E=[],B=[],G=[];for(let z=0;z<e;z++)E[z]=0,B[z]=0,G[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:B,attributeDivisors:G,object:v,attributes:{},index:null}}function f(v,E,B,G){let z=s.attributes,$=E.attributes,T=0,N=B.getAttributes();for(let U in N)if(N[U].location>=0){let rt=z[U],Ct=$[U];if(Ct===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&(Ct=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&(Ct=v.instanceColor)),rt===void 0||rt.attribute!==Ct||Ct&&rt.data!==Ct.data)return!0;T++}return s.attributesNum!==T||s.index!==G}function g(v,E,B,G){let z={},$=E.attributes,T=0,N=B.getAttributes();for(let U in N)if(N[U].location>=0){let rt=$[U];rt===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&(rt=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&(rt=v.instanceColor));let Ct={};Ct.attribute=rt,rt&&rt.data&&(Ct.data=rt.data),z[U]=Ct,T++}s.attributes=z,s.attributesNum=T,s.index=G}function y(){let v=s.newAttributes;for(let E=0,B=v.length;E<B;E++)v[E]=0}function d(v){m(v,0)}function m(v,E){let B=s.newAttributes,G=s.enabledAttributes,z=s.attributeDivisors;B[v]=1,G[v]===0&&(n.enableVertexAttribArray(v),G[v]=1),z[v]!==E&&(n.vertexAttribDivisor(v,E),z[v]=E)}function S(){let v=s.newAttributes,E=s.enabledAttributes;for(let B=0,G=E.length;B<G;B++)E[B]!==v[B]&&(n.disableVertexAttribArray(B),E[B]=0)}function w(v,E,B,G,z,$,T){T===!0?n.vertexAttribIPointer(v,E,B,z,$):n.vertexAttribPointer(v,E,B,G,z,$)}function x(v,E,B,G){y();let z=G.attributes,$=B.getAttributes(),T=E.defaultAttributeValues;for(let N in $){let U=$[N];if(U.location>=0){let tt=z[N];if(tt===void 0&&(N==="instanceMatrix"&&v.instanceMatrix&&(tt=v.instanceMatrix),N==="instanceColor"&&v.instanceColor&&(tt=v.instanceColor)),tt!==void 0){let rt=tt.normalized,Ct=tt.itemSize,ft=t.get(tt);if(ft===void 0)continue;let j=ft.buffer,at=ft.type,J=ft.bytesPerElement,ht=at===n.INT||at===n.UNSIGNED_INT||tt.gpuType===ou;if(tt.isInterleavedBufferAttribute){let lt=tt.data,H=lt.stride,dt=tt.offset;if(lt.isInstancedInterleavedBuffer){for(let k=0;k<U.locationSize;k++)m(U.location+k,lt.meshPerAttribute);v.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let k=0;k<U.locationSize;k++)d(U.location+k);n.bindBuffer(n.ARRAY_BUFFER,j);for(let k=0;k<U.locationSize;k++)w(U.location+k,Ct/U.locationSize,at,rt,H*J,(dt+Ct/U.locationSize*k)*J,ht)}else{if(tt.isInstancedBufferAttribute){for(let lt=0;lt<U.locationSize;lt++)m(U.location+lt,tt.meshPerAttribute);v.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let lt=0;lt<U.locationSize;lt++)d(U.location+lt);n.bindBuffer(n.ARRAY_BUFFER,j);for(let lt=0;lt<U.locationSize;lt++)w(U.location+lt,Ct/U.locationSize,at,rt,Ct*J,Ct/U.locationSize*lt*J,ht)}}else if(T!==void 0){let rt=T[N];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv(U.location,rt);break;case 3:n.vertexAttrib3fv(U.location,rt);break;case 4:n.vertexAttrib4fv(U.location,rt);break;default:n.vertexAttrib1fv(U.location,rt)}}}}S()}function b(){I();for(let v in i){let E=i[v];for(let B in E){let G=E[B];for(let z in G)h(G[z].object),delete G[z];delete E[B]}delete i[v]}}function _(v){if(i[v.id]===void 0)return;let E=i[v.id];for(let B in E){let G=E[B];for(let z in G)h(G[z].object),delete G[z];delete E[B]}delete i[v.id]}function R(v){for(let E in i){let B=i[E];if(B[v.id]===void 0)continue;let G=B[v.id];for(let z in G)h(G[z].object),delete G[z];delete B[v.id]}}function I(){M(),o=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:_,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:d,disableUnusedAttributes:S}}function t3(n,t,e){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function c(l,h,u,p){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,p,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*p[y];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function e3(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==Ci&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let I=R===Us&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Mr&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==rr&&!I)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,_=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:b,maxSamples:_}}function n3(n){let t=this,e=null,i=0,r=!1,s=!1,o=new tr,a=new Ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||i!==0||r;return r=p,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let g=u.clippingPlanes,y=u.clipIntersection,d=u.clipShadows,m=n.get(u);if(!r||g===null||g.length===0||s&&!d)s?h(null):l();else{let S=s?0:i,w=S*4,x=m.clippingState||null;c.value=x,x=h(g,p,w,f);for(let b=0;b!==w;++b)x[b]=e[b];m.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,p,f,g){let y=u!==null?u.length:0,d=null;if(y!==0){if(d=c.value,g!==!0||d===null){let m=f+y*4,S=p.matrixWorldInverse;a.getNormalMatrix(S),(d===null||d.length<m)&&(d=new Float32Array(m));for(let w=0,x=f;w!==y;++w,x+=4)o.copy(u[w]).applyMatrix4(S,a),o.normal.toArray(d,x),d[x+3]=o.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,d}}function i3(n){let t=new WeakMap;function e(o,a){return a===iu?o.mapping=fo:a===ru&&(o.mapping=po),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===iu||a===ru)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Cc(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var da=4,jp=[.125,.215,.35,.446,.526,.582],_o=20,Af=new fl,Qp=new se,Ef=null,Cf=0,Rf=0,If=!1,vo=(1+Math.sqrt(5))/2,fa=1/vo,t0=[new X(-vo,fa,0),new X(vo,fa,0),new X(-fa,0,vo),new X(fa,0,vo),new X(0,vo,-fa),new X(0,vo,fa),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],r3=new X,Gu=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=r3}=s;Ef=this._renderer.getRenderTarget(),Cf=this._renderer.getActiveCubeFace(),Rf=this._renderer.getActiveMipmapLevel(),If=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=i0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=n0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ef,Cf,Rf),this._renderer.xr.enabled=If,t.scissorTest=!1,zu(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fo||t.mapping===po?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ef=this._renderer.getRenderTarget(),Cf=this._renderer.getActiveCubeFace(),Rf=this._renderer.getActiveMipmapLevel(),If=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Oi,minFilter:Oi,generateMipmaps:!1,type:Us,format:Ci,colorSpace:Kr,depthBuffer:!1},r=e0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=e0(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=s3(s)),this._blurMaterial=o3(s,t,e)}return r}_compileMaterial(t){let e=new ve(this._lodPlanes[0],t);this._renderer.compile(e,Af)}_sceneToCubeUV(t,e,i,r,s){let c=new Dn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,f=u.toneMapping;u.getClearColor(Qp),u.toneMapping=is,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let y=new Ze({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),d=new ve(new bn,y),m=!1,S=t.background;S?S.isColor&&(y.color.copy(S),t.background=null,m=!0):(y.color.copy(Qp),m=!0);for(let w=0;w<6;w++){let x=w%3;x===0?(c.up.set(0,l[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[w],s.y,s.z)):x===1?(c.up.set(0,0,l[w]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[w],s.z)):(c.up.set(0,l[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[w]));let b=this._cubeSize;zu(r,x*b,w>2?b:0,b,b),u.setRenderTarget(r),m&&u.render(d,c),u.render(t,c)}d.geometry.dispose(),d.material.dispose(),u.toneMapping=f,u.autoClear=p,t.background=S}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===fo||t.mapping===po;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=i0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=n0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ve(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;zu(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Af)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=t0[(r-s-1)%t0.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ve(this._lodPlanes[r],l),p=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*_o-1),y=s/g,d=isFinite(s)?1+Math.floor(h*y):_o;d>_o&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${_o}`);let m=[],S=0;for(let R=0;R<_o;++R){let I=R/y,M=Math.exp(-I*I/2);m.push(M),R===0?S+=M:R<d&&(S+=2*M)}for(let R=0;R<m.length;R++)m[R]=m[R]/S;p.envMap.value=t.texture,p.samples.value=d,p.weights.value=m,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:w}=this;p.dTheta.value=g,p.mipInt.value=w-i;let x=this._sizeLods[r],b=3*x*(r>w-da?r-w+da:0),_=4*(this._cubeSize-x);zu(e,b,_,3*x,2*x),c.setRenderTarget(e),c.render(u,Af)}};function s3(n){let t=[],e=[],i=[],r=n,s=n-da+1+jp.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let c=1/a;o>n-da?c=jp[o-n+da-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,y=3,d=2,m=1,S=new Float32Array(y*g*f),w=new Float32Array(d*g*f),x=new Float32Array(m*g*f);for(let _=0;_<f;_++){let R=_%3*2/3-1,I=_>2?0:-1,M=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];S.set(M,y*g*_),w.set(p,d*g*_);let v=[_,_,_,_,_,_];x.set(v,m*g*_)}let b=new Ge;b.setAttribute("position",new on(S,y)),b.setAttribute("uv",new on(w,d)),b.setAttribute("faceIndex",new on(x,m)),t.push(b),r>da&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function e0(n,t,e){let i=new er(n,t,e);return i.texture.mapping=pl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function zu(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function o3(n,t,e){let i=new Float32Array(_o),r=new X(0,1,0);return new mi({name:"SphericalGaussianBlur",defines:{n:_o,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:zf(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function n0(){return new mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zf(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function i0(){return new mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function zf(){return`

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
	`}function a3(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===iu||c===ru,h=c===fo||c===po;if(l||h){let u=t.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Gu(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&r(f)?(e===null&&(e=new Gu(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function l3(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&oo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function c3(n,t,e,i){let r={},s=new WeakMap;function o(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id];let f=s.get(p);f&&(t.remove(f),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,e.memory.geometries++),p}function c(u){let p=u.attributes;for(let f in p)t.update(p[f],n.ARRAY_BUFFER)}function l(u){let p=[],f=u.index,g=u.attributes.position,y=0;if(f!==null){let S=f.array;y=f.version;for(let w=0,x=S.length;w<x;w+=3){let b=S[w+0],_=S[w+1],R=S[w+2];p.push(b,_,_,R,R,b)}}else if(g!==void 0){let S=g.array;y=g.version;for(let w=0,x=S.length/3-1;w<x;w+=3){let b=w+0,_=w+1,R=w+2;p.push(b,_,_,R,R,b)}}else return;let d=new(_f(p)?Za:ao)(p,1);d.version=y;let m=s.get(u);m&&t.remove(m),s.set(u,d)}function h(u){let p=s.get(u);if(p){let f=u.index;f!==null&&p.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function u3(n,t,e){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function c(p,f){n.drawElements(i,f,s,p*o),e.update(f,i,1)}function l(p,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,p*o,g),e.update(f,i,g))}function h(p,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,p,0,g);let d=0;for(let m=0;m<g;m++)d+=f[m];e.update(d,i,1)}function u(p,f,g,y){if(g===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<p.length;m++)l(p[m]/o,f[m],y[m]);else{d.multiDrawElementsInstancedWEBGL(i,f,0,s,p,0,y,0,g);let m=0;for(let S=0;S<g;S++)m+=f[S]*y[S];e.update(m,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function h3(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function f3(n,t,e){let i=new WeakMap,r=new Xe;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==u){let M=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",M)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),y===!0&&(w=3);let x=a.attributes.position.count*w,b=1;x>t.maxTextureSize&&(b=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let _=new Float32Array(x*b*4*u),R=new $a(_,x,b,u);R.type=rr,R.needsUpdate=!0;let I=w*4;for(let v=0;v<u;v++){let E=d[v],B=m[v],G=S[v],z=x*b*4*v;for(let $=0;$<E.count;$++){let T=$*I;f===!0&&(r.fromBufferAttribute(E,$),_[z+T+0]=r.x,_[z+T+1]=r.y,_[z+T+2]=r.z,_[z+T+3]=0),g===!0&&(r.fromBufferAttribute(B,$),_[z+T+4]=r.x,_[z+T+5]=r.y,_[z+T+6]=r.z,_[z+T+7]=0),y===!0&&(r.fromBufferAttribute(G,$),_[z+T+8]=r.x,_[z+T+9]=r.y,_[z+T+10]=r.z,_[z+T+11]=G.itemSize===4?r.w:1)}}p={count:u,texture:R,size:new me(x,b)},i.set(a,p),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function d3(n,t,e,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==l&&(t.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var M0=new Ti,r0=new nl(1,1),S0=new $a,w0=new Ac,T0=new Ja,s0=[],o0=[],a0=new Float32Array(16),l0=new Float32Array(9),c0=new Float32Array(4);function ma(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=s0[r];if(s===void 0&&(s=new Float32Array(r),s0[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Hn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Wn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Xu(n,t){let e=o0[t];e===void 0&&(e=new Int32Array(t),o0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function p3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function m3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;n.uniform2fv(this.addr,t),Wn(e,t)}}function g3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Hn(e,t))return;n.uniform3fv(this.addr,t),Wn(e,t)}}function x3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;n.uniform4fv(this.addr,t),Wn(e,t)}}function y3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Hn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Wn(e,t)}else{if(Hn(e,i))return;c0.set(i),n.uniformMatrix2fv(this.addr,!1,c0),Wn(e,i)}}function v3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Hn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Wn(e,t)}else{if(Hn(e,i))return;l0.set(i),n.uniformMatrix3fv(this.addr,!1,l0),Wn(e,i)}}function _3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Hn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Wn(e,t)}else{if(Hn(e,i))return;a0.set(i),n.uniformMatrix4fv(this.addr,!1,a0),Wn(e,i)}}function b3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function M3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;n.uniform2iv(this.addr,t),Wn(e,t)}}function S3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Hn(e,t))return;n.uniform3iv(this.addr,t),Wn(e,t)}}function w3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;n.uniform4iv(this.addr,t),Wn(e,t)}}function T3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function A3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;n.uniform2uiv(this.addr,t),Wn(e,t)}}function E3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Hn(e,t))return;n.uniform3uiv(this.addr,t),Wn(e,t)}}function C3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;n.uniform4uiv(this.addr,t),Wn(e,t)}}function R3(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(r0.compareFunction=xf,s=r0):s=M0,e.setTexture2D(t||s,r)}function I3(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||w0,r)}function P3(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||T0,r)}function L3(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||S0,r)}function D3(n){switch(n){case 5126:return p3;case 35664:return m3;case 35665:return g3;case 35666:return x3;case 35674:return y3;case 35675:return v3;case 35676:return _3;case 5124:case 35670:return b3;case 35667:case 35671:return M3;case 35668:case 35672:return S3;case 35669:case 35673:return w3;case 5125:return T3;case 36294:return A3;case 36295:return E3;case 36296:return C3;case 35678:case 36198:case 36298:case 36306:case 35682:return R3;case 35679:case 36299:case 36307:return I3;case 35680:case 36300:case 36308:case 36293:return P3;case 36289:case 36303:case 36311:case 36292:return L3}}function U3(n,t){n.uniform1fv(this.addr,t)}function N3(n,t){let e=ma(t,this.size,2);n.uniform2fv(this.addr,e)}function k3(n,t){let e=ma(t,this.size,3);n.uniform3fv(this.addr,e)}function F3(n,t){let e=ma(t,this.size,4);n.uniform4fv(this.addr,e)}function B3(n,t){let e=ma(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function O3(n,t){let e=ma(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function z3(n,t){let e=ma(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function V3(n,t){n.uniform1iv(this.addr,t)}function G3(n,t){n.uniform2iv(this.addr,t)}function H3(n,t){n.uniform3iv(this.addr,t)}function W3(n,t){n.uniform4iv(this.addr,t)}function X3(n,t){n.uniform1uiv(this.addr,t)}function q3(n,t){n.uniform2uiv(this.addr,t)}function Y3(n,t){n.uniform3uiv(this.addr,t)}function $3(n,t){n.uniform4uiv(this.addr,t)}function Z3(n,t,e){let i=this.cache,r=t.length,s=Xu(e,r);Hn(i,s)||(n.uniform1iv(this.addr,s),Wn(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||M0,s[o])}function K3(n,t,e){let i=this.cache,r=t.length,s=Xu(e,r);Hn(i,s)||(n.uniform1iv(this.addr,s),Wn(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||w0,s[o])}function J3(n,t,e){let i=this.cache,r=t.length,s=Xu(e,r);Hn(i,s)||(n.uniform1iv(this.addr,s),Wn(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||T0,s[o])}function j3(n,t,e){let i=this.cache,r=t.length,s=Xu(e,r);Hn(i,s)||(n.uniform1iv(this.addr,s),Wn(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||S0,s[o])}function Q3(n){switch(n){case 5126:return U3;case 35664:return N3;case 35665:return k3;case 35666:return F3;case 35674:return B3;case 35675:return O3;case 35676:return z3;case 5124:case 35670:return V3;case 35667:case 35671:return G3;case 35668:case 35672:return H3;case 35669:case 35673:return W3;case 5125:return X3;case 36294:return q3;case 36295:return Y3;case 36296:return $3;case 35678:case 36198:case 36298:case 36306:case 35682:return Z3;case 35679:case 36299:case 36307:return K3;case 35680:case 36300:case 36308:case 36293:return J3;case 36289:case 36303:case 36311:case 36292:return j3}}var Lf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=D3(e.type)}},Df=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Q3(e.type)}},Uf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},Pf=/(\w+)(\])?(\[|\.)?/g;function u0(n,t){n.seq.push(t),n.map[t.id]=t}function ty(n,t,e){let i=n.name,r=i.length;for(Pf.lastIndex=0;;){let s=Pf.exec(i),o=Pf.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){u0(e,l===void 0?new Lf(a,n,t):new Df(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Uf(a),u0(e,u)),e=u}}}var pa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);ty(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function h0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var ey=37297,ny=0;function iy(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var f0=new Ce;function ry(n){$e._getMatrix(f0,$e.workingColorSpace,n);let t=`mat3( ${f0.elements.map(e=>e.toFixed(4))} )`;switch($e.getTransfer(n)){case Xa:return[t,"LinearTransferOETF"];case sn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function d0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+iy(n.getShaderSource(t),a)}else return s}function sy(n,t){let e=ry(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function oy(n,t){let e;switch(t){case Rp:e="Linear";break;case Ip:e="Reinhard";break;case Pp:e="Cineon";break;case nu:e="ACESFilmic";break;case Dp:e="AgX";break;case Up:e="Neutral";break;case Lp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vu=new X;function ay(){$e.getLuminanceCoefficients(Vu);let n=Vu.x.toFixed(4),t=Vu.y.toFixed(4),e=Vu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ly(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ml).join(`
`)}function cy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function uy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ml(n){return n!==""}function p0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function m0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nf(n){return n.replace(hy,dy)}var fy=new Map;function dy(n,t){let e=ke[t];if(e===void 0){let i=fy.get(t);if(i!==void 0)e=ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Nf(e)}var py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function g0(n){return n.replace(py,my)}function my(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function x0(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function gy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===of?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===$c?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Nr&&(t="SHADOWMAP_TYPE_VSM"),t}function xy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case fo:case po:t="ENVMAP_TYPE_CUBE";break;case pl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function yy(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case po:t="ENVMAP_MODE_REFRACTION";break}return t}function vy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case dl:t="ENVMAP_BLENDING_MULTIPLY";break;case Ep:t="ENVMAP_BLENDING_MIX";break;case Cp:t="ENVMAP_BLENDING_ADD";break}return t}function _y(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function by(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=gy(e),l=xy(e),h=yy(e),u=vy(e),p=_y(e),f=ly(e),g=cy(s),y=r.createProgram(),d,m,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ml).join(`
`),d.length>0&&(d+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ml).join(`
`),m.length>0&&(m+=`
`)):(d=[x0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ml).join(`
`),m=[x0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==is?"#define TONE_MAPPING":"",e.toneMapping!==is?ke.tonemapping_pars_fragment:"",e.toneMapping!==is?oy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,sy("linearToOutputTexel",e.outputColorSpace),ay(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ml).join(`
`)),o=Nf(o),o=p0(o,e),o=m0(o,e),a=Nf(a),a=p0(a,e),a=m0(a,e),o=g0(o),a=g0(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,d=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,m=["#define varying in",e.glslVersion===yf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=S+d+o,x=S+m+a,b=h0(r,r.VERTEX_SHADER,w),_=h0(r,r.FRAGMENT_SHADER,x);r.attachShader(y,b),r.attachShader(y,_),e.index0AttributeName!==void 0?r.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function R(E){if(n.debug.checkShaderErrors){let B=r.getProgramInfoLog(y)||"",G=r.getShaderInfoLog(b)||"",z=r.getShaderInfoLog(_)||"",$=B.trim(),T=G.trim(),N=z.trim(),U=!0,tt=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,b,_);else{let rt=d0(r,b,"vertex"),Ct=d0(r,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+$+`
`+rt+`
`+Ct)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(T===""||N==="")&&(tt=!1);tt&&(E.diagnostics={runnable:U,programLog:$,vertexShader:{log:T,prefix:d},fragmentShader:{log:N,prefix:m}})}r.deleteShader(b),r.deleteShader(_),I=new pa(r,y),M=uy(r,y)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(y,ey)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ny++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=b,this.fragmentShader=_,this}var My=0,kf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ff(t),e.set(t,i)),i}},Ff=class{constructor(t){this.id=My++,this.code=t,this.usedTimes=0}};function Sy(n,t,e,i,r,s,o){let a=new ra,c=new kf,l=new Set,h=[],u=r.logarithmicDepthBuffer,p=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return l.add(M),M===0?"uv":`uv${M}`}function d(M,v,E,B,G){let z=B.fog,$=G.geometry,T=M.isMeshStandardMaterial?B.environment:null,N=(M.isMeshStandardMaterial?e:t).get(M.envMap||T),U=N&&N.mapping===pl?N.image.height:null,tt=g[M.type];M.precision!==null&&(f=r.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let rt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ct=rt!==void 0?rt.length:0,ft=0;$.morphAttributes.position!==void 0&&(ft=1),$.morphAttributes.normal!==void 0&&(ft=2),$.morphAttributes.color!==void 0&&(ft=3);let j,at,J,ht;if(tt){let ge=kr[tt];j=ge.vertexShader,at=ge.fragmentShader}else j=M.vertexShader,at=M.fragmentShader,c.update(M),J=c.getVertexShaderID(M),ht=c.getFragmentShaderID(M);let lt=n.getRenderTarget(),H=n.state.buffers.depth.getReversed(),dt=G.isInstancedMesh===!0,k=G.isBatchedMesh===!0,Kt=!!M.map,Nt=!!M.matcap,q=!!N,wt=!!M.aoMap,yt=!!M.lightMap,Tt=!!M.bumpMap,ot=!!M.normalMap,At=!!M.displacementMap,pt=!!M.emissiveMap,Jt=!!M.metalnessMap,le=!!M.roughnessMap,Me=M.anisotropy>0,V=M.clearcoat>0,L=M.dispersion>0,et=M.iridescence>0,Rt=M.sheen>0,Pt=M.transmission>0,Y=Me&&!!M.anisotropyMap,Yt=V&&!!M.clearcoatMap,Ut=V&&!!M.clearcoatNormalMap,$t=V&&!!M.clearcoatRoughnessMap,Ht=et&&!!M.iridescenceMap,kt=et&&!!M.iridescenceThicknessMap,jt=Rt&&!!M.sheenColorMap,fe=Rt&&!!M.sheenRoughnessMap,ie=!!M.specularMap,zt=!!M.specularColorMap,st=!!M.specularIntensityMap,O=Pt&&!!M.transmissionMap,bt=Pt&&!!M.thicknessMap,Et=!!M.gradientMap,Ot=!!M.alphaMap,Lt=M.alphaTest>0,gt=!!M.alphaHash,Qt=!!M.extensions,Vt=is;M.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Vt=n.toneMapping);let ue={shaderID:tt,shaderType:M.type,shaderName:M.name,vertexShader:j,fragmentShader:at,defines:M.defines,customVertexShaderID:J,customFragmentShaderID:ht,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:k,batchingColor:k&&G._colorsTexture!==null,instancing:dt,instancingColor:dt&&G.instanceColor!==null,instancingMorph:dt&&G.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:lt===null?n.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Kr,alphaToCoverage:!!M.alphaToCoverage,map:Kt,matcap:Nt,envMap:q,envMapMode:q&&N.mapping,envMapCubeUVHeight:U,aoMap:wt,lightMap:yt,bumpMap:Tt,normalMap:ot,displacementMap:p&&At,emissiveMap:pt,normalMapObjectSpace:ot&&M.normalMapType===Op,normalMapTangentSpace:ot&&M.normalMapType===bl,metalnessMap:Jt,roughnessMap:le,anisotropy:Me,anisotropyMap:Y,clearcoat:V,clearcoatMap:Yt,clearcoatNormalMap:Ut,clearcoatRoughnessMap:$t,dispersion:L,iridescence:et,iridescenceMap:Ht,iridescenceThicknessMap:kt,sheen:Rt,sheenColorMap:jt,sheenRoughnessMap:fe,specularMap:ie,specularColorMap:zt,specularIntensityMap:st,transmission:Pt,transmissionMap:O,thicknessMap:bt,gradientMap:Et,opaque:M.transparent===!1&&M.blending===io&&M.alphaToCoverage===!1,alphaMap:Ot,alphaTest:Lt,alphaHash:gt,combine:M.combine,mapUv:Kt&&y(M.map.channel),aoMapUv:wt&&y(M.aoMap.channel),lightMapUv:yt&&y(M.lightMap.channel),bumpMapUv:Tt&&y(M.bumpMap.channel),normalMapUv:ot&&y(M.normalMap.channel),displacementMapUv:At&&y(M.displacementMap.channel),emissiveMapUv:pt&&y(M.emissiveMap.channel),metalnessMapUv:Jt&&y(M.metalnessMap.channel),roughnessMapUv:le&&y(M.roughnessMap.channel),anisotropyMapUv:Y&&y(M.anisotropyMap.channel),clearcoatMapUv:Yt&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$t&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ht&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:fe&&y(M.sheenRoughnessMap.channel),specularMapUv:ie&&y(M.specularMap.channel),specularColorMapUv:zt&&y(M.specularColorMap.channel),specularIntensityMapUv:st&&y(M.specularIntensityMap.channel),transmissionMapUv:O&&y(M.transmissionMap.channel),thicknessMapUv:bt&&y(M.thicknessMap.channel),alphaMapUv:Ot&&y(M.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(ot||Me),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!$.attributes.uv&&(Kt||Ot),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:H,skinning:G.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:ft,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Kt&&M.map.isVideoTexture===!0&&$e.getTransfer(M.map.colorSpace)===sn,decodeVideoTextureEmissive:pt&&M.emissiveMap.isVideoTexture===!0&&$e.getTransfer(M.emissiveMap.colorSpace)===sn,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===An,flipSided:M.side===Gn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Qt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&M.extensions.multiDraw===!0||k)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function m(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let E in M.defines)v.push(E),v.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(S(v,M),w(v,M),v.push(n.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function S(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function w(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){let v=g[M.type],E;if(v){let B=kr[v];E=Kp.clone(B.uniforms)}else E=M.uniforms;return E}function b(M,v){let E;for(let B=0,G=h.length;B<G;B++){let z=h[B];if(z.cacheKey===v){E=z,++E.usedTimes;break}}return E===void 0&&(E=new by(n,v,M,s),h.push(E)),E}function _(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function R(M){c.remove(M)}function I(){c.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:x,acquireProgram:b,releaseProgram:_,releaseShaderCache:R,programs:h,dispose:I}}function wy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function Ty(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function y0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function v0(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(u,p,f,g,y,d){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:p,material:f,groupOrder:g,renderOrder:u.renderOrder,z:y,group:d},n[t]=m):(m.id=u.id,m.object=u,m.geometry=p,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=y,m.group=d),t++,m}function a(u,p,f,g,y,d){let m=o(u,p,f,g,y,d);f.transmission>0?i.push(m):f.transparent===!0?r.push(m):e.push(m)}function c(u,p,f,g,y,d){let m=o(u,p,f,g,y,d);f.transmission>0?i.unshift(m):f.transparent===!0?r.unshift(m):e.unshift(m)}function l(u,p){e.length>1&&e.sort(u||Ty),i.length>1&&i.sort(p||y0),r.length>1&&r.sort(p||y0)}function h(){for(let u=t,p=n.length;u<p;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function Ay(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new v0,n.set(i,[o])):r>=s.length?(o=new v0,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ey(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new se};break;case"SpotLight":e={position:new X,direction:new X,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new X,halfWidth:new X,halfHeight:new X};break}return n[t.id]=e,e}}}function Cy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ry=0;function Iy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Py(n){let t=new Ey,e=Cy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new X);let r=new X,s=new Ae,o=new Ae;function a(l){let h=0,u=0,p=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,g=0,y=0,d=0,m=0,S=0,w=0,x=0,b=0,_=0,R=0;l.sort(Iy);for(let M=0,v=l.length;M<v;M++){let E=l[M],B=E.color,G=E.intensity,z=E.distance,$=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=B.r*G,u+=B.g*G,p+=B.b*G;else if(E.isLightProbe){for(let T=0;T<9;T++)i.probe[T].addScaledVector(E.sh.coefficients[T],G);R++}else if(E.isDirectionalLight){let T=t.get(E);if(T.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let N=E.shadow,U=e.get(E);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize=N.mapSize,i.directionalShadow[f]=U,i.directionalShadowMap[f]=$,i.directionalShadowMatrix[f]=E.shadow.matrix,S++}i.directional[f]=T,f++}else if(E.isSpotLight){let T=t.get(E);T.position.setFromMatrixPosition(E.matrixWorld),T.color.copy(B).multiplyScalar(G),T.distance=z,T.coneCos=Math.cos(E.angle),T.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),T.decay=E.decay,i.spot[y]=T;let N=E.shadow;if(E.map&&(i.spotLightMap[b]=E.map,b++,N.updateMatrices(E),E.castShadow&&_++),i.spotLightMatrix[y]=N.matrix,E.castShadow){let U=e.get(E);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize=N.mapSize,i.spotShadow[y]=U,i.spotShadowMap[y]=$,x++}y++}else if(E.isRectAreaLight){let T=t.get(E);T.color.copy(B).multiplyScalar(G),T.halfWidth.set(E.width*.5,0,0),T.halfHeight.set(0,E.height*.5,0),i.rectArea[d]=T,d++}else if(E.isPointLight){let T=t.get(E);if(T.color.copy(E.color).multiplyScalar(E.intensity),T.distance=E.distance,T.decay=E.decay,E.castShadow){let N=E.shadow,U=e.get(E);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize=N.mapSize,U.shadowCameraNear=N.camera.near,U.shadowCameraFar=N.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=$,i.pointShadowMatrix[g]=E.shadow.matrix,w++}i.point[g]=T,g++}else if(E.isHemisphereLight){let T=t.get(E);T.skyColor.copy(E.color).multiplyScalar(G),T.groundColor.copy(E.groundColor).multiplyScalar(G),i.hemi[m]=T,m++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;let I=i.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==d||I.hemiLength!==m||I.numDirectionalShadows!==S||I.numPointShadows!==w||I.numSpotShadows!==x||I.numSpotMaps!==b||I.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=y,i.rectArea.length=d,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=x+b-_,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=R,I.directionalLength=f,I.pointLength=g,I.spotLength=y,I.rectAreaLength=d,I.hemiLength=m,I.numDirectionalShadows=S,I.numPointShadows=w,I.numSpotShadows=x,I.numSpotMaps=b,I.numLightProbes=R,i.version=Ry++)}function c(l,h){let u=0,p=0,f=0,g=0,y=0,d=h.matrixWorldInverse;for(let m=0,S=l.length;m<S;m++){let w=l[m];if(w.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(d),u++}else if(w.isSpotLight){let x=i.spot[f];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(d),x.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(d),f++}else if(w.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(d),o.identity(),s.copy(w.matrixWorld),s.premultiply(d),o.extractRotation(s),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let x=i.point[p];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(d),p++}else if(w.isHemisphereLight){let x=i.hemi[y];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(d),y++}}}return{setup:a,setupView:c,state:i}}function _0(n){let t=new Py(n),e=[],i=[];function r(h){l.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Ly(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new _0(n),t.set(r,[a])):s>=o.length?(a=new _0(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uy=`uniform sampler2D shadow_pass;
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
}`;function Ny(n,t,e){let i=new aa,r=new me,s=new me,o=new Xe,a=new kc({depthPacking:Bp}),c=new Fc,l={},h=e.maxTextureSize,u={[Zr]:Gn,[Gn]:Zr,[An]:An},p=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:Dy,fragmentShader:Uy}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ge;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ve(g,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=of;let m=this.type;this.render=function(_,R,I){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||_.length===0)return;let M=n.getRenderTarget(),v=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),B=n.state;B.setBlending(es),B.buffers.depth.getReversed()?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let G=m!==Nr&&this.type===Nr,z=m===Nr&&this.type!==Nr;for(let $=0,T=_.length;$<T;$++){let N=_[$],U=N.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let tt=U.getFrameExtents();if(r.multiply(tt),s.copy(U.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/tt.x),r.x=s.x*tt.x,U.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/tt.y),r.y=s.y*tt.y,U.mapSize.y=s.y)),U.map===null||G===!0||z===!0){let Ct=this.type!==Nr?{minFilter:Ni,magFilter:Ni}:{};U.map!==null&&U.map.dispose(),U.map=new er(r.x,r.y,Ct),U.map.texture.name=N.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let rt=U.getViewportCount();for(let Ct=0;Ct<rt;Ct++){let ft=U.getViewport(Ct);o.set(s.x*ft.x,s.y*ft.y,s.x*ft.z,s.y*ft.w),B.viewport(o),U.updateMatrices(N,Ct),i=U.getFrustum(),x(R,I,U.camera,N,this.type)}U.isPointLightShadow!==!0&&this.type===Nr&&S(U,I),U.needsUpdate=!1}m=this.type,d.needsUpdate=!1,n.setRenderTarget(M,v,E)};function S(_,R){let I=t.update(y);p.defines.VSM_SAMPLES!==_.blurSamples&&(p.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new er(r.x,r.y)),p.uniforms.shadow_pass.value=_.map.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(R,null,I,p,y,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(R,null,I,f,y,null)}function w(_,R,I,M){let v=null,E=I.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(E!==void 0)v=E;else if(v=I.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let B=v.uuid,G=R.uuid,z=l[B];z===void 0&&(z={},l[B]=z);let $=z[G];$===void 0&&($=v.clone(),z[G]=$,R.addEventListener("dispose",b)),v=$}if(v.visible=R.visible,v.wireframe=R.wireframe,M===Nr?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:u[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let B=n.properties.get(v);B.light=I}return v}function x(_,R,I,M,v){if(_.visible===!1)return;if(_.layers.test(R.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&v===Nr)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,_.matrixWorld);let G=t.update(_),z=_.material;if(Array.isArray(z)){let $=G.groups;for(let T=0,N=$.length;T<N;T++){let U=$[T],tt=z[U.materialIndex];if(tt&&tt.visible){let rt=w(_,tt,M,v);_.onBeforeShadow(n,_,R,I,G,rt,U),n.renderBufferDirect(I,null,G,rt,_,U),_.onAfterShadow(n,_,R,I,G,rt,U)}}}else if(z.visible){let $=w(_,z,M,v);_.onBeforeShadow(n,_,R,I,G,$,null),n.renderBufferDirect(I,null,G,$,_,null),_.onAfterShadow(n,_,R,I,G,$,null)}}let B=_.children;for(let G=0,z=B.length;G<z;G++)x(B[G],R,I,M,v)}function b(_){_.target.removeEventListener("dispose",b);for(let I in l){let M=l[I],v=_.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var ky={[Zc]:Kc,[Jc]:tu,[jc]:eu,[ro]:Qc,[Kc]:Zc,[tu]:Jc,[eu]:jc,[Qc]:ro};function Fy(n,t){function e(){let O=!1,bt=new Xe,Et=null,Ot=new Xe(0,0,0,0);return{setMask:function(Lt){Et!==Lt&&!O&&(n.colorMask(Lt,Lt,Lt,Lt),Et=Lt)},setLocked:function(Lt){O=Lt},setClear:function(Lt,gt,Qt,Vt,ue){ue===!0&&(Lt*=Vt,gt*=Vt,Qt*=Vt),bt.set(Lt,gt,Qt,Vt),Ot.equals(bt)===!1&&(n.clearColor(Lt,gt,Qt,Vt),Ot.copy(bt))},reset:function(){O=!1,Et=null,Ot.set(-1,0,0,0)}}}function i(){let O=!1,bt=!1,Et=null,Ot=null,Lt=null;return{setReversed:function(gt){if(bt!==gt){let Qt=t.get("EXT_clip_control");gt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),bt=gt;let Vt=Lt;Lt=null,this.setClear(Vt)}},getReversed:function(){return bt},setTest:function(gt){gt?lt(n.DEPTH_TEST):H(n.DEPTH_TEST)},setMask:function(gt){Et!==gt&&!O&&(n.depthMask(gt),Et=gt)},setFunc:function(gt){if(bt&&(gt=ky[gt]),Ot!==gt){switch(gt){case Zc:n.depthFunc(n.NEVER);break;case Kc:n.depthFunc(n.ALWAYS);break;case Jc:n.depthFunc(n.LESS);break;case ro:n.depthFunc(n.LEQUAL);break;case jc:n.depthFunc(n.EQUAL);break;case Qc:n.depthFunc(n.GEQUAL);break;case tu:n.depthFunc(n.GREATER);break;case eu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ot=gt}},setLocked:function(gt){O=gt},setClear:function(gt){Lt!==gt&&(bt&&(gt=1-gt),n.clearDepth(gt),Lt=gt)},reset:function(){O=!1,Et=null,Ot=null,Lt=null,bt=!1}}}function r(){let O=!1,bt=null,Et=null,Ot=null,Lt=null,gt=null,Qt=null,Vt=null,ue=null;return{setTest:function(ge){O||(ge?lt(n.STENCIL_TEST):H(n.STENCIL_TEST))},setMask:function(ge){bt!==ge&&!O&&(n.stencilMask(ge),bt=ge)},setFunc:function(ge,Le,Qe){(Et!==ge||Ot!==Le||Lt!==Qe)&&(n.stencilFunc(ge,Le,Qe),Et=ge,Ot=Le,Lt=Qe)},setOp:function(ge,Le,Qe){(gt!==ge||Qt!==Le||Vt!==Qe)&&(n.stencilOp(ge,Le,Qe),gt=ge,Qt=Le,Vt=Qe)},setLocked:function(ge){O=ge},setClear:function(ge){ue!==ge&&(n.clearStencil(ge),ue=ge)},reset:function(){O=!1,bt=null,Et=null,Ot=null,Lt=null,gt=null,Qt=null,Vt=null,ue=null}}}let s=new e,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},u={},p=new WeakMap,f=[],g=null,y=!1,d=null,m=null,S=null,w=null,x=null,b=null,_=null,R=new se(0,0,0),I=0,M=!1,v=null,E=null,B=null,G=null,z=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,N=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(U)[1]),T=N>=1):U.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),T=N>=2);let tt=null,rt={},Ct=n.getParameter(n.SCISSOR_BOX),ft=n.getParameter(n.VIEWPORT),j=new Xe().fromArray(Ct),at=new Xe().fromArray(ft);function J(O,bt,Et,Ot){let Lt=new Uint8Array(4),gt=n.createTexture();n.bindTexture(O,gt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qt=0;Qt<Et;Qt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(bt,0,n.RGBA,1,1,Ot,0,n.RGBA,n.UNSIGNED_BYTE,Lt):n.texImage2D(bt+Qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Lt);return gt}let ht={};ht[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),ht[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ht[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(n.DEPTH_TEST),o.setFunc(ro),Tt(!1),ot(sf),lt(n.CULL_FACE),wt(es);function lt(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function H(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function dt(O,bt){return u[O]!==bt?(n.bindFramebuffer(O,bt),u[O]=bt,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=bt),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=bt),!0):!1}function k(O,bt){let Et=f,Ot=!1;if(O){Et=p.get(bt),Et===void 0&&(Et=[],p.set(bt,Et));let Lt=O.textures;if(Et.length!==Lt.length||Et[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,Qt=Lt.length;gt<Qt;gt++)Et[gt]=n.COLOR_ATTACHMENT0+gt;Et.length=Lt.length,Ot=!0}}else Et[0]!==n.BACK&&(Et[0]=n.BACK,Ot=!0);Ot&&n.drawBuffers(Et)}function Kt(O){return g!==O?(n.useProgram(O),g=O,!0):!1}let Nt={[As]:n.FUNC_ADD,[up]:n.FUNC_SUBTRACT,[hp]:n.FUNC_REVERSE_SUBTRACT};Nt[fp]=n.MIN,Nt[dp]=n.MAX;let q={[pp]:n.ZERO,[mp]:n.ONE,[gp]:n.SRC_COLOR,[vc]:n.SRC_ALPHA,[Mp]:n.SRC_ALPHA_SATURATE,[_p]:n.DST_COLOR,[yp]:n.DST_ALPHA,[xp]:n.ONE_MINUS_SRC_COLOR,[_c]:n.ONE_MINUS_SRC_ALPHA,[bp]:n.ONE_MINUS_DST_COLOR,[vp]:n.ONE_MINUS_DST_ALPHA,[Sp]:n.CONSTANT_COLOR,[wp]:n.ONE_MINUS_CONSTANT_COLOR,[Tp]:n.CONSTANT_ALPHA,[Ap]:n.ONE_MINUS_CONSTANT_ALPHA};function wt(O,bt,Et,Ot,Lt,gt,Qt,Vt,ue,ge){if(O===es){y===!0&&(H(n.BLEND),y=!1);return}if(y===!1&&(lt(n.BLEND),y=!0),O!==cp){if(O!==d||ge!==M){if((m!==As||x!==As)&&(n.blendEquation(n.FUNC_ADD),m=As,x=As),ge)switch(O){case io:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ns:n.blendFunc(n.ONE,n.ONE);break;case af:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case io:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case af:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}S=null,w=null,b=null,_=null,R.set(0,0,0),I=0,d=O,M=ge}return}Lt=Lt||bt,gt=gt||Et,Qt=Qt||Ot,(bt!==m||Lt!==x)&&(n.blendEquationSeparate(Nt[bt],Nt[Lt]),m=bt,x=Lt),(Et!==S||Ot!==w||gt!==b||Qt!==_)&&(n.blendFuncSeparate(q[Et],q[Ot],q[gt],q[Qt]),S=Et,w=Ot,b=gt,_=Qt),(Vt.equals(R)===!1||ue!==I)&&(n.blendColor(Vt.r,Vt.g,Vt.b,ue),R.copy(Vt),I=ue),d=O,M=!1}function yt(O,bt){O.side===An?H(n.CULL_FACE):lt(n.CULL_FACE);let Et=O.side===Gn;bt&&(Et=!Et),Tt(Et),O.blending===io&&O.transparent===!1?wt(es):wt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let Ot=O.stencilWrite;a.setTest(Ot),Ot&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),pt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?lt(n.SAMPLE_ALPHA_TO_COVERAGE):H(n.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(O){v!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),v=O)}function ot(O){O!==ap?(lt(n.CULL_FACE),O!==E&&(O===sf?n.cullFace(n.BACK):O===lp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):H(n.CULL_FACE),E=O}function At(O){O!==B&&(T&&n.lineWidth(O),B=O)}function pt(O,bt,Et){O?(lt(n.POLYGON_OFFSET_FILL),(G!==bt||z!==Et)&&(n.polygonOffset(bt,Et),G=bt,z=Et)):H(n.POLYGON_OFFSET_FILL)}function Jt(O){O?lt(n.SCISSOR_TEST):H(n.SCISSOR_TEST)}function le(O){O===void 0&&(O=n.TEXTURE0+$-1),tt!==O&&(n.activeTexture(O),tt=O)}function Me(O,bt,Et){Et===void 0&&(tt===null?Et=n.TEXTURE0+$-1:Et=tt);let Ot=rt[Et];Ot===void 0&&(Ot={type:void 0,texture:void 0},rt[Et]=Ot),(Ot.type!==O||Ot.texture!==bt)&&(tt!==Et&&(n.activeTexture(Et),tt=Et),n.bindTexture(O,bt||ht[O]),Ot.type=O,Ot.texture=bt)}function V(){let O=rt[tt];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function L(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Yt(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ut(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $t(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ht(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function kt(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function jt(O){j.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),j.copy(O))}function fe(O){at.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),at.copy(O))}function ie(O,bt){let Et=l.get(bt);Et===void 0&&(Et=new WeakMap,l.set(bt,Et));let Ot=Et.get(O);Ot===void 0&&(Ot=n.getUniformBlockIndex(bt,O.name),Et.set(O,Ot))}function zt(O,bt){let Ot=l.get(bt).get(O);c.get(bt)!==Ot&&(n.uniformBlockBinding(bt,Ot,O.__bindingPointIndex),c.set(bt,Ot))}function st(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},tt=null,rt={},u={},p=new WeakMap,f=[],g=null,y=!1,d=null,m=null,S=null,w=null,x=null,b=null,_=null,R=new se(0,0,0),I=0,M=!1,v=null,E=null,B=null,G=null,z=null,j.set(0,0,n.canvas.width,n.canvas.height),at.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:lt,disable:H,bindFramebuffer:dt,drawBuffers:k,useProgram:Kt,setBlending:wt,setMaterial:yt,setFlipSided:Tt,setCullFace:ot,setLineWidth:At,setPolygonOffset:pt,setScissorTest:Jt,activeTexture:le,bindTexture:Me,unbindTexture:V,compressedTexImage2D:L,compressedTexImage3D:et,texImage2D:Ht,texImage3D:kt,updateUBOMapping:ie,uniformBlockBinding:zt,texStorage2D:Ut,texStorage3D:$t,texSubImage2D:Rt,texSubImage3D:Pt,compressedTexSubImage2D:Y,compressedTexSubImage3D:Yt,scissor:jt,viewport:fe,reset:st}}function By(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new me,h=new WeakMap,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(V,L){return f?new OffscreenCanvas(V,L):Ya("canvas")}function y(V,L,et){let Rt=1,Pt=Me(V);if((Pt.width>et||Pt.height>et)&&(Rt=et/Math.max(Pt.width,Pt.height)),Rt<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let Y=Math.floor(Rt*Pt.width),Yt=Math.floor(Rt*Pt.height);u===void 0&&(u=g(Y,Yt));let Ut=L?g(Y,Yt):u;return Ut.width=Y,Ut.height=Yt,Ut.getContext("2d").drawImage(V,0,0,Y,Yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Pt.width+"x"+Pt.height+") to ("+Y+"x"+Yt+")."),Ut}else return"data"in V&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Pt.width+"x"+Pt.height+")."),V;return V}function d(V){return V.generateMipmaps}function m(V){n.generateMipmap(V)}function S(V){return V.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?n.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(V,L,et,Rt,Pt=!1){if(V!==null){if(n[V]!==void 0)return n[V];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let Y=L;if(L===n.RED&&(et===n.FLOAT&&(Y=n.R32F),et===n.HALF_FLOAT&&(Y=n.R16F),et===n.UNSIGNED_BYTE&&(Y=n.R8)),L===n.RED_INTEGER&&(et===n.UNSIGNED_BYTE&&(Y=n.R8UI),et===n.UNSIGNED_SHORT&&(Y=n.R16UI),et===n.UNSIGNED_INT&&(Y=n.R32UI),et===n.BYTE&&(Y=n.R8I),et===n.SHORT&&(Y=n.R16I),et===n.INT&&(Y=n.R32I)),L===n.RG&&(et===n.FLOAT&&(Y=n.RG32F),et===n.HALF_FLOAT&&(Y=n.RG16F),et===n.UNSIGNED_BYTE&&(Y=n.RG8)),L===n.RG_INTEGER&&(et===n.UNSIGNED_BYTE&&(Y=n.RG8UI),et===n.UNSIGNED_SHORT&&(Y=n.RG16UI),et===n.UNSIGNED_INT&&(Y=n.RG32UI),et===n.BYTE&&(Y=n.RG8I),et===n.SHORT&&(Y=n.RG16I),et===n.INT&&(Y=n.RG32I)),L===n.RGB_INTEGER&&(et===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),et===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),et===n.UNSIGNED_INT&&(Y=n.RGB32UI),et===n.BYTE&&(Y=n.RGB8I),et===n.SHORT&&(Y=n.RGB16I),et===n.INT&&(Y=n.RGB32I)),L===n.RGBA_INTEGER&&(et===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),et===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),et===n.UNSIGNED_INT&&(Y=n.RGBA32UI),et===n.BYTE&&(Y=n.RGBA8I),et===n.SHORT&&(Y=n.RGBA16I),et===n.INT&&(Y=n.RGBA32I)),L===n.RGB&&et===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),L===n.RGBA){let Yt=Pt?Xa:$e.getTransfer(Rt);et===n.FLOAT&&(Y=n.RGBA32F),et===n.HALF_FLOAT&&(Y=n.RGBA16F),et===n.UNSIGNED_BYTE&&(Y=Yt===sn?n.SRGB8_ALPHA8:n.RGBA8),et===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),et===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(V,L){let et;return V?L===null||L===Ds||L===ca?et=n.DEPTH24_STENCIL8:L===rr?et=n.DEPTH32F_STENCIL8:L===la&&(et=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Ds||L===ca?et=n.DEPTH_COMPONENT24:L===rr?et=n.DEPTH_COMPONENT32F:L===la&&(et=n.DEPTH_COMPONENT16),et}function b(V,L){return d(V)===!0||V.isFramebufferTexture&&V.minFilter!==Ni&&V.minFilter!==Oi?Math.log2(Math.max(L.width,L.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?L.mipmaps.length:1}function _(V){let L=V.target;L.removeEventListener("dispose",_),I(L),L.isVideoTexture&&h.delete(L)}function R(V){let L=V.target;L.removeEventListener("dispose",R),v(L)}function I(V){let L=i.get(V);if(L.__webglInit===void 0)return;let et=V.source,Rt=p.get(et);if(Rt){let Pt=Rt[L.__cacheKey];Pt.usedTimes--,Pt.usedTimes===0&&M(V),Object.keys(Rt).length===0&&p.delete(et)}i.remove(V)}function M(V){let L=i.get(V);n.deleteTexture(L.__webglTexture);let et=V.source,Rt=p.get(et);delete Rt[L.__cacheKey],o.memory.textures--}function v(V){let L=i.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),i.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let Rt=0;Rt<6;Rt++){if(Array.isArray(L.__webglFramebuffer[Rt]))for(let Pt=0;Pt<L.__webglFramebuffer[Rt].length;Pt++)n.deleteFramebuffer(L.__webglFramebuffer[Rt][Pt]);else n.deleteFramebuffer(L.__webglFramebuffer[Rt]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[Rt])}else{if(Array.isArray(L.__webglFramebuffer))for(let Rt=0;Rt<L.__webglFramebuffer.length;Rt++)n.deleteFramebuffer(L.__webglFramebuffer[Rt]);else n.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let Rt=0;Rt<L.__webglColorRenderbuffer.length;Rt++)L.__webglColorRenderbuffer[Rt]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[Rt]);L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let et=V.textures;for(let Rt=0,Pt=et.length;Rt<Pt;Rt++){let Y=i.get(et[Rt]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(et[Rt])}i.remove(V)}let E=0;function B(){E=0}function G(){let V=E;return V>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+V+" texture units while this GPU supports only "+r.maxTextures),E+=1,V}function z(V){let L=[];return L.push(V.wrapS),L.push(V.wrapT),L.push(V.wrapR||0),L.push(V.magFilter),L.push(V.minFilter),L.push(V.anisotropy),L.push(V.internalFormat),L.push(V.format),L.push(V.type),L.push(V.generateMipmaps),L.push(V.premultiplyAlpha),L.push(V.flipY),L.push(V.unpackAlignment),L.push(V.colorSpace),L.join()}function $(V,L){let et=i.get(V);if(V.isVideoTexture&&Jt(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&et.__version!==V.version){let Rt=V.image;if(Rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ht(et,V,L);return}}else V.isExternalTexture&&(et.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,et.__webglTexture,n.TEXTURE0+L)}function T(V,L){let et=i.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&et.__version!==V.version){ht(et,V,L);return}e.bindTexture(n.TEXTURE_2D_ARRAY,et.__webglTexture,n.TEXTURE0+L)}function N(V,L){let et=i.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&et.__version!==V.version){ht(et,V,L);return}e.bindTexture(n.TEXTURE_3D,et.__webglTexture,n.TEXTURE0+L)}function U(V,L){let et=i.get(V);if(V.version>0&&et.__version!==V.version){lt(et,V,L);return}e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture,n.TEXTURE0+L)}let tt={[bc]:n.REPEAT,[Ts]:n.CLAMP_TO_EDGE,[Mc]:n.MIRRORED_REPEAT},rt={[Ni]:n.NEAREST,[kp]:n.NEAREST_MIPMAP_NEAREST,[ml]:n.NEAREST_MIPMAP_LINEAR,[Oi]:n.LINEAR,[su]:n.LINEAR_MIPMAP_NEAREST,[Ls]:n.LINEAR_MIPMAP_LINEAR},Ct={[zp]:n.NEVER,[qp]:n.ALWAYS,[Vp]:n.LESS,[xf]:n.LEQUAL,[Gp]:n.EQUAL,[Xp]:n.GEQUAL,[Hp]:n.GREATER,[Wp]:n.NOTEQUAL};function ft(V,L){if(L.type===rr&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===Oi||L.magFilter===su||L.magFilter===ml||L.magFilter===Ls||L.minFilter===Oi||L.minFilter===su||L.minFilter===ml||L.minFilter===Ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(V,n.TEXTURE_WRAP_S,tt[L.wrapS]),n.texParameteri(V,n.TEXTURE_WRAP_T,tt[L.wrapT]),(V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY)&&n.texParameteri(V,n.TEXTURE_WRAP_R,tt[L.wrapR]),n.texParameteri(V,n.TEXTURE_MAG_FILTER,rt[L.magFilter]),n.texParameteri(V,n.TEXTURE_MIN_FILTER,rt[L.minFilter]),L.compareFunction&&(n.texParameteri(V,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(V,n.TEXTURE_COMPARE_FUNC,Ct[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Ni||L.minFilter!==ml&&L.minFilter!==Ls||L.type===rr&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||i.get(L).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(V,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,r.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy}}}function j(V,L){let et=!1;V.__webglInit===void 0&&(V.__webglInit=!0,L.addEventListener("dispose",_));let Rt=L.source,Pt=p.get(Rt);Pt===void 0&&(Pt={},p.set(Rt,Pt));let Y=z(L);if(Y!==V.__cacheKey){Pt[Y]===void 0&&(Pt[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,et=!0),Pt[Y].usedTimes++;let Yt=Pt[V.__cacheKey];Yt!==void 0&&(Pt[V.__cacheKey].usedTimes--,Yt.usedTimes===0&&M(L)),V.__cacheKey=Y,V.__webglTexture=Pt[Y].texture}return et}function at(V,L,et){return Math.floor(Math.floor(V/et)/L)}function J(V,L,et,Rt){let Y=V.updateRanges;if(Y.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,L.width,L.height,et,Rt,L.data);else{Y.sort((kt,jt)=>kt.start-jt.start);let Yt=0;for(let kt=1;kt<Y.length;kt++){let jt=Y[Yt],fe=Y[kt],ie=jt.start+jt.count,zt=at(fe.start,L.width,4),st=at(jt.start,L.width,4);fe.start<=ie+1&&zt===st&&at(fe.start+fe.count-1,L.width,4)===zt?jt.count=Math.max(jt.count,fe.start+fe.count-jt.start):(++Yt,Y[Yt]=fe)}Y.length=Yt+1;let Ut=n.getParameter(n.UNPACK_ROW_LENGTH),$t=n.getParameter(n.UNPACK_SKIP_PIXELS),Ht=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,L.width);for(let kt=0,jt=Y.length;kt<jt;kt++){let fe=Y[kt],ie=Math.floor(fe.start/4),zt=Math.ceil(fe.count/4),st=ie%L.width,O=Math.floor(ie/L.width),bt=zt,Et=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,st),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),e.texSubImage2D(n.TEXTURE_2D,0,st,O,bt,Et,et,Rt,L.data)}V.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ut),n.pixelStorei(n.UNPACK_SKIP_PIXELS,$t),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ht)}}function ht(V,L,et){let Rt=n.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(Rt=n.TEXTURE_2D_ARRAY),L.isData3DTexture&&(Rt=n.TEXTURE_3D);let Pt=j(V,L),Y=L.source;e.bindTexture(Rt,V.__webglTexture,n.TEXTURE0+et);let Yt=i.get(Y);if(Y.version!==Yt.__version||Pt===!0){e.activeTexture(n.TEXTURE0+et);let Ut=$e.getPrimaries($e.workingColorSpace),$t=L.colorSpace===rs?null:$e.getPrimaries(L.colorSpace),Ht=L.colorSpace===rs||Ut===$t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let kt=y(L.image,!1,r.maxTextureSize);kt=le(L,kt);let jt=s.convert(L.format,L.colorSpace),fe=s.convert(L.type),ie=w(L.internalFormat,jt,fe,L.colorSpace,L.isVideoTexture);ft(Rt,L);let zt,st=L.mipmaps,O=L.isVideoTexture!==!0,bt=Yt.__version===void 0||Pt===!0,Et=Y.dataReady,Ot=b(L,kt);if(L.isDepthTexture)ie=x(L.format===ua,L.type),bt&&(O?e.texStorage2D(n.TEXTURE_2D,1,ie,kt.width,kt.height):e.texImage2D(n.TEXTURE_2D,0,ie,kt.width,kt.height,0,jt,fe,null));else if(L.isDataTexture)if(st.length>0){O&&bt&&e.texStorage2D(n.TEXTURE_2D,Ot,ie,st[0].width,st[0].height);for(let Lt=0,gt=st.length;Lt<gt;Lt++)zt=st[Lt],O?Et&&e.texSubImage2D(n.TEXTURE_2D,Lt,0,0,zt.width,zt.height,jt,fe,zt.data):e.texImage2D(n.TEXTURE_2D,Lt,ie,zt.width,zt.height,0,jt,fe,zt.data);L.generateMipmaps=!1}else O?(bt&&e.texStorage2D(n.TEXTURE_2D,Ot,ie,kt.width,kt.height),Et&&J(L,kt,jt,fe)):e.texImage2D(n.TEXTURE_2D,0,ie,kt.width,kt.height,0,jt,fe,kt.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){O&&bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,ie,st[0].width,st[0].height,kt.depth);for(let Lt=0,gt=st.length;Lt<gt;Lt++)if(zt=st[Lt],L.format!==Ci)if(jt!==null)if(O){if(Et)if(L.layerUpdates.size>0){let Qt=Tf(zt.width,zt.height,L.format,L.type);for(let Vt of L.layerUpdates){let ue=zt.data.subarray(Vt*Qt/zt.data.BYTES_PER_ELEMENT,(Vt+1)*Qt/zt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Lt,0,0,Vt,zt.width,zt.height,1,jt,ue)}L.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Lt,0,0,0,zt.width,zt.height,kt.depth,jt,zt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Lt,ie,zt.width,zt.height,kt.depth,0,zt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?Et&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Lt,0,0,0,zt.width,zt.height,kt.depth,jt,fe,zt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Lt,ie,zt.width,zt.height,kt.depth,0,jt,fe,zt.data)}else{O&&bt&&e.texStorage2D(n.TEXTURE_2D,Ot,ie,st[0].width,st[0].height);for(let Lt=0,gt=st.length;Lt<gt;Lt++)zt=st[Lt],L.format!==Ci?jt!==null?O?Et&&e.compressedTexSubImage2D(n.TEXTURE_2D,Lt,0,0,zt.width,zt.height,jt,zt.data):e.compressedTexImage2D(n.TEXTURE_2D,Lt,ie,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?Et&&e.texSubImage2D(n.TEXTURE_2D,Lt,0,0,zt.width,zt.height,jt,fe,zt.data):e.texImage2D(n.TEXTURE_2D,Lt,ie,zt.width,zt.height,0,jt,fe,zt.data)}else if(L.isDataArrayTexture)if(O){if(bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,ie,kt.width,kt.height,kt.depth),Et)if(L.layerUpdates.size>0){let Lt=Tf(kt.width,kt.height,L.format,L.type);for(let gt of L.layerUpdates){let Qt=kt.data.subarray(gt*Lt/kt.data.BYTES_PER_ELEMENT,(gt+1)*Lt/kt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,gt,kt.width,kt.height,1,jt,fe,Qt)}L.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,kt.width,kt.height,kt.depth,jt,fe,kt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ie,kt.width,kt.height,kt.depth,0,jt,fe,kt.data);else if(L.isData3DTexture)O?(bt&&e.texStorage3D(n.TEXTURE_3D,Ot,ie,kt.width,kt.height,kt.depth),Et&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,kt.width,kt.height,kt.depth,jt,fe,kt.data)):e.texImage3D(n.TEXTURE_3D,0,ie,kt.width,kt.height,kt.depth,0,jt,fe,kt.data);else if(L.isFramebufferTexture){if(bt)if(O)e.texStorage2D(n.TEXTURE_2D,Ot,ie,kt.width,kt.height);else{let Lt=kt.width,gt=kt.height;for(let Qt=0;Qt<Ot;Qt++)e.texImage2D(n.TEXTURE_2D,Qt,ie,Lt,gt,0,jt,fe,null),Lt>>=1,gt>>=1}}else if(st.length>0){if(O&&bt){let Lt=Me(st[0]);e.texStorage2D(n.TEXTURE_2D,Ot,ie,Lt.width,Lt.height)}for(let Lt=0,gt=st.length;Lt<gt;Lt++)zt=st[Lt],O?Et&&e.texSubImage2D(n.TEXTURE_2D,Lt,0,0,jt,fe,zt):e.texImage2D(n.TEXTURE_2D,Lt,ie,jt,fe,zt);L.generateMipmaps=!1}else if(O){if(bt){let Lt=Me(kt);e.texStorage2D(n.TEXTURE_2D,Ot,ie,Lt.width,Lt.height)}Et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,jt,fe,kt)}else e.texImage2D(n.TEXTURE_2D,0,ie,jt,fe,kt);d(L)&&m(Rt),Yt.__version=Y.version,L.onUpdate&&L.onUpdate(L)}V.__version=L.version}function lt(V,L,et){if(L.image.length!==6)return;let Rt=j(V,L),Pt=L.source;e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+et);let Y=i.get(Pt);if(Pt.version!==Y.__version||Rt===!0){e.activeTexture(n.TEXTURE0+et);let Yt=$e.getPrimaries($e.workingColorSpace),Ut=L.colorSpace===rs?null:$e.getPrimaries(L.colorSpace),$t=L.colorSpace===rs||Yt===Ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let Ht=L.isCompressedTexture||L.image[0].isCompressedTexture,kt=L.image[0]&&L.image[0].isDataTexture,jt=[];for(let gt=0;gt<6;gt++)!Ht&&!kt?jt[gt]=y(L.image[gt],!0,r.maxCubemapSize):jt[gt]=kt?L.image[gt].image:L.image[gt],jt[gt]=le(L,jt[gt]);let fe=jt[0],ie=s.convert(L.format,L.colorSpace),zt=s.convert(L.type),st=w(L.internalFormat,ie,zt,L.colorSpace),O=L.isVideoTexture!==!0,bt=Y.__version===void 0||Rt===!0,Et=Pt.dataReady,Ot=b(L,fe);ft(n.TEXTURE_CUBE_MAP,L);let Lt;if(Ht){O&&bt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ot,st,fe.width,fe.height);for(let gt=0;gt<6;gt++){Lt=jt[gt].mipmaps;for(let Qt=0;Qt<Lt.length;Qt++){let Vt=Lt[Qt];L.format!==Ci?ie!==null?O?Et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Qt,0,0,Vt.width,Vt.height,ie,Vt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Qt,st,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Qt,0,0,Vt.width,Vt.height,ie,zt,Vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Qt,st,Vt.width,Vt.height,0,ie,zt,Vt.data)}}}else{if(Lt=L.mipmaps,O&&bt){Lt.length>0&&Ot++;let gt=Me(jt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ot,st,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(kt){O?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,jt[gt].width,jt[gt].height,ie,zt,jt[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,st,jt[gt].width,jt[gt].height,0,ie,zt,jt[gt].data);for(let Qt=0;Qt<Lt.length;Qt++){let ue=Lt[Qt].image[gt].image;O?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Qt+1,0,0,ue.width,ue.height,ie,zt,ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Qt+1,st,ue.width,ue.height,0,ie,zt,ue.data)}}else{O?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ie,zt,jt[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,st,ie,zt,jt[gt]);for(let Qt=0;Qt<Lt.length;Qt++){let Vt=Lt[Qt];O?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Qt+1,0,0,ie,zt,Vt.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Qt+1,st,ie,zt,Vt.image[gt])}}}d(L)&&m(n.TEXTURE_CUBE_MAP),Y.__version=Pt.version,L.onUpdate&&L.onUpdate(L)}V.__version=L.version}function H(V,L,et,Rt,Pt,Y){let Yt=s.convert(et.format,et.colorSpace),Ut=s.convert(et.type),$t=w(et.internalFormat,Yt,Ut,et.colorSpace),Ht=i.get(L),kt=i.get(et);if(kt.__renderTarget=L,!Ht.__hasExternalTextures){let jt=Math.max(1,L.width>>Y),fe=Math.max(1,L.height>>Y);Pt===n.TEXTURE_3D||Pt===n.TEXTURE_2D_ARRAY?e.texImage3D(Pt,Y,$t,jt,fe,L.depth,0,Yt,Ut,null):e.texImage2D(Pt,Y,$t,jt,fe,0,Yt,Ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,V),pt(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Rt,Pt,kt.__webglTexture,0,At(L)):(Pt===n.TEXTURE_2D||Pt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Pt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Rt,Pt,kt.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(V,L,et){if(n.bindRenderbuffer(n.RENDERBUFFER,V),L.depthBuffer){let Rt=L.depthTexture,Pt=Rt&&Rt.isDepthTexture?Rt.type:null,Y=x(L.stencilBuffer,Pt),Yt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=At(L);pt(L)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut,Y,L.width,L.height):et?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,Y,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,Y,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Yt,n.RENDERBUFFER,V)}else{let Rt=L.textures;for(let Pt=0;Pt<Rt.length;Pt++){let Y=Rt[Pt],Yt=s.convert(Y.format,Y.colorSpace),Ut=s.convert(Y.type),$t=w(Y.internalFormat,Yt,Ut,Y.colorSpace),Ht=At(L);et&&pt(L)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,$t,L.width,L.height):pt(L)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ht,$t,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,$t,L.width,L.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function k(V,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,V),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Rt=i.get(L.depthTexture);Rt.__renderTarget=L,(!Rt.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),$(L.depthTexture,0);let Pt=Rt.__webglTexture,Y=At(L);if(L.depthTexture.format===na)pt(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Pt,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Pt,0);else if(L.depthTexture.format===ua)pt(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Pt,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Pt,0);else throw new Error("Unknown depthTexture format")}function Kt(V){let L=i.get(V),et=V.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==V.depthTexture){let Rt=V.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),Rt){let Pt=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,Rt.removeEventListener("dispose",Pt)};Rt.addEventListener("dispose",Pt),L.__depthDisposeCallback=Pt}L.__boundDepthTexture=Rt}if(V.depthTexture&&!L.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");let Rt=V.texture.mipmaps;Rt&&Rt.length>0?k(L.__webglFramebuffer[0],V):k(L.__webglFramebuffer,V)}else if(et){L.__webglDepthbuffer=[];for(let Rt=0;Rt<6;Rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[Rt]),L.__webglDepthbuffer[Rt]===void 0)L.__webglDepthbuffer[Rt]=n.createRenderbuffer(),dt(L.__webglDepthbuffer[Rt],V,!1);else{let Pt=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=L.__webglDepthbuffer[Rt];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,Y)}}else{let Rt=V.texture.mipmaps;if(Rt&&Rt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=n.createRenderbuffer(),dt(L.__webglDepthbuffer,V,!1);else{let Pt=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=L.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,Y)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(V,L,et){let Rt=i.get(V);L!==void 0&&H(Rt.__webglFramebuffer,V,V.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),et!==void 0&&Kt(V)}function q(V){let L=V.texture,et=i.get(V),Rt=i.get(L);V.addEventListener("dispose",R);let Pt=V.textures,Y=V.isWebGLCubeRenderTarget===!0,Yt=Pt.length>1;if(Yt||(Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture()),Rt.__version=L.version,o.memory.textures++),Y){et.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(L.mipmaps&&L.mipmaps.length>0){et.__webglFramebuffer[Ut]=[];for(let $t=0;$t<L.mipmaps.length;$t++)et.__webglFramebuffer[Ut][$t]=n.createFramebuffer()}else et.__webglFramebuffer[Ut]=n.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){et.__webglFramebuffer=[];for(let Ut=0;Ut<L.mipmaps.length;Ut++)et.__webglFramebuffer[Ut]=n.createFramebuffer()}else et.__webglFramebuffer=n.createFramebuffer();if(Yt)for(let Ut=0,$t=Pt.length;Ut<$t;Ut++){let Ht=i.get(Pt[Ut]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=n.createTexture(),o.memory.textures++)}if(V.samples>0&&pt(V)===!1){et.__webglMultisampledFramebuffer=n.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let Ut=0;Ut<Pt.length;Ut++){let $t=Pt[Ut];et.__webglColorRenderbuffer[Ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,et.__webglColorRenderbuffer[Ut]);let Ht=s.convert($t.format,$t.colorSpace),kt=s.convert($t.type),jt=w($t.internalFormat,Ht,kt,$t.colorSpace,V.isXRRenderTarget===!0),fe=At(V);n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,jt,V.width,V.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,et.__webglColorRenderbuffer[Ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),V.depthBuffer&&(et.__webglDepthRenderbuffer=n.createRenderbuffer(),dt(et.__webglDepthRenderbuffer,V,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,Rt.__webglTexture),ft(n.TEXTURE_CUBE_MAP,L);for(let Ut=0;Ut<6;Ut++)if(L.mipmaps&&L.mipmaps.length>0)for(let $t=0;$t<L.mipmaps.length;$t++)H(et.__webglFramebuffer[Ut][$t],V,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,$t);else H(et.__webglFramebuffer[Ut],V,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);d(L)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Yt){for(let Ut=0,$t=Pt.length;Ut<$t;Ut++){let Ht=Pt[Ut],kt=i.get(Ht),jt=n.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(jt=V.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(jt,kt.__webglTexture),ft(jt,Ht),H(et.__webglFramebuffer,V,Ht,n.COLOR_ATTACHMENT0+Ut,jt,0),d(Ht)&&m(jt)}e.unbindTexture()}else{let Ut=n.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Ut=V.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ut,Rt.__webglTexture),ft(Ut,L),L.mipmaps&&L.mipmaps.length>0)for(let $t=0;$t<L.mipmaps.length;$t++)H(et.__webglFramebuffer[$t],V,L,n.COLOR_ATTACHMENT0,Ut,$t);else H(et.__webglFramebuffer,V,L,n.COLOR_ATTACHMENT0,Ut,0);d(L)&&m(Ut),e.unbindTexture()}V.depthBuffer&&Kt(V)}function wt(V){let L=V.textures;for(let et=0,Rt=L.length;et<Rt;et++){let Pt=L[et];if(d(Pt)){let Y=S(V),Yt=i.get(Pt).__webglTexture;e.bindTexture(Y,Yt),m(Y),e.unbindTexture()}}}let yt=[],Tt=[];function ot(V){if(V.samples>0){if(pt(V)===!1){let L=V.textures,et=V.width,Rt=V.height,Pt=n.COLOR_BUFFER_BIT,Y=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Yt=i.get(V),Ut=L.length>1;if(Ut)for(let Ht=0;Ht<L.length;Ht++)e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer);let $t=V.texture.mipmaps;$t&&$t.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Ht=0;Ht<L.length;Ht++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(Pt|=n.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(Pt|=n.STENCIL_BUFFER_BIT)),Ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Yt.__webglColorRenderbuffer[Ht]);let kt=i.get(L[Ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,kt,0)}n.blitFramebuffer(0,0,et,Rt,0,0,et,Rt,Pt,n.NEAREST),c===!0&&(yt.length=0,Tt.length=0,yt.push(n.COLOR_ATTACHMENT0+Ht),V.depthBuffer&&V.resolveDepthBuffer===!1&&(yt.push(Y),Tt.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Tt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,yt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ut)for(let Ht=0;Ht<L.length;Ht++){e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.RENDERBUFFER,Yt.__webglColorRenderbuffer[Ht]);let kt=i.get(L[Ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.TEXTURE_2D,kt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.resolveDepthBuffer===!1&&c){let L=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[L])}}}function At(V){return Math.min(r.maxSamples,V.samples)}function pt(V){let L=i.get(V);return V.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Jt(V){let L=o.render.frame;h.get(V)!==L&&(h.set(V,L),V.update())}function le(V,L){let et=V.colorSpace,Rt=V.format,Pt=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||et!==Kr&&et!==rs&&($e.getTransfer(et)===sn?(Rt!==Ci||Pt!==Mr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),L}function Me(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(l.width=V.naturalWidth||V.width,l.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(l.width=V.displayWidth,l.height=V.displayHeight):(l.width=V.width,l.height=V.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=B,this.setTexture2D=$,this.setTexture2DArray=T,this.setTexture3D=N,this.setTextureCube=U,this.rebindTextures=Nt,this.setupRenderTarget=q,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=H,this.useMultisampledRTT=pt}function Oy(n,t){function e(i,r=rs){let s,o=$e.getTransfer(r);if(i===Mr)return n.UNSIGNED_BYTE;if(i===au)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ff)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===uf)return n.BYTE;if(i===hf)return n.SHORT;if(i===la)return n.UNSIGNED_SHORT;if(i===ou)return n.INT;if(i===Ds)return n.UNSIGNED_INT;if(i===rr)return n.FLOAT;if(i===Us)return n.HALF_FLOAT;if(i===df)return n.ALPHA;if(i===pf)return n.RGB;if(i===Ci)return n.RGBA;if(i===na)return n.DEPTH_COMPONENT;if(i===ua)return n.DEPTH_STENCIL;if(i===cu)return n.RED;if(i===uu)return n.RED_INTEGER;if(i===mf)return n.RG;if(i===hu)return n.RG_INTEGER;if(i===fu)return n.RGBA_INTEGER;if(i===gl||i===xl||i===yl||i===vl)if(o===sn)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===gl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===gl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===du||i===pu||i===mu||i===gu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===du)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xu||i===yu||i===vu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===xu||i===yu)return o===sn?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===vu)return o===sn?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===_u||i===bu||i===Mu||i===Su||i===wu||i===Tu||i===Au||i===Eu||i===Cu||i===Ru||i===Iu||i===Pu||i===Lu||i===Du)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===_u)return o===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bu)return o===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Mu)return o===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Su)return o===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wu)return o===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Tu)return o===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Au)return o===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Eu)return o===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cu)return o===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ru)return o===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Iu)return o===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pu)return o===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lu)return o===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Du)return o===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_l||i===Uu||i===Nu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===_l)return o===sn?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gf||i===ku||i===Fu||i===Bu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===_l)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ku)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ca?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Hu=class extends Ti{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}},zy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vy=`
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

}`,Bf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Hu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new mi({vertexShader:zy,fragmentShader:Vy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new Mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Of=class extends Jr{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,p=null,f=null,g=null,y=new Bf,d={},m=e.getContextAttributes(),S=null,w=null,x=[],b=[],_=new me,R=null,I=new Dn;I.viewport=new Xe;let M=new Dn;M.viewport=new Xe;let v=[I,M],E=new Yc,B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ht=x[J];return ht===void 0&&(ht=new sa,x[J]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(J){let ht=x[J];return ht===void 0&&(ht=new sa,x[J]=ht),ht.getGripSpace()},this.getHand=function(J){let ht=x[J];return ht===void 0&&(ht=new sa,x[J]=ht),ht.getHandSpace()};function z(J){let ht=b.indexOf(J.inputSource);if(ht===-1)return;let lt=x[ht];lt!==void 0&&(lt.update(J.inputSource,J.frame,l||o),lt.dispatchEvent({type:J.type,data:J.inputSource}))}function $(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",T);for(let J=0;J<x.length;J++){let ht=b[J];ht!==null&&(b[J]=null,x[J].disconnect(ht))}B=null,G=null,y.reset();for(let J in d)delete d[J];t.setRenderTarget(S),f=null,p=null,u=null,r=null,w=null,at.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(_.width,_.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(S=t.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",$),r.addEventListener("inputsourceschange",T),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(_),typeof XRWebGLBinding<"u"&&(u=new XRWebGLBinding(r,e)),u!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,H=null,dt=null;m.depth&&(dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=m.stencil?ua:na,H=m.stencil?ca:Ds);let k={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:s};p=u.createProjectionLayer(k),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),w=new er(p.textureWidth,p.textureHeight,{format:Ci,type:Mr,depthTexture:new nl(p.textureWidth,p.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let lt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,lt),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new er(f.framebufferWidth,f.framebufferHeight,{format:Ci,type:Mr,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),at.setContext(r),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function T(J){for(let ht=0;ht<J.removed.length;ht++){let lt=J.removed[ht],H=b.indexOf(lt);H>=0&&(b[H]=null,x[H].disconnect(lt))}for(let ht=0;ht<J.added.length;ht++){let lt=J.added[ht],H=b.indexOf(lt);if(H===-1){for(let k=0;k<x.length;k++)if(k>=b.length){b.push(lt),H=k;break}else if(b[k]===null){b[k]=lt,H=k;break}if(H===-1)break}let dt=x[H];dt&&dt.connect(lt)}}let N=new X,U=new X;function tt(J,ht,lt){N.setFromMatrixPosition(ht.matrixWorld),U.setFromMatrixPosition(lt.matrixWorld);let H=N.distanceTo(U),dt=ht.projectionMatrix.elements,k=lt.projectionMatrix.elements,Kt=dt[14]/(dt[10]-1),Nt=dt[14]/(dt[10]+1),q=(dt[9]+1)/dt[5],wt=(dt[9]-1)/dt[5],yt=(dt[8]-1)/dt[0],Tt=(k[8]+1)/k[0],ot=Kt*yt,At=Kt*Tt,pt=H/(-yt+Tt),Jt=pt*-yt;if(ht.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Jt),J.translateZ(pt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),dt[10]===-1)J.projectionMatrix.copy(ht.projectionMatrix),J.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let le=Kt+pt,Me=Nt+pt,V=ot-Jt,L=At+(H-Jt),et=q*Nt/Me*le,Rt=wt*Nt/Me*le;J.projectionMatrix.makePerspective(V,L,et,Rt,le,Me),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function rt(J,ht){ht===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ht.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let ht=J.near,lt=J.far;y.texture!==null&&(y.depthNear>0&&(ht=y.depthNear),y.depthFar>0&&(lt=y.depthFar)),E.near=M.near=I.near=ht,E.far=M.far=I.far=lt,(B!==E.near||G!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),B=E.near,G=E.far),E.layers.mask=J.layers.mask|6,I.layers.mask=E.layers.mask&3,M.layers.mask=E.layers.mask&5;let H=J.parent,dt=E.cameras;rt(E,H);for(let k=0;k<dt.length;k++)rt(dt[k],H);dt.length===2?tt(E,I,M):E.projectionMatrix.copy(I.projectionMatrix),Ct(J,E,H)};function Ct(J,ht,lt){lt===null?J.matrix.copy(ht.matrixWorld):(J.matrix.copy(lt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ht.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ht.projectionMatrix),J.projectionMatrixInverse.copy(ht.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=so*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(J){c=J,p!==null&&(p.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(E)},this.getCameraTexture=function(J){return d[J]};let ft=null;function j(J,ht){if(h=ht.getViewerPose(l||o),g=ht,h!==null){let lt=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let H=!1;lt.length!==E.cameras.length&&(E.cameras.length=0,H=!0);for(let Nt=0;Nt<lt.length;Nt++){let q=lt[Nt],wt=null;if(f!==null)wt=f.getViewport(q);else{let Tt=u.getViewSubImage(p,q);wt=Tt.viewport,Nt===0&&(t.setRenderTargetTextures(w,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(w))}let yt=v[Nt];yt===void 0&&(yt=new Dn,yt.layers.enable(Nt),yt.viewport=new Xe,v[Nt]=yt),yt.matrix.fromArray(q.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(q.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(wt.x,wt.y,wt.width,wt.height),Nt===0&&(E.matrix.copy(yt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),H===!0&&E.cameras.push(yt)}let dt=r.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){let Nt=u.getDepthInformation(lt[0]);Nt&&Nt.isValid&&Nt.texture&&y.init(Nt,r.renderState)}if(dt&&dt.includes("camera-access")&&(t.state.unbindTexture(),u))for(let Nt=0;Nt<lt.length;Nt++){let q=lt[Nt].camera;if(q){let wt=d[q];wt||(wt=new Hu,d[q]=wt);let yt=u.getCameraImage(q);wt.sourceTexture=yt}}}for(let lt=0;lt<x.length;lt++){let H=b[lt],dt=x[lt];H!==null&&dt!==void 0&&dt.update(H,ht,l||o)}ft&&ft(J,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),g=null}let at=new b0;at.setAnimationLoop(j),this.setAnimationLoop=function(J){ft=J},this.dispose=function(){}}},yo=new On,Gy=new Ae;function Hy(n,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function i(d,m){m.color.getRGB(d.fogColor.value,bf(n)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function r(d,m,S,w,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(d,m):m.isMeshToonMaterial?(s(d,m),u(d,m)):m.isMeshPhongMaterial?(s(d,m),h(d,m)):m.isMeshStandardMaterial?(s(d,m),p(d,m),m.isMeshPhysicalMaterial&&f(d,m,x)):m.isMeshMatcapMaterial?(s(d,m),g(d,m)):m.isMeshDepthMaterial?s(d,m):m.isMeshDistanceMaterial?(s(d,m),y(d,m)):m.isMeshNormalMaterial?s(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?c(d,m,S,w):m.isSpriteMaterial?l(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Gn&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Gn&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let S=t.get(m),w=S.envMap,x=S.envMapRotation;w&&(d.envMap.value=w,yo.copy(x),yo.x*=-1,yo.y*=-1,yo.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(yo.y*=-1,yo.z*=-1),d.envMapRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(yo)),d.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function c(d,m,S,w){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*S,d.scale.value=w*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function l(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function u(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function p(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function f(d,m,S){d.ior.value=m.ior,m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Gn&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=S.texture,d.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function y(d,m){let S=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(S.matrixWorld),d.nearDistance.value=S.shadow.camera.near,d.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Wy(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,w){let x=w.program;i.uniformBlockBinding(S,x)}function l(S,w){let x=r[S.id];x===void 0&&(g(S),x=h(S),r[S.id]=x,S.addEventListener("dispose",d));let b=w.program;i.updateUBOMapping(S,b);let _=t.render.frame;s[S.id]!==_&&(p(S),s[S.id]=_)}function h(S){let w=u();S.__bindingPointIndex=w;let x=n.createBuffer(),b=S.__size,_=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,b,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,x),x}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){let w=r[S.id],x=S.uniforms,b=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let _=0,R=x.length;_<R;_++){let I=Array.isArray(x[_])?x[_]:[x[_]];for(let M=0,v=I.length;M<v;M++){let E=I[M];if(f(E,_,M,b)===!0){let B=E.__offset,G=Array.isArray(E.value)?E.value:[E.value],z=0;for(let $=0;$<G.length;$++){let T=G[$],N=y(T);typeof T=="number"||typeof T=="boolean"?(E.__data[0]=T,n.bufferSubData(n.UNIFORM_BUFFER,B+z,E.__data)):T.isMatrix3?(E.__data[0]=T.elements[0],E.__data[1]=T.elements[1],E.__data[2]=T.elements[2],E.__data[3]=0,E.__data[4]=T.elements[3],E.__data[5]=T.elements[4],E.__data[6]=T.elements[5],E.__data[7]=0,E.__data[8]=T.elements[6],E.__data[9]=T.elements[7],E.__data[10]=T.elements[8],E.__data[11]=0):(T.toArray(E.__data,z),z+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(S,w,x,b){let _=S.value,R=w+"_"+x;if(b[R]===void 0)return typeof _=="number"||typeof _=="boolean"?b[R]=_:b[R]=_.clone(),!0;{let I=b[R];if(typeof _=="number"||typeof _=="boolean"){if(I!==_)return b[R]=_,!0}else if(I.equals(_)===!1)return I.copy(_),!0}return!1}function g(S){let w=S.uniforms,x=0,b=16;for(let R=0,I=w.length;R<I;R++){let M=Array.isArray(w[R])?w[R]:[w[R]];for(let v=0,E=M.length;v<E;v++){let B=M[v],G=Array.isArray(B.value)?B.value:[B.value];for(let z=0,$=G.length;z<$;z++){let T=G[z],N=y(T),U=x%b,tt=U%N.boundary,rt=U+tt;x+=tt,rt!==0&&b-rt<N.storage&&(x+=b-rt),B.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=N.storage}}}let _=x%b;return _>0&&(x+=b-_),S.__size=x,S.__cache={},this}function y(S){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=48,w.storage=48):S.isMatrix4?(w.boundary=64,w.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),w}function d(S){let w=S.target;w.removeEventListener("dispose",d);let x=o.indexOf(w.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function m(){for(let S in r)n.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:c,update:l,dispose:m}}var Wu=class{constructor(t={}){let{canvas:e=Yp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),y=new Int32Array(4),d=null,m=null,S=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=is,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,b=!1;this._outputColorSpace=yn;let _=0,R=0,I=null,M=-1,v=null,E=new Xe,B=new Xe,G=null,z=new se(0),$=0,T=e.width,N=e.height,U=1,tt=null,rt=null,Ct=new Xe(0,0,T,N),ft=new Xe(0,0,T,N),j=!1,at=new aa,J=!1,ht=!1,lt=new Ae,H=new X,dt=new Xe,k={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function Nt(){return I===null?U:1}let q=i;function wt(P,Q){return e.getContext(P,Q)}try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"179"}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),q===null){let Q="webgl2";if(q=wt(Q,P),q===null)throw wt(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let yt,Tt,ot,At,pt,Jt,le,Me,V,L,et,Rt,Pt,Y,Yt,Ut,$t,Ht,kt,jt,fe,ie,zt,st;function O(){yt=new l3(q),yt.init(),ie=new Oy(q,yt),Tt=new e3(q,yt,t,ie),ot=new Fy(q,yt),Tt.reversedDepthBuffer&&p&&ot.buffers.depth.setReversed(!0),At=new h3(q),pt=new wy,Jt=new By(q,yt,ot,pt,Tt,ie,At),le=new i3(x),Me=new a3(x),V=new x2(q),zt=new Qx(q,V),L=new c3(q,V,At,zt),et=new d3(q,L,V,At),kt=new f3(q,Tt,Jt),Ut=new n3(pt),Rt=new Sy(x,le,Me,yt,Tt,zt,Ut),Pt=new Hy(x,pt),Y=new Ay,Yt=new Ly(yt),Ht=new jx(x,le,Me,ot,et,f,c),$t=new Ny(x,et,Tt),st=new Wy(q,At,Tt,ot),jt=new t3(q,yt,At),fe=new u3(q,yt,At),At.programs=Rt.programs,x.capabilities=Tt,x.extensions=yt,x.properties=pt,x.renderLists=Y,x.shadowMap=$t,x.state=ot,x.info=At}O();let bt=new Of(x,q);this.xr=bt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let P=yt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=yt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(P){P!==void 0&&(U=P,this.setSize(T,N,!1))},this.getSize=function(P){return P.set(T,N)},this.setSize=function(P,Q,nt=!0){if(bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=P,N=Q,e.width=Math.floor(P*U),e.height=Math.floor(Q*U),nt===!0&&(e.style.width=P+"px",e.style.height=Q+"px"),this.setViewport(0,0,P,Q)},this.getDrawingBufferSize=function(P){return P.set(T*U,N*U).floor()},this.setDrawingBufferSize=function(P,Q,nt){T=P,N=Q,U=nt,e.width=Math.floor(P*nt),e.height=Math.floor(Q*nt),this.setViewport(0,0,P,Q)},this.getCurrentViewport=function(P){return P.copy(E)},this.getViewport=function(P){return P.copy(Ct)},this.setViewport=function(P,Q,nt,it){P.isVector4?Ct.set(P.x,P.y,P.z,P.w):Ct.set(P,Q,nt,it),ot.viewport(E.copy(Ct).multiplyScalar(U).round())},this.getScissor=function(P){return P.copy(ft)},this.setScissor=function(P,Q,nt,it){P.isVector4?ft.set(P.x,P.y,P.z,P.w):ft.set(P,Q,nt,it),ot.scissor(B.copy(ft).multiplyScalar(U).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(P){ot.setScissorTest(j=P)},this.setOpaqueSort=function(P){tt=P},this.setTransparentSort=function(P){rt=P},this.getClearColor=function(P){return P.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(P=!0,Q=!0,nt=!0){let it=0;if(P){let D=!1;if(I!==null){let ct=I.texture.format;D=ct===fu||ct===hu||ct===uu}if(D){let ct=I.texture.type,vt=ct===Mr||ct===Ds||ct===la||ct===ca||ct===au||ct===lu,K=Ht.getClearColor(),xt=Ht.getClearAlpha(),W=K.r,mt=K.g,St=K.b;vt?(g[0]=W,g[1]=mt,g[2]=St,g[3]=xt,q.clearBufferuiv(q.COLOR,0,g)):(y[0]=W,y[1]=mt,y[2]=St,y[3]=xt,q.clearBufferiv(q.COLOR,0,y))}else it|=q.COLOR_BUFFER_BIT}Q&&(it|=q.DEPTH_BUFFER_BIT),nt&&(it|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),Ht.dispose(),Y.dispose(),Yt.dispose(),pt.dispose(),le.dispose(),Me.dispose(),et.dispose(),zt.dispose(),st.dispose(),Rt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Qe),bt.removeEventListener("sessionend",gn),we.stop()};function Et(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let P=At.autoReset,Q=$t.enabled,nt=$t.autoUpdate,it=$t.needsUpdate,D=$t.type;O(),At.autoReset=P,$t.enabled=Q,$t.autoUpdate=nt,$t.needsUpdate=it,$t.type=D}function Lt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function gt(P){let Q=P.target;Q.removeEventListener("dispose",gt),Qt(Q)}function Qt(P){Vt(P),pt.remove(P)}function Vt(P){let Q=pt.get(P).programs;Q!==void 0&&(Q.forEach(function(nt){Rt.releaseProgram(nt)}),P.isShaderMaterial&&Rt.releaseShaderCache(P))}this.renderBufferDirect=function(P,Q,nt,it,D,ct){Q===null&&(Q=k);let vt=D.isMesh&&D.matrixWorld.determinant()<0,K=Bt(P,Q,nt,it,D);ot.setMaterial(it,vt);let xt=nt.index,W=1;if(it.wireframe===!0){if(xt=L.getWireframeAttribute(nt),xt===void 0)return;W=2}let mt=nt.drawRange,St=nt.attributes.position,Dt=mt.start*W,qt=(mt.start+mt.count)*W;ct!==null&&(Dt=Math.max(Dt,ct.start*W),qt=Math.min(qt,(ct.start+ct.count)*W)),xt!==null?(Dt=Math.max(Dt,0),qt=Math.min(qt,xt.count)):St!=null&&(Dt=Math.max(Dt,0),qt=Math.min(qt,St.count));let ee=qt-Dt;if(ee<0||ee===1/0)return;zt.setup(D,it,K,nt,xt);let xe,be=jt;if(xt!==null&&(xe=V.get(xt),be=fe,be.setIndex(xe)),D.isMesh)it.wireframe===!0?(ot.setLineWidth(it.wireframeLinewidth*Nt()),be.setMode(q.LINES)):be.setMode(q.TRIANGLES);else if(D.isLine){let he=it.linewidth;he===void 0&&(he=1),ot.setLineWidth(he*Nt()),D.isLineSegments?be.setMode(q.LINES):D.isLineLoop?be.setMode(q.LINE_LOOP):be.setMode(q.LINE_STRIP)}else D.isPoints?be.setMode(q.POINTS):D.isSprite&&be.setMode(q.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)oo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(yt.get("WEBGL_multi_draw"))be.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let he=D._multiDrawStarts,We=D._multiDrawCounts,De=D._multiDrawCount,Tn=xt?V.get(xt).bytesPerElement:1,pr=pt.get(it).currentProgram.getUniforms();for(let ei=0;ei<De;ei++)pr.setValue(q,"_gl_DrawID",ei),be.render(he[ei]/Tn,We[ei])}else if(D.isInstancedMesh)be.renderInstances(Dt,ee,D.count);else if(nt.isInstancedBufferGeometry){let he=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,We=Math.min(nt.instanceCount,he);be.renderInstances(Dt,ee,We)}else be.render(Dt,ee)};function ue(P,Q,nt){P.transparent===!0&&P.side===An&&P.forceSinglePass===!1?(P.side=Gn,P.needsUpdate=!0,en(P,Q,nt),P.side=Zr,P.needsUpdate=!0,en(P,Q,nt),P.side=An):en(P,Q,nt)}this.compile=function(P,Q,nt=null){nt===null&&(nt=P),m=Yt.get(nt),m.init(Q),w.push(m),nt.traverseVisible(function(D){D.isLight&&D.layers.test(Q.layers)&&(m.pushLight(D),D.castShadow&&m.pushShadow(D))}),P!==nt&&P.traverseVisible(function(D){D.isLight&&D.layers.test(Q.layers)&&(m.pushLight(D),D.castShadow&&m.pushShadow(D))}),m.setupLights();let it=new Set;return P.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let ct=D.material;if(ct)if(Array.isArray(ct))for(let vt=0;vt<ct.length;vt++){let K=ct[vt];ue(K,nt,D),it.add(K)}else ue(ct,nt,D),it.add(ct)}),m=w.pop(),it},this.compileAsync=function(P,Q,nt=null){let it=this.compile(P,Q,nt);return new Promise(D=>{function ct(){if(it.forEach(function(vt){pt.get(vt).currentProgram.isReady()&&it.delete(vt)}),it.size===0){D(P);return}setTimeout(ct,10)}yt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let ge=null;function Le(P){ge&&ge(P)}function Qe(){we.stop()}function gn(){we.start()}let we=new b0;we.setAnimationLoop(Le),typeof self<"u"&&we.setContext(self),this.setAnimationLoop=function(P){ge=P,bt.setAnimationLoop(P),P===null?we.stop():we.start()},bt.addEventListener("sessionstart",Qe),bt.addEventListener("sessionend",gn),this.render=function(P,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(Q),Q=bt.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,Q,I),m=Yt.get(P,w.length),m.init(Q),w.push(m),lt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),at.setFromProjectionMatrix(lt,vr,Q.reversedDepth),ht=this.localClippingEnabled,J=Ut.init(this.clippingPlanes,ht),d=Y.get(P,S.length),d.init(),S.push(d),bt.enabled===!0&&bt.isPresenting===!0){let ct=x.xr.getDepthSensingMesh();ct!==null&&Je(ct,Q,-1/0,x.sortObjects)}Je(P,Q,0,x.sortObjects),d.finish(),x.sortObjects===!0&&d.sort(tt,rt),Kt=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,Kt&&Ht.addToRenderList(d,P),this.info.render.frame++,J===!0&&Ut.beginShadows();let nt=m.state.shadowsArray;$t.render(nt,P,Q),J===!0&&Ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=d.opaque,D=d.transmissive;if(m.setupLights(),Q.isArrayCamera){let ct=Q.cameras;if(D.length>0)for(let vt=0,K=ct.length;vt<K;vt++){let xt=ct[vt];ln(it,D,P,xt)}Kt&&Ht.render(P);for(let vt=0,K=ct.length;vt<K;vt++){let xt=ct[vt];Ye(d,P,xt,xt.viewport)}}else D.length>0&&ln(it,D,P,Q),Kt&&Ht.render(P),Ye(d,P,Q);I!==null&&R===0&&(Jt.updateMultisampleRenderTarget(I),Jt.updateRenderTargetMipmap(I)),P.isScene===!0&&P.onAfterRender(x,P,Q),zt.resetDefaultState(),M=-1,v=null,w.pop(),w.length>0?(m=w[w.length-1],J===!0&&Ut.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?d=S[S.length-1]:d=null};function Je(P,Q,nt,it){if(P.visible===!1)return;if(P.layers.test(Q.layers)){if(P.isGroup)nt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Q);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||at.intersectsSprite(P)){it&&dt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(lt);let vt=et.update(P),K=P.material;K.visible&&d.push(P,vt,K,nt,dt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||at.intersectsObject(P))){let vt=et.update(P),K=P.material;if(it&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),dt.copy(P.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),dt.copy(vt.boundingSphere.center)),dt.applyMatrix4(P.matrixWorld).applyMatrix4(lt)),Array.isArray(K)){let xt=vt.groups;for(let W=0,mt=xt.length;W<mt;W++){let St=xt[W],Dt=K[St.materialIndex];Dt&&Dt.visible&&d.push(P,vt,Dt,nt,dt.z,St)}}else K.visible&&d.push(P,vt,K,nt,dt.z,null)}}let ct=P.children;for(let vt=0,K=ct.length;vt<K;vt++)Je(ct[vt],Q,nt,it)}function Ye(P,Q,nt,it){let D=P.opaque,ct=P.transmissive,vt=P.transparent;m.setupLightsView(nt),J===!0&&Ut.setGlobalState(x.clippingPlanes,nt),it&&ot.viewport(E.copy(it)),D.length>0&&_n(D,Q,nt),ct.length>0&&_n(ct,Q,nt),vt.length>0&&_n(vt,Q,nt),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function ln(P,Q,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[it.id]===void 0&&(m.state.transmissionRenderTarget[it.id]=new er(1,1,{generateMipmaps:!0,type:yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float")?Us:Mr,minFilter:Ls,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));let ct=m.state.transmissionRenderTarget[it.id],vt=it.viewport||E;ct.setSize(vt.z*x.transmissionResolutionScale,vt.w*x.transmissionResolutionScale);let K=x.getRenderTarget(),xt=x.getActiveCubeFace(),W=x.getActiveMipmapLevel();x.setRenderTarget(ct),x.getClearColor(z),$=x.getClearAlpha(),$<1&&x.setClearColor(16777215,.5),x.clear(),Kt&&Ht.render(nt);let mt=x.toneMapping;x.toneMapping=is;let St=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),m.setupLightsView(it),J===!0&&Ut.setGlobalState(x.clippingPlanes,it),_n(P,nt,it),Jt.updateMultisampleRenderTarget(ct),Jt.updateRenderTargetMipmap(ct),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let qt=0,ee=Q.length;qt<ee;qt++){let xe=Q[qt],be=xe.object,he=xe.geometry,We=xe.material,De=xe.group;if(We.side===An&&be.layers.test(it.layers)){let Tn=We.side;We.side=Gn,We.needsUpdate=!0,dr(be,nt,it,he,We,De),We.side=Tn,We.needsUpdate=!0,Dt=!0}}Dt===!0&&(Jt.updateMultisampleRenderTarget(ct),Jt.updateRenderTargetMipmap(ct))}x.setRenderTarget(K,xt,W),x.setClearColor(z,$),St!==void 0&&(it.viewport=St),x.toneMapping=mt}function _n(P,Q,nt){let it=Q.isScene===!0?Q.overrideMaterial:null;for(let D=0,ct=P.length;D<ct;D++){let vt=P[D],K=vt.object,xt=vt.geometry,W=vt.group,mt=vt.material;mt.allowOverride===!0&&it!==null&&(mt=it),K.layers.test(nt.layers)&&dr(K,Q,nt,xt,mt,W)}}function dr(P,Q,nt,it,D,ct){P.onBeforeRender(x,Q,nt,it,D,ct),P.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),D.onBeforeRender(x,Q,nt,it,P,ct),D.transparent===!0&&D.side===An&&D.forceSinglePass===!1?(D.side=Gn,D.needsUpdate=!0,x.renderBufferDirect(nt,Q,it,D,P,ct),D.side=Zr,D.needsUpdate=!0,x.renderBufferDirect(nt,Q,it,D,P,ct),D.side=An):x.renderBufferDirect(nt,Q,it,D,P,ct),P.onAfterRender(x,Q,nt,it,D,ct)}function en(P,Q,nt){Q.isScene!==!0&&(Q=k);let it=pt.get(P),D=m.state.lights,ct=m.state.shadowsArray,vt=D.state.version,K=Rt.getParameters(P,D.state,ct,Q,nt),xt=Rt.getProgramCacheKey(K),W=it.programs;it.environment=P.isMeshStandardMaterial?Q.environment:null,it.fog=Q.fog,it.envMap=(P.isMeshStandardMaterial?Me:le).get(P.envMap||it.environment),it.envMapRotation=it.environment!==null&&P.envMap===null?Q.environmentRotation:P.envMapRotation,W===void 0&&(P.addEventListener("dispose",gt),W=new Map,it.programs=W);let mt=W.get(xt);if(mt!==void 0){if(it.currentProgram===mt&&it.lightsStateVersion===vt)return Xt(P,K),mt}else K.uniforms=Rt.getUniforms(P),P.onBeforeCompile(K,x),mt=Rt.acquireProgram(K,xt),W.set(xt,mt),it.uniforms=K.uniforms;let St=it.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(St.clippingPlanes=Ut.uniform),Xt(P,K),it.needsLights=te(P),it.lightsStateVersion=vt,it.needsLights&&(St.ambientLightColor.value=D.state.ambient,St.lightProbe.value=D.state.probe,St.directionalLights.value=D.state.directional,St.directionalLightShadows.value=D.state.directionalShadow,St.spotLights.value=D.state.spot,St.spotLightShadows.value=D.state.spotShadow,St.rectAreaLights.value=D.state.rectArea,St.ltc_1.value=D.state.rectAreaLTC1,St.ltc_2.value=D.state.rectAreaLTC2,St.pointLights.value=D.state.point,St.pointLightShadows.value=D.state.pointShadow,St.hemisphereLights.value=D.state.hemi,St.directionalShadowMap.value=D.state.directionalShadowMap,St.directionalShadowMatrix.value=D.state.directionalShadowMatrix,St.spotShadowMap.value=D.state.spotShadowMap,St.spotLightMatrix.value=D.state.spotLightMatrix,St.spotLightMap.value=D.state.spotLightMap,St.pointShadowMap.value=D.state.pointShadowMap,St.pointShadowMatrix.value=D.state.pointShadowMatrix),it.currentProgram=mt,it.uniformsList=null,mt}function Ft(P){if(P.uniformsList===null){let Q=P.currentProgram.getUniforms();P.uniformsList=pa.seqWithValue(Q.seq,P.uniforms)}return P.uniformsList}function Xt(P,Q){let nt=pt.get(P);nt.outputColorSpace=Q.outputColorSpace,nt.batching=Q.batching,nt.batchingColor=Q.batchingColor,nt.instancing=Q.instancing,nt.instancingColor=Q.instancingColor,nt.instancingMorph=Q.instancingMorph,nt.skinning=Q.skinning,nt.morphTargets=Q.morphTargets,nt.morphNormals=Q.morphNormals,nt.morphColors=Q.morphColors,nt.morphTargetsCount=Q.morphTargetsCount,nt.numClippingPlanes=Q.numClippingPlanes,nt.numIntersection=Q.numClipIntersection,nt.vertexAlphas=Q.vertexAlphas,nt.vertexTangents=Q.vertexTangents,nt.toneMapping=Q.toneMapping}function Bt(P,Q,nt,it,D){Q.isScene!==!0&&(Q=k),Jt.resetTextureUnits();let ct=Q.fog,vt=it.isMeshStandardMaterial?Q.environment:null,K=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Kr,xt=(it.isMeshStandardMaterial?Me:le).get(it.envMap||vt),W=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,mt=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),St=!!nt.morphAttributes.position,Dt=!!nt.morphAttributes.normal,qt=!!nt.morphAttributes.color,ee=is;it.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ee=x.toneMapping);let xe=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,be=xe!==void 0?xe.length:0,he=pt.get(it),We=m.state.lights;if(J===!0&&(ht===!0||P!==v)){let Zn=P===v&&it.id===M;Ut.setState(it,P,Zn)}let De=!1;it.version===he.__version?(he.needsLights&&he.lightsStateVersion!==We.state.version||he.outputColorSpace!==K||D.isBatchedMesh&&he.batching===!1||!D.isBatchedMesh&&he.batching===!0||D.isBatchedMesh&&he.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&he.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&he.instancing===!1||!D.isInstancedMesh&&he.instancing===!0||D.isSkinnedMesh&&he.skinning===!1||!D.isSkinnedMesh&&he.skinning===!0||D.isInstancedMesh&&he.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&he.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&he.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&he.instancingMorph===!1&&D.morphTexture!==null||he.envMap!==xt||it.fog===!0&&he.fog!==ct||he.numClippingPlanes!==void 0&&(he.numClippingPlanes!==Ut.numPlanes||he.numIntersection!==Ut.numIntersection)||he.vertexAlphas!==W||he.vertexTangents!==mt||he.morphTargets!==St||he.morphNormals!==Dt||he.morphColors!==qt||he.toneMapping!==ee||he.morphTargetsCount!==be)&&(De=!0):(De=!0,he.__version=it.version);let Tn=he.currentProgram;De===!0&&(Tn=en(it,Q,D));let pr=!1,ei=!1,ji=!1,hn=Tn.getUniforms(),ni=he.uniforms;if(ot.useProgram(Tn.program)&&(pr=!0,ei=!0,ji=!0),it.id!==M&&(M=it.id,ei=!0),pr||v!==P){ot.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),hn.setValue(q,"projectionMatrix",P.projectionMatrix),hn.setValue(q,"viewMatrix",P.matrixWorldInverse);let Pn=hn.map.cameraPosition;Pn!==void 0&&Pn.setValue(q,H.setFromMatrixPosition(P.matrixWorld)),Tt.logarithmicDepthBuffer&&hn.setValue(q,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&hn.setValue(q,"isOrthographic",P.isOrthographicCamera===!0),v!==P&&(v=P,ei=!0,ji=!0)}if(D.isSkinnedMesh){hn.setOptional(q,D,"bindMatrix"),hn.setOptional(q,D,"bindMatrixInverse");let Zn=D.skeleton;Zn&&(Zn.boneTexture===null&&Zn.computeBoneTexture(),hn.setValue(q,"boneTexture",Zn.boneTexture,Jt))}D.isBatchedMesh&&(hn.setOptional(q,D,"batchingTexture"),hn.setValue(q,"batchingTexture",D._matricesTexture,Jt),hn.setOptional(q,D,"batchingIdTexture"),hn.setValue(q,"batchingIdTexture",D._indirectTexture,Jt),hn.setOptional(q,D,"batchingColorTexture"),D._colorsTexture!==null&&hn.setValue(q,"batchingColorTexture",D._colorsTexture,Jt));let ii=nt.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&kt.update(D,nt,Tn),(ei||he.receiveShadow!==D.receiveShadow)&&(he.receiveShadow=D.receiveShadow,hn.setValue(q,"receiveShadow",D.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(ni.envMap.value=xt,ni.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&Q.environment!==null&&(ni.envMapIntensity.value=Q.environmentIntensity),ei&&(hn.setValue(q,"toneMappingExposure",x.toneMappingExposure),he.needsLights&&Wt(ni,ji),ct&&it.fog===!0&&Pt.refreshFogUniforms(ni,ct),Pt.refreshMaterialUniforms(ni,it,U,N,m.state.transmissionRenderTarget[P.id]),pa.upload(q,Ft(he),ni,Jt)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(pa.upload(q,Ft(he),ni,Jt),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&hn.setValue(q,"center",D.center),hn.setValue(q,"modelViewMatrix",D.modelViewMatrix),hn.setValue(q,"normalMatrix",D.normalMatrix),hn.setValue(q,"modelMatrix",D.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let Zn=it.uniformsGroups;for(let Pn=0,Vr=Zn.length;Pn<Vr;Pn++){let Gr=Zn[Pn];st.update(Gr,Tn),st.bind(Gr,Tn)}}return Tn}function Wt(P,Q){P.ambientLightColor.needsUpdate=Q,P.lightProbe.needsUpdate=Q,P.directionalLights.needsUpdate=Q,P.directionalLightShadows.needsUpdate=Q,P.pointLights.needsUpdate=Q,P.pointLightShadows.needsUpdate=Q,P.spotLights.needsUpdate=Q,P.spotLightShadows.needsUpdate=Q,P.rectAreaLights.needsUpdate=Q,P.hemisphereLights.needsUpdate=Q}function te(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(P,Q,nt){let it=pt.get(P);it.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),pt.get(P.texture).__webglTexture=Q,pt.get(P.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:nt,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Q){let nt=pt.get(P);nt.__webglFramebuffer=Q,nt.__useDefaultFramebuffer=Q===void 0};let re=q.createFramebuffer();this.setRenderTarget=function(P,Q=0,nt=0){I=P,_=Q,R=nt;let it=!0,D=null,ct=!1,vt=!1;if(P){let xt=pt.get(P);if(xt.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(q.FRAMEBUFFER,null),it=!1;else if(xt.__webglFramebuffer===void 0)Jt.setupRenderTarget(P);else if(xt.__hasExternalTextures)Jt.rebindTextures(P,pt.get(P.texture).__webglTexture,pt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let St=P.depthTexture;if(xt.__boundDepthTexture!==St){if(St!==null&&pt.has(St)&&(P.width!==St.image.width||P.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(P)}}let W=P.texture;(W.isData3DTexture||W.isDataArrayTexture||W.isCompressedArrayTexture)&&(vt=!0);let mt=pt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(mt[Q])?D=mt[Q][nt]:D=mt[Q],ct=!0):P.samples>0&&Jt.useMultisampledRTT(P)===!1?D=pt.get(P).__webglMultisampledFramebuffer:Array.isArray(mt)?D=mt[nt]:D=mt,E.copy(P.viewport),B.copy(P.scissor),G=P.scissorTest}else E.copy(Ct).multiplyScalar(U).floor(),B.copy(ft).multiplyScalar(U).floor(),G=j;if(nt!==0&&(D=re),ot.bindFramebuffer(q.FRAMEBUFFER,D)&&it&&ot.drawBuffers(P,D),ot.viewport(E),ot.scissor(B),ot.setScissorTest(G),ct){let xt=pt.get(P.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xt.__webglTexture,nt)}else if(vt){let xt=Q;for(let W=0;W<P.textures.length;W++){let mt=pt.get(P.textures[W]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+W,mt.__webglTexture,nt,xt)}}else if(P!==null&&nt!==0){let xt=pt.get(P.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,xt.__webglTexture,nt)}M=-1},this.readRenderTargetPixels=function(P,Q,nt,it,D,ct,vt,K=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=pt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&vt!==void 0&&(xt=xt[vt]),xt){ot.bindFramebuffer(q.FRAMEBUFFER,xt);try{let W=P.textures[K],mt=W.format,St=W.type;if(!Tt.textureFormatReadable(mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(St)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=P.width-it&&nt>=0&&nt<=P.height-D&&(P.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+K),q.readPixels(Q,nt,it,D,ie.convert(mt),ie.convert(St),ct))}finally{let W=I!==null?pt.get(I).__webglFramebuffer:null;ot.bindFramebuffer(q.FRAMEBUFFER,W)}}},this.readRenderTargetPixelsAsync=async function(P,Q,nt,it,D,ct,vt,K=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=pt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&vt!==void 0&&(xt=xt[vt]),xt)if(Q>=0&&Q<=P.width-it&&nt>=0&&nt<=P.height-D){ot.bindFramebuffer(q.FRAMEBUFFER,xt);let W=P.textures[K],mt=W.format,St=W.type;if(!Tt.textureFormatReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(St))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Dt),q.bufferData(q.PIXEL_PACK_BUFFER,ct.byteLength,q.STREAM_READ),P.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+K),q.readPixels(Q,nt,it,D,ie.convert(mt),ie.convert(St),0);let qt=I!==null?pt.get(I).__webglFramebuffer:null;ot.bindFramebuffer(q.FRAMEBUFFER,qt);let ee=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await $p(q,ee,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Dt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,ct),q.deleteBuffer(Dt),q.deleteSync(ee),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Q=null,nt=0){let it=Math.pow(2,-nt),D=Math.floor(P.image.width*it),ct=Math.floor(P.image.height*it),vt=Q!==null?Q.x:0,K=Q!==null?Q.y:0;Jt.setTexture2D(P,0),q.copyTexSubImage2D(q.TEXTURE_2D,nt,0,0,vt,K,D,ct),ot.unbindTexture()};let ne=q.createFramebuffer(),_t=q.createFramebuffer();this.copyTextureToTexture=function(P,Q,nt=null,it=null,D=0,ct=null){ct===null&&(D!==0?(oo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=D,D=0):ct=0);let vt,K,xt,W,mt,St,Dt,qt,ee,xe=P.isCompressedTexture?P.mipmaps[ct]:P.image;if(nt!==null)vt=nt.max.x-nt.min.x,K=nt.max.y-nt.min.y,xt=nt.isBox3?nt.max.z-nt.min.z:1,W=nt.min.x,mt=nt.min.y,St=nt.isBox3?nt.min.z:0;else{let ii=Math.pow(2,-D);vt=Math.floor(xe.width*ii),K=Math.floor(xe.height*ii),P.isDataArrayTexture?xt=xe.depth:P.isData3DTexture?xt=Math.floor(xe.depth*ii):xt=1,W=0,mt=0,St=0}it!==null?(Dt=it.x,qt=it.y,ee=it.z):(Dt=0,qt=0,ee=0);let be=ie.convert(Q.format),he=ie.convert(Q.type),We;Q.isData3DTexture?(Jt.setTexture3D(Q,0),We=q.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(Jt.setTexture2DArray(Q,0),We=q.TEXTURE_2D_ARRAY):(Jt.setTexture2D(Q,0),We=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Q.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,Q.unpackAlignment);let De=q.getParameter(q.UNPACK_ROW_LENGTH),Tn=q.getParameter(q.UNPACK_IMAGE_HEIGHT),pr=q.getParameter(q.UNPACK_SKIP_PIXELS),ei=q.getParameter(q.UNPACK_SKIP_ROWS),ji=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,xe.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,xe.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,W),q.pixelStorei(q.UNPACK_SKIP_ROWS,mt),q.pixelStorei(q.UNPACK_SKIP_IMAGES,St);let hn=P.isDataArrayTexture||P.isData3DTexture,ni=Q.isDataArrayTexture||Q.isData3DTexture;if(P.isDepthTexture){let ii=pt.get(P),Zn=pt.get(Q),Pn=pt.get(ii.__renderTarget),Vr=pt.get(Zn.__renderTarget);ot.bindFramebuffer(q.READ_FRAMEBUFFER,Pn.__webglFramebuffer),ot.bindFramebuffer(q.DRAW_FRAMEBUFFER,Vr.__webglFramebuffer);for(let Gr=0;Gr<xt;Gr++)hn&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,pt.get(P).__webglTexture,D,St+Gr),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,pt.get(Q).__webglTexture,ct,ee+Gr)),q.blitFramebuffer(W,mt,vt,K,Dt,qt,vt,K,q.DEPTH_BUFFER_BIT,q.NEAREST);ot.bindFramebuffer(q.READ_FRAMEBUFFER,null),ot.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(D!==0||P.isRenderTargetTexture||pt.has(P)){let ii=pt.get(P),Zn=pt.get(Q);ot.bindFramebuffer(q.READ_FRAMEBUFFER,ne),ot.bindFramebuffer(q.DRAW_FRAMEBUFFER,_t);for(let Pn=0;Pn<xt;Pn++)hn?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ii.__webglTexture,D,St+Pn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ii.__webglTexture,D),ni?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Zn.__webglTexture,ct,ee+Pn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Zn.__webglTexture,ct),D!==0?q.blitFramebuffer(W,mt,vt,K,Dt,qt,vt,K,q.COLOR_BUFFER_BIT,q.NEAREST):ni?q.copyTexSubImage3D(We,ct,Dt,qt,ee+Pn,W,mt,vt,K):q.copyTexSubImage2D(We,ct,Dt,qt,W,mt,vt,K);ot.bindFramebuffer(q.READ_FRAMEBUFFER,null),ot.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else ni?P.isDataTexture||P.isData3DTexture?q.texSubImage3D(We,ct,Dt,qt,ee,vt,K,xt,be,he,xe.data):Q.isCompressedArrayTexture?q.compressedTexSubImage3D(We,ct,Dt,qt,ee,vt,K,xt,be,xe.data):q.texSubImage3D(We,ct,Dt,qt,ee,vt,K,xt,be,he,xe):P.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,ct,Dt,qt,vt,K,be,he,xe.data):P.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,ct,Dt,qt,xe.width,xe.height,be,xe.data):q.texSubImage2D(q.TEXTURE_2D,ct,Dt,qt,vt,K,be,he,xe);q.pixelStorei(q.UNPACK_ROW_LENGTH,De),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Tn),q.pixelStorei(q.UNPACK_SKIP_PIXELS,pr),q.pixelStorei(q.UNPACK_SKIP_ROWS,ei),q.pixelStorei(q.UNPACK_SKIP_IMAGES,ji),ct===0&&Q.generateMipmaps&&q.generateMipmap(We),ot.unbindTexture()},this.copyTextureToTexture3D=function(P,Q,nt=null,it=null,D=0){return oo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,Q,nt,it,D)},this.initRenderTarget=function(P){pt.get(P).__webglFramebuffer===void 0&&Jt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Jt.setTextureCube(P,0):P.isData3DTexture?Jt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Jt.setTexture2DArray(P,0):Jt.setTexture2D(P,0),ot.unbindTexture()},this.resetState=function(){_=0,R=0,I=null,ot.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(t),e.unpackColorSpace=$e._getUnpackColorSpace()}};function E0(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new Ge,l=0;for(let h=0;h<n.length;++h){let u=n[h],p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let p=0;p<n.length;++p){let f=n[p].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[p].attributes.position.count}c.setIndex(u)}for(let h in s){let u=A0(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<u;++p){let f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][p]);let g=A0(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function A0(n){let t,e,i,r=-1,s=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new on(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let p=0,f=h.count;p<f;p++)for(let g=0;g<e;g++){let y=h.getComponent(p,g);a.setComponent(p+u,g,y)}}else o.set(h.array,c);c+=h.count*e}return r!==void 0&&(a.gpuType=r),a}var Ns={yuelu:[-648.25,7,-1163.61],lunan:[0,0,0],xiaoxiang:[493,.1,1139]},Xy=[["yuelu","lunan","麓山南路",[[-364.55,5.1,-445.61],[-364,5.11,-438.8],[-355.5,5.14,-437.8],[-339,5.17,-441.5],[-322.5,5.22,-443.4],[-312.47,5.27,-445.5],[-262.66,5.52,-456.51],[-237.23,5.63,-461.46],[-204.07,5.7,-468.9],[-185.15,5.75,-474.3],[-165.83,5.79,-481.49],[-81.56,5.44,-523.21],[-36.49,5.21,-543.03],[-14.92,5.13,-552.2],[9.1,5.04,-560.99],[29.87,4.98,-568.4],[39.9,4.96,-571.4],[42.1,4.85,-566.8],[42.6,4.77,-562.5]]],["lunan","xiaoxiang","清水路",[[-4.4,.12,379.6],[-6.4,.14,385],[-7.08,.18,389.5],[-8.82,.21,394.3],[-8.45,.22,398.1],[-4.19,.24,402.8],[13.14,.34,416.3],[34.31,.39,435],[60.85,.43,459],[96,.42,491.4],[110.17,.39,505],[126,.37,518.7],[139,.35,537],[148.46,.33,545.93],[157,.3,565],[159.25,.26,582],[155,.24,591],[143,.2,597],[138,.19,604],[137,.19,614]]]],bo=Xy.map(([n,t,e,i])=>{let r=new Rs(i.map(u=>new X(...u))),s=Math.ceil(r.getLength()/2),o=r.getSpacedPoints(s),a=r.getLength(),c=3.72,l=o.map((u,p)=>{let f=o[Math.min(p+1,s)].clone().sub(o[Math.max(0,p-1)]).normalize();return{c:u,dir:f,side:new X(f.z,0,-f.x).normalize(),t:p/s}});function h(u,p){let f=1/0,g,y,d;for(let m=0;m<s;m++){let S=o[m],w=o[m+1],x=w.x-S.x,b=w.z-S.z,_=u-S.x,R=p-S.z;if(Math.abs(_)>25||Math.abs(R)>25)continue;let I=an.clamp((_*x+R*b)/(x*x+b*b),0,1),M=(_-I*x)**2+(R-I*b)**2;M<f&&(f=M,g=S.y+(w.y-S.y)*I,y=(m+I)/s,d=Math.sign(b*_-x*R))}return{d:Math.sqrt(f),h:g,t:y,side:d,w:c*(n==="lunan"?an.smoothstep(y*a,18,32)*.53+.47:1)}}return{a:n,b:t,name:e,S:l,n:s,len:a,width:c,at:h}});function C0(n,t,e){let i=Ns[n];if(!i)return[t.slice(),e.slice()];let r=[],s=[],o=bo.filter(c=>c.a===n||c.b===n);for(let c=0;c<t.length;c+=5){let l=i[0]+t[c]/10,h=i[2]+t[c+2]/10;for(let u of o){if(h<u.S[0].c.z-42&&h<u.S[u.n].c.z-42||h>u.S[0].c.z+42&&h>u.S[u.n].c.z+42)continue;let p=u.at(l,h);p.d<p.w+.3&&(t[c+1]=-3e4,t[c+3]=1)}}for(let c of bo)if(c.a===n||c.b===n)for(let l=c.a==="lunan"?17:7;l<c.n-6;l++)for(let h of[-1,1]){let u=p=>c.S[l].c.clone().addScaledVector(c.S[l].side,h*p).sub(new X(...i));if(l%5===0){let p=u(5.55);r.push(Math.round(p.x*10),Math.round(p.y*50),Math.round(p.z*10),Math.round(740+83*Math.sin(l+h)),l%35===0?5:2)}if(l%10===1){let p=u(2.84);s.push(Math.round(p.x*10),Math.round((p.y+4.6)*50),Math.round(p.z*10))}}let a=(c,l)=>{let h=new Int16Array(c.length+l.length);return h.set(c),h.set(l,c.length),h};return[a(t,r),a(e,s)]}function qy(n){let{S:t,n:e,width:i}=n,r=new qe,s=[[],[]],o=4607572,a=13947066,c=1199687,l=4216413,h=(d,m=0,S=0)=>t[d].c.clone().addScaledVector(t[d].side,m*(n.a==="lunan"?an.smoothstep(t[d].t*n.len,18,32)*.53+.47:1)).add(new X(0,S,0));function u(d,m,S=0){let w=new se(m),x=new Float32Array(d.attributes.position.count*3);for(let b=0;b<x.length;b+=3)w.toArray(x,b);d.setAttribute("color",new on(x,3)),d.deleteAttribute("uv"),s[S].push(d.index?d.toNonIndexed():d)}function p(d,m,S,w,x,b,_,R=0){let I=h(d,m,S),M=t[d].dir;u(new bn(w,x,b).rotateY(Math.atan2(M.x,M.z)).translate(...I),_,R)}function f(d,m,S,w,x=0,b=e){let _=[],R=[];for(let M=x;M<=b;M++)if(_.push(...h(M,d,S),...h(M,m,S)),M!==b){let v=(M-x)*2;R.push(v,v+2,v+1,v+2,v+3,v+1)}let I=new Ge;I.setAttribute("position",new Ee(_,3)),I.setIndex(R),I.computeVertexNormals(),u(I,w)}f(-i,i,0,o);for(let d of[-1,1]){f(d*3.47,d*3.56,.016,a),f(d*3.72,d*5.6,.034,9865595,3,e-3),f(d*5.6,d*32,-.16,6518600,6,e-6);for(let m=4;m<e-3;m+=1)p(m,d*3.79,.025,.17,.14,2,a),!(n.a==="lunan"&&m<17)&&(m%10===1&&(p(m,d*3.96,2.35,.114,4.7,.114,l),p(m,d*3.37,4.7,1.29,.11,.18,l),p(m,d*2.84,4.6,.61,.1,.36,16773050,1)),m%3===0&&f(-.062,.062,.018,15846754,m,m+1))}for(let d=0;d<2;d++){let m=d?new Ze({vertexColors:!0}):new Nn({vertexColors:!0,side:An,roughness:.74}),S=new ve(E0(s[d]),m);S.receiveShadow=S.castShadow=!d,S.name=d?"道灯":"联络路 · 沥青",r.add(S)}function g(d,m,S){let w=document.createElement("canvas");w.width=1024,w.height=256;let x=w.getContext("2d");x.fillStyle="#0c4642",x.fillRect(0,0,1024,256),x.strokeStyle="#bde6cd",x.lineWidth=7,x.strokeRect(12,12,1e3,232),x.fillStyle="#ecfff5",x.textAlign="center",x.font="bold 92px Microsoft YaHei",x.fillText("↑  "+S,512,118),x.font="53px Microsoft YaHei",x.fillStyle="#a4e2ce",x.fillText(n.name+"    ·    步行 / 骑行",512,203);let b=new gi(w);b.colorSpace=yn;let _=new ve(new Mn(4.4,1.1),new Ze({map:b}));_.position.copy(h(d,0,4.47)).addScaledVector(t[d].dir,-m*.12),_.lookAt(h(d-m,0,4.47)),r.add(_)}let y={lunan:"麓南校区",yuelu:"岳麓山校区",xiaoxiang:"潇湘校区"};for(let d of[n.a==="lunan"?18:5,Math.round(e/2),e-5]){let m=new ve(new bn(8,.15,.16),new Nn({color:l}));m.position.copy(h(d,0,4.46)),m.rotation.y=Math.atan2(t[d].dir.x,t[d].dir.z),r.add(m);for(let S of[-1,1]){let w=new ve(new zn(.074,.12,4.5,9),m.material);w.position.copy(h(d,S*3.94,2.25)),r.add(w)}g(d,1,y[n.b]),g(d,-1,y[n.a])}return r}function R0(n,t,{load:e,zone:i,cross:r,toast:s}){let o=null,a="",c=0,l=null;function h(){c++,a="",l=null,o&&(n.remove(o.root),o.dispose(),o=null);for(let d of bo)d.group&&(d.group.visible=!1);t.street=null}function u(d){let m=d.H.id,S=Ns[m];if(S){if(!d.base){d.base=d.ground;let w=bo.filter(x=>x.a===m||x.b===m);d.ground=(x,b)=>{let[_,R,I]=S;for(let M of w){let v=M.at(x+_,b+I);if(v.d<v.w-.05)return v.h-R;if(v.d<v.w+1.15&&v.t>.025&&v.t<.975)return-999}return d.base(x,b)}}for(let w of bo){if(w.a!==m&&w.b!==m){w.group&&(w.group.visible=!1);continue}w.group||(w.group=qy(w),n.add(w.group)),w.group.position.set(...S).multiplyScalar(-1)}}}function p(d){if(o?.H.id===d||a===d)return;let m=++c;a=d,e(d).then(S=>{if(m!==c){S.dispose();return}o&&(n.remove(o.root),o.dispose()),o=S,a="",o.root.visible=!1,n.add(o.root)}).catch(S=>{m===c&&(a="",s("校区读取失败，请检查离线资源")),console.error(S)})}function f(d){if(!Ns[t.id]||!Ns[d]||t.id===d)return null;let m=t.id==="lunan"?d:"lunan";return t.campuses.find(S=>S.id===t.id).places.find(S=>S.to===m)}function g(d,m){let S=f(d.id);return S?(l={row:d,index:m},t.nav=S,s("沿路前往 "+S.name+"　·　可步行或骑行"),!0):!1}function y(d,m,S,w,x){let b=t.id,_=Ns[b],R=!!_&&!t.room&&!t.sky&&!t.rush;t.street=null,o&&(o.root.visible=!1);let I=t.x+(_?.[0]||0),M=t.z+(_?.[2]||0);for(let v of bo){if(!v.group)continue;let E=R&&(v.a===b||v.b===b),B=v.a===b,G=B?0:v.n,z=v.S[G].c,$=E?v.at(I,M):null,T=E&&Math.hypot(z.x-I,z.z-M)<135;if(v.group.visible=E&&(T||$.d<21),!v.group.visible)continue;let N=B?v.b:v.a;if((T||$.d<6)&&p(N),o?.H.id===N&&$.d<12){let j=Ns[N].map((at,J)=>at-_[J]);o.root.position.set(...j),o.root.visible=!0,o.park.group.visible=!1,o.update(t.x-j[0],t.z-j[2],0,m,S,w,x)}if($.d>=$.w+.25)continue;let U=B?$.t:1-$.t;if($.t>.016&&$.t<.984){t.street=v.name;let j=l?f(l.row.id)?.to===N?B:!B:-Math.sin(t.yaw)*v.S[Math.round($.t*v.n)].dir.x-Math.cos(t.yaw)*v.S[Math.round($.t*v.n)].dir.z>=0,at=j?v.b:v.a,J=Math.round((j?1-$.t:$.t)*v.len);t.roadText="沿 "+v.name+" 前往 "+t.campuses.find(ht=>ht.id===at).name+"　·　"+J+" m"}if(U<.535||o?.H.id!==N)continue;let tt=Ns[N],rt=i(),Ct=o,ft=_.map((j,at)=>j-tt[at]);rt.root.position.set(...ft),Ct.root.position.set(0,0,0),Ct.root.visible=!0,Ct.park.group.visible=!0,o=rt,u(Ct),r(Ct,ft),l?N===l.row.id?(t.nav=l.row.places[l.index],l=null):t.nav=f(l.row.id):t.nav=null,s("进入 "+t.campus+"　·　"+v.name);break}}return{reset:h,attach:u,update:y,navigate:g,clear:()=>{l=null},paths:bo,origins:Ns}}var Sl=Math.PI*2,ga;function Cn(){return ga=Math.imul(1664525,ga)+1013904223>>>0,ga/4294967296}function Yy(){ga=608;let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d");function e(r,s,o,a,c){let l=r+o*Math.cos(a),h=s+o*Math.sin(a);if(c>0&&(t.strokeStyle="#bdd594",t.lineWidth=.45+c*.29,t.beginPath(),t.moveTo(r,s),t.lineTo(l,h),t.stroke()),c>0){for(let u of[-1,1])e(l,h,o*(.62+.14*Cn()),a+u*(.15+Cn()*.8),c-1);c%2===0&&e(l,h,.73*o,a+.14*Cn(),c-1)}else for(let u=0;u<13;u++){let p=.69+Cn()*.31;t.fillStyle="rgb("+[236*p,255*p,211*p].join(",")+")",t.beginPath(),t.ellipse(l+Cn()*34-17,h+Cn()*32-16,3+5*Cn(),1.45+2.25*Cn(),a+2*Cn()-1,0,Sl),t.fill()}}for(let r=0;r<7;r++)e(128,137,33,Sl*r/7,3);let i=new gi(n);return i.anisotropy=2,i}var $y=[5534777,11877212,6522430,9085255,6916167,11290159,4745540];function Zy(n,t,e=!1){ga=987+n*120;let i=[],r=[],s=[],o=[],a=new se($y[n]),c=new se(7361344),l=n<=1;function h(d,m,S,w,x=0,b=0){i.push(d,m,S),r.push(w.r,w.g,w.b),s.push(x,b)}function u(d,m,S,w,x){if(e)return;let b=m.clone().sub(d).normalize(),_=new X(.18,.14,1).cross(b).normalize(),R=_.clone().cross(b),I=t===0?7:4,M,v;for(let E=0;E<=I;E++){let B=_.clone().multiplyScalar(Math.cos(Sl*E/I)).addScaledVector(R,Math.sin(Sl*E/I)),G=d.clone().addScaledVector(B,S),z=m.clone().addScaledVector(B,w);if(E)for(let $ of[M,v,z,z,G,M])h($.x,$.y,$.z,x);M=G,v=z}}function p(d,m,S,w,x,b,_){if(o.push([i.length/3,d,m,S,w,x,b]),e){for(let v=0;v<5;v++){let E=v*2.4+d*32,B=.68+.83*Cn(),G=d+w*.73*Math.cos(E),z=S+b*.73*Math.sin(E),$=m+x*(Cn()*.95-.32);for(let[T,N]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let U=T*Math.sin(E)+N*Math.cos(E)*Math.cos(B),tt=-T*Math.cos(E)+N*Math.sin(E)*Math.cos(B);h(G+U*w*.94,$+N*x*1.06*Math.sin(B),z+tt*b*.94,_,(T+1)/2,(N+1)/2)}}o[o.length-1].push(i.length/3);return}let R=t>=2?5:6,I=t?3:4,M;for(let v=0;v<=I;v++){let E=Math.PI*(v/I-.5),B=[];for(let G=0;G<R;G++){let z=Sl*(G+.34*v)/R,$=Math.sin(E),T=(.82+.42*Cn())*Math.cos(E),N=_.clone().multiplyScalar(.61+$*.22+Cn()*.33);B.push([d+w*T*Math.cos(z),m+x*$,S+b*T*Math.sin(z),N])}if(M)for(let G=0;G<R;G++){let z=(G+1)%R;if(v>1)for(let $ of[M[G],B[G],M[z]])h(...$);if(v<I)for(let $ of[B[G],B[z],M[z]])h(...$)}M=B}o[o.length-1].push(i.length/3)}let f=(d,m,S)=>new X(d,m,S);if(!l&&t!==3){let d=f(.002,.36,-.002);u(f(0,-.045,0),d,.024,.014,c),u(d,f(.015,.8,.008),.015,.005,c),t===0&&u(f(0,-.025,0),f(7e-4,.12,-7e-4),.025,.022,new se(13684160))}if(t===3){let d=n===4?.21:.43;l||u(f(0,-.045,0),f(.013,.44,0),.027,.012,c),p(.01,l?.48:.65,0,d,l?.48:.37,d,a)}let g=t===0?l?11:26:t===1?14:t===3?0:6;for(let d=0;d<g;d++){ga=987+n*120+Math.imul(d,31943);let m=d/g,S=2.39996*d,w=(l?.35:n===4?.115:.265)*Math.sqrt(1-m)*(.6+Cn()*.65),x=Math.sin(S)*w,b=Math.cos(S)*w,_=(l?.297:n===3?.488:.526)+m*(l?.42:.36)+(Cn()-.5)*.105;t===0&&!l&&u(f(.003,.26+m*.4,0),f(x,_,b),.009,.002,c);let R=(l?.395:n===4?.133:.176)*(.89+Cn()*.39)*(t===2?1.38:1),I=n===3&&m<.44?.226:l?.32:n===4?.206:.168,M=a.clone().multiplyScalar((.64+m*.46+Cn()*.33)*(e?1.46:1));if(M.r*=.84+Cn()*.39,p(x,_,b,R,I,b?R*.96:R,M),n===3&&d<g*.55&&t===0&&!e)for(let v=0;v<12;v++){let E=x+Cn()*.17-.085,B=b+Cn()*.17-.085;u(f(E,_,B),f(E+.019,.1+.26*Cn(),B-.015),.0041,.0012,M)}}let y=new Ge;if(y.setAttribute("position",new Ee(i,3)),y.setAttribute("color",new Ee(r,3)),e&&y.setAttribute("uv",new Ee(s,2)),y.computeVertexNormals(),t!==3){let d=y.attributes.normal,m=new X;for(let[S,w,x,b,_,R,I,M]of o)for(let v=S;v<M;v++)m.set((i[3*v]-w)/_,(i[3*v+1]-x)/R+.18,(i[3*v+2]-b)/I).normalize(),d.setXYZ(v,m.x,m.y,m.z)}return y}function Ky(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[i,r]of[[0,1],[.055,.87],[.12,.4],[.27,.137],[.59,.04],[1,0]])e.addColorStop(i,"rgba(255,255,255,"+r+")");return t.fillStyle=e,t.fillRect(0,0,128,128),new gi(n)}function I0(n,t){let e=new qe,i={value:0},r={value:.03},s={value:0},o=Yy(),a=[!1,!0].map(_=>{let R=new Ei({vertexColors:!0,side:An,map:_?o:null,alphaTest:_?.38:0});return R.onBeforeCompile=I=>{Object.assign(I.uniforms,{roamTime:i,wind:r,snow:s}),I.vertexShader=`uniform float roamTime,wind,snow;
`+I.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    float flex=smoothstep(.24,1.,position.y);
    transformed.x+=flex*wind*sin(2.4*roamTime+position.y*2.9+instanceMatrix[3].z);
    transformed.z+=flex*wind*.36*sin(1.78*roamTime+instanceMatrix[3].x);
    vColor.rgb=mix(vColor.rgb,vec3(.83,.91,.99),snow*flex*max(.0,normal.y*.8+.27));
   `)},R}),c=[],l=new cn,h=new se;for(let _=0;_<7;_++){let R=[154,210,385,113,[900,300,5200,600,1200,800,3600][_]];c[_]=R.map((I,M)=>{let v=new br(Zy(_,M===3?0:M===4?3:M,M===3),a[M===3?1:0],I);v.frustumCulled=!1,v.count=0,v.castShadow=M<2,v.receiveShadow=!0;let E=new Es(new Float32Array(I*3),3);return v.instanceColor=E,e.add(v),v})}let u=Ky(),p=new Ge,f=[];for(let _=0;_<t.length;_+=3)f.push(t[_]/10,t[_+1]/50-.03,t[_+2]/10);p.setAttribute("position",new Ee(f,3));let g=new Qr(p,new Cs({color:16764803,size:3.97,transparent:!0,depthWrite:!1,map:u,blending:ns}));e.add(g);let y=Array.from({length:4},()=>new Gi(16764041,0,15,1.85));y.forEach(_=>e.add(_));let d=9999,m=9999,S=-1,w=0,x=[];function b(_,R,I,M,v,E,B){i.value=M,r.value=B,s.value=E,g.visible=v>.025,g.material.opacity=v*.78;let G=e.userData.sky||0;if(Math.abs(_-d)+Math.abs(R-m)>(G?12:4)||I!==S||G!==w){d=_,m=R,S=I,w=G,c.forEach(N=>N.forEach(U=>U.count=0));let z=[.66,1,1.26][I],$=[];for(let N=0;N<n.length;N+=5){let U=n[N]*.1,tt=n[N+2]*.1,rt=Math.hypot(_-U,R-tt)/z;rt<(n[N+3]<250?G?145:107:G?808:279)&&$.push([rt,N,U,tt])}$.sort((N,U)=>N[0]-U[0]);let T=N=>{N.count>=N.instanceMatrix.count||(N.setMatrixAt(N.count,l.matrix),N.setColorAt(N.count++,h))};for(let[N,U,tt,rt]of $){let Ct=n[U+3]/100,ft=n[U+4];l.position.set(tt,n[U+1]/50-.04,rt),l.scale.set(Ct*(.93+.15*Math.sin(U)),Ct,Ct),l.rotation.y=U*8.19,l.updateMatrix(),h.setRGB(.8+.32*Math.sin(U*63),.89+.18*Math.sin(U),.82+.26*Math.cos(U*.4));let j=G?Math.hypot(N,G):N;T(c[ft][j<34?0:j<91?1:G&&j>147?4:2]),I&&j<65&&T(c[ft][3])}c.forEach(N=>N.forEach(U=>{U.visible=U.count>0,U.instanceMatrix.needsUpdate=!0,U.instanceColor.needsUpdate=!0})),x=[];for(let N=0;N<f.length;N+=3){let U=Math.abs(_-f[N])+Math.abs(R-f[N+2]);U<28&&f[N+1]<80&&x.push([U,N])}x.sort((N,U)=>N[0]-U[0]),x=x.slice(0,4)}y.forEach((z,$)=>{let T=x[$];if(z.intensity=T&&$<I+2?v*48:0,T){let N=T[1];z.position.set(f[N],f[N+1]-.38,f[N+2])}})}return{group:e,update:b,dispose(){c.forEach(_=>_.forEach(R=>{R.geometry.dispose(),R.dispose()})),o.dispose(),a.forEach(_=>_.dispose()),u.dispose(),p.dispose(),g.material.dispose()}}}var P0=()=>new Promise(n=>requestAnimationFrame(n)),L0=Promise.resolve();function Jy(n){let t=L0.then(()=>jy(n));return L0=t.catch(()=>{}),t}function jy(n){return new Promise((t,e)=>{let i=document.createElement("script"),r=()=>{i.remove(),delete window.ROAM_ZONE};window.ROAM_ZONE=(s,o)=>{if(r(),s!==n)return e(Error("校区数据错误"));let a=atob(o),c=new Uint8Array(a.length);for(let l=0;l<a.length;l++)c[l]=a.charCodeAt(l);t(new Response(new Blob([c]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer())},i.src="data/"+n+".js",i.onerror=()=>{r(),e(Error("找不到 "+i.src))},document.head.appendChild(i)})}async function Vf(n,t,e){let i=new qe,r=[];e(.08);let s=await Jy(n);e(.26);let o=new DataView(s).getUint32(0,!0)+4,a=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,o-4))),{w:c,h:l,trees:h,lights:u,chunks:p,bounds:f,rate:g}=a,y=a.faceMaterials==="u16";if(y&&!Array.isArray(a.materials))throw Error("缺少校区材质表");let d=new Int16Array(s,o,c*l).slice();o+=c*l*2;let m=new Int16Array(s,o,h*5);o+=h*10;let S=new Int16Array(s,o,u*3);o+=u*6;function w(v,E){let B=Math.round((v-f[0])*g),G=Math.round((E-f[2])*g);return B<1||G<1||B>=c-1||G>=l-1?-999:d[B+G*c]/100}function x(v,E,B=.32,G=10){for(let z=0;z<G*26;z++){let $=z*2.399963,T=z===0?0:Math.sqrt(z/26*G),N=v+Math.sin($)*T,U=E+Math.cos($)*T,tt=M.ground(N,U);if(!(tt<-200)&&[[B,0],[-B,0],[0,B],[0,-B]].every(([rt,Ct])=>Math.abs(M.ground(N+rt,U+Ct)-tt)<.48))return[N,U,tt]}return null}await P0();for(let v=0;v<p.length;v++){let[E,B,G,z,$,T,N,U]=p[v],tt=new Uint16Array(s,o,E*9);o+=E*18;let rt=new Uint8Array(s,o,E*4);o+=E*4;let Ct=y?new Uint16Array(s,o,E):null;if(y&&(o+=E*2),B===2&&E<5)continue;let ft=new Float32Array(E*9),j=new Uint8Array(E*12);for(let H=0,dt=0,k=0;H<E;H++,k+=4)for(let Kt=0;Kt<3;Kt++){ft[dt]=tt[dt]*T+G,ft[dt+1]=tt[dt+1]*N+z,ft[dt+2]=tt[dt+2]*U+$,dt+=3;let Nt=H*12+Kt*4;j[Nt]=rt[k],j[Nt+1]=rt[k+1],j[Nt+2]=rt[k+2],j[Nt+3]=rt[k+3]}let at=new Ge;at.setAttribute("position",new on(ft,3)),at.setAttribute("tint",new on(j,4,!0)),Ct&&(at.userData.materialIds=Ct.slice(),at.userData.materialNames=a.materials),at.boundingBox=new ri(new X(G,z,$),new X(G+65535*T,z+65535*N,$+65535*U)).expandByScalar(.004),at.computeBoundingSphere();let J=new ve(at,t);J.receiveShadow=!0,J.castShadow=B<2;let{center:ht,radius:lt}=at.boundingSphere;i.add(J),r.push({mesh:J,x:ht.x,z:ht.z,radius:lt,tier:B}),v%120===60&&(e(.3+.45*v/p.length),await P0())}if(o!==s.byteLength)throw Error("模型校验失败");e(.8);let b=I0(...C0(n,m,S)),_={time:0,wind:.03};b.group.traverse(v=>{v.isInstancedMesh&&(v.userData.parkTree=!0,v.userData.parkMotion=_)}),i.add(b.group);function R(v,E,B,G,z,$,T){let N=[.64,1,1.42][B];for(let U=0;U<r.length;U++){let tt=r[U],rt=[408,156,55,129,490][tt.tier]*N+tt.radius;tt.mesh.visible=(tt.x-v)**2+(tt.z-E)**2<rt*rt}b.update(v,E,B,G,z,$,T),_.time=G,_.wind=T}function I(){for(let v of r)v.mesh.geometry.dispose();b.dispose(),i.clear()}let M={root:i,ground:w,near:x,update:R,dispose:I,tiles:r,park:b,grid:d,H:a};return M}var qu=(...n)=>new X(...n),w4=an.clamp,U0=`
float rnd(vec2 p){ vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z); }
float noiz(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);return mix(mix(rnd(i),rnd(i+vec2(1,0)),f.x),mix(rnd(i+vec2(0,1)),rnd(i+1.),f.x),f.y); }
float fbm(vec2 p){
 mat2 r=mat2(1.6,-1.2,1.2,1.6); float v=.5*noiz(p);p=r*p;v+=.25*noiz(p);p=r*p;v+=.125*noiz(p);p=r*p;v+=.0625*noiz(p);return v; }
`,N0=`
uniform vec3 skyHigh, horizon, sunDir, sunTint;
uniform float track;
uniform float night, rain, snow, dusk, aurora, storm, glow, t;
vec3 horizonAt(vec3 rd){
 float u=clamp(rd.y,0.,1.);
 float s=max(0.,dot(rd,sunDir));
 vec3 col=mix(horizon,skyHigh,pow(smoothstep(-.015,.81,u),.42));
 return col+sunTint*glow*(.59*pow(s,8.)+.9*pow(s,83.)+3.5*pow(s,811.)+16.*smoothstep(.99982,.99991,s));
}
vec3 auroras(vec3 rd) {
 float x=atan(rd.x,rd.z);
 float arc=rd.y-.34-.128*sin(3.*x+.23*t)-.057*sin(9.*x+.3*t);
 float band=exp(-abs(arc)*6.)*smoothstep(-.062,.046,arc)*(.72+.28*sin(x*6.+.28*t));
 return vec3(.065,.88,.62)*band*(.48+.73*noiz(vec2(x*76.+t,.07*t))) + vec3(.27,.12,.49)*exp(-abs(arc-.21)*9.)*.55;
}
`,Qy=`varying vec3 ray;
`+U0+N0+`
void main(){
 vec3 d=normalize(ray);
 vec3 col=horizonAt(d);
 float height=max(d.y,.018);
 vec2 co=d.xz/(height+.10);
 if(d.y>0.){
  float star=rnd(floor(co*135.));
  col+=night*(1.-rain)*smoothstep(.99945,1.,star)*pow(max(.0,sin(d.y*3.)),.6)*1.8;
  col+=aurora*auroras(d);
  vec2 w=co*1.48+vec2(.012*t*(1.+storm*5.),.005*t);
  float density=fbm(w*vec2(.73,1.15))+.09*fbm(w*4.);
  float cover=clamp(.21+rain*.61+snow*.62+storm*.2,0.,1.);
  float alpha=smoothstep(.61-cover*.48,.89-cover*.4,density);
  vec3 high=mix(vec3(1.32,1.4,1.45),vec3(1.55,.52,.23),dusk);
  high=mix(high,vec3(.134,.18,.26),rain);
  high=mix(high,vec3(.028,.04,.082),night);
  col=mix(col,high*(1.32-density*.67)+sunTint*glow*.14*max(dot(sunDir,d),0.),alpha*(1.-aurora*.78)*smoothstep(0.,.12,d.y));
 }
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`;function tv(n){let t=new Nn({side:An,flatShading:!0,roughness:.8});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=`attribute vec4 tint; varying vec4 trace; varying vec3 posW;
`+e.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.0,1.0,0.0);").replace("#include <begin_vertex>",`
   #include <begin_vertex>
   trace=tint;posW=(modelMatrix*vec4(position,1.)).xyz;
  `),e.fragmentShader=`varying vec4 trace; varying vec3 posW; uniform sampler2D reflection;uniform mat4 projector;uniform float plane,reflecting;
`+U0+N0+e.fragmentShader,e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`
   int tag=int(trace.w*255.+.5);
   vec3 b=trace.rgb*trace.rgb;
   vec3 n=normalize(cross(dFdx(posW),dFdy(posW)));
   vec3 V=normalize(posW-cameraPosition);float dist=distance(posW,cameraPosition);
   float up=max(n.y,0.);float rnd1=noiz(posW.xz*.38);
   vec2 uv=abs(n.y)>.62?posW.xz:vec2(abs(n.z)>abs(n.x)?posW.x:posW.z,posW.y);
   float grain=noiz(uv*47.);
   float slope=0.;
   float wet=rain*smoothstep(.67,.95,up);
   if(tag==1||tag==9){
    b*=.46+.61*fbm(uv*.57)+grain*.45;
    b*=mix(vec3(.66,.8,.72),vec3(1.13,1.02,.9),noiz(uv*.13));
    wet*=.15;
   }else if(tag==3){b*=.69+.26*grain+.23*rnd1;}
   else if(tag==4||tag==7||tag==8){
    vec2 tile=uv*(tag==7?vec2(3.25,7.8):tag==4?vec2(1.37,2.06):vec2(.61,1.12));
    if(tag==7)tile.x+=.5*mod(floor(tile.y),2.);
    vec2 border=abs(fract(tile)-.5);
    vec2 aaf=max(fwidth(tile),vec2(.0001));
    float seam=max(smoothstep(.483-aaf.x,.499+aaf.x,border.x),smoothstep(.483-aaf.y,.499+aaf.y,border.y));
    b*=.88+.105*rnd(floor(tile))+.082*grain;
    b*=1.-.41*seam*(1.-smoothstep(.01,.15,max(aaf.x,aaf.y)));
   }else if(tag==10)b*=.65+.52*noiz(uv*vec2(2.,52.));
   float frost=snow*(.83+.35*rnd1)*smoothstep(.41,.93,up);
   if(tag==3||tag==11)frost*=.48;
   if(tag==2||tag==6||tag==5)frost=0.;
   b=mix(b,vec3(.83,.883,.92),clamp(frost,0.,1.));
   b*=1.-.32*wet;
   diffuseColor.rgb=b;
  `),e.fragmentShader=e.fragmentShader.replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    roughnessFactor=tag==2?.155:tag==5?.24:mix(.84,.15+.2*rnd1,wet);
  `),e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 R=reflect(V,n);
   vec3 refl=horizonAt(normalize(vec3(R.x,max(.0,R.y),R.z)));
   outgoingLight+=night*vec3(.017,.023,.041)*b*2.7; if(track>.02){
    vec2 field=abs(posW.xz+vec2(641.92,398.48));
    float amt=1.-smoothstep(60.,97.,length(vec2(field.x,max(field.y-42.,0.))));
    outgoingLight+=track*amt*b*vec3(.46,.57,.67)*(.46+.58*up);
   }
   if(tag==6)outgoingLight+=trace.g<.37?vec3(2.9,.06,.01):night*vec3(4.8,3.45,1.88)+vec3(.17);
   if(tag==5){
    float sideU=abs(n.x)>abs(n.z)?posW.z:posW.x;
    vec2 co=vec2(sideU*.344,(posW.y-.66)*.262);
    float cell=rnd(floor(co));
    float shade=1.-.16*step(.7,fract(co.y*5.));
    vec3 warm=mix(vec3(1.83,1.05,.48),vec3(1.33,1.5,1.74),smoothstep(.7,1.,cell));
    vec3 inside=warm*(.30+.56*cell)*shade*(.82+.21*sin(co.x*19.));
    float lit=smoothstep(.27,.32,cell);
    outgoingLight=outgoingLight*.55+refl*(.135+.53*pow(1.-abs(dot(n,V)),3.))+night*inside*lit;
   }
   if(tag==2||wet>.09){
    float wv=tag==2?.033:.005*wet;
    vec2 p=posW.xz;
    float dx=noiz(p*vec2(1.9,14.2)+vec2(t*.42,t*.77))-.5;
    float dz=noiz(p*vec2(7.5,1.3)+vec2(t*-.46,t*.56))-.5;
    R.xz+=wv*vec2(dx,dz)*6.;
    vec3 skyRefl=horizonAt(normalize(R))+aurora*auroras(normalize(R));
    vec4 view=projector*vec4(posW.x,plane,posW.z,1.);
    vec2 scr=view.xy/max(.001,view.w)*.5+.5+wv*vec2(dx,dz);
    vec3 mir=skyRefl;
    if(reflecting>.1&&min(scr.x,scr.y)>.006&&max(scr.x,scr.y)<.994&&abs(plane-posW.y)<.52)mir=texture2D(reflection,scr).rgb;
    float f=pow(1.-abs(dot(V,n)),3.);
    if(tag==2)outgoingLight=mix(vec3(.012,.083,.082)*mix(.85,.11,night),mir,.44+.49*f);
    else outgoingLight=mix(outgoingLight,mir,wet*min(.68,.108+.10*rnd1+.5*f));
   }
   #include <opaque_fragment>
  `)},t}function D0(){let n=new Float32Array(11400);for(let r=0;r<n.length;r++)n[r]=(Math.random()-.5)*[32,21,32][r%3];let t=new Ge;t.setAttribute("position",new on(n,3));let e=new mi({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},snow:{value:0},storm:{value:0},density:{value:1}},vertexShader:`
 uniform float t,snow,storm;varying float alpha;
 void main(){
  vec3 p=position; p-=cameraPosition;
  p.y-=t*mix(12.,1.43,snow);
  p.x+=t*(1.+storm*3.)+sin(t*1.7+p.y*.4)*snow*.6;
  p=mod(p+vec3(16.,10.5,16.),vec3(32.,21.,32.))-vec3(16.,10.5,16.);
  vec4 mv=viewMatrix*vec4(cameraPosition+p,1.);alpha=1.-smoothstep(7.,16.,length(p));
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(130./max(.1,-mv.z),2.,37.)*mix(1.,.42,snow);
 }`,fragmentShader:`
 varying float alpha;uniform float snow,storm,density;
 void main(){
  vec2 v=gl_PointCoord-.5;
  float a=snow>.1?(1.-smoothstep(.08,.48,length(v)))*.935:(1.-smoothstep(.012,.054,abs(v.x-v.y*(.1+.26*storm))))*.43;
  gl_FragColor=vec4(.85,.93,1.,a*alpha*density);
 }`}),i=new Qr(t,e);return i.frustumCulled=!1,i.renderOrder=4,i}function k0(n,t,e){let i=new Ur(16773071,3.25),r=new cl(14216703,9277838,1.42),s=new se,o=new se,a=new se,c=qu(),l={track:0,skyHigh:s,horizon:o,sunTint:a,sunDir:c,night:0,rain:0,snow:0,dusk:0,aurora:0,storm:0,glow:1,t:0,projector:new Ae,plane:-1,reflecting:0,reflection:null},h=Object.fromEntries(Object.entries(l).map(([$,T])=>[$,{value:T}])),u=new ve(new zi(1250,48,24),new mi({uniforms:h,side:Gn,depthWrite:!1,vertexShader:`
  varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:Qy}));u.frustumCulled=!1,u.renderOrder=8;let p=D0(),f=D0();n.add(i,i.target,r,u,p,f),i.shadow.mapSize.set(2048,2048),i.shadow.bias=-29e-5,i.shadow.normalBias=.058,Object.assign(i.shadow.camera,{near:.4,far:240,left:-53,right:53,top:53,bottom:-53}),i.shadow.camera.updateProjectionMatrix();let g=new ja(13163755,.0029),y=tv(h),d=new hl(16773336,0,35,.39,.61,1.48);e.add(d,d.target),d.position.set(.14,-.1,-.18),d.target.position.set(0,0,-9);let m=new er(780,438,{type:Us}),S=new Dn,w=qu(),x=qu(),b=new tr(qu(0,1,0),0),_=new Xe,R=new Xe,I=0;function M($,T,N){let U=e.position;if(h.reflecting.value=0,!(!T||U.y<$+.08)){if(I++%(T===2?1:2)===0){let tt=T===2?960:600;m.setSize(tt,Math.floor(tt/e.aspect)),S.copy(e,!1),S.position.y=$*2-U.y,e.getWorldDirection(x),x.y*=-1,S.up.copy(w.set(0,1,0).applyQuaternion(e.quaternion)),S.up.y*=-1,S.lookAt(x.add(S.position)),S.updateMatrixWorld(),h.projector.value.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),b.setComponents(0,1,0,-$-.045).applyMatrix4(S.matrixWorldInverse),_.set(b.normal.x,b.normal.y,b.normal.z,b.constant);let rt=S.projectionMatrix.elements;R.set((Math.sign(_.x)+rt[8])/rt[0],(Math.sign(_.y)+rt[9])/rt[5],-1,(1+rt[10])/rt[14]),_.multiplyScalar(2/_.dot(R)),rt[2]=_.x,rt[6]=_.y,rt[10]=_.z+1,rt[14]=_.w,h.reflection.value=null,t.setRenderTarget(m),t.render(n,S),t.setRenderTarget(null),h.reflection.value=m.texture}h.reflecting.value=1,h.plane.value=$}}let v,E,B,G=1;function z($,T,N){let{weather:U,quality:tt}=$,rt=[$.hour,+(U==="雨夜"||U==="雷暴"),+(U==="飘雪"),+(U==="雷暴"),+(U==="极光")];U!==v&&(E=B||rt,G=B?0:1,v=U),G=Math.min(1,G+N/1.28);let Ct=G*G*(3-2*G);B=rt.map((ot,At)=>E[At]+Ct*(ot-E[At]));let[ft,j,at,J,ht]=B,lt=(ft-6.28)*Math.PI/12.41,H=Math.sin(lt)*.85,dt=1-an.smoothstep(H,-.166,.14),k=1-an.smoothstep(Math.abs(H),.027,.32),Kt=J*(Math.pow(Math.max(0,Math.cos(T*.813)),1160)+.54*Math.pow(Math.max(0,Math.cos(T*.813-.135)),980)),Nt=(1-j)*(.99-.96*at)*(1-dt*.92),q=new se;s.set(4427476).lerp(q.set(4281990),k).lerp(q.set(7440023),j).lerp(q.set(10728131),at).lerp(q.set(464176),dt),o.set(14477551).lerp(q.set(16754793),k).lerp(q.set(10006207),j).lerp(q.set(14280170),at).lerp(q.set(3491173),dt).multiplyScalar(1+Kt*4),a.set(16772559).lerp(q.set(16750676),k*.88),c.set(Math.cos(lt),H,.37+.33*Math.sin(lt)).normalize();let wt=!!$.room;n.fog=wt?null:g,g.color.copy(o),g.density=(.0028+dt*.0014+j*.0051+at*.0062)*[1.48,1,.8][tt],u.visible=!wt,u.position.copy(e.position),i.visible=!wt,i.castShadow=!wt&&tt>0;let yt=Math.round(e.position.x),Tt=Math.round(e.position.z);i.target.position.set(yt,Math.round(e.position.y)-2,Tt),i.position.copy(i.target.position).addScaledVector(dt>.65?w.set(-.67,.56,.42).normalize():c,110),i.intensity=(3.51*(1-.5*k)*(1-dt)+.14*dt)*(1-j*.94)*(1-at*.74)+Kt*1.83,i.color.copy(a).lerp(q.set(9615103),dt),r.color.set(14413311).lerp(q.set(9680114),dt),r.groundColor.set(11248021).lerp(q.set(7433874),dt),r.intensity=(1.36-.3*k+.3*at)*(1-dt*.56)*(1-.13*j)+Kt*2,wt&&(r.color.set(16777215),r.groundColor.set(16774383),r.intensity=1.25),d.intensity=$.flashlight?190:0,t.toneMappingExposure=wt?1.12:1.07+dt*.18;for(let[ot,At]of Object.entries({track:$.id==="xiaoxiang"?dt:0,night:Math.min(1,dt+k*.31),rain:j,snow:at,dusk:k,storm:J,aurora:ht,glow:Nt,t:T}))h[ot].value=At;for(let ot of[p,f]){let At=ot===p,pt=At?at:j;ot.visible=!wt&&pt>.001;let Jt=ot.material.uniforms;Jt.t.value=T,Jt.snow.value=+At,Jt.storm.value=J,Jt.density.value=pt}return{night:h.night.value,wind:.012+.065*J+.011*j,snow:at,rain:j}}return{update:z,reflect:M,material:y,U:h}}var Hi=[{id:"yuelu",name:"岳麓山校区",bounds:[-791,515,-554,733],places:[{name:"南校门",x:283.5,z:720,type:"gate",to:null,yaw:.17671,pitch:.136,door:[283,716]},{name:"和平楼",x:268,z:6,type:"class",to:null,yaw:.10674,pitch:.2,door:[267.5,2]},{name:"本部图书馆",x:211,z:197,type:"library",to:null,yaw:.02381,pitch:.235,door:[211,193]},{name:"荷花池",x:42,z:-141,type:"cafe",to:null,yaw:-.48251,pitch:.04,door:[45,-143.5]},{name:"升华大道",x:9,z:24,type:"landmark",to:null,yaw:-.07677,pitch:.085,door:[9.5,20]},{name:"观云池",x:248,z:401,type:"landmark",to:null,yaw:.15326,pitch:.03,door:[247.5,400.5]},{name:"运动场",x:-153,z:-29,type:"range",to:null,yaw:-.19469,pitch:.04,door:[-152,-33]},{name:"往麓南 · 麓山南路",x:283.5,z:715,type:"lunan",to:"lunan",yaw:3.07917,pitch:-.03,door:[283.5,719]}]},{id:"xiaoxiang",name:"潇湘校区",bounds:[-907,837,-1252,347],places:[{name:"东门",x:771,z:-172,type:"gate",to:null,yaw:2.0452,pitch:.096,door:[767.5,-170]},{name:"九孔桥",x:415,z:-86,type:"landmark",to:null,yaw:1.8483,pitch:.05,door:[411,-85]},{name:"图书馆",x:173,z:-38,type:"library",to:null,yaw:-1.43573,pitch:.303,door:[210.8,-43.3]},{name:"D 座",x:0,z:135,type:"studio",to:null,yaw:0,pitch:.107,door:[0,131]},{name:"滨水步道",x:99,z:134,type:"landmark",to:null,yaw:-.73997,pitch:.04,door:[101.5,131]},{name:"情人坡",x:113,z:112.5,type:"landmark",to:null,yaw:-.85844,pitch:.04,door:[116,110]},{name:"一食堂",x:-114,z:-30.5,type:"cafe",to:null,yaw:2.59673,pitch:.21,door:[-116,-27]},{name:"体育场",x:-605,z:-454,type:"range",to:null,yaw:1.74703,pitch:.057,door:[-609,-453.5]},{name:"宿舍建设区",x:-386,z:98,type:"landmark",to:null,yaw:-.33324,pitch:.14,door:[-383.5,94]},{name:"A 座",x:0,z:-109,type:"class",to:null,yaw:0,pitch:.17,door:[0,-117.85]},{name:"B 座",x:23,z:-46,type:"study",to:null,yaw:0,pitch:.2,door:[23,-50]},{name:"C 座",x:-12,z:-18,type:"gallery",to:null,yaw:-2.55359,pitch:.18,door:[-10,-14.5]},{name:"数学与统计学院",x:362,z:238.5,type:"math",to:null,yaw:-1.17471,pitch:.24,door:[365.5,237]},{name:"物理学院",x:349,z:207,type:"physics",to:null,yaw:-1.1842,pitch:.24,door:[352.5,205.5]},{name:"往麓南 · 清水路",x:-356,z:-517,type:"lunan",to:"lunan",yaw:0,pitch:-.035,door:[-356,-521]},{name:"建筑与艺术学院",x:352.5,z:88.5,type:"art",to:null,yaw:-1.19746,pitch:.22,door:[366.72,82.93]}]},{id:"lunan",name:"麓南校区",bounds:[-324,384,-577,505],places:[{name:"半月湖",x:172,z:-162.5,type:"landmark",to:null,yaw:.93737,pitch:.02,door:[169,-162.5]},{name:"文法楼",x:98,z:-145,type:"class",to:null,yaw:2.973,pitch:.095,door:[97.5,-141]},{name:"荷风亭",x:165,z:-222,type:"cafe",to:null,yaw:2.5346,pitch:.006,door:[162.5,-218.5]},{name:"升华园",x:-179,z:61,type:"landmark",to:null,yaw:-1.15257,pitch:.025,door:[-175.5,59.5]},{name:"楚怡路",x:91,z:-299,type:"library",to:null,yaw:-.4869,pitch:.095,door:[93,-302.5]},{name:"南校体育场",x:201,z:-45,type:"range",to:null,yaw:-.93911,pitch:.025,door:[204,-47.5]},{name:"往岳麓山 · 楚怡路",x:43,z:-557,type:"yuelu",to:"yuelu",yaw:.09967,pitch:-.03,door:[42.5,-561]},{name:"往潇湘 · 升华园南",x:0,z:373,type:"xiaoxiang",to:"xiaoxiang",yaw:2.45586,pitch:-.04,door:[-2.5,376]},{name:"第二教学楼",x:154,z:-285,type:"study",to:null,yaw:0,pitch:.18,door:[154,-289.5]}]},{id:"tianxin",name:"天心校区",bounds:[-421,415,-467,468],places:[{name:"铁路园",x:116,z:-58,type:"landmark",to:null,yaw:1.5708,pitch:.047,door:[112,-58]},{name:"世纪楼",x:-73.5,z:-84,type:"class",to:null,yaw:0,pitch:.34,door:[-73.5,-88]},{name:"西大门",x:-346.5,z:-91.5,type:"gate",to:null,yaw:-1.56541,pitch:.19,door:[-342.5,-91.5]},{name:"图书馆",x:-97,z:-92,type:"library",to:null,yaw:3.14159,pitch:.22,door:[-97,-88]},{name:"梧桐路",x:5,z:-93,type:"cafe",to:null,yaw:-1.55691,pitch:.03,door:[9,-93]},{name:"田径场",x:-271,z:-247,type:"range",to:null,yaw:1.31824,pitch:.06,door:[-275,-248]}]},{id:"xinglin",name:"杏林校区",bounds:[-247,250,-223,229],places:[{name:"福庆楼",x:129,z:86,type:"landmark",to:null,yaw:.01538,pitch:.176,door:[129,82]},{name:"南门",x:146,z:211.5,type:"gate",to:null,yaw:.06886,pitch:.116,door:[145.5,207.5]},{name:"文化长廊",x:76,z:72,type:"cafe",to:null,yaw:.1566,pitch:.04,door:[75.5,68]},{name:"湘雅图书馆",x:-18,z:-27.5,type:"library",to:null,yaw:.80769,pitch:.208,door:[-21,-30.5]},{name:"孝骞楼",x:125.5,z:-76,type:"class",to:null,yaw:-3.13604,pitch:.2,door:[125.5,-72]},{name:"湘雅四贤",x:-7.5,z:-87,type:"landmark",to:null,yaw:-.02499,pitch:.1,door:[-7.5,-91]},{name:"田径场",x:-97,z:130,type:"range",to:null,yaw:3.07352,pitch:.044,door:[-97.5,134]}]},{id:"kaifu",name:"开福校区",bounds:[-282,284,-231,463],places:[{name:"湘雅校门",x:-55.5,z:220,type:"gate",to:null,yaw:-.10208,pitch:.113,door:[-55,216]},{name:"孝骞楼",x:69,z:87,type:"class",to:null,yaw:-.12435,pitch:.22,door:[69.5,83]},{name:"福庆礼堂",x:157,z:66,type:"library",to:null,yaw:2.1079,pitch:.19,door:[153.5,68]},{name:"湘雅红楼",x:21.5,z:428.5,type:"landmark",to:null,yaw:-.2321,pitch:.137,door:[22.5,424.5]},{name:"湘雅路",x:-50,z:178,type:"cafe",to:null,yaw:3.01189,pitch:.08,door:[-50.5,182]},{name:"林荫道",x:-54,z:144,type:"range",to:null,yaw:.0294,pitch:.03,door:[-54,140]}]}];var F0={map:"M3 5 9 3 15 6 21 4v15l-6 2-6-3-6 2ZM9 3v15m6-12v15",nav:"M20.6 3.4 3 10.7l7.3 3 3 7.3z",pin:"M19 9.6C19 15 12 21 12 21S5 15 5 9.6a7 7 0 1 1 14 0ZM14.5 9.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",cross:"M6 6l12 12M6 18 18 6",plus:"M5 12h14M12 5v14",minus:"M5 12h14",down:"m6 9 6 6 6-6",forward:"M4 12h15m-6-6 6 6-6 6",next:"m9 6 6 6-6 6",tick:"m4.5 12 5 5 10-10",ok:"M21 12a9 9 0 1 1-9-9q2.5 0 4 1M8 11l4 4 9-10",full:"M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5",exit:"M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5",locate:"M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM12 2v3m0 14v3M2 12h3m14 0h3m-7 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",sound:"M11 4 6 9H3v6h3l5 5ZM15 8q4 4 0 8M18 5q6.8 7 0 14",mute:"M11 4 6 9H3v6h3l5 5ZM15 10l5 5m-5 0 5-5",sun:"M16.4 12a4.4 4.4 0 1 1-8.8 0 4.4 4.4 0 0 1 8.8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",rain:"M5.3 14A4.4 4.4 0 0 1 6 5.6a6.5 6.5 0 0 1 12.2 2.8 3.2 3.2 0 0 1 .6 6.3M9 14l-1.5 5m6-5-2 7M17 16l-1 3",snow:"M12 2v20m-3-18 3 3 3-3M9 20l3-3 3 3M3 7l18 10M3 17 21 7M3 10l4-1-1-4M18 19l-1-4 4-1M3 14l4 1-1 4M18 5l-1 4 4 1",sunset:"M2 17h20M6 21h12M6 14a6 6 0 0 1 12 0M12 3v2M4 6l2 2m12 0 2-2M2 12l1.5.5M22 12l-1.5.5",moon:"M20.7 13.4A9.1 9.1 0 0 1 10.6 3.3a9 9 0 1 0 10.1 10.1ZM18 2v6m-3-3h6",storm:"M6 16H5a4.1 4.1 0 0 1 .7-8.2 6.5 6.5 0 0 1 12.5.2A4 4 0 0 1 19 16h-2m-4-6-4 6h5l-4 6",clock:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 6v6l4 2",tune:"M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm8 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z",view:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Zm13 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",mouse:"M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0ZM12 6v4",help:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 9.5a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1-1.5 2.1m0 2.6v.2",key:"M2 5h20v14H2ZM5 9h.4m3 0h.4m3 0h.4m3 0h.4m3 0h.4m-14 3h.4m3 0h.4m3 0h.4m3 0h.4m3 0h.4M8 15h8",coin:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 8l3 4 3-4M9 12h6m-6 3h6m-3-3v5",stamp:"M8 6.5a4 4 0 1 1 8 0c0 2-1.8 3.6-1.8 5.5H18q3 0 3 3v2H3v-2q0-3 3-3h3.8C9.8 10.1 8 8.5 8 6.5ZM5 21h14",target:"M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 9-9m-4 1v3h3",talk:"M20 13a5 5 0 0 1-5 5h-4l-6 3 .8-4A5 5 0 0 1 3 13V9a5 5 0 0 1 5-5h7a5 5 0 0 1 5 5ZM7.5 11h.3m3.6 0h.3m3.6 0h.3",bike:"M8 17a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM22 17a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM4 12h4l2 4h2q4 0 4-7L15 5h-3M4 8h5",scanner:"M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5M2 12h20",camera:"M3 7h4l2-3h6l2 3h4v13H3Zm13 6a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z",coffee:"M3 9h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6Zm14 1h1a3 3 0 1 1 0 6h-1M6 3v2m4-2v2m4-2v2",flash:"M7 3h10v4l-2 4v10H9V11L7 7Zm0 4h10m-5 6v2",book:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",gate:"M2 7h20M4 4h16M2 20h4V7H3v13m19 0h-4V7h3v13M7 7v4h10V7",art:"M2 8l10-5 10 5ZM4 11v7m5-7v7m6-7v7m5-7v7M2 21h20",leaf:"M5 17C1 7 12 8 20 3c2 11-3 20-13 16M3 21l12-10",home:"M3 11 12 3l9 8m-16-1v10h5v-6h4v6h5V10",flag:"M5 22V4q3-2 7 0t7 0v10q-3 2-7 0t-7 0"},Re=(n,t=20)=>`<svg aria-hidden="true" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="${F0[n]||F0.pin}"/></svg>`,B0=`<svg class="r-logo" viewBox="0 0 52 52" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">
 <path d="M3 14L17 20 33 14 48 20V45L33 39 17 45 3 39ZM17 20v25m16-31v25" stroke="currentColor" stroke-width="2.25"/>
 <path d="M32 3a10 10 0 0 0-10 10c0 7 10 16 10 16s10-9 10-16A10 10 0 0 0 32 3Z" fill="var(--mint)"/><circle cx="32" cy="13" r="4.3" fill="#123445"/></svg>`,Gf={晴日:"sun",晚霞:"sunset",雨夜:"rain",飘雪:"snow",极光:"moon",雷暴:"storm"},Hf=["收起","扫描仪","AK47","运动手枪","相机","饮品"],Wf=["流畅","均衡","精致"],Sr=n=>String(n??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Yu=n=>String(n).padStart(2,"0"),Xf=n=>Math.round(n*60)%1440,wl=n=>Yu(Math.floor(n/60))+":"+Yu(n%60),ki=(n,t,e)=>Math.min(e,Math.max(t,n)),qf=n=>n>999?(n/1e3).toFixed(1)+" km":Math.round(n)+" m";function He(n,t){t=String(t??""),n.textContent!==t&&(n.textContent=t)}function Mo(n,t,e){n.classList.contains(t)!==!!e&&n.classList.toggle(t,!!e)}function Xn(n,t){n.hidden!==!!t&&(n.hidden=!!t)}function ks(n,t){Mo(n,"r-active",t),n.getAttribute("aria-pressed")!==String(!!t)&&n.setAttribute("aria-pressed",!!t)}var Ke=(n,t,e,i="")=>`<button type="button" data-cmd="${n}" class="${i}" aria-label="${Sr(t)}" title="${Sr(t)}">${e}</button>`,Wi=n=>`<kbd>${Sr(n)}</kbd>`;function ev(n){let t={art:"手作",math:"建模",physics:"实验",studio:"排练",gallery:"展览",study:"自习",lunan:"通行",yuelu:"通行",xiaoxiang:"通行",class:"教室",library:"阅览室",range:"靶场",cafe:"咖啡店"}[n.type];return t?"<em>"+t+"</em>":""}function nv(n){return{gate:"gate",class:"book",library:"book",range:"target",cafe:"coffee",park:"leaf",shop:"coffee",pond:"leaf",garden:"leaf",sport:"target",stadium:"target",home:"home"}[n?.type]||(/门/.test(n?.name)?"gate":/湖|塘|池|亭|山|坡|桥|滨水/.test(n?.name)?"leaf":"art")}var Tl=(n,t,e)=>`<header class="r-titlebar"><span class="r-title-icon">${Re(n,23)}</span><h2>${t}</h2><small>${e}</small>
  ${Ke("close","关闭 (Esc)",Wi("Esc")+Re("cross"),"r-exit")}</header>`;function iv(n){let t=["#489fdd","#855080","#243753","#738fa8","#202953","#28334a"][n],e=["#c4e9fc","#ff9c5e","#466789","#e2edf3","#5987ad","#8985a1"][n],i='<path d="M15 31q13-6 21-5c5-9 11-2 18-2 11 0 14 4 18 7M110 22q20-5 32-2l22 2" fill="white" opacity=".5"/>',r=n===3,s=n===2||n===5,o=Array.from({length:38},(a,c)=>{let l=(41*c+33+c*c*8)%164,h=(c*89+23)%76;return s?`<path d="M${l} ${h}l-4 9" stroke="#bfe8ff" stroke-width=".8"/>`:`<circle cx="${l}" cy="${h}" r="${r?c%3*.7+.5:.65}" fill="white"/>`}).join("");return`<svg class="r-sketch" viewBox="0 0 164 96" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><defs>
    <linearGradient id="shine${n}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${t}"/><stop offset=".6" stop-color="${e}"/></linearGradient>
    ${n===4?'<linearGradient id="curtain" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#6efde2" stop-opacity=".1"/><stop offset="1" stop-color="#60ffbb"/></linearGradient>':""}</defs>
    <rect width="164" height="96" fill="url(#shine${n})"/>
    ${n===0||n===1?`<circle cx="41" cy="${n?40:25}" r="12" fill="#fff5d8"/>${i}`:""}
    ${n===4?'<path d="M-10 38C50 73 80-33 169 39V-1H-10Z" fill="url(#curtain)" opacity=".88"/><path d="M-10 29C60 43 110 0 164 42V-1H-10Z" fill="url(#curtain)" opacity=".5"/>':""}
    ${n===5?'<path d="M60 0 35 32l12-2-10 23 21-29-14 2L63 0Z" fill="#eefbff"/>':""}
    <path d="M-1 36 18 38 40 52 63 44 86 50 118 27 129 32 143 25 165 32V97H0Z" fill="${r?"#91aac0":"#23415d"}" opacity=".58"/>
    <path d="M0 45Q30 60 50 59Q80 68 100 50Q130 42 165 46V96H0Z" fill="${r?"#b6cedb":"#1f3242"}"/>
    <g fill="${r?"#63778d":"#182a38"}">
      <path d="M87 58v-16l-6-2h41l-6 2v16h-3V42H90v16zM96 40v-8h11v8h-2v-5h-7v5z"/>
      <path d="M79 41q14 0 22.5-16 8.5 16 22.5 16l-1.5 1H79zM95 42h13v15H95z"/>
      <path d="M0 56Q35 72 68 59T165 55V96H0Z"/>
    </g>
    <path d="M88 56h27v2H88ZM78 40h47v1H78Z" fill="${r?"#fff":"#293f4a"}"/>
    <g opacity="${r?.96:.55}">${r||s||n===4?o:""}</g>
  </svg>`}function rv(){let n=Array.from({length:36},(t,e)=>`<path transform="rotate(${e*10} 48 48)" d="M48 5v${e%9===0?8:e%3===0?5:2}"/>`).join("");return`<div class="r-optics" hidden>
    <div class="r-thirds"><i></i><i></i><i></i><i></i></div>
    <div class="r-safe"><b></b><b></b><b></b><b></b></div>
    <div class="r-photo-head">
      <div class="r-body-name">${Re("camera",21)}<strong>湘行</strong><span>PNG</span></div>
      <div class="r-photo-where">${Re("pin",17)}<span></span><time></time></div>
    </div>
    <div class="r-exposure">
      <div class="r-focal" title="35 mm 等效焦距"><small>等效焦距</small><span><strong></strong> mm</span></div>
      <div class="r-shoot">
        <i></i><strong></strong><em>滚轮变焦</em><em>按住右键拉近</em>
      </div>
      <div class="r-fold">${Wi("C")}<span>隐藏</span>${Ke("fold","收起相机 (Q)",Wi("Q")+"收起")}</div>
    </div>
    <div class="r-snap" hidden>${Re("tick",16)}已拍摄</div>
    <div class="r-curtain" hidden></div>
  </div>
  <div class="r-meter" hidden>
    <svg viewBox="0 0 96 96" fill="none" stroke="currentColor" aria-hidden="true">
      <circle cx="48" cy="48" r="37" stroke-width=".9" opacity=".35"/>
      <g stroke-width="1.25" opacity=".75">${n}</g>
      <g stroke-width="2.2" stroke-linecap="round" stroke="var(--signal)">
        <path d="M28 38V28h10m20 0h10v10m0 20v10H58m-20 0H28V58"/>
        <circle cx="48" cy="48" r="1.6" fill="var(--signal)" stroke-width="1"/>
      </g>
    </svg>
    <div class="r-surface">
      <div><i></i><span></span></div>
      <div><strong></strong><em>m</em><small></small></div>
    </div>
  </div>`}function sv(n){let t=S=>n.querySelector(S),e=t(".r-hud"),i=t(".r-optics"),r=t(".r-focal strong"),s=t(".r-photo-where span"),o=t(".r-photo-where time"),a=t(".r-shoot strong"),c=t(".r-snap"),l=t(".r-curtain"),h=t(".r-meter"),u=t(".r-surface i"),p=t(".r-surface span"),f=t(".r-surface strong"),g=t(".r-surface small"),y=0,d=0,m="";return S=>{let w=S.item===4,x=S.item===1;if(Xn(i,!w),Xn(h,!x),Mo(e,"r-camera",w),w){let b=ki(Number(S.photoFov)||65,1,175),_=window.innerWidth/Math.max(1,window.innerHeight),R=Math.hypot(36,24)/(2*Math.tan(b*Math.PI/360)*Math.hypot(_,1));He(r,Math.round(R)),He(s,S.place?`${S.campus}　/　${S.place}`:S.campus),He(o,wl(Xf(S.hour))),He(a,S.locked?"左键快门":"左键快门 · 右键锁定"),Mo(i,"r-ready",S.locked);let I=ki(Number(S.shutter)||0,0,1);return y!==I&&(I>y&&(d=performance.now()+950),Xn(l,!I),l.style.opacity=String(.46*I),y=I),Xn(c,performance.now()>d),!0}if(x){let b=S.scan,_=!!b?.label&&Number.isFinite(b.distance)&&b.distance>=0;Mo(h,"r-sampled",_);let R=_&&/^#[a-f0-9]{6}$/i.test(b.color)?b.color.toUpperCase():"";m!==R&&(u.style.backgroundColor=R,m=R),He(p,_?b.label:"未命中表面"),He(f,_?b.distance.toFixed(b.distance<10?2:b.distance<100?1:0):"—"),He(g,R)}return!1}}function ov(){let n=[1,2,3,4,5].map(t=>Ke("item"+t,Hf[t]+" ("+t+")",Wi(t)+`<span>${Hf[t]}</span>`,"r-gear")).join("");return`<div class="r-hud">
    <div class="r-place">${B0}<div><div class="r-campus"><span id="r-campus"></span><i></i><span id="r-mode"></span></div><h1 id="r-place"></h1></div></div>
    <div class="r-objective" hidden>${Re("flag",16)}<span></span></div>
    <div class="r-toolbar">
      ${Ke("settings","时间、天气与画质 (Tab)",'<span id="r-meteo"></span><span id="r-weather"></span><time></time>'+Re("down",15),"r-square r-condition")}
      ${Ke("mute","切换声音",Re("sound"),"r-square r-audio")}
      ${Ke("fullscreen","切换全屏",Re("full"),"r-square r-full")}
      ${Ke("help","查看操作 (H)",Re("help"),"r-square r-help")}
      ${Ke("playmenu","校园玩法 (P)",Re("flag")+"<span>玩法</span>"+Wi("P"),"r-square r-mapbtn")}
      ${Ke("map","校园地图 (M)",Re("map")+"<span>导航</span>"+Wi("M"),"r-square r-mapbtn")}
    </div>
    <div class="r-status"><div id="r-money">${Re("coin",16)}<b></b></div><div id="r-count">${Re("stamp",16)}<b></b></div></div>
    <div class="r-mark" hidden>${Re("pin",20)}<span></span><small></small></div>
    <div class="r-combat" hidden>${Re("target")}<span></span></div>
    <div class="r-reticle" hidden></div>${rv()}
    <div class="r-bottom">
      <div class="r-hint">${Re("mouse",16)}<span id="r-how"></span><i></i><span id="r-move">WASD 移动</span><i></i>${Ke("view","切换人称 (V)","V 切换视角")}<i></i>${Ke("help","操作指南 (H)","H 操作")}</div>
      <div class="r-bar">${n}<i></i>${Ke("item0","收起道具 (Q)",Wi("Q")+"<span>收起</span>","r-gear")}
        <div class="r-light">${Wi("F")+Re("flash",17)}<span>照明</span></div></div>
    </div>
    <div class="r-readout" hidden><span id="r-readout-title"></span><div><strong></strong><small></small></div></div>
    ${Ke("interact","互动 (E)",Wi("E")+"<span></span>","r-prompt")}
  </div>`}function av(){let n=Array.from({length:18},(t,e)=>`<path d="M-50 ${255-e*8} C 259 ${585-e*16} 496 ${46-e*6} 1010 ${320-e*16} S1350 ${304-e*22} 1550 ${260-e*20}"/>`).join("");return`<div class="r-intro" hidden role="status">
    <svg class="r-contours" width="100%" height="100%" viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#64e2cd">
      <g opacity=".11">${n}</g><g transform="translate(1440 820) rotate(180)" opacity=".14">${n}</g>
    </svg>
    <div class="r-wordmark">${B0}<b>湘行</b><strong>ROAM</strong><span>中南大学 · 六校区漫游</span></div>
    <div class="r-progress"><div><span></span><b></b></div><div><i></i></div>
    <p>${Wi("M")}校园地图 ${Wi("G")}叫车 ${Wi("H")}操作指南</p></div>
  </div>`}function lv(){let n=[["玩法 / 空中沙盒","P","L"],["移动","W","A","S","D"],["奔跑","Shift"],["跳跃 / 骑行手刹","空格"],["互动 / 上下车","E"],["叫车 / 车铃","G","B"],["离开室内","X"],["潇湘体育场计时赛","J"],["切换第一、第三人称","V"],["切换照明","F"],["转向","移动鼠标"]],t=[["使用道具 / 拍照","左键"],["保存当前画面","K"],["瞄准 / 临时拉近","右键"],["扫描仪 / 相机 / 饮品","1","4","5"],["AK47 / 运动手枪","2","3"],["换弹 / 收起","R","Q"],["校园地图 / 设置","M","Tab"],["切换天气","N"],["昼夜循环","T"],["隐藏界面 / 操作指南","C","H"],["释放鼠标 / 关闭面板","Esc"]],e=(i,r,s)=>`<section><h3>${Re(i)}${r}</h3>${s.map(([o,...a])=>`<div class="r-bind"><span>${Sr(o)}</span>${a.map(Wi).join("")}</div>`).join("")}</section>`;return`${Tl("key","操作指南","CONTROLS")}
    <div class="r-bindings">${e("bike","移动与骑行",n)}${e("scanner","道具与菜单",t)}</div>
    <div class="r-guide">
      <p>${Re("map")}<span>点击画面锁定鼠标，移动鼠标转向。按 M 选地标导航或传送，下车后可进入室内。</span></p>
        <p>${Re("camera")}<span>按 4 取景，滚轮变焦，左键保存无界面的 PNG 照片，按 Q 收起。</span></p>
      <p>${Re("scanner")}<span>按 1 查看准心处的材质与距离，靠近地标后按左键收集印章。</span></p>
      <p>${Re("target")}<span>AK47 和运动手枪仅有无伤特效，前往运动靶场可挑战计分。</span></p>
    </div>
    <div class="r-actions">${Ke("settings","漫游设置",Re("tune",18)+"漫游设置","r-btn")}${Ke("map","校园地图",Re("map",18)+"校园地图","r-btn r-primary")}</div>`}function cv(){return`${Tl("tune","漫游设置","SETTINGS")}
    <div class="r-controls">
      <h3>${Re("sun",18)}天气</h3>
      <div class="r-cards">${Object.keys(Gf).map((n,t)=>Ke("weather"+t,n,iv(t)+`<span>${n}</span><i>${Re("tick",15)}</i>`,"r-card")).join("")}</div>
      <h3>${Re("clock",18)}时间${Ke("cycle","切换时间流动 (T)","<i></i>昼夜循环","r-cycle")}<time></time></h3>
      <input id="r-hour" type="range" min="0" max="1439" step="1" aria-label="时刻">
      <div class="r-ticks"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>
      <hr>
      <div class="r-choice"><h3>${Re("view",18)}视角</h3><div>${["第一人称","第三人称"].map((n,t)=>Ke("view"+t,n,n)).join("")}</div></div>
      <div class="r-choice"><h3>${Re("tune",18)}画质<small id="r-fps"></small></h3><div>${Wf.map((n,t)=>Ke("quality"+t,n,n)).join("")}</div></div>
      <div class="r-choice">${Ke("mute","切换声音",'<span class="r-vic"></span>音量<small id="r-volume-val"></small>',"r-mute")}
        <input id="r-volume" type="range" min="0" max="100" step="1" aria-label="音量">
      </div>
    </div>
    <div class="r-actions">${Ke("spawn","传送到当前校区的第一个地标",Re("home",17)+"回到出生点","r-btn")}${Ke("help","操作指南",Re("key",18)+"操作指南","r-btn")}</div>`}function uv(){return`${Tl("map","校园地图","CAMPUS MAP")}
    <div class="r-tabs" role="group" aria-label="选择校区"></div>
    <div class="r-map-layout">
      <div class="r-map-world">
        <div class="r-layer"><img class="r-campus-map" draggable="false" alt=""></div>
        <div class="r-player" hidden><i></i></div>
        <div class="r-markers"></div>
        <div class="r-compass"><b>N</b><svg width="20" height="24" viewBox="0 0 20 24" aria-hidden="true"><path d="M10 1 2 22l8-6Z" fill="#8ef5db"/><path d="M10 1 18 22l-8-6Z" fill="#e9fffa"/></svg></div>
        <div class="r-scale"><b></b><span></span></div>
        <div class="r-map-controls">
          ${Ke("locate","回到我的位置",Re("locate",19))}
          ${Ke("fit","校区全览",Re("full",19))}
          ${Ke("in","放大",Re("plus",20))}
          ${Ke("out","缩小",Re("minus",20))}
        </div>
        <div class="r-you"><i></i>我的位置</div>
          <small class="r-source">© OpenStreetMap contributors · ODbL 1.0</small>
      </div>
      <aside>
        <h3>地标<span id="r-sum"></span></h3>
        <div class="r-places"></div>
        <div class="r-destination"><strong></strong><span></span></div>
        <div class="r-actions">${Ke("nav","开始导航",Re("nav",17)+"导航","r-btn")}${Ke("teleport","传送到选中地标","传送"+Re("forward",18),"r-btn r-primary")}</div>
      </aside>
    </div>`}function hv(n,t,e){let i=T=>n.querySelector(T),r=T=>[...n.querySelectorAll(T)],s=i(".r-map-world"),o=i(".r-campus-map"),a=i(".r-player"),c,l=-1,h=[],u=[],p=[],f=1,g=0,y=0,d=1,m=1,S=1,w=null,x=t().campuses,b=T=>T.bounds;function _(T,N){return[(T-g)*d+m/2,(N-y)*d+S/2]}function R(T,N,U){T.style.transform=`translate3d(${Math.round(N)}px,${Math.round(U)}px,0)`}function I(){if(!c)return;let T=t(),N=c.id===T.id;Xn(a,!N),Xn(i(".r-you"),!N),N&&(R(a,..._(T.x,T.z)),a.firstElementChild.style.transform=`rotate(${-T.yaw}rad)`);let U=c.places[l];U&&He(i(".r-destination span"),N?"距你 "+qf(Math.hypot(T.x-U.x,T.z-U.z)):"跨校区")}function M(){if(!c)return;m=s.clientWidth,S=s.clientHeight;let[T,N,U,tt]=b(c),rt=N-T,Ct=tt-U;if(d=ki(Math.min((m-64)/rt,(S-66)/Ct),.001,500)*f,m<=1||S<=1)return;g=rt*d<m*.67?(T+N)/2:ki(g,T+m*.27/d,N-m*.27/d),y=Ct*d<S*.67?(U+tt)/2:ki(y,U+S*.27/d,tt-S*.27/d),o.style.width=rt*d+"px",o.style.height=Ct*d+"px",R(i(".r-layer"),..._(T,U));let ft=c.places.map(H=>_(H.x,H.z)),j=ft.map(([H,dt])=>[H,dt]),at=m>420?36:33,J=m>425?62:45;for(let H=0;H<20;H++){let dt=!1;if(j.forEach((k,Kt)=>{f===1&&(k[0]=ki(k[0],20,m-20),k[1]=ki(k[1],20,S-20),k[1]>S-194&&k[0]>m-J-18&&(k[0]=m-J-18));for(let Nt=Kt+1;Nt<j.length;Nt++){let q=j[Nt],wt=k[0]-q[0],yt=k[1]-q[1],Tt=Math.hypot(wt,yt);if(Tt<at-.01){let ot=(at-Tt)/2,At=Tt?ot*wt/Tt:ot,pt=Tt?ot*yt/Tt:0;k[0]+=At,k[1]+=pt,q[0]-=At,q[1]-=pt,dt=!0}}}),!dt)break}let ht=(H,dt,k,Kt,Nt)=>j.some(([q,wt],yt)=>Nt!==yt&&q>H-17&&q<H+k+17&&wt>dt-17&&wt<dt+Kt+17);j.forEach(([H,dt],k)=>{let Kt=h[k],Nt=Kt.querySelector("em"),q=Kt.querySelector("span");R(Kt,H,dt);let wt=ft[k][0]-H,yt=ft[k][1]-dt,Tt=Math.hypot(wt,yt);Xn(Nt,Tt<11),Tt>=11&&(Nt.style.transform=`rotate(${Math.atan2(yt,wt)}rad) scaleX(${Tt})`);let ot=c.places[k].name.length*14+28,At=30,pt=ki(H-ot/2,5,Math.max(5,m-ot-5)),Jt=[[pt,dt-55],[pt,dt+25],[H+25,dt-15],[H-ot-25,dt-15]],[le,Me]=Jt.find(([V,L])=>L>2&&L+At<S-2&&V>2&&V+ot<m-2&&!ht(V,L,ot,At,k)&&!(V+ot>m-J&&L>S-185))||Jt[dt<60?1:0];q.style.left=le-H+13+ot/2+"px",q.style.top=Me-dt+13+"px"}),I();let lt=[1,2,5,10,20,25,50,100,200,250,500,1e3,2e3].filter(H=>H*d<Math.min(110,m*.25)).pop()||1;i(".r-scale b").style.width=lt*d+"px",He(i(".r-scale span"),qf(lt)),i('button[data-cmd="in"]').disabled=f>=6,i('button[data-cmd="out"]').disabled=f<=1}function v(T,N=m/2,U=S/2){let tt=ki(f*T,1,6),rt=tt/f;g+=(N-m/2)/d*(1-1/rt),y+=(U-S/2)/d*(1-1/rt),f=tt,f<=1?E():M()}function E(){let[T,N,U,tt]=b(c);g=(T+N)/2,y=(U+tt)/2,f=1,M()}function B(T,N=!1){l=T;let U=c.places[T];if(!U)return;h.forEach((Ct,ft)=>ks(Ct,ft===T)),u.forEach((Ct,ft)=>ks(Ct,ft===T)),He(i(".r-destination strong"),U.name);let tt=i(".r-places"),rt=u[T];(rt.offsetTop<tt.scrollTop||rt.offsetTop+rt.offsetHeight>tt.scrollTop+tt.clientHeight)&&(tt.scrollTop=rt.offsetTop-tt.clientHeight/2+rt.offsetHeight/2),N&&f>1&&(g=U.x,y=U.z),M()}function G(T){let N=t(),U=x.findIndex(j=>j.id===T);c=x[Math.max(0,U)];let tt=c.id===N.id;p.forEach((j,at)=>ks(j,at===U)),o.alt=c.name+"地形与建筑",o.src=`data/${encodeURIComponent(c.id)}.png`;let rt=c.places||[];He(i("#r-sum"),`已收集 ${rt.filter(j=>j.collected).length} / ${rt.length}`),i(".r-places").innerHTML=rt.map((j,at)=>Ke("dest"+at,j.name,Re(nv(j),17)+`<span>${Sr(j.name)}</span>${ev(j)}`+(j.collected?Re("ok",16):`<small>${Yu(at+1)}</small>`),"r-row"+(j.collected?" r-done":""))).join(""),i(".r-markers").innerHTML=rt.map((j,at)=>Ke("dest"+at,j.name,`<em></em><i>${j.collected?Re("tick",15):Yu(at+1)}</i><span>${Sr(j.name)}</span>`,"r-point"+(j.collected?" r-done":""))).join(""),u=r(".r-row"),h=r(".r-point"),l=-1,E();let Ct=0,ft=1/0;tt&&rt.forEach((j,at)=>{let J=Math.hypot(j.x-N.x,j.z-N.z);J<ft&&(Ct=at,ft=J)}),B(Ct)}function z(T){let N=t();T.startsWith("zone")&&G(x[+T.slice(4)].id),T.startsWith("dest")&&B(+T.slice(4),!0),T==="in"&&v(1.45),T==="out"&&v(1/1.45),T==="fit"&&E(),T==="locate"&&(c.id!==N.id&&G(N.id),f=2.5,g=N.x,y=N.z,M()),(T==="teleport"||T==="nav")&&l>=0&&e(T,{campus:c.id,index:l})}i(".r-tabs").innerHTML=x.map((T,N)=>Ke("zone"+N,T.name,`${T.id===t().id?"<i></i>":""}<span>${Sr(T.name)}</span>`)).join(""),p=r(".r-tabs button"),G(t().id),s.addEventListener("wheel",T=>{T.preventDefault(),T.stopPropagation();let N=s.getBoundingClientRect();v(Math.pow(1.22,-Math.sign(T.deltaY)),T.clientX-N.left,T.clientY-N.top)},{passive:!1}),s.addEventListener("pointerdown",T=>{T.target.closest("button")||T.button!==0||(s.setPointerCapture(T.pointerId),w=[T.clientX,T.clientY,g,y,T.pointerId],Mo(s,"r-moving",!0))}),s.addEventListener("pointermove",T=>{!w||w[4]!==T.pointerId||(g=w[2]-(T.clientX-w[0])/d,y=w[3]-(T.clientY-w[1])/d,M())}),s.addEventListener("lostpointercapture",()=>{w=null,Mo(s,"r-moving",!1)});let $=new ResizeObserver(M);return $.observe(s),{onCommand:z,dispose(){$.disconnect()},current:I}}function O0(n){let t=document.createElement("div");t.id="roam-ui",t.innerHTML=ov()+`<div class="roam-panels" hidden><div class="r-panel" role="dialog" aria-modal="true" tabindex="-1"></div></div>
    <div class="r-toast" role="status" hidden>${Re("ok",20)}<span></span></div>`+av(),document.body.appendChild(t);let e=Y=>t.querySelector(Y),i=e(".r-hud"),r=e(".roam-panels"),s=e(".r-panel"),o=e(".r-intro"),a=e(".r-toast"),c=sv(t),l=e(".r-reticle"),h=e("#r-weather"),u=e("#r-meteo"),p=e(".r-toolbar time"),f=e(".r-audio"),g=e(".r-full"),y=e("#r-campus"),d=e("#r-mode"),m=e("#r-place"),S=e(".r-objective"),w=e(".r-objective span"),x=e(".r-mark"),b=e(".r-mark span"),_=e(".r-mark small"),R=e("#r-money b"),I=e("#r-count b"),M=e("#r-how"),v=e("#r-move"),E=[...t.querySelectorAll(".r-gear")],B=e(".r-light"),G=e(".r-prompt"),z=e(".r-prompt span"),$=e(".r-combat"),T=e(".r-combat span"),N=e(".r-readout"),U=e("#r-readout-title"),tt=e(".r-readout strong"),rt=e(".r-readout small"),Ct=e(".r-progress i"),ft=e(".r-progress span"),j=e(".r-progress b"),at=Object.keys(Gf),J,ht="",lt=null,H=[],dt,k=!0,Kt=!0,Nt=0,q=-1,wt=null,yt,Tt=-1,ot=!1;function At(){Xn(i,!!ht||!k||!Kt),Xn(r,!ht),Xn(o,Kt)}function pt(){ht&&(lt?.dispose(),lt=null,H=[],ht="",s.innerHTML="",r.className="roam-panels",At())}function Jt(Y,Yt){pt(),ht=Y,L(""),r.className="roam-panels r-"+Y,s.innerHTML=Yt,s.setAttribute("aria-label",s.querySelector("h2")?.textContent||""),At(),s.scrollTop=0,s.focus({preventScroll:!0}),s.animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"translateY(0px)"}],{duration:155,easing:"ease-out"})}function le(){let Y=J,Yt=Xf(Y.hour);He(e(".r-controls time"),wl(Yt)),ks(e(".r-cycle"),Y.cycle);let Ut=e("#r-hour"),$t=e("#r-volume");+Ut.value!==Yt&&(Ut.value=Yt),Ut.setAttribute("aria-valuetext",wl(Yt));let Ht=ki(Math.round(Y.volume*100),0,100);+$t.value!==Ht&&($t.value=Ht),$t.style.setProperty("--volume",Ht+"%");let kt=e(".r-vic");kt.dataset.muted!==String(!Ht)&&(kt.innerHTML=Re(Ht?"sound":"mute",18),kt.dataset.muted=String(!Ht)),He(e("#r-volume-val"),Ht+"%"),He(e("#r-fps"),Y.fps?Math.round(Y.fps)+" FPS":""),t.querySelectorAll(".r-card").forEach((jt,fe)=>ks(jt,at[fe]===Y.weather)),t.querySelectorAll("[data-cmd^=quality]").forEach((jt,fe)=>ks(jt,Y.quality===Wf[fe])),t.querySelectorAll(".r-controls [data-cmd^=view]").forEach((jt,fe)=>ks(jt,Y.first===(fe===0)))}function Me(Y,Yt=J){if(J=Yt,!!Yt)switch(Y){case"games":{let Ut=Yt.flags.slope,$t=Ut?.step??0,Ht=[["charge","bolt","最后一个插座","等到空位，或拔下满电车的插头，给自己的车充电。"],["traffic","bike","下课高峰","跟着车流穿过拥堵路口，骑回升华园。"],["story","leaf","晚风有信","和林遥的四次相遇　·　"+(Ut?.done?"已结局":"第 "+($t+1)+" 幕")+"　·　结局 "+(Ut?.ends?.length||0)+"/3"],["music","sound","草地音乐会","去 D 座排练，听辨旋律，解锁情人坡安可曲。"],["labs","book","开放日","A 座上课、解题、调试光路，或去看展。"],["hill","camera","情人坡小憩","上坡坐看晚霞。可切到第三人称拍合影。"],["route","nav","三校骑行","沿麓山南路、清水路直接跨校区。"],["sky","map","空中沙盒","拖动俯瞰校园，点选建筑飞近。按 L 随时降落。"]];Jt(Y,Tl("flag","校园玩法","CAMPUS LIFE")+'<div class="r-playlist">'+Ht.map(([kt,jt,fe,ie],zt)=>Ke("play."+kt,fe,"<i>"+Re(jt,21)+"</i><span><strong>"+fe+"</strong><small>"+Sr(ie)+"</small></span><b>0"+(zt+1)+"</b>","r-gamecard")).join("")+"</div>");break}case"map":Jt(Y,uv()),lt=hv(s,()=>J,n);break;case"settings":Jt(Y,cv()),le();break;case"help":Jt(Y,lv());break}}function V(Y,Yt,Ut=[]){let $t=Array.isArray(Ut)&&Ut.length?Ut:[{label:"知道了"}];Jt("dialog",Tl("talk",Sr(Y),"")+`<p class="r-line">${Sr(Yt)}</p><div class="r-options">${$t.map((Ht,kt)=>Ke("do"+kt,Ht.label,`<span>${Sr(Ht.label)}</span>`+Re("next",16),"r-btn")).join("")}</div>`),H=$t}function L(Y){if(clearTimeout(dt),!Y||!k&&!ht||J?.item===4&&!ht){Xn(a,!0);return}He(a.lastElementChild,Y),Xn(a,!1);let Yt=ki(String(Y).length*106,2150,5400);a.animate([{opacity:0,transform:"translate(-50%,8px)"},{opacity:1,transform:"translate(-50%,0)"}],{duration:140}),dt=setTimeout(()=>Xn(a,!0),Yt)}function et(Y,Yt=0){Kt=!Y,Kt||(L(""),pt(),He(ft,Y),Yt=ki(Yt,0,1),Ct.style.transform=`scaleX(${Yt})`,He(j,Math.round(Yt*100)+"%")),At()}function Rt(Y){k=!!Y,k||L(""),At(),k&&J&&Pt(J)}function Pt(Y){if(J=Y,!Kt)return;if(ht){let kt=performance.now();kt>=Nt+100&&(Nt=kt,ht==="settings"&&le(),ht==="map"&&lt.current());return}if(!k||c(Y))return;He(y,Y.campus),He(d,Y.seated?.outdoor?"观景中":Y.ride?"骑行中":Y.first?"第一人称":"第三人称"),He(m,Y.place||"自由探索"),He(w,Y.objective),Xn(S,!Y.objective),Y.weather!==yt&&(yt=Y.weather,He(h,Y.weather),u.innerHTML=Re(Gf[Y.weather]||"sun"));let Yt=Xf(Y.hour);Tt!==Yt&&(Tt=Yt,He(p,wl(Yt))),wt!==!Y.volume&&(wt=!Y.volume,f.innerHTML=Re(Y.volume?"sound":"mute"));let Ut=!!document.fullscreenElement;Ut!==ot&&(ot=Ut,g.innerHTML=Re(Ut?"exit":"full")),He(R,Y.coins),He(I,`${Y.stamps} / ${Y.total}`),He(v,Y.item===1&&!Y.room?"左键收集地标":Y.ride?"WASD 骑行":"WASD 移动"),He(M,Y.locked?"鼠标转向　·　Esc 释放":"点击画面锁定鼠标"),He(T,Y.challenge),Xn($,!Y.challenge),q!==Y.item&&(q=Y.item,E.forEach(kt=>ks(kt,kt.dataset.cmd==="item"+Y.item))),Mo(B,"r-active",Y.flashlight);let $t=Y.item===2||Y.item===3;Xn(l,!Y.locked||Y.ride||!$t),Xn(N,!Y.ride&&!$t),N.hidden||(He(U,Y.ride?"骑行速度":Y.room==="range"?Hf[Y.item]:"无伤特效　·　R 换弹"),He(tt,Y.ride?Math.round(Math.abs(Y.speed)*3.6):Y.ammo),He(rt,Y.ride?"km/h":"/ "+Y.reserve)),Xn(G,!Y.prompt),He(z,Y.prompt);let Ht=Y.focus;if(Xn(x,!Ht),Ht){He(b,Ht.label),He(_,qf(Ht.distance));let kt=ki(Ht.x,99,window.innerWidth-99),jt=ki(Ht.y,99,window.innerHeight-80),fe=`translate3d(${Math.round(kt)}px,${Math.round(jt)}px,0) translate(-50%,-130%)`;x.dataset.tr!==fe&&(x.style.transform=fe,x.dataset.tr=fe)}}t.addEventListener("input",Y=>{if(Y.target.id==="r-hour"){let Yt=+Y.target.value;He(e(".r-controls time"),wl(Yt)),n("hour",Yt/60)}Y.target.id==="r-volume"&&(He(e("#r-volume-val"),Y.target.value+"%"),Y.target.style.setProperty("--volume",Y.target.value+"%"),n("volume",+Y.target.value/100))}),t.addEventListener("click",Y=>{if(Y.stopPropagation(),Y.target===r){n("close");return}let Yt=Y.target.closest("button");if(!Yt||Yt.disabled)return;let Ut=Yt.dataset.cmd;if(Ut==="settings"||Ut==="map"||Ut==="help")n("panel",Ut);else if(Ut==="playmenu")n("playmenu");else if(Ut.startsWith("play."))n("play",Ut.slice(5));else if(Ut==="cycle")n("cycle",!J.cycle);else if(Ut==="spawn")n("teleport",{campus:J.id,index:0});else if(Ut==="mute"||Ut==="fullscreen"||Ut==="close"||Ut==="interact"||Ut==="view")n(Ut);else if(Ut.startsWith("view"))J.first!==(Ut==="view0")&&n("view");else if(Ut.startsWith("do")){let $t=H[+Ut.slice(2)]?.run;n("close"),$t?.()}else Ut==="fold"?n("item",0):Ut.startsWith("item")?n("item",+Ut.slice(4)):Ut.startsWith("weather")?n("weather",at[+Ut.slice(7)]):Ut.startsWith("quality")?n("quality",Wf[+Ut.slice(7)]):lt?.onCommand(Ut);Yt.isConnected&&!ht&&Yt.blur()});for(let Y of["mousedown","pointerdown","wheel"])t.addEventListener(Y,Yt=>Yt.stopPropagation());return{update:Pt,open:Me,close:pt,dialog:V,toast:L,loading:et,visible:Rt}}var Al=new X;function sr(n,t,e,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Al.copy(t),Al[i]=0,Al.normalize();let l=.5*o/(o+a),h=1-Al.angleTo(n)/c;return Math.sign(Al[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Fs=class n extends bn{constructor(t=1,e=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new X,l=new X,h=new X(t,e,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,y=new X,d=.5/o;for(let m=0,S=0;m<u.length;m+=3,S+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*d,l.y-=Math.sign(l.y)*d,l.z-=Math.sign(l.z)*d,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*s,u[m+1]=h.y*Math.sign(c.y)+l.y*s,u[m+2]=h.z*Math.sign(c.z)+l.z*s,p[m+0]=l.x,p[m+1]=l.y,p[m+2]=l.z,Math.floor(m/g)){case 0:y.set(1,0,0),f[S+0]=sr(y,l,"z","y",s,i),f[S+1]=1-sr(y,l,"y","z",s,e);break;case 1:y.set(-1,0,0),f[S+0]=1-sr(y,l,"z","y",s,i),f[S+1]=1-sr(y,l,"y","z",s,e);break;case 2:y.set(0,1,0),f[S+0]=1-sr(y,l,"x","z",s,t),f[S+1]=sr(y,l,"z","x",s,i);break;case 3:y.set(0,-1,0),f[S+0]=1-sr(y,l,"x","z",s,t),f[S+1]=1-sr(y,l,"z","x",s,i);break;case 4:y.set(0,0,1),f[S+0]=1-sr(y,l,"x","y",s,t),f[S+1]=1-sr(y,l,"y","x",s,e);break;case 5:y.set(0,0,-1),f[S+0]=sr(y,l,"x","y",s,t),f[S+1]=1-sr(y,l,"y","x",s,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var Sn=Math.PI,dn=Sn/2,So=2*Sn,fv=an.clamp,z0=new X(0,1,0),dv='"Microsoft YaHei UI","Microsoft YaHei","Noto Sans SC",sans-serif',un=(n,t,e,i,r,s,o=600,a="left",c=dv)=>{n.font=o+" "+r+"px "+c,n.textAlign=a,n.textBaseline="middle",n.fillStyle=s,n.fillText(t,e,i)},Se=(n,t,e,i,r,s)=>{n.fillStyle=s,n.fillRect(t,e,i,r)},Xi=(n,t,e,i,r,s,o)=>{n.beginPath(),n.moveTo(t,e),n.lineTo(i,r),n.lineWidth=s,n.strokeStyle=o,n.stroke()},ss=(n,t,e,i,r)=>{n.beginPath(),n.arc(t,e,i,0,So),n.fillStyle=r,n.fill()},Yf=(n,t,e,i=50,r=600)=>(s,o,a)=>{Se(s,0,0,o,a,t),un(s,n,o*.5,a*.51,i,e,r,"center")};function Bs(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e.getContext("2d")}function Os(n){let t=new gi(n.canvas);return t.colorSpace=yn,t.anisotropy=4,t}function V0(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function pv(n){let t=Bs(2048,768),e=t.createLinearGradient(0,0,0,610);e.addColorStop(0,"#77b0dc"),e.addColorStop(.55,"#e6f1f5"),e.addColorStop(.76,"#fdf0cd"),e.addColorStop(1,"#617a4d"),Se(t,0,0,2048,768,e);for(let s=0;s<3;s++){t.beginPath(),t.moveTo(0,760);for(let o=0;o<2064;o+=16)t.lineTo(o,320+32*s+24*Math.sin(o*.012+s)+15*Math.cos(o*.018+s)+8*n());t.lineTo(2048,760),t.fillStyle=["#d4e1e0","#b5c8c6","#98afa5"][s],t.fill()}for(let s=0;s<40;s++){let o=s*57-8,a=273+144*n(),c=46+150*n();Se(t,o,a,c,250,s%3?"#dac9b3":"#e0e3df"),Se(t,o+c-16,a,16,250,"#8d9c9f"),Se(t,o-3,a,c+8,5,"#fff8e7");for(let l=a+10;l<510;l+=15){Se(t,o,l,c-16,9,"#768695");for(let h=o+3;h<o+c-16;h+=9)Se(t,h,l,3,9,"#ded2c4");Se(t,o,l+9,c-16,2,"#fff2d9")}}Se(t,0,520,2048,248,"#adbb8d");let i=(s,o,a,c,l,h)=>{let u=a/180;Xi(t,s,o,s+.02*a,o-a*.8,6*u,"#625548"),Xi(t,s,o,s+.004*a,o-a*.18,7*u,"#dedbd3");for(let p=0;p<27;p++){let f=u*18,g=p*2.4,y=Math.sqrt(n())*a*.36,d=s+Math.cos(g)*y,m=o-a*.72+Math.sin(g)*y*.72;Xi(t,s,o-a*.36,d,m,2*u,"#625548"),ss(t,d,m,f,c);for(let S=0;S<28;S++){let w=n()*So,x=n()*f*1.8,b=Math.cos(w)*x,_=Math.sin(w)*x;ss(t,d+b,m+_,f*(.11+.29*n()),_<-f*.3&&n()>.34?h:_<f*.58?l:c)}}};for(let s=0;s<18;s++)i(s*128+n()*26,522,100+102*n(),"#456653","#8ba15a","#c1be69");for(let s=0;s<11;s++)i(s*214+n()*38,602,164+172*n(),"#294c3d","#5c883f","#9ebc52");n=V0(1479);let r=t.createLinearGradient(0,606,0,768);r.addColorStop(0,"#779590"),r.addColorStop(.47,"#8dafaa"),r.addColorStop(1,"#c1d6d5"),Se(t,0,607,2048,161,r),t.save(),t.globalAlpha=.37;for(let s=0;s<133;s++)t.drawImage(t.canvas,0,604-s,2048,1,(n()-.5)*12,607+s,2048,1);t.restore();for(let s=0;s<1180;s++){let o=609+n()*130;Se(t,n()*2048,o,8+n()*41,.54+n()*.91,s%2?"#d5f1ec55":"#214a4640")}return Se(t,0,739,2048,29,"#b8c39a"),Se(t,0,737,2048,5,"#fdf9e9"),t.filter="blur(1.8px)",t.drawImage(t.canvas,0,0),t.filter="none",Se(t,0,0,2048,768,"#eef5fa73"),Os(t)}function mv(n){let t=Bs(512,128);Se(t,0,0,512,128,"#f3f1eb");for(let e=0;e<510;e++){let i=n()*132-2,r=n()*800-310;t.beginPath(),t.moveTo(r,i),t.bezierCurveTo(r+85,i-2,r+92,i+1,r+265,i-.3),t.lineWidth=.2+n()*1.2,t.strokeStyle=e%2?"#ffffff45":"#62290012",t.stroke()}return Os(t)}var $f=class{constructor(t,e){this.material=t,this.name=e,this.p=[],this.n=[],this.c=[],this.u=[],this.i=[],this.mat=new Ae,this.normal=new Ce,this.pos=new X,this.size=new X,this.v=new X,this.color=new se}add(t,e,i,r,s,o,a,c,l,h){let{p:u,n:p,c:f,u:g,i:y,mat:d,v:m,normal:S}=this,w=t.attributes,x=u.length/3;d.compose(this.pos.set(e,i,r),c,this.size.set(s,o,a)),S.getNormalMatrix(d);let b=this.color.set(l);for(let _=0;_<w.position.count;_++){m.fromBufferAttribute(w.position,_).applyMatrix4(d),u.push(m.x,m.y,m.z),m.fromBufferAttribute(w.normal,_).applyMatrix3(S).normalize(),p.push(m.x,m.y,m.z);let R=this.material.isMeshBasicMaterial?1:.9+.1*m.y;if(f.push(b.r*R,b.g*R,b.b*R),this.material.map){let I=w.uv.getX(_),M=w.uv.getY(_);g.push(h?h[0]+I*h[2]:I,h?h[1]+M*h[3]:M)}}if(t.index)for(let _=0;_<t.index.count;_++)y.push(x+t.index.getX(_));else for(let _=0;_<w.position.count;_++)y.push(x+_)}flush(t){if(!this.p.length)return;let e=new Ge;for(let[r,s,o]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["uv",this.u,2]])s.length&&e.setAttribute(r,new Ee(s,o));e.setIndex(this.i);let i=new ve(e,this.material);i.name=this.name,t.add(i),this.p=this.c=this.u=this.i=this.n=null}};function G0(n="潇湘校区"){let t="library",u=new qe;u.name=n+" · 图书馆";let p=[-26.35,5.6,0],f=[-33+.22,33-.22,-30+.22,30-.22],g=[],y=[],d=[],m=[],S=[],w=[],x=V0(t.length*177+41),b=A=>A[Math.floor(x()*A.length)],_=[],R=[],I=(A,F)=>{A.vertexColors=!0;let Z=new $f(A,F);return _.push(Z),Z},M=I(new Vn({shininess:28,specular:1710618}),"建筑与家具"),v=I(new Ei,"软装与绿植"),E=I(new Vn({map:mv(x),specular:2434081,shininess:19}),"木饰面"),B=I(new Vn({specular:9541273,shininess:70}),"金属"),G=I(new Vn({opacity:.18,transparent:!0,specular:16777215,shininess:45,depthWrite:!1}),"玻璃"),z=I(new Ze({toneMapped:!1}),"灯具"),$=new bn,T=new zn(1,1,1,16),N=new zi(1,12,8),U=new zn(1,1,1,6),tt=new zi(1,7,4),rt=new Mn,Ct=new ir(1,.082,6,24),ft=new zn(1,.72,1,14),j=new Un,at=new Un,J=new On,ht=new X,lt=(A=0,F=0,Z=0)=>A||F||Z?at.setFromEuler(J.set(F,A,Z,"YXZ")):j;function H(A,F,Z,ut,Mt,It,Gt,Zt=0,ce=M,pe=0,Te=0){ce.add($,A,F,Z,ut,Mt,It,lt(Zt,pe,Te),Gt)}function dt(A,F,Z,ut,Mt,It,Gt,Zt,ce=M,pe=0){ce.add(new Fs(ut,Mt,It,1,Gt),A,F,Z,1,1,1,lt(pe),Zt)}function k(A,F,Z,ut,Mt,It,Gt=M,Zt=T){Gt.add(Zt,A,F,Z,ut,Mt,ut,j,It)}function Kt(A,F,Z,ut,Mt,It=M){It.add(N,A,F,Z,ut,ut,ut,j,Mt)}function Nt(A,F,Z,ut,Mt=M,It=U){ht.set(F[0]-A[0],F[1]-A[1],F[2]-A[2]);let Gt=ht.length();Gt<1e-4||(at.setFromUnitVectors(z0,ht.normalize()),Mt.add(It,(A[0]+F[0])/2,(A[1]+F[1])/2,(A[2]+F[2])/2,Z,Gt,Z,at,ut))}function q(A,F,Z,ut,Mt,It=M,Gt=0,Zt=0){It.add(Ct,A,F,Z,ut,ut,ut,lt(Gt,Zt),Mt)}function wt(A,F,Z,ut,Mt,It){let Gt=new Gi(ut,Mt,It,1.75);return Gt.position.set(A,F,Z),u.add(Gt),Gt}function yt(A,F,Z,ut,Mt,It=0,Gt){let Zt={x:Z,z:ut,kind:A,label:F,r:Mt,yaw:It};return Gt&&(Zt.seat=Gt),y.push(Zt),Zt}let Tt=(A,F,Z,ut=0,Mt=!1)=>d.push({seed:A,x:F,z:Z,yaw:ut,sit:Mt}),ot=(A,F,Z,ut)=>g.push([A-Z*.5,A+Z*.5,F-ut*.5,F+ut*.5]),At,pt,Jt,le,Me;function V(A,F,Z,ut,Mt,It,Gt,Zt,ce,pe=0){Jt+Gt+4>2048&&(Jt=4,le+=Me+8,Me=0),(!pt||le+Zt+4>2048)&&(pt=Bs(2048,2048),At=I(new Ze({map:Os(pt),toneMapped:!1,alphaTest:.26}),"室内标识"),Jt=4,le=4,Me=0),pt.save(),pt.translate(Jt,le),pt.beginPath(),pt.rect(0,0,Gt,Zt),pt.clip(),ce(pt,Gt,Zt),pt.restore(),At.add(rt,A,F,Z,ut,Mt,1,lt(It,pe),16777215,[(Jt+.5)/2048,1-(le+Zt-.5)/2048,(Gt-1)/2048,(Zt-1)/2048]),Jt+=Gt+8,Me=Math.max(Me,Zt)}let L=2048,et=Bs(L,L);et.scale(L/66,L/60),et.translate(66/2,60/2);function Rt(A,F,Z,ut,Mt=.4,It=.19,Gt="8,13,16"){et.save(),et.shadowColor="rgba("+Gt+","+Mt+")",et.shadowBlur=It*L/66,et.shadowOffsetX=L*2,Se(et,A-Z/2-132,F-ut/2,Z,ut,"#000"),et.restore()}function Pt(A,F,Z,ut,Mt){et.save(),et.translate(A,F),et.scale(Z,ut);let It=et.createRadialGradient(0,0,.01,0,0,1);It.addColorStop(0,Mt),It.addColorStop(1,"#ffffff00"),Se(et,-1,-1,2,2,It),et.restore()}let Y=3490633,Yt=1646887,Ut=13539666,$t=11975871,Ht=16772548;function kt(A,F,Z=1,ut=0,Mt=14472902,It=!0){k(A,ut+.215*Z,F,.226*Z,.43*Z,Mt,v,ft),k(A,ut+.426*Z,F,.233*Z,.05*Z,Mt,M),k(A,ut+.455*Z,F,.204*Z,.009*Z,4273185,v);for(let Gt=0;Gt<23;Gt++){let Zt=2.39*Gt,ce=.64+x()*.93,pe=.08+(1.63-ce)*.34,Te=Math.sin(Zt)*Z*pe,Ne=Math.cos(Zt)*Z*pe,rn=[A,ut+.41*Z,F],ze=[A+Te*.5,ut+Z*(ce-.094),F+Ne*.5],Fe=[A+Te,ut+Z*ce,F+Ne];Nt(rn,Fe,.006*Z,5793592,v);let hi=ht.set(Fe[0]-ze[0],Fe[1]-ze[1],Fe[2]-ze[2]);at.setFromUnitVectors(z0,hi.normalize()),v.add(tt,...Fe,Z*.076,Z*(.16+x()*.13),Z*.026,at,b([3503437,3892767,8562506,6323764]))}ut===0&&(Rt(A,F,Z*.44,Z*.44,.6,.2),It&&ot(A,F,Z*.53,Z*.53))}function jt(A,F,Z,ut,Mt,It,Gt){H(A,F+It*.5,Z,ut-.008,It-.005,Mt-.007,15391940);for(let Zt of[.002,It-.002])H(A,F+Zt,Z,ut,.004,Mt,Gt);H(A-ut/2+.003,F+It/2,Z,.007,It,Mt,Gt)}function fe(A,F,Z,ut=Y){H(A,F+.01,Z,.34,.018,.231,ut,0,B),H(A,F+.02,Z-.032,.31,.005,.112,Yt);for(let Mt=0;Mt<5;Mt++)H(A,F+.023,Z-.072+Mt*.021,.31,.002,.003,ut);H(A,F+.022,Z+.063,.124,.003,.074,8620428),H(A,F+.128,Z-.134,.34,.217,.015,ut,0,B,-.226),H(A,F+.128,Z-.124,.315,.188,.004,3297121,0,z,-.226);for(let Mt=0;Mt<5;Mt++)H(A-.017,F+.162-.021*Mt,Z-.127+Mt*.0047,.19-Mt%2*.055,.007,.003,Mt%2?15248755:8961740,0,z,-.226)}function ie(A,F,Z,ut){k(A,F+.109,Z,.036,.218,ut,M),k(A,F+.213,Z,.038,.009,$t,B),k(A,F+.233,Z,.037,.034,Yt),k(A,F+.255,Z,.016,.01,Yt)}let zt=16777215,st=16184559,O=13882318,bt=11709859,Et=10856614,Ot=6178358,Lt=12488016,gt=I(new Ei,"白石幕墙"),Qt=I(new Ze({toneMapped:!1}),"柔光与灯槽"),Vt=new zn(1,1,1,72),ue=new Ze({map:pv(x),toneMapped:!1}),ge=I(ue,"山景 · 仅游戏"),Le=3.95,Qe=[-15,-9,-3,3,9,15,21,27],gn=[16579835,16775921,16777210],we=[7358522,12412460,3428187,7900550,3702912,11967350,15721164,9124645,7431253,3882564,15656923,14727798,15068405,16643820,11576985];Se(et,-33,-30,66,60,"#a3a4a0");for(let A=-33;A<33;A+=1.2)for(let F=-30;F<30;F+=1.2)Se(et,A+.008,F+.009,1.185,1.184,b(["#deded9","#e3e2dd","#dbdcd9","#e0e0db","#e4e5e1"]));for(let A=0;A<53e3;A++)Se(et,x()*66-33,x()*60-30,.015+x()*.05,.024,x()>.5?"#63625c23":"#fbf6f04d");for(let A=-29;A<29;A+=3)Pt(-31,A,11,2.9,"#fffefea0");et.save(),et.translate(-33,-30),et.transform(1,-.293,0,1,0,0);let Je=et.createLinearGradient(0,0,14.39,0);Je.addColorStop(0,"#6c737a52"),Je.addColorStop(.77,"#807e7339"),Je.addColorStop(1,"#a29d9300");for(let A=0;A<=40;A++){let F=A%4?.123:.66;Se(et,0,A*1.5-F*.5,14.4,F,Je)}et.restore();for(let A=-14;A<34;A+=6)Pt(A,2,5,8,"#fffaf19f");function Ye(A,F,Z,ut,Mt=.42){ot(A,F,Z,ut),Rt(A,F,Z+.03,ut+.03,Mt,.24),Rt(A,F,Z+.07,ut+.07,Mt*.5,.69)}function ln(A,F,Z=Le,ut=.82,Mt=.82){H(A,Z/2,F,ut,Z,Mt,zt,0,gt),H(A,.063,F,ut+.014,.126,Mt+.014,bt,0,B),H(A,.135,F,ut+.017,.01,Mt+.017,9469286,0,B),Ye(A,F,ut,Mt)}function _n(A,F,Z=Le){H(A,Z-.009,F,1.3,.026,.43,9342344);for(let ut=-4;ut<=4;ut++)H(A,Z-.027,F+ut*.043,1.28,.018,.027,O);k(A+1.35,Z-.035,F,.095,.069,O),k(A+1.35,Z-.076,F,.075,.026,st),k(A+1.35,Z-.095,F,.029,.016,12671563)}function dr(A,F,Z,ut){H(A,F+.55,Z,.031,1.1,ut,13166061,0,G),H(A,F+1.13,Z,.067,.06,ut+.04,Et,0,B),H(A,F+.054,Z,.112,.106,ut,$t,0,B);for(let Mt=0;Mt<=ut;Mt+=1.5)H(A,F+.55,Z-ut/2+Mt,.053,1.11,.042,Et,0,B),H(A,F+.29,Z-ut/2+Mt,.084,.52,.07,$t,0,B)}let en=Bs(128,128);for(let A=0;A<7;A++){let F=59+Math.cos(A*2.4)*(A?38:0),Z=66+Math.sin(A*2.4)*(A?41:0);Xi(en,68,120,F,Z,2,"#9a9780"),en.save(),en.translate(F,Z),en.rotate(A*2.4+.34);let ut=en.createLinearGradient(-24,0,22,0);ut.addColorStop(0,"#9a9e8a"),ut.addColorStop(.48,"#c4c7ba"),ut.addColorStop(.51,"#eef1e8"),ut.addColorStop(1,"#dadcc6"),en.beginPath(),en.moveTo(0,-30),en.bezierCurveTo(22,-13,20,15,0,27),en.bezierCurveTo(-21,14,-21,-18,0,-30),en.fillStyle=ut,en.fill(),en.restore()}let Ft=I(new Ei({map:Os(en),side:An,alphaTest:.36}),"绿植 · 细枝叶");function Xt(A,F,Z,ut=.52){let Mt=[A,ut,F],It=Z;for(let Gt=0;Gt<8;Gt++){let Zt=Gt*2.4,ce=[A+Math.cos(Zt)*It*.24,ut+It*(.26+.19*x()),F+Math.sin(Zt)*It*.24],pe=[A+Math.cos(Zt)*It*(.9+x()*.37),ut+It*(1.34+x()*.57),F+Math.sin(Zt)*It*(.9+x()*.37)],Te=ce.map((Ne,rn)=>Ne+(pe[rn]-Ne)*.54+(rn===1?.09:.27)*It*(x()-.5));Nt(Mt,ce,.031*It,6706244,E),Nt(ce,Te,.021*It,5851969,E),Nt(Te,pe,.011*It,5391157,v);for(let Ne=0;Ne<8;Ne++){let rn=x()*So,ze=.22+x()*.36,Fe=[pe[0]+Math.cos(rn)*It*ze,pe[1]+It*(x()-.41)*.89,pe[2]+Math.sin(rn)*It*ze];Nt(Ne%3?pe:Te,Fe,.005*It,6378040,v);for(let hi=0;hi<47;hi++){let fi=x()*So,Dr=It*.27*Math.sqrt(x()),xs=Fe[0]+Dr*Math.sin(fi),Js=Fe[1]+It*(x()-.5)*.31,ys=Fe[2]+Dr*Math.cos(fi),zo=b([3498058,3895352,5800768,6782774,9218635,3163688,5006639,6918983,9875307]);Ft.add(rt,xs,Js,ys,It*(.117+x()*.055),It*(.127+x()*.051),1,lt(fi,(x()-.5)*Sn,.5-x()),zo)}}}}v.material.side=An,H(-26.5,8.6+.1,0,13.3,.2,60,zt,0,gt),H(-4.5,8.6+.1,0,31,.2,60,st,0,gt),H(16.5,8.6+.1,13,11,.2,34,st,0,gt),H(27.5,8.6+.1,0,11,.2,60,st,0,gt),H(-26.5,8.6/2,30.13,13,8.6,.26,st,0,gt),H(0,4.3,-30.12,66,8.6,.24,st,0,gt),H(33.12,4.3,0,.24,8.6,60,zt,0,gt),H(6.5,4.3,30.12,53,8.6,.24,zt,0,gt);let Bt=(A,F,Z,ut)=>{H(A,4.12,F,Z,.34,ut,st,0,gt),H(A,4.31,F,Z,.04,ut,O)};Bt(-4.5,0,31,60),Bt(16.5,13,11,34),Bt(27.5,0,11,60),H(-20.06,4.18,0,.17,.79,60,zt,0,gt),dr(-20.08,4.44,0,60);for(let A=-27;A<30;A+=6){ln(-19.49,A,8.6,.97,.98),H(-32.67,4.3,A,.65,8.6,.74,15658730,0,gt),Ye(-32.67,A,.65,.74);for(let F=0;F<4;F++){let Z=A-2.25+F*1.5;for(let ut of[2.07,6.4])ut<4&&Z>-3&&Z<3||(H(-32.95,ut,Z,.043,4.18,1.49,13492974,0,G),H(-32.92,ut,Z-.75,.127,4.18,.072,7892834,0,B),H(-32.88,ut+.81,Z,.086,.052,1.51,Et,0,B))}H(-32.84,4.29,A,.31,.41,6,14079440,0,B),A!==0&&H(-32.83,.09,A,.26,.18,6,$t,0,B),H(-14.4,7.06,A,.41,2.79,5.37,6911611);for(let F=0;F<6;F++)H(-14.66,7.06,A-2.5+F,.083,2.82,.067,$t,0,B);H(-15,5.04,A,1.67,1.52,6,13682618,0,E),H(-17.3,8.55,A,.12,.06,5.32,zt,0,z)}for(let A=0;A<2;A++)ge.add(rt,-33.88,5.48,-15+30*A,30,14.85,1,lt(dn),zt);for(let A of[-2.49,2.49]){H(-32.79,1.56,A,.044,3.09,.97,13036284,0,G);for(let F of[-.5,.5])H(-32.79,1.56,A+F,.11,3.12,.058,$t,0,B);H(-32.74,1.27,A,.02,.093,.94,14477289)}H(-32.72,3.61,0,.34,1.16,5.7,14539991),V(-32.54,3.49,0,3.65,.42,dn,688,82,Yf("出  口     EXIT     ｜     返回校园","#3d574e","#fcfef8",42)),yt("exit","离开图书馆",-32,0,1.72,dn);for(let A of[-7.5,-6.28,-5.06,-3.84,3.84,5.06,6.28,7.5])dt(-30.1,.45,A,1.64,.9,.21,.064,$t,B),H(-30.1,.17,A,1.55,.25,.217,8752014,0,B),H(-30.1,.905,A,1.46,.02,.175,3686467,0,B),H(-30.1+.52,1.02,A,.063,.28,.15,Yt,0,B,0,.19),H(-30.1+.554,1.02,A,.011,.24,.125,10012633,0,z,0,.19),H(-30.1+.827,.62,A,.025,.074,.098,2418076,0,z),H(-30.1-.69,.917,A,.16,.012,.14,7591598,0,z),Ye(-30.1,A,1.64,.21);H(-26.5,4.25,-19.24,12.2,8.5,.34,zt,0,gt),Ye(-26.5,-19.24,12.45,.34);for(let A=0;A<6;A++){let F=-31.25+1.9*A;H(F,8.6-.034,6.37,.145,.08,46.63,14802646),H(F,8.6-.081,6.37,.104,.026,46.63,zt,0,z),H(F,3.19,-18.99,.101,6.39,.032,zt,0,z)}for(let A=0;A<20;A++){let F=(A+.5)*dn/20,Z=6.48+2.12*Math.cos(F),ut=-16.945-2.12*Math.sin(F);H(-26.48,Z+.039,ut,12.51,.111,.174,zt,0,gt,-F);for(let Mt=0;Mt<6;Mt++)H(-31.25+1.9*Mt,Z-.067*Math.cos(F),ut+.067*Math.sin(F),.103,.045,.167,zt,0,z,-F)}H(-26.5,3.56,-18.87,6.8,7.12,.2,14201217,0,E),V(-26.5,3.58,-18.752,6.72,7.01,0,608,652,(A,F,Z)=>{let ut=A.createLinearGradient(0,0,0,Z);ut.addColorStop(0,"#dfb57c"),ut.addColorStop(.33,"#fae4c2"),ut.addColorStop(1,"#a67d55"),Se(A,0,0,F,Z,ut);for(let Mt=5;Mt<F;Mt+=7)for(let It=5;It<Z;It+=7)ss(A,Mt,It,1.45+Math.cos(.017*Mt+.01*It),"#866640");for(let Mt=0;Mt<F;Mt+=76)Xi(A,Mt,0,Mt,Z,.9,"#ac8767")}),k(-26.5,.19,-15.2,2.54,.38,O,M,Vt),k(-26.5,.435,-15.2,2.66,.132,zt,M,Vt),k(-26.5,.509,-15.2,2.16,.02,5457195,M,Vt);for(let A=0;A<120;A++){let F=A*2.4,Z=1+1.03*x();v.add(tt,-26.5+Z*Math.sin(F),.543,-15.2+Z*Math.cos(F),.22,.11,.19,j,b([4353848,6386998,4412212]))}Xt(-26.5,-15.2,2.51),ot(-26.5,-15.2,4.84,4.84),Pt(-26.5,-15.2,3.86,3.86,"#221f14ea"),yt("sit","树下静坐",-26.5,-11.99,1.65,Sn,[-26.5,-12.74,Sn]),Tt(18,-12.38,9.31,0),Tt(109,-24.1,-15.06,-dn,!0);let Wt=Bs(2048,1024),te=["中国建筑史","结构力学","古典园林","列车设计","论语","河流地理","湖湘文库","算法","唐诗三百首","长沙志","沉积岩","医学新论","桥梁工程","计算机视觉","材料科学","文学读本","中南大学学报","城市空间","哲学","山水画集"];for(let A=0;A<16;A++){let F=A%4*512,Z=Math.floor(A/4)*256;Se(Wt,F,Z,512,256,"#37271d");let ut=F+6;for(;ut<F+491&&(x()>.96&&(ut+=23),!(ut>=F+491));){let It=Math.min(13+Math.floor(x()*23),F+510-ut),Gt=159+Math.floor(x()*77),Zt=Z+251-Gt,ce=new se(b(we)),pe=ce.r>.48?"#473b2a":"#f2dec3";Se(Wt,ut,Zt,It-1,Gt,"#"+ce.getHexString()),Se(Wt,ut+2,Zt+1,1,Gt-2,"#fffffb40"),Se(Wt,ut+It-3,Zt+1,2,Gt-1,"#18110c45");let Te=0;for(let Ne of b(te))un(Wt,Ne,ut+It/2,Zt+17+16*Te++,Math.min(It-3,14),pe,500,"center");Se(Wt,ut+1,Z+214,It-3,22,"#eee4d5");for(let Ne=0;Ne<3;Ne++)Se(Wt,ut+4,Z+217+Ne*5,It-9,1.8,"#334444");Se(Wt,ut+4,Z+239,It-9,3,pe),ut+=It}let Mt=Wt.createLinearGradient(F,Z,F,Z+256);Mt.addColorStop(0,"#120907dd"),Mt.addColorStop(.32,"#140b0614"),Mt.addColorStop(.77,"#ffffff00"),Mt.addColorStop(1,"#18100644"),Se(Wt,F,Z,512,256,Mt)}let re=I(new Ei({map:Os(Wt)}),"中外文藏书");function ne(A,F,Z,ut=4,Mt=6,It=0,Gt=!0,Zt=!0){let pe=.27+.357*Mt,Te=ut*.865+.055,Ne=Math.cos(Z),rn=Math.sin(Z),ze=(Fe,hi,fi,Dr,xs,Js,ys,zo=E)=>H(A+Ne*Fe+rn*fi,It+hi,F-rn*Fe+Ne*fi,Dr,xs,Js,ys,Z,zo);ze(0,pe/2,0,Te,pe,.049,5980719),ze(0,.083,0,Te,.166,.575,6900014);for(let Fe=0;Fe<=ut;Fe++)ze((Fe-ut/2)*.865,pe/2,0,.055,pe,.693,9069118);for(let Fe=0;Fe<=Mt;Fe++)ze(0,.177+.357*Fe,0,Te,.045,.665,9792844);ze(0,pe-.02,0,Te,.081,.72,6898477);for(let Fe=0;Fe<Mt;Fe++)for(let hi=0;hi<ut;hi++)for(let fi of Zt?[1,-1]:[1]){let Dr=Math.floor(x()*16),xs=(hi-ut*.5+.5)*.865,Js=.36+.357*Fe,ys=fi*(.238+x()*.066);if(re.add(rt,A+Ne*xs+rn*ys,It+Js,F-rn*xs+Ne*ys,.819,.324,1,lt(Z+(fi===-1?Sn:0)),zt,[(Dr%4*512+2)/2048,1-(Math.floor(Dr/4)*256+254)/1024,508/2048,252/1024]),x()>.71){let zo=xs+(x()-.5)*.7;ze(zo,Js-.022,ys,.04,.266,.046,b(we),M),ze(zo,Js-.11,ys+.021*fi,.039,.028,.005,st,M)}}for(let Fe of[-1,1]){let hi=Fe*(Te/2+.003);ze(hi,pe*.67,0,.015,.45,.57,13875858),V(A+Ne*(hi+.011*Fe),It+pe*.67,F-rn*(hi+.011*Fe),.48,.35,Z+Fe*dn,128,94,(fi,Dr,xs)=>{un(fi,"阅 读",Dr/2,20,23,"#563e2c",600,"center"),Xi(fi,8,39,120,39,2,"#766046"),un(fi,b(["文学","人文","科技","自然","艺术","地理"]),Dr/2,64,29,"#503b27",500,"center")})}if(!It&&(Ye(A,F,Math.abs(Ne)*Te+Math.abs(rn)*.7,Math.abs(rn)*Te+Math.abs(Ne)*.7),Gt))for(let Fe of Zt?[1,-1]:[1])yt("read","翻阅馆藏",A+Fe*rn,F+Fe*Ne,Math.max(1.48,Te*.46),Z+(Fe<0?Sn:0))}for(let A of[-24,-12,-6,6,12,18,24]){ne(-19.49,A,-dn,5,10,0,!0,!1),H(-19.04,1.966,A,.17,3.93,5,6178101,0,E),ot(-19.04,A,.17,5);for(let F of[.24,3.84])H(-19.855,F,A,.01,.035,4.31,16770222,0,z)}for(let A of[-19,0,29])for(let F of[-24,-28])kt(F,A===-19?-18.18:A===0?28.84:11.4,.94);V(-26.55,3.8,29.962,8.38,2.25,Sn,890,238,(A,F,Z)=>{un(A,"中 南 大 学 图 书 馆",F/2,91,94,"#574632",500,"center","KaiTi,serif"),un(A,"CENTRAL SOUTH UNIVERSITY LIBRARY",F/2,186,31,"#957251",500,"center","Georgia,serif")});for(let A=0;A<8;A++){let F=-16.3+A*6.43;for(let Z of[-3.3,3.3])H(F,Le-.065,2+Z,6.39,.167,.36,st,0,gt),H(F,Le-.086,2+Z-Math.sign(Z)*.264,6.18,.02,.125,zt,0,z);for(let Z of[-3.11,3.11])H(F+Z,Le-.067,2,.212,.159,6.42,st,0,gt),H(F+Z-Math.sign(Z)*.183,Le-.082,2,.094,.024,6.027,zt,0,z);_n(F+.87,.17);for(let Z of[-2.68,2.68])for(let ut of[-2.6,2.6])k(F+ut,Le-.061,2+Z,.069,.045,Ht,z)}let _t=["信仰","理想","志向","笃学","青春","创新","求真","报国","阅读","明德","厚积","博雅","修身","传承","探索","求知"],P=new Ge;P.setAttribute("position",new Ee([-.5,0,0,.5,0,0,.5,1,0,-.5,.4,0],3)),P.setIndex([0,1,2,2,3,0]),P.computeVertexNormals();let Q=["中南大学","博学","慎思","明辨","笃行","天下","独立","求索","自由","梦想","以人为本","经世致用","认识","知行合一","创新","自强不息","时代","传承","求真","求实","前行"];for(let A=0;A<7;A++)for(let F of[-1,1]){let Z=-14.7+A*6.45,ut=2+F*3.52,Mt=F===1?Sn:0,It=A*2+(F>0?1:0);ln(Z,ut,Le,.92,.83);let Gt=ut-F*.65;dt(Z,1.43,Gt,.962,2.84,.53,.046,16316659);for(let Zt of[-1,1])V(Z+.485*Zt,1.47,Gt,.514,2.7,Zt*dn,74,371,(ce,pe,Te)=>{Se(ce,0,0,pe,Te,"#fff7e6"),un(ce,String(It+1).padStart(2,"0"),pe/2,64,32,"#967a51",400,"center","Georgia, serif");for(let Ne=0;Ne<2;Ne++)un(ce,_t[It][Ne],pe/2,119+Ne*26,24,"#aa976e",500,"center");Xi(ce,37,168,37,322,.9,"#d9ccac")});if(V(Z,1.468,Gt-F*.268,.932,2.73,Mt,195,566,(Zt,ce,pe)=>{let Te=Zt.createLinearGradient(0,0,ce,pe);Te.addColorStop(0,"#fff4db"),Te.addColorStop(.45,"#fffcf7"),Te.addColorStop(1,"#fff0d7"),Se(Zt,0,0,ce,pe,Te);for(let Ne=0;Ne<215;Ne++){let rn=x()*ce,ze=x()*pe;ze>116&&ze<264||un(Zt,b(Q),rn,ze,8+x()*8,b(["#b8a99896","#b7b1a360","#9e897b75"]),500,"center")}un(Zt,_t[It],ce/2,178,57,"#81643c",500,"center","SimSun,serif"),un(Zt,"中 南 大 学 图 书 馆",ce/2,238,13,"#b18d5f",500,"center")}),gt.add(P,Z,.012,Gt-F*.282,.966,1.109,1,lt(Mt),15132388),Ye(Z,Gt,.97,.59),(A%2===1||F<0)&&kt(Z+.984,Gt,1.14,0,zt),Pt(Z,Gt-.42*F,1.71,2.2,"#fff4dc84"),A%2===0&&A<6){let Zt=Z+3.05;H(Zt,.366,ut,2.07,.732,.64,zt),H(Zt,.876,ut,2.044,.311,.601,12049132,0,G);for(let ce=0;ce<3;ce++)jt(Zt-.62+ce*.62,.741,ut,.33,.412,.056,b(we));for(let ce of[-1,1])for(let pe of[-.297,.297])H(Zt+ce,.876,ut+pe,.016,.331,.016,$t,0,B);Ye(Zt,ut,2.08,.64)}}V(32.936,1.972,2,5.9,3.19,-dn,830,456,(A,F,Z)=>{Se(A,0,0,F,Z,"#f7f6ed"),un(A,"L1",54,133,115,"#243f3e",500),un(A,"潇湘校区图书馆",56,242,27,"#37514c",600),un(A,"楼层索引",56,296,31,"#b99565",500),un(A,"FLOOR DIRECTORY",57,336,16,"#957a55",500);let ut=["流通借还、咨询、自助服务","自然科学图书  TP – Z","自然科学图书  N – TN","社会科学图书  I – K","读者自习区、研讨间","社会科学图书  F – H","社会科学图书  A – E、外文图书"];for(let Mt=0;Mt<7;Mt++)Xi(A,302,65+54*Mt,792,65+54*Mt,1,"#b2b4ad"),un(A,"L"+(7-Mt),305,91+54*Mt,24,"#a98758",600),un(A,ut[6-Mt],383,91+54*Mt,23,"#274542",500)});for(let A of[-.5,4.5])kt(31.9,A,1.45,0,zt);function nt(A,F,Z,ut){H(A,3.15,F,3.81,.513,.087,6839114,Z);for(let Mt of[-1,1])k(A+1.42*Mt*Math.cos(Z),3.65,F-1.42*Mt*Math.sin(Z),.009,.57,$t,B);for(let Mt of[-1,1])V(A+Mt*.046*Math.sin(Z),3.159,F+Mt*.046*Math.cos(Z),3.76,.459,Z+(Mt<0?Sn:0),482,58,Yf(ut,"#455551","#f7f4e9",24,500))}nt(-18.27,1.34,-dn,"咨询 · 借还     /     自助服务     /     书庭"),nt(16.68,-3.56,0,"书庭     ·     READING COURT"),nt(2.23,-5,0,"阅览空间     ·     READING ROOM");let it=-12.8,D=8.43;dt(it,.482,D,7.76,.934,1.06,.154,16118764),dt(it,.946,D,7.86,.098,1.14,.046,14139808,E);for(let A=0;A<128;A++)H(it-3.47+A*.0545,.487,D-.548,.026,.664,.039,14272686,0,E);H(it,.175,D-.576,7.061,.027,.017,16768925,0,z),V(it,.56,D-.578,3.4,.38,Sn,525,61,Yf("借  还  ·  咨  询      INFORMATION","#a58259","#fff7e5",28)),Ye(it,D,7.81,1.11),ot(-12.38,9.31,.46,.5),yt("read","办理借阅",it,D-1.07,2.09,Sn);for(let A of[-15.15,-12.8,-10.42])H(A,1.015,D,.27,.031,.197,Y),k(A,1.136,D,.031,.27,Et,B),H(A,1.29,D,.526,.334,.057,Y),H(A,1.298,D+.031,.497,.29,.011,7913682,0,z),H(A,1.007,D+.292,.427,.028,.158,Yt),jt(A-.625,.997,D-.174,.214,.271,.035,b(we)),H(A+.457,1.024,D-.32,.198,.069,.196,Y),H(A+.457,1.062,D-.32,.146,.011,.158,12116929,0,z);for(let A of[-16.24,-9.37])kt(A,D,.37,1,zt,!1);function ct(A,F,Z){let ut=Math.sin(Z),Mt=Math.cos(Z);dt(A,.052,F,.757,.104,.527,.04,Et,B,Z),H(A,.553,F,.568,1,.295,zt,Z),dt(A,1.32,F,.762,.776,.186,.059,O,M,Z),V(A+ut*.099,1.372,F+Mt*.099,.662,.546,Z,220,182,(It,Gt,Zt)=>{Se(It,0,0,Gt,Zt,"#194f51"),un(It,"中南大学图书馆",14,27,16,"#d8e8e5"),un(It,"自助借还",14,72,31,"#faf7eb"),Se(It,15,122,188,39,"#d6c49e"),un(It,"请刷校园卡",110,141,19,"#204740",600,"center")}),H(A+.19*ut,.973,F+.19*Mt,.823,.063,.515,zt,Z),H(A+.23*ut,1.012,F+.23*Mt,.262,.018,.202,Y,Z),H(A+.23*ut,1.024,F+.23*Mt,.19,.009,.133,9625005,Z,z),Ye(A,F,.841,.663),yt("read","自助借阅",A+ut,F+Mt,1.32,Z)}ct(-21.46,9.42,-dn),ct(-21.46,10.83,-dn),ct(-21.46,12.24,-dn),ct(-21.46,-4.83,-dn),ct(-21.46,-6.24,-dn);function vt(A,F,Z){let ut=(Mt,It,Gt,Zt)=>{ss(A,Mt+Gt*.33,It+Gt*.5,Gt*1.05,"#102d23a5");for(let ce=0;ce<28;ce++){let pe=So*x(),Te=Gt*Math.sqrt(x()),Ne=It+Te*Math.cos(pe),rn=Mt+Te*Math.sin(pe),ze=Gt*(.12+x()*.21);ss(A,rn,Ne,ze,Zt),ss(A,rn-ze*.23,Ne-ze*.32,ze*.77,b(["#82ad5088","#4a892f82","#c0d2646a"]));for(let Fe=0;Fe<7;Fe++)ss(A,rn+ze*x(),Ne-ze*x(),ze*.24,b(["#b0b94f66","#46652480","#d7d4796f"]))}};Se(A,0,0,F,Z,"#28432b"),Se(A,0,Z*.2,F,Z*.57,"#b1bfa1"),Se(A,0,Z*.37,F,Z*.24,"#747e79"),Xi(A,0,Z*.486,F,Z*.486,2,"#ffe092"),Xi(A,0,Z*.503,F,Z*.503,2,"#ffe092");for(let Mt=0;Mt<34;Mt++)for(let It of[0,1])Xi(A,Mt*38,Z*(.421+It*.133),Mt*38+17,Z*(.421+It*.133),1.5,"#f5f7ed");for(let Mt=0;Mt<15;Mt++){let It=F*x(),Gt=Z*(.407+.15*(Mt%2));Se(A,It+2,Gt+3,24,12,"#424d47"),Se(A,It,Gt,24,12,b(["#edf2e3","#b7997d","#ca6444","#49535c"])),Se(A,It+4,Gt+1,4,10,"#364242"),Se(A,It+16,Gt+1,4,10,"#364242")}for(let Mt of[0,1])for(let It=0;It<45;It++){let Gt=Z*(.23+.52*Mt)+x()*25-12;ut(F*It/44,Gt,22+x()*16,b(["#346926","#419029","#718f2a","#509233"])),ut(F*It/44,Z*(.11+.77*Mt)+x()*28-14,43+x()*17,b(["#224531","#256428","#528425","#2a7235"]))}Se(A,0,0,F,Z,"#10343125"),un(A,"麓 山 之 夏",F*.048,Z*.18,Z*.091,"#faf8e9",600),un(A,"A  L A N E  I N  S U M M E R",F*.05,Z*.278,Z*.029,"#f9f3df",500)}let K=-6.13;H(K,1.935,29.871,15.08,3.87,.19,16316663),H(K,2.047,29.744,8.44,3.14,.087,7494726),V(K,2.046,29.684,8.31,3.017,Sn,1178,425,vt);for(let A of[-12.17,.01])kt(A,28.44,1.51,0,zt);for(let A of[-16.66,4.31])for(let F of[15.07,20.67,26.27])ne(A,F,A<0?dn:-dn,5,9);function xt(A,F){for(let ut of[.067,.392])H(A,ut,F,.691,.095,.483,16579835);for(let ut of[-.29,.29])H(A+ut,.233,F,.091,.278,.483,16579835);H(A,.019,F,.635,.038,.433,Et),Ye(A,F,.699,.494,.64)}for(let A=0;A<5;A++)for(let F=0;F<8;F++){let Z=K+(F-3.5)*1.256+(F>3?.44:-.44),ut=16.48+A*1.85;xt(Z,ut),A===2&&F===6||A===3&&F===4?Tt(39+F,Z,ut,Sn,!0):(F===3||F===4||F===0||F===7)&&yt("sit","在展区坐下",Z,ut-.659,1.08,Sn,[Z,ut,Sn])}for(let A of[15.7,20.51,25.55])H(-14.23,1.19,A,.332,2.377,1.576,15986922),H(-14.23,.104,A,.791,.21,1.737,O),Ye(-14.23,A,.78,1.751),V(-14.056,1.32,A,1.38,1.863,dn,214,307,(F,Z,ut)=>{let Mt=A<18?0:A<22?1:2;Se(F,0,0,Z,ut,["#36554c","#9f5734","#355461"][Mt]),un(F,"0"+(Mt+1),17,64,74,"#eadcbb",400,"left","Georgia,serif"),un(F,["山水之间","书香校园","湖畔四时"][Mt],18,145,34,"#fdfffe",500),Xi(F,17,176,196,176,1,"#e8f2ea"),un(F,"中南大学  ·  主题摄影展",18,203,15,"#fff3d0",400),un(F,"潇湘校区图书馆",18,268,13,"#fff3d0",400)});function W(A,F,Z,ut=!1){let Mt=ut?8871999:11041099;for(let Gt of[-.186,.186])for(let Zt of[-.191,.191])Nt([A+Gt*1.12,.029,F+Zt*1.12],[A+Gt,.45,F+Zt],.019,ut?Y:Et,B);H(A,.426,F,.487,.066,.486,Mt,0,E);let It=F+Z*.211;for(let Gt of[-.202,.202])Nt([A+Gt,.418,It],[A+Gt,.852,It+Z*.074],.018,Y,B);if(ut)for(let Gt=0;Gt<4;Gt++)H(A,.59+Gt*.087,It+Z*(.02+.014*Gt),.462,.063,.032,Mt,0,E,.15*Z);else H(A,.731,It+Z*.059,.482,.251,.044,10714198,0,E,.17*Z);Ye(A,F,.486,.555,.31)}function mt(A,F,Z){H(A,.726,F,4.42,.084,1.51,13213291,0,E),H(A,.669,F,4.42-.11,.044,1.51-.104,7494199,0,E);for(let It of[-1.989,0,1.989])for(let Gt of[-.57,.57])H(A+It,.33,F+Gt,.083,.66,.078,7758675,0,B);H(A,1.029,F,4.42-.13,.47,.064,13024423),H(A,1.273,F,4.42-.116,.043,.092,10390899);for(let It of[-1.96,1.96])k(A+It,1.258,F,.023,.93,Y,B),k(A+It,.798,F,.084,.04,Y,B);H(A,1.718,F,4.174,.09,.253,10519646,0,B),H(A,1.67,F,4.123,.01,.22,16770723,0,z),Ye(A,F,4.42,1.51);for(let It=-1;It<=1;It++)for(let Gt of[-1,1]){let Zt=A+It*1.418,ce=F+Gt*1.166,pe=Gt>0?0:Sn;W(Zt,ce,Gt),It===0&&Gt===1&&Z%2===0?Tt(28+Z,Zt,ce,pe,!0):It!==0&&yt("sit","落座自习",Zt,ce+Gt*.76,1.076,pe,[Zt,ce,pe]),It===0&&Gt===1?fe(Zt,.77,F+.471):(jt(Zt,.77,F+Gt*.405,.215,.293,.042,b(we)),x()>.61&&jt(Zt+.23,.77,F+Gt*.394,.215,.292,.044,b(we)),H(Zt-.237,.779,F+Gt*.49,.015,.015,.174,Y)),x()>.73&&ie(Zt+.506,.77,F+Gt*.19,b([1787451,16447723,5848111,6594492])),H(Zt,1.01,F+Gt*.042,.142,.059,.013,zt)}}let St=0;for(let A of[-9.7,-16,-22.3])for(let F of[-13.73,-6.93,.19,7.27])mt(F,A,St++);for(let A of[-26,-13.74,-6.95,.19,7.28,27.47])ne(A,-28.872,0,6,8,0,!0,!1);for(let A of[-10.2,-3.26,3.77])for(let F of[-12.82,-19.13,-25.44])ln(A,F);for(let A of[8.93,15.57,22.25,28.99])for(let F of[13.27,19.79,26.32])ne(A,F,dn,5,6);for(let A of[-9.44,-17.2,-25.14])mt(27.6,A,St++);for(let A of[-7,-13,-19,-25,7,14,21,28])A!==-7&&H(-6.24,Le-.031,A,24.84,.066,.113,zt,0,z),H(27.5,Le-.031,A,10.86,.066,.113,zt,0,z);for(let A=-17.72;A<32;A+=2.72){H(A,Le-.024,18.12,.078,.049,22.784,16776952,0,z),(A<10.56||A>22.11)&&H(A,Le-.024,-16.79,.076,.049,25.32,16775660,0,z);for(let F of[12.4,22.78,27.35])k(A+.48,Le-.069,F,.113,.138,st),k(A+.48,Le-.144,F,.072,.025,16771783,z)}for(let A of[-14,-7,0,7,15,22,29])for(let F of[12.11,26.55])_n(A,F);for(let A of[-14,-7,0,7,27])for(let F of[-8.1,-20.18])_n(A,F);let Dt=I(new Ze({toneMapped:!1}),"天光 · 仅游戏");H(16.5,18.03,-17,11.32,.1,26.31,15858687,0,Dt);let qt=Bs(1024,2048);qt.scale(1024/11,2048/26),Se(qt,0,0,11,26,"#403025");for(let A=0;A<55;A++)for(let F=-1;F<5;F++){let Z=.2*A,ut=F*5.2+A%3*1.7;Se(qt,Z+.003,ut,.193,5.189,b(["#87624d","#8b6453","#765139","#8f6a52","#7a5a49","#835f4b"]));for(let Mt=0;Mt<21;Mt++){let It=Z+.007+x()*.178,Gt=ut+x()*5;Xi(qt,It,Gt,It+.008,Gt+.15+x()*.81,.009,Mt%3?"#52381a1c":"#f1e8bc1e")}ss(qt,Z+.043,ut+.068,.012,"#443528"),ss(qt,Z+.164,ut+.068,.012,"#443528")}function ee(A,F,Z,ut,Mt){qt.save(),qt.translate(A-11,F+30),qt.scale(Z,ut);let It=qt.createRadialGradient(0,0,0,0,0,1);It.addColorStop(0,"rgba(27,19,14,"+Mt+")"),It.addColorStop(.42,"rgba(27,19,14,"+Mt*.6+")"),It.addColorStop(1,"rgba(17,12,8,0)"),Se(qt,-1,-1,2,2,It),qt.restore()}for(let A of[11.2,21.8])ee(A,-17,1.3,19,.69);let xe=new ve(new Mn(11,26),new Vn({map:Os(qt),specular:3420980,shininess:39}));xe.rotation.x=-dn,xe.position.set(16.5,.016,-17),xe.name="书庭 · 木地板",u.add(xe);function be(A,F,Z,ut,Mt){let It=Math.cos(Z),Gt=Math.sin(Z),Zt=(pe,Te,Ne,rn,ze,Fe,hi,fi=gt)=>H(A+It*pe+Gt*Ne,Te,F-Gt*pe+It*Ne,rn,ze,Fe,hi,Z,fi),ce=(ut===10?11:26)/ut;for(let pe=0;pe<ut;pe++){let Te=(pe-(ut-1)/2)*ce;Mt&&Math.abs(Te)<2.19||(Zt(Te,1.976,0,ce,3.932,.042,11916510,G),Zt(Te,.125,0,ce,.25,.177,bt),Zt(Te,1.966,-ce*.012,.072,3.94,.165,Y,B),Zt(Te,3.219,0,ce,.083,.13,Y,B));for(let rn=0;rn<3;rn++){let ze=4+rn*4.31;Zt(Te,ze+.93,0,ce-.016,1.839,.174,st),Zt(Te,ze+3.09,-.098,ce-.005,2.439,.037,b([5004900,6979720,6517627,5334643]),B),Zt(Te-ce/2,ze+3.093,-.039,.055,2.461,.094,Y,B),Zt(Te,ze+3.763,-.039,ce,.061,.083,Y,B),Zt(Te,ze+4.309,.073,ce,.142,.35,14802648),Zt(Te,ze+4.122,.031,ce-.021,.033,.032,16768932,z),(pe+2*rn)%6===0&&Zt(Te,ze+3.974,-.055,.7,.046,.036,16772026,z)}Zt(Te,17.421,.018,ce-.016,.826,.227,zt)}if(Mt)for(let pe of[-1,1])Zt(pe*2.284,1.947,.022,.177,3.893,.24,$t,B),Zt(pe*2.993,1.913,.139,1.42,3.79,.04,13756397,G);Zt(0,3.857,0,ut*ce,.174,.39,O),Zt(0,17.877,0,ut*ce,.093,.57,Et)}be(11,-17,dn,20,!1),be(22,-17,-dn,20,!1),be(16.5,-30,0,10,!1),be(16.5,-4,Sn,10,!0),ot(11,-17,.29,26),ot(22,-17,.29,26);for(let A of[12.648,20.352])ot(A,-4,3.296,.39);function he(A,F,Z,ut){ee(A,F,1.641,2.388,.66),ee(A+.64,F-.3,2,1.89,Z?.58:.16);for(let Zt of[-.56,.56])for(let ce of[-.46,.46])ee(A+Zt,F+ce,.146,.171,.64);for(let Zt of[-1,1])for(let ce of[-.206,.206])for(let pe of[-.22,.22])ee(A+ce,F+Zt*.953+pe,.095,.14,.78);H(A,.743,F,1.33,.039,1.12,Y,0,B);for(let Zt=0;Zt<9;Zt++)H(A,.773,F-.51+Zt*.127,1.388,.053,.121,10778451,0,E);for(let Zt of[-.55,.55])for(let ce of[-.451,.451])H(A+Zt,.378,F+ce,.047,.75,.047,Y,0,B);if(Ye(A,F,1.386,1.148),W(A,F-.953,-1,!0),W(A,F+.953,1,!0),yt("sit","坐在书庭",A+ut*.848,F+.986,1.23,0,[A,F+.953,0]),jt(A-.33,.804,F+.26,.221,.271,.031,3232586),ie(A+.36,.804,F+.26,15197918),!Z)return;k(A,1.436,F,.035,2.89,10977621,E),k(A,.06,F,.294,.095,Y,B);let Mt=1.975,It=new co(Mt,.696,10,1,!0),Gt=16445915;v.add(It,A,2.626,F,1,1,1,j,Gt);for(let Zt=0;Zt<10;Zt++){let ce=Zt*So/10,pe=Math.sin(ce)*Mt,Te=Math.cos(ce)*Mt;Nt([A,2.921,F],[A+pe,2.257,F+Te],.014,10651488,E),Nt([A,2.24,F],[A+.49*pe,2.568,F+.49*Te],.011,8218696,E),H(A+Math.sin(ce+Sn/10)*Mt*.951,2.215,F+Math.cos(ce+Sn/10)*Mt*.951,1.224,.134,.012,Gt,ce+Sn/10,v)}k(A,2.994,F,.053,.105,12161382,E)}for(let A of[-1,1]){let F=16.5+A*3.13;he(F,-8.03,A<0,-A),he(F,-12.14,A>0,-A),he(F,-17.19,A<0,-A),he(F,-23.25,A>0,-A);for(let Z of[-6,-14.66,-20.23,-26.69]){let ut=16.5+A*4.45;H(ut,.377,Z,1.041,.684,1.705,6045993,0,E);for(let Mt=0;Mt<5;Mt++)H(ut,.121+.128*Mt,Z,1.086,.108,1.746,9068601,0,E);H(ut,.736,Z,1.08,.046,1.79,12820344,0,E),H(ut,.764,Z,.937,.026,1.623,4207137);for(let Mt=0;Mt<22;Mt++){let It=x()*So,Gt=x()*.47,Zt=ut+Math.cos(It)*Gt,ce=Z+Math.sin(It)*Gt*1.48;for(let pe=-1;pe<=1;pe++)Ft.add(rt,Zt,.906,ce,.342,.48,1,lt(It+pe*.5,.8*x(),pe*.6),b([9482585,5274945,5281091]));Mt%2===0&&v.add(tt,Zt,1.18,ce,.061,.043,.059,j,b([15779278,16768225,16775927]))}(Z===-20.23||Z===-6&&A>0)&&Xt(ut-A*.18,Z,.912,.78),ot(ut,Z,1.08,1.79),ee(ut,Z,1.36,2,.88)}}let We=[];for(let A=0;A<7;A++){let F=[11,4.92,-5-A*3.33];for(let Z=1;Z<=19;Z++){let ut=Z/19,Mt=11+ut*11,It=4.92-1.52*Math.sin(ut*Sn),Gt=-5-A*3.33-ut*2.25;Nt(F,[Mt,It,Gt],.01,3223338),k(Mt,It-.063,Gt,.018,.13,Y),Kt(Mt,It-.166,Gt,.047,16768903,z),We.push(Mt,It-.166,Gt),F=[Mt,It,Gt]}}Tt(48,13.37,-9,Sn,!0),Tt(74,19.63,-13.093,Sn,!0),Tt(59,-28.92,4.93,dn),Tt(32,-21.41,18.75,-dn),Tt(96,6.68,18.42,-dn);for(let A of d)A.x>11&&A.x<22&&A.z<-4?ee(A.x,A.z,.93,1.18,.68):Pt(A.x,A.z,.727,.826,"#1f151088");H(16.5,2.04,-29.78,6.62,3.54,.26,11703150,0,E);for(let A=0;A<58;A++)H(13.28+A*.113,2.041,-29.58,.038,3.46,.135,7885108,0,E);H(16.5,1.882,-29.456,3.273,1.224,.125,3430732),V(16.5,1.88,-29.389,3.24,1.204,0,424,157,(A,F,Z)=>{Se(A,0,0,F,Z,"#355548"),un(A,"书   庭",F/2,59,58,"#fffce6",500,"center","KaiTi,serif"),un(A,"R  E  A  D  I  N  G      C  O  U  R  T",F/2,118,14,"#e8cd96",500,"center")}),ot(16.5,-29.72,6.64,.68);for(let A of[13.83,19.17])kt(A,-28.81,1.594,0,zt);let De=new Ur(16775405,1.78);De.position.set(-4,7.3,2.6),u.add(De);let Tn=new Ur(14807039,.93);Tn.position.set(6,3,-5),u.add(Tn),wt(-25.9,6.83,-9.46,16768953,37,14.74),wt(-29,5.75,3.1,16317951,64,19.84),wt(-9,3.21,10,16768935,22,10);let pr=wt(15.47,5.03,-12.6,16767915,43,18.51),ei=Bs(96,96),ji=ei.createRadialGradient(48,48,0,48,48,48);ji.addColorStop(0,"#fffffaff"),ji.addColorStop(.1,"#ffffecca"),ji.addColorStop(.27,"#ffcc7047"),ji.addColorStop(.63,"#ffb04712"),ji.addColorStop(1,"#ffaf4400"),Se(ei,0,0,96,96,ji);let hn=new Ge;hn.setAttribute("position",new Ee(We,3));let ni=new Cs({map:Os(ei),size:1.1,toneMapped:!1,transparent:!0,depthWrite:!1,blending:ns}),ii=new Qr(hn,ni);ii.name="庭院灯晕 · 仅游戏",ii.userData.hallPreview=!0,ii.renderOrder=3,u.add(ii),R.push(hn,ni,ni.map);let Zn={value:1};function Pn(A){A.uniforms.xxDay=Zn,A.vertexShader=`varying vec3 xxRoomPos;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
xxRoomPos=position;`),A.fragmentShader=`varying vec3 xxRoomPos; uniform float xxDay;
`+A.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 p=xxRoomPos;
      float high=1.0 - smoothstep(-20.5,-19.9,p.x);
      float terrace=step(10.7,p.x)*step(p.x,22.3)*step(p.z,-3.85);
      float ceiling=mix(3.95,8.6,high);
      float edge=min(32.98-abs(p.x),29.89-abs(p.z));
      float threshold=smoothstep(.02,.64,p.y);
      float head=smoothstep(.0,.91,abs(p.y-ceiling));
      float shade=(.61+.39*threshold)*(.74+.26*smoothstep(.0,.93,edge));
      float gallery=1.-.14*(1.-head)*(1.-step(ceiling-.06,p.y));
      float band=abs(fract((p.x+31.25)/1.9+.5)-.5);
      float bright=mix(.16,.87,high)*(1.-smoothstep(.0,.24,band));
      float bounce=step(ceiling-.06,p.y)*step(p.y,ceiling+.14)*(.31+bright);
      float grad=sin(p.z*.93)*.038+sin(p.x*1.11)*.041;
      outgoingLight*=shade*gallery*(.92+grad+bounce);
      outgoingLight*=mix(vec3(1.),vec3(1.04,1.012,.96),1.-high);
      outgoingLight*=mix(vec3(1.),mix(vec3(.66,.47,.31),vec3(.091,.15,.3),smoothstep(1.,9.,p.y)),terrace*(1.-xxDay));
      #include <opaque_fragment>
    `)}gt.material.onBeforeCompile=Pn,M.material.onBeforeCompile=Pn,E.material.onBeforeCompile=Pn,B.material.onBeforeCompile=Pn,v.material.onBeforeCompile=Pn;for(let A of _)A.flush(u);let Vr=new qe;Vr.name="地坪反射 · 仅游戏",Vr.scale.y=-1,Vr.userData.hallPreview=!0;let Gr=[gt,z,Qt,M,E,ge,re,v,B,Ft];for(let A of u.children){if(!A.isMesh||((A.material===ue||A.material===Dt.material)&&(A.userData.hallPreview=!0),!Gr.some(ut=>ut.material===A.material)&&A.name!=="室内标识"))continue;let F=new Ze({map:A.material.map,vertexColors:!0,toneMapped:!1,side:A.material.side,alphaTest:A.material.alphaTest});A.material===ue&&(F.color=ue.color),A.material===gt.material&&F.color.setRGB(.55,.56,.57);let Z=new ve(A.geometry,F);Z.name="反射 · "+A.name,Vr.add(Z)}u.add(Vr);let wd=new Vn({map:Os(et),specular:3420979,shininess:60,opacity:.798,transparent:!0,depthWrite:!1});wd.color.setRGB(.854,.854,.854);let La=new ve(new Mn(66,60),wd);La.rotation.x=-dn,La.name="水磨石 · 通体地砖",La.renderOrder=-2,La.userData.hallFloor=!0,u.add(La);let Td={light:-1};S.push(A=>{let F=fv(Math.min(A-5.55,19.76-A)*.75,0,1);Math.abs(F-Td.light)<.003||(Td.light=F,Zn.value=F,pr.intensity=25+27*F,ni.opacity=1-.69*F,xe.material.color.setRGB(.49+.51*F,.36+.64*F,.31+.69*F),De.intensity=1.39+.39*F,Tn.intensity=.59+.34*F,ue.color.setRGB(.029+1.21*F,.047+1.208*F,.099+1.179*F),Dt.material.color.setRGB(.012+1.11*F,.037+1.1*F,.118+1.07*F))});let Oo=new Set(R);u.traverse(A=>{A.isMesh&&(Oo.add(A.geometry),Oo.add(A.material),A.material.map&&Oo.add(A.material.map))});for(let A of _)Oo.has(A.material)||(A.material.map&&A.material.map.dispose(),A.material.dispose());function Ad(A=0,F=0,Z=15){for(let ut of S)ut(Z);for(let ut of w)ut(A,F)}function o1(){u.removeFromParent();for(let A of Oo)A.dispose();Oo.clear()}return Ad(),{group:u,spawn:p,bounds:f,boxes:g,spots:y,people:d,targets:m,update:Ad,dispose:o1,cameraCeiling:(A,F)=>A<-22.5?8.2:A>13&&A<20&&F<-6?8:3.68}}var Kf={stone:"石材",concrete:"混凝土",asphalt:"沥青路面",brick:"砌筑砖",soil:"泥土",wood:"木材",metal:"金属",glass:"玻璃",ceramic:"陶瓷",water:"水面",grass:"草地",plant:"绿植",plastic:"塑料",fabric:"织物",paper:"纸张",light:"灯具",rubber:"橡胶",paint:"涂装面",target:"运动靶"},H0=["","grass","water","asphalt","stone","glass","light","brick","concrete","grass","wood","paint"],W0={XX_stone_pale:["stone","浅色石材"],XX_glass_dark:["glass","深色玻璃"],XX_metal_aluminium:["metal","铝合金"],XX_metal_alu:["metal","铝合金"],XX_metal_nickel:["metal","镍色金属"],XX_metal_silver:["metal","银色金属"],XX_metal_gold:["metal","金色金属"],XX_wood_cedar:["wood","杉木"],XX_glass_frost:["glass","磨砂玻璃"],XX_glass_ice:["glass","浅色玻璃"],XX_glass_mirror:["glass","镜面玻璃"],XX_glass_blue:["glass","蓝色玻璃"],XX_glass_pane:["glass","平板玻璃"],XX_stone_slate:["stone","板岩"],XX_stone_base:["stone","基座石"],XX_stone_step:["stone","石阶"],XX_stone_buff:["stone","米黄石材"],XX_stone_grey:["stone","灰色石材"],XX_concrete_joint:["concrete","混凝土接缝"],XX_paint_verm:["paint","朱红漆"],XX_paint_jade:["paint","青绿漆"],XX_paint_indigo:["paint","靛蓝漆"],XX_paint_label:["paint","印刷标识"],XX_plant_leaves:["plant","枝叶"],XX_light_led:["light","发光二极管"],XX_light_night:["light","夜景照明"],asphalt:["asphalt"],bank:["stone","驳岸石"],bark:["wood","树皮"],brick:["brick"],concrete:["concrete"],grass:["grass"],d_grass:["grass","草坡"],park:["grass"],greenroof:["grass","屋顶绿化"],meadow:["grass","草甸"],hedge:["plant","绿篱"],forest:["plant","林木"],gravel:["stone","砾石"],marble:["stone","大理石"],mud:["soil"],water:["water"],wood:["wood"],metal:["metal"],rail:["metal","金属栏杆"],tin:["metal","金属板"],steel:["metal","钢材"],d_zinc:["metal","锌板"],tile:["ceramic","面砖"],stone:["stone"],mark:["paint","路面标线"],yellow:["paint","道路标线"],walk:["stone","步道铺装"],paving:["stone","铺路石"],plaza:["stone","广场铺装"],cs_buff:["stone","浅色饰面石"],cs_weathered:["concrete","风化墙面"],cs_red:["brick","红砖"],ln_porcelain:["ceramic","瓷砖"],ln_library_stone:["stone","石材饰面"],ln_ochre:["paint","赭色涂层"],wall:["concrete","墙体"],ivory:["stone","浅色石材"],trim:["stone","装饰线脚"],roof:["concrete","屋面"],white:["metal","白色涂层金属"],dark:["paint","深色饰面"],cs_net:["fabric","围网"],clear_dining:["glass","玻璃幕墙"],clear_stair:["glass","楼梯间玻璃"],auto_glass:["glass","车窗玻璃"],river_granite:["stone","花岗岩"],river_seat:["stone","石凳"],river_coping:["stone","压顶石"],river_rubber:["rubber","塑胶跑道"],river_gilt:["metal","鎏金饰面"],river_pier:["concrete","桥墩"],river_tiles:["ceramic","陶瓦"],river_blue:["paint","蓝色彩绘"],river_red:["paint","朱红漆"],river_paint:["paint","涂装面"],river_oxide:["paint","氧化铁红漆"],river_stone:["stone","石料"],river_wood:["wood","木构件"],石缝木色:["wood","木饰面"],餐桌:["wood","餐桌面"],软椅:["fabric","坐垫"],瓷缝:["ceramic","瓷砖接缝"],金墨:["paint","金色题字"],分区黄管:["metal","黄漆管道"],止步带:["rubber","止步带"],"基坑 · 红壤与石屑":["soil","红壤与石屑"],砖红织物:["fabric","砖红织物"],"书庭 · 木地板":["wood","木地板"],建筑与家具:["paint","室内饰面"],室内标识:["paint","印刷标识"],柔光与灯槽:["light","灯槽"],白石幕墙:["stone","白石幕墙"],"水磨石 · 通体地砖":["stone","水磨石地砖"]},gv=[[/灯|^glow_|^lit_/i,"light","照明灯具"],[/glass|window|mirr|玻|釉背板/i,"glass","建筑玻璃"],[/花岗石|花岗岩/,"stone","花岗岩"],[/白砂石/,"stone","白砂石"],[/石|磨光/,"stone","石材饰面"],[/timber|木/i,"wood","木饰面"],[/brick|砖/i,"brick","墙砖"],[/黄铜/,"metal","黄铜"],[/铝/,"metal","铝合金"],[/钢|锌|金属|车架|支架/,"metal","金属构件"],[/leaf_|绿植|枝叶|^hill/i,"plant","植物"],[/混凝土/,"concrete"],[/藏书|纸张/,"paper","书刊"],[/密目网|帘|织物|布/,"fabric"],[/红壤/,"soil","红壤"],[/瓦|瓷/,"ceramic"],[/^#|^东门|shadow/,"paint","装饰面"]];function xv(n,t,e,i,r){let s=n.userData;if(s.parkTree)return!t.alphaTest&&r.r>r.g*1.2&&r.g>r.b*1.12&&r.r<.32?["wood","树干"]:["plant","枝叶"];if(s.lane||s.hit||/^运动靶 \d/.test(n.name))return["target","运动靶"];let o=(e||t.name||n.name||"").replace(/\.\d{3}$/,""),a=s.surfaceType||t.userData?.surfaceType||o.match(/^XX_([a-z]+)(?:_|$)/)?.[1];if(Object.hasOwn(W0,o))return W0[o];if(a&&Object.hasOwn(Kf,a))return[a];if(o==="软装与绿植")return r.g>r.r*1.04&&r.g>r.b*1.1?["plant","绿植"]:["fabric","软装织物"];if(o.startsWith("地坪")){let c=n.parent?.name||"";return c.includes("靶场")?["rubber","橡胶地坪"]:c.includes("咖啡")?["wood","木地板"]:["ceramic","地砖"]}for(let[c,l,h]of gv)if(c.test(o))return[l,h];return Object.hasOwn(Kf,o)?[o]:H0[i]?[H0[i]]:t.isMeshPhysicalMaterial&&t.transmission>0?["glass"]:t.metalness>.46?["metal"]:t.isMeshBasicMaterial&&t.toneMapped===!1?["light"]:["concrete","建筑表面"]}var zs=192,X0=new WeakMap,q0=new WeakMap;function yv(n){let t=n.attributes.position,e=n.index,i=e?e.count:t.count;if(i<=zs*2||t.isInterleavedBufferAttribute||t.normalized)return null;let r=X0.get(n);if(r&&r.version===t.version&&r.indices===e?.version)return r.boxes;let s=t.array,o=e?.array,a=new Float32Array(Math.ceil(i/zs)*6);for(let c=0,l=0;c<i;c+=zs,l+=6){let h=1/0,u=h,p=h,f=-h,g=f,y=f;for(let d=c,m=Math.min(i,c+zs);d<m;d++){let S=(o?o[d]:d)*3,w=s[S],x=s[S+1],b=s[S+2];w<h&&(h=w),w>f&&(f=w),x<u&&(u=x),x>g&&(g=x),b<p&&(p=b),b>y&&(y=b)}a[l]=h,a[l+1]=u,a[l+2]=p,a[l+3]=f,a[l+4]=g,a[l+5]=y}return X0.set(n,{version:t.version,indices:e?.version,boxes:a}),a}var $u=new me,Zu=new se,wo=new se;function vv(n){let t=n.image;if(!t?.width||!t?.height)return null;let e=q0.get(n);if(e&&e.version===n.version)return e.pixels;let i=null;if(t.data?.length===t.width*t.height*4&&t.data.BYTES_PER_ELEMENT===1)i=t;else if(typeof document<"u"&&!t.data)try{let r=document.createElement("canvas"),s=Math.min(1,768/Math.max(t.width,t.height));r.width=Math.max(1,Math.round(t.width*s)),r.height=Math.max(1,Math.round(t.height*s));let o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0,r.width,r.height),i=o.getImageData(0,0,r.width,r.height)}catch{}return q0.set(n,{version:n.version,pixels:i}),i}function El(n,t,e,i,r,s){return n.getComponent(t,s)*r.x+n.getComponent(e,s)*r.y+n.getComponent(i,s)*r.z}function _v(n,t,e,i,r,s,o,a){let c=t.attributes;if(c.tint){let h=c.tint,u=h.normalized||h.array.BYTES_PER_ELEMENT>1?1:1/255;wo.setRGB((u*h.getX(e))**2,(u*h.getY(e))**2,(u*h.getZ(e))**2)}else n.color?wo.copy(n.color):wo.setRGB(1,1,1),n.vertexColors&&c.color&&wo.multiply(Zu.setRGB(El(c.color,e,i,r,s,0),El(c.color,e,i,r,s,1),El(c.color,e,i,r,s,2))),o&&o.instanceColor&&(o.getColorAt(a,Zu),wo.multiply(Zu));let l=n.map;if(l&&c.uv){let h=vv(l);if(h){$u.set(El(c.uv,e,i,r,s,0),El(c.uv,e,i,r,s,1)),l.matrixAutoUpdate&&l.updateMatrix(),l.transformUv($u);let u=an.clamp(Math.floor($u.x*h.width),0,h.width-1),p=an.clamp(Math.floor($u.y*h.height),0,h.height-1),f=(u+p*h.width)*4,g=h.data,y=g[f+3]/255*n.opacity;if(y<n.alphaTest||n.transparent&&y<.015)return!1;wo.multiply(Zu.setRGB(g[f]/255,g[f+1]/255,g[f+2]/255,l.colorSpace||Kr))}}return!0}var Jn=new ts,bv=new me,_a=new ri,xa=new Ai,Mv=new Ae,Zf=new Ae,ba=new Ae,To=new Ae,Y0=new Ce,Ku=new X,Ju=new X,Cl=new X,ya=new X,va=new X,$0=new X,os=new jr,Sv=/反射 ·|远景 ·|仅游戏|人群|行人|前景道具|短时光效|回收壳|粒子|(?:^|[ _])(?:hud|npc|actor|avatar|particle|proxy|skybox|player)(?:[ _]|$)/i;function wv(n){let t=n.userData;return!n.visible||n.isSkinnedMesh||t.noTrace||t.hallPreview||t.shotPose||t.eyeHeight||t.isNPC||t.hud||t.particle||Sv.test(n.name)}function Z0(n){return!n||!n.visible||n.opacity<=0||!n.colorWrite||n.blending===ns}function K0(n,t){if(!wv(n)){if(n.isMesh&&n.layers.test(Jn.layers)&&n.geometry?.attributes.position){let e=n.geometry;if(n.isInstancedMesh){e.boundingSphere||e.computeBoundingSphere();let i=1.064*Math.abs(n.userData.parkMotion?.wind||0);for(let r=0;r<n.count;r++)if(n.getMatrixAt(r,ba),To.multiplyMatrices(n.matrixWorld,ba),xa.copy(e.boundingSphere),xa.radius+=i,xa.applyMatrix4(To),Jn.ray.intersectsSphere(xa)){let s=Jn.ray.origin.distanceTo(xa.center)-xa.radius;s<=Jn.far&&t.push({o:n,i:r,d:s})}}else{e.boundingBox||e.computeBoundingBox();let i=n.matrixWorld.equals(Mv)?e.boundingBox:_a.copy(e.boundingBox).applyMatrix4(n.matrixWorld),r=i.containsPoint(Jn.ray.origin)?0:Jn.ray.intersectBox(i,Ju)?Ju.distanceTo(Jn.ray.origin):1/0;Number.isFinite(r)&&r<=Jn.far&&t.push({o:n,i:-1,d:r})}}if(!n.userData.hit)for(let e of n.children)K0(e,t)}}function Tv(n,t){let{o:e,i}=n,r=e.geometry,s=r.attributes.position,o=r.index;if(!Array.isArray(e.material)&&Z0(e.material))return;i>=0?(e.getMatrixAt(i,ba),To.multiplyMatrices(e.matrixWorld,ba)):To.copy(e.matrixWorld),Zf.copy(To).invert(),os.origin.copy(Jn.ray.origin).applyMatrix4(Zf),os.direction.copy(Jn.ray.direction).applyMatrix3(Y0.setFromMatrix4(Zf));let a=os.direction.length();if(!a)return;os.direction.multiplyScalar(1/a);let c=yv(r),l=o?o.count:s.count,h=Jn.near*a,u=Math.max(0,r.drawRange.start),p=Math.min(l,u+r.drawRange.count),f=t.depth*a,g=e.userData.parkMotion,y=g?.wind||0,d=y?2.4*g.time+ba.elements[14]:0,m=y?.36*Math.sin(1.78*g.time+ba.elements[12]):0;function S(x){let b=y*an.smoothstep(x.y,.24,1);x.x+=b*Math.sin(d+2.9*x.y),x.z+=b*m}function w(x,b,_){if(Z0(_))return;let R=_.side===Gn,I=_.side!==An;for(let M=x-x%zs;M<b;M+=zs){if(c){let v=M*6/zs;if(_a.min.fromArray(c,v),_a.max.fromArray(c,v+3),y&&_a.expandByScalar(Math.abs(y)),!_a.containsPoint(os.origin)&&(!os.intersectBox(_a,Ju)||Ju.distanceToSquared(os.origin)>f*f))continue}for(let v=Math.max(x,M),E=Math.min(b,M+zs);v+2<E;v+=3){let B=o?o.getX(v):v,G=o?o.getX(v+1):v+1,z=o?o.getX(v+2):v+2;if(Cl.fromBufferAttribute(s,B),ya.fromBufferAttribute(s,G),va.fromBufferAttribute(s,z),y&&(S(Cl),S(ya),S(va)),!os.intersectTriangle(Cl,R?va:ya,R?ya:va,I,Ku))continue;let $=Ku.distanceTo(os.origin);if($<h||$>f)continue;let T=r.userData.materialNames?.[r.userData.materialIds?.[Math.floor(v/3)]];if(T==="雨 · 斜向雨幕"||T==="雪 · 随风飘落"||!yr.getBarycoord(Ku,Cl,ya,va,$0)||!_v(_,r,B,G,z,$0,i>=0?e:null,i))continue;f=$,t.depth=$/a,t.point.copy(Ku).applyMatrix4(To),yr.getNormal(Cl,ya,va,t.normal).applyNormalMatrix(Y0.getNormalMatrix(To)),t.normal.dot(Jn.ray.direction)>0&&t.normal.negate(),t.source=T;let N=r.attributes.tint;t.tag=N?Math.round(N.getW(B)*(N.normalized?255:1)):0,t.material=_,t.mesh=e,t.color.copy(wo)}}}if(Array.isArray(e.material))for(let x of r.groups)w(Math.max(u,x.start),Math.min(p,x.start+x.count),e.material[x.materialIndex]);else w(u,p,e.material)}function J0(n,t,e){if(!n||!t)return null;n.updateWorldMatrix(!0,!1),t.updateWorldMatrix(!0,!0),Jn.layers.mask=n.layers.mask,Jn.near=Math.max(.001,n.near||0),Jn.far=n.far||1/0,Jn.setFromCamera(bv,n);let i=[];K0(t,i),i.sort((l,h)=>l.d-h.d);let r={point:new X,normal:new X,depth:Jn.far,color:new se};for(let l of i){if(l.d>r.depth)break;Tv(l,r)}if(!r.mesh)return null;let[s,o]=xv(r.mesh,r.material,r.source,r.tag,r.color),{point:a,normal:c}=r;return{point:a,normal:c,distance:a.distanceTo(e||Jn.ray.origin),type:s,label:o||Kf[s],color:"#"+r.color.getHexString()}}function j0(n,t,e){let{shell:i,windows:r,door:s,strip:o,wallClock:a,plant:c,box:l,post:h,rod:u,ring:p,panel:f,fill:g,text:y,line:d,disk:m,spot:S,person:w,block:x,shadow:b,laptop:_,tumbler:R,wood:I,shine:M,glow:v,volume:E}=t,{s:B,dialog:G,play:z,save:$,toast:T}=e,[N,U,tt]={art:["模型工作室","ARCHITECTURE   /   STUDIO",7029040],math:["数学建模工坊","MATHEMATICAL MODELLING",1395016],physics:["光学实验室","OPTICS   /   LIGHT & COLOUR",1980500],study:["静读室","STUDY HALL",6508865],studio:["排练室","REHEARSAL   /   玉带草地音乐会",4533819],gallery:["四季来信","CAMPUS PHOTO EXHIBITION",2506318]}[n],rt=2635585,Ct=13805433,ft=11187895,j=15328731,at=16186098,J=n==="studio",ht=n==="gallery",lt=n==="study",H=(wt,yt)=>({label:wt,run:yt});function dt(wt,yt){let Tt="club."+wt,ot=!B.flags[Tt];B.flags[Tt]=!0,ot&&(B.coins+=20),$(),z("scan"),T(yt+(ot?"　+20 校园币":"　·　已完成"))}let k=(wt,yt,Tt,ot,At=1.86)=>Object.assign(S("event",wt,yt,Tt,At),{run:ot});i(J?11439224:ht?14802385:j,16119023,rt),r(j,rt,5,.91,3.5,.54),s(Ct,rt);for(let wt=-2;wt<3;wt++)for(let yt=-1;yt<2;yt++)o(4*yt,wt*2.7,3.72,2.84,.16,rt,J||lt?16769196:15925240);a(6.2,2.9,-7.21,0,.37),c(-5.93,-6.07,1.4),c(5.9,6.15,1.25);for(let wt of[-1,1]){for(let yt=0;yt<19;yt++)l(wt*(4.24+yt*.14),2.04,-7.4,.091,4.04,.132,Ct,0,I);l(wt*5.4,2.93,-7.26,.5,.83,.32,rt);for(let yt of[2.78,3.12])p(wt*5.4,yt,-7.085,.102,ft,M,0,Math.PI/2)}l(0,2.27,-7.43,8.13,3.02,.14,rt),f(0,2.27,-7.335,7.98,2.87,0,1530,550,(wt,yt,Tt)=>{g(wt,0,0,yt,Tt,"#"+tt.toString(16));for(let ot=0;ot<50;ot++)d(wt,30*ot,0,30*ot,Tt,1,"#ffffff0e"),d(wt,0,30*ot,yt,30*ot,1,"#ffffff0e");if(y(wt,U,62,88,32,"#a3e4d8"),y(wt,N,57,212,87,"#fff8e4"),y(wt,{art:"为湖边的小亭挑一款屋面。",physics:"改变入射角，观察光路。",math:"寻找环线上的最短路。",study:"慢一点，读完这一页。",studio:"记住旋律，接上最后一小节。",gallery:"同一条河，四种不同的天气。"}[n],62,330,37,"#eff5f1",400),y(wt,"CENTRAL SOUTH UNIVERSITY     /     "+B.nearest.name,62,481,24,"#f1ce9d"),n==="physics")wt.beginPath(),wt.moveTo(1080,80),wt.lineTo(895,430),wt.lineTo(1265,430),wt.closePath(),wt.lineWidth=4,wt.strokeStyle="#c9f8ff",wt.stroke(),d(wt,728,325,979,271,7,"white"),["#fa7658","#ffb15a","#fff183","#59ebab","#83cbff","#bb8fed"].forEach((ot,At)=>{d(wt,979,271,1173,255+At*8,5,ot),d(wt,1173,255+At*8,1472,291+At*33,7,ot)});else if(J){for(let ot=0;ot<5;ot++)d(wt,869,202+ot*28,1450,202+ot*28,2,"#edd4b2");[4,3,2,4,1,3].forEach((ot,At)=>{let pt=910+At*98,Jt=202+ot*28;m(wt,pt,Jt,14,"#ffd38d"),d(wt,pt+13,Jt,pt+13,Jt-106,4,"#ffd38d")})}else if(n==="math"){let ot=[[894,289],[1165,109],[1190,412],[1435,260]];for(let[At,pt,Jt]of[[0,1,3],[0,2,8],[1,2,2],[1,3,9],[2,3,4]]){let[le,Me]=ot[At],[V,L]=ot[pt];d(wt,le,Me,V,L,4,"#acceca"),y(wt,Jt,(le+V)/2+13,(Me+L)/2-8,35,"#f3c992")}ot.forEach(([At,pt],Jt)=>{m(wt,At,pt,35,"#b9e6cb"),y(wt,"ABCD"[Jt],At-14,pt+12,36,"#144646")})}else for(let ot=0;ot<32;ot++){let At=58+Math.sin(ot*17)*43+Math.sin(ot*.18)*57;g(wt,865+ot*18,340-At,14,At,"#c3e8de"),g(wt,865+ot*18,349,14,At*.47,"#81a4ad")}});function Kt(wt,yt,Tt,ot,At=Ct){l(wt,.766,yt,Tt,.073,ot,At,0,I),x(wt,yt,Tt,ot);for(let pt of[-1,1])for(let Jt of[-1,1])l(wt+pt*(Tt*.5-.14),.38,yt+Jt*(ot*.5-.12),.068,.76,.068,rt);b(wt,yt,Tt+.42,ot+.31,.36)}function Nt(wt,yt){l(wt,.449,yt,.51,.07,.48,rt),l(wt,.71,yt+.223,.5,.48,.053,tt,0,I);for(let Tt of[-1,1])for(let ot of[-1,1])l(wt+Tt*.187,.213,yt+ot*.176,.037,.43,.037,ft,0,M);x(wt,yt,.46,.46),b(wt,yt,.69,.66)}function q(wt,yt,Tt,ot,At){G(wt,yt,Tt.map((pt,Jt)=>H(pt,()=>Jt===ot?dt(n,At):G("再试一次",n==="physics"?"角度以镜面的法线为基准，两侧对称。":"沿线相加。经过更多节点，也可能比直达更快。",[H("继续",()=>q(wt,yt,Tt,ot,At)),H("回到室内")]))))}if(n==="art"){Kt(0,.69,4.21,2.96),l(0,.83,.69,4,.061,2.76,at),l(0,.87,.69,3.79,.029,2.54,8697532);for(let At=0;At<3;At++)l(0,.91+At*.064,.69,1.68-.12*At,.084,1.42-.12*At,15126428);for(let At=0;At<6;At++){let pt=At*Math.PI/3;h(.57*Math.sin(pt),1.382,.69+.57*Math.cos(pt),.033,.68,9124645)}let wt=[["青瓦",3425876],["朱漆",10830125],["鎏金",15117635]],yt=new qe,Tt=new Vn({color:wt[B.flags.roof||0][1],shininess:48});for(let At=0;At<8;At++){let pt=new ve(new zn(.89*(7-At)/8,.93*(8-At)/8,.083,6),Tt);pt.position.y=1.718+.026*At+.005*At*At,yt.add(pt)}yt.position.z=.69,t.group.add(yt);for(let At=0;At<16;At++){let pt=At*2.399,Jt=Math.cos(pt)*1.43,le=.69+Math.sin(pt)*.93;le>1.52||(h(Jt,1,le,.018,.27,Ct),h(Jt,1.21,le,.093+.016*Math.sin(At),.27,6719333))}for(let At of[-1,1]){Kt(4.61*At,-3,2.66,1.58,j),_(4.61*At,.803,-3),Nt(4.61*At,-1.85),c(5.58*At,3.96,1.03);for(let pt=0;pt<6;pt++)l(4.61*At-.85,.82+pt*.038,-3,.53,.036,.38,pt%2?j:Ct,pt*.08);for(let pt=0;pt<4;pt++){let Jt=At*(1.1+pt*.84);l(Jt,.098,-5.41,.73,.187,1.13,at),l(Jt,.234,-5.41,.59,.096,.76,Ct);for(let le=0;le<3+pt;le++)l(Jt,.36+le*.166,-5.41,.54,.158,.58,at,le*(pt+1)*.118)}}w(1,-4.61,-1.85,0,!0),k("改造湖心亭 · 选材",0,3.19,()=>G("玉带河 · 湖心亭","选一种屋面，看它在自然光下的颜色。当前作品会保存在本机。",wt.map(([At,pt],Jt)=>H(At,()=>{B.flags.roof=Jt,Tt.color.setHex(pt),dt("art","试作完成 · "+At)}))),2.42),k("阅读设计手册",0,-4.52,()=>G("纸上造楼","用同样的一叠方形卡片，逐层转过不同的角度。试着从侧面看这四座白模，哪一座的轮廓最接近螺旋线？",[H("到另一侧看看")]))}else if(J){let wt=function(){let yt=[[0,2,4,2],[4,2,0,2],[2,0,2,4]],Tt=yt[Math.floor(Math.random()*3)];function ot(){Tt.forEach((pt,Jt)=>setTimeout(()=>z("note",{index:pt}),350*Jt)),G("草地音乐会 · 合奏","听四个音，弹回同一句旋律。低音是 1，中音是 3，高音是 5。",[H("听一遍示范音阶",()=>{[0,2,4].forEach((pt,Jt)=>setTimeout(()=>z("note",{index:pt}),300*Jt)),G("示范音阶","低、中、高分别对应 1、3、5。准备好之后，再听一次要弹的旋律。",[H("重听旋律",ot),H("开始弹奏",()=>At(0,[]))])}),H("开始弹奏",()=>At(0,[])),H("重听",ot)])}function At(pt,Jt){G("合奏　"+(pt+1)+" / 4","琴键　"+Jt.concat(Array(4-pt).fill("—")).join("   "),[0,2,4].map((le,Me)=>H(["1　低音","3　中音","5　高音"][Me],()=>{z("note",{index:le});let V=Jt.concat(le+1);if(pt<3)return At(pt+1,V);V.every((L,et)=>L===Tt[et]+1)?dt("studio","排练成功 · 情人坡解锁安可曲"):G("错过了半拍","原曲　"+Tt.map(L=>L+1).join("   ")+`
演奏　`+V.join("   "),[H("再来一次",ot),H("稍后再试")])})))}ot()};Kt(0,-3.41,3.38,.85,rt),l(0,.858,-3.42,3.2,.15,.78,1645340);for(let yt=0;yt<36;yt++){let Tt=-1.493+yt*.0855;l(Tt,.958,-3.31,.081,.052,.52,at),![2,6].includes(yt%7)&&yt<35&&l(Tt+.043,.999,-3.397,.048,.062,.339,1644825)}for(let yt of[-1,1]){for(let Tt=0;Tt<3;Tt++){let ot=yt*(2.92+Tt*.78),At=-.44+Tt*.46;h(ot,.57,At,.024,1.14,rt),h(ot,.036,At,.24,.062,rt),l(ot,1.26,At,.62,.37,.044,rt,0,void 0,-.37),l(ot,1.27,At+.025,.49,.3,.015,j,0,void 0,-.37),Nt(ot,At+.88)}for(let Tt=0;Tt<7;Tt++)l(6.93,2,-6+Tt*1.84,.1,2.99,1.61,Tt%2?7423035:8475719,0,I)}w(1,-2.92,.44,0,!0),w(2,3.7,.9,0,!0),k("弹奏 · 草地音乐会",0,-2.24,wt,2.65),k("打开乐谱",0,4.75,()=>G("缺一名键盘手","我们要去情人坡演出。到电子琴前试弹四个音，演奏成功就能在坡上听到安可曲。",[H("去试试")]))}else if(ht){let wt=[["朝雾","有人等一班早车，有人在等第一束光。",11324103],["午后","连廊下的风，把笔记翻到了下一章。",6270426],["晚霞","桥上的人停下来，水面也跟着静了。",15832672],["夜雨","最后一间亮灯的教室，倒映在路面上。",3359592]];for(let yt=0;yt<4;yt++){let Jt=function(le){return(1+Math.sin(le*474.42))*.5},[Tt,ot,At]=wt[yt],pt=4.92-yt*3.37;l(3.86,1.7,pt,.38,3.4,2.94,rt),x(3.86,pt,.38,2.94),f(3.652,1.96,pt,2.59,1.66,-Math.PI/2,804,510,(le,Me,V)=>{let L=le.createLinearGradient(0,0,0,V);L.addColorStop(0,"#"+At.toString(16)),L.addColorStop(.6,yt===3?"#566787":"#ffe2bf"),L.addColorStop(.61,"#718c91"),L.addColorStop(1,"#273948"),g(le,0,0,Me,V,L),m(le,178+yt*134,152+yt*29,42,"#fff1cb");for(let et=0;et<17;et++){let Rt=Jt(et*yt+3+et)*65+12;g(le,et*50,303-Rt,47,Rt,"#243841"),g(le,et*50,315,43,Rt*.86,"#415563")}for(let et=0;et<155;et++)g(le,Jt(et*.546)*Me,315+Jt(et)*189,83,2,"#ffefcc44");y(le,Tt,40,69,44,"white")}),k("赏画 · "+Tt,2.32,pt,()=>{B.flags["gallery"+yt]=!0,$();let le=wt.filter((Me,V)=>B.flags["gallery"+V]).length;G(Tt+"　"+le+" / 4",ot,[H(le===4?"集齐四季明信片":"收好明信片",()=>{le===4&&dt(n,"四季来信")})])},1.57),yt%2&&(l(-2.32,.25,pt,1.33,.5,2.91,Ct,0,I),x(-2.32,pt,1.33,2.91),S("sit","坐下赏画",-1.1,pt,1.19,0,[-1.95,pt,-Math.PI/2]))}w(1,2,-4,-Math.PI/2)}else{for(let wt=0;wt<3;wt++)for(let yt of[-1,1]){let Tt=yt*3.26,ot=3.5-wt*3.63;Kt(Tt,ot,4,1.39,n==="physics"?12111051:Ct);for(let At of[-1,1])Nt(Tt+At*.91,ot+1.13);if(wt===1&&w(1,Tt+.91,ot+1.13,0,!0),n==="physics"){l(Tt,.834,ot,3.62,.056,.39,rt);for(let At=0;At<4;At++){let pt=Tt-1.38+At*.94;h(pt,1.086,ot,.03,.44,ft,M),l(pt,.904,ot,.266,.103,.356,ft),At===0?l(pt,1.342,ot,.39,.18,.23,11949623):At===3?l(pt,1.33,ot,.043,.65,.61,at):p(pt,1.34,ot,.213,rt,M,Math.PI/2)}l(Tt,1.34,ot,2.91,.011,.011,16734283,0,v)}else{_(Tt+.91,.803,ot+.12),R(Tt+.45,.803,ot-.18,6001278);for(let At=0;At<4;At++)l(Tt-.97,.829+At*.049,ot,.44,.047,.31,[6585732,14733486,10042421,j][At],At*.033);lt&&(h(Tt,1.114,ot,.024,.61,ft),l(Tt,1.428,ot,2.61,.088,.14,rt),l(Tt,1.376,ot,2.51,.024,.113,16773571,0,v))}S("sit","坐下自习",Tt-.94,ot+1.72,.94,0,[Tt-.91,ot+1.13,0])}n==="math"&&k("推演 · 最短路",0,4.95,()=>q("给骑手指路","下课前从 A 送到 D。路线用时依次为 AB 3 分、AC 8 分、BC 2 分、BD 9 分、CD 4 分。选哪条最快？",["A → B → D","A → B → C → D","A → C → D"],1,"最快只用 9 分钟")),n==="physics"&&k("调试 · 反射镜",0,4.95,()=>q("光路偏转","入射光与镜面夹角为 30°，请按相对法线的角度设置反射接收器。",["30°","45°","60°"],2,"接收器对准了反射光")),lt&&S("read","翻阅桌上的笔记",0,4.95,1.6);for(let wt=0;wt<4;wt++){let yt=-5+wt*3.15;l(6.73,1.13,yt,.47,2.26,2.66,rt),x(6.73,yt,.47,2.66);for(let Tt=0;Tt<5;Tt++)for(let ot=0;ot<18;ot++)l(6.49,.24+.42*Tt,yt-1.16+.135*ot,.105,.3+.071*Math.sin(ot*Tt),.12,[13282176,9808035,15261642,7114395][(Tt+ot)%4])}}}var yi=Math.PI,tn=yi/2,Ao=2*yi,Q0=an.clamp,tm=new X(0,1,0),Av='"Microsoft YaHei UI","Microsoft YaHei","Noto Sans SC",sans-serif',Ie=(n,t,e,i,r,s,o=600,a="left",c=Av)=>{n.font=o+" "+r+"px "+c,n.textAlign=a,n.textBaseline="middle",n.fillStyle=s,n.fillText(t,e,i)},Ue=(n,t,e,i,r,s)=>{n.fillStyle=s,n.fillRect(t,e,i,r)},En=(n,t,e,i,r,s,o)=>{n.beginPath(),n.moveTo(t,e),n.lineTo(i,r),n.lineWidth=s,n.strokeStyle=o,n.stroke()},Ri=(n,t,e,i,r)=>{n.beginPath(),n.arc(t,e,i,0,Ao),n.fillStyle=r,n.fill()},as=(n,t,e,i=50,r=600)=>(s,o,a)=>{Ue(s,0,0,o,a,t),Ie(s,n,o*.5,a*.51,i,e,r,"center")};function Ma(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e.getContext("2d")}function Sa(n){let t=new gi(n.canvas);return t.colorSpace=yn,t.anisotropy=4,t}function Ev(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Cv(n){let t=Ma(2048,768),e=t.createLinearGradient(0,0,0,610);e.addColorStop(0,"#77b0dc"),e.addColorStop(.55,"#e6f1f5"),e.addColorStop(.76,"#fdf0cd"),e.addColorStop(1,"#617a4d"),Ue(t,0,0,2048,768,e);for(let r=0;r<3;r++){t.beginPath(),t.moveTo(0,760);for(let s=0;s<2064;s+=16)t.lineTo(s,320+32*r+24*Math.sin(s*.012+r)+15*Math.cos(s*.018+r)+8*n());t.lineTo(2048,760),t.fillStyle=["#d4e1e0","#b5c8c6","#98afa5"][r],t.fill()}for(let r=0;r<40;r++){let s=r*57-8,o=273+144*n(),a=46+150*n();Ue(t,s,o,a,250,r%3?"#dac9b3":"#e0e3df"),Ue(t,s+a-16,o,16,250,"#8d9c9f"),Ue(t,s-3,o,a+8,5,"#fff8e7");for(let c=o+10;c<510;c+=15){Ue(t,s,c,a-16,9,"#768695");for(let l=s+3;l<s+a-16;l+=9)Ue(t,l,c,3,9,"#ded2c4");Ue(t,s,c+9,a-16,2,"#fff2d9")}}Ue(t,0,520,2048,248,"#adbb8d");let i=(r,s,o,a,c,l)=>{let h=o/180;En(t,r,s,r+.02*o,s-o*.8,6*h,"#625548"),En(t,r,s,r+.004*o,s-o*.18,7*h,"#dedbd3");for(let u=0;u<27;u++){let p=h*18,f=u*2.4,g=Math.sqrt(n())*o*.36,y=r+Math.cos(f)*g,d=s-o*.72+Math.sin(f)*g*.72;En(t,r,s-o*.36,y,d,2*h,"#625548"),Ri(t,y,d,p,a);for(let m=0;m<28;m++){let S=n()*Ao,w=n()*p*1.8,x=Math.cos(S)*w,b=Math.sin(S)*w;Ri(t,y+x,d+b,p*(.11+.29*n()),b<-p*.3&&n()>.34?l:b<p*.58?c:a)}}};for(let r=0;r<18;r++)i(r*128+n()*26,522,100+102*n(),"#456653","#8ba15a","#c1be69");for(let r=0;r<11;r++)i(r*214+n()*38,602,164+172*n(),"#294c3d","#5c883f","#9ebc52");return Sa(t)}function Rv(n){let t=Ma(512,128);Ue(t,0,0,512,128,"#f3f1eb");for(let e=0;e<510;e++){let i=n()*132-2,r=n()*800-310;t.beginPath(),t.moveTo(r,i),t.bezierCurveTo(r+85,i-2,r+92,i+1,r+265,i-.3),t.lineWidth=.2+n()*1.2,t.strokeStyle=e%2?"#ffffff45":"#62290012",t.stroke()}return Sa(t)}var Jf=class{constructor(t,e){this.material=t,this.name=e,this.p=[],this.n=[],this.c=[],this.u=[],this.i=[],this.mat=new Ae,this.normal=new Ce,this.pos=new X,this.size=new X,this.v=new X,this.color=new se}add(t,e,i,r,s,o,a,c,l,h){let{p:u,n:p,c:f,u:g,i:y,mat:d,v:m,normal:S}=this,w=t.attributes,x=u.length/3;d.compose(this.pos.set(e,i,r),c,this.size.set(s,o,a)),S.getNormalMatrix(d);let b=this.color.set(l);for(let _=0;_<w.position.count;_++){m.fromBufferAttribute(w.position,_).applyMatrix4(d),u.push(m.x,m.y,m.z),m.fromBufferAttribute(w.normal,_).applyMatrix3(S).normalize(),p.push(m.x,m.y,m.z);let R=this.material.isMeshBasicMaterial?1:.9+.1*m.y;if(f.push(b.r*R,b.g*R,b.b*R),this.material.map){let I=w.uv.getX(_),M=w.uv.getY(_);g.push(h?h[0]+I*h[2]:I,h?h[1]+M*h[3]:M)}}if(t.index)for(let _=0;_<t.index.count;_++)y.push(x+t.index.getX(_));else for(let _=0;_<w.position.count;_++)y.push(x+_)}flush(t){if(!this.p.length)return;let e=new Ge;for(let[r,s,o]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["uv",this.u,2]])s.length&&e.setAttribute(r,new Ee(s,o));e.setIndex(this.i);let i=new ve(e,this.material);i.name=this.name,t.add(i),this.p=this.c=this.u=this.i=this.n=null}};function em(n,t="中南大学",e){let i={...Object.fromEntries(["art","studio","math","physics","gallery","study"].map(Ft=>[Ft,[14,15,4.2,0,5.25]])),class:[13.2,15.6,4.1,0,5.42],cafe:[11.6,13.4,4.2,0,4.13],library:[16,18,7.05,0,6.55],range:[14,27,5.25,0,9.35]};if(!Object.hasOwn(i,n))throw new Error("Unknown room "+n);let[r,s,o,a,c]=i[n],l=-r/2,h=r/2,u=-s/2,p=s/2,f=new qe;f.name=t+" · "+{class:"教室",library:"图书馆",range:"运动靶场",cafe:"麓隅咖啡"}[n];let g=[a,c,0],y=[l+.22,h-.22,u+.22,p-.22],d=[],m=[],S=[],w=[],x=[],b=[],_=Ev(n.length*177+41),R=Ft=>Ft[Math.floor(_()*Ft.length)],I=[],M=[],v=(Ft,Xt)=>{Ft.vertexColors=!0;let Bt=new Jf(Ft,Xt);return I.push(Bt),Bt},E=v(new Vn({shininess:28,specular:1710618}),"建筑与家具"),B=v(new Ei,"软装与绿植"),G=v(new Vn({map:Rv(_),specular:2434081,shininess:19}),"木饰面"),z=v(new Vn({specular:9541273,shininess:70}),"金属"),$=v(new Vn({opacity:.18,transparent:!0,specular:16777215,shininess:45,depthWrite:!1}),"玻璃"),T=v(new Ze({toneMapped:!1}),"灯具"),N=new bn,U=new zn(1,1,1,16),tt=new zi(1,12,8),rt=new zn(1,1,1,6),Ct=new zi(1,7,4),ft=new Mn,j=new ir(1,.082,6,24),at=new zn(1,.72,1,14),J=new Un,ht=new Un,lt=new On,H=new X,dt=(Ft=0,Xt=0,Bt=0)=>Ft||Xt||Bt?ht.setFromEuler(lt.set(Xt,Ft,Bt,"YXZ")):J;function k(Ft,Xt,Bt,Wt,te,re,ne,_t=0,P=E,Q=0,nt=0){P.add(N,Ft,Xt,Bt,Wt,te,re,dt(_t,Q,nt),ne)}function Kt(Ft,Xt,Bt,Wt,te,re,ne,_t,P=E,Q=0){P.add(new Fs(Wt,te,re,1,ne),Ft,Xt,Bt,1,1,1,dt(Q),_t)}function Nt(Ft,Xt,Bt,Wt,te,re,ne=E,_t=U){ne.add(_t,Ft,Xt,Bt,Wt,te,Wt,J,re)}function q(Ft,Xt,Bt,Wt,te,re=E){re.add(tt,Ft,Xt,Bt,Wt,Wt,Wt,J,te)}function wt(Ft,Xt,Bt,Wt,te=E,re=rt){H.set(Xt[0]-Ft[0],Xt[1]-Ft[1],Xt[2]-Ft[2]);let ne=H.length();ne<1e-4||(ht.setFromUnitVectors(tm,H.normalize()),te.add(re,(Ft[0]+Xt[0])/2,(Ft[1]+Xt[1])/2,(Ft[2]+Xt[2])/2,Bt,ne,Bt,ht,Wt))}function yt(Ft,Xt,Bt,Wt,te,re=E,ne=0,_t=0){re.add(j,Ft,Xt,Bt,Wt,Wt,Wt,dt(ne,_t),te)}function Tt(Ft,Xt,Bt,Wt,te,re){let ne=new Gi(Wt,te,re,1.75);return ne.position.set(Ft,Xt,Bt),f.add(ne),ne}function ot(Ft,Xt,Bt,Wt,te,re=0,ne){let _t={x:Bt,z:Wt,kind:Ft,label:Xt,r:te,yaw:re};return ne&&(_t.seat=ne),m.push(_t),_t}let At=(Ft,Xt,Bt,Wt=0,te=!1)=>S.push({seed:Ft,x:Xt,z:Bt,yaw:Wt,sit:te}),pt=(Ft,Xt,Bt,Wt)=>d.push([Ft-Bt*.5,Ft+Bt*.5,Xt-Wt*.5,Xt+Wt*.5]),Jt,le,Me,V,L;function et(Ft,Xt,Bt,Wt,te,re,ne,_t,P,Q=0){Me+ne+4>2048&&(Me=4,V+=L+8,L=0),(!le||V+_t+4>2048)&&(le=Ma(2048,2048),Jt=v(new Ze({map:Sa(le),toneMapped:!1,alphaTest:.26}),"室内标识"),Me=4,V=4,L=0),le.save(),le.translate(Me,V),le.beginPath(),le.rect(0,0,ne,_t),le.clip(),P(le,ne,_t),le.restore(),Jt.add(ft,Ft,Xt,Bt,Wt,te,1,dt(re,Q),16777215,[(Me+.5)/2048,1-(V+_t-.5)/2048,(ne-1)/2048,(_t-1)/2048]),Me+=ne+8,L=Math.max(L,_t)}let Rt=1536,Pt=Ma(Rt,Rt);Pt.scale(Rt/r,Rt/s),Pt.translate(r/2,s/2);function Y(Ft,Xt,Bt,Wt,te=.4,re=.19,ne="8,13,16"){Pt.save(),Pt.shadowColor="rgba("+ne+","+te+")",Pt.shadowBlur=re*Rt/r,Pt.shadowOffsetX=Rt*2,Ue(Pt,Ft-Bt/2-2*r,Xt-Wt/2,Bt,Wt,"#000"),Pt.restore()}function Yt(Ft,Xt,Bt,Wt,te){Pt.save(),Pt.translate(Ft,Xt),Pt.scale(Bt,Wt);let re=Pt.createRadialGradient(0,0,.01,0,0,1);re.addColorStop(0,te),re.addColorStop(1,"#ffffff00"),Ue(Pt,-1,-1,2,2,re),Pt.restore()}function Ut(){let Ft=n==="cafe"?[1.9,.17,"#877564",["#aa805b","#b99169","#b0845f","#b8906e"]]:n==="library"?[.92,.92,"#918878",["#c0b6a4","#bfb6a3","#c5bba9","#c2bbac"]]:n!=="range"?[.82,.82,"#aaa99f",["#c9c8be","#c4c4bf","#c1c5bd","#c7c6bf"]]:[1.2,1.2,"#171d23",["#303b41","#313d42","#354045"]],[Xt,Bt,Wt,te]=Ft;Ue(Pt,l,u,r,s,Wt);for(let re=u;re<p;re+=Bt)for(let ne=l-(n==="cafe"?_()*Xt:0);ne<h;ne+=Xt)if(Ue(Pt,ne,re,Xt-.007,Bt-.007,R(te)),n==="cafe")for(let _t=0;_t<10;_t++)Ue(Pt,ne+_()*.78,re+_()*.16,_(),.006,R(["#521e000d","#ffffff08"]));for(let re=0;re<24e3;re++)Ue(Pt,_()*r+l,_()*s+u,.013,.012,re%2?"#26150014":"#ffffff18");for(let re of[-1,1])Y(0,re*p,r,.3,.72,.5),Y(re*h,0,.3,s,.7,.45)}Ut();let $t=3490633,Ht=1646887,kt=13539666,jt=11975871,fe=16772548;function ie(Ft,Xt,Bt,Wt,te,re,ne,_t=0,P=E){k(Ft,Xt,Bt,Wt,te,re,ne,_t,P)}function zt(Ft,Xt,Bt){ie(0,o/2,p+.1,r,o,.2,Ft,0,B),ie(0,o/2,u-.1,r,o,.2,Ft,0,B),ie(h+.1,o/2,0,.2,o,s,Ft,0,B),ie(0,o+.08,0,r,.16,s,Xt,0,B),n==="range"&&ie(l-.1,o/2,0,.2,o,s,Ft);for(let Wt of[-1,1])k(0,.065,Wt*(p-.023),r,.13,.048,Bt),k(Wt*(h-.023),.065,0,.048,.13,s,Bt),k(Wt*(h-.052),o-.12,0,.108,.24,s,Bt);k(0,o-.1,p-.046,r,.2,.093,Bt)}function st(Ft,Xt){k(0,1.315,p-.058,2.42,2.63,.128,Xt);for(let Bt of[-1,1]){k(Bt*.545,1.25,p-.141,1.07,2.5,.07,Ft,0,G),k(Bt*.56,1.67,p-.182,.68,1.19,.018,Xt),k(Bt*.56,1.67,p-.2,.61,1.125,.025,6847872),k(Bt*.56,1.87,p-.218,.61,.035,.01,jt),k(Bt*.56,1.48,p-.218,.61,.035,.01,jt),wt([Bt*.126,.77,p-.254],[Bt*.126,1.36,p-.254],.021,jt,z,U);for(let Wt of[.81,1.32])k(Bt*.126,Wt,p-.221,.03,.03,.066,jt,0,z);k(Bt*.547,.163,p-.186,1.062,.3,.017,Xt)}k(0,2.86,p-.085,1.01,.297,.17,Xt),et(0,2.86,p-.172,.94,.235,yi,408,105,as("↖  出 口  EXIT","#0b6951","#ddfff2",51)),k(0,1.77,p-.219,.843,.289,.027,Xt),et(0,1.77,p-.236,.8,.26,yi,480,152,as("回到校园","#143536","#f0f5e6",61)),Y(0,p-.27,2.5,.3,.45,.28),ot("exit","返回校园",0,p-.65,1.46,yi)}function O(Ft,Xt,Bt=1,Wt=0,te=14472902,re=!0){Nt(Ft,Wt+.215*Bt,Xt,.226*Bt,.43*Bt,te,B,at),Nt(Ft,Wt+.426*Bt,Xt,.233*Bt,.05*Bt,te,E),Nt(Ft,Wt+.455*Bt,Xt,.204*Bt,.009*Bt,4273185,B);for(let ne=0;ne<23;ne++){let _t=2.39*ne,P=.64+_()*.93,Q=.08+(1.63-P)*.34,nt=Math.sin(_t)*Bt*Q,it=Math.cos(_t)*Bt*Q,D=[Ft,Wt+.41*Bt,Xt],ct=[Ft+nt*.5,Wt+Bt*(P-.094),Xt+it*.5],vt=[Ft+nt,Wt+Bt*P,Xt+it];wt(D,vt,.006*Bt,5793592,B);let K=H.set(vt[0]-ct[0],vt[1]-ct[1],vt[2]-ct[2]);ht.setFromUnitVectors(tm,K.normalize()),B.add(Ct,...vt,Bt*.076,Bt*(.16+_()*.13),Bt*.026,ht,R([3503437,3892767,8562506,6323764]))}Wt===0&&(Y(Ft,Xt,Bt*.44,Bt*.44,.6,.2),re&&pt(Ft,Xt,Bt*.53,Bt*.53))}function bt(Ft,Xt,Bt,Wt,te,re,ne){k(Ft,Xt+re*.5,Bt,Wt-.008,re-.005,te-.007,15391940);for(let _t of[.002,re-.002])k(Ft,Xt+_t,Bt,Wt,.004,te,ne);k(Ft-Wt/2+.003,Xt+re/2,Bt,.007,re,te,ne)}function Et(Ft,Xt,Bt,Wt=$t){k(Ft,Xt+.01,Bt,.34,.018,.231,Wt,0,z),k(Ft,Xt+.02,Bt-.032,.31,.005,.112,Ht);for(let te=0;te<5;te++)k(Ft,Xt+.023,Bt-.072+te*.021,.31,.002,.003,Wt);k(Ft,Xt+.022,Bt+.063,.124,.003,.074,8620428),k(Ft,Xt+.128,Bt-.134,.34,.217,.015,Wt,0,z,-.226),k(Ft,Xt+.128,Bt-.124,.315,.188,.004,3297121,0,T,-.226);for(let te=0;te<5;te++)k(Ft-.017,Xt+.162-.021*te,Bt-.127+te*.0047,.19-te%2*.055,.007,.003,te%2?15248755:8961740,0,T,-.226)}function Ot(Ft,Xt,Bt,Wt){Nt(Ft,Xt+.109,Bt,.036,.218,Wt,E),Nt(Ft,Xt+.213,Bt,.038,.009,jt,z),Nt(Ft,Xt+.233,Bt,.037,.034,Ht),Nt(Ft,Xt+.255,Bt,.016,.01,Ht)}function Lt(Ft,Xt,Bt,Wt,te,re){ie(l-.1,Wt*.5,0,.2,Wt,s,Ft),ie(l-.1,(o+te)*.5,0,.2,o-te,s,Ft);let ne=s-.9,_t=ne/Bt,P=te-Wt,Q=new Ze({map:Cv(_),toneMapped:!1}),nt={value:0};Q.customProgramCacheKey=()=>"roam-window-lights",Q.onBeforeCompile=mt=>{mt.uniforms.duskWindows=nt,mt.fragmentShader=`uniform float duskWindows;
`+mt.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        vec2 roomCell=floor(vMapUv*vec2(126.,52.));
        float useLight=step(.48,fract(sin(dot(roomCell,vec2(5.871,11.121)))*4649.5));
        float windowMask=1.-smoothstep(.028,.065,length(sampledDiffuseColor.rgb-vec3(.181,.238,.301)));
        diffuseColor.rgb+=vec3(.96,.637,.23)*windowMask*useLight*duskWindows;`)};let it=new ve(new Mn(s*4.8,12),Q);it.name="远景 · 校园",it.rotation.y=tn,it.position.set(l-3.4,2.18,0),f.add(it);for(let mt=0;mt<=Bt;mt++){let St=-ne*.5+mt*_t,Dt=mt===0||mt===Bt,qt=Dt?.92:.28;k(l-.025,(te+Wt)*.5,St,.25,P,qt,Ft),!Dt&&k(l+.113,(te+Wt)*.5,St,.043,P,.12,Xt)}let D=te-P*.23;for(let mt=0;mt<Bt;mt++){let St=(mt+.5-Bt/2)*_t;k(l+.053,D,St,.093,.084,_t,Xt),k(l+.055,Wt+.026,St,.09,.052,_t,Xt),k(l-.002,Wt+P*.5,St,.012,P,_t-.12,13032676,0,$);for(let Dt=-2;Dt<=2;Dt++){let qt=St+Dt*(_t-.23)/4;k(l+.055,Wt+P*.5,qt,.098,P,Dt===0?.088:.038,Xt),Math.abs(Dt)===1&&(k(l+.115,Wt+.64,qt+.038,.04,.114,.027,$t,0,z),k(l+.143,Wt+.68,qt+.01,.017,.025,.08,Ht,0,z))}if(re){let Dt=re+_()*.25;for(let qt=0;qt<Math.floor(Dt/.068);qt++)k(l+.167,te-.08-qt*.068,St,.078,.025,_t-.17,15591901,0,E,0,.59);for(let qt of[-.31,.31])k(l+.205,te-Dt/2,St+_t*qt,.009,Dt,.013,13026742)}}k(l+.089,Wt-.027,0,.4,.07,s,Xt),k(l+.093,te,0,.31,.14,s,Ft),n==="library"&&k(l+.06,3.7,0,.2,.28,s,Xt);let ct=Tt(l+.87,Math.min(3.3,o-.52),.3,16772561,31,11),vt=new Ur(16771273,.67);vt.position.set(-4,5,-3),f.add(vt);let K=new se(2373473),xt=new se(16757637),W=new se(16777215);x.push(mt=>{let St=Math.cos((mt-12.4)*yi/12),Dt=Q0((St+.16)*3,0,1),qt=Q0(1-Math.abs(St)*3,0,1);nt.value=1-Dt,Q.color.copy(K).lerp(W,Dt).lerp(xt,qt*.58),ct.intensity=(n==="cafe"?3:4)+Dt*17,ct.color.copy(W).lerp(xt,.32+qt*.65),gn.value=Dt*1.33,vt.intensity=.16+Dt*.37,vt.color.set(16773089).lerp(xt,qt*.7)})}function gt(Ft,Xt,Bt,Wt,te){let re=new X(Ft,Xt,Bt),ne=new X(Math.sin(Wt),0,Math.cos(Wt));E.add(U,Ft,Xt,Bt,te,.088,te,dt(Wt,tn),Ht),re.addScaledVector(ne,.048),et(...re,te*1.93,te*1.93,Wt,256,256,(Q,nt,it)=>{Ri(Q,128,128,127,"#fbf8f0");for(let D=0;D<60;D++){let ct=D*Ao/60,vt=D%5?119:109;En(Q,128+vt*Math.cos(ct),128+vt*Math.sin(ct),128+124*Math.cos(ct),128+124*Math.sin(ct),D%5?1:3,"#213539"),D%5===0&&Ie(Q,String(D/5||12),128+89*Math.sin(ct),128-89*Math.cos(ct),25,"#233237",650,"center")}});let _t=new qe;_t.position.copy(re),_t.rotation.y=Wt,f.add(_t);let P=[.42,.72].map((Q,nt)=>{let it=new bn(.053*te,Q*te,.01);it.translate(0,Q*te/2,0);let D=new ve(it,new Ze({color:nt?13192498:1057576}));return D.position.z=.011+nt*.012,_t.add(D),D});x.push(Q=>{P[0].rotation.z=-Q*Ao/12,P[1].rotation.z=-Q*Ao})}function Qt(Ft,Xt,Bt,Wt,te,re=$t,ne=fe){for(let _t of[-1,1])k(Ft+Wt*.4*_t,(o+Bt)*.5,Xt+te*.3*_t,.015,o-Bt,.015,re);k(Ft,Bt,Xt,Wt,.084,te,re),k(Ft,Bt-.044,Xt,Wt-.055,.013,te-.048,ne,0,T)}function Vt(Ft,Xt,Bt,Wt){k(Ft,o-.049,Xt,Bt,.098,Wt,15132379),k(Ft,o-.1,Xt,Bt-.11,.028,Wt-.11,3226682),k(Ft,o-.117,Xt,Bt-.32,.02,Wt-.32,14079949);for(let te=0;te<6;te++)k(Ft,o-.128,Xt-.09+te*.036,Bt-.45,.009,.011,11121068)}function ue(){zt(15460833,15132641,7634816),Lt(15460833,6515563,4,.91,3.62,.44),st(12618585,$t);for(let _t=0;_t<8;_t++)k(0,o-.012,u+_t*2,r,.031,.02,12895935);for(let _t of[-5.35,-2.04,1.41,4.71])for(let P of[-4.26,0,4.26])Qt(P,_t,3.52,2.46,.23,12699071,16776948);Qt(0,u+.77,3.55,7.7,.14,5662309);for(let _t of[-2.11,2.11])for(let P of[-3.51,3.13])Vt(_t,P,1.08,1.08);k(0,1.925,u+.093,10.38,2.47,.173,$t),k(0,1.92,u+.191,10.21,2.34,.035,1393725);for(let _t of[.749,3.101])k(0,_t,u+.214,10.37,.059,.069,jt,0,z);k(0,.722,u+.287,10.45,.045,.174,jt,0,z);for(let _t of[-1,1]){let P=_t*3.86;k(P,1.93,u+.232,.028,2.28,.013,5272681),k(P,.78,u+.298,.22,.071,.08,12434584);for(let Q of[0,1,2])k(P+_t*(.31+Q*.08),.76,u+.312,.067,.021,.019,Q?16249823:16768145,Q*.62,B);k(_t*5.56,2.66,u+.22,.371,.731,.36,$t);for(let Q of[2.53,2.84])E.add(U,_t*5.56,Q,u+.409,.13,.035,.13,dt(0,tn),Ht),yt(_t*5.56,Q,u+.438,.106,6711398)}et(-3.845,1.91,u+.263,2.265,2.051,0,520,474,(_t,P,Q)=>{let nt="#c1d2b5",it="#f7d895";_t.rotate(-.022),Ie(_t,"01   空 气 阻 力",15,54,35,it),En(_t,15,84,325,84,2,it),Ie(_t,"Fᴅ  =   ½ ρ v² Cᴅ A",31,153,43,nt,400,"left","Georgia"),Ie(_t,"若速度提高 20% …",31,237,29,nt,400),Ie(_t,"F₂ / F₁ = 1.2² = 1.44",31,314,36,nt,400,"left","Georgia"),Ie(_t,"∴  阻力增加 44%",31,398,33,it)}),et(3.872,1.91,u+.263,2.228,2.051,0,516,474,(_t,P,Q)=>{let nt="#c1d2b5",it="#f7d895";Ie(_t,"02   阻力与速度",24,54,33,it),En(_t,47,102,47,386,2,nt),En(_t,47,386,434,386,2,nt),Ie(_t,"F",21,114,31,nt),Ie(_t,"v",445,384,31,nt),_t.beginPath(),_t.moveTo(47,386),_t.quadraticCurveTo(248,385,398,115),_t.strokeStyle=it,_t.lineWidth=3,_t.stroke(),_t.setLineDash([6,8]),En(_t,47,240,312,240,1,nt),En(_t,312,240,312,386,1,nt),Ri(_t,312,240,5,it),Ie(_t,"F ∝ v²",139,151,37,nt,500)}),k(0,2.038,u+.305,5.099,2.745,.084,2240310),k(0,3.46,u+.315,5.17,.12,.146,jt),et(0,2.046,u+.351,4.98,2.63,0,1080,576,(_t,P,Q)=>{let nt=_t.createLinearGradient(0,0,P,Q);nt.addColorStop(0,"#0f2c47"),nt.addColorStop(1,"#16596b"),Ue(_t,0,0,P,Q,nt);for(let it=0;it<42;it++)En(_t,0,it*23,P,it*23,1,"#b0e1ec10");for(let it=0;it<48;it++)En(_t,it*23,0,it*23,Q,1,"#b0e1ec10");Ie(_t,"轨道交通工程     /     公开课",58,59,25,"#87d8e5",400),Ie(_t,"高速列车与空气动力学",54,143,66,"#fffcf1",700),Ie(_t,"AERODYNAMICS  OF  HIGH-SPEED  TRAINS",59,205,21,"#9ddbdc",500),Ie(_t,"01",1012,61,28,"#eba968",600,"right"),En(_t,62,248,137,248,5,"#ffc274");for(let it=0;it<9;it++)_t.beginPath(),_t.moveTo(49,304+it*20),_t.bezierCurveTo(514,304+it*20,481,249+it*7,1057,259+it*9),_t.strokeStyle=it%3?"#73cbc5":"#f6b663",_t.lineWidth=2,_t.stroke();_t.beginPath(),_t.moveTo(P,351),_t.lineTo(875,351),_t.bezierCurveTo(760,351,736,359,604,429),_t.bezierCurveTo(500,489,487,500,571,506),_t.lineTo(P,506),_t.closePath(),_t.fillStyle="#eaf0ea",_t.fill(),_t.beginPath(),_t.moveTo(629,423),_t.lineTo(739,374),_t.lineTo(789,374),_t.lineTo(734,423),_t.closePath(),_t.fillStyle="#1e374a",_t.fill(),Ue(_t,848,378,232,45,"#24384a");for(let it=0;it<4;it++)Ue(_t,896+48*it,378,6,45,"#ebefea");Ue(_t,608,448,472,7,"#cc4c37"),En(_t,451,521,P,521,5,"#a2bcc7"),Ie(_t,"中 南 大 学    ·    "+t,56,525,23,"#f0f5df",500)}),gt(4.238,3.592,u+.134,0,.272),Nt(0,3.78,-3.19,.044,.62,$t),Kt(0,3.403,-3.19,.55,.155,.411,.031,15198435),E.add(U,.11,3.406,-3.41,.06,.052,.06,dt(0,tn),Ht),T.add(U,.11,3.406,-3.44,.042,.022,.042,dt(0,tn),11460607);for(let _t=0;_t<10;_t++)k(-.198+.039*_t,3.391,-2.982,.018,.059,.01,6385779);let te=-1.89,re=-5.69;pt(te,re,1.88,.787),Y(te,re,1.98,.84,.64,.21),k(te,.51,re,1.72,1.02,.696,$t),k(te,.531,re+.36,1.61,.844,.059,13343591,0,G),k(te,1.04,re,1.91,.081,.804,8016180,0,G),et(te,.57,re+.393,1.17,.33,0,460,122,as("中 南 大 学","#82532c","#ffe6ae",57)),k(te-.38,1.18,re,.065,.231,.062,Ht),k(te-.38,1.391,re,.622,.347,.045,Ht,0,E,-.2),wt([te+.51,1.072,re+.04],[te+.51,1.408,re-.09],.014,Ht),wt([te+.51,1.408,re-.09],[te+.51,1.453,re-.232],.025,Ht),bt(te+.182,1.083,re,.226,.3,.032,2250613),At(19,-1.37,-6.449,yi),O(-5.684,-6.29,1.244),O(5.629,-6.91,1.513);let ne=0;for(let _t=0;_t<6;_t++){let P=-3.436+_t*1.47;for(let Q of[-1,1])for(let nt=0;nt<2;nt++){let it=Q*(1.935+nt*2.481),D=1.937;pt(it,P+.206,D,1.078),Y(it,P+.197,D,1.013,.29,.288),k(it,.751,P,D,.057,.486,14923128,0,G),k(it,.569,P-.194,D-.049,.259,.029,13411945,0,G),k(it,.582,P,D-.13,.024,.288,7634816);for(let ct of[-1,1]){let vt=it+ct*.468,K=it+ct*.838;k(K,.385,P,.056,.725,.09,7634816),k(K,.031,P+.191,.077,.056,.952,7634816),k(K,.229,P+.456,.054,.432,.071,7634816),k(vt,.434,P+.484,.752,.05,.411,13211482,0,G),k(vt,.746,P+.68,.758,.289,.05,14397046,0,G,-.134);for(let W of[-1,1])k(vt+.265*W,.566,P+.641,.028,.494,.034,7634816,0,E,-.134);(_t+nt+(ct===-1?1:0)+(Q===1?2:0))%4===0&&!(_t===5&&nt===0)?(At(2+ne++,vt,P+.476,0,!0),_()<.31?Et(vt,.781,P,7634816):bt(vt,.781,P,.224,.299,.018,15000791),Ot(vt+.32,.781,P-.069,R([5869210,13421755,8738122]))):_()>.84&&bt(vt-.116,.781,P-.039,.17,.244,.024,R([1393725,7040653,10048328]))}}}for(let _t=0;_t<3;_t++){let P=-3.41+_t*3.46;k(h-.052,2.46,P,.095,1.48,1.076,8741696);let Q=["列车风","微压波","减 阻"][_t];et(h-.104,2.46,P,1.006,1.399,-tn,279,383,(nt,it,D)=>{Ue(nt,0,0,it,D,"#e4e3ce"),Ie(nt,"RAIL    /    0"+(_t+1),21,36,17,"#5c6a6e"),Ie(nt,Q,20,99,51,"#21495b");for(let ct=0;ct<21;ct++)nt.beginPath(),nt.moveTo(0,198+ct*7),nt.bezierCurveTo(127,153+ct*9,121,308+ct*4,it,158+ct*6),nt.strokeStyle=ct%4?"#32808f":"#e49746",nt.lineWidth=3,nt.stroke()})}ot("lesson","听课 · 高速列车与空气动力学",0,-4.75,1.93),ot("lesson","听课 · 高速列车与空气动力学",0,.1,1.78),ot("lesson","听课 · 高速列车与空气动力学",0,4.24,1.94),ot("sit","入座自习",2.89,4.981,1.41,0,[2.4,4.393,0]),Tt(-2.1,3.2,-4.033,16775147,22,10),Tt(3.12,3.2,1.63,16776698,30,11),Tt(0,3.17,5.14,16775916,21,9),Yt(0,-5.3,4,1.9,"#ffffe441")}function ge(){let ne="#f8cd8e",_t="#16382f",P="#f6edda";zt(14140582,9796452,8410172),Lt(14799289,4144432,4,.69,3.74,.31),st(8410172,4471601);function Q(K,xt,W,mt=1,St=!0){let Dt=mt;Nt(K,xt+.006*Dt,W,.104*Dt,.01*Dt,15787475,E),Nt(K,xt+.061*Dt,W,.066*Dt,.104*Dt,15787475,E,at),Nt(K,xt+.114*Dt,W,.059*Dt,.004*Dt,8999725),St&&yt(K+.068*Dt,xt+.064*Dt,W,.029*Dt,15787475);for(let qt=-1;qt<=1;qt++)E.add(Ct,K+qt*.017*Dt,xt+.116*Dt,W,.012*Dt,.002*Dt,.025*Dt,dt(qt*-.56),16311491)}function nt(K,xt,W,mt=.168){Nt(K,o-.066,xt,mt*.43,.127,$t),Nt(K,(W+o)*.5,xt,.009,o-W,Ht),Nt(K,W+mt*.93,xt,mt*.38,mt*.41,kt,z),q(K,W,xt,mt,16768418,T),yt(K,W-.023,xt,mt*.996,kt,z,0,tn)}for(let K=-11;K<=11;K++)k(K*.488,o-.157,0,.113,.31,s,7160358,0,G);for(let K of[-4.14,3.99])for(let xt of[-.35,2.31,4.8])nt(K,xt,2.471,.167);for(let K=-2;K<=2;K++)nt(K*1.59,-3.35,K%2?3.368:3.572,.157);k(0,1.9,u+.067,r-.18,3.8,.142,8542009,0,G),k(0,1.291,u+.202,10.8,1.293,.154,3429961);for(let K=-30;K<=30;K++)k(K*.174,1.385,u+.301,.008,1.052,.021,8231302);for(let K=0;K<7;K++)k(0,.926+K*.163,u+.305,10.73,.006,.013,8231302);k(0,.466,u+.564,10.64,.932,.979,8410172,0,G),k(0,.954,u+.58,10.78,.094,1.04,15129284),pt(0,u+.558,10.76,1.11);for(let K=-6;K<=6;K++)k(K*.8,.47,u+1.062,.778,.746,.041,8541490,0,G),k(K*.8,.71,u+1.103,.22,.026,.056,kt,0,z);let it=(K,xt,W)=>{Ue(K,0,0,xt,W,_t),K.strokeStyle=ne,K.lineWidth=4,K.beginPath(),K.arc(xt*.5,W*.325,W*.2,yi*.96,2.04*yi),K.stroke(),K.beginPath();for(let[mt,St]of[[.293,.355],[.408,.251],[.47,.336],[.547,.181],[.63,.307],[.73,.349]])K.lineTo(xt*mt,W*St);K.stroke();for(let mt=0;mt<3;mt++)K.beginPath(),K.moveTo(xt*.31,W*(.37+.027*mt)),K.bezierCurveTo(xt*.47,W*(.298+.04*mt),xt*.59,W*(.465+.017*mt),xt*.69,W*(.356+.029*mt)),K.stroke();Ie(K,"麓   隅",xt*.5,W*.614,W*.24,ne,500,"center",'"STSong","SimSun",serif'),Ie(K,"L U Y U    C O F F E E",xt*.5,W*.823,W*.059,P,600,"center")};k(0,2.67,u+.283,2.486,2.198,.183,kt,0,z),et(0,2.67,u+.381,2.433,2.146,0,630,550,it);for(let K of[-1,1]){let xt=K*3.44;k(xt,2.524,u+.178,3.875,2.089,.13,4204832,0,G);for(let W of[1.58,2.208,2.844,3.472])k(xt,W,u+.452,3.96,.071,.474,12686177,0,G),k(xt,W-.042,u+.593,3.831,.025,.055,16767879,0,T);for(let W=0;W<3;W++)for(let mt=-6;mt<=6;mt++){let St=xt+mt*.27,Dt=1.619+.632*W,qt=u+.429;if((mt+W+1)%3===0)for(let ee=0;ee<3;ee++)Nt(St,Dt+ee*.096+.056,qt,.079,.109,ee%2?15129284:15787987,E,at);else{let ee=.271+_()*.128;k(St,Dt+ee*.5,qt,.189,ee,.112,R([14729626,5400921,10118992,14996915,9195828])),k(St,Dt+ee-.022,qt,.204,.027,.131,10584654),k(St,Dt+ee*.516,qt+.058,.113,.116,.013,15129284),k(St,Dt+ee*.569,qt+.068,.077,.019,.01,5454373)}}}for(let K=-2;K<=2;K++)Nt(-1.11+.149*K,1.193,u+.669,.063,.386,7619372);let D=-3.491;pt(0,D,7.93,1.042),Y(0,D,8.16,1.22,.81,.29),Kt(0,.504,D,7.7,.973,.917,.113,2247748),Kt(0,1.032,D,7.95,.116,1.032,.057,15787475),k(0,.103,D+.457,7.53,.109,.022,kt,0,z);for(let K=-52;K<=52;K++)Nt(K*.071,.521,D+.464,.024,.79,K%3===0?9132345:9987908,G,rt);k(0,.952,D+.493,7.47,.032,.018,16767379,0,T),k(.01,.571,D+.51,2.42,.671,.072,2247748),et(.01,.571,D+.551,2.367,.628,0,746,199,(K,xt,W)=>{Ue(K,0,0,xt,W,_t),Ie(K,"麓 隅",41,94,99,ne,500),En(K,317,37,317,155,3,ne),Ie(K,"L U Y U    C O F F E E",358,74,29,P),Ie(K,"中 南 大 学   /   "+t,358,128,26,ne,500)});let ct=-2.252;Kt(ct,1.382,D-.097,1.204,.587,.597,.061,2247748),k(ct,1.279,D+.222,1.161,.314,.057,Ht),k(ct,1.127,D+.3,1.143,.074,.303,jt,0,z),k(ct,1.594,D+.214,1.157,.046,.03,kt,0,z);for(let K=0;K<3;K++){let xt=ct+(K-1)*.347;Nt(xt,1.394,D+.308,.067,.105,jt,z),wt([xt,1.357,D+.307],[xt+.069,1.371,D+.468],.023,Ht),Q(xt,1.164,D+.319,.82);for(let W=0;W<3;W++)Nt(xt,1.727+W*.062,D-.079,.065,.09,15787475,E,at);k(xt,1.524,D+.223,.092,.035,.008,16770711,0,T)}Nt(ct-.906,1.295,D,.132,.411,Ht),Nt(ct-.906,1.64,D,.145,.281,5453350,E,at),Nt(ct-.906,1.797,D,.156,.037,jt,z);for(let K=0;K<4;K++)Q(-1.331+K*.216,1.093,D+.167,.965);k(.364,1.204,D,.045,.229,.048,$t),k(.364,1.401,D,.472,.328,.044,Ht,0,E,-.29),et(.364,1.411,D+.027,.425,.265,0,309,181,(K,xt,W)=>{Ue(K,0,0,xt,W,_t),Ie(K,"在 这 里 点 单",24,54,31,P),Ue(K,23,97,264,2,ne),Ie(K,"ORDER   HERE",25,133,21,ne)},-.29);let vt=2.485;for(let K of[1.125,1.423,1.736])k(vt,K,D,2.05,.041,.753,kt,0,z);for(let K of[-1,1]){for(let xt of[-1,1])Nt(vt+K,1.429,D+xt*.355,.018,.611,kt,z);k(vt,1.432,D+.361*K,1.974,.591,.009,14612218,0,$)}for(let K=0;K<2;K++)for(let xt=0;xt<6;xt++){let W=vt-.785+xt*.314,mt=1.15+K*.293,St=D+.069;if(Nt(W,mt,St,.131,.014,15129284),K===0)Nt(W,mt+.063,St,.083,.102,11164716),Nt(W,mt+.114,St,.087,.027,15787475),q(W,mt+.148,St,.024,13127982);else for(let Dt=-2;Dt<=2;Dt++){let qt=1-Math.abs(Dt)*.21;B.add(tt,W+Dt*.043,mt+.039,St+.012*Dt*Dt,.035,.059*qt,.098*qt,dt(-Dt*.12),Dt%2?16757317:14125364)}}for(let K of[-1,1]){let xt=K*2.854;for(let W of[-1,1])Nt(xt+.955*W,3.718,-4.889,.012,.976,Ht);k(xt,2.724,-4.889,2.589,1.141,.082,kt,0,z),et(xt,2.724,-4.842,2.523,1.074,0,674,287,(W,mt,St)=>{Ue(W,0,0,mt,St,_t),K===1?(Ie(W,"咖  啡  与  抹  茶",31,42,28,ne),Ie(W,"MENU",mt-28,43,26,ne,600,"right"),En(W,30,73,642,73,2,"#7f8a68"),[["冰拿铁","Iced latte","12"],["美式","Americano","9"],["抹茶","Matcha","15"]].forEach(([Dt,qt,ee],xe)=>{let be=112+xe*63;Ie(W,Dt,29,be,37,P),Ie(W,qt,203,be+1,26,P,400),Ie(W,"¥ "+ee,638,be,37,ne,700,"right")})):(Ie(W,"每日手作",28,42,30,ne),Ie(W,"FRESHLY  BREWED",640,43,22,ne,600,"right"),En(W,30,73,642,73,2,"#7f8a68"),Ie(W,"今天也要好好喝咖啡",26,141,44,P,500),Ie(W,"豆香  /  坚果   ·   可可   ·   蜂蜜",28,225,30,ne,500))})}At(4,-.271,-4.337,yi),ot("buy","麓隅咖啡 · 点单",0,-2.329,2.14),k(l+.556,.764,.983,.786,.09,8.964,12686177,0,G),pt(l+.556,.974,.846,8.977),k(l+.41,.378,.983,.215,.757,8.463,2247748);for(let K=0;K<6;K++){let xt=l+1.355,W=-2.742+K*1.411;Nt(xt,.417,W,.231,.079,8865065,G),yt(xt,.194,W,.191,kt,z,0,tn);for(let mt=0;mt<4;mt++){let St=(mt+.5)*tn,Dt=Math.sin(St),qt=Math.cos(St);wt([xt+.214*Dt,.013,W+.214*qt],[xt+.162*Dt,.391,W+.162*qt],.021,4469034)}Y(xt,W,.421,.409,.47,.196),pt(xt,W,.406,.406),K%2?Q(xt-.681,.81,W):O(xt-.881,W+.236,.381,.81,15129284)}Kt(h-.481,.252,.886,.885,.441,8.371,.072,4810841),Kt(h-.123,.931,.886,.243,.912,8.489,.095,2247748),k(h-.197,1.418,.886,.417,.065,8.508,8410172,0,G);for(let K=0;K<38;K++)k(h-.255,1.002,-3.266+K*.223,.024,.687,.015,3695188);pt(h-.484,.858,.934,8.412);for(let K=0;K<3;K++){let W=-1.441+K*2.462,mt=3.882-.951;Nt(3.882,.021,W,.349,.041,$t),Nt(3.882,.4,W,.051,.76,kt,z),Nt(3.882,.756,W,.62,.067,15787475),Nt(3.882,.719,W,.612,.025,8410172,G),pt(3.882,W,1.156,1.14),Y(3.882,W,1.187,1.153,.416,.27),Q(3.882+.269,.794,W-.159),K===0?(bt(3.882-.168,.791,W,.22,.304,.042,2247748),bt(3.882-.232,.835,W,.179,.239,.024,11756600)):Q(3.882-.28,.793,W+.023),O(3.882,.38+W-.09,.21,.794,2247748,!1),Kt(mt,.411,W,.623,.128,.62,.06,12088395),Kt(mt-.25,.732,W,.138,.567,.62,.061,12353367);for(let St of[-1,1])for(let Dt of[-1,1])wt([mt+St*.262,.01,W+Dt*.27],[mt+St*.22,.401,W+Dt*.211],.023,8410172);pt(mt,W,.601,.637),Y(mt,W,.613,.677,.55,.189),K===1&&At(6,5.033,W,tn,!0),K===2&&At(14,mt,W,-tn,!0),et(h-.024,2.721,W,1.626,1.977,-tn,376,464,(St,Dt,qt)=>{Ue(St,0,0,Dt,qt,"#f1ddaf"),Ri(St,181,184,151,["#155549","#aa5132","#db9549"][K]),Ri(St,181,191,89,_t),Ri(St,181,191,78,"#ecd5a2"),Ri(St,181,191,66,K===0?"#bc7347":K===1?"#533125":"#87974a"),Ie(St,["冰拿铁","美式","抹茶"][K],27,374,42,_t),Ie(St,["ICED LATTE","AMERICANO","MATCHA"][K],29,427,22,_t)})}ot("sit","坐下 · 临窗座",-3.764,1.478,1.21,tn,[l+1.355,1.491,tn]),ot("sit","坐下 · 双人桌",2.017,-1.43,1.159,-tn,[2.931,-1.441,-tn]),O(-4.39,5.913,1.29),O(4.479,5.882,1.43),O(-4.815,-4.712,1.428);for(let K of[-2.03,1.584,4.328])Yt(3.342,K,1.32,1.46,"#ffe2a628");Y(h-.63,.887,.921,8.54,.57,.283),Y(l+.53,.9,.997,8.911,.44,.317),gt(-2.289,2.409,p-.072,yi,.478),Tt(0,2.78,-4.391,16764815,30,9),Tt(3.171,2.469,.234,16758883,16,8),Tt(-2.362,2.712,3.243,16768157,15,8)}function Le(){zt(4543841,2238513,1647403),st(4543841,Ht);let ne=7.42;y[2]=ne+.37,Y(0,ne,13.5,.91,.74,.33);for(let W=0;W<24;W++){let mt=u+.47+W*.901;for(let St of[-1,1]){let Dt=(h-.14)*St;k(Dt,2.384,mt,.264,4.77,.869,W%2?2570309:3162698,0,B),k(Dt-St*.164,.53,mt,.093,.075,.863,W%3===1?8122082:15770444,0,T),k(Dt-St*.164,3.12,mt,.093,.025,.863,8122082,0,T);for(let qt=0;qt<4;qt++)k(Dt-St*.157,1.934,mt+.172*qt-.28,.054,2.178,.057,1647403,0,B)}W%2===0&&(k(0,o-.37,mt,r-.36,.681,.66,W%4===0?1647403:3490636,0,B,.31),W%4===0&&k(0,o-.73,mt-.074,r-.62,.032,.132,14679039,0,T))}for(let W=0;W<28;W++)k(-6.75+W*.5,2.404,u+.185,.477,4.79,.352,W%2?1647403:1120542);for(let W of[-1,1])k(0,W===-1?.32:3.85,u+.396,r-.384,.062,.055,9232088,0,T),k(W*6.29,2.06,u+.419,.079,3.77,.083,15770444,0,T);let _t=[-4.869,-2.419,0,2.419,4.869];for(let W of[-6.102,-3.648,-1.209,1.209,3.648,6.102]){k(W,.046,-2.98,.099,.093,20.77,4543841),k(W,.099,-2.98,.037,.013,20.77,7912373,0,T);for(let mt=0;mt<15;mt++)k(W,.111,6.649-mt*1.39,.072,.015,.229,11862005,0,T)}for(let W=0;W<9;W++)Ue(Pt,-6.279,6-W*2,12.56,.038,W%2?"#69747a":"#a5aea9");for(let W of[-1,1])k(0,4.382+.236*W,-3,r-.5,.083,.095,1647403);function P(W,mt){let St="#fff3df",Dt="#111b27",qt="#72ffff";Ri(W,256,256,256,St),Ri(W,256,256,245,mt?qt:Dt),Ri(W,256,256,235,St);for(let ee=9;ee>=1;ee--){let xe=ee*24;Ri(W,256,256,xe,ee>6?Dt:St),Ri(W,256,256,xe-2.2,ee>6?St:ee>3?Dt:mt?"#1ea599":"#e94e2e")}for(let ee=1;ee<=9;ee++){let xe=ee*24-11;if(ee!==1)for(let be of[-1,1])Ie(W,String(11-ee),256+be*xe,256,13,ee>6?Dt:St,700,"center")}if(mt)En(W,193,263,240,306,17,St),En(W,229,307,334,189,17,St);else{Ri(W,256,256,9,St);for(let ee=0;ee<4;ee++){let xe=Math.cos(ee*tn),be=Math.sin(ee*tn);En(W,256+xe*240,256+be*240,256+xe*198,256+be*198,10,Dt)}}}function Q(W){let mt=Ma(512,512);return P(mt,W),new Ze({map:Sa(mt),toneMapped:!1})}let nt=Q(!1),it=Q(!0),D=new il(1,56);D.attributes.position.setXY(0,.175,.049),D.attributes.uv.setXY(0,.5875,.5245);let ct=new bn(1,1,1),vt=new Vn({color:4543841,shininess:72}),K=new Ze({color:8122082,toneMapped:!1}),xt=new ir(1,.016,8,48);_t.forEach((W,mt)=>{let St=[-1.391,-4.66,-9.874,-4.66,-1.391][mt],Dt=[.679,.79,.98,.79,.679][mt],qt=3.718;k(W,qt+.042,St,2.29,.141,.17,10005178),k(W,qt,St+.103,2.199,.071,.07,1647403);for(let We of[-1,1])k(W+.711*We,4.127,St,.051,.819,.072,4543841);k(W,qt-.069,St+.072,2.013,.037,.061,mt===2?15770444:8122082,0,T),k(W,qt+.358,St+.152,.833,.52,.131,1120542),et(W,qt+.358,St+.229,.774,.459,0,178,108,as("0"+(mt+1),"#101b23",mt===2?"#ffb64f":"#a6fff4",76,700));let ee=new ve(D,nt);ee.name="运动靶 0"+(mt+1),ee.scale.setScalar(Dt),ee.userData.lane=mt+1,ee.userData.radius=Dt,f.add(ee),w.push(ee);let xe=new ve(ct,vt);f.add(xe);let be=new ve(xt,K);be.visible=!1,ee.add(be);let he=0;ee.userData.hit=()=>{he=.43,ee.material=it,be.visible=!0,be.scale.setScalar(1.031)},b.push((We,De)=>{let Tn=(mt===2?1.65:1.563)+(.135+.051*(mt%2))*Math.cos(.78*We+mt*2.51),pr=W+(mt===2?.154:.383)*Math.sin(We*(1.006+mt*.123)+mt*1.691);ee.position.set(pr,Tn,St+.208),xe.scale.set(.093,qt-Tn,.069),xe.position.set(pr,(Tn+qt)*.5,St+.095),he>0&&(he=Math.max(0,he-Math.max(De,0)),be.scale.setScalar(1.027+.257*(1-he/.43)),he===0&&(ee.material=nt,be.visible=!1))}),Yt(W,St,.916,1.753,mt===2?"#e197615e":"#34c8ce60"),k(W,.437,ne,2.342,.856,.309,1647403),k(W,.922,ne,2.365,.085,.637,10005178),k(W,.978,ne,2.231,.029,.566,1120542),k(W,.836,ne+.169,2.094,.024,.024,mt===2?15770444:8122082,0,T),k(W-1.139,.319,ne+.125,.076,.619,.119,4543841),et(W,.521,ne+.172,.827,.293,0,282,102,as("LANE   0"+(mt+1),"#182831","#cfe9e4",48,600)),Nt(W+.93,1.028,ne,.061,.069,$t),Nt(W+.93,1.071,ne,.045,.037,mt===2?15770444:8122082,T)});for(let W of[-1,1]){let mt=W*6.511;Kt(mt,1.341,10.921,.803,2.662,3.742,.072,1647403),pt(mt,10.921,.823,3.756);for(let St=0;St<6;St++)for(let Dt=0;Dt<2;Dt++){let qt=9.392+St*.614,ee=.731+1.241*Dt;k(mt-W*.433,ee,qt,.081,1.194,.577,4543841),k(mt-W*.498,ee,qt+.186,.056,.251,.041,$t),k(mt-W*.481,ee+.466,qt,.012,.061,.414,Ht);for(let xe=0;xe<3;xe++)k(mt-W*.477,ee-.44+xe*.051,qt,.017,.031,.32,1647403)}et(mt-W*.485,3.18,10.932,3.612,.796,-W*tn,646,146,as("装 备 柜    /    LOCKERS","#142832","#b6f2ed",44));for(let St=0;St<14;St++){let Dt=W*(1.399+St*.355);k(Dt,1.85,p-.057,.322,3.67,.097,St%2?$t:1647403)}}et(0,3.674,p-.146,6.301,.795,yi,978,126,as("运 动 射 击    /    VIRTUAL  RANGE","#0e1d25","#b5ece8",52)),et(-3.901,1.926,p-.122,3.308,1.853,yi,571,326,(W,mt,St)=>{Ue(W,0,0,mt,St,"#0b1d28"),Ie(W,"计时挑战",32,59,44,"#ffd29c"),En(W,32,105,537,105,4,"#70ccc0"),Ie(W,"站在射击台前，瞄准移动圆靶。",32,164,32,"#eef9f1",500),Ie(W,"击中后靶心会亮起绿光。",32,218,32,"#eef9f1",500),Ie(W,"S P O R T    ·    0 1   —   0 5",32,288,20,"#70ccc0")});for(let W of[-3.744,0,3.744])Qt(W,10.61,4.365,3.45,.21,1647403,11857646);for(let W of[-4.049,4.049])k(W,o-.319,10.87,.102,.201,4.612,15770444,0,z),Tt(W,3.206,9.448,12447743,19,9);Tt(0,3.273,-5.338,13297663,42,14),Tt(0,3.033,3.529,16765857,29,12),Ue(Pt,-6.72,8.14,13.44,.082,"#eeb668"),Ue(Pt,-6.72,8.33,13.44,.024,"#d9ba79");for(let W=-14;W<=14;W++)En(Pt,.449*W,7.816,.449*W+.29,8.128,.157,"#e2a14e");for(let W of[-1,1])Ue(Pt,W*1.185,8.398,.044,2.776,"#59b1ac");ot("shoot","开始打靶挑战",0,9.26,1.921),M.push(nt,it,nt.map,it.map)}function Qe(){let ne=[9396309,3498341,8009266,5204054,13679753,11830849,14930856,5797254,4804708,9915190,10843474];zt(14800055,7491645,6306340),Lt(15655370,6306340,5,.953,6.629,0),st(7554353,3352863);for(let D=-10;D<=10;D++)k(D*.759,o-.121,0,.125,.241,s,5124125,0,G),D%4===0&&k(D*.759,o-.248,0,.055,.02,s-.1,16768149,0,T);let _t=Ma(976,572);Ue(_t,0,0,976,572,"#241817");for(let D=0;D<6;D++){let ct=0;for(;ct<970;){let vt=5+_()*12,K=53+_()*32,xt=(D+1)*95;Ue(_t,ct,xt-K,vt-1,K,"#"+R(ne).toString(16)),Ue(_t,ct+1,xt-13,vt-3,6,"#d6bc8a"),Ue(_t,ct+1,xt-K+5,vt-3,3,"#c5b692"),ct+=vt}}let P=v(new Ei({map:Sa(_t)}),"夹层 · 藏书");function Q(D,ct,vt,K,xt,W=2.04){let mt=Math.sign(D),St=vt;k(D,1.34,ct,W,2.65,.518,6306340,St,G),k(D-mt*.281,1.329,ct,W-.107,2.47,.083,3481880,St);for(let Dt=0;Dt<=6;Dt++){let qt=.122+.367*Dt;if(k(D-mt*.322,qt,ct,W,.043,.584,12224080,St,G),Dt===6)continue;let ee=-W*.5+.075;for(;ee<W*.5-.091;){let xe=.031+_()*.047,be=.172+_()*.143,he=.178+_()*.057,We=ct+(ee+xe*.5),De=qt+.023,Tn=D-mt*(.328+.5*he);k(Tn,De+be*.5,We,xe-.003,be,he,R(ne),St,B),k(D-mt*(.33+he),De+.045,We,xe-.005,.033,.008,_()>.19?14010022:11241795,St,B),_()>.56&&k(D-mt*(.33+he),De+be-.026,We,xe-.009,.009,.006,13014612,St),ee+=xe}}for(let Dt of[-1,1])k(D-mt*.295,1.239,ct+Dt*(W*.5-.027),.058,2.46,.599,12224080,St,G);k(D-mt*.282,2.488,ct,W,.309,.645,6306340,St,G),k(D-mt*.612,2.354,ct,W-.02,.023,.043,16767894,St,T),et(D-mt*.611,2.523,ct,W-.18,.212,St,433,57,as("0"+xt+"   /   "+K,"#462d1e","#f9dd9e",35)),pt(D-mt*.118,ct,.97,W),Y(D-mt*.199,ct,1.211,W,.789,.282)}for(let D of[-1,1]){let ct=D*6.695;k(ct,3.249,0,2.61,.22,s,12224080,0,G),k(D*5.424,3.275,0,.204,.36,s,6306340,0,G),k(D*5.422,3.086,0,.069,.029,s-.382,16771004,0,T),k(D*5.451,4.37,0,.097,.115,s,12224080,0,G);for(let vt=0;vt<=60;vt++)k(D*5.457,3.823,-8.928+vt*.296,.028,1.04,.029,kt,0,z);for(let vt=0;vt<4;vt++){let K=-6.32+vt*4.069;if(Nt(D*5.987,1.627,K,.182,3.254,6306340,G),Nt(D*5.987,.153,K,.245,.306,13014612),Nt(D*5.987,3.041,K,.264,.176,13014612),pt(D*5.987,K,.42,.42),Y(D*5.987,K,.523,.539,.67,.31),D===1||vt%2===0){let xt=D*7.65;k(xt,4.694,K,.516,2.635,2.95,6306340,0,G),P.add(ft,xt-D*.262,4.686,K,2.821,2.439,1,dt(-D*tn),15658990);for(let W=0;W<=6;W++)k(xt-D*.392,3.476+.403*W,K,.349,.055,2.946,12224080,0,G);for(let W of[-1,1])k(xt-D*.283,4.702,K+1.443*W,.47,2.64,.077,12224080,0,G)}}for(let vt=0;vt<3;vt++){let K=-4.674+vt*4.141,xt=D===1?["建 筑 与 工 程","医 学 与 健 康","交 通 运 输"][vt]:["文 学 与 艺 术","历 史 与 地 理","自 然 科 学"][vt];Q(D*7.462,K,-D*tn,xt,D===1?vt+4:vt+1,2.416),Qt(D*6.674,K,2.936,.137,2.28,13014612,16770220)}}k(0,3.211,p-.73,10.868,.275,1.46,12224080,0,G),k(0,3.213,p-1.464,10.86,.328,.109,6306340,0,G),k(0,3.046,p-1.464,10.706,.017,.045,16771500,0,T),k(0,4.354,p-1.417,10.816,.106,.104,12224080,0,G);for(let D=0;D<37;D++)k(-5.38+D*.298,3.839,p-1.421,.032,1.003,.034,kt);for(let D of[-1,1])for(let ct=0;ct<2;ct++){let vt=D*(1.31+2.71*ct);P.add(ft,vt,4.779,p-.125,2.56,2.489,1,dt(yi),16379095);for(let K=0;K<7;K++)k(vt,3.53+.413*K,p-.206,2.691,.067,.383,12224080,0,G);k(vt+D*1.301,4.772,p-.205,.075,2.543,.361,6306340,0,G)}k(0,3.299,u+.091,10.892,6.597,.18,6306340,0,G);for(let D=-30;D<=30;D++)k(D*.17,3.241,u+.209,.054,6.4,.07,8540984,0,G);k(0,2.76,u+.342,6.19,5.519,.213,13014612,0,z),et(0,2.798,u+.459,6.063,5.323,0,903,793,(D,ct,vt)=>{Ue(D,0,0,ct,vt,"#12352f"),D.strokeStyle="#b79661",D.lineWidth=3,D.beginPath(),D.arc(ct/2,261,210,yi,Ao),D.stroke();for(let K=0;K<4;K++){let xt=108+K*23;D.beginPath(),D.moveTo(ct/2-98,xt+51),D.quadraticCurveTo(ct/2-31,xt+39,ct/2,xt+82),D.quadraticCurveTo(ct/2+31,xt+39,ct/2+98,xt+51),D.stroke()}Ie(D,"中 南 大 学 图 书 馆",ct/2,337,68,"#f3d3a2",600,"center",'"STSong","SimSun",serif'),Ie(D,"CENTRAL SOUTH UNIVERSITY  ·  LIBRARY",ct/2,405,24,"#e1c498",500,"center"),En(D,259,460,644,460,2,"#bc9c70"),Ie(D,"知 行 合 一      经 世 致 用",ct/2,529,36,"#efdaac",500,"center");for(let K=0;K<13;K++)D.strokeStyle="#386252",D.lineWidth=2,D.beginPath(),D.moveTo(0,611+14*K),D.bezierCurveTo(155,511+18*K,241,789+6*K,496,641+13*K),D.bezierCurveTo(688,543+16*K,777,682+11*K,903,594+11*K),D.stroke()});for(let D of[-1,1]){for(let ct=0;ct<3;ct++)k(D*(3.766+.462*ct),3.232,u+.294,.059,5.877,.073,13014612,0,z);O(D*4.326,u+1.626,1.828,0,12032109)}gt(0,6.056,u+.366,0,.419);let nt=-6.061;Kt(0,.509,nt,5.83,.991,.967,.103,6306340,G),Kt(0,1.056,nt,6.014,.117,1.091,.054,15655370),k(0,.129,nt+.491,5.624,.034,.034,13014612,0,z),k(0,.934,nt+.494,5.636,.038,.027,16768920,0,T),et(0,.541,nt+.499,3.06,.546,0,699,125,as("借 阅 服 务    /    LOANS","#462f20","#f6d59c",53)),pt(0,nt,6.09,1.112),Y(0,nt,6.173,1.253,.82,.209);for(let D of[-1,1]){let ct=1.833*D;k(ct,1.302,nt,.071,.371,.074,Ht),k(ct,1.497,nt,.623,.395,.054,$t,0,E,-.125),et(ct,1.506,nt+.029,.581,.335,0,255,149,(vt,K,xt)=>{Ue(vt,0,0,K,xt,"#0c413d"),Ie(vt,"图书检索",19,34,28,"#f2d39b"),Ue(vt,18,66,212,23,"#d7e3dd"),Ie(vt,"书名  /  作者  /  索书号",19,114,15,"#a7ccc4",400)},-.125);for(let vt=0;vt<4;vt++)bt((1.211+vt*.009)*D,1.116+.043*vt,nt+.178,.247,.341,.041,R(ne));O(2.55*D,nt,.321,1.114,1588536)}At(13,0,nt-.919,yi),ot("read","借阅图书",0,nt+1.267,2.249);function it(D,ct){Nt(D,.808,ct,.121,.027,13014612,z),Nt(D,.999,ct,.021,.381,13014612,z),wt([D,1.195,ct-.159],[D,1.195,ct+.159],.013,13014612,z,U);for(let vt of[-1,1])wt([D,1.18,ct+vt*.159],[D,1.296,ct+vt*.159],.013,13014612,z);Kt(D,1.312,ct,.197,.135,.324,.064,2384198),k(D,1.241,ct,.163,.016,.29,16768928,0,T),yt(D,1.24,ct+.174,.02,13014612,z)}for(let D of[-1,1])for(let ct of[0,1]){let vt=3.02*D,K=-1.868+ct*5.066;k(vt,.739,K,1.482,.099,3.952,13080668,0,G),k(vt,.629,K,1.329,.158,3.882,6306340,0,G),pt(vt,K,1.482,3.96),Y(vt,K,1.742,4.21,.399,.41);for(let xt of[-1,1])for(let W of[-1,1])k(vt+.606*xt,.327,K+1.779*W,.122,.652,.117,6306340,0,G);for(let xt=-1;xt<=1;xt++){let W=K+xt*1.278;it(vt,W);for(let mt of[-1,1]){let St=vt+mt*1.019;k(St,.394,W,.531,.079,.531,6306340,0,G),Kt(St,.445,W,.534,.072,.532,.035,3629394),k(St+mt*.207,.751,W,.076,.51,.571,6306340,0,G),Kt(St+mt*.18,.852,W,.131,.248,.537,.043,3496787);for(let qt of[-1,1])for(let ee of[-1,1])k(St+.197*qt,.192,W+ee*.208,.047,.384,.048,6306340);pt(St,W,.518,.561),Y(St,W,.587,.573,.38,.19);let Dt=mt===D&&xt===0||mt!==D&&xt===(ct?1:-1)&&D===1;if(Dt&&At(8+Math.floor(7*_()),St,W,mt*tn,!0),Dt||_()>.52){let qt=vt+.419*mt;bt(qt,.79,W,.281,.231,.041,R(ne)),Dt&&(bt(qt,.834,W-.031,.239,.18,.018,16050897),Ot(qt+.066,.79,W+.338,R([1588536,13014612,9935258])))}}}Qt(vt,K,3.65,.197,3.76,6306340,16774359),D===-1&&ot("sit","入座阅读",-1.104,K,1.045,tn,[-2.004,K,tn])}for(let D of[-3.241,2.926])for(let vt of[1.19,.97]){let K=4.769+(vt-1)*1.73;yt(0,K,D,vt,13014612,z,0,tn),yt(0,K-.069,D,vt*.981,16772029,T,0,tn);for(let xt=0;xt<5;xt++){let W=xt*Ao/5;Nt(Math.cos(W)*vt,(K+o)/2,D+Math.sin(W)*vt,.012,o-K,kt,z)}}for(let D of[-3.188,2.877])Tt(0,4.262,D,16768939,53,12);Tt(0,3.723,-6.948,16763772,31,8);for(let D of[-1,1])Tt(D*5.233,2.793,.038,16768427,13,7.63);for(let D of[-1.241,1.241])Ue(Pt,D-.013,-5.335,.026,13.911,"#9e7f4b");ot("read","翻阅书架",5.947,-.539,1.445,-tn),ot("read","翻阅书架",-5.947,-.539,1.445,tn),ot("read","翻阅书架",5.947,3.624,1.445,-tn),ot("read","翻阅书架",-5.947,3.624,1.445,tn)}let gn={value:0},we={class:ue,cafe:ge,library:Qe,range:Le}[n];we?we():j0(n,{group:f,shell:zt,windows:Lt,door:st,strip:Qt,wallClock:gt,plant:O,box:k,post:Nt,rod:wt,ring:yt,panel:et,fill:Ue,text:Ie,line:En,disk:Ri,spot:ot,person:At,block:pt,shadow:Y,laptop:Et,tumbler:Ot,wood:G,shine:z,glow:T,volume:bt},e);let Je=new Mn(r,s),Ye=new Vn({map:Sa(Pt),specular:n==="range"?2633008:4670781,shininess:31}),ln=new ve(Je,Ye);ln.rotation.x=-tn,ln.name="地坪 · 静态阴影",f.add(ln);for(let Ft of I)Ft.flush(f);if(n!=="range"){let Ft=Iv(f,r,s,o,gn);M.push(Ft)}let _n=new Set(M);f.traverse(Ft=>{Ft.isMesh&&(_n.add(Ft.geometry),_n.add(Ft.material),Ft.material.map&&_n.add(Ft.material.map))});for(let Ft of I)_n.has(Ft.material)||(Ft.material.map&&Ft.material.map.dispose(),Ft.material.dispose());function dr(Ft=0,Xt=0,Bt=15){for(let Wt of x)Wt(Bt);for(let Wt of b)Wt(Ft,Xt)}function en(){f.removeFromParent();for(let Ft of _n)Ft.dispose();_n.clear()}return dr(),{group:f,spawn:g,bounds:y,boxes:d,spots:m,people:S,targets:w,update:dr,dispose:en}}function Iv(n,t,e,i,r){let o=new Uint8Array(4194304),a=1024/t,c=1024/e,l=255/i,h=new Float32Array(3),u=new Float32Array(3),p=new Float32Array(3),f=1.86,g=.66;function y(x,b,_,R,I){let M=h,v=u,E=p,B=x[3*b+1],G=x[3*_+1],z=x[3*R+1];if(!I&&Math.min(B,G,z)>2.732)return;E[0]=B*l,E[1]=G*l,E[2]=z*l,M[0]=(x[3*b]+I*B*f)*a+1024*.5,M[1]=(x[3*_]+I*G*f)*a+1024*.5,M[2]=(x[3*R]+I*z*f)*a+1024*.5,v[0]=(x[3*b+2]+I*B*g)*c+1024*.5,v[1]=(x[3*_+2]+I*G*g)*c+1024*.5,v[2]=(x[3*R+2]+I*z*g)*c+1024*.5;let $=M[1]-M[0],T=M[2]-M[0],N=v[1]-v[0],U=v[2]-v[0],tt=$*U-T*N;if(Math.abs(tt)<.01)return;let rt=Math.max(0,Math.floor(Math.min(M[0],M[1],M[2]))),Ct=Math.min(1023,Math.ceil(Math.max(M[0],M[1],M[2]))),ft=Math.max(0,Math.floor(Math.min(v[0],v[1],v[2]))),j=Math.min(1023,Math.ceil(Math.max(v[0],v[1],v[2]))),at=U/tt,J=-T/tt,ht=-N/tt,lt=$/tt;for(let H=ft;H<=j;H++){let dt=rt+.5-M[0],k=H+.5-v[0],Kt=at*dt+J*k,Nt=ht*dt+lt*k,q=(H*1024+rt)*4+I;for(let wt=rt;wt<=Ct;wt++,Kt+=at,Nt+=ht,q+=4){if(Kt<0||Nt<0||Kt+Nt>1)continue;let yt=E[0]+Kt*(E[1]-E[0])+Nt*(E[2]-E[0]);yt>o[q]&&(o[q]=Math.min(255,yt+.5))}}}let d=new lo(o,1024,1024,Ci);d.minFilter=d.magFilter=Oi,d.needsUpdate=!0;let m={value:new X(t,i,e)};for(let x of n.children)if(!(!x.isMesh||x.material.transparent||x.material.isMeshBasicMaterial)){if(x.geometry.isBufferGeometry&&x.geometry.attributes.color){let b=x.geometry.attributes.position.array,_=x.geometry.index.array;for(let R=0;R<_.length;R+=3)y(b,_[R],_[R+1],_[R+2],0),y(b,_[R],_[R+1],_[R+2],1)}x.material.customProgramCacheKey=()=>"roam-interior-v2",x.material.onBeforeCompile=b=>{b.uniforms.roomDepth={value:d},b.uniforms.roomSize=m,b.uniforms.roomSun=r;let _=`varying vec3 pRoom; varying vec3 nRoom;
`;b.vertexShader=_+b.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        pRoom=(modelMatrix*vec4(transformed,1.0)).xyz;
        nRoom=mat3(modelMatrix)*normal;`),b.fragmentShader=_+`
        uniform sampler2D roomDepth;
        uniform vec3 roomSize;
        uniform float roomSun;
        float roomContact(vec2 coord,float height){
          float diff=texture2D(roomDepth,coord).r*roomSize.y-height;
          return smoothstep(.025,.105,diff)*(1.-.54*smoothstep(.38,1.9,diff));
        }
        float roomLight(vec2 coord,float height){
          return 1.-smoothstep(.062,.105,texture2D(roomDepth,coord).g*roomSize.y-height);
        }
      `+b.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 nr=normalize(nRoom);
        vec3 p=pRoom+nr*.022;
        vec2 uvR=p.xz/roomSize.xz+.5;
        vec2 da=vec2(.028,.016)/roomSize.xz;
        vec2 db=vec2(-.019,.03)/roomSize.xz;
        float high=roomContact(uvR,p.y);
        float occ=high*.32+.17*(roomContact(uvR+da,p.y)+roomContact(uvR-da,p.y)+roomContact(uvR+db,p.y)+roomContact(uvR-db,p.y));
        occ*=.13+.57*max(nr.y,0.);
        if(pRoom.y<.01)occ=dot(texture2D(roomDepth,uvR).ba,vec2(.64,.29));
        vec2 rayPixel=(p.xz+p.y*vec2(1.86,.66))/roomSize.xz+.5;
        vec2 a1=vec2(.012,.009)/roomSize.xz;
        vec2 a2=vec2(-.009,.012)/roomSize.xz;
        float lit=.25*(roomLight(rayPixel+a1,p.y)+roomLight(rayPixel-a1,p.y)
                        +roomLight(rayPixel+a2,p.y)+roomLight(rayPixel-a2,p.y));
        lit*=1.-smoothstep(.97,1.,max(rayPixel.x,rayPixel.y));
        float incidence=max(0.,dot(nr,normalize(vec3(-1.86,1.,-.66))));
        float vgn=1.-.22*exp(-max(0.,p.y)*4.)-.13*exp(-max(0.,roomSize.y-p.y)*4.);
        outgoingLight*=vgn*(.836-.476*occ);
        outgoingLight+=vec3(1.,.833,.539)*roomSun*lit*incidence*diffuseColor.rgb;
        #include <opaque_fragment>`)}}let S=new Uint8Array(1024*1024);for(let x=0;x<o.length;x+=4)o[x+2]=Math.min(o[x]*11,255),o[x+3]=Math.min(o[x]*24,255);function w(x,b){let _=1/(b*2+1);for(let R=0;R<1024;R++){let I=0,M=R*1024;for(let v=0;v<b;v++)I+=o[4*(M+v)+x];for(let v=0;v<1024;v++)v+b<1024&&(I+=o[4*(M+v+b)+x]),v>b&&(I-=o[4*(M+v-b-1)+x]),S[M+v]=I*_+.5}for(let R=0;R<1024;R++){let I=0;for(let M=0;M<b;M++)I+=S[R+M*1024];for(let M=0;M<1024;M++)M+b<1024&&(I+=S[R+(M+b)*1024]),M>b&&(I-=S[R+(M-b-1)*1024]),o[4*(R+M*1024)+x]=I*_+.5}}return w(2,10),w(2,7),w(3,3),d}var Gs=Math.PI,Ta=Gs*.5,Ws=Gs*2,nn=Math.sin,Rn=Math.cos,or=an.clamp,wa=(n,t,e)=>n+(t-n)*e,kn=(n=0,t=0,e=0)=>new X(n,t,e),fn=1713715,Pl=989474,qi=1581099,vn=3722939,xm=16278329,cs=15591900,_e=[.83,.02,0],ye=[.3,.49,.008],Pe=[.28,.2,.012],de=[.75,.06,.008],us=[.13,.34,.03],Yi=[.47,.06,.1],qn=[.21,.06,1.22],Qu=[.19,.08,2.6],Pv=kn(0,1,0),nm=kn(0,-1,0),jf=new Map;function ym(n){return typeof n!="number"?n:(jf.has(n)||jf.set(n,new se(n)),jf.get(n))}var pn=(n,t)=>ym(n).clone().multiplyScalar(t);function vm(n=!1){let t=new Nn({vertexColors:!0,roughness:1,metalness:0});return t.name=n?"前景道具 · 拉丝与漆面":"行旅 · 校园装备",t.customProgramCacheKey=()=>n?"roam_foreground_v2":"roam_outfit_v2",t.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 finish; varying vec3 finishV;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
finishV = finish;`),n&&(e.uniforms.propFit=th,e.vertexShader=`uniform float propFit; varying vec3 propCoord;
`+e.vertexShader.replace("#include <project_vertex>",`
    #include <project_vertex>
    propCoord = position;
    gl_Position.xy*=propFit;
    gl_Position.z=mix(-gl_Position.w,gl_Position.z,.12);`),e.fragmentShader=`varying vec3 propCoord;
`+e.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    if (abs(finishV.y-.183)<.001) {
      float d=propCoord.y+sin(19.*propCoord.z+propCoord.x*9.)*.0018+propCoord.x*.135;
      float t=d*1575.+1.27*sin(35.*propCoord.z)+sin(d*3227.);
      float contrast=1.-smoothstep(.7,3.,fwidth(d)*1575.);
      diffuseColor.rgb*=.91+.08*sin(d*290.)+contrast*(.075*sin(t)+.061*cos(.7*t));
    }`).replace("#include <opaque_fragment>",`
    vec3 rayV=normalize(vViewPosition);
    vec3 skyV=reflect(-rayV,normal);
    float edge=pow(clamp(1.-dot(rayV,normal),0.,1.),3.);
    float polish=(1.-finishV.x)*(1.-finishV.x);
    float glow=smoothstep(.02,.62,skyV.y)*.029+.105*pow(max(0.,dot(skyV,vec3(-.81,.48,.335))),16.);
    outgoingLight+=vec3(.53,.78,1.)*(polish*glow+edge*(.022+.105*polish));
    outgoingLight+=diffuseColor.rgb*.058;
    #include <opaque_fragment>`)),e.fragmentShader=`varying vec3 finishV;
`+e.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=finishV.x;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=finishV.y; totalEmissiveRadiance+=diffuseColor.rgb*finishV.z;`)},t}var th={value:1},_m=vm(),Lv=vm(!0),Qf=new Map,td=new Map;function Il(n,t){return Qf.has(n)||Qf.set(n,t()),Qf.get(n)}var Dv=Il("box",()=>new bn(1,1,1)),Fn=[Ta,0,0],Hs=[0,0,Ta],ae=[0,0,0],im=[1,1,1],nd=class{constructor(){this.xyz=[],this.rgb=[],this.nrm=[],this.idx=[],this.fin=[],this.rig=[],this.org=kn(),this.joint=-1}anchor(t,e){this.joint=t.indexOf(e),e.updateWorldMatrix(!0,!1),this.org.setFromMatrixPosition(e.matrixWorld)}point(t,e,i,r,s,o,a,c){this.xyz.push(t+this.org.x,e+this.org.y,i+this.org.z),this.nrm.push(r,s,o),a=ym(a),this.rgb.push(a.r,a.g,a.b),this.fin.push(c[0],c[1],c[2]),this.joint>=0&&this.rig.push(this.joint,0,0,0)}add(t,e,i,r,s=_e,o=ae){let a=o.isQuaternion?o:new Un().setFromEuler(new On(...o)),c=t.attributes.position,l=t.attributes.normal,h=kn(),u=kn(),p=this.xyz.length/3;for(let f=0;f<c.count;f++)h.set(c.getX(f)*i[0],c.getY(f)*i[1],c.getZ(f)*i[2]).applyQuaternion(a),u.set(l.getX(f)/i[0],l.getY(f)/i[1],l.getZ(f)/i[2]).normalize().applyQuaternion(a),this.point(e[0]+h.x,e[1]+h.y,e[2]+h.z,u.x,u.y,u.z,r,s);if(t.index)for(let f of t.index.array)this.idx.push(f+p);else for(let f=0;f<c.count;f++)this.idx.push(f+p)}box(t,e,i,r=_e,s=ae,o=0){if(o>0){let a=Il("box"+[e,o].join(","),()=>new Fs(...e,1,o));this.add(a,t,im,i,r,s)}else this.add(Dv,t,e,i,r,s)}ball(t,e,i,r=_e,s=ae,o=8){let a=Il("sphere"+o,()=>new zi(1,o,Math.max(4,Math.round(o*.56))));this.add(a,t,e,i,r,s)}cyl(t,e,i,r,s=_e,o=ae,a=14,c=1){let l=Il("cyl"+a+"-"+c,()=>new zn(c,1,1,a));this.add(l,t,[e,i,e],r,s,o)}ring(t,e,i,r,s=ye,o=ae,a=24,c=6,l=Ws){let h=Il("ring"+[e,i,a,c,l].join(","),()=>new ir(e,i,c,a,l));this.add(h,t,im,r,s,o)}rod(t,e,i,r,s=_e,o=8,a=1){let c=kn(...e).sub(kn(...t)),l=c.length();if(l<1e-6)return;let h=c.multiplyScalar(.5).add(kn(...t));this.cyl(h.toArray(),i,l,r,s,new Un().setFromUnitVectors(Pv,c.sub(kn(...t)).normalize()),o,a)}line(t,e,i,r=_e,s=6){for(let o=1;o<t.length;o++)this.rod(t[o-1],t[o],e,i,r,s)}loft(t,e,i=_e,r=12){let s=this.xyz.length/3;for(let a=0;a<t.length;a++){let c=t[a],l=t[Math.max(a-1,0)],h=t[Math.min(a+1,t.length-1)];for(let u=0;u<r;u++){let p=u*Ws/r,f=nn(p),g=Rn(p),y=kn(f/c[1],0,g/c[2]);if(y.y=-(y.x*((h[1]-l[1])*f+(h[5]||0)-(l[5]||0))+y.z*((h[2]-l[2])*g+(h[3]||0)-(l[3]||0)))/Math.max(1e-4,h[0]-l[0]),y.normalize(),this.point((c[5]||0)+c[1]*f,c[0],(c[3]||0)+c[2]*g,y.x,y.y,y.z,pn(e,c[4]??1),i),a>0){let d=s+(a-1)*r+u,m=s+(a-1)*r+(u+1)%r;this.idx.push(d,m,d+r,m,m+r,d+r)}}}let o=s+(t.length-1)*r;for(let a=1;a<r-1;a++)this.idx.push(s,s+a+1,s+a,o,o+a,o+a+1)}bake(){let t=new Ge;for(let[e,i]of[["position",this.xyz],["normal",this.nrm],["color",this.rgb],["finish",this.fin]])t.setAttribute(e,new Ee(i,3));if(t.setIndex(this.idx),this.rig.length){let e=new Float32Array(this.rig.length);for(let i=0;i<e.length;i+=4)e[i]=1;t.setAttribute("skinIndex",new ao(this.rig,4)),t.setAttribute("skinWeight",new on(e,4))}return t.computeBoundingSphere(),t}};function id(n,t){if(!td.has(n)){let e=new nd;t(e),td.set(n,e.bake())}return td.get(n)}function wr(n,t,e=!1){let i=new ve(id(n,t),e?Lv:_m);return i.castShadow=i.receiveShadow=!e,e&&(i.renderOrder=39,i.frustumCulled=!1),i.name=n,i}function Pi(n,t,e=0,i=0,r=0){return t.position.set(e,i,r),n.add(t),t}function nh(n){let t=new qe;return t.name=n,t}var Uv=[[1595747,1583931,1516854,vn,2505035],[15128761,2572901,2563888,15167060,9983815],[8791871,2106936,2892320,15981468,3555415],[2570078,5591109,2629164,13757679,3420474],[10338761,3160913,3679796,16315611,3495015],[7570771,2107705,2826540,15123296,1977386],[14722432,3750218,5321510,10107961,15457734],[15789803,4018802,2104616,3372423,3162201],[3229020,12293487,3287089,14053985,8607545],[4613468,3224384,4732209,9165508,1649453],[12305108,3295579,2368564,3231872,10051390],[14257463,1848904,2169123,3826040,2699579],[3229846,3356229,3744554,16242348,2568774]];function Nv(n){let[t,e,i,r,s]=Uv[n],o=[15578768,15182467,13798757,15710871,15844518][n%5],a=[1,3,4,6,9,11].includes(n);return{top:t,pants:e,hair:i,trim:r,bag:s,skin:o,s:n,woman:a,cap:n%5===0,pack:n%4!==2,hood:n%4===1}}function kv(n,t){let{skin:e,hair:i,s:r,cap:s,trim:o,woman:a}=t;n.loft([[-.005,.043,.044,-.023,.71],[.019,.079,.078,-.021,.92],[.092,.106,.098,-.016],[.151,.105,.109,-.009],[.208,.072,.08],[.218,.025,.027]],e,de,14);let c=pn(i,.6);for(let l of[-1,1])n.ball([l*.102,.088,-.002],[.015,.025,.017],e,_e,ae,6),n.ball([l*.042,.103,-.105],[.014,.018,.006],c,de,[0,-l*.4,0],8),n.ball([l*.04,.109,-.112],[.004,.004,.002],cs,Yi,ae,5),n.rod([l*.024,.134,-.115],[l*.061,.134,-.097],.0045,i,_e,5,.75),a&&n.ball([l*.055,.076,-.099],[.021,.008,.004],15308675,_e,[0,-l*.5,0],6),r%4===3&&n.ring([l*.044,.099,-.118],.035,.0036,fn,Pe,[0,-l*.14,0],12,4);r%4===3&&n.box([0,.101,-.12],[.023,.005,.006],fn,ye),n.ball([0,.08,-.111],[.012,.014,.012],pn(e,.87),_e,ae,6);for(let l of[-1,1])n.rod([0,.047,-.109],[l*.023,.05,-.106],.0034,9128002,_e,5,.7);n.ball([0,.16,.011],[.116,.094,.123],i,_e,ae,12),n.ball([0,.103,.06],[.107,.095,.075],i,_e,ae,10);for(let l=-1;l<2;l++)n.ball([.059*l,.184-l*.013,-.089],[.065,.047,.044],pn(i,1+l*.12),_e,[.11,-l*.44,-.31],8);a&&r%3!==1?n.loft([[-.073,.104,.074,.07,.58],[-.059,.124,.08,.06],[.06,.127,.109,.035],[.166,.112,.1,.028]],i,_e,10):a&&(n.ball([0,.201,.125],[.074,.068,.06],i,_e,ae,10),n.ball([0,.104,.15],[.046,.121,.048],pn(i,.94),_e,[-.24,0,-.22]),n.ball([0,.184,.143],[.056,.025,.04],o,_e));for(let l of[-1,1])n.ball([.098*l,.14,-.023],[.02,a?.091:.058,.067],pn(i,.86),_e,[0,l*.17,0],8);s&&(n.loft([[.159,.126,.126,.004,.72],[.176,.132,.14,0],[.216,.12,.128],[.25,.082,.081],[.264,.025,.029]],t.bag,_e),n.ball([0,.168,-.12],[.12,.012,.091],t.bag,_e,[-.1,0,0],12),n.ball([0,.266,0],[.012,.01,.012],o,Pe),n.box([0,.206,-.136],[.035,.029,.006],o,Yi,[-.27,0,.78]))}function Fv(n,t,e,i){let{s:r,skin:s,hair:o,top:a,pants:c,trim:l,bag:h,woman:u,pack:p,hood:f}=t;if(n.ball([0,.545,0],[.066,.099,.069],pn(s,.82),de),n.loft([[-.012,.181,.117,0,.58],[.043,.192,.13],[.083,.187,.119],[.179,u?.148:.166,.101,0,.88],[.343,.187,.125,-.009],[.443,.215,.116],[.486,.204,.101],[.52,.124,.084],[.532,.075,.071]],a),n.loft([[-.01,.193,.124,0,.74],[.037,.197,.132,0,.72]],a,_e),n.cyl([0,.515,0],.107,.044,pn(a,.62),_e,ae,14,.9),n.cyl([0,.541,0],.084,.013,l,_e,ae,14),f){n.ball([0,.493,.08],[.189,.084,.119],pn(a,.78),_e);for(let g of[-1,1])n.line([[g*.03,.524,-.09],[g*.032,.459,-.125],[g*.046,.334,-.135]],.0055,cs,_e,5),n.cyl([g*.046,.33,-.135],.0068,.022,l,Pe,ae,6)}else n.line([[0,.037,-.124],[0,.179,-.106],[0,.343,-.137],[0,.45,-.121],[0,.529,-.1]],.0046,pn(a,.48),de,5),n.box([0,.395,-.137],[.008,.034,.007],l,Pe),r%3===2&&n.box([0,.353,-.131],[.22,.051,.009],l,_e);if(n.box([.075,.39,-.123],[.037,.037,.006],l,_e,[0,-.27,.785]),!!p){n.anchor(e,i),n.box([0,.264,.147],[.286,.409,.14],h,_e,ae,.042),n.box([0,.215,.219],[.245,.235,.075],pn(h,1.32),de,ae,.025),n.box([0,.289,.26],[.203,.01,.009],pn(h,.48),de),n.box([.071,.28,.267],[.009,.032,.008],l,Pe,[0,0,-.14]),n.box([0,.382,.22],[.07,.04,.008],l,_e,ae,.004),n.box([-.016,.382,.225],[.016,.016,.004],h,_e,[0,0,.785]);for(let g=0;g<3;g++)n.box([.011,.371+g*.009,.225],[.027,.004,.004],h,_e);if(n.box([0,.19,.259],[.219,.017,.008],pn(h,.64),de),r===0){for(let g of[-1,1])n.box([g*.081,.19,.265],[.034,.009,.005],vn,Yi),n.rod([g*.121,.121,.238],[g*.121,.314,.238],.003,5466233,de);n.box([-.076,.239,.261],[.044,.029,.007],14190420,de,[0,0,.131],.003),n.box([-.076,.239,.266],[.032,.005,.004],cs,Yi,[0,0,.131])}for(let g of[-1,1])n.line([[g*.087,.423,.16],[g*.12,.515,.05],[g*.12,.505,-.063],[g*.125,.367,-.105],[g*.157,.157,-.059],[g*.139,.094,.116]],.022,pn(h,.91),_e,6),n.box([g*.14,.252,-.085],[.047,.035,.042],l,de,[.16,-g*.3,g*.12])}}function Bv(n,t,e){let{skin:i,pants:r,trim:s,top:o,s:a}=t,c=a===0?15589324:o,l=h=>n.anchor(e.bones,h);l(e.leg),n.loft([[-.45,.054,.06,0,.7],[-.423,.072,.075],[-.274,.075,.08],[.031,.095,.109],[.064,.062,.061,0,.74]],r,_e,9),l(e.calf),n.loft([[-.37,.046,.052,0,.76],[-.329,.054,.057],[-.192,.069,.074,.01],[-.025,.068,.072],[.03,.063,.063,0,.88]],r,_e,9),n.cyl([0,-.379,0],.045,.093,cs,_e,ae,8),n.cyl([0,-.368,0],.047,.012,s,_e,ae,8),a%3===0&&(n.rod([e.a*.065,-.056,0],[e.a*.055,-.318,0],.008,pn(r,2.1),_e,5),n.rod([e.a*.064,-.039,.023],[e.a*.055,-.322,.02],.008,pn(r,2.1),_e,5)),l(e.foot),n.loft([[-.082,.056,.126,-.052,.81],[-.072,.061,.133,-.054],[-.053,.061,.136,-.054]],cs,de,10),n.loft([[-.052,.06,.135,-.055,.79],[-.016,.056,.116,-.047],[.018,.049,.062,0],[.029,.046,.055,0,.76]],a%2===0?pn(r,1.4):cs,_e,10),n.rod([e.a*.054,-.043,-.074],[e.a*.051,-.013,-.022],.009,s,_e,6),n.rod([-.033,.003,-.09],[.033,.003,-.09],.007,cs,_e,5),l(e.arm),n.loft([[-.319,.052,.052,0,.8],[-.276,.067,.066],[-.075,.077,.076],[.009,.074,.07],[.05,.05,.052],[.068,.019,.025]],c,_e,9),n.cyl([0,-.132,0],.078,.047,s,_e,ae,9),a===0&&n.cyl([0,-.17,0],.077,.018,o,_e,ae,9),l(e.fore),n.loft([[-.267,.048,.046,0,.84],[-.22,.058,.057],[-.165,.061,.061],[-.024,.064,.064],[.02,.053,.052]],c,_e,9),n.cyl([0,-.249,0],.056,.042,pn(o,.74),_e,ae,9),l(e.hand),n.ball([0,-.045,0],[.038,.076,.041],a===0?qi:i,de,ae,8),n.ball([-e.a*.02,-.04,-.032],[.021,.039,.018],a===0?fn:i,de,[-.21,0,0],6)}var Eo=kn(),rm=kn(),ed=kn(),sm=kn(),Ov=new Un,om=new Un,Ii=kn();function am(n,t,e,i,r,s,o){Eo.copy(i).sub(n.position);let a=or(Eo.length(),Math.abs(s-o)+.001,s+o-1e-4);Eo.normalize(),rm.copy(r).addScaledVector(Eo,-r.dot(Eo)).normalize();let c=(s*s+a*a-o*o)/(2*a);ed.copy(Eo).multiplyScalar(c).addScaledVector(rm,Math.sqrt(Math.max(0,s*s-c*c))),sm.copy(Eo).multiplyScalar(a).sub(ed).normalize(),n.quaternion.setFromUnitVectors(nm,ed.normalize()),t.quaternion.setFromUnitVectors(nm,sm),e.quaternion.copy(t.quaternion).invert(),t.quaternion.premultiply(Ov.copy(n.quaternion).invert())}var zv=kn(0,0,-1);function Vv(n,t){let e=-t*.27,i=.285*n;return[Rn(e)*i+.105*nn(e),1.057,-.56+.105*Rn(e)-nn(e)*i]}var lm={1:[[.111,.347,-.357],[.18,.305,-.324]],2:[[-.002,.427,-.519],[.156,.38,-.249]],3:[[.038,.399,-.492],[.105,.412,-.492]],4:[[-.077,.512,-.344],[.111,.515,-.34]],5:[[.024,.326,-.29],[.159,.339,-.275]]};function Gv(n,t,e,i){switch(t){case 1:n.position.set(.159,.337,-.357),n.rotation.set(-.09,-.17,.06);break;case 2:n.position.set(.122,.43,-.343),n.rotation.set(-.13+e*.16,.39,-.06);break;case 3:n.position.set(.084,.446,-.508),n.rotation.set(-.06+e*.24,.1,.02);break;case 4:n.position.set(.009,.487+i*.075,-.347),n.rotation.set(-.11,0,0);break;case 5:n.position.set(.095,.319+i*.226,-.285+i*.1),n.rotation.set(.035+i*.77,0,0);break}}var cm=.423,um=.414,hm=.294,fm=.27;function Fr(n=0){let t=n===0?0:1+(Math.abs(Math.trunc(n))-1)%12,e=Nv(t),i=nh(t===0?"行者 · 玩家":"同学 "+n),r=[];function s(w,x,b=0,_=0,R=0){let I=new oa;return r.push(I),I.name=w,x&&Pi(x,I,b,_,R),I}let o=s("骨盆"),a=s("肩背",o),c=s("颈",a,0,.566,-.007),l=s("行囊",a),h=[-1,1].map(w=>{let x=w<0?"左":"右",b=s(x+"髋",o,.089*w),_=s(x+"膝",b,0,-cm),R=s(x+"足",_,0,-um),I=s(x+"肩",a,.21*w,.456,0),M=s(x+"肘",I,0,-hm),v=s(x+"腕",M,0,-fm);return{a:w,leg:b,calf:_,foot:R,arm:I,fore:M,hand:v,bones:r,pole:kn(w*.37,0,1)}}),u=id("student"+t,w=>{w.anchor(r,o),w.ball([0,.032,0],[.181,.103,.106],e.pants),w.anchor(r,a),Fv(w,e,r,l),w.anchor(r,c),kv(w,e);for(let x of h)Bv(w,e,x)}),p=Pi(i,new tl(u,_m));p.add(o),p.castShadow=!0,p.receiveShadow=!0,p.bind(new el(r)),p.boundingSphere=new Ai(kn(0,.86,0),1.24);let f=t===0?1:(e.woman?.949:1.004)+.026*nn(n*31.17),g=t===0?0:n*2.4,y=0,d=null,m={};function S(w={}){let{time:x=0,speed:b=0,dt:_=0,turn:R=0,ride:I=!1,sit:M=!1,jump:v=!1,chat:E=!1,kick:B=0,aim:G=0}=w,z=!I&&t===0&&w.item||0;z!==y&&(d&&(d.visible=!1),lm[z]?(d=m[z]||=Pi(a,Sm(z)),d.visible=!0):d=null,y=z),d&&Gv(d,z,B,G);let $=I?1:f;p.scale.set($,$,$),l.scale.setScalar(M?.001:1);let T=x+n*1.974,N=.005*nn(T*2.7),U=w.run?1:or((Math.abs(b)-2.48)/2,0,1),tt=I||M||v?0:or(Math.abs(b)*.84,0,1),rt=.286+U*.145;g=(g+or(_,0,.12)*Ws*or(b/(rt*4),-2.46,2.46))%Ws;let Ct=nn(g),ft=Rn(g*2),j=tt*(.012+.024*U),at=I?.807:M?.45/$+.067:v?.913:.903-tt*(.029+.064*U)+ft*j+U*tt*.043*Ct**6;o.position.set(tt*.022*Rn(g),at,I?.105:0),a.rotation.set(I?-.129:M?-.02:-.032-tt*(.02+.127*U)+N,I?-.21*R:-Ct*tt*.098,I?R*.085:.016*tt*Rn(g)),om.copy(a.quaternion).invert(),c.rotation.set((I?.12:.032)+(E?.127*nn(8.9*T):N),I?-.37*R:E?.105*nn(3*T):.147*nn(.96*T)+Ct*.086*tt,.03*Rn(2*T));for(let J of h){let ht=J.a,lt=g+(ht===1?0:Gs),H=nn(lt),dt=Math.max(0,-Rn(lt));I?Ii.set(.114*ht,.284,-.128).sub(o.position):M?Ii.set(.104*ht,.087,-.46).sub(o.position):v?Ii.set(.12*ht,-.61+ht*.055,.185-ht*.152):Ii.set(.103*ht,.083+dt*(.162+.124*U)*tt,-.018+H*rt*tt).sub(o.position),am(J.leg,J.calf,J.foot,Ii,zv,cm,um),J.foot.rotation.x+=v?-.28:I?.035:-.26*dt*tt,I?(Ii.set(...Vv(ht,R)).sub(o.position).applyQuaternion(om),Ii.y+=.045):d?(Ii.set(...lm[z][ht<0?0:1]),Ii.y+=z===4?G*.075:z===5?G*.22:0,z===5&&(Ii.z+=G*.1)):M?Ii.set(.138*ht,.16,-.327):v?Ii.set(.513*ht,.318,.216*ht):E&&ht===1?Ii.set(.331,.324+.066*nn(5.1*T),-.317):Ii.set(ht*(.242+.009*Rn(T)),-.09+.158*U*tt+tt*.062*H*H+N,-.044-H*tt*(.227+.091*U)-tt*.148*U),I||d||M||E?J.pole.set(ht*.42,-.95,.49):J.pole.set(ht*.37,0,1),am(J.arm,J.fore,J.hand,Ii,J.pole,hm,fm)}}return i.userData.animate=S,i.userData.shotPose=(w,x)=>d&&wm(d,y,w,x),i.userData.eyeHeight=f*1.583,i.userData.dispose=()=>p.skeleton.dispose(),S(),i}var Tr=10267315,ar=3688018,eh=15199454,dm=[2528129,13653826,3827863,15321463,15854817,5465975,3368531];function pm(n){let t=[0,Ta,0];n.ring(ae,.165,.053,1515046,de,t,24,9),n.cyl(ae,.127,.057,ar,Pe,Hs,24);for(let e of[-1,1]){n.ring([e*.038,0,0],.131,.009,Tr,ye,t),n.ring([e*.049,0,0],.168,.004,3688019,de,t),n.cyl([e*.034,0,0],.064,.025,Tr,ye,Hs,16),n.cyl([e*.044,0,0],.026,.019,fn,ye,Hs,12);for(let i=0;i<7;i++){let r=Ws*i/7;n.rod([e*.028,.064*nn(r),.064*Rn(r)],[e*.03,.124*nn(r+.22),.124*Rn(r+.22)],.014,fn,Pe,6)}}for(let e=0;e<28;e++){let i=Ws*e/28;n.box([0,.213*Rn(i),.213*nn(i)],[.062,.011,.01],2106666,de,[i,.11*(-1)**e,0])}}function Hv(n,t){n.loft([[.25,.098,.165,.197,.55],[.344,.125,.201,.231,.66],[.493,.153,.337,.242],[.604,.161,.355,.251],[.661,.14,.331,.247]],t,Pe,20),n.loft([[.584,.164,.346,.258],[.613,.166,.35,.258],[.63,.163,.342,.258]],pn(t,.66),Pe,18),n.loft([[.633,.145,.311,.227],[.671,.155,.317,.223],[.728,.144,.311,.221],[.749,.113,.272,.218]],2435893,de,18),n.loft([[.69,.151,.318,.223],[.699,.152,.317,.223]],7890514,de,18),n.box([0,.623,.31],[.039,.057,.538],pn(Pl,.9),de),n.box([0,.487,.552],[.156,.065,.18],Pl,de,[.22,0,0],.019),n.box([0,.449,.68],[.175,.117,.015],12310719,de,[.22,0,0],.009);for(let e of[-1,1])n.rod([e*.086,.213,.48],[e*.084,.51,.18],.032,ar,Pe),n.rod([e*.079,.224,.479],[e*.112,.553,.448],.019,Tr,ye),n.rod([e*.096,.33,.449],[e*.111,.55,.448],.027,fn,Pe),n.cyl([e*.082,.22,.48],.029,.038,Tr,ye,Hs,10),n.box([e*.151,.544,.199],[.006,.024,.164],cs,Pe,[-.176,0,0]),n.box([e*.151,.529,.298],[.008,.025,.02],vn,Yi,[-.176,0,0]),n.line([[e*.109,.635,.416],[e*.16,.72,.469],[e*.144,.709,.626],[0,.71,.64]],.014,ar,Pe,8),n.box([e*.083,.46,.686],[.034,.021,.014],16760365,qn);n.box([0,.549,.612],[.17,.067,.041],9639698,Pe,ae,.017),n.box([0,.555,.635],[.142,.022,.008],15414817,qn,ae,.004),n.box([0,.162,-.164],[.326,.077,.564],fn,de,ae,.036),n.box([0,.174,-.164],[.337,.039,.546],t,Pe,ae,.017);for(let e=-4;e<=4;e++)n.box([.03*e,.201,-.181],[.012,.007,.38],ar,de);n.loft([[.156,.101,.056,-.346],[.228,.16,.086,-.356],[.389,.163,.096,-.432],[.601,.176,.104,-.533],[.72,.159,.118,-.562],[.786,.143,.088,-.556],[.803,.103,.065,-.55]],t,Pe,18),n.box([0,.664,-.664],[.066,.072,.021],pn(t,.56),Pe,[-.07,0,0],.014),n.box([0,.663,-.676],[.035,.035,.006],eh,Yi,[-.07,0,.785]);for(let e of[-1,1])n.rod([e*.112,.546,-.603],[e*.104,.719,-.655],.016,eh,qn,7,.61),n.rod([e*.137,.682,-.62],[e*.127,.726,-.62],.016,16224550,qn)}function Wv(n,t){for(let e of[-1,1])n.rod([e*.071,.218,0],[e*.071,.632,.021],.018,Tr,ye),n.rod([e*.071,.224,0],[e*.071,.377,.013],.026,ar,ye),n.cyl([e*.072,.218,0],.025,.039,Tr,ye,Hs,8);n.ball([0,.449,-.021],[.093,.043,.199],t,Pe,[.1,0,0],14),n.rod([0,.698,0],[0,1.026,.08],.031,ar,Pe),n.cyl([0,.979,.016],.113,.118,fn,Pe,Fn,20),n.cyl([0,.979,-.05],.105,.03,Tr,ye,Fn,20),n.cyl([0,.979,-.067],.093,.013,11988219,us,Fn,20),n.ring([0,.979,-.076],.08,.008,eh,Qu),n.cyl([0,.979,-.079],.041,.009,16774360,Qu,Fn,16),n.box([0,1.05,.118],[.18,.083,.119],Pl,de,[-.28,0,0],.025),n.box([0,1.084,.129],[.147,.021,.088],qi,us,[-.28,0,0],.01);for(let e=0;e<6;e++)n.box([(e-2.5)*.017,1.098,.135],[.013,.003,.025],vn,qn,[-.28,0,0]);for(let e of[-1,1])n.line([[0,1.021,.08],[e*.171,1.057,.083],[e*.344,1.057,.112]],.016,Tr,ye),n.rod([e*.214,1.057,.095],[e*.35,1.057,.113],.023,qi,de,10),n.box([e*.202,1.057,.092],[.041,.059,.056],fn,Pe,ae,.006),n.rod([e*.182,1.061,.069],[e*.324,1.046,.043],.007,Tr,ye),n.line([[e*.18,1.077,.085],[e*.202,1.2,.051],[e*.272,1.243,.043]],.009,ar,ye),n.ball([e*.292,1.249,.043],[.069,.047,.02],pn(t,.66),Pe,[0,e*.2,e*.31],10),n.ball([e*.292,1.25,.051],[.066,.043,.019],10270400,us,[0,e*.2,e*.31],10)}function Dl(n=0){let t=nh("校园电驴 "+n),e=dm[Math.abs(Math.trunc(n))%dm.length],i=Pi(t,wr("电瓶车 · "+e,a=>Hv(a,e))),r=Pi(t,wr("方向柱 · "+e,a=>Wv(a,e)),0,0,-.56),s=Pi(t,wr("电机轮",pm),0,.218,.48),o=Pi(r,wr("电机轮",pm),0,.218);return t.userData.animate=({time:a=0,dt:c=0,speed:l=0,turn:h=0}={})=>{o.rotation.x=s.rotation.x=(s.rotation.x-l*c/.218)%Ws,r.rotation.y=-h*.27,i.position.y=.004*nn(a*18)*Math.min(1,Math.abs(l)*.16)},t}var vi=2239800,jn=3424588,Ll=8491935,ju=12018230,Vs=1054755,Co=16547637;function bm(n,t,e,i=.0043){n.cyl(t,i,.0027,Ll,ye,Hs,8),n.cyl([t[0]+e*.0016,t[1],t[2]],i*.47,.0013,Vs,de,Hs,6)}function Rl(n,t,e,i,r=0){n.box(t,e,i,[.405,.183,.08],[r,0,0],Math.min(e[0],e[1])*.24);let[s,o,a]=t,[c,l,h]=e;for(let u=0;u<6;u++){let p=(u/5-.5)*.47*l,f=h*(.32+.57*(nn(u*3.64)+1)*.5),g=(h-f)*.33*Rn(u*8.87);for(let y of[-1,1])n.box([s+y*(c*.5+8e-5),o+p*Rn(r)-g*nn(r),a+p*nn(r)+g*Rn(r)],[37e-5,72e-5+38e-5*Rn(u*2.31),f],pn(i,.78+.24*nn(u*5.36)),Pe,[r+.0055*Rn(u),0,0])}}function Xv(n){n.cyl([0,.011,-.388],.011,.275,vi,ye,Fn,20),n.cyl([0,.011,-.543],.015,.048,Co,Pe,Fn,20),n.cyl([0,.011,-.511],.016,.02,Pl,de,Fn,20),n.cyl([0,.011,-.473],.017,.033,jn,ye,Fn,20),n.box([0,.03,-.471],[.019,.049,.037],vi,ye,ae,.004);for(let e of[-1,1])n.rod([e*.007,.047,-.47],[e*.015,.071,-.47],.005,Vs,ye,9),n.rod([e*.015,.07,-.47],[e*.012,.084,-.47],.0048,Vs,ye,9);n.cyl([0,.063,-.47],.0028,.024,jn,ye,ae,9),n.ball([0,.076,-.47],[.0029,.0029,.003],Co,qn),n.cyl([0,.035,-.304],.0097,.104,vi,ye,Fn,18),n.rod([0,.017,-.367],[0,.035,-.34],.013,jn,ye,10),n.box([0,.011,-.289],[.055,.066,.027],jn,ye,ae,.008),Rl(n,[0,-.006,-.215],[.063,.048,.159],ju),Rl(n,[0,.028,-.209],[.057,.038,.153],pn(ju,.92));for(let e of[-1,1]){n.box([e*.0314,.01,-.219],[.004,.008,.131],Vs,de,ae,.002);for(let i=0;i<4;i++)n.box([e*.0319,.014,-.26+i*.03],[.004,.012,.013],vi,Pe,ae,.0019)}n.box([0,.003,-.124],[.069,.081,.029],vi,ye,ae,.007),n.box([0,-.013,.012],[.062,.073,.253],vi,ye,ae,.006),n.cyl([0,.022,.017],.033,.235,jn,ye,Fn,28),n.box([0,.049,-.083],[.051,.021,.092],vi,ye,ae,.004),n.box([0,.061,-.06],[.039,.008,.071],jn,ye,[.096,0,0],.002),n.box([0,.064,-.029],[.041,.015,.013],Vs,ye,ae,.002),n.box([0,.069,-.029],[.011,.009,.018],jn,de,ae,.001);for(let e of[-1,1]){n.box([e*.014,.068,-.022],[.007,.003,.003],cs,Yi),n.box([e*.032,.002,.024],[.004,.009,.208],jn,ye,ae,.001),n.box([e*.033,-.015,-.049],[.003,.019,.088],Vs,ye,ae,.001),n.box([e*.034,-.017,-.049],[.003,.013,.074],vi,de,ae,.001);for(let[i,r]of[[-.023,-.1],[.013,-.1],[-.033,.001],[-.024,.072],[-.017,.117],[.018,.115]])bm(n,[e*.033,i,r],e);n.box([e*.033,-.014,.043],[.003,.006,.029],pn(Ll,.54),Yi);for(let i=0;i<8;i++)n.box([e*.033,-.022,.03+i*.0036],[.003,.003,.002],i%2?jn:Ll,de)}for(let e of[-.015,.041,.093])n.ring([0,.022,e],.032,.0026,vi,ye,ae,20,5,Gs);n.cyl([0,.022,.123],.034,.025,vi,ye,Fn,20),n.box([0,.032,.141],[.023,.015,.018],jn,ye,ae,.005);let t=[0,-.037,-.059];for(let e=1;e<=7;e++){let i=.65*e/7,r=.65*(e-.5)/7,s=[0,-.037-.29*nn(i),-.059-.29*(1-Rn(i))],o=s.map((a,c)=>(a+t[c])*.5);n.box(o,[.047,.033,.075],vi,ye,[r,0,0],.003);for(let a of[-1,1])for(let c of[-1,0,1])n.box([a*.024,o[1]-nn(r)*.017*c,o[2]+Rn(r)*.017*c],[.004,.031,.007],jn,ye,[r,0,0],.0016);t=s}n.box(t,[.053,.019,.081],jn,ye,[.65,0,0],.003),n.box([0,-.067,.021],[.014,.043,.015],Vs,ye,[.25,0,0],.004),n.line([[0,-.034,-.009],[0,-.091,-.005],[0,-.093,.056],[0,-.055,.077]],.0064,jn,ye),Rl(n,[0,-.104,.087],[.044,.126,.053],7616798,0),Rl(n,[0,-.015,.251],[.058,.075,.245],ju,.153),Rl(n,[0,-.041,.372],[.061,.109,.092],pn(ju,.9)),n.box([0,-.041,.419],[.061,.112,.015],qi,de,ae,.007),n.box([0,-.004,.177],[.063,.079,.014],vn,de,[.153,0,0],.006),n.box([0,-.004,.161],[.062,.078,.018],fn,de,[.153,0,0],.004)}function qv(n){n.box([0,-.056,.041],[.046,.13,.052],qi,de,[-.17,0,0],.011),n.box([0,-.11,.051],[.05,.021,.057],jn,ye,ae,.006),n.box([0,-.111,.051],[.051,.007,.058],vn,Pe,ae,.003),n.box([0,-.003,-.024],[.052,.038,.196],fn,Pe,ae,.008),n.box([0,.026,-.025],[.049,.039,.204],jn,ye,ae,.007),n.box([0,.029,-.125],[.048,.032,.011],Co,Pe,ae,.004),n.line([[0,-.016,-.054],[0,-.058,-.046],[0,-.057,.019]],.006,vi,ye,8),n.box([0,.045,-.092],[.012,.017,.013],vi,ye,ae,.001),n.box([0,.053,-.091],[.005,.005,.014],Co,qn);for(let t of[-1,1]){n.box([t*.014,.05,.053],[.017,.014,.017],Vs,Pe,ae,.003),n.ball([t*.014,.051,.062],[.003,.003,.002],vn,qn);for(let e=0;e<8;e++)n.box([t*.024,.024,.004+e*.008],[.004,.028,.004],vi,ye,[-.3,0,0]);n.box([t*.025,.024,-.052],[.002,.004,.059],vn,Yi),bm(n,[t*.026,-.005,.035],t)}}function Yv(n){n.box([0,-.042,.021],[.063,.133,.053],fn,de,[-.15,0,0],.014),n.box([0,.016,-.019],[.119,.125,.151],3758178,Pe,[.061,0,0],.017),n.box([0,.014,-.067],[.127,.117,.045],14214367,Pe,ae,.019),n.cyl([0,.032,-.124],.043,.106,fn,ye,Fn,24),n.cyl([0,.032,-.161],.046,.019,vn,qn,Fn,24),n.cyl([0,.032,-.176],.047,.019,fn,de,Fn,24);for(let t of[-1,1])n.box([t*.06,.022,-.001],[.008,.097,.014],vn,Pe,ae,.003),n.cyl([t*.061,.026,.023],.012,.009,fn,ye,Hs);n.box([0,.028,.052],[.129,.104,.039],qi,de,[-.11,0,0],.009),n.box([0,.03,.072],[.111,.083,.005],799036,us,[-.11,0,0],.002);for(let t=1;t<4;t++)n.ring([-.012,.031,.076],t*.011,87e-5,3775885,qn,[-.11,0,0]);for(let t of[-1,1])n.box([-.012,.031,.077],[.076,.001,.001],vn,qn,[-.11,0,t*Gs*.25]),n.box([t*.047,.063,.073],[.009,.004,.003],t===1?vn:Co,qn);for(let t=0;t<6;t++)n.box([.041,.007+.0068*t,.079-6e-4*t],[.013,.0041,.002],t<4?vn:4810616,t<4?qn:de);n.cyl([.035,.088,.011],.019,.018,Co,Pe),n.rod([-.036,.051,-.017],[-.036,.134,-.047],.008,fn,de,10,.75),n.ball([-.036,.133,-.047],[.008,.008,.008],vn,qn)}function $v(n){n.box([0,0,0],[.168,.099,.06],qi,de,ae,.011),n.box([0,.032,0],[.171,.028,.061],Ll,ye,ae,.005),n.box([.073,-.005,-.017],[.042,.091,.082],8603436,de,ae,.012),n.box([-.006,.048,.002],[.058,.036,.058],jn,ye,ae,.004),n.box([-.006,.051,.032],[.049,.031,.02],fn,de,ae,.006),n.box([-.006,.051,.043],[.032,.019,.007],2373206,us),n.box([-.017,-.006,.034],[.126,.082,.018],fn,Pe,ae,.006),n.box([-.017,-.006,.044],[.115,.071,.003],1458513,us);for(let t of[-1,1])n.box([t*.019-.017,-.006,.046],[77e-5,.068,.001],7048084,Yi),n.box([-.017,t*.012-.006,.046],[.112,77e-5,.001],7048084,Yi),n.cyl([t*.058,.052,-.002],.017,.015,ar,ye,ae,24),n.cyl([t*.058,.059,-.002],.012,.005,Ll,ye,ae,24);for(let t=0;t<4;t++)n.box([-.017+.012*nn(t*Ta),-.006+.012*Rn(t*Ta),.047],[.024,.001,.001],vn,qn,[0,0,t*Ta]);n.cyl([.071,.043,-.043],.011,.008,Co,Pe);for(let t=0;t<4;t++)n.cyl([.062,.019-t*.017,.031],.006,.007,jn,ye,Fn);n.cyl([-.009,0,-.082],.051,.112,vi,de,Fn,32);for(let t=0;t<8;t++)n.cyl([-.009,0,-.05-t*.011],.053,.006,t===4?vn:jn,Pe,Fn,32);n.cyl([-.009,0,-.138],.044,.005,2374747,us,Fn,32)}function Zv(n){n.loft([[-.086,.035,.035,0,.81],[-.077,.04,.04],[.067,.052,.052],[.07,.052,.052]],16379354,_e,32),n.cyl([0,-.007,0],.046,.072,1408624,de,ae,32,1.091),n.cyl([0,.028,0],.051,.004,vn,_e,ae,32),n.cyl([0,.071,0],.056,.01,4337450,Pe,ae,32),n.cyl([0,.083,0],.055,.016,5650483,de,ae,32,.9),n.ring([0,.09,0],.042,.006,5255978,Pe,Fn,32),n.box([0,.094,.039],[.02,.005,.008],Pl,Pe,ae,.002);for(let t of[-1,1])n.box([0,-.003,t*.05],[.029,.029,.004],eh,_e,[-t*.08,0,.785]),n.box([0,-.002,t*.052],[.012,.012,.004],vn,Yi,[-t*.08,0,.785])}var Mm=["","扫描仪","训练器 · AK47","运动手枪","相机","咖啡"],Kv=[null,Yv,Xv,qv,$v,Zv];function Sm(n,t=!1){return wr(Mm[n],Kv[n],t)}function wm(n,t,e,i,r){if(t!==2&&t!==3)return!1;t===2?(e.set(0,.011,-.578),i.set(.035,.024,-.029)):(e.set(0,.028,-.139),i.set(.024,.037,-.017)),n.updateWorldMatrix(!0,!1);for(let s of[e,i])s.applyMatrix4(n.matrixWorld),r?.isCamera&&(s.applyMatrix4(r.matrixWorldInverse),s.x*=th.value,s.y*=th.value,s.applyMatrix4(r.matrixWorld));return!0}function ls(n,t,e,i=1,r=0){let s=i,o=kn(...t),a=kn(...e),c=a.clone().sub(o).normalize(),l=(g,y,d)=>[t[0]+g*s,t[1]+y,t[2]+d],h=g=>o.clone().addScaledVector(c,g).toArray(),u=o.distanceTo(a),p=2508371,f=2502718;if(n.rod(h(.077),e,.057,p,_e,22,1.62),n.rod(h(u*.57),h(u*.67),.082,vn,_e,22),n.rod(h(.047),h(.116),.064,f,de,22,1.09),n.rod(h(.101),h(.119),.07,vn,Pe,22),n.rod(h(.036),h(.073),.062,qi,de,20),n.ball(h(.002),[.056,.054,.064],qi,de,ae,14),n.ball(l(.018,.004,-.016),[.048,.053,.056],fn,de,[0,.15*s,.12],14),n.ball(l(.048,.008,-.017),[.022,.039,.042],2701639,de,[0,-s*.11,0],12),n.box(l(.063,.008,-.021),[.006,.03,.005],4485487,Pe,[.35,-s*.11,0],.002),r===1){for(let g=0;g<4;g++){let y=-.047+g*.023;n.ball(l(-.013,-.027,y),[.058,.022,.014],g%2?fn:qi,de,[0,0,s*.19],10),n.ball(l(-.052,-.018,y),[.022,.027,.014],fn,de,ae,9)}n.ball(l(.022,.047,-.03),[.024,.026,.046],ar,de,[.36,.16*s,0],12),n.ball(l(.023,.059,-.054),[.022,.024,.028],fn,de,ae,10)}else if(r===2){n.ball(l(0,.016,-.039),[.07,.042,.046],qi,de,ae,14);for(let g=0;g<4;g++)n.ball(l((g-1.5)*.026,-.004,-.067),[.014,.043,.028],fn,de,[.47,0,0],10);n.ball(l(-.048,-.023,-.023),[.025,.021,.043],ar,de,ae,10)}else{for(let g=0;g<4;g++){let y=.034-g*.021;n.ball(l(-.015,y,-.049),[.052,.013,.023],fn,de,[0,.31*s,0],10),n.ball(l(-.044,y,-.032),[.017,.013,.028],qi,de,[0,.58*s,0],10)}n.ball(l(-.037,.031,.008),[.022,.021,.051],ar,de,[.36,-.44*s,0],12)}}function Jv(n){n.rod([-.33,0,0],[.33,0,0],.018,Tr,ye,16);for(let t of[-1,1])n.rod([.225*t,0,0],[.351*t,0,0],.027,fn,de,14),n.box([.194*t,.001,.004],[.067,.071,.072],qi,Pe,ae,.014),n.box([.191*t,.007,.04],[.027,.019,.009],t===1?xm:vn,Pe,ae,.005),n.line([[.187*t,.028,-.016],[.267*t,.129,-.049],[.327*t,.137,-.072]],.008,vi,ye,12),n.ball([.344*t,.14,-.073],[.082,.053,.023],fn,de,[.01,-t*.18,t*.14],16),n.ball([.344*t,.14,-.067],[.073,.047,.025],7245982,us,[.01,-t*.18,t*.14],16),n.rod([.173*t,.021,-.031],[.325*t,.023,-.078],.009,Tr,ye,12),ls(n,[t*.285,.013,.035],[t*.463,-.31,.41],t,2);n.cyl([0,-.099,-.008],.045,.17,ar,Pe),n.box([0,.019,0],[.306,.183,.111],2319197,Pe,[-.37,0,0],.042),n.box([0,.021,.014],[.283,.164,.11],fn,de,[-.37,0,0],.037),n.box([0,.041,.071],[.235,.129,.011],795700,us,[-.37,0,0],.005),n.box([-.075,.069,.072],[.024,.024,.004],vn,qn,[-.37,0,.785]);for(let t=0;t<6;t++)n.box([.034+t*.011,.067,.073],[.008,.018,.003],vn,qn,[-.37,0,0]);for(let t=0;t<15;t++)n.box([-.084+.012*t,.011,.092],[.008,.017,.003],t<12?6650761:11826518,Yi,[-.37,0,0])}function jv(n,t){switch(t){case 1:ls(n,[.038,-.064,.041],[.153,-.324,.29]);break;case 2:ls(n,[-.044,-.058,-.201],[-.361,-.385,.16],-1,1),ls(n,[.049,-.094,.111],[.228,-.304,.426]);break;case 3:ls(n,[.042,-.057,.052],[.224,-.301,.355]),ls(n,[-.035,-.088,.022],[-.24,-.36,.223],-1);break;case 4:ls(n,[.109,-.029,.021],[.222,-.253,.27]),ls(n,[-.111,-.043,.019],[-.254,-.27,.29],-1);break;case 5:ls(n,[.071,-.037,.009],[.232,-.321,.229]);break}}var mm=[null,[.228,-.152,-.429,.107,-.198,-.063,.118,-.124,-.388,.11,-.07,-.035],[.23,-.136,-.44,.048,-.079,-.009,0,-.081,-.4,.002,0,0],[.217,-.153,-.446,.132,.101,-.097,0,-.056,-.421,.002,0,0],[.214,-.167,-.416,.121,-.198,-.03,0,-.116,-.296,.065,0,0],[.177,-.144,-.358,.094,-.109,-.049,.017,-.104,-.158,.84,.04,.03],[0,-.293,-.622,.092,0,0,0,-.293,-.622,.092,0,0]];function gm(n,t){let e=[[0,1,1],[1,.5,0],[1,-.5,0],[0,-1,1],[-1,-.5,0],[-1,.5,0],[0,0,1]],i=[63,6,91,79,102,109,125,7,127,111][t];e.forEach(([r,s,o],a)=>{n.box([.01*r,.018*s,0],[o?.017:.004,o?.004:.013,.001],i&1<<a?12910573:1124147,i&1<<a?qn:de)})}function Qv(n){let t=nh(n===6?"仪表":Mm[n]);if(n===6){Pi(t,wr("驾驶",Jv,!0));let e=Pi(t,wr("速度",s=>{for(let o=0;o<15;o++)s.box([.006+o*.012,0,0],[.009,.017,.003],o<12?vn:xm,qn,[-.37,0,0])},!0),-.09,.011,.094);t.userData.bars=e;let i=Array.from({length:10},(s,o)=>id("速度码 "+o,a=>gm(a,o))),r=[-.028,.004].map(s=>Pi(t,wr("速度码 0",o=>gm(o,0),!0),s,.063,.079));r.forEach(s=>s.rotation.x=-.37),t.userData.kph=s=>{r[0].geometry=i[Math.floor(s*.1)],r[1].geometry=i[s%10]}}else if(Pi(t,Sm(n,!0)),Pi(t,wr("手套 "+n,e=>jv(e,n),!0)),n===1){let e=Pi(t,wr("周波",r=>r.rod([0,0,0],[0,.032,0],.0014,vn,Qu,7,.5),!0),-.012,.031,.08),i=Pi(t,wr("回声",r=>r.cyl([0,0,0],.003,.002,16508060,Qu,Fn,9),!0),-.027,.021,.085);t.userData.pin=e,t.userData.stub=i}return t}function Tm(){let n=nh("近景 · 双手"),t={},e=-1,i=null,r=1,s=0;return n.userData.shotPose=(o,a)=>i&&wm(i,e,o,a,n.parent),n.userData.animate=({time:o=0,dt:a=0,speed:c=0,turn:l=0,ride:h=!1,run:u=!1,item:p=0,kick:f=0,aim:g=0,reload:y=0,jump:d=!1,fov:m=66}={})=>{th.value=Math.pow(Math.tan(or(m,24,120)*Gs/360)/Math.tan(Gs*66/360),.78);let S=h?6:mm[p]?+p:0;if(e!==S&&(r=e<0||h||f>0?1:0,i&&(i.visible=!1),e=S,i=S?t[S]||=Pi(n,Qv(S)):null,i&&(i.visible=!0)),!i)return;r=f>0?1:Math.min(1,r+Math.min(.08,a)*6.5);let w=mm[S],x=h?0:or(g,0,1),b=or(f,0,1),_=S===2||S===3?b*(S===3?1.05:.8)*(1-x*.42):0,R=nn(Gs*or(y,0,1)),I=(1-x*.92)*(h?.13:1),M=or(Math.abs(c)*.39,0,1)*I,v=u&&!h?(1-x)*M:0,E=(1-r)**2;s=(s+Math.min(.08,a)*Math.min(13.7,Math.abs(c)*5.32))%Ws;let B=nn(s)*M*.011+nn(o*1.96)*I*.0025,G=Rn(2*s)*M*.008+nn(o*2.7)*I*.0025;i.position.set(wa(w[0],w[6],x)+B-.066*R+.034*E,wa(w[1],w[7],x)+G-.21*E-.043*v-.075*R+.009*_-(d?.014:0),wa(w[2],w[8],x)+.044*_-.039*R-.032*E),i.rotation.set(wa(w[3],w[9],x)+.127*_-.32*E+.28*R-.09*v+.004*I*nn(2.7*o),wa(w[4],w[10],x)+.17*v+.36*R+(h?-.11*l:0)+.012*_*nn(o*38),wa(w[5],w[11],x)+.014*M*nn(s)-.15*E-.12*v-.64*R+(h?l*.16:0)-.034*_,"YXZ"),S===6&&(i.userData.kph(or(Math.round(Math.abs(c)*3.6),0,99)),i.userData.bars.geometry.setDrawRange(0,36*or(Math.round(Math.abs(c)*15/11),0,15))),S===1&&(i.userData.pin.rotation.set(-.11,0,-o*3.1,"XYZ"),i.userData.stub.scale.setScalar(1+.3*nn(o*5)+b*.4))},n}var Ro=Math.sin,Io=Math.cos,t_=Math.PI,mn=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),e_=["陈同学","小宇","杜学姐","周同学","阿梧","叶子","蒋学长","林老师","小齐","白同学","阿祺","姚同学","夏学姐","顾同学","季同学","彭同学","邵同学","罗同学"];function Am(n){let t=new qe;n.add(t);let e=Array.from({length:5},(u,p)=>{let f=Dl(p);return t.add(f),{mesh:f,x:0,y:0,z:0,yaw:0,active:!1,owner:null}}),i=(u,p,f)=>u.id==="xiaoxiang"&&p>=202.58&&p<=219.1&&f<-26.65&&f>-59.98,r=Array.from({length:18},(u,p)=>{let f=Fr(p+1);return t.add(f),{mesh:f,key:p,name:e_[p],active:!1}}),s=null;function o(u,p,f,g){let y=u.key<4,d=u.key===0||u.key===4,m=p.id==="yuelu"&&p.nearest?.name==="南校门",S=p.yaw+(m&&d?u.key===0?.66:-.78:(Math.random()>.5?1:-1)*(.45+Math.random()*3.8)),w=g?27+Math.random()*14:m&&d?u.key===4?2.85:5.6:d?6.5+Math.random()*12:9+Math.random()*32,x=f.near(p.x-Ro(S)*w,p.z-Io(S)*w,.35,6);if(x&&y&&i(p,x[0],x[1])&&(x=f.near(196-u.key*1.8,x[1],.35,5)),u.active=!!x,!x)return;let[b,_,R]=x,I=u.key===0?p.yaw+Math.PI:Math.random()*2*t_;Object.assign(u,{x:b,y:R,z:_,yaw:I,angle:I,bike:y&&!u.lost?e[u.key+1]:null,wait:u.key===0?3.5:u.key===4?5:Math.random()*2,next:2+Math.random()*6,vel:0,chat:!1,sit:!1}),u.bike&&Object.assign(u.bike,{owner:u,active:!0,x:b,y:R,z:_,yaw:I})}function a(u,p){s=null,e.forEach(f=>{f.active=!1,f.owner=null,f.mesh.visible=!1});for(let f of r)f.lost=!1,o(f,u,p,!1);if(u.id==="xiaoxiang"&&u.nearest?.name==="体育场")for(let f of r)f.bike&&(f.bike.active=!1,f.bike.owner=null,f.bike=null,f.lost=!0)}function c(u,p,f){if(!f){f=e[0];let y=p.near(u.x,u.z,.34,3);if(!y)return;Object.assign(f,{active:!0,x:y[0],z:y[1],y:y[2],yaw:u.yaw})}let g=f.owner;if(g){g.bike=null,g.lost=!0,g.wait=4,g.angle=u.yaw,g.yaw=u.yaw,g.vel=0;let y=p.near(f.x+1.2*Io(f.yaw),f.z-1.2*Ro(f.yaw),.28,3);y&&(g.x=y[0],g.z=y[1],g.y=y[2]),f.owner=null}return g&&(f.yaw=u.yaw),Object.assign(u,{x:f.x,z:f.z,y:f.y,yaw:f.yaw,ride:!0,vehicle:f,drive:f.yaw,speed:0,velocity:0,item:0}),g}function l(u,p){let f=u.vehicle;if(!f)return;Object.assign(f,{x:u.x,z:u.z,y:u.y,yaw:u.drive});let g=p.near(f.x+1.18*Io(f.yaw),f.z-1.18*Ro(f.yaw),.35,4);g&&([u.x,u.z,u.y]=g),Object.assign(u,{vehicle:null,ride:!1,speed:0,velocity:0})}function h(u,p,f,g,y){s=y;for(let d of r){let m=d.key;if(s){let v=s.people[m];if(d.mesh.visible=!!v,!v)continue;d.mesh.position.set(v.x,0,v.z),d.mesh.rotation.y=v.yaw,d.mesh.userData.animate({time:f+m,dt:p,sit:v.sit,chat:m===0||u.talk===d});continue}if((!d.active||mn(u,d)>62)&&o(d,u,g,!0),d.mesh.visible=d.active,!d.active)continue;let S=!!d.bike;d.wait-=p,d.next-=p,d.next<0&&(d.angle+=Math.random()*3.3-1.65,d.next=3+Math.random()*6,!S&&Math.random()<.36&&(d.wait=2+Math.random()*5)),mn(u,d)<(S?2.1:1.48)&&d.wait<0&&(d.wait=.45,d.angle=Math.atan2(u.x-d.x,u.z-d.z)),u.talk===d&&(d.yaw=d.angle=Math.atan2(d.x-u.x,d.z-u.z)),d.yaw+=Math.atan2(Ro(d.angle-d.yaw),Io(d.angle-d.yaw))*Math.min(1,p*5);let x=d.wait>0||u.talk===d?0:S?3.65+m*.31:u.id==="xiaoxiang"&&u.nearest?.name==="体育场"?2.86:m%3===0?1.59:1.07;d.vel+=(x-d.vel)*Math.min(1,p*8);let b=d.x-Ro(d.yaw)*d.vel*p,_=d.z-Io(d.yaw)*d.vel*p,R=g.ground(b,_),I=g.ground(b-Ro(d.yaw)*.46,_-Io(d.yaw)*.46);!(S&&i(u,b-Ro(d.yaw)*.9,_-Io(d.yaw)*.9))&&Math.abs(d.y-R)<.43&&Math.abs(d.y-I)<.54?(d.x=b,d.z=_,d.y=R):d.wait<0&&(d.angle=d.yaw+2.61+Math.random()*.86,d.wait=.52,d.vel=0),S&&Object.assign(d.bike,{x:d.x,y:d.y,z:d.z,yaw:d.yaw}),d.mesh.position.set(d.x,d.y,d.z),d.mesh.rotation.y=d.yaw,d.mesh.userData.animate({time:f+m*.58,dt:p,ride:S,speed:d.vel,chat:u.talk===d||d.lost&&d.wait>0})}for(let d of e){let m=d===u.vehicle;m&&Object.assign(d,{x:u.x,z:u.z,y:u.y,yaw:u.drive}),d.mesh.visible=!s&&d.active&&(!m||!u.first),d.mesh.visible&&(d.mesh.position.set(d.x,d.y,d.z),d.mesh.rotation.y=d.yaw,d.mesh.userData.animate({time:f,dt:p,speed:m?u.velocity:d.owner?.vel||0,turn:m?u.turn:0}))}}return{list:r,bikes:e,update:h,reset:a,mount:c,stop:l,group:t}}var oi=()=>new X,Cm=Math.random,Bn=(n,t)=>n+(t-n)*Cm(),Em={stone:[14797998,16761966],concrete:[13288885,16764034],asphalt:[10063746,16757861],brick:[13011035,16165493],soil:[10716773,14068341],wood:[12092756,16767889],metal:[11385020,16757579],glass:[12118783,15138815],ceramic:[16248031,16762495],water:[12709375,15204351],grass:[8689236,13092728],plant:[4752982,11719282],plastic:[13484984,16444605],fabric:[11246469,14737357],paper:[14735549,16774111],light:[16185037,16777164],rubber:[7435644,11250864],paint:[14474186,16772272],target:[10944485,16764520]},rd=new Map,n_=n=>(rd.has(n)||rd.set(n,new se(n)),rd.get(n)),i_=`
attribute vec4 shade;
attribute vec2 detail;
varying vec4 rgba;
varying vec2 coord;
varying vec2 info;
void main(){
 rgba=shade; coord=uv; info=detail;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 if(detail.x>3.5&&detail.x<4.5) gl_Position.z=mix(-gl_Position.w,gl_Position.z,.088);
}`,r_=`
varying vec4 rgba;
varying vec2 coord;
varying vec2 info;
void main(){
 vec2 p=coord;
 float d=length(p),phase=info.y;
 vec3 col=rgba.rgb;
 float a=rgba.a;
 if(info.x>.5&&info.x<1.5){
   float cloud=sin(7.*p.x+phase)*sin(5.*p.y-phase)+.5*cos(15.*p.x-8.*p.y+phase);
   a*=1.-smoothstep(.03,1.,d+.095*cloud);
 }else if(info.x>1.5&&info.x<2.5){
   a*=1.-smoothstep(.016,.127,abs(d-.8));
 }else if(info.x>2.5&&info.x<3.5){
   a*=smoothstep(-1.,-.7,p.x)*(1.-smoothstep(.25,1.,p.x))*(1.-smoothstep(.15,1.,abs(p.y)));
 }else if(info.x>=3.5){
   float ang=atan(p.y,p.x)+phase;
   float spikes=pow(max(0.,cos(5.*ang)),10.)*.33+pow(max(0.,sin(9.*ang+1.2)),7.)*.17;
   float core=1.-smoothstep(.09,.38+spikes,d);
   col=mix(vec3(1.,.18,.025),vec3(1.,.87,.45),core);
   a*=min(1.,.75*core+.47*(1.-smoothstep(.25+spikes,.9,d)));
 }else{
   a*=1.-smoothstep(.45,.95,d);
 }
 if(a<.009)discard;
 gl_FragColor=vec4(col,a);
 #include <colorspace_fragment>
}`;function s_(n){let e=new Ge,i=[],r=[];function s(g,y){let d=new on(new Float32Array(1360*y),y).setUsage(ha);return e.setAttribute(g,d),d}let o=s("position",3),a=s("shade",4),c=s("detail",2);for(let g=0;g<340*4;g+=4)i.push(g,g+1,g+2,g,g+2,g+3),r.push(-1,-1,1,-1,1,1,-1,1);e.setIndex(i),e.setAttribute("uv",new Ee(r,2));let l=new mi({vertexShader:i_,fragmentShader:r_,side:An,transparent:!0,depthWrite:!1,toneMapped:!1});l.forceSinglePass=!0;let h=new ve(e,l);h.name="短时光效 · 尘、火光、波纹",h.frustumCulled=!1,h.renderOrder=43,h.visible=!1,n.add(h);let u=0;function p(g,y,d,m,S,w,x,b,_=0){if(u>=340||x<.006)return;let R=n_(w);for(let I=0;I<4;I++){let M=u*4+I,v=I===0||I===3?-m:m,E=I<2?-S:S;o.setXYZ(M,g.x+v*y.x+E*d.x,g.y+v*y.y+E*d.y,g.z+v*y.z+E*d.z),a.setXYZW(M,R.r,R.g,R.b,x),c.setXY(M,b,_)}u++}function f(g){if(h.visible=u>0&&g,h.visible){e.setDrawRange(0,u*6);for(let y of[o,a,c])y.clearUpdateRanges(),y.addUpdateRange(0,u*4*y.itemSize),y.needsUpdate=!0}u=0}return{add:p,submit:f}}function Rm(n,{scene:t,camera:e,hands:i,hero:r}){if(!t||!e)return{emit(){},frame(){},clear(){}};let s=s_(t),o=new Gi(16757603,0,3.2,1.5);o.name="训练器 · 暖色脉冲",t.add(o);let a=new Nn({color:15445589,emissive:5255945,metalness:.41,roughness:.3}),c=new ol([[0,-.0205],[.0079,-.0205],[.0081,-.0192],[.0066,-.0187],[.0066,-.0175],[.0078,-.0167],[.0073,.0125],[.0058,.0159],[.0058,.0205],[.0048,.0205],[.0048,.0125],[0,.01]].map(([at,J])=>new me(at,J)),12),l=new br(c,a,16);l.name="回收壳",l.count=0,l.frustumCulled=!1,l.instanceMatrix.setUsage(ha),t.add(l);let h=Array.from({length:260},()=>({pos:oi(),vel:oi(),dir:oi(),age:1,life:0})),u=oi().set(0,1,0),p=oi(),f=oi(),g=oi(),y=oi(),d=oi(),m=oi(),S=oi(),w=oi(),x=oi(),b=oi(),_=oi(),R=oi(),I=new cn,M=0,v,E=1,B=0,G=0,z=!1,$=oi(),T=!1;function N(at,J,ht,lt,H,dt=0){let k=h[M++%h.length];return k.pos.copy(J),k.dir.copy(u),k.vel.set(0,0,0),Object.assign(k,{kind:at,age:0,life:lt,size:H,color:ht,gravity:dt,turn:Bn(-9,9),alpha:1,floor:n.y+.012,bounced:!1}),k}function U(at){let J=at.type||"concrete",[ht,lt]=Em[J]||Em.concrete,H=J==="water",dt=/plant|grass|fabric|paper|soil|rubber/.test(J),k=/metal|glass|light|ceramic|target/.test(J);at.normal?.isVector3?S.copy(at.normal).normalize():S.copy(g).negate(),S.dot(g)>0&&S.negate(),H&&S.copy(u);let Kt=an.clamp((at.distance||1)*.038+.73,.47,2.8);m.copy(at.point).addScaledVector(S,.018*Kt);let Nt=n.quality==="流畅"||n.quality===0?8:k?21:14;for(let wt=0;wt<Nt;wt++){let yt=N(!dt&&(k||wt<4)?3:0,m,wt%3===0?ht:lt,Bn(.15,.41),Bn(.014,.039)*Kt,H?10:6.5);yt.vel.set(Bn(-1,1),Bn(-1,1),Bn(-1,1)).normalize(),yt.vel.addScaledVector(S,Math.abs(S.dot(yt.vel))*1.25+.33).multiplyScalar(Bn(.54,k?3.68:2.26)*Kt),H&&(yt.vel.y=Bn(.74,2.79)),yt.alpha=dt?.84:1}for(let wt=0;wt<(H?2:4);wt++){let yt=N(1,m,ht,Bn(.28,.68),Bn(.14,.28)*Kt);yt.vel.copy(S).multiplyScalar(Bn(.25,.73)),yt.vel.y+=.23,yt.vel.x+=Bn(-.26,.26),yt.alpha=k?.22:.4}let q=N(2,m,H?lt:ht,H?.68:.21,Kt*(H?.57:.196));q.dir.copy(S),q.alpha=H?.77:.54}function tt(at,J){v={n:at,hit:J?.point?.isVector3&&Number.isFinite(J.point.x)?{type:J.type,point:J.point.clone(),normal:J.normal?.clone?.(),distance:J.distance}:null}}function rt(){(z?i:r)?.userData.shotPose?.(y,d)||(y.copy(e.position).addScaledVector(g,.7).addScaledVector(f,-.13).addScaledVector(p,.19),d.copy(y).addScaledVector(g,-.24))}function Ct(){let{n:at,hit:J}=v;v=null,G=at,E=0,z=!!n.first,B=Cm()*6,rt(),T=!!J,J&&($.copy(J.point),U(J));for(let lt=0;lt<3;lt++){let H=N(1,y,12961732,Bn(.22,.48),Bn(.074,.12));H.vel.copy(g).multiplyScalar(Bn(.26,.75)).addScaledVector(p,Bn(-.13,.18)),H.vel.y+=Bn(.17,.54),H.alpha=.19}let ht=N(5,d,16777215,1.01,1,8.9);ht.vel.copy(p).multiplyScalar(Bn(.73,1.21)).addScaledVector(g,Bn(.44,.84)),ht.vel.y+=Bn(1.04,1.49)}function ft(){for(let at of h)at.life=0;v=null,E=1,o.intensity=0,l.count=0,s.submit(!1)}function j(at,J=!1){e.getWorldDirection(g),p.setFromMatrixColumn(e.matrixWorld,0),f.setFromMatrixColumn(e.matrixWorld,1),v&&Ct(),l.count=0;for(let ht=0;ht<h.length;ht++){let lt=h[(M+ht)%h.length];if(lt.age>=lt.life)continue;let H=lt.age/lt.life,dt=1-H,k=lt.alpha*dt*dt,Kt=lt.size;if(lt.kind===5){if(l.count<16){I.position.copy(lt.pos),I.scale.setScalar(Math.min(1,dt*4));let Nt=lt.bounced?Math.PI/2:lt.age*17+lt.turn;I.rotation.set(lt.bounced?0:lt.age*23,lt.turn+lt.age*8,Nt),I.updateMatrix(),l.setMatrixAt(l.count++,I.matrix)}}else lt.kind===3?(_.copy(lt.vel).normalize(),R.crossVectors(_,g).normalize(),s.add(lt.pos,_,R,Kt*3,Kt*.38,lt.color,dt,3)):lt.kind===2?(x.crossVectors(lt.dir,Math.abs(lt.dir.y)>.89?p:u).normalize(),b.crossVectors(lt.dir,x).normalize(),Kt*=.18+H,s.add(lt.pos,x,b,Kt,Kt,lt.color,k,2)):(Kt*=lt.kind===1?.25+1.48*H:1-.5*H,s.add(lt.pos,p,f,Kt,Kt,lt.color,k,lt.kind,lt.turn+H*1.8));lt.vel.y-=at*lt.gravity,lt.pos.addScaledVector(lt.vel,at),lt.age+=at,lt.kind===5&&lt.pos.y<lt.floor&&(lt.pos.y=lt.floor,lt.vel.multiplyScalar(.54),lt.vel.y=lt.bounced?0:-lt.vel.y*.46,lt.bounced=!0)}if(l.count&&(l.instanceMatrix.needsUpdate=!0),l.visible=!J&&l.count>0,o.intensity=0,E<.094&&z===!!n.first&&G===n.item&&!J){rt();let ht=1-E/.094,lt=ht*ht,H=(G===2?.166:.103)*(.86+.07*Math.sin(B))*(1-.35*n.aim);if(o.position.copy(y).addScaledVector(g,.106).addScaledVector(f,.048),o.intensity=lt*(n.room?.64:.86),T&&E<.064&&$.distanceToSquared(y)>.58){_.subVectors($,y);let dt=Math.min(_.length(),32);_.normalize(),R.subVectors(e.position,y).cross(_).normalize(),w.copy(y).addScaledVector(_,dt*.5),s.add(w,_,R,dt*.5,.0075,16767113,.54*lt,3)}s.add(y,p,f,H,H,16762483,Math.min(1,ht*1.2),z?4:5,B+E*22)}E+=at,s.submit(!J)}return{emit:tt,frame:j,clear:ft}}var hs={art:"模型工作室",math:"数学建模工坊",physics:"光学实验室",study:"自习室",studio:"音乐排练室",gallery:"影像展厅",class:"多媒体教室",library:"阅览室",cafe:"麓隅咖啡",range:"运动靶场"},o_=[["光影与建筑","当太阳贴近山脊，墙面的小起伏会拖出很长的影子。傍晚回到南校门，让石柱遮住半个太阳，试试低机位。"],["列车与风","列车提速后，空气阻力在总阻力中往往更显著。若空气密度、阻力系数与迎风面积不变，阻力与速度的平方成正比。"],["半月湖散记","在半月湖边停下来听一听。水面收住了风，荷风亭的红柱在倒影里接成了两排。沿着曲桥走，几步就换了一个画框。"],["夜航手记","夜幕降临时，桥面最先藏进蓝色。等到图书馆的第一扇窗亮起，岸线就有了另一条轮廓。"]],a_={yuelu:"去和平楼看看吧，刚过蓝调时刻，入口的三扇拱窗很漂亮。",xiaoxiang:"从 D 座走到情人坡，沿红色步道就能找到临水栈道和亭子。",lunan:"在半月湖边顺着红栏杆找荷风亭。雪天过桥时不妨放慢一点。",tianxin:"从铁路园看蒸汽机车，再去世纪楼下，抬头看楼顶的线条。",xinglin:"从文化长廊到福庆楼，我最喜欢雨夜里灯光映在水上的那一段。",kaifu:"沿湘雅路到老校门，走进林荫道，记得回头看看红砖和树影。"},ih=n=>n===2||n===3;function Im(n,t){let{open:e,toast:i,play:r,save:s,travel:o,enter:a,leave:c,seat:l,stop:h,ride:u,still:p}=t,f=(j,at=()=>{})=>({label:j,run:at}),g=0,y=0,d=0,m=0,S=Rm(n,t),w=[0,0,30,12],x=[0,0,120,72];function b(j,at){n.coins=Math.min(99999,n.coins+j),s(),r("scan"),i(at+"　+"+j+" 校园币")}function _(j,at,J){n.flags[j]?i(J):(n.flags[j]=!0,b(at,J))}function R(j){if(n.quest&&n.quest.kind===j)return n.quest=null,b(24,"委托完成"),!0}function I(j){if(!j||mn(n,j)>25)return i("靠近地标 25 米以内再扫描");if(j.collected){i("已收录 · "+j.name),r("hit");return}j.collected=!0,n.stamps++,b(8,"已盖章　"+j.name+"　"+n.stamps+" / "+n.total),n.stamps===n.total&&b(188,"六校区全收集 · 校园行者"),R("scan")}function M(){r("bell"),e("高速列车与空气动力学",`同样的迎风面积、空气密度和阻力系数下，空气阻力和速度的平方成正比。

一列车的速度从 250 km/h 提到 300 km/h，空气阻力大约增加多少？`,[f("增加 20%",()=>e("再算一次","先求速度的比值，再把比值平方。",[f("重新作答",M)])),f("增加 44%",()=>{_("lesson"+n.id,26,"课堂测验通过"),R("lesson"),e("回答正确",`300 ÷ 250 = 1.2，平方后是 1.44。原来的 100% 之外多出 44%。

你已修完这节课。`,[f("下课")])}),f("增加 80%",()=>e("提示","如果速度翻倍，阻力会变为四倍。这次的速度比为 1.2。",[f("重新作答",M)]))])}function v(){e("麓隅咖啡",`欢迎光临。带上饮品后，按 5 拿出，单击左键品尝。喝完可获得 90 秒奔跑加速。

余额　`+n.coins+" 校园币",[["冰拿铁",12],["美式",9],["抹茶",15]].map(([j,at])=>f(j+"  ·  "+at,()=>{if(n.coins<at)return i("余额不足。扫描新地标或听课可以赚取校园币");n.coins-=at,n.drinks.push(j),n.item=5,r("bell"),s(),i(j+" 已取餐　·　左键品尝"),R("buy")})))}function E(){e("馆藏书架","挑一本书带走。阅读笔记会保留在本机，每本初读可获得 10 校园币。",o_.map(([j,at],J)=>f("《"+j+"》"+(n.flags["book"+J]?"　已读":""),()=>e(j,at,[f("记入阅读笔记",()=>{_("book"+J,10,"已读 · "+j),R("read")})]))))}function B(j){let at=[["lesson","去教室完成一次测验"],["read","去图书馆写一条阅读笔记"],["scan","用扫描仪收集一枚新地标印章"],["buy","在麓隅咖啡买杯饮品"],["range","完成一轮靶场挑战并至少命中一次"]][j.key%5],J=n.stamps===n.total&&at[0]==="scan"?["lesson","去教室参加测验"]:at;n.talk=j;let ht=n.quest?"委托进行中　"+n.quest.text:"帮个忙吧　"+J[1]+"，奖励 24 校园币。";e(j.name,(j.lost?"刚才那辆车是我的！横穿校园，别忘了减速。":a_[n.id])+`

`+ht,[f(n.quest?"放弃委托":"接受委托",()=>{n.quest=n.quest?null:{kind:J[0],text:J[1]},s(),i(n.quest?"已接受 · "+J[1]:"委托已取消")}),f("校园小贴士",()=>e("路过的建议",`按 M 找到各校区地标。点传送快速到达，或选导航沿路探索。

运动场可以体验室内靶场，图书馆和教室也有互动。按 G 可以随时叫车。`,[f("谢谢")])),f("再见")])}function G(j){if(n.ride)return i("请先按 E 下车");if(j===5&&!n.drinks.length)return i("去咖啡店买一杯饮品吧");n.item=j,d=0,n.aim=0,n.kick=0,r("switch"),ih(j)&&n.room!=="range"&&i((j===2?"按住左键连发":"单击左键点射")+"　·　右键瞄准　·　R 换弹　·　无伤特效"),j===1&&i("对附近地标按左键收集印章"),j===4&&i("滚轮变焦　·　左键按快门")}function z(){n.round||(n.item=2,w[2]=30,w[3]=12,x[2]=120,x[3]=72,d=0,n.round={t:30,score:0,hits:0,shots:0,streak:0},r("bell"),i("30 秒挑战　·　击中移动靶，越靠近靶心分数越高"))}function $(){let j=n.round;n.round=null,n.challenge="";let at=Math.max(n.best,j.score);n.best=at,s(),j.hits&&(b(Math.min(46,Math.ceil(j.score/7)),"挑战结算"),R("range")),e("运动靶场　/　"+j.score+" 分","命中 "+j.hits+" 次　·　命中率 "+Math.round(100*j.hits/Math.max(1,j.shots))+"%　·　个人最佳 "+at+" 分",[f("再来一轮",z),f("结束训练")])}function T(){if(!(!ih(n.item)||d)&&w[n.item]!==(n.item===2?30:12)){if(x[n.item]<=0){if(n.round){m||(m=1.55,i("弹匣已用完，可切换另一把训练器材"));return}x[n.item]=n.item===2?120:72}d=1.22,r("reload")}}let N=new ts;function U(j=!1){if(n.ride){j||r("bell");return}let at=n.item;if(j&&at!==2||g>0||d>0)return;if(!at){!j&&!n.lap&&t.interact();return}if(at===1){!n.room&&mn(n,n.nearest)<=25?I(n.nearest):n.scan?i(n.scan.label+"　·　"+n.scan.distance.toFixed(2)+" m"):i("对准表面读取材质"),n.kick=1;return}if(at===4){p(),r("snap");return}if(at===5){if(n.drinks.length&&y<=0){let H=n.drinks.shift();y=1.13,n.boost=90,r("drink"),s(),i("喝下"+H+"　·　奔跑加速 90 秒")}return}if(!ih(at))return;if(w[at]<1){T();return}g=at===2?.128:.214,w[at]--,n.kick=1,n.ammo=w[at],n.reserve=x[at];let J=n.room==="range"&&n.z>=7.7,ht=null;J&&(n.round&&n.round.shots++,N.setFromCamera({x:0,y:0},t.camera),ht=N.intersectObjects(t.inside().targets,!1)[0]);let lt=ht?{point:ht.point,normal:N.ray.direction.clone().negate(),distance:ht.distance,type:"target"}:t.trace?.();if(S.emit(at,lt),r("shot",{pistol:at===3,inside:!!n.room,material:lt?.type,distance:lt?.distance}),!!J)if(ht){let H=ht.object,dt=H.userData;dt.hit(),r("hit");let k=H.getWorldPosition(new X),Kt=Math.max(1,10-Math.floor(10*k.distanceTo(ht.point)/(dt.radius||.72)));n.round?(n.round.hits++,n.round.score+=Kt+Math.min(4,Math.floor(n.round.streak++/3))):i("第 "+dt.lane+" 靶　·　"+Kt+" 环")}else n.round&&(n.round.streak=0)}function tt(j){if(j.run){j.run();return}switch(j.kind){case"exit":c();break;case"lesson":M();break;case"sit":l(j.seat);break;case"read":E();break;case"buy":v();break;case"shoot":z();break}}function rt(){if(n.seated){l(null);return}if(n.ride){h();return}let j=n.target;if(!j){i("靠近同学、车辆或地图地标后互动");return}switch(j.kind){case"special":j.p.run();break;case"walk":I(j.p);break;case"building":a(j.p);break;case"person":B(j.p);break;case"bike":u(j.p);break;default:tt(j.p)}}function Ct(j){if(g=Math.max(0,g-j),n.kick=Math.max(0,n.kick-j*7.8),m=Math.max(0,m-j),n.boost=Math.max(0,n.boost-j),y>0&&(y-=j,y<=0&&n.item===5&&!n.drinks.length&&(n.item=0)),n.drinking=y>0?Math.sin(Math.PI*y/1.13):0,d>0&&(d=Math.max(0,d-j),!d&&ih(n.item))){let at=n.item,J=Math.min(x[at],(at===2?30:12)-w[at]);w[at]+=J,x[at]-=J}if(n.reload=d/1.22,n.ammo=w[n.item]||0,n.reserve=x[n.item]||0,n.round){let at=n.round;at.t=Math.max(0,at.t-j),n.challenge=Math.ceil(at.t)+"s　"+at.score+" 分　·　"+at.hits+" 中",at.t<=0&&$()}else n.challenge=n.room==="range"?"自由练习　·　最佳 "+n.best+" 分":""}function ft(){d=g=0,n.kick=n.reload=0,S.clear()}return{use:U,action:rt,choose:G,reload:T,update:Ct,begin:z,stamp:I,talk:B,spot:tt,finish:$,frameFX:S.frame,clearFX:ft}}var ds=Math.PI,Xs=41.37,fs=42.195,Pm=4*fs+ds*2*Xs;function sd(n,t=0){let e=Xs+t,i=n*Pm,r,s,o;return i<=fs?(r=e,s=-i,o=0):(i-=fs)<=ds*Xs?(o=i/Xs,r=e*Math.cos(o),s=-fs-e*Math.sin(o)):(i-=ds*Xs)<=2*fs?(r=-e,s=-fs+i,o=ds):(i-=2*fs)<=ds*Xs?(o=ds+i/Xs,r=e*Math.cos(o),s=fs-e*Math.sin(o)):(r=e,s=fs-(i-ds*Xs),o=2*ds),{x:r-641.92,z:s-398.48,yaw:o}}function Lm(n,t,{play:e,toast:i,save:r,stop:s,ride:o,dialog:a}){let c=document.createElement("canvas");c.width=896,c.height=376;let l=new gi(c);l.colorSpace=yn;let h=c.getContext("2d"),u=new qe,p=new Mn(17.36,7.25),f=new Ze({map:l,toneMapped:!1});n.add(u),u.visible=!1;for(let M of[-1,1]){let v=new ve(p,f);v.position.set(-641.92,15.11,-398.48+103.49*M),v.rotation.y=M<0?0:ds,u.add(v)}let g="";function y(){if(u.visible=t.id==="xiaoxiang"&&!t.room&&Math.hypot(t.x+641.92,t.z+398.48)<255,!u.visible)return;let M=t.lap,v=M?Math.max(0,M.elapsed).toFixed(1)+" s":"C S U",E=M?"CHECKPOINT    "+String(M.count).padStart(2,"0")+"   /   24":"中  南  大  学    ·    校  园  田  径",B=Math.floor(t.hour*60);v+E+B!==g&&(g=v+E+B,h.fillStyle="#0c2027",h.fillRect(0,0,896,376),h.fillStyle="#82f8cf",h.fillRect(39,86,818,4),h.font="bold 35px Arial",h.textAlign="left",h.fillText("ROAM     /     TRACK & FIELD",39,61),h.textAlign="right",h.fillText(String(Math.floor(B/60)).padStart(2,"0")+":"+String(B%60).padStart(2,"0"),854,61),h.textAlign="center",h.fillStyle="#ffc579",h.font="bold 150px Arial",h.fillText(v,448,244),h.font="bold 42px Microsoft YaHei",h.fillStyle="#c5fffb",h.fillText(E,448,329),l.needsUpdate=!0)}let d=new qe;n.add(d),d.visible=!1;let m=[],S=null;function w(){let M=new ir(2.78,.075,7,56),v=new Ze({color:5304274}),E=new Ze({color:16764006}),B=new Ze({color:6401469,transparent:!0,opacity:.29,depthWrite:!1});for(let G=0;G<24;G++){let z=sd((G+1)/24),$=new ve(M,v);$.position.set(z.x,.32,z.z),$.rotation.y=z.yaw,d.add($),m.push({mesh:$,p:z,a:v,b:E,c:B})}S=Array.from({length:3},(G,z)=>{let $=Fr(1+z*3);return d.add($),$})}function x(){return!t.room&&t.id==="xiaoxiang"&&Math.hypot(t.x+641.92,t.z+398.48)<108}function b(M){t.lap&&!M&&i("已结束计时"),t.lap=null,d.visible=!1,t.challenge=""}function _(M){S||w(),t.ride&&s();let v=sd(0);Object.assign(t,v,{pitch:-.02,y:.17,item:0,jump:0,vy:0,speed:0,velocity:0,nav:null}),M&&o(),t.lap={bike:M,count:0,elapsed:-2.96,tick:0},d.visible=!0}function R(){if(t.lap){b();return}if(!x())return i("先在地图前往潇湘校区 · 体育场");let M=v=>v?v.toFixed(2)+" 秒":"暂无纪录";a("环场计时赛",`沿跑道逆时针穿过 24 道光门。按 J 可中止。赛前会自动对齐起点。

跑步个人最佳　`+M(t.flags.runBest)+`
骑行个人最佳　`+M(t.flags.bikeBest),[{label:"跑步　·　Shift 冲刺",run:()=>_(!1)},{label:"骑行　·　A / D 转弯",run:()=>_(!0)}])}function I(M,v){y();let E=t.lap;if(!E)return;if(E.bike!==t.ride||!x()){b();return}let B=E.elapsed+=M;if(B<0){let $=Math.ceil(-B);E.tick!==$&&(E.tick=$,e("click")),t.challenge="准备　"+$}else E.tick!==0&&(e("bell"),E.tick=0),t.challenge=(E.bike?"骑行":"跑步")+"　"+B.toFixed(2)+" 秒　·　"+E.count+" / 24";S.forEach(($,T)=>{let N=E.bike?5.63-T*.44:5.23+T*.42,U=sd(Math.max(0,B*N/Pm)%1,[-3.08,-1.65,2.75][T]);$.position.set(U.x,.17,U.z),$.rotation.y=U.yaw,$.userData.animate({time:v+T*.31,dt:M,run:B>0,speed:B<0?0:N})});let G=m[E.count].p,z=Math.hypot(t.x-G.x,t.z-G.z);if(B>=0&&z<3.35&&(E.count++,e("hit"),E.count===24)){let $=E.bike?"bikeBest":"runBest",T=!t.flags[$]||B<t.flags[$];T&&(t.flags[$]=B);let N=T?64:32;t.coins+=N,r(),b(!0),t.ride&&s(),e("scan"),a("冲线　·　"+B.toFixed(2)+" 秒",(T?"刷新个人纪录！":"完成一整圈！")+`

穿过全部 24 道光门，获得 `+N+" 校园币。",[{label:"再来一次",run:()=>_(E.bike)},{label:"休息一下",run:()=>{}}]);return}for(let $=0;$<24;$++){let{mesh:T,a:N,b:U,c:tt}=m[$];T.visible=$>=E.count&&$<E.count+5,T.material=$===E.count?$===23?U:N:tt}}return{ask:R,valid:x,update:I,cancel:b}}var Dm={yuelu:[["采矿楼",42.4,417.6,26.4,98,34],["文法楼",105.7,396.2,34.8,47,30],["物理楼",92.6,349.2,30.7,71,23],["管理楼",83.7,280,31.6,69,33],["甘棠1栋",310.7,383.6,19.1,23,39],["高家坪18栋",330.1,340.1,21.7,25,18],["机械楼",-2.8,285.9,28.2,66,24],["特冶楼",-17.1,232,28.3,103,33],["地信学院",92.6,231.5,28.3,93,58],["冶金馆",29.9,177,24.9,117,36],["化学楼",-80,91.4,28,81,30],["一办",105.6,68.3,24.1,64,23],["力学馆",-76.7,134.7,23.1,80,22],["理学楼",15.9,78.2,28.1,84,30],["升华北楼",-1.6,-54,28.6,81,30],["饮食文化城",-38.4,-322.6,32.5,95,84],["学生3舍",-31.2,-256.8,31,80,37],["学生2舍",-21,-201.3,28.8,81,37],["教工1舍",160.3,-252.7,35.6,70,24],["教工4舍",116.7,-206,30,76,28],["教工2舍",118.1,-178.7,29,80,28],["教工3舍",96.2,-115.3,29,89,36],["三办",169.3,-126.8,24.6,45,21],["计算机楼",178.9,-47.7,24.7,46,22],["生物楼",284.5,23.6,28.2,69,71],["九食堂",305.4,281.7,14.9,37,47],["三一研究院大楼",-301.6,-38.1,32.5,63,85],["米塔尔金属工业研究院",-320.2,25.3,27.2,127,45],["电力科场",-464.7,22.1,11.6,39,18],["新研究生公寓",-97.8,-419.9,43.8,101,32],["学生14舍",-137.7,-470.5,46.6,43,61],["桃花学生公寓A",-250.5,-487.7,45.2,97,34],["桃花学生公寓B",-239.5,-527.3,49.9,80,33],["桃花学生公寓C",-312.2,-517.4,45.6,61,30],["学生13舍",-195,-448.1,42.1,51,34],["学生15舍",-326.9,-213,34.5,61,33],["玉兰餐厅遗址",-371.1,-229.6,16.1,27,24],["学生10舍",-248.7,-237.7,30.2,77,28],["科技楼",134.2,308.5,32.4,29,88],["职工医院",271.4,-157.2,29.9,58,24],["云麓山庄",194.9,-200.6,32.2,59,52],["国际报告厅",-76.9,-25.5,20.1,36,34],["科教北楼",-104,-92.7,30.9,76,33],["科教南楼",-89.7,9.4,32.5,78,51],["宿舍楼",-150.3,459.9,20.6,42,17],["建设新村13栋",-412.5,83.8,23.5,44,18],["胜利1村3栋",386.7,572.6,20.4,30,14],["甘棠9栋",380.9,441.1,20.3,45,20],["学生5舍",-136.7,-372.1,32.2,70,32],["学生4舍",-45.9,-390.2,43.2,69,30],["汽车队",155.8,449.6,6.8,73,64],["学生11舍",-335.7,-256.7,28.8,55,23],["学生6舍",-133.3,-337.8,32.8,76,25],["院落附楼 · 9715",-314.6,-148.3,16.6,51,31],["逸夫楼",-112,-44.2,28.6,46,79],["静宜园 1 栋",199.2,654,23.7,58,22],["静宜园7栋",193.9,625,23.7,57,21],["静宜园2栋",247.6,638.4,21.4,24,23],["静宜园3栋",241.3,601.8,21.4,26,25],["湖南省工程研究中心",-367.6,-12.7,25.6,51,21],["湖南省工程研究中心 · 2",-368,-39.1,25.9,48,22],["湖南省工程研究中心 · 3",-368.9,-63.4,25.9,46,23],["后勤保障部能源管理中心",-454.1,-27.6,22.5,72,33],["静宜园8栋",189.9,596.3,23.7,57,21],["静宜园4栋",235.8,564.4,21.4,26,25],["静宜园9栋",190.3,565.5,23.7,57,21],["静宜园5栋",230.6,525.4,21.4,26,25],["静宜园10栋",188.4,533.7,23.7,53,21],["静宜园11栋",196.8,497.7,25.8,60,20],["静宜园12栋",154.9,492.6,24.2,26,27],["出版社",288.1,148.4,21.5,39,42],["高坪6栋",325.5,129.9,27.9,37,16],["高坪5栋",321.7,103.9,29.2,37,16],["高家坪17栋",366.4,99,33,46,17],["高家坪16栋",381.1,120.3,32.9,54,20],["高家坪15栋",400.9,144.2,32.8,31,17],["高家坪14栋",411.1,169.5,31.9,43,18],["高坪7栋",343.9,155,29.2,70,28],["高坪8栋",365.1,179.4,29.5,35,16],["高家坪20栋",368.4,202.1,29.1,42,17],["高家坪12栋",372.6,226.9,29,42,17],["甘棠2栋",303.9,332.2,19.3,23,39],["高坪10栋",313,208.8,25.2,69,25],["高坪9栋",310.1,185.5,25.1,69,25],["高坪11栋",316.3,236.4,25.3,69,25],["高家坪11栋",361.3,253.6,28.3,72,23],["高家坪10栋",365.9,276.3,28.1,72,23],["高家坪9栋",366.7,301.9,27.5,66,24],["高家坪8栋",379.8,326.2,27.4,54,24],["高家坪7栋",368,361.6,25.6,93,28],["高家坪6栋",372.6,385.7,25,93,26],["高家坪1栋",441,404.1,25.8,79,23],["高家坪2栋",461.2,352.2,29.2,81,29],["高家坪3栋",460.4,327.5,30.6,88,28],["高家坪4栋",462.1,301.3,31.6,96,30],["高家坪5栋",458.9,276.3,32,96,30],["高家坪19栋",442.1,255.6,31.4,69,25],["甘棠8栋",449,377.9,24.2,45,20],["甘棠6栋",429.3,459.6,20.1,27,15],["甘棠7栋",425.7,435.3,21,27,15],["甘棠3栋",464.7,428.9,21.9,36,17],["甘棠4栋",469.6,455.7,20.7,38,18],["甘棠5栋",434.8,483.6,18.7,61,23],["院落附楼 · 1124",-96.1,-268.4,23.2,18,15],["胜利3村3栋",376.8,483.2,18.1,30,15],["胜利3村2栋",382.8,514.5,17.4,39,20],["胜利3村1栋",386,545.2,18.3,39,18],["胜利4村9栋",304.3,469.2,21.8,75,23],["胜利4村10栋",318.9,501.2,18.7,54,19],["胜利1村2栋",389.6,595.2,20.4,30,15],["胜利1村1栋",393.6,616.3,20.1,31,15],["胜利1村4栋",425.7,589.2,20.1,31,15],["幼儿园综合楼",418.8,564.6,8.4,25,15],["胜利1村6栋",457.1,562.4,20.4,41,15],["老年活动中心",48.1,457.8,23.1,47,34],["职工医院 · 2",272.6,-110.9,22.5,44,16],["学生7舍",-263.3,-356.9,27.2,75,28],["学生8舍",-258.6,-310.7,29.6,79,29],["学生9舍",-247.5,-273.5,29.3,68,26],["宏远楼",-142.2,417.7,10.5,17,14],["教学楼",-182.4,389.8,15.5,82,28],["院落附楼 · 1398",-186.6,430.8,8.8,29,12],["院落附楼 · 1399",-198.6,313,19.1,91,26],["建设新村11栋",-155,160.4,26.6,54,22],["建设新村1栋",-185.6,86.9,30.8,43,19],["建设新村6栋",-182.2,115,29.6,43,19],["建设新村2栋",-262.1,96.8,30.6,43,19],["建设新村7栋",-259.3,125.1,28.9,42,18],["建设新村3栋",-311.5,104.4,29.3,42,17],["建设新村4栋",-361.4,109.7,26.7,42,18],["建设新村5栋",-404.9,115.1,23.1,32,19],["建设新村8栋",-308.8,132.2,26,42,16],["建设新村9栋",-358.8,138.8,26.1,42,19],["建设新村10栋",-217.2,151.1,27.7,56,21],["建设新村12栋",-360.2,168.5,26,32,19],["建设新村14栋",-313.4,164.9,27.3,46,15],["建设新村15栋",-267.9,159.1,27.2,32,15],["桃花村4栋",-615.9,117.7,20.1,57,18],["桃花村3栋",-619.1,146.3,19.7,57,17],["桃花村2栋",-630,175.4,19.3,38,16],["桃花村1栋",-632,202.9,19.6,44,20],["桃花村6栋",-562.6,195.5,20.8,83,26],["桃花村7栋",-561.9,167.5,20,75,22],["桃花村8栋",-555.3,140.1,20.4,58,19],["桃花村9栋",-553.6,110.8,20.8,45,18],["研究生公寓北楼",-197.3,-394.2,37.2,49,38],["研究生公寓南楼",-197.7,-365.4,37.2,39,23],["学生12舍北",-322.9,-305.3,30.8,33,26],["学生12舍南",-339.5,-282.5,30.8,38,24],["商业街",15.3,-305.3,26.5,19,127],["商业街 · 2",30.5,-286.1,29.4,12,30],["中南MALL",-90.6,-225.4,25.5,25,74],["能源楼",-31.2,423.2,23,50,34],["院落附楼 · 3169",-42.5,451,14.6,25,12],["院落附楼 · 3179",-513.4,185.1,9.8,11,22],["院落附楼 · 3180",-498.4,146.8,15,20,31],["院落附楼 · 3181",-465.2,120.7,7.5,32,19],["资源循环研究院",-188.3,236.6,20.9,47,20],["和平村1栋",221.4,-86.5,31.9,30,14],["和平村2栋",212.8,-141.5,34.5,30,14],["院落附楼 · 2039",305.8,-103.8,18.6,19,35],["院落附楼 · 2040",305.5,-132,18.6,11,23],["院落附楼 · 2041",301.3,-63.4,26.1,30,36],["院落附楼 · 2042",294.1,-82.8,16.4,13,12],["院落附楼 · 2043",275.7,-207.7,34.7,39,53],["院落附楼 · 5502",-437.4,9,19,57,30],["院落附楼 · 5503",-354.6,-191.4,23.5,117,60],["院落附楼 · 5504",-387.1,-212,18.4,22,13],["院落附楼 · 5505",-304.7,-118.6,25.4,56,44],["院落附楼 · 5506",-368.8,-102.3,23.5,47,33],["院落附楼 · 5507",-375,-134.8,25.5,45,19],["科技园 1 栋",-729.9,38.2,22.2,60,57],["院落附楼 · 4321",98.8,-250,27.1,34,22],["院落附楼 · 4322",51.5,-246.1,34.5,36,27],["院落附楼 · 4323",76.2,-243,27.1,17,12],["院落附楼 · 1235",110.7,311.3,15,33,20],["幼儿园",439.3,520.3,13.7,64,51],["科技园 7 栋",-710.9,252.4,17.6,37,55],["科技园 6 栋",-700.6,187.9,19.9,40,35],["科技园 5 栋",-689.4,130.5,19.9,40,34],["科技园 4 栋",-736,142.2,17.6,36,45],["院落附楼 · 2552",-717,134.3,13.9,30,34],["院落附楼 · 2553",-692,158.3,16.2,14,28],["院落附楼 · 2554",-705.1,214.5,16.2,13,24],["院落附楼 · 2228",-12.3,-426.6,46.4,58,14],["院落附楼 · 2229",-30.6,-453.7,40.3,15,32],["院落附楼 · 2230",-9.4,-444,41.3,24,13],["院落附楼 · 2231",-35.1,-413.9,39,11,14],["南校门",282.3,694.8,7.5,22,44],["本部图书馆",208.9,148.9,49.6,80,98],["民主楼",109.4,-13.3,23.6,102,75],["和平楼",263.4,-35.3,23.6,102,75],["第二办公楼",194.8,52.2,32.2,88,45],["升华楼",4.2,-15.2,28.7,86,64],["科教楼",-93.3,37.9,36.8,22,14],["老体育馆",-103.7,337.1,21.3,57,73],["室外游泳池",-93,416.4,7.4,73,98],["交叉学科大楼（在建）",346,628.6,15.7,45,54],["观云池",229.6,359.7,24.2,76,169],["荷花池",27.8,-156.4,20.8,79,88],["憩园亭",-153.6,-222.2,23.2,7,14],["西门",-637.7,81.2,3,6,15],["运动场",-187.9,-40.7,27.2,107,180],["南运动场",-201.1,279.1,10.6,81,49],["升华大道",81,13,10,140,16]],xiaoxiang:[["图书馆",241.3,-44,33.1,57,64],["中南讲堂",235.6,9.4,15.9,56,47],["图书馆北翼",215.8,-84.8,22.5,40,51],["九孔桥",376.5,-72.1,3,173,63],["副田径场",-757.5,-746.6,15.2,110,148],["体育场",-646.7,-398.5,37.4,173,222],["综合体育馆",-446.1,-519.6,29.1,107,161],["游泳馆与羽毛球馆",-534.8,-558.7,18.2,79,89],["网球场",-729.7,-657.4,12.1,122,33],["室外篮排球场",-698.2,-593,12.3,156,84],["南岸东院",165,237.8,23.7,84,55],["南岸中院",-110.4,198.9,27.7,100,128],["南岸西院",-202.3,192.5,23.7,104,140],["综合实验楼",-138,-90.6,23.7,65,79],["西北院楼",-246.1,-99.9,27.7,104,73],["西侧临水楼",-217.4,20.5,23.7,64,56],["桥北院楼",475.3,-168,19.7,68,68],["东门南院",589.2,-93.7,27.7,108,41],["东门展厅",604.5,-142.1,15.7,144,92],["北端院楼",-843.8,-1116.5,27.7,90,82],["北端科研辅楼",-833.8,-933.8,27.7,100,242],["西侧场馆",-688.9,-99.7,17.2,157,169],["西侧服务亭",-369.1,37.6,11.7,41,83],["一食堂",-138,20.5,24.1,53,59],["新宿舍 · 01",-554,125.1,28.6,56,21],["新宿舍 · 02",-493,123,32.2,56,17],["新宿舍 · 03",-430,125.1,32.1,56,21],["新宿舍 · 04",-568,82,28.5,54,17],["新宿舍 · 05",-579,45.1,32.2,56,22],["新宿舍 · 06",-583,3.6,28.5,56,18],["新宿舍 · 07",-507,6.1,28.7,55,21],["新宿舍 · 08",-507,45,32.1,55,17],["新宿舍 · 09",-438,4,32.2,55,17],["新宿舍 · 10",-438,47.1,28.6,55,21],["新宿舍 · 11",-441,85,28.1,54,17],["六角亭",149.2,75.3,7,7,8],["东门",729.9,-151.8,7.8,22,40],["数学与统计学院",396.2,229.9,28,70,41],["物理学院",379.7,189.1,28,70,41],["建筑与艺术学院",386,60,23,86,93],["院系配楼 · 北",438,119,20,32,42],["院系配楼 · 南",454,257,20,20,44],["A 座",2,-131,23,146,43],["B 座",1,-71,26,181,49],["C 座",1,1,29,191,19],["D 座",0,72,21,179,99],["情人坡",105,100,3,22,16],["滨水步道",122,137,3,47,18]],lunan:[["文法楼",91.5,-82.5,19.2,108,63],["马克思主义学院",-53.2,-69.8,25.3,54,33],["第二教学楼",154.8,-315.8,18.8,103,35],["二食堂",-67.3,120.6,18,81,65],["七食堂",144.9,135.9,18,52,62],["八食堂",91.8,338.8,18,87,41],["超微结构与超快过程研究所",149,-259,13.6,39,21],["综合实验楼",4,-79.9,20.8,60,23],["教学附房",-32.6,24.6,11.8,53,26],["鸿业楼",28.5,-266.9,18.9,49,20],["南校区29栋",-69,-141.7,11.8,29,25],["研究生1舍",351.4,-167.1,22.5,38,51],["后勤保障部修建服务中心",109,-452.1,14.6,47,31],["唱克音乐吧",33.6,-299.4,12.2,36,53],["南校礼堂",127,-363.9,19.1,69,37],["楚怡路北口",50.1,-543,9.3,26,8],["升华公寓 24栋",19.4,100.3,25.6,56,23],["升华公寓 21栋",12.4,137.4,25.6,58,24],["升华公寓 7栋",-33.8,315.5,25.6,49,21],["升华公寓 8栋",78.5,302.3,25.6,29,25],["升华公寓 32栋",-245.8,-38.3,26.6,76,31],["升华公寓 14栋",-121.1,193.3,25.4,92,55],["升华公寓 13栋",-59.8,249.8,25.6,77,22],["升华公寓 28栋南",-230.7,42,23.1,78,31],["升华公寓 6栋",-7.1,351.4,25.6,30,25],["升华公寓 28栋北",-236.2,3.1,23.2,78,32],["升华公寓 29栋",-112.4,26.5,22.4,37,22],["升华公寓 12栋",-57.9,283.7,25.6,79,21],["升华公寓 15栋",-156.8,157,25.4,95,44],["升华公寓 20栋",12.9,175.6,25.6,56,22],["升华公寓 1栋南",141.8,472.1,25.6,53,23],["升华公寓 11栋",5.9,272.5,25.6,29,25],["升华公寓 1栋北",144.3,433,25.6,64,23],["升华公寓 33栋",-253,-77.5,26.8,76,30],["升华公寓 26栋",-94.8,65.1,22.4,38,23],["升华公寓 5栋",34.4,368.3,25.6,29,25],["升华公寓 17栋",49.4,254.2,15.9,29,25],["升华公寓 2栋",132.6,395,25.6,53,23],["升华公寓 31栋",-125.6,-48.8,25.6,71,23],["升华公寓 18栋",12.7,234.9,25.6,29,25],["升华公寓 9栋",117.1,303.3,25.6,29,25],["升华公寓 16栋",-182.9,118.4,25.4,98,42],["升华公寓 30栋",-121.9,-11,25.6,56,22],["升华公寓 27栋",-216.6,80.8,22.8,76,31],["升华公寓 10栋",21,307.5,25.6,30,26],["升华公寓 25栋",-39.6,67,22.4,56,23],["升华公寓 42栋",197.7,98.4,19.2,47,26],["升华公寓 36栋",-252.4,-119.1,20.3,74,31],["升华公寓 34栋",-131.1,-92.8,19.2,72,24],["升华公寓 35栋",-144.1,-135.3,19.2,72,23],["升华公寓 39栋",-179.6,-208.8,19.2,65,23],["升华公寓 38栋",-184.4,-169.4,19.2,41,23],["升华公寓 37栋",-130.2,-170.2,19.2,57,24],["升华公寓 44栋",254.8,119.5,19.2,51,27],["升华公寓 43栋",202,139.4,19.2,47,26],["升华公寓 4栋",81.2,391.3,23.6,42,31],["升华公寓 19栋",-44.6,207.2,23.6,42,31],["升华公寓 3栋",88.7,436,23.6,44,31],["南校区19栋",255.5,-255.5,22.4,60,21],["南校区25栋",252.4,-224.3,22.4,49,20],["南校区18栋",253.6,-284.1,22.3,63,25],["南校区27栋",254.8,-315.4,22.8,50,24],["南校区26栋",256.7,-194.1,22.6,51,20],["留学生公寓1栋",-258.3,-156.1,27.4,74,30],["留学生公寓2栋",-265.4,-198.6,27.6,73,30],["南校区6舍",261.5,76.8,22.1,64,29],["南校区5舍",259.8,36.2,22.1,76,29],["南校区2舍",195.6,56.4,22.1,44,22],["南校区1舍",193.3,24.1,22.1,43,22],["南校区1栋",99.9,-547.5,27,39,20],["南校区2栋",102,-523,26.3,39,18],["南校区4栋",153,-552.9,27.1,39,19],["南校区5栋",155.3,-528,26.4,39,18],["南校区28栋",104.2,-488.5,26.1,49,22],["南校区20栋",112.5,-427.5,21.2,50,17],["南校区6栋",159.2,-505.6,22.3,36,15],["南校区7栋",162.6,-473.4,21.8,36,15],["南校区21栋",167.6,-434.1,21.4,50,18],["云麓园社区公共服务中心",215.2,-435.5,14.7,37,25],["南校区10栋",208.8,-458.1,18.3,36,16],["南校区9栋",206.4,-476.9,21.9,37,16],["教工之家",238.6,-406.1,24.2,34,29],["南校区15栋",182.7,-406.3,17.1,57,16],["南校区11栋",121.2,-398.5,17.2,61,18],["南校区8舍",215.4,183.4,22.1,70,25],["南校区14栋",249.6,-341.4,16.4,33,15],["南校区13栋",246.5,-361.8,16.8,34,15],["南校区12栋",244.7,-381.4,17.1,34,15],["24栋",188.7,-376.5,23.7,55,23],["南校区8栋",164.9,-452.4,21.5,35,15],["南校区17栋",3.9,-240.1,22.6,30,19],["南校区16栋",37.1,-240.2,22.1,33,20],["南校区31栋",30.6,-206,22.3,53,18],["南校区30栋",-60.5,-173.5,22.1,33,19],["升华服务部",-100.1,100.3,6.8,14,15],["附房 · 396",87.3,-457.1,9.7,12,18],["附房 · 398",119.2,-462,7.7,9,9],["附房 · 399",107.4,-471.5,13.2,33,15],["南校区23栋",278.4,-352,23.4,31,21],["南校区22栋",274.7,-383.9,24.5,32,20],["南校区32栋",-30.4,-211.9,14.8,20,20],["附房 · 403",-4.7,-144.8,10.1,37,14],["附房 · 144",-31.4,-6.7,15,62,14],["附房 · 145",-37.8,-33.4,11.9,32,13],["附房 · 146",8,-49.8,12,47,14],["附房 · 948",-192.8,-188.9,12.3,14,13],["附房 · 953",185.3,119.6,12.3,14,24],["公共教学楼（在建）",76.1,33.1,23,144,112],["南校体育场",261,-72.9,18.6,98,177],["升华园",-143,46,12,125,109],["半月湖",169,-192,3,76,62],["荷风亭",143,-189,8,9,9],["楚怡路",89,-302,4,26,110]],tianxin:[["春华秋实",-72.9,-117,10,17,11],["西大门广场",-328.4,-91.7,24.2,68,70],["西大门",-385,-92,3.9,7,39],["华表",288,-362.2,14.1,19,19],["詹天佑铜像",357.3,-361.8,5.4,5,3],["办公楼",305.3,-424,18.5,84,17],["北侧附房",320,-448,10.2,25,30],["荷花村西侧住宅",25.2,-358.3,26.1,38,17],["1栋",153.3,-343.5,25.5,49,16],["2栋",98.7,-356.4,25.5,23,14],["建工楼",217.8,-325.8,18,43,21],["球场北侧附楼",77.8,-311.9,10.5,27,12],["六食堂",360.2,-270.2,14.3,68,46],["铁三舍",267.7,-228.6,26.1,78,21],["新四舍",184.6,-228.3,26.1,72,19],["铁一舍",271.6,-186.8,22.8,70,16],["铁二舍",186.2,-184.4,22.8,75,19],["铁十一舍",186.2,-147.4,19.5,43,14],["铁十舍",185.7,-111.9,19.5,44,18],["青年路生活服务楼",345.8,-219.9,18,41,18],["东侧商业街",330.7,-196.8,10.5,10,33],["电子楼",-182.8,-158.2,25.5,92,24],["新五舍 · 北翼",259.9,-144.4,26.1,55,22],["新五舍 · 南翼",260.7,-108,26.1,57,18],["生活服务 · 西北",132,-127.3,10.5,9,14],["生活服务 · 西南",130.4,-100.3,10.5,10,13],["生活服务 · 东南",142.6,-99,10.5,15,8],["第二综合楼",-207.7,-23.5,25.5,72,33],["梅岭路东侧建筑",242.6,-59.9,22.8,44,53],["新1舍",64.2,-9.8,26.1,92,22],["创业路餐饮服务",142.1,3.2,10.5,22,21],["职工医院 · 南楼",178.4,4.7,18,43,16],["职工医院配套",166.6,-18.9,10.5,8,23],["科研配楼 · 北",-149.6,8.4,18,30,21],["新舍附楼",94.7,9,22.8,17,18],["新型动力楼",10.2,23.8,14.3,26,20],["新2舍",70.8,29.2,26.1,79,23],["四食堂北楼",177.4,36.1,14.3,41,19],["科研配楼 · 南",-153.2,43.4,18,32,19],["高速列车研究中心南楼",-63.9,56.8,21.8,70,16],["四食堂",159.5,60.4,14.3,41,21],["新3舍",71.8,64.1,26.1,79,23],["攀登路东侧实验楼",10,69.3,18,27,34],["结构实验室",75.8,95.7,14.3,84,25],["结构实验室南配楼",73.2,124.9,10.5,30,18],["能源中心",2.8,186.1,10.5,28,15],["高铁片区 · 北侧实验楼",-58.3,196.9,18,41,20],["桩基检测培训基地",2,206.2,10.5,27,13],["积雪结冰风洞实验室",.3,228.5,10.5,24,20],["高铁3号楼",-61.7,228.5,18,67,24],["高铁7号楼",3.8,261.4,14.3,32,27],["高铁8号楼",35.3,380.2,14.3,72,40],["高铁9号楼",52,409.9,14.3,58,34],["高铁9号楼辅助建筑",72.5,416.1,6.8,28,19],["铁道学科发展大楼 · 南塔",53.6,-124.6,55.3,94,21],["铁道学科发展大楼 · 北塔",53.2,-170.1,60,94,21],["荷花村",36.6,-335.6,17.6,71,62],["创业路服务中心",143,-118,8.4,14,31],["职工医院北楼",179.6,-31.7,12.2,43,24],["梅岭路围合庭院",231.3,-2.5,17.8,43,45],["高速列车研究中心北楼",-64.4,21.9,24.5,63,26],["高铁2号楼",-63.2,268,19.7,67,42],["高铁1号楼",-48,329.4,18.4,36,50],["高铁6号楼",25.8,293.5,15.6,76,34],["高铁5号楼",28.6,337.8,16.2,80,34],["世纪楼",-73.8,-143.6,75.2,53,32],["第一综合楼",-187,-76,26.5,83,34],["图书馆",-74.7,-59,27.2,107,44],["攀登楼",34.2,-55.8,22.4,35,40],["交通楼",-185.3,-205.7,21.1,89,28],["礼堂",358.6,-325.7,14.9,57,43],["体育馆",86.7,-257.4,14.9,28,53],["复兴号车头展示",-237.8,-259.6,4.1,9,32],["建设 JS1953",87.5,-58.1,5.2,24,4],["东风4",151.1,-71.4,4.8,20,12],["韶山3",145.4,-36.2,5.7,16,17],["铁路园",99.2,-58.3,5.7,67,39],["田径场",-310,-270.9,18.4,94,175],["东田径场",-63.2,-272.4,17.9,92,170],["梧桐路",8,-93,4,116,14]],xinglin:[["湘雅图书馆",-63.8,-75.9,24.8,93,50],["体育馆",-147.8,170.1,21.6,43,72],["福庆楼 · 西翼",42.4,33.1,24.2,42,61],["福庆楼 · 东翼",214,31.8,24.2,41,59],["留学生公寓",-177.3,-58.9,24.6,96,26],["国际教育学院",-154.8,-23.5,21.2,48,17],["学生食堂与后勤院",-91.3,-152.5,14.4,49,49],["孝骞楼",128,-18.1,34.9,202,51],["福庆楼",127.7,24.7,23.5,145,51],["田径场",-56.4,123.6,18.7,96,178],["药学与生命科学大楼",53.4,130.1,30.1,75,86],["护理与公共卫生大楼",202.6,130,30.1,75,91],["南门",171.6,196.7,4.5,120,8],["湘雅四贤",-7.1,-104.8,5.2,31,7],["文化长廊",73.7,57.6,3.8,17,11],["杏林学生公寓（在建）",-184.6,183.4,52.9,24,64],["湘雅学生公寓4号楼",-207.4,-161.7,26.1,41,19],["湘雅学生公寓-5号楼",-210.4,-128.5,26.1,48,19],["校舍 · 11",58.2,-181.1,21.8,59,20],["医学形态楼",118.3,-195.3,21.8,39,17],["校舍 · 13",55.5,-152.8,21.8,50,23],["病理学楼",121.8,-159,21.8,46,20],["校舍 · 15",56.9,-119.2,18,49,16],["实验动物楼",119,-106.5,21.8,41,29],["校舍 · 17",70,-95.1,18,26,18],["北院服务用房",-20.7,-161.4,21.8,54,45],["湘雅学生公寓-1号楼",-92.9,-198.1,26.1,64,19],["湘雅学生宿舍2号楼",-150.2,-195.9,26.1,45,18],["湘雅学生宿舍3号楼",-201,-196.1,26.1,45,19],["校舍 · 30",-23.3,-205,18,63,12],["校舍 · 31",88,-116.5,8.4,8,14],["实验动物学部",166.4,-146,25.5,23,73],["校舍 · 37",4.6,-117,18,19,20],["西区宿舍",-211.6,-91.4,26.1,48,19],["饮食中心-十二食堂",-154.8,-92.5,18,50,31]],kaifu:[["湘雅校门",-53.5,200.7,9.9,39,6],["孝骞楼",71.3,71.6,12.9,45,30],["福庆礼堂",119.1,73.8,14,49,22],["湘雅学术楼",-12.7,188.1,54.5,40,29],["校舍 · 00",-44.1,-113.8,22.8,54,24],["校舍 · 01",-25.1,-174.5,25.6,49,19],["校舍 · 02",28.9,-208.3,22.7,72,29],["校舍 · 03",32.1,-181.8,22.8,55,23],["校舍 · 04",-197.4,168.8,26.1,53,21],["校舍 · 05",-249.4,164.2,22.8,38,21],["校舍 · 06",-126,44,22.4,71,13],["校舍 · 07",-186.6,43,22.2,43,12],["校舍 · 10",-243.2,118.7,26.1,39,17],["校舍 · 11",-191.3,123.1,26.1,58,18],["校舍 · 12",-187,95.4,22.8,49,16],["校舍 · 19",147.5,169.6,22.4,58,21],["校舍 · 22",162.9,96,25.5,48,30],["校舍 · 26",186,65,21.8,46,21],["校舍 · 18",173.8,205.6,18,16,34],["校舍 · 20",148.4,155.2,10.5,18,14],["院区楼群 · 01",-172,-2.7,26,53,16],["院区楼群 · 02",-225,-7.1,22.8,34,19],["院区楼群 · 03",-235,32,25.5,18,38],["院区楼群 · 04",-131,93.5,26.6,46,18],["院区楼群 · 05",-131,121.4,26.1,45,19],["院区楼群 · 06",-129,162.5,29.3,39,18],["院区楼群 · 07",-88,176.6,25.5,31,18],["院区楼群 · 08",-76,94.8,23,20,25],["院区楼群 · 09",-121,20.6,22.8,48,14],["院区楼群 · 10",-131,-27.7,23.3,44,19],["院区楼群 · 11",-74,-18,26.1,49,20],["院区楼群 · 12",-49,-59,22.8,37,25],["院区楼群 · 13",-39,-89,22.8,40,22],["院区楼群 · 14",-30,-146,22.8,41,20],["院区楼群 · 15",22,-146,22.2,41,22],["院区楼群 · 16",17,-91.9,19.5,38,19],["院区楼群 · 17",8,-52.9,25.5,36,20],["院区楼群 · 18",4,-24.9,21.8,43,17],["院区楼群 · 19",0,-3,17.7,47,18],["院区楼群 · 20",-2,42.3,21.8,40,18],["院区楼群 · 21",-6,66.6,21.8,42,18],["院区楼群 · 22",91,-141,22.8,42,30],["院区楼群 · 23",115,-112,26.1,79,47],["院区楼群 · 24",119,-81,26.1,74,41],["院区楼群 · 25",124,-42,21.8,65,25],["院区楼群 · 26",107,-12,21.8,50,22],["院区楼群 · 27",88,20,21.8,44,20],["院区楼群 · 28",152,26,21.8,42,22],["院区楼群 · 29",155,-2.9,21.8,21,19],["院区楼群 · 30",234,-35,25.5,67,28],["院区楼群 · 31",233,-67,21.8,40,31],["院区楼群 · 32",62,117.1,18,42,17],["院区楼群 · 33",102,129.6,21.8,29,17],["院区楼群 · 34",79,47.4,18,25,16],["院区楼群 · 35",-82,136,21.8,16,45],["临街医疗楼 · 近邻",73,304,33,110,39],["南院 · 东翼",129.5,358.3,40.5,39,109],["医院西侧 · 科研楼",-61,397,48,50,68],["临街红砖教学楼",58.2,193.7,19.2,67,26],["教学区南翼",53.8,159.5,22.9,80,23],["口腔医学教学楼",-24.4,152.8,19.2,46,18],["教学区横楼",11.3,95.4,22.9,96,24],["东南侧实验楼",129.2,209.2,22.9,61,21],["东侧科研楼",157.9,127.1,22.9,70,30],["湘雅红楼",30.4,391.5,26.9,106,45],["湘雅路",-56,220,4,116,19],["林荫道",-54,130,3,17,97]]};var Um={yuelu:{南校门:"粉色门楼横跨入口，抬头可见门楣和校名。沿中轴向北飞，山麓与观云池渐渐展开。",和平楼:"灰瓦屋面、三联拱窗和开阔前庭组成临街主立面。向西望去，可以找到与它相呼应的民主楼。",民主楼:"双翼围合起前庭，中央连续的拱窗把视线引向入口。试试从和平楼沿轴线飞过来。",升华楼:"两片弧形翼楼以空中连桥相接。沿升华大道掠过时，楼体弧线格外清晰。",升华大道:"沿路展开的是本部老建筑与林荫庭院。把镜头朝东，和平楼就在这条轴线上。",本部图书馆:"位于观云池以北，正面朝向开阔中轴。从池畔慢慢升高，可以看清屋顶与山坡之间的层次。",观云池:"水面向北衔接图书馆前的中轴广场。试着在晚霞中沿池边向南回望校门。",荷花池:"曲桥串起两座临水小亭。拉低视角时，可以在树林之间寻找桥面折转的路线。",第二办公楼:"入口的一排连拱托起红瓦屋面。转到正面，可以数一数五个相邻的拱口。",老体育馆:"弧面钢屋盖跨过比赛空间，向南是室外泳池。俯拍最容易辨认这组相邻的体育设施。",运动场:"跑道围合中央草坪，西侧校舍沿着坡地展开。切换至步行，可以进入场地周围探索。"},xiaoxiang:{东门:"双侧门厅与弧形柱列围出入口。沿道路向西，九孔桥和图书馆依次出现在视野里。",图书馆:"西侧台阶通往正门，雨棚上方是细密的竖向遮阳格栅。落地后可进入大厅和阅览区。风景模式下不妨绕到东面看幕墙。",图书馆北翼:"北翼贴着主楼展开，垂直遮阳构件与主楼呼应。沿西侧广场向南可以到达主入口。",中南讲堂:"位于图书馆南侧，柱廊、金色题字和转角挑台是辨认讲堂的线索。",九孔桥:"九跨桥拱连接两岸。贴着水面侧看，可以分辨桥腹、连续栏板和岸边的林荫路。","A 座":"综合教学楼最北面的一排。北入口的菱形格栅罩着玻璃雨篷，南侧经连廊通往 B 座。走进多媒体教室，坐下听课，再试一次随堂测验。","B 座":"南门高廊把东西两个院落连在一起，中庭上方是采光顶。去自习室找一盏亮着的桌灯，翻翻桌上的笔记。","C 座":"两翼间嵌着一座圆厅，棋盘状采光顶从空中就能认出。走进「四季来信」影像展，收集玉带河的四张明信片。","D 座":"弧形外廊和放射梁在湖边展开，像一把打开的折扇。到排练室听一段旋律，接对最后一小节，去情人坡听安可曲。",一食堂:"浅色石框围出临水幕墙，北侧入口藏在架空层下。傍晚从露台方向看暖光亮起，也可以落地买杯饮料。",情人坡:"D 座东侧的开阔草坡。落地后向西北走上草坡，靠近长椅按 E 坐下，等晚霞映上玉带河。",滨水步道:"红色慢行道旁是一段亲水木栈道。顺着水岸向北，能走到垂柳、拱桥和六角亭。",六角亭:"青石台基托着朱柱与攒尖屋顶，两座小拱桥串联起亭边小径。看夕阳时，试试把亭檐留在画面一角。",体育场:"环形看台包围足球场和跑道，西看台上方悬着月牙形大挑檐。俯瞰时可以看到屋面的放射状桁架。",综合体育馆:"连续折线屋脊覆盖室内场地。转到玻璃门廊一侧，可以看到主馆和副馆的错位关系。",游泳馆与羽毛球馆:"主馆旁较低的场馆组，沿斜向轴线展开。南侧踏步通往场馆外的开放空间。",副田径场:"主场以北的训练场地。跑道围着中央草地，边缘排列着球门和高杆灯。",数学与统计学院:"数理楼南院。西侧石墙上的竖排院名引向玻璃门厅，升高后能看到连廊和三角天井。建模工坊有一道路线题，替骑手算算哪条路最快。",物理学院:"数理楼北院与南侧数统院共用一条中脊。三层玻璃门厅旁排着细长的深窗，内院留出球场。进入光学实验室，试着把接收器对准反射光。",建筑与艺术学院:"沿东南岸向北飞，折线屋面和长廊围出院落。绕到西侧可见悬挑雨棚和异形窗，模型工作室就在这一站。"},lunan:{半月湖:"水岸向内弯成弧线，岸边有曲桥和绿瓦亭。把视角转向南，便是文法楼的北立面。",荷风亭:"重檐攒尖，亭下设月洞门。沿曲桥从水面一侧看，绿瓦顶和红栏杆会重叠在一起。",文法楼:"北侧主入口面向半月湖方向。贴着外廊飞过，再慢慢升高，就能看清第一教学楼的平面轮廓。",第二教学楼:"教学楼沿楚怡路东侧横向展开，北面就是南校礼堂。课间来这里自习，可以坐下读几页书。",马克思主义学院:"第三教学楼位于文法楼西侧，立面上成排的窗格形成有规律的节奏。",升华园:"楼栋之间留出步道、水景与生活空间。沿屋顶正上方的编号，可以找到每一栋学生公寓。",南校体育场:"田径跑道和足球场占据开阔空间。紧邻的围网内，可以分辨小球场与集中的运动设施。",楚怡路:"顺着路口向北看，第二教学楼和南校礼堂依次展开。这里连接教学片区与北侧出入口。","公共教学楼（在建）":"新教学组团的两翼之间预留连廊。模型保留施工期的结构层和外部防护。"},tianxin:{铁路园:"三段展线分别陈列蒸汽、内燃和电力机车。拉近后，轨枕与道床的变化也值得看看。","建设 JS1953":"在木枕展线上寻找大直径动轮、锅炉和煤水车。这是铁路园蒸汽机车一侧。",东风4:"内燃机车所在的混凝土轨枕展线。靠近车头可对比驾驶室与相邻蒸汽机车的轮廓。",韶山3:"电力机车停在无砟道床上。转到上方，观察车顶和身旁两条展线的不同。",世纪楼:"主塔高出左右两翼的阶梯教室。转到楼前广场，试试把“春华秋实”雕塑收入画面。",西大门:"花岗石校名墙与传达室守在校区西侧。入口正前方是广场地球仪和东西向的林荫道。",图书馆:"原馆、新馆与阅览连廊组成一组相连的建筑。向北看，世纪楼的高塔是清晰的方向标。",梧桐路:"平行于教学组团的树荫路。由这里向东，可以转到铁路园观赏机车展线。",攀登楼:"两端的八角形楼体在俯视下格外清楚。沿着侧翼飞一圈，再去看旁边的铁路园。"},xinglin:{南门:"伸缩门、校名墙和入口前庭组成校区南侧界面。顺着中轴，可以看到福庆楼的门廊。",福庆楼:"折线弧墙在两翼之间展开，中间是玻璃抱厦和桁架门廊。在正面减速，观察高低不同的塔翼。",孝骞楼:"转向北面能看到圆角玻璃楼梯。拉高视点，孝骞楼和福庆楼共同围出教学区的中庭。",文化长廊:"院训长廊位于福庆楼前庭一侧，沿着短廊可以转向田径场。",湘雅图书馆:"阅览空间上方有架空天幕与采光锥。从屋面俯瞰，再滑向侧面，可以对照天幕和主楼的高度。",湘雅四贤:"浮雕石墙与阶前铜像构成一处纪念空间。靠近地面，从正面观察人物与背景的层次。",田径场:"跑道两侧设有看台，体育馆在场地西南。高空适合俯拍两翼看台的布局。"},kaifu:{湘雅校门:"三开间石牌坊面朝湘雅路，校训石碑分列内侧。通过中门，便进入树荫道。",孝骞楼:"红砖墙、橘瓦屋脊与通长回廊围出入口前庭。向东看，福庆礼堂就在不远处。",福庆礼堂:"山花与长窗构成礼堂正面，屋面边角轻轻扬起。从孝骞楼方向望来，两者尺度接近。",湘雅红楼:"位于湘雅路另一侧，中央主楼与左右双翼对称展开。晚霞下，红色墙面的明暗变化尤为清楚。",湘雅路:"牌坊与南院之间的道路。飞向南侧可以找到湘雅红楼，朝北则是林荫道。",林荫道:"两侧树列和木条座椅一路相伴，沿路向南可以回到校门和校训石。",湘雅学术楼:"高出周边街区的学术楼靠近校门，弧形转角和连续带窗是它的识别点。"}};function Nm(n){return/宿舍|公寓|舍|住宅|\d栋|\d村|荷花村/.test(n.name)?"居住":/体育|场$|游泳/.test(n.name)&&!n.name.includes("广场")?"运动":/门$|池$|亭$|园$|大道|湖$|坡$|道$|路$|桥$|铜像|四贤|车头|春华秋实|长廊|JS1953|东风4|韶山3|华表/.test(n.name)?"景观":/医院|医疗|食堂|服务|后勤|商业|餐饮|MALL|院区/.test(n.name)?"生活":"校舍"}function km(n,t){if(n.note)return n.note;let e=c=>Math.hypot(c.x-n.x,c.z-n.z),i=t.filter(c=>c!==n&&c.note&&e(c)>12).sort((c,l)=>e(c)-e(l))[0],s=["东","东南","南","西南","西","西北","北","东北"][(Math.round(Math.atan2(i.z-n.z,i.x-n.x)*4/Math.PI)+8)%8],o=n.w>1.6*n.d?"东西向展开":n.d>1.6*n.w?"南北向延伸":"平面较为方整";return(/校舍 ·|附楼 ·|附房 ·|院区楼群 ·|新宿舍 ·/.test(n.name)?"编号仅用于在模型内区分楼栋。":/在建/.test(n.name)?"此处展示的是施工阶段的体量。":/升华公寓/.test(n.name)?"升华园学生生活区的一栋公寓。":/食堂/.test(n.name)?"校园里的餐饮去处。":"")+"从空中看，建筑"+o+"。朝"+s+"约 "+Math.round(e(i))+" 米是"+i.name+"。"}var Fm=`
#roam-ui .r-square.r-airbtn{width:auto;padding:0 12px;color:#bcffee}
#roam-ui .r-airbtn kbd{height:20px;min-width:20px;font-size:11px}
#roam-ui .sky-active.sky-clean~.r-toast{display:none!important}
#roam-ui .sky-active>.r-toolbar{z-index:4}
#roam-ui .sky-active>:not(.r-toolbar):not(.sky-layer){display:none!important}
#roam-ui .sky-active .r-airbtn{background:#8bf5db;color:#0e2b33;border-color:#82fadf}
#roam-ui .sky-active .r-airbtn kbd{color:#0e2b33;border-color:#102a3652}
#roam-ui .sky-active.sky-clean>:is(.r-toolbar,.sky-layer){display:none!important}
.sky-layer{position:absolute;inset:0;pointer-events:none;font-size:clamp(13px,.85vw,17px);--sk-glass:linear-gradient(120deg,#081d2cf2,#0e2a39e0);--sk-hair:#d8fff02e}
.sky-layer svg{width:1.35em;height:1.35em}
.sky-upper,.sky-lower{position:absolute;left:var(--edge);display:flex;align-items:center;gap:10px}
.sky-upper{top:var(--inset);z-index:3}
.sky-lower{bottom:var(--inset);max-width:calc(100vw - var(--edge)*2)}
.sky-layer :is(.sky-box,.sky-options),#roam-ui .sky-layer button.sky-box{display:flex;align-items:center;gap:10px;background:var(--sk-glass);padding:0 15px;height:clamp(39px,2.85vw,55px);border-radius:10px;border:1px solid var(--sk-hair);box-shadow:var(--small-shadow)}
.sky-name svg,.sky-box svg{color:var(--mint)}
.sky-name strong{font-size:1.11em;letter-spacing:.07em}
.sky-name span{border-left:1px solid var(--sk-hair);padding-left:11px;font-weight:400;color:#aeeedc;letter-spacing:.14em}
#roam-ui .sky-layer .sky-box:hover,#roam-ui .sky-layer button.sky-box[aria-pressed=true]{background:#103947;color:var(--mint);border-color:#95f2df87}
.sky-labels{position:absolute;inset:0;z-index:0;overflow:hidden}
#roam-ui .sky-labels button{position:absolute;top:0;left:0;background:#112936e6;box-shadow:0 1px 4px #081f3845;border:1px solid #d8eaf935;gap:6px;padding:5px 10px;font-size:1em;line-height:1.25;font-weight:550;letter-spacing:.02em;color:white;border-radius:6px;max-width:260px;will-change:transform}
#roam-ui .sky-labels button::before{content:"";position:absolute;background:linear-gradient(#fcfffd9e,#f8fffe);height:12px;width:1px;top:100%;left:50%}
#roam-ui .sky-labels button::after{content:"";position:absolute;background:white;box-shadow:0 0 0 1px #05131a50,0 1px 5px #07192880;width:5px;height:5px;border-radius:50%;top:calc(100% + 11px);left:calc(50% - 2px)}
#roam-ui .sky-labels button.sky-pin{border-color:#82efcf78;background:#0a303de8}
#roam-ui .sky-labels button.sky-pin i{width:6px;height:6px;border-radius:50%;background:var(--mint)}
#roam-ui .sky-labels button:is(:hover,:focus-visible,.sky-sel){background:#89f5da;color:#08232b;z-index:2;border-color:white}
#roam-ui .sky-labels button:is(:hover,:focus-visible,.sky-sel) i{background:#0e5d60}
#roam-ui .sky-labels button.sky-spot{height:10px;width:10px;border-radius:100%;background:#d3fff6;border:2px solid #1a4151;color:transparent;padding:0;overflow:hidden}
#roam-ui .sky-labels button.sky-spot:hover{color:#093344;width:auto;border-radius:5px;overflow:visible;height:auto;padding:4px 10px;z-index:3}
#roam-ui .sky-labels button.sky-spot:not(:hover) i{display:none}
.sky-layer .sky-box.sky-meter{height:36px;color:#cce4eb;font-size:.96em}
.sky-meter b{min-width:3ch;text-align:right;color:#fff;font:600 1.2em var(--mono)}
.sky-meter i{width:1px;background:var(--sk-hair);height:15px}
.sky-compass{color:var(--mint)}
.sky-options{pointer-events:auto}
.sky-layer .sky-hints{font-weight:500;text-shadow:0 1px 3px #00162d,0 0 9px #011025;letter-spacing:.04em;color:white;margin-left:6px}
.sky-layer .sky-hints strong{font-weight:700;color:#d7fff5}
.sky-layer .sky-panel{position:absolute;bottom:calc(var(--inset) + 59px);left:var(--edge);overflow:hidden;width:min(348px,calc(100vw - 2*var(--edge)));background:var(--sk-glass);border:1px solid var(--sk-hair);box-shadow:0 8px 30px #0018274a;border-radius:16px;pointer-events:auto;line-height:1.72;backdrop-filter:blur(15px)}
.sky-layer .sky-card{padding:18px 20px}
.sky-card small{display:flex;align-items:center;gap:8px;color:#a9eadc;font-size:.9em;letter-spacing:.1em}
.sky-card small::before{content:'';background:var(--mint);width:7px;height:7px;border-radius:100%}
.sky-card h2{font-size:1.59em;line-height:1.24;letter-spacing:.036em;padding:8px 0}
.sky-card p{font-size:1.01em;color:#deedf0;text-wrap:pretty}
#roam-ui .sky-layer .sky-enter{display:flex;width:100%;justify-content:flex-start;text-align:left;margin-top:12px;padding:8px 12px;border:1px solid #a1f5e456;border-radius:8px;color:var(--mint);background:#9af6e419;font-size:.98em}
#roam-ui .sky-layer .sky-enter::after{content:"›";margin-left:auto;font-size:1.4em;line-height:1}
#roam-ui .sky-layer .sky-enter:hover{background:#b2ffee39;border-color:var(--mint)}
#roam-ui .sky-layer .sky-filter{position:absolute;top:14px;right:50px;font-size:.85em;border:1px solid #affee443;color:#bdffef;padding:3px 10px;border-radius:7px}
#roam-ui .sky-layer .sky-filter:hover,#roam-ui .sky-layer .sky-filter[aria-pressed=true]{color:#092633;background:var(--mint)}
.sky-card footer{display:flex;align-items:center;gap:8px;margin-top:15px}
#roam-ui .sky-layer .sky-action{border-radius:8px;height:36px;font-weight:550;padding:0 13px;background:var(--mint);color:#092633;flex:1}
#roam-ui .sky-layer .sky-action:hover{background:#c2fff1}
#roam-ui .sky-layer .sky-secondary{background:#ddfff21a;color:white}
#roam-ui .sky-layer .sky-secondary:hover,#roam-ui .sky-layer .sky-secondary[aria-pressed=true]{background:#ddfff235;color:var(--mint)}
#roam-ui .sky-layer .sky-x{position:absolute;right:11px;top:10px;width:32px;height:32px;border-radius:8px;color:#c0d3d8}
#roam-ui .sky-layer .sky-x:hover{background:#ffffff22;color:white}
.sky-layer .sky-panel.sky-list{width:min(307px,calc(100vw - 2*var(--edge)));top:calc(var(--inset) + clamp(49px,3.7vw,71px));max-height:600px;display:flex;flex-direction:column;border-radius:12px;z-index:3}
.sky-list h2{padding:15px 18px 11px;font-size:1.11em}
.sky-list label{background:#ccfff211;margin:0 14px 10px;padding:6px 10px;border-radius:8px;display:flex;gap:8px;color:var(--mint);align-items:center;border:1px solid #ffffff25}
#roam-ui .sky-list input{min-width:0;width:100%;color:white;cursor:text}
#roam-ui .sky-list input:focus{outline:none}
#roam-ui .sky-list label:focus-within{border-color:var(--mint)}
#roam-ui .sky-list input::placeholder{color:#abc2cc}
.sky-list section{overflow:auto;padding:0 8px 10px;scrollbar-gutter:stable}
#roam-ui .sky-list section button{width:100%;padding:8px 11px;display:flex;text-align:left;white-space:normal;justify-content:space-between;border-radius:6px;line-height:1.4}
#roam-ui .sky-list section button small{color:#98c6ca;white-space:nowrap}
#roam-ui .sky-list section button:hover,#roam-ui .sky-list section button:focus-visible{background:#90ffd723;color:var(--mint)}
#roam-ui .sky-list section p{padding:5px 12px 14px;color:#cce6e8}
@media(max-width:1470px){#roam-ui .r-airbtn kbd,.sky-layer .sky-hints em{display:none}}
@media(max-width:1280px){#roam-ui .r-square.r-airbtn{padding:0 10px}#roam-ui .r-airbtn span{display:none}}
@media(max-width:1100px){.sky-layer .sky-hints{font-size:12px}.sky-layer .sky-box.sky-meter{display:none}}
@media(max-width:960px){.sky-name span{display:none}.sky-layer .sky-hints{display:none}#roam-ui .r-airbtn span{display:none}}
@media(max-width:800px){#roam-ui .r-square.r-airbtn{padding:0 8px}.sky-upper{top:calc(var(--inset) + 41px)}.sky-layer .sky-panel.sky-list{top:calc(var(--inset) + 85px)}}
@media(max-width:620px){.sky-layer .sky-box,#roam-ui .sky-layer button.sky-box{height:33px;padding:0 9px;gap:6px;font-size:12px}.sky-layer .sky-panel{bottom:calc(var(--inset) + 44px)}.sky-layer .sky-card{padding:13px}.sky-layer .sky-card p{font-size:12px}.sky-layer .sky-card h2{font-size:18px}}
@media(max-height:520px){.sky-layer .sky-panel{max-height:53vh;overflow:auto}.sky-layer .sky-card{padding:11px 13px}.sky-card footer{margin-top:8px}.sky-card h2{font-size:1.28em}}
`;var l_={air:"M22 2 13 22 10 14 2 11Z M10 14 22 2",shoe:"M8 4v5l-3 7m3-7 5 4 2 8M8 9l5-1 3 3h4M8 9 5 10l-2 3 M11 3a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0",home:"M3 9 12 4 21 9 12 14Z M3 13 12 18 21 13 M3 17 12 22 21 17",list:"M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11",search:"M20 20l-5-5 M3 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0",pin:"M4 10a8 8 0 1 1 16 0c0 5-8 12-8 12s-8-7-8-12 M9 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0",north:"M12 2 20 21 12 17 4 21Z M12 2V17",close:"M6 6l12 12 M6 18 18 6",orbit:"M6 6 7 10 3 11 M4 10a9 5 0 1 1 0 5 M11 12h2",door:"M10 3h10v18H10 M3 12h12 M10 7l5 5-5 5",height:"M8 6 12 2 16 6 M12 2V17M4 21H20"},$i=n=>'<svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+l_[n]+'"/></svg>',{sin:Li,cos:_i,hypot:Po,atan2:Ul,max:wn,min:Di,abs:ai,round:lr}=Math,li=an.clamp,Bm=n=>Ul(Li(n),_i(n)),Aa=n=>n.replace(/[\s·（）]/g,"").toLowerCase(),c_={图书馆:-1.64,东门:1.33,九孔桥:.32,一食堂:-.3,孝骞楼:0,文法楼:Math.PI,南校门:.12,物理学院:-1.04,数学与统计学院:-1.25,建筑与艺术学院:-1.16,中南讲堂:-1.13,情人坡:-1.01,六角亭:-.85,"D 座":.23,荷风亭:.52,体育场:1.25,和平楼:-.22,民主楼:.15,世纪楼:.26,湘雅校门:.18,湘雅红楼:Math.PI+.25},Om={数学与统计学院:"数统院 数学学院",物理学院:"物理与电子学院 物院",建筑与艺术学院:"建艺院 建筑学院","A 座":"教学楼A座","B 座":"教学楼B座","C 座":"教学楼C座","D 座":"教学楼D座"},zm={yuelu:[-45,32,670],xiaoxiang:[-30,-271,843],lunan:[20,-21,500],kaifu:[-5,95,348],tianxin:[0,0,476],xinglin:[0,0,262]},od=new WeakMap;function u_(n){if(od.has(n))return od.get(n);let[t,e,i,r]=n.H.bounds,s=10,o=t-215,a=i-215,c=Math.ceil((e-o+215)/s),l=Math.ceil((r-a+215)/s),h=new Float32Array(c*l);for(let{tier:p,mesh:f}of n.tiles){if(p!==0)continue;let g=f.geometry.attributes.position.array;for(let y=0;y<g.length;y+=3){let d=g[y+1];if(d<7)continue;let m=lr((g[y]-o)/s),S=lr((g[y+2]-a)/s);if(m<0||S<0||m>=c||S>=l)continue;let w=m+S*c;h[w]<d&&(h[w]=d)}}function u(p,f){let g=(p-o)/s,y=(f-a)/s,d=wn(0,lr(g)-5),m=Di(c-1,lr(g)+5),S=wn(0,lr(y)-5),w=Di(l-1,lr(y)+5),x=0;for(let b=S;b<=w;b++)for(let _=d;_<=m;_++){let R=h[b*c+_];R+9>x&&(x=wn(x,R+9-.62*s*Math.sqrt((_-g)**2+(b-y)**2)))}return x}return od.set(n,u),u}function Vm({s:n,camera:t,scene:e,canvas:i,keys:r,zone:s,command:o,land:a}){let c=document.querySelector(".r-hud"),l=c.querySelector(".r-toolbar"),h=document.createElement("style");h.textContent=Fm,document.head.append(h);let u=document.createElement("button");u.type="button",u.className="r-square r-airbtn",u.dataset.cmd="sky",l.insertBefore(u,l.querySelector(".r-mapbtn")),u.addEventListener("click",st=>{st.stopPropagation(),o("sky"),u.blur()});let p=document.createElement("div");p.hidden=!0,p.className="sky-layer",p.innerHTML=`
 <div class="sky-labels"></div>
 <div class="sky-upper">
  <button class="sky-box sky-name" data-sky="list" title="浏览或搜索本校区所有建筑">${$i("list")}<strong></strong><span>空中沙盒</span></button>
  <div class="sky-box sky-meter">${$i("height")}<b></b> m<i></i><div class="sky-compass">${$i("north")}</div>N</div>
 </div>
 <div class="sky-lower">
  <button class="sky-box" data-sky="home" title="全校区俯瞰">${$i("home")}全景</button>
  <button class="sky-box" data-sky="pins" aria-pressed="true" title="显示或隐藏楼名 (B)">${$i("pin")}楼名</button>
  <button class="sky-box" data-sky="search" title="所有建筑与景观">${$i("search")}找楼</button>
  <div class="sky-hints">拖拽转向　滚轮推拉　<strong>WASD</strong> 飞行　<strong>Q / E</strong> 降升　<strong>L</strong> 步行<em style="font-style:normal">　<strong>C</strong> 纯净画面</em></div>
 </div>
 <article class="sky-panel sky-card" hidden>
  <button class="sky-x" data-sky="close" title="关闭介绍">${$i("close")}</button>
  <small></small><h2></h2><p></p>
  <button class="sky-enter" data-sky="room" hidden>${$i("door")}<span></span></button>
  <footer>
   <button class="sky-action sky-secondary" data-sky="orbit" aria-pressed="false">${$i("orbit")}<span>环绕</span></button>
   <button class="sky-action" data-sky="walk">${$i("shoe")}在此步行</button>
  </footer>
 </article>
 <aside class="sky-panel sky-list" hidden>
  <button class="sky-x" data-sky="dismiss" title="收起目录">${$i("close")}</button>
  <h2></h2>
  <button class="sky-filter" data-sky="filter" aria-pressed="false">可进入</button>
  <label>${$i("search")}<input placeholder="输入楼名或类别" aria-label="搜索建筑" maxlength="40" autocomplete="off" spellcheck="false"></label>
  <section></section>
 </aside>`,c.append(p);let f=st=>p.querySelector(st),g=f(".sky-card"),y=f(".sky-list"),d=f("input"),m=f(".sky-labels"),S=f(".sky-meter b"),w=f(".sky-compass"),x=f('[data-sky="pins"]'),b=f('[data-sky="orbit"]'),_=f(".sky-enter"),R=f(".sky-filter"),I=new X,M=new X,v=new ts,E=e.children.find(st=>st.isMesh&&st.geometry?.type==="SphereGeometry"&&st.material.isShaderMaterial&&st.renderOrder===8),B=null;function G(){if(!B){let st=new Mn(11e3,11e3).rotateX(-Math.PI/2),O=new Uint8Array(st.attributes.position.count*4);for(let bt=0;bt<O.length;bt+=4)O.set([91,113,71,1],bt);st.setAttribute("tint",new on(O,4,!0)),B=new ve(st,s().tiles[0].mesh.material),B.position.y=-28,B.renderOrder=1,e.add(B)}B.visible=!0}let z=[],$=null,T=!0,N=null,U=null,tt=null,rt=null,Ct=0,ft=0,j=0,at=0,J=!1,ht=0,lt=0,H=0,dt=0,k=0,Kt="",Nt=null,q=!0;function wt(st){let O=st?"步行":"沙盒";u.innerHTML=$i(st?"shoe":"air")+"<span>"+O+"</span><kbd>L</kbd>",u.title=(st?"落地步行":"空中沙盒")+" (L)",u.setAttribute("aria-label",u.title),u.setAttribute("aria-pressed",String(st))}wt(!1);function yt(){m.replaceChildren();let st=n.campuses.find(O=>O.id===n.id).places;z=Dm[n.id].map(([O,bt,Et,Ot,Lt,gt],Qt)=>{let Vt=Um[n.id][O],ue=st.find(Ye=>Aa(O)===Aa(Ye.name)||Om[O]?.split(" ").some(ln=>Aa(ln)===Aa(Ye.name))),ge=s().near(bt,Et,.44,28)?.[2]||0,Le=new ri(new X(bt-Lt*.45,Di(ge,Ot-1),Et-gt*.45),new X(bt+Lt*.45,Ot,Et+gt*.45)),Qe=ue?0:Vt?1:/^校舍 ·|^院区楼群|^院落附楼|附房|新宿舍|升华公寓|村|\d栋/.test(O)?3:2,gn=document.createElement("button");gn.dataset.site=Qt,gn.type="button",gn.title="飞向"+O,gn.hidden=!0,gn.setAttribute("aria-label",O);let we=O.length>13?O.slice(0,12)+"…":O;gn.innerHTML=(Qe<2?"<i></i>":"")+we,m.append(gn);let Je={id:Qt,name:O,x:bt,z:Et,top:Ot,w:Lt,d:gt,hub:ue,room:hs[ue?.type],base:ge,rank:Qe,note:Vt,box:Le,btn:gn,wide:[...we].reduce((Ye,ln)=>Ye+(ln.charCodeAt(0)>255?1:.58),0)};return Je.category=Nm(Je),Je}),z.sort((O,bt)=>O.rank-bt.rank||O.name.localeCompare(bt.name,"zh-CN",{numeric:!0})),z.forEach((O,bt)=>{O.id=bt,O.btn.dataset.site=bt}),f(".sky-name strong").textContent=n.campus,f(".sky-list h2").textContent="建筑与景观 · "+z.length,R.textContent="可进入 "+z.filter(O=>O.room).length,R.setAttribute("aria-pressed","false")}function Tt(st){y.hidden=!st,st?(d.value="",ot(),d.focus({preventScroll:!0}),r.clear(),g.hidden=!0):(d.blur(),g.hidden=!$),q=!0}function ot(){let st=Aa(d.value),O=f(".sky-list section"),bt=R.getAttribute("aria-pressed")==="true";O.innerHTML=z.filter(Et=>(!bt||Et.room)&&Aa(Et.name+" "+Et.category+" "+(Om[Et.name]||"")+" "+(Et.room||"")).includes(st)).map(Et=>'<button data-site="'+Et.id+'">'+Et.name+"<small>"+(Et.room||Et.category)+"</small></button>").join("")||"<p>没有匹配地点。试试更短的楼名，或关闭「可进入」筛选。</p>",O.scrollTop=0}function At(){U=null,b.setAttribute("aria-pressed","false"),b.querySelector("span").textContent="环绕"}function pt(){$=null,g.hidden=!0,At(),q=!0}function Jt(st){$=st,Tt(!1),At(),f(".sky-card small").textContent=n.campus+"　/　"+st.category,f(".sky-card h2").textContent=st.name,f(".sky-card p").textContent=km(st,z),_.hidden=!st.room,_.querySelector("span").textContent=st.room?"进入"+st.room:"",g.hidden=!1,matchMedia("(prefers-reduced-motion:reduce)").matches||g.animate([{opacity:0,transform:"translateY(7px)"},{opacity:1,transform:"none"}],{duration:215,easing:"ease-out"});let O=(n.id!=="xiaoxiang"&&st.name==="图书馆"?Math.PI+.28:n.id==="xinglin"&&st.name==="孝骞楼"?Math.PI:c_[st.name])??.38;Me(le(st,O))}function le(st,O,bt,Et){let Ot=wn(0,st.top-st.base),Lt=ai(_i(O))*st.w+ai(Li(O))*st.d,gt=ai(Li(O))*st.w+ai(_i(O))*st.d,Qt=bt||li(wn(Lt/wn(1,t.aspect*1.12)+gt*.43,Ot*1.35)*1.46,36,228),Vt=st.x+Li(O)*Qt,ue=st.z+_i(O)*Qt,ge=wn(Et||st.top+.33*Qt,Y(Vt,ue));return{x:Vt,y:ge,z:ue,yaw:O,pitch:-Ul(ge-st.base-.45*Ot,Qt)}}function Me(st){let{x:O,y:bt,z:Et,yaw:Ot,pitch:Lt}=n,gt=Po(st.x-O,st.y-bt,st.z-Et);Ct=ft=j=at=0,N={x:O,y:bt,z:Et,yaw:Ot,pitch:Lt,goal:st,age:0,duration:matchMedia("(prefers-reduced-motion:reduce)").matches?.001:li(.69+gt/690,.81,2.06)}}function V(){Tt(!1),pt();let st=z.map(gt=>gt.x),O=z.map(gt=>gt.z),bt=(Di(...st)+wn(...st))*.5,Et=(Di(...O)+wn(...O))*.5,Ot=wn((wn(...st)-Di(...st))/(.91*t.aspect),(wn(...O)-Di(...O))/.74),Lt=Di(2280,Ot+54);Me({x:bt,y:Lt,z:Et+.006*Lt,yaw:0,pitch:-1.546})}function L(){T=!T,m.hidden=!T,x.setAttribute("aria-pressed",String(T)),q=!0}function et(){J=!J,c.classList.toggle("sky-clean",J),q=!0}function Rt(){if(n.sky||!s())return;rt={x:n.x,y:n.y,z:n.z,yaw:n.yaw,pitch:n.pitch,place:n.place,nearest:n.nearest,nav:n.nav,flashlight:n.flashlight,near:t.near,far:t.far,fov:t.fov},t.near=.62,t.far=4480,t.fov=56,E?.scale.setScalar(3.46),G();let st=c.parentElement.querySelector(".r-toast");st&&(st.hidden=!0),Object.assign(n,{sky:!0,nav:null,focus:null,flashlight:!1,prompt:"",target:null}),p.hidden=!1,c.classList.add("sky-active"),wt(!0),T=!0,m.hidden=!1,x.setAttribute("aria-pressed","true"),yt();let[O,bt]=zm[n.id],Et=Ul(n.x-O,n.z-bt),Ot=-1.04,Lt=Di(254,zm[n.id][2]*.49),gt=n.x+Li(Et)*Lt*.35,Qt=n.z+_i(Et)*Lt*.35;n.y=wn(n.y+11,Y(n.x,n.z)),Me({x:gt,z:Qt,y:n.y+Lt,yaw:Et,pitch:Ot}),i.focus({preventScroll:!0})}function Pt(){if(!n.sky)return;J&&et(),pt(),Tt(!1),wt(!1),c.classList.remove("sky-active"),p.hidden=!0,m.replaceChildren(),f(".sky-list section").replaceChildren(),z=[],tt=N=null,Ct=ft=j=at=0,r.clear();let{near:st,far:O,fov:bt,...Et}=rt;Object.assign(t,{near:st,far:O,fov:bt}),t.updateProjectionMatrix(),E?.scale.setScalar(1),B&&(B.visible=!1),Object.assign(n,Et,{sky:!1}),s()?.park&&(s().park.group.userData.sky=0),i.style.cursor=""}function Y(st,O){let bt=wn(15,s().ground(st,O)+10,u_(s())(st,O));for(let Et of z){let Ot=ai(Et.x-st)-Et.w*.52,Lt=ai(Et.z-O)-Et.d*.52;Ot>80||Lt>80||(bt=wn(bt,Et.top+7-wn(0,Ot,Lt)*.75))}return bt}function Yt(st,O){let bt=s().ground,Et=bt(st,O);if(Et<-200)return!1;for(let Ot of[.224,.55,1.1])for(let[Lt,gt]of[[Ot,0],[-Ot,0],[0,Ot],[0,-Ot],[Ot,Ot],[-Ot,-Ot],[Ot,-Ot],[-Ot,Ot]])if(ai(bt(st+Lt,O+gt)-Et)>.44)return!1;return!0}function Ut(st=$){let O=s().ground;if(st?.hub){let{x:we,z:Je,pitch:Ye,yaw:ln}=st.hub;if(Yt(we,Je))return{x:we,y:O(we,Je),z:Je,pitch:Ye,yaw:ln}}let[bt,Et,Ot,Lt]=s().H.bounds,gt=st?0:li((n.y-2)/Math.tan(-n.pitch),0,155),Qt=li(st?.x??n.x-Li(n.yaw)*gt,bt+2,Et-2),Vt=li(st?.z??n.z-_i(n.yaw)*gt,Ot+2,Lt-2);for(let we=0;we<3900;we++){let Je=n.yaw+we*2.399963,Ye=we===0?0:we<40?5+we*.6:Math.sqrt(we-40)*2.15,ln=Qt+Ye*Li(Je),_n=Vt+Ye*_i(Je);if(!(st&&ai(ln-st.x)<st.w*.46&&ai(_n-st.z)<st.d*.46)&&Yt(ln,_n))return{x:ln,y:O(ln,_n),z:_n,yaw:st?Ul(ln-st.x,_n-st.z):n.yaw,pitch:st?.11:0}}let ue=[...n.campuses.find(we=>we.id===n.id).places].sort((we,Je)=>Po(we.x-Qt,we.z-Vt)-Po(Je.x-Qt,Je.z-Vt)).find(we=>Yt(we.x,we.z)),{x:ge,z:Le,yaw:Qe,pitch:gn}=ue||rt;return{x:ge,y:O(ge,Le),z:Le,yaw:Qe,pitch:gn}}function $t(){if(!n.sky)return;let st=Ut(),O=$?.name;Pt(),Object.assign(n,st,{nav:null,place:O||n.place,nearest:null,drive:st.yaw}),a(),i.focus({preventScroll:!0})}let Ht=(...st)=>st.some(O=>r.has(O));function kt(st){if(!n.sky)return;let[O,bt,Et,Ot]=s().H.bounds;if(st){let Lt=+Ht("KeyW","ArrowUp")-Ht("KeyS","ArrowDown"),gt=+Ht("KeyD","ArrowRight")-Ht("KeyA","ArrowLeft"),Qt=+Ht("KeyE","Space")-Ht("KeyQ","ControlLeft","ControlRight");if((Lt||gt||Qt||ai(Ct)>.02)&&(N=null,pt()),N){let Vt=N,ue=Vt.goal,ge=Di(1,(Vt.age+=st)/Vt.duration),Le=ge*ge*(3-2*ge);for(let Qe of["x","z","y","pitch"])n[Qe]=Vt[Qe]+(ue[Qe]-Vt[Qe])*Le;n.yaw=Vt.yaw+Bm(ue.yaw-Vt.yaw)*Le,n.y+=Di(92,.12*Po(ue.x-Vt.x,ue.z-Vt.z))*Li(Math.PI*Le),ge===1&&(N=null)}else if(U&&$)U.yaw+=st*.27,Object.assign(n,le($,U.yaw,U.r,U.y));else{let Vt=li(.42*n.y,18,139)*(Ht("ShiftLeft","ShiftRight")?2.45:1),ue=Vt/wn(1,Po(Lt,gt)),ge=1-Math.exp(-10*st),Le=Ct*ge;ft+=((gt*_i(n.yaw)-Lt*Li(n.yaw))*ue-ft)*ge,at+=((-gt*Li(n.yaw)-Lt*_i(n.yaw))*ue-at)*ge,j+=(Qt*Vt*.81-j)*ge,n.x+=ft*st-Li(n.yaw)*_i(n.pitch)*Le,n.y+=j*st+Li(n.pitch)*Le,n.z+=at*st-_i(n.yaw)*_i(n.pitch)*Le,Ct-=Le,n.yaw=Bm(n.yaw)}n.x=li(n.x,O-180,bt+180),n.z=li(n.z,Et-180,Ot+180),n.y=li(n.y,Y(n.x,n.z),2280),n.pitch=li(n.pitch,-1.549,-.045)}t.position.set(n.x,n.y,n.z),t.rotation.set(n.pitch,n.yaw,0,"YXZ"),t.updateProjectionMatrix(),t.updateMatrixWorld(),s().park.group.userData.sky=li(lr(n.y/25)*25,24,168),!n.panel&&!J&&jt()}function jt(){let st=innerWidth,O=innerHeight,bt=st+"-"+O;if(!q&&$===Nt&&bt===Kt&&ai(ht-n.x)+ai(lt-n.z)+ai(k-n.y)<.012&&ai(H-n.pitch)+ai(dt-n.yaw)<7e-5||(ht=n.x,lt=n.z,k=n.y,H=n.pitch,dt=n.yaw,Kt=bt,Nt=$,q=!1,S.textContent=lr(n.y),w.style.transform="rotate("+n.yaw+"rad)",!T))return;let Et=[],Ot=[],Lt=li(st*.0085,13,17),gt=li(st*.032,22,84),Qt=li(O*.045,18,68);g.hidden||Ot.push([gt-12,gt+364,O-Qt-385,O]),y.hidden||Ot.push([0,gt+325,0,O]);for(let Vt of z){let{x:ue,z:ge,top:Le}=Vt,Qe=I.set(ue,Le+1.8,ge).project(t),gn=lr((Qe.x+1)*st*.5),we=lr((1-Qe.y)*O*.5),Je=Po(ue-n.x,ge-n.z);if(!(Qe.z>0&&Qe.z<1&&gn>14&&gn<st-14&&we>(st<801?129:Qt+84)&&we<O-Qt-56&&Je<wn(410,n.y*2.24)&&(!$||$===Vt||Je<wn(275,n.y*2.15)))){Vt.btn.hidden=!0;continue}Vt.u=gn,Vt.v=we,Vt.dist=Je,Vt.score=(Vt===$?-1:Vt.rank)*1400+Je,Et.push(Vt)}Et.sort((Vt,ue)=>Vt.score-ue.score);for(let Vt of Et){let ue=Vt.u,ge=Vt.v,Le=Di(260,Lt*Vt.wide+26+(Vt.rank<2?12:0)),Qe=Le*.5,gn=ue-Qe,we=ue+Qe,Je=ge+2,Ye=ge-Lt*1.25-32,ln=gn<5||we>st-5||Ot.some(en=>gn<en[1]&&we>en[0]&&Ye<en[3]&&Je>en[2]);if(ln&&Ot.some(en=>ue>en[0]-4&&ue<en[1]+4&&ge>en[2]-5&&ge<en[3]+5)){Vt.btn.hidden=!0;continue}ln||Ot.push([gn-6,we+6,Ye-4,Je+3]);let _n=(Vt===$?"sky-sel ":"")+(Vt.rank<2?"sky-pin ":"")+(ln?"sky-spot":""),dr="translate3d("+ue+"px,"+(ge-(ln?0:13))+"px,0) translate(-50%,"+(ln?"-50%":"-100%")+")";Vt.btn.className!==_n&&(Vt.btn.className=_n),Vt.last!==dr&&(Vt.btn.style.transform=dr,Vt.last=dr),Vt.btn.hidden=!1}}function fe(st){let O=s(),bt=n.y;e.fog&&(e.fog.density=Di(.00278,e.fog.density*.75)/(1+bt*.0054));let Et=[.73,1,1.16][st],Ot=wn(440,Di(1830,(362+bt*1.74)*Et)),Lt=Di(.48*Ot,wn(0,(bt-14)*_i(n.pitch))),gt=n.x-Li(n.yaw)*Lt,Qt=n.z-_i(n.yaw)*Lt;for(let Vt of O.tiles){let ue=[Ot,bt<360?wn(131,Ot*.46):0,bt<126?80:-1,bt<131?87:-1,Ot][Vt.tier];Vt.mesh.visible=ue>0&&(Vt.x-gt)**2+(Vt.z-Qt)**2<(ue+Vt.radius)**2}for(let Vt of e.children)if(Vt.isDirectionalLight&&Vt.castShadow){let ue=Vt.target.position;Vt.position.sub(ue),$?ue.set($.x,$.base,$.z):ue.set(lr(gt),wn(0,O.ground(gt,Qt)),lr(Qt)),Vt.position.add(ue)}}let ie=()=>!!n.sky&&!n.panel;function zt(){tt=null,n.sky&&(i.style.cursor="grab")}return i.addEventListener("pointerdown",st=>{if(ie()){if(i.focus({preventScroll:!0}),!y.hidden){Tt(!1);return}tt={x:st.clientX,y:st.clientY,button:st.button,dragged:!1},i.setPointerCapture?.(st.pointerId),i.style.cursor="grabbing"}}),i.addEventListener("pointermove",st=>{if(!ie()||!tt)return;let O=st.clientX-tt.x,bt=st.clientY-tt.y;if(!(!tt.dragged&&ai(O)+ai(bt)<3))if(tt.dragged=!0,tt.x=st.clientX,tt.y=st.clientY,N=null,At(),tt.button===0)n.yaw-=O*.004,n.pitch=li(n.pitch-bt*.0037,-1.549,-.045);else{pt();let Et=wn(10,n.y)/innerHeight;n.x-=Et*(O*_i(n.yaw)+bt*Li(n.yaw)),n.z-=Et*(bt*_i(n.yaw)-O*Li(n.yaw))}}),i.addEventListener("pointerup",st=>{if(ie()&&tt&&!tt.dragged&&tt.button===0&&!J){v.setFromCamera({x:st.clientX/innerWidth*2-1,y:1-2*st.clientY/innerHeight},t);let O=null,bt=1/0;for(let Et of z){if(!v.ray.intersectBox(Et.box,M))continue;let Ot=M.distanceTo(t.position);Ot<bt&&(bt=Ot,O=Et)}O?Jt(O):pt()}zt()}),addEventListener("blur",zt),i.addEventListener("pointercancel",zt),i.addEventListener("wheel",st=>{ie()&&(st.preventDefault(),N=null,At(),Ct=li(Ct-li(st.deltaY*(st.deltaMode?14:1),-196,196)*n.y*.00155,-585,585))},{passive:!1}),d.addEventListener("input",ot),addEventListener("keydown",st=>{if(ie()){if(st.target===d){if(st.stopImmediatePropagation(),st.isComposing)return;st.code==="Escape"&&(st.preventDefault(),Tt(!1)),st.code==="Enter"&&(st.preventDefault(),f(".sky-list section button")?.click());return}st.repeat||(st.code==="Escape"&&(J||$||!y.hidden)&&(st.stopImmediatePropagation(),J?et():y.hidden?(N=null,pt()):Tt(!1)),st.code==="KeyB"&&L(),st.code==="KeyC"&&et(),st.code==="Home"&&V())}},!0),p.addEventListener("click",st=>{st.stopPropagation();let O=st.target.closest("button");if(!(!O||!ie())){if(O.blur(),O.dataset.site!==void 0){Jt(z[+O.dataset.site]);return}switch(O.dataset.sky){case"search":case"list":Tt(y.hidden);break;case"filter":R.setAttribute("aria-pressed",String(R.getAttribute("aria-pressed")!=="true")),ot();break;case"dismiss":Tt(!1);break;case"close":N=null,pt();break;case"home":V();break;case"pins":L();break;case"walk":$t();break;case"room":$?.room&&($t(),o("interact"));break;case"orbit":if(U)At();else if($){let{x:bt,z:Et,y:Ot}=N?.goal||n,Lt=bt-$.x,gt=Et-$.z;U={yaw:Ul(Lt,gt),r:Po(Lt,gt),y:Ot},b.setAttribute("aria-pressed","true"),b.querySelector("span").textContent="暂停"}break}}}),{start:Rt,cancel:Pt,land:$t,update:kt,prepare:fe,overview:V,landing:Ut,choose:Jt,get sites(){return z},get selected(){return $}}}var ad=Math.PI,ld=ad/2,Ea=7993045,cr=1388096,Lo=14870758,sh={x:-68,z:8.3,ground:.046,step:2.06,depth:5.2},Nl=new cn;function Ar(n,t,e,i,r=!0){let s=new br(t,e,i);return s.castShadow=r,s.receiveShadow=r,s.frustumCulled=!1,s.instanceMatrix.setUsage(ha),s.count=0,n.add(s),s}function Qn(n,t,e,i,r=0,s=1,o=1,a=1,c,l=0){Nl.position.set(t,e,i),Nl.rotation.set(l,r,0,"YXZ"),Nl.scale.set(s,o,a),Nl.updateMatrix(),n.setMatrixAt(n.count,Nl.matrix),c!=null&&n.setColorAt(n.count,new se(c)),++n.count}function cd(n){n.visible=!!n.count,n.visible&&(n.instanceMatrix.needsUpdate=!0)}function ud(n,t){let e=document.createElement("canvas");e.width=n,e.height=t;let i=new gi(e);return i.colorSpace=yn,i.anisotropy=4,{mat:new Ze({map:i,toneMapped:!1}),ctx:e.getContext("2d"),map:i}}function Gm(n,t,e,i,r,s,o,a=0,c=null){let l=new Mn(s,o);if(c){let u=l.attributes.uv;for(let p=0;p<4;p++)u.setXY(p,c[0]+c[2]*u.getX(p),c[1]+c[3]*u.getY(p))}let h=new ve(l,t);return h.position.set(e,i,r),h.rotation.y=a,n.add(h),h}function kl(n,t,e,i,r,s="#f4fafb",o="center",a=700){n.fillStyle=s,n.font=a+" "+r+'px "Microsoft YaHei", sans-serif',n.textBaseline="middle",n.textAlign=o,n.fillText(t,e,i)}function Hm(n){let t=new qe;t.name="下课潮 · 行人和车流",n.add(t);let e=new Map,i=[],r=[],s=ud(64,64),o=s.ctx.createRadialGradient(32,32,0,32,32,32);o.addColorStop(0,"rgba(10,15,23,.46)"),o.addColorStop(.6,"rgba(12,19,27,.22)"),o.addColorStop(1,"rgba(13,20,28,0)"),s.ctx.fillStyle=o,s.ctx.fillRect(0,0,64,64),Object.assign(s.mat,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});let a=Ar(t,new Mn,s.mat,512,!1);r.push(a);let c=Dl(0).children[2],l=Ar(t,c.geometry,c.material,512);r.push(l);let h=Array.from({length:7},(g,y)=>{let[d,m]=Dl(y).children,S=Ar(t,d.geometry,d.material,96),w=Ar(t,m.geometry,m.material,96);return r.push(S,w),{frame:S,fork:w}}),u=0;function p(g,y,d,m,S,w,x,b,_,R=!1){let I=e.get(g);I||(I=i.pop()||Fr(g),e.set(g,I),I.parent||t.add(I)),I.userData.tick=u,I.visible=!0,I.position.set(y,d,m),I.rotation.y=S,I.userData.animate({time:b+g*.123,dt:_,speed:w,ride:x,chat:R}),x||Qn(a,y,d+.012,m,S,.944,1.01,1,null,-ld)}function f(g,y,d,m,S,w=0){let{frame:x,fork:b}=h[g%7];Qn(x,y,d,m,S),Qn(a,y,d+.012,m,S,.96,2.2,1,null,-ld);let _=Math.sin(S),R=Math.cos(S);Qn(b,y-.56*_,d,m-.56*R,S);for(let I of[-.56,.48])Qn(l,y+I*_,d+.218,m+I*R,S,1,1,1,null,w)}return{group:t,body:p,bike:f,begin(){u++;for(let g of r)g.count=0},end(){for(let[g,y]of e)y.userData.tick!==u&&(y.visible=!1,i.push(y),e.delete(g));for(let g of r)cd(g)}}}function Wm(n){let{x:t,z:e,step:i,depth:r}=sh,s=new qe;s.name="升华园 · 夜航充电棚",n.add(s);let o=new bn,a=new Nn({roughness:.59,metalness:.15}),c=Ar(s,o,a,700),l=Ar(s,o,new Ze({toneMapped:!1}),100,!1),h=new al(new Rs([[0,1.34,0],[.04,1.19,.13],[.14,.57,.18],[.2,.34,.46],[.23,.39,.68],[.24,.53,1.13],[.155,.54,1.27]].map(b=>new X(...b))),14,.018,6,!1),u=Ar(s,h,new Nn({color:2766394}),20),p=(b,_,R,I,M,v,E,B=0,G=0)=>Qn(c,t+b,_,e+R,B,I,M,v,E,G),f=(b,_,R,I,M,v,E)=>Qn(l,t+b,_,e+R,0,I,M,v,E);p(0,.005,0,27,.08,14.5,7831429);for(let b=-1;b<=1;b++)p(b*8,.048,0,.022,.006,14.4,4477788);for(let b of[-1,1]){p(0,.05,3.94*b,20.6,.01,3.11,4810088),p(0,.061,3.53*b,20.6,.014,.063,Lo),p(0,.065,b*6.68,20.6,.25,.44,9871266),p(0,.04,2.38*b,20.6,.025,.049,15064236),p(0,.068,b*7.03,26,.062,.16,Lo);for(let _=-5;_<=5;_++){let R=_*i;p(R,.062,b*5.08,.06,.018,3.1,Lo),_%2&&(p(R,.31,b*6.73,.36,.56,.38,16759127),p(R,.36,b*6.73,.37,.12,.39,cr),p(R,1.78,b*6.73,.165,2.82,.21,Lo),p(R,2.79,b*5.21,.14,.14,3.45,cr,0,b*.123),p(R,2.53,b*6.13,.117,.1,1.35,cr,0,b*.683))}p(0,1.18,b*6.72,20.5,1.99,.07,2971996),p(0,2.636,b*3.52,20.81,.13,.175,cr),p(0,2.826,b*5.246,20.97,.097,3.96,12569299,0,b*.126);for(let _=0;_<39;_++)p((_-19)*.547,2.91,b*5.246,.044,.126,3.97,9018019,0,b*.126);if(p(0,2.102,b*6.401,20.72,.257,.17,cr),f(0,2.55,b*3.52,20.66,.045,.12,16381672),f(0,2.08,b*6.289,20.6,.059,.046,Ea),b===1)for(let _=-5;_<=5;_++)p(_*1.81,.064,0,.74,.012,.063,Lo);for(let _ of[-1,1])for(let R of[-1,1])p(_*11.67,.052,b*1.38+R*.13,.62,.018,.077,Lo,-b*R*.51)}let g=[];for(let b of[-8.24,0,8.24]){for(let R of[-1,1])p(b,2.888,R*3.422,.114,.72,.123,cr),p(b,2.977,R*3.023,.087,.074,1.155,cr,0,-R*.478);p(b,3.24,0,.151,.122,6.965,cr),p(b,3.136,0,.427,.107,1.64,7306115),f(b,3.07,0,.393,.033,1.574,16772824);let _=new Gi(16771785,18,10,1.8);_.position.set(t+b,3.01,e),s.add(_),g.push(_)}let{mat:y,ctx:d,map:m}=ud(1024,640),S=Ar(s,o,new Ze({toneMapped:!1}),80,!1),w=[];for(let b=0;b<20;b++){let _=b<10?-1:1,R=_<0?0:ad,I=(b%10-4.5)*i;p(I,1.062,_*6.58,.16,1.707,.241,cr),p(I,1.28,_*6.411,.49,.72,.253,Lo),p(I,1.39,_*6.274,.389,.321,.04,cr),p(I,1.09,_*6.26,.238,.177,.062,2375252),f(I,1.483,_*6.235,.28,.05,.028,Ea),p(I,2.215,_*3.597,1.94,.738,.119,cr),Gm(s,y,t+I,2.185,e+_*3.531,1.865,.632,R,[b%4*.25,.8-.2*Math.floor(b/4),.25,.2]),w.push({x:t+I,z:e+_*r,yaw:R,side:_,sign:(_<0?"A":"B")+String(b%10+1).padStart(2,"0")})}function x(b,_){let R=1-an.smoothstep(Math.sin((_-6)*ad/12),-.15,.15);for(let M of g)M.intensity=1.2+24*R;let I=!1;S.count=u.count=0,b.forEach((M,v)=>{let{x:E,z:B,side:G,sign:z,yaw:$}=w[v],T=M.state,N={free:"#7df6c1",full:"#73d6ff",busy:"#ffb871",leave:"#b4c5d2",arrive:"#f7c3b6",mine:"#9cfcab"}[T],U={free:"空闲",full:"已满",busy:"充电",leave:"驶离",arrive:"入位",mine:"我的车"}[T],tt=Math.min(100,Math.floor(M.battery)),rt=T==="full"||T==="busy"||T==="mine";rt&&Qn(u,E,.01,e+G*6.25,$),Qn(S,E,1.34,e+G*6.235,0,.197,.088,.042,N),Qn(S,E,1.85,e+G*3.484,0,1.865,.049,.018,N),(T==="free"||T==="mine")&&(Qn(S,E,.075,e+G*3.82,0,1.66,.02,.19,N),Qn(S,E,2.905,e+G*3.51,0,.42,.45,.187,N));let Ct=T+(rt?tt:"");w[v].key!==Ct&&(I=!0,w[v].key=Ct,d.save(),d.translate(v%4*256,Math.floor(v/4)*128),d.fillStyle="#0b1e2a",d.fillRect(0,0,256,128),d.fillStyle=N,d.fillRect(11,12,4,100),kl(d,z,27,37,39,"#ecf2f7","left"),kl(d,U,242,38,T==="mine"?31:39,N,"right"),rt?(d.fillStyle="#284255",d.fillRect(25,85,116,15),d.fillStyle=N,d.fillRect(25,85,1.16*tt,15),kl(d,tt+"%",240,93,31,N,"right")):kl(d,T==="free"?"可接入":"请让行",135,92,31,N),d.restore())}),I&&(m.needsUpdate=!0),cd(S),S.instanceColor.needsUpdate=!0,cd(u)}return{group:s,cells:w,show:x}}var rh=[[8,-125.4],[2,-123.6],[-8,-120.6],[-18,-117.9],[-32,-115.8],[-48,-114],[-69,-113.25],[-99,-114.6],[-120,-115.3],[-134,-115],[-162,-113.6],[-180,-111.7],[-194,-110]];function Ui(n){let t=1;for(;t<rh.length-1&&n<rh[t][0];)t++;let[e,i]=rh[t-1],[r,s]=rh[t];return i+(s-i)*(n-e)/(r-e)}var bi=-162;function Xm(n){let t=new qe;t.name="升华公寓 · 导行灯",n.add(t);let{mat:e,ctx:i}=ud(768,128);i.fillStyle="#103746",i.fillRect(0,0,768,128),i.fillStyle="#88f1cd",i.fillRect(12,12,9,104),kl(i,"升华公寓    34 栋",384,66,78),Gm(t,e,bi,3.96,Ui(bi),6.7,1.12,ld);let r=new bn,s=Ar(t,r,new Nn({color:cr}),6),o=Ar(t,r,new Ze({toneMapped:!1}),128,!1);Qn(s,bi-.11,3.96,Ui(bi),0,.18,1.3,7.16);for(let l of[-1,1])Qn(s,bi,1.87,Ui(bi)+l*3.59,0,.19,3.76,.19),Qn(o,bi+.11,1.87,Ui(bi)+l*3.59,0,.035,3.76,.119,Ea),l===1&&Qn(o,bi,3.28,Ui(bi),0,.156,.053,7.16,Ea);for(let l=0;l<14;l++)Qn(o,bi,.092,Ui(bi)-3.24+.5*l,0,1,.03,.25,Ea);let a=[[-30,-2.22],[-60,1.82],[-90,-2.22],[-120,1.92]],c=a.map(([l,h])=>{let u=Ar(t,r,new Ze({toneMapped:!1}),16,!1);for(let p of[-1,1])for(let f=0;f<3;f++){let g=l+f*.92;Qn(u,g,.092,Ui(g)+h+p*.53,p*.533,.25,.034,1.25,Ea)}return u});return{group:t,markers:a,show(l,h){c.forEach((u,p)=>{u.visible=p>=l,u.material.color.setScalar(l===p?.87+.13*Math.sin(6*h):.65)})}}}var Er=Math.PI/2,Fl=Math.sin,oh=Math.cos,ah=(n,t,e)=>Math.max(t,Math.min(n,e)),Bl=(n,t,e)=>n+(t-n)*e,hd=n=>n*n*(3-2*n),{x:ps,z:Cr,ground:h_}=sh,Ol={charge:["最后一个插座",50,`升华园的车棚几乎满了。W 前行，A / D 或鼠标转向，空格刹车。靠近一侧的桩，看清编号按 E。

绿灯可直接接入。蓝灯表示已经充满，按 E 拔下插头，等车主挪开，再按 E 接上自己的车。橙灯还在充，不要拔。

50 秒内让电量恢复到 20%。同学也会抢空位，听到铃声留意两侧。`],traffic:["下课高峰",64,`从三教旁的路口向西骑，64 秒内穿过车流，到升华公寓 34 栋的绿色终点。

W 加速，空格刹车，鼠标或 A / D 转向。人多时按 B 打铃，请前方同学让出空隙。

路上有四组薄荷绿箭头，骑过一组多得 6 枚校园币。没赶上也能回宿舍。`]};function f_(n){let t=Math.floor(Math.random()*10);return n.cells.map((e,i)=>{let r=(i*7+t)%20,s=r===0?"free":r===1||r===12?"full":"busy",o=s==="free"?3.6:s==="full"?4.2+i%3:1.3+r*1.14;return{...e,i,state:s,timer:o,battery:s==="full"?100:s==="free"?0:100-o*3.7,id:1+(i+t)%6,priority:0}})}function d_(){let n=[];for(let t=0;t<5;t++){let e=[1.53,3.07,2.21,3.83,1.26][t],i=-69*e-11-Math.random()*3;for(;i<198;){i>-4&&i<2.6&&(i=2.6+Math.random()*2.1);let r=t>0&&t<4;n.push({id:n.length+1,lane:t,ride:r,u:i,speed:e,v:(t-2)*1.36}),i+=r?2.72+Math.random()*2.54:1.66+Math.random()*2.39}}return n}function qm(n,t,{play:e,toast:i,dialog:r,save:s,ride:o,stop:a,crowd:c,travel:l,zone:h,ground:u}){let p,f,g,y=T=>t.flags["rush_"+T],d=T=>y(T)?"最快 "+y(T).toFixed(1)+" 秒":"尚未通关",m=(T,N)=>h().ground(T,N);function S(T){if(!Ol[T])return;let[N,,U]=Ol[T];r(N,U+`

`+d(T)+"　·　X 退出挑战",[{label:"开始挑战",run:()=>w(T)},{label:"先逛逛",run:()=>{}}])}async function w(T){let N=t.campuses.find(at=>at.id==="lunan");if(!N||!Ol[T])return;let U=N.places.findIndex(at=>at.name==="升华园");if((t.id!==N.id||t.room||t.lap||t.seated||t.rush||t.item||t.jump||t.ride||Math.hypot(t.x+65,t.z+64)>250)&&await l(N,U<0?0:U),t.id!==N.id||t.room||t.lap||t.seated)return;t.rush&&x(!0),t.ride&&a(),p||=Hm(n),p.group.visible=!0;let tt=T==="charge",rt=tt?ps+11.76:1.2,Ct=tt?Cr:Ui(rt),ft=tt?Er:Er+.287;if(Object.assign(t,{x:rt,z:Ct,y:m(rt,Ct),yaw:ft,drive:ft,pitch:-.02,turn:0,speed:0,velocity:0,jump:0,vy:0,item:0,nav:null,focus:null,target:null,prompt:""}),c.reset(t,h()),u(t.y),o(),!t.ride){p.group.visible=!1,i("请重新进入升华园后重试");return}let j=t.rush={kind:T,t:0,limit:Ol[T][1],actors:[],warn:0,nextBell:0,tip:"",tipEnd:0};tt?(f||=Wm(n),f.group.visible=!0,j.slots=f_(f),j.departures=[],j.prefer=null,j.walkers=Array.from({length:14},(at,J)=>({x:ps+(J%2?1:-1)*(J*1.95-13.65),side:J%2?1:-1,v:1.47})),t.pitch=-.07,i("靠向左排或右排　·　E 接线　·　空格刹车")):(g||=Xm(n),g.group.visible=!0,Object.assign(j,{flow:d_(),next:0,bonuses:0,split:2,yieldUntil:-1}),t.pitch=-.105,i("沿路西行至绿色终点　·　B 打铃请人让路")),e("bell"),$(0,0)}function x(T=!1){let N=t.rush;if(N){if(t.rush=null,p.group.visible=!1,f&&(f.group.visible=!1),g&&(g.group.visible=!1),N.dock&&!t.ride){let U=N.dock.slot;Object.assign(c.bikes[0],{active:!0,owner:null,x:U.x,y:m(U.x,U.z),z:U.z,yaw:U.yaw})}t.y=m(t.x,t.z),u(t.y),Object.assign(t,{challenge:"",prompt:"",target:null,objective:"",speed:0,velocity:0,turn:0}),T||i("挑战已结束，继续自由探索")}}function b(T){let N=t.rush,U=N.kind,tt=T&&(!y(U)||N.t<y(U)),rt=T?32+(tt?18:0)+6*(N.bonuses||0):0;T&&(t.coins+=rt,tt&&(t.flags["rush_"+U]=N.t),t.flags["rush_"+U+"_wins"]=(t.flags["rush_"+U+"_wins"]||0)+1,s());let Ct=U==="charge"?T?N.dock.slot.sign+" 号桩已接通，你的电瓶车恢复到 20% 电量。":"先看蓝灯。已满的车可以挪走，空位会为你短暂保留。":T?"顺利回到升华公寓 34 栋。通过 "+N.bonuses+" / 4 组奖励箭头。":"距离宿舍还剩 "+Math.ceil(Math.max(0,t.x-bi))+" 米。下次早点按 B，顺着空隙穿过去。";x(!0),e(T?"scan":"switch"),i(""),r(T?U==="charge"?"充上电了！":"到宿舍了！":"时间到了",Ct+`

`+(T?"用时 "+N.t.toFixed(1)+" 秒　·　+"+rt+` 校园币
`:"")+(tt?"刷新纪录！　":"")+d(U),[{label:"再试一次",run:()=>w(U)},{label:U==="charge"?"挑战下课高峰":"挑战充电桩",run:()=>S(U==="charge"?"traffic":"charge")},{label:"继续逛校园",run:()=>{}}])}function _(T,N=2.1){let U=t.rush;U.tip=T,U.tipEnd=U.t+N}function R(){let T=t.rush;if(!T||T.kind!=="traffic"||T.nextBell>T.t)return;let N=t.z-Ui(t.x);T.split=ah(Math.round(N/1.1+2.5),1,4),T.yieldUntil=T.t+3.2,T.nextBell=T.t+5.8;let U=(T.split-2.5)*1.1-N;_("同学正在让行　·　"+(Math.abs(U)<.32?"沿空隙通过":U<0?"向右靠一点":"向左靠一点"),2.4)}function I(T,N){let U=t.rush;if(!U)return!0;if(U.kind==="charge"){if(U.dock||Math.abs(T-ps)>12.87||Math.abs(N-Cr)>2.04)return!1}else if(T>4.4||Math.abs(N-Ui(T))>3.35)return!1;for(let tt of U.actors){let rt=Math.abs(T-tt.x),Ct=N-tt.z,ft=tt.ride?1.47:.92,j=tt.ride?.692:.625;if(rt>ft||Math.abs(Ct)>j)continue;let at=(rt/ft)**2+(Ct/j)**2;if(at<1&&at<((t.x-tt.x)/ft)**2+((t.z-tt.z)/j)**2)return U.warn=U.t+.67,!1}return!0}function M(T,N){let U=t.rush;T.state="leave",T.timer=1.18,T.priority=N?5.6:0,N&&(_("等车主移开，再按 E 接线"),e("switch"),U.prefer=T)}function v(T){let N=t.z-Cr,U=Math.abs(N)>.48?Math.sign(N):Math.abs(oh(t.yaw))>.29?-Math.sign(oh(t.yaw)):0,tt=Math.round((t.x-ps)/sh.step+4.5);return tt<0||tt>9||!U?null:T.slots[(U>0?10:0)+tt]}function E(){let T=t.rush;if(!T||t.panel)return;if(T.kind==="traffic"){_("先骑回宿舍　·　按 X 可退出");return}if(T.dock)return;let N=v(T);if(!N){_("靠向一侧，停在有编号的桩旁");return}if(N.state==="full"){M(N,!0);return}if(N.state!=="free"){_({busy:"还在充电，看看别的桩吧",arrive:"同学抢先一步，换个桩试试",leave:"正在挪车，等绿灯再按 E"}[N.state],1.8),e("click");return}e("switch");let U=Math.min(12.6+N.side*(N.x-ps),4.4*N.timer);T.departures.push({x:N.x-N.side*U,z:Cr+N.side*2.85,id:N.id,side:N.side,i:N.i}),N.state="mine",N.battery=3,N.id=0,T.dock={x:t.x,z:t.z,yaw:t.yaw,slot:N,at:T.t},T.tipEnd=0,t.velocity=t.speed=t.turn=0}function B(T){let N=T.dock,U=N.slot,tt=ah((T.t-N.at)/.88,0,1);if(tt<1){let rt=hd(tt),Ct=U.yaw-N.yaw;t.x=Bl(N.x,U.x,rt),t.z=Bl(N.z,U.z,rt),t.yaw=t.drive=N.yaw+rt*Math.atan2(Fl(Ct),oh(Ct)),t.velocity=t.speed=t.turn=0}else t.ride&&(t.vehicle.active=!1,t.vehicle.mesh.visible=!1,Object.assign(t,{x:U.x,z:Cr+U.side*1.21,vehicle:null,ride:!1,pitch:-.061,yaw:U.yaw,velocity:0,speed:0,turn:0}),e("bell")),U.battery=ah(3+(T.t-N.at-.88)*7,3,20);t.objective=U.sign+" 接入中　·　电量 "+Math.floor(U.battery)+" / 20%"}function G(T,N,U){T.dock&&B(T);let tt=0,rt=0,Ct=h_+.015;for(let ft of T.slots){let{x:j,z:at,yaw:J,side:ht}=ft;if(ft.timer-=N,ft.priority=Math.max(0,ft.priority-N),ft.state==="busy"?(ft.battery=Math.min(100,ft.battery+3.7*N),(ft.battery>=100||ft.timer<=0)&&(ft.state="full",ft.battery=100,ft.timer=2.1+Math.random()*3.3)):ft.state==="full"?ft.timer<0&&M(ft,!1):ft.state==="leave"?ft.timer<=0&&(T.departures.push({x:j,z:Cr+ht*2.85,id:ft.id,side:ht,i:ft.i}),ft.state="free",ft.timer=Math.max(ft.priority,1.1+Math.random()*2.8),Math.abs(j-t.x)<7&&!T.dock&&e("bell")):ft.state==="free"?ft.timer<=0&&(ft.id=1+(ft.id+Math.floor(Math.random()*5))%6,ft.state="arrive",ft.timer=.88,ft.battery=8+Math.random()*24):ft.state==="arrive"&&ft.timer<=0&&(ft.state="busy",ft.timer=(100-ft.battery)/3.7),ft.state==="full"&&rt++,ft.state==="free"){tt++;let lt=Math.min(12.6+ht*(j-ps),4.4*ft.timer),H=j-ht*lt;p.bike(ft.id,H,Ct,Cr+ht*2.85,-ht*Er,-lt/.218),p.body(101+ft.i,H,Ct,Cr+ht*2.85,-ht*Er,lt<4.4*ft.timer?0:4.4,!0,U,N)}else if(ft.state==="leave"||ft.state==="arrive"){let lt=ft.state==="leave"?hd(1-ft.timer/1.18):hd(ft.timer/.88),H=Bl(at,Cr+ht*2.85,lt),dt=J+lt*Er;p.bike(ft.id,j,Ct,H,dt,lt*6),p.body(101+ft.i,j,Ct,H,dt,1.9,!0,U,N)}else(ft.state!=="mine"||!t.ride)&&(p.bike(ft.id,j,Ct,at,J),ft.state!=="mine"&&(ft.i%3===0||ft.state==="full")&&p.body(101+ft.i,j+.688,Ct,at+ht*.274,Er-.21*ht,0,!1,U,N,!0))}for(let ft=T.departures.length-1;ft>=0;ft--){let j=T.departures[ft];if(j.x+=j.side*4.4*N,Math.abs(j.x-ps)>13){T.departures.splice(ft,1);continue}p.bike(j.id,j.x,Ct,j.z,-j.side*Er,-T.t*19.85),p.body(j.i+157,j.x,Ct,j.z,-j.side*Er,4.4,!0,U,N)}for(let ft=0;ft<T.walkers.length;ft++){let j=T.walkers[ft],at=j.side,J=(t.x-j.x)*at,ht=(t.z-Cr)*at,lt=J>-1.5&&J<3.7&&ht>.49,H=ht<1.4?2.13:.63,dt=lt?H:1.47+.09*Fl(ft+.94*U);j.v=Bl(j.v,dt,1-Math.exp(-N*4.6));let k=1.14+ft%2*.24;J>.02&&J<1.12&&Math.abs(j.v-ht)<.71&&(k=0),j.x+=at*k*N,(j.x-ps)*at>13.55&&(j.x=ps-13.55*at);let Kt=j.x,Nt=Cr+at*j.v;T.actors.push({x:Kt,z:Nt,ride:!1}),p.body(ft+32,Kt,Ct,Nt,-at*Er,k,!1,U,N)}if(f.show(T.slots,t.hour),!T.dock){let ft=v(T),j=T.prefer?.priority>0?T.prefer.sign+" 留位 "+T.prefer.priority.toFixed(1)+" 秒":"绿灯 "+tt+"　·　蓝灯 "+rt;if(t.objective=j+"　·　靠边按 E　·　X 退出",ft){let at={free:"接上我的车",busy:"充电中 "+Math.floor(ft.battery)+"%",full:"已满，拔下插头",arrive:"有人入位",leave:"等待挪车"}[ft.state];t.prompt=ft.sign+"　"+at}}}function z(T,N,U){let tt=-t.x,rt=t.z-Ui(t.x),Ct=T.yieldUntil>T.t,ft=t.quality==="流畅"?30:t.quality==="精致"?58:41,j=Fl(t.yaw),at=j>.59?-10:-ft,J=j<-.59?10:ft;for(let dt of T.flow){let k=dt.u-tt,Kt=dt.lane,Nt=T.flow[dt.id];if(k>J+6||k<at-6){let le=Nt?.lane===Kt?Nt.u-(dt.ride?2.09:1.28):1/0;dt.u+=Math.max(0,Math.min(N*dt.speed,le-dt.u));continue}let q=Ct&&k<22&&k>-3,wt=.083*Fl(U*1.85+dt.id),yt=q?(Kt-2)*1.08+(Kt<T.split?-.58:.58):(Kt-2)*1.36+wt,Tt=dt.speed*(1+.24*Fl(T.t*1.33+Kt*1.38));if(Nt?.lane===Kt&&(Tt=Math.min(Tt,Math.max(0,(Nt.u-dt.u-(dt.ride?2.09:1.28))*3.2))),k<=0&&Math.abs(dt.v-rt)<.79&&(Tt=Math.min(Tt,Math.max(0,(-k-(dt.ride?1.69:1.15))*4))),dt.u+=Tt*N,k<at||k>J||dt.u<-5.6)continue;Math.abs(k)<1.48&&Math.abs(yt-rt)<.74&&(yt=rt+(dt.v>=rt?.76:-.76)),dt.v=Bl(dt.v,yt,1-Math.exp(-N*6.5));let ot=-dt.u,At=Ui(ot)+dt.v,pt=m(ot,At);if(pt<-1||dt.u>184)continue;let Jt=Er+Math.atan((Ui(ot-.6)-Ui(ot+.6))/1.2);Math.abs(k)<4&&T.actors.push({x:ot,z:At,ride:dt.ride}),p.body(dt.id+210,ot,pt,At,Jt,Tt,dt.ride,U,N),dt.ride&&p.bike((dt.id*5+Kt)%7,ot,pt,At,Jt,-dt.u/.218)}let ht=g.markers[T.next];ht&&t.x<=ht[0]&&(Math.abs(rt-ht[1])<1.27&&(T.bonuses++,e("hit"),_("顺路奖励　+6 校园币",1.37)),T.next++),g.show(T.next,U);let lt=Math.ceil(t.x-bi),H=T.nextBell-T.t;t.objective="34 栋 "+Math.max(0,lt)+" m　·　奖励 "+T.bonuses+"/4　·　"+(H>0?"车铃 "+H.toFixed(1)+"s":"B 打铃")+"　·　X 退出",oh(t.yaw-Er)<0?t.objective="方向反了，掉头向西":T.warn>T.t?t.objective="先刹车，轻转向找空隙　·　"+(H>0?"车铃 "+H.toFixed(1)+"s":"按 B 打铃"):ht&&t.x-ht[0]<17&&(t.objective+=ht[1]>0?"　← 左侧奖励":"　右侧奖励 →")}function $(T,N){let U=t.rush;if(!U)return;if(t.room||t.id!=="lunan"||!t.ride&&!U.dock){x(!0);return}for(let rt of c.list)rt.mesh.visible=!1;for(let rt of c.bikes)rt!==t.vehicle&&(rt.mesh.visible=!1);U.t+=T,U.actors.length=0;let tt=U.kind==="charge";t.velocity=ah(t.velocity,-2.45,tt?2.75:6.2),t.place=Ol[U.kind][0],t.focus=null,t.prompt="",t.target=null,p.begin(),tt?G(U,T,N):z(U,T,N),p.end(),U.tipEnd>U.t&&(t.objective=U.tip),t.challenge=Math.max(0,U.limit-U.t).toFixed(1)+" s",T>0&&((tt?U.dock?.slot.battery>=20:t.x<=bi)?b(!0):U.t>=U.limit&&b(!1))}return{ask:S,begin:w,cancel:x,pass:I,interact:E,bell:R,update:$}}var qs=[[9,"课间的后排",`林遥把一张乐谱翻过来，背面是刚才的受力图。
“最后那步我没跟上，你待会儿赶时间吗？”`,[["“你先说说卡在哪儿？”",2,"她把笔递过来。“就是这根箭头，刚才一直画反了。”你们在纸上给列车添了两只翅膀。"],["把笔记留给她，晚点再聊。",1,"“那我先拍下来，谢啦。晚上我在图书馆还你。”"],["“这么简单都不会？”",-2,"她合上笔记。“没事，我再听一遍回放。”"]]],[2,"借书单",`图书馆西门，林遥抱着两本厚书，压低声音说，
“草地音乐会想让我弹开场曲。我有点怕，能陪我练一次吗？”`,[["“我替你报了名，大家都等着呢。”",-2,"“我只是想先试一试。”她收起借书单，没再接话。"],["“我在门外等你。练哪段、弹多久都听你的。”",2,"“那就四个音吧，别笑我。”她哼了一小段，你在借书单上画了四颗星。"],["“今晚有事，明天一起去 D 座？”",1,"“好，那我把谱子留一份给你。”她把时间写在书签上。"]]],[6,"午餐高峰",`一食堂门口的雨越下越大。林遥收到一条消息，排练室临时被占了。
“今天想一个人静一会儿。”`,[["追着问清每件事。",-2,"她退到屋檐下。“我说了，想先自己待会儿。”"],["把伞留下，发消息说随时能找你。",2,"傍晚，一段四小节的录音发了过来。最后一个音落下，你听见了雨。"],["“好，等你有空再联系。”",1,"雨小了。手机亮了一下，是一枚小小的音符。"]]],[4,"散场以后",`玉带河畔，最后一首曲子刚刚结束。
“我好像弹错了一个音，但刚才真的很开心。”`,[["“我把失误那段发到大群了。”",-3,"她请求你撤回那段录音。人群散去，她也离开了。"],["“开心就好。要不要一起去坡上看晚霞？”",2,"她低头看着水里的灯。风吹起乐谱的一角。"],["“下次演出见，我先去还琴。”",0,"你们相互挥了挥手，朝不同的方向走去。"]]]],fd=["各自的路","下一首歌","同一片晚霞"],Mi=(n,t)=>({label:n,run:t}),In={x:105,z:100,yaw:-1.06};function zl(n,t){let e=((n-In.x)/10.6)**2+((t-In.z)/8.2)**2;return e>=1?0:2.12*(1-an.smoothstep(e,.03,1))}function p_(){let n=new qe,t=new Mn(21.2,16.4,75,60).rotateX(-Math.PI/2),e=t.attributes.position,i=[],r=new se;for(let f=0;f<e.count;f++){let g=e.getX(f),y=e.getZ(f),d=zl(In.x+g,In.z+y);e.setY(f,d-.016),r.setHex(7377724).multiplyScalar(.8+.23*Math.sin(g*1.4)*Math.cos(1.55*y)+.09*Math.sin(f*119)),i.push(...r)}t.setAttribute("color",new Ee(i,3)),t.computeVertexNormals();let s=new ve(t,new Nn({vertexColors:!0}));s.receiveShadow=!0,s.name="坡地 · 草坪",n.add(s);let o=new qe;o.rotation.y=In.yaw,n.add(o);let a=new bn(1,1,1),c=new Nn({color:7751982}),l=new Nn({color:2505538});function h(f,g,y,d,m,S,w){let x=new ve(a,w);x.position.set(f,g+2.12,y),x.scale.set(d,m,S),x.castShadow=x.receiveShadow=!0,o.add(x)}for(let f=0;f<5;f++)h(0,.42,-.23+f*.114,2.44,.072,.104,c);for(let f=0;f<2;f++)h(0,.565+.147*f,.247,2.44,.117,.063,c);for(let f of[-1,1])h(f*1.03,.15,0,.102,.57,.46,l),h(f*1.03,.334,.29,.065,.92,.08,l);let u=new br(new co(.035,.21,4),new Ei({color:7510086}),2e3),p=new cn;for(let f=0;f<2e3;f++){let g=f*2.39996,y=Math.sqrt((f+1)/2e3)*.72+.2,d=10.57*y*Math.sin(g),m=8.18*y*Math.cos(g);p.position.set(d,zl(d+In.x,m+In.z)+.024,m),p.rotation.set(.29*Math.cos(f),g,.65*Math.sin(g)),p.scale.set(1,.44+.36*Math.sin(f*3.13),1),p.updateMatrix(),u.setMatrixAt(f,p.matrix)}return n.add(u),n.position.set(In.x,0,In.z),n}function Ym(n,t,{travel:e,toast:i,play:r,dialog:s,save:o,seat:a,zone:c,ground:l}){let h=t.campuses.find(T=>T.id==="xiaoxiang"),u=t.flags.slope??={step:0,score:0,done:!1,active:!1,ends:[],path:[]},p=Fr(3),f=p_();p.visible=f.visible=!1,n.add(p,f);let g=new X,y=T=>[In.x+T*Math.cos(In.yaw),In.z-T*Math.sin(In.yaw),In.yaw],d=!1,m=0,S=-1;function w(T){if(T.H.id!=="xiaoxiang"||T.hill)return;T.hill=!0;let N=T.ground;T.ground=(U,tt)=>{let rt=zl(U,tt);return rt>0?rt:N(U,tt)}}function x(){d=!1,S=-1,p.visible=!1,t.storyText=""}function b(T=!1){if(t.ride)return i("先停车，再到长椅旁坐下");d=T,t.item=0,t.first=!1,t.cycle=!1,t.weather="晚霞",t.hour=18.28,a(y(T?-.45:0)),t.y=zl(t.x,t.z),t.seated.outdoor=!0,l(t.y),t.pitch=-.056,t.yaw+=.33,m=0,S=0,r("bell"),o(),i(T?"林遥把借书单折成一只小船。　·　E 起身":"坐看晚霞　·　移动鼠标环顾　·　E 起身")}function _(){let T=u.ends.includes(2);s("情人坡","长椅面朝玉带河。坐下后可以转动视角，按 V 切换人称。"+(t.flags["club.studio"]?`
已解锁音乐会安可曲。`:""),[Mi("坐下来等晚霞",()=>b()),...T?[Mi("邀请林遥一起看风景",()=>b(!0))]:[],Mi("继续走走")])}function R(){if(t.seated&&a(null),t.id==="xiaoxiang"&&!t.room&&!t.ride&&!t.lap&&mn(t,In)<14)return _();e(h,5).then(()=>{t.id==="xiaoxiang"&&(t.nav={name:"坡顶长椅",...In},t.yaw=Math.atan2(t.x-In.x,t.z-In.z),t.pitch=.074,i("沿草坡走到长椅，按 E 坐下"))})}function I(T){u.done=!0,u.active=!1,u.result=T,u.ends.includes(T)||(u.ends.push(T),t.coins+=[6,18,36][T]),o(),x();let N=["林遥在走廊把伞还给你。你们后来仍在同一间教室上课，但那张乐谱没有再翻到背面。","“下次我们和乐队一起去吧。”第二周，你收到了印着四颗星的节目单。你们成了会互相留座的朋友。","“好。那四个音，我其实是写给你的。”她收起谱子，牵着你的手往坡上走。"][T];s("晚风有信 · "+fd[T],N+`

已解锁 `+u.ends.length+" / 3 个结局。",[...T===2?[Mi("一起坐下看晚霞",M)]:[],Mi("重读故事",B),Mi("回到校园")])}async function M(){await e(h,5),t.id==="xiaoxiang"&&b(!0)}function v(){if(!u.active||u.done||!qs[u.step]||t.ride)return;let T=u.step,[N,U,tt,rt]=qs[T];t.storyDialog=g.clone(),s("林遥　·　"+U,tt,rt.map(([Ct,ft,j],at)=>Mi(Ct,()=>{if(u.step!==T)return;if(u.score+=ft,u.path.push(at),u.step++,r("note",{index:ft>0?5:1}),u.step===4){let ht=u.score>=5&&at===1?2:u.score<=0||at===0?0:1;return I(ht)}o();let J=h.places[qs[u.step][0]];t.nav=J,s(U,j+`

下一幕　`+J.name+" · "+qs[u.step][1],[Mi("前往"+J.name,E),Mi("沿导航自己走")])})))}async function E(){let T=u.step,N=qs[T];N&&(await e(h,N[0]),!(t.id!=="xiaoxiang"||u.step!==T)&&(t.weather=["晴日","晴日","雷暴","晚霞"][T],t.hour=[9.2,15.52,12.75,17.83][T],t.cycle=!1,t.first=!0,t.pitch=-.065,t.yaw+=.03,o(),i("靠近林遥，按 E 交谈　·　已自动保存")))}function B(){Object.assign(u,{step:0,active:!0,done:!1,path:[],score:0}),o(),E()}function G(T){if(T==="hill")return R();let N=u.ends.length?`
已收集　`+u.ends.map(U=>fd[U]).join(" / "):"";s("晚风有信",`四次相遇，从 A 座的最后一排开始。听一听同学林遥说的话，你的选择会改变最后的邀请。

`+(u.done?"上次结局　"+fd[u.result]:u.active?"进度　"+(u.step+1)+" / 4　·　"+qs[u.step][1]:"故事中的人物和事件均为虚构。")+N,[...u.active?[Mi("继续 · "+h.places[qs[u.step][0]].name,E),Mi("暂停故事，保留进度",()=>{u.active=!1,t.nav=null,o(),x()})]:!u.done&&u.step?[Mi("继续上次进度",()=>{u.active=!0,o(),E()})]:[],...u.ends.includes(2)?[Mi("重温双人晚霞",M)]:[],Mi(u.step?"从头重玩，保留结局":"开始故事",()=>u.step&&!u.done?s("重读故事","清除本次选择，保留所有已收集的结局。",[Mi("确认重读",B),Mi("返回",()=>G("story"))]):B())])}function z(T){if(t.id!=="xiaoxiang")return;mn(t,In)<4.5&&T("special",{run:_},"情人坡 · 坐看晚霞",-1),p.visible&&!d&&mn(t,g)<4.4&&T("special",{run:v},"和林遥交谈",-2)}function $(T,N){if(t.storyText="",p.visible=!1,f.visible=t.id==="xiaoxiang"&&!t.room&&(!t.sky||mn(t,In)<400),!f.visible||t.sky||t.lap||t.rush)return;let U=t.seated?.outdoor;if(U){if(S>=0){m+=T;let ft=t.flags["club.studio"]?[0,2,4,2,1,3,5,4,2,4,5,7,5,2,1,0]:[0,2,4,2];m>=S*.51+.48&&S<ft.length&&r("note",{index:ft[S++]})}if(!d)return;let[tt,rt,Ct]=y(.45);p.position.set(tt,zl(tt,rt),rt),p.rotation.y=Ct+.12*Math.sin(N*.8),t.storyText="晚风有信　·　同一片晚霞"}else{if(!u.active||u.done)return;let tt=h.places[qs[u.step][0]];if(t.storyText="晚风有信　"+(u.step+1)+" / 4　·　"+tt.name+" 找林遥　"+Math.round(mn(t,tt))+" m",mn(t,tt)>58)return;let rt=c().near(tt.x-2.07*Math.sin(tt.yaw+.34),tt.z-2.07*Math.cos(tt.yaw+.34),.29,4);if(!rt)return;g.set(rt[0],rt[2],rt[1]),p.position.copy(g),p.rotation.y=Math.atan2(g.x-t.x,g.z-t.z)}p.visible=!0,p.userData.animate({time:N,dt:T,sit:!!U,chat:t.panel==="dialog"})}return{menu:G,target:z,update:$,attach:w,stop:x,hill:In}}function $m(){let n,t,e=.65,i,r,s,o,a,c,l=0,h=0,u=2,p=0,f=0;function g(){if(n){n.state==="suspended"&&n.resume().catch(()=>{});return}if(!window.AudioContext)return;n=new AudioContext,t=n.createGain(),t.gain.value=e*.62,t.connect(n.destination),o=n.createBuffer(1,n.sampleRate*4,n.sampleRate);let x=o.getChannelData(0);for(let _=0;_<x.length;_++)x[_]=Math.random()*2-1;function b(_,R){let I=n.createBufferSource(),M=n.createGain(),v=n.createBiquadFilter();return I.buffer=o,I.loop=!0,M.gain.value=0,v.type=_,v.frequency.value=R,I.connect(v).connect(M).connect(t),I.start(),M}i=b("lowpass",440),r=b("highpass",690),s=n.createOscillator(),a=n.createGain(),a.gain.value=0,s.connect(a).connect(t),s.start()}function y(x,b=.22,_=.15,R=x,I=0,M="sine"){if(!n)return;let v=n.createOscillator(),E=n.createGain(),B=n.currentTime+I;v.type=M,v.frequency.value=x,v.frequency.exponentialRampToValueAtTime(R,B+b),E.gain.setValueAtTime(0,B),E.gain.linearRampToValueAtTime(_,B+Math.min(.024,b*.08)),E.gain.exponentialRampToValueAtTime(1e-4,B+b),v.connect(E).connect(t),v.start(B),v.stop(B+b+.03)}function d(x,b,_,R=0,I=0){if(!n)return;let M=n.createBufferSource(),v=n.createBiquadFilter(),E=n.createGain(),B=n.currentTime+R;if(M.buffer=o,v.type="lowpass",v.frequency.value=x,E.gain.setValueAtTime(_,B),E.gain.exponentialRampToValueAtTime(1e-4,B+b),M.connect(v).connect(E),I&&n.createStereoPanner){let G=n.createStereoPanner();G.pan.value=I,E.connect(G).connect(t)}else E.connect(t);M.start(B,Math.random()*1.21),M.stop(B+b+.04)}function m({pistol:x=!1,inside:b=!1,material:_,distance:R=0}={}){if(!n)return;let I=.93+Math.random()*.14,M=x?.79:1;if(d((x?6200:4380)*I,.104,.61,0,.12),y((x?208:142)*I,x?.155:.21,.279*M,43,0,"triangle"),d(795,.206,.49*M,.017),d(3110,.06,.137,.033,.37),y(1270*I,.065,.048,911*I,.035),d(1555,b?.197:.29,b?.181:.128,b?.042:.09,-.47),d(930,b?.286:.45,b?.137:.105,b?.073:.14,.36),b||_==="asphalt"||_==="concrete"){let B=.665+Math.random()*.061;d(6800,.059,.052,B,.59),y(2810*I,.076,.012,2490*I,B)}if(!_||_==="target")return;let v=.013+Math.min(.16,R*.003),E=1/(1+.033*Math.max(0,R));_==="water"?(d(2290,.27,.227*E,v),y(326*I,.129,.118*E,654*I,v+.051)):/metal|glass|ceramic|light/.test(_)?(d(6210,.091,.184*E,v),y(2130*I,.23,.066*E,1848*I,v),y(3380*I,.135,.032*E,3400*I,v+.022)):/plant|grass|paper|fabric|soil/.test(_)?(d(2460,.32,.147*E,v),d(3280,.159,.097*E,v+.028,-.15)):(d(1750,.173,.259*E,v),y((_==="wood"?406:296)*I,.126,.075*E,124,v,"triangle"))}function S(x,b){switch(x){case"note":{let _=[293.66,329.63,392,440,493.88,587.33,659.25,783.99][b.index];y(_,.94,.125),y(_*2,.46,.033),y(_*.5,1.14,.045);break}case"snap":d(3700,.069,.44),d(2e3,.08,.29,.083);break;case"shot":m(b);break;case"hit":y(930,.22,.14),y(1480,.31,.105,1480,.035);break;case"scan":for(let _=0;_<4;_++)y(392*[1,1.5,2,2.5][_],.8,.13,392*[1,1.5,2,2.5][_],_*.082);break;case"bell":y(987,.46,.12),y(1244,.51,.1,1244,.154);break;case"switch":d(1340,.075,.15),y(470,.168,.09,685);break;case"step":d(590,.136,.23),y(88,.064,.058,41);break;case"drink":d(920,.29,.15),y(517,.106,.05,741,.32);break;case"reload":d(4e3,.12,.22),d(3200,.17,.36,.45),d(2800,.144,.22,.87);break;default:y(627,.108,.068,565)}}function w(x,b,_){if(!n)return;let R=n.currentTime,I=!x.room&&!x.panel,M=["雷暴","雨夜"].includes(x.weather);if(x.volume!==e&&(e=x.volume,t.gain.setTargetAtTime(e*.62,R,.035)),i.gain.setTargetAtTime(I?.082+x.speed*.015:.011,R,.16),r.gain.setTargetAtTime(M?x.room?.015:x.weather==="雷暴"?.16:.096:0,R,.25),s.frequency.setTargetAtTime(66+x.speed*14,R,.05),a.gain.setTargetAtTime(x.ride?.027+x.speed*.004:0,R,.16),I&&x.weather==="雷暴"&&Math.cos(_*.813-.36)>.993&&R>f&&(f=R+4,d(133,2.4,.8),d(175,1.65,.58,.4)),R>p&&x.speed>.62&&!x.ride&&!x.jump&&!x.panel&&(S("step"),p=R+(x.speed>4?.284:.45)),R>u&&I&&!M&&x.hour<18.6&&x.hour>5.4&&(u=R+4+Math.random()*5,y(1920,.184,.021,3190),y(2792,.25,.022,1906,.195)),R>h&&!x.round){let v=[62,69,76,78,74,69,64,0,59,66,73,74,78,76,66,0,55,62,69,71,74,69,62,0,57,64,71,73,76,71,64,0],E=v[l],B=440*Math.pow(2,(E-69)/12);E&&(y(B,1.44,.032),y(2*B,.5,.006),l%8===0&&y(B*.5,3.6,.051)),h=R+.51+(l===31?3:0),l=(l+1)%v.length}}return{start:g,play:S,update:w}}var Pr=document.getElementById("game"),Rr=Math.sin,ur=Math.cos,fh=an.clamp,Ki=new Wu({canvas:Pr,antialias:!0,powerPreference:"high-performance",alpha:!1});Ki.outputColorSpace=yn;Ki.toneMapping=nu;Ki.shadowMap.enabled=!0;Ki.shadowMap.type=$c;var ui=new Qa,je=new Dn(66,innerWidth/innerHeight,.035,2e3);ui.background=new se(11388635);ui.add(je);var $s=k0(ui,Ki,je),Ra=$m(),ms=Fr(0),Do=Tm(),Lr=Am(ui);ui.add(ms);je.add(Do);var Pa=new Set,Qm={晴日:15.75,晚霞:18.09,雨夜:21.2,飘雪:13.05,极光:22.25,雷暴:17.38},t1="xiangxing.save.1",m_=["流畅","均衡","精致"],C={campuses:Hi,campus:"岳麓山校区",id:"yuelu",place:"南校门",speed:0,x:0,y:0,z:0,yaw:0,pitch:0,jump:0,vy:0,turn:0,ride:!1,first:!0,vehicle:null,drive:0,velocity:0,room:"",prompt:"",panel:"",nearest:null,objective:"",challenge:"",focus:null,locked:!1,flashlight:!1,volume:.59,weather:"晴日",hour:16.47,quality:"均衡",fps:0,boost:0,ammo:0,reserve:0,drink:0,reload:0,kick:0,item:0,aim:0,coins:55,stamps:0,total:Hi.reduce((n,t)=>n+t.places.length,0),drinks:[],flags:{},best:0,quest:null,round:null,nav:null,visible:!0,cycle:!1},Oe=null,Ve=null,Zi=Hi[0],hr=!0,dh=null,e1=!1,Gl=!1,ql=!1,Zm=.59,Uo=!1,Hl=0,No={};try{No=JSON.parse(localStorage.getItem(t1)||"{}");for(let n of["coins","flags","volume","best","quality","quest","drinks","hour","weather","first","cycle"])No[n]!=null&&(C[n]=No[n]);for(let n of Hi)n.places.forEach((t,e)=>{t.collected=!!No.stamps?.includes(n.id+e),t.collected&&C.stamps++})}catch{}function fr(){let n={id:C.id,index:Hl,stamps:[]};for(let t of["coins","flags","volume","best","quality","quest","drinks","hour","weather","first","cycle"])n[t]=C[t];for(let t of Hi)t.places.forEach((e,i)=>{e.collected&&n.stamps.push(t.id+i)});try{localStorage.setItem(t1,JSON.stringify(n))}catch{}}var ti=O0(ko);document.getElementById("init").style.display="none";var Yn=n=>ti.toast(n),$n=(...n)=>Ra.play(...n),hh=49,uh=0,yd=()=>J0(je,Ve?.group||Oe.root,new X(C.x,Ji+(C.seated?1.17:1.64)+C.jump,C.z)),Si=Im(C,{open:Fo,toast:Yn,play:$n,save:fr,travel:zr,enter:bd,leave:Bo,seat:Md,stop:$l,ride:Yl,still:r1,interact:()=>C.rush?Ir.interact():Si.action(),camera:je,scene:ui,hero:ms,hands:Do,trace:yd,inside:()=>Ve}),ph=Lm(ui,C,{play:$n,toast:Yn,save:fr,stop:$l,ride:Yl,dialog:Fo}),Br=Vm({s:C,camera:je,scene:ui,canvas:Pr,keys:Pa,zone:()=>Oe,command:ko,land:()=>{C.nearest=Zi.places.reduce((n,t)=>mn(C,n)<mn(C,t)?n:t),Hl=Zi.places.indexOf(C.nearest),Ji=C.y,Lr.reset(C,Oe),Ks(),ti.visible(C.visible),fr()}}),Ir=qm(ui,C,{play:$n,toast:Yn,dialog:Fo,save:fr,ride:Yl,stop:$l,crowd:Lr,travel:zr,zone:()=>Oe,ground:n=>Ji=n}),Or=Ym(ui,C,{play:$n,toast:Yn,dialog:Fo,save:fr,travel:zr,seat:Md,zone:()=>Oe,ground:n=>Ji=n}),gs=R0(ui,C,{load:n=>Vf(n,$s.material,()=>{}),zone:()=>Oe,toast:Yn,cross(n,[t,e,i]){Oe=n,Zi=Hi.find(r=>r.id===n.H.id),Hl=Zi.places.findIndex(r=>r.to===C.id);for(let r of[C,...Lr.list,...Lr.bikes])r.x+=t,r.y+=e,r.z+=i;Ji+=e,C.id=Zi.id,C.campus=Zi.name,C.nearest=Zi.places[Hl],C.place=C.nearest.name,Si.clearFX(),Or.attach(Oe),fr()}});function n1(){if(C.sky){Br.land();return}C.panel&&Ia(),Ve&&Bo(),C.ride&&$l(),C.seated&&Md(null),mh(),gh(),gs.clear(),C.nav=null,ti.visible(!0),Br.start()}function g_(n){if(C.panel&&Ia(),n==="sky")return n1();if(C.sky&&Br.land(),n==="charge"||n==="traffic")return Ir.ask(n);let t=Hi.find(e=>e.id==="xiaoxiang");if(n==="music")return zr(t,3).then(()=>{!hr&&C.id===t.id&&bd(t.places[3])});if(n==="labs"){Fo("开放日","走近建筑按 E 进入，X 可随时返回校园。",[9,10,11,12,13,15].map(e=>({label:t.places[e].name+"　·　"+hs[t.places[e].type],run:()=>zr(t,e)})));return}if(n==="route"){Fo("三校骑行",`选择一段路，把方向标放到本校出口。按 G 叫车。沿指示牌通过校界，全程保留天气、车速和视角。

校外街景经过简化，仅供游戏探索。`,Hi.flatMap(e=>e.places.flatMap((i,r)=>i.to?[{label:e.name+"　→　"+i.name.slice(1),run:()=>{let s=Hi.find(c=>c.id===i.to),o=s.id==="lunan"?0:s.id==="xiaoxiang"?2:1,a=()=>{gs.navigate(s,o)};C.id===e.id?(Ve&&Bo(),a()):zr(e,r).then(a)}}]:[])));return}Or.menu(n)}var vd=()=>Math.max(0,m_.indexOf(C.quality)),Zs=1,_d=!0;function Wl(){_d=!0}function x_(){_d=!1;let n=vd(),t=[1180,1680,2560][n],e=Math.min(devicePixelRatio,t/innerWidth,Math.sqrt(t*t*9/(16*innerWidth*innerHeight)));Ki.setDrawingBufferSize(innerWidth,innerHeight,Math.max(.32,e*Zs)),je.aspect=innerWidth/innerHeight,je.updateProjectionMatrix()}addEventListener("resize",Wl);Wl();function Ks(){Gl=ql=!1,Pa.clear()}function mh(){Ks(),document.pointerLockElement===Pr&&document.exitPointerLock()}function Ia(){C.panel="",C.talk=null,C.storyDialog=null,ti.close(),Ks(),Pr.focus({preventScroll:!0})}function gd(n){if(C.panel===n)return Ia();mh(),C.storyDialog=null,C.panel=n,ti.open(n,n==="map"&&Ve?{...C,...dh}:C),$n("click")}function Fo(n,t,e){mh(),C.panel="dialog",ti.dialog(n,t,e)}function ko(n,t){if(!hr){if(Ra.start(),n==="close"){Ia();return}if(n==="panel"){gd(t);return}if(n==="playmenu"||n==="play"||n==="sky"){if(C.rush)return Yn("按 X 结束当前挑战后切换");n==="playmenu"?gd("games"):n==="sky"?n1():g_(t);return}if(C.rush&&["teleport","nav","item","interact"].includes(n)){n==="interact"?Ir.interact():Yn("按 X 结束挑战后再操作");return}if(!(C.sky&&["item","interact","view"].includes(n))){if(n==="teleport"||n==="nav"){let e=Hi.find(i=>i.id===t.campus);if(!e?.places[t.index])return;if(Ia(),gs.clear(),n==="teleport"){let i=C.sky;zr(e,t.index).then(()=>{i&&!hr&&!C.room&&C.id===e.id&&(ti.visible(!0),Br.start())})}else C.id!==t.campus?(C.sky&&Br.land(),Ve&&Bo(),gs.navigate(e,t.index)||zr(e,0,t.index)):(C.sky&&Br.land(),Ve&&Bo(),C.nav=e.places[t.index],Yn("导航至 "+C.nav.name));return}if(n==="interact"){C.lap||(xh(),Si.action());return}if(n==="item"){Si.choose(t);return}n==="mute"&&(C.volume>.001?(Zm=C.volume,C.volume=0):C.volume=Zm),n==="volume"&&(C.volume=fh(t,0,1)),n==="hour"&&(C.hour=t),n==="cycle"&&(C.cycle=!!t,$n("switch")),n==="quality"&&(C.quality=t,Zs=1,Wl()),n==="view"&&(C.first=!C.first,$n("click")),n==="weather"&&(C.weather=t,C.hour=Qm[t],$n("switch")),n==="fullscreen"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>Yn("请使用 F11 全屏"))),fr(),ti.update(C)}}}function gh(){C.rush&&Ir.cancel(!0),Or.stop(),Si.clearFX(),C.scan=null,uh=0,Uo=!1,C.shutter=0,C.lap&&ph.cancel(!0),Object.assign(C,{speed:0,turn:0,jump:0,vy:0,velocity:0,ride:!1,seated:null,vehicle:null,round:null,item:0,challenge:"",kick:0,aim:0,talk:null,target:null}),Ks()}function i1(){Ve&&(ui.remove(Ve.group),Ve.dispose(),Ve=null,C.room="",Oe.root.visible=!0)}var lh=()=>new Promise(n=>requestAnimationFrame(n));async function zr(n,t,e=-1){if(!n||!n.places[t]||hr&&Oe)return;C.sky&&(Br.cancel(),ti.visible(C.visible)),gs.reset(),hr=!0,mh();let i=n.places[t],r=n.name+"　·　"+i.name;ti.loading(r,.01),await lh();try{i1(),gh(),(!Oe||Oe.H.id!==n.id)&&(Oe&&(ui.remove(Oe.root),Oe.dispose(),Oe=null,Ki.renderLists.dispose()),Oe=await Vf(n.id,$s.material,s=>ti.loading(r,s)),ui.add(Oe.root)),Zi=n,Hl=t,gs.attach(Oe),Or.attach(Oe),Object.assign(C,{id:n.id,campus:n.name,place:i.name,x:i.x,z:i.z,y:Oe.ground(i.x,i.z),pitch:i.pitch,yaw:i.yaw,nearest:i,nav:n.places[e]||null,focus:null}),Ji=C.y,Lr.reset(C,Oe),ti.loading(r,.94),await lh(),Sd(.016,!0),await lh(),ti.loading(r,1),await lh(),hr=!1,ti.loading("",0),$n("bell"),fr(),Yn(e>=0?C.nav?"导航至 "+C.nav.name:"已到达 "+i.name:hs[i.type]?"按 E 进入"+hs[i.type]:"按 1 扫描地标　·　G 叫车　·　M 地图")}catch(s){console.error(s),ti.loading("读取校区失败，请检查 data 目录",0),showError(s.message)}}function Yl(n=null){if(Ve||C.seated||C.jump>.15)return Yn("请先回到室外平地");if(C.ride){$l();return}let t=Lr.mount(C,Oe,n);$n("bell"),C.ride&&(C.pitch=-.065,Yn(t?"已抢到电瓶车　·　"+t.name+" 正朝你喊话":"鼠标转向　W 加速　S 倒车　A / D 辅助　空格刹车　E 下车"))}function $l(){Lr.stop(C,Oe),$n("switch"),Yn("车辆已停放　·　靠近按 E 可继续骑行")}function bd(n){C.ride||Ve||C.lap||!hs[n.type]||(dh={x:C.x,z:C.z,y:C.y,yaw:C.yaw,pitch:C.pitch},Ve=C.id==="xiaoxiang"&&n.type==="library"?G0(Zi.name):em(n.type,Zi.name,{s:C,dialog:Fo,play:$n,save:fr,toast:Yn}),Oe.root.visible=!1,ui.add(Ve.group),gh(),C.room=n.type,[C.x,C.z,C.yaw]=Ve.spawn,C.y=0,C.pitch=C.room==="range"?-.003:-.04,C.place=hs[C.room],Ji=0,C.room==="range"&&Si.choose(2),$n("switch"),Yn(C.room==="range"?"按 E 开始计分　·　2 / 3 切换器材　·　X 离开":"沿房间走动，靠近设施按 E　·　X 返回校园"))}function Bo(){Ve&&(i1(),gh(),Object.assign(C,dh),Ji=C.y,C.place=C.nearest.name,$n("switch"))}function Md(n){n?(C.seated={x:C.x,y:C.y,z:C.z,yaw:C.yaw,pitch:C.pitch},[C.x,C.z,C.yaw]=n,C.pitch=-.08,C.jump=C.vy=C.speed=0):C.seated&&(Object.assign(C,C.seated),C.seated=null,Ji=C.y,Or.stop())}function r1(){Uo=!0}function Km(){let n=document.createElement("a");n.download="湘行_"+C.campus+"_"+C.place+"_"+Date.now()+".png",n.href=Pr.toDataURL("image/png"),document.body.appendChild(n),n.click(),n.remove(),C.shutter=1,Uo=!1}function Xl(n,t,e=.224){if(Ve){let[r,s,o,a]=Ve.bounds;if(n<r||n>s||t<o||t>a)return!1;for(let[c,l,h,u]of Ve.boxes)if(n>c-e&&n<l+e&&t>h-e&&t<u+e)return!1;return!0}let i=r=>Math.abs(r-C.y)<.455+Math.min(.29,C.jump*.53);return i(Oe.ground(n,t))&&i(Oe.ground(n+e,t))&&i(Oe.ground(n-e,t))&&i(Oe.ground(n,t+e))&&i(Oe.ground(n,t-e))}var Ys=(...n)=>n.some(t=>Pa.has(t)),Vl=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),y_=n=>Math.atan2(Rr(n),ur(n)),Ji=0,s1=0;function v_(n){if(C.seated||C.lap?.elapsed<0)return;let t=(Ys("KeyW","ArrowUp")?1:0)-(Ys("KeyS","ArrowDown")?1:0),e=(Ys("KeyD","ArrowRight")?1:0)-(Ys("KeyA","ArrowLeft")?1:0),i=0,r=0;if(C.turn=Vl(C.turn,e,8,n),C.ride){C.velocity=Vl(C.velocity,Ys("Space")?0:t*(t>0?13.8:4.1),Ys("Space")?10:t?1.38:2.05,n);let l=C.turn*(C.velocity<-.1?1:-1)*n*(1.37+.78/(1+Math.abs(C.velocity)));C.yaw+=l,C.drive=C.yaw,i=-Rr(C.drive)*C.velocity,r=-ur(C.drive)*C.velocity}else{let l=Ys("ShiftLeft","ShiftRight"),h=Ve?l?4.4:2.82:l?C.boost>0?9.6:6.75:3.54,u=(ql?.52:1)*h/Math.max(1,Math.hypot(t,e));i=(-Rr(C.yaw)*t+ur(C.yaw)*e)*u,r=(-ur(C.yaw)*t-Rr(C.yaw)*e)*u,C.vy-=16.3*n,C.jump+=C.vy*n,C.jump<0&&(C.jump=C.vy=0)}let s=Math.max(1,Math.ceil(Math.hypot(i,r)*n/.165)),o=C.x,a=C.z;for(let l=0;l<s;l++){let h=C.x+i*n/s,u=C.z+r*n/s;(!C.rush||Ir.pass(h,C.z))&&Xl(h,C.z,C.ride?.31:.209)&&(C.x=h),(!C.rush||Ir.pass(C.x,u))&&Xl(C.x,u,C.ride?.31:.209)&&(C.z=u),C.y=Ve?0:Oe.ground(C.x,C.z)}let c=Math.hypot(C.x-o,C.z-a);C.ride&&c<Math.abs(C.velocity)*n*.38&&(C.velocity*=.62),C.speed=Vl(C.speed,c/Math.max(.001,n),17,n),s1+=n*C.speed*2.85,Ji=Vl(Ji,C.y,18,n)}function __(n){C.aim=Vl(C.aim,ql&&!C.ride&&C.item>0?1:0,16,n);let t=C.seated?1.17:C.ride?1.51:1.64,e=Ji+t+C.jump,i=fh(C.pitch+C.kick*.018,-1.33,1.33),r=C.first&&!C.ride&&C.jump===0?.023*Rr(s1)*Math.min(1,C.speed*.3):0;if(je.position.set(C.x,e+r,C.z),je.rotation.set(i,C.yaw,C.ride?-C.turn*C.speed*.003:0,"YXZ"),!C.first&&C.item!==4){let o=(Ve?2.22:C.ride?4.76:C.seated?.outdoor?3.15:3.63)-C.aim*.98,a=C.yaw,c=.16;for(;c<o;c+=.115){let l=C.x+Rr(a)*c*ur(i),h=C.z+ur(a)*c*ur(i);if(!C.seated?.outdoor&&!Xl(l,h,.126))break}if(c=Math.max(.14,c-.14),Ve&&(c=Math.min(c,Math.max(.18,(({class:3.88,cafe:3.98,library:Ve.cameraCeiling?.(C.x,C.z)??6.7,range:5.01}[C.room]??4)-e)/Math.max(.01,.27-Rr(i))))),je.position.x+=Rr(a)*c*ur(i),je.position.y+=c*(.27-Rr(i)),je.position.z+=ur(a)*c*ur(i),je.position.y=Math.max(je.position.y,C.y+.37),C.seated?.outdoor&&(je.position.y+=.34),je.rotation.x=i-(C.room==="range"&&(C.item===2||C.item===3)?Math.atan2(.27*c,19+c):.169),(C.item===2||C.item===3)&&C.room!=="range"&&c>.65){let l=.455*Math.min(1,c/1.65),h=je.position.x+ur(a)*l,u=je.position.z-Rr(a)*l;Xl(h,u,.177)&&(je.position.x=h,je.position.z=u)}ms.visible=c>.53}else ms.visible=!1;if(je.fov=C.item===4?C.photoFov=hh*(1-.46*C.aim):66+C.speed*(C.ride?.68:.29)-C.aim*22,C.seated?.outdoor&&!C.first&&C.item!==4&&(je.fov=58),C.storyDialog&&C.panel==="dialog"){let s=C.storyDialog.x-C.x,o=C.storyDialog.z-C.z;je.rotation.set(-.33,Math.atan2(-s,-o)-.3,0,"YXZ"),je.fov=53}je.updateProjectionMatrix(),je.updateMatrixWorld()}function xh(){C.nav&&mn(C,C.nav)<(C.nav.to?2:4.3)&&!Ve&&(Yn("到达 "+C.nav.name),C.nav=null,$n("bell"));let n=1/0,t=null,e=(i,r,s,o)=>{o<n&&(n=o,t={kind:i,p:r,label:s})};if(C.seated)e("up",null,C.seated.outdoor?"起身　·　K 留影":"起身",0);else if(C.ride)e("down",null,"停车下车",0);else if(Ve)for(let i of Ve.spots){let r=mn(C,i);r>i.r||i.kind==="shoot"&&C.round||e("indoor",i,i.label,r+(i.kind==="exit"?.48:0))}else{let i=Zi.places[0],r=1/0;for(let u of Zi.places){let p=mn(C,u);p<r&&(i=u,r=p)}C.nearest=i,C.place=i.name;let[s,o]=i.door,a=Math.hypot(C.x-s,C.z-o),c=C.id==="xiaoxiang"&&i.type==="library",l=c?"图书馆西门":hs[i.type];l&&(a<(c?7.2:5.7)||r<5.5)?e("building",i,"进入"+l,r<1.49?-.1:2.66):r<18&&!i.collected&&e("walk",i,"收集地标印章",3.1),Or.target(e);let h=u=>((C.x-u.x)*Rr(C.yaw)+(C.z-u.z)*ur(C.yaw))/Math.max(.001,mn(C,u));for(let u of Lr.bikes)u.active&&mn(C,u)<(u.owner?3.9:3.15)&&h(u)>-.62&&e("bike",u,u.owner?"抢下电瓶车":"骑电瓶车",mn(C,u)*.51+.52*(1-h(u)));for(let u of Lr.list)u.active&&!u.bike&&mn(C,u)<3.1&&h(u)>.35&&e("person",u,"和"+u.name+"交谈",mn(C,u)*.75+.41*(1-h(u)))}if(C.ride){let i=Zi.places.reduce((r,s)=>mn(C,r)<mn(C,s)?r:s);C.nearest=i,C.place=i.name}if(C.target=t,C.prompt=t?.label||"",C.lap&&(C.prompt="",C.target=null),C.objective=ph.valid()?C.lap?"按 J 结束计时赛":"按 J 参加环场计时赛":C.quest?C.quest.text:C.boost>0?"活力加速　"+Math.ceil(C.boost)+" s":"",C.street&&(C.place=C.street,C.objective=C.roadText),C.storyText&&!C.lap&&!C.street&&(C.objective=C.storyText),C.focus=null,C.nav&&!C.street&&!Ve){let i=C.nav,r=mn(C,i),s=new X(i.x,Oe.ground(i.x,i.z)+2.8,i.z).project(je);(s.z>1||s.z<0)&&(s.x=y_(Math.atan2(C.x-i.x,C.z-i.z)-C.yaw)>0?-1:1,s.y=0),C.focus={x:innerWidth*(1+s.x)/2,y:innerHeight*(1-s.y)/2,label:i.name,distance:r}}}function b_(n){if(hr||n.ctrlKey||n.metaKey||n.altKey)return;let t=n.code;if((t==="Tab"||t==="Space"||t.startsWith("Arrow"))&&n.preventDefault(),!n.repeat){if(Ra.start(),t==="Escape"){Ks(),C.panel&&Ia();return}if(t==="KeyH"||t==="Tab"||t==="KeyM"){gd(t==="KeyH"?"help":t==="Tab"?"settings":"map");return}if(!C.panel){if(t==="KeyP"){ko("playmenu");return}if(t==="KeyL"){ko("sky");return}if(Pa.add(t),t==="KeyK"){r1(),$n("snap");return}if(!(C.sky&&!["KeyN","KeyT"].includes(t))&&!(C.rush&&(t==="KeyE"&&Ir.interact(),t==="KeyX"&&Ir.cancel(),t==="KeyB"&&(Ir.bell(),$n("bell")),!["KeyF","KeyN","KeyV","KeyT","KeyC"].includes(t)))&&(t==="Space"&&!C.ride&&!C.jump&&!C.seated&&(C.vy=5.65,C.jump=.01),t==="KeyJ"&&ph.ask(),t==="KeyE"&&!C.lap&&(xh(),Si.action()),t==="KeyG"&&!C.lap&&Yl(),t==="KeyF"&&(C.flashlight=!C.flashlight,$n("click")),t==="KeyV"&&ko("view"),t==="KeyC"&&(C.visible=!C.visible,ti.visible(C.visible)),t==="KeyX"&&Ve&&Bo(),(t==="KeyQ"||t==="Digit0")&&Si.choose(0),/^Digit[1-5]$/.test(t)&&Si.choose(+t.slice(-1)),t==="KeyR"&&Si.reload(),t==="KeyB"&&C.ride&&$n("bell"),t==="KeyT"&&(C.cycle=!C.cycle,Yn(C.cycle?"时间流动　·　10 分钟一昼夜":"已定格时刻"),fr()),t==="KeyN")){let e=Object.keys(Qm);ko("weather",e[(e.indexOf(C.weather)+1)%e.length]),Yn(C.weather)}}}}addEventListener("keydown",b_);addEventListener("keyup",n=>Pa.delete(n.code));addEventListener("blur",Ks);document.addEventListener("visibilitychange",()=>{e1=document.hidden,Ks()});document.addEventListener("pointerlockchange",()=>{C.locked=document.pointerLockElement===Pr,C.locked||Ks()});Pr.addEventListener("contextmenu",n=>n.preventDefault());Pr.addEventListener("wheel",n=>{hr||C.item!==4||C.panel||(n.preventDefault(),hh=fh(hh*Math.exp(n.deltaY*(n.deltaMode===1?.027:.0014)),13,79))},{passive:!1});Pr.addEventListener("mousedown",n=>{if(!(C.sky||C.panel||hr)){if(Ra.start(),!C.locked){Pr.requestPointerLock?.()?.catch(()=>{}),n.button===0&&[1,2,3,4].includes(C.item)&&(Gl=!0,Si.use());return}n.button===2&&(ql=!0),n.button===0&&!C.ride&&(Gl=!0,Si.use())}});addEventListener("mouseup",n=>{n.button===0&&(Gl=!1),n.button===2&&(ql=!1)});document.addEventListener("mousemove",n=>{if(C.sky||C.panel||hr||!C.locked&&!(C.ride&&n.buttons&1))return;let t=.00214*(1-.49*C.aim)*(C.item===4?hh/66:1);C.yaw-=n.movementX*t,C.ride&&(C.drive=C.yaw,Ys("KeyA","KeyD","ArrowLeft","ArrowRight")||(C.turn=0)),C.pitch=fh(C.pitch-n.movementY*t,-1.39,1.39)});var Jm=[0,0,0],dd=0,pd=0,md=0,ci=0,Ca=0,ch=0;function Sd(n,t=!1){if(!Oe)return;_d&&x_();let e=vd(),i=C.panel?0:n;if(C.cycle&&i&&(C.hour=(C.hour+i*.04)%24),C.sky){ci+=i,Br.update(i);let{night:l,wind:h,snow:u}=$s.update({...C,quality:e},ci,n);Oe.update(C.x,C.z,e,ci,l,u,h),gs.update(e,ci,l,u,h),Or.update(0,ci),Br.prepare(e),$s.U.reflecting.value=0,ms.visible=Do.visible=!1,Ki.shadowMap.needsUpdate=Ca%4===0,Ki.render(ui,je),Uo&&(Km(),C.shutter=0,Yn("已保存航拍画面")),ti.update(C),Ra.update(C,n,ci),Ca++;return}t||(ci+=i,Si.update(i),i&&v_(i)),gs.update(e,ci,...Jm),Or.update(i,ci),__(n),Gl&&i&&Si.use(!0);let{night:r,wind:s,snow:o,rain:a}=$s.update({...C,quality:e},ci,n);Jm=[r,o,s],Ve?Ve.update(ci,i,C.hour):Oe.update(C.x,C.z,e,ci,r,o,s),Lr.update(C,i,ci,Oe,Ve),ph.update(i,ci),xh(),C.rush&&Ir.update(i,ci);let c={time:ci,dt:i,speed:C.speed,ride:C.ride,run:C.speed>4,turn:C.turn,item:C.item,kick:C.kick,aim:Math.max(C.aim,C.drinking||0),reload:C.reload,sit:!!C.seated,jump:C.jump>.04,fov:je.fov};if(ms.position.set(C.x,Ji+C.jump,C.z),ms.rotation.y=C.ride?C.drive:C.seated?.outdoor?Or.hill.yaw:C.yaw,ms.userData.animate(c),Do.userData.animate(c),Do.visible=!1,!Ve&&e){let l={yuelu:C.z<0?11.6:1.87,lunan:-.51,tianxin:-.3,xinglin:-.2,xiaoxiang:-1.2}[C.id],h=l!=null&&Math.abs(C.y-l)<2.45;a||h?$s.reflect(a?C.y:l,e,Oe):$s.U.reflecting.value=0}else $s.U.reflecting.value=0;Do.visible=C.first&&!Uo&&C.item!==4,Si.frameFX(i,Uo),C.shutter=Math.max(0,(C.shutter||0)-n*3.6),C.item!==1?(C.scan=null,uh=0):(uh-=n)<=0&&(C.scan=yd(),uh=.065),Ki.shadowMap.needsUpdate=t||!!Ve||Ca%(e===2?2:4)===0,Ki.render(ui,je),Uo&&Km(),ti.update(C.panel==="map"&&Ve?{...C,...dh}:C),Ra.update(C,n,ci),Ca++}function xd(n){if(window.verify?.manual){md=n,requestAnimationFrame(xd);return}let t=Math.min(.064,(n-md)*.001||.016);md=n,!hr&&!e1&&(!C.panel||Ca%3===0||C.panel==="settings"?(Sd(t),dd++):Ca++,n-pd>1400&&(C.fps=Math.round(dd*1e3/(n-pd)),pd=n,dd=0,!C.panel&&vd()===1&&(C.fps<37?ch++:ch=0,ch>=2&&Zs>.7&&(Zs=Math.max(.69,Zs-.105),ch=0,Wl()),C.fps>58&&Zs<1&&(Zs=Math.min(1,Zs+.043),Wl())))),requestAnimationFrame(xd)}Ki.shadowMap.autoUpdate=!1;addEventListener("pagehide",fr);Pr.addEventListener("webglcontextlost",n=>{n.preventDefault(),fr(),showError("显卡上下文丢失，请按 Ctrl+R 重载后切换至流畅画质。")});M_()&&(window.verify={s:C,sky:Br,links:gs,rush:Ir,stroll:Or,trace:yd,keys:Pa,command:ko,act:Si,crowd:Lr,camera:je,hero:ms,hands:Do,renderer:Ki,controls:xh,pass:Xl,draw:Sd,travel:zr,leave:Bo,ride:Yl,enter:bd,inside:()=>Ve,zone:()=>Oe,ready:()=>!hr});function M_(){return new URLSearchParams(window.location.search).has("verify")}var jm=Hi.find(n=>n.id===No.id)||Hi[0];zr(jm,jm.places[No.index]?No.index:0).then(()=>requestAnimationFrame(xd));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
