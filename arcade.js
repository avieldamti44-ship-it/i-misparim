(()=>{var Dd=0,$h=1,Ud=2;var _u=1,Hs=2,Li=3,Qi=0,on=1,Me=2,vi=0,ar=1,xn=2,Jh=3,Kh=4,Nd=5,Es=100,Hd=101,zd=102,Fd=103,Bd=104,kd=200,Od=201,Gd=202,Vd=203,jl=204,Ql=205,Wd=206,qd=207,Xd=208,Yd=209,Zd=210,$d=211,Jd=212,Kd=213,jd=214,tc=0,ec=1,nc=2,fr=3,ic=4,sc=5,rc=6,oc=7,Mu=0,Qd=1,tp=2,Ki=0,yh=1,_h=2,Mh=3,di=4,ep=5,Eh=6,bh=7,jh="attached",np="detached",Eu=300,ur=301,dr=302,Ni=303,ac=304,Fa=306,mn=1e3,Ss=1001,lc=1002,Pn=1003,ip=1004;var So=1005;var xi=1006,pl=1007;var Ts=1008;var Hi=1009,bu=1010,wu=1011,Kr=1012,wh=1013,Rs=1014,ci=1015,Ln=1016,Sh=1017,Th=1018,pr=1020,Su=35902,Tu=1021,Ru=1022,Kn=1023,Au=1024,Cu=1025,lr=1026,mr=1027,Rh=1028,Ah=1029,Pu=1030,Ch=1031;var Ph=1033,na=33776,ia=33777,sa=33778,ra=33779,cc=35840,hc=35841,fc=35842,uc=35843,dc=36196,pc=37492,mc=37496,gc=37808,xc=37809,vc=37810,yc=37811,_c=37812,Mc=37813,Ec=37814,bc=37815,wc=37816,Sc=37817,Tc=37818,Rc=37819,Ac=37820,Cc=37821,oa=36492,Pc=36494,Ic=36495,Iu=36283,Lc=36284,Dc=36285,Uc=36286;var aa=2300,Nc=2301,ml=2302,Qh=2400,tf=2401,ef=2402;var sp=3200,Ih=3201;var Lu=0,rp=1,Ji="",ke="srgb",Mr="srgb-linear",Ba="linear",Be="srgb";var Ws=7680;var nf=519,op=512,ap=513,lp=514,Du=515,cp=516,hp=517,fp=518,up=519,sf=35044;var rf="300 es",Di=2e3,la=2001,ts=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gl=Math.PI/180,ca=180/Math.PI;function zs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function pn(i,t,e){return Math.max(t,Math.min(e,i))}function dp(i,t){return(i%t+t)%t}function xl(i,t,e){return(1-e)*i+e*t}function zr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var It=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ee=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],v=s[0],g=s[3],p=s[6],b=s[1],x=s[4],_=s[7],T=s[2],C=s[5],E=s[8];return r[0]=o*v+a*b+l*T,r[3]=o*g+a*x+l*C,r[6]=o*p+a*_+l*E,r[1]=c*v+h*b+f*T,r[4]=c*g+h*x+f*C,r[7]=c*p+h*_+f*E,r[2]=u*v+d*b+m*T,r[5]=u*g+d*x+m*C,r[8]=u*p+d*_+m*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,m=e*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(vl.makeScale(t,e)),this}rotate(t){return this.premultiply(vl.makeRotation(-t)),this}translate(t,e){return this.premultiply(vl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vl=new Ee;function Uu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ha(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pp(){let i=ha("canvas");return i.style.display="block",i}var of={};function Xr(i){i in of||(of[i]=!0,console.warn(i))}function mp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function gp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function xp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ce={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Be&&(i.r=Ui(i.r),i.g=Ui(i.g),i.b=Ui(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Be&&(i.r=cr(i.r),i.g=cr(i.g),i.b=cr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ji?Ba:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var af=[.64,.33,.3,.6,.15,.06],lf=[.2126,.7152,.0722],cf=[.3127,.329],hf=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ff=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ce.define({[Mr]:{primaries:af,whitePoint:cf,transfer:Ba,toXYZ:hf,fromXYZ:ff,luminanceCoefficients:lf,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:af,whitePoint:cf,transfer:Be,toXYZ:hf,fromXYZ:ff,luminanceCoefficients:lf,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}});var qs,Hc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{qs===void 0&&(qs=ha("canvas")),qs.width=t.width,qs.height=t.height;let n=qs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=qs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ha("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ui(e[n]/255)*255):e[n]=Ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vp=0,fa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=zs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yl(s[o].image)):r.push(yl(s[o]))}else r=yl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function yl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yp=0,En=class i extends ts{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ss,s=Ss,r=xi,o=Ts,a=Kn,l=Hi,c=i.DEFAULT_ANISOTROPY,h=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=zs(),this.name="",this.source=new fa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mn:t.x=t.x-Math.floor(t.x);break;case Ss:t.x=t.x<0?0:1;break;case lc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mn:t.y=t.y-Math.floor(t.y);break;case Ss:t.y=t.y<0?0:1;break;case lc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Eu;En.DEFAULT_ANISOTROPY=1;var He=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,_=(d+1)/2,T=(p+1)/2,C=(h+u)/4,E=(f+v)/4,P=(m+g)/4;return x>_&&x>T?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=C/n,r=E/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=C/s,r=P/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=E/r,s=P/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(f-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zc=class extends ts{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new En(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new fa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends zc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ua=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fc=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(f!==v||l!==u||c!==d||h!==m){let g=1-a,p=l*u+c*d+h*m+f*v,b=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let T=Math.sqrt(x),C=Math.atan2(T,p*b);g=Math.sin(g*C)/T,a=Math.sin(a*C)/T}let _=a*b;if(l=l*g+u*_,c=c*g+d*_,h=h*g+m*_,f=f*g+v*_,g===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=T,c*=T,h*=T,f*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-a*d,t[e+2]=c*m+h*d+a*u-l*f,t[e+3]=h*m-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _l.copy(this).projectOnVector(t),this.sub(_l)}reflect(t){return this.sub(_l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_l=new B,uf=new Hn,yi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),To.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),To.copy(n.boundingBox)),To.applyMatrix4(t.matrixWorld),this.union(To)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fr),Ro.subVectors(this.max,Fr),Xs.subVectors(t.a,Fr),Ys.subVectors(t.b,Fr),Zs.subVectors(t.c,Fr),Wi.subVectors(Ys,Xs),qi.subVectors(Zs,Ys),ms.subVectors(Xs,Zs);let e=[0,-Wi.z,Wi.y,0,-qi.z,qi.y,0,-ms.z,ms.y,Wi.z,0,-Wi.x,qi.z,0,-qi.x,ms.z,0,-ms.x,-Wi.y,Wi.x,0,-qi.y,qi.x,0,-ms.y,ms.x,0];return!Ml(e,Xs,Ys,Zs,Ro)||(e=[1,0,0,0,1,0,0,0,1],!Ml(e,Xs,Ys,Zs,Ro))?!1:(Ao.crossVectors(Wi,qi),e=[Ao.x,Ao.y,Ao.z],Ml(e,Xs,Ys,Zs,Ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ri=[new B,new B,new B,new B,new B,new B,new B,new B],oi=new B,To=new yi,Xs=new B,Ys=new B,Zs=new B,Wi=new B,qi=new B,ms=new B,Fr=new B,Ro=new B,Ao=new B,gs=new B;function Ml(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gs.fromArray(i,r);let a=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=t.dot(gs),c=e.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var _p=new yi,Br=new B,El=new B,hi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_p.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Br.subVectors(t,this.center);let e=Br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(El.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Br.copy(t.center).add(El)),this.expandByPoint(Br.copy(t.center).sub(El))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ai=new B,bl=new B,Co=new B,Xi=new B,wl=new B,Po=new B,Sl=new B,As=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){bl.copy(t).add(e).multiplyScalar(.5),Co.copy(e).sub(t).normalize(),Xi.copy(this.origin).sub(bl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Co),a=Xi.dot(this.direction),l=-Xi.dot(Co),c=Xi.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let v=1/h;f*=v,u*=v,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(bl).addScaledVector(Co,u),d}intersectSphere(t,e){Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,s,r){wl.subVectors(e,t),Po.subVectors(n,t),Sl.crossVectors(wl,Po);let o=this.direction.dot(Sl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xi.subVectors(this.origin,t);let l=a*this.direction.dot(Po.crossVectors(Xi,Po));if(l<0)return null;let c=a*this.direction.dot(wl.cross(Xi));if(c<0||l+c>o)return null;let h=-a*Xi.dot(Sl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,m,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,m,v,g)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,m,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/$s.setFromMatrixColumn(t,0).length(),r=1/$s.setFromMatrixColumn(t,1).length(),o=1/$s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,m=a*h,v=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,m=c*h,v=c*f;e[0]=u+v*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,m=c*h,v=c*f;e[0]=u-v*a,e[4]=-o*f,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,m=a*h,v=a*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=v-u*f,e[8]=m*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-v*f}else if(t.order==="XZY"){let u=o*l,d=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=o*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=a*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mp,t,Ep)}lookAt(t,e,n){let s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),Yi.crossVectors(n,On),Yi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Yi.crossVectors(n,On)),Yi.normalize(),Io.crossVectors(On,Yi),s[0]=Yi.x,s[4]=Io.x,s[8]=On.x,s[1]=Yi.y,s[5]=Io.y,s[9]=On.y,s[2]=Yi.z,s[6]=Io.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],b=n[3],x=n[7],_=n[11],T=n[15],C=s[0],E=s[4],P=s[8],w=s[12],y=s[1],I=s[5],q=s[9],R=s[13],J=s[2],ut=s[6],U=s[10],wt=s[14],at=s[3],St=s[7],Bt=s[11],kt=s[15];return r[0]=o*C+a*y+l*J+c*at,r[4]=o*E+a*I+l*ut+c*St,r[8]=o*P+a*q+l*U+c*Bt,r[12]=o*w+a*R+l*wt+c*kt,r[1]=h*C+f*y+u*J+d*at,r[5]=h*E+f*I+u*ut+d*St,r[9]=h*P+f*q+u*U+d*Bt,r[13]=h*w+f*R+u*wt+d*kt,r[2]=m*C+v*y+g*J+p*at,r[6]=m*E+v*I+g*ut+p*St,r[10]=m*P+v*q+g*U+p*Bt,r[14]=m*w+v*R+g*wt+p*kt,r[3]=b*C+x*y+_*J+T*at,r[7]=b*E+x*I+_*ut+T*St,r[11]=b*P+x*q+_*U+T*Bt,r[15]=b*w+x*R+_*wt+T*kt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*l*f-s*c*f-r*a*u+n*c*u+s*a*d-n*l*d)+v*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+g*(+e*c*f-e*a*d-r*o*f+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*f+e*a*u+s*o*f-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],b=f*g*c-v*u*c+v*l*d-a*g*d-f*l*p+a*u*p,x=m*u*c-h*g*c-m*l*d+o*g*d+h*l*p-o*u*p,_=h*v*c-m*f*c+m*a*d-o*v*d-h*a*p+o*f*p,T=m*f*l-h*v*l-m*a*u+o*v*u+h*a*g-o*f*g,C=e*b+n*x+s*_+r*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/C;return t[0]=b*E,t[1]=(v*u*r-f*g*r-v*s*d+n*g*d+f*s*p-n*u*p)*E,t[2]=(a*g*r-v*l*r+v*s*c-n*g*c-a*s*p+n*l*p)*E,t[3]=(f*l*r-a*u*r-f*s*c+n*u*c+a*s*d-n*l*d)*E,t[4]=x*E,t[5]=(h*g*r-m*u*r+m*s*d-e*g*d-h*s*p+e*u*p)*E,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*E,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*d+e*l*d)*E,t[8]=_*E,t[9]=(m*f*r-h*v*r-m*n*d+e*v*d+h*n*p-e*f*p)*E,t[10]=(o*v*r-m*a*r+m*n*c-e*v*c-o*n*p+e*a*p)*E,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*d-e*a*d)*E,t[12]=T*E,t[13]=(h*v*s-m*f*s+m*n*u-e*v*u-h*n*g+e*f*g)*E,t[14]=(m*a*s-o*v*s-m*n*l+e*v*l+o*n*g-e*a*g)*E,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*u+e*a*u)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,m=r*f,v=o*h,g=o*f,p=a*f,b=l*c,x=l*h,_=l*f,T=n.x,C=n.y,E=n.z;return s[0]=(1-(v+p))*T,s[1]=(d+_)*T,s[2]=(m-x)*T,s[3]=0,s[4]=(d-_)*C,s[5]=(1-(u+p))*C,s[6]=(g+b)*C,s[7]=0,s[8]=(m+x)*E,s[9]=(g-b)*E,s[10]=(1-(u+v))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=$s.set(s[0],s[1],s[2]).length(),o=$s.set(s[4],s[5],s[6]).length(),a=$s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ai.copy(this);let c=1/r,h=1/o,f=1/a;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=f,ai.elements[9]*=f,ai.elements[10]*=f,e.setFromRotationMatrix(ai),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Di){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,m;if(a===Di)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===la)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Di){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*c,d=(n+s)*h,m,v;if(a===Di)m=(o+r)*f,v=-2*f;else if(a===la)m=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$s=new B,ai=new fe,Mp=new B(0,0,0),Ep=new B(1,1,1),Yi=new B,Io=new B,On=new B,df=new fe,pf=new Hn,jn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(pn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return df.makeRotationFromQuaternion(t),this.setFromRotationMatrix(df,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pf.setFromEuler(this),this.setFromQuaternion(pf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bp=0,mf=new B,Js=new Hn,Ci=new fe,Lo=new B,kr=new B,wp=new B,Sp=new Hn,gf=new B(1,0,0),xf=new B(0,1,0),vf=new B(0,0,1),yf={type:"added"},Tp={type:"removed"},Ks={type:"childadded",child:null},Tl={type:"childremoved",child:null},an=class i extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new jn,n=new Hn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Ee}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.multiply(Js),this}rotateOnWorldAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.premultiply(Js),this}rotateX(t){return this.rotateOnAxis(gf,t)}rotateY(t){return this.rotateOnAxis(xf,t)}rotateZ(t){return this.rotateOnAxis(vf,t)}translateOnAxis(t,e){return mf.copy(t).applyQuaternion(this.quaternion),this.position.add(mf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gf,t)}translateY(t){return this.translateOnAxis(xf,t)}translateZ(t){return this.translateOnAxis(vf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lo.copy(t):Lo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(kr,Lo,this.up):Ci.lookAt(Lo,kr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(Ci),this.quaternion.premultiply(Js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yf),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tp),Tl.child=t,this.dispatchEvent(Tl),Tl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yf),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,t,wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,Sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};an.DEFAULT_UP=new B(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new B,Pi=new B,Rl=new B,Ii=new B,js=new B,Qs=new B,_f=new B,Al=new B,Cl=new B,Pl=new B,Il=new He,Ll=new He,Dl=new He,bs=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){li.subVectors(s,e),Pi.subVectors(n,e),Rl.subVectors(t,e);let o=li.dot(li),a=li.dot(Pi),l=li.dot(Rl),c=Pi.dot(Pi),h=Pi.dot(Rl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(o,Ii.y),l.addScaledVector(a,Ii.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Il.setScalar(0),Ll.setScalar(0),Dl.setScalar(0),Il.fromBufferAttribute(t,e),Ll.fromBufferAttribute(t,n),Dl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Il,r.x),o.addScaledVector(Ll,r.y),o.addScaledVector(Dl,r.z),o}static isFrontFacing(t,e,n,s){return li.subVectors(n,e),Pi.subVectors(t,e),li.cross(Pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),li.cross(Pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;js.subVectors(s,n),Qs.subVectors(r,n),Al.subVectors(t,n);let l=js.dot(Al),c=Qs.dot(Al);if(l<=0&&c<=0)return e.copy(n);Cl.subVectors(t,s);let h=js.dot(Cl),f=Qs.dot(Cl);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(js,o);Pl.subVectors(t,r);let d=js.dot(Pl),m=Qs.dot(Pl);if(m>=0&&d<=m)return e.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Qs,a);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return _f.subVectors(r,s),a=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(_f,a);let p=1/(g+v+u);return o=v*p,a=u*p,e.copy(n).addScaledVector(js,o).addScaledVector(Qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},Do={h:0,s:0,l:0};function Ul(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ce.workingColorSpace){if(t=dp(t,1),e=pn(e,0,1),n=pn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ul(o,r,t+1/3),this.g=Ul(o,r,t),this.b=Ul(o,r,t-1/3)}return Ce.toWorkingColorSpace(this,s),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=Nu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return Ce.fromWorkingColorSpace(Mn.copy(this),t),Math.round(pn(Mn.r*255,0,255))*65536+Math.round(pn(Mn.g*255,0,255))*256+Math.round(pn(Mn.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.fromWorkingColorSpace(Mn.copy(this),e);let n=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.fromWorkingColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=ke){Ce.fromWorkingColorSpace(Mn.copy(this),t);let e=Mn.r,n=Mn.g,s=Mn.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zi),this.setHSL(Zi.h+t,Zi.s+e,Zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zi),t.getHSL(Do);let n=xl(Zi.h,Do.h,e),s=xl(Zi.s,Do.s,e),r=xl(Zi.l,Do.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Dt;Dt.NAMES=Nu;var Rp=0,_i=class extends ts{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=zs(),this.name="",this.blending=ar,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jl,this.blendDst=Ql,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ar&&(n.blending=this.blending),this.side!==Qi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ql&&(n.blendDst=this.blendDst),this.blendEquation!==Es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ue=class extends _i{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Mu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var rn=new B,Uo=new It,we=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sf,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Uo.fromBufferAttribute(this,e),Uo.applyMatrix3(t),this.setXY(e,Uo.x,Uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=zr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Un(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array),s=Un(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array),s=Un(s,this.array),r=Un(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sf&&(t.usage=this.usage),t}};var da=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pa=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ap=0,Jn=new fe,Nl=new an,tr=new B,Gn=new yi,Or=new yi,dn=new B,Se=class i extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uu(t)?pa:da)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,n){return Jn.makeTranslation(t,e,n),this.applyMatrix4(Jn),this}scale(t,e,n){return Jn.makeScale(t,e,n),this.applyMatrix4(Jn),this}lookAt(t){return Nl.lookAt(t),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Or.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(Gn.min,Or.min),Gn.expandByPoint(dn),dn.addVectors(Gn.max,Or.max),Gn.expandByPoint(dn)):(Gn.expandByPoint(Or.min),Gn.expandByPoint(Or.max))}Gn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(dn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)dn.fromBufferAttribute(a,c),l&&(tr.fromBufferAttribute(t,c),dn.add(tr)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new B,l[P]=new B;let c=new B,h=new B,f=new B,u=new It,d=new It,m=new It,v=new B,g=new B;function p(P,w,y){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,y),u.fromBufferAttribute(r,P),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,y),h.sub(c),f.sub(c),d.sub(u),m.sub(u);let I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(I),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(I),a[P].add(v),a[w].add(v),a[y].add(v),l[P].add(g),l[w].add(g),l[y].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,w=b.length;P<w;++P){let y=b[P],I=y.start,q=y.count;for(let R=I,J=I+q;R<J;R+=3)p(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let x=new B,_=new B,T=new B,C=new B;function E(P){T.fromBufferAttribute(s,P),C.copy(T);let w=a[P];x.copy(w),x.sub(T.multiplyScalar(T.dot(w))).normalize(),_.crossVectors(C,w);let I=_.dot(l[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,I)}for(let P=0,w=b.length;P<w;++P){let y=b[P],I=y.start,q=y.count;for(let R=I,J=I+q;R<J;R+=3)E(t.getX(R+0)),E(t.getX(R+1)),E(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,f=new B;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new we(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mf=new fe,xs=new As,No=new hi,Ef=new B,Ho=new B,zo=new B,Fo=new B,Hl=new B,Bo=new B,bf=new B,ko=new B,mt=class extends an{constructor(t=new Se,e=new ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Bo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Hl.fromBufferAttribute(f,t),o?Bo.addScaledVector(Hl,h):Bo.addScaledVector(Hl.sub(e),h))}e.add(Bo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(No.containsPoint(xs.origin)===!1&&(xs.intersectSphere(No,Ef)===null||xs.origin.distanceToSquared(Ef)>(t.far-t.near)**2))&&(Mf.copy(r).invert(),xs.copy(t.ray).applyMatrix4(Mf),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=b,T=x;_<T;_+=3){let C=a.getX(_),E=a.getX(_+1),P=a.getX(_+2);s=Oo(this,p,t,n,c,h,f,C,E,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let b=a.getX(g),x=a.getX(g+1),_=a.getX(g+2);s=Oo(this,o,t,n,c,h,f,b,x,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=b,T=x;_<T;_+=3){let C=_,E=_+1,P=_+2;s=Oo(this,p,t,n,c,h,f,C,E,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let b=g,x=g+1,_=g+2;s=Oo(this,o,t,n,c,h,f,b,x,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Cp(i,t,e,n,s,r,o,a){let l;if(t.side===on?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Qi,a),l===null)return null;ko.copy(a),ko.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ko);return c<e.near||c>e.far?null:{distance:c,point:ko.clone(),object:i}}function Oo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ho),i.getVertexPosition(l,zo),i.getVertexPosition(c,Fo);let h=Cp(i,t,e,n,Ho,zo,Fo,bf);if(h){let f=new B;bs.getBarycoord(bf,Ho,zo,Fo,f),s&&(h.uv=bs.getInterpolatedAttribute(s,a,l,c,f,new It)),r&&(h.uv1=bs.getInterpolatedAttribute(r,a,l,c,f,new It)),o&&(h.normal=bs.getInterpolatedAttribute(o,a,l,c,f,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new B,materialIndex:0};bs.getNormal(Ho,zo,Fo,u.normal),h.face=u,h.barycoord=f}return h}var Pe=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(f,2));function m(v,g,p,b,x,_,T,C,E,P,w){let y=_/E,I=T/P,q=_/2,R=T/2,J=C/2,ut=E+1,U=P+1,wt=0,at=0,St=new B;for(let Bt=0;Bt<U;Bt++){let kt=Bt*I-R;for(let $t=0;$t<ut;$t++){let Tt=$t*y-q;St[v]=Tt*b,St[g]=kt*x,St[p]=J,c.push(St.x,St.y,St.z),St[v]=0,St[g]=0,St[p]=C>0?1:-1,h.push(St.x,St.y,St.z),f.push($t/E),f.push(1-Bt/P),wt+=1}}for(let Bt=0;Bt<P;Bt++)for(let kt=0;kt<E;kt++){let $t=u+kt+ut*Bt,Tt=u+kt+ut*(Bt+1),G=u+(kt+1)+ut*(Bt+1),st=u+(kt+1)+ut*Bt;l.push($t,Tt,st),l.push(Tt,G,st),at+=6}a.addGroup(d,at,w),d+=at,u+=wt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function gr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Cn(i){let t={};for(let e=0;e<i.length;e++){let n=gr(i[e]);for(let s in n)t[s]=n[s]}return t}function Pp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var es={clone:gr,merge:Cn},Ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ie=class extends _i{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ip,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=Pp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ma=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$i=new B,wf=new It,Sf=new It,Ke=class extends ma{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ca*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ca*2*Math.atan(Math.tan(gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,wf,Sf),e.subVectors(Sf,wf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},er=-90,nr=1,Bc=class extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(er,nr,t,e);s.layers=this.layers,this.add(s);let r=new Ke(er,nr,t,e);r.layers=this.layers,this.add(r);let o=new Ke(er,nr,t,e);o.layers=this.layers,this.add(o);let a=new Ke(er,nr,t,e);a.layers=this.layers,this.add(a);let l=new Ke(er,nr,t,e);l.layers=this.layers,this.add(l);let c=new Ke(er,nr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===la)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ga=class extends En{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ur,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},kc=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ga(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pe(5,5,5),r=new Ie({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:vi});r.uniforms.tEquirect.value=e;let o=new mt(s,r),a=e.minFilter;return e.minFilter===Ts&&(e.minFilter=xi),new Bc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},zl=new B,Dp=new B,Up=new Ee,Nn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=zl.subVectors(n,e).cross(Dp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(zl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Up.getNormalMatrix(t),s=this.coplanarPoint(zl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new hi,Go=new B,Qr=class{constructor(t=new Nn,e=new Nn,n=new Nn,s=new Nn,r=new Nn,o=new Nn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Di){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],m=s[9],v=s[10],g=s[11],p=s[12],b=s[13],x=s[14],_=s[15];if(n[0].setComponents(l-r,u-c,g-d,_-p).normalize(),n[1].setComponents(l+r,u+c,g+d,_+p).normalize(),n[2].setComponents(l+o,u+h,g+m,_+b).normalize(),n[3].setComponents(l-o,u-h,g-m,_-b).normalize(),n[4].setComponents(l-a,u-f,g-v,_-x).normalize(),e===Di)n[5].setComponents(l+a,u+f,g+v,_+x).normalize();else if(e===la)n[5].setComponents(a,f,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){return vs.center.set(0,0,0),vs.radius=.7071067811865476,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Go.x=s.normal.x>0?t.max.x:t.min.x,Go.y=s.normal.y>0?t.max.y:t.min.y,Go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function zu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Np(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],v=f[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let v=f[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ce=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let b=p*u-o;for(let x=0;x<c;x++){let _=x*f-r;m.push(_,-b,0),v.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let x=b+c*p,_=b+c*(p+1),T=b+1+c*(p+1),C=b+1+c*p;d.push(x,_,C),d.push(_,T,C)}this.setIndex(d),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zp=`#ifdef USE_ALPHAHASH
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
#endif`,Fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gp=`#ifdef USE_AOMAP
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
#endif`,Vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wp=`#ifdef USE_BATCHING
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
#endif`,qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$p=`#ifdef USE_IRIDESCENCE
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
#endif`,Jp=`#ifdef USE_BUMPMAP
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rm=`#define PI 3.141592653589793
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
} // validated`,om=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,am=`vec3 transformedNormal = objectNormal;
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
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,um="gl_FragColor = linearToOutputTexel( gl_FragColor );",dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bm=`#ifdef USE_GRADIENTMAP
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
}`,wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rm=`uniform bool receiveShadow;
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
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dm=`PhysicalMaterial material;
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
#endif`,Um=`struct PhysicalMaterial {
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
}`,Nm=`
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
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
#endif`,zm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qm=`#if defined( USE_POINTS_UV )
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
#endif`,Xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$m=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`#ifdef USE_MORPHTARGETS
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
#endif`,jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,s0=`#ifdef USE_NORMALMAP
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
#endif`,r0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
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
#endif`,v0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_0=`float getShadowMask() {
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
}`,M0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,b0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,S0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H0=`uniform sampler2D t2D;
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,G0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,V0=`#define DISTANCE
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
}`,W0=`#define DISTANCE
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`uniform float scale;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,J0=`uniform vec3 diffuse;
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
}`,K0=`#define LAMBERT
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
}`,j0=`#define LAMBERT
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
}`,Q0=`#define MATCAP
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
}`,tg=`#define MATCAP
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
}`,eg=`#define NORMAL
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
}`,ng=`#define NORMAL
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
}`,ig=`#define PHONG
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
}`,sg=`#define PHONG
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
}`,rg=`#define STANDARD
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
}`,og=`#define STANDARD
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
}`,ag=`#define TOON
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
}`,lg=`#define TOON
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
}`,cg=`uniform float size;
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
}`,hg=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,ug=`uniform vec3 color;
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
}`,dg=`uniform float rotation;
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
}`,pg=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:Hp,alphahash_pars_fragment:zp,alphamap_fragment:Fp,alphamap_pars_fragment:Bp,alphatest_fragment:kp,alphatest_pars_fragment:Op,aomap_fragment:Gp,aomap_pars_fragment:Vp,batching_pars_vertex:Wp,batching_vertex:qp,begin_vertex:Xp,beginnormal_vertex:Yp,bsdfs:Zp,iridescence_fragment:$p,bumpmap_pars_fragment:Jp,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:jp,clipping_planes_pars_vertex:Qp,clipping_planes_vertex:tm,color_fragment:em,color_pars_fragment:nm,color_pars_vertex:im,color_vertex:sm,common:rm,cube_uv_reflection_fragment:om,defaultnormal_vertex:am,displacementmap_pars_vertex:lm,displacementmap_vertex:cm,emissivemap_fragment:hm,emissivemap_pars_fragment:fm,colorspace_fragment:um,colorspace_pars_fragment:dm,envmap_fragment:pm,envmap_common_pars_fragment:mm,envmap_pars_fragment:gm,envmap_pars_vertex:xm,envmap_physical_pars_fragment:Am,envmap_vertex:vm,fog_vertex:ym,fog_pars_vertex:_m,fog_fragment:Mm,fog_pars_fragment:Em,gradientmap_pars_fragment:bm,lightmap_pars_fragment:wm,lights_lambert_fragment:Sm,lights_lambert_pars_fragment:Tm,lights_pars_begin:Rm,lights_toon_fragment:Cm,lights_toon_pars_fragment:Pm,lights_phong_fragment:Im,lights_phong_pars_fragment:Lm,lights_physical_fragment:Dm,lights_physical_pars_fragment:Um,lights_fragment_begin:Nm,lights_fragment_maps:Hm,lights_fragment_end:zm,logdepthbuf_fragment:Fm,logdepthbuf_pars_fragment:Bm,logdepthbuf_pars_vertex:km,logdepthbuf_vertex:Om,map_fragment:Gm,map_pars_fragment:Vm,map_particle_fragment:Wm,map_particle_pars_fragment:qm,metalnessmap_fragment:Xm,metalnessmap_pars_fragment:Ym,morphinstance_vertex:Zm,morphcolor_vertex:$m,morphnormal_vertex:Jm,morphtarget_pars_vertex:Km,morphtarget_vertex:jm,normal_fragment_begin:Qm,normal_fragment_maps:t0,normal_pars_fragment:e0,normal_pars_vertex:n0,normal_vertex:i0,normalmap_pars_fragment:s0,clearcoat_normal_fragment_begin:r0,clearcoat_normal_fragment_maps:o0,clearcoat_pars_fragment:a0,iridescence_pars_fragment:l0,opaque_fragment:c0,packing:h0,premultiplied_alpha_fragment:f0,project_vertex:u0,dithering_fragment:d0,dithering_pars_fragment:p0,roughnessmap_fragment:m0,roughnessmap_pars_fragment:g0,shadowmap_pars_fragment:x0,shadowmap_pars_vertex:v0,shadowmap_vertex:y0,shadowmask_pars_fragment:_0,skinbase_vertex:M0,skinning_pars_vertex:E0,skinning_vertex:b0,skinnormal_vertex:w0,specularmap_fragment:S0,specularmap_pars_fragment:T0,tonemapping_fragment:R0,tonemapping_pars_fragment:A0,transmission_fragment:C0,transmission_pars_fragment:P0,uv_pars_fragment:I0,uv_pars_vertex:L0,uv_vertex:D0,worldpos_vertex:U0,background_vert:N0,background_frag:H0,backgroundCube_vert:z0,backgroundCube_frag:F0,cube_vert:B0,cube_frag:k0,depth_vert:O0,depth_frag:G0,distanceRGBA_vert:V0,distanceRGBA_frag:W0,equirect_vert:q0,equirect_frag:X0,linedashed_vert:Y0,linedashed_frag:Z0,meshbasic_vert:$0,meshbasic_frag:J0,meshlambert_vert:K0,meshlambert_frag:j0,meshmatcap_vert:Q0,meshmatcap_frag:tg,meshnormal_vert:eg,meshnormal_frag:ng,meshphong_vert:ig,meshphong_frag:sg,meshphysical_vert:rg,meshphysical_frag:og,meshtoon_vert:ag,meshtoon_frag:lg,points_vert:cg,points_frag:hg,shadow_vert:fg,shadow_frag:ug,sprite_vert:dg,sprite_frag:pg},Kt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},gi={basic:{uniforms:Cn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Cn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Cn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Cn([Kt.common,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.roughnessmap,Kt.metalnessmap,Kt.fog,Kt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Cn([Kt.common,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.gradientmap,Kt.fog,Kt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Cn([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Cn([Kt.points,Kt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Cn([Kt.common,Kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Cn([Kt.common,Kt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Cn([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Cn([Kt.sprite,Kt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:Cn([Kt.common,Kt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:Cn([Kt.lights,Kt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};gi.physical={uniforms:Cn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var Vo={r:0,b:0,g:0},ys=new jn,mg=new fe;function gg(i,t,e,n,s,r,o){let a=new Dt(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function m(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?e:t).get(x)),x}function v(b){let x=!1,_=m(b);_===null?p(a,l):_&&_.isColor&&(p(_,1),x=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,x){let _=m(x);_&&(_.isCubeTexture||_.mapping===Fa)?(h===void 0&&(h=new mt(new Pe(1,1,1),new Ie({name:"BackgroundCubeMaterial",uniforms:gr(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ys.copy(x.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(mg.makeRotationFromEuler(ys)),h.material.toneMapped=Ce.getTransfer(_.colorSpace)!==Be,(f!==_||u!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new mt(new ce(2,2),new Ie({name:"BackgroundMaterial",uniforms:gr(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Ce.getTransfer(_.colorSpace)!==Be,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,x){b.getRGB(Vo,Hu(i)),n.buffers.color.setClear(Vo.r,Vo.g,Vo.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:v,addToRenderList:g}}function xg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(y,I,q,R,J){let ut=!1,U=f(R,q,I);r!==U&&(r=U,c(r.object)),ut=d(y,R,q,J),ut&&m(y,R,q,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(ut||o)&&(o=!1,_(y,I,q,R),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function f(y,I,q){let R=q.wireframe===!0,J=n[y.id];J===void 0&&(J={},n[y.id]=J);let ut=J[I.id];ut===void 0&&(ut={},J[I.id]=ut);let U=ut[R];return U===void 0&&(U=u(l()),ut[R]=U),U}function u(y){let I=[],q=[],R=[];for(let J=0;J<e;J++)I[J]=0,q[J]=0,R[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:q,attributeDivisors:R,object:y,attributes:{},index:null}}function d(y,I,q,R){let J=r.attributes,ut=I.attributes,U=0,wt=q.getAttributes();for(let at in wt)if(wt[at].location>=0){let Bt=J[at],kt=ut[at];if(kt===void 0&&(at==="instanceMatrix"&&y.instanceMatrix&&(kt=y.instanceMatrix),at==="instanceColor"&&y.instanceColor&&(kt=y.instanceColor)),Bt===void 0||Bt.attribute!==kt||kt&&Bt.data!==kt.data)return!0;U++}return r.attributesNum!==U||r.index!==R}function m(y,I,q,R){let J={},ut=I.attributes,U=0,wt=q.getAttributes();for(let at in wt)if(wt[at].location>=0){let Bt=ut[at];Bt===void 0&&(at==="instanceMatrix"&&y.instanceMatrix&&(Bt=y.instanceMatrix),at==="instanceColor"&&y.instanceColor&&(Bt=y.instanceColor));let kt={};kt.attribute=Bt,Bt&&Bt.data&&(kt.data=Bt.data),J[at]=kt,U++}r.attributes=J,r.attributesNum=U,r.index=R}function v(){let y=r.newAttributes;for(let I=0,q=y.length;I<q;I++)y[I]=0}function g(y){p(y,0)}function p(y,I){let q=r.newAttributes,R=r.enabledAttributes,J=r.attributeDivisors;q[y]=1,R[y]===0&&(i.enableVertexAttribArray(y),R[y]=1),J[y]!==I&&(i.vertexAttribDivisor(y,I),J[y]=I)}function b(){let y=r.newAttributes,I=r.enabledAttributes;for(let q=0,R=I.length;q<R;q++)I[q]!==y[q]&&(i.disableVertexAttribArray(q),I[q]=0)}function x(y,I,q,R,J,ut,U){U===!0?i.vertexAttribIPointer(y,I,q,J,ut):i.vertexAttribPointer(y,I,q,R,J,ut)}function _(y,I,q,R){v();let J=R.attributes,ut=q.getAttributes(),U=I.defaultAttributeValues;for(let wt in ut){let at=ut[wt];if(at.location>=0){let St=J[wt];if(St===void 0&&(wt==="instanceMatrix"&&y.instanceMatrix&&(St=y.instanceMatrix),wt==="instanceColor"&&y.instanceColor&&(St=y.instanceColor)),St!==void 0){let Bt=St.normalized,kt=St.itemSize,$t=t.get(St);if($t===void 0)continue;let Tt=$t.buffer,G=$t.type,st=$t.bytesPerElement,Rt=G===i.INT||G===i.UNSIGNED_INT||St.gpuType===wh;if(St.isInterleavedBufferAttribute){let At=St.data,Gt=At.stride,$=St.offset;if(At.isInstancedInterleavedBuffer){for(let F=0;F<at.locationSize;F++)p(at.location+F,At.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let F=0;F<at.locationSize;F++)g(at.location+F);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let F=0;F<at.locationSize;F++)x(at.location+F,kt/at.locationSize,G,Bt,Gt*st,($+kt/at.locationSize*F)*st,Rt)}else{if(St.isInstancedBufferAttribute){for(let At=0;At<at.locationSize;At++)p(at.location+At,St.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let At=0;At<at.locationSize;At++)g(at.location+At);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let At=0;At<at.locationSize;At++)x(at.location+At,kt/at.locationSize,G,Bt,kt*st,kt/at.locationSize*At*st,Rt)}}else if(U!==void 0){let Bt=U[wt];if(Bt!==void 0)switch(Bt.length){case 2:i.vertexAttrib2fv(at.location,Bt);break;case 3:i.vertexAttrib3fv(at.location,Bt);break;case 4:i.vertexAttrib4fv(at.location,Bt);break;default:i.vertexAttrib1fv(at.location,Bt)}}}}b()}function T(){P();for(let y in n){let I=n[y];for(let q in I){let R=I[q];for(let J in R)h(R[J].object),delete R[J];delete I[q]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;let I=n[y.id];for(let q in I){let R=I[q];for(let J in R)h(R[J].object),delete R[J];delete I[q]}delete n[y.id]}function E(y){for(let I in n){let q=n[I];if(q[y.id]===void 0)continue;let R=q[y.id];for(let J in R)h(R[J].object),delete R[J];delete q[y.id]}}function P(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:C,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function vg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v]*u[v];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function yg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Kn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let P=E===Ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Hi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ci&&!P)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:T,maxSamples:C}}function _g(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Nn,a=new Ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,x=b*4,_=p.clippingState||null;l.value=_,_=h(m,u,x,d);for(let T=0;T!==x;++T)_[T]=e[T];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=d+v*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,_=d;x!==v;++x,_+=4)o.copy(f[x]).applyMatrix4(b,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Mg(i){let t=new WeakMap;function e(o,a){return a===Ni?o.mapping=ur:a===ac&&(o.mapping=dr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ni||a===ac)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new kc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var xr=class extends ma{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rr=4,Tf=[.125,.215,.35,.446,.526,.582],ws=20,Fl=new xr,Rf=new Dt,Bl=null,kl=0,Ol=0,Gl=!1,Ms=(1+Math.sqrt(5))/2,ir=1/Ms,Af=[new B(-Ms,ir,0),new B(Ms,ir,0),new B(-ir,0,Ms),new B(ir,0,Ms),new B(0,Ms,-ir),new B(0,Ms,ir),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Qn=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Bl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=If(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Bl,kl,Ol),this._renderer.xr.enabled=Gl,t.scissorTest=!1,Wo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ur||t.mapping===dr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Bl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:Ln,format:Kn,colorSpace:Mr,depthBuffer:!1},s=Cf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Eg(r)),this._blurMaterial=bg(r,t,e)}return s}_compileMaterial(t){let e=new mt(this._lodPlanes[0],t);this._renderer.compile(e,Fl)}_sceneToCubeUV(t,e,n,s){let a=new Ke(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Rf),h.toneMapping=Ki,h.autoClear=!1;let d=new ue({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),m=new mt(new Pe,d),v=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy(Rf),v=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;Wo(s,b*x,p>2?x:0,x,x),h.setRenderTarget(s),v&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ur||t.mapping===dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=If()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new mt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Wo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Fl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Af[(s-r-1)%Af.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new mt(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ws-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):ws;g>ws&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ws}`);let p=[],b=0;for(let E=0;E<ws;++E){let P=E/v,w=Math.exp(-P*P/2);p.push(w),E===0?b+=w:E<g&&(b+=2*w)}for(let E=0;E<p.length;E++)p[E]=p[E]/b;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:x}=this;u.dTheta.value=m,u.mipInt.value=x-n;let _=this._sizeLods[s],T=3*_*(s>x-rr?s-x+rr:0),C=4*(this._cubeSize-_);Wo(e,T,C,3*_,2*_),l.setRenderTarget(e),l.render(f,Fl)}};function Eg(i){let t=[],e=[],n=[],s=i,r=i-rr+1+Tf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-rr?l=Tf[o-i+rr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,v=3,g=2,p=1,b=new Float32Array(v*m*d),x=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let C=0;C<d;C++){let E=C%3*2/3-1,P=C>2?0:-1,w=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];b.set(w,v*m*C),x.set(u,g*m*C);let y=[C,C,C,C,C,C];_.set(y,p*m*C)}let T=new Se;T.setAttribute("position",new we(b,v)),T.setAttribute("uv",new we(x,g)),T.setAttribute("faceIndex",new we(_,p)),t.push(T),s>rr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Cf(i,t,e){let n=new hn(i,t,e);return n.texture.mapping=Fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function bg(i,t,e){let n=new Float32Array(ws),s=new B(0,1,0);return new Ie({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lh(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Pf(){return new Ie({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lh(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function If(){return new Ie({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Lh(){return`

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
	`}function wg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ni||l===ac,h=l===ur||l===dr;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Qn(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Qn(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Sg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Tg(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let v=u.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let m in u)t.update(u[m],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let m in d){let v=d[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],i.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,m=f.attributes.position,v=0;if(d!==null){let b=d.array;v=d.version;for(let x=0,_=b.length;x<_;x+=3){let T=b[x+0],C=b[x+1],E=b[x+2];u.push(T,C,C,E,E,T)}}else if(m!==void 0){let b=m.array;v=m.version;for(let x=0,_=b.length/3-1;x<_;x+=3){let T=x+0,C=x+1,E=x+2;u.push(T,C,C,E,E,T)}}else return;let g=new(Uu(u)?pa:da)(u,1);g.version=v;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Rg(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,u*o,m),e.update(d,n,m))}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function f(u,d,m,v){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,v,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*v[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Ag(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Cg(i,t,e){let n=new WeakMap,s=new He;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let w=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],x=0;d===!0&&(x=1),m===!0&&(x=2),v===!0&&(x=3);let _=a.attributes.position.count*x,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let C=new Float32Array(_*T*4*f),E=new ua(C,_,T,f);E.type=ci,E.needsUpdate=!0;let P=x*4;for(let y=0;y<f;y++){let I=g[y],q=p[y],R=b[y],J=_*T*4*y;for(let ut=0;ut<I.count;ut++){let U=ut*P;d===!0&&(s.fromBufferAttribute(I,ut),C[J+U+0]=s.x,C[J+U+1]=s.y,C[J+U+2]=s.z,C[J+U+3]=0),m===!0&&(s.fromBufferAttribute(q,ut),C[J+U+4]=s.x,C[J+U+5]=s.y,C[J+U+6]=s.z,C[J+U+7]=0),v===!0&&(s.fromBufferAttribute(R,ut),C[J+U+8]=s.x,C[J+U+9]=s.y,C[J+U+10]=s.z,C[J+U+11]=R.itemSize===4?s.w:1)}}u={count:f,texture:E,size:new It(_,T)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Pg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var xa=class extends En{constructor(t,e,n,s,r,o,a,l,c,h=lr){if(h!==lr&&h!==mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===lr&&(n=Rs),n===void 0&&h===mr&&(n=pr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Pn,this.minFilter=l!==void 0?l:Pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Fu=new En,Lf=new xa(1,1),Bu=new ua,ku=new Fc,Ou=new ga,Df=[],Uf=[],Nf=new Float32Array(16),Hf=new Float32Array(9),zf=new Float32Array(4);function Er(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Df[s];if(r===void 0&&(r=new Float32Array(s),Df[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function fn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function un(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ka(i,t){let e=Uf[t];e===void 0&&(e=new Int32Array(t),Uf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ig(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2fv(this.addr,t),un(e,t)}}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;i.uniform3fv(this.addr,t),un(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4fv(this.addr,t),un(e,t)}}function Ng(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(fn(e,n))return;zf.set(n),i.uniformMatrix2fv(this.addr,!1,zf),un(e,n)}}function Hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(fn(e,n))return;Hf.set(n),i.uniformMatrix3fv(this.addr,!1,Hf),un(e,n)}}function zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(fn(e,n))return;Nf.set(n),i.uniformMatrix4fv(this.addr,!1,Nf),un(e,n)}}function Fg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2iv(this.addr,t),un(e,t)}}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3iv(this.addr,t),un(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4iv(this.addr,t),un(e,t)}}function Gg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2uiv(this.addr,t),un(e,t)}}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3uiv(this.addr,t),un(e,t)}}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4uiv(this.addr,t),un(e,t)}}function Xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Lf.compareFunction=Du,r=Lf):r=Fu,e.setTexture2D(t||r,s)}function Yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ku,s)}function Zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ou,s)}function $g(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bu,s)}function Jg(i){switch(i){case 5126:return Ig;case 35664:return Lg;case 35665:return Dg;case 35666:return Ug;case 35674:return Ng;case 35675:return Hg;case 35676:return zg;case 5124:case 35670:return Fg;case 35667:case 35671:return Bg;case 35668:case 35672:return kg;case 35669:case 35673:return Og;case 5125:return Gg;case 36294:return Vg;case 36295:return Wg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return $g}}function Kg(i,t){i.uniform1fv(this.addr,t)}function jg(i,t){let e=Er(t,this.size,2);i.uniform2fv(this.addr,e)}function Qg(i,t){let e=Er(t,this.size,3);i.uniform3fv(this.addr,e)}function t1(i,t){let e=Er(t,this.size,4);i.uniform4fv(this.addr,e)}function e1(i,t){let e=Er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function n1(i,t){let e=Er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function i1(i,t){let e=Er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function s1(i,t){i.uniform1iv(this.addr,t)}function r1(i,t){i.uniform2iv(this.addr,t)}function o1(i,t){i.uniform3iv(this.addr,t)}function a1(i,t){i.uniform4iv(this.addr,t)}function l1(i,t){i.uniform1uiv(this.addr,t)}function c1(i,t){i.uniform2uiv(this.addr,t)}function h1(i,t){i.uniform3uiv(this.addr,t)}function f1(i,t){i.uniform4uiv(this.addr,t)}function u1(i,t,e){let n=this.cache,s=t.length,r=ka(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Fu,r[o])}function d1(i,t,e){let n=this.cache,s=t.length,r=ka(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ku,r[o])}function p1(i,t,e){let n=this.cache,s=t.length,r=ka(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ou,r[o])}function m1(i,t,e){let n=this.cache,s=t.length,r=ka(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Bu,r[o])}function g1(i){switch(i){case 5126:return Kg;case 35664:return jg;case 35665:return Qg;case 35666:return t1;case 35674:return e1;case 35675:return n1;case 35676:return i1;case 5124:case 35670:return s1;case 35667:case 35671:return r1;case 35668:case 35672:return o1;case 35669:case 35673:return a1;case 5125:return l1;case 36294:return c1;case 36295:return h1;case 36296:return f1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return m1}}var Oc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jg(e.type)}},Gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=g1(e.type)}},Vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Vl=/(\w+)(\])?(\[|\.)?/g;function Ff(i,t){i.seq.push(t),i.map[t.id]=t}function x1(i,t,e){let n=i.name,s=n.length;for(Vl.lastIndex=0;;){let r=Vl.exec(n),o=Vl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ff(e,c===void 0?new Oc(a,i,t):new Gc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Vc(a),Ff(e,f)),e=f}}}var hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);x1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Bf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var v1=37297,y1=0;function _1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var kf=new Ee;function M1(i){Ce._getMatrix(kf,Ce.workingColorSpace,i);let t=`mat3( ${kf.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(i)){case Ba:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Of(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+_1(i.getShaderSource(t),o)}else return s}function E1(i,t){let e=M1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function b1(i,t){let e;switch(t){case yh:e="Linear";break;case _h:e="Reinhard";break;case Mh:e="Cineon";break;case di:e="ACESFilmic";break;case Eh:e="AgX";break;case bh:e="Neutral";break;case ep:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qo=new B;function w1(){Ce.getLuminanceCoefficients(qo);let i=qo.x.toFixed(4),t=qo.y.toFixed(4),e=qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function T1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function R1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Yr(i){return i!==""}function Gf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var A1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(i){return i.replace(A1,P1)}var C1=new Map;function P1(i,t){let e=_e[t];if(e===void 0){let n=C1.get(t);if(n!==void 0)e=_e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wc(e)}var I1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(i){return i.replace(I1,L1)}function L1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qf(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function D1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_u?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hs?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Li&&(t="SHADOWMAP_TYPE_VSM"),t}function U1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ur:case dr:t="ENVMAP_TYPE_CUBE";break;case Fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function N1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===dr&&(t="ENVMAP_MODE_REFRACTION"),t}function H1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Mu:t="ENVMAP_BLENDING_MULTIPLY";break;case Qd:t="ENVMAP_BLENDING_MIX";break;case tp:t="ENVMAP_BLENDING_ADD";break}return t}function z1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function F1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=D1(e),c=U1(e),h=N1(e),f=H1(e),u=z1(e),d=S1(e),m=T1(r),v=s.createProgram(),g,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Yr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Yr).join(`
`),p.length>0&&(p+=`
`)):(g=[qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),p=[qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?_e.tonemapping_pars_fragment:"",e.toneMapping!==Ki?b1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,E1("linearToOutputTexel",e.outputColorSpace),w1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yr).join(`
`)),o=Wc(o),o=Gf(o,e),o=Vf(o,e),a=Wc(a),a=Gf(a,e),a=Vf(a,e),o=Wf(o),a=Wf(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=b+g+o,_=b+p+a,T=Bf(s,s.VERTEX_SHADER,x),C=Bf(s,s.FRAGMENT_SHADER,_);s.attachShader(v,T),s.attachShader(v,C),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(I){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(v).trim(),R=s.getShaderInfoLog(T).trim(),J=s.getShaderInfoLog(C).trim(),ut=!0,U=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(ut=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,C);else{let wt=Of(s,T,"vertex"),at=Of(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+q+`
`+wt+`
`+at)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(R===""||J==="")&&(U=!1);U&&(I.diagnostics={runnable:ut,programLog:q,vertexShader:{log:R,prefix:g},fragmentShader:{log:J,prefix:p}})}s.deleteShader(T),s.deleteShader(C),P=new hr(s,v),w=R1(s,v)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,v1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=y1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=C,this}var B1=0,qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xc(t),e.set(t,n)),n}},Xc=class{constructor(t){this.id=B1++,this.code=t,this.usedTimes=0}};function k1(i,t,e,n,s,r,o){let a=new jr,l=new qc,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,y,I,q,R){let J=q.fog,ut=R.geometry,U=w.isMeshStandardMaterial?q.environment:null,wt=(w.isMeshStandardMaterial?e:t).get(w.envMap||U),at=wt&&wt.mapping===Fa?wt.image.height:null,St=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let Bt=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,kt=Bt!==void 0?Bt.length:0,$t=0;ut.morphAttributes.position!==void 0&&($t=1),ut.morphAttributes.normal!==void 0&&($t=2),ut.morphAttributes.color!==void 0&&($t=3);let Tt,G,st,Rt;if(St){let De=gi[St];Tt=De.vertexShader,G=De.fragmentShader}else Tt=w.vertexShader,G=w.fragmentShader,l.update(w),st=l.getVertexShaderID(w),Rt=l.getFragmentShaderID(w);let At=i.getRenderTarget(),Gt=i.state.buffers.depth.getReversed(),$=R.isInstancedMesh===!0,F=R.isBatchedMesh===!0,X=!!w.map,N=!!w.matcap,M=!!wt,L=!!w.aoMap,et=!!w.lightMap,D=!!w.bumpMap,V=!!w.normalMap,Z=!!w.displacementMap,lt=!!w.emissiveMap,ot=!!w.metalnessMap,A=!!w.roughnessMap,S=w.anisotropy>0,nt=w.clearcoat>0,k=w.dispersion>0,rt=w.iridescence>0,tt=w.sheen>0,Ct=w.transmission>0,bt=S&&!!w.anisotropyMap,O=nt&&!!w.clearcoatMap,pt=nt&&!!w.clearcoatNormalMap,z=nt&&!!w.clearcoatRoughnessMap,Y=rt&&!!w.iridescenceMap,gt=rt&&!!w.iridescenceThicknessMap,Mt=tt&&!!w.sheenColorMap,_t=tt&&!!w.sheenRoughnessMap,jt=!!w.specularMap,Q=!!w.specularColorMap,Pt=!!w.specularIntensityMap,W=Ct&&!!w.transmissionMap,Ht=Ct&&!!w.thicknessMap,j=!!w.gradientMap,yt=!!w.alphaMap,Xt=w.alphaTest>0,Zt=!!w.alphaHash,ve=!!w.extensions,Ye=Ki;w.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(Ye=i.toneMapping);let sn={shaderID:St,shaderType:w.type,shaderName:w.name,vertexShader:Tt,fragmentShader:G,defines:w.defines,customVertexShaderID:st,customFragmentShaderID:Rt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:F,batchingColor:F&&R._colorsTexture!==null,instancing:$,instancingColor:$&&R.instanceColor!==null,instancingMorph:$&&R.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Mr,alphaToCoverage:!!w.alphaToCoverage,map:X,matcap:N,envMap:M,envMapMode:M&&wt.mapping,envMapCubeUVHeight:at,aoMap:L,lightMap:et,bumpMap:D,normalMap:V,displacementMap:u&&Z,emissiveMap:lt,normalMapObjectSpace:V&&w.normalMapType===rp,normalMapTangentSpace:V&&w.normalMapType===Lu,metalnessMap:ot,roughnessMap:A,anisotropy:S,anisotropyMap:bt,clearcoat:nt,clearcoatMap:O,clearcoatNormalMap:pt,clearcoatRoughnessMap:z,dispersion:k,iridescence:rt,iridescenceMap:Y,iridescenceThicknessMap:gt,sheen:tt,sheenColorMap:Mt,sheenRoughnessMap:_t,specularMap:jt,specularColorMap:Q,specularIntensityMap:Pt,transmission:Ct,transmissionMap:W,thicknessMap:Ht,gradientMap:j,opaque:w.transparent===!1&&w.blending===ar&&w.alphaToCoverage===!1,alphaMap:yt,alphaTest:Xt,alphaHash:Zt,combine:w.combine,mapUv:X&&v(w.map.channel),aoMapUv:L&&v(w.aoMap.channel),lightMapUv:et&&v(w.lightMap.channel),bumpMapUv:D&&v(w.bumpMap.channel),normalMapUv:V&&v(w.normalMap.channel),displacementMapUv:Z&&v(w.displacementMap.channel),emissiveMapUv:lt&&v(w.emissiveMap.channel),metalnessMapUv:ot&&v(w.metalnessMap.channel),roughnessMapUv:A&&v(w.roughnessMap.channel),anisotropyMapUv:bt&&v(w.anisotropyMap.channel),clearcoatMapUv:O&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:pt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Y&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:_t&&v(w.sheenRoughnessMap.channel),specularMapUv:jt&&v(w.specularMap.channel),specularColorMapUv:Q&&v(w.specularColorMap.channel),specularIntensityMapUv:Pt&&v(w.specularIntensityMap.channel),transmissionMapUv:W&&v(w.transmissionMap.channel),thicknessMapUv:Ht&&v(w.thicknessMap.channel),alphaMapUv:yt&&v(w.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(V||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!ut.attributes.uv&&(X||yt),fog:!!J,useFog:w.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Gt,skinning:R.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:kt,morphTextureStride:$t,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,decodeVideoTexture:X&&w.map.isVideoTexture===!0&&Ce.getTransfer(w.map.colorSpace)===Be,decodeVideoTextureEmissive:lt&&w.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(w.emissiveMap.colorSpace)===Be,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Me,flipSided:w.side===on,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ve&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&w.extensions.multiDraw===!0||F)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return sn.vertexUv1s=c.has(1),sn.vertexUv2s=c.has(2),sn.vertexUv3s=c.has(3),c.clear(),sn}function p(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)y.push(I),y.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(b(y,w),x(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function b(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function x(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let y=m[w.type],I;if(y){let q=gi[y];I=es.clone(q.uniforms)}else I=w.uniforms;return I}function T(w,y){let I;for(let q=0,R=h.length;q<R;q++){let J=h[q];if(J.cacheKey===y){I=J,++I.usedTimes;break}}return I===void 0&&(I=new F1(i,y,w,r),h.push(I)),I}function C(w){if(--w.usedTimes===0){let y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function E(w){l.remove(w)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:C,releaseShaderCache:E,programs:h,dispose:P}}function O1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function G1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Xf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,m,v,g){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=v,p.group=g),t++,p}function a(f,u,d,m,v,g){let p=o(f,u,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,u,d,m,v,g){let p=o(f,u,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||G1),n.length>1&&n.sort(u||Xf),s.length>1&&s.sort(u||Xf)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function V1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Yf,i.set(n,[o])):s>=r.length?(o=new Yf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function W1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Dt};break;case"SpotLight":e={position:new B,direction:new B,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function q1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var X1=0;function Y1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Z1(i){let t=new W1,e=q1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new fe,o=new fe;function a(c){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,b=0,x=0,_=0,T=0,C=0,E=0;c.sort(Y1);for(let w=0,y=c.length;w<y;w++){let I=c[w],q=I.color,R=I.intensity,J=I.distance,ut=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=q.r*R,f+=q.g*R,u+=q.b*R;else if(I.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(I.sh.coefficients[U],R);E++}else if(I.isDirectionalLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let wt=I.shadow,at=e.get(I);at.shadowIntensity=wt.intensity,at.shadowBias=wt.bias,at.shadowNormalBias=wt.normalBias,at.shadowRadius=wt.radius,at.shadowMapSize=wt.mapSize,n.directionalShadow[d]=at,n.directionalShadowMap[d]=ut,n.directionalShadowMatrix[d]=I.shadow.matrix,b++}n.directional[d]=U,d++}else if(I.isSpotLight){let U=t.get(I);U.position.setFromMatrixPosition(I.matrixWorld),U.color.copy(q).multiplyScalar(R),U.distance=J,U.coneCos=Math.cos(I.angle),U.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),U.decay=I.decay,n.spot[v]=U;let wt=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,wt.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[v]=wt.matrix,I.castShadow){let at=e.get(I);at.shadowIntensity=wt.intensity,at.shadowBias=wt.bias,at.shadowNormalBias=wt.normalBias,at.shadowRadius=wt.radius,at.shadowMapSize=wt.mapSize,n.spotShadow[v]=at,n.spotShadowMap[v]=ut,_++}v++}else if(I.isRectAreaLight){let U=t.get(I);U.color.copy(q).multiplyScalar(R),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=U,g++}else if(I.isPointLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),U.distance=I.distance,U.decay=I.decay,I.castShadow){let wt=I.shadow,at=e.get(I);at.shadowIntensity=wt.intensity,at.shadowBias=wt.bias,at.shadowNormalBias=wt.normalBias,at.shadowRadius=wt.radius,at.shadowMapSize=wt.mapSize,at.shadowCameraNear=wt.camera.near,at.shadowCameraFar=wt.camera.far,n.pointShadow[m]=at,n.pointShadowMap[m]=ut,n.pointShadowMatrix[m]=I.shadow.matrix,x++}n.point[m]=U,m++}else if(I.isHemisphereLight){let U=t.get(I);U.skyColor.copy(I.color).multiplyScalar(R),U.groundColor.copy(I.groundColor).multiplyScalar(R),n.hemi[p]=U,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Kt.LTC_FLOAT_1,n.rectAreaLTC2=Kt.LTC_FLOAT_2):(n.rectAreaLTC1=Kt.LTC_HALF_1,n.rectAreaLTC2=Kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let P=n.hash;(P.directionalLength!==d||P.pointLength!==m||P.spotLength!==v||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==b||P.numPointShadows!==x||P.numSpotShadows!==_||P.numSpotMaps!==T||P.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+T-C,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=E,P.directionalLength=d,P.pointLength=m,P.spotLength=v,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=b,P.numPointShadows=x,P.numSpotShadows=_,P.numSpotMaps=T,P.numLightProbes=E,n.version=X1++)}function l(c,h){let f=0,u=0,d=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let x=c[p];if(x.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(x.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function Zf(i){let t=new Z1(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function $1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Zf(i),t.set(s,[a])):r>=o.length?(a=new Zf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var to=class extends _i{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yc=class extends _i{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},J1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K1=`uniform sampler2D shadow_pass;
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
}`;function j1(i,t,e){let n=new Qr,s=new It,r=new It,o=new He,a=new to({depthPacking:Ih}),l=new Yc,c={},h=e.maxTextureSize,f={[Qi]:on,[on]:Qi,[Me]:Me},u=new Ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:J1,fragmentShader:K1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Se;m.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new mt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_u;let p=this.type;this.render=function(C,E,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let w=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),q=i.state;q.setBlending(vi),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let R=p!==Li&&this.type===Li,J=p===Li&&this.type!==Li;for(let ut=0,U=C.length;ut<U;ut++){let wt=C[ut],at=wt.shadow;if(at===void 0){console.warn("THREE.WebGLShadowMap:",wt,"has no shadow.");continue}if(at.autoUpdate===!1&&at.needsUpdate===!1)continue;s.copy(at.mapSize);let St=at.getFrameExtents();if(s.multiply(St),r.copy(at.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/St.x),s.x=r.x*St.x,at.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/St.y),s.y=r.y*St.y,at.mapSize.y=r.y)),at.map===null||R===!0||J===!0){let kt=this.type!==Li?{minFilter:Pn,magFilter:Pn}:{};at.map!==null&&at.map.dispose(),at.map=new hn(s.x,s.y,kt),at.map.texture.name=wt.name+".shadowMap",at.camera.updateProjectionMatrix()}i.setRenderTarget(at.map),i.clear();let Bt=at.getViewportCount();for(let kt=0;kt<Bt;kt++){let $t=at.getViewport(kt);o.set(r.x*$t.x,r.y*$t.y,r.x*$t.z,r.y*$t.w),q.viewport(o),at.updateMatrices(wt,kt),n=at.getFrustum(),_(E,P,at.camera,wt,this.type)}at.isPointLightShadow!==!0&&this.type===Li&&b(at,P),at.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,y,I)};function b(C,E){let P=t.update(v);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new hn(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(E,null,P,u,v,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(E,null,P,d,v,null)}function x(C,E,P,w){let y=null,I=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)y=I;else if(y=P.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let q=y.uuid,R=E.uuid,J=c[q];J===void 0&&(J={},c[q]=J);let ut=J[R];ut===void 0&&(ut=y.clone(),J[R]=ut,E.addEventListener("dispose",T)),y=ut}if(y.visible=E.visible,y.wireframe=E.wireframe,w===Li?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:f[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let q=i.properties.get(y);q.light=P}return y}function _(C,E,P,w,y){if(C.visible===!1)return;if(C.layers.test(E.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===Li)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);let R=t.update(C),J=C.material;if(Array.isArray(J)){let ut=R.groups;for(let U=0,wt=ut.length;U<wt;U++){let at=ut[U],St=J[at.materialIndex];if(St&&St.visible){let Bt=x(C,St,w,y);C.onBeforeShadow(i,C,E,P,R,Bt,at),i.renderBufferDirect(P,null,R,Bt,C,at),C.onAfterShadow(i,C,E,P,R,Bt,at)}}}else if(J.visible){let ut=x(C,J,w,y);C.onBeforeShadow(i,C,E,P,R,ut,null),i.renderBufferDirect(P,null,R,ut,C,null),C.onAfterShadow(i,C,E,P,R,ut,null)}}let q=C.children;for(let R=0,J=q.length;R<J;R++)_(q[R],E,P,w,y)}function T(C){C.target.removeEventListener("dispose",T);for(let P in c){let w=c[P],y=C.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}var Q1={[tc]:ec,[nc]:rc,[ic]:oc,[fr]:sc,[ec]:tc,[rc]:nc,[oc]:ic,[sc]:fr};function tx(i,t){function e(){let W=!1,Ht=new He,j=null,yt=new He(0,0,0,0);return{setMask:function(Xt){j!==Xt&&!W&&(i.colorMask(Xt,Xt,Xt,Xt),j=Xt)},setLocked:function(Xt){W=Xt},setClear:function(Xt,Zt,ve,Ye,sn){sn===!0&&(Xt*=Ye,Zt*=Ye,ve*=Ye),Ht.set(Xt,Zt,ve,Ye),yt.equals(Ht)===!1&&(i.clearColor(Xt,Zt,ve,Ye),yt.copy(Ht))},reset:function(){W=!1,j=null,yt.set(-1,0,0,0)}}}function n(){let W=!1,Ht=!1,j=null,yt=null,Xt=null;return{setReversed:function(Zt){if(Ht!==Zt){let ve=t.get("EXT_clip_control");Ht?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT);let Ye=Xt;Xt=null,this.setClear(Ye)}Ht=Zt},getReversed:function(){return Ht},setTest:function(Zt){Zt?At(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(Zt){j!==Zt&&!W&&(i.depthMask(Zt),j=Zt)},setFunc:function(Zt){if(Ht&&(Zt=Q1[Zt]),yt!==Zt){switch(Zt){case tc:i.depthFunc(i.NEVER);break;case ec:i.depthFunc(i.ALWAYS);break;case nc:i.depthFunc(i.LESS);break;case fr:i.depthFunc(i.LEQUAL);break;case ic:i.depthFunc(i.EQUAL);break;case sc:i.depthFunc(i.GEQUAL);break;case rc:i.depthFunc(i.GREATER);break;case oc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=Zt}},setLocked:function(Zt){W=Zt},setClear:function(Zt){Xt!==Zt&&(Ht&&(Zt=1-Zt),i.clearDepth(Zt),Xt=Zt)},reset:function(){W=!1,j=null,yt=null,Xt=null,Ht=!1}}}function s(){let W=!1,Ht=null,j=null,yt=null,Xt=null,Zt=null,ve=null,Ye=null,sn=null;return{setTest:function(De){W||(De?At(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(De){Ht!==De&&!W&&(i.stencilMask(De),Ht=De)},setFunc:function(De,kn,ri){(j!==De||yt!==kn||Xt!==ri)&&(i.stencilFunc(De,kn,ri),j=De,yt=kn,Xt=ri)},setOp:function(De,kn,ri){(Zt!==De||ve!==kn||Ye!==ri)&&(i.stencilOp(De,kn,ri),Zt=De,ve=kn,Ye=ri)},setLocked:function(De){W=De},setClear:function(De){sn!==De&&(i.clearStencil(De),sn=De)},reset:function(){W=!1,Ht=null,j=null,yt=null,Xt=null,Zt=null,ve=null,Ye=null,sn=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],m=null,v=!1,g=null,p=null,b=null,x=null,_=null,T=null,C=null,E=new Dt(0,0,0),P=0,w=!1,y=null,I=null,q=null,R=null,J=null,ut=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,wt=0,at=i.getParameter(i.VERSION);at.indexOf("WebGL")!==-1?(wt=parseFloat(/^WebGL (\d)/.exec(at)[1]),U=wt>=1):at.indexOf("OpenGL ES")!==-1&&(wt=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),U=wt>=2);let St=null,Bt={},kt=i.getParameter(i.SCISSOR_BOX),$t=i.getParameter(i.VIEWPORT),Tt=new He().fromArray(kt),G=new He().fromArray($t);function st(W,Ht,j,yt){let Xt=new Uint8Array(4),Zt=i.createTexture();i.bindTexture(W,Zt),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ve=0;ve<j;ve++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Ht,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,Xt):i.texImage2D(Ht+ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Xt);return Zt}let Rt={};Rt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),Rt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Rt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),At(i.DEPTH_TEST),o.setFunc(fr),D(!1),V($h),At(i.CULL_FACE),L(vi);function At(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function Gt(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function $(W,Ht){return f[W]!==Ht?(i.bindFramebuffer(W,Ht),f[W]=Ht,W===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Ht),W===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Ht),!0):!1}function F(W,Ht){let j=d,yt=!1;if(W){j=u.get(Ht),j===void 0&&(j=[],u.set(Ht,j));let Xt=W.textures;if(j.length!==Xt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Zt=0,ve=Xt.length;Zt<ve;Zt++)j[Zt]=i.COLOR_ATTACHMENT0+Zt;j.length=Xt.length,yt=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,yt=!0);yt&&i.drawBuffers(j)}function X(W){return m!==W?(i.useProgram(W),m=W,!0):!1}let N={[Es]:i.FUNC_ADD,[Hd]:i.FUNC_SUBTRACT,[zd]:i.FUNC_REVERSE_SUBTRACT};N[Fd]=i.MIN,N[Bd]=i.MAX;let M={[kd]:i.ZERO,[Od]:i.ONE,[Gd]:i.SRC_COLOR,[jl]:i.SRC_ALPHA,[Zd]:i.SRC_ALPHA_SATURATE,[Xd]:i.DST_COLOR,[Wd]:i.DST_ALPHA,[Vd]:i.ONE_MINUS_SRC_COLOR,[Ql]:i.ONE_MINUS_SRC_ALPHA,[Yd]:i.ONE_MINUS_DST_COLOR,[qd]:i.ONE_MINUS_DST_ALPHA,[$d]:i.CONSTANT_COLOR,[Jd]:i.ONE_MINUS_CONSTANT_COLOR,[Kd]:i.CONSTANT_ALPHA,[jd]:i.ONE_MINUS_CONSTANT_ALPHA};function L(W,Ht,j,yt,Xt,Zt,ve,Ye,sn,De){if(W===vi){v===!0&&(Gt(i.BLEND),v=!1);return}if(v===!1&&(At(i.BLEND),v=!0),W!==Nd){if(W!==g||De!==w){if((p!==Es||_!==Es)&&(i.blendEquation(i.FUNC_ADD),p=Es,_=Es),De)switch(W){case ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xn:i.blendFunc(i.ONE,i.ONE);break;case Jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}b=null,x=null,T=null,C=null,E.set(0,0,0),P=0,g=W,w=De}return}Xt=Xt||Ht,Zt=Zt||j,ve=ve||yt,(Ht!==p||Xt!==_)&&(i.blendEquationSeparate(N[Ht],N[Xt]),p=Ht,_=Xt),(j!==b||yt!==x||Zt!==T||ve!==C)&&(i.blendFuncSeparate(M[j],M[yt],M[Zt],M[ve]),b=j,x=yt,T=Zt,C=ve),(Ye.equals(E)===!1||sn!==P)&&(i.blendColor(Ye.r,Ye.g,Ye.b,sn),E.copy(Ye),P=sn),g=W,w=!1}function et(W,Ht){W.side===Me?Gt(i.CULL_FACE):At(i.CULL_FACE);let j=W.side===on;Ht&&(j=!j),D(j),W.blending===ar&&W.transparent===!1?L(vi):L(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let yt=W.stencilWrite;a.setTest(yt),yt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),lt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?At(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function D(W){y!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),y=W)}function V(W){W!==Dd?(At(i.CULL_FACE),W!==I&&(W===$h?i.cullFace(i.BACK):W===Ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),I=W}function Z(W){W!==q&&(U&&i.lineWidth(W),q=W)}function lt(W,Ht,j){W?(At(i.POLYGON_OFFSET_FILL),(R!==Ht||J!==j)&&(i.polygonOffset(Ht,j),R=Ht,J=j)):Gt(i.POLYGON_OFFSET_FILL)}function ot(W){W?At(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function A(W){W===void 0&&(W=i.TEXTURE0+ut-1),St!==W&&(i.activeTexture(W),St=W)}function S(W,Ht,j){j===void 0&&(St===null?j=i.TEXTURE0+ut-1:j=St);let yt=Bt[j];yt===void 0&&(yt={type:void 0,texture:void 0},Bt[j]=yt),(yt.type!==W||yt.texture!==Ht)&&(St!==j&&(i.activeTexture(j),St=j),i.bindTexture(W,Ht||Rt[W]),yt.type=W,yt.texture=Ht)}function nt(){let W=Bt[St];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function k(){try{i.compressedTexImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function tt(){try{i.texSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ct(){try{i.texSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function bt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function O(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pt(){try{i.texStorage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function z(){try{i.texStorage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Y(){try{i.texImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function gt(){try{i.texImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Mt(W){Tt.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),Tt.copy(W))}function _t(W){G.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),G.copy(W))}function jt(W,Ht){let j=c.get(Ht);j===void 0&&(j=new WeakMap,c.set(Ht,j));let yt=j.get(W);yt===void 0&&(yt=i.getUniformBlockIndex(Ht,W.name),j.set(W,yt))}function Q(W,Ht){let yt=c.get(Ht).get(W);l.get(Ht)!==yt&&(i.uniformBlockBinding(Ht,yt,W.__bindingPointIndex),l.set(Ht,yt))}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},St=null,Bt={},f={},u=new WeakMap,d=[],m=null,v=!1,g=null,p=null,b=null,x=null,_=null,T=null,C=null,E=new Dt(0,0,0),P=0,w=!1,y=null,I=null,q=null,R=null,J=null,Tt.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:At,disable:Gt,bindFramebuffer:$,drawBuffers:F,useProgram:X,setBlending:L,setMaterial:et,setFlipSided:D,setCullFace:V,setLineWidth:Z,setPolygonOffset:lt,setScissorTest:ot,activeTexture:A,bindTexture:S,unbindTexture:nt,compressedTexImage2D:k,compressedTexImage3D:rt,texImage2D:Y,texImage3D:gt,updateUBOMapping:jt,uniformBlockBinding:Q,texStorage2D:pt,texStorage3D:z,texSubImage2D:tt,texSubImage3D:Ct,compressedTexSubImage2D:bt,compressedTexSubImage3D:O,scissor:Mt,viewport:_t,reset:Pt}}function $f(i,t,e,n){let s=ex(n);switch(e){case Tu:return i*t;case Au:return i*t;case Cu:return i*t*2;case Rh:return i*t/s.components*s.byteLength;case Ah:return i*t/s.components*s.byteLength;case Pu:return i*t*2/s.components*s.byteLength;case Ch:return i*t*2/s.components*s.byteLength;case Ru:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case Ph:return i*t*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:case uc:return Math.max(i,16)*Math.max(t,8)/4;case cc:case fc:return Math.max(i,8)*Math.max(t,8)/2;case dc:case pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oa:case Pc:case Ic:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Iu:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Dc:case Uc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ex(i){switch(i){case Hi:case bu:return{byteLength:1,components:1};case Kr:case wu:case Ln:return{byteLength:2,components:1};case Sh:case Th:return{byteLength:2,components:4};case Rs:case wh:case ci:return{byteLength:4,components:1};case Su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function nx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,S){return d?new OffscreenCanvas(A,S):ha("canvas")}function v(A,S,nt){let k=1,rt=ot(A);if((rt.width>nt||rt.height>nt)&&(k=nt/Math.max(rt.width,rt.height)),k<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let tt=Math.floor(k*rt.width),Ct=Math.floor(k*rt.height);f===void 0&&(f=m(tt,Ct));let bt=S?m(tt,Ct):f;return bt.width=tt,bt.height=Ct,bt.getContext("2d").drawImage(A,0,0,tt,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+tt+"x"+Ct+")."),bt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(A,S,nt,k,rt=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let tt=S;if(S===i.RED&&(nt===i.FLOAT&&(tt=i.R32F),nt===i.HALF_FLOAT&&(tt=i.R16F),nt===i.UNSIGNED_BYTE&&(tt=i.R8)),S===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(tt=i.R8UI),nt===i.UNSIGNED_SHORT&&(tt=i.R16UI),nt===i.UNSIGNED_INT&&(tt=i.R32UI),nt===i.BYTE&&(tt=i.R8I),nt===i.SHORT&&(tt=i.R16I),nt===i.INT&&(tt=i.R32I)),S===i.RG&&(nt===i.FLOAT&&(tt=i.RG32F),nt===i.HALF_FLOAT&&(tt=i.RG16F),nt===i.UNSIGNED_BYTE&&(tt=i.RG8)),S===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(tt=i.RG8UI),nt===i.UNSIGNED_SHORT&&(tt=i.RG16UI),nt===i.UNSIGNED_INT&&(tt=i.RG32UI),nt===i.BYTE&&(tt=i.RG8I),nt===i.SHORT&&(tt=i.RG16I),nt===i.INT&&(tt=i.RG32I)),S===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),nt===i.UNSIGNED_INT&&(tt=i.RGB32UI),nt===i.BYTE&&(tt=i.RGB8I),nt===i.SHORT&&(tt=i.RGB16I),nt===i.INT&&(tt=i.RGB32I)),S===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),nt===i.UNSIGNED_INT&&(tt=i.RGBA32UI),nt===i.BYTE&&(tt=i.RGBA8I),nt===i.SHORT&&(tt=i.RGBA16I),nt===i.INT&&(tt=i.RGBA32I)),S===i.RGB&&nt===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),S===i.RGBA){let Ct=rt?Ba:Ce.getTransfer(k);nt===i.FLOAT&&(tt=i.RGBA32F),nt===i.HALF_FLOAT&&(tt=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(tt=Ct===Be?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(A,S){let nt;return A?S===null||S===Rs||S===pr?nt=i.DEPTH24_STENCIL8:S===ci?nt=i.DEPTH32F_STENCIL8:S===Kr&&(nt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Rs||S===pr?nt=i.DEPTH_COMPONENT24:S===ci?nt=i.DEPTH_COMPONENT32F:S===Kr&&(nt=i.DEPTH_COMPONENT16),nt}function T(A,S){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Pn&&A.minFilter!==xi?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function C(A){let S=A.target;S.removeEventListener("dispose",C),P(S),S.isVideoTexture&&h.delete(S)}function E(A){let S=A.target;S.removeEventListener("dispose",E),y(S)}function P(A){let S=n.get(A);if(S.__webglInit===void 0)return;let nt=A.source,k=u.get(nt);if(k){let rt=k[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&w(A),Object.keys(k).length===0&&u.delete(nt)}n.remove(A)}function w(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let nt=A.source,k=u.get(nt);delete k[S.__cacheKey],o.memory.textures--}function y(A){let S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(S.__webglFramebuffer[k]))for(let rt=0;rt<S.__webglFramebuffer[k].length;rt++)i.deleteFramebuffer(S.__webglFramebuffer[k][rt]);else i.deleteFramebuffer(S.__webglFramebuffer[k]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[k])}else{if(Array.isArray(S.__webglFramebuffer))for(let k=0;k<S.__webglFramebuffer.length;k++)i.deleteFramebuffer(S.__webglFramebuffer[k]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let k=0;k<S.__webglColorRenderbuffer.length;k++)S.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[k]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let nt=A.textures;for(let k=0,rt=nt.length;k<rt;k++){let tt=n.get(nt[k]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(nt[k])}n.remove(A)}let I=0;function q(){I=0}function R(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function J(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function ut(A,S){let nt=n.get(A);if(A.isVideoTexture&&Z(A),A.isRenderTargetTexture===!1&&A.version>0&&nt.__version!==A.version){let k=A.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(nt,A,S);return}}e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+S)}function U(A,S){let nt=n.get(A);if(A.version>0&&nt.__version!==A.version){G(nt,A,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+S)}function wt(A,S){let nt=n.get(A);if(A.version>0&&nt.__version!==A.version){G(nt,A,S);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+S)}function at(A,S){let nt=n.get(A);if(A.version>0&&nt.__version!==A.version){st(nt,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+S)}let St={[mn]:i.REPEAT,[Ss]:i.CLAMP_TO_EDGE,[lc]:i.MIRRORED_REPEAT},Bt={[Pn]:i.NEAREST,[ip]:i.NEAREST_MIPMAP_NEAREST,[So]:i.NEAREST_MIPMAP_LINEAR,[xi]:i.LINEAR,[pl]:i.LINEAR_MIPMAP_NEAREST,[Ts]:i.LINEAR_MIPMAP_LINEAR},kt={[op]:i.NEVER,[up]:i.ALWAYS,[ap]:i.LESS,[Du]:i.LEQUAL,[lp]:i.EQUAL,[fp]:i.GEQUAL,[cp]:i.GREATER,[hp]:i.NOTEQUAL};function $t(A,S){if(S.type===ci&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===xi||S.magFilter===pl||S.magFilter===So||S.magFilter===Ts||S.minFilter===xi||S.minFilter===pl||S.minFilter===So||S.minFilter===Ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,St[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,St[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,St[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Bt[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Bt[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,kt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Pn||S.minFilter!==So&&S.minFilter!==Ts||S.type===ci&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Tt(A,S){let nt=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",C));let k=S.source,rt=u.get(k);rt===void 0&&(rt={},u.set(k,rt));let tt=J(S);if(tt!==A.__cacheKey){rt[tt]===void 0&&(rt[tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),rt[tt].usedTimes++;let Ct=rt[A.__cacheKey];Ct!==void 0&&(rt[A.__cacheKey].usedTimes--,Ct.usedTimes===0&&w(S)),A.__cacheKey=tt,A.__webglTexture=rt[tt].texture}return nt}function G(A,S,nt){let k=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(k=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(k=i.TEXTURE_3D);let rt=Tt(A,S),tt=S.source;e.bindTexture(k,A.__webglTexture,i.TEXTURE0+nt);let Ct=n.get(tt);if(tt.version!==Ct.__version||rt===!0){e.activeTexture(i.TEXTURE0+nt);let bt=Ce.getPrimaries(Ce.workingColorSpace),O=S.colorSpace===Ji?null:Ce.getPrimaries(S.colorSpace),pt=S.colorSpace===Ji||bt===O?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let z=v(S.image,!1,s.maxTextureSize);z=lt(S,z);let Y=r.convert(S.format,S.colorSpace),gt=r.convert(S.type),Mt=x(S.internalFormat,Y,gt,S.colorSpace,S.isVideoTexture);$t(k,S);let _t,jt=S.mipmaps,Q=S.isVideoTexture!==!0,Pt=Ct.__version===void 0||rt===!0,W=tt.dataReady,Ht=T(S,z);if(S.isDepthTexture)Mt=_(S.format===mr,S.type),Pt&&(Q?e.texStorage2D(i.TEXTURE_2D,1,Mt,z.width,z.height):e.texImage2D(i.TEXTURE_2D,0,Mt,z.width,z.height,0,Y,gt,null));else if(S.isDataTexture)if(jt.length>0){Q&&Pt&&e.texStorage2D(i.TEXTURE_2D,Ht,Mt,jt[0].width,jt[0].height);for(let j=0,yt=jt.length;j<yt;j++)_t=jt[j],Q?W&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,_t.width,_t.height,Y,gt,_t.data):e.texImage2D(i.TEXTURE_2D,j,Mt,_t.width,_t.height,0,Y,gt,_t.data);S.generateMipmaps=!1}else Q?(Pt&&e.texStorage2D(i.TEXTURE_2D,Ht,Mt,z.width,z.height),W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,z.width,z.height,Y,gt,z.data)):e.texImage2D(i.TEXTURE_2D,0,Mt,z.width,z.height,0,Y,gt,z.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Q&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,Mt,jt[0].width,jt[0].height,z.depth);for(let j=0,yt=jt.length;j<yt;j++)if(_t=jt[j],S.format!==Kn)if(Y!==null)if(Q){if(W)if(S.layerUpdates.size>0){let Xt=$f(_t.width,_t.height,S.format,S.type);for(let Zt of S.layerUpdates){let ve=_t.data.subarray(Zt*Xt/_t.data.BYTES_PER_ELEMENT,(Zt+1)*Xt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,Zt,_t.width,_t.height,1,Y,ve)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,_t.width,_t.height,z.depth,Y,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Mt,_t.width,_t.height,z.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?W&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,_t.width,_t.height,z.depth,Y,gt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,Mt,_t.width,_t.height,z.depth,0,Y,gt,_t.data)}else{Q&&Pt&&e.texStorage2D(i.TEXTURE_2D,Ht,Mt,jt[0].width,jt[0].height);for(let j=0,yt=jt.length;j<yt;j++)_t=jt[j],S.format!==Kn?Y!==null?Q?W&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,_t.width,_t.height,Y,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,j,Mt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?W&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,_t.width,_t.height,Y,gt,_t.data):e.texImage2D(i.TEXTURE_2D,j,Mt,_t.width,_t.height,0,Y,gt,_t.data)}else if(S.isDataArrayTexture)if(Q){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,Mt,z.width,z.height,z.depth),W)if(S.layerUpdates.size>0){let j=$f(z.width,z.height,S.format,S.type);for(let yt of S.layerUpdates){let Xt=z.data.subarray(yt*j/z.data.BYTES_PER_ELEMENT,(yt+1)*j/z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,yt,z.width,z.height,1,Y,gt,Xt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,Y,gt,z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Mt,z.width,z.height,z.depth,0,Y,gt,z.data);else if(S.isData3DTexture)Q?(Pt&&e.texStorage3D(i.TEXTURE_3D,Ht,Mt,z.width,z.height,z.depth),W&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,Y,gt,z.data)):e.texImage3D(i.TEXTURE_3D,0,Mt,z.width,z.height,z.depth,0,Y,gt,z.data);else if(S.isFramebufferTexture){if(Pt)if(Q)e.texStorage2D(i.TEXTURE_2D,Ht,Mt,z.width,z.height);else{let j=z.width,yt=z.height;for(let Xt=0;Xt<Ht;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,Mt,j,yt,0,Y,gt,null),j>>=1,yt>>=1}}else if(jt.length>0){if(Q&&Pt){let j=ot(jt[0]);e.texStorage2D(i.TEXTURE_2D,Ht,Mt,j.width,j.height)}for(let j=0,yt=jt.length;j<yt;j++)_t=jt[j],Q?W&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Y,gt,_t):e.texImage2D(i.TEXTURE_2D,j,Mt,Y,gt,_t);S.generateMipmaps=!1}else if(Q){if(Pt){let j=ot(z);e.texStorage2D(i.TEXTURE_2D,Ht,Mt,j.width,j.height)}W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Y,gt,z)}else e.texImage2D(i.TEXTURE_2D,0,Mt,Y,gt,z);g(S)&&p(k),Ct.__version=tt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function st(A,S,nt){if(S.image.length!==6)return;let k=Tt(A,S),rt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+nt);let tt=n.get(rt);if(rt.version!==tt.__version||k===!0){e.activeTexture(i.TEXTURE0+nt);let Ct=Ce.getPrimaries(Ce.workingColorSpace),bt=S.colorSpace===Ji?null:Ce.getPrimaries(S.colorSpace),O=S.colorSpace===Ji||Ct===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let pt=S.isCompressedTexture||S.image[0].isCompressedTexture,z=S.image[0]&&S.image[0].isDataTexture,Y=[];for(let yt=0;yt<6;yt++)!pt&&!z?Y[yt]=v(S.image[yt],!0,s.maxCubemapSize):Y[yt]=z?S.image[yt].image:S.image[yt],Y[yt]=lt(S,Y[yt]);let gt=Y[0],Mt=r.convert(S.format,S.colorSpace),_t=r.convert(S.type),jt=x(S.internalFormat,Mt,_t,S.colorSpace),Q=S.isVideoTexture!==!0,Pt=tt.__version===void 0||k===!0,W=rt.dataReady,Ht=T(S,gt);$t(i.TEXTURE_CUBE_MAP,S);let j;if(pt){Q&&Pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,jt,gt.width,gt.height);for(let yt=0;yt<6;yt++){j=Y[yt].mipmaps;for(let Xt=0;Xt<j.length;Xt++){let Zt=j[Xt];S.format!==Kn?Mt!==null?Q?W&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Xt,0,0,Zt.width,Zt.height,Mt,Zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Xt,jt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Xt,0,0,Zt.width,Zt.height,Mt,_t,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Xt,jt,Zt.width,Zt.height,0,Mt,_t,Zt.data)}}}else{if(j=S.mipmaps,Q&&Pt){j.length>0&&Ht++;let yt=ot(Y[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,jt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(z){Q?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Y[yt].width,Y[yt].height,Mt,_t,Y[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,jt,Y[yt].width,Y[yt].height,0,Mt,_t,Y[yt].data);for(let Xt=0;Xt<j.length;Xt++){let ve=j[Xt].image[yt].image;Q?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Xt+1,0,0,ve.width,ve.height,Mt,_t,ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Xt+1,jt,ve.width,ve.height,0,Mt,_t,ve.data)}}else{Q?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Mt,_t,Y[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,jt,Mt,_t,Y[yt]);for(let Xt=0;Xt<j.length;Xt++){let Zt=j[Xt];Q?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Xt+1,0,0,Mt,_t,Zt.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Xt+1,jt,Mt,_t,Zt.image[yt])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),tt.__version=rt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Rt(A,S,nt,k,rt,tt){let Ct=r.convert(nt.format,nt.colorSpace),bt=r.convert(nt.type),O=x(nt.internalFormat,Ct,bt,nt.colorSpace),pt=n.get(S),z=n.get(nt);if(z.__renderTarget=S,!pt.__hasExternalTextures){let Y=Math.max(1,S.width>>tt),gt=Math.max(1,S.height>>tt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,tt,O,Y,gt,S.depth,0,Ct,bt,null):e.texImage2D(rt,tt,O,Y,gt,0,Ct,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),V(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,rt,z.__webglTexture,0,D(S)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,k,rt,z.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(A,S,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){let k=S.depthTexture,rt=k&&k.isDepthTexture?k.type:null,tt=_(S.stencilBuffer,rt),Ct=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=D(S);V(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,tt,S.width,S.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,tt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,tt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,A)}else{let k=S.textures;for(let rt=0;rt<k.length;rt++){let tt=k[rt],Ct=r.convert(tt.format,tt.colorSpace),bt=r.convert(tt.type),O=x(tt.internalFormat,Ct,bt,tt.colorSpace),pt=D(S);nt&&V(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,O,S.width,S.height):V(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,O,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,O,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let k=n.get(S.depthTexture);k.__renderTarget=S,(!k.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),ut(S.depthTexture,0);let rt=k.__webglTexture,tt=D(S);if(S.depthTexture.format===lr)V(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(S.depthTexture.format===mr)V(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function $(A){let S=n.get(A),nt=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let k=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),k){let rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,k.removeEventListener("dispose",rt)};k.addEventListener("dispose",rt),S.__depthDisposeCallback=rt}S.__boundDepthTexture=k}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");Gt(S.__webglFramebuffer,A)}else if(nt){S.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[k]),S.__webglDepthbuffer[k]===void 0)S.__webglDepthbuffer[k]=i.createRenderbuffer(),At(S.__webglDepthbuffer[k],A,!1);else{let rt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=S.__webglDepthbuffer[k];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),At(S.__webglDepthbuffer,A,!1);else{let k=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function F(A,S,nt){let k=n.get(A);S!==void 0&&Rt(k.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&$(A)}function X(A){let S=A.texture,nt=n.get(A),k=n.get(S);A.addEventListener("dispose",E);let rt=A.textures,tt=A.isWebGLCubeRenderTarget===!0,Ct=rt.length>1;if(Ct||(k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture()),k.__version=S.version,o.memory.textures++),tt){nt.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(S.mipmaps&&S.mipmaps.length>0){nt.__webglFramebuffer[bt]=[];for(let O=0;O<S.mipmaps.length;O++)nt.__webglFramebuffer[bt][O]=i.createFramebuffer()}else nt.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){nt.__webglFramebuffer=[];for(let bt=0;bt<S.mipmaps.length;bt++)nt.__webglFramebuffer[bt]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let bt=0,O=rt.length;bt<O;bt++){let pt=n.get(rt[bt]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&V(A)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let bt=0;bt<rt.length;bt++){let O=rt[bt];nt.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[bt]);let pt=r.convert(O.format,O.colorSpace),z=r.convert(O.type),Y=x(O.internalFormat,pt,z,O.colorSpace,A.isXRRenderTarget===!0),gt=D(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,Y,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,nt.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),At(nt.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),$t(i.TEXTURE_CUBE_MAP,S);for(let bt=0;bt<6;bt++)if(S.mipmaps&&S.mipmaps.length>0)for(let O=0;O<S.mipmaps.length;O++)Rt(nt.__webglFramebuffer[bt][O],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,O);else Rt(nt.__webglFramebuffer[bt],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);g(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let bt=0,O=rt.length;bt<O;bt++){let pt=rt[bt],z=n.get(pt);e.bindTexture(i.TEXTURE_2D,z.__webglTexture),$t(i.TEXTURE_2D,pt),Rt(nt.__webglFramebuffer,A,pt,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),g(pt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(bt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,k.__webglTexture),$t(bt,S),S.mipmaps&&S.mipmaps.length>0)for(let O=0;O<S.mipmaps.length;O++)Rt(nt.__webglFramebuffer[O],A,S,i.COLOR_ATTACHMENT0,bt,O);else Rt(nt.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,bt,0);g(S)&&p(bt),e.unbindTexture()}A.depthBuffer&&$(A)}function N(A){let S=A.textures;for(let nt=0,k=S.length;nt<k;nt++){let rt=S[nt];if(g(rt)){let tt=b(A),Ct=n.get(rt).__webglTexture;e.bindTexture(tt,Ct),p(tt),e.unbindTexture()}}}let M=[],L=[];function et(A){if(A.samples>0){if(V(A)===!1){let S=A.textures,nt=A.width,k=A.height,rt=i.COLOR_BUFFER_BIT,tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(A),bt=S.length>1;if(bt)for(let O=0;O<S.length;O++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let O=0;O<S.length;O++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[O]);let pt=n.get(S[O]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pt,0)}i.blitFramebuffer(0,0,nt,k,0,0,nt,k,rt,i.NEAREST),l===!0&&(M.length=0,L.length=0,M.push(i.COLOR_ATTACHMENT0+O),A.depthBuffer&&A.resolveDepthBuffer===!1&&(M.push(tt),L.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,M))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let O=0;O<S.length;O++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[O]);let pt=n.get(S[O]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.TEXTURE_2D,pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function D(A){return Math.min(s.maxSamples,A.samples)}function V(A){let S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Z(A){let S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function lt(A,S){let nt=A.colorSpace,k=A.format,rt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||nt!==Mr&&nt!==Ji&&(Ce.getTransfer(nt)===Be?(k!==Kn||rt!==Hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),S}function ot(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=q,this.setTexture2D=ut,this.setTexture2DArray=U,this.setTexture3D=wt,this.setTextureCube=at,this.rebindTextures=F,this.setupRenderTarget=X,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=V}function ix(i,t){function e(n,s=Ji){let r,o=Ce.getTransfer(s);if(n===Hi)return i.UNSIGNED_BYTE;if(n===Sh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Th)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bu)return i.BYTE;if(n===wu)return i.SHORT;if(n===Kr)return i.UNSIGNED_SHORT;if(n===wh)return i.INT;if(n===Rs)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===Ln)return i.HALF_FLOAT;if(n===Tu)return i.ALPHA;if(n===Ru)return i.RGB;if(n===Kn)return i.RGBA;if(n===Au)return i.LUMINANCE;if(n===Cu)return i.LUMINANCE_ALPHA;if(n===lr)return i.DEPTH_COMPONENT;if(n===mr)return i.DEPTH_STENCIL;if(n===Rh)return i.RED;if(n===Ah)return i.RED_INTEGER;if(n===Pu)return i.RG;if(n===Ch)return i.RG_INTEGER;if(n===Ph)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(o===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cc||n===hc||n===fc||n===uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dc||n===pc)return o===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gc||n===xc||n===vc||n===yc||n===_c||n===Mc||n===Ec||n===bc||n===wc||n===Sc||n===Tc||n===Rc||n===Ac||n===Cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_c)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ec)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ac)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oa||n===Pc||n===Ic)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===oa)return o===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Iu||n===Lc||n===Dc||n===Uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===oa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zc=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ne=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},sx={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ox=`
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

}`,$c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new En,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ie({vertexShader:rx,fragmentShader:ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new mt(new ce(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends ts{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,v=new $c,g=e.getContextAttributes(),p=null,b=null,x=[],_=[],T=new It,C=null,E=new Ke;E.viewport=new He;let P=new Ke;P.viewport=new He;let w=[E,P],y=new Zc,I=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let st=x[G];return st===void 0&&(st=new Zr,x[G]=st),st.getTargetRaySpace()},this.getControllerGrip=function(G){let st=x[G];return st===void 0&&(st=new Zr,x[G]=st),st.getGripSpace()},this.getHand=function(G){let st=x[G];return st===void 0&&(st=new Zr,x[G]=st),st.getHandSpace()};function R(G){let st=_.indexOf(G.inputSource);if(st===-1)return;let Rt=x[st];Rt!==void 0&&(Rt.update(G.inputSource,G.frame,c||o),Rt.dispatchEvent({type:G.type,data:G.inputSource}))}function J(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",ut);for(let G=0;G<x.length;G++){let st=_[G];st!==null&&(_[G]=null,x[G].disconnect(st))}I=null,q=null,v.reset(),t.setRenderTarget(p),d=null,u=null,f=null,s=null,b=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",J),s.addEventListener("inputsourceschange",ut),g.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){let st={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new hn(d.framebufferWidth,d.framebufferHeight,{format:Kn,type:Hi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let st=null,Rt=null,At=null;g.depth&&(At=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=g.stencil?mr:lr,Rt=g.stencil?pr:Rs);let Gt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(Gt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new hn(u.textureWidth,u.textureHeight,{format:Kn,type:Hi,depthTexture:new xa(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ut(G){for(let st=0;st<G.removed.length;st++){let Rt=G.removed[st],At=_.indexOf(Rt);At>=0&&(_[At]=null,x[At].disconnect(Rt))}for(let st=0;st<G.added.length;st++){let Rt=G.added[st],At=_.indexOf(Rt);if(At===-1){for(let $=0;$<x.length;$++)if($>=_.length){_.push(Rt),At=$;break}else if(_[$]===null){_[$]=Rt,At=$;break}if(At===-1)break}let Gt=x[At];Gt&&Gt.connect(Rt)}}let U=new B,wt=new B;function at(G,st,Rt){U.setFromMatrixPosition(st.matrixWorld),wt.setFromMatrixPosition(Rt.matrixWorld);let At=U.distanceTo(wt),Gt=st.projectionMatrix.elements,$=Rt.projectionMatrix.elements,F=Gt[14]/(Gt[10]-1),X=Gt[14]/(Gt[10]+1),N=(Gt[9]+1)/Gt[5],M=(Gt[9]-1)/Gt[5],L=(Gt[8]-1)/Gt[0],et=($[8]+1)/$[0],D=F*L,V=F*et,Z=At/(-L+et),lt=Z*-L;if(st.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(lt),G.translateZ(Z),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Gt[10]===-1)G.projectionMatrix.copy(st.projectionMatrix),G.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let ot=F+Z,A=X+Z,S=D-lt,nt=V+(At-lt),k=N*X/A*ot,rt=M*X/A*ot;G.projectionMatrix.makePerspective(S,nt,k,rt,ot,A),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function St(G,st){st===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(st.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let st=G.near,Rt=G.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(Rt=v.depthFar)),y.near=P.near=E.near=st,y.far=P.far=E.far=Rt,(I!==y.near||q!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,q=y.far),E.layers.mask=G.layers.mask|2,P.layers.mask=G.layers.mask|4,y.layers.mask=E.layers.mask|P.layers.mask;let At=G.parent,Gt=y.cameras;St(y,At);for(let $=0;$<Gt.length;$++)St(Gt[$],At);Gt.length===2?at(y,E,P):y.projectionMatrix.copy(E.projectionMatrix),Bt(G,y,At)};function Bt(G,st,Rt){Rt===null?G.matrix.copy(st.matrixWorld):(G.matrix.copy(Rt.matrixWorld),G.matrix.invert(),G.matrix.multiply(st.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(st.projectionMatrix),G.projectionMatrixInverse.copy(st.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=ca*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(G){l=G,u!==null&&(u.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let kt=null;function $t(G,st){if(h=st.getViewerPose(c||o),m=st,h!==null){let Rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let At=!1;Rt.length!==y.cameras.length&&(y.cameras.length=0,At=!0);for(let $=0;$<Rt.length;$++){let F=Rt[$],X=null;if(d!==null)X=d.getViewport(F);else{let M=f.getViewSubImage(u,F);X=M.viewport,$===0&&(t.setRenderTargetTextures(b,M.colorTexture,u.ignoreDepthValues?void 0:M.depthStencilTexture),t.setRenderTarget(b))}let N=w[$];N===void 0&&(N=new Ke,N.layers.enable($),N.viewport=new He,w[$]=N),N.matrix.fromArray(F.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(F.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(X.x,X.y,X.width,X.height),$===0&&(y.matrix.copy(N.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),At===!0&&y.cameras.push(N)}let Gt=s.enabledFeatures;if(Gt&&Gt.includes("depth-sensing")){let $=f.getDepthInformation(Rt[0]);$&&$.isValid&&$.texture&&v.init(t,$,s.renderState)}}for(let Rt=0;Rt<x.length;Rt++){let At=_[Rt],Gt=x[Rt];At!==null&&Gt!==void 0&&Gt.update(At,st,c||o)}kt&&kt(G,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),m=null}let Tt=new zu;Tt.setAnimationLoop($t),this.setAnimationLoop=function(G){kt=G},this.dispose=function(){}}},_s=new jn,ax=new fe;function lx(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Hu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,b,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===on&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===on&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=t.get(p),x=b.envMap,_=b.envMapRotation;x&&(g.envMap.value=x,_s.copy(_),_s.x*=-1,_s.y*=-1,_s.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),g.envMapRotation.value.setFromMatrix4(ax.makeRotationFromEuler(_s)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,x){let _=x.program;n.uniformBlockBinding(b,_)}function c(b,x){let _=s[b.id];_===void 0&&(m(b),_=h(b),s[b.id]=_,b.addEventListener("dispose",g));let T=x.program;n.updateUBOMapping(b,T);let C=t.render.frame;r[b.id]!==C&&(u(b),r[b.id]=C)}function h(b){let x=f();b.__bindingPointIndex=x;let _=i.createBuffer(),T=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let x=s[b.id],_=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let C=0,E=_.length;C<E;C++){let P=Array.isArray(_[C])?_[C]:[_[C]];for(let w=0,y=P.length;w<y;w++){let I=P[w];if(d(I,C,w,T)===!0){let q=I.__offset,R=Array.isArray(I.value)?I.value:[I.value],J=0;for(let ut=0;ut<R.length;ut++){let U=R[ut],wt=v(U);typeof U=="number"||typeof U=="boolean"?(I.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,q+J,I.__data)):U.isMatrix3?(I.__data[0]=U.elements[0],I.__data[1]=U.elements[1],I.__data[2]=U.elements[2],I.__data[3]=0,I.__data[4]=U.elements[3],I.__data[5]=U.elements[4],I.__data[6]=U.elements[5],I.__data[7]=0,I.__data[8]=U.elements[6],I.__data[9]=U.elements[7],I.__data[10]=U.elements[8],I.__data[11]=0):(U.toArray(I.__data,J),J+=wt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,x,_,T){let C=b.value,E=x+"_"+_;if(T[E]===void 0)return typeof C=="number"||typeof C=="boolean"?T[E]=C:T[E]=C.clone(),!0;{let P=T[E];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return T[E]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function m(b){let x=b.uniforms,_=0,T=16;for(let E=0,P=x.length;E<P;E++){let w=Array.isArray(x[E])?x[E]:[x[E]];for(let y=0,I=w.length;y<I;y++){let q=w[y],R=Array.isArray(q.value)?q.value:[q.value];for(let J=0,ut=R.length;J<ut;J++){let U=R[J],wt=v(U),at=_%T,St=at%wt.boundary,Bt=at+St;_+=St,Bt!==0&&T-Bt<wt.storage&&(_+=T-Bt),q.__data=new Float32Array(wt.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=_,_+=wt.storage}}}let C=_%T;return C>0&&(_+=T-C),b.__size=_,b.__cache={},this}function v(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function g(b){let x=b.target;x.removeEventListener("dispose",g);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Mi=class{constructor(t={}){let{canvas:e=pp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,b=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this.toneMapping=Ki,this.toneMappingExposure=1;let _=this,T=!1,C=0,E=0,P=null,w=-1,y=null,I=new He,q=new He,R=null,J=new Dt(0),ut=0,U=e.width,wt=e.height,at=1,St=null,Bt=null,kt=new He(0,0,U,wt),$t=new He(0,0,U,wt),Tt=!1,G=new Qr,st=!1,Rt=!1,At=new fe,Gt=new fe,$=new B,F=new He,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},N=!1;function M(){return P===null?at:1}let L=n;function et(H,ht){return e.getContext(H,ht)}try{let H={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Zt,!1),L===null){let ht="webgl2";if(L=et(ht,H),L===null)throw et(ht)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(H){throw console.error("THREE.WebGLRenderer: "+H.message),H}let D,V,Z,lt,ot,A,S,nt,k,rt,tt,Ct,bt,O,pt,z,Y,gt,Mt,_t,jt,Q,Pt,W;function Ht(){D=new Sg(L),D.init(),Q=new ix(L,D),V=new yg(L,D,t,Q),Z=new tx(L,D),V.reverseDepthBuffer&&u&&Z.buffers.depth.setReversed(!0),lt=new Ag(L),ot=new O1,A=new nx(L,D,Z,ot,V,Q,lt),S=new Mg(_),nt=new wg(_),k=new Np(L),Pt=new xg(L,k),rt=new Tg(L,k,lt,Pt),tt=new Pg(L,rt,k,lt),Mt=new Cg(L,V,A),z=new _g(ot),Ct=new k1(_,S,nt,D,V,Pt,z),bt=new lx(_,ot),O=new V1,pt=new $1(D),gt=new gg(_,S,nt,Z,tt,d,l),Y=new j1(_,tt,V),W=new cx(L,lt,V,Z),_t=new vg(L,D,lt),jt=new Rg(L,D,lt),lt.programs=Ct.programs,_.capabilities=V,_.extensions=D,_.properties=ot,_.renderLists=O,_.shadowMap=Y,_.state=Z,_.info=lt}Ht();let j=new Jc(_,L);this.xr=j,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let H=D.get("WEBGL_lose_context");H&&H.loseContext()},this.forceContextRestore=function(){let H=D.get("WEBGL_lose_context");H&&H.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(H){H!==void 0&&(at=H,this.setSize(U,wt,!1))},this.getSize=function(H){return H.set(U,wt)},this.setSize=function(H,ht,xt=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=H,wt=ht,e.width=Math.floor(H*at),e.height=Math.floor(ht*at),xt===!0&&(e.style.width=H+"px",e.style.height=ht+"px"),this.setViewport(0,0,H,ht)},this.getDrawingBufferSize=function(H){return H.set(U*at,wt*at).floor()},this.setDrawingBufferSize=function(H,ht,xt){U=H,wt=ht,at=xt,e.width=Math.floor(H*xt),e.height=Math.floor(ht*xt),this.setViewport(0,0,H,ht)},this.getCurrentViewport=function(H){return H.copy(I)},this.getViewport=function(H){return H.copy(kt)},this.setViewport=function(H,ht,xt,vt){H.isVector4?kt.set(H.x,H.y,H.z,H.w):kt.set(H,ht,xt,vt),Z.viewport(I.copy(kt).multiplyScalar(at).round())},this.getScissor=function(H){return H.copy($t)},this.setScissor=function(H,ht,xt,vt){H.isVector4?$t.set(H.x,H.y,H.z,H.w):$t.set(H,ht,xt,vt),Z.scissor(q.copy($t).multiplyScalar(at).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(H){Z.setScissorTest(Tt=H)},this.setOpaqueSort=function(H){St=H},this.setTransparentSort=function(H){Bt=H},this.getClearColor=function(H){return H.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor.apply(gt,arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha.apply(gt,arguments)},this.clear=function(H=!0,ht=!0,xt=!0){let vt=0;if(H){let ct=!1;if(P!==null){let Vt=P.texture.format;ct=Vt===Ph||Vt===Ch||Vt===Ah}if(ct){let Vt=P.texture.type,Jt=Vt===Hi||Vt===Rs||Vt===Kr||Vt===pr||Vt===Sh||Vt===Th,oe=gt.getClearColor(),se=gt.getClearAlpha(),ge=oe.r,me=oe.g,re=oe.b;Jt?(m[0]=ge,m[1]=me,m[2]=re,m[3]=se,L.clearBufferuiv(L.COLOR,0,m)):(v[0]=ge,v[1]=me,v[2]=re,v[3]=se,L.clearBufferiv(L.COLOR,0,v))}else vt|=L.COLOR_BUFFER_BIT}ht&&(vt|=L.DEPTH_BUFFER_BIT),xt&&(vt|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(vt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Zt,!1),O.dispose(),pt.dispose(),ot.dispose(),S.dispose(),nt.dispose(),tt.dispose(),Pt.dispose(),W.dispose(),Ct.dispose(),j.dispose(),j.removeEventListener("sessionstart",yo),j.removeEventListener("sessionend",_o),Si.stop()};function yt(H){H.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Xt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let H=lt.autoReset,ht=Y.enabled,xt=Y.autoUpdate,vt=Y.needsUpdate,ct=Y.type;Ht(),lt.autoReset=H,Y.enabled=ht,Y.autoUpdate=xt,Y.needsUpdate=vt,Y.type=ct}function Zt(H){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",H.statusMessage)}function ve(H){let ht=H.target;ht.removeEventListener("dispose",ve),Ye(ht)}function Ye(H){sn(H),ot.remove(H)}function sn(H){let ht=ot.get(H).programs;ht!==void 0&&(ht.forEach(function(xt){Ct.releaseProgram(xt)}),H.isShaderMaterial&&Ct.releaseShaderCache(H))}this.renderBufferDirect=function(H,ht,xt,vt,ct,Vt){ht===null&&(ht=X);let Jt=ct.isMesh&&ct.matrixWorld.determinant()<0,oe=Nr(H,ht,xt,vt,ct);Z.setMaterial(vt,Jt);let se=xt.index,ge=1;if(vt.wireframe===!0){if(se=rt.getWireframeAttribute(xt),se===void 0)return;ge=2}let me=xt.drawRange,re=xt.attributes.position,Ae=me.start*ge,Fe=(me.start+me.count)*ge;Vt!==null&&(Ae=Math.max(Ae,Vt.start*ge),Fe=Math.min(Fe,(Vt.start+Vt.count)*ge)),se!==null?(Ae=Math.max(Ae,0),Fe=Math.min(Fe,se.count)):re!=null&&(Ae=Math.max(Ae,0),Fe=Math.min(Fe,re.count));let Ge=Fe-Ae;if(Ge<0||Ge===1/0)return;Pt.setup(ct,vt,oe,xt,se);let it,K=_t;if(se!==null&&(it=k.get(se),K=jt,K.setIndex(it)),ct.isMesh)vt.wireframe===!0?(Z.setLineWidth(vt.wireframeLinewidth*M()),K.setMode(L.LINES)):K.setMode(L.TRIANGLES);else if(ct.isLine){let ft=vt.linewidth;ft===void 0&&(ft=1),Z.setLineWidth(ft*M()),ct.isLineSegments?K.setMode(L.LINES):ct.isLineLoop?K.setMode(L.LINE_LOOP):K.setMode(L.LINE_STRIP)}else ct.isPoints?K.setMode(L.POINTS):ct.isSprite&&K.setMode(L.TRIANGLES);if(ct.isBatchedMesh)if(ct._multiDrawInstances!==null)K.renderMultiDrawInstances(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount,ct._multiDrawInstances);else if(D.get("WEBGL_multi_draw"))K.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{let ft=ct._multiDrawStarts,Ft=ct._multiDrawCounts,Nt=ct._multiDrawCount,Et=se?k.get(se).bytesPerElement:1,ie=ot.get(vt).currentProgram.getUniforms();for(let qt=0;qt<Nt;qt++)ie.setValue(L,"_gl_DrawID",qt),K.render(ft[qt]/Et,Ft[qt])}else if(ct.isInstancedMesh)K.renderInstances(Ae,Ge,ct.count);else if(xt.isInstancedBufferGeometry){let ft=xt._maxInstanceCount!==void 0?xt._maxInstanceCount:1/0,Ft=Math.min(xt.instanceCount,ft);K.renderInstances(Ae,Ge,Ft)}else K.render(Ae,Ge)};function De(H,ht,xt){H.transparent===!0&&H.side===Me&&H.forceSinglePass===!1?(H.side=on,H.needsUpdate=!0,Vi(H,ht,xt),H.side=Qi,H.needsUpdate=!0,Vi(H,ht,xt),H.side=Me):Vi(H,ht,xt)}this.compile=function(H,ht,xt=null){xt===null&&(xt=H),p=pt.get(xt),p.init(ht),x.push(p),xt.traverseVisible(function(ct){ct.isLight&&ct.layers.test(ht.layers)&&(p.pushLight(ct),ct.castShadow&&p.pushShadow(ct))}),H!==xt&&H.traverseVisible(function(ct){ct.isLight&&ct.layers.test(ht.layers)&&(p.pushLight(ct),ct.castShadow&&p.pushShadow(ct))}),p.setupLights();let vt=new Set;return H.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;let Vt=ct.material;if(Vt)if(Array.isArray(Vt))for(let Jt=0;Jt<Vt.length;Jt++){let oe=Vt[Jt];De(oe,xt,ct),vt.add(oe)}else De(Vt,xt,ct),vt.add(Vt)}),x.pop(),p=null,vt},this.compileAsync=function(H,ht,xt=null){let vt=this.compile(H,ht,xt);return new Promise(ct=>{function Vt(){if(vt.forEach(function(Jt){ot.get(Jt).currentProgram.isReady()&&vt.delete(Jt)}),vt.size===0){ct(H);return}setTimeout(Vt,10)}D.get("KHR_parallel_shader_compile")!==null?Vt():setTimeout(Vt,10)})};let kn=null;function ri(H){kn&&kn(H)}function yo(){Si.stop()}function _o(){Si.start()}let Si=new zu;Si.setAnimationLoop(ri),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(H){kn=H,j.setAnimationLoop(H),H===null?Si.stop():Si.start()},j.addEventListener("sessionstart",yo),j.addEventListener("sessionend",_o),this.render=function(H,ht){if(ht!==void 0&&ht.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ht.parent===null&&ht.matrixWorldAutoUpdate===!0&&ht.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(ht),ht=j.getCamera()),H.isScene===!0&&H.onBeforeRender(_,H,ht,P),p=pt.get(H,x.length),p.init(ht),x.push(p),Gt.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),G.setFromProjectionMatrix(Gt),Rt=this.localClippingEnabled,st=z.init(this.clippingPlanes,Rt),g=O.get(H,b.length),g.init(),b.push(g),j.enabled===!0&&j.isPresenting===!0){let Vt=_.xr.getDepthSensingMesh();Vt!==null&&ps(Vt,ht,-1/0,_.sortObjects)}ps(H,ht,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(St,Bt),N=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,N&&gt.addToRenderList(g,H),this.info.render.frame++,st===!0&&z.beginShadows();let xt=p.state.shadowsArray;Y.render(xt,H,ht),st===!0&&z.endShadows(),this.info.autoReset===!0&&this.info.reset();let vt=g.opaque,ct=g.transmissive;if(p.setupLights(),ht.isArrayCamera){let Vt=ht.cameras;if(ct.length>0)for(let Jt=0,oe=Vt.length;Jt<oe;Jt++){let se=Vt[Jt];Os(vt,ct,H,se)}N&&gt.render(H);for(let Jt=0,oe=Vt.length;Jt<oe;Jt++){let se=Vt[Jt];ks(g,H,se,se.viewport)}}else ct.length>0&&Os(vt,ct,H,ht),N&&gt.render(H),ks(g,H,ht);P!==null&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),H.isScene===!0&&H.onAfterRender(_,H,ht),Pt.resetDefaultState(),w=-1,y=null,x.pop(),x.length>0?(p=x[x.length-1],st===!0&&z.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function ps(H,ht,xt,vt){if(H.visible===!1)return;if(H.layers.test(ht.layers)){if(H.isGroup)xt=H.renderOrder;else if(H.isLOD)H.autoUpdate===!0&&H.update(ht);else if(H.isLight)p.pushLight(H),H.castShadow&&p.pushShadow(H);else if(H.isSprite){if(!H.frustumCulled||G.intersectsSprite(H)){vt&&F.setFromMatrixPosition(H.matrixWorld).applyMatrix4(Gt);let Jt=tt.update(H),oe=H.material;oe.visible&&g.push(H,Jt,oe,xt,F.z,null)}}else if((H.isMesh||H.isLine||H.isPoints)&&(!H.frustumCulled||G.intersectsObject(H))){let Jt=tt.update(H),oe=H.material;if(vt&&(H.boundingSphere!==void 0?(H.boundingSphere===null&&H.computeBoundingSphere(),F.copy(H.boundingSphere.center)):(Jt.boundingSphere===null&&Jt.computeBoundingSphere(),F.copy(Jt.boundingSphere.center)),F.applyMatrix4(H.matrixWorld).applyMatrix4(Gt)),Array.isArray(oe)){let se=Jt.groups;for(let ge=0,me=se.length;ge<me;ge++){let re=se[ge],Ae=oe[re.materialIndex];Ae&&Ae.visible&&g.push(H,Jt,Ae,xt,F.z,re)}}else oe.visible&&g.push(H,Jt,oe,xt,F.z,null)}}let Vt=H.children;for(let Jt=0,oe=Vt.length;Jt<oe;Jt++)ps(Vt[Jt],ht,xt,vt)}function ks(H,ht,xt,vt){let ct=H.opaque,Vt=H.transmissive,Jt=H.transparent;p.setupLightsView(xt),st===!0&&z.setGlobalState(_.clippingPlanes,xt),vt&&Z.viewport(I.copy(vt)),ct.length>0&&Gi(ct,ht,xt),Vt.length>0&&Gi(Vt,ht,xt),Jt.length>0&&Gi(Jt,ht,xt),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Os(H,ht,xt,vt){if((xt.isScene===!0?xt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[vt.id]===void 0&&(p.state.transmissionRenderTarget[vt.id]=new hn(1,1,{generateMipmaps:!0,type:D.has("EXT_color_buffer_half_float")||D.has("EXT_color_buffer_float")?Ln:Hi,minFilter:Ts,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));let Vt=p.state.transmissionRenderTarget[vt.id],Jt=vt.viewport||I;Vt.setSize(Jt.z,Jt.w);let oe=_.getRenderTarget();_.setRenderTarget(Vt),_.getClearColor(J),ut=_.getClearAlpha(),ut<1&&_.setClearColor(16777215,.5),_.clear(),N&&gt.render(xt);let se=_.toneMapping;_.toneMapping=Ki;let ge=vt.viewport;if(vt.viewport!==void 0&&(vt.viewport=void 0),p.setupLightsView(vt),st===!0&&z.setGlobalState(_.clippingPlanes,vt),Gi(H,xt,vt),A.updateMultisampleRenderTarget(Vt),A.updateRenderTargetMipmap(Vt),D.has("WEBGL_multisampled_render_to_texture")===!1){let me=!1;for(let re=0,Ae=ht.length;re<Ae;re++){let Fe=ht[re],Ge=Fe.object,it=Fe.geometry,K=Fe.material,ft=Fe.group;if(K.side===Me&&Ge.layers.test(vt.layers)){let Ft=K.side;K.side=on,K.needsUpdate=!0,Gs(Ge,xt,vt,it,K,ft),K.side=Ft,K.needsUpdate=!0,me=!0}}me===!0&&(A.updateMultisampleRenderTarget(Vt),A.updateRenderTargetMipmap(Vt))}_.setRenderTarget(oe),_.setClearColor(J,ut),ge!==void 0&&(vt.viewport=ge),_.toneMapping=se}function Gi(H,ht,xt){let vt=ht.isScene===!0?ht.overrideMaterial:null;for(let ct=0,Vt=H.length;ct<Vt;ct++){let Jt=H[ct],oe=Jt.object,se=Jt.geometry,ge=vt===null?Jt.material:vt,me=Jt.group;oe.layers.test(xt.layers)&&Gs(oe,ht,xt,se,ge,me)}}function Gs(H,ht,xt,vt,ct,Vt){H.onBeforeRender(_,ht,xt,vt,ct,Vt),H.modelViewMatrix.multiplyMatrices(xt.matrixWorldInverse,H.matrixWorld),H.normalMatrix.getNormalMatrix(H.modelViewMatrix),ct.onBeforeRender(_,ht,xt,vt,H,Vt),ct.transparent===!0&&ct.side===Me&&ct.forceSinglePass===!1?(ct.side=on,ct.needsUpdate=!0,_.renderBufferDirect(xt,ht,vt,ct,H,Vt),ct.side=Qi,ct.needsUpdate=!0,_.renderBufferDirect(xt,ht,vt,ct,H,Vt),ct.side=Me):_.renderBufferDirect(xt,ht,vt,ct,H,Vt),H.onAfterRender(_,ht,xt,vt,ct,Vt)}function Vi(H,ht,xt){ht.isScene!==!0&&(ht=X);let vt=ot.get(H),ct=p.state.lights,Vt=p.state.shadowsArray,Jt=ct.state.version,oe=Ct.getParameters(H,ct.state,Vt,ht,xt),se=Ct.getProgramCacheKey(oe),ge=vt.programs;vt.environment=H.isMeshStandardMaterial?ht.environment:null,vt.fog=ht.fog,vt.envMap=(H.isMeshStandardMaterial?nt:S).get(H.envMap||vt.environment),vt.envMapRotation=vt.environment!==null&&H.envMap===null?ht.environmentRotation:H.envMapRotation,ge===void 0&&(H.addEventListener("dispose",ve),ge=new Map,vt.programs=ge);let me=ge.get(se);if(me!==void 0){if(vt.currentProgram===me&&vt.lightsStateVersion===Jt)return Vs(H,oe),me}else oe.uniforms=Ct.getUniforms(H),H.onBeforeCompile(oe,_),me=Ct.acquireProgram(oe,se),ge.set(se,me),vt.uniforms=oe.uniforms;let re=vt.uniforms;return(!H.isShaderMaterial&&!H.isRawShaderMaterial||H.clipping===!0)&&(re.clippingPlanes=z.uniform),Vs(H,oe),vt.needsLights=bo(H),vt.lightsStateVersion=Jt,vt.needsLights&&(re.ambientLightColor.value=ct.state.ambient,re.lightProbe.value=ct.state.probe,re.directionalLights.value=ct.state.directional,re.directionalLightShadows.value=ct.state.directionalShadow,re.spotLights.value=ct.state.spot,re.spotLightShadows.value=ct.state.spotShadow,re.rectAreaLights.value=ct.state.rectArea,re.ltc_1.value=ct.state.rectAreaLTC1,re.ltc_2.value=ct.state.rectAreaLTC2,re.pointLights.value=ct.state.point,re.pointLightShadows.value=ct.state.pointShadow,re.hemisphereLights.value=ct.state.hemi,re.directionalShadowMap.value=ct.state.directionalShadowMap,re.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,re.spotShadowMap.value=ct.state.spotShadowMap,re.spotLightMatrix.value=ct.state.spotLightMatrix,re.spotLightMap.value=ct.state.spotLightMap,re.pointShadowMap.value=ct.state.pointShadowMap,re.pointShadowMatrix.value=ct.state.pointShadowMatrix),vt.currentProgram=me,vt.uniformsList=null,me}function Mo(H){if(H.uniformsList===null){let ht=H.currentProgram.getUniforms();H.uniformsList=hr.seqWithValue(ht.seq,H.uniforms)}return H.uniformsList}function Vs(H,ht){let xt=ot.get(H);xt.outputColorSpace=ht.outputColorSpace,xt.batching=ht.batching,xt.batchingColor=ht.batchingColor,xt.instancing=ht.instancing,xt.instancingColor=ht.instancingColor,xt.instancingMorph=ht.instancingMorph,xt.skinning=ht.skinning,xt.morphTargets=ht.morphTargets,xt.morphNormals=ht.morphNormals,xt.morphColors=ht.morphColors,xt.morphTargetsCount=ht.morphTargetsCount,xt.numClippingPlanes=ht.numClippingPlanes,xt.numIntersection=ht.numClipIntersection,xt.vertexAlphas=ht.vertexAlphas,xt.vertexTangents=ht.vertexTangents,xt.toneMapping=ht.toneMapping}function Nr(H,ht,xt,vt,ct){ht.isScene!==!0&&(ht=X),A.resetTextureUnits();let Vt=ht.fog,Jt=vt.isMeshStandardMaterial?ht.environment:null,oe=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Mr,se=(vt.isMeshStandardMaterial?nt:S).get(vt.envMap||Jt),ge=vt.vertexColors===!0&&!!xt.attributes.color&&xt.attributes.color.itemSize===4,me=!!xt.attributes.tangent&&(!!vt.normalMap||vt.anisotropy>0),re=!!xt.morphAttributes.position,Ae=!!xt.morphAttributes.normal,Fe=!!xt.morphAttributes.color,Ge=Ki;vt.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ge=_.toneMapping);let it=xt.morphAttributes.position||xt.morphAttributes.normal||xt.morphAttributes.color,K=it!==void 0?it.length:0,ft=ot.get(vt),Ft=p.state.lights;if(st===!0&&(Rt===!0||H!==y)){let ae=H===y&&vt.id===w;z.setState(vt,H,ae)}let Nt=!1;vt.version===ft.__version?(ft.needsLights&&ft.lightsStateVersion!==Ft.state.version||ft.outputColorSpace!==oe||ct.isBatchedMesh&&ft.batching===!1||!ct.isBatchedMesh&&ft.batching===!0||ct.isBatchedMesh&&ft.batchingColor===!0&&ct.colorTexture===null||ct.isBatchedMesh&&ft.batchingColor===!1&&ct.colorTexture!==null||ct.isInstancedMesh&&ft.instancing===!1||!ct.isInstancedMesh&&ft.instancing===!0||ct.isSkinnedMesh&&ft.skinning===!1||!ct.isSkinnedMesh&&ft.skinning===!0||ct.isInstancedMesh&&ft.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&ft.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&ft.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&ft.instancingMorph===!1&&ct.morphTexture!==null||ft.envMap!==se||vt.fog===!0&&ft.fog!==Vt||ft.numClippingPlanes!==void 0&&(ft.numClippingPlanes!==z.numPlanes||ft.numIntersection!==z.numIntersection)||ft.vertexAlphas!==ge||ft.vertexTangents!==me||ft.morphTargets!==re||ft.morphNormals!==Ae||ft.morphColors!==Fe||ft.toneMapping!==Ge||ft.morphTargetsCount!==K)&&(Nt=!0):(Nt=!0,ft.__version=vt.version);let Et=ft.currentProgram;Nt===!0&&(Et=Vi(vt,ht,ct));let ie=!1,qt=!1,te=!1,Lt=Et.getUniforms(),Ut=ft.uniforms;if(Z.useProgram(Et.program)&&(ie=!0,qt=!0,te=!0),vt.id!==w&&(w=vt.id,qt=!0),ie||y!==H){Z.buffers.depth.getReversed()?(At.copy(H.projectionMatrix),gp(At),xp(At),Lt.setValue(L,"projectionMatrix",At)):Lt.setValue(L,"projectionMatrix",H.projectionMatrix),Lt.setValue(L,"viewMatrix",H.matrixWorldInverse);let qe=Lt.map.cameraPosition;qe!==void 0&&qe.setValue(L,$.setFromMatrixPosition(H.matrixWorld)),V.logarithmicDepthBuffer&&Lt.setValue(L,"logDepthBufFC",2/(Math.log(H.far+1)/Math.LN2)),(vt.isMeshPhongMaterial||vt.isMeshToonMaterial||vt.isMeshLambertMaterial||vt.isMeshBasicMaterial||vt.isMeshStandardMaterial||vt.isShaderMaterial)&&Lt.setValue(L,"isOrthographic",H.isOrthographicCamera===!0),y!==H&&(y=H,qt=!0,te=!0)}if(ct.isSkinnedMesh){Lt.setOptional(L,ct,"bindMatrix"),Lt.setOptional(L,ct,"bindMatrixInverse");let ae=ct.skeleton;ae&&(ae.boneTexture===null&&ae.computeBoneTexture(),Lt.setValue(L,"boneTexture",ae.boneTexture,A))}ct.isBatchedMesh&&(Lt.setOptional(L,ct,"batchingTexture"),Lt.setValue(L,"batchingTexture",ct._matricesTexture,A),Lt.setOptional(L,ct,"batchingIdTexture"),Lt.setValue(L,"batchingIdTexture",ct._indirectTexture,A),Lt.setOptional(L,ct,"batchingColorTexture"),ct._colorsTexture!==null&&Lt.setValue(L,"batchingColorTexture",ct._colorsTexture,A));let Ot=xt.morphAttributes;if((Ot.position!==void 0||Ot.normal!==void 0||Ot.color!==void 0)&&Mt.update(ct,xt,Et),(qt||ft.receiveShadow!==ct.receiveShadow)&&(ft.receiveShadow=ct.receiveShadow,Lt.setValue(L,"receiveShadow",ct.receiveShadow)),vt.isMeshGouraudMaterial&&vt.envMap!==null&&(Ut.envMap.value=se,Ut.flipEnvMap.value=se.isCubeTexture&&se.isRenderTargetTexture===!1?-1:1),vt.isMeshStandardMaterial&&vt.envMap===null&&ht.environment!==null&&(Ut.envMapIntensity.value=ht.environmentIntensity),qt&&(Lt.setValue(L,"toneMappingExposure",_.toneMappingExposure),ft.needsLights&&Eo(Ut,te),Vt&&vt.fog===!0&&bt.refreshFogUniforms(Ut,Vt),bt.refreshMaterialUniforms(Ut,vt,at,wt,p.state.transmissionRenderTarget[H.id]),hr.upload(L,Mo(ft),Ut,A)),vt.isShaderMaterial&&vt.uniformsNeedUpdate===!0&&(hr.upload(L,Mo(ft),Ut,A),vt.uniformsNeedUpdate=!1),vt.isSpriteMaterial&&Lt.setValue(L,"center",ct.center),Lt.setValue(L,"modelViewMatrix",ct.modelViewMatrix),Lt.setValue(L,"normalMatrix",ct.normalMatrix),Lt.setValue(L,"modelMatrix",ct.matrixWorld),vt.isShaderMaterial||vt.isRawShaderMaterial){let ae=vt.uniformsGroups;for(let qe=0,gn=ae.length;qe<gn;qe++){let Ti=ae[qe];W.update(Ti,Et),W.bind(Ti,Et)}}return Et}function Eo(H,ht){H.ambientLightColor.needsUpdate=ht,H.lightProbe.needsUpdate=ht,H.directionalLights.needsUpdate=ht,H.directionalLightShadows.needsUpdate=ht,H.pointLights.needsUpdate=ht,H.pointLightShadows.needsUpdate=ht,H.spotLights.needsUpdate=ht,H.spotLightShadows.needsUpdate=ht,H.rectAreaLights.needsUpdate=ht,H.hemisphereLights.needsUpdate=ht}function bo(H){return H.isMeshLambertMaterial||H.isMeshToonMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isShadowMaterial||H.isShaderMaterial&&H.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(H,ht,xt){ot.get(H.texture).__webglTexture=ht,ot.get(H.depthTexture).__webglTexture=xt;let vt=ot.get(H);vt.__hasExternalTextures=!0,vt.__autoAllocateDepthBuffer=xt===void 0,vt.__autoAllocateDepthBuffer||D.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),vt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(H,ht){let xt=ot.get(H);xt.__webglFramebuffer=ht,xt.__useDefaultFramebuffer=ht===void 0},this.setRenderTarget=function(H,ht=0,xt=0){P=H,C=ht,E=xt;let vt=!0,ct=null,Vt=!1,Jt=!1;if(H){let se=ot.get(H);if(se.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(L.FRAMEBUFFER,null),vt=!1;else if(se.__webglFramebuffer===void 0)A.setupRenderTarget(H);else if(se.__hasExternalTextures)A.rebindTextures(H,ot.get(H.texture).__webglTexture,ot.get(H.depthTexture).__webglTexture);else if(H.depthBuffer){let re=H.depthTexture;if(se.__boundDepthTexture!==re){if(re!==null&&ot.has(re)&&(H.width!==re.image.width||H.height!==re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(H)}}let ge=H.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(Jt=!0);let me=ot.get(H).__webglFramebuffer;H.isWebGLCubeRenderTarget?(Array.isArray(me[ht])?ct=me[ht][xt]:ct=me[ht],Vt=!0):H.samples>0&&A.useMultisampledRTT(H)===!1?ct=ot.get(H).__webglMultisampledFramebuffer:Array.isArray(me)?ct=me[xt]:ct=me,I.copy(H.viewport),q.copy(H.scissor),R=H.scissorTest}else I.copy(kt).multiplyScalar(at).floor(),q.copy($t).multiplyScalar(at).floor(),R=Tt;if(Z.bindFramebuffer(L.FRAMEBUFFER,ct)&&vt&&Z.drawBuffers(H,ct),Z.viewport(I),Z.scissor(q),Z.setScissorTest(R),Vt){let se=ot.get(H.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+ht,se.__webglTexture,xt)}else if(Jt){let se=ot.get(H.texture),ge=ht||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,se.__webglTexture,xt||0,ge)}w=-1},this.readRenderTargetPixels=function(H,ht,xt,vt,ct,Vt,Jt){if(!(H&&H.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let oe=ot.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&Jt!==void 0&&(oe=oe[Jt]),oe){Z.bindFramebuffer(L.FRAMEBUFFER,oe);try{let se=H.texture,ge=se.format,me=se.type;if(!V.textureFormatReadable(ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!V.textureTypeReadable(me)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ht>=0&&ht<=H.width-vt&&xt>=0&&xt<=H.height-ct&&L.readPixels(ht,xt,vt,ct,Q.convert(ge),Q.convert(me),Vt)}finally{let se=P!==null?ot.get(P).__webglFramebuffer:null;Z.bindFramebuffer(L.FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(H,ht,xt,vt,ct,Vt,Jt){if(!(H&&H.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let oe=ot.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&Jt!==void 0&&(oe=oe[Jt]),oe){let se=H.texture,ge=se.format,me=se.type;if(!V.textureFormatReadable(ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!V.textureTypeReadable(me))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ht>=0&&ht<=H.width-vt&&xt>=0&&xt<=H.height-ct){Z.bindFramebuffer(L.FRAMEBUFFER,oe);let re=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,re),L.bufferData(L.PIXEL_PACK_BUFFER,Vt.byteLength,L.STREAM_READ),L.readPixels(ht,xt,vt,ct,Q.convert(ge),Q.convert(me),0);let Ae=P!==null?ot.get(P).__webglFramebuffer:null;Z.bindFramebuffer(L.FRAMEBUFFER,Ae);let Fe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await mp(L,Fe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,re),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Vt),L.deleteBuffer(re),L.deleteSync(Fe),Vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(H,ht=null,xt=0){H.isTexture!==!0&&(Xr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ht=arguments[0]||null,H=arguments[1]);let vt=Math.pow(2,-xt),ct=Math.floor(H.image.width*vt),Vt=Math.floor(H.image.height*vt),Jt=ht!==null?ht.x:0,oe=ht!==null?ht.y:0;A.setTexture2D(H,0),L.copyTexSubImage2D(L.TEXTURE_2D,xt,0,0,Jt,oe,ct,Vt),Z.unbindTexture()},this.copyTextureToTexture=function(H,ht,xt=null,vt=null,ct=0){H.isTexture!==!0&&(Xr("WebGLRenderer: copyTextureToTexture function signature has changed."),vt=arguments[0]||null,H=arguments[1],ht=arguments[2],ct=arguments[3]||0,xt=null);let Vt,Jt,oe,se,ge,me,re,Ae,Fe,Ge=H.isCompressedTexture?H.mipmaps[ct]:H.image;xt!==null?(Vt=xt.max.x-xt.min.x,Jt=xt.max.y-xt.min.y,oe=xt.isBox3?xt.max.z-xt.min.z:1,se=xt.min.x,ge=xt.min.y,me=xt.isBox3?xt.min.z:0):(Vt=Ge.width,Jt=Ge.height,oe=Ge.depth||1,se=0,ge=0,me=0),vt!==null?(re=vt.x,Ae=vt.y,Fe=vt.z):(re=0,Ae=0,Fe=0);let it=Q.convert(ht.format),K=Q.convert(ht.type),ft;ht.isData3DTexture?(A.setTexture3D(ht,0),ft=L.TEXTURE_3D):ht.isDataArrayTexture||ht.isCompressedArrayTexture?(A.setTexture2DArray(ht,0),ft=L.TEXTURE_2D_ARRAY):(A.setTexture2D(ht,0),ft=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,ht.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ht.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,ht.unpackAlignment);let Ft=L.getParameter(L.UNPACK_ROW_LENGTH),Nt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Et=L.getParameter(L.UNPACK_SKIP_PIXELS),ie=L.getParameter(L.UNPACK_SKIP_ROWS),qt=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ge.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ge.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,se),L.pixelStorei(L.UNPACK_SKIP_ROWS,ge),L.pixelStorei(L.UNPACK_SKIP_IMAGES,me);let te=H.isDataArrayTexture||H.isData3DTexture,Lt=ht.isDataArrayTexture||ht.isData3DTexture;if(H.isRenderTargetTexture||H.isDepthTexture){let Ut=ot.get(H),Ot=ot.get(ht),ae=ot.get(Ut.__renderTarget),qe=ot.get(Ot.__renderTarget);Z.bindFramebuffer(L.READ_FRAMEBUFFER,ae.__webglFramebuffer),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let gn=0;gn<oe;gn++)te&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ot.get(H).__webglTexture,ct,me+gn),H.isDepthTexture?(Lt&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ot.get(ht).__webglTexture,ct,Fe+gn),L.blitFramebuffer(se,ge,Vt,Jt,re,Ae,Vt,Jt,L.DEPTH_BUFFER_BIT,L.NEAREST)):Lt?L.copyTexSubImage3D(ft,ct,re,Ae,Fe+gn,se,ge,Vt,Jt):L.copyTexSubImage2D(ft,ct,re,Ae,Fe+gn,se,ge,Vt,Jt);Z.bindFramebuffer(L.READ_FRAMEBUFFER,null),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Lt?H.isDataTexture||H.isData3DTexture?L.texSubImage3D(ft,ct,re,Ae,Fe,Vt,Jt,oe,it,K,Ge.data):ht.isCompressedArrayTexture?L.compressedTexSubImage3D(ft,ct,re,Ae,Fe,Vt,Jt,oe,it,Ge.data):L.texSubImage3D(ft,ct,re,Ae,Fe,Vt,Jt,oe,it,K,Ge):H.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ct,re,Ae,Vt,Jt,it,K,Ge.data):H.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ct,re,Ae,Ge.width,Ge.height,it,Ge.data):L.texSubImage2D(L.TEXTURE_2D,ct,re,Ae,Vt,Jt,it,K,Ge);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ft),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Nt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Et),L.pixelStorei(L.UNPACK_SKIP_ROWS,ie),L.pixelStorei(L.UNPACK_SKIP_IMAGES,qt),ct===0&&ht.generateMipmaps&&L.generateMipmap(ft),Z.unbindTexture()},this.copyTextureToTexture3D=function(H,ht,xt=null,vt=null,ct=0){return H.isTexture!==!0&&(Xr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),xt=arguments[0]||null,vt=arguments[1]||null,H=arguments[2],ht=arguments[3],ct=arguments[4]||0),Xr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(H,ht,xt,vt,ct)},this.initRenderTarget=function(H){ot.get(H).__webglFramebuffer===void 0&&A.setupRenderTarget(H)},this.initTexture=function(H){H.isCubeTexture?A.setTextureCube(H,0):H.isData3DTexture?A.setTexture3D(H,0):H.isDataArrayTexture||H.isCompressedArrayTexture?A.setTexture2DArray(H,0):A.setTexture2D(H,0),Z.unbindTexture()},this.resetState=function(){C=0,E=0,P=null,Z.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var Ei=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ti=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Jf=new B,Kf=new He,jf=new He,hx=new B,Qf=new fe,Xo=new B,Wl=new hi,tu=new fe,ql=new As,va=class extends mt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=jh,this.bindMatrix=new fe,this.bindMatrixInverse=new fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new yi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Xo),this.boundingBox.expandByPoint(Xo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Xo),this.boundingSphere.expandByPoint(Xo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wl.copy(this.boundingSphere),Wl.applyMatrix4(s),t.ray.intersectsSphere(Wl)!==!1&&(tu.copy(s).invert(),ql.copy(t.ray).applyMatrix4(tu),!(this.boundingBox!==null&&ql.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ql)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new He,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===jh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===np?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Kf.fromBufferAttribute(s.attributes.skinIndex,t),jf.fromBufferAttribute(s.attributes.skinWeight,t),Jf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=jf.getComponent(r);if(o!==0){let a=Kf.getComponent(r);Qf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(hx.copy(Jf).applyMatrix4(Qf),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},eo=class extends an{constructor(){super(),this.isBone=!0,this.type="Bone"}},ya=class extends En{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Pn,h=Pn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},eu=new fe,fx=new fe,_a=class i{constructor(t=[],e=[]){this.uuid=zs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new fe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new fe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:fx;eu.multiplyMatrices(a,e[r]),eu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ya(e,t,t,Kn,ci);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new eo),this.bones.push(o),this.boneInverses.push(new fe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Cs=class extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sr=new fe,nu=new fe,Yo=[],iu=new yi,ux=new fe,Gr=new mt,Vr=new hi,Vn=class extends mt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ux)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),iu.copy(t.boundingBox).applyMatrix4(sr),this.boundingBox.union(iu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),Vr.copy(t.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),t.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),nu.multiplyMatrices(n,sr),Gr.matrixWorld=nu,Gr.raycast(t,Yo);for(let o=0,a=Yo.length;o<a;o++){let l=Yo[o];l.instanceId=r,l.object=this,e.push(l)}Yo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ya(new Float32Array(s*this.count),s,this.count,Rh,ci));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var no=class extends _i{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ma=new B,Ea=new B,su=new fe,Wr=new As,Zo=new hi,Xl=new B,ru=new B,Kc=class extends an{constructor(t=new Se,e=new no){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ma.fromBufferAttribute(e,s-1),Ea.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ma.distanceTo(Ea);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Zo.radius+=r,t.ray.intersectsSphere(Zo)===!1)return;su.copy(s).invert(),Wr.copy(t.ray).applyMatrix4(su);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=c){let p=h.getX(v),b=h.getX(v+1),x=$o(this,t,Wr,l,p,b);x&&e.push(x)}if(this.isLineLoop){let v=h.getX(m-1),g=h.getX(d),p=$o(this,t,Wr,l,v,g);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=c){let p=$o(this,t,Wr,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){let v=$o(this,t,Wr,l,m-1,d);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $o(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(Ma.fromBufferAttribute(o,s),Ea.fromBufferAttribute(o,r),e.distanceSqToSegment(Ma,Ea,Xl,ru)>n)return;Xl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Xl);if(!(l<t.near||l>t.far))return{distance:l,point:ru.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var ou=new B,au=new B,ba=class extends Kc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ou.fromBufferAttribute(e,s),au.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ou.distanceTo(au);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var io=class extends _i{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lu=new fe,jc=new As,Jo=new hi,Ko=new B,Ps=class extends an{constructor(t=new Se,e=new io){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,t.ray.intersectsSphere(Jo)===!1)return;lu.copy(s).invert(),jc.copy(t.ray).applyMatrix4(lu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=u,v=d;m<v;m++){let g=c.getX(m);Ko.fromBufferAttribute(f,g),cu(Ko,g,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,v=d;m<v;m++)Ko.fromBufferAttribute(f,m),cu(Ko,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cu(i,t,e,n,s,r,o){let a=jc.distanceSqToPoint(i);if(a<e){let l=new B;jc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var tn=class extends En{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new It:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new B,s=[],r=[],o=[],a=new B,l=new fe;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(pn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(pn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},so=class extends ei{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new It){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qc=class extends so{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var jo=new B,Yl=new Dh,Zl=new Dh,$l=new Dh,ro=class extends ei{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(jo.subVectors(s[0],s[1]).add(s[0]),c=jo);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(jo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Yl.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,v,g),Zl.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,v,g),$l.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Yl.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Zl.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),$l.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Yl.calc(l),Zl.calc(l),$l.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function hu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function dx(i,t){let e=1-i;return e*e*t}function px(i,t){return 2*(1-i)*i*t}function mx(i,t){return i*i*t}function $r(i,t,e,n){return dx(i,t)+px(i,e)+mx(i,n)}function gx(i,t){let e=1-i;return e*e*e*t}function xx(i,t){let e=1-i;return 3*e*e*i*t}function vx(i,t){return 3*(1-i)*i*i*t}function yx(i,t){return i*i*i*t}function Jr(i,t,e,n,s){return gx(i,t)+xx(i,e)+vx(i,n)+yx(i,s)}var wa=class extends ei{constructor(t=new It,e=new It,n=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},th=class extends ei{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y),Jr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sa=class extends ei{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eh=class extends ei{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends ei{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($r(t,s.x,r.x,o.x),$r(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends ei{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($r(t,s.x,r.x,o.x),$r(t,s.y,r.y,o.y),$r(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Aa=class extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(hu(a,l.x,c.x,h.x,f.x),hu(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new It().fromArray(s))}return this}},Ca=Object.freeze({__proto__:null,ArcCurve:Qc,CatmullRomCurve3:ro,CubicBezierCurve:wa,CubicBezierCurve3:th,EllipseCurve:so,LineCurve:Sa,LineCurve3:eh,QuadraticBezierCurve:Ta,QuadraticBezierCurve3:Ra,SplineCurve:Aa}),nh=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ca[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ca[s.type]().fromJSON(s))}return this}},oo=class extends nh{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Sa(this.currentPoint.clone(),new It(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ta(this.currentPoint.clone(),new It(t,e),new It(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new wa(this.currentPoint.clone(),new It(t,e),new It(n,s),new It(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Aa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new so(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Wn=class i extends Se{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=pn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new B,u=new It,d=new B,m=new B,v=new B,g=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let b=0;b<=e;b++){let x=n+b*h*s,_=Math.sin(x),T=Math.cos(x);for(let C=0;C<=t.length-1;C++){f.x=t[C].x*_,f.y=t[C].y,f.z=t[C].x*T,o.push(f.x,f.y,f.z),u.x=b/e,u.y=C/(t.length-1),a.push(u.x,u.y);let E=l[3*C+0]*_,P=l[3*C+1],w=l[3*C+0]*T;c.push(E,P,w)}}for(let b=0;b<e;b++)for(let x=0;x<t.length-1;x++){let _=x+b*t.length,T=_,C=_+t.length,E=_+t.length+1,P=_+1;r.push(T,C,P),r.push(E,P,C)}this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("uv",new de(a,2)),this.setAttribute("normal",new de(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},bi=class i extends Wn{constructor(t=1,e=1,n=4,s=8){let r=new oo;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Xe=class i extends Se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new B,h=new It;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},be=class i extends Se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,v=[],g=n/2,p=0;b(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new de(f,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(d,2));function b(){let _=new B,T=new B,C=0,E=(e-t)/n;for(let P=0;P<=r;P++){let w=[],y=P/r,I=y*(e-t)+t;for(let q=0;q<=s;q++){let R=q/s,J=R*l+a,ut=Math.sin(J),U=Math.cos(J);T.x=I*ut,T.y=-y*n+g,T.z=I*U,f.push(T.x,T.y,T.z),_.set(ut,E,U).normalize(),u.push(_.x,_.y,_.z),d.push(R,1-y),w.push(m++)}v.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){let y=v[w][P],I=v[w+1][P],q=v[w+1][P+1],R=v[w][P+1];(t>0||w!==0)&&(h.push(y,I,R),C+=3),(e>0||w!==r-1)&&(h.push(I,q,R),C+=3)}c.addGroup(p,C,0),p+=C}function x(_){let T=m,C=new It,E=new B,P=0,w=_===!0?t:e,y=_===!0?1:-1;for(let q=1;q<=s;q++)f.push(0,g*y,0),u.push(0,y,0),d.push(.5,.5),m++;let I=m;for(let q=0;q<=s;q++){let J=q/s*l+a,ut=Math.cos(J),U=Math.sin(J);E.x=w*U,E.y=g*y,E.z=w*ut,f.push(E.x,E.y,E.z),u.push(0,y,0),C.x=ut*.5+.5,C.y=U*.5*y+.5,d.push(C.x,C.y),m++}for(let q=0;q<s;q++){let R=T+q,J=I+q;_===!0?h.push(J,J+1,R):h.push(J+1,J,R),P+=3}c.addGroup(p,P,_===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vn=class i extends be{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pa=class i extends Se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let x=new B,_=new B,T=new B;for(let C=0;C<e.length;C+=3)d(e[C+0],x),d(e[C+1],_),d(e[C+2],T),l(x,_,T,b)}function l(b,x,_,T){let C=T+1,E=[];for(let P=0;P<=C;P++){E[P]=[];let w=b.clone().lerp(_,P/C),y=x.clone().lerp(_,P/C),I=C-P;for(let q=0;q<=I;q++)q===0&&P===C?E[P][q]=w:E[P][q]=w.clone().lerp(y,q/I)}for(let P=0;P<C;P++)for(let w=0;w<2*(C-P)-1;w++){let y=Math.floor(w/2);w%2===0?(u(E[P][y+1]),u(E[P+1][y]),u(E[P][y])):(u(E[P][y+1]),u(E[P+1][y+1]),u(E[P+1][y]))}}function c(b){let x=new B;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(b),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){let b=new B;for(let x=0;x<r.length;x+=3){b.x=r[x+0],b.y=r[x+1],b.z=r[x+2];let _=g(b)/2/Math.PI+.5,T=p(b)/Math.PI+.5;o.push(_,1-T)}m(),f()}function f(){for(let b=0;b<o.length;b+=6){let x=o[b+0],_=o[b+2],T=o[b+4],C=Math.max(x,_,T),E=Math.min(x,_,T);C>.9&&E<.1&&(x<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),T<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function d(b,x){let _=b*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function m(){let b=new B,x=new B,_=new B,T=new B,C=new It,E=new It,P=new It;for(let w=0,y=0;w<r.length;w+=9,y+=6){b.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),C.set(o[y+0],o[y+1]),E.set(o[y+2],o[y+3]),P.set(o[y+4],o[y+5]),T.copy(b).add(x).add(_).divideScalar(3);let I=g(T);v(C,y+0,b,I),v(E,y+2,x,I),v(P,y+4,_,I)}}function v(b,x,_,T){T<0&&b.x===1&&(o[x]=b.x-1),_.x===0&&_.z===0&&(o[x]=T/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ln=class extends oo{constructor(t){super(t),this.uuid=zs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new oo().fromJSON(s))}return this}},_x={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Gu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,u,d;if(n&&(r=Sx(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let m=e;m<s;m+=e)f=i[m],u=i[m+1],f<a&&(a=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return ao(r,o,e,a,l,d,0),o}};function Gu(i,t,e,n,s){let r,o;if(s===Hx(i,t,e,n)>0)for(r=t;r<e;r+=n)o=fu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=fu(r,i[r],i[r+1],o);return o&&Oa(o,o.next)&&(co(o),o=o.next),o}function Is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Oa(e,e.next)||je(e.prev,e,e.next)===0)){if(co(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ao(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Px(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Ex(i,n,s,r):Mx(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),co(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=bx(Is(i),t,e),ao(i,t,e,n,s,r,2)):o===2&&wx(i,t,e,n,s,r):ao(Is(i),t,e,n,s,r,1);break}}}function Mx(i){let t=i.prev,e=i,n=i.next;if(je(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&or(s,a,r,l,o,c,m.x,m.y)&&je(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ex(i,t,e,n){let s=i.prev,r=i,o=i.next;if(je(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=a<l?a<c?a:c:l<c?l:c,m=h<f?h<u?h:u:f<u?f:u,v=a>l?a>c?a:c:l>c?l:c,g=h>f?h>u?h:u:f>u?f:u,p=ih(d,m,t,e,n),b=ih(v,g,t,e,n),x=i.prevZ,_=i.nextZ;for(;x&&x.z>=p&&_&&_.z<=b;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&or(a,h,l,f,c,u,x.x,x.y)&&je(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&or(a,h,l,f,c,u,_.x,_.y)&&je(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&or(a,h,l,f,c,u,x.x,x.y)&&je(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=b;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&or(a,h,l,f,c,u,_.x,_.y)&&je(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function bx(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Oa(s,r)&&Vu(s,n,n.next,r)&&lo(s,r)&&lo(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),co(n),co(n.next),n=i=r),n=n.next}while(n!==i);return Is(n)}function wx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Dx(o,a)){let l=Wu(o,a);o=Is(o,o.next),l=Is(l,l.next),ao(o,t,e,n,s,r,0),ao(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Sx(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Gu(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Lx(c));for(s.sort(Tx),r=0;r<s.length;r++)e=Rx(s[r],e);return e}function Tx(i,t){return i.x-t.x}function Rx(i,t){let e=Ax(i,t);if(!e)return t;let n=Wu(e,i);return Is(n,n.next),Is(e,e.next)}function Ax(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&or(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),lo(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&Cx(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function Cx(i,t){return je(i.prev,i,t.prev)<0&&je(t.next,i,i.next)<0}function Px(i,t,e,n){let s=i;do s.z===0&&(s.z=ih(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ix(s)}function Ix(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function ih(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Lx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function or(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Dx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ux(i,t)&&(lo(i,t)&&lo(t,i)&&Nx(i,t)&&(je(i.prev,i,t.prev)||je(i,t.prev,t))||Oa(i,t)&&je(i.prev,i,i.next)>0&&je(t.prev,t,t.next)>0)}function je(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Oa(i,t){return i.x===t.x&&i.y===t.y}function Vu(i,t,e,n){let s=ta(je(i,t,e)),r=ta(je(i,t,n)),o=ta(je(e,n,i)),a=ta(je(e,n,t));return!!(s!==r&&o!==a||s===0&&Qo(i,e,t)||r===0&&Qo(i,n,t)||o===0&&Qo(e,i,n)||a===0&&Qo(e,t,n))}function Qo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ta(i){return i>0?1:i<0?-1:0}function Ux(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Vu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function lo(i,t){return je(i.prev,i,i.next)<0?je(i,t,i.next)>=0&&je(i,i.prev,t)>=0:je(i,t,i.prev)<0||je(i,i.next,t)<0}function Nx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Wu(i,t){let e=new sh(i.i,i.x,i.y),n=new sh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function fu(i,t,e,n){let s=new sh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function co(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Hx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ji=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];uu(t),du(n,t);let o=t.length;e.forEach(uu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,du(n,e[l]);let a=_x.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function uu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function du(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var qn=class i extends Se{constructor(t=new ln([new It(.5,.5),new It(-.5,.5),new It(-.5,-.5),new It(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:zx,x,_=!1,T,C,E,P;p&&(x=p.getSpacedPoints(h),_=!0,u=!1,T=p.computeFrenetFrames(h,!1),C=new B,E=new B,P=new B),u||(g=0,d=0,m=0,v=0);let w=a.extractPoints(c),y=w.shape,I=w.holes;if(!ji.isClockWise(y)){y=y.reverse();for(let N=0,M=I.length;N<M;N++){let L=I[N];ji.isClockWise(L)&&(I[N]=L.reverse())}}let R=ji.triangulateShape(y,I),J=y;for(let N=0,M=I.length;N<M;N++){let L=I[N];y=y.concat(L)}function ut(N,M,L){return M||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(M,L)}let U=y.length,wt=R.length;function at(N,M,L){let et,D,V,Z=N.x-M.x,lt=N.y-M.y,ot=L.x-N.x,A=L.y-N.y,S=Z*Z+lt*lt,nt=Z*A-lt*ot;if(Math.abs(nt)>Number.EPSILON){let k=Math.sqrt(S),rt=Math.sqrt(ot*ot+A*A),tt=M.x-lt/k,Ct=M.y+Z/k,bt=L.x-A/rt,O=L.y+ot/rt,pt=((bt-tt)*A-(O-Ct)*ot)/(Z*A-lt*ot);et=tt+Z*pt-N.x,D=Ct+lt*pt-N.y;let z=et*et+D*D;if(z<=2)return new It(et,D);V=Math.sqrt(z/2)}else{let k=!1;Z>Number.EPSILON?ot>Number.EPSILON&&(k=!0):Z<-Number.EPSILON?ot<-Number.EPSILON&&(k=!0):Math.sign(lt)===Math.sign(A)&&(k=!0),k?(et=-lt,D=Z,V=Math.sqrt(S)):(et=Z,D=lt,V=Math.sqrt(S/2))}return new It(et/V,D/V)}let St=[];for(let N=0,M=J.length,L=M-1,et=N+1;N<M;N++,L++,et++)L===M&&(L=0),et===M&&(et=0),St[N]=at(J[N],J[L],J[et]);let Bt=[],kt,$t=St.concat();for(let N=0,M=I.length;N<M;N++){let L=I[N];kt=[];for(let et=0,D=L.length,V=D-1,Z=et+1;et<D;et++,V++,Z++)V===D&&(V=0),Z===D&&(Z=0),kt[et]=at(L[et],L[V],L[Z]);Bt.push(kt),$t=$t.concat(kt)}for(let N=0;N<g;N++){let M=N/g,L=d*Math.cos(M*Math.PI/2),et=m*Math.sin(M*Math.PI/2)+v;for(let D=0,V=J.length;D<V;D++){let Z=ut(J[D],St[D],et);At(Z.x,Z.y,-L)}for(let D=0,V=I.length;D<V;D++){let Z=I[D];kt=Bt[D];for(let lt=0,ot=Z.length;lt<ot;lt++){let A=ut(Z[lt],kt[lt],et);At(A.x,A.y,-L)}}}let Tt=m+v;for(let N=0;N<U;N++){let M=u?ut(y[N],$t[N],Tt):y[N];_?(E.copy(T.normals[0]).multiplyScalar(M.x),C.copy(T.binormals[0]).multiplyScalar(M.y),P.copy(x[0]).add(E).add(C),At(P.x,P.y,P.z)):At(M.x,M.y,0)}for(let N=1;N<=h;N++)for(let M=0;M<U;M++){let L=u?ut(y[M],$t[M],Tt):y[M];_?(E.copy(T.normals[N]).multiplyScalar(L.x),C.copy(T.binormals[N]).multiplyScalar(L.y),P.copy(x[N]).add(E).add(C),At(P.x,P.y,P.z)):At(L.x,L.y,f/h*N)}for(let N=g-1;N>=0;N--){let M=N/g,L=d*Math.cos(M*Math.PI/2),et=m*Math.sin(M*Math.PI/2)+v;for(let D=0,V=J.length;D<V;D++){let Z=ut(J[D],St[D],et);At(Z.x,Z.y,f+L)}for(let D=0,V=I.length;D<V;D++){let Z=I[D];kt=Bt[D];for(let lt=0,ot=Z.length;lt<ot;lt++){let A=ut(Z[lt],kt[lt],et);_?At(A.x,A.y+x[h-1].y,x[h-1].x+L):At(A.x,A.y,f+L)}}}G(),st();function G(){let N=s.length/3;if(u){let M=0,L=U*M;for(let et=0;et<wt;et++){let D=R[et];Gt(D[2]+L,D[1]+L,D[0]+L)}M=h+g*2,L=U*M;for(let et=0;et<wt;et++){let D=R[et];Gt(D[0]+L,D[1]+L,D[2]+L)}}else{for(let M=0;M<wt;M++){let L=R[M];Gt(L[2],L[1],L[0])}for(let M=0;M<wt;M++){let L=R[M];Gt(L[0]+U*h,L[1]+U*h,L[2]+U*h)}}n.addGroup(N,s.length/3-N,0)}function st(){let N=s.length/3,M=0;Rt(J,M),M+=J.length;for(let L=0,et=I.length;L<et;L++){let D=I[L];Rt(D,M),M+=D.length}n.addGroup(N,s.length/3-N,1)}function Rt(N,M){let L=N.length;for(;--L>=0;){let et=L,D=L-1;D<0&&(D=N.length-1);for(let V=0,Z=h+g*2;V<Z;V++){let lt=U*V,ot=U*(V+1),A=M+et+lt,S=M+D+lt,nt=M+D+ot,k=M+et+ot;$(A,S,nt,k)}}}function At(N,M,L){l.push(N),l.push(M),l.push(L)}function Gt(N,M,L){F(N),F(M),F(L);let et=s.length/3,D=b.generateTopUV(n,s,et-3,et-2,et-1);X(D[0]),X(D[1]),X(D[2])}function $(N,M,L,et){F(N),F(M),F(et),F(M),F(L),F(et);let D=s.length/3,V=b.generateSideWallUV(n,s,D-6,D-3,D-2,D-1);X(V[0]),X(V[1]),X(V[3]),X(V[1]),X(V[2]),X(V[3])}function F(N){s.push(l[N*3+0]),s.push(l[N*3+1]),s.push(l[N*3+2])}function X(N){r.push(N.x),r.push(N.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Fx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ca[s.type]().fromJSON(s)),new i(n,t.options)}},zx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new It(r,o),new It(a,l),new It(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],m=t[s*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new It(o,1-l),new It(c,1-f),new It(u,1-m),new It(v,1-p)]:[new It(a,1-l),new It(h,1-f),new It(d,1-m),new It(g,1-p)]}};function Fx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var In=class i extends Pa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},vr=class i extends Pa{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},fi=class i extends Se{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new B,m=new It;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let p=r+g/n*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}f+=u}for(let v=0;v<s;v++){let g=v*(n+1);for(let p=0;p<n;p++){let b=p+g,x=b,_=b+n+1,T=b+n+2,C=b+1;a.push(x,_,C),a.push(_,T,C)}}this.setIndex(a),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ls=class i extends Se{constructor(t=new ln([new It(0,.5),new It(-.5,-.5),new It(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new de(s,3)),this.setAttribute("normal",new de(r,3)),this.setAttribute("uv",new de(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,m=u.holes;ji.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let b=m[g];ji.isClockWise(b)===!0&&(m[g]=b.reverse())}let v=ji.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let b=m[g];d=d.concat(b)}for(let g=0,p=d.length;g<p;g++){let b=d[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,p=v.length;g<p;g++){let b=v[g],x=b[0]+f,_=b[1]+f,T=b[2]+f;n.push(x,_,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Bx(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Bx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var le=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new B,u=new B,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let b=[],x=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let C=T/e;f.x=-t*Math.cos(s+C*r)*Math.sin(o+x*a),f.y=t*Math.cos(o+x*a),f.z=t*Math.sin(s+C*r)*Math.sin(o+x*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(C+_,1-x),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let x=h[p][b+1],_=h[p][b],T=h[p+1][b],C=h[p+1][b+1];(p!==0||o>0)&&d.push(x,_,C),(p!==n-1||l<Math.PI)&&d.push(_,T,C)}this.setIndex(d),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ze=class i extends Se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new B,f=new B,u=new B;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let v=m/s*r,g=d/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(v),f.y=(t+e*Math.cos(g))*Math.sin(v),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let v=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,b=(s+1)*d+m;o.push(v,g,b),o.push(g,p,b)}this.setIndex(o),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ia=class i extends Se{constructor(t=new Ra(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,l=new B,c=new It,h=new B,f=[],u=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new de(f,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(d,2));function v(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),b(),p()}function g(x){h=t.getPointAt(x/e,h);let _=o.normals[x],T=o.binormals[x];for(let C=0;C<=s;C++){let E=C/s*Math.PI*2,P=Math.sin(E),w=-Math.cos(E);l.x=w*_.x+P*T.x,l.y=w*_.y+P*T.y,l.z=w*_.z+P*T.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let _=1;_<=s;_++){let T=(s+1)*(x-1)+(_-1),C=(s+1)*x+(_-1),E=(s+1)*x+_,P=(s+1)*(x-1)+_;m.push(T,C,P),m.push(C,E,P)}}function b(){for(let x=0;x<=e;x++)for(let _=0;_<=s;_++)c.x=x/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ca[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var La=class extends _i{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Dt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}},Da=class extends Ie{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Wt=class extends _i{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lu,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ve=class extends Wt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new It(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function ea(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function kx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var yr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rh=class extends yr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qh,endingEnd:Qh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case tf:r=t,a=2*e-n;break;case ef:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case tf:o=t,l=2*n-e;break;case ef:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),v=m*m,g=v*m,p=-u*g+2*u*v-u*m,b=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,x=(-1-d)*g+(1.5+d)*v+.5*m,_=d*g-d*v;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+b*o[c+T]+x*o[l+T]+_*o[f+T];return r}},oh=class extends yr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},ah=class extends yr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ui=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ea(e,this.TimeBufferType),this.values=ea(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ea(t.times,Array),values:ea(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ah(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case aa:e=this.InterpolantFactoryMethodDiscrete;break;case Nc:e=this.InterpolantFactoryMethodLinear;break;case ml:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return Nc;case this.InterpolantFactoryMethodSmooth:return ml}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&kx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ml,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let v=e[f+m];if(v!==e[u+m]||v!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Nc;var Ds=class extends ui{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=aa;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var lh=class extends ui{};lh.prototype.ValueTypeName="color";var ch=class extends ui{};ch.prototype.ValueTypeName="number";var hh=class extends yr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ua=class extends ui{InterpolantFactoryMethodLinear(t){return new hh(this.times,this.values,this.getValueSize(),t)}};Ua.prototype.ValueTypeName="quaternion";Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends ui{constructor(t,e,n){super(t,e,n)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=aa;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var fh=class extends ui{};fh.prototype.ValueTypeName="vector";var uh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},Ox=new uh,dh=class{constructor(t){this.manager=t!==void 0?t:Ox,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};dh.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=class extends an{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},bn=class extends _r{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Jl=new fe,pu=new B,mu=new B,ho=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;pu.setFromMatrixPosition(t.matrixWorld),e.position.copy(pu),mu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mu),e.updateMatrixWorld(),Jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ph=class extends ho{constructor(){super(new Ke(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=ca*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Na=class extends _r{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ph}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},gu=new fe,qr=new B,Kl=new B,mh=class extends ho{constructor(){super(new Ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new It(4,2),this._viewportCount=6,this._viewports=[new He(2,1,1,1),new He(0,1,1,1),new He(3,1,1,1),new He(1,1,1,1),new He(3,0,1,1),new He(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),qr.setFromMatrixPosition(t.matrixWorld),n.position.copy(qr),Kl.copy(n.position),Kl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Kl),n.updateMatrixWorld(),s.makeTranslation(-qr.x,-qr.y,-qr.z),gu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gu)}},Ns=class extends _r{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},gh=class extends ho{constructor(){super(new xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wn=class extends _r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new gh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ha=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=xu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=xu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function xu(){return performance.now()}var Uh="\\[\\]\\.:\\/",Gx=new RegExp("["+Uh+"]","g"),Nh="[^"+Uh+"]",Vx="[^"+Uh.replace("\\.","")+"]",Wx=/((?:WC+[\/:])*)/.source.replace("WC",Nh),qx=/(WCOD+)?/.source.replace("WCOD",Vx),Xx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nh),Yx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nh),Zx=new RegExp("^"+Wx+qx+Xx+Yx+"$"),$x=["material","materials","bones","map"],xh=class{constructor(t,e,n){let s=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gx,"")}static parseTrackName(t){let e=Zx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$x.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=xh;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dv=new Float32Array(1);var vu=new fe,za=class{constructor(t,e,n=0,s=1/0){this.ray=new As(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vu),this}intersectObject(t,e=!0,n=[]){return vh(t,this,n,e),n.sort(yu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)vh(t[s],this,n,e);return n.sort(yu),n}};function yu(i,t){return i.distance-t.distance}function vh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)vh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ga=class extends ti{constructor(){super();let t=new Pe;t.deleteAttribute("uv");let e=new Wt({side:on}),n=new Wt,s=new Ns(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new mt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new mt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new mt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new mt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new mt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new mt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let f=new mt(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let u=new mt(t,br(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let d=new mt(t,br(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let m=new mt(t,br(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let v=new mt(t,br(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let g=new mt(t,br(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let p=new mt(t,br(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function br(i){let t=new ue;return t.color.setScalar(i),t}function wr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Se,c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=qu(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][u]);let m=qu(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function qu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new we(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<e;m++){let v=h.getComponent(u,m);a.setComponent(u+f,m,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Xu(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l={},c={},h=[],f=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let b=0,x=a.length;b<x;b++){let _=a[b],T=i.attributes[_];l[_]=new T.constructor(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized);let C=i.morphAttributes[_];C&&(c[_]||(c[_]=[]),C.forEach((E,P)=>{let w=new E.array.constructor(E.count*E.itemSize);c[_][P]=new E.constructor(w,E.itemSize,E.normalized)}))}let d=t*.5,m=Math.log10(1/t),v=Math.pow(10,m),g=d*v;for(let b=0;b<r;b++){let x=n?n.getX(b):b,_="";for(let T=0,C=a.length;T<C;T++){let E=a[T],P=i.getAttribute(E),w=P.itemSize;for(let y=0;y<w;y++)_+=`${~~(P[f[y]](x)*v+g)},`}if(_ in e)h.push(e[_]);else{for(let T=0,C=a.length;T<C;T++){let E=a[T],P=i.getAttribute(E),w=i.morphAttributes[E],y=P.itemSize,I=l[E],q=c[E];for(let R=0;R<y;R++){let J=f[R],ut=u[R];if(I[ut](o,P[J](x)),w)for(let U=0,wt=w.length;U<wt;U++)q[U][ut](o,w[U][J](x))}}e[_]=o,h.push(o),o++}}let p=i.clone();for(let b in i.attributes){let x=l[b];if(p.setAttribute(b,new x.constructor(x.array.slice(0,o*x.itemSize),x.itemSize,x.normalized)),b in c)for(let _=0;_<c[b].length;_++){let T=c[b][_];p.morphAttributes[b][_]=new T.constructor(T.array.slice(0,o*T.itemSize),T.itemSize,T.normalized)}}return p.setIndex(h),p}var fo=new B;function ni(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;fo.copy(t),fo[n]=0,fo.normalize();let c=.5*o/(o+a),h=1-fo.angleTo(i)/l;return Math.sign(fo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Oe=class extends Pe{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new B,l=new B,c=new B(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,m=new B,v=.5/s;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*r,h[g+1]=c.y*Math.sign(a.y)+l.y*r,h[g+2]=c.z*Math.sign(a.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/d)){case 0:m.set(1,0,0),u[p+0]=ni(m,l,"z","y",r,n),u[p+1]=1-ni(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),u[p+0]=1-ni(m,l,"z","y",r,n),u[p+1]=1-ni(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),u[p+0]=1-ni(m,l,"x","z",r,t),u[p+1]=ni(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),u[p+0]=1-ni(m,l,"x","z",r,t),u[p+1]=1-ni(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),u[p+0]=1-ni(m,l,"x","y",r,t),u[p+1]=1-ni(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),u[p+0]=ni(m,l,"x","y",r,t),u[p+1]=1-ni(m,l,"y","x",r,e);break}}};function Tr(i){return t=>{if(t<=i[0][0])return i[0][1];for(let e=0;e<i.length-1;e++){let[n,s]=i[e],[r,o]=i[e+1];if(t<=r){let a=r-n,l=(t-n)/a,c=i[e-1]||[n-a,s],h=i[e+2]||[r+a,o],f=(o-c[1])/(r-c[0])*a,u=(h[1]-s)/(h[0]-n)*a,d=l*l,m=d*l;return(2*m-3*d+1)*s+(m-2*d+l)*f+(-2*m+3*d)*o+(m-d)*u}}return i[i.length-1][1]}}var zh=-2.28,ju=2.22,Qu=.355,Sr=1.36,Yu=.355,ns=.43,Jx=Tr([[-2.28,.62],[-2.15,.8],[-1.8,.93],[-1.36,.985],[-.8,.94],[0,.925],[.7,.96],[1.36,1.02],[1.85,.985],[2.1,.93],[2.22,.88]]),Kx=Tr([[-2.28,.47],[-2.1,.56],[-1.75,.7],[-1.36,.82],[-.9,.85],[0,.86],[.8,.93],[1.36,.985],[1.9,.985],[2.12,.96],[2.22,.9]]),jx=Tr([[-2.28,.02],[-1.36,-.05],[-.9,-.01],[0,0],[1.2,-.05],[1.9,-.02],[2.22,0]]),Qx=Tr([[-2.28,.26],[-2,.2],[-1,.2],[1,.2],[1.9,.26],[2.22,.42]]),tv=i=>{let t=0;for(let e of[-Sr,Sr]){let n=i-e;Math.abs(n)<ns&&(t=Math.max(t,Qu+Math.sqrt(ns*ns-n*n)))}return t},ev=[[0,0],[.55,0],[.86,0],[.955,.05],[.985,.16],[.99,.34],[1,.52],[.985,.68],[.945,.82],[.88,.925],[.76,.985],[.55,1],[.28,1],[0,1]];function Zu(i,t){let e=[],n=[],s=[],r=0;i.forEach((a,l)=>{let c=t(a);if(r=c.length,c.forEach(h=>{e.push(h[0],h[1],a),n.push(h[0]/2.1+.5,(a-zh)/(ju-zh))}),l)for(let h=0;h<r-1;h++){let f=(l-1)*r+h,u=l*r+h;s.push(f,f+1,u,u,f+1,u+1)}});for(let[a,l]of[[0,!1],[i.length-1,!0]]){let c=a*r,h=e.length/3,f=0;for(let d=0;d<r;d++)f+=e[(c+d)*3+1]/r;for(let d=0;d<r;d++)e.push(e[(c+d)*3],e[(c+d)*3+1],i[a]),n.push(.02,.02);let u=e.length/3;e.push(0,f,i[a]+(l?.015:-.03)),n.push(.02,.02);for(let d=0;d<r-1;d++)l?s.push(h+d,h+d+1,u):s.push(h+d+1,h+d,u)}let o=new Se;return o.setAttribute("position",new de(e,3)),o.setAttribute("uv",new de(n,2)),o.setIndex(s),o.computeVertexNormals(),o}var $u=i=>i.concat(i.slice(0,-1).reverse().map(t=>[-t[0],t[1]]));function Hh(i,t,e,n=[]){let s=[];for(let r=0;r<=e;r++)s.push(i+(t-i)*r/e);return s.concat(n).sort((r,o)=>r-o)}function Ju(i){let t=document.createElement("canvas");t.width=1024,t.height=2048;let e=t.getContext("2d");e.fillStyle=i,e.fillRect(0,0,1024,2048),e.fillStyle="#ffffff",e.fillRect(436,0,58,2048),e.fillRect(530,0,58,2048),e.fillStyle="rgba(0,0,0,.5)",e.fillRect(426,0,5,2048),e.fillRect(593,0,5,2048),e.strokeStyle="rgba(0,0,0,.75)",e.lineWidth=5,e.lineJoin="round",e.beginPath(),e.moveTo(200,560),e.lineTo(230,180),e.lineTo(794,180),e.lineTo(824,560),e.stroke(),e.beginPath(),e.moveTo(220,1990),e.lineTo(230,1700),e.lineTo(794,1700),e.lineTo(804,1990),e.stroke();for(let s of[-1,1])for(let r=0;r<4;r++)e.fillStyle="rgba(0,0,0,.8)",e.save(),e.translate(512+s*150,330+r*26),e.rotate(s*.25),e.fillRect(-46,-5,92,10),e.restore();let n=new tn(t);return n.colorSpace=ke,n.flipY=!1,n.anisotropy=8,n}var nv=(()=>{let i=[];[[.2,-.15],[.29,-.15],[.335,-.15*.94],[Yu,-.15*.72],[Yu,.15*.72],[.335,.15*.94],[.29,.15],[.2,.15]].forEach(n=>i.push(new It(n[0],n[1])));let e=new Wn(i,36);return e.rotateZ(Math.PI/2),e})(),iv=(()=>{let i=new ln;return i.moveTo(-.028,.03),i.lineTo(-.016,.245),i.lineTo(.016,.245),i.lineTo(.028,.03),i.closePath(),new qn(i,{depth:.03,bevelEnabled:!0,bevelSize:.006,bevelThickness:.008,bevelSegments:1})})();function Ku(i){i.updateMatrixWorld(!0);let t=i.matrixWorld.clone().invert(),e=new Map,n=[];i.traverse(s=>{if(!s.isMesh)return;for(let l=s.parent;l&&l!==i;l=l.parent)if(l.userData.keep)return;let r=s.material,o=[r.type,r.color.getHex(),r.roughness,r.metalness,r.map?r.map.uuid:0,r.emissive?r.emissive.getHex()*r.emissiveIntensity:0,r.side].join(),a=(s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone()).applyMatrix4(t.clone().multiply(s.matrixWorld));for(let l of Object.keys(a.attributes))["position","normal","uv"].includes(l)||a.deleteAttribute(l);e.has(o)||e.set(o,{m:r,l:[]}),e.get(o).l.push(a),n.push(s)}),n.forEach(s=>s.removeFromParent()),e.forEach(({m:s,l:r})=>{let o=new mt(wr(r),s);o.castShadow=!0,i.add(o)})}function sv(i){let t=document.createElement("canvas");t.width=512,t.height=128;let e=t.getContext("2d");e.fillStyle="#ffd23a",e.fillRect(0,0,512,128),e.strokeStyle="#111",e.lineWidth=8,e.strokeRect(8,8,496,112),e.fillStyle="#111",e.font="900 88px Rubik, Arial",e.textAlign="center",e.textBaseline="middle",e.fillText(i,256,70);let n=new tn(t);return n.colorSpace=ke,n}function is(i,{plate:t="3×7",rim:e="#d9dee6",simple:n=!1}={}){let s=new ne,r=new Ve({map:Ju(i),metalness:.35,roughness:.32,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.25,side:Me}),o=new Ve({color:i,metalness:.35,roughness:.32,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.25}),a=new Wt({color:"#14161b",roughness:.42,metalness:.4}),l=new Wt({color:"#07080a",roughness:.9}),c=new Ve({color:"#070c14",roughness:.04,metalness:.1,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.7}),h=new Wt({color:e,metalness:1,roughness:.2,envMapIntensity:1.4}),f=(y,I,q=0,R=0,J=0,ut=s)=>{let U=new mt(y,I);return U.position.set(q,R,J),U.castShadow=!0,ut.add(U),U},u=[];for(let y of[-Sr,Sr])for(let I of[-1,1])u.push(y+I*ns,y+I*ns*.985,y+I*ns*.94);let d=Zu(Hh(zh,ju,n?46:90,u),y=>{let I=Jx(y),q=Kx(y),R=Qx(y),J=tv(y),ut=jx(y);return $u(ev.map(([U,wt])=>{let at=Math.max(R,U>.7?J:R);return[I*U,at+wt*(q-at)+(wt>.97?ut*(1-(U/.8)**2)*(U<.8?1:0):0)]}))}),m=f(d,r);m.receiveShadow=!0,f(new Pe(1.1,.26,3.7),l,0,.36,0),f(new Pe(1.75,.12,1.7),a,0,.24,0);let v=Tr([[-1.12,.72],[-.6,.72],[.1,.7],[.9,.67],[1.62,.6]]),g=Tr([[-1.12,.84],[-.72,1.08],[-.25,1.255],[.25,1.285],[.75,1.225],[1.25,1.07],[1.62,.93]]),p=(y,I,q)=>Zu(y,R=>{let J=v(R),ut=g(R),U=.8;return $u([[1.02,0],[1,.15],[.95,.45],[.88,.74],[.78,.92],[.6,1],[.3,1.03],[0,1.04]].filter(wt=>wt[1]>=q).map(([wt,at])=>[J*wt*(1+I),U+at*(ut-U)+I*.9]))});if(f(p(Hh(-1.12,1.62,34),0,0),c),f(p(Hh(-.33,.82,14),.012,.7),r),!n)for(let y=0;y<4;y++){let I=.98+y*.14,q=f(new Oe(1-y*.05,.018,.1,1,.008),a,0,g(I)+.035,I);q.rotation.x=.22}let b=new ln;b.moveTo(-.2,0),b.quadraticCurveTo(-.12,.055,.04,.045),b.quadraticCurveTo(.16,.035,.22,.07),b.lineTo(.22,.055),b.quadraticCurveTo(.1,0,-.2,-.012);let x=new qn(b,{depth:1.86,bevelEnabled:!1,curveSegments:8});x.rotateY(-Math.PI/2),x.translate(.93,0,0),f(x,a,0,1.3,1.92);for(let y of[-1,1]){f(new Oe(.03,.17,.44,1,.01),o,y*.945,1.31,1.94);let I=f(new Oe(.04,.36,.16,1,.01),a,y*.42,1.12,1.93);I.rotation.x=-.15}f(new Oe(1.62,.2,.07,2,.03),l,0,.75,2.2);let _=new Wt({color:"#ff1020",emissive:"#ff1226",emissiveIntensity:2.6,roughness:.3});f(new Oe(1.5,.026,.03,1,.01),_,0,.805,2.235);for(let y of[-1,1]){for(let I=0;I<3;I++){let q=f(new Oe(.105,.085,.03,1,.012),_,y*(.7-I*.125),.735,2.236);q.rotation.z=y*0,q.scale.x=1}f(new Oe(.1,.03,.03,1,.01),new Wt({color:"#fff",emissive:"#fff",emissiveIntensity:.8}),y*.31,.735,2.236)}let T=f(new ce(.5,.125),new Wt({map:sv(t),roughness:.5}),0,.6,2.262);T.castShadow=!1,f(new Oe(1.7,.16,.22,2,.04),o,0,.57,2.13),f(new Oe(1.5,.2,.34,2,.03),a,0,.36,2.08);for(let y=-3;y<=3;y++)y&&f(new Pe(.018,.17,.4),a,y*.1,.29,2.12);let C=[];for(let y of[-1,1])for(let I of[0,1]){let q=y*(.5+I*.14),R=f(new be(.055,.055,.2,20,1,!0),new Wt({color:"#cfd6df",metalness:1,roughness:.22,side:Me}),q,.4,2.24);R.rotation.x=Math.PI/2;let J=f(new Xe(.05,16),l,q,.4,2.2);C.push([q,.4,2.36])}let E=new Wt({color:"#fff",emissive:"#dff3ff",emissiveIntensity:2.4});for(let y of[-1,1]){let I=f(new Oe(.34,.05,.1,1,.015),E,y*.6,.55,-2.03);I.rotation.y=y*.5,I.rotation.z=y*-.12;let q=f(new Oe(.2,.13,.12,2,.035),o,y*.98,.98,-.62);q.rotation.y=y*.15,f(new Pe(.18,.03,.05),a,y*.84,.94,-.62),f(new Oe(.05,.1,1.8,1,.02),a,y*.93,.23,0)}f(new Oe(1.5,.04,.4,1,.015),a,0,.19,-2.12),f(new Oe(.95,.16,.1,2,.03),l,0,.36,-2.27);let P=new Wt({color:"#15161a",roughness:.85}),w=[];for(let y of[-Sr,Sr])for(let I of[-1,1]){let q=new ne;q.position.set(I*.86,Qu,y);let R=new ne;R.userData.keep=1,q.userData.keep=1,q.add(R),f(nv,P,0,0,0,R);let J=new ne;J.rotation.y=I*Math.PI/2,J.position.x=I*.1,R.add(J);let ut=n?5:10;for(let at=0;at<ut;at++){let St=f(iv,h,0,0,0,J);St.rotation.z=at/ut*Math.PI*2}let U=f(new ze(.25,.018,8,32),h,0,0,.03,J);f(new be(.045,.045,.05,16).rotateX(Math.PI/2),h,0,0,.03,J);let wt=f(new be(.19,.19,.02,28).rotateX(Math.PI/2),new Wt({color:"#7c838c",metalness:.9,roughness:.4}),0,0,-.05,J);f(new Oe(.09,.16,.06,1,.02),new Wt({color:"#ffb400",roughness:.4}),I*.05,0,.13,q),f(new be(ns*.97,ns*.97,.5,28,1,!0,0,Math.PI).rotateZ(Math.PI/2),new Wt({color:"#050608",roughness:1,side:on}),-I*.16,0,0,q),w.push({hub:q,spin:R,front:y<0}),Ku(R),s.add(q)}return Ku(s),s.userData={wheels:w,pipes:C,lampM:_,paint:r,solid:o,setColor(y){r.map=Ju(y),r.needsUpdate=!0,o.color.set(y)}},s}var Va={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Yn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},rv=new xr(-1,1,1,-1,0,1),Fh=class extends Se{constructor(){super(),this.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new de([0,2,0,0,2,0],2))}},ov=new Fh,ss=class{constructor(t){this._mesh=new mt(ov,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,rv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Wa=class extends Yn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ie?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=es.clone(t.uniforms),this.material=new Ie({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ss(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var uo=class extends Yn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},qa=class extends Yn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Rr=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new It);this._width=n.width,this._height=n.height,e=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ln}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Wa(Va),this.copyPass.material.blending=vi,this.clock=new Ha}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}uo!==void 0&&(o instanceof uo?n=!0:o instanceof qa&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new It);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ar=class extends Yn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Dt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var td={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Dt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var rs=class i extends Yn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new It(t.x,t.y):new It(256,256),this.clearColor=new Dt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new hn(r,o,{type:Ln}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let u=new hn(r,o,{type:Ln});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new hn(r,o,{type:Ln});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=td;this.highPassUniforms=es.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ie({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new It(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Va;this.copyUniforms=es.clone(h.uniforms),this.blendMaterial=new Ie({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:xn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Dt,this.oldClearAlpha=1,this.basic=new ue,this.fsQuad=new ss(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new It(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ie({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new It(.5,.5)},direction:{value:new It(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ie({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};rs.BlurDirectionX=new It(1,0);rs.BlurDirectionY=new It(0,1);var ed={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Cr=class extends Yn{constructor(){super();let t=ed;this.uniforms=es.clone(t.uniforms),this.material=new Da({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ss(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ce.getTransfer(this._outputColorSpace)===Be&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===yh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_h?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Mh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===di?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Eh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===bh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Xa=`@import url("https://fonts.googleapis.com/css2?family=Rubik:wght@500;700;900&display=swap");
/* VOICE: arcade thrill, readable by a seven-year-old
   IDEA: the page is the windscreen; the maths gate is a power-up you steer into
   PICTURE: a live 3D race, full bleed
   COLOUR and TYPE: the track supplies the colour; dark glass instruments, one gold accent, Rubik heavy
   LAYOUT: question and its three answers up top, race ladder on the left edge, turbo under the right thumb */
:host{color-scheme:dark}*{box-sizing:border-box}[hidden]{display:none!important}.wrap{direction:rtl;background:#0c1020;color:#fff;font:500 16px/1.4 Rubik,Arial,sans-serif;overflow:hidden;position:fixed;inset:0;z-index:60;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
#gl{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
.glass{background:rgba(12,16,32,.66);border-radius:16px;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.hud{position:absolute;inset:0;pointer-events:none;display:none}.race .hud{display:block}
.top{position:absolute;top:12px;inset-inline:12px;display:flex;justify-content:space-between;align-items:flex-start}
.stat{padding:6px 14px;font-size:13px;text-align:center;min-width:72px}.stat b{display:block;font-size:26px;line-height:1.05;font-weight:900;font-variant-numeric:tabular-nums}.stat small{font-size:15px;opacity:.75}
.co{display:flex;align-items:center;gap:8px;font-size:24px;font-weight:900;padding:8px 14px;font-variant-numeric:tabular-nums}.co:before{content:"";width:20px;height:20px;border-radius:50%;background:#ffc130;box-shadow:inset 0 0 0 3px #d98f00}
.ask{position:absolute;top:12px;left:50%;transform:translate(-50%,-170%);transition:transform .35s cubic-bezier(.2,.9,.3,1.15);background:#fff;color:#141a2c;border-radius:20px;padding:8px 12px 10px;text-align:center;width:min(300px,calc(100vw - 196px));min-width:184px;box-shadow:0 6px 0 rgba(12,16,32,.35)}.ask.on,.ask.ok,.ask.no{transform:translate(-50%,0)}
#qt{direction:ltr;font-size:clamp(28px,8vw,40px);font-weight:900;line-height:1.1;white-space:nowrap}#qt b{color:#e8361c}#qt small{display:block;font-size:.72em;font-weight:900}#qt.he{white-space:normal;direction:rtl;font-size:clamp(20px,5.4vw,26px)!important;line-height:1.2}.ask.big #qt.he{font-size:clamp(28px,8vw,40px)!important}.ask.ok #qt b{color:#0c8a48}
#opts{direction:ltr;display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin:6px 0 4px}#opts i{font-style:normal;font-weight:900;font-size:22px;color:#fff;background:var(--c);border-radius:10px;padding:3px 0;transition:.12s}#opts .cur{transform:scale(1.06);box-shadow:0 0 0 3px #fff,0 0 0 6px var(--c)}
#pw{font-size:14px;font-weight:700;color:#4a5268}
.ladder{position:absolute;left:18px;top:92px;height:min(34vh,260px);width:8px;border-radius:8px;background:rgba(12,16,32,.6)}.ladder:before{content:"";position:absolute;top:-8px;left:-6px;width:20px;height:10px;background:repeating-conic-gradient(#111 0 25%,#fff 0 50%) 0 0/10px 10px}.ladder i{position:absolute;left:-4px;width:16px;height:16px;margin-bottom:-8px;border-radius:50%;border:2px solid #fff}.ladder #me{left:-8px;width:24px;height:24px;margin-bottom:-12px;border-width:3px;background:#e8261c;z-index:2}
.msg{position:absolute;top:168px;left:50%;transform:translate(-50%,-10px) scale(.8);opacity:0;transition:.2s;padding:7px 20px;border-radius:99px;font-weight:900;font-size:clamp(19px,5.4vw,28px);white-space:nowrap;background:rgba(12,16,32,.8)}.msg.on{opacity:1;transform:translate(-50%,0)}.msg.ok{background:#0f9a52}.msg.no{background:#c04a1a}
.pows{position:absolute;bottom:20px;left:14px;display:flex;flex-direction:column;gap:8px}.pw{padding:8px 14px;font-weight:700;font-size:15px;position:relative;overflow:hidden}.pw:after{content:"";position:absolute;bottom:0;right:0;height:5px;width:calc(var(--p)*1%);background:#39c6ff}#bm:after{background:#ff5a78}
#spdw{position:absolute;bottom:22px;left:50%;transform:translateX(-50%);padding:6px 16px;font-size:13px;white-space:nowrap}#spdw b{font-size:26px;font-weight:900;font-variant-numeric:tabular-nums}
#nb{pointer-events:auto;position:absolute;bottom:18px;right:14px;width:96px;height:96px;border-radius:50%;border:0;padding:0;font:900 20px Rubik,Arial;color:#fff;background:conic-gradient(#ffc130 calc(var(--p)*1%),rgba(255,255,255,.22) 0);cursor:pointer;touch-action:none}#nb span{position:absolute;inset:9px;border-radius:50%;background:#1b2240;display:grid;place-items:center}#nb.ready span{background:#e8481c}#nb.ready:active{transform:scale(.93)}
#pb{pointer-events:auto;position:absolute;top:78px;right:12px;width:46px;height:44px;border:0;color:#fff;cursor:pointer;display:grid;place-items:center}
#tip{position:absolute;inset-inline:0;bottom:134px;text-align:center}#tip span{display:inline-block;padding:9px 18px;font-weight:700;font-size:18px}#tip em{display:block;width:44px;height:44px;margin:8px auto 0;border-radius:50%;background:rgba(255,255,255,.92);box-shadow:0 0 0 8px rgba(255,255,255,.25);animation:sw 1.5s ease-in-out infinite}@keyframes sw{0%,100%{transform:translateX(-64px)}50%{transform:translateX(64px)}}
.cd{position:absolute;inset:0;display:grid;place-items:center;font-size:min(42vw,220px);font-weight:900;opacity:0;text-shadow:0 8px 0 rgba(12,16,32,.4)}.cd.on{animation:cd .8s ease-out}@keyframes cd{0%{opacity:0;transform:scale(1.7)}25%{opacity:1;transform:scale(1)}80%{opacity:1}100%{opacity:0;transform:scale(.9)}}
.sheet{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);width:min(560px,calc(100vw - 24px));max-height:calc(100vh - 28px);overflow:auto;padding:16px;background:rgba(12,16,32,.82);border-radius:22px}

.row{display:flex;align-items:center;gap:6px;margin-bottom:8px;flex-wrap:wrap}.row>span{width:62px;font-weight:700;font-size:15px}
button{font:700 15px Rubik,Arial,sans-serif;color:#fff;background:rgba(255,255,255,.1);border:0;border-radius:12px;min-height:44px;padding:0 12px;cursor:pointer}button[aria-pressed=true]{background:#fff;color:#141a2c}button:focus-visible{outline:3px solid #ffc130;outline-offset:2px}
.sw{width:44px;padding:0;display:grid;place-items:center;background:none!important}.sw i{width:30px;height:30px;border-radius:50%;border:2px solid rgba(255,255,255,.7)}.sw[aria-pressed=true] i{box-shadow:0 0 0 3px #fff}
.go{width:100%;min-height:60px;font-size:24px;font-weight:900;background:#ffc130;color:#2a1c00;border-radius:16px;margin-top:6px}.two{display:grid;grid-template-columns:1fr 1fr;gap:8px}.two .go{margin:0;font-size:20px}.two button{min-height:60px;font-size:18px;border-radius:16px}
.sheet h2{margin:0;font-size:clamp(32px,9vw,44px);font-weight:900;line-height:1.1;text-align:center}.sheet h2+p{margin:4px 0 12px;text-align:center;font-weight:700}
ul{list-style:none;margin:0 0 14px;padding:0;display:grid;gap:6px}li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 14px;font-weight:700;display:flex;justify-content:space-between}li:after{content:"עוד לא"; font-weight:500;opacity:.75}li.y{background:#0f7f45}li.y:after{content:"הושלם";opacity:1}
.mid{top:50%;bottom:auto;transform:translate(-50%,-50%);width:min(340px,calc(100vw - 40px));display:grid;gap:8px}
.load{position:absolute;inset:0;display:grid;place-items:center;background:#0c1020;font-weight:700;font-size:20px;padding:24px;text-align:center;z-index:5}
@media(max-height:520px){.msg{top:140px}.ladder{height:30vh}}
@media(prefers-reduced-motion:reduce){#tip em,.cd.on{animation-duration:.01s}.cd.on{opacity:1;animation:none}}

#opts button{font:900 22px Rubik,Arial;color:#fff;background:var(--c);border-radius:12px;min-height:48px;padding:0;pointer-events:auto}.ask.big{top:22%;width:min(440px,calc(100vw - 28px));padding:16px 16px 18px;border-radius:28px}.ask.big #qt{font-size:clamp(44px,14vw,68px)}.ask.big #opts{gap:10px;margin:12px 0 8px}.ask.big #opts button{min-height:76px;font-size:34px;border-radius:18px;box-shadow:0 6px 0 rgba(0,0,0,.28)}.ask.big #opts button:active{transform:translateY(4px);box-shadow:none}.ask.big #pw{font-size:17px}.ask.big{transform:translate(-50%,-260%)}.ask.big.on,.ask.big.ok,.ask.big.no{transform:translate(-50%,0)}#opts .good{background:#0f9a52;box-shadow:0 0 0 4px #fff}#opts .bad{opacity:.45}
.ask:not(.on):not(.ok):not(.no){opacity:0;pointer-events:none}#pb{top:auto;bottom:18px;right:14px}.race3 #pb{top:78px;bottom:auto;right:12px}.mtr{position:absolute;left:16px;top:36%;width:30px;height:min(230px,32vh);border-radius:17px;background:rgba(10,16,36,.62);border:3px solid #fff;overflow:hidden;opacity:0;transform:scale(.8);transition:.18s;pointer-events:none}.mtr.on{opacity:1;transform:none}.mtr .z{position:absolute;inset-inline:0}.mtr .n{position:absolute;inset-inline:-3px;height:8px;margin-bottom:-4px;background:#fff;box-shadow:0 0 0 2px #10182c;border-radius:4px}.mtr .n.g{background:#eaffef;box-shadow:0 0 0 2px #0b7a3a,0 0 16px 4px #4dff9a}.mlab{position:absolute;left:10px;top:calc(36% - 28px);width:44px;text-align:center;color:#fff;font-weight:900;font-size:15px;text-shadow:0 1px 3px #000;opacity:0;pointer-events:none}.mlab.on{opacity:1}.teams{display:flex;gap:10px;align-items:center;padding:8px 14px;font-weight:900;font-size:26px}.teams small{font-size:14px;font-weight:700}.teams i{display:inline-flex;gap:4px;margin-inline-start:4px}.teams i u{width:11px;height:11px;border-radius:50%;background:rgba(255,255,255,.25)}.teams i .g{background:#3ddc84}.teams i .m{background:#ff5a4a}.tcol{display:grid;gap:4px}.tcol div{display:flex;align-items:center;gap:8px}
.rew{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin:0 0 12px}.rew b{background:rgba(255,193,48,.16);color:#ffd36a;border-radius:99px;padding:6px 14px;font-weight:900}.boss{position:absolute;top:84px;left:50%;transform:translateX(-50%);width:min(300px,62vw);text-align:center;font-weight:900}.boss div{height:14px;border-radius:9px;background:rgba(12,16,32,.7);overflow:hidden;margin-top:4px}.boss i{display:block;height:100%;background:linear-gradient(90deg,#ff3f6e,#ffb400);transition:width .2s}.hearts{display:flex;gap:4px;padding:10px 12px}.hearts u{width:20px;height:18px;background:#ff4a5e;clip-path:path("M10 18 L1 8 A5 5 0 0 1 10 3 A5 5 0 0 1 19 8Z")}.hearts u.off{background:rgba(255,255,255,.25)}.tip2{position:absolute;inset-inline:12px;bottom:22px;text-align:center;font-weight:700}.tip2 span{display:inline-block;padding:9px 18px}`,Ya=`<div class="sheet" id="endp" hidden><h2 id="ep"></h2><p id="es"></p><div class="rew" id="rew"></div><ul id="eg"></ul><div class="two"><button class="go" id="again">שוב!</button><button id="home">חזרה לתפריט</button></div></div>
<div class="sheet mid" id="pause" hidden><h2>עצרנו רגע</h2><button class="go" id="res">ממשיכים</button><button id="mu"></button><button id="quit">יציאה מהמשחק</button></div><div class="load" id="load">טוענים…</div>`,nd='<button id="pb" class="glass" aria-label="עצירה"><svg width="18" height="20" aria-hidden="true"><path d="M2 1h5v18H2zM11 1h5v18h-5z" fill="#fff"/></svg></button>';var pe=(i,t,e)=>Math.max(t,Math.min(e,i)),Qe=i=>i[Math.floor(Math.random()*i.length)],Zn=i=>i.map(t=>[Math.random(),t]).sort((t,e)=>t[0]-e[0]).map(t=>t[1]),Qt=(i,t)=>i+(t-i)*Math.random(),ii=["#ff5a36","#7a4dff","#0f86f0"],zn=(i,t)=>i.h?i.h(t):`${i.t} = <b>${t??"?"}</b>`,Fn=i=>{i.style.fontSize="",i.classList.toggle("he",!!i.querySelector(".he"));let t=parseFloat(getComputedStyle(i).fontSize);for(;t>15&&i.scrollWidth>i.clientWidth+1;)i.style.fontSize=(t-=2)+"px"};function po(i){i&&i.traverse(t=>{if(t.geometry&&t.geometry.dispose(),t.material)for(let e of[].concat(t.material)){for(let n in e)e[n]&&e[n].isTexture&&e[n].dispose();e.dispose()}})}function wi(i,t,e,n,s){i.innerHTML=`<style>${Xa}</style><div class="wrap race" id="wrap"><canvas id="gl"></canvas><div class="hud">${e}${nd}<div class="ask" id="ask" aria-live="polite"><div id="qt"></div><div id="opts"></div><div id="pw"></div></div><div class="msg" id="msg" aria-live="polite"></div><div class="cd" id="cd"></div></div>${Ya}</div>`;let r=F=>i.getElementById(F),o=!!window.__TEST,a=new AbortController,l=(F,X,N=window)=>N.addEventListener(F,X,{signal:a.signal}),c=matchMedia("(prefers-reduced-motion:reduce)").matches,h;try{h=new Mi({canvas:r("gl"),antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:o})}catch{return r("load").textContent="הדפדפן הזה לא תומך בתלת־ממד.",{destroy(){}}}h.info.autoReset=!1,h.toneMapping=di,h.shadowMap.enabled=!0,h.shadowMap.type=Hs;let f=new Ke(56,1,.1,900),u=new Qn(h),d=new ti,m,v,g=1,p,b=!1,x=!1,_=t.mute,T,C="load",E=0,P=[],w=(F,X)=>P.push([F,X/1e3]),y={$:r,HEAD:o,calm:c,cfg:t,cam:f,pm:u,scene:d,R3:h,on:l,later:w,COL:ii,get mode(){return C},get port(){return f.aspect<.8},t:0},I=()=>{if(!(T||o))try{T=new(window.AudioContext||window.webkitAudioContext)}catch{}};y.tone=(F,X,N="sine",M=0,L=.12,et)=>{if(!T||_)return;let D=T.createOscillator(),V=T.createGain(),Z=T.currentTime+M;D.type=N,D.frequency.setValueAtTime(F,Z),et&&D.frequency.exponentialRampToValueAtTime(et,Z+X),V.gain.setValueAtTime(L,Z),V.gain.exponentialRampToValueAtTime(.001,Z+X),D.connect(V).connect(T.destination),D.start(Z),D.stop(Z+X)},y.noise=(F,X,N,M)=>{if(!T||_)return;let L=T.createBuffer(1,T.sampleRate*F,T.sampleRate),et=L.getChannelData(0);for(let lt=0;lt<et.length;lt++)et[lt]=(Math.random()*2-1)*(1-lt/et.length)**1.5;let D=T.createBufferSource(),V=T.createBiquadFilter(),Z=T.createGain();D.buffer=L,V.type="bandpass",V.Q.value=.7,V.frequency.setValueAtTime(N,T.currentTime),M&&V.frequency.exponentialRampToValueAtTime(M,T.currentTime+F),Z.gain.value=X,D.connect(V).connect(Z).connect(T.destination),D.start()},y.S={good:()=>[523,659,784,1047].forEach((F,X)=>y.tone(F,.25,"triangle",X*.08,.13)),bad:()=>y.tone(300,.35,"triangle",0,.1,190),beep:F=>y.tone(F?880:440,F?.5:.18,"square",0,.07),win:()=>[523,659,784,1047,784,1047,1319].forEach((F,X)=>y.tone(F,.32,"triangle",X*.13,.14)),crowd:F=>y.noise(1.8,F||.5,700,1100),coin:F=>{let X=Math.min(F||0,12);y.tone(1760*2**(X/12),.12,"triangle",0,.1),y.tone(2640*2**(X/12),.16,"triangle",.05,.07)}},y.sky=(F,X=1)=>{F.mapping=Ni,d.background=F,d.environment=u.fromEquirectangular(F).texture,d.environmentIntensity=X},y.sun=(F,X,N,M=17,L=95)=>{let et=new wn(F,X);return et.position.set(...N),et.castShadow=!0,et.shadow.mapSize.set(2048,2048),Object.assign(et.shadow.camera,{left:-M,right:M,top:M,bottom:-M,near:1,far:L}),et.shadow.bias=-4e-4,et.shadow.normalBias=.03,d.add(et,et.target),et},y.compose=(F,X,N)=>{m=new Rr(h,new hn(4,4,{type:Ln,samples:4})),m.addPass(new Ar(d,f)),v=new rs(new It(256,256),F,X,N),m.addPass(v),m.addPass(new Cr)},y.sparks=(F=420)=>{let X=new Se;X.setAttribute("position",new we(new Float32Array(F*3).fill(-99),3)),X.setAttribute("color",new we(new Float32Array(F*3),3)),X.setAttribute("sz",new we(new Float32Array(F),1));let N=new Ps(X,new Ie({transparent:!0,depthWrite:!1,uniforms:{h:{value:800}},vertexShader:"attribute vec3 color;attribute float sz;varying vec3 c;uniform float h;void main(){c=color;vec4 q=modelViewMatrix*vec4(position,1.);gl_PointSize=sz*h/max(.5,-q.z);gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec3 c;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(c,smoothstep(.5,.2,d));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));N.frustumCulled=!1,d.add(N),p={m:N,n:F,i:0,d:[...Array(F)].map(()=>({life:0}))}},y.burst=(F,X,N,M,L,et=5,D=.16,V=3,Z=.7,lt=9,ot=.03)=>{for(let A=0;A<M;A++){let S=p.d[p.i],nt=Math.random()*6.28,k=Math.random()*2-1,rt=Math.random();Object.assign(S,{x:F,y:X,z:N,vx:Math.cos(nt)*et*rt,vy:V*(.4+Math.random())+k*et*.3,vz:Math.sin(nt)*et*rt,life:Z*(.6+Math.random()*.6),sz:D*(.6+Math.random()*.8),gr:lt,fl:ot,c:new Dt(Qe(L))}),p.i=(p.i+1)%p.n}};let q=F=>{let X=p.m.geometry.attributes;p.d.forEach((N,M)=>{if(N.life<=0){X.sz.setX(M,0);return}N.life-=F,N.vy-=N.gr*F,N.x+=N.vx*F,N.y=Math.max(N.fl,N.y+N.vy*F),N.z+=N.vz*F+(y.flow||0)*F,X.position.setXYZ(M,N.x,N.y,N.z),X.color.setXYZ(M,N.c.r,N.c.g,N.c.b),X.sz.setX(M,N.sz*Math.min(1,N.life*4))}),X.position.needsUpdate=X.color.needsUpdate=X.sz.needsUpdate=!0},R;y.say=(F,X="")=>{let N=r("msg");N.textContent=F,N.className="msg",N.offsetWidth,N.className="msg on "+X,clearTimeout(R),R=setTimeout(()=>N.className="msg "+X,1500)};let J={};y.set=(F,X)=>{J[F]!==X&&(J[F]=X,r(F).textContent=X)},y.quiz=(F,X)=>{let N=t.ask(3);y.q=N,r("ask").className="ask big",r("qt").innerHTML=zn(N),Fn(r("qt")),r("pw").textContent="נכון = "+F,r("opts").innerHTML=N.v.map((M,L)=>`<button data-i="${L}" style="--c:${ii[L]}">${M}</button>`).join(""),r("ask").offsetWidth,r("ask").classList.add("on"),y.quizDone=X,y.asking=!0},r("opts").addEventListener("click",F=>{let X=F.target.closest("button");if(!X||!y.q)return;let N=y.q,M=+X.dataset.i,L=N.v[M]===N.ans;y.q=null,t.answer(N,L,N.v[M]),r("qt").innerHTML=zn(N,N.ans),Fn(r("qt")),[...r("opts").children].forEach((et,D)=>et.className=N.v[D]===N.ans?"good":"bad"),r("ask").classList.replace("on",L?"ok":"no"),r("pw").textContent=L?"קיבלת כוח!":"לא נורא, ממשיכים לשחק",L?y.S.good():y.S.bad(),w(()=>{r("ask").className="ask big",y.asking=!1,y.quizDone(L)},L?900:2200)}),y.count=()=>{C="count",E=3.2},y.finish=(F,X,N,M)=>{C="end",y.S.win(),r("wrap").className="wrap end";let L=N.map(([et,D])=>`<li class="${D?"y":""}">${et}</li>`).join("");r("ep").textContent=F,r("es").textContent=X,r("eg").innerHTML=L,r("rew").innerHTML=t.end({...M,stars:N.filter(et=>et[1]).length}).map(et=>`<b>${et}</b>`).join(""),r("again").hidden=!!(t.canAgain&&!t.canAgain()),w(()=>{r("endp").hidden=!1},1500)};let ut=()=>{let F=innerWidth,X=innerHeight,N=Math.min(devicePixelRatio||1,2)*g;h.setPixelRatio(N),h.setSize(F,X,!1),m.setPixelRatio(N),m.setSize(F,X),p&&(p.m.material.uniforms.h.value=X*N*.9),f.aspect=F/X,f.updateProjectionMatrix()};l("resize",()=>m&&ut());let U=F=>{x=F,r("pause").hidden=!F,st=0};r("pb").onclick=()=>U(!0),r("res").onclick=()=>U(!1),r("quit").onclick=r("home").onclick=()=>t.exit();let wt=()=>r("mu").textContent=_?"צליל: כבוי":"צליל: פועל";wt(),r("mu").onclick=()=>{_=!_,t.setMute(_),wt()};let at=()=>{I(),T&&T.resume(),P=[],y.q=null,y.asking=!1,r("ask").className="ask",r("wrap").className="wrap race",r("endp").hidden=!0,$.start(),y.count(),st=0};r("again").onclick=()=>{if(t.onAgain&&!t.onAgain())return t.exit();at()},l("visibilitychange",()=>{document.hidden&&C==="play"&&U(!0)},document),l("keydown",F=>{F.key==="Escape"&&C==="play"&&U(!x)});let St=r("gl"),Bt=F=>X=>F(X.clientX,X.clientY,X);St.addEventListener("pointerdown",F=>{try{St.setPointerCapture(F.pointerId)}catch{}$.down&&C==="play"&&!y.q&&$.down(F.clientX,F.clientY,F)}),St.addEventListener("pointermove",Bt((F,X,N)=>$.move&&C==="play"&&$.move(F,X,N)));for(let F of["pointerup","pointercancel"])St.addEventListener(F,Bt((X,N,M)=>$.up&&$.up(X,N,M)));let kt=new za,$t=new It;y.hitPlane=(F,X,N)=>(kt.setFromCamera($t.set(F/innerWidth*2-1,1-X/innerHeight*2),f),kt.ray.intersectPlane(N,new B));let Tt=new B;y.toScreen=(F,X,N)=>(Tt.set(F,X,N).project(f),[(Tt.x+1)/2*innerWidth,(1-Tt.y)/2*innerHeight]);let G=F=>{y.t+=F;for(let X of P.slice())X[1]-=F,X[1]<=0&&(P.splice(P.indexOf(X),1),X[0]());if(C==="count"){let X=Math.ceil(E);E-=F;let N=Math.ceil(E);N!==X&&N>=0&&(r("cd").textContent=N>0?N:"צא!",r("cd").className="cd",r("cd").offsetWidth,r("cd").className="cd on",y.S.beep(N<=0)),E<=0&&(C="play",w(()=>r("cd").className="cd",700),$.go&&$.go())}$.step(F,C),p&&q(F)},st=0,Rt=0,At=0,Gt=F=>{if(b)return;if(requestAnimationFrame(Gt),document.hidden){st=0;return}let X=st?(F-st)/1e3:.016;st=F,x||G(Math.min(.05,X)),h.info.reset(),m.render(),++At>40&&g>.5&&(Rt=Rt*.95+X*.05,Rt>.031&&(g=Math.max(.5,g-.15),g<.7&&(v.enabled=!1),ut(),At=0,Rt=0))},$;return(async()=>{try{await Promise.race([document.fonts.load("900 80px Rubik","37×א"),new Promise(F=>setTimeout(F,1500))])}catch{}if(s)try{await s(t)}catch{}await new Promise(F=>setTimeout(F,30)),!b&&($=n(y),ut(),r("load").hidden=!0,at(),o?Object.assign(window,{__g:$.st,__api:$,__X:y,__step:(F,X=1/60)=>{for(let N=0;N<F;N++)G(X)},__draw:()=>(h.info.reset(),m.render(),h.info.render.calls+"/"+h.info.render.triangles),__ready:1}):requestAnimationFrame(Gt))})(),{destroy(){b=!0,a.abort();try{T&&T.close()}catch{}po(d),m&&m.dispose(),u.dispose(),h.dispose(),h.forceContextLoss()}}}var go={bend:{value:new It(0,-55e-5)},time:{value:0}};_e.project_vertex=_e.project_vertex.replace("gl_Position = projectionMatrix * mvPosition;",`#ifdef USE_BEND
 float bz = max(0., -mvPosition.z - 9.); mvPosition.x += uBend.x*bz*bz; mvPosition.y += uBend.y*bz*bz;
#endif
 gl_Position = projectionMatrix * mvPosition;`);function nn(i){if(i.userData.bent)return i;i.userData.bent=1,i.defines={...i.defines||{},USE_BEND:""};let t=i.onBeforeCompile;return i.onBeforeCompile=(e,n)=>{t&&t.call(i,e,n),e.uniforms.uBend=go.bend,e.vertexShader=`uniform vec2 uBend;
`+e.vertexShader},i}var $a=7,Bn=()=>($a=$a*16807%2147483647,$a/2147483647),od=i=>{$a=i},Te=(i,t)=>i+(t-i)*Bn(),os=(i,t,e)=>{let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n},Dn=(i,t=!0,e=!1)=>{let n=new tn(i);return t&&(n.colorSpace=ke),n.anisotropy=8,e&&(n.wrapS=n.wrapT=mn),n};function zi(i,t,e=8){let n=os(i,i,()=>{}),s=n.getContext("2d"),r=s.createImageData(i,i),o=new Float32Array(i*i),a=1,l=0;for(let c=0;c<t;c++){let h=e<<c,f=new Float32Array(h*h).map(()=>Math.random());for(let u=0;u<i;u++)for(let d=0;d<i;d++){let m=d/i*h,v=u/i*h,g=m|0,p=v|0,b=m-g,x=v-p;b=b*b*(3-2*b),x=x*x*(3-2*x);let _=(g+1)%h,T=(p+1)%h;o[u*i+d]+=a*((f[p*h+g]*(1-b)+f[p*h+_]*b)*(1-x)+(f[T*h+g]*(1-b)+f[T*h+_]*b)*x)}l+=a,a*=.5}for(let c=0;c<o.length;c++){let h=o[c]/l*255;r.data[c*4]=r.data[c*4+1]=r.data[c*4+2]=h,r.data[c*4+3]=255,o[c]/=l}return s.putImageData(r,0,0),n.f=o,n}function Fi(i,t){let e=i.width,n=i.f;return os(e,e,s=>{let r=s.createImageData(e,e);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=(n[o*e+(a+1)%e]-n[o*e+(a+e-1)%e])*t,c=(n[(o+1)%e*e+a]-n[(o+e-1)%e*e+a])*t,h=Math.hypot(l,c,1),f=(o*e+a)*4;r.data[f]=(-l/h*.5+.5)*255,r.data[f+1]=(-c/h*.5+.5)*255,r.data[f+2]=(1/h*.5+.5)*255,r.data[f+3]=255}s.putImageData(r,0,0)})}function xe(i,t,e){i=i.index?i.toNonIndexed():i;let n=i.attributes.position.count,s=new Float32Array(n*3),r=new Dt(t),o=e&&new Dt(e);i.computeBoundingBox();let a=i.boundingBox,l=new Dt;for(let c=0;c<n;c++){let h=i.attributes.position.getY(c);l.copy(r),o&&l.lerp(o,(h-a.min.y)/(a.max.y-a.min.y||1)),s.set([l.r,l.g,l.b],c*3)}return i.setAttribute("color",new we(s,3)),i.attributes.uv||i.setAttribute("uv",new we(new Float32Array(n*2),2)),i}var zt=(i,t,e,n,s=0,r=0,o=0,a)=>xe(new Pe(i,t,e),n,a).translate(s,r,o),ye=(i,t,e,n,s=0,r=0,o=0,a=8,l)=>xe(new be(i,t,e,a),n,l).translate(s,r,o),Sn=i=>nn(new Wt({vertexColors:!0,roughness:.85,...i}));function he(i,t,e=!0){let n=new mt(wr(i.map(s=>{for(let r of Object.keys(s.attributes))["position","normal","uv","color"].includes(r)||s.deleteAttribute(r);return s})),t);return n.frustumCulled=!1,n.castShadow=e,n.receiveShadow=e,n}var cn=3.7,Re=90,Bh=4;function ad(i){let s=os(1024,1024,(f,u,d)=>{f.fillStyle=i.asphalt,f.fillRect(0,0,u,d);for(let v=0;v<26e3;v++){let g=Math.random();f.fillStyle=g>.5?`rgba(255,255,255,${.02+Math.random()*.07})`:`rgba(0,0,0,${.03+Math.random()*.12})`,f.fillRect(Math.random()*u,Math.random()*d,1.6,2.6)}let m=v=>(v/13.4+.5)*u;for(let v of[-1,0,1])for(let g of[-1,1]){let p=m(v*cn+g*.86),b=f.createLinearGradient(p-34,0,p+34,0);b.addColorStop(0,"rgba(0,0,0,0)"),b.addColorStop(.5,"rgba(0,0,0,.2)"),b.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=b,f.fillRect(p-34,0,68,d)}f.strokeStyle="rgba(10,10,12,.5)",f.lineWidth=3;for(let v=0;v<5;v++){f.beginPath();let g=Math.random()*u,p=Math.random()*d;f.moveTo(g,p);for(let b=0;b<7;b++)f.lineTo(g+=(Math.random()-.5)*60,p+=24);f.stroke()}f.fillStyle=i.line||"#f4f4f0";for(let v of[-.5,.5])f.fillRect(m(v*cn)-6,90,12,d*.42);f.fillStyle=i.edge||"#ffd23a";for(let v of[-1,1])f.fillRect(m(v*(cn*1.5+.12))-6,0,12,d)}),r=Dn(s,!0,!0);r.repeat.set(1,360/18);let o=zi(256,3,32),a=Dn(Fi(o,5),!1,!0);a.repeat.set(7,200);let l=new Wt({map:r,normalMap:a,normalScale:new It(.55,.55),roughness:i.wet?.3:.78,metalness:i.wet?.3:0,envMapIntensity:i.wet?1.2:.7,transparent:!!i.wet,opacity:i.wet?.87:1}),c=new ce(13.4,360,1,180).rotateX(-Math.PI/2).translate(0,0,-160),h=new mt(c,nn(l));return h.receiveShadow=!0,h.frustumCulled=!1,h.userData.scroll=f=>{r.offset.y=f/18%1,a.offset.y=f*200/360%1},h}function Za(i,t,e,n){for(let s=0;s<Re/1.5;s++)i.push(zt(.7,.13,1.5,s%2?t:e,n*7.05,.05,-s*1.5-.75))}function id(i,t,e="#cfd6dd"){i.push(zt(.08,.34,Re,e,t*7.85,.72,-Re/2)),i.push(zt(.12,.07,Re,"#eef2f5",t*7.81,.72,-Re/2));for(let n=0;n<Re/3;n++)i.push(zt(.12,.75,.12,"#8d969f",t*7.95,.37,-n*3-1));for(let n=0;n<Re/9;n++)i.push(zt(.04,.1,.1,t<0?"#ff5533":"#ffffff",t*7.77,.95,-n*9-1))}var kh=()=>Dn(os(1024,256,(i,t,e)=>{i.scale(2,2),t=512,e=128;for(let n=0;n<120;n++){let s=n/120,r=s*t,o=Math.sin(Math.min(1,s*1.12+.1)*Math.PI)*60+4;for(let a of[-1,1]){let l=90+Math.random()*70;i.strokeStyle=`rgb(${l*.42|0},${l|0},${l*.3|0})`,i.lineWidth=3.2,i.beginPath(),i.moveTo(r,e/2),i.quadraticCurveTo(r+16,e/2+a*o*.5,r+34,e/2+a*o),i.stroke()}}i.strokeStyle="#a9b25a",i.lineWidth=5,i.beginPath(),i.moveTo(0,e/2),i.lineTo(t*.97,e/2),i.stroke()}));function av(i,t,e,n,s,r){let o=new ce(i,.95,8,2),a=o.attributes.position;for(let l=0;l<a.count;l++){let c=a.getX(l)/i+.5,h=a.getY(l),f=c*t;a.setXYZ(l,Math.sin(Math.min(1.5,.35+f))*i*c*.9,.55*i*c-t*.62*i*c*c-Math.abs(h)*.38,h)}return o.computeVertexNormals(),o.rotateY(e),xe(o.translate(n,s,r),"#ffffff")}function Ja(i,t,e,n,s){let r=e,o=n,a=Te(-.12,.12)+(e<0?.05:-.05),l=9;for(let f=0;f<l;f++){let u=f/l,d=s/l,m=.26-u*.11,v=e+a*s*u*u,g=f%2?"#8a6a48":"#775a3c";i.push(ye(m*.92,m*1.02,d*1.03,g,v,d*(f+.5),n,9)),r=v}let c=e+a*s;for(let f=0;f<4;f++)i.push(xe(new In(.17,1),"#5a3a1c").translate(c+Math.cos(f*1.6)*.25,s-.2,o+Math.sin(f*1.6)*.25));let h=12;for(let f=0;f<h;f++)t.push(av(Te(3.1,3.9),Te(1,1.45),f/h*Math.PI*2+Te(-.2,.2),c,s,o))}function lv(i,t,e,n,s=!0){i.push(ye(.13,.2,n*.22,"#4a3423",t,n*.11,e,7));let r=6;for(let o=0;o<r;o++){let a=o/r,l=(1-a*.84)*n*.25,c=n*(.2+a*.7),h=n*.24,f=new vn(l,h,11,2),u=f.attributes.position;for(let d=0;d<u.count;d++){let m=u.getY(d);if(m<h*.4){let v=1+(Bn()-.5)*.22;u.setXYZ(d,u.getX(d)*v,m-Bn()*.07*n*.4,u.getZ(d)*v)}}if(f.computeVertexNormals(),i.push(xe(f,"#133a2c","#2d6a4a").rotateY(Bn()*6).translate(t,c,e)),s){let d=new vn(l*.8,h*.72,11,1);i.push(xe(d,"#dfeaf6","#ffffff").rotateY(Bn()*6).translate(t,c+h*.17,e))}}}function sd(i,t,e,n,s,r,o){let a=new In(s,2),l=a.attributes.position,c=Bn()*50;for(let h=0;h<l.count;h++){let f=l.getX(h),u=l.getY(h),d=l.getZ(h),m=.78+.22*Math.sin(f/s*3.1+c)*Math.cos(d/s*2.7+c)+.12*Math.sin(u/s*6+c);l.setXYZ(h,f*m,u*m*.75,d*m)}a.computeVertexNormals(),i.push(xe(a,r,o).translate(t,e,n))}function ld(i,t,e){let n=e/Re*Math.PI*2,s=Math.min(1,Math.max(0,(t-1.5)/14));return t<.4?-.06:s*s*(i.h+i.v*(Math.sin(n+t*.16+i.s)*.5+Math.sin(n*2+t*.3)*.3+Math.sin(n*3-t*.55+2)*.2))+(t>.6?Math.sin(n*5+t*1.3)*.12:0)}function rd(i){let t=new ce(i.w,Re,26,30).rotateX(-Math.PI/2),e=t.attributes.position,n=new Float32Array(e.count*3),s=new Dt;for(let r=0;r<e.count;r++){let o=e.getX(r)+i.w/2,a=e.getZ(r),l=a/Re*Math.PI*2,c=ld(i,o,a);e.setY(r,c);let h=Math.min(1,Math.max(0,c/(i.h+i.v)));s.set(i.c1).lerp(new Dt(i.c2),h).offsetHSL(0,0,Math.sin(l*7+o*2.1)*.018),n.set([s.r,s.g,s.b],r*3)}return t.setAttribute("color",new we(n,3)),t.computeVertexNormals(),i.side<0&&t.rotateY(Math.PI),t.translate(i.side*(7.3+i.w/2),0,-Re/2),t}function as(i){return Dn(os(4096,2048,(t,e,n)=>{t.scale(2,2),e/=2,n/=2;let s=t.createLinearGradient(0,0,0,n);i.sky.forEach(([x,_])=>s.addColorStop(x,_)),t.fillStyle=s,t.fillRect(0,0,e,n);let r=n*.5;if(i.stars)for(let x=0;x<1500;x++){let _=Math.random()**1.3*r*.98;t.fillStyle=`rgba(255,255,255,${Math.random()*.9})`;let T=Math.random()<.05?2.4:1.2;t.fillRect(Math.random()*e,_,T,T)}let[o,a,l,c,h]=i.sun,f=o*e,u=a*n;for(let[x,_]of[[h,.55],[h*.5,.55],[h*.22,.8]]){let T=t.createRadialGradient(f,u,0,f,u,x);T.addColorStop(0,c.replace("A",_)),T.addColorStop(1,c.replace("A",0)),t.fillStyle=T,t.fillRect(f-x,u-x,x*2,x*2)}if(t.fillStyle=i.sunCore||"#fffbe8",t.beginPath(),t.arc(f,u,l,0,7),t.fill(),i.moon){t.fillStyle="rgba(150,170,215,.35)";for(let[x,_,T]of[[-9,-5,6],[7,6,8],[2,-11,4],[-6,10,4]])t.beginPath(),t.arc(f+x,u+_,T,0,7),t.fill()}let d=os(128,128,x=>{let _=x.createRadialGradient(64,64,0,64,64,64);_.addColorStop(0,"rgba(255,255,255,.55)"),_.addColorStop(.5,"rgba(255,255,255,.2)"),_.addColorStop(1,"rgba(255,255,255,0)"),x.fillStyle=_,x.fillRect(0,0,128,128)}),m=x=>os(128,128,T=>{T.drawImage(d,0,0),T.globalCompositeOperation="source-in",T.fillStyle=x,T.fillRect(0,0,128,128)}),[v,g]=i.clouds,p=m(v),b=m(g);for(let x=0;x<i.nClouds;x++){let _=Math.random()*e,T=Math.random(),C=r-40-T*T*330,E=.35+T*1,P=16+Math.random()*18;for(let[w,y,I]of[[b,7,.75],[p,-3,.7]])for(let q=0;q<P;q++){let R=(q/P-.5)*2,J=(34+Math.random()*40)*E*(1.1-Math.abs(R)*.7);t.globalAlpha=I*(.35+Math.random()*.6),t.drawImage(w,_+R*150*E-J,C+y*E+(Math.random()-.6)*24*E*(1-Math.abs(R))-J*.5,J*2,J)}}if(t.globalAlpha=1,i.aurora)for(let x=0;x<3;x++)for(let _=0;_<e;_+=3){let T=250+x*50+Math.sin(_/160+x)*50+Math.sin(_/60)*14,C=t.createLinearGradient(0,T-130,0,T);C.addColorStop(0,"rgba(120,90,255,0)"),C.addColorStop(.6,`rgba(80,255,190,${.1+.06*Math.sin(_/40)})`),C.addColorStop(1,"rgba(60,255,170,0)"),t.fillStyle=C,t.fillRect(_,T-130,3,130)}i.back&&i.back(t,e,n,r)}))}function mo(i,t,e,n,s,r,o,a){let l=t*2,c=(p,b)=>{let x=[...Array(p)].map(()=>Math.random());return _=>{let T=_/l*p,C=T|0,E=T-C,P=b?E:E*E*(3-2*E);return x[C%p]*(1-P)+x[(C+1)%p]*P}},h=[[o*7,1,1],[o*17,.5,1],[o*41,.24,1],[o*97,.11,1],[o*230,.05,1]].map(([p,b,x])=>[c(p,x),b]),f=c(o*60,0),u=c(o*190,1),d=p=>{let b=0,x=0;for(let[_,T]of h)b+=_((p+l)%l)*T,x+=T;return b/x},m=new Dt(s),v=new Dt(r),g=p=>"#"+p.getHexString();for(let p=0;p<l;p++){let b=Math.max(0,(d(p)-.16)/.84),x=e-b*n*1.25,_=(d(p+9)-d(p-9))*9+(d(p+3)-d(p-3))*7,T=Math.max(0,Math.min(1,.5+_*1.5)),C=i.createLinearGradient(0,e-n,0,e),E=m.clone().lerp(new Dt("#fff"),a?T*.16:0),P=v.clone();if(C.addColorStop(0,g(E)),C.addColorStop(1,g(P)),i.fillStyle=C,i.fillRect(p/2,x,.8,e+4-x),a){let w=Math.max(0,b-.2)*n*(.62+.55*f(p)+.4*u(p)),y=i.createLinearGradient(0,x,0,x+w+.1),I=new Dt("#8fb0d8").lerp(new Dt("#ffffff"),T);y.addColorStop(0,g(I)),y.addColorStop(.86,g(I.clone().lerp(v,.18))),y.addColorStop(1,g(I.clone().lerp(m,.5))),i.fillStyle=y,i.fillRect(p/2,x,.8,w)}}}function cv(i,t,e="#0b0d18"){return Dn(os(256,512,(n,s,r)=>{n.fillStyle=e,n.fillRect(0,0,s,r),n.strokeStyle=t,n.lineWidth=14,n.shadowColor=t,n.shadowBlur=30,n.strokeRect(20,20,s-40,r-40),n.fillStyle=t,n.textAlign="center",n.textBaseline="middle",n.font=`900 ${i.length>1?120:260}px Rubik,Arial`,n.fillText(i,s/2,r/2+8),n.fillStyle="#fff",n.globalAlpha=.5,n.fillText(i,s/2,r/2+8)}))}var cd={coast:{name:"חוף בשקיעה",asphalt:"#4a4a50",sky:[[0,"#1d3f86"],[.22,"#4d75b8"],[.36,"#c99bb0"],[.44,"#ff9f6e"],[.49,"#ffd38c"],[.5,"#ffe0a8"],[.51,"#d9905f"],[1,"#4a3a44"]],sun:[.535,.468,21,"rgba(255,214,140,A)",420],clouds:["#ffe2c4","#c8748a"],nClouds:34,fog:["#f0b48a",70,330],sunDir:[16,13,-34],sunCol:"#ffd0a0",sunI:3.6,hemi:["#ffd9c4","#6b5a4a",1],exposure:.95,env:.85,back(i,t,e,n){mo(i,t,n+3,46,"#a4748c","#e0a08a",3),mo(i,t,n+4,24,"#7d5a78","#c98a80",5)},chunk(i){let t=[],e=[],n=[],s=new ne;Za(t,"#e2382c","#f6f3ec",1),Za(t,"#e2382c","#f6f3ec",-1),id(t,-1);let r=rd({side:1,w:70,h:9,v:7,s:i,c1:"#9a9148",c2:"#3f7a34"});s.add(he([r.toNonIndexed()],this.m.ground)),t.push(zt(12,.1,Re,"#e8cd98",-13.9,-.12,-Re/2)),t.push(zt(.9,.05,Re,"#fffaf0",-19.7,-.09,-Re/2),zt(.35,.05,Re,"#e9fbff",-21.4,-.22,-Re/2));for(let l=0;l<9;l++)sd(t,-Te(20,29),-.3,-Te(3,87),Te(.6,2),"#5a4a44","#9a8272");for(let l=0;l<7;l++)Ja(e,n,-Te(9.6,13),-(l+Te(.2,.8))*Re/7,Te(6.5,9));for(let l=0;l<6;l++)Ja(e,n,Te(9.4,12),-(l+Te(.1,.9))*Re/6,Te(6,8.4));let o=["#ff5a4a","#ffd23a","#21b6c9","#ff8fb3"];for(let l=0;l<6;l++){let c=-Te(13.5,18),h=-Te(4,86),f=o[l%4];t.push(ye(.05,.05,2.5,"#fff",c,1.2,h,6));for(let u=0;u<8;u++){let d=new vn(1.6,.7,2,1,!0,u*Math.PI/4,Math.PI/4);t.push(xe(d,u%2?"#ffffff":f).translate(c,2.5,h))}t.push(zt(.7,.1,1.9,"#ffffff",c+1.3,.2,h),zt(.7,.5,.1,f,c+1.3,.42,h+.9))}for(let l=0;l<26;l++){let c=-Te(0,Re),h=Te(8.2,9.3);for(let f=0;f<4;f++)t.push(xe(new vn(.09,Te(.4,.9),4),"#8a9a42","#c9c86a").translate(h+Te(-.3,.3),.2,c+Te(-.3,.3)))}s.add(he(t,this.m.std),he(e,this.m.std));let a=he(n,this.m.leaf);return a.customDepthMaterial=this.m.leafDepth,s.add(a),s},mats(){let i=kh(),t=nn(new Wt({map:i,alphaTest:.3,alphaToCoverage:!0,side:Me,roughness:.7,vertexColors:!0,emissive:"#2a3a10",emissiveIntensity:.35}));return{std:Sn({}),ground:Sn({roughness:1}),leaf:t,leafDepth:new to({depthPacking:Ih,map:i,alphaTest:.35})}},extra(i){let t=zi(256,4,6),e=Dn(Fi(t,9),!1,!0);e.repeat.set(26,34);let n=nn(new Wt({color:"#0a7391",normalMap:e,normalScale:new It(.9,.9),roughness:.13,metalness:.35,envMapIntensity:1.5})),s=new mt(new ce(420,420,60,80).rotateX(-Math.PI/2).translate(-229.5,-.3,-170),n);s.frustumCulled=!1,i.add(s);let r=[],o=new le(1,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2).scale(5,1.7,1.6);r.push(xe(o,"#ffffff","#f2f2f2").translate(0,1.2,0)),r.push(ye(.09,.12,11,"#c9a070",0,6.4,0));let a=new ln;a.moveTo(.2,0),a.lineTo(4.4,.2),a.lineTo(.2,9.4),r.push(xe(new Ls(a),"#ffffff").translate(0,1.9,0));let l=new ln;l.moveTo(-.2,.3),l.lineTo(-3.6,.3),l.lineTo(-.2,7.6),r.push(xe(new Ls(l),"#ff6a48").translate(0,1.9,0));let c=[[-62,-120],[-95,-190],[-52,-230]].map(([h,f])=>{let u=he(r.map(d=>d.clone()),Sn({side:Me}),!1);return u.position.set(h,-.2,f),u.rotation.y=.5,i.add(u),u});return(h,f)=>{e.offset.set(h*.012,(f/420*34+h*.05)%1),c.forEach((u,d)=>{u.position.y=-.3+Math.sin(h+d)*.25,u.rotation.z=Math.sin(h*.8+d)*.05})}}},neon:{name:"עיר ניאון",asphalt:"#23252d",wet:!0,line:"#7df3ff",edge:"#ff3fa4",stars:!0,moon:!0,sky:[[0,"#040512"],[.3,"#0d1138"],[.43,"#3a1763"],[.49,"#a02a86"],[.5,"#ff5f9f"],[.51,"#1a0f2c"],[1,"#06060f"]],sun:[.44,.27,34,"rgba(175,195,255,A)",210],sunCore:"#f0f4ff",clouds:["#4a2f7a","#1c1440"],nClouds:16,fog:["#3d1a5e",50,300],sunDir:[-12,22,-16],sunCol:"#a9b8ff",sunI:1.3,hemi:["#8f7bff","#2a1440",1.1],exposure:1.12,env:1.1,back(i,t,e,n){for(let s=0;s<t;){let r=14+Math.random()*34,o=20+Math.random()**2*120;i.fillStyle=`rgba(${28+Math.random()*20|0},16,${60+Math.random()*26|0},1)`,i.fillRect(s,n+3-o,r,o),i.fillStyle=Math.random()<.5?"rgba(125,243,255,.55)":"rgba(255,200,120,.55)";for(let a=s+3;a<s+r-3;a+=5)for(let l=n-o+6;l<n;l+=6)Math.random()<.3&&i.fillRect(a,l,2,2.4);s+=r}},chunk(i){let t=[],e=[],n=[],s=new ne,r=this.m;for(let c of[-1,1])e.push(zt(.16,.16,Re,c<0?"#ff2f9e":"#1fe0ff",c*6.85,.14,-Re/2)),t.push(zt(7,.24,Re,"#343747",c*10.6,0,-Re/2)),t.push(zt(.25,.9,Re,"#4a4e63",c*7.6,.45,-Re/2)),e.push(zt(.05,.08,Re,c<0?"#ff6ac0":"#7df3ff",c*7.46,.82,-Re/2)),t.push(zt(120,.1,Re,"#14141f",c*74,-.1,-Re/2));for(let c of[-1,1]){let h=0;for(;h<Re-6;){let f=Te(11,19),u=Te(12,20),d=Te(16,58),m=c*(14.5+u/2+Te(0,3)),v=Math.min(f,Re-h),g=new Pe(u,d,v-1.2),p=g.attributes.uv,b=g.attributes.normal,x=Bn(),_=Bn();for(let C=0;C<p.count;C++)if(Math.abs(b.getY(C))>.5)p.setXY(C,.001,.001);else{let E=Math.abs(b.getX(C))>.5?v:u;p.setXY(C,p.getX(C)*E/26+x,p.getY(C)*d/52+_)}n.push(xe(g,["#ffffff","#ffd9f2","#cfe9ff","#ffe9c4"][Bn()*4|0]).translate(m,d/2,-h-v/2)),t.push(zt(u*.5,3,v*.4,"#23263a",m,d+1.5,-h-v/2));let T=["#1fe0ff","#ff2f9e","#ffc130","#9b5cff","#3dffa2"][Bn()*5|0];e.push(zt(.22,d*.94,.22,T,m-c*u/2-c*.1,d/2,-h-.8)),Bn()<.6&&e.push(zt(u+.3,.3,v-.9,T,m,d*Te(.6,.98),-h-v/2)),h+=v}for(let f=0;f<4;f++){let u=-(f+.5)*Re/4;t.push(ye(.09,.13,7.6,"#5a6078",c*8.5,3.8,u,8)),t.push(zt(2.6,.12,.2,"#5a6078",c*7.3,7.5,u)),e.push(zt(1.5,.08,.34,"#fff0d0",c*6.6,7.41,u))}}let o=["×","÷","+","=","π","%","√","7"];for(let c=0;c<6;c++){let h=c%2?1:-1,f=["#1fe0ff","#ff4fb0","#ffc130","#3dffa2"][(c+i)%4],u=new mt(new ce(2.6,5.2),r.sign(o[(c+i*3)%8],f));u.position.set(h*12.4,Te(5.5,10),-(c+.5)*15),u.rotation.y=-h*.55,u.frustumCulled=!1,s.add(u),t.push(zt(2.3,.12,.12,"#555a70",h*13.4,u.position.y+2,u.position.z-.1))}if(i%2===0){let c=new mt(new ze(9.2,.13,8,48,Math.PI),r.glow("#9b5cff"));c.position.set(0,.2,-45),c.frustumCulled=!1;let h=new mt(new ze(8.8,.07,8,48,Math.PI),r.glow("#1fe0ff"));h.position.set(0,.2,-45.4),h.frustumCulled=!1,s.add(c,h)}let a=he(e,r.g,!1),l=he(n,r.win,!1);s.add(he(t,r.std),a,l);for(let c of s.children.slice())if(c!==s.children.find(h=>h.material===r.std)){let h=new mt(c.geometry,c.material);h.position.copy(c.position),h.position.y*=-1,h.rotation.copy(c.rotation),h.scale.y=-1,h.frustumCulled=!1,h.userData.mirror=1,s.add(h)}return s},mats(){let i=document.createElement("canvas");i.width=512,i.height=1024;let t=i.getContext("2d");t.fillStyle="#05060e",t.fillRect(0,0,512,1024);for(let r=8;r<1024;r+=26)for(let o=6;o<512;o+=21){let a=Math.random();a<.5&&(t.fillStyle=a<.2?"#ffd9a0":a<.34?"#9fdcff":a<.4?"#ff9ad5":"#5a5e84",t.globalAlpha=.35+Math.random()*.65,t.fillRect(o,r,13,16))}t.globalAlpha=1;let e=Dn(i,!0,!0),n={},s={};return{std:Sn({roughness:.55,metalness:.3}),g:nn(new ue({vertexColors:!0,side:Me})),win:nn(new Wt({color:"#0c0e1c",emissiveMap:e,emissive:"#ffffff",emissiveIntensity:1.15,vertexColors:!0,roughness:.25,metalness:.6,side:Me})),glow:r=>n[r]||(n[r]=nn(new ue({color:new Dt(r).multiplyScalar(1.7),side:Me}))),sign:(r,o)=>s[r+o]||(s[r+o]=nn(new ue({map:cv(r,o),side:Me,color:new Dt(1.35,1.35,1.35)})))}}},snow:{name:"הרי השלג",asphalt:"#565b64",line:"#ffffff",edge:"#ffb400",sky:[[0,"#1c57b0"],[.25,"#4b8fdc"],[.42,"#a9d3f5"],[.5,"#eaf5ff"],[.51,"#dfe9f4"],[1,"#aebccc"]],sun:[.6,.33,26,"rgba(255,250,225,A)",330],clouds:["#ffffff","#b9cde4"],nClouds:30,fog:["#d3e5f6",70,330],sunDir:[16,24,8],sunCol:"#fff3dc",sunI:3.3,hemi:["#cfe6ff","#aab8cc",1.25],exposure:.82,env:.9,flakes:!0,extra(i){let t=[];for(let f=0;f<26;f++){let u=-1.25+f*.1+Te(-.04,.04);t.push([Math.sin(u)*Te(330,420),-Math.cos(u)*Te(330,420),Te(60,128)*(.62+.38*Math.abs(Math.sin(u*1.6+.35))),Te(80,135)])}let e=new ce(1100,300,230,62).rotateX(-Math.PI/2).translate(0,0,-345),n=e.attributes.position,s=(f,u)=>Math.sin(f*.061+u*.043)*.5+Math.sin(f*.13-u*.11+2)*.3+Math.sin(f*.27+u*.23+4)*.2;for(let f=0;f<n.count;f++){let u=n.getX(f)+Te(-2,2),d=n.getZ(f)+Te(-2,2),m=0;for(let[v,g,p,b]of t){let x=Math.hypot(u-v,d-g)/b;x<1&&(m=Math.max(m,p*(1-x)**1.12))}m+=m>2?s(u,d)*9*Math.min(1,m/30)+Math.abs(Math.sin(u*.19+d*.07))*4*Math.min(1,m/30):0,n.setXYZ(f,u,m-14,d)}let r=e.toNonIndexed();r.computeVertexNormals();let o=r.attributes.position,a=r.attributes.normal,l=new Float32Array(o.count*3),c=new Dt;for(let f=0;f<o.count;f+=3){let u=(o.getY(f)+o.getY(f+1)+o.getY(f+2))/3,m=a.getY(f)>.62-u*.0022+Te(-.05,.05)||u<4;c.set(m?"#f6faff":["#6d7f9b","#7787a1","#5f7291"][Bn()*3|0]).lerp(new Dt("#c3daf2"),Math.max(.18,.72-u/150));for(let v=0;v<3;v++)l.set([c.r,c.g,c.b],(f+v)*3)}r.setAttribute("color",new we(l,3));let h=new mt(r,new Wt({vertexColors:!0,flatShading:!0,roughness:1,fog:!1}));return h.frustumCulled=!1,i.add(h),(f,u)=>{h.position.x=-go.bend.value.x*26e3,h.position.y=-6}},chunk(i){let t=[],e=[],n=new ne;Za(t,"#1f6fd6","#ffffff",1),Za(t,"#1f6fd6","#ffffff",-1),id(t,1);for(let r of[-1,1])n.add(he([rd({side:r,w:80,h:10,v:8,s:i*2+r,c1:"#e6eef8",c2:"#ffffff"}).toNonIndexed()],this.m.ground));let s=(r,o)=>{let a=Math.sign(r);return ld({h:10,v:8,s:i*2+a},Math.abs(r)-7.3,a*(o+Re/2))-.5};for(let r=0;r<40;r++){let o=Bn()<.5?-1:1,a=o*(9.8+Bn()**1.6*34),l=-Te(1,Re-1);lv(e,a,l,Te(4.5,10)),e.slice(-13).forEach(c=>c.translate(0,s(a,l),0))}for(let r=0;r<8;r++){let o=r%2?1:-1,a=o*Te(9,13),l=-Te(2,88),c=Te(.5,1.3);sd(t,a,.2,l,c,"#6a7484","#8f9aab");let h=new le(c*.8,10,6,0,7,0,1.4);t.push(xe(h,"#ffffff").scale(1,.55,1).translate(a,c*.52,l))}if(i%2){let a=s(-19,-40)-.5;t.push(zt(6,4.4,5,"#7a4a28",-19,a+1.2,-40,"#935c33"));for(let c=0;c<7;c++)t.push(zt(6.1,.07,5.1,"#5b351b",-19,a+.3+c*.5,-40));for(let c of[-1,1]){let h=new Pe(4.4,.5,6.2).rotateZ(c*-.72).translate(-19+c*1.55,a+4.55,-40);t.push(xe(h,"#ffffff"))}t.push(zt(.9,2,.9,"#8a5648",-19+1.6,a+5.6,-40)),this.lit.push([-19,a,-40]),t.push(zt(1.1,1.1,.1,"#ffcf6a",-19-1.4,a+1.9,-40+2.55),zt(1.1,1.1,.1,"#ffcf6a",-19+1.4,a+1.9,-40+2.55),zt(1.1,2.2,.1,"#4a2a14",-19,a+1.1,-40+2.56)),[[1,0],[.72,1.25],[.5,2.2]].forEach(([c,h])=>t.push(xe(new le(c,16,12),"#ffffff").translate(-10.6,.9+h,-33))),t.push(xe(new vn(.09,.5,8),"#ff8a1c").rotateX(Math.PI/2).translate(-10.6,3.1,-32.3),ye(.42,.42,.5,"#1b2230",-10.6,3.8,-33,14),ye(.62,.62,.06,"#1b2230",-10.6,3.56,-33,14),ye(.56,.56,.2,"#e2382c",-10.6,2.72,-33,14));for(let c of[-1,1])t.push(xe(new le(.06,8,6),"#111").translate(-10.6+c*.17,3.24,-32.55))}return n.add(he(t,this.m.std),he(e,this.m.std)),n},lit:[],mats(){return{std:Sn({roughness:.8}),ground:Sn({roughness:.75})}}}};function hd(i,t,e){let n=new ne,s=[],r=e?"#5d6484":"#e9edf2",o=e?"#3a3f58":"#aeb8c3";for(let c of[-1,1]){for(let[h,f]of[[-.22,-.22],[.22,-.22],[-.22,.22],[.22,.22]])s.push(ye(.05,.05,7.4,r,c*6.75+h,3.7,f,6));for(let h=0;h<9;h++)for(let f of[-1,1])s.push(zt(.04,.92,.04,o).rotateZ(f*.52*(h%2?1:-1)).translate(c*6.75,.5+h*.8,f*.22));s.push(zt(.95,.5,.95,"#ffc130",c*6.75,.25,0))}for(let c of[6.7,7.3])for(let h of[-.22,.22])s.push(xe(new be(.05,.05,13.5,6).rotateZ(Math.PI/2),r).translate(0,c,h));for(let c=0;c<22;c++)s.push(zt(.04,.82,.04,o).rotateZ((c%2?1:-1)*.75).translate(-6.4+c*.61,7,.22));n.add(he(s,Sn({metalness:.7,roughness:.35})));let a=[],l=i.map((c,h)=>{let f=document.createElement("canvas");f.width=512,f.height=320;let u=Dn(f),d=new mt(new Pe(3.4,2.16,.22),nn(new Wt({color:"#10131c",roughness:.4,metalness:.5})));d.position.set((h-1)*cn,5.45,.28),d.castShadow=!0;let m=new mt(new ce(3.24,2.02),nn(new ue({map:u,fog:!1,toneMapped:!0,color:new Dt(1,1,1).multiplyScalar(e?.72:1.12)})));return m.position.set((h-1)*cn,5.45,.4),n.add(d,m),d.frustumCulled=m.frustumCulled=!1,a.push([f,u]),m});return n.userData.set=(c,h={})=>c.forEach((f,u)=>{let[d,m]=a[u],v=d.getContext("2d"),g=t[u],p=h.ok===u,b=h.no===u,x=v.createLinearGradient(0,0,0,320),_=new Dt(p?"#12a85a":b?"#c92a2a":g);x.addColorStop(0,"#"+_.clone().lerp(new Dt("#fff"),.12).getHexString()),x.addColorStop(1,"#"+_.clone().multiplyScalar(.45).getHexString()),v.fillStyle=x,v.fillRect(0,0,512,320),v.fillStyle="rgba(0,0,0,.10)";for(let C=0;C<320;C+=8)v.fillRect(0,C,512,2);v.lineWidth=14,v.strokeStyle="rgba(255,255,255,.9)",v.strokeRect(14,14,484,292);let T=String(f);v.fillStyle="#fff",v.font=`900 ${T.length>3?642/T.length:214}px Rubik,Arial`,v.textAlign="center",v.textBaseline="middle",v.shadowColor="rgba(0,0,0,.5)",v.shadowOffsetY=8,v.shadowBlur=6,v.fillText(f,256,176),v.shadowColor="transparent",v.shadowOffsetY=0,m.needsUpdate=!0}),n.userData.set(i),n}var hv=`<div class="hud"><div class="top"><div class="stat glass">מקום<b><span id="pl">4</span><small>/4</small></b></div><div class="co glass" aria-label="מטבעות"><span id="co">0</span></div></div>
<button id="pb" class="glass" aria-label="עצירה"><svg width="18" height="20" aria-hidden="true"><path d="M2 1h5v18H2zM11 1h5v18h-5z" fill="#fff"/></svg></button>
<div class="ask" id="ask" aria-live="polite"><div id="qt">3 × 7 = <b>?</b></div><div id="opts"></div><div id="pw"></div></div>
<div class="ladder" aria-hidden="true"><i id="r0" style="background:#1673e6"></i><i id="r1" style="background:#ffb400"></i><i id="r2" style="background:#18a558"></i><i id="me"></i></div>
<div class="msg" id="msg" aria-live="polite"></div><div id="tip" hidden><span class="glass">מחליקים ימינה ושמאלה כדי לנהוג</span><em></em></div>
<div class="pows"><div class="pw glass" id="bs" hidden>מגן</div><div class="pw glass" id="bm" hidden>מגנט</div></div><div id="spdw" class="glass"><b id="spd">0</b> קמ״ש</div>
<button id="nb"><span>טורבו</span></button><div class="cd" id="cd"></div></div>`;function fd(i,t){i.innerHTML=`<style>${Xa}</style><div class="wrap race3" id="wrap"><canvas id="gl" aria-label="מרוץ מכוניות"></canvas>${hv}${Ya}</div>`;let e=it=>i.getElementById(it),n=new AbortController,s=(it,K)=>addEventListener(it,K,{signal:n.signal}),r=!!window.__TEST,o=matchMedia("(prefers-reduced-motion:reduce)").matches,a=["#ff5a36","#7a4dff","#0f86f0"],l=4.9,c=3350,h=[480,1240,2e3,2760],f=6.5,u=1.45,d={turbo:"מכל טורבו מלא",shield:"מגן",magnet:"מגנט",jump:"קפיצת ענק"},m=(it,K,ft)=>Math.max(K,Math.min(ft,it)),v=it=>it[Math.floor(Math.random()*it.length)],g=it=>it.map(K=>[Math.random(),K]).sort((K,ft)=>K[0]-ft[0]).map(K=>K[1]),p;try{p=new Mi({canvas:e("gl"),antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:r})}catch(it){throw e("load").textContent="הדפדפן הזה לא תומך בתלת־ממד. נסו לפתוח ב-Chrome או ב-Safari מעודכן.",it}p.info.autoReset=!1,p.toneMapping=di,p.shadowMap.enabled=!0,p.shadowMap.type=Hs;let b=new Ke(56,1,.1,900),x=new Qn(p),_,T,C,E,P,w,y,I=[],q=[],R,J,ut,U,wt,at,St,Bt,kt,$t,Tt=1,G=t.theme,st=t.color;e("me").style.background=st;let Rt=[],At=[],Gt=[],$=[],F={},X,N={},M={mode:"menu"};function L(){Object.assign(M,{d:0,v:0,x:0,tx:0,y:0,vy:0,air:!1,mega:!1,t:0,time:0,nitro:30,turbo:0,shield:0,magnet:0,shake:0,inv:0,coins:0,jumps:0,right:0,hits:0,pass:0,gi:0,q:null,res:null,tilt:0,pitch:0,squash:0,cd:0,place:4,orb:.7,endT:0,pows:g(["turbo","shield","magnet","jump"]),lastCoin:0,combo:0,steered:!1})}L();let et,D,V=t.mute;function Z(){if(!(et||r))try{et=new(window.AudioContext||window.webkitAudioContext);let it=et.createOscillator(),K=et.createOscillator(),ft=et.createBiquadFilter(),Ft=et.createGain();it.type="sawtooth",K.type="square",ft.type="lowpass",ft.frequency.value=380,Ft.gain.value=0,it.connect(ft),K.connect(ft),ft.connect(Ft).connect(et.destination),it.start(),K.start(),D={o:it,o2:K,f:ft,g:Ft}}catch{}}function lt(it,K,ft="sine",Ft=0,Nt=.12,Et){if(!et||V)return;let ie=et.createOscillator(),qt=et.createGain(),te=et.currentTime+Ft;ie.type=ft,ie.frequency.setValueAtTime(it,te),Et&&ie.frequency.exponentialRampToValueAtTime(Et,te+K),qt.gain.setValueAtTime(Nt,te),qt.gain.exponentialRampToValueAtTime(.001,te+K),ie.connect(qt).connect(et.destination),ie.start(te),ie.stop(te+K)}function ot(it,K,ft,Ft){if(!et||V)return;let Nt=et.createBuffer(1,et.sampleRate*it,et.sampleRate),Et=Nt.getChannelData(0);for(let Lt=0;Lt<Et.length;Lt++)Et[Lt]=(Math.random()*2-1)*(1-Lt/Et.length)**1.5;let ie=et.createBufferSource(),qt=et.createBiquadFilter(),te=et.createGain();ie.buffer=Nt,qt.type="bandpass",qt.Q.value=.7,qt.frequency.setValueAtTime(ft,et.currentTime),Ft&&qt.frequency.exponentialRampToValueAtTime(Ft,et.currentTime+it),te.gain.value=K,ie.connect(qt).connect(te).connect(et.destination),ie.start()}let A={coin:()=>{let it=Math.min(M.combo,12);lt(880*2**(it/12),.12,"triangle",0,.1),lt(1320*2**(it/12),.16,"triangle",.05,.08)},hit:()=>{ot(.5,.7,300,80),lt(110,.3,"square",0,.1,40)},turbo:()=>ot(1.3,.5,300,2600),jump:()=>lt(260,.4,"triangle",0,.14,780),land:()=>ot(.25,.5,160),good:()=>[523,659,784,1047].forEach((it,K)=>lt(it,.25,"triangle",K*.08,.13)),bad:()=>lt(300,.35,"triangle",0,.1,190),beep:it=>lt(it?880:440,it?.5:.18,"square",0,.07),win:()=>[523,659,784,1047,784,1047,1319].forEach((it,K)=>lt(it,.32,"triangle",K*.13,.14)),pass:()=>ot(.3,.3,900,300)},S=()=>t.ask(3),nt=(it,K,ft,Ft,Nt,Et,ie,qt)=>xe(new Oe(it,K,ft,2,Ft),Nt).translate(Et,ie,qt);function k(it,K,ft,Ft=.45){for(let Nt of K)for(let Et of[-1,1])it.push(xe(new be(Ft,Ft,.32,18).rotateZ(Math.PI/2),"#17181c").translate(Et*ft,Ft,Nt),xe(new be(Ft*.5,Ft*.5,.34,12).rotateZ(Math.PI/2),"#b9c0c9").translate(Et*ft,Ft,Nt))}function rt(it){let K=[],ft=(Et,ie,qt)=>{for(let te of[-1,1])K.push(zt(.3,.34,.06,"#ff2a2a",te*Et,ie,qt),zt(.3,.14,.07,"#ffb84a",te*Et,ie-.26,qt));K.push(zt(.62,.18,.05,"#ffd23a",0,ie-.28,qt+.01),zt(Et*2.3,.16,.12,"#2a2d34",0,.42,qt-.02))};if(it===0&&(K.push(nt(2.1,1.75,4.6,.22,"#ffffff",0,1.35,0),zt(2.13,.4,4.3,"#21b6c9",0,1.02,0),nt(1.6,.66,.1,.04,"#141c2b",0,1.72,2.28),zt(.05,1.5,.1,"#aab3bd",0,1.3,2.3),nt(2.14,.6,1.2,.05,"#141c2b",0,1.72,-1.2)),ft(.82,1.05,2.3),k(K,[-1.45,1.4],.95)),it===1){K.push(nt(2.5,2.7,5.2,.1,"#ff8a2a",0,2.05,.7),zt(2.54,.14,5.22,"#ffd9a8",0,3.1,.7),zt(2.54,.14,5.22,"#ffd9a8",0,1.2,.7),nt(2.3,2,1.7,.2,"#e6ebf0",0,1.55,-2.7),zt(.06,2.4,.06,"#b85a10",0,2.05,3.32));for(let Et of[-1,1])K.push(zt(1.05,2.3,.05,"#f07a18",Et*.58,2.05,3.3),zt(.05,.5,.1,"#dfe5ea",Et*.14,1.9,3.36));ft(.95,.86,3.32),k(K,[-2.5,1.7,2.7],1.08,.5)}if(it===2){K.push(nt(2.45,2.3,7,.3,"#ffc21a",0,1.75,0),zt(2.49,.1,6.7,"#1b1d22",0,1.35,0),zt(2.49,.1,6.7,"#1b1d22",0,1.05,0),nt(1.9,.8,.1,.05,"#141c2b",0,2.2,3.48),nt(2.2,.2,6.4,.08,"#fff2c8",0,2.92,0));for(let Et=0;Et<5;Et++)K.push(nt(2.5,.72,.95,.05,"#141c2b",0,2.2,-2.5+Et*1.22));for(let Et of[-1,1])K.push(ye(.13,.13,.08,"#ff3b2a",Et*.8,2.75,3.5,12).rotateX(0));ft(.95,1.35,3.52),k(K,[-2.3,2.1],1.06,.5)}let Ft=he(K,Sn({roughness:.38,metalness:.15,envMapIntensity:1.1})),Nt=new ne;return Nt.add(Ft),Nt.userData.hl=[2.3,3.4,3.5][it],Nt.userData.hw=[1.05,1.25,1.22][it],Nt}function tt(){let it=new ln;for(let ft=0;ft<10;ft++){let Ft=ft*Math.PI/5+Math.PI/2,Nt=ft%2?.15:.33;it[ft?"lineTo":"moveTo"](Math.cos(Ft)*Nt,Math.sin(Ft)*Nt)}it.closePath();let K=new qn(it,{depth:.19,bevelEnabled:!1}).translate(0,0,-.095);return wr([xe(new be(.5,.5,.1,26).rotateX(Math.PI/2),"#ffae12"),xe(new ze(.5,.085,8,28),"#ffd24a"),xe(K,"#fff0a0")].map(ft=>{ft=ft.index?ft.toNonIndexed():ft;for(let Ft of Object.keys(ft.attributes))["position","normal","color","uv"].includes(Ft)||ft.deleteAttribute(Ft);return ft}))}let Ct=it=>he(it,Sn({})).geometry;function bt(it,K,ft,Ft=!0){let Nt=new Vn(it,K,ft);return Nt.count=0,Nt.frustumCulled=!1,Nt.castShadow=Ft,Nt.receiveShadow=!1,_.add(Nt),Nt}function O(it,K,ft){let Ft=document.createElement("canvas");Ft.width=256,Ft.height=512;let Nt=Ft.getContext("2d");Nt.fillStyle=it,Nt.fillRect(0,0,256,512),Nt.fillStyle=K;for(let ie=-1;ie<ft;ie++){let qt=ie*512/ft+30,te=512/ft*.5;Nt.beginPath(),Nt.moveTo(0,qt+110),Nt.lineTo(128,qt),Nt.lineTo(256,qt+110),Nt.lineTo(256,qt+110+te),Nt.lineTo(128,qt+te),Nt.lineTo(0,qt+110+te),Nt.fill()}let Et=new tn(Ft);return Et.colorSpace=ke,Et.anisotropy=8,Et}function pt(){let it=new ne,K=new ln;K.moveTo(0,0),K.quadraticCurveTo(f*.6,u*.42,f,u),K.lineTo(f,0),K.closePath();let ft=new qn(K,{depth:3.3,bevelEnabled:!1,curveSegments:10}).rotateY(Math.PI/2).translate(-1.65,0,0),Ft=new mt(ft,nn(new Wt({color:"#2b3040",roughness:.5,metalness:.4})));Ft.castShadow=Ft.receiveShadow=!0;let Nt=new ce(3.1,f,1,12),Et=Nt.attributes.position;for(let qt=0;qt<Et.count;qt++){let te=Et.getY(qt)/f+.5;Et.setXYZ(qt,Et.getX(qt),z(te)+.03,-te*f)}Nt.computeVertexNormals();let ie=new mt(Nt,nn(new Wt({map:O("#ff6a1c","#fff1c4",4),roughness:.45,emissive:"#ff5a10",emissiveIntensity:$t?.5:.12})));it.add(Ft,ie);for(let qt of[-1,1]){let te=new mt(new Pe(.12,.16,f*1.02),nn(new Wt({color:"#fff",emissive:"#ffd23a",emissiveIntensity:.7})));te.position.set(qt*1.62,u/2+.1,-f/2),te.rotation.x=Math.atan2(u,f),it.add(te)}return it.traverse(qt=>qt.frustumCulled=!1),it}let z=it=>{let K=it;for(let ft=0;ft<4;ft++)K=K-(2*(1-K)*K*.6+K*K-it)/Math.max(.2,1.2-2*.6*2*K*.5+.2*K);return K=m(K,0,1),u*(2*(1-K)*K*.42+K*K)};function Y(){let it=[];for(let Ut of[-1,1]){it.push(ye(.28,.34,8.6,"#f3f5f8",Ut*7,4.3,0,14));for(let Ot=0;Ot<6;Ot++)it.push(ye(.35,.35,.7,Ot%2?"#e2382c":"#ffffff",Ut*7,.5+Ot*1.4,0,14));it.push(xe(new le(.5,14,10),"#ffc130").translate(Ut*7,8.9,0))}let K=new ne;K.add(he(it,Sn({roughness:.4})));let ft=document.createElement("canvas");ft.width=1024,ft.height=200;let Ft=ft.getContext("2d");for(let Ut=0;Ut<32;Ut++)for(let Ot=0;Ot<6;Ot++)Ft.fillStyle=(Ut+Ot)%2?"#111":"#fff",Ft.fillRect(Ut*32,Ot*34,32,34);Ft.fillStyle="#e2261c",Ft.beginPath(),Ft.roundRect(300,22,424,156,26),Ft.fill(),Ft.fillStyle="#fff",Ft.font="900 118px Rubik,Arial",Ft.textAlign="center",Ft.textBaseline="middle",Ft.fillText("סיום",512,106);let Nt=new tn(ft);Nt.colorSpace=ke,Nt.anisotropy=8;let Et=new mt(new ce(14,2.7),nn(new ue({map:Nt,fog:!1,side:Me})));Et.position.set(0,7.1,.1),K.add(Et);let ie=document.createElement("canvas");ie.width=512,ie.height=128;let qt=ie.getContext("2d");for(let Ut=0;Ut<16;Ut++)for(let Ot=0;Ot<4;Ot++)qt.fillStyle=(Ut+Ot)%2?"#0d0d10":"#f5f5f2",qt.fillRect(Ut*32,Ot*32,32,32);let te=new tn(ie);te.colorSpace=ke,te.anisotropy=8;let Lt=new mt(new ce(11.1,2.8,1,4).rotateX(-Math.PI/2),nn(new Wt({map:te,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2})));return Lt.position.y=.02,K.add(Lt),K.traverse(Ut=>Ut.frustumCulled=!1),K}function gt(){Rt=[],At=[],Gt=[],$=[];let it=[],K=(Lt,Ut,Ot=.85)=>Rt.push({s:Lt,x:Ut,y:Ot,on:!0,z:0}),ft=(Lt,Ut,Ot=7)=>{for(let ae=0;ae<Ot;ae++)K(Lt+ae*4,Ut*cn)},Ft=(Lt,Ut)=>At.push({k:"c",s:Lt,x:Ut,hw:.3,on:!0}),Nt=(Lt,Ut)=>At.push({k:"b",s:Lt,x:Ut*cn,hw:1.55,on:!0}),Et={line(Lt){return ft(Lt,v([-1,0,1]),9),50},weave(Lt){let Ut=v([1,-1]);for(let Ot=0;Ot<16;Ot++)K(Lt+Ot*4.4,Math.sin(Ot*.42)*3.6*Ut);return 78},slalom(Lt){let Ut=v([1,-1]);for(let Ot=0;Ot<4;Ot++){let ae=Ot%2?Ut:-Ut;for(let qe=-2;qe<=2;qe++)Ft(Lt+Ot*27+Math.abs(qe)*.5,ae*2.6+qe*1);for(let qe=0;qe<3;qe++)K(Lt+Ot*27-4+qe*4,-ae*3.1)}return 112},wall(Lt){let Ut=v([-1,0,1]);return[-1,0,1].forEach(Ot=>Ot!==Ut&&Nt(Lt+26,Ot)),ft(Lt+12,Ut,7),60},ramp(Lt){let Ut=v([-1,0,1]);ft(Lt,Ut,3),Gt.push({s:Lt+16,x:Ut*cn});for(let Ot=1;Ot<10;Ot++){let ae=Ot*.1;K(Lt+16+f+ae*42,Ut*cn,u+.75+9.4*ae-9.5*ae*ae)}return Nt(Lt+16+f+19,Ut),88},pad(Lt){let Ut=v([-1,0,1]);return $.push({s:Lt+8,x:Ut*cn,on:!0}),ft(Lt+22,Ut,8),62},double(Lt){let Ut=g([-1,0,1]);return Nt(Lt+10,Ut[0]),ft(Lt,Ut[1],5),Nt(Lt+40,Ut[1]),ft(Lt+32,Ut[2],5),66}},ie=[],qt=90,te=()=>(ie.length||(ie=g(["line","weave","slalom","wall","ramp","pad","double","ramp"])),ie.pop());for(qt+=Et.line(qt),qt+=Et.ramp(qt)+12;qt<c-150;){let Lt=h.find(Ut=>qt+118>Ut-165&&qt<Ut+40);if(Lt){qt=Lt+45;continue}qt+=Et[te()](qt)+16}for(let Lt=230,Ut=0;Lt<c-200;Lt+=150+Math.random()*60,Ut++)it.push({s0:Lt*.62+90,k:Ut%3,L:v([-1,0,1])});return it}function Mt(it){it.traverse(K=>{if(K.geometry&&K.geometry.dispose(),K.material)for(let ft of[].concat(K.material)){for(let Ft in ft)ft[Ft]&&ft[Ft].isTexture&&ft[Ft].dispose();ft.dispose()}})}function _t(it){G=it,_&&(Mt(_),_.environment&&_.environment.dispose(),U&&U.dispose()),od(11),T=cd[it],T.lit&&(T.lit.length=0),$t=it==="neon",T.m=T.mats(),_=new ti,_.fog=new Ei(...T.fog);let K=as(T);K.mapping=Ni,_.background=K,_.environment=x.fromEquirectangular(K).texture,_.environmentIntensity=T.env,p.toneMappingExposure=T.exposure,P=new wn(T.sunCol,T.sunI),P.position.set(...T.sunDir),P.castShadow=!0,P.shadow.mapSize.set(2048,2048),Object.assign(P.shadow.camera,{left:-17,right:17,top:26,bottom:-20,near:1,far:95}),P.shadow.bias=-4e-4,P.shadow.normalBias=.03,P.target.position.set(0,0,-11),_.add(P,P.target,new bn(...T.hemi)),E=ad(T),_.add(E),C=[];for(let Lt=0;Lt<Bh;Lt++){let Ut=T.chunk(Lt);C.push(Ut),_.add(Ut)}if(ut=T.extra?T.extra(_):null,w=is(st,{plate:"3×7",rim:t.rims?"#ffc130":"#d9dee6"}),_.add(w),$t){w.userData.lampM.emissiveIntensity=4;for(let Ut of[-1,1]){let Ot=new Na("#dfeeff",26,46,.42,.8,1);Ot.position.set(Ut*.6,.7,-2.2),Ot.target.position.set(Ut*.9,-.2,-20),w.add(Ot,Ot.target)}let Lt=new Ns("#ff2f9e",5,6,1.6);Lt.position.set(0,.15,0),w.add(Lt)}let ft=new ue({transparent:!0,depthWrite:!1,map:(()=>{let Lt=document.createElement("canvas");Lt.width=128,Lt.height=256;let Ut=Lt.getContext("2d");return Ut.filter="blur(14px)",Ut.fillStyle="rgba(0,0,0,.85)",Ut.beginPath(),Ut.roundRect(30,28,68,200,18),Ut.fill(),new tn(Lt)})()});y=new mt(new ce(3.1,5.6).rotateX(-Math.PI/2),ft),y.position.y=.02,_.add(y);let Ft=nn(ft.clone()),Nt=(Lt,Ut,Ot)=>{let ae=new mt(y.geometry,Ft);ae.scale.set(Ut,1,Ot),ae.position.y=.02,ae.frustumCulled=!1,Lt.add(ae)};I=["#1673e6","#ffb400","#18a558"].map((Lt,Ut)=>{let Ot=is(Lt,{simple:!0,plate:["א״ה","נוי","גיל"][Ut],rim:"#aeb6c0"});return Ot.traverse(ae=>{ae.material&&[].concat(ae.material).forEach(nn),ae.frustumCulled=!1,ae.isMesh&&(ae.castShadow=ae.parent===Ot)}),$t&&(Ot.userData.lampM.emissiveIntensity=5),Nt(Ot,1,1),_.add(Ot),{g:Ot,i:Ut,c:Lt}});let Et=[0,1,2].map(rt);q=[...Array(6)].map((Lt,Ut)=>{let Ot=Et[Ut%3].clone();return Ot.userData=Et[Ut%3].userData,Nt(Ot,1.15,Ut%3?1.4:1),Ot.visible=!1,_.add(Ot),{g:Ot,on:!1,k:Ut%3}}),R=new ne,R.userData.sign=hd([1,2,3],a,$t),R.add(R.userData.sign),R.userData.strips=a.map((Lt,Ut)=>{let Ot=new mt(new ce(3.3,46,1,24).rotateX(-Math.PI/2),nn(new Ie({transparent:!0,depthWrite:!1,uniforms:{c:{value:new Dt(Lt)},k:{value:.3},t:{value:0}},vertexShader:`varying vec2 u;void main(){u=uv;vec3 transformed=position;
#include <project_vertex>
}`,fragmentShader:"varying vec2 u;uniform vec3 c;uniform float k,t;void main(){float e=smoothstep(.0,.06,u.x)*smoothstep(1.,.94,u.x);float b=smoothstep(.45,.55,fract((u.y+abs(u.x-.5)*-.09)*9.-t*1.6));gl_FragColor=vec4(mix(c,vec3(1.),b*.35*k),e*k*(.45+.4*b)*smoothstep(0.,.5,u.y));}"})));return Ot.position.set((Ut-1)*cn,.04,23),Ot.frustumCulled=!1,R.add(Ot),Ot}),R.visible=!1,_.add(R),J=Y(),_.add(J),F={coin:bt(tt(),nn(new Wt({vertexColors:!0,metalness:.75,roughness:.24,emissive:"#ff9a10",emissiveIntensity:$t?.42:.28,envMapIntensity:1.5})),90),cone:bt(Ct([ye(.03,.26,.72,"#ff5a1c",0,.42,0,16),ye(.105,.165,.2,"#ffffff",0,.5,0,16),zt(.62,.07,.62,"#22242b",0,.04,0)]),Sn({roughness:.5}),90),bar:bt(Ct([...Array(7)].map((Lt,Ut)=>zt(.46,.42,.16,Ut%2?"#ffffff":"#e2261c",-1.38+Ut*.46,.98,0)).concat([...Array(7)].map((Lt,Ut)=>zt(.46,.26,.16,Ut%2?"#e2261c":"#ffffff",-1.38+Ut*.46,.5,0)),[zt(.12,1.2,.14,"#5b616d",-1.2,.6,-.1),zt(.12,1.2,.14,"#5b616d",1.2,.6,-.1),zt(.3,.1,1.1,"#3a3f4a",-1.2,.05,0),zt(.3,.1,1.1,"#3a3f4a",1.2,.05,0)],[-1,1].map(Lt=>xe(new le(.15,12,8),"#ffb400").translate(Lt*1.2,1.32,0)))),Sn({roughness:.5}),30)},F.ramps=[...Array(3)].map(()=>{let Lt=pt();return _.add(Lt),Lt});let ie=O("#0b2a55","#5fe6ff",4);F.pads=[...Array(3)].map(()=>{let Lt=new mt(new ce(3,6.5,1,4).rotateX(-Math.PI/2),nn(new ue({map:ie,transparent:!0,opacity:.92,polygonOffset:!0,polygonOffsetFactor:-2})));return Lt.position.y=.03,Lt.frustumCulled=!1,_.add(Lt),Lt}),St=new ne;let qt=new Ie({transparent:!0,depthWrite:!1,blending:xn,side:Me,uniforms:{t:{value:0},k:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float t,k;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float y=clamp(1.-u.y,0.,1.);float a=pow(max(0.,1.-y),1.5)*(.55+.75*n(vec2(u.x*7.,y*5.-t*14.)));vec3 c=mix("+(t.trail?"vec3(1.7,.3,2.5)":"vec3(.25,.45,2.6)")+",vec3(2.4,2.2,3.),smoothstep(.45,1.,a));gl_FragColor=vec4(c*a*k,a*k);}"});w.userData.pipes.forEach(([Lt,Ut,Ot])=>{let ae=new mt(new vn(.12,2,14,6,!0).rotateX(Math.PI/2).translate(0,0,.95),qt);ae.position.set(Lt,Ut,Ot-.08),St.add(ae)}),St.userData.m=qt;let te=new Ns("#6f8cff",0,9,1.6);te.position.set(0,.5,3.2),St.add(te),St.userData.l=te,w.add(St),kt=new mt(new le(1,40,24),new Ie({transparent:!0,depthWrite:!1,blending:xn,uniforms:{t:{value:0},k:{value:0},c:{value:new Dt("#39c6ff")}},vertexShader:"varying vec3 n,v,p;void main(){p=position;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 n,v,p;uniform float t,k;uniform vec3 c;void main(){float f=pow(1.-abs(dot(n,v)),2.4);vec2 g=abs(fract(vec2(atan(p.x,p.z)*2.55,p.y*4.+t*.25))-.5);float h=smoothstep(.44,.5,max(g.x,g.y));gl_FragColor=vec4(c*(f*1.7+h*.28+.05),1.)*k;}"})),kt.scale.set(1.75,1.35,3.1),kt.position.y=.6,w.add(kt);{let Ut=new Float32Array(420);Bt=new ba(new Se,new no({color:$t?"#9ff4ff":"#ffffff",transparent:!0,opacity:0,blending:xn,depthWrite:!1})),Bt.geometry.setAttribute("position",new we(Ut,3)),Bt.userData.s=[...Array(70)].map(()=>{let Ot=Math.random()*Math.PI,ae=5+Math.random()*7;return[Math.cos(Ot)*ae,.6+Math.sin(Ot)*ae*.75,-Math.random()*70]}),Bt.frustumCulled=!1,_.add(Bt)}{let Ut=new Se;Ut.setAttribute("position",new we(new Float32Array(420*3).fill(-99),3)),Ut.setAttribute("color",new we(new Float32Array(420*3),3)),Ut.setAttribute("sz",new we(new Float32Array(420),1));let Ot=new Ps(Ut,new Ie({transparent:!0,depthWrite:!1,uniforms:{h:{value:800}},vertexShader:"attribute vec3 color;attribute float sz;varying vec3 c;uniform float h;void main(){c=color;vec4 q=modelViewMatrix*vec4(position,1.);gl_PointSize=sz*h/max(.5,-q.z);gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec3 c;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(c,smoothstep(.5,.2,d));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));Ot.frustumCulled=!1,_.add(Ot),X={m:Ot,n:420,i:0,d:[...Array(420)].map(()=>({life:0}))}}if(at=null,T.flakes){let Ut=new Float32Array(3600);for(let Ti=0;Ti<1200;Ti++)Ut.set([(Math.random()-.5)*46,Math.random()*18,-Math.random()*60+8],Ti*3);let Ot=new Se;Ot.setAttribute("position",new we(Ut,3));let ae=document.createElement("canvas");ae.width=ae.height=32;let qe=ae.getContext("2d"),gn=qe.createRadialGradient(16,16,0,16,16,16);gn.addColorStop(0,"#fff"),gn.addColorStop(1,"rgba(255,255,255,0)"),qe.fillStyle=gn,qe.fillRect(0,0,32,32),at=new Ps(Ot,new io({size:.16,map:new tn(ae),transparent:!0,depthWrite:!1,opacity:.9})),at.frustumCulled=!1,_.add(at)}U=new Rr(p,new hn(4,4,{type:Ln,samples:4})),U.addPass(new Ar(_,b)),wt=new rs(new It(256,256),$t?.5:.16,.5,$t?.9:.96),wt.enabled=Tt>.8||$t,U.addPass(wt),U.addPass(new Cr),Q(),W()}let jt=[];function Q(){L(),jt=gt(),q.forEach(it=>{it.on=!1,it.g.visible=!1}),I.forEach((it,K)=>Object.assign(it,{s:[7,14,7][K],x:[-cn,0,cn][K],L:[-1,0,1][K],v:0,base:[46.6,48.4,44.6][K],ph:Math.random()*6,seenAhead:!0,bump:0})),M.x=M.tx=0,Eo(!0),e("ask").className="ask"}function Pt(it,K,ft,Ft,Nt,Et=5,ie=.16,qt=3,te=.7,Lt=9){for(let Ut=0;Ut<Ft;Ut++){let Ot=X.d[X.i],ae=Math.random()*6.28,qe=Math.random();Object.assign(Ot,{x:it,y:K,z:ft,vx:Math.cos(ae)*Et*qe,vy:qt*(.4+Math.random()),vz:Math.sin(ae)*Et*qe,life:te*(.6+Math.random()*.6),max:te,sz:ie*(.6+Math.random()*.8),gr:Lt,c:new Dt(v(Nt))}),X.i=(X.i+1)%X.n}}function W(){let it=innerWidth,K=innerHeight,ft=Math.min(devicePixelRatio||1,2)*Tt;p.setPixelRatio(ft),p.setSize(it,K,!1),U&&(U.setPixelRatio(ft),U.setSize(it,K)),X&&(X.m.material.uniforms.h.value=K*ft*.9),b.aspect=it/K,b.updateProjectionMatrix()}s("resize",W);let Ht;function j(it,K=""){let ft=e("msg");ft.textContent=it,ft.className="msg on "+K,clearTimeout(Ht),Ht=setTimeout(()=>ft.className="msg "+K,1500)}function yt(it){if(M.inv>0)return;if(M.shield>0){M.shield=0,M.inv=1,j("המגן הציל אותך!","ok"),Pt(M.x,.8,-2,40,["#39c6ff","#ffffff"],9,.16,5),A.hit();return}M.hits++,M.inv=1.3,M.turbo=0,M.v=Math.min(M.v,17),M.shake=1,A.hit(),Pt(M.x,.7,-2.3,26,["#ffd23a","#ff7a1c","#ffffff"],8,.14,5);let K=Math.min(5,M.coins);M.coins-=K,K&&Pt(M.x,1,-1,K*2,["#ffc130"],6,.3,7,1)}function Xt(it){M.turbo=Math.max(M.turbo,it),A.turbo()}function Zt(){M.mode!=="race"||M.nitro<30||M.turbo>.3||(Xt(M.nitro/100*4.2),M.nitro=0)}function ve(it,K){if(M.air=!0,M.vy=it,M.mega=K,M.jumps++,A.jump(),K){M.v=48;let ft=.12;for(let Ft=0;Ft<26;Ft++,ft+=.087)Rt.push({s:M.d+48*ft,x:M.x+Math.sin(Ft*.3)*1.1,y:M.y+.7+it*ft-7*ft*ft,on:!0,z:0})}}function Ye(){let it=m(Math.round(M.x/cn)+1,0,2),K=M.q,ft=K.v[it]===K.ans,Ft=K.v.indexOf(K.ans),Nt=M.pows[M.gi];M.res=ft,R.userData.sign.userData.set(K.v,{ok:Ft,no:ft?-1:it}),e("ask").className="ask "+(ft?"ok":"no"),e("qt").innerHTML=zn(K,K.ans),Fn(e("qt")),ft?(M.right++,A.good(),Pt(M.x,1.5,-3,46,[a[it],"#ffffff","#ffc130"],9,.18,7,1),j(d[Nt]+"!","ok"),Nt==="turbo"&&(M.nitro=100,Xt(1.6)),Nt==="shield"&&(M.shield=14),Nt==="magnet"&&(M.magnet=11),Nt==="jump"&&ve(17,!0)):(A.bad(),j("התשובה: "+K.ans,"no")),t.answer(K,ft,K.v[it]),M.gi++;let Et=M.gi;setTimeout(()=>{M.gi===Et&&(e("ask").className="ask")},r?0:1500)}function sn(it,K,ft,Ft){let Nt=it*cn;for(let Et of At)if(Et.on&&Math.abs(Et.x-Nt)<Et.hw+1.1&&Et.s>K-3&&Et.s<K+Ft)return!0;for(let Et of Gt)if(Math.abs(Et.x-Nt)<2&&Et.s>K-9&&Et.s<K+Ft)return!0;for(let Et of q)if(Et.on&&Et!==ft&&Math.abs(Et.x-Nt)<2.3&&Et.s>K-7&&Et.s<K+Ft*1.1)return!0;for(let Et of I)if(Et!==ft&&Math.abs(Et.x-Nt)<2.1&&Et.s>K-5.5&&Et.s<K+12)return!0;return!1}function De(it,K,ft,Ft){if(sn(it.L,it.s,it,ft)){let Et=g([-1,0,1]).filter(ie=>ie!==it.L&&!sn(ie,it.s,it,ft));Et.length?it.L=Et.sort((ie,qt)=>Math.abs(ie-it.L)-Math.abs(qt-it.L))[0]:it.v*=1-K*.8}let Nt=it.x;it.x+=m((it.L*cn-it.x)*3,-Ft,Ft)*K,it.lat=(it.x-Nt)/Math.max(K,.001)}let kn=new fe,ri=new Hn,yo=new jn,_o=new B,Si=new B;function ps(it,K,ft,Ft,Nt,Et,ie,qt,te){it.setMatrixAt(K,kn.compose(_o.set(ft,Ft,Nt),ri.setFromEuler(yo.set(Et,ie,qt)),Si.setScalar(te)))}function ks(it){let K=M.mode==="race",ft=M.mode==="end",Ft=M.mode==="menu",Nt=M.mode==="count",Et=it;M.t+=it,go.time.value=M.t;let ie=h[M.gi],qt=K&&ie!==void 0?ie-M.d:1e9;if(qt<340&&!M.q&&(M.q=S(),M.res=null,R.userData.sign.userData.set(M.q.v),e("qt").innerHTML=zn(M.q),Fn(e("qt")),e("opts").innerHTML=M.q.v.map((dt,Yt)=>`<i style="--c:${a[Yt]}">${dt}</i>`).join(""),e("pw").textContent="נכון = "+d[M.pows[M.gi]],e("ask").className="ask on"),M.q&&M.res===null&&qt<105&&!M.air&&(Et*=.45),Nt){let dt=Math.ceil(M.cd);M.cd-=it;let Yt=Math.ceil(M.cd);Yt!==dt&&(e("cd").textContent=Yt>0?Yt:"צא!",e("cd").className="cd",e("cd").offsetWidth,e("cd").className="cd on",A.beep(Yt<=0)),M.cd<=0&&(M.mode="race",setTimeout(()=>e("cd").className="cd",700),M.steered||(e("tip").hidden=!1))}K&&(M.time+=Et);let te=(N.ArrowRight?1:0)-(N.ArrowLeft?1:0);te&&K&&(M.tx=m(M.x+te*3.2,-l,l),Vt()),M.tx=m(M.tx,-l,l);let Lt=M.x,Ut=M.air?9:17;K&&(M.x+=m((M.tx-M.x)*9,-Ut,Ut)*Et),ft&&(M.x+=(0-M.x)*Et*1.2);let Ot=(M.x-Lt)/Math.max(Et,.001),ae=K?M.turbo>0?64:41:ft?26:Ft?24:0;M.shake>.5&&(ae=20),M.air&&M.mega||(M.v+=(ae-M.v)*Math.min(1,Et*(M.turbo>0?3.2:M.v<ae?1.25:1.7)));for(let dt of["turbo","shield","magnet","inv"])M[dt]=Math.max(0,M[dt]-Et);M.shake=Math.max(0,M.shake-it*1.1),K&&(M.nitro=Math.min(100,M.nitro+Et*1.6));let qe=M.d,gn=M.v*Et;M.d+=gn;let Ti=0,wo=null;if(!M.air){for(let dt of Gt)if(M.d>dt.s&&M.d-2<dt.s+f&&Math.abs(M.x-dt.x)<2){let Yt=(M.d-dt.s)/f;Yt<1?(Ti=z(Yt),wo=dt):qe-dt.s<f&&(M.y=u,ve(m(M.v*.225,6,12.5),!1))}}let ol=0;M.air?(M.vy-=(M.mega?14:19)*Et,M.y+=M.vy*Et,ol=m(M.vy*.028,-.2,.3),M.y<=0&&(M.y=0,M.air=!1,M.mega=!1,M.squash=1,A.land(),Pt(M.x,.15,1,22,["#e9dcc8","#c9c2b8"],5,.34,1.4,.6,2))):(M.y=wo?Ti:Math.max(0,M.y-Et*9),ol=wo?.22:(ae-M.v)*.0012),M.pitch+=(ol-M.pitch)*Math.min(1,Et*9),M.squash=Math.max(0,M.squash-Et*3.2);let al=0;for(let dt of Rt){if(!dt.on)continue;let Yt=dt.s-M.d;if(Yt<-9){dt.on=!1;continue}if(!(Yt>150)){if(K&&M.magnet>0&&Yt<30&&Yt>-4){let ee=Math.min(1,Et*7);dt.x+=(M.x-dt.x)*ee,dt.y+=(M.y+.8-dt.y)*ee,dt.s+=(M.d-dt.s)*ee*.55}if(K&&Yt<2.6&&Yt>-2.8&&Math.abs(dt.x-M.x)<1.55&&Math.abs(dt.y-.7-M.y)<1.5){dt.on=!1,M.coins++,M.nitro=Math.min(100,M.nitro+2.2),M.combo=M.t-M.lastCoin<.7?M.combo+1:0,M.lastCoin=M.t,A.coin(),Pt(dt.x,dt.y,-Yt,6,["#ffd24a","#fff3b0"],4,.15,3,.45);continue}al<90&&ps(F.coin,al++,dt.x,dt.y+Math.sin(M.t*3+dt.s*.3)*.07,-Yt,0,M.t*3.4+dt.s*.16,0,Math.min(1,(150-Yt)/16)*.95)}}F.coin.count=al,F.coin.instanceMatrix.needsUpdate=!0;let ll=0,cl=0;for(let dt of At){let Yt=dt.s-M.d;if(Yt<-14||Yt>170)continue;if(dt.fly){if(dt.fly.vy-=16*Et,dt.fx+=dt.fly.vx*Et,dt.fy+=dt.fly.vy*Et,dt.s+=dt.fly.vz*Et,dt.r+=Et*8,dt.fy<-2)continue}else K&&Yt<2.5&&Yt>-2.2&&Math.abs(dt.x-M.x)<dt.hw+.92&&M.y<(dt.k==="b"?1.05:.6)&&(dt.on=!1,Object.assign(dt,{fly:{vx:(dt.x-M.x)*3+(Math.random()-.5)*5,vy:6+Math.random()*4,vz:M.v*.9+8},fx:dt.x,fy:0,r:0}),dt.k==="b"||!(M.turbo>0)?dt.k==="b"?M.turbo>0&&M.shield<=0?(A.hit(),M.shake=.45,M.v*=.8):yt(dt):(A.hit(),M.v=Math.max(20,M.v*.8),M.shake=Math.max(M.shake,.3)):A.pass());let ee=dt.fly?1:0;dt.k==="c"?ll<90&&ps(F.cone,ll++,ee?dt.fx:dt.x,ee?dt.fy:0,-Yt,ee?dt.r:0,0,ee?dt.r*.7:0,1.15):cl<30&&ps(F.bar,cl++,ee?dt.fx:dt.x,ee?dt.fy:0,-Yt,ee?-dt.r:0,0,ee?dt.r*.4:0,1)}F.cone.count=ll,F.bar.count=cl,F.cone.instanceMatrix.needsUpdate=F.bar.instanceMatrix.needsUpdate=!0;let Id=(dt,Yt)=>dt.filter(ee=>ee.s-M.d>-16&&ee.s-M.d<190).slice(0,Yt);[[Gt,F.ramps],[$,F.pads]].forEach(([dt,Yt])=>{let ee=Id(dt,3);Yt.forEach((Ue,$n)=>{Ue.visible=!!ee[$n]&&!Ft,ee[$n]&&(Ue.position.x=ee[$n].x,Ue.position.z=-(ee[$n].s-M.d))})});for(let dt of $)K&&dt.on&&Math.abs(dt.s-M.d)<3.6&&Math.abs(dt.x-M.x)<2&&M.y<.4&&(dt.on=!1,Xt(1.5),j("האצה!","ok"));Ft&&(F.coin.count=F.cone.count=F.bar.count=0);let Yh=K||ft;for(I.forEach(dt=>{if(Yh){let $n=dt.s-M.d,Hr=dt.base+Math.sin(M.t*.5+dt.ph)*2.2+m(-$n*.07,-7,6.5);dt.v+=(Hr-dt.v)*Math.min(1,Et*1.1),dt.s+=dt.v*Et,De(dt,Et,36,7)}let Yt=dt.s-M.d;if(K&&Math.abs(Yt)<4.4&&Math.abs(dt.x-M.x)<2.05&&M.y<1){let $n=Math.sign(M.x-dt.x)||1;if(Math.abs(Yt)<3.4){let Hr=2.05-Math.abs(dt.x-M.x);M.x=m(M.x+$n*Hr*.6,-l,l),M.tx=m(M.tx+$n*Hr*.5,-l,l),dt.x=m(dt.x-$n*Hr*.5,-l,l),M.t-dt.bump>.5&&(dt.bump=M.t,M.shake=Math.max(M.shake,.25),A.hit(),Pt((M.x+dt.x)/2,.7,-Yt/2,14,["#ffd23a","#ffffff"],6,.1,3,.4))}else Yt>0?(M.v=Math.min(M.v,dt.v-1),dt.v+=3):dt.v=Math.min(dt.v,M.v-2)}let ee=Yt>0;K&&dt.seenAhead&&!ee&&Yt<-2&&(dt.seenAhead=!1,M.pass++,M.nitro=Math.min(100,M.nitro+14),j("עקיפה!","ok"),A.pass()),Yt>3&&(dt.seenAhead=!0);let Ue=dt.g;Ue.visible=!Ft&&Yt>-13&&Yt<260,Ue.position.set(dt.x,0,-Yt),Ue.rotation.set(0,-(dt.lat||0)*.03,(dt.lat||0)*-.008),Ue.userData.wheels.forEach($n=>$n.spin.rotation.x-=dt.v*Et/.355)});jt.length&&jt[0].s0-M.d<210&&!Ft;){let dt=q.find(Ue=>!Ue.on&&Ue.k===jt[0].k)||q.find(Ue=>!Ue.on);if(!dt)break;let Yt=jt.shift();Yt.s0<M.d+60&&(Yt.s0=M.d+200);let ee=[Yt.L,0,-1,1].find(Ue=>!sn(Ue,Yt.s0,null,30));ee!==void 0&&Object.assign(dt,{on:!0,s:Yt.s0,L:ee,x:ee*cn,v:19,near:!1})}q.forEach(dt=>{if(!dt.on)return;Yh&&(dt.v+=(19-dt.v)*Et,dt.s+=dt.v*Et,De(dt,Et,32,3.2));let Yt=dt.s-M.d,ee=dt.g.userData;if(Yt<-16){dt.on=!1,dt.g.visible=!1;return}if(K&&Yt<ee.hl+2.2&&Yt>-ee.hl-2&&Math.abs(dt.x-M.x)<ee.hw+.95&&M.y<1.9)if(Yt>ee.hl)yt(dt),M.v=Math.min(M.v,dt.v-1),dt.v+=6;else{let Ue=Math.sign(M.x-dt.x)||1;M.x=m(dt.x+Ue*(ee.hw+.97),-l,l),M.tx=M.x,M.shake=Math.max(M.shake,.25)}else K&&!dt.near&&Yt<0&&Yt>-5&&(dt.near=!0,Math.abs(dt.x-M.x)<ee.hw+2&&M.y<1.9&&(M.nitro=Math.min(100,M.nitro+10),j("כמעט נגעת! +טורבו","ok"),A.pass()));dt.g.visible=Yt<230,dt.g.position.set(dt.x,0,-Yt),dt.g.rotation.y=-(dt.lat||0)*.05});let hl=M.q?-(h[M.res===null?M.gi:M.gi-1]-M.d):1;if(R.visible=!!M.q&&!Ft,R.position.z=hl,M.q){let dt=m(Math.round(M.x/cn)+1,0,2);R.userData.strips.forEach((Yt,ee)=>{Yt.visible=M.res===null,Yt.material.uniforms.k.value+=((ee===dt?1:.32)-Yt.material.uniforms.k.value)*Math.min(1,it*12),Yt.material.uniforms.t.value=M.t}),M.res===null?([...e("opts").children].forEach((Yt,ee)=>Yt.classList.toggle("cur",ee===dt)),hl>=0&&Ye()):hl>16&&(M.q=null)}J.position.z=-(c-M.d),J.visible=!Ft&&c-M.d<330,K&&(M.place=1+I.filter(dt=>dt.s>M.d).length,M.d>=c&&ht()),ft&&(M.endT+=it,Math.random()<it*9&&!o&&Pt((Math.random()-.5)*8,5+Math.random()*2,-4-Math.random()*5,9,["#ff5a36","#7a4dff","#0f86f0","#ffc130","#12a85a","#ffffff"],4,.2,2,1.8,4));let Ld=Math.sin(M.d*.0042)*.0011+Math.sin(M.d*.0019+1)*6e-4;go.bend.value.set(Ld,-34e-5+Math.sin(M.d*.0031)*26e-5),C.forEach((dt,Yt)=>{let ee=Re*Bh,Ue=(M.d-Yt*Re)%ee;Ue<0&&(Ue+=ee),dt.position.z=Ue>Re+14?Ue-ee:Ue}),E.userData.scroll(M.d),ut&&ut(M.t,M.d),M.tilt+=(Ot*.017-M.tilt)*Math.min(1,Et*9),w.position.set(M.x,M.y+Math.sin(M.t*31)*.004*Math.min(1,M.v/30)-M.squash*.06,0),w.scale.set(1+M.squash*.05,1-M.squash*.12,1),w.rotation.set(M.pitch,-m(Ot*.022,-.28,.28),M.shake>0&&!o?Math.sin(M.t*44)*.05*M.shake:-m(M.tilt,-.2,.2)),w.visible=!(M.inv>.2&&K&&Math.floor(M.t*14)%2),w.userData.wheels.forEach(dt=>{dt.spin.rotation.x-=gn/.355,dt.front&&(dt.hub.rotation.y=-m(Ot*.05,-.45,.45))}),y.position.x=M.x,y.material.opacity=m(1-M.y*.28,.15,1),y.scale.setScalar(1+M.y*.08),wo&&(y.material.opacity=0),K&&Math.abs(Ot)>9&&!M.air&&Math.random()<.6&&Pt(M.x-Math.sign(Ot)*.9,.15,1.5,1,["#d9d4cc"],1,.4,.8,.4,0);let fl=Math.min(1,M.turbo*2.5);St.visible=fl>.01,St.userData.m.uniforms.t.value=M.t,St.userData.m.uniforms.k.value=fl*(.85+Math.random()*.3),St.userData.l.intensity=fl*9;let Zh=M.shield>0?M.shield<2.5?.35+.65*Math.abs(Math.sin(M.t*8)):1:0;kt.visible=Zh>0,kt.material.uniforms.k.value=Zh,kt.material.uniforms.t.value=M.t;{let dt=X.m.geometry.attributes,Yt=M.v*Et*.55;X.d.forEach((ee,Ue)=>{if(ee.life<=0){dt.sz.setX(Ue,0);return}ee.life-=Et,ee.vy-=ee.gr*Et,ee.x+=ee.vx*Et,ee.y=Math.max(.05,ee.y+ee.vy*Et),ee.z+=ee.vz*Et+(ft?0:Yt),dt.position.setXYZ(Ue,ee.x,ee.y,ee.z),dt.color.setXYZ(Ue,ee.c.r,ee.c.g,ee.c.b),dt.sz.setX(Ue,ee.sz*Math.min(1,ee.life*4))}),dt.position.needsUpdate=dt.color.needsUpdate=dt.sz.needsUpdate=!0}let ul=Bt.geometry.attributes.position,dl=Math.max(0,(M.v-46)/18);if(Bt.material.opacity=o?0:Math.min(.5,dl*.45),dl>.01&&(Bt.userData.s.forEach((dt,Yt)=>{dt[2]+=gn*1.5,dt[2]>6&&(dt[2]=-70),ul.setXYZ(Yt*2,dt[0],dt[1],dt[2]),ul.setXYZ(Yt*2+1,dt[0],dt[1],dt[2]-5*dl)}),ul.needsUpdate=!0),at){let dt=at.geometry.attributes.position;for(let Yt=0;Yt<dt.count;Yt++){let ee=dt.getY(Yt)-Et*1.6,Ue=dt.getZ(Yt)+gn*.8;ee<0&&(ee+=18),Ue>9&&(Ue-=68),dt.setXYZ(Yt,dt.getX(Yt)+Math.sin(M.t+Yt)*Et*.5,ee,Ue)}dt.needsUpdate=!0}if(Mo(it,K,Nt,ft,Ft),Eo(),D){let dt=(K||Nt||ft)&&!V&&!vt;D.g.gain.setTargetAtTime(dt?.028:0,et.currentTime,.1);let Yt=52+M.v*1.9+M.v%14*2.4;D.o.frequency.setTargetAtTime(Yt,et.currentTime,.05),D.o2.frequency.setTargetAtTime(Yt/2,et.currentTime,.05),D.f.frequency.setTargetAtTime(280+M.v*11,et.currentTime,.05)}}let Os=new B,Gi=new B,Gs=new B,Vi=new B;function Mo(it,K,ft,Ft,Nt){let Et=b.aspect<.8,ie=o?0:M.shake*.14,qt,te=M.x*(Et?.86:.72);Os.set(te+Math.sin(M.t*50)*ie,(Et?3.5:2.85)+M.y*.62+Math.cos(M.t*43)*ie,Et?7.8:7.1),Gi.set(M.x*(Et?.78:.55),(Et?-.6:.55)+M.y*.35,-12),qt=(Et?67:51)+m(M.v-41,0,25)*.42;let Lt=0;if(Nt||Ft){M.orb+=it*.32;let Ut=Et?8.8:6.8,Ot=Ft?Math.min(1,M.endT*.7):1;Gs.set(M.x+Math.sin(M.orb)*Ut,1.8+Math.sin(M.orb*.5)*.35,Math.cos(M.orb)*Ut),Vi.set(M.x,Et?-.7:.1,0),Lt=Ot*Ot*(3-2*Ot)}if(ft){let Ut=m((3.4-M.cd)/2.6,0,1),Ot=Ut*Ut*(3-2*Ut),ae=(1-Ot)*2.4;Gs.set(Math.sin(ae)*7.4,1.3+Ot,-2*(1-Ot)+Math.cos(ae)*7.4),Vi.set(0,.5,-3),Lt=1-Ot}Lt&&(Os.lerp(Gs,Lt),Gi.lerp(Vi,Lt),qt+=((Et?47:40)-qt)*Lt),b.fov+=(qt-b.fov)*Math.min(1,it*5),b.position.copy(Os),b.lookAt(Gi),b.rotation.z+=m(M.tilt,-.2,.2)*.2*(1-Lt),b.updateProjectionMatrix()}let Vs={},Nr=(it,K)=>{Vs[it]!==K&&(Vs[it]=K,e(it).textContent=K)};function Eo(it){it&&(Vs={}),Nr("pl",M.place),Nr("co",M.coins),Nr("spd",Math.round(M.v*4.1)),e("nb").style.setProperty("--p",M.turbo>.2?0:M.nitro),e("nb").classList.toggle("ready",M.nitro>=30&&M.turbo<.3),e("me").style.bottom=m(M.d/c*100,0,100)+"%",I.forEach((K,ft)=>e("r"+ft).style.bottom=m(K.s/c*100,0,100)+"%");for(let[K,ft,Ft]of[["shield","bs",14],["magnet","bm",11]]){let Nt=e(ft);Nt.hidden=M[K]<=0,Nt.style.setProperty("--p",M[K]/Ft*100)}}let bo=[["לאסוף 90 מטבעות",()=>M.coins>=90],["לקפוץ 4 קפיצות",()=>M.jumps>=4],["לעבור 3 שערים נכון",()=>M.right>=3]],H;function ht(){e("again").hidden=!!(t.canAgain&&!t.canAgain()),M.mode="end",M.orb=.2,M.endT=0,M.turbo=M.shield=M.magnet=0,A.win(),e("ask").className="ask",e("wrap").className="wrap race3 end";let it=M.place;e("ep").textContent=["מקום ראשון!","מקום שני!","מקום שלישי!","סיימת במקום רביעי"][it-1],e("es").textContent=`${M.coins} מטבעות · ${M.right} מתוך 4 שערים · ${Math.round(M.time)} שניות`,e("eg").innerHTML=(H=t.end({place:M.place,coins:M.coins,right:M.right,asked:4,stars:bo.filter(K=>K[1]()).length,score:M.coins*10+(4-M.place)*300+M.right*200}),e("rew").innerHTML=H.map(K=>`<b>${K}</b>`).join(""),bo).map(([K,ft])=>`<li class="${ft()?"y":""}">${K}</li>`).join(""),setTimeout(()=>{M.mode==="end"&&(e("endp").hidden=!1)},r?0:1700)}function xt(){Z(),et&&et.resume(),Q(),M.mode="count",M.cd=3.4,M.steered=!1,e("wrap").className="wrap race3 race",e("endp").hidden=!0,e("tip").hidden=!0,me=0}let vt=!1;function ct(it){vt=it,e("pause").hidden=!it,D&&D.g.gain.setTargetAtTime(0,et.currentTime,.05),me=0}function Vt(){M.steered||(M.steered=!0,setTimeout(()=>e("tip").hidden=!0,700))}let Jt=null,oe=0,se=e("gl");se.addEventListener("pointerdown",it=>{Jt=it.pointerId,oe=it.clientX;try{se.setPointerCapture(Jt)}catch{}}),se.addEventListener("pointermove",it=>{if(it.pointerId!==Jt||M.mode!=="race")return;let K=it.clientX-oe;oe=it.clientX,M.tx=m(M.tx+K*9.8/(Math.min(innerWidth,620)*.5),-l,l),Math.abs(K)>1&&Vt()});for(let it of["pointerup","pointercancel"])se.addEventListener(it,K=>{K.pointerId===Jt&&(Jt=null)});s("keydown",it=>{N[it.key]=1,it.key===" "&&M.mode==="race"&&(it.preventDefault(),Zt()),it.key==="Escape"&&M.mode==="race"&&ct(!vt)}),s("keyup",it=>{N[it.key]=0}),s("blur",()=>{for(let it in N)N[it]=0}),e("nb").addEventListener("pointerdown",it=>{it.preventDefault(),Zt()}),e("again").onclick=()=>{if(t.onAgain&&!t.onAgain())return t.exit();xt()},e("home").onclick=()=>t.exit(),e("pb").onclick=()=>ct(!0),e("res").onclick=()=>ct(!1),e("quit").onclick=()=>{t.exit()};let ge=()=>e("mu").textContent=V?"צליל: כבוי":"צליל: פועל";ge(),e("mu").onclick=()=>{V=!V,t.setMute(V),ge()},document.addEventListener("visibilitychange",()=>{document.hidden&&M.mode==="race"&&ct(!0)},{signal:n.signal});let me=0,re=0,Ae=0,Fe=!1;function Ge(it){if(Fe)return;if(requestAnimationFrame(Ge),document.hidden){me=0;return}let K=me?(it-me)/1e3:.016;me=it,vt||ks(Math.min(.05,K)),p.info.reset(),U.render(),++Ae>40&&Tt>.5&&(re=re*.95+K*.05,re>.031&&(Tt=Math.max(.5,Tt-.15),Tt<.8&&(wt.enabled=$t),W(),Ae=0,re=0))}return(async()=>{try{await Promise.race([Promise.all([document.fonts.load("900 80px Rubik","37×"),document.fonts.load("900 80px Rubik","סיום")]),new Promise(it=>setTimeout(it,2500))])}catch{}Fe||(_t(G),e("load").hidden=!0,xt(),r?Object.assign(window,{__st:M,__start:xt,__nitro:Zt,__step:(it,K=1/30)=>{for(let ft=0;ft<it;ft++)ks(K)},__draw:()=>(p.info.reset(),U.render(),p.info.render.calls+"/"+p.info.render.triangles),__w:()=>({coins:Rt,obs:At,ramps:Gt,rivals:I,traffic:q}),__bot:(it,K)=>{let ft=0,Ft=0;for(;M.mode!=="end"&&!(K&&K())&&ft++<9e3;){if(Ft-=1/30,it&&Ft<=0)if(Ft=it===2?.1:.35,M.q&&M.res===null&&h[M.gi]-M.d<150)M.tx=((it===2||Math.random()<.5?M.q.v.indexOf(M.q.ans):0)-1)*cn;else{let Nt=-1e9,Et=M.x;for(let ie=-4.8;ie<=4.8;ie+=.6){let qt=-Math.abs(ie-M.x)*.25;for(let te of At)te.on&&te.s>M.d&&te.s<M.d+45&&Math.abs(te.x-ie)<te.hw+1.1&&(qt-=9);for(let te of q)te.on&&te.s>M.d-6&&te.s<M.d+48&&Math.abs(te.x-ie)<2.5&&(qt-=9);for(let te of Rt)te.on&&te.s>M.d+4&&te.s<M.d+34&&Math.abs(te.x-ie)<1.3&&(qt+=.7);for(let te of Gt)te.s>M.d+3&&te.s<M.d+45&&Math.abs(te.x-ie)<1&&(qt+=14);qt>Nt&&(Nt=qt,Et=ie)}M.tx=Et,M.nitro>(it===2?60:98)&&Zt()}ks(1/30)}return{place:M.place,time:+M.time.toFixed(1),coins:M.coins,jumps:M.jumps,right:M.right,hits:M.hits,pass:M.pass}},__ready:1}):requestAnimationFrame(Ge))})(),{destroy(){Fe=!0,n.abort();try{et&&et.close()}catch{}Mt(_),U.dispose(),x.dispose(),p.dispose(),p.forceContextLoss()}}}var en=i=>new Wt(i),We=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new tn(n);return s.colorSpace=ke,s.anisotropy=8,s};function ls({shirt:i="#ffb400",shorts:t="#1b2236",skin:e="#e0a87a",hair:n="#2c1a10",num:s="1",gloves:r=null,socks:o="#ffffff",stripe:a=null}={}){let l=new ne,c=new ne;c.position.y=.92,l.add(c);let h={hips:c},f=en({color:e,roughness:.6}),u=en({color:i,roughness:.75}),d=en({color:t,roughness:.8}),m=en({color:o,roughness:.8}),v=en({color:"#15171d",roughness:.35}),g=en({color:r||e,roughness:.5}),p=(P,w,y,I=0,q=0,R=0)=>{let J=new mt(w,y);return J.position.set(I,q,R),J.castShadow=!0,P.add(J),J};p(c,new Oe(.36,.24,.24,3,.08),d,0,.02,0);let b=new ne;b.position.y=.1,c.add(b),h.torso=b;let x=new be(.225,.175,.52,20,4);if(x.scale(1,1,.64),p(b,x,u,0,.28,0),p(b,new le(.225,20,12,0,7,0,1.6).scale(1,.45,.64),u,0,.54,0),a){let P=new be(.222,.215,.09,20).scale(1.01,1,.655);p(b,P,en({color:a,roughness:.7}),0,.4,0)}let _=We(128,128,P=>{P.fillStyle="#fff",P.font="900 104px Rubik,Arial",P.textAlign="center",P.textBaseline="middle",P.fillText(s,64,70)});for(let P of[1,-1]){let w=p(b,new ce(.26,.26),new Wt({map:_,transparent:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2}),0,.3,P*.143);P<0&&(w.rotation.y=Math.PI),w.castShadow=!1}p(b,new be(.06,.07,.12,12),f,0,.66,0);let T=new ne;T.position.y=.82,b.add(T),h.head=T,p(T,new le(.15,24,18).scale(.92,1.08,.98),f),p(T,new le(.16,24,14,0,7,0,1.45).scale(.96,1.04,1.02),en({color:n,roughness:.9}),0,.025,-.018).rotation.x=-.25;for(let P of[-1,1])p(T,new le(.03,10,8).scale(1,1.2,.5),en({color:"#fff",roughness:.3}),P*.055,.015,.135),p(T,new le(.017,8,8),en({color:"#15171d",roughness:.2}),P*.055,.013,.149),p(T,new le(.03,8,8),f,P*.14,0,0);p(T,new le(.022,8,8),f,0,-.03,.15);let C=p(T,new ze(.035,.008,6,12,Math.PI),en({color:"#7a2a24"}),0,-.055,.138);C.rotation.z=Math.PI;let E=(P,w,y,I,q,R,J,ut,U,wt)=>{let at=new ne;at.position.set(w,y,0),P.add(at),p(at,new bi(I,q-I,6,12),ut,0,-q/2,0);let St=new ne;return St.position.y=-q,at.add(St),p(St,new bi(R,J-R,6,12),U,0,-J/2,0),h[wt]=at,h[wt+"2"]=St,St};for(let P of[-1,1]){let w=P<0?"L":"R",y=E(b,P*.265,.52,.066,.28,.052,.26,u,f,"arm"+w);r?p(y,new Oe(.17,.2,.09,3,.04),g,0,-.32,0):p(y,new le(.058,12,10),f,0,-.3,0);let I=E(c,P*.105,-.04,.09,.42,.066,.42,d,m,"leg"+w);p(I,new Oe(.11,.09,.27,3,.035),v,0,-.43,.055),p(I,new le(.072,12,10),f,0,0,.008)}return l.userData={J:h,pose(P){for(let w in P){let[y,I]=w.split(".");h[y].rotation[I||"x"]=P[w]}},shirt(P){u.color.set(P)}},l}var Ka=()=>We(1024,512,(i,t,e)=>{i.fillStyle="#f7f8fa",i.fillRect(0,0,t,e);let n=(1+Math.sqrt(5))/2,s=[];for(let a of[-1,1])for(let l of[-1,1])s.push([0,a,l*n],[a,l*n,0],[l*n,0,a]);let r=i.getImageData(0,0,t,e),o=s.map(a=>{let l=Math.hypot(...a);return a.map(c=>c/l)});for(let a=0;a<e;a++)for(let l=0;l<t;l++){let c=l/t*Math.PI*2,h=a/e*Math.PI,f=[-Math.cos(c)*Math.sin(h),Math.cos(h),Math.sin(c)*Math.sin(h)],u=o.map(v=>v[0]*f[0]+v[1]*f[1]+v[2]*f[2]).sort((v,g)=>g-v),d=(a*t+l)*4,m=null;if(u[0]>.935?m=[22,26,40]:u[0]>.915?m=[235,75,40]:u[0]-u[1]<.018&&u[0]<.915&&(m=[165,172,184]),m)for(let v=0;v<3;v++)r.data[d+v]=m[v]}i.putImageData(r,0,0)});function fv(){return We(512,384,(i,t,e)=>{i.fillStyle="rgba(240,248,255,.93)",i.fillRect(0,0,t,e),i.strokeStyle="#e8361c",i.lineWidth=20,i.strokeRect(10,10,t-20,e-20),i.lineWidth=14,i.strokeRect(t/2-88,158,176,140),i.fillStyle="rgba(20,40,90,.10)",i.font="900 120px Rubik,Arial",i.textAlign="center",i.fillText("+ × ÷",t/2,128)})}function ja(){return We(512,256,(i,t,e)=>{i.fillStyle="#e8712a",i.fillRect(0,0,t,e);for(let n=0;n<9e3;n++)i.fillStyle=Math.random()<.5?"rgba(90,30,0,.22)":"rgba(255,190,130,.2)",i.fillRect(Math.random()*t,Math.random()*e,1.6,1.6);i.strokeStyle="#2a140a",i.lineWidth=7,i.beginPath(),i.moveTo(0,e/2),i.lineTo(t,e/2);for(let n of[0,.5,1])i.moveTo(n*t,0),i.lineTo(n*t,e);for(let n of[.25,.75]){for(let s=0;s<=40;s++){let r=s/40,o=(n+.13*Math.sin(r*Math.PI)*(n<.5?-1:1))*t;s?i.lineTo(o,r*e):i.moveTo(o,0)}for(let s=0;s<=40;s++){let r=s/40,o=(n-.13*Math.sin(r*Math.PI)*(n<.5?-1:1))*t;s?i.lineTo(o,r*e):i.moveTo(o,0)}}i.stroke()})}function Qa(i=.3){let t=new ne,e=en({color:"#ff4a1c",roughness:.3,metalness:.5,emissive:"#ff3a10",emissiveIntensity:.25}),n=new mt(new ze(i,.022,12,48).rotateX(Math.PI/2),e);n.castShadow=!0;let s=new ne,r=[],o=12,a=5;for(let g=0;g<a;g++)for(let p=0;p<o;p++){let b=(x,_)=>{let T=_/a,C=i*(1-.42*Math.sqrt(T)),E=(x+_*.5)/o*Math.PI*2;return[Math.cos(E)*C,-T*.46,Math.sin(E)*C]};r.push(...b(p,g),...b(p,g+1),...b(p,g),...b(p-1,g+1))}new Se().setAttribute("position",new de(r,3));let c=[];for(let g=0;g<r.length;g+=6){let p=new B(...r.slice(g,g+3)),b=new B(...r.slice(g+3,g+6)),x=new be(.006,.006,p.distanceTo(b),5);x.applyQuaternion(new Hn().setFromUnitVectors(new B(0,1,0),b.clone().sub(p).normalize())),x.translate(...p.clone().add(b).multiplyScalar(.5).toArray()),c.push(xe(x,"#ffffff"))}let h=he(c,new Wt({vertexColors:!0,roughness:.8}));s.add(h);let f=-(i+.16),u=new mt(new Oe(.16,.05,.18,2,.02),e);u.position.z=-(i+.06);let d=new mt(new Oe(1.8,1.2,.05,2,.02),[0,1,2,3,4,5].map(()=>en({color:"#dfe8f2",roughness:.3,metalness:.2})));d.position.set(0,.42,f-.03),d.castShadow=!0;let m=new mt(new ce(1.78,1.18),en({map:fv(),roughness:.15,metalness:.1}));m.position.set(0,.42,f+.003);let v=new mt(new Oe(.12,.12,1.1,2,.03),en({color:"#222a3e",metalness:.5,roughness:.4}));return v.position.set(0,.3,f-.6),t.add(n,s,u,d,m,v),t.userData={rim:n,net:s,r:i,bz:f,red:e},t}function uv(i="#e8261c"){let t=new ne,e=new Ve({color:"#eef2f7",metalness:.4,roughness:.3,clearcoat:1,clearcoatRoughness:.08}),n=new Ve({color:i,metalness:.35,roughness:.3,clearcoat:1}),s=en({color:"#1b2030",metalness:.7,roughness:.35}),r=new Ve({color:"#0b1a30",roughness:.04,metalness:.2,clearcoat:1,envMapIntensity:1.8}),o=en({color:"#fff",emissive:"#5fd8ff",emissiveIntensity:1.7}),a=(c,h,f=0,u=0,d=0)=>{let m=new mt(c,h);return m.position.set(f,u,d),m.castShadow=!0,t.add(m),m},l=(c,h=28)=>new Wn(c.map(f=>new It(f[0],f[1])),h).rotateX(-Math.PI/2);a(l([[0,2.3],[.09,2.15],[.2,1.75],[.34,1.1],[.43,.3],[.45,-.5],[.4,-1.2],[.3,-1.5],[0,-1.5]]).scale(1,.82,1),e),a(l([[.345,1.13],[.375,.92],[.372,.8]]).scale(1.02,.84,1),n),a(new le(.3,24,16).scale(.92,.8,2.1),r,0,.24,-.35);for(let c of[-1,1]){let h=new ln;h.moveTo(0,-.75),h.lineTo(1.9*c,.5),h.lineTo(1.98*c,1.15),h.lineTo(1.55*c,.95),h.lineTo(.2*c,1.15),h.lineTo(0,1.1);let f=new qn(h,{depth:.07,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:2}).rotateX(Math.PI/2),u=a(f,e,c*.3,.02,.1);u.rotation.z=c*-.1;let d=new ln;d.moveTo(1.15*c,.02),d.lineTo(1.5*c,.25),d.lineTo(1.42*c,.93),d.lineTo(1.05*c,1);let m=a(new qn(d,{depth:.15,bevelEnabled:!1}).rotateX(Math.PI/2),n,c*.3,.07,.1);m.rotation.z=c*-.1,a(new be(.045,.06,1.5,12).rotateX(Math.PI/2),s,c*2.22,-.2,.35),a(new be(.03,.03,.1,10).rotateX(Math.PI/2),o,c*2.22,-.2,-.42),a(l([[0,.75],[.2,.6],[.25,.2],[.25,-.5],[.2,-.75]],22),s,c*.62,.05,.75),a(l([[.255,.3],[.262,.2],[.255,.1]],22),n,c*.62,.05,.75),a(new Xe(.19,22),o,c*.62,.05,1.49);let v=new ln;v.moveTo(0,0),v.lineTo(.75,0),v.lineTo(.95,.68),v.lineTo(.6,.68);let g=a(new qn(v,{depth:.05,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:1}).rotateY(-Math.PI/2),n,c*.5,.2,.55);g.rotation.z=c*-.32}return t.userData={glow:o,color(c){n.color.set(c)},engines:[[-.62,.05,1.5,1],[.62,.05,1.5,1]]},t}function tl(i=7.4,t=2.6,e=2){let n=new ne,s=en({color:"#ffffff",roughness:.3,metalness:.1}),r=.065,o=(h,f,u=r)=>{let d=new B(...h),m=new B(...f),v=new mt(new be(u,u,d.distanceTo(m),14),s);v.quaternion.setFromUnitVectors(new B(0,1,0),m.clone().sub(d).normalize()),v.position.copy(d.add(m).multiplyScalar(.5)),v.castShadow=!0,n.add(v)};for(let h of[-1,1])o([h*i/2,0,0],[h*i/2,t,0]),o([h*i/2,t,0],[h*i/2,t,-.8],.03),o([h*i/2,0,0],[h*i/2,0,-e],.03),o([h*i/2,t,-.8],[h*i/2,0,-e],.03);o([-i/2-r,t,0],[i/2+r,t,0]),o([-i/2,0,-e],[i/2,0,-e],.03),o([-i/2,t,-.8],[i/2,t,-.8],.03);let a=We(256,256,h=>{h.strokeStyle="rgba(255,255,255,.95)",h.lineWidth=5;for(let f=0;f<=8;f++)h.beginPath(),h.moveTo(f*32,0),h.lineTo(f*32,256),h.moveTo(0,f*32),h.lineTo(256,f*32),h.stroke()});a.wrapS=a.wrapT=mn;let l=(h,f,u,d,m,v,g)=>{let p=new ce(1,1,u,d),b=p.attributes.position,x=p.attributes.uv;for(let T=0;T<b.count;T++){let C=m(b.getX(T)+.5,b.getY(T)+.5);x.setXY(T,x.getX(T)*h/1.05,x.getY(T)*f/1.05),b.setXYZ(T,...C)}let _=new mt(p,new Wt({map:a,transparent:!0,side:Me,depthWrite:!1,opacity:.85,roughness:1,emissive:"#ffffff",emissiveIntensity:.12,emissiveMap:a}));return _.userData.base=b.array.slice(),n.add(_),_},c=l(i,t,30,12,(h,f)=>[(h-.5)*i,f*t,-e+f*(e-.8)]);l(i,.8,10,2,(h,f)=>[(h-.5)*i,t,-f*.8]);for(let h of[-1,1])l(e,t,6,6,(f,u)=>[h*i/2,u*t,-f*(e-u*(e-.8))]);return n.userData={back:c,kick:null,hit(h,f,u){n.userData.kick={x:h,y:f,k:u,t:0}},step(h){let f=n.userData.kick;if(!f)return;f.t+=h;let u=c.geometry.attributes.position,d=c.userData.base,m=f.k*Math.exp(-f.t*3.2)*Math.cos(f.t*11);for(let v=0;v<u.count;v++){let g=Math.exp(-((d[v*3]-f.x)**2+(d[v*3+1]-f.y)**2)*.55);u.setZ(v,d[v*3+2]-g*m*.8)}u.needsUpdate=!0,f.t>2.5&&(n.userData.kick=null)}},n}var ud=[["falcon","נץ"],["rocket","רקטה"],["manta","מנטה"],["saucer","צלחת"]];function Pr(i,t="#e8261c"){if(!i||i==="falcon")return uv(t);let e=new ne,n=new Ve({color:"#eef2f7",metalness:.4,roughness:.3,clearcoat:1,clearcoatRoughness:.08}),s=new Ve({color:t,metalness:.35,roughness:.3,clearcoat:1}),r=en({color:"#1b2030",metalness:.7,roughness:.35}),o=new Ve({color:"#0b1a30",roughness:.04,metalness:.2,clearcoat:1,envMapIntensity:1.8}),a=en({color:"#fff",emissive:"#5fd8ff",emissiveIntensity:1.7}),l=(u,d,m=0,v=0,g=0)=>{let p=new mt(u,d);return p.position.set(m,v,g),p.castShadow=!0,e.add(p),p},c=(u,d=32)=>new Wn(u.map(m=>new It(m[0],m[1])),d).rotateX(-Math.PI/2),h=(u,d,m=.03)=>{let v=new ln;return u.forEach(([g,p],b)=>b?v.lineTo(g,p):v.moveTo(g,p)),new qn(v,{depth:d,bevelEnabled:!0,bevelSize:m,bevelThickness:m,bevelSegments:2})},f;if(i==="rocket"){l(c([[0,2.5],[.14,2.35],[.34,1.9],[.5,1.35],[.6,.7],[.64,0],[.58,-.7],[.42,-1.25],[0,-1.25]]),n),l(c([[0,2.52],[.15,2.36],[.35,1.9],[.45,1.56],[.44,1.5]]),s),l(c([[.645,.3],[.665,.22],[.665,-.06],[.645,-.12]]),s),l(c([[.41,-1.2],[.5,-1.5],[.44,-1.55],[.3,-1.3]]),r),l(new Xe(.42,26),a,0,0,1.5);let u=l(new le(.3,24,18).scale(1,.55,1.15),o,0,.47,-.75);u.rotation.x=.16;let d=l(new ze(.31,.05,10,30).scale(1,1.15,1).rotateX(-Math.PI/2),r,0,.5,-.75);d.rotation.x=.16;for(let m=0;m<3;m++){let v=new ne,g=new mt(h([[0,-.2],[.62,.55],[.78,1.25],[.52,1.1],[0,.95]],.07).rotateX(Math.PI/2),s);g.castShadow=!0,g.position.set(.5,.04,.35),v.add(g),v.rotation.z=m*2.094+Math.PI/2,e.add(v)}for(let m of[-1,1]){l(new be(.14,.17,1.3,16).rotateX(Math.PI/2),n,m*.92,-.12,.1),l(new vn(.14,.4,16).rotateX(-Math.PI/2),s,m*.92,-.12,-.75),l(new be(.03,.03,.5,8).rotateX(Math.PI/2),r,m*.92,-.12,-1.1);let v=l(new Pe(.4,.06,.5),r,m*.72,-.1,.15);v.rotation.z=m*.1}f=[[0,0,1.5,1.7]]}else if(i==="manta"){let u=l(h([[0,-1.9],[.35,-1.2],[1.1,-.35],[2.3,.5],[2.45,.95],[1.5,.8],[.8,1.05],[.35,.9],[0,1.05],[-.35,.9],[-.8,1.05],[-1.5,.8],[-2.45,.95],[-2.3,.5],[-1.1,-.35],[-.35,-1.2]],.12,.06).rotateX(Math.PI/2),s,0,.02,.2);l(c([[0,1.5],[.2,1.2],[.4,.5],[.46,-.2],[.34,-.9],[0,-1]]).scale(1,.6,1),n,0,.06,-.15),l(new le(.27,24,16).scale(.95,.75,2),o,0,.22,-.5);for(let d of[-1,1]){let m=l(h([[d*.7,.1],[d*1.75,.62],[d*1.55,.78],[d*.75,.68]],.03,.01).rotateX(Math.PI/2),n,0,.125,.2);l(new be(.19,.24,.9,18).rotateX(Math.PI/2),r,d*.62,.06,.85),l(new Xe(.18,20),a,d*.62,.06,1.31);let v=l(h([[0,0],[.5,.1],[.72,.6],[.45,.55]],.04,.012).rotateY(-Math.PI/2),n,d*1.35,.1,.5);v.rotation.z=-d*.5,l(new be(.035,.05,.9,10).rotateX(Math.PI/2),r,d*2.2,-.05,.4),l(new le(.05,10,8),a,d*2.44,.02,1.1)}f=[[-.62,.06,1.3,1],[.62,.06,1.3,1]]}else{l(new Wn([[0,.34],[.7,.32],[1.15,.2],[1.75,.04],[1.86,-.03],[1.75,-.1],[1.1,-.26],[.6,-.38],[0,-.4]].map(d=>new It(...d)),56),n),l(new ze(1.42,.085,12,60).rotateX(Math.PI/2),s,0,.13,0),l(new le(.68,32,20,0,7,0,1.57).scale(1,.95,1),new Ve({color:"#7fe0ff",roughness:.05,transparent:!0,opacity:.42,clearcoat:1,envMapIntensity:2}),0,.3,0);let u=new Wt({color:"#7ddc4a",roughness:.5});l(new le(.24,20,16).scale(1,1.12,.95),u,0,.62,0),l(new le(.2,16,12).scale(1,.9,.8),u,0,.36,0);for(let d of[-1,1])l(new le(.05,10,8),en({color:"#111",roughness:.1}),d*.1,.66,-.2),l(new be(.012,.012,.2,6),u,d*.1,.92,0),l(new le(.035,8,8),u,d*.1,1.03,0);for(let d=0;d<12;d++){let m=d/12*6.283;l(new le(.075,12,10),d%2?a:en({color:"#fff",emissive:t,emissiveIntensity:1.2}),Math.cos(m)*1.7,-.06,Math.sin(m)*1.7)}for(let d of[-1,1])l(new be(.05,.07,.8,12).rotateX(Math.PI/2),r,d*1.55,-.18,-.75),l(new be(.16,.22,.5,18).rotateX(Math.PI/2),r,d*.5,-.12,1.6),l(new Xe(.16,18),a,d*.5,-.12,1.86);f=[[-.5,-.12,1.85,.9],[.5,-.12,1.85,.9]]}return e.userData={glow:a,color(u){s.color.set(u)},engines:f},e}var el=["hips","torso","chest","head","armL","armL2","armR","armR2","legL","legL2","footL","legR","legR2","footR"],dv={torso:"hips",chest:"torso",head:"chest",armL:"chest",armR:"chest",armL2:"armL",armR2:"armR",legL:"hips",legR:"hips",legL2:"legL",legR2:"legR",footL:"legL2",footR:"legR2"},nl=[["noam","נועם"],["yael","יעל"],["avi","אבי"],["tamar","תמר"],["daniel","דניאל"],["lia","ליה"],["omer","עומר"],["maya","מאיה"]],Oh,md="players.js",gd=i=>{md=i},pv=i=>window.PLAYERS?Promise.resolve(!0):Oh||(Oh=new Promise(t=>{let e=document.createElement("script");e.src=i||md,e.onload=()=>t(!0),e.onerror=()=>{Oh=null,t(!1)},document.head.append(e)})),vo={},dd={},mv=i=>vo[i]||(vo[i]=new Promise(t=>{let e=new Image;e.onload=()=>t(e),e.onerror=()=>t(null),e.src="data:image/webp;base64,"+window.PLAYERS.t[i]})),cs=async i=>await pv()?(await Promise.all(i.flatMap(t=>{let e=window.PLAYERS.c[t];return[e.skin,"h_"+e.hair,"e_"+e.eye,"b_"+e.brow,"s_"+e.shoes].map(async n=>{let s=await mv(n);vo["$"+n]=s})})),!0):!1,gv=i=>{let t=window.PLAYERS&&window.PLAYERS.c[i];return t&&[t.skin,"h_"+t.hair,"e_"+t.eye,"b_"+t.brow,"s_"+t.shoes].every(e=>vo["$"+e])},xo=i=>{let t=new En(vo["$"+i]);return t.colorSpace=ke,t.flipY=!1,t.anisotropy=4,t.needsUpdate=!0,t},xd=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new tn(n);return s.colorSpace=ke,s.flipY=!1,s.anisotropy=8,s},Fs,xv=()=>{if(Fs)return Fs.clone();let i=256,t=new Float32Array(i*i),e=(c,h,f,u,d,m)=>{let v=Math.cos(f),g=Math.sin(f);for(let p=-60;p<=60;p++)for(let b=-60;b<=60;b++){let x=b*v+p*g,_=-b*g+p*v+Math.sin(x*.08)*3,T=Math.exp(-(x*x)/(u*u)-_*_/(d*d));T>.01&&(t[(h+p+i)%i*i+(c+b+i)%i]+=T*m)}},n=5,s=()=>(n=n*16807%2147483647)/2147483647;for(let c=0;c<90;c++)e(s()*i|0,s()*i|0,1.1+s()*1.1,14+s()*24,2.5+s()*4,(s()-.4)*1.2);let r=document.createElement("canvas");r.width=r.height=i;let o=r.getContext("2d"),a=o.createImageData(i,i),l=(c,h)=>t[(h+i)%i*i+(c+i)%i];for(let c=0;c<i;c++)for(let h=0;h<i;h++){let f=(l(h-1,c)-l(h+1,c))*1.6,u=(l(h,c-1)-l(h,c+1))*1.6,d=0,m=Math.hypot(f+d,u,1),v=(c*i+h)*4;a.data[v]=((f+d)/m*.5+.5)*255,a.data[v+1]=(u/m*.5+.5)*255,a.data[v+2]=(1/m*.5+.5)*255,a.data[v+3]=255}return o.putImageData(a,0,0),Fs=new tn(r),Fs.wrapS=Fs.wrapT=mn,Fs.repeat.set(3,1.6),Fs.clone()},pd=(i,t)=>"#"+new Dt(i).multiplyScalar(t).getHexString(),vv=i=>xd(1024,512,(t,e,n)=>{let s=i.shirt,r=i.stripe||"#ffffff";if(t.fillStyle=s,t.fillRect(0,0,e,n),i.pattern==="stripes"){t.fillStyle=r;for(let l=0;l<16;l+=2)t.fillRect(256*0+l*32+0,0,0,n);for(let l of[256,768])for(let c=-2;c<=2;c++)c%2&&t.fillRect(l+c*34-17,0,34,n)}else if(i.pattern==="sash"){t.fillStyle=r;for(let[l,c]of[[256,1],[768,-1]])t.save(),t.translate(l,n*.55),t.rotate(-.75*c),t.fillRect(-300,-26,600,52),t.restore()}else{let l=t.createLinearGradient(0,0,0,n);l.addColorStop(0,"rgba(255,255,255,.10)"),l.addColorStop(1,"rgba(0,0,0,.16)"),t.fillStyle=l,t.fillRect(0,0,e,n),t.fillStyle="rgba(255,255,255,.07)";for(let c=0;c<24;c++)t.save(),t.translate(0,c*44-200),t.rotate(.35),t.fillRect(0,0,1300,14),t.restore()}t.fillStyle=r;for(let l of[256,768])t.fillRect(l-250,n-12,500,0);t.textAlign="center",t.textBaseline="middle";let o=i.ink||"#ffffff",a=String(i.num??10);t.lineJoin="round";for(let[l,c,h]of[[256,.4,104],[768,.4,200]])t.save(),t.translate(l,n*c),t.scale(.45,1),t.font=`900 ${h}px Rubik,Arial`,t.lineWidth=h*.14,t.strokeStyle=pd(s,.3),t.strokeText(a,0,0),t.fillStyle=o,t.fillText(a,0,0),t.restore();t.save(),t.translate(294,128),t.scale(.45,1),t.fillStyle=o,t.beginPath(),t.moveTo(-22,-24),t.lineTo(22,-24),t.lineTo(22,6),t.quadraticCurveTo(20,20,0,30),t.quadraticCurveTo(-20,20,-22,6),t.fill(),t.fillStyle=pd(s,.5),t.font="900 34px Rubik,Arial",t.fillText("+",0,0),t.restore()});function hs(i,t={}){if(!gv(i))return null;let e=window.PLAYERS.c[i],n=new ne,s={};t={shirt:"#ff4a2e",shorts:"#ffffff",socks:"#ff4a2e",num:10,...t};let r=Object.fromEntries(el.map((T,C)=>[T,new B(...e.j[C].slice(0,3))])),o=el.map((T,C)=>new fe().compose(r[T],new Hn(...e.j[C].slice(3)),new B(1,1,1)).invert()),a=el.map(T=>{let C=new eo;return C.name=T,s[T]=C,C}),l=e.len;for(let T of el){let C=dv[T];if(!C){s[T].position.copy(r[T]),n.add(s[T]);continue}s[C].add(s[T]);let E={armL2:l.arm1,armR2:l.arm1,legL2:l.leg1,legR2:l.leg1,footL:l.leg2,footR:l.leg2}[T];E?s[T].position.set(0,-E,0):s[T].position.copy(r[T]).sub(r[C])}let c=dd[i]||(dd[i]=Uint8Array.from(atob(e.b),T=>T.charCodeAt(0)).buffer),h=new _a(a,o),f=T=>new Wt(T),u=new Ve({map:xo(e.skin),color:new Dt(e.tint).multiply(new Dt("#f3e2d6")),roughness:.6,sheen:.35,sheenRoughness:.5,sheenColor:new Dt("#ff9a7a"),envMapIntensity:.8}),d=xv();d.needsUpdate=!0;let m={head:u,limb:u,shirt:f({map:vv(t),normalMap:d,normalScale:new It(.7,.7),roughness:.78,side:Me}),shorts:f({color:t.shorts,normalMap:d,normalScale:new It(.6,.6),roughness:.8,side:Me}),socks:f({map:xd(8,128,(T,C,E)=>{T.fillStyle=t.socks,T.fillRect(0,0,C,E),T.fillStyle=t.stripe||"#fff",T.fillRect(0,8,C,7),T.fillRect(0,20,C,7)}),roughness:.9}),shoes:f({map:xo("s_"+e.shoes),roughness:.5}),eyes:f({map:xo("e_"+e.eye),roughness:.12,transparent:!0,depthWrite:!1}),brows:f({map:xo("b_"+e.brow),color:e.hc,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),hair:f({map:xo("h_"+e.hair),color:e.hc,roughness:.55,side:Me,alphaTest:.42}),gloves:f({color:t.gloves||"#ff5a36",roughness:.55})};m.hair.color.multiplyScalar(2.1),t.gloves&&(m.gloves.onBeforeCompile=()=>{});let v=1/16e3;for(let T in e.parts){if(T==="gloves"&&!t.gloves)continue;let[C,E,P,w,y,I,q,R]=e.parts[T],J=new Se;J.setAttribute("position",new we(Float32Array.from(new Int16Array(c,P,C*3),U=>U*v),3)),J.setAttribute("normal",new we(new Int8Array(c,w,C*4),4,!0)),J.setAttribute("uv",new we(new Uint16Array(c,y,C*2),2,!0)),J.setAttribute("skinIndex",new we(new Uint8Array(c,I,C*4),4)),J.setAttribute("skinWeight",new we(new Uint8Array(c,q,C*4),4,!0)),J.setIndex(new we(new Uint16Array(c,R,E),1));let ut=new va(J,m[T]);ut.frustumCulled=!1,ut.castShadow=!["eyes","brows"].includes(T),ut.receiveShadow=!0,ut.renderOrder=T==="eyes"?1:T==="brows"?2:0,n.add(ut),ut.bind(h,new fe)}let g=r.hips.y,p=1.74/(e.h+0)*(t.size||1),b=new ne;n.scale.setScalar(p),b.add(n);let _={position:{get y(){return s.hips.position.y-g+.92},set y(T){s.hips.position.y=g+(T-.92)/p}},rotation:s.hips.rotation};return b.userData={real:!0,J:{...s,hips:_},B:s,height:1.74*(t.size||1),pose(T){for(let C in T){let[E,P="x"]=C.split("."),w=T[C];E==="torso"?(s.torso.rotation[P]=w*.5,s.chest.rotation[P]=w*.5):E==="hips"?s.hips.rotation[P]=w:s[E].rotation[P]=w,(E==="legL2"||E==="legR2")&&P==="x"&&(s[E==="legL2"?"footL":"footR"].rotation.x=-(s[E].rotation.x+s[E.slice(0,4)].rotation.x)*.55)}},look(T,C){s.head.rotation.y=T,s.head.rotation.x=C||0}},b}var Ir=7.4,Lr=2.6,si=.16,yv='<div class="top"><div class="teams glass"><div class="tcol"><div><small>אני</small><span id="sa">0</span><i id="da"></i></div><div><small>יריב</small><span id="sb">0</span><i id="db"></i></div></div></div><div class="co glass" aria-label="מטבעות"><span id="co">0</span></div></div><div class="mlab" id="ml">כוח</div><div class="mtr" id="mt"><i class="z" style="bottom:0;height:42%;background:#3f7be0"></i><i class="z" style="bottom:42%;height:20%;background:#f0b429"></i><i class="z" style="bottom:62%;height:24%;background:#22b562"></i><i class="z" style="bottom:86%;height:14%;background:#e8361c"></i><b class="n" id="mn"></b></div><div class="tip2" id="tip"><span class="glass"></span></div>';function _v(i,t){i.fog=new Ei("#1b2c55",55,190);let e={sky:[[0,"#060d26"],[.3,"#132a5c"],[.44,"#3d4f8f"],[.5,"#a06a8c"],[.51,"#141a33"],[1,"#0a0e1c"]],stars:!0,sun:[.62,.3,13,"rgba(210,225,255,A)",110],sunCore:"#f4f7ff",moon:!0,clouds:["#59679c","#26335f"],nClouds:12};t.sky(as(e),.75),t.R3.toneMappingExposure=1.05;let n=We(1024,1024,(E,P,w)=>{for(let y=0;y<8;y++)E.fillStyle=y%2?"#2f8f3c":"#267a33",E.fillRect(0,y*w/8,P,w/8+1);for(let y=0;y<6e4;y++){let I=80+Math.random()*90;E.fillStyle=`rgba(${I*.45|0},${I|0},${I*.35|0},.35)`,E.fillRect(Math.random()*P,Math.random()*w,1.5,4)}});n.wrapS=n.wrapT=mn,n.repeat.set(5,4);let s=Dn(Fi(zi(256,4,32),6),!1,!0);s.repeat.set(40,40);let r=new mt(new ce(90,70).rotateX(-Math.PI/2),new Wt({map:n,normalMap:s,roughness:.95}));r.position.z=14,r.receiveShadow=!0,i.add(r);let o=new Wt({color:"#f4fff4",roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2}),a=(E,P,w,y)=>{let I=new mt(new ce(E,P).rotateX(-Math.PI/2),o);I.position.set(w,.012,y),I.receiveShadow=!0,i.add(I)};a(70,.14,0,0),a(18,.14,0,5.5),a(.14,5.5,-9,2.75),a(.14,5.5,9,2.75),a(34,.14,0,16.5),a(.14,16.5,-17,8.25),a(.14,16.5,17,8.25);let l=new mt(new Xe(.13,20).rotateX(-Math.PI/2),o);l.position.set(0,.012,11),i.add(l);let c=new mt(new fi(9.08,9.22,60,1,Math.PI*1.295,Math.PI*.41).rotateX(-Math.PI/2),o);c.position.set(0,.012,11),i.add(c);let h=[],f=[],u=(E,P,w,y)=>{let I=(R,J,ut)=>{let U=Math.cos(w),wt=Math.sin(w);return[E+R*U+ut*wt,J,P-R*wt+ut*U]},q=R=>h.push(R.rotateY(w).translate(E,0,P));for(let R=0;R<13;R++){q(zt(y,.55,1.05,R%2?"#39456f":"#2f3a60",0,1.6+R*.55,-R*1.05));for(let J=-y/2+.5;J<y/2-.3;J+=.78)Math.random()<.86&&f.push([...I(J+Qt(-.1,.1),1.9+R*.55,-R*1.05),w])}q(zt(y,1.5,.3,"#1c2548",0,.75,.7)),q(zt(y+2,.3,16,"#d6dfec",0,13.2,-8)),q(zt(y+2,.8,.3,"#2a55d8",0,13,.1));for(let R=-y/2;R<=y/2;R+=9)q(zt(.3,13,.3,"#aeb9cc",R,6.5,-14))};u(0,-7.5,0,46),u(-29,14,Math.PI/2,46),u(29,14,-Math.PI/2,46),u(0,40,Math.PI,46),i.add(he(h,new Wt({vertexColors:!0,roughness:.8}),!1));let d=(()=>{let P=he([xe(new be(.16,.24,.62,7),"#ffffff"),xe(new In(.15,1),"#fff").translate(0,.48,0)],Sn({})).geometry,w=P.attributes.color,y=P.attributes.position;for(let I=0;I<w.count;I++)y.getY(I)>.33&&w.setXYZ(I,-1,0,0);return P})(),m=new Wt({roughness:.9}),v={t:{value:0},k:{value:.12}};m.onBeforeCompile=E=>{Object.assign(E.uniforms,v),E.vertexShader=`uniform float t,k;attribute vec3 tint;attribute vec3 color2;varying vec3 vT;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float h=fract(sin(dot(instanceMatrix[3].xz,vec2(12.98,78.2)))*43758.5);vT=color2.x<0.?mix(vec3(.62,.38,.24),vec3(.95,.74,.56),h):tint;transformed.y+=abs(sin(t*(5.+h*4.)+h*20.))*k*(.5+h);`),E.fragmentShader=`varying vec3 vT;
`+E.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb=vT;")},d.setAttribute("color2",d.attributes.color),d.deleteAttribute("color");let g=new Vn(d,m,f.length),p=new fe,b=new Float32Array(f.length*3),x=["#ff4a2e","#ff4a2e","#ffffff","#ffc130","#2f6fe8","#e8ecf4","#ff7a4a","#38b26a"].map(E=>new Dt(E));f.forEach(([E,P,w,y],I)=>{g.setMatrixAt(I,p.makeRotationY(y).setPosition(E,P+.25,w));let q=Qe(x);b.set([q.r,q.g,q.b],I*3)}),d.setAttribute("tint",new Cs(b,3)),g.frustumCulled=!1,i.add(g);let _=We(2048,96,(E,P,w)=>{let y=E.createLinearGradient(0,0,P,0);["#ff3a2a","#7a2ff0","#0f7ff0","#ff9a00","#ff3a2a"].forEach((I,q)=>y.addColorStop(q/4,I)),E.fillStyle=y,E.fillRect(0,0,P,w),E.fillStyle="#fff",E.font="900 66px Rubik,Arial",E.textBaseline="middle",E.textAlign="center",["אי המספרים","3 × 7 = 21","+ − × ÷","גול!","אי המספרים","6 × 8 = 48","50% = ½"].forEach((I,q)=>E.fillText(I,150+q*292,w/2+4))});_.wrapS=mn,_.repeat.x=2;for(let[E,P,w,y]of[[0,-5.6,0,40],[-22,12,Math.PI/2,34],[22,12,-Math.PI/2,34]]){let I=new mt(new ce(y,.95),new ue({map:_,color:new Dt(1.1,1.1,1.1)}));I.position.set(E,.5,P),I.rotation.y=w,i.add(I)}for(let[E,P]of[[-31,-14],[31,-14],[-31,42],[31,42]]){let w=new ne;w.position.set(E,0,P),w.add(he([ye(.35,.6,25,"#8e9ab0",0,12.5,0,10),zt(6.4,3.4,.5,"#2a3350",0,26,0)],Sn({}),!1));let y=he([].concat(...[0,1,2].map(I=>[0,1,2,3,4].map(q=>xe(new Xe(.46,14),"#ffffff").translate(-2.4+q*1.2,25+I*1,.3)))),new ue({color:new Dt(3.2,3.3,3.6),side:Me}),!1);w.add(y),w.lookAt(0,0,8),i.add(w)}i.add(new bn("#cfe0ff","#2c5a34",1.15)),t.sun("#fff4e2",2.7,[9,19,17],15,60).target.position.set(0,0,5);let C=new wn("#b8ccff",2);return C.position.set(-10,12,-14),i.add(C),{step(E,P,w){v.t.value=P,v.k.value+=((w?.5:.1)-v.k.value)*Math.min(1,E*5),_.offset.x=P*.02%1}}}var vd=i=>{let t=i.crew||(i.crew=Zn(nl.map(e=>e[0]).filter(e=>e!==i.player)));return{k:t[0],r:t[1],w:t.slice(2,5)}},yd=(i,t)=>wi(i,t,yv,e=>{let{scene:n,cam:s,$:r,S:o}=e,a=_v(n,e);e.compose(.32,.5,.92),e.sparks();let l=tl(Ir,Lr);n.add(l);let c=new Wt({map:Ka(),roughness:.35,envMapIntensity:.8}),h=new mt(new le(si,32,24),c);h.castShadow=!0,n.add(h);let f=new mt(new Xe(.24,24).rotateX(-Math.PI/2),new ue({color:"#04140a",transparent:!0,opacity:.5,depthWrite:!1}));n.add(f);let u=vd(t),d=(V,Z,lt)=>hs(V,Z)||ls(lt),m=d(u.k,{shirt:"#ffc130",shorts:"#23283a",socks:"#ffc130",num:1,gloves:"#ff5a36",ink:"#23283a",size:1.12},{shirt:"#ffc130",shorts:"#23283a",num:"1",gloves:"#ff5a36",socks:"#ffc130"}),v=d(u.r,{shirt:"#2f6fe8",shorts:"#ffffff",socks:"#2f6fe8",num:9,size:1.08},{shirt:"#2f6fe8",shorts:"#ffffff",num:"9",stripe:"#ffffff",socks:"#2f6fe8"}),g=d(t.player,{shirt:"#ff4a2e",shorts:"#ffffff",socks:"#ff4a2e",num:10,size:1.08},{shirt:"#ff4a2e",shorts:"#ffffff",num:"10",stripe:"#ffffff",socks:"#ff4a2e"});m.userData.real||(m.scale.setScalar(1.12),v.scale.setScalar(1.08),g.scale.setScalar(1.08));let p=u.w.map((V,Z)=>d(V,{shirt:"#2f6fe8",shorts:"#ffffff",socks:"#2f6fe8",num:4+Z,size:1.04},{shirt:"#2f6fe8",shorts:"#ffffff",num:String(4+Z)}));p.forEach(V=>{V.visible=!1,n.add(V)}),n.add(m,v,g);let b=V=>{let Z=new ne,lt=new Wt({color:"#ff5a36",roughness:.45}),ot=new Wt({color:"#ffffff",roughness:.5}),A=(S,nt,k,rt,tt,Ct=0)=>{let bt=new mt(S,nt);bt.position.set(k,rt,tt),bt.rotation.z=Ct,bt.castShadow=!0,Z.add(bt)};A(new le(.2,20,14).scale(1,1.05,.5),lt,0,0,0);for(let S=0;S<4;S++)A(new bi(.052,.15,5,10),S%2?ot:lt,-.135+S*.09,.25-Math.abs(S-1.5)*.025,0,(1.5-S)*.09);return A(new bi(.055,.1,5,10),lt,-V*.22,.06,0,V*.8),A(new be(.13,.14,.16,18),ot,0,-.24,0),Z},x=new ne;{let V=b(-1),Z=b(1);V.position.x=-.27,Z.position.x=.27,V.rotation.z=.12,Z.rotation.z=-.12,x.add(V,Z)}n.add(x);let _=new ue({color:new Dt(2.4,1.7,.4),transparent:!0}),T=[0,1].map(()=>{let V=new mt(new ze(.46,.05,10,40),_);return V.position.z=.05,n.add(V),V}),C=new mt(new ze(.5,.035,8,40),new ue({color:new Dt(2.2,.5,.1),transparent:!0,depthTest:!1}));n.add(C);let E=new ne,P=new ue({color:new Dt(.4,2.6,1),transparent:!0,opacity:.95,depthTest:!1});{E.add(new mt(new ze(.34,.035,8,36),P),new mt(new Xe(.07,16),P));for(let V=0;V<4;V++){let Z=new mt(new ce(.05,.2),P);Z.position.set(Math.sin(V*1.571)*.42,Math.cos(V*1.571)*.42,0),Z.rotation.z=-V*1.571,E.add(Z)}}E.visible=!1,n.add(E);let w=[...Array(16)].map((V,Z)=>{let lt=new mt(new le(.05,10,8),new ue({color:new Dt(1.5,1.6,1.8),transparent:!0,opacity:.9-Z*.03,depthTest:!1}));return lt.visible=!1,n.add(lt),lt}),y=new mt(new Se,new ue({color:"#ffffff",transparent:!0,opacity:.4,blending:xn,depthWrite:!1,side:Me})),I=22;y.geometry.setAttribute("position",new we(new Float32Array(I*6),3)),y.geometry.setIndex([].concat(...[...Array(I-1)].map((V,Z)=>[Z*2,Z*2+1,Z*2+2,Z*2+1,Z*2+3,Z*2+2]))),y.frustumCulled=!1,n.add(y);let q=[],R={phase:"",round:0,a:[],b:[],coins:0,right:0,asked:0,pow:null,joy:0,bull:0,k:0},J=new Nn(new B(0,0,1),0),ut=new B,U={p:new B,l:new B,f:50},wt={p:new B(0,6,24),l:new B(0,1,0)},at=(V,Z,lt,ot=0)=>{V.position.set(Z,0,lt),V.rotation.set(0,ot,0),V.userData.pose({hips:0,"hips.z":0,torso:.08,"torso.y":0,head:0,armL:0,armR:0,"armL.z":-.14,"armR.z":.14,armL2:-.25,armR2:-.25,legL:0,legR:0,"legL.z":-.05,"legR.z":.05,legL2:.05,legR2:.05}),V.userData.J.hips.position.y=.92},St=(V,Z)=>{r(V).innerHTML=[0,1,2,3,4].map(lt=>`<u class="${Z[lt]===1?"g":Z[lt]===0?"m":""}"></u>`).join("")},Bt=()=>{e.set("sa",R.a.filter(Boolean).length),e.set("sb",R.b.filter(Boolean).length),e.set("co",R.coins),St("da",R.a),St("db",R.b)},kt=V=>{r("tip").hidden=!V,r("tip").firstElementChild.textContent=V||""},$t=Zn(["fire","slow","fire","double"]),Tt={fire:"כדור אש",slow:"שוער מנומנם",double:"גול כפול",big:"כפפות ענק",time:"הילוך איטי"},G=5.2,st=()=>R.round===2||R.round===4,Rt=(V,Z,lt=ut)=>lt.set(V.x*Z+V.curve*4*Z*(1-Z)*.5,si+(V.y-si)*Z+(1.5+V.y*.25)*4*Z*(1-Z)*.42,11*(1-Z)+(V.from==="rival"?.35*Z:0));function At(){R.phase="wait",R.cel=0,R.wx=Qe([-1,1])*Qt(.5,1.1),p.forEach((lt,ot)=>{lt.visible=st(),at(lt,R.wx+(ot-1)*.52,G,0),lt.userData.pose({"armL.z":-.05,"armR.z":.05,armL:-.45,armR:-.45,armL2:-.9,armR2:-.9})}),at(m,0,.35),at(g,-1.5,13.6,Math.PI*.93),m.visible=g.visible=!0,v.visible=x.visible=C.visible=!1,h.position.set(0,si,11),h.rotation.set(0,0,0),q=[];let V=Zn([[-3.05,.62],[3.05,.62],[-3,2.05],[3,2.05],[0,2.15]]);T.forEach((lt,ot)=>{lt.visible=!0,lt.position.x=V[ot][0],lt.position.y=V[ot][1]}),R.pow=null;let Z=()=>{R.phase="aim",kt(R.round===0?"גוררים אל השער, ומשחררים כשהמד בירוק":R.round===2?"חומה! מסובבים את הכדור סביבה או מעליה":"")};R.round%2===0?e.later(()=>{let lt=$t[R.round/2];R.asked++,e.quiz(Tt[lt],ot=>{ot&&(R.pow=lt,R.right++,e.say(Tt[lt]+"!","ok")),Z()})},R.round?500:250):e.later(Z,350)}function Gt(){R.phase="swait",R.cel=0,p.forEach(Z=>Z.visible=!1),at(v,0,14.6,Math.PI),at(m,0,0),m.visible=g.visible=!1,v.visible=x.visible=!0,T.forEach(Z=>Z.visible=!1),h.position.set(0,si,11),q=[],x.position.set(0,1.1,.3),x.scale.setScalar(1),R.gx=0,R.gy=1.1,R.pow=null;let V=()=>{R.phase="run",R.k=0,kt(R.round?"":"עכשיו אתם השוער! מזיזים את הכפפות אל הכדור")};R.round%2===1?e.later(()=>{let Z=R.round===1?"big":"time";R.asked++,e.quiz(Tt[Z],lt=>{lt&&(R.pow=Z,R.right++,Z==="big"&&x.scale.setScalar(1.9),e.say(Tt[Z]+"!","ok")),V()})},500):e.later(V,700)}function $(V,Z,lt,ot,A){if(R.f={x:V,y:Z,curve:lt,T:ot,t:0,from:A||"me"},!A&&st()){let S=Rt(R.f,(11-G)/11);R.f.blk=Math.abs(S.x-R.wx)<.84&&S.y<1.98&&R.pow!=="fire"}if(R.phase="fly",e.noise(.16,.8,240),e.tone(150,.12,"sine",0,.3,60),kt(""),R.f.from==="me"){let S=.55+R.round*.09,k=Math.random()<S?V+Qt(-.9,.9):-Math.sign(V||1)*Qt(1,2.4);Math.abs(V)<.7&&Math.random()<.55&&(k=Qe([-1,1])*1.9),k=pe(k,-2.55,2.55),R.kx=k,R.ky=pe(Z+Qt(-.4,.4),.3,1.9),R.save=R.pow==="slow"||R.pow==="fire"?!1:Math.hypot((V-k)*.95,(Z-R.ky)*.6)<(R.pq==="g"?.5:R.pq==="w"?1.25:.82)&&Z<2.4}}let F=(V,Z)=>Math.abs(Math.abs(V)-Ir/2)<.17&&Z<Lr||Math.abs(Z-Lr)<.17&&Math.abs(V)<Ir/2;function X(){let V=R.f,Z=!V.blk&&Math.abs(V.x)<Ir/2-.1&&V.y<Lr-.08;if(V.done=!0,V.blk?(R.a.push(0),V.v=[Qt(-2,2),2,6],e.say("החומה חסמה!","no"),o.crowd(.3),e.noise(.12,.7,300)):R.joy=0,V.from==="me")R.pow==="fire"&&e.burst(V.x,V.y,.2,50,["#ff7a1c","#ffd23a","#fff"],7,.2,4),Z&&!R.save?(T.forEach(lt=>{lt.visible&&Math.hypot(lt.position.x-V.x,lt.position.y-V.y)<.62&&(lt.visible=!1,R.coins+=15,R.bull++,e.burst(lt.position.x,lt.position.y,.1,30,["#ffd24a","#fff3b0"],5,.16,3),[0,1,2,3].forEach(ot=>e.later(()=>o.coin(ot*2),ot*70)),V.bull=1)}),R.a.push(1),R.pow==="double"&&R.a.length<6&&(R.extra=(R.extra||0)+1),R.coins+=10,l.userData.hit(V.x,V.y,1.5),V.v=[0,-.5,-2.2],R.cel=.001,e.say(V.bull?"גול! ופגיעה בטבעת!":R.pow==="double"?"גול כפול!":R.pq==="g"?Qe(["איזו פצצה!","בעיטה מושלמת!"]):Qe(["גול!","גוווול!"]),"ok"),R.joy=2.4,o.crowd(.9),o.good()):(R.a.push(0),Z?(V.v=[(V.x-R.kx)*2+Qt(-1,1),2.5,7],e.say("השוער עצר!","no")):F(V.x,V.y)?(V.v=[-Math.sign(V.x)*2,1,8],e.say("בקורה!","no"),e.tone(900,.5,"triangle",0,.2,500)):(V.v=[V.x*.8,1.5,-13],e.say("החוצה...","no")),o.crowd(.4));else{let lt=R.pow==="big"?1.3:.72,ot=Math.hypot(x.position.x-V.x,(x.position.y-V.y)*.9)<lt;R.b.push(ot?0:1),ot?(V.v=[Qt(-3,3),3,9],R.coins+=10,e.say(Qe(["הצלה!","איזה שוער!","עצרת!"]),"ok"),R.joy=2.2,o.good(),o.crowd(.8),e.burst(V.x,V.y,.5,26,["#ffffff","#ffc130"],5,.12,3)):(V.v=[0,-.5,-1.5],e.say("נכנס...","no"),o.bad())}Bt(),e.later(()=>{if(V.from==="me")Gt();else{R.round++;let lt=R.a.filter(Boolean).length+(R.extra||0),ot=R.b.filter(Boolean).length;R.round>=5?(R.phase="over",at(g,0,9,0),g.visible=!0,v.visible=x.visible=C.visible=!1,R.win=lt>ot,e.finish(lt>ot?"ניצחת!":lt===ot?"תיקו!":"היריב ניצח",`${lt} : ${ot} · ${R.coins} מטבעות`,[["לנצח בדו־קרב",lt>ot],["לפגוע ב-2 טבעות זהב",R.bull>=2],["3 תשובות נכונות",R.right>=3]],{place:lt>ot?1:lt===ot?2:3,coins:R.coins,right:R.right,asked:R.asked,score:lt*250+(5-ot)*150+R.bull*100+R.right*100})):At()}},V.from==="me"&&R.cel?2700:1900)}let N=()=>{let V=((e.t-R.m0)/1.5+.25)%1;return V<.5?V*2:2-V*2};function M(V){let[Z,lt]=e.toScreen(0,si,11),ot=V[0],A=V[V.length-1],S=A[0]-ot[0],nt=ot[1]-A[1],k=Math.hypot(S,nt);if(nt<24||k<40)return null;let rt=e.toScreen(0,0,0)[1],tt,Ct=Z+S,bt=lt-nt;if(bt<rt)tt=e.hitPlane(Ct,bt,J);else{let pt=(lt-rt)/nt;tt=e.hitPlane(Z+S*pt,rt,J),tt&&(tt.y=.35+k/innerHeight*1.6)}if(!tt)return null;let O=0;for(let pt of V){let z=((pt[0]-ot[0])*S+(ot[1]-pt[1])*nt)/(k*k),Y=pt[0]-ot[0]-S*z;z>.1&&z<.95&&Math.abs(Y)>Math.abs(O)&&(O=Y)}return{x:pe(tt.x,-6,6),y:pe(tt.y,si,4.6),curve:pe(O/Math.min(innerWidth,700)*14,-3,3)}}let L=()=>{E.visible=!1,w.forEach(V=>V.visible=!1),r("mt").classList.remove("on"),r("ml").classList.remove("on")},et=null;return{st:R,start(){Object.assign(R,{round:0,a:[],b:[],coins:0,right:0,asked:0,bull:0,extra:0,joy:0,phase:"wait",f:null}),Bt(),at(m,0,.35),at(g,-1.5,13.6,Math.PI*.93),g.visible=m.visible=!0,v.visible=x.visible=C.visible=!1,h.position.set(0,si,11),T.forEach(V=>V.visible=!1),kt("")},go(){At()},down(V,Z){R.phase==="aim"?(et=[[V,Z,e.t]],R.m0=e.t,r("mt").classList.add("on"),r("ml").classList.add("on")):this.move(V,Z)},move(V,Z){if(et&&et.push([V,Z,e.t]),["run","fly","swait"].includes(R.phase)&&x.visible){e.hitPlane(V,Z,J);let lt=e.hitPlane(V,Z,new Nn(new B(0,0,1),-.3));lt&&(R.gx=pe(lt.x,-3.6,3.6),R.gy=pe(lt.y+(e.port?.55:.2),.25,2.4))}},up(V,Z){if(!et||R.phase!=="aim"){et=null,L();return}et.push([V,Z,e.t]);let lt=M(et),ot=N();et=null,L(),lt&&(R.pq=ot>.86?"r":ot>.62?"g":ot>.42?"o":"w",R.T={r:.5,g:.5,o:.64,w:.92}[R.pq],R.pq==="r"&&(lt.y+=(ot-.8)*6,lt.x+=Qt(-.9,.9)),R.phase="runup",R.k=0,R.aim=[lt.x,pe(lt.y,si,4.8),lt.curve],kt(""))},get sw(){return et},meter:N,step(V,Z){let lt=e.t,ot=V;if(et&&R.phase==="aim"){let z=M(et),Y=N();if(r("mn").style.bottom=Y*100+"%",r("mn").className=Y>.62&&Y<.86?"n g":"n",E.visible=!!z,z){let gt=Math.abs(z.x)<Ir/2-.1&&z.y<Lr-.08;P.color.setRGB(...gt?[.4,2.6,1]:[3,.5,.3]),E.position.set(z.x,z.y,.1),E.rotation.z=lt*1.5,E.scale.setScalar(1+Math.sin(lt*9)*.06)}w.forEach((gt,Mt)=>{gt.visible=!!z,z&&Rt(z,(Mt+1)/17,gt.position)})}R.joy=Math.max(0,R.joy-V),a.step(V,lt,R.joy>0||R.win&&Z==="end"),l.userData.step(V),_.opacity=.75+.25*Math.sin(lt*5),T.forEach((z,Y)=>{z.rotation.y=Math.sin(lt*1.6+Y)*.35,z.scale.setScalar(1+Math.sin(lt*4+Y)*.05)});let A=m.userData,S=Math.sin(lt*2.4)*.55;if(["aim","wait","runup",""].includes(R.phase)||Z==="count"){m.position.x=S;let z=R.pow==="slow";A.pose({torso:z?.5:.28,head:z?.5:-.2,legL:-.35,legR:-.35,legL2:.62,legR2:.62,"legL.z":-.22,"legR.z":.22,"armL.z":z?-.1:-.75,"armR.z":z?.1:.75,armL:z?0:-.5,armR:z?0:-.5}),A.J.hips.position.y=.82+Math.abs(Math.sin(lt*4.8))*.04,z&&Math.random()<V*5&&e.burst(m.position.x,2.1,.4,1,["#bcd4ff"],.5,.16,1.2,1,-.5)}let nt=g.userData;if(R.phase==="runup"){R.k+=ot;let z=pe(R.k/.52,0,1);g.position.set(-1.5+1.18*z,0,13.6-2.15*z);let Y=Math.sin(R.k*19);nt.pose({torso:.22,legL:Y*.8,legR:-Y*.8,legL2:.5+Y*.3,legR2:.5-Y*.3,armL:-Y*.8,armR:Y*.8}),z>=1&&($(R.aim[0],R.aim[1],R.aim[2],R.T||.62),R.foll=0)}if(R.phase==="fly"&&R.f.from==="me"){R.foll+=ot;let z=pe(R.foll/.3,0,1),Y=Math.sin(z*Math.PI);nt.pose({torso:-.12,legR:-1.35*Y,legR2:.15,legL:.15,legL2:.15,armL:-.8*Y,armR:.7*Y})}if(R.phase==="fly"&&R.f.from==="me"&&R.pow!=="slow"){let z=R.f,Y=pe((z.t-.1)/(z.T-.06),0,1),gt=1-(1-Y)**2,Mt=pe(Math.abs(R.kx)/2.2,0,1),_t=Math.sign(R.kx);R.pow==="fire"&&z.done&&(m.position.z=Math.max(-1.5,m.position.z-ot*5)),m.position.x=S*(1-gt)*0+(R.k0??(R.k0=m.position.x))*(1-gt)+R.kx*.72*gt,A.pose({"hips.z":-_t*gt*Mt*1.3,torso:.05,head:0,armL:-.25,armR:-.25,"armL.z":-(.75+gt*(_t<0?1.9:1.7)),"armR.z":.75+gt*(_t>0?1.9:1.7),armL2:-.1,armR2:-.1,legL:-.35*(1-gt),legR:-.35*(1-gt),legL2:.5*(1-gt)+.2,legR2:.5*(1-gt)+.35}),A.J.hips.position.y=.82+Math.sin(gt*Math.PI*.6)*R.ky*.28*(1-Mt*.2)-(z.done?Math.min(.45*Mt,(z.t-z.T)*1.4):0)}else R.phase!=="fly"&&(R.k0=void 0);let k=v.userData;if(R.phase==="run"){R.k+=ot;let z=1,Y=pe((R.k-z)/.62,0,1);if(v.position.set(.25*Y,0,14.6-3*Y),Y>0){let gt=Math.sin(R.k*18);k.pose({torso:.22,legL:gt*.8,legR:-gt*.8,legL2:.5+gt*.3,legR2:.5-gt*.3,armL:-gt*.8,armR:gt*.8})}else k.pose({torso:.05+Math.sin(lt*3)*.03,"armL.z":-.5,"armR.z":.5,armL2:-1.3,armR2:-1.3});if(Y>=1){R.foll=0;let gt=Math.min(3.1,1.8+R.round*.35);$(Qt(-gt,gt),Qt(.35,2.2),Qt(-1.6,1.6),(R.pow==="time"?2:1.22)-R.round*.05,"rival")}}if(R.phase==="fly"&&R.f.from==="rival"){R.foll+=ot;let z=Math.sin(pe(R.foll/.3,0,1)*Math.PI);k.pose({torso:-.12,legR:-1.35*z,legR2:.15,legL:.15,legL2:.15,armL:-.8*z,armR:.7*z})}if(x.visible){let z=Math.min(1,V*22);x.position.x+=(R.gx-x.position.x)*z,x.position.y+=(R.gy-x.position.y)*z,x.rotation.z=pe((x.position.x-R.gx)*.3,-.5,.5)}if(R.cel&&(R.cel+=V),st()&&["fly","runup"].includes(R.phase)&&p[0].visible&&p.forEach((z,Y)=>{let gt=R.phase==="fly"?R.f.t:0,Mt=Math.max(0,Math.sin(Math.min(1,gt/.62)*Math.PI));z.userData.J.hips.position.y=.92+Mt*.3,z.userData.pose({legL2:.1+Mt*.9,legR2:.1+Mt*.9})}),R.phase==="fly"){let z=R.f;if(z.from==="me"&&!z.done&&z.t/z.T>.68&&!z.blk&&!e.calm&&(ot*=.32),z.blk&&!z.done&&z.t/z.T>=(11-G)/11&&(z.t=z.T*(11-G)/11,X()),z.t+=ot,z.done)z.v[1]-=9.8*ot,h.position.x+=z.v[0]*ot,h.position.y+=z.v[1]*ot,h.position.z+=z.v[2]*ot,h.position.y<si&&(h.position.y=si,z.v[1]*=-.5,z.v[0]*=.8,z.v[2]*=.8),!z.blk&&z.v[2]<0&&Math.abs(z.x)<Ir/2&&z.y<Lr&&(h.position.z=Math.max(-1.75+h.position.y*.4,h.position.z)),h.rotation.x+=z.v[2]*ot*4,q.pop();else{let Y=Math.min(1,z.t/z.T),gt=11*(1-Y)+(z.from==="rival"?.35*Y:0);Rt(z,Y),h.position.copy(ut),h.rotation.x-=ot*22,h.rotation.y+=z.curve*ot*9,z.from==="rival"&&(C.visible=Y>.22+R.round*.05,C.position.set(z.x,z.y,.3),C.scale.setScalar(.62+(1-Y)*.9),C.material.opacity=.35+Y*.65),q.unshift(h.position.clone()),R.pow==="fire"&&e.burst(ut.x,ut.y,ut.z,4,["#ff6a1c","#ffc130","#ff3a10"],1.4,.34,.8,.45,-1),Y>=1&&(C.visible=!1,X())}}for(;q.length>I;)q.pop();{let z=y.geometry.attributes.position,Y=q.length;y.visible=Y>2,y.material.color.set(R.pow==="fire"?"#ff7a1c":"#cfe4ff");for(let gt=0;gt<I;gt++){let Mt=q[Math.min(gt,Y-1)]||h.position,_t=si*.8*(1-gt/I);z.setXYZ(gt*2,Mt.x-_t,Mt.y,Mt.z),z.setXYZ(gt*2+1,Mt.x+_t,Mt.y,Mt.z)}z.needsUpdate=!0}if(f.position.set(h.position.x,.02,h.position.z),f.material.opacity=pe(.5-h.position.y*.16,0,.5),Z==="end"){g.position.set(0,0,9),g.rotation.y=Math.sin(lt*.8)*.4;let z=R.win?Math.abs(Math.sin(lt*5)):0;g.userData.J.hips.position.y=.92+z*.35,nt.pose({torso:0,armL:0,armR:0,"armL.z":R.win?-2.6-z*.3:-.15,"armR.z":R.win?2.6+z*.3:.15,legL:0,legR:0,legL2:.1+z*.5,legR2:.1+z*.5}),R.win&&Math.random()<V*14&&!e.calm&&e.burst(Qt(-3,3),4.5,9+Qt(-2,1),6,["#ff5a36","#7a4dff","#0f86f0","#ffc130","#ffffff"],3,.13,1,1.8,3)}let rt=e.port,tt=R.cel>.75&&R.phase==="fly";if(tt){g.visible=!0;let z=Math.abs(Math.sin(lt*6));g.position.set(-.3,0,9.4),g.rotation.y=Math.PI+Math.sin(lt*2)*.25,g.userData.J.hips.position.y=.92+z*.3,nt.pose({torso:-.08,armL:0,armR:0,"armL.z":-2.5-z*.3,"armR.z":2.5+z*.3,armL2:-.2,armR2:-.2,legL:0,legR:0,legL2:.15+z*.6,legR2:.15+z*.6}),Math.random()<V*12&&e.burst(Qt(-2,2),3.4,9,5,["#ffd24a","#ff5a36","#ffffff"],2.5,.1,1,1.5,3)}if(Z==="count"){let z=e.t%40;U.p.set(-1.5+Math.sin(lt*.5)*.5,1.55,13.6-(rt?3.1:2.6)),U.l.set(-1.5,rt?1.15:1.3,13.6),U.f=rt?46:40}else if(tt)U.p.set(-.3+Math.sin(lt*.8)*.5,1.6,rt?5.4:6),U.l.set(-.3,rt?1.15:1.35,9.4),U.f=rt?50:42;else if(Z==="end")U.p.set(Math.sin(lt*.3)*.8,1.7,rt?14.2:12.8),U.l.set(0,rt?.55:1,9),U.f=rt?52:44;else if(x.visible&&R.phase!=="over")U.p.set(x.position.x*.2,1.75,rt?-3.3:-2.9),U.l.set(x.position.x*.12,rt?.85:1.15,8),U.f=rt?74:56;else{let z=R.phase==="fly"?Math.min(1,R.f.t/R.f.T):0,Y=["runup","fly"].includes(R.phase)?1:0;U.p.set(Y*(rt?1.15:.9),2.1-z*.1,(rt?16.4:14.9)-z*5.2),U.l.set(R.phase==="fly"?R.f.x*.25*z:0,rt?.75:.95,0),U.f=rt?53:40}let Ct=tt?"cel":Z==="count"?"in":x.visible?"gl":"n",bt=R.shot!==Ct;R.shot=Ct;let O=bt?1:Math.min(1,V*4);wt.p.lerp(U.p,O),wt.l.lerp(U.l,O),s.fov+=(U.f-s.fov)*O,s.position.copy(wt.p),s.lookAt(wt.l),s.updateProjectionMatrix(),(!tt&&R.phase==="fly"&&R.f.from==="me"||R.phase==="wait"&&R.round<5&&g.visible)&&(g.visible=wt.p.z-g.position.z>3.1||Z==="count"||R.phase==="wait");let pt=x.visible&&R.phase!=="over";l.children.forEach(z=>{z.material.map&&(z.material.opacity+=((pt?.1:.85)-z.material.opacity)*(bt?1:.2))})}}},e=>{let n=vd(e);return cs([e.player,n.k,n.r,...n.w])});var Bi=.125,Gh=.27,pi=3.05,Md=1.32,Vh=9.8,_d=[[0,5.1],[1.75,4.5],[-1.75,4.5],[2.75,3.4],[-2.75,3.4],[.9,6.3,1],[-.9,6.3,1]],Ne=[0,Md,5.1],fs=1.3,Mv='<div class="top"><div class="teams glass"><div class="tcol"><div><small>נקודות</small><span id="sc">0</span></div><div><small>זמן</small><span id="tm">60</span></div></div></div><div class="co glass" aria-label="מטבעות"><span id="co">0</span></div></div><div class="mlab" id="ml">כוח</div><div class="mtr" id="mt"><i class="z" style="bottom:0;height:100%;background:linear-gradient(0deg,#3f7be0,#3f7be0 30%,#f0b429 47%,#f0b429 78%,#e8361c 92%)"></i><i class="z" id="mz" style="bottom:44%;height:30%;background:#22b562"></i><i class="z" style="bottom:56%;height:6%;background:#8dffb8"></i><b class="n" id="mn"></b></div><div class="tip2" id="tip"><span class="glass"></span></div>';function Ev(i,t){i.fog=new Ei("#f0a27a",40,210),t.sky(as({sky:[[0,"#2b3f9a"],[.25,"#7a5fc0"],[.4,"#f08a8a"],[.48,"#ffc27a"],[.5,"#ffe0a0"],[.51,"#6a5068"],[1,"#3a3148"]],sun:[.3,.455,20,"rgba(255,220,150,A)",220],sunCore:"#fffbe6",clouds:["#ffd9c4","#b86a9a"],nClouds:26}),.85),t.R3.toneMappingExposure=1;let e=We(2048,2048,(E,P,w)=>{E.fillStyle="#2f63d6",E.fillRect(0,0,P,w);let y=R=>R*P/24,I=P/2,q=y(4.6);E.fillStyle="#ff7a3a",E.beginPath(),E.arc(I,q+y(1.6),y(7),0,7),E.fill(),E.fillStyle="#ffc83a",E.fillRect(I-y(2.45),q,y(4.9),y(5.8)),E.beginPath(),E.arc(I,q+y(5.8),y(1.8),0,Math.PI),E.fillStyle="#e8481c",E.fill(),E.strokeStyle="#fff",E.lineWidth=y(.09),E.strokeRect(I-y(2.45),q,y(4.9),y(5.8)),E.beginPath(),E.arc(I,q+y(5.8),y(1.8),0,7),E.stroke(),E.beginPath(),E.arc(I,q+y(1.6),y(7),0,7),E.stroke(),E.strokeRect(y(2),q,y(20),y(18)),E.fillStyle="rgba(255,255,255,.9)",E.font=`900 ${y(1.5)}px Rubik,Arial`,E.textAlign="center";for(let[R,J,ut]of[["7",4.2,8],["+",19.8,8],["×",4.4,14],["3",19.6,14]])E.fillText(R,y(J),y(ut));for(let R=0;R<6e4;R++)E.fillStyle=Math.random()<.5?"rgba(0,0,0,.09)":"rgba(255,255,255,.07)",E.fillRect(Math.random()*P,Math.random()*w,2,2)}),n=Dn(Fi(zi(256,4,64),3),!1,!0);n.repeat.set(14,14);let s=new mt(new ce(24,24).rotateX(-Math.PI/2),new Wt({map:e,normalMap:n,roughness:.62}));s.position.z=7.2-.2,s.receiveShadow=!0,i.add(s);let r=new mt(new ce(260,260).rotateX(-Math.PI/2),new Wt({color:"#5a8a4a",roughness:1}));r.position.y=-.03,r.receiveShadow=!0,i.add(r);let o=[],a=[],l=We(64,128,(E,P,w)=>{E.fillStyle="#000",E.fillRect(0,0,P,w);for(let y=0;y<16;y++)for(let I=0;I<6;I++)Math.random()<.42&&(E.fillStyle=Qe(["#ffd98a","#ffe9b8","#ffc060"]),E.fillRect(5+I*9.6,4+y*7.7,5,4))});l.wrapS=l.wrapT=mn,l.magFilter=Pn;let c=[],h=7,f=()=>(h=h*16807%2147483647)/2147483647;for(let E=0;E<46;E++){let P=-1.35+2.7*(E/45),w=55+f()*55,y=9+f()*9,I=10+f()*34*(w/90),q=xe(new Pe(y,I,y),Qe(["#7d6a9a","#9a7a98","#6a6a9e","#b58a94"])),R=q.attributes.uv,J=Math.round(y/4),ut=Math.round(I/12);for(let U=0;U<R.count;U++)R.setXY(U,R.getX(U)*J*.5,R.getY(U)*ut*.5);q.translate(Math.sin(P)*w,I/2,-Math.cos(P)*w),c.push(q)}i.add(he(c,new Wt({vertexColors:!0,roughness:.8,emissive:"#ffffff",emissiveMap:l,emissiveIntensity:.9}),!1));for(let E=-7;E<=7;E++)o.push(ye(.045,.045,4.2,"#4a5470",E*1.7,2.1,-4.6,8));for(let E of[.1,2.1,4.2])o.push(ye(.035,.035,23.8,"#4a5470",0,0,0,8).rotateZ(Math.PI/2).translate(0,E,-4.6));for(let E of[-1,1]){for(let P=0;P<9;P++)o.push(ye(.045,.045,4.2,"#4a5470",E*11.9,2.1,-4.6+P*2.4,8));o.push(zt(3.4,.12,.6,"#c98a4a",E*7.6,.55,-3.6),zt(.12,.55,.5,"#39415a",E*6.3,.27,-3.6),zt(.12,.55,.5,"#39415a",E*8.9,.27,-3.6)),o.push(ye(.07,.12,7,"#39415a",E*10.6,3.5,-3.4,10),zt(1.5,.14,.4,"#39415a",E*10,7,-3.4)),a.push(xe(new Pe(1.1,.08,.3),"#fff").translate(E*9.9,6.9,-3.4))}i.add(he(o,new Wt({vertexColors:!0,roughness:.5,metalness:.35})),he(a,new ue({color:new Dt(5,4,2.6)}),!1));let u=We(64,64,E=>{E.strokeStyle="rgba(190,205,235,.9)",E.lineWidth=3,E.beginPath(),E.moveTo(0,0),E.lineTo(64,64),E.moveTo(64,0),E.lineTo(0,64),E.stroke()});u.wrapS=u.wrapT=mn,u.repeat.set(80,14);let d=new Wt({map:u,transparent:!0,opacity:.55,side:Me,depthWrite:!1}),m=new mt(new ce(23.8,4.2),d);m.position.set(0,2.1,-4.6),i.add(m);let v=new Wt({roughness:.4}),g=34,p=new Vn(new le(.07,10,8),new ue,g),b=new fe,x=["#ffd24a","#ff6a4a","#5ad0ff","#7dff9a"].map(E=>new Dt(E).multiplyScalar(3)),_=[];for(let E=0;E<g;E++){let P=E/(g-1),w=6.6-Math.sin(P*Math.PI*3)**2*.9;p.setMatrixAt(E,b.makeTranslation(-10.4+P*20.8,w,-3.9)),p.setColorAt(E,x[E%4]),_.push(new B(-10.4+P*20.8,w+.07,-3.9))}i.add(p,new mt(new Ia(new ro(_),80,.014,4),new Wt({color:"#222"}))),i.add(new bn("#ffd9e0","#5a5a80",1.1)),t.sun("#ffd0a0",2.7,[-7,10,13],11,50).target.position.set(0,0,3);let C=new wn("#ff9a6a",1.6);C.position.set(-8,7,-14),i.add(C)}var Ed=(i,t)=>wi(i,t,Mv,e=>{let{scene:n,cam:s,$:r,S:o}=e;Ev(n,e),e.compose(.3,.5,.95),e.sparks();let a=Qa(Gh);a.position.set(0,pi,0),n.add(a);let l=he([ye(.12,.16,3.6,"#27304a",0,1.8,-2.2,14),zt(.9,.3,.9,"#e8481c",0,.15,-2.2),zt(.14,.14,1.4,"#27304a",0,3.42,-1.75)],new Wt({vertexColors:!0,metalness:.4,roughness:.4})),c=he([zt(4.4,.1,.1,"#27304a",0,3.35,-1.1)],new Wt({vertexColors:!0}));n.add(l,c);let h=new B,f=new B,u=new B(9,0,0),d=new B,m=ja(),v=Dn(Fi(zi(256,2,64),2),!1,!0);v.repeat.set(4,2);let g=()=>new Wt({map:m,normalMap:v,roughness:.6,emissive:"#ff5a10",emissiveIntensity:0}),p=[...Array(6)].map(()=>{let Tt=new mt(new le(Bi,32,24),g()),G=new mt(new Xe(.2,20).rotateX(-Math.PI/2),new ue({color:"#100820",transparent:!0,opacity:.4,depthWrite:!1}));return Tt.castShadow=!0,Tt.visible=G.visible=!1,n.add(Tt,G),{m:Tt,sh:G,on:0,v:[0,0,0]}}),b=[...Array(18)].map((Tt,G)=>{let st=new mt(new le(.035,10,8),new ue({color:new Dt(1.6,1.6,1.7),transparent:!0,opacity:1-G/26}));return st.visible=!1,n.add(st),st}),x={phase:"play",time:60,score:0,coins:0,right:0,asked:0,streak:0,best:0,made:0,shots:0,pow:null,pl:0,hx:0,cur:null,wait:0,n:0,qi:0},_={big:"סל ענק",time:"עוד 8 שניות",fire:"כדורי אש",aim:"כוונת על"},T=hs(t.player,{shirt:"#7a4dff",shorts:"#7a4dff",socks:"#ffffff",num:7,stripe:"#ffc130",pattern:"sash",size:1.02})||ls({shirt:"#7a4dff",shorts:"#7a4dff",num:"7"}),C=T.userData;n.add(T);let E=0,P,w=null,y=0,I=9,q=Tt=>{r("tip").hidden=!Tt,r("tip").firstElementChild.textContent=Tt||""},R=()=>x.pow==="big"?1.75:1,J=()=>x.pow==="fire"||x.streak>=3,ut=()=>{e.set("sc",x.score),e.set("co",x.coins),e.set("tm",Math.max(0,Math.ceil(x.time)))},U=()=>x.asked<4&&x.time>3&&x.el>[8,21,34,47][x.asked];function wt(){if(x.go){x.go=0;let G;do G=Math.floor(Math.random()*_d.length);while(G===x.si);x.si=G,St(G)}let Tt=p.find(G=>!G.on)||p.reduce((G,st)=>G.age>st.age?G:st);x.n++,Object.assign(Tt,{on:1,held:1,age:0,done:0,rim:0,gold:x.n%6===0,v:[0,0,0],pop:0}),Tt.m.visible=Tt.sh.visible=!0,Tt.m.position.set(...Ne),Tt.m.rotation.set(.3,.4,0),Tt.m.material.color.set(Tt.gold?"#ffe27a":"#ffffff"),Tt.m.material.metalness=Tt.gold?.6:0,x.cur=Tt}function at(Tt){let[G,st]=e.toScreen(a.position.x,pi,0),[Rt,At]=e.toScreen(...Ne),Gt=Tt[2]-Tt[0],$=Tt[1]-Tt[3],F=Math.hypot(Gt,$);if($<20)return null;let X=Math.atan2(Gt,$)-Math.atan2(G-Rt,At-st),N=F/(innerHeight*.27)-1,M=x.pow==="aim"?.4:.17,L=x.pow==="aim"?.6:.25,et=Math.abs(X)<M?X*.1:X-Math.sign(X)*M*.75,D=Math.abs(N)<L?N*.05:pe(N-Math.sign(N)*L*.8,-.5,.45),V=a.position.x-Ne[0],Z=-Ne[2],lt=Math.hypot(V,Z),ot=pe(et,-1,1),A=Math.cos(ot),S=Math.sin(ot),nt=(V*A-Z*S)/lt,k=(V*S+Z*A)/lt,rt=lt*(1+D*.55)+.012,tt=[nt*rt/fs,(pi+.02-Ne[1])/fs+Vh*fs/2*(1+D*.16),k*rt/fs];return tt.good=Math.abs(X)<M&&Math.abs(N)<L,tt.perf=Math.abs(X)<.07&&Math.abs(N)<.085,tt.m=pe(F/(innerHeight*.27)*.59,0,1),tt}let St=Tt=>{let G=_d[Tt];Ne=[G[0],Md,G[1]],fs=1.12+.036*Math.hypot(G[0],G[1]),x.far=!!G[2]};function Bt(Tt){Tt.done=1;let G=!Tt.rim,st=J(),Rt=((G?3:2)+(Tt.far?1:0)+(Tt.perf?1:0))*(st?2:1);x.go=1,x.streak++,x.best=Math.max(x.best,x.streak),x.made++,x.score+=Rt,x.coins+=(Tt.gold?15:0)+(st?5:3),I=0,e.burst(a.position.x,pi-.2,0,Tt.gold?40:st?34:18,Tt.gold?["#ffd24a","#fff3b0"]:st?["#ff6a1c","#ffc130"]:["#ffffff","#ffd9a0"],3.5,.13,2.4),e.noise(.22,.7,2600,900),o.coin(x.streak*2),e.say(Tt.gold?"כדור זהב! +15 מטבעות":x.streak===3&&x.pow!=="fire"?"אתם בוערים! נקודות כפולות":(Tt.perf?"מושלם! ":Tt.far?"שלשה! ":G?"נקי! ":"סל! ")+"+"+Rt,"ok"),ut(),q("")}function kt(){$t();let Tt=P[x.qi++%4];x.asked++,w=null,e.quiz(_[Tt],G=>{G&&(x.right++,Tt==="time"?(x.time+=8,x.qAt+=0):(x.pow=Tt,x.pl=11),e.say(_[Tt]+"!","ok")),x.next=0})}let $t=()=>{r("mt").classList.remove("on"),r("ml").classList.remove("on")};return{st:x,aim:at,get bp(){return Ne},start(){P=Zn(["big","time","fire","aim"]),Object.assign(x,{phase:"play",time:60,score:0,coins:0,right:0,asked:0,streak:0,best:0,made:0,shots:0,pow:null,pl:0,wait:0,n:0,qi:0,el:0,qn:0}),p.forEach(Tt=>{Tt.on=0,Tt.m.visible=Tt.sh.visible=!1}),w=null,x.si=0,x.go=0,x.sh=9,St(0),wt(),ut(),$t(),q("גוררים לכיוון הסל, ומשחררים כשהמד בירוק")},down(Tt,G){x.cur&&x.phase==="play"&&(q(""),w=[Tt,G,Tt,G],r("mt").classList.add("on"),r("ml").classList.add("on"))},move(Tt,G){w&&(w[2]=Tt,w[3]=G)},up(Tt,G){if(!w)return;w[2]=Tt,w[3]=G;let st=at(w);if(w=null,$t(),!st||!x.cur||e.mode!=="play")return;let Rt=x.cur;Rt.held=0,Rt.v=st,Rt.age=0,Rt.far=x.far,Rt.perf=st.perf&&!x.pow,x.sh=0,x.rel=[...Ne],Rt.m.position.y+=.55,Rt.v=[st[0],st[1]-.55/fs,st[2]],x.cur=null,x.wait=fs+.1,x.shots++,e.noise(.18,.35,500,1200)},step(Tt,G){let st=e.t;if(G==="play"&&!e.asking){x.el+=Tt,x.time-=Tt,x.pl>0&&(x.pl-=Tt)<=0&&(x.pow=null),x.wait>0&&(x.wait-=Tt)<=0&&x.time>0&&(U()?x.wait=.1:wt()),U()&&!w&&!p.some(A=>A.on&&!A.held&&!A.done)&&kt();let ot=r("tm").textContent;ut(),x.time<6&&r("tm").textContent!==ot&&o.beep(),x.time<=0&&x.phase==="play"&&!p.some(A=>A.on&&!A.held&&!A.done&&A.age<1.8)&&(x.phase="over",w=null,e.finish(x.score>=40?"אלופי הסלים!":x.score>=20?"משחק מצוין!":"כל הכבוד!",`${x.score} נקודות · ${x.made} סלים · ${x.coins} מטבעות`,[["להגיע ל-30 נקודות",x.score>=30],["3 סלים ברצף",x.best>=3],["3 תשובות נכונות",x.right>=3]],{place:x.score>=40?1:x.score>=24?2:3,coins:x.coins,right:x.right,asked:x.asked,score:x.score})),x.hx=x.el>45?Math.sin(x.el*1.5)*1.15:x.el>22?Math.sin(x.el*.95)*.8:0}a.position.x+=(x.hx-a.position.x)*Math.min(1,Tt*6);let At=R(),Gt=a.userData,$=Gt.rim.scale.x+(At-Gt.rim.scale.x)*Math.min(1,Tt*6);Gt.rim.scale.set($,1,$),Gt.net.scale.set($,1+(I<.5?Math.sin(I*6.3)*.35:0),$),Gt.rim.position.z=Gt.net.position.z=($-1)*Gh,I+=Tt,y*=Math.exp(-Tt*7),Gt.rim.position.y=Math.sin(st*60)*y*.02,Gt.red.emissiveIntensity=J()?1.6+Math.sin(st*12)*.6:.25;let F=Gh*$,X=Gt.rim.position.z;for(let ot of p){if(!ot.on)continue;let A=ot.m.position,S=ot.v;if(ot.age+=Tt,ot.m.material.emissiveIntensity=J()&&!ot.done?.8:0,ot.held)ot.pop=Math.min(1,ot.pop+Tt*5),ot.m.scale.setScalar(.3+.7*ot.pop),A.y=Ne[1]+Math.sin(st*3)*.02-(w?.1*(E||0):0),ot.m.rotation.y+=Tt*.8;else{let k=Tt/4;for(let rt=0;rt<4;rt++){let tt=A.y;S[1]-=Vh*k,A.x+=S[0]*k,A.y+=S[1]*k,A.z+=S[2]*k;let Ct=A.x-a.position.x,bt=A.z-X,O=Math.hypot(Ct,bt)||1e-4,pt=Ct-Ct/O*F,z=bt-bt/O*F,Y=A.y-pi,gt=Math.hypot(pt,Y,z);if(gt<Bi+.022){let _t=[pt/gt,Y/gt,z/gt],jt=S[0]*_t[0]+S[1]*_t[1]+S[2]*_t[2];if(A.x+=_t[0]*(Bi+.022-gt),A.y+=_t[1]*(Bi+.022-gt),A.z+=_t[2]*(Bi+.022-gt),jt<0){for(let Q=0;Q<3;Q++)S[Q]-=1.5*jt*_t[Q];jt<-.8&&(ot.rim=1,y=1,e.tone(420,.18,"triangle",0,.16,300))}}let Mt=Gt.bz;A.z-Bi<Mt&&A.z>Mt-.3&&Math.abs(Ct)<.95&&A.y>pi-.22&&A.y<pi+1.08&&S[2]<0&&(A.z=Mt+Bi,S[2]*=-.55,ot.rim=1,e.tone(170,.14,"sine",0,.3,110)),!ot.done&&tt>=pi-.02&&A.y<pi-.02&&O<F&&(Bt(ot),S[0]*=.25,S[2]*=.25,S[1]*=.6),ot.done&&A.y>pi-.5&&A.y<pi&&O>F*.6&&(S[0]-=Ct*6*k,S[2]-=bt*6*k),A.y<Bi&&(A.y=Bi,S[1]<-1&&e.tone(130,.1,"sine",0,.16,80),S[1]*=-.68,S[0]*=.85,S[2]*=.85,ot.done||(ot.done=1,x.streak=0))}ot.m.rotation.x-=Tt*9,J()&&!ot.done&&e.burst(A.x,A.y,A.z,2,["#ff6a1c","#ffc130"],.8,.16,.6,.4,-1),ot.age>4&&(ot.on=0,ot.m.visible=ot.sh.visible=!1)}ot.sh.position.set(A.x,.015,A.z),ot.sh.material.opacity=pe(.45-A.y*.1,.05,.45)}let N=w&&x.cur?at(w):null;E=N?N.m:0,w&&(r("mn").style.bottom=(N?N.m:0)*100+"%",r("mn").className=N&&N.good?"n g":"n"),b.forEach((ot,A)=>{let S=(A+1)*fs/18.5;ot.material.color.setRGB(...N&&N.good?[.5,2.6,1.1]:[1.7,1.7,1.8]),ot.visible=!!N,N&&ot.position.set(Ne[0]+N[0]*S,Ne[1]+N[1]*S-Vh*S*S/2,Ne[2]+N[2]*S)});{x.sh+=Tt;let ot=Math.hypot(Ne[0],Ne[2]),A=-Ne[0]/ot,S=-Ne[2]/ot,nt=-S,k=A,rt=Math.atan2(A,S),tt=Math.min(1,Tt*10),Ct=Ne[0]-nt*.2-A*.31,bt=Ne[2]-k*.2-S*.31,O=Math.hypot(Ct-T.position.x,bt-T.position.z);x.sh>.5&&(T.position.x+=(Ct-T.position.x)*tt,T.position.z+=(bt-T.position.z)*tt),T.rotation.y=G==="end"?rt+Math.sin(st)*.3:rt;let pt=w&&N?N.m:0,z=x.sh;if(G==="end"){let Y=Math.abs(Math.sin(st*5.5));C.J.hips.position.y=.92+Y*.22,C.pose({torso:0,armL:0,armR:0,"armL.z":-2.5-Y*.2,"armR.z":2.5+Y*.2,armL2:-.2,armR2:-.2,legL:0,legR:0,legL2:.1+Y*.5,legR2:.1+Y*.5})}else if(z<.75){let Y=Math.min(1,z/.12),gt=pe((z-.45)/.3,0,1),Mt=Math.sin(pe(z/.5,0,1)*Math.PI);C.J.hips.position.y=.92+Mt*.24,C.pose({torso:-.05,"armL.z":.1,"armR.z":-.1,armL:-(1.2+1.55*Y)*(1-gt)-1*gt,armR:-(1.1+1.3*Y)*(1-gt)-.9*gt,armL2:-.9*(1-Y)-.15-gt*.8,armR2:-.9*(1-Y)-.3-gt*.7,legL:0,legR:0,legL2:.1+Mt*.3,legR2:.1+Mt*.5})}else{let Y=O>.15?Math.sin(st*16):0;C.J.hips.position.y=.92-pt*.13,C.pose({torso:.06+pt*.1,"armL.z":.12,"armR.z":-.28,armL:-.95-pt*.25,armR:-.95-pt*.25,armL2:-.95-pt*.2,armR2:-.95-pt*.2,legL:-pt*.45+Y*.6,legR:-pt*.45-Y*.6,legL2:.08+pt*.85,legR2:.08+pt*.85})}}G==="end"&&!e.calm&&Math.random()<Tt*9&&e.burst(Qt(-2.5,2.5),4.6,Qt(-1,2),6,["#ff5a36","#7a4dff","#0f86f0","#ffc130","#ffffff"],2.5,.11,1,1.9,3);let M=e.port,L=Math.hypot(Ne[0],Ne[2]),et=-Ne[0]/L,D=-Ne[2]/L,V=Math.min(1,Tt*5),Z=G==="end";Z?h.set(Ne[0]+et*3.4,1.7,Ne[2]+D*3.4):h.set(Ne[0]-et*(M?3.1:3.4)-D*.28,M?2.15:2.05,Ne[2]-D*(M?3.1:3.4)+et*.28),G==="count"&&h.set(Ne[0]+1.1,1.6,Ne[2]-2.6);let lt=Z?"e":G==="count"?"c":"n";x.cs!==lt&&(x.cs=lt,f.copy(h),u.set(9,0,0)),f.lerp(h,V),d.set(Z||G==="count"?Ne[0]-(Z?0:.3):Ne[0]*(M?.28:.3),Z||G==="count"?1.05:M?2.3:2.25,Z||G==="count"?Ne[2]:Ne[2]*.22),u.x>8&&u.copy(d),u.lerp(d,V),s.fov=Z||G==="count"?M?50:42:M?60:46,s.position.copy(f),s.lookAt(u),s.updateProjectionMatrix()}}},e=>cs([e.player]));var bv='<div class="hearts glass" id="hp" aria-label="חיים" style="position:absolute;bottom:18px;right:70px;height:44px;align-items:center"></div><div class="top"><span></span><div class="co glass" aria-label="מטבעות"><span id="co">0</span></div></div><div class="boss" id="bs" hidden><span>ספינת האם</span><div><i id="bh"></i></div></div><div class="tip2" id="tip"><span class="glass"></span></div>';function wv(i,t){let e=We(2048,1024,(m,v,g)=>{let p=m.createLinearGradient(0,0,0,g);p.addColorStop(0,"#050718"),p.addColorStop(.5,"#0d1440"),p.addColorStop(1,"#050614"),m.fillStyle=p,m.fillRect(0,0,v,g),m.globalCompositeOperation="lighter";let b=(_,T,C,E,P,w)=>{for(let y=0;y<E;y++){let I=Math.random()*6.3,q=Math.random()**.7,R=_+Math.cos(I)*q*P,J=T+Math.sin(I)*q*w+Math.sin(R*.012)*40,ut=20+Math.random()*90,U=m.createRadialGradient(R,J,0,R,J,ut);U.addColorStop(0,C),U.addColorStop(1,"rgba(0,0,0,0)"),m.fillStyle=U,m.fillRect(R-ut,J-ut,2*ut,2*ut)}},x=v*.75;b(x-60,g*.46,"rgba(150,50,200,.055)",170,420,130),b(x+170,g*.42,"rgba(30,120,230,.06)",150,380,120),b(x-190,g*.5,"rgba(255,90,120,.05)",90,240,80),b(x+40,g*.43,"rgba(255,190,130,.045)",40,120,45),b(v*.25,g*.5,"rgba(60,90,220,.05)",120,420,170);for(let _=0;_<5200;_++){let T=Math.random();m.fillStyle=`rgba(${Qe(["255,255,255","190,215,255","255,225,190"])},${.25+T*.75})`;let C=T>.985?3.2:T>.9?2:1.1;m.beginPath(),m.arc(Math.random()*v,Math.random()*g,C*.6,0,7),m.fill()}});t.sky(e,1.5),i.backgroundIntensity=1.25;let n=We(1024,512,(m,v,g)=>{let p=["#e8b07a","#d08a58","#f2cd98","#c4744a","#eabf88","#b8623e","#f4dcb0"];for(let _=0;_<g;_++){let T=_/g*13+Math.sin(_*.05)*.5,C=Math.floor(T),E=T-C,P=new Dt(p[C%7]).lerp(new Dt(p[(C+1)%7]),E*E*(3-2*E));m.fillStyle="#"+P.getHexString(),m.fillRect(0,_,v,1)}let b=m.getImageData(0,0,v,g),x=new Uint8ClampedArray(b.data);for(let _=0;_<g;_++)for(let T=0;T<v;T++){let C=pe(Math.round(_+Math.sin(T*Math.PI*2/v*9+_*.09)*5+Math.sin(T*Math.PI*2/v*23+_*.2)*2.5),0,g-1),E=(_*v+T)*4,P=(C*v+T)*4;for(let w=0;w<3;w++)b.data[E+w]=x[P+w]}m.putImageData(b,0,0),m.fillStyle="rgba(190,60,40,.75)",m.beginPath(),m.ellipse(610,320,62,30,0,0,7),m.fill(),m.strokeStyle="rgba(255,220,180,.6)",m.lineWidth=6,m.stroke()}),s=new ne,r=new mt(new le(62,64,48),new Wt({map:n,roughness:.9,envMapIntensity:.15,fog:!1}));s.add(r);let o=new mt(new le(65,64,48),new Ie({side:on,transparent:!0,depthWrite:!1,blending:xn,vertexShader:"varying vec3 n,v;void main(){n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n,v;void main(){float f=pow(clamp(dot(n,-v),0.,1.),2.2);gl_FragColor=vec4(vec3(1.,.6,.35)*f*1.3,f);}"}));s.add(o);let a=We(1024,16,(m,v,g)=>{for(let p=0;p<v;p++){let b=(.25+.6*Math.abs(Math.sin(p*.021)*Math.cos(p*.0077+1)))*Math.min(1,p/40,(v-p)/60)*(Math.abs(p-640)<26?.1:1);m.fillStyle=`rgba(${235-p*.03|0},${205-p*.05|0},${170-p*.03|0},${b})`,m.fillRect(p,0,1,g)}}),l=new fi(80,138,128,1),c=l.attributes.position,h=l.attributes.uv;for(let m=0;m<c.count;m++)h.setXY(m,(Math.hypot(c.getX(m),c.getY(m))-80)/58,.5);let f=new mt(l,new Wt({map:a,transparent:!0,side:Me,depthWrite:!1,emissive:"#ffd9b0",emissiveMap:a,emissiveIntensity:.25}));f.rotation.set(-1.25,.28,0),s.add(f),s.position.set(-120,62,-400),i.add(s),i.add(new bn("#a8bcff","#40306a",1));let u=t.sun("#fff0dc",3.4,[12,14,10],9,45),d=new wn("#6a8aff",1.6);return d.position.set(-10,3,-12),i.add(d),{step(m){r.rotation.y+=m*.02}}}function ki(i,t=4){let e=new In(1,t),n=e.attributes.position,s=new B,r=[...Array(9)].map((a,l)=>{let c=Math.sin(i*9.1+l*77.7)*43758,h=Math.sin(i*3.7+l*31.3)*9631;return new B(Math.sin(c),Math.sin(h),Math.cos(c*1.7)).normalize()});for(let a=0;a<n.count;a++){s.fromBufferAttribute(n,a);let l=1+.17*Math.sin(s.x*2.6+i)*Math.sin(s.y*2.2+i*2)+.09*Math.sin(s.z*5+i)*Math.sin(s.x*4.4)+.03*Math.sin(s.y*13+s.x*9);for(let c of r){let h=s.distanceTo(c);l-=.17*Math.exp(-(h*h)/.06)-.06*Math.exp(-((h-.36)**2)/.006)}n.setXYZ(a,s.x*l*1.15,s.y*l*.92,s.z*l)}return e.deleteAttribute("uv"),e.computeVertexNormals(),Sv(e)}var Sv=i=>{i.deleteAttribute("normal");let t=Xu(i,.001);return t.computeVertexNormals(),t},bd=(i,t)=>wi(i,t,bv,e=>{let{scene:n,cam:s,$:r,S:o}=e,a=wv(n,e);e.compose(.55,.6,.85),e.R3.toneMappingExposure=1.05,e.sparks(600);let l=Pr(t.ship,t.shipColor||"#e8261c");l.scale.setScalar(.62),n.add(l);let c=l.userData.engines.map(([k,rt,tt,Ct])=>{let bt=new mt(new vn(.17,1.9,14,1,!0).rotateX(Math.PI/2).translate(0,0,.95),new ue({color:new Dt(.3,.8,1.7),transparent:!0,opacity:.7,blending:xn,depthWrite:!1}));return bt.position.set(k,rt,tt),bt.userData.s=Ct,l.add(bt),bt}),h=new mt(new le(1.75,32,24),new Ie({transparent:!0,depthWrite:!1,blending:xn,uniforms:{a:{value:1}},vertexShader:"varying float f;void main(){vec3 n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);f=1.-abs(dot(n,normalize(p.xyz)));gl_Position=projectionMatrix*p;}",fragmentShader:"varying float f;uniform float a;void main(){float k=pow(f,2.4)*a;gl_FragColor=vec4(vec3(.3,.8,1.6)*k,k);}"}));n.add(h);let f=new Wt({color:"#a08c80",roughness:.92,flatShading:!1}),u=[1,2,3].map(k=>ki(k*1.7)),d=new Wt({color:"#7fa8d8",roughness:.25,metalness:.2,emissive:"#1a4a8a",emissiveIntensity:.35}),m=()=>{let k=new ne,rt=new Ve({color:"#5a2a8a",roughness:.3,metalness:.5,clearcoat:1}),tt=new Wt({color:"#2a2438",roughness:.4,metalness:.6}),Ct=new Wt({color:"#fff",emissive:"#ff3a5a",emissiveIntensity:3.5}),bt=(O,pt,z=0,Y=0,gt=0)=>{let Mt=new mt(O,pt);return Mt.position.set(z,Y,gt),k.add(Mt),Mt};bt(new le(.62,24,18).scale(1,.72,1),rt),bt(new ze(.72,.1,10,32).rotateX(Math.PI/2),tt),bt(new le(.24,18,14),Ct,0,.02,.5);for(let O of[-1,1]){let pt=bt(new vn(.26,1.2,4).rotateZ(-O*Math.PI/2).scale(1,.3,1),rt,O*1.1,0,-.1);pt.rotation.z=O*.3,bt(new le(.08,10,8),Ct,O*1.68,.18,-.1)}return k},v=k=>{let rt=k();return rt.visible=!1,n.add(rt),{m:rt,on:0}},g=[...Array(22)].map((k,rt)=>v(()=>new mt(u[rt%3],rt%5===4?d:f))),p=[...Array(6)].map(()=>v(m)),b=new vr(.36).scale(.75,1.25,.75),x=new Ve({color:"#ffd24a",emissive:"#ffae1a",emissiveIntensity:.9,roughness:.08,metalness:.2,clearcoat:1,flatShading:!0}),_=[...Array(26)].map(()=>v(()=>new mt(b,x))),T=60,C=new Vn(new bi(.045,1.1,4,8).rotateX(Math.PI/2),new ue({color:new Dt(.5,2.6,3.4)}),T);C.frustumCulled=!1,n.add(C);let E=[...Array(T)].map(()=>({on:0})),P=24,w=[...Array(P)].map(()=>v(()=>new mt(new le(.26,14,10),new ue({color:new Dt(3.4,.7,1.6)})))),y=130,I=new Vn(new Pe(.03,.03,1),new ue({color:"#9fc0ff",transparent:!0,opacity:.6}),y),q=[...Array(y)].map(()=>[Qt(-26,26),Qt(-15,17),Qt(-130,10)]);I.frustumCulled=!1,n.add(I);let R=ii.map((k,rt)=>{let tt=new ne,Ct=new Dt(k),bt=new mt(new ze(1.75,.13,14,60),new Wt({color:k,emissive:k,emissiveIntensity:1.5,roughness:.3})),O=new mt(new ze(1.95,.05,8,6),new Wt({color:"#dfe6f4",metalness:.8,roughness:.25})),pt=new mt(new Xe(1.7,40),new ue({color:Ct.clone().multiplyScalar(.55),transparent:!0,opacity:.55,side:Me,depthWrite:!1})),z=document.createElement("canvas");z.width=z.height=256;let Y=new tn(z);Y.colorSpace=ke;let gt=new mt(new ce(3.1,3.1),new ue({map:Y,transparent:!0,depthWrite:!1,toneMapped:!1}));return gt.position.z=.06,tt.add(pt,bt,O,gt),tt.visible=!1,n.add(tt),{g:tt,n:O,d:pt,set(Mt){let _t=z.getContext("2d"),jt=String(Mt);_t.clearRect(0,0,256,256),_t.font=`900 ${jt.length<3?140:jt.length<4?112:jt.length<5?86:64}px Rubik,Arial`,_t.textAlign="center",_t.textBaseline="middle",_t.lineWidth=16,_t.lineJoin="round",_t.strokeStyle="rgba(8,12,32,.9)",_t.direction="ltr",_t.strokeText(jt,128,136),_t.fillStyle="#fff",_t.fillText(jt,128,136),Y.needsUpdate=!0}}}),J=new ne,ut=[];{let k=new Ve({color:"#4a3a72",roughness:.38,metalness:.6,clearcoat:.6}),rt=new Wt({color:"#221c34",roughness:.5,metalness:.6}),tt=new ue({color:new Dt(1.2,3,2.2)}),Ct=(O,pt,z=0,Y=0,gt=0)=>{let Mt=new mt(O,pt);return Mt.position.set(z,Y,gt),J.add(Mt),Mt},bt=[[0,1.5],[1.2,1.4],[2.2,.95],[3.6,.5],[5.2,.16],[5.5,-.05],[5.2,-.25],[3.4,-.7],[1.8,-1.2],[0,-1.35]].map(O=>new It(...O));Ct(new Wn(bt,64),k),Ct(new le(1.35,32,20,0,7,0,1.57),new Ve({color:"#0f3a4a",roughness:.05,metalness:.3,clearcoat:1,emissive:"#1ad0a0",emissiveIntensity:.35}),0,1.25,0),Ct(new ze(3.7,.16,10,64).rotateX(Math.PI/2),rt,0,.5,0);for(let O=0;O<28;O++){let pt=O/28*6.283;Ct(new le(.1,10,8),tt,Math.cos(pt)*5.05,.22,Math.sin(pt)*5.05)}for(let O=0;O<16;O++){let pt=O/16*6.283,z=Ct(new Pe(.5,.16,1.3),rt,Math.cos(pt)*2.8,.82,Math.sin(pt)*2.8);z.rotation.y=-pt+Math.PI/2}for(let[O,pt,z]of[[-3,-.15,4.1],[0,-.35,4.9],[3,-.15,4.1]]){let Y=new Wt({color:"#fff",emissive:"#ff3a4a",emissiveIntensity:3}),gt=Ct(new le(.62,22,16),Y,O,pt,z);Ct(new ze(.76,.14,10,28),rt,O,pt,z+.05),ut.push({o:gt,m:Y,hp:0})}J.scale.setScalar(.8),J.visible=!1,n.add(J)}let U={x:0,y:0,tx:0,ty:0,hp:5,coins:0,right:0,asked:0,kills:0,t:0,inv:0,pow:{},phase:"fly",bhp:0,spd:34},wt={triple:"לייזר משולש",shield:"מגן אנרגיה",magnet:"מגנט גבישים",hyper:"מהירות על"},at,St=null,Bt=0,kt=0,$t=0,Tt=0,G=0,st=null,Rt=0,At=0,Gt=k=>{r("tip").hidden=!k,r("tip").firstElementChild.textContent=k||""},$=()=>e.port?3.7:6.2,F=()=>{e.set("co",U.coins);let k=[0,1,2,3,4].map(rt=>`<u class="${rt<U.hp?"":"off"}"></u>`).join("");r("hp").dataset.v!==String(U.hp)&&(r("hp").innerHTML=k,r("hp").dataset.v=U.hp)},X=new fe,N=new fe().makeScale(0,0,0),M=(k,rt)=>{let tt=k.find(Ct=>!Ct.on);return tt?(Object.assign(tt,{on:1},rt),tt.m.visible=!0,tt.m.position.set(rt.x,rt.y,rt.z),tt):null},L=k=>{k.on=0,k.m.visible=!1},et=()=>e.port?2.35:4.3,D=(k,rt,tt=["#ffb04a","#ff6a2a","#fff0c0","#8a7a70"])=>{e.burst(k.x,k.y,k.z,14+rt*14|0,tt,6*rt,.3*rt,3*rt,.8,0,-99),e.noise(.4,.6,220,60)};function V(){if(!(U.inv>0||e.mode!=="play")){if(U.pow.shield>0){U.pow.shield=Math.max(.01,U.pow.shield-3),U.inv=.5,e.tone(700,.25,"sine",0,.12,300);return}U.hp--,U.inv=1.6,At=1,Rt=0,o.bad(),e.noise(.35,.7,300,80),F(),U.hp<=0&&Z(!1)}}function Z(k){U.phase="over",U.win=k,St=null,r("ask").className="ask",r("bs").hidden=!0,Gt(""),e.finish(k?"הגלקסיה ניצלה!":"חוזרים לתחנה",`${U.kills} פגיעות · ${U.coins} מטבעות`,[["לנצח את ספינת האם",k],["להישאר עם 3 לבבות",k&&U.hp>=3],["3 תשובות נכונות",U.right>=3]],{place:k?1:3,coins:U.coins,right:U.right,asked:U.asked,score:U.kills*10+U.coins*2+(k?500:0)+U.right*100})}function lt(){let k=t.ask(3),rt=at[U.asked%4];U.asked++,St={q:k,p:rt,z:-U.spd*8.5},r("ask").className="ask",r("opts").innerHTML=k.v.map((tt,Ct)=>`<i style="--c:${ii[Ct]}">${tt}</i>`).join(""),r("qt").innerHTML=zn(k),Fn(r("qt")),r("pw").textContent="נכון = "+wt[rt],r("ask").offsetWidth,r("ask").classList.add("on"),R.forEach((tt,Ct)=>{tt.set(k.v[Ct]),tt.g.visible=!0}),e.tone(880,.15,"triangle",0,.1)}function ot(){let k=St,rt=R.map((bt,O)=>Math.hypot(U.x-(O-1)*et(),(U.y-.4)*.5)),tt=rt.indexOf(Math.min(...rt)),Ct=k.q.v[tt]===k.q.ans;St=null,t.answer(k.q,Ct,k.q.v[tt]),r("qt").innerHTML=zn(k.q,k.q.ans),Fn(r("qt")),r("ask").classList.replace("on",Ct?"ok":"no"),e.later(()=>{St||(r("ask").className="ask")},Ct?1100:2400),R.forEach((bt,O)=>{O!==tt&&(bt.g.visible=!1)}),e.later(()=>{St||(R[tt].g.visible=!1)},500),Ct?(U.right++,U.pow[k.p]=k.p==="hyper"?5:14,U.hp<5&&U.hp++,o.good(),e.say(wt[k.p]+"!","ok"),e.burst(U.x,U.y,-1,50,[ii[tt],"#fff","#ffd24a"],9,.22,5,.8,0,-99)):(o.bad(),e.say("התשובה: "+k.q.ans,"no")),F()}let A=[9,25,41,57],S=71;return{st:U,get gate(){return St},start(){at=Zn(["triple","shield","magnet","hyper"]),Object.assign(U,{x:0,y:0,tx:0,ty:0,hp:5,coins:0,right:0,asked:0,kills:0,t:0,inv:0,pow:{},phase:"fly",win:!1,spd:34}),St=null;for(let k of[g,p,_,w])k.forEach(L);E.forEach(k=>k.on=0),R.forEach(k=>k.g.visible=!1),J.visible=!1,r("bs").hidden=!0,Bt=1.5,kt=.5,$t=9,st=null,F(),Gt("גוררים את האצבע כדי לטוס. היריות אוטומטיות")},down(k,rt){st=[k,rt,U.tx,U.ty]},move(k,rt){if(!st)return;let tt=2*$()/Math.min(innerWidth,620)*1.35;U.tx=pe(st[2]+(k-st[0])*tt,-$(),$()),U.ty=pe(st[3]-(rt-st[1])*tt,-2.4,3.6),U.t>2&&Gt("")},up(){st=null},get w(){return{rocks:g,drones:p,gems:_,sh:w,boss:J,cores:ut,rings:R,gR:et,W:$}},step(k,rt){let tt=e.t,Ct=rt==="play"&&U.phase!=="over";a.step(k),Ct&&(U.t+=k);for(let Q in U.pow)U.pow[Q]=Math.max(0,U.pow[Q]-(Ct?k:0));let bt=U.pow.hyper>0;U.spd+=((bt?74:U.phase==="boss"?14:34+U.t*.12)-U.spd)*Math.min(1,k*2.5),U.inv=Math.max(0,U.inv-k),U.t>6&&Gt("");let O=U.x,pt=U.y;U.x+=(U.tx-U.x)*Math.min(1,k*11),U.y+=(U.ty-U.y)*Math.min(1,k*11);let z=(U.x-O)/k,Y=(U.y-pt)/k;if(l.position.set(U.x,U.y+Math.sin(tt*2.2)*.06,rt==="end"&&U.win?l.position.z-k*16:0),l.rotation.z+=(pe(-z*.055,-.85,.85)-l.rotation.z)*Math.min(1,k*9),l.rotation.x+=(pe(Y*.03,-.4,.4)-l.rotation.x)*Math.min(1,k*9),l.rotation.y=-l.rotation.z*-.25,l.visible=!(U.inv>0&&Math.sin(tt*34)>.3),c.forEach(Q=>Q.scale.set(Q.userData.s,Q.userData.s,(bt?2.2:1)*(.8+Math.random()*.4))),h.position.copy(l.position),h.visible=U.pow.shield>0,h.material.uniforms.a.value=U.pow.shield<2?.5+.5*Math.sin(tt*16):1,h.scale.setScalar(1+Math.sin(tt*5)*.03),Ct){if(U.phase==="fly"){let Q=St&&St.z>-70;if((Bt-=k)<=0&&(Bt=Qt(.42,.8)*(bt?.5:1)/(1+U.t*.006),!Q&&!(U.asked<4&&A[U.asked]-U.t<1.2))){let Pt=Qt(.55,1.25)+(Math.random()<.12?.8:0),W=$()+1.5;M(g,{x:Math.random()<.35?pe(U.x+Qt(-1.5,1.5),-W,W):Qt(-W,W),y:Qt(-3,4),z:-120,s:Pt,hp:Pt>1.4?3:Pt>.9?2:1,rx:Qt(-1.6,1.6),ry:Qt(-1.6,1.6),hit:0})}if((kt-=k)<=0&&(kt=Qt(2.2,3.4),!Q)){let Pt=Qt(-$()*.85,$()*.85),W=Qt(-1.6,2.8),Ht=Qt(-2,2),j=5;for(let yt=0;yt<j;yt++)M(_,{x:pe(Pt+Math.sin(yt*.6)*Ht,-$(),$()),y:W+Math.cos(yt*.6)*.6,z:-118-yt*3.4})}($t-=k)<=0&&($t=Qt(3.6,5.5),Q||M(p,{x:Qt(-$(),$()),y:Qt(-1,3),z:-115,hp:3,a:Qt(0,6),f:1.4,hit:0})),U.asked<4&&U.t>A[U.asked]&&!St&&lt(),U.t>S&&!St&&(U.phase="boss",J.visible=!0,J.position.set(0,4,-150),ut.forEach(Pt=>{Pt.hp=60,Pt.o.visible=!0}),r("bs").hidden=!1,G=2.5,e.say("לירות באורות האדומים!","no"),[0,1,2].forEach(Pt=>e.tone(180,.3,"sawtooth",Pt*.4,.08,120)))}if(Tt-=k,Tt<=0){Tt=.17;let Q=U.pow.triple>0;for(let Pt of Q?[-1,0,1]:[0])for(let W of[-1,1]){let Ht=E.find(j=>!j.on);Ht&&Object.assign(Ht,{on:1,x:U.x+W*1.37,y:U.y-.12,z:-.6,vx:Pt*13-W*1.7,a:Pt})}e.tone(1300,.07,"square",0,.018,500)}}let gt=[...g,...p].filter(Q=>Q.on&&Q.m.position.z<-2&&Q.m.position.z>-75);E.forEach((Q,Pt)=>{if(!Q.on){C.setMatrixAt(Pt,N);return}if(Q.z-=105*k,Q.x+=Q.vx*k*.55,!Q.a){let W=null,Ht=2.6;for(let j of gt){let yt=j.m.position,Xt=Math.hypot(yt.x-Q.x,yt.y-Q.y);yt.z<Q.z&&yt.z>Q.z-40&&Xt<Ht&&(Ht=Xt,W=yt)}if(U.phase==="boss"){for(let j of ut)if(j.hp>0){j.o.getWorldPosition(yn);let yt=Math.hypot(yn.x-Q.x,yn.y-Q.y);yt<Ht&&(Ht=yt,W=yn.clone())}}W&&(Q.x+=(W.x-Q.x)*k*7,Q.y+=(W.y-Q.y)*k*7)}Q.z<-95&&(Q.on=0);for(let W of gt){let Ht=W.m.position,j=(W.s||1)*1.15+.3;if(W.on&&Math.abs(Ht.z-Q.z)<j+1.4&&Math.hypot(Ht.x-Q.x,Ht.y-Q.y)<j){Q.on=0,W.hp--,W.hit=1,e.burst(Q.x,Q.y,Ht.z+j*.7,4,["#aef4ff","#ffffff"],4,.16,2,.3,0,-99),W.hp<=0&&(L(W),U.kills++,Rt++,D(Ht,W.s||1.1,W.f?["#ff5a8a","#c06aff","#ffffff"]:void 0),(W.f||Math.random()<.5)&&M(_,{x:Ht.x,y:Ht.y,z:Ht.z}));break}}if(Q.on&&U.phase==="boss"){for(let W of ut)if(W.hp>0&&(W.o.getWorldPosition(yn),Math.abs(yn.z-Q.z)<2&&Math.hypot(yn.x-Q.x,yn.y-Q.y)<1)){if(Q.on=0,W.hp--,W.hit=1,e.burst(yn.x,yn.y,yn.z+.7,5,["#ffd0d0","#ff5a5a"],4,.18,2,.35,0,-99),W.hp<=0&&(W.o.visible=!1,D(yn,2,["#ff5a5a","#ffd24a","#ffffff"]),At=.7,U.coins+=15,U.kills++,F(),ut.every(Ht=>Ht.hp<=0))){for(let Ht=0;Ht<7;Ht++)e.later(()=>D({x:J.position.x+Qt(-4,4),y:J.position.y+Qt(-1,1.5),z:J.position.z+3},2.4),Ht*170);e.later(()=>J.visible=!1,1100),w.forEach(L),Z(!0)}break}}C.setMatrixAt(Pt,Q.on?X.makeRotationY(-Q.vx*.005).setPosition(Q.x,Q.y,Q.z):N)}),C.instanceMatrix.needsUpdate=!0;let Mt=U.spd*k;for(let Q of g)if(Q.on){let Pt=Q.m.position;Pt.z+=Mt,Q.m.rotation.x+=Q.rx*k,Q.m.rotation.y+=Q.ry*k,Q.hit=Math.max(0,Q.hit-k*6),Q.m.scale.setScalar(Q.s*(1-Q.hit*.12)),Ct&&Math.abs(Pt.z)<.9&&Math.hypot((Pt.x-U.x)*.85,(Pt.y-U.y)*1.15)<Q.s+.45&&(D(Pt,Q.s),L(Q),bt?U.kills++:V()),Pt.z>12&&L(Q)}for(let Q of p)if(Q.on){let Pt=Q.m.position;Pt.z+=Mt*.62,Pt.x+=Math.sin(tt*1.4+Q.a)*k*2.2,Pt.y+=Math.cos(tt*1.9+Q.a)*k*1.2,Q.m.rotation.z=Math.sin(tt*1.4+Q.a)*.3,Q.hit=Math.max(0,Q.hit-k*6),Q.m.scale.setScalar(1.05-Q.hit*.15),Ct&&(Q.f-=k)<=0&&Pt.z<-22&&(Q.f=2.4,M(w,{x:Pt.x,y:Pt.y,z:Pt.z+1,v:nt(Pt,30)}),e.tone(260,.2,"sawtooth",0,.04,160)),Ct&&Math.abs(Pt.z)<1&&Math.hypot(Pt.x-U.x,Pt.y-U.y)<1.5&&(D(Pt,1.2),L(Q),bt?U.kills++:V()),Pt.z>12&&L(Q)}for(let Q of _)if(Q.on){let Pt=Q.m.position;Pt.z+=Mt,Q.m.rotation.y=tt*3+Pt.z*.1;let W=U.pow.magnet>0?7:1.7,Ht=Math.hypot(Pt.x-U.x,Pt.y-U.y);if(Pt.z>-26&&Ht<W||U.pow.magnet>0&&Pt.z>-40){let j=Math.min(1,k*9);Pt.x+=(U.x-Pt.x)*j,Pt.y+=(U.y-Pt.y)*j}rt==="play"&&Math.abs(Pt.z)<1.2&&Ht<1.7&&(L(Q),U.coins++,o.coin(U.coins%13),e.burst(Pt.x,Pt.y,0,6,["#ffd24a","#fff3b0"],3,.14,2,.4,0,-99),F()),Pt.z>12&&L(Q)}for(let Q of w)if(Q.on){let Pt=Q.m.position;Pt.x+=Q.v[0]*k,Pt.y+=Q.v[1]*k,Pt.z+=Q.v[2]*k,Q.m.scale.setScalar(1+Math.sin(tt*20)*.15),Ct&&Math.abs(Pt.z)<.8&&Math.hypot(Pt.x-U.x,Pt.y-U.y)<.85&&(L(Q),V()),Pt.z>10&&L(Q)}if(St?(St.z+=Mt*(St.z<-40,1),R.forEach((Q,Pt)=>{Q.g.position.set((Pt-1)*et(),.4,St.z),Q.g.scale.setScalar(e.port?.66:1),Q.n.rotation.z=tt*.7,Q.d.material.opacity=.4+.15*Math.sin(tt*3+Pt)}),St.z>-.3&&Ct&&ot()):R.forEach(Q=>{Q.g.visible&&(Q.g.position.z+=Mt,Q.g.scale.multiplyScalar(1+k*1.5))}),J.visible){let Q=J.position;Q.z+=(-34-Q.z)*Math.min(1,k*1.3),Q.x=Math.sin(U.t*.55)*(e.port?1.2:3.4),Q.y=1.3+Math.sin(U.t*.8)*.7,J.rotation.set(.2,Math.sin(U.t*.4)*.12,Math.sin(U.t*.55)*.1);let Pt=0;if(ut.forEach(W=>{Pt+=Math.max(0,W.hp),W.hit=Math.max(0,(W.hit||0)-k*6),W.m.emissiveIntensity=2.4+Math.sin(tt*6)*.8+W.hit*6}),r("bh").style.width=Pt/1.8+"%",Ct&&Q.z>-60&&(G-=k)<=0){G=1.15;let W=ut.filter(Ht=>Ht.hp>0);W.length&&(Qe(W).o.getWorldPosition(yn),M(w,{x:yn.x,y:yn.y,z:yn.z+1,v:nt(yn,17)}),e.tone(220,.25,"sawtooth",0,.05,110))}if(Ct&&(kt-=k)<=0){kt=3;for(let W=0;W<4;W++)M(_,{x:Qt(-$(),$())*.8,y:Qt(-1.5,2.5),z:-30-W*3})}}q.forEach((Q,Pt)=>{Q[2]+=Mt*1.25,Q[2]>10&&(Q[2]-=140,Q[0]=Qt(-26,26),Q[1]=Qt(-15,17)),I.setMatrixAt(Pt,X.makeScale(1,1,.4+U.spd*.05).setPosition(...Q))}),I.instanceMatrix.needsUpdate=!0,e.flow=U.spd*.3,At*=Math.exp(-k*5);let _t=e.port,jt=e.calm?0:At*.25;s.fov+=((_t?66:54)+(bt&&!e.calm?13:0)-s.fov)*Math.min(1,k*3),s.position.set(U.x*.55+Math.sin(tt*50)*jt,1.9+U.y*.5+Math.cos(tt*43)*jt,_t?8.2:7.4),s.rotation.set(0,0,0),s.lookAt(U.x*.42,.7+U.y*.38,-16),s.rotateZ(-l.rotation.z*-.06),s.updateProjectionMatrix()}};function nt(k,rt){let tt=U.x-k.x,Ct=U.y-k.y,bt=Math.hypot(tt,Ct,k.z);return[tt/bt*rt,Ct/bt*rt,-k.z/bt*rt]}}),yn=new B;var us=1.75,ds=38,Tv='<div class="hearts glass" id="hp" aria-label="חיים" style="position:absolute;bottom:18px;right:70px;height:44px;align-items:center"></div><div class="top"><span></span><div class="co glass" aria-label="מטבעות"><span id="co">0</span></div></div><div class="boss" id="bs" hidden><span></span><div><i id="bh" style="background:linear-gradient(90deg,#3ddc84,#ffd24a)"></i></div></div><style>#tip{top:auto!important;bottom:84px}</style><div class="tip2" id="tip"><span class="glass"></span></div>';function Wh(i,t,e=1){let n=Math.sin(t),s=Math.cos(t);i.pose({torso:.24*e,"torso.y":n*.16*e,head:-.12,legL:(n*.95-.28)*e,legR:(-n*.95-.28)*e,legL2:.25+1.35*Math.max(0,-s)*e,legR2:.25+1.35*Math.max(0,s)*e,armL:-n*.95*e,armR:n*.95*e,armL2:-1.45*e,armR2:-1.45*e,"armL.z":-.16,"armR.z":.16,"hips.z":0}),i.J.hips.position.y=.9+Math.abs(s)*.07*e}var wd=(i,t)=>wi(i,t,Tv,e=>{let{scene:n,cam:s,$:r,S:o}=e;n.fog=new Ei("#a4d4b4",40,128),e.sky(as({sky:[[0,"#2f8fd0"],[.32,"#7fd0ee"],[.46,"#d8f2e4"],[.5,"#eefae0"],[.51,"#5d8a4a"],[1,"#24401f"]],sun:[.25,.4,24,"rgba(255,240,170,A)",260],sunCore:"#fffef0",clouds:["#ffffff","#cfe6d8"],nClouds:16,back(O,pt,z,Y){mo(O,pt,Y+6,60,"#5fa890","#a8d8c0",3),mo(O,pt,Y+8,30,"#3f8a5a","#7cc08a",5)}}),.8),n.environmentIntensity=.5,n.backgroundIntensity=.95,e.R3.toneMappingExposure=1.08,n.add(new bn("#f4ffd8","#3a5a2c",.95)),e.sun("#ffe9b0",3.6,[-7,13,5],13,45).target.position.set(0,0,-5),e.compose(.2,.5,1.05),e.sparks(500);let l=We(512,512,(O,pt,z)=>{O.fillStyle="#6d6a58",O.fillRect(0,0,pt,z);for(let Y=0;Y<8;Y++)for(let gt=-1;gt<5;gt++){let Mt=Y%2*52,_t=128+Math.random()*46;O.fillStyle=`rgb(${_t|0},${_t*.95|0},${_t*.76|0})`,O.beginPath(),O.roundRect(gt*104+Mt+4,Y*64+4,96,56,10),O.fill(),Math.random()<.3&&(O.fillStyle="rgba(74,120,46,.5)",O.beginPath(),O.ellipse(gt*104+Mt+20+Math.random()*60,Y*64+30,26,14,Math.random()*3,0,7),O.fill())}for(let Y=0;Y<9e3;Y++)O.fillStyle=Math.random()<.5?"rgba(0,0,0,.08)":"rgba(255,255,230,.08)",O.fillRect(Math.random()*pt,Math.random()*z,3,3)});l.wrapS=l.wrapT=mn,l.repeat.set(1,26);let c=Dn(Fi(zi(256,4,16),6),!1,!0);c.repeat.set(3,70);let h=new mt(new ce(6,156).rotateX(-Math.PI/2),new Wt({map:l,normalMap:c,roughness:.9}));h.position.set(0,0,-62),h.receiveShadow=!0,n.add(h);let f=We(256,256,(O,pt,z)=>{O.fillStyle="#4f8a34",O.fillRect(0,0,pt,z);for(let Y=0;Y<9e3;Y++){let gt=90+Math.random()*90;O.fillStyle=`rgba(${gt*.55|0},${gt|0},${gt*.3|0},.4)`,O.fillRect(Math.random()*pt,Math.random()*z,2,6)}});f.wrapS=f.wrapT=mn,f.repeat.set(20,26);let u=new mt(new ce(120,156).rotateX(-Math.PI/2),new Wt({map:f,roughness:1}));u.position.set(0,-.12,-62),u.receiveShadow=!0,n.add(u);let d=new Wt({vertexColors:!0,roughness:.92}),m=new Wt({vertexColors:!0,roughness:.92,flatShading:!0}),v=kh(),g=new Wt({map:v,alphaTest:.3,side:Me,roughness:.7,vertexColors:!0,emissive:"#2a3a10",emissiveIntensity:.35}),p=[],b=(O,pt,z)=>{for(let Y=0;Y<7;Y++){let gt=new ce(1.5,.5,5,1),Mt=gt.attributes.position;for(let _t=0;_t<Mt.count;_t++){let jt=(Mt.getX(_t)+.75)/1.5;Mt.setY(_t,Mt.getY(_t)*1),Mt.setXYZ(_t,jt*1.35,.75*Math.sin(jt*2.1),Mt.getY(_t))}gt.computeVertexNormals(),p.push(xe(gt,Qe(["#d8ffb0","#b8f090","#ecffc8"])).rotateY(Y/7*6.283+Math.random()).scale(z,z,z).translate(O,-.1,pt))}},x=[ki(2,2),ki(4,2)].map(O=>O.index?O.toNonIndexed():O),_=(O,pt)=>xe(O,pt),T=[0,1,2,3].map(O=>{let pt=new ne,z=[],Y=[],gt=[];p.length=0;for(let Mt of[-1,1]){for(let Q=0;Q<13;Q++)if(Math.random()<.86){let Pt=Qt(.35,.75);z.push(zt(.55,Pt,Qt(1.6,2.7),Qe(["#a8a080","#b5ac8a","#968f70"]),Mt*3.25,Pt/2-.05,-Q*2.92-1))}for(let Q=0;Q<6;Q++)Ja(gt,p,Mt*Qt(5.4,13),-(Q+Math.random())*ds/6,Qt(5.5,9.5));for(let Q=0;Q<10;Q++)b(Mt*Qt(4,9),-Math.random()*ds,Qt(.8,1.7));for(let Q=0;Q<5;Q++){let Pt=x[Q%2].clone(),W=Qt(.5,1.5);Pt.scale(W,W*.8,W).rotateY(Math.random()*6).translate(Mt*Qt(5,14),.1,-Math.random()*ds),Y.push(_(Pt,Qe(["#7d8068","#8a8a72","#6a7058"])))}let _t=-Qt(4,ds-6),jt=Qt(3.4,5.2);z.push(zt(1.1,.4,1.1,"#8c8a70",Mt*4.4,.2,_t),ye(.4,.46,jt,"#a39f82",Mt*4.4,jt/2+.3,_t,10),zt(1.15,.4,1.15,"#8c8a70",Mt*4.4,jt+.4,_t));for(let Q=0;Q<4;Q++)z.push(ye(.475,.475,.1,"#7c7c62",Mt*4.4,.8+Q*jt/4.4,_t,10));for(let Q=0;Q<4;Q++){let Pt=new In(Qt(6,11),2).scale(1,.75,1).translate(Mt*Qt(26,46),-2,-Q*ds/4-4);Y.push(_(Pt.index?Pt.toNonIndexed():Pt,Qe(["#4c8a3a","#5a9a42","#3f7a34"])))}}return pt.add(he(z,d),he(Y,m),he(gt,d),he(p.slice(),g)),pt.position.z=-O*ds+14,n.add(pt),pt}),C=new ne;{let O=[];for(let Y=0;Y<5;Y++)O.push(zt(26-Y*4.4,2.4,14-Y*2.4,Y%2?"#a89f78":"#958e6a",0,1.2+Y*2.4,-9));for(let Y of[-1,1])O.push(zt(1.6,5.2,1.6,"#b5ac84",Y*3.6,2.6,-.6),zt(2,.7,2,"#8c8562",Y*3.6,5.4,-.6));O.push(zt(9.6,1.3,1.9,"#b5ac84",0,6.3,-.6)),C.add(he(O,d));let pt=new mt(new ce(5.8,5.2),new ue({color:new Dt(1.3,.9,.35)}));pt.position.set(0,2.6,-1.4),C.add(pt);let z=new mt(new ce(8,1.1),new Wt({map:We(512,72,Y=>{Y.fillStyle="#b5ac84",Y.fillRect(0,0,512,72),Y.fillStyle="#5a5236",Y.font="900 52px Rubik,Arial",Y.textAlign="center",Y.fillText("+ − מקדש המספרים × ÷",256,54)})}));z.position.set(0,6.3,.37),C.add(z),C.visible=!1,n.add(C)}let E=hs(t.player,{shirt:"#2f9e5a",shorts:"#c9a566",socks:"#8a5a34",num:1,stripe:"#ffd24a",pattern:"sash"})||ls({shirt:"#2f9e5a",shorts:"#c9a566",num:"1"}),P=E.userData;n.add(E),E.rotation.y=Math.PI;let w=new mt(new le(1.15,28,20),new Ie({transparent:!0,depthWrite:!1,blending:xn,vertexShader:"varying float f;void main(){vec3 n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);f=1.-abs(dot(n,normalize(p.xyz)));gl_Position=projectionMatrix*p;}",fragmentShader:"varying float f;void main(){float k=pow(f,2.4);gl_FragColor=vec4(vec3(.3,.8,1.6)*k,k);}"}));n.add(w);let y=new ne;{let O=new Wt({color:"#ffffff",emissive:"#ffe9a8",emissiveIntensity:.7,roughness:.5,side:Me});for(let pt of[-1,1]){let z=new ne;z.userData.k=1;for(let Y=0;Y<6;Y++){let gt=new mt(new le(.5,12,8).scale(1,.16,.06).translate(.5,0,0),O);gt.rotation.z=.75-Y*.3,gt.scale.setScalar(1.25-Y*.13),z.add(gt)}z.scale.set(pt*.72,.72,.72),z.position.set(pt*.08,1.32,.2),y.add(z)}n.add(y)}let I=new mt(ki(3,4),new Wt({color:"#a87f55",roughness:.95,normalMap:c}));I.scale.setScalar(2.15),I.castShadow=!0,n.add(I);let q="#7a5232",R=()=>he([ye(.36,.36,1.7,q,0,0,0,14).rotateZ(Math.PI/2).translate(0,.36,0),ye(.27,.27,1.72,"#d8b07a",0,0,0,14).rotateZ(Math.PI/2).translate(0,.36,0),...[-.5,.05,.55].map(O=>ye(.385,.385,.1,"#5f9a3a",0,0,0,14).rotateZ(Math.PI/2).translate(O,.36,0))],d),J=()=>{let O=he([zt(1.6,.22,.7,"#6d6a58",0,.11,0),zt(1.35,.08,.5,"#2a1c14",0,.24,0)],d),pt=new ue({color:new Dt(3,1.1,.25),transparent:!0,opacity:.85,blending:xn,depthWrite:!1});for(let z=0;z<5;z++){let Y=new mt(new vn(.17,.75,9).translate(0,.37,0),pt);Y.position.set(-.55+z*.27,.22,z%2*.16-.08),O.add(Y)}return O},ut=()=>he([zt(.22,2.6,.5,"#8c8a70",-.88,1.3,0),zt(.22,2.6,.5,"#8c8a70",.88,1.3,0),zt(2,.95,.55,"#a39f82",0,1.72,0),zt(1.5,.1,.6,"#d2452a",0,1.42,0),zt(1.5,.1,.6,"#ffd24a",0,2,0),...[-.5,0,.5].map(O=>ye(.05,.09,.3,"#5f9a3a",O,1.14,0,6))],d),U=()=>he([zt(1.35,.35,1.35,"#8c8a70",0,.17,0),ye(.5,.56,2.3,"#a39f82",0,1.4,0,12),zt(1.25,.35,1.25,"#7c7c62",0,2.65,0),ye(.58,.58,.16,"#5f9a3a",0,1.1,0,12),ye(.56,.56,.1,"#d2452a",0,1.9,0,12)],d),wt=O=>{let pt=O();return pt.visible=!1,pt.traverse(z=>{z.isMesh&&(z.castShadow=!0)}),n.add(pt),{m:pt,on:0}},at={log:[...Array(9)].map(()=>wt(R)),fire:[...Array(6)].map(()=>wt(J)),gate:[...Array(7)].map(()=>wt(ut)),pill:[...Array(9)].map(()=>wt(U))},St=70,Bt=new Vn(new be(.27,.27,.07,20).rotateX(Math.PI/2),new Wt({color:"#ffc62e",metalness:.85,roughness:.22,emissive:"#ff9a00",emissiveIntensity:.35}),St),kt=[...Array(St)].map(()=>({on:0}));Bt.frustumCulled=!1,n.add(Bt);let $t=new fe,Tt=new fe().makeScale(0,0,0),G=ii.map(O=>{let pt=new ne,z=new mt(new ze(.8,.1,12,44),new Wt({color:O,emissive:O,emissiveIntensity:1.1})),Y=new mt(new Xe(.78,36),new ue({color:new Dt(O).multiplyScalar(.75),transparent:!0,opacity:.8,side:Me})),gt=document.createElement("canvas");gt.width=gt.height=256;let Mt=new tn(gt);Mt.colorSpace=ke;let _t=new mt(new ce(1.5,1.5),new ue({map:Mt,transparent:!0,toneMapped:!1,fog:!1}));return _t.position.z=.07,z.position.y=Y.position.y=_t.position.y=1.15,pt.add(z,Y,_t),pt.visible=!1,n.add(pt),{g:pt,set(jt){let Q=gt.getContext("2d"),Pt=String(jt);Q.clearRect(0,0,256,256),Q.direction="ltr",Q.font=`900 ${Pt.length<3?150:Pt.length<4?118:Pt.length<5?90:66}px Rubik,Arial`,Q.textAlign="center",Q.textBaseline="middle",Q.fillStyle="#fff",Q.lineWidth=14,Q.lineJoin="round",Q.strokeStyle="rgba(8,12,32,.85)",Q.strokeText(Pt,128,136),Q.fillText(Pt,128,136),Mt.needsUpdate=!0}}}),st={magnet:"מגנט מטבעות",shield:"מגן",fly:"כנפיים",dbl:"מטבעות כפולים"},Rt=[10,27,44,61],At=76,$=Object.assign({},{}),F,X=null,N=null,M=0,L=0,et=0,D={lane:1,x:0,y:0,vy:0,sl:0,hp:3,coins:0,right:0,asked:0,t:0,inv:0,pow:{},spd:0,dist:0,over:0,stum:9},V=O=>{r("tip").hidden=!O,r("tip").firstElementChild.textContent=O||""},Z=()=>{e.set("co",D.coins),r("hp").dataset.v!==String(D.hp)&&(r("hp").innerHTML=[0,1,2].map(O=>`<u class="${O<D.hp?"":"off"}"></u>`).join(""),r("hp").dataset.v=D.hp),r("bh").style.width=Math.min(100,D.t/At*100)+"%"},lt=(O,pt,z)=>{let Y=at[O].find(gt=>!gt.on);Y&&(Y.on=1,Y.k=O,Y.lane=pt,Y.z=z,Y.m.visible=!0,Y.hit=0,Y.m.position.set((pt-1)*us,0,z))},ot=(O,pt,z)=>{let Y=kt.find(gt=>!gt.on);Y&&Object.assign(Y,{on:1,x:O,y:pt,z})};function A(O){let pt=Math.min(1,D.t/50),z=Math.random(),Y=Math.floor(Math.random()*3),gt=(Mt,_t)=>{for(let jt=0;jt<6;jt++)ot((Mt-1)*us,_t?.75+Math.max(0,1.3-((jt-2.5)*.55)**2):.75,O+(2.5-jt)*1.35)};if(z<.3){for(let Mt=0;Mt<3;Mt++)Mt!==Y&&Math.random()<.55+pt*.4&&lt("pill",Mt,O);gt(Y)}else if(z<.55){let Mt=Qe(["log","fire"]);for(let _t=0;_t<3;_t++)(pt>.35||_t!==Y)&&lt(Mt,_t,O);gt(pt>.35?Y:(Y+1)%3,1)}else if(z<.8){for(let Mt=0;Mt<3;Mt++)(pt>.35||Mt!==Y)&&lt("gate",Mt,O);for(let Mt=0;Mt<6;Mt++)ot((Y-1)*us,.55,O+(2.5-Mt)*1.35)}else{let Mt=Zn(["log","gate","pill"]);Mt.forEach((_t,jt)=>lt(_t,jt,O)),gt(Mt.indexOf("log"),1)}}function S(O){if(!(D.inv>0)){if(D.pow.shield>0){D.pow.shield=0,D.inv=1,e.burst(D.x,1,0,30,["#7fe0ff","#ffffff"],6,.16,3),e.tone(700,.25,"sine",0,.12,300);return}D.hp--,D.inv=1.8,D.stum=0,et=1,o.bad(),e.noise(.4,.8,200,60),e.burst(D.x,.7,-.5,26,O.k==="fire"?["#ff7a1c","#ffd23a"]:["#c9b48a","#8c7a5a","#ffffff"],5,.2,4),Z(),D.hp<=0?nt(!1):e.say("הסלע מתקרב!","no")}}function nt(O){D.over||(D.over=1,D.win=O,D.et=0,X=null,r("ask").className="ask",r("bs").hidden=!0,V(""),G.forEach(pt=>pt.g.visible=!1),e.finish(O?"הגעת למקדש!":"הסלע תפס אותך",`${Math.round(D.dist)} מטר · ${D.coins} מטבעות`,[["להגיע למקדש",O],["לסיים עם כל הלבבות",O&&D.hp===3],["3 תשובות נכונות",D.right>=3]],{place:O?1:3,coins:Math.round(D.coins*.8),right:D.right,asked:D.asked,score:Math.round(D.dist)+D.coins*3+D.right*100}))}function k(){let O=t.ask(3),pt=F[D.asked%4];D.asked++,X={q:O,p:pt,z:-D.spd*7.6},r("ask").className="ask",r("opts").innerHTML=O.v.map((z,Y)=>`<i style="--c:${ii[Y]}">${z}</i>`).join(""),r("qt").innerHTML=zn(O),Fn(r("qt")),r("pw").textContent="נכון = "+st[pt],r("ask").offsetWidth,r("ask").classList.add("on"),G.forEach((z,Y)=>{z.set(O.v[Y]),z.g.visible=!0}),e.tone(880,.15,"triangle",0,.1);for(let z in at)at[z].forEach(Y=>{Y.on&&Math.abs(Y.z-X.z)<15&&(Y.on=0,Y.m.visible=!1)});M=Math.max(M,-X.z+14)}function rt(){let O=X,pt=pe(Math.round(D.x/us+1),0,2),z=O.q.v[pt]===O.q.ans;if(X=null,t.answer(O.q,z,O.q.v[pt]),r("qt").innerHTML=zn(O.q,O.q.ans),Fn(r("qt")),r("ask").classList.replace("on",z?"ok":"no"),e.later(()=>{X||(r("ask").className="ask")},z?1100:2400),e.later(()=>{X||G.forEach(Y=>Y.g.visible=!1)},350),z){if(D.right++,D.pow[O.p]=O.p==="fly"?5.5:12,D.hp<3&&D.hp++,O.p==="fly")for(let Y=0;Y<26;Y++)ot((Math.round(1+Math.sin(Y*.42)*1.2)-1)*us,3.3,-14-Y*2.6);o.good(),e.say(st[O.p]+"!","ok"),e.burst(D.x,1.2,-.4,40,[ii[pt],"#fff","#ffd24a"],6,.16,4)}else o.bad(),e.say("התשובה: "+O.q.ans,"no");Z()}let tt=()=>{D.y<=.02&&!(D.pow.fly>0)&&(D.vy=7.7,D.sl=0,e.tone(330,.2,"sine",0,.1,660))},Ct=()=>{D.pow.fly>0||(D.y>.1&&(D.vy=-12),D.sl=.72,e.noise(.3,.3,900,300))},bt=O=>{let pt=pe(D.lane+O,0,2);pt!==D.lane&&(D.lane=pt,e.tone(500,.08,"triangle",0,.06,700))};return e.on("keydown",O=>{if(e.mode!=="play")return;let pt={ArrowLeft:()=>bt(-1),ArrowRight:()=>bt(1),ArrowUp:tt," ":tt,ArrowDown:Ct}[O.key];pt&&(O.preventDefault(),pt())}),{st:D,get gate(){return X},P:at,side:bt,jump:tt,slide:Ct,start(){F=Zn(["magnet","shield","fly","dbl"]),Object.assign(D,{lane:1,x:0,y:0,vy:0,sl:0,hp:3,coins:0,right:0,asked:0,t:0,inv:0,pow:{},spd:11,dist:0,over:0,win:!1,stum:9,et:0}),X=null;for(let O in at)at[O].forEach(pt=>{pt.on=0,pt.m.visible=!1});kt.forEach(O=>O.on=0),G.forEach(O=>O.g.visible=!1),C.visible=!1,M=13,E.visible=!0;for(let O of[-88])A(O);r("bs").hidden=!1,Z(),r("hp").dataset.v="",Z(),V("מחליקים: ימינה ושמאלה, למעלה קפיצה, למטה גלישה")},down(O,pt){N=[O,pt]},move(O,pt){if(!N)return;let z=O-N[0],Y=pt-N[1];Math.max(Math.abs(z),Math.abs(Y))<30||(Math.abs(z)>Math.abs(Y)?(bt(Math.sign(z)),N=[O,pt]):(Y<0?tt():Ct(),N=null))},up(){N=null},step(O,pt){let z=e.t,Y=pt==="play"&&!D.over,gt=Y||pt==="count";Y&&(D.t+=O,D.t>4.5&&V(""));for(let j in D.pow)Y&&(D.pow[j]=Math.max(0,D.pow[j]-O));D.stum+=O,D.inv=Math.max(0,D.inv-O),D.over&&(D.et+=O);let Mt=pt==="count"?11:D.over?D.win&&D.et<.8?8:0:(13+D.t*.11)*(D.stum<.7?.55:1);D.spd+=(Mt-D.spd)*Math.min(1,O*(D.over?6:3));let _t=D.spd*O;Y&&(D.dist+=_t),l.offset.y+=_t/6,c.offset.y+=_t*70/156,f.offset.y+=_t*26/156;for(let j of T)j.position.z+=_t,j.position.z>ds+12&&(j.position.z-=ds*4);Y&&(M-=_t,M<=0&&(!(D.asked<4&&Rt[D.asked]-D.t<1)&&D.t<At-7&&A(-92),M=pe(15.5-D.t*.04,12,16)*(1+(D.spd-13)*.02)),D.asked<4&&D.t>Rt[D.asked]&&!X&&k(),D.t>At-6&&!C.visible&&(C.visible=!0,C.position.set(0,0,-D.spd*6.4-4))),C.visible&&(C.position.z+=_t,Y&&C.position.z>-20&&nt(!0));let jt=D.pow.fly>0;D.x+=((D.lane-1)*us-D.x)*Math.min(1,O*13),jt?(D.y+=(2.6+Math.sin(z*3)*.12-D.y)*Math.min(1,O*4),D.vy=0):(D.vy-=21*O,D.y+=D.vy*O,D.y<=0&&(D.vy<-4&&e.burst(D.x,.1,0,6,["#c9b48a","#e8dcc0"],2.5,.14,1),D.y=0,D.vy=0)),D.sl=Math.max(0,D.sl-O);for(let j in at)for(let yt of at[j])yt.on&&(yt.z+=_t,yt.m.position.z=yt.z,j==="fire"&&yt.m.children.forEach((Xt,Zt)=>Xt.scale.set(1,.75+Math.sin(z*13+Zt*2)*.3,1)),Y&&!yt.hit&&Math.abs(yt.z)<.55&&Math.abs(yt.m.position.x-D.x)<.95&&((j==="log"?D.y>.5:j==="fire"?D.y>.42:j==="gate"?D.sl>0&&D.y<.3||D.y>2.3:D.y>2.4)||(yt.hit=1,S(yt))),yt.z>9&&(yt.on=0,yt.m.visible=!1));kt.forEach((j,yt)=>{if(!j.on){Bt.setMatrixAt(yt,Tt);return}j.z+=_t;let Xt=j.y-(D.y+(D.sl>0?.5:.95));if(D.pow.magnet>0&&j.z>-11&&j.z<1){let Zt=Math.min(1,O*10);j.x+=(D.x-j.x)*Zt,j.y+=(D.y+1-j.y)*Zt}gt&&Math.abs(j.z)<.75&&Math.abs(j.x-D.x)<.85&&Math.abs(Xt)<1.15&&(j.on=0,D.coins+=D.pow.dbl>0?2:1,o.coin(D.coins%13),e.burst(j.x,j.y,0,5,["#ffd24a","#fff3b0"],2.5,.12,2,.35),Z()),j.z>5&&(j.on=0),Bt.setMatrixAt(yt,j.on?$t.makeRotationY(z*3.5+j.z*.3).setPosition(j.x,j.y,j.z):Tt)}),Bt.instanceMatrix.needsUpdate=!0,X?(X.z+=_t,G.forEach((j,yt)=>{j.g.position.set((yt-1)*us,D.pow.fly>0?2.2:0,X.z)}),X.z>-.2&&Y&&rt()):G.forEach(j=>{j.g.visible&&(j.g.position.z+=_t)}),Y&&(r("bh").style.width=Math.min(100,D.t/At*100)+"%"),L+=O*(5+D.spd*.62),E.position.set(D.x,D.y,0),E.rotation.set(0,Math.PI,0);let Q=pe(((D.lane-1)*us-D.x)*.35,-.4,.4);if(E.visible=!(D.inv>0&&D.stum>.5&&Math.sin(z*34)>.4),w.visible=D.pow.shield>0,w.position.set(D.x,D.y+.95,0),y.visible=jt,y.position.set(D.x,D.y,0),y.children.forEach((j,yt)=>{j.rotation.y=(yt?-1:1)*(.25+Math.sin(z*9)*.3)}),D.over&&!D.win&&D.et>.15){let j=Math.min(1,D.et*3);E.rotation.x=1.45*j,E.position.y=.12*j,P.J.hips.position.y=.92,P.pose({torso:0,armL:-2.7*j,armR:-2.7*j,"armL.z":-.3,"armR.z":.3,armL2:-.2,armR2:-.2,legL:.1,legR:-.05,legL2:.1,legR2:.4})}else if(D.over&&D.win&&D.et>.9){let j=Math.abs(Math.sin(z*5.5));E.rotation.y=0,P.J.hips.position.y=.92+j*.25,P.pose({torso:0,"torso.y":0,head:0,armL:0,armR:0,"armL.z":-2.5-j*.2,"armR.z":2.5+j*.2,armL2:-.2,armR2:-.2,legL:0,legR:0,legL2:.1+j*.5,legR2:.1+j*.5}),Math.random()<O*12&&!e.calm&&e.burst(Qt(-2.5,2.5),4,Qt(-1,1),6,["#ff5a36","#7a4dff","#0f86f0","#ffc130","#ffffff"],2.5,.12,1,1.8,3)}else if(jt)P.J.hips.position.y=.92,P.pose({torso:.5,"torso.y":0,head:-.4,armL:.3,armR:.3,"armL.z":-1.2,"armR.z":1.2,armL2:-.1,armR2:-.1,legL:.5+Math.sin(z*5)*.15,legR:.6-Math.sin(z*5)*.15,legL2:.5,legR2:.3});else if(D.sl>0&&D.y<.3){let j=Math.min(1,(.72-D.sl)*9,D.sl*9);P.J.hips.position.y=.92-.66*j,P.pose({torso:-.75*j,"torso.y":0,head:.45*j,legL:-1.45*j,legR:-1.15*j,legL2:.12,legR2:1.2*j,armL:.9*j,armR:.5*j,armL2:-.3,armR2:-.3,"armL.z":-.5,"armR.z":.7}),Math.random()<O*40&&e.burst(D.x,.1,.4,2,["#c9b48a","#e8dcc0"],1.5,.16,1)}else D.y>.05?(P.J.hips.position.y=.92,P.pose({torso:.15,"torso.y":0,head:0,legL:-1.25,legR:.55,legL2:1.15,legR2:1,armL:.9,armR:-1.5,armL2:-.6,armR2:-.7,"armL.z":-.45,"armR.z":.45})):(Wh(P,L,D.stum<.6?.55:1),D.stum<.6&&P.pose({torso:.7,armL:-1.3,armR:-1.1}),E.rotation.y=Math.PI-Q);E.rotation.z=-Q*.25;let Pt=pt==="count"?7.4-Math.max(0,1.2-z%99)*0:D.over&&!D.win?Math.max(-4,13-D.et*9):D.stum<2?5.2+D.stum*3:14;I.position.z+=(Pt-I.position.z)*Math.min(1,O*(pt==="count"?20:4)),I.position.x+=((D.over?3.2:D.x*.5)-I.position.x)*Math.min(1,O*2),I.position.y=1.95+Math.abs(Math.sin(z*5))*.14,I.rotation.x-=(D.over&&!D.win?9:D.spd)*O/2.1,I.visible=!(D.over&&D.win),!D.over&&(pt==="count"||D.stum<2)&&Math.random()<O*22&&e.burst(I.position.x+Qt(-1.4,1.4),.15,I.position.z-1,2,["#c9b48a","#8c7a5a"],2.5,.24,2),e.flow=_t/O||0,et*=Math.exp(-O*5);let W=e.port,Ht=e.calm?0:et*.2;if(pt==="count")s.fov=W?56:44,s.position.set(1.1,1.35,W?-4:-4.4),s.lookAt(0,1.55,3);else if(D.over){s.fov+=((W?52:44)-s.fov)*Math.min(1,O*3);let j=D.win;s.position.lerp(Rv.set(j?.6:2.2,j?1.6:2.4,j?4.4:4.6),Math.min(1,O*3)),s.lookAt(D.x*.7,j?1.2:.7,0)}else s.fov+=((W?64:52)+(D.spd-13)*.7-s.fov)*Math.min(1,O*3),s.position.set(D.x*.62+Math.sin(z*47)*Ht,3.05+D.y*.45+Math.cos(z*41)*Ht,W?5.5:5.2),s.lookAt(D.x*.5,1.15+D.y*.42,-6);s.updateProjectionMatrix()}}},e=>cs([e.player])),Rv=new B;var $e=i=>new Wt(i),mi=["race","space","penalty","basket","jungle","hockey"],Av={race:["#1f9be0","#8fe0f2","#ffe9b8"],space:["#0b0e3a","#3a2a8a","#c05ab0"],penalty:["#1c4fb8","#5fa8ef","#c4f0d8"],basket:["#5a48b8","#ee7f8a","#ffd08a"],jungle:["#1f8fa8","#8fd8b0","#f0f4b8"],hockey:["#140a3a","#4a1f9a","#c0409a"]};function Dr(i,t){let e=new ne,n=72,s=7,r=[],o=[],a=[],l=new Dt(i),c=l.clone().multiplyScalar(.8),h=new Dt("#8a5f42"),f=new Dt("#5a3f3a"),u=new Dt,d=x=>3.25+Math.sin(x*3+t)*.16+Math.sin(x*7+t*2)*.09;for(let x=0;x<=s;x++)for(let _=0;_<=n;_++){let T=_/n*6.2832,C=x/s,E=x===0?d(T):x===1?d(T)*1.035:d(T)*(1-C**1.35)*(1+.13*Math.sin(T*9+x*2.3+t)+.07*Math.sin(T*17+x)),P=x===0?0:x===1?-.16:x===2?-.42-.13*Math.sin(T*11+t):-.4-C**1.1*3.3-.2*Math.sin(T*5+x*2);r.push(Math.cos(T)*E,P,Math.sin(T)*E),u.copy(x<2?l:x===2?c:h).lerp(f,x>2?(x-2)/5*.8+.1*Math.sin(T*13+x):0),o.push(u.r,u.g,u.b)}for(let x=0;x<s;x++)for(let _=0;_<n;_++){let T=x*(n+1)+_,C=T+n+1;a.push(T,T+1,C,C,T+1,C+1)}let m=new Se;m.setAttribute("position",new de(r,3)),m.setAttribute("color",new de(o,3)),m.setIndex(a);let v=m.toNonIndexed();v.computeVertexNormals();let g=new mt(v,$e({vertexColors:!0,roughness:.95,side:Me}));g.receiveShadow=!0,e.add(g);let p=new ln;for(let x=0;x<=n;x++){let _=x/n*6.2832,T=d(_);x?p.lineTo(Math.cos(_)*T,-Math.sin(_)*T):p.moveTo(T,0)}let b=new mt(new Ls(p).rotateX(-Math.PI/2),$e({color:i,roughness:.95}));return b.receiveShadow=!0,b.position.y=.005,e.add(b),e}var Le=(i,t,e=0,n=0,s=0,r=0,o=1)=>(t.position.set(e,n,s),t.rotation.y=r,t.scale.setScalar(o),t.traverse(a=>{a.isMesh&&(a.castShadow=!0)}),i.add(t),t),Bs=()=>he([[0,.2,0,.3],[.26,.14,.08,.2],[-.22,.13,.12,.18]].map(([i,t,e,n],s)=>xe(new In(n,2),["#2f9a4a","#38ad55","#28863f"][s]).translate(i,t,e)),$e({vertexColors:!0,roughness:.95})),qh=()=>he([ye(.05,.09,.7,"#7a5030",0,.35,0,8),...[[0,.95,0,.4],[.25,.75,.1,.28],[-.24,.78,-.05,.27],[.02,1.25,0,.27]].map(([i,t,e,n],s)=>xe(new In(n,2),["#2e9c4c","#3bb35c","#27823e","#4cc26a"][s]).translate(i,t,e))],$e({vertexColors:!0,roughness:.95})),Oi=(i,t,e,n=0,s=0)=>{let r=new mt(i.rotateX(-Math.PI/2),$e({color:t,roughness:.8}));return r.position.set(n,e,s),r.receiveShadow=!0,r},il=(i,t,e)=>hs(i,t)||ls(e),Sd={race(i){let t=Dr("#4fb254",1);t.add(Oi(new fi(1.42,2.78,80),"#f4f4f4",.012),Oi(new fi(1.5,2.7,80),"#474d5c",.02));let e=he([...Array(44)].map((c,h)=>xe(new fi(2.7,2.86,3,1,h/44*6.2832,6.2832/44),h%2?"#e8361c":"#ffffff").rotateX(-Math.PI/2).translate(0,.024,0)).concat([...Array(22)].map((c,h)=>xe(new fi(2.08,2.13,3,1,h/22*6.2832,.15),"#ffffff").rotateX(-Math.PI/2).translate(0,.026,0))),$e({vertexColors:!0}),!1);t.add(e);let n=We(128,32,c=>{for(let h=0;h<16;h++)for(let f=0;f<4;f++)c.fillStyle=(h+f)%2?"#fff":"#15171d",c.fillRect(h*8,f*8,8,8)}),s=new ne;s.add(he([ye(.05,.06,1.35,"#dfe6f0",1.4,.68,0,10),ye(.05,.06,1.35,"#dfe6f0",2.8,.68,0,10)],$e({vertexColors:!0})));let r=new mt(new Pe(1.56,.34,.07),$e({map:n}));r.position.set(2.1,1.38,0),s.add(r),Le(t,s,0,0,0,-.5);let o=sl();Le(t,o,-.35,0,-.35,.4,.34),Le(t,Bs(),.55,0,.35,1,1),Le(t,Bs(),.1,0,.75,2,.7);let a=Le(t,is(i.color,{rim:i.rims?"#ffc130":void 0,plate:"GO"}),0,0,0,0,.3),l=Le(t,is("#1e6fe8",{simple:!0}),0,0,0,0,.3);return t.userData.tick=c=>{for(let[h,f]of[[a,c*.9+1.4],[l,c*.9+3.6+Math.sin(c*.5)*.4]])h.position.set(Math.cos(f)*2.1,.03,Math.sin(f)*2.1),h.rotation.y=-f+Math.PI},t.userData.color=c=>a.userData.setColor&&a.userData.setColor(c),t},space(i){let t=Dr("#7a6aa8",2),e=[[-1.7,1.2,.5],[1.9,-.9,.38],[-.7,-2,.42]];for(let[c,h,f]of e){let u=new mt(new ze(f,.09,8,28).rotateX(-Math.PI/2),$e({color:"#8a7ab8",roughness:1}));u.position.set(c,.02,h),t.add(u,Oi(new Xe(f*.92,24),"#54467e",.014,c,h))}let n=he([ye(1.15,1.3,.16,"#3a4460",0,.08,0,40),ye(.95,.95,.03,"#e8ecf4",0,.17,0,40),ye(.8,.8,.04,"#3a4460",0,.175,0,40)],$e({vertexColors:!0,metalness:.4,roughness:.4}));Le(t,n);let s=Le(t,Pr(i.ship,i.shipColor||"#e8261c"),0,1.2,0,2.5,.62),r=new Ve({color:"#5fe0ff",emissive:"#1aa0ff",emissiveIntensity:.8,roughness:.1,flatShading:!0});[[-2.1,.1,-.6,.9],[-2.35,.05,-.2,.6],[2.2,.05,.7,.8],[2,0,1.15,.55],[.9,0,2.3,.6]].forEach(([c,h,f,u],d)=>{let m=Le(t,new mt(new vr(.32).scale(.6,1.7,.6).translate(0,.4,0),r),c,h,f,d,u);m.rotation.z=(d%3-1)*.25});let o=new ne,a=$e({color:"#a08c80",roughness:.95}),l=[ki(2,3),ki(5,3)];return[0,1,2,3,4].forEach(c=>{let h=new mt(l[c%2],a),f=c*1.257;h.position.set(Math.cos(f)*3.7,1.7+Math.sin(c*2)*.5,Math.sin(f)*3.7),h.scale.setScalar(.16+c%3*.08),h.castShadow=!0,o.add(h)}),t.add(o),t.userData.tick=c=>{s.position.y=1.25+Math.sin(c*1.5)*.16,s.rotation.set(Math.sin(c*1.1)*.08,2.5+Math.sin(c*.5)*.3,Math.sin(c*.9)*.12),o.rotation.y=c*.16},t},penalty(i){let t=Dr("#3fae4c",3),e=$e({color:"#ffffff"});for(let l=-2;l<=2;l++)l%2&&t.add(Oi(new ce(4.6-Math.abs(l)*.3,1),"#37a045",.01,0,l*1));let n=(l,c,h,f)=>t.add(Oi(new ce(l,c),"#ffffff",.018,h,f));n(4.8,.06,0,-1.7),n(3.4,.06,0,.1),n(.06,1.8,-1.7,-.8),n(.06,1.8,1.7,-.8);let s=Le(t,tl(7.4,2.6,2),0,0,-1.7,0,.42),r=Le(t,il(i.player==="omer"?"noam":"omer",{shirt:"#ffc130",shorts:"#23283a",gloves:"#ff5a36",socks:"#ffc130",num:1,ink:"#23283a"},{shirt:"#ffc130",shorts:"#23283a",gloves:"#ff5a36",socks:"#ffc130"}),0,0,-1.5,0,.72),o=Le(t,il(i.player,{shirt:"#ff4a2e",shorts:"#ffffff",socks:"#ff4a2e",num:10},{shirt:"#ff4a2e",shorts:"#ffffff",num:"10",stripe:"#ffffff",socks:"#ff4a2e"}),-.75,0,1.75,2.75,.78),a=Le(t,new mt(new le(.17,28,20),$e({map:Ka(),roughness:.4})),-.2,.17,1.3);return Le(t,qh(),-2.6,0,-.6,0,.9),Le(t,qh(),2.65,0,-.2,2,.75),Le(t,Bs(),2.2,0,1.6,1,.9),t.userData.tick=l=>{let c=l%3.4,h=Math.floor(l/3.4)%2?1:-1;if(r.userData.pose({torso:.25,head:-.2,legL:-.35,legR:-.35,legL2:.6,legR2:.6,"legL.z":-.2,"legR.z":.2,"armL.z":-.8,"armR.z":.8}),c<2){a.position.y=.17+Math.abs(Math.sin(l*5))*.32,a.position.set(-.45,a.position.y,1.38),r.position.set(Math.sin(l*2.2)*.35,0,-1.5),r.userData.J.hips.rotation.z=0;let f=Math.sin(l*5);o.userData.pose({legR:-.5-f*.25,legR2:.5,"armL.z":-.5,"armR.z":.5,legL:.05,legL2:.1,torso:.05})}else{let f=pe((c-2)/.5,0,1);a.position.set(-.45+(h*1.15+.45)*f,.17+.62*f+Math.sin(f*3.14)*.3,1.38-3.55*f),a.rotation.x-=.3,o.userData.pose({legR:c<2.3?-1.4:-.1,legR2:.1,"armL.z":c>2.5?-2.7:-.7,"armR.z":c>2.5?2.7:.7}),r.position.x=-h*.5*f,r.userData.J.hips.rotation.z=h*f}},t},basket(i){let t=Dr("#e8743a",4);t.add(Oi(new Xe(2.95,64),"#2f63d6",.012),Oi(new Xe(2.3,64,Math.PI*.96,Math.PI*1.08),"#ffffff",.016,0,-1.35),Oi(new Xe(2.24,64,Math.PI*.96,Math.PI*1.08),"#ff7a3a",.02,0,-1.35),Oi(new ce(1.5,1.9),"#ffc83a",.024,0,-.45));let e=Le(t,Qa(.3),0,2.15,-1.2,0,.95);Le(t,he([ye(.08,.11,2.5,"#27304a",0,1.25,-2.35,12),zt(.6,.16,.6,"#e8481c",0,.08,-2.35)],$e({vertexColors:!0,metalness:.3,roughness:.5})));let n=Le(t,il(i.player,{shirt:"#7a4dff",shorts:"#7a4dff",socks:"#ffffff",num:7,stripe:"#ffc130",pattern:"sash"},{shirt:"#7a4dff",shorts:"#ffffff",num:"7",stripe:"#ffc130"}),.75,0,1.35,3.5,.8),s=Le(t,new mt(new le(.17,28,20),$e({map:ja(),roughness:.6})),0,1,0);return Le(t,qh(),-2.65,0,.3,1,.8),Le(t,Bs(),2.5,0,-.6,1,.9),Le(t,he([zt(1.2,.07,.3,"#c98a4a",0,.32,0),zt(.07,.32,.26,"#39415a",-.45,.16,0),zt(.07,.32,.26,"#39415a",.45,.16,0)],$e({vertexColors:!0})),-1.9,0,1.7,.7),t.userData.tick=r=>{let o=r%3;if(o<1.6){let a=Math.abs(Math.cos(o/1.6*Math.PI*3));s.position.set(.45,.17+a*.55,1.1),n.userData.pose({torso:.15,armL:-.7-(1-a)*.25,armL2:-.35,armR:0,"armR.z":.3,legL2:.15,legR2:.15})}else{let a=pe((o-1.6)/.9,0,1),l=1.1-2.3*a,c=.75+(2.15-.75)*a+4*a*(1-a)*1.05;s.position.set(.45*(1-a),o>2.5?Math.max(.17,2.15-(o-2.5)*4.5):c,o>2.5?-1.2:l),n.userData.pose({torso:0,armL:-2.7,armR:-2.6,armL2:0,"armR.z":.1})}s.rotation.x=-r*5,e.userData.net.scale.y=o>2.45&&o<2.8?1.3:1},t},jungle(i){let t=Dr("#4c9a3c",5),e=$e({vertexColors:!0,roughness:.92}),n=[],s=["#b5ac8a","#a39a78","#c2b998","#968f70"];for(let l=0;l<26;l++)for(let c=0;c<2;c++){let h=l/26*6.2832+c*.12,f=1.72+c*.5;n.push(zt(.34+c*.06,.07,.46,s[(l*3+c)%4],0,.02,f).rotateY(h))}Le(t,he(n,e));let r=[];for(let[l,c,h]of[[-.45,-.5,1.5],[.5,-.45,1.5]])r.push(zt(.42,.16,.42,"#8c8a70",l,.08,c),ye(.13,.15,h,"#b5ac8a",l,h/2+.1,c,10),zt(.4,.15,.4,"#8c8a70",l,h+.15,c));r.push(zt(1.7,.22,.5,"#b5ac8a",.02,1.86,-.47),zt(1.2,.2,.42,"#a39a78",.02,2.06,-.47),zt(.6,.2,.36,"#8c8a70",.02,2.24,-.47)),Le(t,he(r,e)),Le(t,sl(),.05,0,.55,.4,.36),Le(t,sl(),-2.75,0,-.55,2,.3),Le(t,sl(),2.8,0,.3,3,.27),Le(t,Bs(),.7,0,.3,1,.9),Le(t,Bs(),-.75,0,.4,1,.8),Le(t,Bs(),2.6,0,1.3,1,.8);let o=Le(t,il(i.player,{shirt:"#2f9e5a",shorts:"#c9a566",socks:"#8a5a34",num:1,stripe:"#ffd24a",pattern:"sash"},{shirt:"#2f9e5a",shorts:"#c9a566",num:"1"}),0,0,0,0,.66),a=Le(t,new mt(ki(3,3),$e({color:"#a87f55",roughness:.95})),0,0,0,0,.52);return t.userData.tick=l=>{let c=l*.62,h=c-.62-Math.sin(l*1.3)*.06;o.position.set(Math.cos(c)*1.98,.06,Math.sin(c)*1.98),o.rotation.y=-c,Wh(o.userData,l*11),a.position.set(Math.cos(h)*1.98,.55,Math.sin(h)*1.98),a.rotation.set(l*3,-h,0,"YXZ")},t},hockey(){let i=Dr("#4a3a9a",6),t=new ne,e=We(256,420,(c,h,f)=>{let u=c.createLinearGradient(0,0,0,f);u.addColorStop(0,"#4a1050"),u.addColorStop(1,"#0c3a60"),c.fillStyle=u,c.fillRect(0,0,h,f),c.lineWidth=7;let d=(m,v)=>{c.strokeStyle=m,c.beginPath(),v(),c.stroke()};d("#c8a8ff",()=>{c.moveTo(0,f/2),c.lineTo(h,f/2)}),d("#c8a8ff",()=>c.arc(h/2,f/2,44,0,7)),d("#ff5ab0",()=>c.arc(h/2,0,74,0,7)),d("#4ad8ff",()=>c.arc(h/2,f,74,0,7))}),n=new mt(new ce(1.9,3.1).rotateX(-Math.PI/2),$e({map:e,emissive:"#fff",emissiveMap:e,emissiveIntensity:.7,roughness:.25}));n.position.y=.92,n.receiveShadow=!0,t.add(n),t.add(he([zt(.18,.3,3.46,"#1f2444",1.04,.86,0),zt(.18,.3,3.46,"#1f2444",-1.04,.86,0),...[-1,1].flatMap(c=>[zt(.66,.3,.18,"#1f2444",.72,.86,c*1.64),zt(.66,.3,.18,"#1f2444",-.72,.86,c*1.64),zt(.16,.8,.16,"#39406a",.85,.4,c*1.35),zt(.16,.8,.16,"#39406a",-.85,.4,c*1.35)]),zt(2,.1,3.2,"#141830",0,.84,0)],$e({vertexColors:!0,roughness:.35,metalness:.4})));for(let[c,h]of[["#ff4aa0",-1],["#3ad0ff",1]])for(let f of[-1,1]){let u=new mt(new Pe(.04,.04,1.6),new ue({color:new Dt(c).multiplyScalar(2)}));u.position.set(f*1.04,1.03,h*.82),t.add(u)}let s=c=>{let h=new ne,f=$e({color:c,roughness:.3,emissive:c,emissiveIntensity:.3}),u=new mt(new be(.21,.23,.08,28),f),d=new mt(new be(.08,.1,.2,20),f);return u.position.y=.04,d.position.y=.16,h.add(u,d),t.add(h),h},r=s("#18a8ff"),o=s("#ff3a94"),a=new mt(new be(.14,.14,.05,28),new ue({color:new Dt(1.8,1.4,.35)}));t.add(a),Le(i,t,0,0,0,.5),t.rotation.y=.5,Le(i,he([ye(.05,.07,2.6,"#2a3058",0,1.3,0,10),zt(.5,.5,.5,"#2a3058",0,.1,0)],$e({vertexColors:!0})),-2.3,0,-1.5);let l=new mt(new le(.26,20,14),new ue({color:new Dt(2,.7,1.5)}));return l.position.set(-2.3,2.75,-1.5),i.add(l),i.userData.tick=c=>{let h=c*.85%2,f=h<1?h:2-h,u=Math.floor(c*.85),d=Math.sin(u*2.4)*.5,m=-1.05+2.1*f,g=(p=>Math.asin(Math.sin(p))*.5)(c*1.9+d);a.position.set(g,.97,m),r.position.set(g*.85,.94,Math.max(.55,1.28-Math.max(0,.15-(1-f))*1.2)),o.position.set(g*.85,.94,Math.min(-.55,-1.28+Math.max(0,.15-f)*1.2))},i}};function sl(){let i=new ne,t=[];for(let n=0;n<6;n++){let s=n/6;t.push(ye(.15-s*.05,.2-s*.06,.95,n%2?"#9a6b42":"#8a5e38",s*s*.9,.45+n*.85,0,9))}i.add(he(t,$e({vertexColors:!0,roughness:.9})));let e=[];for(let n=0;n<9;n++){let s=new ce(.75,3,2,6),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=(r.getY(o)+1.5)/3;r.setXYZ(o,r.getX(o)*Math.sin(Math.min(1,a*1.15+.12)*Math.PI)*1.1,.5*Math.sin(a*2.2)-a*a*1.7-Math.abs(r.getX(o))*.35,a*2.6)}s.computeVertexNormals(),e.push(xe(s,n%2?"#2fa04a":"#3cb85a").rotateY(n/9*6.283).translate(.85,5.15,0))}return i.add(he(e,$e({vertexColors:!0,side:Me,roughness:.8}))),i}function Td(i,t){let e=!!window.__TEST,n;try{n=new Mi({canvas:i,antialias:!0,powerPreference:"low-power",preserveDrawingBuffer:e})}catch{return null}n.toneMapping=di,n.toneMappingExposure=1.08,n.shadowMap.enabled=!0,n.shadowMap.type=Hs;let s=new ti,r=new Ke(36,1,.1,200),o=new Qn(n),a=We(256,128,(G,st,Rt)=>{let At=G.createLinearGradient(0,0,0,Rt);At.addColorStop(0,"#7ab8f0"),At.addColorStop(.48,"#ffffff"),At.addColorStop(.52,"#cfe0d0"),At.addColorStop(1,"#6a7a8a"),G.fillStyle=At,G.fillRect(0,0,st,Rt),G.fillStyle="#fff",G.beginPath(),G.arc(70,34,12,0,7),G.fill()});a.mapping=Ni,s.environment=o.fromEquirectangular(a).texture,s.environmentIntensity=.55;let l={a:{value:new Dt},b:{value:new Dt},c:{value:new Dt},s:{value:0},t:{value:0}},c=[new Dt,new Dt,new Dt],h=new mt(new ce(2,2),new Ie({depthWrite:!1,depthTest:!1,uniforms:l,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 v;uniform vec3 a,b,c;uniform float s,t;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}void main(){vec3 k=mix(c,b,smoothstep(.0,.45,v.y));k=mix(k,a,smoothstep(.4,1.,v.y));vec2 d=v-vec2(.5,.52);float an=atan(d.y,d.x);k+=.055*smoothstep(-.1,.7,sin(an*14.+t*.25))*smoothstep(.75,.05,length(d))*(1.-s*.6);vec2 g=v*vec2(26.,50.);vec2 i=floor(g);float r=h(i);vec2 o=fract(g)-vec2(h(i+3.),h(i+7.))*.8-.1;k+=s*step(.82,r)*smoothstep(.09,.0,length(o))*(.5+.5*sin(t*2.+r*90.));gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`}));h.frustumCulled=!1,h.renderOrder=-9,s.add(h),s.add(new bn("#eaf4ff","#8a6a8a",1.3));let f=new wn("#fff0d4",3);f.position.set(5,11,8),f.castShadow=!0,f.shadow.mapSize.set(1024,1024),Object.assign(f.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:1,far:30}),f.shadow.bias=-6e-4,f.shadow.normalBias=.03,s.add(f);let u=mi.map(G=>{let st=Sd[G](t),Rt=new ne;return Rt.add(st),s.add(Rt),{k:G,g:st,w:Rt}}),d=new Wt({color:"#ffffff",roughness:1,transparent:!0,opacity:.92,emissive:"#ffffff",emissiveIntensity:.18}),m=[...Array(9)].map((G,st)=>{let Rt=he([[0,0,0,1],[.95,-.15,.1,.72],[-.95,-.18,0,.7],[.4,.45,-.1,.7],[-.45,.35,.1,.6],[1.6,-.3,0,.42],[-1.55,-.32,0,.4]].map(([At,Gt,$,F])=>new In(F,3).translate(At,Gt,$)).map(At=>xe(At,"#fff")),d,!1);return Rt.scale.set(1,.62,.8).multiplyScalar(.55+st*37%10/14),Rt.position.set(st*5.3%22-11,st<5?-4.2-st%3*1.1:3.8+st%3*1.3,st<5?-1-st*1.6:-9-st),s.add(Rt),Rt}),v=t.start||0,g=v,p=0,b=!1,x=0,_,T=null,C=0,E=0,P=!1,w=1,y=mi.length,I=G=>(G=(G%y+y)%y,G>y/2?G-y:G),q=()=>{let G=i.clientWidth||innerWidth,st=i.clientHeight||innerHeight;n.setPixelRatio(Math.min(devicePixelRatio||1,1.6)),n.setSize(G,st,!1),r.aspect=G/st,r.updateProjectionMatrix()},R=G=>Av[G].forEach((st,Rt)=>c[Rt].set(st));R(mi[v]),["a","b","c"].forEach((G,st)=>l[G].value.copy(c[st]));let J=G=>{let st=(G%y+y)%y;st!==v&&(v=st,R(mi[v]),t.onChange&&t.onChange(mi[v]))},ut=G=>{p+=G,l.t.value=p,["a","b","c"].forEach((F,X)=>l[F].value.lerp(c[X],Math.min(1,G*4))),l.s.value+=((mi[v]==="space"?1:0)-l.s.value)*Math.min(1,G*4),T||(g+=I(v-g)*Math.min(1,G*7)),w=Math.min(1,w+G*2.2);let st=r.aspect<.8;u.forEach((F,X)=>{let N=I(X-g),M=Math.abs(N),L=Math.max(.001,1-M*.42);F.w.visible=M<1.7,F.w.position.set(N*(st?5.6:8),-M*.5+Math.sin(p*1.1+X*2)*.1,-M*4.5),F.w.scale.setScalar(L*(M<.5?1+Math.sin(w*Math.PI)*.06:1)),F.g.rotation.y=N*-.7+Math.sin(p*.35+X)*.22,F.w.visible&&F.g.userData.tick(p+X)}),m.forEach((F,X)=>{F.position.x+=G*(.12+X%4*.06),F.position.x>13&&(F.position.x=-13)}),d.opacity=.92-l.s.value*.72;let Rt=t.frame?t.frame():{y:.45,h:.5},At=Math.max(6.1/Rt.h,6.9/r.aspect),Gt=At/2/Math.tan(r.fov*Math.PI/360),$=.4;r.position.set(0,Math.sin($)*Gt,Math.cos($)*Gt),r.lookAt(0,0,0),r.setViewOffset(1e3*r.aspect,1e3,0,(.5-Rt.y-.015)*1e3,1e3*r.aspect,1e3),r.translateY(0)},U=G=>{if(!b||P||(_=requestAnimationFrame(U),G-x<24))return;let st=Math.min(.06,x?(G-x)/1e3:.016);x=G,ut(st),n.render(s,r)};new ResizeObserver(q).observe(i),q();let at=t.touch||i,St=()=>innerWidth*.62;at.addEventListener("pointerdown",G=>{T={x:G.clientX,p:g,m:0}}),addEventListener("pointermove",G=>{if(!T)return;let st=G.clientX-T.x;T.m=Math.max(T.m,Math.abs(st)),g=T.p-st/St()});let Bt=G=>{if(!T)return;let st=G.clientX-T.x,Rt=T.m;if(T=null,Rt<8){let At=innerWidth;G.type==="pointerup"&&(G.clientX<At*.2?J(v-1):G.clientX>At*.8?J(v+1):t.onTap&&t.onTap(mi[v]))}else Math.abs(st)>36&&J(v-Math.sign(st)*Math.max(1,Math.round(Math.abs(st)/St())))};addEventListener("pointerup",Bt),addEventListener("pointercancel",Bt);let kt=G=>u.forEach(st=>{if(!G.includes(st.k))return;let Rt=Sd[st.k](t);Rt.rotation.copy(st.g.rotation),st.w.remove(st.g),po(st.g),st.g=Rt,st.w.add(Rt)}),$t="",Tt=()=>{let G=$t=t.player||"noam";cs([G,"omer","noam"]).then(st=>{st&&!P&&$t===G&&kt(["penalty","basket","jungle"])})};return(!e||t.people)&&Tt(),{look(G){let st=G.player&&G.player!==t.player,Rt=G.ship&&(G.ship!==t.ship||G.shipColor!==t.shipColor);Object.assign(t,G),Rt&&kt(["space"]),st&&Tt()},start(){b||(b=!0,x=0,w=0,q(),e||(_=requestAnimationFrame(U)))},stop(){b=!1,T=null,cancelAnimationFrame(_)},go:G=>{J(v+G)},pick:G=>J(mi.indexOf(G)),get cur(){return mi[v]},color(G){u[0].g.userData.color(G)},test:(G,st=1/30)=>{for(let Rt=0;Rt<G;Rt++)ut(st);return n.render(s,r),n.info.render.calls+"/"+n.info.render.triangles}}}var Tn=1.05,Je=1.72,Rn=.135,An=.205,Xh=.52,Rd=7,Ad=120,Cv='<div class="hsc tm" id="ht" style="top:12px;right:auto;left:12px">120</div><div class="hsc" id="s2" style="top:calc(50% - 74px)">0</div><div class="hsc a" id="s1" style="top:calc(50% + 8px)">0</div><div class="ask big flip" id="ask2"><div id="qt2"></div><div class="o2" id="op2"></div><div class="pw2" id="pw2"></div></div><div class="tip2" id="tip"><span class="glass"></span></div><style>.hsc{position:absolute;right:14px;width:62px;height:62px;border-radius:20px;background:rgba(10,14,36,.7);display:grid;place-items:center;color:#ff5aa8;font-size:36px;font-weight:900;border:2px solid currentColor;transition:transform .2s}.hsc.tm{color:#fff;font-size:24px;height:46px;border-width:0;border-radius:16px}.hsc.a{color:#4fd8ff}.hsc.bump{transform:scale(1.35)}.two #s2{rotate:180deg}.hk #pb{top:calc(50% - 22px);bottom:auto;right:auto;left:12px}.two .ask.big:not(.flip){top:58%}.ask.flip{display:none}.two .ask.flip{display:block;top:auto;bottom:58%;rotate:180deg;transform:translate(50%,-330%)}.two .ask.flip.on,.two .ask.flip.ok,.two .ask.flip.no{transform:translate(50%,0)}#qt2{direction:ltr;font-weight:900;font-size:clamp(34px,10vw,52px);white-space:nowrap}#qt2 b{color:#e8361c}#qt2.he{direction:rtl;white-space:normal;font-size:clamp(24px,7vw,34px)}.o2{display:flex;gap:10px;margin:10px 0 8px;direction:ltr}.o2 button{flex:1;min-height:76px;font-size:34px;font-weight:900;border-radius:18px;background:var(--c);color:#fff;border:0;font-family:inherit}.o2 .bad{opacity:.3}.o2 .good{outline:5px solid #1fae5c}.pw2{font-weight:700;color:#4a5470;font-size:15px}.two .ask.big{padding:10px 14px 12px}.two .ask.big #opts button,.o2 button{min-height:64px}</style>',Cd=(i,t)=>wi(i,t,Cv,e=>{let{scene:n,cam:s,$:r,S:o}=e,a=t.players===2;r("ask").classList.add("big");let l=r("wrap"),c=()=>{l.classList.add("hk"),l.classList.toggle("two",a)};e.sky(We(1024,512,($,F,X)=>{let N=$.createLinearGradient(0,0,0,X);N.addColorStop(0,"#0a0620"),N.addColorStop(.5,"#1c0f4a"),N.addColorStop(1,"#070412"),$.fillStyle=N,$.fillRect(0,0,F,X),$.globalCompositeOperation="lighter";for(let M=0;M<90;M++){let L=12+Math.random()*44,et=Math.random()*F,D=Math.random()*X,V=Qe(["255,60,160","60,190,255","150,90,255","255,170,60"]),Z=$.createRadialGradient(et,D,0,et,D,L);Z.addColorStop(0,`rgba(${V},.35)`),Z.addColorStop(.8,`rgba(${V},.2)`),Z.addColorStop(1,`rgba(${V},0)`),$.fillStyle=Z,$.fillRect(et-L,D-L,2*L,2*L)}}),.9),e.R3.toneMappingExposure=1.05,n.add(new bn("#bcd0ff","#2a1a4a",.9)),e.sun("#ffffff",1.9,a?[-5,4.5,-2]:[-1.6,6,1.4],2.6,14),e.compose(.6,.55,.82),e.sparks(360);let h=We(1024,1680,($,F,X)=>{let N=$.createLinearGradient(0,0,0,X);N.addColorStop(0,"#3a1040"),N.addColorStop(.5,"#141a4a"),N.addColorStop(1,"#0c3050"),$.fillStyle=N,$.fillRect(0,0,F,X),$.fillStyle="rgba(255,255,255,.13)";for(let L=14;L<X;L+=28)for(let et=14;et<F;et+=28)$.beginPath(),$.arc(et,L,2.2,0,7),$.fill();let M=(L,et)=>{$.strokeStyle=L,$.lineWidth=12,$.shadowColor=L,$.shadowBlur=26,et(),$.stroke(),$.stroke(),$.shadowBlur=0};M("#b48aff",()=>{$.beginPath(),$.moveTo(0,X/2),$.lineTo(F,X/2)}),M("#b48aff",()=>{$.beginPath(),$.arc(F/2,X/2,170,0,7)}),M("#ff4aa0",()=>{$.beginPath(),$.arc(F/2,0,290,0,Math.PI)}),M("#3ad0ff",()=>{$.beginPath(),$.arc(F/2,X,290,Math.PI,0)}),$.fillStyle="rgba(255,255,255,.12)",$.font="900 150px Rubik,Arial",$.textAlign="center",$.textBaseline="middle";for(let[L,et,D]of[["+",170,480],["×",854,480],["÷",170,1200],["−",854,1200]])$.fillText(L,et,D)}),f=new mt(new ce(Tn*2,Je*2).rotateX(-Math.PI/2),new Ve({map:h,emissive:"#ffffff",emissiveMap:h,emissiveIntensity:.75,roughness:.4,clearcoat:a?.15:.8,clearcoatRoughness:.15,envMapIntensity:.5}));f.receiveShadow=!0,n.add(f);let u=new Ve({color:"#1a1e38",roughness:.35,metalness:.5,clearcoat:1}),d=($,F,X,N)=>{let M=new mt(new Oe($,.2,F,3,.05),u);M.position.set(X,.03,N),M.castShadow=M.receiveShadow=!0,n.add(M)},m=($,F,X,N,M)=>{let L=new mt(new Pe(F,.035,X),new ue({color:new Dt($).multiplyScalar(3)}));return L.position.set(N,.075,M),n.add(L),L};for(let $ of[-1,1])d(.24,Je*2+.5,$*(Tn+.13),0),m("#ff4aa0",.03,Je,$*(Tn+.02),-Je/2),m("#3ad0ff",.03,Je,$*(Tn+.02),Je/2);let v=[-1,1].map($=>{let F=new mt(new Oe(1,.2,.24,3,.05),u),X=F.clone();n.add(F,X);let N=$<0?"#ff4aa0":"#3ad0ff",M=m(N,1,.03,0,$*(Je+.02)),L=m(N,1,.03,0,$*(Je+.02)),et=new mt(new Pe(1,.02,.3),new ue({color:new Dt(N).multiplyScalar(.35)}));return et.position.set(0,-.02,$*(Je+.15)),n.add(et),{s:$,w:Xh,t:Xh,lay(){let D=Tn+.25-this.w,V=this.w+D/2;for(let[lt,ot]of[[F,1],[X,-1]])lt.scale.x=D,lt.position.set(ot*V,.03,$*(Je+.13));let Z=Tn-this.w;M.scale.x=L.scale.x=Z,M.position.x=this.w+Z/2,L.position.x=-M.position.x,et.scale.x=this.w*2}}}),g=he([zt(Tn*2+.4,.5,Je*2+.4,"#141830",0,-.33,0)],new Wt({vertexColors:!0,roughness:.5,metalness:.4}),!1);n.add(g);let p=new mt(new ce(40,40).rotateX(-Math.PI/2),new Wt({color:"#170f38",roughness:1}));p.position.y=-1.1,n.add(p);let b=$=>{let F=new ne,X=new Ve({color:$,roughness:.25,clearcoat:1,emissive:$,emissiveIntensity:.25}),N=et=>new Wn(et.map(D=>new It(...D)),48),M=new mt(N([[0,0],[An,0],[An,.05],[An*.93,.085],[An*.8,.07],[An*.62,.055],[An*.42,.07],[An*.38,.17],[An*.42,.21],[An*.3,.245],[0,.25]]),X),L=new mt(new ze(An*.99,.012,8,48).rotateX(Math.PI/2),new ue({color:new Dt($).multiplyScalar(3)}));return L.position.y=.03,M.castShadow=!0,F.add(M,L),n.add(F),{g:F,m:X,x:0,z:0,tx:0,tz:0,vx:0,vz:0,r:An,k:1,fz:0}},x=b("#18a8ff"),_=b("#ff3a94"),T=()=>{let $=new ne,F=new mt(new be(Rn,Rn,.05,40),new Ve({color:"#ffe14a",roughness:.3,clearcoat:1,emissive:"#ffb000",emissiveIntensity:.7})),X=new mt(new ze(Rn*.72,.012,8,36).rotateX(Math.PI/2),new ue({color:new Dt(4,3,1)}));return F.castShadow=!0,X.position.y=.027,$.add(F,X),$.position.y=.03,n.add($),{g:$,b:F,x:0,z:0,vx:0,vz:0,on:0,still:0}},C=[T(),T()],E={a:0,b:0,asked:0,right:0,coins:0,time:0,wait:0,over:0,pow:{A:{},B:{}},sv:0,best:0,rally:0,lv:0},P={big:"מחבט ענק",freeze:"הקפאת היריב",wide:"שער רחב ליריב",multi:"דיסק נוסף"},w,y=null,I=1,q=$=>{r("tip").hidden=!$,r("tip").firstElementChild.textContent=$||""},R=()=>{e.set("s1",E.a),e.set("s2",E.b)},J=new B,ut=new Nn(new B(0,1,0),-.05),U=($,F)=>{$.x=0,$.z=F,$.vx=$.vz=0,$.on=1,$.still=0,$.g.visible=!0},wt=($,F)=>{let X=E.pow[$];if(F==="multi"){let N=C[1];U(N,$==="A"?.5:-.5),N.vz=($==="A"?-1:1)*1.2,N.vx=Qt(-.8,.8),X.multi=12}else X[F]=F==="freeze"?3.2:11;e.say(P[F]+"!","ok")};function at($){E.wait=.9,E.dry=0,C[1].on=0,C[1].g.visible=!1,U(C[0],$),C[0].vz=($||.3)*2.2,C[0].vx=Qt(-.5,.5)}function St($,F){E.dry=0,o.crowd(.6),E[$==="A"?"a":"b"]++;let X=r($==="A"?"s1":"s2");X.classList.add("bump"),e.later(()=>X.classList.remove("bump"),260),R();let N=$==="A"?-Je:Je;if(e.burst(F.x,.1,N,46,$==="A"?["#4fd8ff","#ffffff","#ffe14a"]:["#ff5aa8","#ffffff","#ffe14a"],3,.06,2.2,.9,5,0),$==="A"?(E.coins+=12,o.good()):a?o.good():o.bad(),e.say(a?$==="A"?"גול לכחול!":"גול לוורוד!":$==="A"?Qe(["גול!","איזו מכה!","בפנים!"]):"היריב הבקיע",$==="A"||a?"ok":"no"),F.on=0,F.g.visible=!1,E.a>=Rd||E.b>=Rd)return kt();C.some(M=>M.on)||(E.wait=9,e.later(()=>{E.over||at($==="A"?-.35:.35)},900))}function Bt($){let F=w[E.asked++%4];if(!a)return e.quiz(P[F],L=>{L&&(E.right++,wt("A",F)),$()});let X=t.ask(3),N=[[r("ask"),r("qt"),r("opts"),r("pw"),"A"],[r("ask2"),r("qt2"),r("op2"),r("pw2"),"B"]],M={};e.asking=!0,y={q:X,pick(L,et){if(M[L]!==void 0||M.end)return;let D=X.v[et]===X.ans;if(M[L]=D,[...N[L==="A"?0:1][2].children].forEach((Z,lt)=>{lt===et?Z.className=D?"good":"bad":D||(Z.className="bad")}),L==="A"&&t.answer(X,D,X.v[et]),D?(o.good(),L==="A"&&E.right++):o.bad(),D||M.A!==void 0&&M.B!==void 0){M.end=1;let Z=D?L:null;N.forEach(lt=>{lt[1].innerHTML=zn(X,X.ans),Fn(lt[1]),lt[0].classList.replace("on",Z===lt[4]?"ok":"no"),lt[3].textContent=Z===lt[4]?"הכוח שלך!":Z?"היריב היה מהיר יותר":"אף אחד לא קיבל כוח"}),e.later(()=>{r("ask").className="ask big",r("ask2").className="ask big flip",e.asking=!1,y=null,Z&&wt(Z,F),$()},1500)}}},N.forEach(L=>{L[0].className="ask big"+(L[4]==="B"?" flip":""),L[1].innerHTML=zn(X),Fn(L[1]),L[3].textContent="הראשון שצודק מקבל: "+P[F],L[2].innerHTML=X.v.map((et,D)=>`<button data-i="${D}" style="--c:${ii[D]}">${et}</button>`).join(""),L[0].offsetWidth,L[0].classList.add("on")})}for(let[$,F]of[["opts","A"],["op2","B"]])r($).addEventListener("click",X=>{let N=X.target.closest("button");N&&y&&y.pick(F,+N.dataset.i)});function kt(){if(E.over)return;E.over=1;let $=E.a>E.b,F=E.a===E.b;q(""),e.finish(F?"תיקו!":a?$?"הכחול ניצח!":"הוורוד ניצח!":$?"ניצחת!":"היריב ניצח",`${E.a} : ${E.b}`,a?[["משחק לשניים",!0],["3 תשובות נכונות לכחול",E.right>=3],["ליהנות ביחד",!0]]:[["לנצח",$],["לספוג פחות מ-4 שערים",E.b<4],["3 תשובות נכונות",E.right>=3]],{place:a||F?2:$?1:3,coins:Math.min(100,E.coins),right:E.right,asked:E.asked,score:Math.max(0,E.a*120-E.b*40)+E.right*80})}let $t=new Map,Tt=($,F,X,N)=>{let M=e.hitPlane($,F,ut);if(!M)return;let L=$t.get(X);if(N&&(L=a&&M.z<0?"B":"A",$t.set(X,L)),!L)return;let et=L==="A"?x:_,D=e.port?.2:.1;et.tx=M.x,et.tz=M.z+(L==="A"?-D:D)},G=($,F)=>{let X=$.r;$.tx=pe($.tx,-Tn+X,Tn-X),$.tz=F==="A"?pe($.tz,X*.55,Je-X):pe($.tz,-Je+X,-X*.55)};function st($){let F=C.filter(Z=>Z.on).sort((Z,lt)=>Z.z-lt.z)[0];E.lv=pe(.22+(t.grade||3)*.035+(E.a-E.b)*.1,.05,.95);let X=.95+E.lv*2.4,N=0,M=-Je+.42;if(F)if(F.z<.1&&F.vz<1.1){let Z=F.z>_.z+.05;F.z<-.05&&Z?(N=F.x+pe((F.x-x.x)*.1,-.08,.08),M=F.z+(Math.abs(F.x-_.x)<.16?.25:-.24)):Z?(N=F.x*.8,M=-Je+.55):(N=F.x+(F.x>0?-.35:.35),M=F.z-.4)}else{let Z=F.x+F.vx*pe((F.z+Je-.4)/Math.max(.4,-F.vz),0,1.2)*(F.vz<0?1:0);for(;Math.abs(Z)>Tn-Rn;)Z=Math.sign(Z)*2*(Tn-Rn)-Z;N=pe(Z*(F.vz<0?.9:.4),-.6,.6)+Math.sin(e.t*1.7)*.3*(1.15-E.lv)+Math.sin(e.t*4.3)*.12*(1.1-E.lv)}let L=N-_.tx,et=M-_.tz,D=Math.hypot(L,et)||1,V=Math.min(D,X*$);_.tx+=L/D*V,_.tz+=et/D*V}let Rt=6.2;function At($){for(let N of C){if(!N.on)continue;N.x+=N.vx*$,N.z+=N.vz*$;let M=Math.exp(-$*.28);N.vx*=M,N.vz*=M,Math.abs(N.x)>Tn-Rn&&(N.x=Math.sign(N.x)*(Tn-Rn),N.vx*N.x>0&&(Gt(N,Math.abs(N.vx)),N.vx*=-.93));for(let et of v){let D=et.s*N.z;if(D>Je-Rn)if(Math.abs(N.x)<et.w-Rn*.35){if(D>Je+Rn*.6){St(et.s<0?"A":"B",N);break}}else N.vz*et.s>0&&(N.z=et.s*(Je-Rn),Gt(N,Math.abs(N.vz)),N.vz*=-.93)}if(!N.on)continue;for(let et of[x,_]){let D=N.x-et.x,V=N.z-et.z,Z=Math.hypot(D,V)||1e-4,lt=Rn+et.r;if(Z<lt){let ot=D/Z,A=V/Z;N.x=et.x+ot*lt,N.z=et.z+A*lt;let S=(N.vx-et.vx)*ot+(N.vz-et.vz)*A;S<0&&(N.vx-=1.88*S*ot,N.vz-=1.88*S*A,Gt(N,-S,1)),N.x=pe(N.x,-Tn+Rn,Tn-Rn)}}let L=Math.hypot(N.vx,N.vz);L>Rt&&(N.vx*=Rt/L,N.vz*=Rt/L)}let[F,X]=C;if(F.on&&X.on){let N=X.x-F.x,M=X.z-F.z,L=Math.hypot(N,M)||1e-4;if(L<Rn*2){let et=N/L,D=M/L,V=(X.vx-F.vx)*et+(X.vz-F.vz)*D,Z=(Rn*2-L)/2;F.x-=et*Z,F.z-=D*Z,X.x+=et*Z,X.z+=D*Z,V<0&&(F.vx+=V*et,F.vz+=V*D,X.vx-=V*et,X.vz-=V*D)}}}function Gt($,F,X){F<.25||(e.tone(X?900:620,.06,"square",0,Math.min(.14,F*.035),X?420:300),e.noise(.05,Math.min(.5,F*.12),2400,900),F>1&&e.burst($.x,.08,$.z,Math.min(16,F*4|0),["#ffe14a","#ffffff","#ff9a2a"],1.6,.035,1,.35,4,0))}return{st:E,A:x,B:_,pucks:C,get qd(){return y},two:a,start(){c(),e.later(c,1),w=Zn(["big","freeze","wide","multi"]),Object.assign(E,{a:0,b:0,asked:0,right:0,coins:0,time:0,wait:0,over:0,pow:{A:{},B:{}}}),x.tx=x.x=0,x.tz=x.z=Je-.5,_.tx=_.x=0,_.tz=_.z=-Je+.5,$t.clear(),y=null,r("ask").className="ask big",r("ask2").className="ask big flip",at(0),E.wait=0,R(),q(a?"כל אחד שומר על הצד שלו. ראשון ל-7":"גוררים את המחבט הכחול. ראשון ל-7 שערים")},down($,F,X){Tt($,F,X.pointerId,1)},move($,F,X){Tt($,F,X.pointerId)},up($,F,X){$t.delete(X.pointerId)},step($,F){let X=e.t,N=F==="play"&&!E.over&&!e.asking;if(N){if(E.time+=$,E.time>5&&q(""),E.wait>0&&(E.wait-=$),e.set("ht",Math.max(0,Math.ceil(Ad-E.time))),E.time>=Ad)return kt();E.asked<4&&E.time>[12,38,64,90][E.asked]&&E.wait<=0&&Bt(()=>{E.wait=.6});for(let A of["A","B"])for(let S in E.pow[A])E.pow[A][S]=Math.max(0,E.pow[A][S]-$);!a&&!(E.pow.A.freeze>0)&&st($)}let M=E.pow.B.freeze>0,L=E.pow.A.freeze>0;x.r+=(An*(E.pow.A.big>0?1.55:1)-x.r)*Math.min(1,$*7),_.r+=(An*(E.pow.B.big>0?1.55:1)-_.r)*Math.min(1,$*7),N&&E.wait<=0&&(E.dry=(E.dry||0)+$);let et=Xh+pe((E.dry-5)*.03,0,.36);v[0].t=E.pow.A.wide>0?.8:et,v[1].t=E.pow.B.wide>0?.8:et,v.forEach(A=>{A.w+=(A.t-A.w)*Math.min(1,$*5),A.lay()});let D=5,V=$/D;for(let A=0;A<D;A++){for(let[S,nt,k]of[[x,"A",M],[_,"B",L]]){G(S,nt);let rt=S.x,tt=S.z;if(!k&&!e.asking){let Ct=Math.min(1,V*34),bt=(S.tx-S.x)*Ct,O=(S.tz-S.z)*Ct,pt=Math.hypot(bt,O),z=6.5*V;pt>z&&(bt*=z/pt,O*=z/pt),S.x+=bt,S.z+=O}S.vx=(S.x-rt)/V,S.vz=(S.z-tt)/V}N&&E.wait<=0&&At(V)}for(let A of C)if(A.on){let S=Math.hypot(A.vx,A.vz);if(N&&E.wait<=0){if(A.still=S<.12&&(Math.abs(A.z)<.16||!a&&A.z<0)?A.still+$:0,A.st=(A.st||0)+$,A.st>2){if(Math.hypot(A.x-(A.ox??9),A.z-(A.oz??9))<.22){let nt=Math.hypot(A.x,A.z)||1;A.vx=-A.x/nt*2+Qt(-.5,.5),A.vz=-A.z/nt*2.4,e.burst(A.x,.1,A.z,14,["#ffffff","#ffe14a"],1.5,.05,1,.5,4,0)}A.ox=A.x,A.oz=A.z,A.st=0}A.still>2&&(A.still=0,A.vz=Qt(.5,.9)*(Math.random()<.5?-1:1),A.vx=Qt(-.6,.6))}A.g.position.set(A.x,.03,A.z),A.b.rotation.y+=$*S*2,S>2.2&&Math.random()<$*60&&e.burst(A.x,.05,A.z,1,["#ffd24a","#ff9a2a"],.2,.07,.1,.3,0,0)}for(let[A,S]of[[x,M],[_,L]])A.g.position.set(A.x,.012,A.z),A.g.scale.set(A.r/An,1+(A.r/An-1)*.5,A.r/An),A.m.emissiveIntensity=S?1.2:.25,S&&Math.random()<$*14&&e.burst(A.x+Qt(-.2,.2),.25,A.z+Qt(-.2,.2),1,["#cfefff","#ffffff"],.15,.05,.3,.6,.5,0);F==="end"&&!e.calm&&Math.random()<$*9&&e.burst(Qt(-1,1),1.4,Qt(-1,1.4),6,["#ff4aa0","#3ad0ff","#ffe14a","#ffffff"],1.4,.05,.6,1.4,1.6,0);let Z=s.aspect;s.fov=38;let lt=a?0:pe(.5,0,1),ot=Math.max((Je*2+.75)*(a?1:.98)/2/Math.tan(.3316),(Tn*2+.52)/2/Math.tan(.3316)/Z+(a?0:.5));a?(s.position.set(0,ot,.001),s.up.set(0,0,-1)):(s.up.set(0,1,0),s.position.set(0,ot*Math.cos(lt),ot*Math.sin(lt))),F==="end"&&!a&&s.position.multiplyScalar(1.05),s.lookAt(0,0,a?0:.06),s.updateProjectionMatrix()}}});var Pv={race:fd,penalty:yd,basket:Ed,space:bd,jungle:wd,hockey:Cd},Ur=null,rl={};function Pd(i,t,e,n,s,r,o){if(rl[i])return rl[i];try{let a=document.createElement("canvas"),l=new Mi({canvas:a,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});l.setSize(t,e,!1),l.toneMapping=di,l.shadowMap.enabled=!0;let c=new ti,h=new Qn(l);c.environment=h.fromScene(new Ga,.03).texture,c.environmentIntensity=.38;let f=n();c.add(f),f.traverse(v=>{v.isMesh&&(v.castShadow=!0)});let u=new wn("#fff",2.2);u.position.set(3,8,5),u.castShadow=!0,c.add(u);let d=new mt(new ce(20,20).rotateX(-Math.PI/2),new La({opacity:.28}));if(d.receiveShadow=!0,c.add(d),o){let v=new mt(new ce(1.6,5).rotateX(-Math.PI/2).translate(0,.06,3.6),new Ie({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){float a=v.y*smoothstep(.5,.1,abs(v.x-.5));gl_FragColor=vec4(.62,.25,1.,a);}"}));f.add(v)}let m=new Ke(26,t/e,.1,60);m.position.set(...s),m.lookAt(...r),l.render(c,m),rl[i]=a.toDataURL("image/webp",.9),po(c),h.dispose(),l.dispose(),l.forceContextLoss()}catch{return null}return rl[i]}var Iv=(i,t,e)=>Pd("c"+i+t+e,900,460,()=>{let n=is(i,{rim:t?"#ffc130":void 0,plate:"7×8"});return n.rotation.y=.72+Math.PI,n},[0,2.1,7.4],[0,.5,0],e),Lv=(i,t,e)=>Pd("s"+i+t+(e?1:0),e?300:900,e?190:460,()=>{let n=Pr(i,t);return n.position.y=.9,n.rotation.set(.28,2.55,0),n},[0,2.4,9.6],[0,.85,0]);window.Arcade={ORDER:mi,hub:Td,carShot:Iv,shipShot:Lv,SHIPS:ud,ROSTER:nl,setUrl:gd,open(i,t){this.close();let e=document.createElement("div");e.id="arcadeHost",document.body.append(e);let n=e.attachShadow({mode:"open"});window.__root=n,Ur={h:e,g:Pv[i](n,t)}},close(){if(Ur){try{Ur.g.destroy()}catch(i){console.error(i)}Ur.h.remove(),Ur=null}},get playing(){return!!Ur}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
