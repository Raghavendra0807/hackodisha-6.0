var y$=Object.defineProperty;var _$=(e,t,r)=>t in e?y$(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var ce=(e,t,r)=>_$(e,typeof t!="symbol"?t+"":t,r);const w$={singleThreshold:.85,marginThreshold:.2,fallbackThreshold:.6},b$="1.1.0",$$=30,v$=[0,11,12,13,14,15,16],x$=21,S$=294,k$=["PAIN","HELP","CHEST","STOMACH","HEAD","BREATHLESS","FEVER","VOMIT","YES","NO","BLEEDING","DIZZY","BACK","COUGH","WEAKNESS","DOCTOR","WATER","MEDICINE","ALLERGY","DIABETES","BLOOD-PRESSURE","PREGNANT","TODAY","YESTERDAY"],E$=["NO-SIGN","UNKNOWN"],T$=["PAIN","HELP","CHEST","STOMACH","HEAD","BREATHLESS","FEVER","VOMIT","YES","NO","BLEEDING","DIZZY","BACK","COUGH","WEAKNESS","DOCTOR","WATER","MEDICINE","ALLERGY","DIABETES","BLOOD-PRESSURE","PREGNANT","TODAY","YESTERDAY","NO-SIGN","UNKNOWN"],Xr={version:b$,sequenceLength:$$,poseLandmarkIndices:v$,numHandLandmarks:x$,featureDim:S$,signs:k$,specialClasses:E$,classes:T$},s6=Xr.version,Gn=Xr.sequenceLength,ua=Xr.poseLandmarkIndices,qn=ua.length,Hr=Xr.numHandLandmarks,d2=qn+2*Hr,It=d2*3,gi=Xr.featureDim,a6=Xr.signs,o6=Xr.specialClasses,ts=Xr.classes,u6=ts.length,I$=1e-4,wp=.25,A$=1,C$=2;function ji(e){return e!=null&&Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.z)}function O$(e){const t=e[A$],r=e[C$];if(ji(t)&&ji(r)){const o=.5*(t.x+r.x),u=.5*(t.y+r.y),d=.5*(t.z+r.z),p=t.x-r.x,h=t.y-r.y,m=Math.max(Math.hypot(p,h),I$);return{cx:o,cy:u,cz:d,scale:m}}let i=0,n=0,s=0,a=0;for(let o=0;o<qn;o++){const u=e[o];ji(u)&&(i+=u.x,n+=u.y,s+=u.z,a+=1)}return a>0?{cx:i/a,cy:n/a,cz:s/a,scale:wp}:{cx:.5,cy:.5,cz:0,scale:wp}}function c2(e){const t=new Float32Array(It),{cx:r,cy:i,cz:n,scale:s}=O$(e.pose),a=1/s;for(let d=0;d<qn;d++){const p=e.pose[d];if(ji(p)){const h=d*3;t[h]=(p.x-r)*a,t[h+1]=(p.y-i)*a,t[h+2]=(p.z-n)*a}}const o=qn*3;if(e.leftHand){const d=Math.min(e.leftHand.length,Hr);for(let p=0;p<d;p++){const h=e.leftHand[p];if(ji(h)){const m=o+p*3;t[m]=(h.x-r)*a,t[m+1]=(h.y-i)*a,t[m+2]=(h.z-n)*a}}}const u=(qn+Hr)*3;if(e.rightHand){const d=Math.min(e.rightHand.length,Hr);for(let p=0;p<d;p++){const h=e.rightHand[p];if(ji(h)){const m=u+p*3;t[m]=(h.x-r)*a,t[m+1]=(h.y-i)*a,t[m+2]=(h.z-n)*a}}}return t}function z$(e,t=Gn){const r=new Float32Array(t*It),i=e.length;if(i===0)return r;if(i===1){const s=e[0];for(let a=0;a<t;a++)r.set(s,a*It);return r}const n=t-1;for(let s=0;s<t;s++){const a=n>0?s*(i-1)/n:0,o=Math.floor(a),u=Math.min(o+1,i-1),d=a-o,p=e[o],h=e[u],m=s*It;if(d===0||o===u)r.set(p,m);else{const _=1-d;for(let y=0;y<It;y++)r[m+y]=_*p[y]+d*h[y]}}return r}function R$(e,t=Gn){if(It!==d2*3||gi!==It*2)throw new Error(`Invalid feature dimensions: STATIC_DIM=${It}, FEATURE_DIM=${gi}`);const r=e.map(s=>c2(s)),i=z$(r,t),n=new Float32Array(t*gi);for(let s=0;s<t;s++){const a=s*It,o=s*gi;for(let u=0;u<It;u++){const d=i[a+u];if(n[o+u]=d,s>0){const p=i[(s-1)*It+u];n[o+It+u]=d-p}}}return n}const M$={startMotionThreshold:.035,stopMotionThreshold:.015,minActiveFrames:3,endHoldFrames:8,minSignFrames:8,maxSignFrames:90,preRollFrames:4};function N$(e,t){if(!e)return 0;let r=0,i=0;const n=15;for(let s=n;s<It;s++){const a=t[s],o=e[s];if(a!==0||o!==0){const u=a-o;r+=u*u,i+=1}}return i>0?Math.sqrt(r/i):0}function B$(e){return e.leftHand!==null&&e.leftHand.length>0||e.rightHand!==null&&e.rightHand.length>0}class D${constructor(t={}){ce(this,"state","IDLE");ce(this,"cfg");ce(this,"prevNorm",null);ce(this,"preRoll",[]);ce(this,"segmentBuffer",[]);ce(this,"activeStreak",0);ce(this,"idleStreak",0);ce(this,"manualMode",!1);this.cfg={...M$,...t}}getState(){return this.state}isManualMode(){return this.manualMode}reset(){this.state="IDLE",this.prevNorm=null,this.preRoll=[],this.segmentBuffer=[],this.activeStreak=0,this.idleStreak=0,this.manualMode=!1}manualStart(){this.manualMode=!0,this.state="SIGNING",this.segmentBuffer=[...this.preRoll],this.preRoll=[],this.activeStreak=0,this.idleStreak=0}manualDone(){if(this.state!=="SIGNING")return this.manualMode=!1,this.state="IDLE",this.segmentBuffer=[],null;this.state="COMPLETE";const t=this.segmentBuffer.length>0?[...this.segmentBuffer]:null;return this.manualMode=!1,this.segmentBuffer=[],this.idleStreak=0,this.activeStreak=0,this.state="IDLE",t}push(t){const r=c2(t),i=N$(this.prevNorm,r);this.prevNorm=r;const n=B$(t);if(this.manualMode&&this.state==="SIGNING")return this.segmentBuffer.push(t),this.segmentBuffer.length>=this.cfg.maxSignFrames?this.manualDone():null;if(this.state==="IDLE")return this.preRoll.push(t),this.preRoll.length>this.cfg.preRollFrames&&this.preRoll.shift(),n&&i>=this.cfg.startMotionThreshold?(this.activeStreak+=1,this.activeStreak>=this.cfg.minActiveFrames&&(this.state="SIGNING",this.segmentBuffer=[...this.preRoll],this.preRoll=[],this.activeStreak=0,this.idleStreak=0)):this.activeStreak=0,null;if(this.state==="SIGNING"&&(this.segmentBuffer.push(t),!n||i<=this.cfg.stopMotionThreshold?this.idleStreak+=1:this.idleStreak=0,this.idleStreak>=this.cfg.endHoldFrames||this.segmentBuffer.length>=this.cfg.maxSignFrames)){this.state="COMPLETE";const a=Math.max(this.cfg.minSignFrames,this.segmentBuffer.length-Math.floor(this.idleStreak/2)),u=this.segmentBuffer.length>=this.cfg.minSignFrames?this.segmentBuffer.slice(0,a):null;return this.segmentBuffer=[],this.idleStreak=0,this.activeStreak=0,this.state="IDLE",u}return null}}var Yi=typeof self<"u"?self:{};function p2(e,t){e:{for(var r=["CLOSURE_FLAGS"],i=Yi,n=0;n<r.length;n++)if((i=i[r[n]])==null){r=null;break e}r=i}return(e=r&&r[e])!=null?e:t}function ai(){throw Error("Invalid UTF8")}function bp(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}let vs,ro;const L$=typeof TextDecoder<"u";let P$;const U$=typeof TextEncoder<"u";function h2(e){if(U$)e=(P$||(P$=new TextEncoder)).encode(e);else{let r=0;const i=new Uint8Array(3*e.length);for(let n=0;n<e.length;n++){var t=e.charCodeAt(n);if(t<128)i[r++]=t;else{if(t<2048)i[r++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&n<e.length){const s=e.charCodeAt(++n);if(s>=56320&&s<=57343){t=1024*(t-55296)+s-56320+65536,i[r++]=t>>18|240,i[r++]=t>>12&63|128,i[r++]=t>>6&63|128,i[r++]=63&t|128;continue}n--}t=65533}i[r++]=t>>12|224,i[r++]=t>>6&63|128}i[r++]=63&t|128}}e=r===i.length?i:i.subarray(0,r)}return e}function f2(e){Yi.setTimeout((()=>{throw e}),0)}var mu,F$=p2(610401301,!1),$p=p2(748402147,!0);function vp(){var e=Yi.navigator;return e&&(e=e.userAgent)?e:""}const xp=Yi.navigator;function la(e){return la[" "](e),e}mu=xp&&xp.userAgentData||null,la[" "]=function(){};const m2={};let Ln=null;function V$(e){const t=e.length;let r=3*t/4;r%3?r=Math.floor(r):"=.".indexOf(e[t-1])!=-1&&(r="=.".indexOf(e[t-2])!=-1?r-2:r-1);const i=new Uint8Array(r);let n=0;return(function(s,a){function o(d){for(;u<s.length;){const p=s.charAt(u++),h=Ln[p];if(h!=null)return h;if(!/^[\s\xa0]*$/.test(p))throw Error("Unknown base64 encoding at char: "+p)}return d}g2();let u=0;for(;;){const d=o(-1),p=o(0),h=o(64),m=o(64);if(m===64&&d===-1)break;a(d<<2|p>>4),h!=64&&(a(p<<4&240|h>>2),m!=64&&a(h<<6&192|m))}})(e,(function(s){i[n++]=s})),n!==r?i.subarray(0,n):i}function g2(){if(!Ln){Ln={};var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let r=0;r<5;r++){const i=e.concat(t[r].split(""));m2[r]=i;for(let n=0;n<i.length;n++){const s=i[n];Ln[s]===void 0&&(Ln[s]=n)}}}}var G$=typeof Uint8Array<"u",y2=!(!(F$&&mu&&mu.brands.length>0)&&(vp().indexOf("Trident")!=-1||vp().indexOf("MSIE")!=-1))&&typeof btoa=="function";const Sp=/[-_.]/g,q$={"-":"+",_:"/",".":"="};function W$(e){return q$[e]||""}function _2(e){if(!y2)return V$(e);e=Sp.test(e)?e.replace(Sp,W$):e,e=atob(e);const t=new Uint8Array(e.length);for(let r=0;r<e.length;r++)t[r]=e.charCodeAt(r);return t}function Ku(e){return G$&&e!=null&&e instanceof Uint8Array}var Xi={};function Ei(){return H$||(H$=new gr(null,Xi))}function Zu(e){w2(Xi);var t=e.g;return(t=t==null||Ku(t)?t:typeof t=="string"?_2(t):null)==null?t:e.g=t}var gr=class{h(){return new Uint8Array(Zu(this)||0)}constructor(e,t){if(w2(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}};let H$,j$;function w2(e){if(e!==Xi)throw Error("illegal external caller")}function b2(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function gu(e){return b2(e=Error(e),"warning"),e}function Qi(e,t){if(e!=null){var r=j$??(j$={}),i=r[e]||0;i>=t||(r[e]=i+1,b2(e=Error(),"incident"),f2(e))}}function dn(){return typeof BigInt=="function"}var cn=typeof Symbol=="function"&&typeof Symbol()=="symbol";function _r(e,t,r=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?r&&Symbol.for&&e?Symbol.for(e):e!=null?Symbol(e):Symbol():t}var K$=_r("jas",void 0,!0),kp=_r(void 0,"0di"),En=_r(void 0,"1oa"),Ct=_r(void 0,Symbol()),Z$=_r(void 0,"0ub"),Y$=_r(void 0,"0ubs"),yu=_r(void 0,"0ubsb"),X$=_r(void 0,"0actk"),Ji=_r("m_m","Pa",!0),Ep=_r();const $2={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},v2=Object.defineProperties,te=cn?K$:"Ga";var zi;const Tp=[];function rs(e,t){cn||te in e||v2(e,$2),e[te]|=t}function st(e,t){cn||te in e||v2(e,$2),e[te]=t}function is(e){return rs(e,34),e}function Zn(e){return rs(e,8192),e}st(Tp,7),zi=Object.freeze(Tp);var en={};function Mt(e,t){return t===void 0?e.h!==Ti&&!!(2&(0|e.v[te])):!!(2&t)&&e.h!==Ti}const Ti={};function Yu(e,t){if(e!=null){if(typeof e=="string")e=e?new gr(e,Xi):Ei();else if(e.constructor!==gr)if(Ku(e))e=e.length?new gr(new Uint8Array(e),Xi):Ei();else{if(!t)throw Error();e=void 0}}return e}let Ip=class{constructor(t,r,i){this.g=t,this.h=r,this.l=i}next(){const t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}};var Q$=Object.freeze({});function x2(e,t,r){const i=128&t?0:-1,n=e.length;var s;(s=!!n)&&(s=(s=e[n-1])!=null&&typeof s=="object"&&s.constructor===Object);const a=n+(s?-1:0);for(t=128&t?1:0;t<a;t++)r(t-i,e[t]);if(s){e=e[n-1];for(const o in e)!isNaN(o)&&r(+o,e[o])}}var S2={};function pn(e){return 128&e?S2:void 0}function da(e){return e.Na=!0,e}var J$=da((e=>typeof e=="number")),Ap=da((e=>typeof e=="string")),ev=da((e=>typeof e=="boolean")),ca=typeof Yi.BigInt=="function"&&typeof Yi.BigInt(0)=="bigint";function Ot(e){var t=e;if(Ap(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(J$(t)&&!Number.isSafeInteger(t))throw Error(String(t));return ca?BigInt(e):e=ev(e)?e?"1":"0":Ap(e)?e.trim()||"0":String(e)}var _u=da((e=>ca?e>=rv&&e<=nv:e[0]==="-"?Cp(e,tv):Cp(e,iv)));const tv=Number.MIN_SAFE_INTEGER.toString(),rv=ca?BigInt(Number.MIN_SAFE_INTEGER):void 0,iv=Number.MAX_SAFE_INTEGER.toString(),nv=ca?BigInt(Number.MAX_SAFE_INTEGER):void 0;function Cp(e,t){if(e.length>t.length)return!1;if(e.length<t.length||e===t)return!0;for(let r=0;r<e.length;r++){const i=e[r],n=t[r];if(i>n)return!1;if(i<n)return!0}}const sv=typeof Uint8Array.prototype.slice=="function";let av,Ve=0,Xe=0;function Op(e){const t=e>>>0;Ve=t,Xe=(e-t)/4294967296>>>0}function tn(e){if(e<0){Op(-e);const[t,r]=Ju(Ve,Xe);Ve=t>>>0,Xe=r>>>0}else Op(e)}function Xu(e){const t=av||(av=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+e,!0),Xe=0,Ve=t.getUint32(0,!0)}function k2(e,t){const r=4294967296*t+(e>>>0);return Number.isSafeInteger(r)?r:Yn(e,t)}function ov(e,t){return Ot(dn()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(e>>>0)):Yn(e,t))}function E2(e,t){return dn()?Ot(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(e)))):Ot(Qu(e,t))}function Yn(e,t){if(e>>>=0,(t>>>=0)<=2097151)var r=""+(4294967296*t+e);else dn()?r=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(r=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),r+=8147497*t,t*=2,e>=1e7&&(r+=e/1e7>>>0,e%=1e7),r>=1e7&&(t+=r/1e7>>>0,r%=1e7),r=t+zp(r)+zp(e));return r}function zp(e){return e=String(e),"0000000".slice(e.length)+e}function Qu(e,t){if(2147483648&t)if(dn())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{const[r,i]=Ju(e,t);e="-"+Yn(r,i)}else e=Yn(e,t);return e}function pa(e){if(e.length<16)tn(Number(e));else if(dn())e=BigInt(e),Ve=Number(e&BigInt(4294967295))>>>0,Xe=Number(e>>BigInt(32)&BigInt(4294967295));else{const t=+(e[0]==="-");Xe=Ve=0;const r=e.length;for(let i=t,n=(r-t)%6+t;n<=r;i=n,n+=6){const s=Number(e.slice(i,n));Xe*=1e6,Ve=1e6*Ve+s,Ve>=4294967296&&(Xe+=Math.trunc(Ve/4294967296),Xe>>>=0,Ve>>>=0)}if(t){const[i,n]=Ju(Ve,Xe);Ve=i,Xe=n}}}function Ju(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}function ir(e){return Array.prototype.slice.call(e)}const ns=typeof BigInt=="function"?BigInt.asIntN:void 0,uv=typeof BigInt=="function"?BigInt.asUintN:void 0,Ii=Number.isSafeInteger,ha=Number.isFinite,rn=Math.trunc,lv=Ot(0);function Pn(e){if(e!=null&&typeof e!="number")throw Error(`Value of float/double field must be a number, found ${typeof e}: ${e}`);return e}function mr(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function Xn(e){if(e!=null&&typeof e!="boolean"){var t=typeof e;throw Error(`Expected boolean but got ${t!="object"?t:e?Array.isArray(e)?"array":t:"null"}: ${e}`)}return e}function T2(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}const dv=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function ss(e){switch(typeof e){case"bigint":return!0;case"number":return ha(e);case"string":return dv.test(e);default:return!1}}function hn(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return ha(e)?0|e:void 0}function I2(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return ha(e)?e>>>0:void 0}function A2(e){const t=e.length;return(e[0]==="-"?t<20||t===20&&e<="-9223372036854775808":t<19||t===19&&e<="9223372036854775807")?e:(pa(e),Qu(Ve,Xe))}function el(e){if(e=rn(e),!Ii(e)){tn(e);var t=Ve,r=Xe;(e=2147483648&r)&&(r=~r>>>0,(t=1+~t>>>0)==0&&(r=r+1>>>0)),e=typeof(t=k2(t,r))=="number"?e?-t:t:e?"-"+t:t}return e}function C2(e){var t=rn(Number(e));return Ii(t)?String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),A2(e))}function O2(e){var t=rn(Number(e));return Ii(t)?Ot(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),dn()?Ot(ns(64,BigInt(e))):Ot(A2(e)))}function z2(e){return Ii(e)?e=Ot(el(e)):(e=rn(e),Ii(e)?e=String(e):(tn(e),e=Qu(Ve,Xe)),e=Ot(e)),e}function js(e){const t=typeof e;return e==null?e:t==="bigint"?Ot(ns(64,e)):ss(e)?t==="string"?O2(e):z2(e):void 0}function R2(e){if(typeof e!="string")throw Error();return e}function as(e){if(e!=null&&typeof e!="string")throw Error();return e}function pt(e){return e==null||typeof e=="string"?e:void 0}function tl(e,t,r,i){return e!=null&&e[Ji]===en?e:Array.isArray(e)?((i=(r=0|e[te])|32&i|2&i)!==r&&st(e,i),new t(e)):(r?2&i?((e=t[kp])||(is((e=new t).v),e=t[kp]=e),t=e):t=new t:t=void 0,t)}function cv(e,t,r){if(t)e:{if(!ss(t=e))throw gu("int64");switch(typeof t){case"string":t=O2(t);break e;case"bigint":t=Ot(ns(64,t));break e;default:t=z2(t)}}else t=js(e);return(e=t)==null?r?lv:void 0:e}const pv={};let hv=(function(){try{return la(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),io=class{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,r){return this.g.set(t,r),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,r){return this.g.forEach(t,r)}[Symbol.iterator](){return this.entries()}};const fv=hv?(Object.setPrototypeOf(io.prototype,Map.prototype),Object.defineProperties(io.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),io):class extends Map{constructor(){super()}};function Rp(e){return e}function no(e){if(2&e.J)throw Error("Cannot mutate an immutable Map")}var Cr=class extends fv{constructor(t,r,i=Rp,n=Rp){super(),this.J=0|t[te],this.K=r,this.S=i,this.fa=this.K?mv:n;for(let s=0;s<t.length;s++){const a=t[s],o=i(a[0],!1,!0);let u=a[1];r?u===void 0&&(u=null):u=n(a[1],!1,!0,void 0,void 0,this.J),super.set(o,u)}}V(t){return Zn(Array.from(super.entries(),t))}clear(){no(this),super.clear()}delete(t){return no(this),super.delete(this.S(t,!0,!1))}entries(){if(this.K){var t=super.keys();t=new Ip(t,gv,this)}else t=super.entries();return t}values(){if(this.K){var t=super.keys();t=new Ip(t,Cr.prototype.get,this)}else t=super.values();return t}forEach(t,r){this.K?super.forEach(((i,n,s)=>{t.call(r,s.get(n),n,s)})):super.forEach(t,r)}set(t,r){return no(this),(t=this.S(t,!0,!1))==null?this:r==null?(super.delete(t),this):super.set(t,this.fa(r,!0,!0,this.K,!1,this.J))}Ma(t){const r=this.S(t[0],!1,!0);t=t[1],t=this.K?t===void 0?null:t:this.fa(t,!1,!0,void 0,!1,this.J),super.set(r,t)}has(t){return super.has(this.S(t,!1,!1))}get(t){t=this.S(t,!1,!1);const r=super.get(t);if(r!==void 0){var i=this.K;return i?((i=this.fa(r,!1,!0,i,this.ra,this.J))!==r&&super.set(t,i),i):r}}[Symbol.iterator](){return this.entries()}};function mv(e,t,r,i,n,s){return e=tl(e,i,r,s),n&&(e=il(e)),e}function gv(e){return[e,this.get(e)]}let yv;function Mp(){return yv||(yv=new Cr(is([]),void 0,void 0,void 0,pv))}function fa(e){return Ct?e[Ct]:void 0}function Ks(e,t){for(const r in e)!isNaN(r)&&t(e,+r,e[r])}Cr.prototype.toJSON=void 0;var wu=class{};const _v={Ka:!0};function wv(e,t){t<100||Qi(Y$,1)}function ma(e,t,r,i){const n=i!==void 0;i=!!i;var s,a=Ct;!n&&cn&&a&&(s=e[a])&&Ks(s,wv),a=[];var o=e.length;let u;s=4294967295;let d=!1;const p=!!(64&t),h=p?128&t?0:-1:void 0;1&t||(u=o&&e[o-1],u!=null&&typeof u=="object"&&u.constructor===Object?s=--o:u=void 0,!p||128&t||n||(d=!0,s=s-h+h)),t=void 0;for(var m=0;m<o;m++){let _=e[m];if(_!=null&&(_=r(_,i))!=null)if(p&&m>=s){const y=m-h;(t??(t={}))[y]=_}else a[m]=_}if(u)for(let _ in u){if((o=u[_])==null||(o=r(o,i))==null)continue;let y;m=+_,p&&!Number.isNaN(m)&&(y=m+h)<s?a[y]=o:(t??(t={}))[_]=o}return t&&(d?a.push(t):a[s]=t),n&&Ct&&(e=fa(e))&&e instanceof wu&&(a[Ct]=(function(_){const y=new wu;return Ks(_,((x,S,b)=>{y[S]=ir(b)})),y.da=_.da,y})(e)),a}function bv(e){return e[0]=Qn(e[0]),e[1]=Qn(e[1]),e}function Qn(e){switch(typeof e){case"number":return Number.isFinite(e)?e:""+e;case"bigint":return _u(e)?Number(e):""+e;case"boolean":return e?1:0;case"object":if(Array.isArray(e)){var t=0|e[te];return e.length===0&&1&t?void 0:ma(e,t,Qn)}if(e!=null&&e[Ji]===en)return M2(e);if(e instanceof gr){if((t=e.g)==null)e="";else if(typeof t=="string")e=t;else{if(y2){for(var r="",i=0,n=t.length-10240;i<n;)r+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));r+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(r)}else{r===void 0&&(r=0),g2(),r=m2[r],i=Array(Math.floor(t.length/3)),n=r[64]||"";let d=0,p=0;for(;d<t.length-2;d+=3){var s=t[d],a=t[d+1],o=t[d+2],u=r[s>>2];s=r[(3&s)<<4|a>>4],a=r[(15&a)<<2|o>>6],o=r[63&o],i[p++]=u+s+a+o}switch(u=0,o=n,t.length-d){case 2:o=r[(15&(u=t[d+1]))<<2]||n;case 1:t=t[d],i[p]=r[t>>2]+r[(3&t)<<4|u>>4]+o+n}t=i.join("")}e=e.g=t}return e}return e instanceof Cr?e=e.size!==0?e.V(bv):void 0:void 0}return e}let $v,vv;function M2(e){return ma(e=e.v,0|e[te],Qn)}function wi(e,t){return N2(e,t[0],t[1])}function N2(e,t,r,i=0){if(e==null){var n=32;r?(e=[r],n|=128):e=[],t&&(n=-16760833&n|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error("narr");if(n=0|e[te],$p&&1&n)throw Error("rfarr");if(2048&n&&!(2&n)&&(function(){if($p)throw Error("carr");Qi(X$,5)})(),256&n)throw Error("farr");if(64&n)return(n|i)!==n&&st(e,n|i),e;if(r&&(n|=128,r!==e[0]))throw Error("mid");e:{n|=64;var s=(r=e).length;if(s){var a=s-1;const u=r[a];if(u!=null&&typeof u=="object"&&u.constructor===Object){if((a-=t=128&n?0:-1)>=1024)throw Error("pvtlmt");for(var o in u)(s=+o)<a&&(r[s+t]=u[o],delete u[o]);n=-16760833&n|(1023&a)<<14;break e}}if(t){if((o=Math.max(t,s-(128&n?0:-1)))>1024)throw Error("spvt");n=-16760833&n|(1023&o)<<14}}}return st(e,64|n|i),e}function xv(e,t){if(typeof e!="object")return e;if(Array.isArray(e)){var r=0|e[te];return e.length===0&&1&r?void 0:Np(e,r,t)}if(e!=null&&e[Ji]===en)return Bp(e);if(e instanceof Cr){if(2&(t=e.J))return e;if(!e.size)return;if(r=is(e.V()),e.K)for(e=0;e<r.length;e++){const i=r[e];let n=i[1];n=n==null||typeof n!="object"?void 0:n!=null&&n[Ji]===en?Bp(n):Array.isArray(n)?Np(n,0|n[te],!!(32&t)):void 0,i[1]=n}return r}return e instanceof gr?e:void 0}function Np(e,t,r){return 2&t||(!r||4096&t||16&t?e=fn(e,t,!1,r&&!(16&t)):(rs(e,34),4&t&&Object.freeze(e))),e}function rl(e,t,r){return e=new e.constructor(t),r&&(e.h=Ti),e.m=Ti,e}function Bp(e){const t=e.v,r=0|t[te];return Mt(e,r)?e:nl(e,t,r)?rl(e,t):fn(t,r)}function fn(e,t,r,i){return i??(i=!!(34&t)),e=ma(e,t,xv,i),i=32,r&&(i|=2),st(e,t=16769217&t|i),e}function il(e){const t=e.v,r=0|t[te];return Mt(e,r)?nl(e,t,r)?rl(e,t,!0):new e.constructor(fn(t,r,!1)):e}function mn(e){if(e.h!==Ti)return!1;var t=e.v;return rs(t=fn(t,0|t[te]),2048),e.v=t,e.h=void 0,e.m=void 0,!0}function gn(e){if(!mn(e)&&Mt(e,0|e.v[te]))throw Error()}function Ri(e,t){t===void 0&&(t=0|e[te]),32&t&&!(4096&t)&&st(e,4096|t)}function nl(e,t,r){return!!(2&r)||!(!(32&r)||4096&r)&&(st(t,2|r),e.h=Ti,!0)}const B2=Ot(0),Pr={};function Ge(e,t,r,i,n){if((t=Or(e.v,t,r,n))!==null||i&&e.m!==Ti)return t}function Or(e,t,r,i){if(t===-1)return null;const n=t+(r?0:-1),s=e.length-1;let a,o;if(!(s<1+(r?0:-1))){if(n>=s)if(a=e[s],a!=null&&typeof a=="object"&&a.constructor===Object)r=a[t],o=!0;else{if(n!==s)return;r=a}else r=e[n];if(i&&r!=null){if((i=i(r))==null)return i;if(!Object.is(i,r))return o?a[t]=i:e[n]=i,i}return r}}function ze(e,t,r,i){gn(e),rt(e=e.v,0|e[te],t,r,i)}function rt(e,t,r,i,n){const s=r+(n?0:-1);var a=e.length-1;if(a>=1+(n?0:-1)&&s>=a){const o=e[a];if(o!=null&&typeof o=="object"&&o.constructor===Object)return o[r]=i,t}return s<=a?(e[s]=i,t):(i!==void 0&&(r>=(a=(t??(t=0|e[te]))>>14&1023||536870912)?i!=null&&(e[a+(n?0:-1)]={[r]:i}):e[s]=i),t)}function yi(){return Q$===void 0?2:4}function _i(e,t,r,i,n){let s=e.v,a=0|s[te];i=Mt(e,a)?1:i,n=!!n||i===3,i===2&&mn(e)&&(s=e.v,a=0|s[te]);let o=(e=sl(s,t))===zi?7:0|e[te],u=al(o,a);var d=!(4&u);if(d){4&u&&(e=ir(e),o=0,u=$i(u,a),a=rt(s,a,t,e));let p=0,h=0;for(;p<e.length;p++){const m=r(e[p]);m!=null&&(e[h++]=m)}h<p&&(e.length=h),r=-513&(4|u),u=r&=-1025,u&=-4097}return u!==o&&(st(e,u),2&u&&Object.freeze(e)),D2(e,u,s,a,t,i,d,n)}function D2(e,t,r,i,n,s,a,o){let u=t;return s===1||s===4&&(2&t||!(16&t)&&32&i)?bi(t)||((t|=!e.length||a&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==u&&st(e,t),Object.freeze(e)):(s===2&&bi(t)&&(e=ir(e),u=0,t=$i(t,i),i=rt(r,i,n,e)),bi(t)||(o||(t|=16),t!==u&&st(e,t))),2&t||!(4096&t||16&t)||Ri(r,i),e}function sl(e,t,r){return e=Or(e,t,r),Array.isArray(e)?e:zi}function al(e,t){return 2&t&&(e|=2),1|e}function bi(e){return!!(2&e)&&!!(4&e)||!!(256&e)}function L2(e){return Yu(e,!0)}function P2(e){e=ir(e);for(let t=0;t<e.length;t++){const r=e[t]=ir(e[t]);Array.isArray(r[1])&&(r[1]=is(r[1]))}return Zn(e)}function qr(e,t,r,i){gn(e),rt(e=e.v,0|e[te],t,(i==="0"?Number(r)===0:r===i)?void 0:r)}function yn(e,t,r){if(2&t)throw Error();const i=pn(t);let n=sl(e,r,i),s=n===zi?7:0|n[te],a=al(s,t);return(2&a||bi(a)||16&a)&&(a===s||bi(a)||st(n,a),n=ir(n),s=0,a=$i(a,t),rt(e,t,r,n,i)),a&=-13,a!==s&&st(n,a),n}function so(e,t){var r=Cg;return ul(ol(e=e.v),e,void 0,r)===t?t:-1}function ol(e){if(cn)return e[En]??(e[En]=new Map);if(En in e)return e[En];const t=new Map;return Object.defineProperty(e,En,{value:t}),t}function U2(e,t,r,i,n){const s=ol(e),a=ul(s,e,t,r,n);return a!==i&&(a&&(t=rt(e,t,a,void 0,n)),s.set(r,i)),t}function ul(e,t,r,i,n){let s=e.get(i);if(s!=null)return s;s=0;for(let a=0;a<i.length;a++){const o=i[a];Or(t,o,n)!=null&&(s!==0&&(r=rt(t,r,s,void 0,n)),s=o)}return e.set(i,s),s}function ll(e,t,r){let i=0|e[te];const n=pn(i),s=Or(e,r,n);let a;if(s!=null&&s[Ji]===en){if(!Mt(s))return mn(s),s.v;a=s.v}else Array.isArray(s)&&(a=s);if(a){const o=0|a[te];2&o&&(a=fn(a,o))}return a=wi(a,t),a!==s&&rt(e,i,r,a,n),a}function F2(e,t,r,i,n){let s=!1;if((i=Or(e,i,n,(a=>{const o=tl(a,r,!1,t);return s=o!==a&&o!=null,o})))!=null)return s&&!Mt(i)&&Ri(e,t),i}function Se(e,t,r,i){let n=e.v,s=0|n[te];if((t=F2(n,s,t,r,i))==null)return t;if(s=0|n[te],!Mt(e,s)){const a=il(t);a!==t&&(mn(e)&&(n=e.v,s=0|n[te]),s=rt(n,s,r,t=a,i),Ri(n,s))}return t}function V2(e,t,r,i,n,s,a,o){var u=Mt(e,r);s=u?1:s,a=!!a||s===3,u=o&&!u,(s===2||u)&&mn(e)&&(r=0|(t=e.v)[te]);var d=(e=sl(t,n))===zi?7:0|e[te],p=al(d,r);if(o=!(4&p)){var h=e,m=r;const _=!!(2&p);_&&(m|=2);let y=!_,x=!0,S=0,b=0;for(;S<h.length;S++){const w=tl(h[S],i,!1,m);if(w instanceof i){if(!_){const k=Mt(w);y&&(y=!k),x&&(x=k)}h[b++]=w}}b<S&&(h.length=b),p|=4,p=x?-4097&p:4096|p,p=y?8|p:-9&p}if(p!==d&&(st(e,p),2&p&&Object.freeze(e)),u&&!(8&p||!e.length&&(s===1||s===4&&(2&p||!(16&p)&&32&r)))){for(bi(p)&&(e=ir(e),p=$i(p,r),r=rt(t,r,n,e)),i=e,u=p,d=0;d<i.length;d++)(h=i[d])!==(p=il(h))&&(i[d]=p);u|=8,st(e,p=u=i.length?4096|u:-4097&u)}return D2(e,p,t,r,n,s,o,a)}function zr(e,t,r){const i=e.v;return V2(e,i,0|i[te],t,r,yi(),!1,!0)}function G2(e){return e==null&&(e=void 0),e}function oe(e,t,r,i,n){return ze(e,r,i=G2(i),n),i&&!Mt(i)&&Ri(e.v),e}function Wn(e,t,r,i){e:{var n=i=G2(i);gn(e);const s=e.v;let a=0|s[te];if(n==null){const o=ol(s);if(ul(o,s,a,r)!==t)break e;o.set(r,0)}else a=U2(s,a,r,t);rt(s,a,t,n)}i&&!Mt(i)&&Ri(e.v)}function $i(e,t){return-273&(2&t?2|e:-3&e)}function dl(e,t,r,i){var n=i;gn(e),e=V2(e,i=e.v,0|i[te],r,t,2,!0),n=n??new r,e.push(n),t=r=e===zi?7:0|e[te],(n=Mt(n))?(r&=-9,e.length===1&&(r&=-4097)):r|=4096,r!==t&&st(e,r),n||Ri(i)}function qt(e,t,r){return hn(Ge(e,t,void 0,r))}function Ye(e,t){return Ge(e,t,void 0,void 0,mr)??0}function Rr(e,t,r){if(r!=null){if(typeof r!="number"||!ha(r))throw gu("int32");r|=0}ze(e,t,r)}function se(e,t,r){ze(e,t,Pn(r))}function Nt(e,t,r){qr(e,t,as(r),"")}function Zs(e,t,r){{gn(e);const a=e.v;let o=0|a[te];if(r==null)rt(a,o,t);else{var i=e=r===zi?7:0|r[te],n=bi(e),s=n||Object.isFrozen(r);for(n||(e=0),s||(r=ir(r),i=0,e=$i(e,o),s=!1),e|=5,e|=(4&e?512&e?512:1024&e?1024:0:void 0)??1024,n=0;n<r.length;n++){const u=r[n],d=R2(u);Object.is(u,d)||(s&&(r=ir(r),i=0,e=$i(e,o),s=!1),r[n]=d)}e!==i&&(s&&(r=ir(r),e=$i(e,o)),st(r,e)),rt(a,o,t,r)}}}function ga(e,t,r){gn(e),_i(e,t,pt,2,!0).push(R2(r))}var Pi=class{constructor(e,t,r){if(this.buffer=e,r&&!t)throw Error();this.g=t}};function cl(e,t){if(typeof e=="string")return new Pi(_2(e),t);if(Array.isArray(e))return new Pi(new Uint8Array(e),t);if(e.constructor===Uint8Array)return new Pi(e,!1);if(e.constructor===ArrayBuffer)return e=new Uint8Array(e),new Pi(e,!1);if(e.constructor===gr)return t=Zu(e)||new Uint8Array(0),new Pi(t,!0,e);if(e instanceof Uint8Array)return e=e.constructor===Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),new Pi(e,!1);throw Error()}function pl(e,t){let r,i=0,n=0,s=0;const a=e.h;let o=e.g;do r=a[o++],i|=(127&r)<<s,s+=7;while(s<32&&128&r);if(s>32)for(n|=(127&r)>>4,s=3;s<32&&128&r;s+=7)r=a[o++],n|=(127&r)<<s;if(vi(e,o),!(128&r))return t(i>>>0,n>>>0);throw Error()}function hl(e){let t=0,r=e.g;const i=r+10,n=e.h;for(;r<i;){const s=n[r++];if(t|=s,(128&s)==0)return vi(e,r),!!(127&t)}throw Error()}function Kr(e){const t=e.h;let r=e.g,i=t[r++],n=127&i;if(128&i&&(i=t[r++],n|=(127&i)<<7,128&i&&(i=t[r++],n|=(127&i)<<14,128&i&&(i=t[r++],n|=(127&i)<<21,128&i&&(i=t[r++],n|=i<<28,128&i&&128&t[r++]&&128&t[r++]&&128&t[r++]&&128&t[r++]&&128&t[r++])))))throw Error();return vi(e,r),n}function yr(e){return Kr(e)>>>0}function Ys(e){var t=e.h;const r=e.g;var i=t[r],n=t[r+1];const s=t[r+2];return t=t[r+3],vi(e,e.g+4),e=2*((n=(i<<0|n<<8|s<<16|t<<24)>>>0)>>31)+1,i=n>>>23&255,n&=8388607,i==255?n?NaN:e*(1/0):i==0?1401298464324817e-60*e*n:e*Math.pow(2,i-150)*(n+8388608)}function Sv(e){return Kr(e)}function vi(e,t){if(e.g=t,t>e.l)throw Error()}function q2(e,t){if(t<0)throw Error();const r=e.g;if((t=r+t)>e.l)throw Error();return e.g=t,r}function W2(e,t){if(t==0)return Ei();var r=q2(e,t);return e.Y&&e.j?r=e.h.subarray(r,r+t):(e=e.h,r=r===(t=r+t)?new Uint8Array(0):sv?e.slice(r,t):new Uint8Array(e.subarray(r,t))),r.length==0?Ei():new gr(r,Xi)}var Dp=[];function H2(e,t,r,i){if(Xs.length){const n=Xs.pop();return n.o(i),n.g.init(e,t,r,i),n}return new kv(e,t,r,i)}function j2(e){e.g.clear(),e.l=-1,e.h=-1,Xs.length<100&&Xs.push(e)}function K2(e){var t=e.g;if(t.g==t.l)return!1;e.m=e.g.g;var r=yr(e.g);if(t=r>>>3,!((r&=7)>=0&&r<=5)||t<1)throw Error();return e.l=t,e.h=r,!0}function Gs(e){switch(e.h){case 0:e.h!=0?Gs(e):hl(e.g);break;case 1:vi(e=e.g,e.g+8);break;case 2:if(e.h!=2)Gs(e);else{var t=yr(e.g);vi(e=e.g,e.g+t)}break;case 5:vi(e=e.g,e.g+4);break;case 3:for(t=e.l;;){if(!K2(e))throw Error();if(e.h==4){if(e.l!=t)throw Error();break}Gs(e)}break;default:throw Error()}}function os(e,t,r){const i=e.g.l;var n=yr(e.g);let s=(n=e.g.g+n)-i;if(s<=0&&(e.g.l=n,r(t,e,void 0,void 0,void 0),s=n-e.g.g),s)throw Error();return e.g.g=n,e.g.l=i,t}function fl(e){var t=yr(e.g),r=q2(e=e.g,t);if(e=e.h,L$){var i,n=e;(i=ro)||(i=ro=new TextDecoder("utf-8",{fatal:!0})),t=r+t,n=r===0&&t===n.length?n:n.subarray(r,t);try{var s=i.decode(n)}catch(o){if(vs===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),vs=!0}catch{vs=!1}}throw!vs&&(ro=void 0),o}}else{t=(s=r)+t,r=[];let o,u=null;for(;s<t;){var a=e[s++];a<128?r.push(a):a<224?s>=t?ai():(o=e[s++],a<194||(192&o)!=128?(s--,ai()):r.push((31&a)<<6|63&o)):a<240?s>=t-1?ai():(o=e[s++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(i=e[s++]))!=128?(s--,ai()):r.push((15&a)<<12|(63&o)<<6|63&i)):a<=244?s>=t-2?ai():(o=e[s++],(192&o)!=128||o-144+(a<<28)>>30!=0||(192&(i=e[s++]))!=128||(192&(n=e[s++]))!=128?(s--,ai()):(a=(7&a)<<18|(63&o)<<12|(63&i)<<6|63&n,a-=65536,r.push(55296+(a>>10&1023),56320+(1023&a)))):ai(),r.length>=8192&&(u=bp(u,r),r.length=0)}s=bp(u,r)}return s}function Z2(e){const t=yr(e.g);return W2(e.g,t)}function ya(e,t,r){var i=yr(e.g);for(i=e.g.g+i;e.g.g<i;)r.push(t(e.g))}var kv=class{constructor(e,t,r,i){if(Dp.length){const n=Dp.pop();n.init(e,t,r,i),e=n}else e=new class{constructor(n,s,a,o){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(n,s,a,o)}init(n,s,a,{Y:o=!1,ea:u=!1}={}){this.Y=o,this.ea=u,n&&(n=cl(n,this.ea),this.h=n.buffer,this.j=n.g,this.m=s||0,this.l=a!==void 0?this.m+a:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(e,t,r,i);this.g=e,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:e=!1}={}){this.ha=e}},Xs=[];function Lp(e){return e?/^\d+$/.test(e)?(pa(e),new bu(Ve,Xe)):null:Ev||(Ev=new bu(0,0))}var bu=class{constructor(t,r){this.h=t>>>0,this.g=r>>>0}};let Ev;function Pp(e){return e?/^-?\d+$/.test(e)?(pa(e),new $u(Ve,Xe)):null:Tv||(Tv=new $u(0,0))}var $u=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let Tv;function Ki(e,t,r){for(;r>0||t>127;)e.g.push(127&t|128),t=(t>>>7|r<<25)>>>0,r>>>=7;e.g.push(t)}function _n(e,t){for(;t>127;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function _a(e,t){if(t>=0)_n(e,t);else{for(let r=0;r<9;r++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function ml(e){var t=Ve;e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function nn(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function Ht(e,t,r){_n(e.g,8*t+r)}function gl(e,t){return Ht(e,t,2),t=e.g.end(),nn(e,t),t.push(e.h),t}function yl(e,t){var r=t.pop();for(r=e.h+e.g.length()-r;r>127;)t.push(127&r|128),r>>>=7,e.h++;t.push(r),e.h++}function wa(e,t,r){Ht(e,t,2),_n(e.g,r.length),nn(e,e.g.end()),nn(e,r)}function Qs(e,t,r,i){r!=null&&(t=gl(e,t),i(r,e),yl(e,t))}function wr(){const e=class{constructor(){throw Error()}};return Object.setPrototypeOf(e,e.prototype),e}var _l=wr(),Y2=wr(),wl=wr(),bl=wr(),$l=wr(),X2=wr(),Iv=wr(),ba=wr(),Q2=wr(),J2=wr();function br(e,t,r){var i=e.v;Ct&&Ct in i&&(i=i[Ct])&&delete i[t.g],t.h?t.j(e,t.h,t.g,r,t.l):t.j(e,t.g,r,t.l)}var re=class{constructor(t,r){this.v=N2(t,r,void 0,2048)}toJSON(){return M2(this)}j(){var s;var t=l4,r=this.v,i=t.g,n=Ct;if(cn&&n&&((s=r[n])==null?void 0:s[i])!=null&&Qi(Z$,3),r=t.g,Ep&&Ct&&Ep===void 0&&(n=(i=this.v)[Ct])&&(n=n.da))try{n(i,r,_v)}catch(a){f2(a)}return t.h?t.m(this,t.h,t.g,t.l):t.m(this,t.g,t.defaultValue,t.l)}clone(){const t=this.v,r=0|t[te];return nl(this,t,r)?rl(this,t,!0):new this.constructor(fn(t,r,!1))}};re.prototype[Ji]=en,re.prototype.toString=function(){return this.v.toString()};var wn=class{constructor(t,r,i){this.g=t,this.h=r,t=_l,this.l=!!t&&i===t||!1}};function $a(e,t){return new wn(e,t,_l)}function eg(e,t,r,i,n){Qs(e,r,ng(t,i),n)}const Av=$a((function(e,t,r,i,n){return e.h===2&&(os(e,ll(t,i,r),n),!0)}),eg),Cv=$a((function(e,t,r,i,n){return e.h===2&&(os(e,ll(t,i,r),n),!0)}),eg);var va=Symbol(),xa=Symbol(),vu=Symbol(),Up=Symbol(),Fp=Symbol();let tg,rg;function Mi(e,t,r,i){var n=i[e];if(n)return n;(n={}).qa=i,n.T=(function(h){switch(typeof h){case"boolean":return $v||($v=[0,void 0,!0]);case"number":return h>0?void 0:h===0?vv||(vv=[0,void 0]):[-h,void 0];case"string":return[0,h];case"object":return h}})(i[0]);var s=i[1];let a=1;s&&s.constructor===Object&&(n.ba=s,typeof(s=i[++a])=="function"&&(n.ma=!0,tg??(tg=s),rg??(rg=i[a+1]),s=i[a+=2]));const o={};for(;s&&Array.isArray(s)&&s.length&&typeof s[0]=="number"&&s[0]>0;){for(var u=0;u<s.length;u++)o[s[u]]=s;s=i[++a]}for(u=1;s!==void 0;){let h;typeof s=="number"&&(u+=s,s=i[++a]);var d=void 0;if(s instanceof wn?h=s:(h=Av,a--),h==null?void 0:h.l){s=i[++a],d=i;var p=a;typeof s=="function"&&(s=s(),d[p]=s),d=s}for(p=u+1,typeof(s=i[++a])=="number"&&s<0&&(p-=s,s=i[++a]);u<p;u++){const m=o[u];d?r(n,u,h,d,m):t(n,u,h,m)}}return i[e]=n}function ig(e){return Array.isArray(e)?e[0]instanceof wn?e:[Cv,e]:[e,void 0]}function ng(e,t){return e instanceof re?e.v:Array.isArray(e)?wi(e,t):void 0}function vl(e,t,r,i){const n=r.g;e[t]=i?(s,a,o)=>n(s,a,o,i):n}function xl(e,t,r,i,n){const s=r.g;let a,o;e[t]=(u,d,p)=>s(u,d,p,o||(o=Mi(xa,vl,xl,i).T),a||(a=Sl(i)),n)}function Sl(e){let t=e[vu];if(t!=null)return t;const r=Mi(xa,vl,xl,e);return t=r.ma?(i,n)=>tg(i,n,r):(i,n)=>{for(;K2(n)&&n.h!=4;){var s=n.l,a=r[s];if(a==null){var o=r.ba;o&&(o=o[s])&&(o=zv(o))!=null&&(a=r[s]=o)}if(a==null||!a(n,i,s)){if(a=(o=n).m,Gs(o),o.ha)var u=void 0;else u=o.g.g-a,o.g.g=a,u=W2(o.g,u);a=void 0,o=i,u&&((a=o[Ct]??(o[Ct]=new wu))[s]??(a[s]=[])).push(u)}}return(i=fa(i))&&(i.da=r.qa[Fp]),!0},e[vu]=t,e[Fp]=Ov.bind(e),t}function Ov(e,t,r,i){var n=this[xa];const s=this[vu],a=wi(void 0,n.T),o=fa(e);if(o){var u=!1,d=n.ba;if(d){if(n=(p,h,m)=>{if(m.length!==0)if(d[h])for(const _ of m){p=H2(_);try{u=!0,s(a,p)}finally{j2(p)}}else i==null||i(e,h,m)},t==null)Ks(o,n);else if(o!=null){const p=o[t];p&&n(o,t,p)}if(u){let p=0|e[te];if(2&p&&2048&p&&!(r!=null&&r.Ka))throw Error();const h=pn(p),m=(_,y)=>{if(Or(e,_,h)!=null){if((r==null?void 0:r.Qa)===1)return;throw Error()}y!=null&&(p=rt(e,p,_,y,h)),delete o[_]};t==null?x2(a,0|a[te],((_,y)=>{m(_,y)})):m(t,Or(a,t,h))}}}}function zv(e){const t=(e=ig(e))[0].g;if(e=e[1]){const r=Sl(e),i=Mi(xa,vl,xl,e).T;return(n,s,a)=>t(n,s,a,i,r)}return t}function Sa(e,t,r){e[t]=r.h}function ka(e,t,r,i){let n,s;const a=r.h;e[t]=(o,u,d)=>a(o,u,d,s||(s=Mi(va,Sa,ka,i).T),n||(n=sg(i)))}function sg(e){let t=e[Up];if(!t){const r=Mi(va,Sa,ka,e);t=(i,n)=>ag(i,n,r),e[Up]=t}return t}function ag(e,t,r){x2(e,0|e[te],((i,n)=>{if(n!=null){var s=(function(a,o){var u=a[o];if(u)return u;if((u=a.ba)&&(u=u[o])){var d=(u=ig(u))[0].h;if(u=u[1]){const p=sg(u),h=Mi(va,Sa,ka,u).T;u=a.ma?rg(h,p):(m,_,y)=>d(m,_,y,h,p)}else u=d;return a[o]=u}})(r,i);s?s(t,n,i):i<500||Qi(yu,3)}})),(e=fa(e))&&Ks(e,((i,n,s)=>{for(nn(t,t.g.end()),i=0;i<s.length;i++)nn(t,Zu(s[i])||new Uint8Array(0))}))}const Rv=Ot(0);function bn(e,t){if(Array.isArray(t)){var r=0|t[te];if(4&r)return t;for(var i=0,n=0;i<t.length;i++){const s=e(t[i]);s!=null&&(t[n++]=s)}return n<i&&(t.length=n),(e=-1537&(5|r))!==r&&st(t,e),2&e&&Object.freeze(t),t}}function mt(e,t,r){return new wn(e,t,r)}function $n(e,t,r){return new wn(e,t,r)}function gt(e,t,r){rt(e,0|e[te],t,r,pn(0|e[te]))}var Mv=$a((function(e,t,r,i,n){if(e.h!==2)return!1;if(e=ir(e=os(e,wi([void 0,void 0],i),n)),n=pn(i=0|t[te]),2&i)throw Error();let s=Or(t,r,n);if(s instanceof Cr)(2&s.J)!=0?(s=s.V(),s.push(e),rt(t,i,r,s,n)):s.Ma(e);else if(Array.isArray(s)){var a=0|s[te];8192&a||st(s,a|=8192),2&a&&(s=P2(s),rt(t,i,r,s,n)),s.push(e)}else rt(t,i,r,Zn([e]),n);return!0}),(function(e,t,r,i,n){if(t instanceof Cr)t.forEach(((s,a)=>{Qs(e,r,wi([a,s],i),n)}));else if(Array.isArray(t)){for(let s=0;s<t.length;s++){const a=t[s];Array.isArray(a)&&Qs(e,r,wi(a,i),n)}Zn(t)}}));function og(e,t,r){(t=mr(t))!=null&&(Ht(e,r,5),e=e.g,Xu(t),ml(e))}function ug(e,t,r){if(t=(function(i){if(i==null)return i;const n=typeof i;if(n==="bigint")return String(ns(64,i));if(ss(i)){if(n==="string")return C2(i);if(n==="number")return el(i)}})(t),t!=null&&(typeof t=="string"&&Pp(t),t!=null))switch(Ht(e,r,0),typeof t){case"number":e=e.g,tn(t),Ki(e,Ve,Xe);break;case"bigint":r=BigInt.asUintN(64,t),r=new $u(Number(r&BigInt(4294967295)),Number(r>>BigInt(32))),Ki(e.g,r.h,r.g);break;default:r=Pp(t),Ki(e.g,r.h,r.g)}}function lg(e,t,r){(t=hn(t))!=null&&t!=null&&(Ht(e,r,0),_a(e.g,t))}function dg(e,t,r){(t=T2(t))!=null&&(Ht(e,r,0),e.g.g.push(t?1:0))}function cg(e,t,r){(t=pt(t))!=null&&wa(e,r,h2(t))}function pg(e,t,r,i,n){Qs(e,r,ng(t,i),n)}function hg(e,t,r){(t=t==null||typeof t=="string"||t instanceof gr?t:void 0)!=null&&wa(e,r,cl(t,!0).buffer)}function fg(e,t,r){(t=I2(t))!=null&&t!=null&&(Ht(e,r,0),_n(e.g,t))}function mg(e,t,r){return(e.h===5||e.h===2)&&(t=yn(t,0|t[te],r),e.h==2?ya(e,Ys,t):t.push(Ys(e.g)),!0)}var Qe=mt((function(e,t,r){return e.h===5&&(gt(t,r,Ys(e.g)),!0)}),og,ba),Nv=$n(mg,(function(e,t,r){if((t=bn(mr,t))!=null)for(let a=0;a<t.length;a++){var i=e,n=r,s=t[a];s!=null&&(Ht(i,n,5),i=i.g,Xu(s),ml(i))}}),ba),kl=$n(mg,(function(e,t,r){if((t=bn(mr,t))!=null&&t.length){Ht(e,r,2),_n(e.g,4*t.length);for(let i=0;i<t.length;i++)r=e.g,Xu(t[i]),ml(r)}}),ba),Bv=mt((function(e,t,r){return e.h===5&&(gt(t,r,(e=Ys(e.g))===0?void 0:e),!0)}),og,ba),Zr=mt((function(e,t,r){return e.h!==0?e=!1:(gt(t,r,pl(e.g,E2)),e=!0),e}),ug,X2),ao=mt((function(e,t,r){return e.h!==0?t=!1:(gt(t,r,(e=pl(e.g,E2))===Rv?void 0:e),t=!0),t}),ug,X2),Dv=mt((function(e,t,r){return e.h!==0?e=!1:(gt(t,r,pl(e.g,ov)),e=!0),e}),(function(e,t,r){if(t=(function(i){if(i==null)return i;var n=typeof i;if(n==="bigint")return String(uv(64,i));if(ss(i)){if(n==="string")return n=rn(Number(i)),Ii(n)&&n>=0?i=String(n):((n=i.indexOf("."))!==-1&&(i=i.substring(0,n)),(n=i[0]!=="-"&&((n=i.length)<20||n===20&&i<="18446744073709551615"))||(pa(i),i=Yn(Ve,Xe))),i;if(n==="number")return(i=rn(i))>=0&&Ii(i)||(tn(i),i=k2(Ve,Xe)),i}})(t),t!=null&&(typeof t=="string"&&Lp(t),t!=null))switch(Ht(e,r,0),typeof t){case"number":e=e.g,tn(t),Ki(e,Ve,Xe);break;case"bigint":r=BigInt.asUintN(64,t),r=new bu(Number(r&BigInt(4294967295)),Number(r>>BigInt(32))),Ki(e.g,r.h,r.g);break;default:r=Lp(t),Ki(e.g,r.h,r.g)}}),Iv),tt=mt((function(e,t,r){return e.h===0&&(gt(t,r,Kr(e.g)),!0)}),lg,bl),us=$n((function(e,t,r){return(e.h===0||e.h===2)&&(t=yn(t,0|t[te],r),e.h==2?ya(e,Kr,t):t.push(Kr(e.g)),!0)}),(function(e,t,r){if((t=bn(hn,t))!=null&&t.length){r=gl(e,r);for(let i=0;i<t.length;i++)_a(e.g,t[i]);yl(e,r)}}),bl),qi=mt((function(e,t,r){return e.h===0&&(gt(t,r,(e=Kr(e.g))===0?void 0:e),!0)}),lg,bl),qe=mt((function(e,t,r){return e.h===0&&(gt(t,r,hl(e.g)),!0)}),dg,Y2),xi=mt((function(e,t,r){return e.h===0&&(gt(t,r,(e=hl(e.g))===!1?void 0:e),!0)}),dg,Y2),ht=$n((function(e,t,r){return e.h===2&&(e=fl(e),yn(t,0|t[te],r).push(e),!0)}),(function(e,t,r){if((t=bn(pt,t))!=null)for(let a=0;a<t.length;a++){var i=e,n=r,s=t[a];s!=null&&wa(i,n,h2(s))}}),wl),Wr=mt((function(e,t,r){return e.h===2&&(gt(t,r,(e=fl(e))===""?void 0:e),!0)}),cg,wl),Ne=mt((function(e,t,r){return e.h===2&&(gt(t,r,fl(e)),!0)}),cg,wl),lt=(function(e,t,r=_l){return new wn(e,t,r)})((function(e,t,r,i,n){return e.h===2&&(i=wi(void 0,i),yn(t,0|t[te],r).push(i),os(e,i,n),!0)}),(function(e,t,r,i,n){if(Array.isArray(t)){for(let s=0;s<t.length;s++)pg(e,t[s],r,i,n);1&(e=0|t[te])||st(t,1|e)}})),Le=$a((function(e,t,r,i,n,s){if(e.h!==2)return!1;let a=0|t[te];return U2(t,a,s,r,pn(a)),os(e,t=ll(t,i,r),n),!0}),pg),gg=mt((function(e,t,r){return e.h===2&&(gt(t,r,Z2(e)),!0)}),hg,Q2),Lv=$n((function(e,t,r){return(e.h===0||e.h===2)&&(t=yn(t,0|t[te],r),e.h==2?ya(e,yr,t):t.push(yr(e.g)),!0)}),(function(e,t,r){if((t=bn(I2,t))!=null)for(let a=0;a<t.length;a++){var i=e,n=r,s=t[a];s!=null&&(Ht(i,n,0),_n(i.g,s))}}),$l),Pv=mt((function(e,t,r){return e.h===0&&(gt(t,r,(e=yr(e.g))===0?void 0:e),!0)}),fg,$l),ft=mt((function(e,t,r){return e.h===0&&(gt(t,r,Kr(e.g)),!0)}),(function(e,t,r){(t=hn(t))!=null&&(t=parseInt(t,10),Ht(e,r,0),_a(e.g,t))}),J2);class Uv{constructor(t,r){var i=Dt;this.g=t,this.h=r,this.m=Se,this.j=oe,this.defaultValue=void 0,this.l=i.Oa!=null?S2:void 0}register(){la(this)}}function $r(e,t){return new Uv(e,t)}function Qr(e,t){return(r,i)=>{{const s={ea:!0};i&&Object.assign(s,i),r=H2(r,void 0,void 0,s);try{const a=new e,o=a.v;Sl(t)(o,r);var n=a}finally{j2(r)}}return n}}function Ea(e){return function(){const t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const a=this.g;return this.g=[],a}}}};ag(this.v,t,Mi(va,Sa,ka,e)),nn(t,t.g.end());const r=new Uint8Array(t.h),i=t.l,n=i.length;let s=0;for(let a=0;a<n;a++){const o=i[a];r.set(o,s),s+=o.length}return t.l=[r],r}}var Vp=class extends re{constructor(e){super(e)}},Gp=[0,Wr,mt((function(e,t,r){return e.h===2&&(gt(t,r,(e=Z2(e))===Ei()?void 0:e),!0)}),(function(e,t,r){if(t!=null){if(t instanceof re){const i=t.Ra;return void(i?(t=i(t),t!=null&&wa(e,r,cl(t,!0).buffer)):Qi(yu,3))}if(Array.isArray(t))return void Qi(yu,3)}hg(e,t,r)}),Q2)];let oo,qp=globalThis.trustedTypes;function Wp(e){var t;return oo===void 0&&(oo=(function(){let r=null;if(!qp)return r;try{const i=n=>n;r=qp.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return r})()),e=(t=oo)?t.createScriptURL(e):e,new class{constructor(r){this.g=r}toString(){return this.g+""}}(e)}function xs(e,...t){if(t.length===0)return Wp(e[0]);let r=e[0];for(let i=0;i<t.length;i++)r+=encodeURIComponent(t[i])+e[i+1];return Wp(r)}var yg=[0,tt,ft,qe,-1,us,ft,-1,qe],Fv=class extends re{constructor(e){super(e)}},_g=[0,qe,Ne,qe,ft,-1,$n((function(e,t,r){return(e.h===0||e.h===2)&&(t=yn(t,0|t[te],r),e.h==2?ya(e,Sv,t):t.push(Kr(e.g)),!0)}),(function(e,t,r){if((t=bn(hn,t))!=null&&t.length){r=gl(e,r);for(let i=0;i<t.length;i++)_a(e.g,t[i]);yl(e,r)}}),J2),Ne,-1,[0,qe,-1],ft,qe,-1],wg=[0,3,qe,-1,2,[0,[2],tt,Le,[0,mt((function(e,t,r){return e.h===0&&(gt(t,r,yr(e.g)),!0)}),fg,$l)]],[0,ft,qe,ft,qe,ft,qe,Ne,-1],[0,[3,4],Ne,-1,Le,[0,tt],Le,[0,ft]],[0]],bg=[0,Ne,-2],Hp=class extends re{constructor(e){super(e)}},$g=[0],vg=[0,tt,qe,1,qe,-4],Dt=class extends re{constructor(e){super(e,2)}},it={};it[336783863]=[0,Ne,qe,-1,tt,[0,[1,2,3,4,5,6,7,8,9],Le,$g,Le,_g,Le,bg,Le,vg,Le,yg,Le,[0,Ne,-2],Le,[0,Ne,ft],Le,wg,Le,[0,ft,-1,qe]],[0,Ne],qe,[0,[1,3],[2,4],Le,[0,us],-1,Le,[0,ht],-1,lt,[0,Ne,-1]],Ne];var jp=[0,ao,-1,xi,-3,ao,us,Wr,qi,ao,-1,xi,qi,xi,-2,Wr];function Ue(e,t){ga(e,3,t)}function be(e,t){ga(e,4,t)}var xt=class extends re{constructor(t){super(t,500)}o(t){return oe(this,0,7,t)}},Hn=[-1,{}],Kp=[0,Ne,1,Hn],Zp=[0,Ne,ht,Hn];function jt(e,t){dl(e,1,xt,t)}function We(e,t){ga(e,10,t)}function ke(e,t){ga(e,15,t)}var Lt=class extends re{constructor(t){super(t,500)}o(t){return oe(this,0,1001,t)}},xg=[-500,lt,[-500,Wr,-1,ht,-3,[-2,it,qe],lt,Gp,qi,-1,Kp,Zp,lt,[0,Wr,xi],Wr,jp,qi,ht,987,ht],4,lt,[-500,Ne,-1,[-1,{}],998,Ne],lt,[-500,Ne,ht,-1,[-2,{},qe],997,ht,-1],qi,lt,[-500,Ne,ht,Hn,998,ht],ht,qi,Kp,Zp,lt,[0,Wr,-1,Hn],ht,-2,jp,Wr,-1,xi,[0,xi,Pv],978,Hn,lt,Gp];Lt.prototype.g=Ea(xg);var Vv=Qr(Lt,xg),Gv=class extends re{constructor(t){super(t)}},Sg=class extends re{constructor(t){super(t)}g(){return zr(this,Gv,1)}},kg=[0,lt,[0,tt,Qe,Ne,-1]],Ta=Qr(Sg,kg),qv=class extends re{constructor(t){super(t)}},Wv=class extends re{constructor(t){super(t)}},uo=class extends re{constructor(t){super(t)}l(){return Se(this,qv,2)}g(){return zr(this,Wv,5)}},Eg=Qr(class extends re{constructor(e){super(e)}},[0,ht,us,kl,[0,ft,[0,tt,-3],[0,Qe,-3],[0,tt,-1,[0,lt,[0,tt,-2]]],lt,[0,Qe,-1,Ne,Qe]],Ne,-1,Zr,lt,[0,tt,Qe],ht,Zr]),Tg=class extends re{constructor(t){super(t)}},Zi=Qr(class extends re{constructor(e){super(e)}},[0,lt,[0,Qe,-4]]),Ig=class extends re{constructor(t){super(t)}},ls=Qr(class extends re{constructor(e){super(e)}},[0,lt,[0,Qe,-4]]),Hv=class extends re{constructor(t){super(t)}},jv=[0,tt,-1,kl,ft],Ag=class extends re{constructor(t){super(t)}};Ag.prototype.g=Ea([0,Qe,-4,Zr]);var Kv=class extends re{constructor(t){super(t)}},Zv=Qr(class extends re{constructor(e){super(e)}},[0,lt,[0,1,tt,Ne,kg],Zr]),Yp=class extends re{constructor(t){super(t)}},Yv=class extends re{constructor(t){super(t)}na(){const t=Ge(this,1,void 0,void 0,L2);return t??Ei()}},Xv=class extends re{constructor(t){super(t)}},Cg=[1,2],Qv=Qr(class extends re{constructor(e){super(e)}},[0,lt,[0,Cg,Le,[0,kl],Le,[0,gg],tt,Ne],Zr]),El=class extends re{constructor(t){super(t)}},Og=[0,Ne,tt,Qe,ht,-1],Xp=class extends re{constructor(t){super(t)}},Jv=[0,qe,-1],Qp=class extends re{constructor(t){super(t)}},qs=[1,2,3,4,5,6],Js=class extends re{constructor(t){super(t)}g(){return Ge(this,1,void 0,void 0,L2)!=null}l(){return pt(Ge(this,2))!=null}},Ke=class extends re{constructor(t){super(t)}g(){return T2(Ge(this,2))??!1}},zg=[0,gg,Ne,[0,tt,Zr,-1],[0,Dv,Zr]],Je=[0,zg,qe,[0,qs,Le,vg,Le,_g,Le,yg,Le,$g,Le,bg,Le,wg],ft],Ia=class extends re{constructor(t){super(t)}},Tl=[0,Je,Qe,-1,tt],e4=$r(502141897,Ia);it[502141897]=Tl;var t4=Qr(class extends re{constructor(e){super(e)}},[0,[0,ft,-1,Nv,Lv],jv]),Rg=class extends re{constructor(t){super(t)}},Mg=class extends re{constructor(t){super(t)}},xu=[0,Je,Qe,[0,Je],qe],r4=$r(508968150,Mg);it[508968150]=[0,Je,Tl,xu,Qe,[0,[0,zg]]],it[508968149]=xu;var Ui=class extends re{constructor(t){super(t)}l(){return Se(this,El,2)}g(){ze(this,2)}},Ng=[0,Je,Og];it[478825465]=Ng;var i4=class extends re{constructor(t){super(t)}},Bg=class extends re{constructor(t){super(t)}},Il=class extends re{constructor(t){super(t)}},Al=class extends re{constructor(t){super(t)}},Dg=class extends re{constructor(t){super(t)}},Jp=[0,Je,[0,Je],Ng,-1],Lg=[0,Je,Qe,tt],Cl=[0,Je,Qe],Pg=[0,Je,Lg,Cl,Qe],n4=$r(479097054,Dg);it[479097054]=[0,Je,Pg,Jp],it[463370452]=Jp,it[464864288]=Lg;var s4=$r(462713202,Al);it[462713202]=Pg,it[474472470]=Cl;var a4=class extends re{constructor(t){super(t)}},Ug=class extends re{constructor(t){super(t)}},Fg=class extends re{constructor(t){super(t)}},Vg=class extends re{constructor(t){super(t)}},Ol=[0,Je,Qe,-1,tt],Su=[0,Je,Qe,qe];Vg.prototype.g=Ea([0,Je,Cl,[0,Je],Tl,xu,Ol,Su]);var Gg=class extends re{constructor(t){super(t)}},o4=$r(456383383,Gg);it[456383383]=[0,Je,Og];var qg=class extends re{constructor(t){super(t)}},u4=$r(476348187,qg);it[476348187]=[0,Je,Jv];var Wg=class extends re{constructor(t){super(t)}},eh=class extends re{constructor(t){super(t)}},Hg=[0,ft,-1],l4=$r(458105876,class extends re{constructor(e){super(e)}g(){let e;var t=this.v;const r=0|t[te];return e=Mt(this,r),t=(function(i,n,s,a){var o=eh;!a&&mn(i)&&(s=0|(n=i.v)[te]);var u=Or(n,2);if(i=!1,u==null){if(a)return Mp();u=[]}else if(u.constructor===Cr){if(!(2&u.J)||a)return u;u=u.V()}else Array.isArray(u)?i=!!(2&(0|u[te])):u=[];if(a){if(!u.length)return Mp();i||(i=!0,is(u))}else i&&(i=!1,Zn(u),u=P2(u));return!i&&32&s&&rs(u,32),s=rt(n,s,2,a=new Cr(u,o,cv,void 0)),i||Ri(n,s),a})(this,t,r,e),!e&&eh&&(t.ra=!0),t}});it[458105876]=[0,Hg,Mv,[!0,Zr,[0,Ne,-1,ht]],[0,us,qe,ft]];var zl=class extends re{constructor(t){super(t)}},jg=$r(458105758,zl);it[458105758]=[0,Je,Ne,Hg];var lo=class extends re{constructor(t){super(t)}},th=[0,Bv,-1,xi],d4=class extends re{constructor(t){super(t)}},Kg=class extends re{constructor(t){super(t)}},ku=[1,2];Kg.prototype.g=Ea([0,ku,Le,th,Le,[0,lt,th]]);var Zg=class extends re{constructor(t){super(t)}},c4=$r(443442058,Zg);it[443442058]=[0,Je,Ne,tt,Qe,ht,-1,qe,Qe],it[514774813]=Ol;var Yg=class extends re{constructor(t){super(t)}},p4=$r(516587230,Yg);function Eu(e,t){return t=t?t.clone():new El,e.displayNamesLocale!==void 0?ze(t,1,as(e.displayNamesLocale)):e.displayNamesLocale===void 0&&ze(t,1),e.maxResults!==void 0?Rr(t,2,e.maxResults):"maxResults"in e&&ze(t,2),e.scoreThreshold!==void 0?se(t,3,e.scoreThreshold):"scoreThreshold"in e&&ze(t,3),e.categoryAllowlist!==void 0?Zs(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&ze(t,4),e.categoryDenylist!==void 0?Zs(t,5,e.categoryDenylist):"categoryDenylist"in e&&ze(t,5),t}function Xg(e){const t=Number(e);return Number.isSafeInteger(t)?t:String(e)}function Rl(e,t=-1,r=""){return{categories:e.map((i=>({index:qt(i,1)??0??-1,score:Ye(i,2)??0,categoryName:pt(Ge(i,3))??""??"",displayName:pt(Ge(i,4))??""??""}))),headIndex:t,headName:r}}function h4(e){const t={classifications:zr(e,Kv,1).map((r=>{var i;return Rl(((i=Se(r,Sg,4))==null?void 0:i.g())??[],qt(r,2)??0,pt(Ge(r,3))??"")}))};return(function(r){return r==null?r:typeof r=="bigint"?(_u(r)?r=Number(r):(r=ns(64,r),r=_u(r)?Number(r):String(r)),r):ss(r)?typeof r=="number"?el(r):C2(r):void 0})(Ge(e,2,void 0,void 0,js))!=null&&(t.timestampMs=Xg(Ge(e,2,void 0,void 0,js)??B2)),t}function Qg(e){var a,o;var t=_i(e,3,mr,yi()),r=_i(e,2,hn,yi()),i=_i(e,1,pt,yi()),n=_i(e,9,pt,yi());const s={categories:[],keypoints:[]};for(let u=0;u<t.length;u++)s.categories.push({score:t[u],index:r[u]??-1,categoryName:i[u]??"",displayName:n[u]??""});if((t=(a=Se(e,uo,4))==null?void 0:a.l())&&(s.boundingBox={originX:qt(t,1,Pr)??0,originY:qt(t,2,Pr)??0,width:qt(t,3,Pr)??0,height:qt(t,4,Pr)??0,angle:0}),(o=Se(e,uo,4))==null?void 0:o.g().length)for(const u of Se(e,uo,4).g())s.keypoints.push({x:Ge(u,1,void 0,Pr,mr)??0,y:Ge(u,2,void 0,Pr,mr)??0,score:Ge(u,4,void 0,Pr,mr)??0,label:pt(Ge(u,3,void 0,Pr))??""});return s}function Aa(e){const t=[];for(const r of zr(e,Ig,1))t.push({x:Ye(r,1)??0,y:Ye(r,2)??0,z:Ye(r,3)??0,visibility:Ye(r,4)??0});return t}function jn(e){const t=[];for(const r of zr(e,Tg,1))t.push({x:Ye(r,1)??0,y:Ye(r,2)??0,z:Ye(r,3)??0,visibility:Ye(r,4)??0});return t}function rh(e){return Array.from(e,(t=>t>127?t-256:t))}function ih(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let r=0,i=0,n=0;for(let s=0;s<e.length;s++)r+=e[s]*t[s],i+=e[s]*e[s],n+=t[s]*t[s];if(i<=0||n<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return r/Math.sqrt(i*n)}let Ss;it[516587230]=[0,Je,Ol,Su,Qe],it[518928384]=Su;const f4=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function Jg(e){if(e)return!0;if(Ss===void 0)try{await WebAssembly.instantiate(f4),Ss=!0}catch{Ss=!1}return Ss}async function ks(e,t,r){return{wasmLoaderPath:`${t}/${e}_${r=`wasm${r?"_module":""}${await Jg(r)?"":"_nosimd"}_internal`}.js`,wasmBinaryPath:`${t}/${e}_${r}.wasm`}}var Gi=class{};function e0(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&e.length>=1&&Number(e[1])>=17))}async function nh(e){if(typeof importScripts!="function"){const t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((r,i)=>{t.addEventListener("load",(()=>{r()}),!1),t.addEventListener("error",(n=>{i(n)}),!1),document.body.appendChild(t)}))}try{importScripts(e.toString())}catch(t){if(!(t instanceof TypeError))throw t;{const r=self.import;r?await r(e.toString()):await import(e.toString())}}}function t0(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function ie(e,t,r){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),r(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function sh(e,t,r){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(r?e.i._bindTextureToStream(r):e.i._bindTextureToCanvas(),!(r=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!0),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1);const[i,n]=t0(t);return!e.l||i===e.i.canvas.width&&n===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=n),[i,n]}function ah(e,t,r){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(t.length);for(let n=0;n<t.length;n++)i[n]=e.i.stringToNewUTF8(t[n]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),r(t);for(const n of i)e.i._free(n);e.i._free(t)}function cr(e,t,r){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=r}function Ur(e,t,r){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(n,s,a)=>{s?(r(i,a),i=[]):i.push(n)}}Gi.forVisionTasks=function(e,t=!1){return ks("vision",e??xs``,t)},Gi.forTextTasks=function(e,t=!1){return ks("text",e??xs``,t)},Gi.forGenAiTasks=function(e,t=!1){return ks("genai",e??xs``,t)},Gi.forAudioTasks=function(e,t=!1){return ks("audio",e??xs``,t)},Gi.isSimdSupported=function(e=!1){return Jg(e)};async function m4(e,t,r,i){return e=await(async(n,s,a,o,u)=>{if(s&&await nh(s),!self.ModuleFactory||a&&(await nh(a),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&u&&((s=self.Module).locateFile=u.locateFile,u.mainScriptUrlOrBlob&&(s.mainScriptUrlOrBlob=u.mainScriptUrlOrBlob)),u=await self.ModuleFactory(self.Module||u),self.ModuleFactory=self.Module=void 0,new n(u,o)})(e,r.wasmLoaderPath,r.assetLoaderPath,t,{locateFile:n=>n.endsWith(".wasm")?r.wasmBinaryPath.toString():r.assetBinaryPath&&n.endsWith(".data")?r.assetBinaryPath.toString():n}),await e.o(i),e}function co(e,t){const r=Se(e.baseOptions,Js,1)||new Js;typeof t=="string"?(ze(r,2,as(t)),ze(r,1)):t instanceof Uint8Array&&(ze(r,1,Yu(t,!1)),ze(r,2)),oe(e.baseOptions,0,1,r)}function oh(e){try{const t=e.H.length;if(t===1)throw Error(e.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+e.H.map((r=>r.message)).join(", "))}finally{e.H=[]}}function Y(e,t){e.C=Math.max(e.C,t)}function Ca(e,t){e.B=new xt,Nt(e.B,2,"PassThroughCalculator"),Ue(e.B,"free_memory"),be(e.B,"free_memory_unused_out"),We(t,"free_memory"),jt(t,e.B)}function sn(e,t){Ue(e.B,t),be(e.B,t+"_unused_out")}function Oa(e){e.g.addBoolToStream(!0,"free_memory",e.C)}var Tu=class{constructor(e){this.g=e,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){var r,i,n,s,a,o;if(t){const u=e.baseOptions||{};if((r=e.baseOptions)!=null&&r.modelAssetBuffer&&((i=e.baseOptions)!=null&&i.modelAssetPath))throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!((n=Se(this.baseOptions,Js,1))!=null&&n.g()||(s=Se(this.baseOptions,Js,1))!=null&&s.l()||(a=e.baseOptions)!=null&&a.modelAssetBuffer||(o=e.baseOptions)!=null&&o.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(d,p){let h=Se(d.baseOptions,Qp,3);if(!h){var m=h=new Qp,_=new Hp;Wn(m,4,qs,_)}"delegate"in p&&(p.delegate==="GPU"?(p=h,m=new Fv,Wn(p,2,qs,m)):(p=h,m=new Hp,Wn(p,4,qs,m))),oe(d.baseOptions,0,3,h)})(this,u),u.modelAssetPath)return fetch(u.modelAssetPath.toString()).then((d=>{if(d.ok)return d.arrayBuffer();throw Error(`Failed to fetch model: ${u.modelAssetPath} (${d.status})`)})).then((d=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(d),!0,!1,!1),co(this,"/model.dat"),this.m(),this.L()}));if(u.modelAssetBuffer instanceof Uint8Array)co(this,u.modelAssetBuffer);else if(u.modelAssetBuffer)return(async function(d){const p=[];for(var h=0;;){const{done:m,value:_}=await d.read();if(m)break;p.push(_),h+=_.length}if(p.length===0)return new Uint8Array(0);if(p.length===1)return p[0];d=new Uint8Array(h),h=0;for(const m of p)d.set(m,h),h+=m.length;return d})(u.modelAssetBuffer).then((d=>{co(this,d),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let e;if(this.g.ca((t=>{e=Vv(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((r,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(e,t),this.B=void 0,oh(this)}finishProcessing(){this.g.finishProcessing(),oh(this)}close(){this.B=void 0,this.g.closeGraph()}};function jr(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}Tu.prototype.close=Tu.prototype.close;class g4{constructor(t,r,i,n){this.g=t,this.h=r,this.m=i,this.l=n}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function uh(e,t,r){const i=e.g;if(r=jr(i.createShader(r),"Failed to create WebGL shader"),i.shaderSource(r,t),i.compileShader(r),!i.getShaderParameter(r,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(r)}`);return i.attachShader(e.h,r),r}function lh(e,t){const r=e.g,i=jr(r.createVertexArray(),"Failed to create vertex array");r.bindVertexArray(i);const n=jr(r.createBuffer(),"Failed to create buffer");r.bindBuffer(r.ARRAY_BUFFER,n),r.enableVertexAttribArray(e.O),r.vertexAttribPointer(e.O,2,r.FLOAT,!1,0,0),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),r.STATIC_DRAW);const s=jr(r.createBuffer(),"Failed to create buffer");return r.bindBuffer(r.ARRAY_BUFFER,s),r.enableVertexAttribArray(e.L),r.vertexAttribPointer(e.L,2,r.FLOAT,!1,0,0),r.bufferData(r.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),r.STATIC_DRAW),r.bindBuffer(r.ARRAY_BUFFER,null),r.bindVertexArray(null),new g4(r,i,n,s)}function Ml(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function y4(e,t,r,i){return Ml(e,t),e.h||(e.m(),e.D()),r?(e.u||(e.u=lh(e,!0)),r=e.u):(e.A||(e.A=lh(e,!1)),r=e.A),t.useProgram(e.h),r.bind(),e.l(),e=i(),r.g.bindVertexArray(null),e}function r0(e,t,r){return Ml(e,t),e=jr(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,r??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,r??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function i0(e,t,r){Ml(e,t),e.B||(e.B=jr(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,r,0)}function _4(e){var t;(t=e.g)==null||t.bindFramebuffer(e.g.FRAMEBUFFER,null)}var n0=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const e=this.g;if(this.h=jr(e.createProgram(),"Failed to create WebGL program"),this.X=uh(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.W=uh(this,this.H(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.O=e.getAttribLocation(this.h,"aVertex"),this.L=e.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){const e=this.g;e.deleteProgram(this.h),e.deleteShader(this.X),e.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}};function Ir(e,t){switch(t){case 0:return e.g.find((r=>r instanceof Uint8Array));case 1:return e.g.find((r=>r instanceof Float32Array));case 2:return e.g.find((r=>typeof WebGLTexture<"u"&&r instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Iu(e){var t=Ir(e,1);if(!t){if(t=Ir(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);const i=an(e);var r=Nl(e);if(i0(r,i,s0(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){r=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,r);for(let n=0,s=0;n<t.length;++n,s+=4)t[n]=r[s]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function s0(e){let t=Ir(e,2);if(!t){const r=an(e);t=o0(e);const i=Iu(e),n=a0(e);r.texImage2D(r.TEXTURE_2D,0,n,e.width,e.height,0,r.RED,r.FLOAT,i),Au(e)}return t}function an(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=jr(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function a0(e){if(e=an(e),!Es)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))Es=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Es=e.R16F}return Es}function Nl(e){return e.l||(e.l=new n0),e.l}function o0(e){const t=an(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let r=Ir(e,2);return r||(r=r0(Nl(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(r),e.j=!0),t.bindTexture(t.TEXTURE_2D,r),r}function Au(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}var Es,at=class{constructor(e,t,r,i,n,s,a){this.g=e,this.m=t,this.j=r,this.canvas=i,this.l=n,this.width=s,this.height=a,this.j&&--dh===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Ir(this,0)}ka(){return!!Ir(this,1)}R(){return!!Ir(this,2)}ja(){return(t=Ir(e=this,0))||(t=Iu(e),t=new Uint8Array(t.map((r=>Math.round(255*r)))),e.g.push(t)),t;var e,t}ia(){return Iu(this)}N(){return s0(this)}clone(){const e=[];for(const t of this.g){let r;if(t instanceof Uint8Array)r=new Uint8Array(t);else if(t instanceof Float32Array)r=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{const i=an(this),n=Nl(this);i.activeTexture(i.TEXTURE1),r=r0(n,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,r);const s=a0(this);i.texImage2D(i.TEXTURE_2D,0,s,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),i0(n,i,r),y4(n,i,!1,(()=>{o0(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Au(this)})),_4(n),Au(this)}}e.push(r)}return new at(e,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&an(this).deleteTexture(Ir(this,2)),dh=-1}};at.prototype.close=at.prototype.close,at.prototype.clone=at.prototype.clone,at.prototype.getAsWebGLTexture=at.prototype.N,at.prototype.getAsFloat32Array=at.prototype.ia,at.prototype.getAsUint8Array=at.prototype.ja,at.prototype.hasWebGLTexture=at.prototype.R,at.prototype.hasFloat32Array=at.prototype.ka,at.prototype.hasUint8Array=at.prototype.Fa;var dh=250;function nr(...e){return e.map((([t,r])=>({start:t,end:r})))}const w4=(function(e){return class extends e{Ja(){this.i._registerModelResourcesGraphService()}}})((ch=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:e0()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){const t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){const r=e.length,i=this.i._malloc(r);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(r,i):this.i._changeTextGraph(r,i),this.i._free(i)}configureAudio(e,t,r,i,n){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),ie(this,i||"input_audio",(s=>{ie(this,n=n||"audio_header",(a=>{this.i._configureAudio(s,a,e,t??0,r)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}ca(e){cr(this,"__graph_config__",(t=>{e(t)})),ie(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,r){this.addAudioToStreamWithShape(e,0,0,t,r)}addAudioToStreamWithShape(e,t,r,i,n){const s=4*e.length;this.h!==s&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(s),this.h=s),this.i.HEAPF32.set(e,this.g/4),ie(this,i,(a=>{this.i._addAudioToInputStream(this.g,t,r,a,n)}))}addGpuBufferToStream(e,t,r){ie(this,t,(i=>{const[n,s]=sh(this,e,i);this.i._addBoundTextureToStream(i,n,s,r)}))}addBoolToStream(e,t,r){ie(this,t,(i=>{this.i._addBoolToInputStream(e,i,r)}))}addDoubleToStream(e,t,r){ie(this,t,(i=>{this.i._addDoubleToInputStream(e,i,r)}))}addFloatToStream(e,t,r){ie(this,t,(i=>{this.i._addFloatToInputStream(e,i,r)}))}addIntToStream(e,t,r){ie(this,t,(i=>{this.i._addIntToInputStream(e,i,r)}))}addUintToStream(e,t,r){ie(this,t,(i=>{this.i._addUintToInputStream(e,i,r)}))}addStringToStream(e,t,r){ie(this,t,(i=>{ie(this,e,(n=>{this.i._addStringToInputStream(n,i,r)}))}))}addStringRecordToStream(e,t,r){ie(this,t,(i=>{ah(this,Object.keys(e),(n=>{ah(this,Object.values(e),(s=>{this.i._addFlatHashMapToInputStream(n,s,Object.keys(e).length,i,r)}))}))}))}addProtoToStream(e,t,r,i){ie(this,r,(n=>{ie(this,t,(s=>{const a=this.i._malloc(e.length);this.i.HEAPU8.set(e,a),this.i._addProtoToInputStream(a,e.length,s,n,i),this.i._free(a)}))}))}addEmptyPacketToStream(e,t){ie(this,e,(r=>{this.i._addEmptyPacketToInputStream(r,t)}))}addBoolVectorToStream(e,t,r){ie(this,t,(i=>{const n=this.i._allocateBoolVector(e.length);if(!n)throw Error("Unable to allocate new bool vector on heap.");for(const s of e)this.i._addBoolVectorEntry(n,s);this.i._addBoolVectorToInputStream(n,i,r)}))}addDoubleVectorToStream(e,t,r){ie(this,t,(i=>{const n=this.i._allocateDoubleVector(e.length);if(!n)throw Error("Unable to allocate new double vector on heap.");for(const s of e)this.i._addDoubleVectorEntry(n,s);this.i._addDoubleVectorToInputStream(n,i,r)}))}addFloatVectorToStream(e,t,r){ie(this,t,(i=>{const n=this.i._allocateFloatVector(e.length);if(!n)throw Error("Unable to allocate new float vector on heap.");for(const s of e)this.i._addFloatVectorEntry(n,s);this.i._addFloatVectorToInputStream(n,i,r)}))}addIntVectorToStream(e,t,r){ie(this,t,(i=>{const n=this.i._allocateIntVector(e.length);if(!n)throw Error("Unable to allocate new int vector on heap.");for(const s of e)this.i._addIntVectorEntry(n,s);this.i._addIntVectorToInputStream(n,i,r)}))}addUintVectorToStream(e,t,r){ie(this,t,(i=>{const n=this.i._allocateUintVector(e.length);if(!n)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of e)this.i._addUintVectorEntry(n,s);this.i._addUintVectorToInputStream(n,i,r)}))}addStringVectorToStream(e,t,r){ie(this,t,(i=>{const n=this.i._allocateStringVector(e.length);if(!n)throw Error("Unable to allocate new string vector on heap.");for(const s of e)ie(this,s,(a=>{this.i._addStringVectorEntry(n,a)}));this.i._addStringVectorToInputStream(n,i,r)}))}addBoolToInputSidePacket(e,t){ie(this,t,(r=>{this.i._addBoolToInputSidePacket(e,r)}))}addDoubleToInputSidePacket(e,t){ie(this,t,(r=>{this.i._addDoubleToInputSidePacket(e,r)}))}addFloatToInputSidePacket(e,t){ie(this,t,(r=>{this.i._addFloatToInputSidePacket(e,r)}))}addIntToInputSidePacket(e,t){ie(this,t,(r=>{this.i._addIntToInputSidePacket(e,r)}))}addUintToInputSidePacket(e,t){ie(this,t,(r=>{this.i._addUintToInputSidePacket(e,r)}))}addStringToInputSidePacket(e,t){ie(this,t,(r=>{ie(this,e,(i=>{this.i._addStringToInputSidePacket(i,r)}))}))}addProtoToInputSidePacket(e,t,r){ie(this,r,(i=>{ie(this,t,(n=>{const s=this.i._malloc(e.length);this.i.HEAPU8.set(e,s),this.i._addProtoToInputSidePacket(s,e.length,n,i),this.i._free(s)}))}))}addBoolVectorToInputSidePacket(e,t){ie(this,t,(r=>{const i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const n of e)this.i._addBoolVectorEntry(i,n);this.i._addBoolVectorToInputSidePacket(i,r)}))}addDoubleVectorToInputSidePacket(e,t){ie(this,t,(r=>{const i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const n of e)this.i._addDoubleVectorEntry(i,n);this.i._addDoubleVectorToInputSidePacket(i,r)}))}addFloatVectorToInputSidePacket(e,t){ie(this,t,(r=>{const i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const n of e)this.i._addFloatVectorEntry(i,n);this.i._addFloatVectorToInputSidePacket(i,r)}))}addIntVectorToInputSidePacket(e,t){ie(this,t,(r=>{const i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const n of e)this.i._addIntVectorEntry(i,n);this.i._addIntVectorToInputSidePacket(i,r)}))}addUintVectorToInputSidePacket(e,t){ie(this,t,(r=>{const i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const n of e)this.i._addUintVectorEntry(i,n);this.i._addUintVectorToInputSidePacket(i,r)}))}addStringVectorToInputSidePacket(e,t){ie(this,t,(r=>{const i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const n of e)ie(this,n,(s=>{this.i._addStringVectorEntry(i,s)}));this.i._addStringVectorToInputSidePacket(i,r)}))}attachBoolListener(e,t){cr(this,e,t),ie(this,e,(r=>{this.i._attachBoolListener(r)}))}attachBoolVectorListener(e,t){Ur(this,e,t),ie(this,e,(r=>{this.i._attachBoolVectorListener(r)}))}attachIntListener(e,t){cr(this,e,t),ie(this,e,(r=>{this.i._attachIntListener(r)}))}attachIntVectorListener(e,t){Ur(this,e,t),ie(this,e,(r=>{this.i._attachIntVectorListener(r)}))}attachUintListener(e,t){cr(this,e,t),ie(this,e,(r=>{this.i._attachUintListener(r)}))}attachUintVectorListener(e,t){Ur(this,e,t),ie(this,e,(r=>{this.i._attachUintVectorListener(r)}))}attachDoubleListener(e,t){cr(this,e,t),ie(this,e,(r=>{this.i._attachDoubleListener(r)}))}attachDoubleVectorListener(e,t){Ur(this,e,t),ie(this,e,(r=>{this.i._attachDoubleVectorListener(r)}))}attachFloatListener(e,t){cr(this,e,t),ie(this,e,(r=>{this.i._attachFloatListener(r)}))}attachFloatVectorListener(e,t){Ur(this,e,t),ie(this,e,(r=>{this.i._attachFloatVectorListener(r)}))}attachStringListener(e,t){cr(this,e,t),ie(this,e,(r=>{this.i._attachStringListener(r)}))}attachStringVectorListener(e,t){Ur(this,e,t),ie(this,e,(r=>{this.i._attachStringVectorListener(r)}))}attachProtoListener(e,t,r){cr(this,e,t),ie(this,e,(i=>{this.i._attachProtoListener(i,r||!1)}))}attachProtoVectorListener(e,t,r){Ur(this,e,t),ie(this,e,(i=>{this.i._attachProtoVectorListener(i,r||!1)}))}attachAudioListener(e,t,r){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),cr(this,e,((i,n)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,n)})),ie(this,e,(i=>{this.i._attachAudioListener(i,r||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends ch{get ga(){return this.i}pa(e,t,r){ie(this,t,(i=>{const[n,s]=sh(this,e,i);this.ga._addBoundTextureAsImageToStream(i,n,s,r)}))}Z(e,t){cr(this,e,t),ie(this,e,(r=>{this.ga._attachImageListener(r)}))}aa(e,t){Ur(this,e,t),ie(this,e,(r=>{this.ga._attachImageVectorListener(r)}))}}));var ch,sr=class extends w4{};async function ve(e,t,r){return(async function(i,n,s,a){return m4(i,n,s,a)})(e,r.canvas??(e0()?void 0:document.createElement("canvas")),t,r)}function u0(e,t,r,i){if(e.U){const s=new Ag;if(r!=null&&r.regionOfInterest){if(!e.oa)throw Error("This task doesn't support region-of-interest.");var n=r.regionOfInterest;if(n.left>=n.right||n.top>=n.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(n.left<0||n.top<0||n.right>1||n.bottom>1)throw Error("Expected RectF values to be in [0,1].");se(s,1,(n.left+n.right)/2),se(s,2,(n.top+n.bottom)/2),se(s,4,n.right-n.left),se(s,3,n.bottom-n.top)}else se(s,1,.5),se(s,2,.5),se(s,4,1),se(s,3,1);if(r!=null&&r.rotationDegrees){if((r==null?void 0:r.rotationDegrees)%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(se(s,5,-Math.PI*r.rotationDegrees/180),(r==null?void 0:r.rotationDegrees)%180!=0){const[a,o]=t0(t);r=Ye(s,3)*o/a,n=Ye(s,4)*a/o,se(s,4,r),se(s,3,n)}}e.g.addProtoToStream(s.g(),"mediapipe.NormalizedRect",e.U,i)}e.g.pa(t,e.X,i??performance.now()),e.finishProcessing()}function ar(e,t,r){var i;if((i=e.baseOptions)!=null&&i.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");u0(e,t,r,e.C+1)}function vr(e,t,r,i){var n;if(!((n=e.baseOptions)!=null&&n.g()))throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");u0(e,t,r,i)}function on(e,t,r,i){var n=t.data;const s=t.width,a=s*(t=t.height);if((n instanceof Uint8Array||n instanceof Float32Array)&&n.length!==a)throw Error("Unsupported channel count: "+n.length/a);return e=new at([n],r,!1,e.g.i.canvas,e.P,s,t),i?e.clone():e}var Bt=class extends Tu{constructor(t,r,i,n){super(t),this.g=t,this.X=r,this.U=i,this.oa=n,this.P=new n0}l(t,r=!0){if("runningMode"in t&&ze(this.baseOptions,2,Xn(!!t.runningMode&&t.runningMode!=="IMAGE")),t.canvas!==void 0&&this.g.i.canvas!==t.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(t,r)}close(){this.P.close(),super.close()}};Bt.prototype.close=Bt.prototype.close;var Ft=class extends Bt{constructor(t,r){super(new sr(t,r),"image_in","norm_rect_in",!1),this.j={detections:[]},oe(t=this.h=new Ia,0,1,r=new Ke),se(this.h,2,.5),se(this.h,3,.3)}get baseOptions(){return Se(this.h,Ke,1)}set baseOptions(t){oe(this.h,0,1,t)}o(t){return"minDetectionConfidence"in t&&se(this.h,2,t.minDetectionConfidence??.5),"minSuppressionThreshold"in t&&se(this.h,3,t.minSuppressionThreshold??.3),this.l(t)}F(t,r){return this.j={detections:[]},ar(this,t,r),this.j}G(t,r,i){return this.j={detections:[]},vr(this,t,i,r),this.j}m(){var t=new Lt;We(t,"image_in"),We(t,"norm_rect_in"),ke(t,"detections");const r=new Dt;br(r,e4,this.h);const i=new xt;Nt(i,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Ue(i,"IMAGE:image_in"),Ue(i,"NORM_RECT:norm_rect_in"),be(i,"DETECTIONS:detections"),i.o(r),jt(t,i),this.g.attachProtoVectorListener("detections",((n,s)=>{for(const a of n)n=Eg(a),this.j.detections.push(Qg(n));Y(this,s)})),this.g.attachEmptyPacketListener("detections",(n=>{Y(this,n)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Ft.prototype.detectForVideo=Ft.prototype.G,Ft.prototype.detect=Ft.prototype.F,Ft.prototype.setOptions=Ft.prototype.o,Ft.createFromModelPath=async function(e,t){return ve(Ft,e,{baseOptions:{modelAssetPath:t}})},Ft.createFromModelBuffer=function(e,t){return ve(Ft,e,{baseOptions:{modelAssetBuffer:t}})},Ft.createFromOptions=function(e,t){return ve(Ft,e,t)};var Bl=nr([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Dl=nr([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Ll=nr([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),l0=nr([474,475],[475,476],[476,477],[477,474]),Pl=nr([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Ul=nr([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),d0=nr([469,470],[470,471],[471,472],[472,469]),Fl=nr([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),c0=[...Bl,...Dl,...Ll,...Pl,...Ul,...Fl],p0=nr([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function ph(e){e.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var je=class extends Bt{constructor(t,r){super(new sr(t,r),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,oe(t=this.h=new Mg,0,1,r=new Ke),this.A=new Rg,oe(this.h,0,3,this.A),this.u=new Ia,oe(this.h,0,2,this.u),Rr(this.u,4,1),se(this.u,2,.5),se(this.A,2,.5),se(this.h,4,.5)}get baseOptions(){return Se(this.h,Ke,1)}set baseOptions(t){oe(this.h,0,1,t)}o(t){return"numFaces"in t&&Rr(this.u,4,t.numFaces??1),"minFaceDetectionConfidence"in t&&se(this.u,2,t.minFaceDetectionConfidence??.5),"minTrackingConfidence"in t&&se(this.h,4,t.minTrackingConfidence??.5),"minFacePresenceConfidence"in t&&se(this.A,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in t&&(this.outputFacialTransformationMatrixes=!!t.outputFacialTransformationMatrixes),this.l(t)}F(t,r){return ph(this),ar(this,t,r),this.j}G(t,r,i){return ph(this),vr(this,t,i,r),this.j}m(){var t=new Lt;We(t,"image_in"),We(t,"norm_rect"),ke(t,"face_landmarks");const r=new Dt;br(r,r4,this.h);const i=new xt;Nt(i,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Ue(i,"IMAGE:image_in"),Ue(i,"NORM_RECT:norm_rect"),be(i,"NORM_LANDMARKS:face_landmarks"),i.o(r),jt(t,i),this.g.attachProtoVectorListener("face_landmarks",((n,s)=>{for(const a of n)n=ls(a),this.j.faceLandmarks.push(Aa(n));Y(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(n=>{Y(this,n)})),this.outputFaceBlendshapes&&(ke(t,"blendshapes"),be(i,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((n,s)=>{if(this.outputFaceBlendshapes)for(const a of n)n=Ta(a),this.j.faceBlendshapes.push(Rl(n.g()??[]));Y(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(n=>{Y(this,n)}))),this.outputFacialTransformationMatrixes&&(ke(t,"face_geometry"),be(i,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((n,s)=>{if(this.outputFacialTransformationMatrixes)for(const a of n)(n=Se(n=t4(a),Hv,2))&&this.j.facialTransformationMatrixes.push({rows:qt(n,1)??0??0,columns:qt(n,2)??0??0,data:_i(n,3,mr,yi()).slice()??[]});Y(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(n=>{Y(this,n)}))),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};je.prototype.detectForVideo=je.prototype.G,je.prototype.detect=je.prototype.F,je.prototype.setOptions=je.prototype.o,je.createFromModelPath=function(e,t){return ve(je,e,{baseOptions:{modelAssetPath:t}})},je.createFromModelBuffer=function(e,t){return ve(je,e,{baseOptions:{modelAssetBuffer:t}})},je.createFromOptions=function(e,t){return ve(je,e,t)},je.FACE_LANDMARKS_LIPS=Bl,je.FACE_LANDMARKS_LEFT_EYE=Dl,je.FACE_LANDMARKS_LEFT_EYEBROW=Ll,je.FACE_LANDMARKS_LEFT_IRIS=l0,je.FACE_LANDMARKS_RIGHT_EYE=Pl,je.FACE_LANDMARKS_RIGHT_EYEBROW=Ul,je.FACE_LANDMARKS_RIGHT_IRIS=d0,je.FACE_LANDMARKS_FACE_OVAL=Fl,je.FACE_LANDMARKS_CONTOURS=c0,je.FACE_LANDMARKS_TESSELATION=p0;var Vl=nr([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function hh(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function fh(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function mh(e,t=!0){const r=[];for(const n of e){var i=Ta(n);e=[];for(const s of i.g())i=t&&qt(s,1)!=null?qt(s,1)??0:-1,e.push({score:Ye(s,2)??0,index:i,categoryName:pt(Ge(s,3))??""??"",displayName:pt(Ge(s,4))??""??""});r.push(e)}return r}var kt=class extends Bt{constructor(t,r){super(new sr(t,r),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],oe(t=this.j=new Dg,0,1,r=new Ke),this.u=new Al,oe(this.j,0,2,this.u),this.D=new Il,oe(this.u,0,3,this.D),this.A=new Bg,oe(this.u,0,2,this.A),this.h=new i4,oe(this.j,0,3,this.h),se(this.A,2,.5),se(this.u,4,.5),se(this.D,2,.5)}get baseOptions(){return Se(this.j,Ke,1)}set baseOptions(t){oe(this.j,0,1,t)}o(t){var s,a,o,u;if(Rr(this.A,3,t.numHands??1),"minHandDetectionConfidence"in t&&se(this.A,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&se(this.u,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&se(this.D,2,t.minHandPresenceConfidence??.5),t.cannedGesturesClassifierOptions){var r=new Ui,i=r,n=Eu(t.cannedGesturesClassifierOptions,(s=Se(this.h,Ui,3))==null?void 0:s.l());oe(i,0,2,n),oe(this.h,0,3,r)}else t.cannedGesturesClassifierOptions===void 0&&((a=Se(this.h,Ui,3))==null||a.g());return t.customGesturesClassifierOptions?(oe(i=r=new Ui,0,2,n=Eu(t.customGesturesClassifierOptions,(o=Se(this.h,Ui,4))==null?void 0:o.l())),oe(this.h,0,4,r)):t.customGesturesClassifierOptions===void 0&&((u=Se(this.h,Ui,4))==null||u.g()),this.l(t)}Ha(t,r){return hh(this),ar(this,t,r),fh(this)}Ia(t,r,i){return hh(this),vr(this,t,i,r),fh(this)}m(){var t=new Lt;We(t,"image_in"),We(t,"norm_rect"),ke(t,"hand_gestures"),ke(t,"hand_landmarks"),ke(t,"world_hand_landmarks"),ke(t,"handedness");const r=new Dt;br(r,n4,this.j);const i=new xt;Nt(i,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Ue(i,"IMAGE:image_in"),Ue(i,"NORM_RECT:norm_rect"),be(i,"HAND_GESTURES:hand_gestures"),be(i,"LANDMARKS:hand_landmarks"),be(i,"WORLD_LANDMARKS:world_hand_landmarks"),be(i,"HANDEDNESS:handedness"),i.o(r),jt(t,i),this.g.attachProtoVectorListener("hand_landmarks",((n,s)=>{for(const a of n){n=ls(a);const o=[];for(const u of zr(n,Ig,1))o.push({x:Ye(u,1)??0,y:Ye(u,2)??0,z:Ye(u,3)??0,visibility:Ye(u,4)??0});this.landmarks.push(o)}Y(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(n=>{Y(this,n)})),this.g.attachProtoVectorListener("world_hand_landmarks",((n,s)=>{for(const a of n){n=Zi(a);const o=[];for(const u of zr(n,Tg,1))o.push({x:Ye(u,1)??0,y:Ye(u,2)??0,z:Ye(u,3)??0,visibility:Ye(u,4)??0});this.worldLandmarks.push(o)}Y(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(n=>{Y(this,n)})),this.g.attachProtoVectorListener("hand_gestures",((n,s)=>{this.gestures.push(...mh(n,!1)),Y(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(n=>{Y(this,n)})),this.g.attachProtoVectorListener("handedness",((n,s)=>{this.handedness.push(...mh(n)),Y(this,s)})),this.g.attachEmptyPacketListener("handedness",(n=>{Y(this,n)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};function gh(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}kt.prototype.recognizeForVideo=kt.prototype.Ia,kt.prototype.recognize=kt.prototype.Ha,kt.prototype.setOptions=kt.prototype.o,kt.createFromModelPath=function(e,t){return ve(kt,e,{baseOptions:{modelAssetPath:t}})},kt.createFromModelBuffer=function(e,t){return ve(kt,e,{baseOptions:{modelAssetBuffer:t}})},kt.createFromOptions=function(e,t){return ve(kt,e,t)},kt.HAND_CONNECTIONS=Vl;var $t=class extends Bt{constructor(t,r){super(new sr(t,r),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],oe(t=this.h=new Al,0,1,r=new Ke),this.u=new Il,oe(this.h,0,3,this.u),this.j=new Bg,oe(this.h,0,2,this.j),Rr(this.j,3,1),se(this.j,2,.5),se(this.u,2,.5),se(this.h,4,.5)}get baseOptions(){return Se(this.h,Ke,1)}set baseOptions(t){oe(this.h,0,1,t)}o(t){return"numHands"in t&&Rr(this.j,3,t.numHands??1),"minHandDetectionConfidence"in t&&se(this.j,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&se(this.h,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&se(this.u,2,t.minHandPresenceConfidence??.5),this.l(t)}F(t,r){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ar(this,t,r),gh(this)}G(t,r,i){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],vr(this,t,i,r),gh(this)}m(){var t=new Lt;We(t,"image_in"),We(t,"norm_rect"),ke(t,"hand_landmarks"),ke(t,"world_hand_landmarks"),ke(t,"handedness");const r=new Dt;br(r,s4,this.h);const i=new xt;Nt(i,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Ue(i,"IMAGE:image_in"),Ue(i,"NORM_RECT:norm_rect"),be(i,"LANDMARKS:hand_landmarks"),be(i,"WORLD_LANDMARKS:world_hand_landmarks"),be(i,"HANDEDNESS:handedness"),i.o(r),jt(t,i),this.g.attachProtoVectorListener("hand_landmarks",((n,s)=>{for(const a of n)n=ls(a),this.landmarks.push(Aa(n));Y(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(n=>{Y(this,n)})),this.g.attachProtoVectorListener("world_hand_landmarks",((n,s)=>{for(const a of n)n=Zi(a),this.worldLandmarks.push(jn(n));Y(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(n=>{Y(this,n)})),this.g.attachProtoVectorListener("handedness",((n,s)=>{var a=this.handedness,o=a.push;const u=[];for(const d of n){n=Ta(d);const p=[];for(const h of n.g())p.push({score:Ye(h,2)??0,index:qt(h,1)??0??-1,categoryName:pt(Ge(h,3))??""??"",displayName:pt(Ge(h,4))??""??""});u.push(p)}o.call(a,...u),Y(this,s)})),this.g.attachEmptyPacketListener("handedness",(n=>{Y(this,n)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};$t.prototype.detectForVideo=$t.prototype.G,$t.prototype.detect=$t.prototype.F,$t.prototype.setOptions=$t.prototype.o,$t.createFromModelPath=function(e,t){return ve($t,e,{baseOptions:{modelAssetPath:t}})},$t.createFromModelBuffer=function(e,t){return ve($t,e,{baseOptions:{modelAssetBuffer:t}})},$t.createFromOptions=function(e,t){return ve($t,e,t)},$t.HAND_CONNECTIONS=Vl;var h0=nr([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function yh(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function _h(e){try{if(!e.D)return e.h;e.D(e.h)}finally{Oa(e)}}function Ts(e,t){e=ls(e),t.push(Aa(e))}var De=class extends Bt{constructor(t,r){super(new sr(t,r),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,oe(t=this.j=new Vg,0,1,r=new Ke),this.I=new Il,oe(this.j,0,2,this.I),this.W=new a4,oe(this.j,0,3,this.W),this.u=new Ia,oe(this.j,0,4,this.u),this.O=new Rg,oe(this.j,0,5,this.O),this.A=new Ug,oe(this.j,0,6,this.A),this.M=new Fg,oe(this.j,0,7,this.M),se(this.u,2,.5),se(this.u,3,.3),se(this.O,2,.5),se(this.A,2,.5),se(this.A,3,.3),se(this.M,2,.5),se(this.I,2,.5)}get baseOptions(){return Se(this.j,Ke,1)}set baseOptions(t){oe(this.j,0,1,t)}o(t){return"minFaceDetectionConfidence"in t&&se(this.u,2,t.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in t&&se(this.u,3,t.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in t&&se(this.O,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"minPoseDetectionConfidence"in t&&se(this.A,2,t.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in t&&se(this.A,3,t.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in t&&se(this.M,2,t.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in t&&(this.outputPoseSegmentationMasks=!!t.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in t&&se(this.I,2,t.minHandLandmarksConfidence??.5),this.l(t)}F(t,r,i){const n=typeof r!="function"?r:{};return this.D=typeof r=="function"?r:i,yh(this),ar(this,t,n),_h(this)}G(t,r,i,n){const s=typeof i!="function"?i:{};return this.D=typeof i=="function"?i:n,yh(this),vr(this,t,s,r),_h(this)}m(){var t=new Lt;We(t,"input_frames_image"),ke(t,"pose_landmarks"),ke(t,"pose_world_landmarks"),ke(t,"face_landmarks"),ke(t,"left_hand_landmarks"),ke(t,"left_hand_world_landmarks"),ke(t,"right_hand_landmarks"),ke(t,"right_hand_world_landmarks");const r=new Dt,i=new Vp;Nt(i,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,a){if(a!=null)if(Array.isArray(a))ze(s,2,ma(a,0,Qn));else{if(!(typeof a=="string"||a instanceof gr||Ku(a)))throw Error("invalid value in Any.value field: "+a+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");qr(s,2,Yu(a,!1),Ei())}})(i,this.j.g());const n=new xt;Nt(n,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),dl(n,8,Vp,i),Ue(n,"IMAGE:input_frames_image"),be(n,"POSE_LANDMARKS:pose_landmarks"),be(n,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),be(n,"FACE_LANDMARKS:face_landmarks"),be(n,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),be(n,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),be(n,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),be(n,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),n.o(r),jt(t,n),Ca(this,t),this.g.attachProtoListener("pose_landmarks",((s,a)=>{Ts(s,this.h.poseLandmarks),Y(this,a)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{Y(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,a)=>{var o=this.h.poseWorldLandmarks;s=Zi(s),o.push(jn(s)),Y(this,a)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{Y(this,s)})),this.outputPoseSegmentationMasks&&(be(n,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),sn(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,a)=>{this.h.poseSegmentationMasks=[on(this,s,!0,!this.D)],Y(this,a)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],Y(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,a)=>{Ts(s,this.h.faceLandmarks),Y(this,a)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{Y(this,s)})),this.outputFaceBlendshapes&&(ke(t,"extra_blendshapes"),be(n,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,a)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=Ta(s),o.push(Rl(s.g()??[]))),Y(this,a)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{Y(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,a)=>{Ts(s,this.h.leftHandLandmarks),Y(this,a)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{Y(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,a)=>{var o=this.h.leftHandWorldLandmarks;s=Zi(s),o.push(jn(s)),Y(this,a)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{Y(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,a)=>{Ts(s,this.h.rightHandLandmarks),Y(this,a)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{Y(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,a)=>{var o=this.h.rightHandWorldLandmarks;s=Zi(s),o.push(jn(s)),Y(this,a)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{Y(this,s)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};De.prototype.detectForVideo=De.prototype.G,De.prototype.detect=De.prototype.F,De.prototype.setOptions=De.prototype.o,De.createFromModelPath=function(e,t){return ve(De,e,{baseOptions:{modelAssetPath:t}})},De.createFromModelBuffer=function(e,t){return ve(De,e,{baseOptions:{modelAssetBuffer:t}})},De.createFromOptions=function(e,t){return ve(De,e,t)},De.HAND_CONNECTIONS=Vl,De.POSE_CONNECTIONS=h0,De.FACE_LANDMARKS_LIPS=Bl,De.FACE_LANDMARKS_LEFT_EYE=Dl,De.FACE_LANDMARKS_LEFT_EYEBROW=Ll,De.FACE_LANDMARKS_LEFT_IRIS=l0,De.FACE_LANDMARKS_RIGHT_EYE=Pl,De.FACE_LANDMARKS_RIGHT_EYEBROW=Ul,De.FACE_LANDMARKS_RIGHT_IRIS=d0,De.FACE_LANDMARKS_FACE_OVAL=Fl,De.FACE_LANDMARKS_CONTOURS=c0,De.FACE_LANDMARKS_TESSELATION=p0;var Vt=class extends Bt{constructor(t,r){super(new sr(t,r),"input_image","norm_rect",!0),this.j={classifications:[]},oe(t=this.h=new Gg,0,1,r=new Ke)}get baseOptions(){return Se(this.h,Ke,1)}set baseOptions(t){oe(this.h,0,1,t)}o(t){return oe(this.h,0,2,Eu(t,Se(this.h,El,2))),this.l(t)}sa(t,r){return this.j={classifications:[]},ar(this,t,r),this.j}ta(t,r,i){return this.j={classifications:[]},vr(this,t,i,r),this.j}m(){var t=new Lt;We(t,"input_image"),We(t,"norm_rect"),ke(t,"classifications");const r=new Dt;br(r,o4,this.h);const i=new xt;Nt(i,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Ue(i,"IMAGE:input_image"),Ue(i,"NORM_RECT:norm_rect"),be(i,"CLASSIFICATIONS:classifications"),i.o(r),jt(t,i),this.g.attachProtoListener("classifications",((n,s)=>{this.j=h4(Zv(n)),Y(this,s)})),this.g.attachEmptyPacketListener("classifications",(n=>{Y(this,n)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Vt.prototype.classifyForVideo=Vt.prototype.ta,Vt.prototype.classify=Vt.prototype.sa,Vt.prototype.setOptions=Vt.prototype.o,Vt.createFromModelPath=function(e,t){return ve(Vt,e,{baseOptions:{modelAssetPath:t}})},Vt.createFromModelBuffer=function(e,t){return ve(Vt,e,{baseOptions:{modelAssetBuffer:t}})},Vt.createFromOptions=function(e,t){return ve(Vt,e,t)};var Et=class extends Bt{constructor(t,r){super(new sr(t,r),"image_in","norm_rect",!0),this.h=new qg,this.embeddings={embeddings:[]},oe(t=this.h,0,1,r=new Ke)}get baseOptions(){return Se(this.h,Ke,1)}set baseOptions(t){oe(this.h,0,1,t)}o(t){var r=this.h,i=Se(this.h,Xp,2);return i=i?i.clone():new Xp,t.l2Normalize!==void 0?ze(i,1,Xn(t.l2Normalize)):"l2Normalize"in t&&ze(i,1),t.quantize!==void 0?ze(i,2,Xn(t.quantize)):"quantize"in t&&ze(i,2),oe(r,0,2,i),this.l(t)}za(t,r){return ar(this,t,r),this.embeddings}Aa(t,r,i){return vr(this,t,i,r),this.embeddings}m(){var t=new Lt;We(t,"image_in"),We(t,"norm_rect"),ke(t,"embeddings_out");const r=new Dt;br(r,u4,this.h);const i=new xt;Nt(i,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Ue(i,"IMAGE:image_in"),Ue(i,"NORM_RECT:norm_rect"),be(i,"EMBEDDINGS:embeddings_out"),i.o(r),jt(t,i),this.g.attachProtoListener("embeddings_out",((n,s)=>{n=Qv(n),this.embeddings=(function(a){return{embeddings:zr(a,Xv,1).map((o=>{var p,h;const u={headIndex:qt(o,3)??0??-1,headName:pt(Ge(o,4))??""??""};var d=o.v;return F2(d,0|d[te],Yp,so(o,1))!==void 0?(o=_i(o=Se(o,Yp,so(o,1),void 0),1,mr,yi()),u.floatEmbedding=o.slice()):(d=new Uint8Array(0),u.quantizedEmbedding=((h=(p=Se(o,Yv,so(o,2),void 0))==null?void 0:p.na())==null?void 0:h.h())??d),u})),timestampMs:Xg(Ge(a,2,void 0,void 0,js)??B2)}})(n),Y(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(n=>{Y(this,n)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Et.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=ih(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=ih(rh(e.quantizedEmbedding),rh(t.quantizedEmbedding))}return e},Et.prototype.embedForVideo=Et.prototype.Aa,Et.prototype.embed=Et.prototype.za,Et.prototype.setOptions=Et.prototype.o,Et.createFromModelPath=function(e,t){return ve(Et,e,{baseOptions:{modelAssetPath:t}})},Et.createFromModelBuffer=function(e,t){return ve(Et,e,{baseOptions:{modelAssetBuffer:t}})},Et.createFromOptions=function(e,t){return ve(Et,e,t)};var Cu=class{constructor(t,r,i){this.confidenceMasks=t,this.categoryMask=r,this.qualityScores=i}close(){var t,r;(t=this.confidenceMasks)==null||t.forEach((i=>{i.close()})),(r=this.categoryMask)==null||r.close()}};function b4(e){var r,i;const t=(function(n){return zr(n,xt,1)})(e.ca()).filter((n=>(pt(Ge(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(((i=(r=Se(t[0],Dt,7))==null?void 0:r.j())==null?void 0:i.g())??new Map).forEach(((n,s)=>{e.u[Number(s)]=pt(Ge(n,1))??""}))}function wh(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function bh(e){try{const t=new Cu(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{Oa(e)}}Cu.prototype.close=Cu.prototype.close;var wt=class extends Bt{constructor(t,r){super(new sr(t,r),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new zl,this.A=new Wg,oe(this.h,0,3,this.A),oe(t=this.h,0,1,r=new Ke)}get baseOptions(){return Se(this.h,Ke,1)}set baseOptions(t){oe(this.h,0,1,t)}o(t){return t.displayNamesLocale!==void 0?ze(this.h,2,as(t.displayNamesLocale)):"displayNamesLocale"in t&&ze(this.h,2),"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.l(t)}L(){b4(this)}segment(t,r,i){const n=typeof r!="function"?r:{};return this.j=typeof r=="function"?r:i,wh(this),ar(this,t,n),bh(this)}La(t,r,i,n){const s=typeof i!="function"?i:{};return this.j=typeof i=="function"?i:n,wh(this),vr(this,t,s,r),bh(this)}Da(){return this.u}m(){var t=new Lt;We(t,"image_in"),We(t,"norm_rect");const r=new Dt;br(r,jg,this.h);const i=new xt;Nt(i,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Ue(i,"IMAGE:image_in"),Ue(i,"NORM_RECT:norm_rect"),i.o(r),jt(t,i),Ca(this,t),this.outputConfidenceMasks&&(ke(t,"confidence_masks"),be(i,"CONFIDENCE_MASKS:confidence_masks"),sn(this,"confidence_masks"),this.g.aa("confidence_masks",((n,s)=>{this.confidenceMasks=n.map((a=>on(this,a,!0,!this.j))),Y(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(n=>{this.confidenceMasks=[],Y(this,n)}))),this.outputCategoryMask&&(ke(t,"category_mask"),be(i,"CATEGORY_MASK:category_mask"),sn(this,"category_mask"),this.g.Z("category_mask",((n,s)=>{this.categoryMask=on(this,n,!1,!this.j),Y(this,s)})),this.g.attachEmptyPacketListener("category_mask",(n=>{this.categoryMask=void 0,Y(this,n)}))),ke(t,"quality_scores"),be(i,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((n,s)=>{this.qualityScores=n,Y(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(n=>{this.categoryMask=void 0,Y(this,n)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};wt.prototype.getLabels=wt.prototype.Da,wt.prototype.segmentForVideo=wt.prototype.La,wt.prototype.segment=wt.prototype.segment,wt.prototype.setOptions=wt.prototype.o,wt.createFromModelPath=function(e,t){return ve(wt,e,{baseOptions:{modelAssetPath:t}})},wt.createFromModelBuffer=function(e,t){return ve(wt,e,{baseOptions:{modelAssetBuffer:t}})},wt.createFromOptions=function(e,t){return ve(wt,e,t)};var Ou=class{constructor(t,r,i){this.confidenceMasks=t,this.categoryMask=r,this.qualityScores=i}close(){var t,r;(t=this.confidenceMasks)==null||t.forEach((i=>{i.close()})),(r=this.categoryMask)==null||r.close()}};Ou.prototype.close=Ou.prototype.close;var pr=class extends Bt{constructor(t,r){super(new sr(t,r),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new zl,this.u=new Wg,oe(this.h,0,3,this.u),oe(t=this.h,0,1,r=new Ke)}get baseOptions(){return Se(this.h,Ke,1)}set baseOptions(t){oe(this.h,0,1,t)}o(t){return"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.l(t)}segment(t,r,i,n){const s=typeof i!="function"?i:{};if(this.j=typeof i=="function"?i:n,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,i=this.C+1,n=new Kg,r.keypoint&&r.scribble)throw Error("Cannot provide both keypoint and scribble.");if(r.keypoint){var a=new lo;qr(a,3,Xn(!0),!1),qr(a,1,Pn(r.keypoint.x),0),qr(a,2,Pn(r.keypoint.y),0),Wn(n,1,ku,a)}else{if(!r.scribble)throw Error("Must provide either a keypoint or a scribble.");{const u=new d4;for(a of r.scribble)qr(r=new lo,3,Xn(!0),!1),qr(r,1,Pn(a.x),0),qr(r,2,Pn(a.y),0),dl(u,1,lo,r);Wn(n,2,ku,u)}}this.g.addProtoToStream(n.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",i),ar(this,t,s);e:{try{const u=new Ou(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=u;break e}this.j(u)}finally{Oa(this)}o=void 0}return o}m(){var t=new Lt;We(t,"image_in"),We(t,"roi_in"),We(t,"norm_rect_in");const r=new Dt;br(r,jg,this.h);const i=new xt;Nt(i,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),Ue(i,"IMAGE:image_in"),Ue(i,"ROI:roi_in"),Ue(i,"NORM_RECT:norm_rect_in"),i.o(r),jt(t,i),Ca(this,t),this.outputConfidenceMasks&&(ke(t,"confidence_masks"),be(i,"CONFIDENCE_MASKS:confidence_masks"),sn(this,"confidence_masks"),this.g.aa("confidence_masks",((n,s)=>{this.confidenceMasks=n.map((a=>on(this,a,!0,!this.j))),Y(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(n=>{this.confidenceMasks=[],Y(this,n)}))),this.outputCategoryMask&&(ke(t,"category_mask"),be(i,"CATEGORY_MASK:category_mask"),sn(this,"category_mask"),this.g.Z("category_mask",((n,s)=>{this.categoryMask=on(this,n,!1,!this.j),Y(this,s)})),this.g.attachEmptyPacketListener("category_mask",(n=>{this.categoryMask=void 0,Y(this,n)}))),ke(t,"quality_scores"),be(i,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((n,s)=>{this.qualityScores=n,Y(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(n=>{this.categoryMask=void 0,Y(this,n)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};pr.prototype.segment=pr.prototype.segment,pr.prototype.setOptions=pr.prototype.o,pr.createFromModelPath=function(e,t){return ve(pr,e,{baseOptions:{modelAssetPath:t}})},pr.createFromModelBuffer=function(e,t){return ve(pr,e,{baseOptions:{modelAssetBuffer:t}})},pr.createFromOptions=function(e,t){return ve(pr,e,t)};var Gt=class extends Bt{constructor(t,r){super(new sr(t,r),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},oe(t=this.h=new Zg,0,1,r=new Ke)}get baseOptions(){return Se(this.h,Ke,1)}set baseOptions(t){oe(this.h,0,1,t)}o(t){return t.displayNamesLocale!==void 0?ze(this.h,2,as(t.displayNamesLocale)):"displayNamesLocale"in t&&ze(this.h,2),t.maxResults!==void 0?Rr(this.h,3,t.maxResults):"maxResults"in t&&ze(this.h,3),t.scoreThreshold!==void 0?se(this.h,4,t.scoreThreshold):"scoreThreshold"in t&&ze(this.h,4),t.categoryAllowlist!==void 0?Zs(this.h,5,t.categoryAllowlist):"categoryAllowlist"in t&&ze(this.h,5),t.categoryDenylist!==void 0?Zs(this.h,6,t.categoryDenylist):"categoryDenylist"in t&&ze(this.h,6),this.l(t)}F(t,r){return this.j={detections:[]},ar(this,t,r),this.j}G(t,r,i){return this.j={detections:[]},vr(this,t,i,r),this.j}m(){var t=new Lt;We(t,"input_frame_gpu"),We(t,"norm_rect"),ke(t,"detections");const r=new Dt;br(r,c4,this.h);const i=new xt;Nt(i,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Ue(i,"IMAGE:input_frame_gpu"),Ue(i,"NORM_RECT:norm_rect"),be(i,"DETECTIONS:detections"),i.o(r),jt(t,i),this.g.attachProtoVectorListener("detections",((n,s)=>{for(const a of n)n=Eg(a),this.j.detections.push(Qg(n));Y(this,s)})),this.g.attachEmptyPacketListener("detections",(n=>{Y(this,n)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Gt.prototype.detectForVideo=Gt.prototype.G,Gt.prototype.detect=Gt.prototype.F,Gt.prototype.setOptions=Gt.prototype.o,Gt.createFromModelPath=async function(e,t){return ve(Gt,e,{baseOptions:{modelAssetPath:t}})},Gt.createFromModelBuffer=function(e,t){return ve(Gt,e,{baseOptions:{modelAssetBuffer:t}})},Gt.createFromOptions=function(e,t){return ve(Gt,e,t)};var zu=class{constructor(t,r,i){this.landmarks=t,this.worldLandmarks=r,this.segmentationMasks=i}close(){var t;(t=this.segmentationMasks)==null||t.forEach((r=>{r.close()}))}};function $h(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function vh(e){try{const t=new zu(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.u)return t;e.u(t)}finally{Oa(e)}}zu.prototype.close=zu.prototype.close;var vt=class extends Bt{constructor(t,r){super(new sr(t,r),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,oe(t=this.h=new Yg,0,1,r=new Ke),this.A=new Fg,oe(this.h,0,3,this.A),this.j=new Ug,oe(this.h,0,2,this.j),Rr(this.j,4,1),se(this.j,2,.5),se(this.A,2,.5),se(this.h,4,.5)}get baseOptions(){return Se(this.h,Ke,1)}set baseOptions(t){oe(this.h,0,1,t)}o(t){return"numPoses"in t&&Rr(this.j,4,t.numPoses??1),"minPoseDetectionConfidence"in t&&se(this.j,2,t.minPoseDetectionConfidence??.5),"minTrackingConfidence"in t&&se(this.h,4,t.minTrackingConfidence??.5),"minPosePresenceConfidence"in t&&se(this.A,2,t.minPosePresenceConfidence??.5),"outputSegmentationMasks"in t&&(this.outputSegmentationMasks=t.outputSegmentationMasks??!1),this.l(t)}F(t,r,i){const n=typeof r!="function"?r:{};return this.u=typeof r=="function"?r:i,$h(this),ar(this,t,n),vh(this)}G(t,r,i,n){const s=typeof i!="function"?i:{};return this.u=typeof i=="function"?i:n,$h(this),vr(this,t,s,r),vh(this)}m(){var t=new Lt;We(t,"image_in"),We(t,"norm_rect"),ke(t,"normalized_landmarks"),ke(t,"world_landmarks"),ke(t,"segmentation_masks");const r=new Dt;br(r,p4,this.h);const i=new xt;Nt(i,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Ue(i,"IMAGE:image_in"),Ue(i,"NORM_RECT:norm_rect"),be(i,"NORM_LANDMARKS:normalized_landmarks"),be(i,"WORLD_LANDMARKS:world_landmarks"),i.o(r),jt(t,i),Ca(this,t),this.g.attachProtoVectorListener("normalized_landmarks",((n,s)=>{this.landmarks=[];for(const a of n)n=ls(a),this.landmarks.push(Aa(n));Y(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(n=>{this.landmarks=[],Y(this,n)})),this.g.attachProtoVectorListener("world_landmarks",((n,s)=>{this.worldLandmarks=[];for(const a of n)n=Zi(a),this.worldLandmarks.push(jn(n));Y(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(n=>{this.worldLandmarks=[],Y(this,n)})),this.outputSegmentationMasks&&(be(i,"SEGMENTATION_MASK:segmentation_masks"),sn(this,"segmentation_masks"),this.g.aa("segmentation_masks",((n,s)=>{this.segmentationMasks=n.map((a=>on(this,a,!0,!this.u))),Y(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(n=>{this.segmentationMasks=[],Y(this,n)}))),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};vt.prototype.detectForVideo=vt.prototype.G,vt.prototype.detect=vt.prototype.F,vt.prototype.setOptions=vt.prototype.o,vt.createFromModelPath=function(e,t){return ve(vt,e,{baseOptions:{modelAssetPath:t}})},vt.createFromModelBuffer=function(e,t){return ve(vt,e,{baseOptions:{modelAssetBuffer:t}})},vt.createFromOptions=function(e,t){return ve(vt,e,t)},vt.POSE_CONNECTIONS=h0;const $4="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.18/wasm",v4="https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",x4="https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task",Is=.025,f0=42;function S4(e){return e?{x:e.x,y:e.y,z:e.z}:null}function k4(e){if(!e||e.length===0)return null;const t=[];for(let r=0;r<Math.min(e.length,Hr);r++){const i=e[r];i&&t.push({x:i.x,y:i.y,z:i.z})}return t.length===Hr?t:null}function xh(e){if(!e||e.length===0)return!1;let t=0;for(const r of e)r.x>=Is&&r.x<=1-Is&&r.y>=Is&&r.y<=1-Is&&(t+=1);return t>=Math.ceil(e.length*.75)}function E4(e,t=f0){if(e.luma!==void 0&&e.luma<t)return"too_dark";const r=xh(e.leftHand),i=xh(e.rightHand);return!r&&!i?"hands_out_of_frame":"ok"}class m0{constructor(t={}){ce(this,"handLandmarker",null);ce(this,"poseLandmarker",null);ce(this,"lumaCanvas",null);ce(this,"lumaCtx",null);ce(this,"options");this.options={wasmRoot:t.wasmRoot??$4,handModelPath:t.handModelPath??v4,poseModelPath:t.poseModelPath??x4,delegate:t.delegate??"CPU",minHandDetectionConfidence:t.minHandDetectionConfidence??.5,minPoseDetectionConfidence:t.minPoseDetectionConfidence??.5,darkLumaThreshold:t.darkLumaThreshold??f0}}async init(){if(this.handLandmarker&&this.poseLandmarker)return;const t=await Gi.forVisionTasks(this.options.wasmRoot),[r,i]=await Promise.all([$t.createFromOptions(t,{baseOptions:{modelAssetPath:this.options.handModelPath,delegate:this.options.delegate},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:this.options.minHandDetectionConfidence,minHandPresenceConfidence:.5,minTrackingConfidence:.5}),vt.createFromOptions(t,{baseOptions:{modelAssetPath:this.options.poseModelPath,delegate:this.options.delegate},runningMode:"VIDEO",numPoses:1,minPoseDetectionConfidence:this.options.minPoseDetectionConfidence,minPosePresenceConfidence:.5,minTrackingConfidence:.5})]);this.handLandmarker=r,this.poseLandmarker=i,typeof document<"u"&&(this.lumaCanvas=document.createElement("canvas"),this.lumaCanvas.width=32,this.lumaCanvas.height=24,this.lumaCtx=this.lumaCanvas.getContext("2d",{willReadFrequently:!0}))}sampleLuma(t){if(!this.lumaCtx||!this.lumaCanvas||t.videoWidth===0||t.videoHeight===0)return;this.lumaCtx.drawImage(t,0,0,32,24);const r=this.lumaCtx.getImageData(0,0,32,24).data;let i=0;const n=r.length/4;for(let s=0;s<r.length;s+=4)i+=.299*r[s]+.587*r[s+1]+.114*r[s+2];return n>0?i/n:void 0}extract(t,r){var y,x,S;if(!this.handLandmarker||!this.poseLandmarker)throw new Error("LandmarkExtractor.init() must be called before extract()");const i=performance.now(),n=this.handLandmarker.detectForVideo(t,r),s=this.poseLandmarker.detectForVideo(t,r),a=this.sampleLuma(t),o=performance.now()-i,u=s.landmarks[0],d=ua.map(b=>u?S4(u[b]):null);let p=null,h=null;for(let b=0;b<n.landmarks.length;b++){const w=k4(n.landmarks[b]);if(!w)continue;const k=(S=(x=(y=n.handedness[b])==null?void 0:y[0])==null?void 0:x.categoryName)==null?void 0:S.toLowerCase();k==="left"&&!p?p=w:k==="right"&&!h?h=w:p?h||(h=w):p=w}const m={tMs:r,pose:d,leftHand:p,rightHand:h,...a!==void 0?{luma:a}:{}},_=E4(m,this.options.darkLumaThreshold);return{frame:m,quality:_,extractMs:o}}close(){var t,r;(t=this.handLandmarker)==null||t.close(),(r=this.poseLandmarker)==null||r.close(),this.handLandmarker=null,this.poseLandmarker=null,this.lumaCanvas=null,this.lumaCtx=null}}/*!
 * ONNX Runtime Web v1.31.1
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */var Gl=Object.defineProperty,T4=Object.getOwnPropertyDescriptor,I4=Object.getOwnPropertyNames,A4=Object.prototype.hasOwnProperty,C4=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),L=(e,t,r)=>()=>{if(r)throw r[0];try{return e&&(t=e(e=0)),t}catch(i){throw r=[i],i}},vn=(e,t)=>{for(var r in t)Gl(e,r,{get:t[r],enumerable:!0})},O4=(e,t,r,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of I4(t))!A4.call(e,n)&&n!==r&&Gl(e,n,{get:()=>t[n],enumerable:!(i=T4(t,n))||i.enumerable});return e},Jn=e=>O4(Gl({},"__esModule",{value:!0}),e),Fi,kr,po,Wi,ho,g0,y0,ql=L(()=>{"use strict";Fi=new Map,kr=[],po=new WeakMap,Wi=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let i=Fi.get(e);if(i===void 0)Fi.set(e,{backend:t,priority:r});else{if(i.priority>r)return;if(i.priority===r&&i.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let n=kr.indexOf(e);n!==-1&&kr.splice(n,1);for(let s=0;s<kr.length;s++)if(Fi.get(kr[s]).priority<=r){kr.splice(s,0,e);return}kr.push(e)}return}throw new TypeError("not a valid backend")},ho=async e=>{let t=Fi.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{if(!r){let i=t.backend,n=po.get(i);t.initPromise=n?n.then(async()=>i.init(e),async()=>i.init(e)):i.init(e),po.set(i,t.initPromise)}return await t.initPromise,t.initialized=!0,t.backend}catch(i){return r||(t.error=`${i}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},g0=async e=>{let t=e.executionProviders||[],r=t.map(u=>typeof u=="string"?u:u.name),i=r.length===0?kr:r,n,s=[],a=new Set;for(let u of i){let d=await ho(u);typeof d=="string"?s.push({name:u,err:d}):(n||(n=d),n===d&&a.add(u))}if(!n)throw new Error(`no available backend found. ERR: ${s.map(u=>`[${u.name}] ${u.err}`).join(", ")}`);for(let{name:u,err:d}of s)r.includes(u)&&console.warn(`removing requested execution provider "${u}" from session options because it is not available: ${d}`);let o=t.filter(u=>a.has(typeof u=="string"?u:u.name));return[n,new Proxy(e,{get:(u,d)=>d==="executionProviders"?o:Reflect.get(u,d)})]},y0=async()=>{let e=[];for(let r of kr){if(typeof Fi.get(r).backend.createLoraAdapterHandler!="function")continue;let i=await ho(r);if(typeof i!="string")return i;e.push({name:r,err:i})}let t=e.length===0?"":` ERR: ${e.map(r=>`[${r.name}] ${r.err}`).join(", ")}`;throw new Error(`no available backend supports LoRA adapters.${t}`)}}),z4=L(()=>{"use strict";ql()}),_0,R4=L(()=>{"use strict";_0="1.31.1"}),fo,ot,w0=L(()=>{"use strict";R4(),fo="warning",ot={wasm:{},webgl:{},webgpu:{},versions:{common:_0},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);fo=e}},get logLevel(){return fo}},Object.defineProperty(ot,"logLevel",{enumerable:!0})}),Oe,M4=L(()=>{"use strict";w0(),Oe=ot}),ea,mo,Wt,zt,Si,ki,Wl=L(()=>{"use strict";w0(),ea=(e,t)=>{(typeof ot.trace>"u"?!ot.wasm.trace:!ot.trace)||console.timeStamp(`${e}::ORT::${t}`)},mo=(e,t)=>{var n;let r=((n=new Error().stack)==null?void 0:n.split(/\r\n|\r|\n/g))||[],i=!1;for(let s=0;s<r.length;s++){if(i&&!r[s].includes("TRACE_FUNC")){let a=`FUNC_${e}::${r[s].trim().split(" ")[1]}`;t&&(a+=`::${t}`),ea("CPU",a);return}r[s].includes("TRACE_FUNC")&&(i=!0)}},Wt=e=>{(typeof ot.trace>"u"?!ot.wasm.trace:!ot.trace)||mo("BEGIN",e)},zt=e=>{(typeof ot.trace>"u"?!ot.wasm.trace:!ot.trace)||mo("END",e)},Si=e=>{(typeof ot.trace>"u"?!ot.wasm.trace:!ot.trace)||console.time(`ORT::${e}`)},ki=e=>{(typeof ot.trace>"u"?!ot.wasm.trace:!ot.trace)||console.timeEnd(`ORT::${e}`)}}),Hl,b0=L(()=>{"use strict";ql(),Wl(),Hl=class $0{constructor(t,r){this.backend=t,this.handler=r}static async create(t){if(Wt(),typeof t!="string"&&!(t instanceof Uint8Array))throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let r=await y0(),i=await r.createLoraAdapterHandler(t);return zt(),new $0(r,i)}async release(){return this.handler.dispose()}}}),v0,x0,N4=L(()=>{"use strict";v0=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let i=r.getContext("2d");if(i!=null){let n,s;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(n=e.dims[2],s=e.dims[3]):(n=e.dims[3],s=e.dims[2]);let a=(t==null?void 0:t.format)!==void 0?t.format:"RGB",o=t==null?void 0:t.norm,u,d;o===void 0||o.mean===void 0?u=[255,255,255,255]:typeof o.mean=="number"?u=[o.mean,o.mean,o.mean,o.mean]:(u=[o.mean[0],o.mean[1],o.mean[2],0],o.mean[3]!==void 0&&(u[3]=o.mean[3])),o===void 0||o.bias===void 0?d=[0,0,0,0]:typeof o.bias=="number"?d=[o.bias,o.bias,o.bias,o.bias]:(d=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(d[3]=o.bias[3]));let p=s*n,h=0,m=p,_=p*2,y=-1;a==="RGBA"?(h=0,m=p,_=p*2,y=p*3):a==="RGB"?(h=0,m=p,_=p*2):a==="RBG"&&(h=0,_=p,m=p*2);for(let x=0;x<s;x++)for(let S=0;S<n;S++){let b=(e.data[h++]-d[0])*u[0],w=(e.data[m++]-d[1])*u[1],k=(e.data[_++]-d[2])*u[2],T=y===-1?255:(e.data[y++]-d[3])*u[3];i.fillStyle="rgba("+b+","+w+","+k+","+T+")",i.fillRect(S,x,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},x0=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),i;if(r!=null){let n,s,a;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(n=e.dims[2],s=e.dims[1],a=e.dims[3]):(n=e.dims[3],s=e.dims[2],a=e.dims[1]);let o=t!==void 0&&t.format!==void 0?t.format:"RGB",u=t==null?void 0:t.norm,d,p;u===void 0||u.mean===void 0?d=[255,255,255,255]:typeof u.mean=="number"?d=[u.mean,u.mean,u.mean,u.mean]:(d=[u.mean[0],u.mean[1],u.mean[2],255],u.mean[3]!==void 0&&(d[3]=u.mean[3])),u===void 0||u.bias===void 0?p=[0,0,0,0]:typeof u.bias=="number"?p=[u.bias,u.bias,u.bias,u.bias]:(p=[u.bias[0],u.bias[1],u.bias[2],0],u.bias[3]!==void 0&&(p[3]=u.bias[3]));let h=s*n;if(t!==void 0&&(t.format!==void 0&&a===4&&t.format!=="RGBA"||a===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let m=4,_=0,y=1,x=2,S=3,b=0,w=h,k=h*2,T=-1;o==="RGBA"?(b=0,w=h,k=h*2,T=h*3):o==="RGB"?(b=0,w=h,k=h*2):o==="RBG"&&(b=0,k=h,w=h*2),i=r.createImageData(n,s);for(let I=0;I<s*n;_+=m,y+=m,x+=m,S+=m,I++)i.data[_]=(e.data[b++]-p[0])*d[0],i.data[y]=(e.data[w++]-p[1])*d[1],i.data[x]=(e.data[k++]-p[2])*d[2],i.data[S]=T===-1?255:(e.data[T++]-p[3])*d[3]}else throw new Error("Can not access image data");return i}}),As,S0,k0,E0,T0,I0,B4=L(()=>{"use strict";jl(),As=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:i}=t,n=t.norm??{mean:255,bias:0},s,a;typeof n.mean=="number"?s=[n.mean,n.mean,n.mean,n.mean]:s=[n.mean[0],n.mean[1],n.mean[2],n.mean[3]??255],typeof n.bias=="number"?a=[n.bias,n.bias,n.bias,n.bias]:a=[n.bias[0],n.bias[1],n.bias[2],n.bias[3]??0];let o=t.format!==void 0?t.format:"RGBA",u=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",d=r*i,p=u==="RGBA"?new Float32Array(d*4):new Float32Array(d*3),h=4,m=0,_=1,y=2,x=3,S=0,b=d,w=d*2,k=-1;o==="RGB"&&(h=3,m=0,_=1,y=2,x=-1),u==="RGBA"?k=d*3:u==="RBG"?(S=0,w=d,b=d*2):u==="BGR"&&(w=0,b=d,S=d*2);for(let T=0;T<d;T++,m+=h,y+=h,_+=h,x+=h)p[S++]=(e[m]+a[0])/s[0],p[b++]=(e[_]+a[1])/s[1],p[w++]=(e[y]+a[2])/s[2],k!==-1&&x!==-1&&(p[k++]=(e[x]+a[3])/s[3]);return u==="RGBA"?new At("float32",p,[1,4,r,i]):new At("float32",p,[1,3,r,i])},S0=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,i=typeof ImageData<"u"&&e instanceof ImageData,n=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,s=typeof e=="string",a,o=t??{},u=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},d=p=>typeof HTMLCanvasElement<"u"&&p instanceof HTMLCanvasElement||p instanceof OffscreenCanvas?p.getContext("2d"):null;if(r){let p=u();p.width=e.width,p.height=e.height;let h=d(p);if(h!=null){let m=e.height,_=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(m=t.resizedHeight,_=t.resizedWidth),t!==void 0){if(o=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");o.tensorFormat="RGBA",o.height=m,o.width=_}else o.tensorFormat="RGBA",o.height=m,o.width=_;h.drawImage(e,0,0),a=h.getImageData(0,0,_,m).data}else throw new Error("Can not access image data")}else if(i){let p,h;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(p=t.resizedHeight,h=t.resizedWidth):(p=e.height,h=e.width),t!==void 0&&(o=t),o.format="RGBA",o.height=p,o.width=h,t!==void 0){let m=u();m.width=h,m.height=p;let _=d(m);if(_!=null)_.putImageData(e,0,0),a=_.getImageData(0,0,h,p).data;else throw new Error("Can not access image data")}else a=e.data}else if(n){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let p=u();p.width=e.width,p.height=e.height;let h=d(p);if(h!=null){let m=e.height,_=e.width;return h.drawImage(e,0,0,_,m),a=h.getImageData(0,0,_,m).data,o.height=m,o.width=_,As(a,o)}else throw new Error("Can not access image data")}else{if(s)return new Promise((p,h)=>{let m=u(),_=d(m);if(!e||!_)return h();let y=new Image;y.crossOrigin="Anonymous",y.src=e,y.onload=()=>{m.width=y.width,m.height=y.height,_.drawImage(y,0,0,m.width,m.height);let x=_.getImageData(0,0,m.width,m.height);o.height=m.height,o.width=m.width,p(As(x.data,o))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(a!==void 0)return As(a,o);throw new Error("Input data provided is not supported - aborted tensor creation")},k0=(e,t)=>{let{width:r,height:i,download:n,dispose:s}=t,a=[1,i,r,4];return new At({location:"texture",type:"float32",texture:e,dims:a,download:n,dispose:s})},E0=(e,t)=>{let{dataType:r,dims:i,download:n,dispose:s}=t;return new At({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:i,download:n,dispose:s})},T0=(e,t)=>{let{dataType:r,dims:i,download:n,dispose:s}=t;return new At({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:i,download:n,dispose:s})},I0=(e,t,r)=>new At({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),hi,Un,go,A0,D4=L(()=>{"use strict";hi=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),Un=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),go=!1,A0=()=>{if(!go){go=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,i=typeof r<"u"&&r.from;e&&(hi.set("int64",BigInt64Array),Un.set(BigInt64Array,"int64")),t&&(hi.set("uint64",BigUint64Array),Un.set(BigUint64Array,"uint64")),i?(hi.set("float16",r),Un.set(r,"float16")):hi.set("float16",Uint16Array)}}}),C0,O0,L4=L(()=>{"use strict";jl(),C0=e=>{let t=1;for(let r=0;r<e.length;r++){let i=e[r];if(typeof i!="number"||!Number.isSafeInteger(i))throw new TypeError(`dims[${r}] must be an integer, got: ${i}`);if(i<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${i}`);t*=i}return t},O0=(e,t)=>{switch(e.location){case"cpu":return new At(e.type,e.data,t);case"cpu-pinned":return new At({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new At({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new At({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new At({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),At,jl=L(()=>{"use strict";N4(),B4(),D4(),L4(),At=class{constructor(e,t,r){A0();let i,n;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,i=e.type,n=e.dims,e.location){case"cpu-pinned":{let a=hi.get(i);if(!a)throw new TypeError(`unsupported type "${i}" to create tensor from pinned buffer`);if(!(e.data instanceof a))throw new TypeError(`buffer should be of type ${a.name}`);this.cpuData=e.data;break}case"texture":{if(i!=="float32")throw new TypeError(`unsupported type "${i}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint64"&&i!=="int8"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let a,o;if(typeof e=="string")if(i=e,o=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");a=t}else{let u=hi.get(e);if(u===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&u===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${u.name} as data.`);e==="uint64"||e==="int64"?a=u.from(t,BigInt):a=u.from(t)}else if(t instanceof u)a=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")a=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&u!==Uint16Array)a=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${i} tensor's data must be type of ${u}`)}else if(o=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let u=typeof e[0];if(u==="string")i="string",a=e;else if(u==="boolean")i="bool",a=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${u}.`)}else if(e instanceof Uint8ClampedArray)i="uint8",a=Uint8Array.from(e);else{let u=Un.get(e.constructor);if(u===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);i=u,a=e}if(o===void 0)o=[a.length];else if(!Array.isArray(o))throw new TypeError("A tensor's dims must be a number array");n=o,this.cpuData=a,this.dataLocation="cpu"}let s=C0(n);if(this.cpuData&&s!==this.cpuData.length&&!((i==="uint4"||i==="int4")&&Math.ceil(s/2)===this.cpuData.length))throw new Error(`Tensor's size(${s}) does not match data length(${this.cpuData.length}).`);this.type=i,this.dims=n,this.size=s}static async fromImage(e,t){return S0(e,t)}static fromTexture(e,t){return k0(e,t)}static fromGpuBuffer(e,t){return E0(e,t)}static fromMLTensor(e,t){return T0(e,t)}static fromPinnedBuffer(e,t,r){return I0(e,t,r)}toDataURL(e){return v0(this,e)}toImageData(e){return x0(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return O0(this,e)}}}),rr,z0=L(()=>{"use strict";jl(),rr=At}),R0,P4=L(()=>{"use strict";ql(),b0(),z0(),Wl(),R0=class M0{constructor(t,r){this.handler=t,this.backend=r}async run(t,r,i){Wt(),Si("InferenceSession.run");let n={},s={};if(typeof t!="object"||t===null||t instanceof rr||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let a=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof rr)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");a=!1;for(let p of r){if(typeof p!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(p)===-1)throw new RangeError(`'fetches' contains invalid output name: ${p}.`);n[p]=null}if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else{let p=!1,h=Object.getOwnPropertyNames(r);for(let m of this.outputNames)if(h.indexOf(m)!==-1){let _=r[m];(_===null||_ instanceof rr)&&(p=!0,a=!1,n[m]=_)}if(p){if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else s=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let p of this.inputNames)if(typeof t[p]>"u")throw new Error(`input '${p}' is missing in 'feeds'.`);if(a)for(let p of this.outputNames)n[p]=null;let o;if(s.activeLoraAdapters!==void 0){if(!Array.isArray(s.activeLoraAdapters))throw new TypeError("'activeLoraAdapters' must be an array.");o=s.activeLoraAdapters.map(p=>{if(!(p instanceof Hl))throw new TypeError("'activeLoraAdapters' must be an array of LoraAdapter objects.");if(p.backend!==this.backend)throw new Error("LoRA adapter was created by a different backend than the session.");return p.handler})}let u=await this.handler.run(t,n,s,o),d={};for(let p in u)if(Object.hasOwnProperty.call(u,p)){let h=u[p];h instanceof rr?d[p]=h:d[p]=new rr(h.type,h.data,h.dims)}return ki("InferenceSession.run"),zt(),d}async release(){return this.handler.dispose()}static async create(t,r,i,n){Wt(),Si("InferenceSession.create");let s,a={};if(typeof t=="string"){if(s=t,typeof r=="object"&&r!==null)a=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(s=t,typeof r=="object"&&r!==null)a=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let p=t,h=0,m=t.byteLength;if(typeof r=="object"&&r!==null)a=r;else if(typeof r=="number"){if(h=r,!Number.isSafeInteger(h))throw new RangeError("'byteOffset' must be an integer.");if(h<0||h>=p.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${p.byteLength}).`);if(m=t.byteLength-h,typeof i=="number"){if(m=i,!Number.isSafeInteger(m))throw new RangeError("'byteLength' must be an integer.");if(m<=0||h+m>p.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${p.byteLength-h}].`);if(typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(typeof i<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");s=new Uint8Array(p,h,m)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[o,u]=await g0(a),d=await o.createInferenceSessionHandler(s,u);return ki("InferenceSession.create"),zt(),new M0(d,o)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),Kl,U4=L(()=>{"use strict";P4(),Kl=R0}),N0,F4=L(()=>{"use strict";b0(),N0=Hl}),V4=L(()=>{"use strict"}),G4=L(()=>{"use strict"}),q4=L(()=>{"use strict"}),W4=L(()=>{"use strict"}),H4={};vn(H4,{InferenceSession:()=>Kl,LoraAdapter:()=>N0,TRACE:()=>ea,TRACE_EVENT_BEGIN:()=>Si,TRACE_EVENT_END:()=>ki,TRACE_FUNC_BEGIN:()=>Wt,TRACE_FUNC_END:()=>zt,Tensor:()=>rr,env:()=>Oe,registerBackend:()=>Wi});var Pt=L(()=>{"use strict";z4(),M4(),U4(),F4(),z0(),V4(),G4(),Wl(),q4(),W4()}),Zl=L(()=>{"use strict"}),B0={};vn(B0,{default:()=>D0});var yo,_o,D0,j4=L(()=>{"use strict";var e;H_(),Ni(),Yl(),yo="ort-wasm-proxy-worker",_o=((e=globalThis.self)==null?void 0:e.name)===yo,_o&&(self.onmessage=t=>{let{type:r,in:i}=t.data;try{switch(r){case"init-wasm":Xl(i.wasm).then(()=>{fd(i).then(()=>{postMessage({type:r})},n=>{postMessage({type:r,err:n})})},n=>{postMessage({type:r,err:n})});break;case"init-ep":{let{epName:n,env:s}=i;md(s,n).then(()=>{postMessage({type:r})},a=>{postMessage({type:r,err:a})});break}case"copy-from":{let{buffer:n}=i,s=oa(n);postMessage({type:r,out:s});break}case"create":{let{model:n,options:s}=i;gd(n,s).then(a=>{postMessage({type:r,out:a})},a=>{postMessage({type:r,err:a})});break}case"release":yd(i),postMessage({type:r});break;case"run":{let{sessionId:n,inputIndices:s,inputs:a,outputIndices:o,options:u}=i;_d(n,s,a,o,new Array(o.length).fill(null),u).then(d=>{d.some(p=>p[3]!=="cpu")?postMessage({type:r,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:r,out:d},bd([...a,...d]))},d=>{postMessage({type:r,err:d})});break}case"end-profiling":wd(i),postMessage({type:r});break;default:}}catch(n){postMessage({type:r,err:n})}}),D0=_o?null:t=>new Worker(t??Tt,{type:"module",name:yo})}),L0={};vn(L0,{default:()=>P0});async function Sh(e={}){var yp,_p;var t=e,r=!!globalThis.window,i=!!globalThis.WorkerGlobalScope,n=i&&((yp=self.name)==null?void 0:yp.startsWith("em-pthread"));t.mountExternalData=(l,c)=>{l.startsWith("./")&&(l=l.substring(2)),(t.jd||(t.jd=new Map)).set(l,c)},t.unmountExternalData=()=>{delete t.jd,delete t.ke,delete t.je,delete t.le},globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let s=l=>async(...c)=>{var g;try{if(t.hd)throw Error("Session already started");let f=t.hd={Vd:c[0],errors:[]},$=await l(...c);if(t.hd!==f)throw Error("Session mismatch");(g=t.pd)==null||g.flush();let E=f.errors;if(0<E.length){let C=await Promise.all(E);if(C=C.filter(N=>N),0<C.length)throw Error(C.join(`
`))}return $}finally{t.hd=null}};t.jsepInit=(l,c)=>{if(l==="webgpu"){[t.pd,t.Ld,t.Pd,t.rd,t.Od,t.ic,t.Qd,t.Sd,t.Md,t.Nd,t.Rd]=c;let g=t.pd;t.jsepRegisterBuffer=(f,$,E,C)=>g.registerBuffer(f,$,E,C),t.jsepGetBuffer=f=>g.getBuffer(f),t.jsepCreateDownloader=(f,$,E)=>g.createDownloader(f,$,E),t.jsepOnCreateSession=f=>{g.onCreateSession(f)},t.jsepOnReleaseSession=f=>{g.onReleaseSession(f)},t.jsepOnRunStart=f=>g.onRunStart(f),t.Td=(f,$)=>{g.upload(f,$)}}else if(l==="webnn"){let g=c[0];[t.ce,t.Cd,t.webnnEnsureTensor,t.Dd,t.webnnDownloadTensor,t.be,t.webnnEnableTraceEvent]=c.slice(1),t.webnnReleaseTensorId=t.Cd,t.webnnUploadTensor=t.Dd,t.webnnRegisterMLContext=t.be,t.webnnOnRunStart=f=>g.onRunStart(f),t.webnnOnRunEnd=g.onRunEnd.bind(g),t.webnnOnReleaseSession=f=>{g.onReleaseSession(f)},t.webnnCreateMLTensorDownloader=(f,$)=>g.createMLTensorDownloader(f,$),t.webnnRegisterMLTensor=(f,$,E,C)=>g.registerMLTensor(f,$,E,C),t.webnnCreateMLContext=f=>g.createMLContext(f),t.webnnRegisterGraphInput=g.registerGraphInput.bind(g),t.webnnIsGraphInput=g.isGraphInput.bind(g),t.webnnRegisterGraphOutput=g.registerGraphOutput.bind(g),t.webnnIsGraphOutput=g.isGraphOutput.bind(g),t.webnnCreateTemporaryTensor=g.createTemporaryTensor.bind(g),t.webnnIsGraphInputOutputTypeSupported=g.isGraphInputOutputTypeSupported.bind(g)}};let a=()=>{let l=c=>(...g)=>{let f=lr;return g=c(...g),lr!=f?new Promise(($,E)=>{Ga={resolve:$,reject:E}}):g};(c=>{for(let g of c)t[g]=l(t[g])})("_OrtAppendExecutionProvider _OrtAppendExecutionProviderV2 _OrtCreateSession _OrtRun _OrtRunWithBinding _OrtBindInput".split(" ")),s!==void 0&&(t._OrtRun=s(t._OrtRun),t._OrtRunWithBinding=s(t._OrtRunWithBinding)),a=void 0};t.asyncInit=()=>{a==null||a()};var o,u,d=(l,c)=>{throw c},p=import.meta.url,h="";if(r||i){try{h=new URL(".",p).href}catch{}i&&(u=l=>{var c=new XMLHttpRequest;return c.open("GET",l,!1),c.responseType="arraybuffer",c.send(null),new Uint8Array(c.response)}),o=async l=>{if(O(l))return new Promise((g,f)=>{var $=new XMLHttpRequest;$.open("GET",l,!0),$.responseType="arraybuffer",$.onload=()=>{$.status==200||$.status==0&&$.response?g($.response):f($.status)},$.onerror=f,$.send(null)});var c=await fetch(l,{credentials:"same-origin"});if(c.ok)return c.arrayBuffer();throw Error(c.status+" : "+c.url)}}var m,_,y,x,S,b,w=console.log.bind(console),k=console.error.bind(console),T=w,I=k,A=!1,O=l=>l.startsWith("file://");function v(){Nr.buffer!=P.buffer&&K()}if(n){let l=function(c){try{var g=c.data,f=g.bd;if(f==="load"){let $=[];self.onmessage=E=>$.push(E),b=()=>{postMessage({bd:"loaded"});for(let E of $)l(E);self.onmessage=l};for(let E of g.Hd)t[E]&&!t[E].proxy||(t[E]=(...C)=>{postMessage({bd:"callHandler",Fd:E,args:C})},E=="print"&&(T=t[E]),E=="printErr"&&(I=t[E]));Nr=g.Zd,K(),_=g.$d,Re(),$s()}else if(f==="run"){(function($){var E=(v(),j)[$+52>>>2>>>0];$=(v(),j)[$+56>>>2>>>0],kc(E,E-$),he(E)})(g.ad),Ka(g.ad,0,0,1,0,0),kd(),Ua(g.ad),D||(wc(),D=!0);try{ow(g.Xd,g.nd)}catch($){if($!="unwind")throw $}}else g.target!=="setimmediate"&&(f==="checkMailbox"?D&&fs():f&&(I(`worker: received unknown command ${f}`),I(g)))}catch($){throw bc(),$}};var D=!1;self.onunhandledrejection=c=>{throw c.reason||c},self.onmessage=l}var P,q,V,W,R,j,J,ne,ue,ee,Ie,M=!1;function K(){var l=Nr.buffer;t.HEAP8=P=new Int8Array(l),V=new Int16Array(l),t.HEAPU8=q=new Uint8Array(l),W=new Uint16Array(l),t.HEAP32=R=new Int32Array(l),t.HEAPU32=j=new Uint32Array(l),J=new Float32Array(l),ne=new Float64Array(l),ue=new BigInt64Array(l),ee=new BigUint64Array(l)}function Q(){M=!0,n?b():Sr.vb()}function U(l){throw I(l="Aborted("+l+")"),A=!0,l=new WebAssembly.RuntimeError(l+". Build with -sASSERTIONS for more info."),S==null||S(l),l}function Ae(){return{a:{na:Cb,jb:Ab,g:uw,G:lw,f:dw,o:cw,h:pw,$:hw,b:fw,S:mw,Ja:Od,n:gw,aa:Nd,_a:Bd,Fa:Dd,Ha:Ld,$a:Pd,Ya:Ud,Ra:Fd,Xa:Vd,la:Gd,Ga:qd,Da:Wd,Za:Hd,Ea:jd,eb:yw,ga:_w,ya:ww,wa:$w,fa:xw,N:Sw,I:kw,xa:Ew,_:Rw,za:Mw,Ua:Nw,Ba:Dw,Ka:Lw,ua:Pw,ha:Uw,Ta:Ua,bb:Fw,Q:Ww,r:Yw,c:La,kb:Xw,y:Qw,M:Jw,D:eb,m:tb,s:tc,lb:rb,J:ib,R:nb,j:sb,u:ab,q:ob,k:ub,Oa:lb,Pa:db,Qa:cb,Ma:sc,Na:ac,va:oc,gb:hb,db:mb,v:gb,ba:yb,ia:_b,cb:fb,V:wb,ab:bb,Ca:$b,F:pb,U:vb,ma:ws,Aa:Sb,ib:xb,hb:kb,Va:cc,Wa:pc,Ia:St,T:hc,La:fc,ka:mc,Sa:gc,ja:yc,nb:f$,oa:l$,ob:h$,pa:u$,H:Xb,e:Mb,t:zb,w:Ob,B:Wb,pb:s$,Z:n$,x:Lb,qa:a$,X:d$,ca:i$,qb:r$,ea:Bb,O:Hb,sb:Jb,ra:t$,tb:Qb,L:Zb,Y:o$,d:Rb,A:Db,l:Nb,mb:m$,p:Ub,z:Fb,C:Pb,E:Vb,K:jb,sa:Yb,P:c$,da:Kb,W:p$,ub:qb,ta:Gb,rb:e$,i:Tb,a:Nr,fb:He}}}async function Re(){function l(f,$){var E=Sr=f.exports;f={};for(let[C,N]of Object.entries(E))typeof N=="function"?(E=Vw(N),f[C]=E):f[C]=N;return Sr=f,Sr=(function(){var C=Sr,N=G=>pe=>G(pe)>>>0,F=G=>()=>G()>>>0;return(C=Object.assign({},C)).wb=N(C.wb),C.ec=F(C.ec),C.gc=N(C.gc),C.uc=N(C.uc),C.vc=F(C.vc),C.zc=N(C.zc),C})(),xd.push(Sr.hc),_c=(f=Sr).wb,wc=f.xb,t._OrtInit=f.yb,t._OrtGetLastError=f.zb,t._OrtCreateSessionOptions=f.Ab,t._OrtAppendExecutionProvider=f.Bb,t._OrtGetEpDevices=f.Cb,t._OrtEpDevice_EpName=f.Db,t._OrtAppendExecutionProviderV2=f.Eb,t._OrtAddFreeDimensionOverride=f.Fb,t._OrtAddSessionConfigEntry=f.Gb,t._OrtReleaseSessionOptions=f.Hb,t._OrtCreateSession=f.Ib,t._OrtReleaseSession=f.Jb,t._OrtGetInputOutputCount=f.Kb,t._OrtGetInputOutputMetadata=f.Lb,t._OrtFree=f.Mb,t._OrtCreateTensor=f.Nb,t._OrtGetTensorData=f.Ob,t._OrtReleaseTensor=f.Pb,t._OrtCreateLoraAdapter=f.Qb,t._OrtReleaseLoraAdapter=f.Rb,t._OrtCreateRunOptions=f.Sb,t._OrtAddRunConfigEntry=f.Tb,t._OrtRunOptionsAddActiveLoraAdapter=f.Ub,t._OrtReleaseRunOptions=f.Vb,t._OrtCreateBinding=f.Wb,t._OrtBindInput=f.Xb,t._OrtBindOutput=f.Yb,t._OrtClearBoundOutputs=f.Zb,t._OrtReleaseBinding=f._b,t._OrtRunWithBinding=f.$b,t._OrtRun=f.ac,t._OrtEndProfiling=f.bc,t._JsepOutput=f.cc,t._JsepGetNodeName=f.dc,bs=f.ec,dr=t._free=f.fc,Sn=t._malloc=f.gc,Ka=f.jc,bc=f.kc,$c=f.lc,vc=f.mc,Za=f.nc,xc=f.oc,Sc=f.pc,me=f.qc,kn=f.rc,kc=f.sc,he=f.tc,Ya=f.uc,fe=f.vc,Ec=f.wc,Xa=f.xc,Tc=f.yc,Ic=f.zc,Ac=f.Ac,Qa=f.Bc,Cc=f.Cc,Oc=f.Dc,zc=f.Ec,Rc=f.Fc,Mc=f.Gc,Nc=f.Hc,Bc=f.Ic,Dc=f.Jc,Lc=f.Kc,Pc=f.Lc,Uc=f.Mc,Fc=f.Nc,Vc=f.Oc,Gc=f.Pc,qc=f.Qc,Wc=f.Rc,Hc=f.Sc,jc=f.Tc,Kc=f.Uc,Zc=f.Vc,Yc=f.Wc,Xc=f.Xc,Qc=f.Yc,Jc=f._c,ep=f.$c,tp=f.kd,rp=f.ld,ip=f.qd,np=f.vd,sp=f.wd,ap=f.xd,op=f.yd,up=f.zd,lp=f.Ad,dp=f.Bd,cp=f.Gd,pp=f.Jd,hp=f.fe,fp=f.ge,mp=f.he,gp=f.ie,_=$,Sr}var c,g=Ae();return t.instantiateWasm?new Promise(f=>{t.instantiateWasm(g,($,E)=>{f(l($,E))})}):n?l(new WebAssembly.Instance(_,Ae()),_):(Ie??(Ie=t.locateFile?t.locateFile?t.locateFile("ort-wasm-simd-threaded.jsep.wasm",h):h+"ort-wasm-simd-threaded.jsep.wasm":new URL("/hackodisha-6.0/assets/ort-wasm-simd-threaded.jsep-Dt5UNR3U.wasm",import.meta.url).href),c=await(async function(f){var $=Ie;if(!m&&!O($))try{var E=fetch($,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(E,f)}catch(C){I(`wasm streaming compile failed: ${C}`),I("falling back to ArrayBuffer instantiation")}return(async function(C,N){try{var F=await(async function(G){if(!m)try{var pe=await o(G);return new Uint8Array(pe)}catch{}if(G==Ie&&m)G=new Uint8Array(m);else{if(!u)throw"both async and sync fetching of the wasm failed";G=u(G)}return G})(C);return await WebAssembly.instantiate(F,N)}catch(G){I(`failed to asynchronously prepare wasm: ${G}`),U(G)}})($,f)})(g),l(c.instance,c.module))}class Ee{constructor(c){ce(this,"name","ExitStatus");this.message=`Program terminated with exit(${c})`,this.status=c}}var yt=l=>{l.terminate(),l.onmessage=()=>{}},dt=[],ei=0,ti=null,Kt=l=>{or.length==0&&(Td(),Ed(or[0]));var c=or.pop();if(!c)return 6;ri.push(c),ii[l.ad]=c,c.ad=l.ad;var g={bd:"run",Xd:l.Wd,nd:l.nd,ad:l.ad};return c.postMessage(g,l.ud),0},ct=0,xe=(l,c,...g)=>{var f,$=16*g.length,E=fe(),C=Ya($),N=C>>>3;for(f of g)typeof f=="bigint"?((v(),ue)[N++>>>0]=1n,(v(),ue)[N++>>>0]=f):((v(),ue)[N++>>>0]=0n,(v(),ne)[N++>>>0]=f);return l=$c(l,0,$,C,c),he(E),l};function He(l){if(n)return xe(0,1,l);if(y=l,!(0<ct)){for(var c of ri)yt(c);for(c of or)yt(c);or=[],ri=[],ii={},A=!0}d(0,new Ee(l))}function Be(l){if(n)return xe(1,0,l);St(l)}var St=l=>{if(y=l,n)throw Be(l),"unwind";He(l)},or=[],ri=[],xd=[],ii={},Sd=l=>{var c=l.ad;delete ii[c],or.push(l),ri.splice(ri.indexOf(l),1),l.ad=0,vc(c)};function kd(){xd.forEach(l=>l())}var Ed=l=>new Promise(c=>{l.onmessage=$=>{var E=$.data;if($=E.bd,E.md&&E.md!=bs()){var C=ii[E.md];C?C.postMessage(E,E.ud):I(`Internal error! Worker sent a message "${$}" to target pthread ${E.md}, but that thread no longer exists!`)}else $==="checkMailbox"?fs():$==="spawnThread"?Kt(E):$==="cleanupThread"?hs(()=>{Sd(ii[E.Yd])}):$==="loaded"?(l.loaded=!0,c(l)):E.target==="setimmediate"?l.postMessage(E):$==="uncaughtException"?l.onerror(E.error):$==="callHandler"?t[E.Fd](...E.args):$&&I(`worker sent an unknown command ${$}`)},l.onerror=$=>{throw I(`worker sent an error! ${$.filename}:${$.lineno}: ${$.message}`),$};var g,f=[];for(g of[])t.propertyIsEnumerable(g)&&f.push(g);l.postMessage({bd:"load",Hd:f,Zd:Nr,$d:_})});function Td(){var l=new Worker((()=>{let c=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new c("ort.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});or.push(l)}var Nr,ow=(l,c)=>{ct=0,l=Qa(l,c),0<ct?y=l:Za(l)},ds=[],cs=0;function uw(l){var c=new Ma(l>>>=0);return(v(),P)[c.cd+12>>>0]==0&&(Id(c,!0),cs--),Ad(c,!1),ds.push(c),Ic(l)}var Di=0,lw=()=>{me(0,0);var l=ds.pop();Ec(l.od),Di=0};function Id(l,c){c=c?1:0,(v(),P)[l.cd+12>>>0]=c}function Ad(l,c){c=c?1:0,(v(),P)[l.cd+13>>>0]=c}class Ma{constructor(c){this.od=c,this.cd=c-24}}var Na=l=>{var c=Di;if(!c)return kn(0),0;var g=new Ma(c);(v(),j)[g.cd+16>>>2>>>0]=c;var f=(v(),j)[g.cd+4>>>2>>>0];if(!f)return kn(0),c;for(var $ of l){if($===0||$===f)break;if(Tc($,f,g.cd+16))return kn($),c}return kn(f),c};function dw(){return Na([])}function cw(l){return Na([l>>>0])}function pw(l,c,g,f){return Na([l>>>0,c>>>0,g>>>0,f>>>0])}var hw=()=>{var l=ds.pop();l||U("no exception to throw");var c=l.od;throw(v(),P)[l.cd+13>>>0]==0&&(ds.push(l),Ad(l,!0),Id(l,!1),cs++),Xa(c),Di=c};function fw(l,c,g){var f=new Ma(l>>>=0);throw c>>>=0,g>>>=0,(v(),j)[f.cd+16>>>2>>>0]=0,(v(),j)[f.cd+4>>>2>>>0]=c,(v(),j)[f.cd+8>>>2>>>0]=g,Xa(l),cs++,Di=l}var mw=()=>cs;function Cd(l,c,g,f){return n?xe(2,1,l,c,g,f):Od(l,c,g,f)}function Od(l,c,g,f){if(l>>>=0,c>>>=0,g>>>=0,f>>>=0,!globalThis.SharedArrayBuffer)return 6;var $=[];return n&&$.length===0?Cd(l,c,g,f):(l={Wd:g,ad:l,nd:f,ud:$},n?(l.bd="spawnThread",postMessage(l,$),0):Kt(l))}function gw(l){throw Di||(Di=l>>>0),Di}var zd=globalThis.TextDecoder&&new TextDecoder,Rd=(l,c,g,f)=>{if(g=c+g,f)return g;for(;l[c]&&!(c>=g);)++c;return c},Md=(l,c=0,g,f)=>{if(16<(g=Rd(l,c>>>=0,g,f))-c&&l.buffer&&zd)return zd.decode(l.buffer instanceof ArrayBuffer?l.subarray(c,g):l.slice(c,g));for(f="";c<g;){var $=l[c++];if(128&$){var E=63&l[c++];if((224&$)==192)f+=String.fromCharCode((31&$)<<6|E);else{var C=63&l[c++];65536>($=(240&$)==224?(15&$)<<12|E<<6|C:(7&$)<<18|E<<12|C<<6|63&l[c++])?f+=String.fromCharCode($):($-=65536,f+=String.fromCharCode(55296|$>>10,56320|1023&$))}}else f+=String.fromCharCode($)}return f},Ze=(l,c,g)=>(l>>>=0)?Md((v(),q),l,c,g):"";function Nd(l,c,g){return n?xe(3,1,l,c,g):0}function Bd(l,c){if(n)return xe(4,1,l,c)}function Dd(l,c){if(n)return xe(5,1,l,c)}function Ld(l,c,g){if(n)return xe(6,1,l,c,g)}function Pd(l,c,g){return n?xe(7,1,l,c,g):0}function Ud(l,c){if(n)return xe(8,1,l,c)}function Fd(l,c,g){if(n)return xe(9,1,l,c,g)}function Vd(l,c,g,f){if(n)return xe(10,1,l,c,g,f)}function Gd(l,c,g,f){if(n)return xe(11,1,l,c,g,f)}function qd(l,c,g,f){if(n)return xe(12,1,l,c,g,f)}function Wd(l){if(n)return xe(13,1,l)}function Hd(l,c){if(n)return xe(14,1,l,c)}function jd(l,c,g){if(n)return xe(15,1,l,c,g)}var yw=()=>U(""),ur=l=>{l>>>=0;for(var c="";;){var g=(v(),q)[l++>>>0];if(!g)return c;c+=String.fromCharCode(g)}},Ba={},Da={},Li=class extends Error{constructor(l){super(l),this.name="BindingError"}};function xr(l,c,g={}){return(function(f,$,E={}){var C=$.name;if(!f)throw new Li(`type "${C}" must have a positive integer typeid pointer`);if(Da.hasOwnProperty(f)){if(E.Id)return;throw new Li(`Cannot register type '${C}' twice`)}Da[f]=$,Ba.hasOwnProperty(f)&&($=Ba[f],delete Ba[f],$.forEach(N=>N()))})(l,c,g)}var Kd=(l,c,g)=>{switch(c){case 1:return g?f=>(v(),P)[f>>>0]:f=>(v(),q)[f>>>0];case 2:return g?f=>(v(),V)[f>>>1>>>0]:f=>(v(),W)[f>>>1>>>0];case 4:return g?f=>(v(),R)[f>>>2>>>0]:f=>(v(),j)[f>>>2>>>0];case 8:return g?f=>(v(),ue)[f>>>3>>>0]:f=>(v(),ee)[f>>>3>>>0];default:throw new TypeError(`invalid integer width (${c}): ${l}`)}};function _w(l,c,g,f,$){l>>>=0,g>>>=0,c=ur(c>>>0);let E=C=>C;if(f=f===0n){let C=8*g;E=N=>BigInt.asUintN(C,N),$=E($)}xr(l,{name:c,Zc:E,ed:(C,N)=>(typeof N=="number"&&(N=BigInt(N)),N),dd:Kd(c,g,!f),gd:null})}function ww(l,c,g,f){xr(l>>>=0,{name:c=ur(c>>>0),Zc:function($){return!!$},ed:function($,E){return E?g:f},dd:function($){return this.Zc((v(),q)[$>>>0])},gd:null})}var Zd=[],ni=[0,1,,1,null,1,!0,1,!1,1];function La(l){9<(l>>>=0)&&--ni[l+1]===0&&(ni[l]=void 0,Zd.push(l))}var Ut=l=>{if(!l)throw new Li(`Cannot use deleted val. handle = ${l}`);return ni[l]},Zt=l=>{switch(l){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let c=Zd.pop()||ni.length;return ni[c]=l,ni[c+1]=1,c}};function Pa(l){return this.Zc((v(),j)[l>>>2>>>0])}var bw={name:"emscripten::val",Zc:l=>{var c=Ut(l);return La(l),c},ed:(l,c)=>Zt(c),dd:Pa,gd:null};function $w(l){return xr(l>>>0,bw)}var vw=(l,c)=>{switch(c){case 4:return function(g){return this.Zc((v(),J)[g>>>2>>>0])};case 8:return function(g){return this.Zc((v(),ne)[g>>>3>>>0])};default:throw new TypeError(`invalid float width (${c}): ${l}`)}};function xw(l,c,g){g>>>=0,xr(l>>>=0,{name:c=ur(c>>>0),Zc:f=>f,ed:(f,$)=>$,dd:vw(c,g),gd:null})}function Sw(l,c,g,f,$){l>>>=0,g>>>=0,c=ur(c>>>0);let E=N=>N;if(f===0){var C=32-8*g;E=N=>N<<C>>>C,$=E($)}xr(l,{name:c,Zc:E,ed:(N,F)=>F,dd:Kd(c,g,f!==0),gd:null})}function kw(l,c,g){function f(E){var C=(v(),j)[E>>>2>>>0];return E=(v(),j)[E+4>>>2>>>0],new $((v(),P).buffer,E,C)}var $=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][c];xr(l>>>=0,{name:g=ur(g>>>0),Zc:f,dd:f},{Id:!0})}var Br=(l,c,g)=>{var f=(v(),q);if(c>>>=0,0<g){var $=c;g=c+g-1;for(var E=0;E<l.length;++E){var C=l.codePointAt(E);if(127>=C){if(c>=g)break;f[c++>>>0]=C}else if(2047>=C){if(c+1>=g)break;f[c++>>>0]=192|C>>6,f[c++>>>0]=128|63&C}else if(65535>=C){if(c+2>=g)break;f[c++>>>0]=224|C>>12,f[c++>>>0]=128|C>>6&63,f[c++>>>0]=128|63&C}else{if(c+3>=g)break;f[c++>>>0]=240|C>>18,f[c++>>>0]=128|C>>12&63,f[c++>>>0]=128|C>>6&63,f[c++>>>0]=128|63&C,E++}}f[c>>>0]=0,l=c-$}else l=0;return l},ps=l=>{for(var c=0,g=0;g<l.length;++g){var f=l.charCodeAt(g);127>=f?c++:2047>=f?c+=2:55296<=f&&57343>=f?(c+=4,++g):c+=3}return c};function Ew(l,c){xr(l>>>=0,{name:c=ur(c>>>0),Zc(g){var f=(v(),j)[g>>>2>>>0];return f=Ze(g+4,f,!0),dr(g),f},ed(g,f){f instanceof ArrayBuffer&&(f=new Uint8Array(f));var $=typeof f=="string";if(!($||ArrayBuffer.isView(f)&&f.BYTES_PER_ELEMENT==1))throw new Li("Cannot pass non-string to std::string");var E=$?ps(f):f.length,C=Sn(4+E+1),N=C+4;return(v(),j)[C>>>2>>>0]=E,$?Br(f,N,E+1):(v(),q).set(f,N>>>0),g!==null&&g.push(dr,C),C},dd:Pa,gd(g){dr(g)}})}var Yd=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,Tw=(l,c,g)=>{if(l>>>=1,16<(c=Rd((v(),W),l,c/2,g))-l&&Yd)return Yd.decode((v(),W).slice(l,c));for(g="";l<c;++l){var f=(v(),W)[l>>>0];g+=String.fromCharCode(f)}return g},Iw=(l,c,g)=>{if(g??(g=2147483647),2>g)return 0;var f=c;g=(g-=2)<2*l.length?g/2:l.length;for(var $=0;$<g;++$){var E=l.charCodeAt($);(v(),V)[c>>>1>>>0]=E,c+=2}return(v(),V)[c>>>1>>>0]=0,c-f},Aw=l=>2*l.length,Cw=(l,c,g)=>{var f="";l>>>=2;for(var $=0;!($>=c/4);$++){var E=(v(),j)[l+$>>>0];if(!E&&!g)break;f+=String.fromCodePoint(E)}return f},Ow=(l,c,g)=>{if(c>>>=0,g??(g=2147483647),4>g)return 0;var f=c;g=f+g-4;for(var $=0;$<l.length;++$){var E=l.codePointAt($);if(65535<E&&$++,(v(),R)[c>>>2>>>0]=E,(c+=4)+4>g)break}return(v(),R)[c>>>2>>>0]=0,c-f},zw=l=>{for(var c=0,g=0;g<l.length;++g)65535<l.codePointAt(g)&&g++,c+=4;return c};function Rw(l,c,g){if(l>>>=0,c>>>=0,g=ur(g>>>=0),c===2)var f=Tw,$=Iw,E=Aw;else f=Cw,$=Ow,E=zw;xr(l,{name:g,Zc:C=>{var N=(v(),j)[C>>>2>>>0];return N=f(C+4,N*c,!0),dr(C),N},ed:(C,N)=>{if(typeof N!="string")throw new Li(`Cannot pass non-string to C++ string type ${g}`);var F=E(N),G=Sn(4+F+c);return(v(),j)[G>>>2>>>0]=F/c,$(N,G+4,F+c),C!==null&&C.push(dr,G),G},dd:Pa,gd(C){dr(C)}})}function Mw(l,c){xr(l>>>=0,{Kd:!0,name:c=ur(c>>>0),Zc:()=>{},ed:()=>{}})}function Nw(l){Ka(l>>>0,!i,1,!r,131072,!1),kd()}var hs=l=>{if(!A)try{if(l(),!(0<ct))try{n?bs()&&Za(y):St(y)}catch(c){c instanceof Ee||c=="unwind"||d(0,c)}}catch(c){c instanceof Ee||c=="unwind"||d(0,c)}},Bw=!Atomics.waitAsync||((_p=globalThis.navigator)==null?void 0:_p.userAgent)&&91>Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)||[])[2]);function Ua(l){l>>>=0,Bw||(Atomics.waitAsync((v(),R),l>>>2,l).value.then(fs),l+=128,Atomics.store((v(),R),l>>>2,1))}var fs=()=>hs(()=>{var l=bs();l&&(Ua(l),Sc())});function Dw(l,c){(l>>>=0)==c>>>0?setTimeout(fs):n?postMessage({md:l,bd:"checkMailbox"}):(l=ii[l])&&l.postMessage({bd:"checkMailbox"})}var Fa=[];function Lw(l,c,g,f,$){for(c>>>=0,$>>>=0,Fa.length=0,g=$>>>3,f=$+f>>>3;g<f;){var E;E=(v(),ue)[g++>>>0]?(v(),ue)[g++>>>0]:(v(),ne)[g++>>>0],Fa.push(E)}return(c?Ja[c]:Ib[l])(...Fa)}var Pw=()=>{ct=0};function Uw(l){l>>>=0,n?postMessage({bd:"cleanupThread",Yd:l}):Sd(ii[l])}function Fw(l){}var ms=l=>{try{l()}catch(c){U(c)}};function Vw(l){var c=(...g)=>{gs.push(l);try{return l(...g)}finally{A||(gs.pop(),lr&&Dr===1&&gs.length===0&&(Dr=0,ct+=1,ms(fp),typeof Fibers<"u"&&Fibers.ne()))}};return Jd.set(l,c),c}var Dr=0,lr=null,Xd=0,gs=[],Va=new Map,Qd=new Map,Jd=new Map,Gw=0,Ga=null,qw=[],ec=l=>(function(c){if(!A){if(Dr===0){var g=!1,f=!1;c(($=0)=>{if(!A&&(Xd=$,g=!0,f)){Dr=2,ms(()=>mp(lr)),typeof MainLoop<"u"&&MainLoop.Ed&&MainLoop.resume(),$=!1;try{var E=(function(){var F=(v(),R)[lr+8>>>2>>>0];return F=Qd.get(F),F=Jd.get(F),--ct,F()})()}catch(F){E=F,$=!0}var C=!1;if(!lr){var N=Ga;N&&(Ga=null,($?N.reject:N.resolve)(E),C=!0)}if($&&!C)throw E}}),f=!0,g||(Dr=1,lr=(function(){var $=Sn(65548),E=$+12;if((v(),j)[$>>>2>>>0]=E,(v(),j)[$+4>>>2>>>0]=E+65536,E=gs[0],!Va.has(E)){var C=Gw++;Va.set(E,C),Qd.set(C,E)}return E=Va.get(E),(v(),R)[$+8>>>2>>>0]=E,$})(),typeof MainLoop<"u"&&MainLoop.Ed&&MainLoop.pause(),ms(()=>hp(lr)))}else Dr===2?(Dr=0,ms(gp),dr(lr),lr=null,qw.forEach(hs)):U(`invalid state: ${Dr}`);return Xd}})(c=>{l().then(c)});function Ww(l){return l>>>=0,ec(async()=>{var c=await Ut(l);return Zt(c)})}var qa=[],Hw=l=>{var c=qa.length;return qa.push(l),c},jw=(l,c)=>{for(var g=Array(l),f=0;f<l;++f){var $=f,E=(v(),j)[c+4*f>>>2>>>0],C=Da[E];if(C===void 0)throw l=`parameter ${f}`,E=_c(E),c=ur(E),dr(E),new Li(`${l} has unknown type ${c}`);g[$]=C}return g},Kw=(l,c,g)=>{var f=[];return l=l(f,g),f.length&&((v(),j)[c>>>2>>>0]=Zt(f)),l},Zw={},ys=l=>{var c=Zw[l];return c===void 0?ur(l):c};function Yw(l,c,g){var[f,...$]=jw(l,c>>>0);c=f.ed.bind(f);var E=$.map(F=>F.dd.bind(F));l--;var C={toValue:Ut};switch(l=E.map((F,G)=>{var pe=`argFromPtr${G}`;return C[pe]=F,`${pe}(args${G?"+"+8*G:""})`}),g){case 0:var N="toValue(handle)";break;case 2:N="new (toValue(handle))";break;case 3:N="";break;case 1:C.getStringOrSymbol=ys,N="toValue(handle)[getStringOrSymbol(methodName)]"}return N+=`(${l})`,f.Kd||(C.toReturnWire=c,C.emval_returnValue=Kw,N=`return emval_returnValue(toReturnWire, destructorsRef, ${N})`),N=`return function (handle, methodName, destructorsRef, args) {
  ${N}
  }`,g=new Function(Object.keys(C),N)(...Object.values(C)),N=`methodCaller<(${$.map(F=>F.name)}) => ${f.name}>`,Hw(Object.defineProperty(g,"name",{value:N}))}function Xw(l,c){return c>>>=0,(l=Ut(l>>>0))==Ut(c)}function Qw(l){return(l>>>=0)?(l=ys(l),Zt(globalThis[l])):Zt(globalThis)}function Jw(l){return l=ys(l>>>0),Zt(t[l])}function eb(l,c){return c>>>=0,l=Ut(l>>>0),c=Ut(c),Zt(l[c])}function tb(l){9<(l>>>=0)&&(ni[l+1]+=1)}function tc(l,c,g,f,$){return qa[l>>>0](c>>>0,g>>>0,f>>>0,$>>>0)}function rb(l,c,g,f,$){return tc(l>>>0,c>>>0,g>>>0,f>>>0,$>>>0)}function ib(){return Zt([])}function nb(l){l=Ut(l>>>0);for(var c=Array(l.length),g=0;g<l.length;g++)c[g]=l[g];return Zt(c)}function sb(l){return Zt(ys(l>>>0))}function ab(){return Zt({})}function ob(l){for(var c=Ut(l>>>=0);c.length;){var g=c.pop();c.pop()(g)}La(l)}function ub(l,c,g){c>>>=0,g>>>=0,l=Ut(l>>>0),c=Ut(c),g=Ut(g),l[c]=g}function lb(l,c){l=-9007199254740992>l||9007199254740992<l?NaN:Number(l),c>>>=0,l=new Date(1e3*l),(v(),R)[c>>>2>>>0]=l.getUTCSeconds(),(v(),R)[c+4>>>2>>>0]=l.getUTCMinutes(),(v(),R)[c+8>>>2>>>0]=l.getUTCHours(),(v(),R)[c+12>>>2>>>0]=l.getUTCDate(),(v(),R)[c+16>>>2>>>0]=l.getUTCMonth(),(v(),R)[c+20>>>2>>>0]=l.getUTCFullYear()-1900,(v(),R)[c+24>>>2>>>0]=l.getUTCDay(),l=(l.getTime()-Date.UTC(l.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,(v(),R)[c+28>>>2>>>0]=l}var rc=l=>l%4==0&&(l%100!=0||l%400==0),ic=[0,31,60,91,121,152,182,213,244,274,305,335],nc=[0,31,59,90,120,151,181,212,243,273,304,334];function db(l,c){l=-9007199254740992>l||9007199254740992<l?NaN:Number(l),c>>>=0,l=new Date(1e3*l),(v(),R)[c>>>2>>>0]=l.getSeconds(),(v(),R)[c+4>>>2>>>0]=l.getMinutes(),(v(),R)[c+8>>>2>>>0]=l.getHours(),(v(),R)[c+12>>>2>>>0]=l.getDate(),(v(),R)[c+16>>>2>>>0]=l.getMonth(),(v(),R)[c+20>>>2>>>0]=l.getFullYear()-1900,(v(),R)[c+24>>>2>>>0]=l.getDay();var g=(rc(l.getFullYear())?ic:nc)[l.getMonth()]+l.getDate()-1|0;(v(),R)[c+28>>>2>>>0]=g,(v(),R)[c+36>>>2>>>0]=-60*l.getTimezoneOffset(),g=new Date(l.getFullYear(),6,1).getTimezoneOffset();var f=new Date(l.getFullYear(),0,1).getTimezoneOffset();l=0|(g!=f&&l.getTimezoneOffset()==Math.min(f,g)),(v(),R)[c+32>>>2>>>0]=l}function cb(l){l>>>=0;var c=new Date((v(),R)[l+20>>>2>>>0]+1900,(v(),R)[l+16>>>2>>>0],(v(),R)[l+12>>>2>>>0],(v(),R)[l+8>>>2>>>0],(v(),R)[l+4>>>2>>>0],(v(),R)[l>>>2>>>0],0),g=(v(),R)[l+32>>>2>>>0],f=c.getTimezoneOffset(),$=new Date(c.getFullYear(),6,1).getTimezoneOffset(),E=new Date(c.getFullYear(),0,1).getTimezoneOffset(),C=Math.min(E,$);return 0>g?(v(),R)[l+32>>>2>>>0]=+($!=E&&C==f):0<g!=(C==f)&&($=Math.max(E,$),c.setTime(c.getTime()+6e4*((0<g?C:$)-f))),(v(),R)[l+24>>>2>>>0]=c.getDay(),g=(rc(c.getFullYear())?ic:nc)[c.getMonth()]+c.getDate()-1|0,(v(),R)[l+28>>>2>>>0]=g,(v(),R)[l>>>2>>>0]=c.getSeconds(),(v(),R)[l+4>>>2>>>0]=c.getMinutes(),(v(),R)[l+8>>>2>>>0]=c.getHours(),(v(),R)[l+12>>>2>>>0]=c.getDate(),(v(),R)[l+16>>>2>>>0]=c.getMonth(),(v(),R)[l+20>>>2>>>0]=c.getYear(),l=c.getTime(),BigInt(isNaN(l)?-1:l/1e3)}function sc(l,c,g,f,$,E,C){return n?xe(16,1,l,c,g,f,$,E,C):-52}function ac(l,c,g,f,$,E){if(n)return xe(17,1,l,c,g,f,$,E)}var xn={},pb=()=>performance.timeOrigin+performance.now();function oc(l,c){if(n)return xe(18,1,l,c);if(xn[l]&&(clearTimeout(xn[l].id),delete xn[l]),!c)return 0;var g=setTimeout(()=>{delete xn[l],hs(()=>xc(l,performance.timeOrigin+performance.now()))},c);return xn[l]={id:g,me:c},0}function hb(l,c,g,f){l>>>=0,c>>>=0,g>>>=0,f>>>=0;var $=new Date().getFullYear(),E=new Date($,0,1).getTimezoneOffset();$=new Date($,6,1).getTimezoneOffset();var C=Math.max(E,$);(v(),j)[l>>>2>>>0]=60*C,(v(),R)[c>>>2>>>0]=+(E!=$),l=(c=N=>{var F=Math.abs(N);return`UTC${0<=N?"-":"+"}${String(Math.floor(F/60)).padStart(2,"0")}${String(F%60).padStart(2,"0")}`})(E),c=c($),$<E?(Br(l,g,17),Br(c,f,17)):(Br(l,f,17),Br(c,g,17))}var fb=()=>Date.now();function mb(l,c,g){return g>>>=0,0<=l&&3>=l?(l===0?l=Date.now():l=performance.timeOrigin+performance.now(),l=Math.round(1e6*l),(v(),ue)[g>>>3>>>0]=BigInt(l),0):28}var Wa=[],uc=(l,c)=>{Wa.length=0;for(var g;g=(v(),q)[l++>>>0];){var f=g!=105;c+=(f&=g!=112)&&c%8?4:0,Wa.push(g==112?(v(),j)[c>>>2>>>0]:g==106?(v(),ue)[c>>>3>>>0]:g==105?(v(),R)[c>>>2>>>0]:(v(),ne)[c>>>3>>>0]),c+=f?8:4}return Wa};function gb(l,c,g){return l>>>=0,c=uc(c>>>0,g>>>0),Ja[l](...c)}function yb(l,c,g){return l>>>=0,c=uc(c>>>0,g>>>0),Ja[l](...c)}var _b=()=>{};function wb(l,c){return I(Ze(l>>>0,c>>>0))}var bb=()=>{throw ct+=1,"unwind"};function $b(){return 4294901760}var vb=()=>navigator.hardwareConcurrency,si={},_s=l=>{var c;return(c=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(l))?+c[1]:(c=/:(\d+):\d+(?:\)|$)/.exec(l))?2147483648|+c[1]:0},lc=l=>{for(var c of l)(l=_s(c))&&(si[l]=c)};function xb(){var l=Error().stack.toString().split(`
`);return l[0]=="Error"&&l.shift(),lc(l),si.sd=_s(l[3]),si.Ud=l,si.sd}function ws(l){if(!(l=si[l>>>0]))return 0;var c;if(c=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(l))l=c[1];else if(c=/^\s+at (.*) \(.*\)$/.exec(l))l=c[1];else{if(!(c=/^(.+?)@/.exec(l)))return 0;l=c[1]}dr(ws.td??0),c=ps(l)+1;var g=Sn(c);return g&&Br(l,g,c),ws.td=g,ws.td}function Sb(l){l>>>=0;var c=(v(),q).length;if(l<=c||4294901760<l)return!1;for(var g=1;4>=g;g*=2){var f=c*(1+.2/g);f=Math.min(f,l+100663296);e:{f=(Math.min(4294901760,65536*Math.ceil(Math.max(l,f)/65536))-Nr.buffer.byteLength+65535)/65536|0;try{Nr.grow(f),K();var $=1;break e}catch{}$=void 0}if($)return!0}return!1}function kb(l,c,g){if(l>>>=0,c>>>=0,si.sd==l)var f=si.Ud;else(f=Error().stack.toString().split(`
`))[0]=="Error"&&f.shift(),lc(f);for(var $=3;f[$]&&_s(f[$])!=l;)++$;for(l=0;l<g&&f[l+$];++l)(v(),R)[c+4*l>>>2>>>0]=_s(f[l+$]);return l}var Ha,ja={},dc=()=>{var f;if(!Ha){var l,c={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(((f=globalThis.navigator)==null?void 0:f.language)??"C").replace("-","_")+".UTF-8",_:"./this.program"};for(l in ja)ja[l]===void 0?delete c[l]:c[l]=ja[l];var g=[];for(l in c)g.push(`${l}=${c[l]}`);Ha=g}return Ha};function cc(l,c){if(n)return xe(19,1,l,c);l>>>=0,c>>>=0;var g,f=0,$=0;for(g of dc()){var E=c+f;(v(),j)[l+$>>>2>>>0]=E,f+=Br(g,E,1/0)+1,$+=4}return 0}function pc(l,c){if(n)return xe(20,1,l,c);l>>>=0,c>>>=0;var g=dc();for(var f of((v(),j)[l>>>2>>>0]=g.length,l=0,g))l+=ps(f)+1;return(v(),j)[c>>>2>>>0]=l,0}function hc(l){return n?xe(21,1,l):52}function fc(l,c,g,f,$){return n?xe(22,1,l,c,g,f,$):52}function mc(l,c,g,f){return n?xe(23,1,l,c,g,f):52}function gc(l,c,g,f){return n?xe(24,1,l,c,g,f):70}var Eb=[null,[],[]];function yc(l,c,g,f){if(n)return xe(25,1,l,c,g,f);c>>>=0,g>>>=0,f>>>=0;for(var $=0,E=0;E<g;E++){var C=(v(),j)[c>>>2>>>0],N=(v(),j)[c+4>>>2>>>0];c+=8;for(var F=0;F<N;F++){var G=l,pe=(v(),q)[C+F>>>0],ye=Eb[G];pe===0||pe===10?((G===1?T:I)(Md(ye)),ye.length=0):ye.push(pe)}$+=N}return(v(),j)[f>>>2>>>0]=$,0}function Tb(l){return l>>>0}n||(function(){for(var l=t.numThreads-1;l--;)Td();dt.push(async()=>{var c=(async function(){if(!n)return Promise.all(or.map(Ed))})();ei++,await c,--ei==0&&ti&&(c=ti,ti=null,c())})})(),n||(Nr=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),K()),t.wasmBinary&&(m=t.wasmBinary),t.stackSave=()=>fe(),t.stackRestore=l=>he(l),t.stackAlloc=l=>Ya(l),t.setValue=function(l,c,g="i8"){switch(g.endsWith("*")&&(g="*"),g){case"i1":case"i8":(v(),P)[l>>>0]=c;break;case"i16":(v(),V)[l>>>1>>>0]=c;break;case"i32":(v(),R)[l>>>2>>>0]=c;break;case"i64":(v(),ue)[l>>>3>>>0]=BigInt(c);break;case"float":(v(),J)[l>>>2>>>0]=c;break;case"double":(v(),ne)[l>>>3>>>0]=c;break;case"*":(v(),j)[l>>>2>>>0]=c;break;default:U(`invalid type for setValue: ${g}`)}},t.getValue=function(l,c="i8"){switch(c.endsWith("*")&&(c="*"),c){case"i1":case"i8":return(v(),P)[l>>>0];case"i16":return(v(),V)[l>>>1>>>0];case"i32":return(v(),R)[l>>>2>>>0];case"i64":return(v(),ue)[l>>>3>>>0];case"float":return(v(),J)[l>>>2>>>0];case"double":return(v(),ne)[l>>>3>>>0];case"*":return(v(),j)[l>>>2>>>0];default:U(`invalid type for getValue: ${c}`)}},t.UTF8ToString=Ze,t.stringToUTF8=Br,t.lengthBytesUTF8=ps;var _c,wc,bs,dr,Sn,Ka,bc,$c,vc,Za,xc,Sc,me,kn,kc,he,Ya,fe,Ec,Xa,Tc,Ic,Ac,Qa,Cc,Oc,zc,Rc,Mc,Nc,Bc,Dc,Lc,Pc,Uc,Fc,Vc,Gc,qc,Wc,Hc,jc,Kc,Zc,Yc,Xc,Qc,Jc,ep,tp,rp,ip,np,sp,ap,op,up,lp,dp,cp,pp,hp,fp,mp,gp,Sr,Ib=[He,Be,Cd,Nd,Bd,Dd,Ld,Pd,Ud,Fd,Vd,Gd,qd,Wd,Hd,jd,sc,ac,oc,cc,pc,hc,fc,mc,gc,yc],Ja={1124124:(l,c,g,f,$)=>{if(t===void 0||!t.jd)return 1;if((l=Ze(Number(l>>>0))).startsWith("./")&&(l=l.substring(2)),!(l=t.jd.get(l)))return 2;if(c=Number(c>>>0),g=Number(g>>>0),f=Number(f>>>0),c+g>l.byteLength)return 3;try{let E=l.subarray(c,c+g);switch($){case 0:(v(),q).set(E,f>>>0);break;case 1:t.ae?t.ae(f,E):t.Td(f,E);break;default:return 4}return 0}catch{return 4}},1124948:()=>typeof navigator<"u"&&navigator.de?1:0,1125020:(l,c,g)=>{t.Dd(l,(v(),q).subarray(c>>>0,c+g>>>0))},1125084:()=>t.ce(),1125126:l=>{t.Cd(l)},1125163:()=>{t.Md()},1125194:()=>{t.Nd()},1125223:()=>{t.Rd()},1125248:l=>t.Ld(l),1125281:l=>t.Pd(l),1125313:(l,c,g)=>{t.rd(Number(l),Number(c),Number(g),!0)},1125376:(l,c,g)=>{t.rd(Number(l),Number(c),Number(g))},1125433:()=>typeof wasmOffsetConverter<"u",1125490:l=>{t.ic("Abs",l,void 0)},1125541:l=>{t.ic("Neg",l,void 0)},1125592:l=>{t.ic("Floor",l,void 0)},1125645:l=>{t.ic("Ceil",l,void 0)},1125697:l=>{t.ic("Reciprocal",l,void 0)},1125755:l=>{t.ic("Sqrt",l,void 0)},1125807:l=>{t.ic("Exp",l,void 0)},1125858:l=>{t.ic("Erf",l,void 0)},1125909:l=>{t.ic("Sigmoid",l,void 0)},1125964:(l,c,g)=>{t.ic("HardSigmoid",l,{alpha:c,beta:g})},1126043:l=>{t.ic("HardSwish",l,void 0)},1126100:l=>{t.ic("Log",l,void 0)},1126151:l=>{t.ic("Sin",l,void 0)},1126202:l=>{t.ic("Cos",l,void 0)},1126253:l=>{t.ic("Tan",l,void 0)},1126304:l=>{t.ic("Asin",l,void 0)},1126356:l=>{t.ic("Acos",l,void 0)},1126408:l=>{t.ic("Atan",l,void 0)},1126460:l=>{t.ic("Sinh",l,void 0)},1126512:l=>{t.ic("Cosh",l,void 0)},1126564:l=>{t.ic("Asinh",l,void 0)},1126617:l=>{t.ic("Acosh",l,void 0)},1126670:l=>{t.ic("Atanh",l,void 0)},1126723:l=>{t.ic("Tanh",l,void 0)},1126775:l=>{t.ic("Not",l,void 0)},1126826:(l,c,g)=>{t.ic("Clip",l,{min:c,max:g})},1126895:l=>{t.ic("Clip",l,void 0)},1126947:(l,c)=>{t.ic("Elu",l,{alpha:c})},1127005:l=>{t.ic("Gelu",l,void 0)},1127057:l=>{t.ic("Relu",l,void 0)},1127109:(l,c)=>{t.ic("LeakyRelu",l,{alpha:c})},1127173:(l,c)=>{t.ic("ThresholdedRelu",l,{alpha:c})},1127243:(l,c)=>{t.ic("Cast",l,{to:c})},1127301:l=>{t.ic("Add",l,void 0)},1127352:l=>{t.ic("Sub",l,void 0)},1127403:l=>{t.ic("Mul",l,void 0)},1127454:l=>{t.ic("Div",l,void 0)},1127505:l=>{t.ic("Pow",l,void 0)},1127556:l=>{t.ic("Equal",l,void 0)},1127609:l=>{t.ic("Greater",l,void 0)},1127664:l=>{t.ic("GreaterOrEqual",l,void 0)},1127726:l=>{t.ic("Less",l,void 0)},1127778:l=>{t.ic("LessOrEqual",l,void 0)},1127837:(l,c,g,f,$)=>{t.ic("ReduceMean",l,{keepDims:!!c,noopWithEmptyAxes:!!g,axes:f?Array.from((v(),R).subarray(Number(f)>>>0,Number($)>>>0)):[]})},1128012:(l,c,g,f,$)=>{t.ic("ReduceMax",l,{keepDims:!!c,noopWithEmptyAxes:!!g,axes:f?Array.from((v(),R).subarray(Number(f)>>>0,Number($)>>>0)):[]})},1128186:(l,c,g,f,$)=>{t.ic("ReduceMin",l,{keepDims:!!c,noopWithEmptyAxes:!!g,axes:f?Array.from((v(),R).subarray(Number(f)>>>0,Number($)>>>0)):[]})},1128360:(l,c,g,f,$)=>{t.ic("ReduceProd",l,{keepDims:!!c,noopWithEmptyAxes:!!g,axes:f?Array.from((v(),R).subarray(Number(f)>>>0,Number($)>>>0)):[]})},1128535:(l,c,g,f,$)=>{t.ic("ReduceSum",l,{keepDims:!!c,noopWithEmptyAxes:!!g,axes:f?Array.from((v(),R).subarray(Number(f)>>>0,Number($)>>>0)):[]})},1128709:(l,c,g,f,$)=>{t.ic("ReduceL1",l,{keepDims:!!c,noopWithEmptyAxes:!!g,axes:f?Array.from((v(),R).subarray(Number(f)>>>0,Number($)>>>0)):[]})},1128882:(l,c,g,f,$)=>{t.ic("ReduceL2",l,{keepDims:!!c,noopWithEmptyAxes:!!g,axes:f?Array.from((v(),R).subarray(Number(f)>>>0,Number($)>>>0)):[]})},1129055:(l,c,g,f,$)=>{t.ic("ReduceLogSum",l,{keepDims:!!c,noopWithEmptyAxes:!!g,axes:f?Array.from((v(),R).subarray(Number(f)>>>0,Number($)>>>0)):[]})},1129232:(l,c,g,f,$)=>{t.ic("ReduceSumSquare",l,{keepDims:!!c,noopWithEmptyAxes:!!g,axes:f?Array.from((v(),R).subarray(Number(f)>>>0,Number($)>>>0)):[]})},1129412:(l,c,g,f,$)=>{t.ic("ReduceLogSumExp",l,{keepDims:!!c,noopWithEmptyAxes:!!g,axes:f?Array.from((v(),R).subarray(Number(f)>>>0,Number($)>>>0)):[]})},1129592:l=>{t.ic("Where",l,void 0)},1129645:(l,c,g)=>{t.ic("Transpose",l,{perm:c?Array.from((v(),R).subarray(Number(c)>>>0,Number(g)>>>0)):[]})},1129769:(l,c,g,f)=>{t.ic("DepthToSpace",l,{blocksize:c,mode:Ze(g),format:f?"NHWC":"NCHW"})},1129902:(l,c,g,f)=>{t.ic("DepthToSpace",l,{blocksize:c,mode:Ze(g),format:f?"NHWC":"NCHW"})},1130035:(l,c,g,f)=>{t.ic("DFT",l,{axis:c,inverse:g,onesided:f})},1130127:(l,c,g,f,$,E,C,N,F,G,pe,ye,Ce,Me,Lr)=>{t.ic("ConvTranspose",l,{format:F?"NHWC":"NCHW",autoPad:c,dilations:[g],group:f,kernelShape:[$],pads:[E,C],strides:[N],wIsConst:()=>!!(v(),P)[G>>>0],outputPadding:pe?Array.from((v(),R).subarray(Number(pe)>>>0,Number(ye)>>>0)):[],outputShape:Ce?Array.from((v(),R).subarray(Number(Ce)>>>0,Number(Me)>>>0)):[],activation:Ze(Lr)})},1130560:(l,c,g,f,$,E,C,N,F,G,pe,ye,Ce,Me)=>{t.ic("ConvTranspose",l,{format:N?"NHWC":"NCHW",autoPad:c,dilations:Array.from((v(),R).subarray(Number(g)>>>0,(Number(g)>>>0)+2>>>0)),group:f,kernelShape:Array.from((v(),R).subarray(Number($)>>>0,(Number($)>>>0)+2>>>0)),pads:Array.from((v(),R).subarray(Number(E)>>>0,(Number(E)>>>0)+4>>>0)),strides:Array.from((v(),R).subarray(Number(C)>>>0,(Number(C)>>>0)+2>>>0)),wIsConst:()=>!!(v(),P)[F>>>0],outputPadding:G?Array.from((v(),R).subarray(Number(G)>>>0,Number(pe)>>>0)):[],outputShape:ye?Array.from((v(),R).subarray(Number(ye)>>>0,Number(Ce)>>>0)):[],activation:Ze(Me)})},1131221:(l,c,g,f,$,E,C,N,F,G,pe,ye,Ce,Me,Lr)=>{t.ic("ConvTranspose",l,{format:F?"NHWC":"NCHW",autoPad:c,dilations:[g],group:f,kernelShape:[$],pads:[E,C],strides:[N],wIsConst:()=>!!(v(),P)[G>>>0],outputPadding:pe?Array.from((v(),R).subarray(Number(pe)>>>0,Number(ye)>>>0)):[],outputShape:Ce?Array.from((v(),R).subarray(Number(Ce)>>>0,Number(Me)>>>0)):[],activation:Ze(Lr)})},1131654:(l,c,g,f,$,E,C,N,F,G,pe,ye,Ce,Me)=>{t.ic("ConvTranspose",l,{format:N?"NHWC":"NCHW",autoPad:c,dilations:Array.from((v(),R).subarray(Number(g)>>>0,(Number(g)>>>0)+2>>>0)),group:f,kernelShape:Array.from((v(),R).subarray(Number($)>>>0,(Number($)>>>0)+2>>>0)),pads:Array.from((v(),R).subarray(Number(E)>>>0,(Number(E)>>>0)+4>>>0)),strides:Array.from((v(),R).subarray(Number(C)>>>0,(Number(C)>>>0)+2>>>0)),wIsConst:()=>!!(v(),P)[F>>>0],outputPadding:G?Array.from((v(),R).subarray(Number(G)>>>0,Number(pe)>>>0)):[],outputShape:ye?Array.from((v(),R).subarray(Number(ye)>>>0,Number(Ce)>>>0)):[],activation:Ze(Me)})},1132315:(l,c)=>{t.ic("GlobalAveragePool",l,{format:c?"NHWC":"NCHW"})},1132406:(l,c,g,f,$,E,C,N,F,G,pe,ye,Ce,Me)=>{t.ic("AveragePool",l,{format:Me?"NHWC":"NCHW",auto_pad:c,ceil_mode:g,count_include_pad:f,storage_order:$,dilations:E?Array.from((v(),R).subarray(Number(E)>>>0,Number(C)>>>0)):[],kernel_shape:N?Array.from((v(),R).subarray(Number(N)>>>0,Number(F)>>>0)):[],pads:G?Array.from((v(),R).subarray(Number(G)>>>0,Number(pe)>>>0)):[],strides:ye?Array.from((v(),R).subarray(Number(ye)>>>0,Number(Ce)>>>0)):[]})},1132885:(l,c)=>{t.ic("GlobalAveragePool",l,{format:c?"NHWC":"NCHW"})},1132976:(l,c,g,f,$,E,C,N,F,G,pe,ye,Ce,Me)=>{t.ic("AveragePool",l,{format:Me?"NHWC":"NCHW",auto_pad:c,ceil_mode:g,count_include_pad:f,storage_order:$,dilations:E?Array.from((v(),R).subarray(Number(E)>>>0,Number(C)>>>0)):[],kernel_shape:N?Array.from((v(),R).subarray(Number(N)>>>0,Number(F)>>>0)):[],pads:G?Array.from((v(),R).subarray(Number(G)>>>0,Number(pe)>>>0)):[],strides:ye?Array.from((v(),R).subarray(Number(ye)>>>0,Number(Ce)>>>0)):[]})},1133455:(l,c)=>{t.ic("GlobalMaxPool",l,{format:c?"NHWC":"NCHW"})},1133542:(l,c,g,f,$,E,C,N,F,G,pe,ye,Ce,Me)=>{t.ic("MaxPool",l,{format:Me?"NHWC":"NCHW",auto_pad:c,ceil_mode:g,count_include_pad:f,storage_order:$,dilations:E?Array.from((v(),R).subarray(Number(E)>>>0,Number(C)>>>0)):[],kernel_shape:N?Array.from((v(),R).subarray(Number(N)>>>0,Number(F)>>>0)):[],pads:G?Array.from((v(),R).subarray(Number(G)>>>0,Number(pe)>>>0)):[],strides:ye?Array.from((v(),R).subarray(Number(ye)>>>0,Number(Ce)>>>0)):[]})},1134017:(l,c)=>{t.ic("GlobalMaxPool",l,{format:c?"NHWC":"NCHW"})},1134104:(l,c,g,f,$,E,C,N,F,G,pe,ye,Ce,Me)=>{t.ic("MaxPool",l,{format:Me?"NHWC":"NCHW",auto_pad:c,ceil_mode:g,count_include_pad:f,storage_order:$,dilations:E?Array.from((v(),R).subarray(Number(E)>>>0,Number(C)>>>0)):[],kernel_shape:N?Array.from((v(),R).subarray(Number(N)>>>0,Number(F)>>>0)):[],pads:G?Array.from((v(),R).subarray(Number(G)>>>0,Number(pe)>>>0)):[],strides:ye?Array.from((v(),R).subarray(Number(ye)>>>0,Number(Ce)>>>0)):[]})},1134579:(l,c,g,f,$)=>{t.ic("Gemm",l,{alpha:c,beta:g,transA:f,transB:$})},1134683:l=>{t.ic("MatMul",l,void 0)},1134737:(l,c,g,f)=>{t.ic("ArgMax",l,{keepDims:!!c,selectLastIndex:!!g,axis:f})},1134845:(l,c,g,f)=>{t.ic("ArgMin",l,{keepDims:!!c,selectLastIndex:!!g,axis:f})},1134953:(l,c)=>{t.ic("Softmax",l,{axis:c})},1135016:(l,c)=>{t.ic("Concat",l,{axis:c})},1135076:(l,c,g,f,$)=>{t.ic("Split",l,{axis:c,numOutputs:g,splitSizes:f?Array.from((v(),R).subarray(Number(f)>>>0,Number($)>>>0)):[]})},1135232:l=>{t.ic("Expand",l,void 0)},1135286:(l,c)=>{t.ic("Gather",l,{axis:Number(c)})},1135357:(l,c)=>{t.ic("GatherElements",l,{axis:Number(c)})},1135436:(l,c)=>{t.ic("GatherND",l,{batch_dims:Number(c)})},1135515:(l,c,g,f,$,E,C,N,F,G,pe)=>{t.ic("Resize",l,{antialias:c,axes:g?Array.from((v(),R).subarray(Number(g)>>>0,Number(f)>>>0)):[],coordinateTransformMode:Ze($),cubicCoeffA:E,excludeOutside:C,extrapolationValue:N,keepAspectRatioPolicy:Ze(F),mode:Ze(G),nearestMode:Ze(pe)})},1135877:(l,c,g,f,$,E,C)=>{t.ic("Slice",l,{starts:c?Array.from((v(),R).subarray(Number(c)>>>0,Number(g)>>>0)):[],ends:f?Array.from((v(),R).subarray(Number(f)>>>0,Number($)>>>0)):[],axes:E?Array.from((v(),R).subarray(Number(E)>>>0,Number(C)>>>0)):[]})},1136141:l=>{t.ic("Tile",l,void 0)},1136193:(l,c,g)=>{t.ic("InstanceNormalization",l,{epsilon:c,format:g?"NHWC":"NCHW"})},1136307:(l,c,g)=>{t.ic("InstanceNormalization",l,{epsilon:c,format:g?"NHWC":"NCHW"})},1136421:l=>{t.ic("Range",l,void 0)},1136474:(l,c)=>{t.ic("Einsum",l,{equation:Ze(c)})},1136555:(l,c,g,f,$)=>{t.ic("Pad",l,{mode:c,value:g,pads:f?Array.from((v(),R).subarray(Number(f)>>>0,Number($)>>>0)):[]})},1136698:(l,c,g,f,$,E)=>{t.ic("BatchNormalization",l,{epsilon:c,momentum:g,spatial:!!$,trainingMode:!!f,format:E?"NHWC":"NCHW"})},1136867:(l,c,g,f,$,E)=>{t.ic("BatchNormalization",l,{epsilon:c,momentum:g,spatial:!!$,trainingMode:!!f,format:E?"NHWC":"NCHW"})},1137036:(l,c,g)=>{t.ic("CumSum",l,{exclusive:Number(c),reverse:Number(g)})},1137133:(l,c,g)=>{t.ic("DequantizeLinear",l,{axis:c,blockSize:g})},1137223:(l,c,g,f,$)=>{t.ic("GridSample",l,{align_corners:c,mode:Ze(g),padding_mode:Ze(f),format:$?"NHWC":"NCHW"})},1137393:(l,c,g,f,$)=>{t.ic("GridSample",l,{align_corners:c,mode:Ze(g),padding_mode:Ze(f),format:$?"NHWC":"NCHW"})},1137563:(l,c)=>{t.ic("ScatterND",l,{reduction:Ze(c)})},1137648:(l,c,g,f,$,E,C,N,F)=>{t.ic("Attention",l,{numHeads:c,isUnidirectional:g,maskFilterValue:f,scale:$,doRotary:E,qkvHiddenSizes:C?Array.from((v(),R).subarray(Number(N)>>>0,Number(N)+C>>>0)):[],pastPresentShareBuffer:!!F})},1137920:l=>{t.ic("BiasAdd",l,void 0)},1137975:l=>{t.ic("BiasSplitGelu",l,void 0)},1138036:l=>{t.ic("FastGelu",l,void 0)},1138092:(l,c,g,f,$,E,C,N,F,G,pe,ye,Ce,Me,Lr,eo)=>{t.ic("Conv",l,{format:ye?"NHWC":"NCHW",auto_pad:c,dilations:g?Array.from((v(),R).subarray(Number(g)>>>0,Number(f)>>>0)):[],group:$,kernel_shape:E?Array.from((v(),R).subarray(Number(E)>>>0,Number(C)>>>0)):[],pads:N?Array.from((v(),R).subarray(Number(N)>>>0,Number(F)>>>0)):[],strides:G?Array.from((v(),R).subarray(Number(G)>>>0,Number(pe)>>>0)):[],w_is_const:()=>!!(v(),P)[Number(Ce)>>>0],activation:Ze(Me),activation_params:Lr?Array.from((v(),J).subarray(Number(Lr)>>>0,Number(eo)>>>0)):[]})},1138676:l=>{t.ic("Gelu",l,void 0)},1138728:(l,c,g,f,$,E,C,N,F)=>{t.ic("GroupQueryAttention",l,{numHeads:c,kvNumHeads:g,scale:f,softcap:$,doRotary:E,rotaryInterleaved:C,smoothSoftmax:N,localWindowSize:F})},1138945:(l,c,g,f)=>{t.ic("LayerNormalization",l,{axis:c,epsilon:g,simplified:!!f})},1139056:(l,c,g,f)=>{t.ic("LayerNormalization",l,{axis:c,epsilon:g,simplified:!!f})},1139167:(l,c,g,f,$,E)=>{t.ic("MatMulNBits",l,{k:c,n:g,accuracyLevel:f,bits:$,blockSize:E})},1139294:(l,c,g,f,$,E)=>{t.ic("MultiHeadAttention",l,{numHeads:c,isUnidirectional:g,maskFilterValue:f,scale:$,doRotary:E})},1139453:(l,c)=>{t.ic("QuickGelu",l,{alpha:c})},1139517:(l,c,g,f,$)=>{t.ic("RotaryEmbedding",l,{interleaved:!!c,numHeads:g,rotaryEmbeddingDim:f,scale:$})},1139656:(l,c,g)=>{t.ic("SkipLayerNormalization",l,{epsilon:c,simplified:!!g})},1139758:(l,c,g)=>{t.ic("SkipLayerNormalization",l,{epsilon:c,simplified:!!g})},1139860:(l,c,g,f)=>{t.ic("GatherBlockQuantized",l,{gatherAxis:c,quantizeAxis:g,blockSize:f})},1139981:l=>{t.Qd(l)},1140015:(l,c)=>t.Sd(Number(l),Number(c),t.hd.Vd,t.hd.errors)};function Ab(l,c,g){return ec(async()=>{await t.Od(Number(l),Number(c),Number(g))})}function Cb(){return typeof wasmOffsetConverter<"u"}function Ob(l,c,g,f){var $=fe();try{return Lc(l,c,g,f)}catch(E){if(he($),E!==E+0)throw E;me(1,0)}}function zb(l,c,g){var f=fe();try{return Bc(l,c,g)}catch($){if(he(f),$!==$+0)throw $;me(1,0)}}function Rb(l){var c=fe();try{Mc(l)}catch(g){if(he(c),g!==g+0)throw g;me(1,0)}}function Mb(l,c){var g=fe();try{return Qa(l,c)}catch(f){if(he(g),f!==f+0)throw f;me(1,0)}}function Nb(l,c,g){var f=fe();try{Ac(l,c,g)}catch($){if(he(f),$!==$+0)throw $;me(1,0)}}function Bb(l,c,g,f){var $=fe();try{return Gc(l,c,g,f)}catch(E){if(he($),E!==E+0)throw E;me(1,0)}}function Db(l,c){var g=fe();try{Pc(l,c)}catch(f){if(he(g),f!==f+0)throw f;me(1,0)}}function Lb(l,c,g,f,$,E,C){var N=fe();try{return Dc(l,c,g,f,$,E,C)}catch(F){if(he(N),F!==F+0)throw F;me(1,0)}}function Pb(l,c,g,f,$,E){var C=fe();try{Cc(l,c,g,f,$,E)}catch(N){if(he(C),N!==N+0)throw N;me(1,0)}}function Ub(l,c,g,f){var $=fe();try{zc(l,c,g,f)}catch(E){if(he($),E!==E+0)throw E;me(1,0)}}function Fb(l,c,g,f,$){var E=fe();try{Nc(l,c,g,f,$)}catch(C){if(he(E),C!==C+0)throw C;me(1,0)}}function Vb(l,c,g,f,$,E,C){var N=fe();try{Fc(l,c,g,f,$,E,C)}catch(F){if(he(N),F!==F+0)throw F;me(1,0)}}function Gb(l,c,g,f,$,E,C){var N=fe();try{Vc(l,c,g,f,$,E,C)}catch(F){if(he(N),F!==F+0)throw F;me(1,0)}}function qb(l,c,g,f,$,E,C,N){var F=fe();try{jc(l,c,g,f,$,E,C,N)}catch(G){if(he(F),G!==G+0)throw G;me(1,0)}}function Wb(l,c,g,f,$){var E=fe();try{return Uc(l,c,g,f,$)}catch(C){if(he(E),C!==C+0)throw C;me(1,0)}}function Hb(l,c,g){var f=fe();try{return Rc(l,c,g)}catch($){if(he(f),$!==$+0)throw $;me(1,0)}}function jb(l,c,g,f,$,E,C,N){var F=fe();try{Kc(l,c,g,f,$,E,C,N)}catch(G){if(he(F),G!==G+0)throw G;me(1,0)}}function Kb(l,c,g,f,$,E,C,N,F,G,pe,ye){var Ce=fe();try{qc(l,c,g,f,$,E,C,N,F,G,pe,ye)}catch(Me){if(he(Ce),Me!==Me+0)throw Me;me(1,0)}}function Zb(l,c,g){var f=fe();try{return Zc(l,c,g)}catch($){if(he(f),$!==$+0)throw $;return me(1,0),0n}}function Yb(l,c,g,f,$,E,C,N,F){var G=fe();try{Oc(l,c,g,f,$,E,C,N,F)}catch(pe){if(he(G),pe!==pe+0)throw pe;me(1,0)}}function Xb(l){var c=fe();try{return Yc(l)}catch(g){if(he(c),g!==g+0)throw g;me(1,0)}}function Qb(l,c){var g=fe();try{return cp(l,c)}catch(f){if(he(g),f!==f+0)throw f;return me(1,0),0n}}function Jb(l,c,g,f){var $=fe();try{return Xc(l,c,g,f)}catch(E){if(he($),E!==E+0)throw E;me(1,0)}}function e$(l,c,g,f,$,E,C){var N=fe();try{pp(l,c,g,f,$,E,C)}catch(F){if(he(N),F!==F+0)throw F;me(1,0)}}function t$(l){var c=fe();try{return Qc(l)}catch(g){if(he(c),g!==g+0)throw g;return me(1,0),0n}}function r$(l,c,g,f,$){var E=fe();try{return np(l,c,g,f,$)}catch(C){if(he(E),C!==C+0)throw C;me(1,0)}}function i$(l,c,g,f,$,E){var C=fe();try{return sp(l,c,g,f,$,E)}catch(N){if(he(C),N!==N+0)throw N;me(1,0)}}function n$(l,c,g,f,$,E){var C=fe();try{return Wc(l,c,g,f,$,E)}catch(N){if(he(C),N!==N+0)throw N;me(1,0)}}function s$(l,c,g,f,$,E){var C=fe();try{return ap(l,c,g,f,$,E)}catch(N){if(he(C),N!==N+0)throw N;me(1,0)}}function a$(l,c,g,f,$,E,C,N){var F=fe();try{return Hc(l,c,g,f,$,E,C,N)}catch(G){if(he(F),G!==G+0)throw G;me(1,0)}}function o$(l,c,g,f,$){var E=fe();try{return op(l,c,g,f,$)}catch(C){if(he(E),C!==C+0)throw C;return me(1,0),0n}}function u$(l,c,g,f){var $=fe();try{return up(l,c,g,f)}catch(E){if(he($),E!==E+0)throw E;me(1,0)}}function l$(l,c,g,f){var $=fe();try{return lp(l,c,g,f)}catch(E){if(he($),E!==E+0)throw E;me(1,0)}}function d$(l,c,g,f,$,E,C,N,F,G,pe,ye){var Ce=fe();try{return dp(l,c,g,f,$,E,C,N,F,G,pe,ye)}catch(Me){if(he(Ce),Me!==Me+0)throw Me;me(1,0)}}function c$(l,c,g,f,$,E,C,N,F,G,pe){var ye=fe();try{rp(l,c,g,f,$,E,C,N,F,G,pe)}catch(Ce){if(he(ye),Ce!==Ce+0)throw Ce;me(1,0)}}function p$(l,c,g,f,$,E,C,N,F,G,pe,ye,Ce,Me,Lr,eo){var g$=fe();try{ip(l,c,g,f,$,E,C,N,F,G,pe,ye,Ce,Me,Lr,eo)}catch(to){if(he(g$),to!==to+0)throw to;me(1,0)}}function h$(l,c,g){var f=fe();try{return Jc(l,c,g)}catch($){if(he(f),$!==$+0)throw $;me(1,0)}}function f$(l,c,g){var f=fe();try{return ep(l,c,g)}catch($){if(he(f),$!==$+0)throw $;me(1,0)}}function m$(l,c,g,f){var $=fe();try{tp(l,c,g,f)}catch(E){if(he($),E!==E+0)throw E;me(1,0)}}function $s(){if(0<ei)ti=$s;else if(n)x==null||x(t),Q();else{for(var l=dt;0<l.length;)l.shift()(t);0<ei?ti=$s:(t.calledRun=!0,A||(Q(),x==null||x(t)))}}return n||(Sr=await Re(),$s()),t.PTR_SIZE=4,M?t:new Promise((l,c)=>{x=l,S=c})}var P0,kh,K4=L(()=>{"use strict";var e,t;P0=Sh,kh=(t=(e=globalThis.self)==null?void 0:e.name)==null?void 0:t.startsWith("em-pthread"),kh&&Sh()}),wo,Ru,Eh,Tt,U0,Cs,Th,Ih,bo,Ah,$o,F0,vo,V0,Yl=L(()=>{"use strict";Zl(),wo=typeof location>"u"?void 0:location.origin,Ru=import.meta.url>"file:"&&import.meta.url<"file;",Eh=()=>{if(Ru){let e=URL;return new URL(new e("ort.bundle.min.mjs",import.meta.url).href,wo).href}return import.meta.url},Tt=Eh(),U0=()=>{if(Tt&&!Tt.startsWith("blob:"))return Tt.substring(0,Tt.lastIndexOf("/")+1)},Cs=(e,t)=>{try{let r=t??Tt;return(r?new URL(e,r):new URL(e)).origin===wo}catch{return!1}},Th=(e,t)=>{let r=t??Tt;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},Ih=(e,t)=>`${t??"./"}${e}`,bo=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},Ah=async e=>(await import(e)).default,$o=(j4(),Jn(B0)).default,F0=async()=>{if(!Tt)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(Cs(Tt))return[void 0,$o()];let e=await bo(Tt);return[e,$o(e)]},vo=(K4(),Jn(L0)).default,V0=async(e,t,r,i)=>{let n=vo&&!(e||t);if(n)if(Tt)n=Cs(Tt)||i&&!r;else if(i&&!r)n=!0;else throw new Error("cannot determine the script source URL.");if(n)return[void 0,vo];{let s="ort-wasm-simd-threaded.jsep.mjs",a=e??Th(s,t),o=r&&a&&!Cs(a,t),u=o?await bo(a):a??Ih(s,t);return[o?u:void 0,await Ah(u)]}}}),xo,Os,Tn,So,Ch,Oh,zh,Xl,Te,Ni=L(()=>{"use strict";Yl(),Os=!1,Tn=!1,So=!1,Ch=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},Oh=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},zh=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},Xl=async e=>{if(Os)return Promise.resolve();if(Tn)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(So)throw new Error("previous call to 'initializeWebAssembly()' failed.");Tn=!0;let t=e.initTimeout,r=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!zh())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!Oh())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let i=Ch();r>1&&!i&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let n=e.wasmPaths,s=typeof n=="string"?n:void 0,a=n==null?void 0:n.mjs,o=(a==null?void 0:a.href)??a,u=n==null?void 0:n.wasm,d=(u==null?void 0:u.href)??u,p=e.wasmBinary,[h,m]=await V0(o,s,r>1,!!p||!!d),_=!1,y=[];if(t>0&&y.push(new Promise(x=>{setTimeout(()=>{_=!0,x()},t)})),y.push(new Promise((x,S)=>{let b={numThreads:r};if(p)b.wasmBinary=p,b.locateFile=w=>w;else if(d||s)b.locateFile=w=>d??s+w;else if(o&&o.indexOf("blob:")!==0)b.locateFile=w=>new URL(w,o).href;else if(h){let w=U0();w&&(b.locateFile=k=>w+k)}m(b).then(w=>{Tn=!1,Os=!0,xo=w,x(),h&&URL.revokeObjectURL(h)},w=>{Tn=!1,So=!0,S(w)})})),await Promise.race(y),_)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},Te=()=>{if(Os&&xo)return xo;throw new Error("WebAssembly is not initialized yet.")}}),tr,ta,we,Ql=L(()=>{"use strict";Ni(),tr=(e,t)=>{let r=Te(),i=r.lengthBytesUTF8(e)+1,n=r._malloc(i);return r.stringToUTF8(e,n,i),t.push(n),n},ta=(e,t,r,i)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([n,s])=>{let a=t?t+n:n;if(typeof s=="object")ta(s,a+".",r,i);else if(typeof s=="string"||typeof s=="number")i(a,s.toString());else if(typeof s=="boolean")i(a,s?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof s}`)})},we=e=>{let t=Te(),r=t.stackSave();try{let i=t.PTR_SIZE,n=t.stackAlloc(2*i);t._OrtGetLastError(n,n+i);let s=Number(t.getValue(n,i===4?"i32":"i64")),a=t.getValue(n+i,"*"),o=a?t.UTF8ToString(a):"";throw new Error(`${e} ERROR_CODE: ${s}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(r)}}}),G0,Z4=L(()=>{"use strict";Ni(),Ql(),G0=(e,t)=>{let r=Te(),i=0,n=[],s=e||{};try{if((e==null?void 0:e.logSeverityLevel)===void 0)s.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if((e==null?void 0:e.logVerbosityLevel)===void 0)s.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);(e==null?void 0:e.terminate)===void 0&&(s.terminate=!1);let a=0;(e==null?void 0:e.tag)!==void 0&&(a=tr(e.tag,n)),i=r._OrtCreateRunOptions(s.logSeverityLevel,s.logVerbosityLevel,!!s.terminate,a),i===0&&we("Can't create run options."),(e==null?void 0:e.extra)!==void 0&&ta(e.extra,"",new WeakSet,(o,u)=>{let d=tr(o,n),p=tr(u,n);r._OrtAddRunConfigEntry(i,d,p)!==0&&we(`Can't set a run config entry: ${o} - ${u}.`)});for(let o of t)r._OrtRunOptionsAddActiveLoraAdapter(i,o)!==0&&we("Can't add an active LoRA adapter.");return[i,n]}catch(a){throw i!==0&&r._OrtReleaseRunOptions(i),n.forEach(o=>r._free(o)),a}}}),Rh,Mh,Nh,oi,Bh,q0,Y4=L(()=>{"use strict";Ni(),Ql(),Rh=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},Mh=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},Nh=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},oi=(e,t,r,i)=>{let n=tr(t,i),s=tr(r,i);Te()._OrtAddSessionConfigEntry(e,n,s)!==0&&we(`Can't set a session config entry: ${t} - ${r}.`)},Bh=async(e,t,r)=>{let i=t.executionProviders;for(let n of i){let s=typeof n=="string"?n:n.name,a=[],o;switch(s){case"webnn":if(s="WEBNN",oi(e,"session.disable_quant_qdq","1",r),oi(e,"session.disable_qdq_constant_folding","1",r),typeof n!="string"){let m=n==null?void 0:n.deviceType;m&&oi(e,"deviceType",m,r)}break;case"webgpu":if(s="JS",typeof n!="string"){let m=n;if(m!=null&&m.preferredLayout){if(m.preferredLayout!=="NCHW"&&m.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${m.preferredLayout}`);oi(e,"preferredLayout",m.preferredLayout,r)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${s}`)}let u=a.length,d=0,p=0;if(u>0){d=Te()._malloc(u*Te().PTR_SIZE),r.push(d),p=Te()._malloc(u*Te().PTR_SIZE),r.push(p);for(let m=0;m<u;m++)Te().setValue(d+m*Te().PTR_SIZE,a[m][0],"*"),Te().setValue(p+m*Te().PTR_SIZE,a[m][1],"*")}let h;if(o===void 0){let m=tr(s,r);h=await Te()._OrtAppendExecutionProvider(e,m,d,p,u)}h!==0&&we(`Can't append execution provider: ${s}.`)}},q0=async e=>{let t=Te(),r=0,i=[],n=e||{};Nh(n);try{let s=Rh(n.graphOptimizationLevel??"all"),a=Mh(n.executionMode??"sequential"),o=typeof n.logId=="string"?tr(n.logId,i):0,u=n.logSeverityLevel??2;if(!Number.isInteger(u)||u<0||u>4)throw new Error(`log severity level is not valid: ${u}`);let d=n.logVerbosityLevel??0;if(!Number.isInteger(d)||d<0||d>4)throw new Error(`log verbosity level is not valid: ${d}`);let p=typeof n.optimizedModelFilePath=="string"?tr(n.optimizedModelFilePath,i):0;if(r=t._OrtCreateSessionOptions(s,!!n.enableCpuMemArena,!!n.enableMemPattern,a,!!n.enableProfiling,0,o,u,d,p),r===0&&we("Can't create session options."),n.executionProviders&&await Bh(r,n,i),n.enableGraphCapture!==void 0){if(typeof n.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${n.enableGraphCapture}`);oi(r,"enableGraphCapture",n.enableGraphCapture.toString(),i)}if(n.freeDimensionOverrides)for(let[h,m]of Object.entries(n.freeDimensionOverrides)){if(typeof h!="string")throw new Error(`free dimension override name must be a string: ${h}`);if(typeof m!="number"||!Number.isInteger(m)||m<0)throw new Error(`free dimension override value must be a non-negative integer: ${m}`);let _=tr(h,i);t._OrtAddFreeDimensionOverride(r,_,m)!==0&&we(`Can't set a free dimension override: ${h} - ${m}.`)}return n.extra!==void 0&&ta(n.extra,"",new WeakSet,(h,m)=>{oi(r,h,m,i)}),[r,i]}catch(s){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&we("Can't release session options."),i.forEach(a=>t._free(a)),s}}}),fi,Ar,mi,za,ra,Jl,ed,Mu,ae=L(()=>{"use strict";fi=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},Ar=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},mi=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],i=typeof t=="number"?t:t.reduce((n,s)=>n*s,1);return r>0?Math.ceil(i*r):void 0},za=e=>{switch(e){case"float16":return typeof Float16Array<"u"?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},ra=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},Jl=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",ed=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Mu=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),Ra,td=L(()=>{"use strict";Zl(),Ra=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),i=r?parseInt(r,10):0;if(i<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let n=t.body.getReader(),s;try{s=new ArrayBuffer(i)}catch(o){if(o instanceof RangeError){let u=Math.ceil(i/65536);s=new WebAssembly.Memory({initial:u,maximum:u}).buffer}else throw o}let a=0;for(;;){let{done:o,value:u}=await n.read();if(o)break;let d=u.byteLength;new Uint8Array(s,a,d).set(u),a+=d}return new Uint8Array(s,0,i)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),Dh,Lh,Ph,Uh,rd,Fh,ge,Mr=L(()=>{"use strict";ae(),Dh=["V","I","W","E","F"],Lh=(e,t)=>{console.log(`[${Dh[e]},${new Date().toISOString()}]${t}`)},rd=(e,t)=>{Ph=e,Uh=t},Fh=(e,t)=>{let r=ra(e),i=ra(Ph);r>=i&&Lh(r,typeof t=="function"?t():t)},ge=(...e)=>{Uh&&Fh(...e)}}),Vh,un,z,ia,W0,H0,j0,le=L(()=>{"use strict";Vh=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},un=class{static calcShape(e,t,r=!1){let i=e.length,n=t.length;if(i===0)return t;if(n===0)return e;let s=Math.max(e.length,t.length),a=new Array(s);if(r){if(i<2||n<2)return;let o=Vh.calcMatMulShape([e[i-2],e[i-1]],[t[n-2],t[n-1]]);if(o===void 0)return;[a[s-2],a[s-1]]=o}for(let o=r?3:1;o<=s;o++){let u=i-o<0?1:e[i-o],d=n-o<0?1:t[n-o];if(u!==d&&u>1&&d>1)return;let p=Math.max(u,d);if(u&&d)a[s-o]=Math.max(u,d);else{if(p>1)return;a[s-o]=0}}return a}static isValidBroadcast(e,t){let r=e.length,i=t.length;if(r>i)return!1;for(let n=1;n<=r;n++)if(e[r-n]!==1&&e[r-n]!==t[i-n])return!1;return!0}},z=class Ws{static size(t){return Ws.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,r=4){let i=t.length;if(i===0)return[];let n=new Array(i),s=i-1;for(;s>=0;){if(t[s]%r===0){n[s]=t[s]/r;break}if(r%t[s]!==0)throw new Error("cannot convert shape");n[s]=1,r/=t[s],s--}for(s--;s>=0;s--)n[s]=t[s];return n}static sizeFromDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return Ws.getSizeFromDimensionRange(t,r,t.length)}static sizeToDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeToDimension as Tensor has ${t.length} dimensions.`);return Ws.getSizeFromDimensionRange(t,0,r)}static getSizeFromDimensionRange(t,r,i){let n=1;for(let s=r;s<i;s++){if(t[s]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");n*=Number(t[s])}return n}static computeStrides(t){let r=t.length;if(r===0)return[];if(r===1)return[1];let i=new Array(r);i[r-1]=1,i[r-2]=t[r-1];for(let n=r-3;n>=0;--n)i[n]=i[n+1]*t[n+1];return i}static normalizeAxis(t,r){if(t<-r&&t>=r)throw new Error("unsupported axis for this operation.");return t<0?t+r:t}static normalizeAxes(t,r){return t.map(i=>this.normalizeAxis(i,r??t.length))}static sortBasedOnPerm(t,r){return r?r.map(i=>t[i]):t.slice().reverse()}static padShape(t,r){let i=t.length;return t.map((n,s)=>n+r[s]+r[s+i])}static areEqual(t,r){return t.length!==r.length?!1:t.every((i,n)=>i===r[n])}},ia=class Gr{static adjustPoolAttributes(t,r,i,n,s,a){if(!t&&i.length!==r.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let o=0;o<r.length-2;o++)o>=i.length?i.push(r[o+2]):i[o]=r[o+2];for(let o=0;o<i.length;o++)if(o<n.length){if(n[o]<0)throw new Error("strides should be greater than or equal to 1")}else n.push(1);for(let o=0;o<i.length;o++)if(o<s.length){if(s[o]<0)throw new Error("dilations should be greater than or equal to 1")}else s.push(1);for(let o=0;o<i.length*2;o++)if(o<a.length){if(a[o]<0)throw new Error("pad should be greater than or equal to 1")}else a.push(0);for(let o=0;o<i.length;o++){if(i[o]<=0)throw new Error("kernel shapes need to be greater than 0");if(a[o]>=i[o]||a[o+i.length]>=i[o])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,r,i,n,s,a,o){if(o){if(s.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(r.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(n.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let u=0;u<t.length-2;u++)Gr.adjustPadAndReturnShape(t[u+(a?1:2)],r[u],i[u],n[u],s,u,u+t.length-2,o)}}static computePoolOutputShape(t,r,i,n,s,a,o,u=0){if(r.length<=0)throw new Error("input shape must be of size greater than 0");let d=[r[0],r[1]];return Gr.computeShapeHelper(t,r,d,i,n,s,a,o,u),d}static computeConvOutputShape(t,r,i,n,s,a,o){if(t.length<=0||r.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let u=[t[0],r[0]];return Gr.computeShapeHelper(!1,t,u,i,n,s,a,o),u}static computeShapeHelper(t,r,i,n,s,a,o,u,d=0){if(t)for(let p=0;p<r.length-2;p++)i.push(1);else for(let p=0;p<r.length-2;p++)i.push(Gr.adjustPadAndReturnShape(r[p+2],n[p],s[p],a[p],o,p,p+r.length-2,u,d))}static computeOutputSize(t,r,i,n,s){let a=Math.floor(t/r)+1;return s===1&&(a=Math.ceil(t/r)+1,(a-1)*r>=i+n&&(a-=1)),a}static adjustPadAndReturnShape(t,r,i,n,s,a,o,u,d=0){let p=i*(n-1)+1;if(u&&u!=="NOTSET")switch(u){case"VALID":return s[a]=0,s[o]=0,Gr.computeOutputSize(t-p,r,t,0,d);case"SAME_LOWER":case"SAME_UPPER":if(i!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let h=(Math.floor((t+r-1)/r)-1)*r+n-t;return s[a]=Math.floor(u==="SAME_LOWER"?(h+1)/2:h/2),s[o]=h-s[a],Gr.computeOutputSize(t+s[a]+s[o]-p,r,t,s[a],d)}default:throw new Error("Unsupported AutoPad type")}else return Gr.computeOutputSize(t+s[a]+s[o]-p,r,t,s[a],d)}},W0=class{static getShapeOfGemmResult(e,t,r,i,n){if(e.length!==2||r.length!==2)throw new Error("shape need to be of size 2");let s,a,o;t?(s=e[1],a=e[0]):(s=e[0],a=e[1]);let u=-1;if(i?(o=r[0],u=1):(o=r[1],u=0),r[u]!==a)throw new Error("dimension mismatch");if(s<=0||o<=0||a<=0)throw new Error("invalid shape specified");if(n&&!un.isValidBroadcast(n,[s,o]))throw new Error("gemm: invalid bias shape for broadcast");return[s,o,a]}},H0=-34028234663852886e22,j0=34028234663852886e22}),id,K0=L(()=>{"use strict";ae(),id=(e,t)=>new(za(t))(e)}),ko,Gh,Eo,qh,To,Wh,Io,Ao,Co,Hh,Z0,X4=L(()=>{"use strict";ae(),Mr(),ko=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),Gh=(e,t)=>{if(t==="int32")return e;let r=ko.get(t);if(!r)throw new Error(`WebNN backend does not support data type: ${t}`);let i=r/8;if(e.byteLength%i!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${i}.`);let n=e.byteLength/i,s=new(za(t))(e.buffer,e.byteOffset,n);switch(t){case"int64":case"uint64":{let a=new Int32Array(n);for(let o=0;o<n;o++){let u=s[o];if(u>2147483647n||u<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");a[o]=Number(u)}return new Uint8Array(a.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&s.some(o=>o>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let a=Int32Array.from(s,Number);return new Uint8Array(a.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},Eo=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let r=e.byteLength/4,i=new Int32Array(e.buffer,e.byteOffset,r);switch(t){case"int64":{let n=BigInt64Array.from(i,BigInt);return new Uint8Array(n.buffer)}case"uint64":{if(i.some(s=>s<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let n=BigUint64Array.from(i,BigInt);return new Uint8Array(n.buffer)}case"int8":{if(i.some(s=>s<-128||s>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let n=Int8Array.from(i,Number);return new Uint8Array(n.buffer)}case"uint8":{if(i.some(n=>n<0||n>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(i,Number)}case"uint32":{if(i.some(s=>s<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let n=Uint32Array.from(i,Number);return new Uint8Array(n.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},qh=1,To=()=>qh++,Wh=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),Io=(e,t)=>{let r=ko.get(e);if(!r)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((i,n)=>i*n)*r/8):0},Ao=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:r,tensor:i,dataType:n,shape:s,fallbackDataType:a}=e;this.sessionId=t,this.mlContext=r,this.mlTensor=i,this.dataType=n,this.tensorShape=s,this.fallbackDataType=a}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return Io(this.dataType,this.tensorShape)}destroy(){ge("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),r=Eo(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(r);return}else return new Uint8Array(r).buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((i,n)=>i===r[n])}setIsDataConverted(e){this.isDataConverted=e}},Co=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,i){let n=this.tensorManager.getMLContext(e),s=this.tensorManager.getMLOpSupportLimits(e),a;if(!(s!=null&&s.input.dataTypes.includes(t))){if(a=Wh.get(t),!a||!(s!=null&&s.input.dataTypes.includes(a)))throw new Error(`WebNN backend does not support data type: ${t}`);ge("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${a}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(n,t,r))return this.wrapper.tensor;if(i){if(this.wrapper.byteLength!==Io(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let o=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,o,!0,!0,a),i&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=Gh(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else ge("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){var t,r;if(this.activeUpload){let i=(t=this.wrapper)!=null&&t.isDataConverted?Eo(this.activeUpload,(r=this.wrapper)==null?void 0:r.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(i):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(i);return}else return i.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},Hh=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=To();return this.tensorTrackersById.set(e,new Co(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,i,n){ge("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${i}, copyOld: ${n}}`);let s=this.tensorTrackersById.get(t);if(!s)throw new Error("Tensor not found.");return s.ensureTensor(e,r,i,n)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){ge("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t==null?void 0:t.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,i){let n=this.getMLContext(e),s=To(),a=new Ao({sessionId:e,context:n,tensor:t,dataType:r,shape:i});return this.tensorTrackersById.set(s,new Co(this,a)),this.externalTensors.add(a),s}async getCachedTensor(e,t,r,i,n,s,a){let o=this.getMLContext(e);for(let[d,p]of this.freeTensors.entries())if(p.canReuseTensor(o,t,r)){ge("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${a?`fallbackDataType: ${a},`:""} shape: ${r}`);let h=this.freeTensors.splice(d,1)[0];return h.sessionId=e,h}ge("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${a?`fallbackDataType: ${a},`:""} shape: ${r}}`);let u=await o.createTensor({dataType:a??t,shape:r,dimensions:r,usage:i,writable:n,readable:s});return new Ao({sessionId:e,context:o,tensor:u,dataType:t,shape:r,fallbackDataType:a})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},Z0=(...e)=>new Hh(...e)}),In,jh,Y0,Q4=L(()=>{"use strict";ae(),Ni(),K0(),X4(),Mr(),In=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),jh=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),i=Object.keys(t).sort();return r.length===i.length&&r.every((n,s)=>n===i[s]&&e[n]===t[n])},Y0=class{constructor(e){this.tensorManager=Z0(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,rd(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){ge("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){ge("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)ge("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(i=>i.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let i=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:i}),i}}else if(e===void 0){let r=this.mlContextCache.findIndex(i=>i.options===void 0&&i.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let i=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:i}),i}}let t=this.mlContextCache.findIndex(r=>jh(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let i=this.mlContextCache.findIndex(n=>n.mlContext===t);i!==-1&&this.mlContextCache.splice(i,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){ge("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,i,n){let s=In.get(r);if(!s)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,s,i,n)}async createTemporaryTensor(e,t,r){ge("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let i=In.get(t);if(!i)throw new Error(`Unsupported ONNX data type: ${t}`);let n=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,n,i,r,!1);let s=this.temporarySessionTensorIds.get(e);return s?s.push(n):this.temporarySessionTensorIds.set(e,[n]),n}uploadTensor(e,t){if(!Te().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");ge("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return id(r,t)}}registerMLTensor(e,t,r,i){let n=In.get(r);if(!n)throw new Error(`Unsupported ONNX data type: ${r}`);let s=this.tensorManager.registerTensor(e,t,n,i);return ge("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${n}, dimensions: ${i}} -> {tensorId: ${s}}`),s}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}isGraphOutput(e,t){let r=this.sessionGraphOutputs.get(e);return r?r.includes(t):!1}isGraphInputOutputTypeSupported(e,t,r=!0){let i=In.get(fi(t)),n=this.mlOpSupportLimitsBySessionId.get(e);return typeof i>"u"?!1:r?!!(n!=null&&n.input.dataTypes.includes(i)):!!(n!=null&&n.output.dataTypes.includes(i))}flush(){}}}),nd=L(()=>{"use strict"}),Oo,zs,Rs,Kh,Zh,zo,Nu,Yh,X0,J4=L(()=>{"use strict";Mr(),nd(),Oo=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),zs=[],Rs=e=>Math.ceil(Number(e)/16)*16,Kh=e=>{for(let t=0;t<zs.length;t++){let r=zs[t];if(e<=r)return r}return Math.ceil(e/16)*16},Zh=1,zo=()=>Zh++,Nu=async(e,t,r,i)=>{let n=Rs(r),s=e.device.createBuffer({size:n,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let a=e.getCommandEncoder();e.endComputePass(),a.copyBufferToBuffer(t,0,s,0,n),e.flush(),await s.mapAsync(GPUMapMode.READ);let o=s.getMappedRange();if(i){let u=i();return u.set(new Uint8Array(o,0,r)),u}else return new Uint8Array(o.slice(0,r))}finally{s.destroy()}},Yh=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of Oo)zs.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let r=t.buffer,i=t.byteOffset,n=t.byteLength,s=Rs(n),a=this.storageCache.get(e);if(!a)throw new Error("gpu data for uploading does not exist");if(Number(a.originalSize)!==n)throw new Error(`inconsistent data size. gpu data size=${a.originalSize}, data size=${n}`);if(s===n&&i%4===0)this.backend.device.queue.writeBuffer(a.gpuData.buffer,0,r,i,n);else{let o=new Uint8Array(s);o.set(t),this.backend.device.queue.writeBuffer(a.gpuData.buffer,0,o,0,s)}ge("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let r=this.storageCache.get(e);if(!r)throw new Error("source gpu data for memcpy does not exist");let i=this.storageCache.get(t);if(!i)throw new Error("destination gpu data for memcpy does not exist");if(r.originalSize!==i.originalSize)throw new Error("inconsistent source and destination gpu data size");let n=Rs(r.originalSize),s=this.backend.getCommandEncoder();this.backend.endComputePass(),s.copyBufferToBuffer(r.gpuData.buffer,0,i.gpuData.buffer,0,n)}registerExternalBuffer(e,t,r){let i;if(r){if(i=r[0],e===r[1])return ge("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, buffer is the same, skip.`),i;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else i=zo();return this.storageCache.set(i,{gpuData:{id:i,type:0,buffer:e},originalSize:t}),ge("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, registered.`),i}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),ge("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let r=Kh(e),i,n=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,s=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(n||s){let o=(n?this.freeBuffers:this.freeUniformBuffers).get(r);o?o.length>0?i=o.pop():i=this.backend.device.createBuffer({size:r,usage:t}):i=this.backend.device.createBuffer({size:r,usage:t})}else i=this.backend.device.createBuffer({size:r,usage:t});let a={id:zo(),type:0,buffer:i};return this.storageCache.set(a.id,{gpuData:a,originalSize:Number(e)}),ge("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${a.id}`),a}get(e){var t;return(t=this.storageCache.get(e))==null?void 0:t.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,r=this.storageCache.get(t);if(!r){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return ge("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${r.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(r.gpuData.buffer),r.originalSize}async download(e,t){let r=this.storageCache.get(Number(e));if(!r)throw new Error("data does not exist");await Nu(this.backend,r.gpuData.buffer,r.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=Oo.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let r=this.freeBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let r=this.freeUniformBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(r=>{r.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(ge("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(r=>{r.gpuData.buffer.destroy()}),this.storageCache=new Map)}},X0=(...e)=>new Yh(...e)}),Xh,$e,Fe=L(()=>{"use strict";Xh=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},$e=e=>new Xh(e)}),ln,Ms,nt,et,X,Pe,Bu,Hi,Yr,Z,An,B,H,Q0,sd,Qh,J0,de=L(()=>{"use strict";ae(),le(),ln=64,Ms=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},nt=(e,t=1)=>{let r=Ms(e,t);return typeof r=="string"?r:r[0]},et=(e,t=1)=>{let r=Ms(e,t);return typeof r=="string"?r:r[1]},X=(...e)=>{let t=[];return e.forEach(r=>{r.length!==0&&t.push({type:12,data:r},{type:12,data:z.computeStrides(r)})}),t},Pe=e=>e%4===0?4:e%2===0?2:1,Bu=(e="f32",t,r="0")=>!t||t===1?`${e}(${r})`:`vec${t}<${e}>(${r})`,Hi=(e,t,r)=>e==="f32"?r:t===1?`f32(${r})`:`vec${t}<f32>(${r})`,Yr=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,Z=(e,t,r,i)=>e.startsWith("uniforms.")&&r>4?typeof t=="string"?i==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:i==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:r>1?`${e}[${t}]`:e,An=(e,t,r,i,n)=>{let s=typeof r=="number",a=s?r:r.length,o=[...new Array(a).keys()],u=a<2?"u32":a<=4?`vec${a}<u32>`:`array<u32, ${a}>`,d=Ms(t,n),p=typeof d=="string"?d:d[1],h=typeof d=="string"?d:d[0],m={indices:u,value:p,storage:h,tensor:t},_=M=>typeof M=="string"?M:`${M}u`,y={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},x=s?"uniforms.":"",S=`${x}${e}_shape`,b=`${x}${e}_strides`,w="";for(let M=0;M<a-1;M++)w+=`
    let dim${M} = current / ${Z(b,M,a)};
    let rest${M} = current % ${Z(b,M,a)};
    indices[${M}] = dim${M};
    current = rest${M};
    `;w+=`indices[${a-1}] = current;`;let k=a<2?"":`
  fn o2i_${e}(offset: u32) -> ${m.indices} {
    var indices: ${m.indices};
    var current = offset;
    ${w}
    return indices;
  }`,T=M=>(y.offsetToIndices=!0,a<2?M:`o2i_${e}(${M})`),I=[];if(a>=2)for(let M=a-1;M>=0;M--)I.push(`${Z(b,M,a)} * (indices[${M}])`);let A=a<2?"":`
  fn i2o_${e}(indices: ${m.indices}) -> u32 {
    return ${I.join("+")};
  }`,O=M=>(y.indicesToOffset=!0,a<2?M:`i2o_${e}(${M})`),v=(...M)=>a===0?"0u":`${m.indices}(${M.map(_).join(",")})`,D=(M,K)=>a<2?`${M}`:`${Z(M,K,a)}`,P=(M,K,Q)=>a<2?`${M}=${Q};`:`${Z(M,K,a)}=${Q};`,q={},V=(M,K)=>{y.broadcastedIndicesToOffset=!0;let Q=`${K.name}broadcastedIndicesTo${e}Offset`;if(Q in q)return`${Q}(${M})`;let U=[];for(let Ae=a-1;Ae>=0;Ae--){let Re=K.indicesGet("outputIndices",Ae+K.rank-a);U.push(`${D(b,Ae)} * (${Re} % ${D(S,Ae)})`)}return q[Q]=`fn ${Q}(outputIndices: ${K.type.indices}) -> u32 {
             return ${U.length>0?U.join("+"):"0u"};
           }`,`${Q}(${M})`},W=(M,K)=>(()=>{if(m.storage===m.value)return`${e}[${M}]=${K};`;if(m.storage==="vec2<u32>"&&m.value==="i32")return`${e}[${M}]=vec2<u32>(u32(${K}), select(0u, 0xFFFFFFFFu, ${K} < 0));`;if(m.storage==="vec2<u32>"&&m.value==="u32")return`${e}[${M}]=vec2<u32>(u32(${K}), 0u);`;if(m.storage==="u32"&&m.value==="vec4<bool>")return`${e}[${M}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${K}));`;throw new Error(`not supported combination of storage type ${m.storage} and value type ${m.value} yet`)})(),R=M=>(()=>{if(m.storage===m.value)return`${e}[${M}]`;if(m.storage==="vec2<u32>"&&m.value==="i32")return`i32(${e}[${M}].x)`;if(m.storage==="vec2<u32>"&&m.value==="u32")return`u32(${e}[${M}].x)`;if(m.storage==="u32"&&m.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${M}] & 0xFFu), bool(${e}[${M}] & 0xFF00u), bool(${e}[${M}] & 0xFF0000u), bool(${e}[${M}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${m.storage} and value type ${m.value} yet`)})(),j=a<2?"":`
  fn get_${e}ByIndices(indices: ${m.indices}) -> ${p} {
    return ${R(`i2o_${e}(indices)`)};
  }`,J=a<2?"":(()=>{let M=o.map(Q=>`d${Q}: u32`).join(", "),K=o.map(Q=>`d${Q}`).join(", ");return`
  fn get_${e}(${M}) -> ${p} {
    return get_${e}ByIndices(${v(K)});
  }`})(),ne=(...M)=>{if(M.length!==a)throw new Error(`indices length must be ${a}`);let K=M.map(_).join(",");return a===0?R("0u"):a===1?R(K[0]):(y.get=!0,y.getByIndices=!0,y.indicesToOffset=!0,`get_${e}(${K})`)},ue=M=>a<2?R(M):(y.getByIndices=!0,y.indicesToOffset=!0,`get_${e}ByIndices(${M})`),ee=a<2?"":`
  fn set_${e}ByIndices(indices: ${m.indices}, value: ${p}) {
    ${W(`i2o_${e}(indices)`,"value")}
  }`,Ie=a<2?"":(()=>{let M=o.map(Q=>`d${Q}: u32`).join(", "),K=o.map(Q=>`d${Q}`).join(", ");return`
  fn set_${e}(${M}, value: ${p}) {
    set_${e}ByIndices(${v(K)}, value);
  }`})();return{impl:()=>{let M=[],K=!1;return y.offsetToIndices&&(M.push(k),K=!0),y.indicesToOffset&&(M.push(A),K=!0),y.broadcastedIndicesToOffset&&(Object.values(q).forEach(Q=>M.push(Q)),K=!0),y.set&&(M.push(Ie),K=!0),y.setByIndices&&(M.push(ee),K=!0),y.get&&(M.push(J),K=!0),y.getByIndices&&(M.push(j),K=!0),!s&&K&&M.unshift(`const ${S} = ${m.indices}(${r.join(",")});`,`const ${b} = ${m.indices}(${z.computeStrides(r).join(",")});`),M.join(`
`)},type:m,offsetToIndices:T,indicesToOffset:O,broadcastedIndicesToOffset:V,indices:v,indicesGet:D,indicesSet:P,set:(...M)=>{if(M.length!==a+1)throw new Error(`indices length must be ${a}`);let K=M[a];if(typeof K!="string")throw new Error("value must be string");let Q=M.slice(0,a).map(_).join(",");return a===0?W("0u",K):a===1?W(Q[0],K):(y.set=!0,y.setByIndices=!0,y.indicesToOffset=!0,`set_${e}(${Q}, ${K})`)},setByOffset:W,setByIndices:(M,K)=>a<2?W(M,K):(y.setByIndices=!0,y.indicesToOffset=!0,`set_${e}ByIndices(${M}, ${K});`),get:ne,getByOffset:R,getByIndices:ue,usage:i,name:e,strides:b,shape:S,rank:a}},B=(e,t,r,i=1)=>An(e,t,r,"input",i),H=(e,t,r,i=1)=>An(e,t,r,"output",i),Q0=(e,t,r)=>An(e,t,r,"atomicOutput",1),sd=(e,t,r,i=1)=>An(e,t,r,"internal",i),Qh=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=ln){let t=typeof e=="number"?e:e[0],r=typeof e=="number"?1:e[1],i=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||r>this.limits.maxComputeWorkgroupSizeY||i>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${r}, ${i}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*r*i>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${r}, ${i}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let n=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,s=n?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,a=n?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*r*i}u + local_idx;`;return`@compute @workgroup_size(${t}, ${r}, ${i})
  fn main(${s}) {
    ${a}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let r=e.usage==="input"?"read":"read_write",i=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${r}> ${e.name}: array<${i}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,r=1){return this.uniforms.push({name:e,type:t,length:r}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:r,length:i}of this.uniforms)if(i&&i>4)r==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${r}>, ${Math.ceil(i/8)}>`):e.push(`${t}:array<vec4<${r}>, ${Math.ceil(i/4)}>`);else{let n=i==null||i===1?r:`vec${i}<${r}>`;e.push(`${t}:${n}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},J0=(e,t)=>new Qh(e,t)}),Jh,Ro,ef,tf,rf,nf,Rt,e3,t3,Jr=L(()=>{"use strict";ae(),le(),Fe(),de(),Jh=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},Ro=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),ef=(e,t)=>z.sortBasedOnPerm(e,Ro(e.length,t)),tf=(e,t,r,i)=>{let n=`fn perm(i: ${i.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`;for(let s=0;s<t;++s)n+=`a[${e[s]}]=i[${s}];`;return n+="return a;}"},rf=(e,t)=>{let r=[],i=[];for(let n=0;n<e.length;++n)e[n]!==1&&r.push(e[n]),e[t[n]]!==1&&i.push(t[n]);return{newShape:r,newPerm:i}},nf=(e,t)=>{let r=0;for(let i=0;i<e.length;++i)if(t[e[i]]!==1){if(e[i]<r)return!1;r=e[i]}return!0},Rt=(e,t)=>{let r=e.dataType,i=e.dims.length,n=Ro(i,t),s=ef(e.dims,n),a=e.dims,o=s,u=i<2||nf(n,e.dims),d;if(u)return d=y=>{let x=B("input",r,a,4),S=H("output",r,o,4);return`
  ${y.registerUniform("output_size","u32").declareVariables(x,S)}
  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let y=z.size(s);return{outputs:[{dims:s,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(y/64/4)},programUniforms:[{type:12,data:Math.ceil(y/4)}]}},getShaderSource:d};let{newShape:p,newPerm:h}=rf(e.dims,n),m=z.areEqual(h,[2,3,1]),_=z.areEqual(h,[3,1,2]);if(p.length===2||m||_){a=m?[p[0],p[1]*p[2]]:_?[p[0]*p[1],p[2]]:p,o=[a[1],a[0]];let y=16;return d=x=>{let S=B("a",r,a.length),b=H("output",r,o.length);return`
  ${x.registerUniform("output_size","u32").declareVariables(S,b)}
  var<workgroup> tile : array<array<${b.type.value}, ${y+1}>, ${y}>;
  ${x.mainStart([y,y,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${y} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${y}u + local_id.x;
    let input_row = workgroup_id_x * ${y}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${S.getByIndices(`${S.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${y}u + local_id.x;
    let output_row = workgroup_id_y * ${y}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${b.setByIndices(`${b.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let x=z.size(s);return{outputs:[{dims:s,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(o[1]/y),y:Math.ceil(o[0]/y)},programUniforms:[{type:12,data:x},...X(a,o)]}},getShaderSource:d}}return d=y=>{let x=B("a",r,a.length),S=H("output",r,o.length);return`
  ${y.registerUniform("output_size","u32").declareVariables(x,S)}

  ${tf(n,i,x,S)}

  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${S.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${S.setByOffset("global_idx",x.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let y=z.size(s);return{outputs:[{dims:s,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(y/64)},programUniforms:[{type:12,data:y},...X(a,o)]}},getShaderSource:d}},e3=(e,t)=>{Jh(e.inputs,t.perm),e.compute(Rt(e.inputs[0],t.perm))},t3=e=>$e({perm:e.perm})}),sf,af,of,uf,lf,df,cf,pf,hf,ff,Yt,r3,i3,n3,s3,a3,o3,u3,l3,d3,c3,ex=L(()=>{"use strict";ae(),le(),de(),ad(),Jr(),sf={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},af={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},of={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},uf={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},lf=(e,t)=>{let r=[];for(let i=t-e;i<t;++i)r.push(i);return r},df=(e,t)=>{let r=[],i=e.length;for(let s=0;s<i;s++)t.indexOf(s)===-1&&r.push(e[s]);let n=t.map(s=>e[s]);return[r,n]},cf=(e,t)=>{let r=e.length+t.length,i=[],n=0;for(let s=0;s<r;s++)t.indexOf(s)===-1?i.push(e[n++]):i.push(1);return i},pf=(e,t)=>{for(let r=0;r<e.length;++r)if(e[e.length-r-1]!==t-1-r)return!1;return!0},hf=(e,t)=>{let r=[];if(!pf(e,t)){for(let i=0;i<t;++i)e.indexOf(i)===-1&&r.push(i);e.forEach(i=>r.push(i))}return r},ff=(e,t,r,i,n,s,a)=>{let o=r[0].dims,u=z.size(s),d=z.size(a),p=B("_A",r[0].dataType,o),h=H("output",n,s),m=64;u===1&&(m=256);let _=`
          var<workgroup> aBestValues : array<f32, ${m}>;
       `,y=x=>`
        ${x.registerUniform("reduceSize","u32").declareVariables(p,h)}
        ${_}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${x.mainStart(m)}

          let outputIndex = global_idx / ${m};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${of[i]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${m}) {
           let candidate = f32(${p.getByOffset("offset + k")});
           bestValue = ${sf[i]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${m}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${af[i]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${h.setByOffset("outputIndex",`${i==="mean"?`${h.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${h.type.storage}(${uf[i]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${m}`,inputDependencies:["type"]},getShaderSource:y,getRunData:()=>({outputs:[{dims:s,dataType:n}],dispatchGroup:{x:u},programUniforms:[{type:12,data:d}]})}},Yt=(e,t,r,i)=>{let n=e.inputs.length===1?r:Du(e.inputs,r),s=n.axes;s.length===0&&!n.noopWithEmptyAxes&&(s=e.inputs[0].dims.map((_,y)=>y));let a=z.normalizeAxes(s,e.inputs[0].dims.length),o=a,u=e.inputs[0],d=hf(o,e.inputs[0].dims.length);d.length>0&&(u=e.compute(Rt(e.inputs[0],d),{inputs:[0],outputs:[-1]})[0],o=lf(o.length,u.dims.length));let[p,h]=df(u.dims,o),m=p;n.keepDims&&(m=cf(p,a)),e.compute(ff(t,n.cacheKey,[u],i,e.inputs[0].dataType,m,h),{inputs:[u]})},r3=(e,t)=>{Yt(e,"ReduceMeanShared",t,"mean")},i3=(e,t)=>{Yt(e,"ReduceL1Shared",t,"l1")},n3=(e,t)=>{Yt(e,"ReduceL2Shared",t,"l2")},s3=(e,t)=>{Yt(e,"ReduceLogSumExpShared",t,"logSumExp")},a3=(e,t)=>{Yt(e,"ReduceMaxShared",t,"max")},o3=(e,t)=>{Yt(e,"ReduceMinShared",t,"min")},u3=(e,t)=>{Yt(e,"ReduceProdShared",t,"prod")},l3=(e,t)=>{Yt(e,"ReduceSumShared",t,"sum")},d3=(e,t)=>{Yt(e,"ReduceSumSquareShared",t,"sumSquare")},c3=(e,t)=>{Yt(e,"ReduceLogSumShared",t,"logSum")}}),Xt,mf,na,Du,Qt,gf,yf,_f,wf,bf,$f,vf,xf,Sf,kf,Jt,p3,h3,f3,m3,g3,y3,_3,w3,b3,$3,ad=L(()=>{"use strict";ae(),le(),Fe(),de(),ex(),Xt=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},mf=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],na=(e,t,r,i,n,s,a=!1,o=!1)=>{let u=[],d=r[0].dims,p=d.length,h=z.normalizeAxes(n,p),m=!o&&h.length===0;d.forEach((x,S)=>{m||h.indexOf(S)>=0?a&&u.push(1):u.push(x)});let _=u.length,y=z.size(u);return{name:e,shaderCache:t,getShaderSource:x=>{let S=[],b=B("_A",r[0].dataType,p),w=H("output",s,_),k=i(b,w,h),T=k[2];for(let I=0,A=0;I<p;I++)m||h.indexOf(I)>=0?(a&&A++,T=`for(var j${I}: u32 = 0; j${I} < ${d[I]}; j${I}++) {
                  ${k[2].includes("last_index")?`let last_index = j${I};`:""}
                  ${b.indicesSet("input_indices",I,`j${I}`)}
                  ${T}
                }`):(S.push(`${b.indicesSet("input_indices",I,w.indicesGet("output_indices",A))};`),A++);return`

        ${x.registerUniform("output_size","u32").declareVariables(b,w)}

        ${x.mainStart()}
          ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${b.type.indices};
          let output_indices = ${w.offsetToIndices("global_idx")};

          ${S.join(`
`)}
          ${k[0]}       // init ops for reduce max/min
          ${k[1]}
          ${T}
          ${k[3]}
          ${k.length===4?w.setByOffset("global_idx","value"):k.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:u,dataType:s}],dispatchGroup:{x:Math.ceil(y/64)},programUniforms:[{type:12,data:y},...X(d,u)]})}},Du=(e,t)=>{let r=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(i=>r.push(Number(i))),$e({axes:r,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},Qt=(e,t,r,i)=>{let n=e.inputs,s=n.length===1?r:Du(n,r);e.compute(na(t,{hint:s.cacheKey,inputDependencies:["rank"]},[n[0]],s.noopWithEmptyAxes&&s.axes.length===0?mf:i,s.axes,n[0].dataType,s.keepDims,s.noopWithEmptyAxes),{inputs:[0]})},gf=(e,t)=>{Xt(e.inputs),Qt(e,"ReduceLogSum",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,"value = log(value);"])},yf=(e,t)=>{Xt(e.inputs),Qt(e,"ReduceL1",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += abs(${r.getByIndices("input_indices")});`,""])},_f=(e,t)=>{Xt(e.inputs),Qt(e,"ReduceL2",t,(r,i)=>[`var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},wf=(e,t)=>{Xt(e.inputs),Qt(e,"ReduceLogSumExp",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += exp(${r.getByIndices("input_indices")});`,"value = log(value);"])},bf=(e,t)=>{Xt(e.inputs),Qt(e,"ReduceMax",t,(r,i,n)=>{let s=[];for(let a=0;a<r.rank;a++)(n.indexOf(a)>=0||n.length===0)&&s.push(r.indicesSet("input_indices",a,0));return[`${s.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = max(value, ${r.getByIndices("input_indices")});`,""]})},$f=(e,t)=>{Xt(e.inputs),Qt(e,"ReduceMean",t,(r,i,n)=>{let s=1;for(let a=0;a<r.rank;a++)(n.indexOf(a)>=0||n.length===0)&&(s*=e.inputs[0].dims[a]);return["var sum = f32(0);","",`sum += f32(${r.getByIndices("input_indices")});`,`let value = ${i.type.value}(sum / ${s});`]})},vf=(e,t)=>{Xt(e.inputs),Qt(e,"ReduceMin",t,(r,i,n)=>{let s=[];for(let a=0;a<r.rank;a++)(n.indexOf(a)>=0||n.length===0)&&s.push(`input_indices[${a}] = 0;`);return[`${s.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = min(value, ${r.getByIndices("input_indices")});`,""]})},xf=(e,t)=>{Xt(e.inputs),Qt(e,"ReduceProd",t,(r,i)=>[`var value = ${i.type.storage}(1);`,"",`value *= ${r.getByIndices("input_indices")};`,""])},Sf=(e,t)=>{Xt(e.inputs),Qt(e,"ReduceSum",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,""])},kf=(e,t)=>{Xt(e.inputs),Qt(e,"ReduceSumSquare",t,(r,i)=>[`var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += t * t;`,""])},Jt=(e,t,r)=>{if(t.length===0)return r;let i=1,n=1;for(let s=0;s<t.length;s++)t.indexOf(s)===-1?i*=e[s]:n*=e[s];return n<32&&i>1024},p3=(e,t)=>{Jt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?$f(e,t):r3(e,t)},h3=(e,t)=>{Jt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?yf(e,t):i3(e,t)},f3=(e,t)=>{Jt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?_f(e,t):n3(e,t)},m3=(e,t)=>{Jt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?wf(e,t):s3(e,t)},g3=(e,t)=>{Jt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?bf(e,t):a3(e,t)},y3=(e,t)=>{Jt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?vf(e,t):o3(e,t)},_3=(e,t)=>{Jt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?xf(e,t):u3(e,t)},w3=(e,t)=>{Jt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Sf(e,t):l3(e,t)},b3=(e,t)=>{Jt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?kf(e,t):d3(e,t)},$3=(e,t)=>{Jt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?gf(e,t):c3(e,t)}}),Mo,v3,x3,Lu,tx=L(()=>{"use strict";ae(),Fe(),ad(),Mo=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},v3=(e,t)=>{Mo(e.inputs);let r=(i,n,s)=>{let a=[];for(let o=0;o<i.rank;o++)(s.indexOf(o)>=0||s.length===0)&&a.push(`input_indices[${o}] = 0;`);return[`${a.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${i.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",n.setByOffset("global_idx","best_index")]};e.compute(na("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},x3=(e,t)=>{Mo(e.inputs);let r=(i,n,s)=>{let a=[];for(let o=0;o<i.rank;o++)(s.indexOf(o)>=0||s.length===0)&&a.push(`input_indices[${o}] = 0;`);return[`${a.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${i.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",n.setByOffset("global_idx","best_index")]};e.compute(na("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},Lu=e=>$e(e)}),Ef,Ns,Tf,If,Af,es,Cf,S3,od=L(()=>{"use strict";ae(),le(),nd(),de(),Ef=(e,t)=>{let r=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5];if(a&&o)throw new Error("Attention cannot have both past and attention_bias");if(r.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let u=r.dims[0],d=r.dims[1],p=r.dims[2];if(n.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(i.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(i.dims[0]!==p)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(n.dims[0]!==i.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let h=n.dims[0]/3,m=h,_=m;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let k of t.qkvHiddenSizes)if(k%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");h=t.qkvHiddenSizes[0],m=t.qkvHiddenSizes[1],_=t.qkvHiddenSizes[2]}let y=d;if(h!==m)throw new Error("qkv_hidden_sizes first element should be same as the second");if(n.dims[0]!==h+m+_)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let x=0;if(a){if(m!==_)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(a.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(a.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(a.dims[1]!==u)throw new Error('Input "past" second dimension must be batch_size');if(a.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(a.dims[4]!==m/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(x=a.dims[3])}let S=y+x,b=-1,w=0;if(s)throw new Error("Mask not supported");if(a)throw new Error("past is not supported");if(o){if(o.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(o.dims[0]!==u||o.dims[1]!==t.numHeads||o.dims[2]!==d||o.dims[3]!==S)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:u,sequenceLength:d,pastSequenceLength:x,kvSequenceLength:y,totalSequenceLength:S,maxSequenceLength:b,inputHiddenSize:p,hiddenSize:h,vHiddenSize:_,headSize:Math.floor(h/t.numHeads),vHeadSize:Math.floor(_/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:w,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},Ns=(e,t,r)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e==null?void 0:e.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${r?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,Tf=(e,t,r,i,n,s,a,o)=>{let u=Pe(a?1:s),d=64,p=s/u;p<d&&(d=32);let h=Math.ceil(s/u/d),m=[{type:12,data:t},{type:12,data:r},{type:12,data:i},{type:12,data:n},{type:12,data:p},{type:12,data:h}],_=nt(e.dataType,u),y=et(1,u),x=["type"];a&&x.push("type"),o&&x.push("type");let S=b=>{let w=H("x",e.dataType,e.dims,u),k=[w],T=a?B("seq_lens",a.dataType,a.dims):void 0;T&&k.push(T);let I=o?B("total_sequence_length_input",o.dataType,o.dims):void 0;I&&k.push(I);let A=et(e.dataType),O=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${d}>;
  var<workgroup> thread_sum: array<f32, ${d}>;
  ${b.registerUniforms(O).declareVariables(...k)}
  ${b.mainStart([d,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${Ns(T,I,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${d}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${a?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${y}(-3.4028234663852886e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${y}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(u){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${u}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.4028234663852886e+38f);
    for (var i = 0u; i < ${d}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${y}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${y}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(u){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${u}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${d}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${w.type.value}(${A}(1.0) / ${A}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${y}(x[offset + i]);
        x[offset + i] = ${w.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${a?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${w.type.value}(${A}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${d};${_};${u}`,inputDependencies:x},getShaderSource:S,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:n,z:t*r},programUniforms:m})}},If=(e,t,r,i,n,s,a,o,u)=>{let d=a+s.kvSequenceLength,p=[s.batchSize,s.numHeads,s.sequenceLength,d],h=e>1&&i,m=s.kvNumHeads?s.kvNumHeads:s.numHeads,_=h?[s.batchSize,m,d,s.headSize]:void 0,y=s.nReps?s.nReps:1,x=s.scale===0?1/Math.sqrt(s.headSize):s.scale,S=Pe(s.headSize),b=s.headSize/S,w=12,k={x:Math.ceil(d/w),y:Math.ceil(s.sequenceLength/w),z:s.batchSize*s.numHeads},T=[{type:12,data:s.sequenceLength},{type:12,data:b},{type:12,data:d},{type:12,data:s.numHeads},{type:12,data:s.headSize},{type:1,data:x},{type:12,data:a},{type:12,data:s.kvSequenceLength},{type:12,data:y}],I=h&&i&&z.size(i.dims)>0,A=["type","type"];I&&A.push("type"),n&&A.push("type"),o&&A.push("type"),u&&A.push("type");let O=[{dims:p,dataType:t.dataType,gpuDataType:0}];h&&O.push({dims:_,dataType:t.dataType,gpuDataType:0});let v=D=>{let P=B("q",t.dataType,t.dims,S),q=B("key",r.dataType,r.dims,S),V=[P,q];if(I){let ee=B("past_key",i.dataType,i.dims,S);V.push(ee)}n&&V.push(B("attention_bias",n.dataType,n.dims));let W=o?B("seq_lens",o.dataType,o.dims):void 0;W&&V.push(W);let R=u?B("total_sequence_length_input",u.dataType,u.dims):void 0;R&&V.push(R);let j=H("output",t.dataType,p),J=[j];h&&J.push(H("present_key",t.dataType,_,S));let ne=et(1,S),ue=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${w}u;

  var<workgroup> tileQ: array<${P.type.storage}, ${w*w}>;
  var<workgroup> tileK: array<${P.type.storage}, ${w*w}>;
  ${D.registerUniforms(ue).declareVariables(...V,...J)}
  ${D.mainStart([w,w,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${y===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${y===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${Ns(W,R,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${I&&h?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${h?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${ne}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${I&&h?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${h?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${ne}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(S){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${S}`)}})()};
        output[outputIdx] = ${j.type.value} (sum * uniforms.alpha) + ${n?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${S};${n!==void 0};${i!==void 0};${e}`,inputDependencies:A},getRunData:()=>({outputs:O,dispatchGroup:k,programUniforms:T}),getShaderSource:v}},Af=(e,t,r,i,n,s,a=void 0,o=void 0)=>{let u=s+n.kvSequenceLength,d=n.nReps?n.nReps:1,p=n.vHiddenSize*d,h=e>1&&i,m=n.kvNumHeads?n.kvNumHeads:n.numHeads,_=h?[n.batchSize,m,u,n.headSize]:void 0,y=[n.batchSize,n.sequenceLength,p],x=12,S={x:Math.ceil(n.vHeadSize/x),y:Math.ceil(n.sequenceLength/x),z:n.batchSize*n.numHeads},b=[{type:12,data:n.sequenceLength},{type:12,data:u},{type:12,data:n.vHeadSize},{type:12,data:n.numHeads},{type:12,data:n.headSize},{type:12,data:p},{type:12,data:s},{type:12,data:n.kvSequenceLength},{type:12,data:d}],w=h&&i&&z.size(i.dims)>0,k=["type","type"];w&&k.push("type"),a&&k.push("type"),o&&k.push("type");let T=[{dims:y,dataType:t.dataType,gpuDataType:0}];h&&T.push({dims:_,dataType:t.dataType,gpuDataType:0});let I=A=>{let O=B("probs",t.dataType,t.dims),v=B("v",r.dataType,r.dims),D=[O,v];w&&D.push(B("past_value",i.dataType,i.dims));let P=a?B("seq_lens",a.dataType,a.dims):void 0;a&&D.push(P);let q=o?B("total_sequence_length_input",o.dataType,o.dims):void 0;o&&D.push(q);let V=[H("output",t.dataType,y)];h&&V.push(H("present_value",t.dataType,_));let W=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${x}u;
  var<workgroup> tileQ: array<${O.type.value}, ${x*x}>;
  var<workgroup> tileV: array<${O.type.value}, ${x*x}>;
  ${A.registerUniforms(W).declareVariables(...D,...V)}
  ${A.mainStart([x,x,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${d===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${d===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${Ns(P,q,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${w&&h?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${h?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${O.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${w&&h?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${h?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${i!==void 0};${e}`,inputDependencies:k},getRunData:()=>({outputs:T,dispatchGroup:S,programUniforms:b}),getShaderSource:I}},es=(e,t,r,i,n,s,a,o,u,d,p=void 0,h=void 0)=>{let m=Math.min(e.outputCount,1+(a?1:0)+(o?1:0)),_=m>1?a:void 0,y=m>1?o:void 0,x=m>1?d.pastSequenceLength:0,S=x+d.kvSequenceLength,b=u&&z.size(u.dims)>0?u:void 0,w=[t,r];_&&z.size(_.dims)>0&&w.push(_),b&&w.push(b),p&&w.push(p),h&&w.push(h);let k=e.compute(If(m,t,r,_,b,d,x,p,h),{inputs:w,outputs:m>1?[-1,1]:[-1]})[0];e.compute(Tf(k,d.batchSize,d.numHeads,x,d.sequenceLength,S,p,h),{inputs:p&&h?[k,p,h]:[k],outputs:[]});let T=[k,i];y&&z.size(y.dims)>0&&T.push(y),p&&T.push(p),h&&T.push(h),e.compute(Af(m,k,i,y,d,x,p,h),{inputs:T,outputs:m>1?[0,2]:[0]})},Cf=(e,t)=>{let r=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],i=t.sequenceLength,n=t.inputHiddenSize,s=t.headSize,a=12,o={x:Math.ceil(t.headSize/a),y:Math.ceil(t.sequenceLength/a),z:t.batchSize*t.numHeads},u=[e.inputs[0],e.inputs[1],e.inputs[2]],d=[{type:12,data:i},{type:12,data:n},{type:12,data:s},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],p=h=>{let m=H("output_q",u[0].dataType,r),_=H("output_k",u[0].dataType,r),y=H("output_v",u[0].dataType,r),x=B("input",u[0].dataType,u[0].dims),S=B("weight",u[1].dataType,u[1].dims),b=B("bias",u[2].dataType,u[2].dims),w=x.type.storage,k=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${a}u;
  var<workgroup> tileInput: array<${w}, ${a*a}>;
  var<workgroup> tileWeightQ: array<${w}, ${a*a}>;
  var<workgroup> tileWeightK: array<${w}, ${a*a}>;
  var<workgroup> tileWeightV: array<${w}, ${a*a}>;
  ${h.registerUniforms(k).declareVariables(x,S,b,m,_,y)}
  ${h.mainStart([a,a,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${w}(0);
    var valueK = ${w}(0);
    var valueV = ${w}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:o,programUniforms:d}),getShaderSource:p},{inputs:u,outputs:[-1,-1,-1]})},S3=(e,t)=>{let r=Ef(e.inputs,t),[i,n,s]=Cf(e,r);return es(e,i,n,s,e.inputs[4],void 0,void 0,void 0,e.inputs[5],r)}}),Of,zf,Rf,k3,rx=L(()=>{"use strict";Pt(),ae(),le(),Fe(),de(),Of=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let r=(i,n,s)=>{let a=n.length;if(a!==i.length)throw new Error(`${s}: num dimensions != ${a}`);n.forEach((o,u)=>{if(o!==i[u])throw new Error(`${s}: dim[${u}] do not match`)})};if(e[0].dims.length>1){let i=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);r(e[1].dims,i,"Invalid input scale"),r(e[2].dims,i,"Invalid input B"),r(e[3].dims,i,"Invalid input mean"),r(e[4].dims,i,"Invalid input var")}else r(e[1].dims,[1],"Invalid input scale"),r(e[2].dims,[1],"Invalid input B"),r(e[3].dims,[1],"Invalid input mean"),r(e[4].dims,[1],"Invalid input var")},zf=(e,t)=>{let{epsilon:r,spatial:i,format:n}=t,s=e[0].dims,a=i?Pe(s[s.length-1]):1,o=n==="NHWC"&&s.length>1?a:1,u=z.size(s)/a,d=i,p=d?s.length:s,h=B("x",e[0].dataType,e[0].dims,a),m=B("scale",e[1].dataType,e[1].dims,o),_=B("bias",e[2].dataType,e[2].dims,o),y=B("inputMean",e[3].dataType,e[3].dims,o),x=B("inputVar",e[4].dataType,e[4].dims,o),S=H("y",e[0].dataType,p,a),b=()=>{let k="";if(i)k=`let cOffset = ${s.length===1?"0u":n==="NHWC"?`outputIndices[${s.length-1}] / ${a}`:"outputIndices[1]"};`;else if(n==="NCHW")k=`
            ${S.indicesSet("outputIndices","0","0")}
            let cOffset = ${S.indicesToOffset("outputIndices")};`;else{k=`var cIndices = ${m.type.indices}(0);
                       cIndices[0] = outputIndices[${s.length-1}];`;for(let T=1;T<m.rank;T++)k+=`cIndices[${T}] = outputIndices[${T}];`;k+=`let cOffset = ${m.indicesToOffset("cIndices")};`}return k},w=k=>`
  const epsilon = ${r};
  ${k.registerUniform("outputSize","u32").declareVariables(h,m,_,y,x,S)}
  ${k.mainStart()}
  ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${S.offsetToIndices(`global_idx * ${a}`)};
    ${b()}
    let scale = ${m.getByOffset("cOffset")};
    let bias = ${_.getByOffset("cOffset")};
    let inputMean = ${y.getByOffset("cOffset")};
    let inputVar = ${x.getByOffset("cOffset")};
    let x = ${h.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${S.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${i}_${a}`,inputDependencies:d?["rank","type","type","type","type"]:void 0},getShaderSource:w,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:d?[{type:12,data:u},...X(s)]:[{type:12,data:u}]})}},Rf=e=>$e(e),k3=(e,t)=>{let{inputs:r,outputCount:i}=e,n=Rf({...t,outputCount:i});if(Oe.webgpu.validateInputContent&&Of(r,n),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(zf(r,n))}}),Mf,Nf,E3,ix=L(()=>{"use strict";le(),de(),Mf=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Nf=e=>{let t=e[0].dims,r=e[0].dims[2],i=z.size(t)/4,n=e[0].dataType,s=B("input",n,t,4),a=B("bias",n,[r],4),o=B("residual",n,t,4),u=H("output",n,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)}}),getShaderSource:d=>`
  const channels = ${r}u / 4;
  ${d.declareVariables(s,a,o,u)}

  ${d.mainStart()}
    ${d.guardAgainstOutOfBoundsWorkgroupSizes(i)}
    let value = ${s.getByOffset("global_idx")}
      + ${a.getByOffset("global_idx % channels")} + ${o.getByOffset("global_idx")};
    ${u.setByOffset("global_idx","value")}
  }`}},E3=e=>{Mf(e.inputs),e.compute(Nf(e.inputs))}}),Bf,_e,T3,I3,A3,C3,O3,z3,R3,M3,N3,Df,B3,D3,L3,P3,Fn,U3,Hs,F3,V3,G3,q3,W3,H3,j3,K3,Z3,Y3,X3,Q3,J3,ey,ty,ry,iy,No,ny,Pu,Uu,sy,ay,oy,Lf,Pf,uy,ud=L(()=>{"use strict";ae(),le(),Fe(),de(),Bf=(e,t,r,i,n,s,a)=>{let o=Math.ceil(t/4),u="";typeof n=="string"?u=`${n}(a)`:u=n("a");let d=B("inputData",r,[o],4),p=H("outputData",i,[o],4),h=[{name:"vec_size",type:"u32"}];return a&&h.push(...a),`
      ${e.registerUniforms(h).declareVariables(d,p)}

  ${s??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${d.getByOffset("global_idx")};
    ${p.setByOffset("global_idx",u)}
  }`},_e=(e,t,r,i,n,s=e.dataType,a,o)=>{let u=[{type:12,data:Math.ceil(z.size(e.dims)/4)}];return a&&u.push(...a),{name:t,shaderCache:{hint:n,inputDependencies:["type"]},getShaderSource:d=>Bf(d,z.size(e.dims),e.dataType,s,r,i,o),getRunData:d=>({outputs:[{dims:e.dims,dataType:s}],dispatchGroup:{x:Math.ceil(z.size(d[0].dims)/64/4)},programUniforms:u})}},T3=e=>{e.compute(_e(e.inputs[0],"Abs","abs"))},I3=e=>{e.compute(_e(e.inputs[0],"Acos","acos"))},A3=e=>{e.compute(_e(e.inputs[0],"Acosh","acosh"))},C3=e=>{e.compute(_e(e.inputs[0],"Asin","asin"))},O3=e=>{e.compute(_e(e.inputs[0],"Asinh","asinh"))},z3=e=>{e.compute(_e(e.inputs[0],"Atan","atan"))},R3=e=>{e.compute(_e(e.inputs[0],"Atanh","atanh"))},M3=e=>$e(e),N3=(e,t)=>{let r;switch(t.to){case 10:r="vec4<f16>";break;case 1:r="vec4<f32>";break;case 12:r="vec4<u32>";break;case 6:r="vec4<i32>";break;case 9:r="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(_e(e.inputs[0],"Cast",r,void 0,t.cacheKey,t.to))},Df=e=>{let t,r,i=e.length>=2&&e[1].data!==0,n=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=i?e[1].getFloat32Array()[0]:-34028234663852886e22,r=n?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=i?e[1].getUint16Array()[0]:64511,r=n?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return $e({min:t,max:r})},B3=(e,t)=>{let r=t||Df(e.inputs),i=et(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"Clip",n=>`clamp(${n}, vec4<${i}>(uniforms.min), vec4<${i}>(uniforms.max))`,void 0,r.cacheKey,void 0,[{type:e.inputs[0].dataType,data:r.min},{type:e.inputs[0].dataType,data:r.max}],[{name:"min",type:i},{name:"max",type:i}]),{inputs:[0]})},D3=e=>{e.compute(_e(e.inputs[0],"Ceil","ceil"))},L3=e=>{e.compute(_e(e.inputs[0],"Cos","cos"))},P3=e=>{e.compute(_e(e.inputs[0],"Cosh","cosh"))},Fn=e=>$e(e),U3=(e,t)=>{let r=et(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"Elu",i=>`elu_vf32(${i})`,`
  const elu_alpha_ = ${r}(${t.alpha});

  fn elu_f32(a: ${r}) -> ${r} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${r}>) -> vec4<${r}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},Hs=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,F3=e=>{let t=et(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"Erf",r=>`erf_vf32(${r})`,Hs(t)))},V3=e=>{e.compute(_e(e.inputs[0],"Exp","exp"))},G3=e=>{e.compute(_e(e.inputs[0],"Floor","floor"))},q3=e=>{let t=et(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"Gelu",r=>`0.5 * ${r} * (1.0 + erf_vf32(${r} * 0.7071067811865475))`,Hs(t)))},W3=(e,t)=>{let r=et(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"LeakyRelu",i=>`select(leaky_relu_alpha_ * ${i}, ${i}, ${i} >= vec4<${r}>(0.0))`,`const leaky_relu_alpha_ = ${r}(${t.alpha});`,t.cacheKey))},H3=e=>{e.compute(_e(e.inputs[0],"Not",t=>`!${t}`))},j3=e=>{e.compute(_e(e.inputs[0],"Neg",t=>`-${t}`))},K3=e=>{e.compute(_e(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},Z3=e=>{let t=et(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"Relu",r=>`select(vec4<${t}>(0.0), ${r}, ${r} > vec4<${t}>(0.0))`))},Y3=e=>{e.compute(_e(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},X3=e=>$e(e),Q3=(e,t)=>{let r=et(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"HardSigmoid",i=>`max(vec4<${r}>(0.0), min(vec4<${r}>(1.0), ${t.alpha} * ${i} + vec4<${r}>(${t.beta})))`,void 0,t.cacheKey))},J3=e=>{let t=et(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"HardSwish",r=>`${r} * max(vec4<${t}>(0.0), min(vec4<${t}>(1.0), vec4<${t}>(${t}(1.0 / 6.0)) * ${r} + vec4<${t}>(0.5)))`))},ey=e=>{e.compute(_e(e.inputs[0],"Sin","sin"))},ty=e=>{e.compute(_e(e.inputs[0],"Sinh","sinh"))},ry=e=>{e.compute(_e(e.inputs[0],"Sqrt","sqrt"))},iy=e=>{e.compute(_e(e.inputs[0],"Tan","tan"))},No=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,ny=e=>{e.compute(_e(e.inputs[0],"Tanh",No))},Pu=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${No("v")};
}
`,Uu=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,sy=e=>{let t=et(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"FastGelu",Uu,Pu(t),void 0,e.inputs[0].dataType))},ay=(e,t)=>{let r=et(e.inputs[0].dataType);return e.compute(_e(e.inputs[0],"ThresholdedRelu",i=>`select(vec4<${r}>(0.0), ${i}, ${i} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${r}>(${t.alpha});`,t.cacheKey)),0},oy=e=>{e.compute(_e(e.inputs[0],"Log","log"))},Lf=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,Pf=e=>`quick_gelu_impl(${e})`,uy=(e,t)=>{let r=et(e.inputs[0].dataType);e.compute(_e(e.inputs[0],"QuickGelu",Pf,Lf(r,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),Uf,Ff,ly,nx=L(()=>{"use strict";le(),de(),ud(),Uf=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Ff=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let r=B("input",e[0].dataType,e[0].dims,4),i=B("bias",e[0].dataType,[e[0].dims[2]],4),n=H("output",e[0].dataType,t,4),s=z.size(t)/4,a=nt(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)}}),getShaderSource:o=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${o.declareVariables(r,i,n)}

  ${Hs(a)}

  ${o.mainStart()}
    ${o.guardAgainstOutOfBoundsWorkgroupSizes(s)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${n.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},ly=e=>{Uf(e.inputs),e.compute(Ff(e.inputs))}}),Vf,Gf,er,dy,cy,py,hy,fy,my,gy,yy,_y,wy,sx=L(()=>{"use strict";ae(),le(),de(),Vf=(e,t,r,i,n,s,a,o,u,d,p,h)=>{let m,_;typeof o=="string"?m=_=(w,k)=>`${o}((${w}),(${k}))`:typeof o=="function"?m=_=o:(m=o.scalar,_=o.vector);let y=H("outputData",p,i.length,4),x=B("aData",u,t.length,4),S=B("bData",d,r.length,4),b;if(n)if(s){let w=z.size(t)===1,k=z.size(r)===1,T=t.length>0&&t[t.length-1]%4===0,I=r.length>0&&r[r.length-1]%4===0;w||k?b=y.setByOffset("global_idx",_(w?`${x.type.value}(${x.getByOffset("0")}.x)`:x.getByOffset("global_idx"),k?`${S.type.value}(${S.getByOffset("0")}.x)`:S.getByOffset("global_idx"))):b=`
            let outputIndices = ${y.offsetToIndices("global_idx * 4u")};
            let offsetA = ${x.broadcastedIndicesToOffset("outputIndices",y)};
            let offsetB = ${S.broadcastedIndicesToOffset("outputIndices",y)};
            ${y.setByOffset("global_idx",_(a||T?x.getByOffset("offsetA / 4u"):`${x.type.value}(${x.getByOffset("offsetA / 4u")}[offsetA % 4u])`,a||I?S.getByOffset("offsetB / 4u"):`${S.type.value}(${S.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else b=y.setByOffset("global_idx",_(x.getByOffset("global_idx"),S.getByOffset("global_idx")));else{if(!s)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let w=(k,T,I="")=>{let A=`aData[indexA${T}][componentA${T}]`,O=`bData[indexB${T}][componentB${T}]`;return`
            let outputIndices${T} = ${y.offsetToIndices(`global_idx * 4u + ${T}u`)};
            let offsetA${T} = ${x.broadcastedIndicesToOffset(`outputIndices${T}`,y)};
            let offsetB${T} = ${S.broadcastedIndicesToOffset(`outputIndices${T}`,y)};
            let indexA${T} = offsetA${T} / 4u;
            let indexB${T} = offsetB${T} / 4u;
            let componentA${T} = offsetA${T} % 4u;
            let componentB${T} = offsetB${T} % 4u;
            ${k}[${T}] = ${I}(${m(A,O)});
          `};p===9?b=`
            var data = vec4<u32>(0);
            ${w("data",0,"u32")}
            ${w("data",1,"u32")}
            ${w("data",2,"u32")}
            ${w("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:b=`
            ${w("outputData[global_idx]",0)}
            ${w("outputData[global_idx]",1)}
            ${w("outputData[global_idx]",2)}
            ${w("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(x,S,y)}

        ${h??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${b}
      }`},Gf=(e,t,r,i,n,s,a=r.dataType)=>{let o=r.dims.map(Number),u=i.dims.map(Number),d=!z.areEqual(o,u),p=o,h=z.size(o),m=!1,_=!1,y=[d];if(d){let x=un.calcShape(o,u,!1);if(!x)throw new Error("Can't perform binary op on the given tensors");p=x.slice(),h=z.size(p);let S=z.size(o)===1,b=z.size(u)===1,w=o.length>0&&o[o.length-1]%4===0,k=u.length>0&&u[u.length-1]%4===0;y.push(S),y.push(b),y.push(w),y.push(k);let T=1;for(let I=1;I<p.length;I++){let A=o[o.length-I],O=u[u.length-I];if(A===O)T*=A;else break}T%4===0?(_=!0,m=!0):(S||b||w||k)&&(m=!0)}else m=!0;return y.push(m),{name:e,shaderCache:{hint:t+y.map(x=>x.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:x=>Vf(x,o,u,p,m,d,_,n,r.dataType,i.dataType,a,s),getRunData:()=>({outputs:[{dims:p,dataType:a}],dispatchGroup:{x:Math.ceil(h/64/4)},programUniforms:[{type:12,data:Math.ceil(z.size(p)/4)},...X(o,u,p)]})}},er=(e,t,r,i,n,s)=>{e.compute(Gf(t,n??"",e.inputs[0],e.inputs[1],r,i,s))},dy=e=>{er(e,"Add",(t,r)=>`${t}+${r}`)},cy=e=>{er(e,"Div",(t,r)=>`${t}/${r}`)},py=e=>{er(e,"Equal",{scalar:(t,r)=>`u32(${t}==${r})`,vector:(t,r)=>`vec4<u32>(${t}==${r})`},void 0,void 0,9)},hy=e=>{er(e,"Mul",(t,r)=>`${t}*${r}`)},fy=e=>{let t=B("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;er(e,"Pow",{scalar:(r,i)=>`pow_custom(${r},${i})`,vector:(r,i)=>`pow_vector_custom(${r},${i})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},my=e=>{er(e,"Sub",(t,r)=>`${t}-${r}`)},gy=e=>{er(e,"Greater",{scalar:(t,r)=>`u32(${t}>${r})`,vector:(t,r)=>`vec4<u32>(${t}>${r})`},void 0,void 0,9)},yy=e=>{er(e,"Less",{scalar:(t,r)=>`u32(${t}<${r})`,vector:(t,r)=>`vec4<u32>(${t}<${r})`},void 0,void 0,9)},_y=e=>{er(e,"GreaterOrEqual",{scalar:(t,r)=>`u32(${t}>=${r})`,vector:(t,r)=>`vec4<u32>(${t}>=${r})`},void 0,void 0,9)},wy=e=>{er(e,"LessOrEqual",{scalar:(t,r)=>`u32(${t}<=${r})`,vector:(t,r)=>`vec4<u32>(${t}<=${r})`},void 0,void 0,9)}}),qf,Wf,by,$y,ax=L(()=>{"use strict";ae(),le(),Fe(),de(),qf=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let r=0,i=e[r],n=i.dataType,s=i.dims.length;e.forEach((a,o)=>{if(o!==r){if(a.dataType!==n)throw new Error("input tensors should be one type");if(a.dims.length!==s)throw new Error("input tensors should have the same shape");a.dims.forEach((u,d)=>{if(d!==t&&u!==i.dims[d])throw new Error("non concat dimensions must match")})}})},Wf=(e,t,r,i,n=0)=>{let s=e.reduce((b,w)=>b+z.size(w.dims),0),a=new Array(e.length),o=new Array(e.length),u=new Array(e.length),d=0,p=n,h=[],m=[],_=[{type:12,data:s}];for(let b=0;b<e.length;++b)a[b]=d,o[b]=p,d+=z.size(e[b].dims),p+=e[b].dims[t],m.push(e[b].dims.length),u[b]=B(`input${b}`,i,m[b]),h.push("rank"),_.push({type:12,data:a[b]}),_.push({type:12,data:o[b]});for(let b=0;b<e.length;++b)_.push(...X(e[b].dims));_.push(...X(r));let y=H("output",i,r.length),x=u.map((b,w)=>{let k=`
        let inputOffset = ${`global_idx - uniforms.inputOffset${w}`};
        var outputIndices = ${b.offsetToIndices("inputOffset")};
        ${y.indicesGet("outputIndices",t)} += uniforms.outputAxisOffset${w};
        ${y.setByIndices("outputIndices",b.getByOffset("inputOffset"))}`;return e.length===1?k:w===0?`if (inputIndex == 0u) {${k}}`:w===e.length-1?`else {${k}}`:`else if (inputIndex == ${w}u) {${k}}`}).join(`
`),S=b=>`

  ${(()=>{b.registerUniform("outputSize","u32");for(let w=0;w<e.length;w++)b.registerUniform(`inputOffset${w}`,"u32"),b.registerUniform(`outputAxisOffset${w}`,"u32");return b.declareVariables(...u,y)})()}

  fn calculateInputIndex(global_idx: u32) -> u32 {
    ${u.slice(1).map((w,k)=>`if (global_idx < uniforms.inputOffset${k+1}) {
      return ${k}u;
    }`).join(`
`)}
    return ${e.length-1}u;
  }

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    let inputIndex = calculateInputIndex(global_idx);
    ${x}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:r,dataType:i}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:_}),getShaderSource:S}},by=(e,t)=>{let r=e.inputs,i=r[0].dims,n=z.normalizeAxis(t.axis,i.length);qf(r,n);let s=i.slice();s[n]=r.reduce((d,p)=>d+(p.dims.length>n?p.dims[n]:0),0);let a=r.filter(d=>z.size(d.dims)>0);if(a.length===0){e.output(0,s);return}let o=e.deviceLimits.maxStorageBuffersPerShaderStage-1,u=0;for(let d=0;d<a.length;d+=o){let p=a.slice(d,d+o);e.compute(Wf(p,n,s,r[0].dataType,u),{inputs:p,outputs:[0]}),u+=p.reduce((h,m)=>h+m.dims[n],0)}},$y=e=>$e({axis:e.axis})}),Ai,Ci,Oi,ld,Bi=L(()=>{"use strict";ae(),le(),Ai=(e,t,r="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${r}(uniforms.clip_min)), ${t}(${r}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${r}(uniforms.alpha) * value + ${r}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${r}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},Ci=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},Oi=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},ld=e=>{let t=(e==null?void 0:e.activation)||"";if(t==="HardSigmoid"){let[r,i]=(e==null?void 0:e.activation_params)||[.2,.5];return{activation:t,alpha:r,beta:i}}else if(t==="Clip"){let[r,i]=(e==null?void 0:e.activation_params)||[H0,j0];return{activation:t,clipMax:i,clipMin:r}}else if(t==="LeakyRelu"){let[r]=(e==null?void 0:e.activation_params)||[.01];return{activation:t,alpha:r}}return{activation:t}}}),ut,vy,dd=L(()=>{"use strict";ut=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},vy=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),xy,ox=L(()=>{"use strict";xy=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),Kn,cd,pd=L(()=>{"use strict";ae(),le(),de(),Bi(),Kn=(e,t,r,i,n)=>{let s=i-r;return`
      ${Array.from({length:r}).map((a,o)=>`
      if (${Z(t.shape,o,t.rank)} != 1) {
        ${t.indicesSet(e,o,Z(n,o+s,i))}
      } else {
        ${t.indicesSet(e,o,0)}
      }`).join("")}
`},cd=(e,t,r,i,n=!1,s)=>{let a=e[0].dims,o=e[1].dims,u=a[a.length-2],d=o[o.length-1],p=a[a.length-1],h=Pe(d),m=Pe(p),_=Pe(u),y=z.size(r)/h/_,x=e.length>2,S=i?i.slice(0,-2):r.slice(0,-2),b=[z.size(S),u,d],w=[{type:12,data:y},{type:12,data:u},{type:12,data:d},{type:12,data:p}];Ci(t,w),w.push(...X(S,a,o)),x&&w.push(...X(e[2].dims)),w.push(...X(b));let k=T=>{let I=sd("batch_dims",e[0].dataType,S.length),A=B("a",e[0].dataType,a.length,m),O=B("b",e[1].dataType,o.length,h),v=H("output",e[0].dataType,b.length,h),D=nt(v.type.tensor),P=Ai(t,v.type.value,D),q=[A,O],V="";if(x){let j=n?h:1;q.push(B("bias",e[2].dataType,e[2].dims.length,j)),V=`${n?`value += bias[col / ${j}];`:`value += ${v.type.value}(bias[row + i]);`}`}let W=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];Oi(t,W);let R=()=>{let j=`var a_data: ${A.type.value};`;for(let J=0;J<m;J++)j+=`
              let b_data${J} = b[(b_offset + (k + ${J}) * uniforms.N + col) / ${h}];`;for(let J=0;J<_;J++){j+=`a_data = a[(a_offset + (row + ${J}) * uniforms.K + k) / ${m}];`;for(let ne=0;ne<m;ne++)j+=`
            values[${J}] = fma(${O.type.value}(a_data${m===1?"":`[${ne}]`}), b_data${ne}, values[${J}]);
`}return j};return`
  ${T.registerUniforms(W).registerInternalVariables(I).declareVariables(...q,v)}
  ${T.mainStart()}
    ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${h})) * ${h};
    var index1 = global_idx / (uniforms.N / ${h});
    let stride1 = uniforms.M / ${_};
    let row = (index1 % stride1) * ${_};
    let batch = index1 / stride1;

    ${r.length===2?"":`let batch_indices = ${I.offsetToIndices("batch")};`}

    var a_indices: ${A.type.indices};
    ${Kn("a_indices",A,A.rank-2,I.rank,"batch_indices")}
    ${A.indicesSet("a_indices",A.rank-2,0)}
    ${A.indicesSet("a_indices",A.rank-1,0)}
    let a_offset = ${A.indicesToOffset("a_indices")};

    var b_indices: ${O.type.indices};
    ${Kn("b_indices",O,O.rank-2,I.rank,"batch_indices")}
    ${O.indicesSet("b_indices",O.rank-2,0)}
    ${O.indicesSet("b_indices",O.rank-1,0)}
    let b_offset = ${O.indicesToOffset("b_indices")};
    var values: array<${v.type.value}, ${_}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${m}) {
      ${R()}
    }
    for (var i = 0u; i < ${_}u; i++) {
      var value = values[i];
      ${V}
      ${P}
      let cur_indices = ${v.type.indices}(batch, row + i, col);
      let offset = ${v.indicesToOffset("cur_indices")};
      ${v.setByOffset(`offset / ${h}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${h};${m};${_};${n}`,inputDependencies:x?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:s?s(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(y/64)},programUniforms:w}),getShaderSource:k}}}),Hf,jf,Fu,Bo,Kf,Vu,Zf,sa,hd=L(()=>{"use strict";ae(),le(),de(),Bi(),pd(),dd(),Hf=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,jf=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,Fu=(e,t,r="f32",i,n=!1,s=32,a=!1,o=32)=>{let u=t[1]*e[1],d=t[0]*e[0],p=n?u:s,h=n?s:u,m=p/t[0],_=s/t[1];if(!((n&&m===4&&e[1]===4||!n&&(m===3||m===4))&&p%t[0]===0&&s%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${n} is true, innerElementSize ${m} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${m} must be 3 or 4.
  tileAWidth ${p} must be divisible by workgroupSize[0]${t[0]}. tileInner ${s} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${m}<${r}>, ${p/m}>, ${h}>;
var<workgroup> mm_Bsub: array<array<vec4<${r}>, ${d/e[0]}>, ${s}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${m};
const tileInner = ${s};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${a?"0":"i32(globalId.z)"};
  ${i?`let batchIndices = ${i.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${u};

  let num_tiles = ${a?`${Math.ceil(o/s)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${a?`i32(globalId.z) * ${o}`:"0"};

  var acc: array<vec4<${r}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${_};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${Hf(n,i)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${_}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${i?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${m===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${jf(n,m)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},Bo=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,Kf=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",Vu=(e,t,r="f32",i,n=!1,s=32,a=!1,o=32,u=!1)=>{let d=e[1]*t[1],p=e[0]*t[0],h=n?d:s,m=n?s:d;if(!(m%t[1]===0&&h%t[0]===0&&s%t[1]===0))throw new Error(`tileAHight ${m} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${h} must be divisible by workgroupSize[0]${t[0]}, tileInner ${s} must be divisible by workgroupSize[1]${t[1]}`);let _=m/t[1],y=h/t[0],x=s/t[1],S=u?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${d};
    let globalColStart = i32(workgroupId.x) * ${p};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${m}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${h}; inputCol = inputCol + ${t[0]}) {
          ${Bo(n,i)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${s}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${p}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${i?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${r}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${n?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${d};

let tileRowA = i32(localId.y) * ${_};
let tileColA = i32(localId.x) * ${y};
let tileRowB = i32(localId.y) * ${x};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${_}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${y}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${Bo(n,i)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${x}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${i?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${r}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${Kf(n)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${r}, ${h}>, ${m}>;
  var<workgroup> mm_Bsub : array<array<${r}, ${p}>, ${s}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${s};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${a?"0":"i32(globalId.z)"};
    ${i?`let batchIndices = ${i.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${a?`${Math.ceil(o/s)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${a?`i32(globalId.z) * ${o}`:"0"};

    var acc : array<array<${r}, colPerThread>, rowPerThread>;
    ${S}
  }
`},Zf=(e,t,r,i,n=!1)=>{let[s,a,o,u]=i,d=nt(i[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${s.type.indices}) -> ${ut(e,d)} {
      var value = ${ut(e,d)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${a.type.indices};
        ${Kn("aIndices",a,a.rank-2,s.rank,"batchIndices")}
        ${a.indicesSet("aIndices",a.rank-2,"u32(row)")}
        ${a.indicesSet("aIndices",a.rank-1,"u32(colIn)")}
        value = ${a.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${s.type.indices}) -> ${ut(e,d)} {
      var value = ${ut(e,d)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${o.type.indices};
        ${Kn("bIndices",o,o.rank-2,s.rank,"batchIndices")}
        ${o.indicesSet("bIndices",o.rank-2,"u32(row)")}
        ${o.indicesSet("bIndices",o.rank-1,"u32(colIn)")}
        value = ${o.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${ut(e,d)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${n?"bias[colIn]":`${ut(e,d)}(bias[row])`};`:""}
        ${r}
        ${u.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},sa=(e,t,r,i,n=!1,s)=>{let a=e[0].dims,o=e[1].dims,u=a.slice(0,-2),d=o.slice(0,-2),p=i?i.slice(0,-2):r.slice(0,-2),h=z.size(p),m=a[a.length-2],_=a[a.length-1],y=o[o.length-1],x=_%4===0&&y%4===0,S=m<=8?[4,1,1]:[4,4,1],b=[8,8,1],w=[Math.ceil(y/b[0]/S[0]),Math.ceil(m/b[1]/S[1]),Math.ceil(h/b[2]/S[2])],k=x?4:1,T=[...u,m,_/k],I=T.length,A=[...d,_,y/k],O=A.length,v=[h,m,y/k],D=[{type:6,data:m},{type:6,data:y},{type:6,data:_}];Ci(t,D),D.push(...X(p,T,A));let P=["rank","rank"],q=e.length>2;q&&(D.push(...X(e[2].dims)),P.push("rank")),D.push(...X(v));let V=W=>{let R=p.length,j=sd("batchDims",e[0].dataType,R,1),J=nt(e[0].dataType),ne=B("a",e[0].dataType,I,k),ue=B("b",e[1].dataType,O,k),ee=H("result",e[0].dataType,v.length,k),Ie=[ne,ue];if(q){let Ae=n?k:1;Ie.push(B("bias",e[2].dataType,e[2].dims.length,Ae))}let M=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];Oi(t,M);let K=nt(ee.type.tensor),Q=Ai(t,ee.type.value,K),U=Zf(k,q,Q,[j,ne,ue,ee],n);return`
  ${W.registerUniforms(M).registerInternalVariables(j).declareVariables(...Ie,ee)}
  ${U}
  ${x?Fu(S,b,J,j):Vu(S,b,J,j)}
                   `};return{name:"MatMul",shaderCache:{hint:`${S};${t.activation};${x};${n}`,inputDependencies:P},getRunData:()=>({outputs:[{dims:s?s(r):r,dataType:e[0].dataType}],dispatchGroup:{x:w[0],y:w[1],z:w[2]},programUniforms:D}),getShaderSource:V}}}),Yf,Sy,ux=L(()=>{"use strict";ae(),Mr(),de(),Bi(),dd(),ox(),hd(),Yf=(e,t,r,i,n=!1,s,a=4,o=4,u=4,d="f32")=>{let p=D=>{switch(D){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${d}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${D} is not supported.`)}},h=D=>{switch(D){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${D} is not supported.`)}},m=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,_=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,y=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",x=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",S=e?"row":"col",b=e?"col":"row",w=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${S} / outWidth;
    let outCol = ${S} % outWidth;

    let WRow = ${b} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${b} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${b} % inChannels;
    var resData = ${ut(a,d)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${y} && xCol >= 0 && xCol < ${x}) {
      ${m}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${p(a)}
    }
    return resData;`,k=e?t&&i?`
    let col = colIn * ${a};
    ${w}`:`
    let col = colIn * ${a};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${w}
    }
    return ${ut(a,d)}(0.0);`:i&&r?`
    let col = colIn * ${a};
    ${w}`:`
    let col = colIn * ${a};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${w}
    }
    return ${ut(a,d)}(0.0);`,T=e?i&&r?h(o):`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${h(o)}
    }
    return ${ut(o,d)}(0.0);`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${h(o)}
    }
    return ${ut(o,d)}(0.0);`,I=ut(u,d),A=ut(e?a:o,d),O=ut(e?o:a,d),v=Ai(s,I,d);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${A} {
      ${e?k:T}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${O} {
      ${e?T:k}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${I}) {
      let col = colIn * ${u};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${_}
      ${vy(n)}
      ${v}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},Sy=(e,t,r,i,n,s,a,o,u)=>{let d=t.format==="NHWC",p=d?e[0].dims[3]:e[0].dims[1],h=r[0],m=d?r[2]:r[3],_=d?r[1]:r[2],y=d?r[3]:r[1],x=d&&(p%4===0||p%3===0)&&y%4===0,S=d?y:m*_,b=d?m*_:y,w=[8,8,1],k=i<=8?[4,1,1]:[4,4,1],T=[Math.ceil(S/w[0]/k[0]),Math.ceil(b/w[1]/k[1]),Math.ceil(h/w[2]/k[2])];ge("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${T}`);let I=x?d&&p%4!==0?3:4:1,A=w[1]*k[1],O=w[0]*k[0],v=Math.max(w[0]*I,w[1]),D=i%A===0,P=n%O===0,q=s%v===0,V=x?[I,4,4]:[1,1,1],W=[{type:6,data:i},{type:6,data:n},{type:6,data:s},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];Ci(t,W),W.push(...X(e[0].dims,e[1].dims));let R=["rank","rank"];a&&(W.push(...X(e[2].dims)),R.push("rank")),W.push(...X(r));let j=J=>{let ne=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];Oi(t,ne);let ue=x?4:1,ee=nt(e[0].dataType),Ie=`
      fn setOutputAtIndex(flatIndex : i32, value : ${x?`vec4<${ee}>`:ee}) {
        result[flatIndex] = ${x?`vec4<${ee}>`:ee}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${x?`vec4<${ee}>`:ee}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${x?"/ 4":""}, value);
      }`,M=B("x",e[0].dataType,e[0].dims.length,I===3?1:I),K=B("w",e[1].dataType,e[1].dims.length,ue),Q=[M,K],U=H("result",e[0].dataType,r.length,ue);if(a){let Ae=B("bias",e[2].dataType,e[2].dims.length,ue);Q.push(Ae),Ie+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${x?`vec4<${ee}>`:ee} {
          return bias[coords.${d?"w":"y"}${x?"/ 4":""}];
        }`}return`
        ${xy("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${J.registerUniforms(ne).declareVariables(...Q,U)}
        ${Ie}
        ${Yf(d,D,P,q,a,t,V[0],V[1],V[2],ee)}
        ${x?Fu(k,w,ee,void 0,!d,v):Vu(k,w,ee,void 0,!d,v,!1,void 0,o)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${I};${x};${D};${P};${q};${A};${O};${v}`,inputDependencies:R},getRunData:()=>({outputs:[{dims:u?u(r):r,dataType:e[0].dataType}],dispatchGroup:{x:T[0],y:T[1],z:T[2]},programUniforms:W}),getShaderSource:j}}}),Xf,Do,Cn,Qf,Lo,Jf,ky,Ey,lx=L(()=>{"use strict";ae(),Mr(),le(),de(),Bi(),dd(),Xf=e=>{let t=1;for(let r=0;r<e.length;r++)t*=e[r];return t},Do=e=>typeof e=="number"?[e,e,e]:e,Cn=(e,t)=>t<=1?e:e+(e-1)*(t-1),Qf=(e,t,r,i=1)=>{let n=Cn(t,i);return Math.floor((e[0]*(r-1)-r+n)/2)},Lo=(e,t,r,i,n)=>{n==null&&(n=Qf(e,t[0],i[0]));let s=[0,0,0,r];for(let a=0;a<3;a++)e[a]+2*n>=t[a]&&(s[a]=Math.trunc((e[a]-t[a]+2*n)/i[a]+1));return s},Jf=(e,t,r,i,n,s,a,o,u,d)=>{let p,h,m,_;if(e==="VALID"&&(e=0),typeof e=="number"){p={top:e,bottom:e,left:e,right:e,front:e,back:e};let y=Lo([t,r,i,1],[o,u,d],1,[n,s,a],e);h=y[0],m=y[1],_=y[2]}else if(Array.isArray(e)){if(!e.every((x,S,b)=>x===b[0]))throw Error(`Unsupported padding parameter: ${e}`);p={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let y=Lo([t,r,i,1],[o,u,d],1,[n,s,a],e[0]);h=y[0],m=y[1],_=y[2]}else if(e==="SAME_UPPER"){h=Math.ceil(t/n),m=Math.ceil(r/s),_=Math.ceil(i/a);let y=(h-1)*n+o-t,x=(m-1)*s+u-r,S=(_-1)*a+d-i,b=Math.floor(y/2),w=y-b,k=Math.floor(x/2),T=x-k,I=Math.floor(S/2),A=S-I;p={top:k,bottom:T,left:I,right:A,front:b,back:w}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:p,outDepth:h,outHeight:m,outWidth:_}},ky=(e,t,r,i,n,s=!1,a="channelsLast")=>{let o,u,d,p,h;if(a==="channelsLast")[o,u,d,p,h]=e;else if(a==="channelsFirst")[o,h,u,d,p]=e;else throw new Error(`Unknown dataFormat ${a}`);let[m,,_,y,x]=t,[S,b,w]=Do(r),[k,T,I]=Do(i),A=Cn(_,k),O=Cn(y,T),v=Cn(x,I),{padInfo:D,outDepth:P,outHeight:q,outWidth:V}=Jf(n,u,d,p,S,b,w,A,O,v),W=s?m*h:m,R=[0,0,0,0,0];return a==="channelsFirst"?R=[o,W,P,q,V]:a==="channelsLast"&&(R=[o,P,q,V,W]),{batchSize:o,dataFormat:a,inDepth:u,inHeight:d,inWidth:p,inChannels:h,outDepth:P,outHeight:q,outWidth:V,outChannels:W,padInfo:D,strideDepth:S,strideHeight:b,strideWidth:w,filterDepth:_,filterHeight:y,filterWidth:x,effectiveFilterDepth:A,effectiveFilterHeight:O,effectiveFilterWidth:v,dilationDepth:k,dilationHeight:T,dilationWidth:I,inShape:e,outShape:R,filterShape:t}},Ey=(e,t,r,i,n,s)=>{let a=s==="channelsLast",o=a?e[0].dims[3]:e[0].dims[1],u=!1,d=[64,1,1],p={x:r.map((w,k)=>k)},h=[Math.ceil(Xf(p.x.map(w=>r[w]))/d[0]),1,1];ge("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${h}`);let m=u?a&&o%4!==0?3:4:1,_=z.size(r),y=[{type:12,data:_},{type:12,data:i},{type:12,data:n},{type:12,data:t.strides},{type:12,data:t.dilations}];Ci(t,y),y.push(...X(e[0].dims,e[1].dims));let x=["rank","rank"],S=e.length===3;S&&(y.push(...X(e[2].dims)),x.push("rank")),y.push(...X(r));let b=w=>{let k=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:i.length},{name:"pads",type:"u32",length:n.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];Oi(t,k);let T=u?4:1,I=nt(e[0].dataType),A=B("x",e[0].dataType,e[0].dims.length,m===3?1:m),O=B("W",e[1].dataType,e[1].dims.length,T),v=[A,O],D=H("result",e[0].dataType,r.length,T),P="";if(S){let W=B("bias",e[2].dataType,e[2].dims.length,T);v.push(W),P+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${u?`vec4<${I}>`:I} {
          return bias[${a?Z("coords",4,5):Z("coords",1,5)}${u?"/ 4":""}];
        }`}let q=ut(m,I),V=Ai(t,q,I);return`
            ${P}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${I} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${A.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${I} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${O.getByIndices("aIndices")};
            }
          ${w.registerUniforms(k).declareVariables(...v,D)}
          ${w.mainStart()}
          ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${D.offsetToIndices("global_idx")};
              let batch = ${Z("coords",0,A.rank)};
              let d2 = ${a?Z("coords",A.rank-1,A.rank):Z("coords",1,A.rank)};
              let xFRCCorner = vec3<u32>(${a?Z("coords",1,A.rank):Z("coords",2,A.rank)},
              ${a?Z("coords",2,A.rank):Z("coords",3,A.rank)},
              ${a?Z("coords",3,A.rank):Z("coords",4,A.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${a?Z("uniforms.x_shape",1,A.rank):Z("uniforms.x_shape",2,A.rank)};
              let xShapeZ = ${a?Z("uniforms.x_shape",2,A.rank):Z("uniforms.x_shape",3,A.rank)};
              let xShapeW = ${a?Z("uniforms.x_shape",3,A.rank):Z("uniforms.x_shape",4,A.rank)};
              let xShapeU = ${a?Z("uniforms.x_shape",4,A.rank):Z("uniforms.x_shape",1,A.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = ${I}(0);
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${a?`let xValues = vec4<${I}>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<${I}>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<${I}>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${a?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${a?`let xValues = vec2<${I}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<${I}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<${I}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${a?`let xValues = vec3<${I}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<${I}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<${I}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${S?"value = value + getBiasByOutputCoords(coords)":""};
              ${V}
              result[global_idx] = ${I}(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${a};${m};${S}`,inputDependencies:x},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:h[0],y:h[1],z:h[2]},programUniforms:y}),getShaderSource:b}}}),Ty,Iy,dx=L(()=>{"use strict";ae(),le(),de(),Bi(),Ty=(e,t,r,i)=>{let n=e.length>2,s=n?"value += b[output_channel];":"",a=e[0].dims,o=e[1].dims,u=t.format==="NHWC",d=u?r[3]:r[1],p=d/t.group,h=u&&p>=4?Pe(d):1,m=z.size(r)/h,_=[{type:12,data:m},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:p}];Ci(t,_),_.push(...X(a,[o[0],o[1],o[2],o[3]/h]));let y=n?["rank","rank","rank"]:["rank","rank"];_.push(...X([r[0],r[1],r[2],r[3]/h]));let x=S=>{let b=H("output",e[0].dataType,r.length,h),w=nt(b.type.tensor),k=Ai(t,b.type.value,w),T=B("x",e[0].dataType,a.length),I=B("w",e[1].dataType,o.length,h),A=[T,I];n&&A.push(B("b",e[2].dataType,e[2].dims,h));let O=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];Oi(t,O);let v=u?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${T.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${I.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${T.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${I.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${S.registerUniforms(O).declareVariables(...A,b)}

  ${S.mainStart()}
    ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${b.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${u?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${u?1:2}], outputIndices[${u?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${h} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${u?2:1}];

    var value: ${b.type.value} = ${b.type.value}(0);
    ${v}
    ${s}
    ${k}
    ${b.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${h}`,inputDependencies:y},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:_}),getShaderSource:x}},Iy=(e,t,r,i)=>{let n=e.length>2,s=Pe(r[3]),a=Pe(r[2]),o=z.size(r)/s/a,u=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/s],d=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/s],p=[r[0],r[1],r[2],r[3]/s],h=[{type:12,data:o},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];Ci(t,h),h.push(...X(u,d,p));let m=(a-1)*t.strides[1]+d[1],_=y=>{let x=H("output",e[0].dataType,p.length,s),S=nt(x.type.tensor),b=Ai(t,x.type.value,S),w=B("x",e[0].dataType,u.length,s),k=B("w",e[1].dataType,d.length,s),T=[w,k];n&&T.push(B("b",e[2].dataType,e[2].dims,s));let I=n?"value += b[output_channel];":"",A=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return Oi(t,A),`
  ${y.registerUniforms(A).declareVariables(...T,x)}
  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${a}u;
    let col = (index1 % width1) * ${a}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${w.type.value}, ${m}>;
    var values: array<${x.type.value}, ${a}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${d[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${m}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${w.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${w.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${d[1]}; w_width++) {
          let w_val = ${k.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${a}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${a}u; i++) {
      var value = values[i];
      ${I}
      ${b}
      ${x.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${s};${a};${m};${d[0]};${d[1]}`,inputDependencies:n?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:h}),getShaderSource:_}}}),em,Bs,tm,Ds,Gu,Po,rm,im,qu,cx=L(()=>{"use strict";le(),ux(),lx(),hd(),dx(),Bi(),pd(),Jr(),em=(e,t,r,i,n,s)=>{let a=e[0],o=e.slice(s?1:2,s?3:4),u=o.length,d=t[0],p=t.slice(2).map((m,_)=>m+(m-1)*(r[_]-1)),h=o.map((m,_)=>m+i[_]+i[_+u]).map((m,_)=>Math.floor((m-p[_]+n[_])/n[_]));return h.splice(0,0,a),h.splice(s?3:1,0,d),h},Bs=[2,3,1,0],tm=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],i=e[1].dims[1]*t.group;if(r!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let n=e[0].dims.length-2;if(t.dilations.length!==n)throw new Error(`dilations should be ${n}D`);if(t.strides.length!==n)throw new Error(`strides should be ${n}D`);if(t.pads.length!==n*2)throw new Error(`pads should be ${n*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},Ds=(e,t)=>{let r=e.kernelShape.slice();r.length<t[1].dims.length-2&&r.push(...Array(t[1].dims.length-2-r.length).fill(0));for(let s=2;s<t[1].dims.length;++s)r[s-2]===0&&(r[s-2]=t[1].dims[s]);let i=e.pads.slice();ia.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,r,i,e.format==="NHWC",e.autoPad);let n=Object.assign({},e);return Object.assign(n,{kernelShape:r,pads:i}),n},Gu=e=>{let t=ld(e),r=e.format,i=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],n=e.dilations,s=e.group,a=e.kernel_shape,o=e.pads,u=e.strides,d=e.w_is_const();return{autoPad:i,format:r,dilations:n,group:s,kernelShape:a,pads:o,strides:u,wIsConst:d,...t,cacheKey:`${e.format};${t.activation};`}},Po=(e,t,r,i)=>{let n=r.format==="NHWC",s=em(t[0].dims,t[1].dims,r.dilations,r.pads,r.strides,n);if(r.group!==1){let A=[t[0]];if(n){let O=e.kernelCustomData.wT??e.compute(Rt(t[1],Bs),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=O),A.push(O)}else A.push(t[1]);t.length===3&&A.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&n&&t[1].dims[0]===r.group&&t[1].dims[1]===1&&r.dilations[0]===1&&r.dilations[1]===1?e.compute(Iy(A,r,s,i),{inputs:A}):e.compute(Ty(A,r,s,i),{inputs:A});return}let a=t.length===3,o=t[0].dims[n?1:2],u=t[0].dims[n?2:3],d=t[0].dims[n?3:1],p=t[1].dims[2],h=t[1].dims[3],m=s[n?1:2],_=s[n?2:3],y=s[n?3:1],x=n&&p===o&&h===u&&r.pads[0]===0&&r.pads[1]===0;if(x||p===1&&h===1&&r.dilations[0]===1&&r.dilations[1]===1&&r.strides[0]===1&&r.strides[1]===1&&r.pads[0]===0&&r.pads[1]===0){let A=s[0],O,v,D,P=[];if(n){let W=e.kernelCustomData.wT??e.compute(Rt(t[1],Bs),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];if(r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=W),x){let R=o*u*d;O=t[0].reshape([1,A,R]),v=W.reshape([1,R,y]),D=[1,A,y]}else O=t[0].reshape([A,o*u,d]),v=W.reshape([1,d,y]),D=[A,m*_,y];P.push(O),P.push(v)}else O=t[0].reshape([A,d,o*u]),v=t[1].reshape([1,y,d]),D=[A,y,m*_],P.push(v),P.push(O);a&&P.push(t[2]);let q=D[2],V=P[0].dims[P[0].dims.length-1];q<8&&V<8?e.compute(cd(P,r,s,D,n,i),{inputs:P}):e.compute(sa(P,r,s,D,n,i),{inputs:P});return}let S=!0,b=e.kernelCustomData.wT??e.compute(Rt(t[1],Bs),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=b);let w=[t[0],b];a&&w.push(t[2]);let k=n?m*_:y,T=n?y:m*_,I=p*h*d;e.compute(Sy(w,r,s,k,T,I,a,S,i),{inputs:w})},rm=(e,t)=>{let r=t.format==="NHWC",i=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&i.push(e.inputs[2]);let n=[0,t.pads[0],0,t.pads[1]],s=[1].concat(t.strides),a=[1].concat(t.dilations),o=[1].concat(t.kernelShape),u=Ds({...t,pads:n,strides:s,dilations:a,kernelShape:o},i);Po(e,i,u,d=>r?[d[0],d[2],d[3]]:[d[0],d[1],d[3]])},im=(e,t,r)=>{let i=r.format==="NHWC"?"channelsLast":"channelsFirst",n=Ds(r,t),s=r.autoPad==="NOTSET"?r.pads:r.autoPad,a=ky(t[0].dims,t[1].dims,r.strides,r.dilations,s,!1,i);e.compute(Ey(t,n,a.outShape,[a.filterDepth,a.filterHeight,a.filterWidth],[a.padInfo.front,a.padInfo.top,a.padInfo.left],i))},qu=(e,t)=>{if(tm(e.inputs,t),e.inputs[0].dims.length===3)rm(e,t);else if(e.inputs[0].dims.length===5)im(e,e.inputs,t);else{let r=Ds(t,e.inputs);Po(e,e.inputs,r)}}}),Ay,px=L(()=>{"use strict";ae(),Mr(),le(),de(),Ay=(e,t,r)=>{let i=e.length>2,n=t.outputShape,s=t.format==="NHWC",a=t.group,o=e[1].dims,u=o[2]/a,d=o[3],p=s?Pe(u):1,h=s&&d===1&&u>=4,m=h?Math.floor(u/4)*4:Math.floor(u/p)*p,_=u-m,y=s?Pe(d):1,x=s?d===1?p:y:1,S=z.size(n)/y,b=[Math.ceil(S/64),1,1];ge("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${b}`);let w=["rank","rank"],k=[t.strides[0],t.strides[1]],T=[t.kernelShape[s?1:2],t.kernelShape[s?2:3]],I=[t.dilations[0],t.dilations[1]],A=[T[0]+(t.dilations[0]<=1?0:(t.kernelShape[s?1:2]-1)*(t.dilations[0]-1)),T[1]+(t.dilations[1]<=1?0:(t.kernelShape[s?2:3]-1)*(t.dilations[1]-1))],O=[A[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),A[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],v=[{type:12,data:S},{type:12,data:k},{type:12,data:T},{type:12,data:I},{type:12,data:A},{type:6,data:O},{type:12,data:m},{type:12,data:u},{type:12,data:d},...X(e[0].dims,e[1].dims)];i&&(v.push(...X(e[2].dims)),w.push("rank")),v.push(...X(n));let D=P=>{let q=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:k.length},{name:"filter_dims",type:"u32",length:T.length},{name:"dilations",type:"u32",length:T.length},{name:"effective_filter_dims",type:"u32",length:A.length},{name:"pads",type:"i32",length:O.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],V=nt(e[0].dataType),W=s?1:2,R=s?2:3,j=s?3:1,J=B("W",e[1].dataType,e[1].dims.length,x),ne=B("Dy",e[0].dataType,e[0].dims.length,p),ue=[ne,J];i&&ue.push(B("bias",e[2].dataType,[n[j]].length,y));let ee=H("result",e[0].dataType,n.length,y),Ie=()=>{let Q="";if(h)p===4?Q+=`
        let xValue = ${ne.getByOffset("x_offset")};
        let wValue = ${J.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:p===2?Q+=`
          dotProd = dotProd + dot(vec4<${V}>(${ne.getByOffset("x_offset")}, ${ne.getByOffset("x_offset + 1u")}), vec4<${V}>(${J.getByOffset("w_offset")}, ${J.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:p===1&&(Q+=`
          dotProd = dotProd + dot(vec4<${V}>(${ne.getByOffset("x_offset")}, ${ne.getByOffset("x_offset + 1u")}, ${ne.getByOffset("x_offset + 2u")}, ${ne.getByOffset("x_offset + 3u")}), vec4<${V}>(${J.getByOffset("w_offset")}, ${J.getByOffset("w_offset + 1u")}, ${J.getByOffset("w_offset + 2u")}, ${J.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(Q+=`
                  let xValue = ${s?ne.getByOffset(`${ne.indicesToOffset(`${ne.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${p}`):ne.get("batch","inputChannel","idyR","idyC")};
        `,p===1)Q+=`
          let w_offset = ${J.indicesToOffset(`${J.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${J.getByOffset(`w_offset / ${x}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let U=0;U<p;U++)Q+=`
            let wValue${U} = ${J.getByOffset(`${J.indicesToOffset(`${J.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${U}, wOutChannel)`)} / ${x}`)};
            dotProd = dotProd + xValue[${U}] * wValue${U};`;return Q},M=()=>{if(_===0)return"";if(!h)throw new Error(`packInputAs4 ${h} is not true.`);let Q="";if(p===1){Q+="dotProd = dotProd";for(let U=0;U<_;U++)Q+=`
            + ${ne.getByOffset(`x_offset + ${U}`)} * ${J.getByOffset(`w_offset + ${U}`)}`;Q+=";"}else if(p===2){if(_!==2)throw new Error(`Invalid inputChannelsRemainder ${_}.`);Q+=`
          let xValue = ${ne.getByOffset("x_offset")};
          let wValue = ${J.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return Q},K=`
            let outputIndices = ${ee.offsetToIndices(`global_idx * ${y}`)};
            let batch = ${ee.indicesGet("outputIndices",0)};
            let d1 = ${ee.indicesGet("outputIndices",j)};
            let r = ${ee.indicesGet("outputIndices",W)};
            let c = ${ee.indicesGet("outputIndices",R)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${ee.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${V}(dyRCorner) + ${V}(wR)) / ${V}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${V}(uniforms.Dy_shape[${W}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${V}(dyCCorner) + ${V}(wC)) / ${V}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${V}(uniforms.Dy_shape[${R}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${h?`
                var x_offset = ${ne.indicesToOffset(`${ne.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${p};
                var w_offset = ${J.indicesToOffset(`${J.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${x};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${h?4:p}) {
                  ${Ie()}
                  inputChannel = inputChannel + ${h?4:p};
                }
                ${M()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${i?` + bias[d1 / ${y}]`:""};
            ${ee.setByOffset("global_idx","value")};
          `;return`
    ${P.registerUniforms(q).declareVariables(...ue,ee)}
      ${P.mainStart()}
      ${P.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${K}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${p}${x}${y}${h}${_}`,inputDependencies:w},getRunData:()=>({dispatchGroup:{x:b[0],y:b[1],z:b[2]},outputs:[{dims:r?r(n):n,dataType:e[0].dataType}],programUniforms:v}),getShaderSource:D}}}),nm,sm,am,Uo,Cy,om,Fo,um,Oy,hx=L(()=>{"use strict";px(),Bi(),Jr(),nm=(e,t,r,i,n,s)=>(e-1)*t+r+(i-1)*n+1-s,sm=(e,t,r,i,n)=>{let s=Math.floor(e/2);t==="SAME_UPPER"?(r[i]=s,r[n]=e-s):t==="SAME_LOWER"&&(r[i]=e-s,r[n]=s)},am=(e,t,r,i,n,s,a,o,u,d)=>{let p=e.length-2,h=d.length===0;u.length<p&&u.push(...Array(p-u.length).fill(0));let m=e[0],_=t[o?3:1]*n;for(let y=0,x=e.length-p-(o?1:0);y<p;++y,++x){let S=e[x],b=h?S*a[y]:d[y],w=nm(S,a[y],s[y],t[x],r[y],b);sm(w,i,s,y,y+p),h&&d.push(a[y]*(S-1)+u[y]+(t[x]-1)*r[y]+1-s[y]-s[y+p])}d.splice(0,0,m),d.splice(o?3:1,0,_)},Uo=(e,t)=>{let r=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((h,m)=>h*m,1)===0){r.length=0;for(let h=2;h<t[1].dims.length;++h)r.push(t[1].dims[h])}let i=e.format==="NHWC";r.splice(0,0,t[1].dims[0]),r.splice(i?3:1,0,t[1].dims[1]);let n=e.pads.slice(),s=e.outputShape.slice(),a=e.outputPadding.slice(),o=t[0].dims,u=e.dilations.slice();if(u.reduce((h,m)=>h+m,0)===0){let h=t[0].dims.length-2;u=new Array(h).fill(1)}let d=e.strides.slice();if(d.reduce((h,m)=>h+m,0)===0){let h=t[0].dims.length-2;d=new Array(h).fill(1)}am(o,r,u,e.autoPad,e.group,n,d,i,a,s);let p=Object.assign({},e);return Object.assign(p,{kernelShape:r,pads:n,outputPadding:a,outputShape:s,dilations:u,strides:d}),p},Cy=e=>{let t=ld(e),r=e.format,i=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],n=e.dilations,s=e.group??1,a=e.kernelShape,o=e.pads,u=e.strides,d=e.wIsConst(),p=e.outputPadding,h=e.outputShape;return{autoPad:i,format:r,dilations:n,group:s,kernelShape:a,outputPadding:p,outputShape:h,pads:o,strides:u,wIsConst:d,...t,cacheKey:`${e.format};${t.activation};`}},om=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],i=e[1].dims[0];if(r!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let n=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==n))throw new Error("invalid bias");let s=e[0].dims.length-2;if(t.dilations.reduce((a,o)=>a+o,0)>0&&t.dilations.length!==s)throw new Error(`dilations should be ${s}D`);if(t.strides.reduce((a,o)=>a+o,0)>0&&t.strides.length!==s)throw new Error(`strides should be ${s}D`);if(t.pads.reduce((a,o)=>a+o,0)>0&&t.pads.length!==s*2)throw new Error(`pads should be ${s*2}D`);if(t.outputPadding.length!==s&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${s}D`);if(t.kernelShape.reduce((a,o)=>a+o,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},Fo=(e,t,r,i)=>{let n=e.kernelCustomData.wT??e.compute(Rt(t[1],[2,3,0,1]),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=n);let s=[t[0],n];t.length===3&&s.push(t[2]),e.compute(Ay(s,r,i),{inputs:s})},um=(e,t)=>{let r=t.format==="NHWC",i=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&i.push(e.inputs[2]);let n=t.kernelShape;(n.length===0||n[0]===0)&&(n=[e.inputs[1].dims[2]]);let s=t.dilations;(s.length===0||s[0]===0)&&(s=[1]);let a=t.strides;(a.length===0||a[0]===0)&&(a=[1]);let o=t.pads;o.length===0&&(o=[0,0]),o=[0,o[0],0,o[1]],a=[1].concat(a),s=[1].concat(s),n=[1].concat(n);let u=t.outputPadding;u=[0].concat(u);let d=Uo({...t,pads:o,strides:a,dilations:s,kernelShape:n,outputPadding:u},i);Fo(e,i,d,p=>r?[p[0],p[2],p[3]]:[p[0],p[1],p[3]])},Oy=(e,t)=>{if(om(e.inputs,t),e.inputs[0].dims.length===3)um(e,t);else{let r=Uo(t,e.inputs);Fo(e,e.inputs,r)}}}),lm,zy,Ry,fx=L(()=>{"use strict";ae(),le(),Fe(),de(),lm=(e,t,r,i)=>{let n=z.size(t),s=t.length,a=B("input",e,s),o=H("output",e,s),u=r.dataType===6?r.getInt32Array()[0]:Number(r.getBigInt64Array()[0]),d=z.normalizeAxis(u,s),p=h=>{let m=` i32(${a.indicesGet("inputIndices","uniforms.axis")}) `,_=Z("uniforms.input_shape","uniforms.axis",s),y=i.reverse?m+(i.exclusive?" + 1":""):"0",x=i.reverse?_:m+(i.exclusive?"":" + 1");return`
                ${h.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(a,o)}
                ${h.mainStart()}
                  ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${o.offsetToIndices("global_idx")};
                  var sum = ${o.type.value}(0);
                  let first : i32 = ${y};
                  let last : i32 = ${x};
                  for (var i : i32 = first; i < last; i++) {
                    ${a.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${a.getByIndices("inputIndices")};
                  }
                  ${o.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:i.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:[{type:12,data:n},{type:12,data:d},...X(t,t)]}),getShaderSource:p}},zy=(e,t)=>{let r=e.inputs[0].dims,i=e.inputs[0].dataType,n=e.inputs[1];e.compute(lm(i,r,n,t),{inputs:[0]})},Ry=e=>{let t=e.exclusive===1,r=e.reverse===1;return $e({exclusive:t,reverse:r})}}),dm,cm,pm,My,Ny,mx=L(()=>{"use strict";ae(),le(),Fe(),de(),dm=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},cm=(e,t,r,i)=>{let n=[];n.push(`fn perm(i: ${i.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`);for(let s=0;s<t;++s)n.push(r.indicesSet("a",e[s],`i[${s}]`));return n.push("return a;}"),n.join(`
`)},pm=(e,t)=>{let r,i,n,s,a,o,u=t.format==="NHWC",d=t.blocksize,p=t.mode==="DCR";u?([r,i,n,s]=e.dims,a=p?[r,i,n,d,d,s/d**2]:[r,i,n,s/d**2,d,d],o=p?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([r,i,n,s]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],a=p?[r,d,d,s/d**2,i,n]:[r,s/d**2,d,d,i,n],o=p?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let h=e.reshape(a),m=h.dims.length,_=e.dataType,y=B("a",_,m),x=H("output",_,m),S=b=>`
  ${b.registerUniform("output_size","u32").declareVariables(y,x)}

  ${cm(o,m,y,x)}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${x.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${x.setByOffset("global_idx",y.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:b=>{let w=u?[r,i*d,n*d,s/d**2]:[r,s/d**2,i*d,n*d],k=z.size(w),T=h.dims,I=z.sortBasedOnPerm(T,o);return{outputs:[{dims:w,dataType:b[0].dataType}],dispatchGroup:{x:Math.ceil(k/64)},programUniforms:[{type:12,data:k},...X(T,I)]}},getShaderSource:S}},My=(e,t)=>{dm(e.inputs),e.compute(pm(e.inputs[0],t))},Ny=e=>$e({blocksize:e.blocksize,mode:e.mode,format:e.format})}),Er,On,Ls,Vo,Fr,hm,fm,mm,Go,qo,Wo,gm,ym,Ho,_m,By,Dy,gx=L(()=>{"use strict";ae(),le(),Fe(),de(),Er=256,On=512,Ls=2*Math.PI,Vo=e=>{let t=[],r=e;for(let i of[4,2,3,5])for(;r%i===0;)t.push(i),r/=i;return r===1?t:void 0},Fr=e=>{let t=e.toPrecision(9);return/[.eE]/.test(t)?t:`${t}.0`},hm=(e,t,r,i,n)=>{let s=r/e,a=On-i,o=d=>`smem[${a}u + base + ${d*t}u]`,u=`  for (var t = local_idx; t < ${s}u; t += ${Er}u) {
`;u+=`    let twiddleIndex = t % ${t}u;
    let angleUnit = f32(twiddleIndex);
`,u+=`    var leg: array<vec2<f32>, 5>;
`;for(let d=0;d<e;d++){let p=`${i}u + t + ${d*s}u`;if(d===0)u+=`    leg[0] = smem[${p}];
`;else{let h=n*Ls*d/(e*t);u+=`    { let a = ${Fr(h)} * angleUnit; leg[${d}] = cmul(smem[${p}], vec2<f32>(cos(a), sin(a))); }
`}}if(u+=`    let base = (t / ${t}u) * ${t*e}u + twiddleIndex;
`,e===2)u+=`    ${o(0)} = leg[0] + leg[1];
    ${o(1)} = leg[0] - leg[1];
`;else if(e===4){let d=n<0?"vec2<f32>(oddDiff.y, -oddDiff.x)":"vec2<f32>(-oddDiff.y, oddDiff.x)";u+=`    let evenSum = leg[0] + leg[2]; let evenDiff = leg[0] - leg[2];
`,u+=`    let oddSum = leg[1] + leg[3]; let oddDiff = leg[1] - leg[3];
`,u+=`    let oddRot = ${d};
`,u+=`    ${o(0)} = evenSum + oddSum;
    ${o(1)} = evenDiff + oddRot;
`,u+=`    ${o(2)} = evenSum - oddSum;
    ${o(3)} = evenDiff - oddRot;
`}else for(let d=0;d<e;d++){let p=["leg[0]"];for(let h=1;h<e;h++){let m=n*Ls*(h*d)/e,_=Fr(Math.cos(m)),y=Fr(Math.sin(m));p.push(`vec2<f32>(leg[${h}].x*${_} - leg[${h}].y*${y}, leg[${h}].x*${y} + leg[${h}].y*${_})`)}u+=`    ${o(d)} = ${p.join(" + ")};
`}return`${u}  }
  workgroupBarrier();
`},fm=(e,t,r)=>{let i="",n=1,s=0;for(let a of e)i+=hm(a,n,t,s,r),n*=a,s=On-s;return{code:i,resultOffset:s}},mm=(e,t,r,i,n)=>{let s=e.dims,a=s.length,o=s[a-1],u=s[t],d=r&&i?(u-1)*2:u;n!==void 0&&(d=n);let p=r&&i?1:2,h=i&&!r?Math.floor(d/2)+1:d,m=s.slice();m[t]=h,m[a-1]=p;let _=1;for(let x=t+1;x<a-1;x++)_*=s[x];let y=z.size(s)/o/u;return{dataType:e.dataType,outputDims:m,length:d,signalLength:u,inner:_,batch:y,inputComponents:o,outputComponents:p,outputLength:h,inverse:r,onesided:i}},Go=(e,t)=>[t,e.length,e.inputComponents,e.outputComponents,e.inverse,e.onesided].join(";"),qo=e=>[{type:12,data:e.batch},{type:12,data:e.signalLength},{type:12,data:e.inner},{type:12,data:e.outputLength}],Wo=(e,t,r)=>e.registerUniform("batch","u32").registerUniform("signalLength","u32").registerUniform("inner","u32").registerUniform("outputLength","u32").declareVariables(t,r),gm=e=>{let{dataType:t,length:r,inputComponents:i,outputComponents:n,inverse:s,onesided:a}=e,o=et(t),u=s?1:-1,d=s?1/r:1,p=Vo(r),h=m=>{let _=B("x",t,[1]),y=H("y",t,[1]),x=I=>{let A=`inBase + (${I}) * uniforms.inner * ${i}u`,O=`f32(${_.getByOffset(A)})`,v=i===2?`f32(${_.getByOffset(`${A} + 1u`)})`:"0.0";return`vec2<f32>(${O}, ${v})`},S;if(s&&a){let I=Math.floor(r/2)+1,A=r%2===0?`select(provided, provided - 1u, provided == ${I}u)`:"provided";S=`
    let provided = min(uniforms.signalLength, ${I}u);
    for (var i = local_idx; i < ${r}u; i += ${Er}u) {
      if (i < provided) { smem[i] = ${x("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();
    for (var k = local_idx + 1u; k < ${A}; k += ${Er}u) {
      let h = smem[k];
      smem[${r}u - k] = vec2<f32>(h.x, -h.y);
    }
    workgroupBarrier();`}else S=`
    let loadCount = min(uniforms.signalLength, ${r}u);
    for (var i = local_idx; i < ${r}u; i += ${Er}u) {
      if (i < loadCount) { smem[i] = ${x("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();`;let{code:b,resultOffset:w}=fm(p,r,u),k=d===1?`smem[${w}u + i]`:`smem[${w}u + i] * ${Fr(d)}`,T=n===2?y.setByOffset("off + 1u",`${o}(v.y)`):"";return`
  ${Wo(m,_,y)}
  var<workgroup> smem: array<vec2<f32>, ${2*On}>;
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${m.mainStart(Er)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${i}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${n}u;
    ${S}
${b}    for (var i = local_idx; i < uniforms.outputLength; i += ${Er}u) {
      let v = ${k};
      let off = outBase + i * uniforms.inner * ${n}u;
      ${y.setByOffset("off",`${o}(v.x)`)}
      ${T}
    }
  }`};return{name:"DFT",shaderCache:{hint:Go(e,"fft"),inputDependencies:["type"]},getShaderSource:h,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:qo(e),dispatchGroup:{x:e.batch}})}},ym=e=>{let{dataType:t,length:r,inputComponents:i,outputComponents:n,inverse:s,onesided:a}=e,o=et(t),u=s?1:-1,d=s?1/r:1,p=h=>{let m=B("x",t,[1]),_=H("y",t,[1]),y=k=>{let T=`inBase + (${k}) * uniforms.inner * ${i}u`,I=`f32(${m.getByOffset(T)})`,A=i===2?`f32(${m.getByOffset(`${T} + 1u`)})`:"0.0";return`vec2<f32>(${I}, ${A})`},x=s&&a?`fn spectrum(inBase: u32, k: u32) -> vec2<f32> {
    let provided = min(uniforms.signalLength, ${Math.floor(r/2)+1}u);
    if (k < provided) { return ${y("k")}; }
    let m = ${r}u - k;
    if (m < provided) {
      let h = ${y("m")};
      return vec2<f32>(h.x, -h.y);
    }
    return vec2<f32>(0.0, 0.0);
  }`:`fn spectrum(inBase: u32, n: u32) -> vec2<f32> {
    if (n < uniforms.signalLength) { return ${y("n")}; }
    return vec2<f32>(0.0, 0.0);
  }`,S=`
      let angle = ${Fr(u*Ls)} * f32(knMod) / ${Fr(r)};
      acc += cmul(spectrum(inBase, n), vec2<f32>(cos(angle), sin(angle)));
      knMod += k;
      if (knMod >= ${r}u) { knMod -= ${r}u; }`,b=n===2?_.setByOffset("off + 1u",`${o}(v.y)`):"",w=d===1?"acc":`acc * ${Fr(d)}`;return`
  ${Wo(h,m,_)}
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${x}
  ${h.mainStart(Er)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${i}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${n}u;
    for (var k = local_idx; k < uniforms.outputLength; k += ${Er}u) {
      var acc = vec2<f32>(0.0, 0.0);
      var knMod = 0u;
      for (var n = 0u; n < ${r}u; n++) {${S}
      }
      let v = ${w};
      let off = outBase + k * uniforms.inner * ${n}u;
      ${_.setByOffset("off",`${o}(v.x)`)}
      ${b}
    }
  }`};return{name:"DFT",shaderCache:{hint:Go(e,"direct"),inputDependencies:["type"]},getShaderSource:p,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:qo(e),dispatchGroup:{x:e.batch}})}},Ho=e=>{if(!e||e.dataType===0)return;if(z.size(e.dims)!==1)throw new Error("DFT optional scalar inputs must have exactly 1 element.");if(e.dataType===6)return e.getInt32Array()[0];let t=Number(e.getBigInt64Array()[0]);if(!Number.isSafeInteger(t))throw new Error("DFT optional scalar inputs are out of JavaScript safe integer range.");return t},_m=e=>{if(!e||e.length<1)throw new Error("DFT requires at least 1 input.");let t=e[0].dims;if(t.length<2)throw new Error("DFT input must have at least 2 dimensions.");let r=t[t.length-1];if(r!==1&&r!==2)throw new Error("DFT input's innermost dimension must be 1 (real) or 2 (complex).")},By=(e,t)=>{_m(e.inputs);let r=e.inputs[0],i=r.dims.length,n=t.inverse!==0,s=t.onesided!==0,a=Ho(e.inputs[1]);if(a!==void 0&&a<=0)throw new Error("dft_length must be greater than zero.");let o=z.normalizeAxis(Ho(e.inputs[2])??t.axis,i);if(o===i-1)throw new Error("DFT axis must refer to a signal dimension, not the innermost (real/imaginary) dimension.");if(n&&s&&r.dims[i-1]!==2)throw new Error("Inverse one-sided DFT (IRFFT) requires complex-valued input (innermost dimension 2).");let u=mm(r,o,n,s,a);if(u.length<=0)throw new Error(`Invalid DFT length: ${u.length}`);let d=u.length<=On&&Vo(u.length)!==void 0?gm(u):ym(u);e.compute(d,{inputs:[0]})},Dy=e=>$e({axis:e.axis??1,inverse:e.inverse??0,onesided:e.onesided??0})}),Ps,zn,jo,wm,bm,$m,vm,Ko,xm,Ly,Py,yx=L(()=>{"use strict";ae(),le(),Fe(),de(),Ps="[a-zA-Z]|\\.\\.\\.",zn="("+Ps+")+",jo="^"+zn+"$",wm="("+zn+",)*"+zn,bm="^"+wm+"$",$m=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let r=this.symbolToIndices.get(e);r===void 0?r=[t]:r.push(t),this.symbolToIndices.set(e,r)}},vm=class{constructor(e,t){var n;this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[r,i]=t.includes("->")?t.split("->",2):[t,""];if(!r.match(RegExp(bm)))throw new Error("Invalid LHS term");if(r.split(",").forEach((s,a)=>{let o=e[a].dims.slice();if(!s.match(RegExp(jo)))throw new Error("Invalid LHS term");let u=this.processTerm(s,!0,o,a);this.lhs.push(u)}),i==="")i+=[...this.symbolToInfo.entries()].filter(([s,a])=>a.count===1||s==="...").map(([s])=>s).join("");else if(!i.match(RegExp(zn)))throw new Error("Invalid RHS");(n=i.match(RegExp(Ps,"g")))==null||n.forEach(s=>{if(s==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let a=this.symbolToInfo.get(s);if(a===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(a.dimValue)}}),this.rhs=this.processTerm(i,!1,this.outputDims)}addSymbol(e,t,r){let i=this.symbolToInfo.get(e);if(i!==void 0){if(i.dimValue!==t&&i.count!==1)throw new Error("Dimension mismatch");i.count++,i.inputIndices.push(r)}else i={count:1,dimValue:t,inputIndices:[r]};this.symbolToInfo.set(e,i)}processTerm(e,t,r,i=-1){let n=r.length,s=!1,a=[],o=0;if(!e.match(RegExp(jo))&&!t&&e!=="")throw new Error("Invalid LHS term");let u=e.match(RegExp(Ps,"g")),d=new $m(i);return u==null||u.forEach((p,h)=>{if(p==="..."){if(s)throw new Error("Only one ellipsis is allowed per input term");s=!0;let m=n-u.length+1;if(m<0)throw new Error("Ellipsis out of bounds");if(a=r.slice(o,o+m),this.hasEllipsis){if(this.ellipsisDims.length!==a.length||this.ellipsisDims.toString()!==a.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=a;else throw new Error("Ellipsis must be specified in the LHS");for(let _=0;_<a.length;_++){let y=String.fromCharCode(48+_);d.addSymbol(y,h+_),this.addSymbol(y,r[o++],i)}}else d.addSymbol(p,h+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(p,r[o++],i)}),d}},Ko=e=>e+"_max",xm=(e,t,r,i)=>{let n=e.map(d=>d.length).map((d,p)=>B(`input${p}`,t,d)),s=z.size(i),a=H("output",t,i.length),o=[...r.symbolToInfo.keys()].filter(d=>!r.rhs.symbolToIndices.has(d)),u=d=>{let p=[],h="var prod = 1.0;",m="var sum = 0.0;",_="sum += prod;",y=[],x=[],S=[],b=[],w=r.symbolToInfo.size===r.rhs.symbolToIndices.size;r.symbolToInfo.forEach((T,I)=>{var A;if(r.rhs.symbolToIndices.has(I)){let O=(A=r.rhs.symbolToIndices.get(I))==null?void 0:A[0];O!==void 0&&r.lhs.forEach((v,D)=>{if(T.inputIndices.includes(D)){let P=v.symbolToIndices.get(I);if(P===void 0)throw new Error("Invalid symbol error");P.forEach(q=>{p.push(`${n[D].indicesSet(`input${D}Indices`,q,a.indicesGet("outputIndices",O))}`)})}})}else r.lhs.forEach((O,v)=>{if(T.inputIndices.includes(v)){let D=O.symbolToIndices.get(I);if(D===void 0)throw new Error("Invalid symbol error");D.forEach(P=>{y.push(`${n[v].indicesSet(`input${v}Indices`,P,`${I}`)}`)}),b.push(`prod *= ${n[v].getByIndices(`input${v}Indices`)};`)}}),x.push(`for(var ${I}: u32 = 0; ${I} < uniforms.${Ko(I)}; ${I}++) {`),S.push("}")});let k=w?[...p,`let sum = ${n.map((T,I)=>T.getByIndices(`input${I}Indices`)).join(" * ")};`]:[...p,m,...x,...y,h,...b,_,...S];return`
            ${d.registerUniforms(o.map(T=>({name:`${Ko(T)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...n,a)}

            ${d.mainStart()}
            ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${a.offsetToIndices("global_idx")};
            ${n.map((T,I)=>`var input${I}Indices: ${n[I].type.indices};`).join(`
`)}
            ${k.join(`
`)};
            ${a.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:r.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let d=o.filter(h=>r.symbolToInfo.has(h)).map(h=>{var m;return{type:12,data:((m=r.symbolToInfo.get(h))==null?void 0:m.dimValue)||0}});d.push({type:12,data:s});let p=e.map((h,m)=>[...X(h)]).reduce((h,m)=>h.concat(m),d);return p.push(...X(i)),{outputs:[{dims:i,dataType:t}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:p}},getShaderSource:u}},Ly=(e,t)=>{let r=new vm(e.inputs,t.equation),i=r.outputDims,n=e.inputs.map((s,a)=>s.dims);e.compute(xm(n,e.inputs[0].dataType,r,i))},Py=e=>{let t=e.equation.replace(/\s+/g,"");return $e({equation:t})}}),Sm,Zo,km,Em,Uy,_x=L(()=>{"use strict";ae(),le(),de(),Sm=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),i=r.length<t.length?0:r.length-t.length,n=t.length<r.length?0:t.length-r.length;for(;i<r.length&&n<t.length;++i,++n)if(r[i]!==t[n]&&r[i]!==1&&t[n]!==1)throw new Error("Expand requires shape to be broadcastable to input")},Zo=(e,t)=>{let r=e.length-t.length,i=[];for(let n=0;n<r;++n)i.push(e[n]);for(let n=0;n<t.length;++n)i.push(t[n]===1?e[n+r]:t[n]);return i},km=(e,t)=>e.length>t.length?Zo(e,t):Zo(t,e),Em=e=>{let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),i=km(t,r),n=e[0].dataType,s=n===9||z.size(t)===1,a=n===9||t.length>0&&t[t.length-1]%4===0?4:1,o=s||i.length>0&&i[i.length-1]%4===0?4:1,u=Math.ceil(z.size(i)/o),d=h=>{let m=B("input",n,t.length,a),_=H("output",n,i.length,o),y;if(n===9){let x=(S,b,w="")=>`
          let outputIndices${b} = ${_.offsetToIndices(`outputOffset + ${b}u`)};
          let offset${b} = ${m.broadcastedIndicesToOffset(`outputIndices${b}`,_)};
          let index${b} = offset${b} / 4u;
          let component${b} = offset${b} % 4u;
          ${S}[${b}] = ${w}(${m.getByOffset(`index${b}`)}[component${b}]);
        `;y=`
        let outputOffset = global_idx * ${o};
        var data = vec4<u32>(0);
        ${x("data",0,"u32")}
        ${x("data",1,"u32")}
        ${x("data",2,"u32")}
        ${x("data",3,"u32")}
        ${_.setByOffset("global_idx","data")}
      }`}else y=`
        let outputIndices = ${_.offsetToIndices(`global_idx * ${o}`)};
        let inputOffset = ${m.broadcastedIndicesToOffset("outputIndices",_)};
        let data = ${_.type.value}(${m.getByOffset(`inputOffset / ${a}`)});
        ${_.setByOffset("global_idx","data")}
      }`;return`
    ${h.registerUniform("vec_size","u32").declareVariables(m,_)}
    ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${y}`},p=[{type:12,data:u},...X(t,i)];return{name:"Expand",shaderCache:{hint:`${i.length};${a}${o}`,inputDependencies:["rank"]},getShaderSource:d,getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:p})}},Uy=e=>{Sm(e.inputs),e.compute(Em(e.inputs),{inputs:[0]})}}),Tm,Fy,wx=L(()=>{"use strict";ae(),le(),de(),ud(),Tm=e=>{let t=e[0].dataType,r=z.size(e[0].dims),i=z.size(e[1].dims),n=i%4===0,s=a=>{let o=B("x",t,[1],4),u=B("bias",t,[1],4),d=H("y",t,[1],4),p=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],h=_=>`
      let bias${_}_offset: u32 = (global_idx * 4 + ${_}) % uniforms.bias_size;
      let bias${_} = ${u.getByOffset(`bias${_}_offset / 4`)}[bias${_}_offset % 4];`,m=n?`
      let bias = ${u.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${h(0)}${h(1)}${h(2)}${h(3)}
      let bias = ${o.type.value}(bias0, bias1, bias2, bias3);`;return`${a.registerUniforms(p).declareVariables(o,u,d)}

    ${Pu(et(t))}

    ${a.mainStart(ln)}
      ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${o.getByOffset("global_idx")};
      ${m}
      let x_in = x + bias;
      ${d.setByOffset("global_idx",Uu("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${n}`,inputDependencies:["type","type"]},getShaderSource:s,getRunData:a=>({outputs:[{dims:a[0].dims,dataType:a[0].dataType}],programUniforms:[{type:12,data:Math.ceil(r/4)},{type:12,data:i}],dispatchGroup:{x:Math.ceil(r/ln/4)}})}},Fy=e=>{e.inputs.length<2||z.size(e.inputs[1].dims)===0?sy(e):e.compute(Tm(e.inputs))}}),Im,Am,Vy,Gy,bx=L(()=>{"use strict";ae(),le(),Fe(),de(),Im=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},Am=(e,t)=>{let r=e[0].dims,i=e[1].dims,n=r.length,s=z.normalizeAxis(t.axis,n),a=r.slice(0);a.splice(s,1,...i);let o=r[s],u=e[0].dataType===9?4:1,d=Math.ceil(z.size(a)/u),p=[{type:12,data:d},{type:6,data:o},{type:12,data:s},...X(e[0].dims,e[1].dims,a)],h=m=>{let _=B("data",e[0].dataType,e[0].dims.length,u),y=B("inputIndices",e[1].dataType,e[1].dims.length),x=H("output",e[0].dataType,a.length,u),S=w=>{let k=i.length,T=`var indicesIndices${w}  = ${y.type.indices}(0);`;for(let I=0;I<k;I++)T+=`${k>1?`indicesIndices${w}[${I}]`:`indicesIndices${w}`} = ${a.length>1?`outputIndices${w}[uniforms.axis + ${I}]`:`outputIndices${w}`};`;T+=`
          var idx${w} = ${y.getByIndices(`indicesIndices${w}`)};
          if (idx${w} < 0) {
            idx${w} = idx${w} + uniforms.axisDimLimit;
          }
          var dataIndices${w} : ${_.type.indices};
        `;for(let I=0,A=0;I<n;I++)I===s?(T+=`${n>1?`dataIndices${w}[${I}]`:`dataIndices${w}`} = u32(idx${w});`,A+=k):(T+=`${n>1?`dataIndices${w}[${I}]`:`dataIndices${w}`} = ${a.length>1?`outputIndices${w}[${A}]`:`outputIndices${w}`};`,A++);return T},b;if(e[0].dataType===9){let w=(k,T,I="")=>`
          let outputIndices${T} = ${x.offsetToIndices(`outputOffset + ${T}u`)};
          ${S(T)};
          let offset${T} = ${_.indicesToOffset(`dataIndices${T}`)};
          let index${T} = offset${T} / 4u;
          let component${T} = offset${T} % 4u;
          ${k}[${T}] = ${I}(${_.getByOffset(`index${T}`)}[component${T}]);
        `;b=`
        let outputOffset = global_idx * ${u};
        var value = vec4<u32>(0);
        ${w("value",0,"u32")}
        ${w("value",1,"u32")}
        ${w("value",2,"u32")}
        ${w("value",3,"u32")}
        ${x.setByOffset("global_idx","value")}
      `}else b=`
      let outputIndices = ${x.offsetToIndices("global_idx")};
      ${S("")};
      let value = ${_.getByIndices("dataIndices")};
      ${x.setByOffset("global_idx","value")};
      `;return`
      ${m.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(_,y,x)}
      ${m.mainStart()}
        ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${b}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:a,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p}),getShaderSource:h}},Vy=e=>$e({axis:e.axis}),Gy=(e,t)=>{let r=e.inputs;Im(r),e.compute(Am(e.inputs,t))}}),Cm,qy,Wy,$x=L(()=>{"use strict";ae(),le(),de(),Cm=(e,t,r,i,n,s,a,o,u)=>{let d=[{type:12,data:s},{type:12,data:i},{type:12,data:n},{type:12,data:r},{type:12,data:a},{type:12,data:o},{type:12,data:u}],p=[s];d.push(...X(t.dims,p));let h=m=>{let _=B("indices_data",t.dataType,t.dims.length),y=H("input_slice_offsets_data",12,1,1),x=[_,y],S=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:n.length},{name:"sizes_from_slice_dims_data",type:"u32",length:r.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${m.registerUniforms(S).declareVariables(...x)}
  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${n.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${r.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${n.length}_${r.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:p,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:d}),getShaderSource:h},{inputs:[t],outputs:[-1]})[0]},qy=(e,t)=>{let r=e.inputs,i=r[0].dims,n=r[0].dataType,s=r[1].dims,a=s[s.length-1],o=z.sizeToDimension(s,s.length-1),u=z.sizeFromDimension(i,t.batchDims+a),d=z.sizeToDimension(i,t.batchDims),p=z.sizeFromDimension(i,t.batchDims),h=o/d,m=new Array(a),_=u;for(let T=0;T<a;++T)m[a-1-T]=_,_*=i[t.batchDims+a-1-T];let y=Cm(e,r[1],m,t.batchDims,i,o,h,p,a),x=t.batchDims+a;if(x>i.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let S=s.slice(0,-1).concat(i.slice(x)),b=z.size(S),w=[{type:12,data:b},{type:12,data:u},...X(r[0].dims,y.dims,S)],k=T=>{let I=B("data",r[0].dataType,r[0].dims.length),A=B("slice_offsets",12,y.dims.length),O=H("output",r[0].dataType,S.length);return`
          ${T.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(I,A,O)}
            ${T.mainStart()}
            ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:S,dataType:n}],dispatchGroup:{x:Math.ceil(b/64)},programUniforms:w}),getShaderSource:k},{inputs:[r[0],y]})},Wy=e=>({batchDims:e.batch_dims,cacheKey:""})}),Om,zm,Hy,jy,vx=L(()=>{"use strict";ae(),le(),Fe(),de(),Om=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let r=z.normalizeAxis(t.quantizeAxis,e[0].dims.length),i=t.blockSize,n=e[0],s=e[2],a=e.length===4?e[3]:void 0;if(s.dims.length!==n.dims.length||!n.dims.map((o,u)=>u===r?Math.ceil(o/i)===s.dims[u]:o===s.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(a){if(a.dataType!==n.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(a.dims.length!==s.dims.length||!a.dims.map((o,u)=>o===s.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},zm=(e,t)=>{let r=e[0].dims,i=e[1].dims,n=r.length,s=z.normalizeAxis(t.gatherAxis,n),a=z.normalizeAxis(t.quantizeAxis,n),o=r.slice(0);o.splice(s,1,...i);let u=z.size(o),d=e[2].dataType,p=e[0].dataType===22,h=[{type:12,data:u},{type:12,data:a},{type:12,data:s},{type:12,data:t.blockSize},...X(...e.map((_,y)=>_.dims),o)],m=_=>{let y=B("data",e[0].dataType,e[0].dims.length),x=B("inputIndices",e[1].dataType,e[1].dims.length),S=B("scales",e[2].dataType,e[2].dims.length),b=e.length>3?B("zeroPoint",e[3].dataType,e[3].dims.length):void 0,w=H("output",d,o.length),k=[y,x,S];b&&k.push(b);let T=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${_.registerUniforms(T).declareVariables(...k,w)}
        ${_.mainStart()}
        let output_indices = ${w.offsetToIndices("global_idx")};
        var indices_indices = ${x.type.indices}(0);
        ${i.length>1?`
          for (var i: u32 = 0; i < ${i.length}; i++) {
            let index = ${w.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${x.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${w.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${y.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${w.indicesGet("output_indices","i")};
          ${y.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${x.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${r[s]};
        }
        ${y.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${o.length}; i++) {
          let index = ${w.indicesGet("output_indices",`i + ${i.length} - 1`)};
          ${y.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${y.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${y.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${p?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${S.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${S.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${S.getByIndices("scale_indices")};
        ${b?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${b.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${b.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${p?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${et(d)}(quantized_data - zero_point) * scale;
        ${w.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((_,y)=>y!==1).map(_=>_.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(_,y)=>"rank")},getRunData:()=>({outputs:[{dims:o,dataType:d}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:h}),getShaderSource:m}},Hy=(e,t)=>{let r=e.inputs;Om(r,t),e.compute(zm(e.inputs,t))},jy=e=>$e({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),Rm,Mm,Ky,Zy,xx=L(()=>{"use strict";ae(),le(),Fe(),de(),Rm=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},Mm=(e,t)=>{let r=e[0].dims,i=e[0].dataType,n=r.length,s=e[1].dims,a=e[1].dataType,o=z.normalizeAxis(t.axis,n),u=r[o],d=s.slice(0),p=z.size(d),h=B("input",i,n),m=B("indicesInput",a,s.length),_=H("output",i,d.length),y=[{type:12,data:p},{type:6,data:u},{type:12,data:o}];return y.push(...X(r,s,d)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:d,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:y}),getShaderSource:x=>`
      ${x.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(h,m,_)}
      ${x.mainStart()}
      ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${_.offsetToIndices("global_idx")};

      var idx = ${m.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${h.type.indices}(outputIndices);
      ${h.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${h.getByIndices("inputIndices")};

      ${_.setByOffset("global_idx","value")};
  }`}},Ky=e=>$e({axis:e.axis}),Zy=(e,t)=>{let r=e.inputs;Rm(r),e.compute(Mm(e.inputs,t))}}),Nm,Bm,Yy,Xy,Sx=L(()=>{"use strict";ae(),le(),de(),Nm=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},Bm=(e,t)=>{let r=e[0].dims.slice(),i=e[1].dims.slice(),[n,s,a]=W0.getShapeOfGemmResult(r,t.transA,i,t.transB,e.length===3?e[2].dims:void 0),o=[n,s];if(!o)throw new Error("Can't use gemm on the given tensors");let u=16,d=Math.ceil(s/u),p=Math.ceil(n/u),h=!0,m=z.size(o),_=[{type:12,data:h?d:m},{type:12,data:n},{type:12,data:s},{type:12,data:a},{type:1,data:t.alpha},{type:1,data:t.beta}],y=["type","type"];e.length===3&&(_.push(...X(e[2].dims)),y.push("rank")),_.push(...X(o));let x=b=>{let w="";t.transA&&t.transB?w="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?w="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?w="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(w="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let k=t.alpha===1?"":"value *= uniforms.alpha;",T=B("a",e[0].dataType,e[0].dims),I=B("b",e[1].dataType,e[1].dims),A=T.type.value,O=null,v=[T,I];e.length===3&&(O=B("c",e[2].dataType,e[2].dims.length),v.push(O));let D=H("output",e[0].dataType,o.length);v.push(D);let P=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${b.registerUniforms(P).declareVariables(...v)}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${A}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${w}
    }

    ${k}
    ${O!=null?`let cOffset = ${O.broadcastedIndicesToOffset("vec2(m, n)",D)}; value += ${A}(uniforms.beta) * ${O.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},S=b=>{let w=B("a",e[0].dataType,e[0].dims),k=B("b",e[1].dataType,e[1].dims),T=null,I=[w,k];e.length===3&&(T=B("c",e[2].dataType,e[2].dims.length),I.push(T));let A=H("output",e[0].dataType,o.length);I.push(A);let O=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],v="",D="";t.transA&&t.transB?(D=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${w.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${k.type.value}(0);
      }
      `,v="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(D=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${w.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${k.type.value}(0);
      }
      `,v="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(D=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${w.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${k.type.value}(0);
      }
      `,v="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(D=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${w.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${k.type.value}(0);
      }
      `,v="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let P=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${b.registerUniforms(O).declareVariables(...I)}
  var<workgroup> tile_a: array<array<${w.type.storage}, ${u}>, ${u}>;
  var<workgroup> tile_b: array<array<${k.type.storage}, ${u}>, ${u}>;
  ${b.mainStart([u,u,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${u};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${u};
    let num_tiles = (uniforms.K - 1) / ${u} + 1;
    var k_start = 0u;
    var value = ${A.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${D}
      k_start = k_start + ${u};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${u}; k++) {
        ${v}
      }
      workgroupBarrier();
    }

    ${P}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${T!=null?`let cOffset = ${T.broadcastedIndicesToOffset("vec2(m, n)",A)}; value += ${A.type.value}(uniforms.beta) * ${T.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return h?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:y},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:d*p},programUniforms:_}),getShaderSource:S}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:y},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:_}),getShaderSource:x}},Yy=e=>{let t=e.transA,r=e.transB,i=e.alpha,n=e.beta;return{transA:t,transB:r,alpha:i,beta:n,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},Xy=(e,t)=>{Nm(e.inputs),e.compute(Bm(e.inputs,t))}}),hr,Tr,ui,li,Dm,Lm,Pm,Um,Fm,Vm,Gm,qm,Qy,Jy,kx=L(()=>{"use strict";ae(),le(),Fe(),de(),[hr,Tr,ui,li]=[0,1,2,3],Dm=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},Lm=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,Pm=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,Um=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,Fm=e=>`
  ${e.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,Vm=(e,t,r)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${hr}] = batch;
     indices[${Tr}] = channel;`+(()=>{switch(r.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${ui}] = u32(r);
            indices[${li}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${ui}] = u32(clamp(r, 0, H - 1));
          indices[${li}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${ui}] = gs_reflect(r, border[1], border[3]);
          indices[${li}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${r.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,Gm=(e,t,r)=>(()=>{switch(r.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${hr}], indices[${Tr}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${hr}], indices[${Tr}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${hr}], indices[${Tr}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${hr}], indices[${Tr}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${hr}], indices[${Tr}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${hr}], indices[${Tr}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${r.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,qm=(e,t)=>{let r=B("x",e[0].dataType,e[0].dims.length),i=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],n=B("grid",e[1].dataType,i.length,2),s=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(s=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[hr,Tr,ui,li]=[0,3,1,2]);let a=H("output",e[0].dataType,s.length),o=r.type.value,u=z.size(s),d=[{type:12,data:u},...X(e[0].dims,i,s)],p=h=>`
  ${h.registerUniform("output_size","u32").declareVariables(r,n,a)}
  ${Lm}
  ${Pm(o)}
  ${Um(t)}
  ${Fm(t)}
  ${Vm(r,o,t)}

  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${ui}]);
      let W_in = i32(uniforms.x_shape[${li}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${a.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${hr}], indices[${ui}], indices[${li}]);
      let nxy = ${n.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${Gm(a,o,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:h=>{let m=z.size(s);return{outputs:[{dims:s,dataType:h[0].dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:d}},getShaderSource:p}},Qy=(e,t)=>{Dm(e.inputs),e.compute(qm(e.inputs,t))},Jy=e=>$e({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),_t,Wm,e_,Yo,Hm,Vn,t_,r_=L(()=>{"use strict";ae(),le(),Fe(),nd(),od(),de(),Jr(),_t=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,Wm=(e,t)=>{let r=e[0],i=_t(e,1),n=_t(e,2),s=_t(e,3),a=_t(e,4),o=_t(e,5),u=_t(e,6),d=_t(e,7);if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let p=r.dims[0],h=r.dims[1],m=r.dims.length===3?r.dims[2]:t.numHeads*r.dims[4],_=h,y=0,x=0,S=Math.floor(m/t.numHeads);if(u&&d&&z.size(u.dims)&&z.size(d.dims)){if(u.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(u.dims[0]!==p||u.dims[1]!==t.numHeads||u.dims[3]!==S)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(d.dims[0]!==p||d.dims[1]!==t.numHeads||d.dims[3]!==S)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(u.dims[2]!==d.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(d.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');y=u.dims[2],x=u.dims[2]}else if(u&&z.size(u.dims)||d&&z.size(d.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let b;if(i&&z.size(i.dims)>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(i.dims.length<3||i.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(i.dims.length===3){if(i.dims[2]!==r.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');b=2,_=i.dims[1]}else if(i.dims.length===5){if(i.dims[2]!==t.numHeads||i.dims[3]!==2||i.dims[4]!==S)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(n)throw new Error('Expect "value" be none when "key" has packed kv format.');b=5,_=i.dims[1]}else{if(i.dims[1]!==t.numHeads||i.dims[3]!==S)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');b=0,_=i.dims[2]}}else{if(r.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(r.dims[2]!==t.numHeads||r.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');b=3}if(s&&z.size(s.dims)>0){if(s.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(i&&i.dims.length===5&&i.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let w=y+_,k=0;if(a&&z.size(a.dims)>0){k=8;let O=a.dims;throw O.length===1?O[0]===p?k=1:O[0]===3*p+2&&(k=3):O.length===2&&O[0]===p&&O[1]===w&&(k=5),k===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let T=!1,I=m;if(n&&z.size(n.dims)>0){if(n.dims.length!==3&&n.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(n.dims.length===3){if(_!==n.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');I=n.dims[2]}else{if(_!==n.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');I=n.dims[1]*n.dims[3],T=!0}}let A=!1;if(a&&z.size(a.dims)>0)throw new Error("Key padding mask is not supported");if(o&&z.size(o.dims)>0){if(o.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(o.dims[0]!==p||o.dims[1]!==t.numHeads||o.dims[2]!==h||o.dims[3]!==w)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:p,sequenceLength:h,pastSequenceLength:y,kvSequenceLength:_,totalSequenceLength:w,maxSequenceLength:x,inputHiddenSize:0,hiddenSize:m,vHiddenSize:I,headSize:S,vHeadSize:Math.floor(I/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:k,scale:t.scale,broadcastResPosBias:A,passPastInKv:T,qkvFormat:b}},e_=e=>$e({...e}),Yo=$e({perm:[0,2,1,3]}),Hm=(e,t,r,i,n,s,a)=>{let o=[i,n,s],u=z.size(o),d=[{type:12,data:u},{type:12,data:a},{type:12,data:s}],p=h=>{let m=H("qkv_with_bias",t.dataType,o),_=B("qkv",t.dataType,o),y=B("bias",r.dataType,o),x=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${h.registerUniforms(x).declareVariables(_,y,m)}
  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:o,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:d}),getShaderSource:p},{inputs:[t,r],outputs:[-1]})[0]},Vn=(e,t,r,i,n,s,a,o)=>{let u=s;if(a&&z.size(a.dims)>0){if(i===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return u=Hm(e,s,a,t,i,r*n,o),u=u.reshape([t,i,r,n]),r===1||i===1?u:e.compute(Rt(u,Yo.perm),{inputs:[u],outputs:[-1]})[0]}else return s.dims.length===3&&(u=s.reshape([t,i,r,n])),r===1||i===1?u:e.compute(Rt(u,Yo.perm),{inputs:[u],outputs:[-1]})[0]},t_=(e,t)=>{let r=Wm(e.inputs,t),i=e.inputs[0],n=_t(e.inputs,1),s=_t(e.inputs,2),a=_t(e.inputs,3),o=_t(e.inputs,4),u=_t(e.inputs,5),d=_t(e.inputs,6),p=_t(e.inputs,7);if(i.dims.length===5)throw new Error("Packed QKV is not implemented");if((n==null?void 0:n.dims.length)===5)throw new Error("Packed KV is not implemented");let h=n&&s&&n.dims.length===4&&s.dims.length===4,m=Vn(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,i,a,0);if(h)return es(e,m,n,s,o,void 0,d,p,u,r);if(!n||!s)throw new Error("key and value must be provided");let _=Vn(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.headSize,n,a,r.hiddenSize),y=Vn(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.vHeadSize,s,a,2*r.hiddenSize);es(e,m,_,y,o,void 0,d,p,u,r)}}),jm,Km,Zm,Ym,Wu,i_,n_,s_=L(()=>{"use strict";ae(),le(),Fe(),de(),jm=e=>{if(!e||e.length<1)throw new Error("too few inputs")},Km=(e,t)=>{let r=[],i=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(n=>r.push(Number(n))),i=r.length),$e({numOutputs:i,axis:t.axis,splitSizes:r})},Zm=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${Z("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,Ym=e=>{let t=e.length,r=[];for(let i=0;i<t;++i){let n=e[i].setByIndices("indices","input[global_idx]");t===1?r.push(n):i===0?r.push(`if (output_number == ${i}u) { ${n} }`):i===t-1?r.push(`else { ${n} }`):r.push(`else if (output_number == ${i}) { ${n} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${r.join(`
`)}
      }`},Wu=(e,t)=>{let r=e[0].dims,i=z.size(r),n=e[0].dataType,s=z.normalizeAxis(t.axis,r.length),a=new Array(t.numOutputs),o=B("input",n,r.length),u=new Array(t.numOutputs),d=[],p=[],h=0,m=[{type:12,data:i}];for(let y=0;y<t.numOutputs;y++){h+=t.splitSizes[y],u[y]=h;let x=r.slice();x[s]=t.splitSizes[y],p.push(x),a[y]=H(`output${y}`,n,x.length),d.push({dims:p[y],dataType:e[0].dataType})}m.push({type:12,data:u},...X(r,...p));let _=y=>`
  ${y.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",u.length).declareVariables(o,...a)}
  ${Zm(u.length)}
  ${Ym(a)}

  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${o.offsetToIndices("global_idx")};
    var index = ${o.indicesGet("indices",s)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${Z("uniforms.size_in_split_axis","output_number - 1u",u.length)};
      ${o.indicesSet("indices",s,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:_,getRunData:()=>({outputs:d,dispatchGroup:{x:Math.ceil(i/64)},programUniforms:m})}},i_=(e,t)=>{jm(e.inputs);let r=e.inputs.length===1?t:Km(e.inputs,t);e.compute(Wu(e.inputs,r),{inputs:[0]})},n_=e=>{let t=e.axis,r=e.splitSizes,i=e.numOutputs<0?r.length:e.numOutputs;if(i!==r.length)throw new Error("numOutputs and splitSizes length must be equal");return $e({axis:t,numOutputs:i,splitSizes:r})}}),Xm,aa,a_,o_=L(()=>{"use strict";ae(),le(),Fe(),de(),Xm=(e,t)=>{let[r,i,n,s]=e,{numHeads:a,rotaryEmbeddingDim:o}=t;if(r.dims.length!==3&&r.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${r.dims.length}`);if(!z.areEqual(i.dims,[])&&!z.areEqual(i.dims,[1])&&i.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${i.dims.length}`);if(n.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${n.dims.length}`);if(s.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${s.dims.length}`);if(!z.areEqual(n.dims,s.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(o>0&&a===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let u=r.dims[0],d=r.dims[r.dims.length-2],p=n.dims[0],h=z.sizeFromDimension(r.dims,1)/d,m=o===0?n.dims[1]*2:h/a;if(o>m)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(i.dims.length===2){if(u!==i.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${i.dims[0]}`);if(d!==i.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${i.dims[1]}`)}if(d>p)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported");if(m/2!==n.dims[1]&&o/2!==n.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${n.dims[1]}`)},aa=(e,t)=>{let{interleaved:r,numHeads:i,rotaryEmbeddingDim:n,scale:s}=t,a=e[0].dims[0],o=z.sizeFromDimension(e[0].dims,1),u=e[0].dims[e[0].dims.length-2],d=o/u,p=e[2].dims[1],h=n===0?p*2:d/i,m=new Array(a,u,d/h,h-p),_=z.computeStrides(m),y=[{type:1,data:s},{type:12,data:m},{type:12,data:_},...e[0].dims.length===3?new Array({type:12,data:[o,d,h,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[o,h,u*h,1]}):[],...X(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],x=S=>{let b=B("input",e[0].dataType,e[0].dims.length),w=B("position_ids",e[1].dataType,e[1].dims.length),k=B("cos_cache",e[2].dataType,e[2].dims.length),T=B("sin_cache",e[3].dataType,e[3].dims.length),I=H("output",e[0].dataType,e[0].dims.length);return S.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:m.length},{name:"global_strides",type:"u32",length:_.length},{name:"input_output_strides",type:"u32",length:_.length}]),`
        ${S.declareVariables(b,w,k,T,I)}

        ${S.mainStart(ln)}
          let half_rotary_emb_dim = uniforms.${k.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${S.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${w.broadcastedIndicesToOffset("bsnh.xy",H("",w.type.tensor,2))};
            let position_id =
                u32(${w.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${r});
            let j = i + select(half_rotary_emb_dim, 1, ${r});
            let re = ${b.getByOffset("i")} * ${k.get("position_id","bsnh[3]")} -
                ${b.getByOffset("j")} * ${T.get("position_id","bsnh[3]")};
            ${I.setByOffset("i","re")}
            let im = ${b.getByOffset("i")} * ${T.get("position_id","bsnh[3]")} +
                ${b.getByOffset("j")} * ${k.get("position_id","bsnh[3]")};
            ${I.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${I.setByOffset("k",b.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:$e({interleaved:r}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:x,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(z.size(m)/ln)},programUniforms:y})}},a_=(e,t)=>{Xm(e.inputs,t),e.compute(aa(e.inputs,t))}}),Qm,Jm,Xo,e1,u_,Ex=L(()=>{"use strict";Fe(),ae(),od(),r_(),s_(),Jr(),o_(),de(),Qm=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let r=e[0],i=e[1],n=e[2],s=e[3],a=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let o=!1,u=r.dims[0],d=r.dims[1],p=r.dims.length===3?o?r.dims[2]/3:r.dims[2]:t.numHeads*r.dims[4],h=d,m=0,_=!i||i.dims.length===0,y=Math.floor(_?p/(t.numHeads+2*t.kvNumHeads):p/t.numHeads);_&&(p=y*t.numHeads);let x=s&&s.dims.length!==0,S=a&&a.dims.length!==0;if(x&&s.dims.length===4&&s.dims[0]===u&&s.dims[1]!==t.kvNumHeads&&s.dims[2]===t.kvNumHeads&&s.dims[3]===y)throw new Error("BSNH pastKey/pastValue is not supported");if(x&&S){if(s.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(a.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');m=s.dims[2]}else if(x||S)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let b=1;if(i&&i.dims.length>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(i.dims.length<3||i.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(i.dims.length===3){if(r.dims[2]%i.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');h=i.dims[1]}else if(i.dims.length===5){if(i.dims[2]!==t.numHeads||i.dims[3]!==2||i.dims[4]!==y)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(n)throw new Error('Expect "value" be none when "key" has packed kv format.');h=i.dims[1]}else{if(i.dims[1]!==t.numHeads||i.dims[3]!==y)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');h=i.dims[2]}}else{if(r.dims.length!==3&&r.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(r.dims.length===5&&(r.dims[2]!==t.numHeads||r.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');b=3}let w=0,k=!1,T=t.kvNumHeads?y*t.kvNumHeads:p;if(n&&n.dims.length>0){if(n.dims.length!==3&&n.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(n.dims.length===3){if(h!==n.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');T=n.dims[2]}else{if(h!==n.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');T=n.dims[1]*n.dims[3],k=!0}}let I=e.length>4?e[5]:void 0;if(I){if(I.dims.length===0)throw new Error("seqlens_k must be at least 1D, got scalar.");let A=I.dims.reduce((O,v)=>O*v,1);if(A!==u)throw new Error(`seqlens_k must have batch_size (${u}) elements, got ${A}.`);for(let O=0;O<I.dims.length;O++)if(I.dims[O]!==1&&I.dims[O]!==u)throw new Error(`seqlens_k has unexpected shape. Each dimension must be 1 or batch_size (${u}), got dims[${O}] = ${I.dims[O]}.`)}return{batchSize:u,sequenceLength:d,pastSequenceLength:m,kvSequenceLength:h,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:p,vHiddenSize:T,headSize:y,vHeadSize:Math.floor(T/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:w,scale:t.scale,broadcastResPosBias:!1,passPastInKv:k,qkvFormat:b}},Jm=$e({perm:[0,2,1,3]}),Xo=(e,t,r)=>{let i=t,n=r.kvNumHeads;return t.dims.length===3&&r.kvSequenceLength!==0&&(i=t.reshape([r.batchSize,r.kvSequenceLength,n,r.headSize]),i=e.compute(Rt(i,Jm.perm),{inputs:[i],outputs:[-1]})[0]),i},e1=(e,t,r,i)=>{let n=7,s=["type","type"],a=[e*t],o=e*t,u=[{type:12,data:o},{type:12,data:t},{type:12,data:e}],d=p=>{let h=B("seq_lens",r.dataType,r.dims),m=B("total_seq_lens",i.dataType,i.dims),_=H("pos_ids",n,a),y=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
  ${p.registerUniforms(y).declareVariables(h,m,_)}
  ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${m.getByOffset("0")});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${h.getByOffset("batch_idx")};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${_.setByOffset("global_idx","pos_id")}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${_.setByOffset("global_idx","pos_id")}
    } else if (global_idx < uniforms.batch_size) {
      ${_.setByOffset("global_idx","seqlen")}
    };
  }
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:s},getRunData:()=>({outputs:[{dims:a,dataType:n}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:u}),getShaderSource:d}},u_=(e,t)=>{var T;if(e.inputs.length>14&&e.inputs[14]||e.inputs.length>15&&e.inputs[15])throw new Error("GroupQueryAttention (JSEP): q_norm_weight / k_norm_weight inputs are not supported. The per-head Q/K RMS normalization prologue is implemented only on the CUDA and native WebGPU EPs.");let r=Qm(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(((T=e.inputs[1])==null?void 0:T.dims.length)===5)throw new Error("Packed KV is not implemented");let i=e.inputs[0],n=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,s=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,a=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,o=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,u=e.inputs.length>4?e.inputs[5]:void 0,d=e.inputs.length>5?e.inputs[6]:void 0,p=r.kvNumHeads?r.kvNumHeads:r.numHeads,h=$e({axis:2,numOutputs:3,splitSizes:[r.numHeads*r.headSize,p*r.headSize,p*r.headSize]}),[m,_,y]=!n&&!s?e.compute(Wu([i],h),{inputs:[i],outputs:[-1,-1,-1]}):[i,n,s],x,S;if(t.doRotary){let I=e.compute(e1(r.batchSize,r.sequenceLength,u,d),{inputs:[u,d],outputs:[-1]})[0],A=e.inputs[7],O=e.inputs[8],v=$e({interleaved:t.rotaryInterleaved!==0,numHeads:r.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),D=[m,I,A,O],P=[-1];x=e.compute(aa(D,v),{inputs:D,outputs:P})[0],D.splice(0,1,_);let q=$e({interleaved:t.rotaryInterleaved!==0,numHeads:r.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});S=e.compute(aa(D,q),{inputs:D,outputs:P})[0]}let b=Vn(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,t.doRotary?x:m,void 0,0),w=Xo(e,t.doRotary?S:_,r),k=Xo(e,y,r);es(e,b,w,k,void 0,void 0,a,o,void 0,r,u,d)}}),Qo,t1,r1,l_,Tx=L(()=>{"use strict";ae(),le(),Jr(),de(),Qo=(e,t,r,i,n,s,a,o)=>{let u=Pe(s),d=u===1?"f32":`vec${u}f`,p=u===1?"vec2f":`mat2x${u}f`,h=n*a,m=64;h===1&&(m=256);let _=[n,a,s/u],y=[n,a,2],x=["rank","type","type"],S=[];S.push(...X(_,y));let b=w=>{let k=B("x",t.dataType,3,u),T=B("scale",r.dataType,r.dims),I=B("bias",i.dataType,i.dims),A=H("output",1,3,2),O=[k,T,I,A];return`
  var<workgroup> workgroup_shared : array<${p}, ${m}>;
  const workgroup_size = ${m}u;
  ${w.declareVariables(...O)}
  ${w.mainStart(m)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${d}(0);
    var squared_sum = ${d}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${d}(${k.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${p}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${Yr("workgroup_shared[0][0]",u)} / f32(hight * ${u});
      let squared_sum_final = ${Yr("workgroup_shared[0][1]",u)} / f32(hight * ${u});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${o}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${u};${o};${m}`,inputDependencies:x},getRunData:()=>({outputs:[{dims:y,dataType:1}],dispatchGroup:{x:h},programUniforms:S}),getShaderSource:b},{inputs:[t,r,i],outputs:[-1]})[0]},t1=(e,t,r)=>{let i=t[0].dims,n=i,s=2,a=i[0],o=i[1],u=z.sizeFromDimension(i,s),d=Pe(u),p=z.size(n)/d,h=Qo(e,t[0],t[1],t[2],a,u,o,r.epsilon),m=[a,o,u/d],_=[a,o],y=["type","none"],x=S=>{let b=B("x",t[0].dataType,m.length,d),w=B("scale_shift",1,_.length,2),k=H("output",t[0].dataType,m.length,d),T=[b,w,k];return`
  ${S.registerUniform("output_size","u32").declareVariables(...T)}
  ${S.mainStart()}
  ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${k.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${w.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${b.getByOffset("global_idx")} * ${k.type.value}(scale_shift.x) + ${k.type.value}(scale_shift.y);
      ${k.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${d}`,inputDependencies:y},getRunData:()=>({outputs:[{dims:n,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:[{type:12,data:p},...X(m,_,m)]}),getShaderSource:x},{inputs:[t[0],h]})},r1=(e,t,r)=>{let i=t[0].dims,n=i,s=i[0],a=i[i.length-1],o=z.sizeFromDimension(i,1)/a,u=Pe(a),d=z.size(n)/u,p=[{type:12,data:o},{type:12,data:Math.floor(a/u)}],h=["type","type"],m=!1,_=[0,i.length-1];for(let b=0;b<i.length-2;b++)m=m||i[b+1]!==1,_.push(b+1);m=m&&i[i.length-1]!==1;let y=m?e.compute(Rt(e.inputs[0],_),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:i.length},(b,w)=>i[_[w]])),x=Qo(e,y,t[1],t[2],s,o,a,r.epsilon),S=b=>{let w=nt(t[0].dataType),k=u===1?"vec2f":`mat${u}x2f`,T=O=>{let v=O===0?"x":"y",D=u===1?"f32":`vec${u}f`;switch(u){case 1:return`${w}(${D}(scale.${v}))`;case 2:return`vec2<${w}>(${D}(scale[0].${v}, scale[1].${v}))`;case 4:return`vec4<${w}>(${D}(scale[0].${v}, scale[1].${v}, scale[2].${v}, scale[3].${v}))`;default:throw new Error(`Not supported compoents ${u}`)}},I=B("input",t[0].dataType,t[0].dims,u),A=H("output",t[0].dataType,n,u);return`
  @group(0) @binding(0) var<storage, read> input : array<${I.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${k}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${A.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${b.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${T(0)}, ${T(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${u}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:n,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p}),getShaderSource:S},{inputs:[t[0],x]})},l_=(e,t)=>{t.format==="NHWC"?r1(e,e.inputs,t):t1(e,e.inputs,t)}}),i1,n1,d_,Ix=L(()=>{"use strict";ae(),le(),de(),i1=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},n1=(e,t,r)=>{let i=t.simplified,n=e[0].dims,s=e[1],a=!i&&e[2],o=n,u=z.normalizeAxis(t.axis,n.length),d=z.sizeToDimension(n,u),p=z.sizeFromDimension(n,u),h=z.size(s.dims),m=a?z.size(a.dims):0;if(h!==p||a&&m!==p)throw new Error(`Size of X.shape()[axis:] == ${p}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${h} and bias size of ${m}`);let _=[];for(let I=0;I<n.length;++I)I<u?_.push(n[I]):_.push(1);let y=Pe(p),x=["type","type"],S=[{type:12,data:d},{type:1,data:p},{type:12,data:Math.floor(p/y)},{type:1,data:t.epsilon}];a&&x.push("type");let b=r>1,w=r>2,k=I=>{let A=nt(e[0].dataType),O=[B("x",e[0].dataType,e[0].dims,y),B("scale",s.dataType,s.dims,y)];a&&O.push(B("bias",a.dataType,a.dims,y)),O.push(H("output",e[0].dataType,o,y)),b&&O.push(H("mean_data_output",1,_)),w&&O.push(H("inv_std_output",1,_));let v=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${I.registerUniforms(v).declareVariables(...O)}
  ${I.mainStart()}
    ${I.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${Bu("f32",y)};
    var mean_square_vector = ${Bu("f32",y)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${Hi(A,y,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${Yr("mean_vector",y)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${Yr("mean_square_vector",y)} / uniforms.norm_size ${i?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${Hi(A,y,"x[j + offset]")};
      let f32scale = ${Hi(A,y,"scale[j]")};
      output[j + offset] = ${O[0].type.value}((f32input ${i?"":"- mean"}) * inv_std_dev * f32scale
        ${a?`+ ${Hi(A,y,"bias[j]")}`:""}
      );
    }

    ${b?"mean_data_output[global_idx] = mean":""};
    ${w?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},T=[{dims:o,dataType:e[0].dataType}];return b&&T.push({dims:_,dataType:1}),w&&T.push({dims:_,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${y};${r};${i}`,inputDependencies:x},getRunData:()=>({outputs:T,dispatchGroup:{x:Math.ceil(d/64)},programUniforms:S}),getShaderSource:k}},d_=(e,t)=>{i1(e.inputs),e.compute(n1(e.inputs,t,e.outputCount))}}),s1,c_,Ax=L(()=>{"use strict";le(),pd(),hd(),s1=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},c_=e=>{s1(e.inputs);let t=un.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let r=t[t.length-1],i=e.inputs[0].dims[e.inputs[0].dims.length-1];if(r<8&&i<8)e.compute(cd(e.inputs,{activation:""},t));else{let n=t[t.length-2],s=z.size(e.inputs[0].dims.slice(0,-2)),a=z.size(e.inputs[1].dims.slice(0,-2));if(s!==1&&n===1&&a===1){let o=e.inputs[0].reshape([1,s,i]),u=e.inputs[1].reshape([1,i,r]),d=[1,s,r],p=[o,u];e.compute(sa(p,{activation:""},t,d),{inputs:p})}else e.compute(sa(e.inputs,{activation:""},t))}}}),a1,o1,u1,p_,h_,Cx=L(()=>{"use strict";ae(),le(),Fe(),de(),a1=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let r=e[0],i=r.dims.length;if(r.dims[i-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let n=Math.floor((t.k+t.blockSize-1)/t.blockSize),s=t.blockSize/8*t.bits,a=e[1];if(!z.areEqual(a.dims,[t.n,n,s]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let o=e[2].dims;if(z.size(o)!==t.n*n)throw new Error("scales input size error.");if(e.length===4){let u=e[3].dims,d=t.n*(t.bits===8?n:Math.floor((n*t.bits+7)/8));if(z.size(u)!==d)throw new Error("zeroPoints input size error.")}},o1=(e,t)=>{let r=e[0].dims,i=r.length,n=r[i-2],s=t.k,a=t.n,o=r.slice(0,i-2),u=z.size(o),d=e[1].dims[2]/4,p=e[0].dataType,h=Pe(t.k),m=Pe(d),_=Pe(a),y=o.concat([n,a]),x=n>1&&a/_%2===0?2:1,S=z.size(y)/_/x,b=64,w=[],k=[u,n,s/h],T=z.convertShape(e[1].dims).slice();T.splice(-1,1,d/m),w.push(...X(k)),w.push(...X(T)),w.push(...X(e[2].dims)),e.length===4&&w.push(...X(z.convertShape(e[3].dims)));let I=[u,n,a/_];w.push(...X(I));let A=O=>{let v=k.length,D=B("a",e[0].dataType,v,h),P=B("b",12,T.length,m),q=B("scales",e[2].dataType,e[2].dims.length),V=[D,P,q],W=e.length===4?B("zero_points",12,e[3].dims.length):void 0;W&&V.push(W);let R=I.length,j=H("output",e[0].dataType,R,_),J=nt(e[0].dataType),ne=(()=>{switch(h){case 1:return`array<${J}, 8>`;case 2:return`mat4x2<${J}>`;case 4:return`mat2x4<${J}>`;default:throw new Error(`${h}-component is not supported.`)}})(),ue=Math.floor(32/t.bits),ee=Math.floor(ue/8),Ie=()=>{let Q="";for(let U=0;U<ee;U++){let Ae=U*t.bits*4,Re=Ae+t.bits;Q+=`
          // reuse a data (pass ${U})
            var input_offset${U>0?U:""} = ${U===0?D.indicesToOffset(`${D.type.indices}(batch, row, word_offset)`):"input_offset"};
            var a_data${U>0?U:""}: ${ne};
            for (var j${U>0?U:""}: u32 = 0; j${U>0?U:""} < ${8/h}; j${U>0?U:""}++) {
              a_data${U>0?U:""}[j${U>0?U:""}] = ${D.getByOffset(`input_offset${U>0?U:""}`)};
              input_offset${U>0?U:""}++;
            }
          `;for(let Ee=0;Ee<_*x;Ee++)Q+=`
            b_value = ${m===1?`b${Ee}_data`:`b${Ee}_data[i]`};
            ${t.bits===2?`{
              let half_word = b_value >> ${U*16}u;
              let byte_lo = half_word & 0xFFu;
              let byte_hi = (half_word >> 8u) & 0xFFu;
              let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
              b_value_lower = unpack4xU8(spread_word & b_mask);
              b_value_upper = unpack4xU8((spread_word >> 2u) & b_mask);
            }`:`b_value_lower = unpack4xU8((b_value >> ${Ae}u) & b_mask);
            b_value_upper = unpack4xU8((b_value >> ${Re}u) & b_mask);`}
            b_quantized_values = ${ne}(${Array.from({length:4},(yt,dt)=>`${J}(b_value_lower[${dt}]), ${J}(b_value_upper[${dt}])`).join(", ")});
            b_dequantized_values = ${h===1?`${ne}(${Array.from({length:8},(yt,dt)=>`(b_quantized_values[${dt}] - ${W?`zero_point${Ee}`:"zero_point"}) * scale${Ee}`).join(", ")});`:`(b_quantized_values - ${ne}(${Array(8).fill(`${W?`zero_point${Ee}`:"zero_point"}`).join(",")})) * scale${Ee};`};
            workgroup_shared[local_id.x * ${x} + ${Math.floor(Ee/_)}]${_>1?`[${Ee%_}]`:""} += ${Array.from({length:8/h},(yt,dt)=>`${h===1?`a_data${U>0?U:""}[${dt}] * b_dequantized_values[${dt}]`:`dot(a_data${U>0?U:""}[${dt}], b_dequantized_values[${dt}])`}`).join(" + ")};
          `}return Q},M=()=>{let Q=`
            var col_index = col * ${_};
            ${W?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (nBlocksPerCol + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${J}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            `;for(let U=0;U<_*x;U++)Q+=`
            let scale${U} = ${q.getByOffset("col_index * nBlocksPerCol + block")};
            ${W?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            zero_point_word = ${W.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${U} = ${J}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:""}
            col_index += 1;`;return Q},K=()=>{let Q=`col_index = col * ${_};`;for(let U=0;U<_*x;U++)Q+=`
            let b${U}_data = ${P.getByIndices(`${P.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return Q+=`
            var b_value: u32;
            let b_mask: u32 = ${t.bits===2?"0x03030303u":"0x0F0F0F0Fu"};
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${ne};
            var b_dequantized_values: ${ne};`,Q};return`
        var<workgroup> workgroup_shared: array<${j.type.value}, ${x*b}>;
        ${O.declareVariables(...V,j)}
        ${O.mainStart([b,1,1])}
          let output_indices = ${j.offsetToIndices(`(global_idx / ${b}) * ${x}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${b}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/h};
            ${M()}
            for (var word: u32 = 0; word < ${d}; word += ${m}) {
              ${K()}
              for (var i: u32 = 0; i < ${m}; i++) {
                ${Ie()}
                word_offset += ${ue/h};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${x}) {
            var output_value: ${j.type.value} = ${j.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${b}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${x};
            }
            ${j.setByIndices(`${j.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${h};${m};${_};${x};${b}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:y,dataType:p}],dispatchGroup:{x:S},programUniforms:w}),getShaderSource:A}},u1=(e,t)=>{let r=e[0].dims,i=r.length,n=r[i-2],s=t.k,a=t.n,o=r.slice(0,i-2),u=z.size(o),d=e[1].dims[2]/4,p=e[0].dataType,h=Pe(t.k),m=Pe(d),_=o.concat([n,a]),y=128,x=a%8===0?8:a%4===0?4:1,S=y/x,b=Math.floor(32/t.bits),w=S*m*b,k=w/h,T=w/t.blockSize,I=z.size(_)/x,A=[],O=[u,n,s/h],v=z.convertShape(e[1].dims).slice();v.splice(-1,1,d/m),A.push(...X(O)),A.push(...X(v)),A.push(...X(e[2].dims)),e.length===4&&A.push(...X(z.convertShape(e[3].dims)));let D=[u,n,a];A.push(...X(D));let P=q=>{let V=O.length,W=B("a",e[0].dataType,V,h),R=B("b",12,v.length,m),j=B("scales",e[2].dataType,e[2].dims.length),J=[W,R,j],ne=e.length===4?B("zero_points",12,e[3].dims.length):void 0;ne&&J.push(ne);let ue=D.length,ee=H("output",e[0].dataType,ue),Ie=nt(e[0].dataType),M=()=>{switch(h){case 1:return`
          let a_data0 = vec4<${Ie}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${Ie}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${Ie}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${Ie}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${h}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${W.type.value}, ${k}>;
        var<workgroup> inter_results: array<array<${ee.type.value}, ${S}>, ${x}>;
        ${q.declareVariables(...J,ee)}
        ${q.mainStart([S,x,1])}
          let output_indices = ${ee.offsetToIndices(`workgroup_index * ${x}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${T} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${k};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${k}; a_offset += ${y})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${W.getByIndices(`${W.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${W.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${T} + local_id.x;
            ${ne?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (n_blocks_per_col + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            let zero_point_word = ${ne.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${Ie}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${Ie}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            let scale = ${j.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${R.getByIndices(`${R.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/h};
            for (var i: u32 = 0; i < ${m}; i++) {
              let b_value = ${m===1?"b_data":"b_data[i]"};
              ${(()=>{let K=Math.floor(b/8),Q="";for(let U=0;U<K;U++){let Ae=U*t.bits*4,Re=Ae+t.bits;Q+=`
              ${M()}
              {${t.bits===2?`
                let half_word = b_value >> ${U*16}u;
                let byte_lo = half_word & 0xFFu;
                let byte_hi = (half_word >> 8u) & 0xFFu;
                let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
                let b_value_lower = unpack4xU8(spread_word & 0x03030303u);
                let b_value_upper = unpack4xU8((spread_word >> 2u) & 0x03030303u);`:`
                let b_value_lower = unpack4xU8((b_value >> ${Ae}u) & 0x0F0F0F0Fu);
                let b_value_upper = unpack4xU8((b_value >> ${Re}u) & 0x0F0F0F0Fu);`}
                let b_quantized_values = mat2x4<${Ie}>(${Array.from({length:4},(Ee,yt)=>`${Ie}(b_value_lower[${yt}]), ${Ie}(b_value_upper[${yt}])`).join(", ")});
                let b_dequantized_values = (b_quantized_values - mat2x4<${Ie}>(${Array(8).fill("zero_point").join(",")})) * scale;
                inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(Ee,yt)=>`${`dot(a_data${yt}, b_dequantized_values[${yt}])`}`).join(" + ")};
              }
              word_offset += ${8/h};`}return Q})()}
            }
            workgroupBarrier();
          }

          if (local_idx < ${x}) {
            var output_value: ${ee.type.value} = ${ee.type.value}(0);
            for (var b = 0u; b < ${S}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${ee.setByIndices(`${ee.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${h};${m};${S};${x}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:_,dataType:p}],dispatchGroup:{x:I},programUniforms:A}),getShaderSource:P}},p_=(e,t)=>{a1(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(u1(e.inputs,t)):e.compute(o1(e.inputs,t))},h_=e=>$e(e)}),l1,d1,c1,p1,h1,f1,m1,g1,f_,Ox=L(()=>{"use strict";ae(),le(),de(),l1=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},d1=(e,t,r)=>{let i="";for(let n=t-1;n>=0;--n)i+=`
            k = i32(${e.indicesGet("indices",n)}) - ${Z("uniforms.pads",n,r)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${Z("uniforms.x_shape",n,t)})) {
              break;
            }
            offset += k * i32(${Z("uniforms.x_strides",n,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${i}
            value = x[offset];
          }
      `},c1=(e,t,r)=>{let i="";for(let n=t-1;n>=0;--n)i+=`
                k = i32(${e.indicesGet("indices",n)}) - ${Z("uniforms.pads",n,r)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${Z("uniforms.x_shape",n,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${Z("uniforms.x_shape",n,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${Z("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},p1=(e,t,r)=>{let i="";for(let n=t-1;n>=0;--n)i+=`
                k = i32(${e.indicesGet("indices",n)}) - ${Z("uniforms.pads",n,r)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${Z("uniforms.x_shape",n,t)})) {
                  k = i32(${Z("uniforms.x_shape",n,t)}) - 1;
                }
                offset += k * i32(${Z("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},h1=(e,t,r)=>{let i="";for(let n=t-1;n>=0;--n)i+=`
                k = i32(${e.indicesGet("indices",n)}) - ${Z("uniforms.pads",n,r)};
                if (k < 0)  {
                  k += i32(${Z("uniforms.x_shape",n,t)}]);
                }
                if (k >= i32(${Z("uniforms.x_shape",n,t)})) {
                  k -= i32(${Z("uniforms.x_shape",n,t)});
                }
                offset += k * i32(${Z("uniforms.x_strides",n,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},f1=(e,t,r)=>{switch(r.mode){case 0:return d1(e,t,r.pads.length);case 1:return c1(e,t,r.pads.length);case 2:return p1(e,t,r.pads.length);case 3:return h1(e,t,r.pads.length);default:throw new Error("Invalid mode")}},m1=(e,t)=>{let r=z.padShape(e[0].dims.slice(),t.pads),i=e[0].dims,n=z.size(r),s=[{type:12,data:n},{type:6,data:t.pads}],a=e.length>=3&&e[2].data;t.mode===0&&s.push({type:a?e[2].dataType:1,data:t.value}),s.push(...X(e[0].dims,r));let o=["rank"],u=d=>{let p=H("output",e[0].dataType,r.length),h=B("x",e[0].dataType,i.length),m=h.type.value,_=f1(p,i.length,t),y=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&y.push({name:"constant_value",type:a?m:"f32"}),`
            ${d.registerUniforms(y).declareVariables(h,p)}
            ${d.mainStart()}
            ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${p.offsetToIndices("global_idx")};

            var value = ${m}(0);
            ${_}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${a}`,inputDependencies:o},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(z.size(r)/64)},programUniforms:s}),getShaderSource:u}},g1=(e,t)=>{if(e.length>1){let r=e[1].getBigInt64Array(),i=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,n=e[0].dims.length,s=new Int32Array(2*n).fill(0);if(e.length>=4){let o=e[3].getBigInt64Array();for(let u=0;u<o.length;u++)s[Number(o[u])]=Number(r[u]),s[Number(o[u])+n]=Number(r[u+o.length])}else r.forEach((o,u)=>s[Number(u)]=Number(o));let a=[];return s.forEach(o=>a.push(o)),{mode:t.mode,value:i,pads:a}}else return t},f_=(e,t)=>{l1(e.inputs);let r=g1(e.inputs,t);e.compute(m1(e.inputs,r),{inputs:[0]})}}),Rn,Jo,eu,tu,ru,y1,_1,iu,nu,m_,g_,su,y_,__,au,w_,b_,$_,v_,zx=L(()=>{"use strict";Pt(),ae(),le(),de(),Rn=e=>{if(Oe.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},Jo=(e,t,r)=>{let i=t.format==="NHWC",n=e.dims.slice();i&&n.splice(1,0,n.pop());let s=Object.hasOwnProperty.call(t,"dilations"),a=t.kernelShape.slice(),o=t.strides.slice(),u=s?t.dilations.slice():[],d=t.pads.slice();ia.adjustPoolAttributes(r,n,a,o,u,d);let p=ia.computePoolOutputShape(r,n,o,u,a,d,t.autoPad,t.ceilMode),h=Object.assign({},t);s?Object.assign(h,{kernelShape:a,strides:o,pads:d,dilations:u,cacheKey:t.cacheKey}):Object.assign(h,{kernelShape:a,strides:o,pads:d,cacheKey:t.cacheKey});let m=p.slice();return m.push(m.splice(1,1)[0]),[h,i?m:p]},eu=(e,t)=>{let r=t.format==="NHWC",i=z.size(e),n=z.size(t.kernelShape),s=[{type:12,data:i},{type:12,data:n}],a=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let o=t.kernelShape[t.kernelShape.length-1],u=t.strides[t.strides.length-1],d=t.pads[t.pads.length/2-1],p=t.pads[t.pads.length-1],h=!!(d+p);s.push({type:12,data:o},{type:12,data:u},{type:12,data:d},{type:12,data:p}),a.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let m=!1;if(t.kernelShape.length===2){let _=t.kernelShape[t.kernelShape.length-2],y=t.strides[t.strides.length-2],x=t.pads[t.pads.length/2-2],S=t.pads[t.pads.length-2];m=!!(x+S),s.push({type:12,data:_},{type:12,data:y},{type:12,data:x},{type:12,data:S}),a.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[s,a,!0,h,m]}else{if(r)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let o=z.computeStrides(t.kernelShape);s.push({type:12,data:o},{type:12,data:t.pads},{type:12,data:t.strides}),a.push({name:"kernelStrides",type:"u32",length:o.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let u=t.pads.reduce((d,p)=>d+p);return[s,a,!!u,!1,!1]}},tu=(e,t,r,i,n,s,a,o,u,d,p,h)=>{let m=n.format==="NHWC",_=t.type.value,y=H("output",t.type.tensor,i);if(n.kernelShape.length<=2){let x="",S="",b="",w=r-(m?2:1);if(p?x=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${w}] = indices[${w}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${w}] < 0 || xIndices[${w}]
                      >= uniforms.x_shape[${w}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${s}
                }`:x=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${w}] = indices[${w}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${s}
                }`,n.kernelShape.length===2){let k=r-(m?3:2);h?S=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${k}] = indices[${k}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${k}] < 0 || xIndices[${k}] >= uniforms.x_shape[${k}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:S=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${k}] = indices[${k}] * uniforms.sh - uniforms.phStart + j;
                `,b=`
              }
            `}return`
            ${e.registerUniforms(u).declareVariables(t,y)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${y.offsetToIndices("global_idx")};
              var xIndices = ${y.offsetToIndices("global_idx")};

              var value = ${_}(${o});
              var pad = 0;
              ${S}
              ${x}
              ${b}
              ${a}

              output[global_idx] = value;
            }`}else{if(m)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let x=n.kernelShape.length,S=n.pads.length,b="";return d?b=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${s}
              }`:b=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${s}
            `,`
            ${e.registerUniforms(u).declareVariables(t,y)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${y.offsetToIndices("global_idx")};
              var xIndices = ${y.offsetToIndices("global_idx")};

              var offsets: array<u32, ${x}>;

              var value = ${_}(${o});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${x-1}u; j++) {
                  offsets[j] = offset / ${Z("uniforms.kernelStrides","j",x)};
                  offset -= offsets[j] * ${Z("uniforms.kernelStrides","j",x)};
                }
                offsets[${x-1}] = offset;

                isPad = false;
                for (var j = ${r-x}u; j < ${r}u; j++) {
                  xIndices[j] = indices[j] * ${Z("uniforms.strides",`j - ${r-x}u`,x)}
                    + offsets[j - ${r-x}u] - ${Z("uniforms.pads","j - 2u",S)};
                  ${b}
              }
              ${a}

              output[global_idx] = value;
            }`}},ru=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,y1=e=>`${ru(e)};${e.countIncludePad}`,_1=e=>`${ru(e)};${e.storageOrder};${e.dilations}`,iu=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),nu=(e,t,r,i)=>{let[n,s]=Jo(t,i,r),a=B("x",t.dataType,t.dims.length),o=a.type.value,u="value += x_val;",d="";n.countIncludePad?d+=`value /= ${o}(uniforms.kernelSize);`:d+=`value /= ${o}(i32(uniforms.kernelSize) - pad);`;let[p,h,m,_,y]=eu(s,n);p.push(...X(t.dims,s));let x=["rank"];return{name:e,shaderCache:{hint:`${i.cacheKey};${m};${_};${y}`,inputDependencies:x},getRunData:()=>({outputs:[{dims:s,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(z.size(s)/64)},programUniforms:p}),getShaderSource:S=>tu(S,a,t.dims.length,s.length,n,u,d,0,h,m,_,y)}},m_=e=>{let t=e.count_include_pad!==0,r=iu(e);if(r.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding/divisor) is not yet implemented in the WebGPU AveragePool kernel");let i={countIncludePad:t,...r,cacheKey:""};return{...i,cacheKey:y1(i)}},g_=(e,t)=>{Rn(e.inputs),e.compute(nu("AveragePool",e.inputs[0],!1,t))},su={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},y_=e=>{let t=e.format;return{format:t,...su,cacheKey:t}},__=(e,t)=>{Rn(e.inputs),e.compute(nu("GlobalAveragePool",e.inputs[0],!0,t))},au=(e,t,r,i)=>{let[n,s]=Jo(t,i,r),a=`
      value = max(x_val, value);
    `,o="",u=B("x",t.dataType,t.dims.length),d=["rank"],[p,h,m,_,y]=eu(s,n);return p.push(...X(t.dims,s)),{name:e,shaderCache:{hint:`${i.cacheKey};${m};${_};${y}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:s,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(z.size(s)/64)},programUniforms:p}),getShaderSource:x=>tu(x,u,t.dims.length,s.length,n,a,o,t.dataType===10?-65504:-1e5,h,m,_,y)}},w_=(e,t)=>{Rn(e.inputs),e.compute(au("MaxPool",e.inputs[0],!1,t))},b_=e=>{let t=e.storage_order,r=e.dilations,i=iu(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(i.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding) is not yet implemented in the WebGPU MaxPool kernel");let n={storageOrder:t,dilations:r,...i,cacheKey:""};return{...n,cacheKey:_1(n)}},$_=e=>{let t=e.format;return{format:t,...su,cacheKey:t}},v_=(e,t)=>{Rn(e.inputs),e.compute(au("GlobalMaxPool",e.inputs[0],!0,t))}}),w1,b1,x_,S_,Rx=L(()=>{"use strict";ae(),le(),Fe(),de(),w1=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((r,i)=>r===e[2].dims[i]).reduce((r,i)=>r&&i,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((n,s)=>s===t.axis||n===e[0].dims[s]).reduce((n,s)=>n&&s,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let r=e[0].dims[t.axis],i=e[1].dims[t.axis];if(t.blockSize<Math.ceil(r/i)||t.blockSize>Math.ceil(r/(i-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},b1=(e,t)=>{let r=z.normalizeAxis(t.axis,e[0].dims.length),i=e[0].dataType,n=i===3,s=e[0].dims,a=e[1].dataType,o=z.size(s),u=i===3||i===2,d=u?[Math.ceil(z.size(e[0].dims)/4)]:e[0].dims,p=e[1].dims,h=e.length>2?e[2]:void 0,m=h?u?[Math.ceil(z.size(h.dims)/4)]:h.dims:void 0,_=p.length===0||p.length===1&&p[0]===1,y=_===!1&&p.length===1,x=Pe(o),S=_&&(!u||x===4),b=S?x:1,w=S&&!u?x:1,k=B("input",u?12:i,d.length,w),T=B("scale",a,p.length),I=h?B("zero_point",u?12:i,m.length):void 0,A=H("output",a,s.length,b),O=[k,T];I&&O.push(I);let v=[d,p];h&&v.push(m);let D=[{type:12,data:o/b},{type:12,data:r},{type:12,data:t.blockSize},...X(...v,s)],P=q=>{let V=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${q.registerUniforms(V).declareVariables(...O,A)}
      ${q.mainStart()}
          ${q.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${A.offsetToIndices("global_idx")};

          // Set input x
          ${u?`
            let input = ${k.getByOffset("global_idx / 4")};
            let x_vec = ${n?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${b===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${k.getByOffset("global_idx")};`};

          // Set scale input
          ${_?`let scale_value= ${T.getByOffset("0")}`:y?`
            let scale_index = ${A.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${T.getByOffset("scale_index")};`:`
            var scale_indices: ${T.type.indices} = output_indices;
            let index = ${T.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${T.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${T.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${I?_?u?`
                let zero_point_input = ${I.getByOffset("0")};
                let zero_point_vec =  ${n?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${I.getByOffset("0")}`:y?u?`
                let zero_point_index = ${A.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${I.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${n?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${A.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${I.getByOffset("zero_point_index")};`:u?`
                let zero_point_offset = ${T.indicesToOffset("scale_indices")};
                let zero_point_input = ${I.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${n?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${I.getByIndices("scale_indices")};`:`let zero_point_value = ${u?n?"i32":"u32":k.type.value}(0);`};
      // Compute and write output
      ${A.setByOffset("global_idx",`${A.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:I?["rank","rank","rank"]:["rank","rank"]},getShaderSource:P,getRunData:()=>({outputs:[{dims:s,dataType:a}],dispatchGroup:{x:Math.ceil(o/b/64),y:1,z:1},programUniforms:D})}},x_=(e,t)=>{w1(e.inputs,t),e.compute(b1(e.inputs,t))},S_=e=>$e({axis:e.axis,blockSize:e.blockSize})}),$1,v1,k_,Mx=L(()=>{"use strict";Pt(),ae(),de(),$1=(e,t,r)=>{let i=e===t,n=e<t&&r<0,s=e>t&&r>0;if(i||n||s)throw new Error("Range these inputs' contents are invalid.")},v1=(e,t,r,i)=>{let n=Math.abs(Math.ceil((t-e)/r)),s=[n],a=n,o=[{type:12,data:a},{type:i,data:e},{type:i,data:r},...X(s)],u=d=>{let p=H("output",i,s.length),h=p.type.value,m=[{name:"outputSize",type:"u32"},{name:"start",type:h},{name:"delta",type:h}];return`
        ${d.registerUniforms(m).declareVariables(p)}
        ${d.mainStart()}
        ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${h}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${i}`},getShaderSource:u,getRunData:()=>({outputs:[{dims:s,dataType:i}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:o})}},k_=e=>{let t=0,r=0,i=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],r=e.inputs[1].getInt32Array()[0],i=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],r=e.inputs[1].getFloat32Array()[0],i=e.inputs[2].getFloat32Array()[0]),Oe.webgpu.validateInputContent&&$1(t,r,i),e.compute(v1(t,r,i,e.inputs[0].dataType),{inputs:[]})}}),x1,S1,E_,T_,Nx=L(()=>{"use strict";ae(),le(),Fe(),de(),x1=(e,t,r,i)=>{if(e!=="none"&&i!=="i32"&&i!=="u32"&&i!=="f32")throw new Error(`Input ${i} is not supported with reduction ${e}.`);let n=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,s=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${r};`;case"add":return i==="i32"||i==="u32"?`atomicAdd(&${t}, bitcast<${i}>(${r}));`:`
              ${n}bitcast<${i}>(oldValue) + (${r})${s}`;case"max":return i==="i32"||i==="u32"?`atomicMax(&${t}, bitcast<${i}>(${r}));`:`
                ${n}max(bitcast<f32>(oldValue), (${r}))${s}`;case"min":return i==="i32"||i==="u32"?`atomicMin(&${t}, bitcast<${i}>(${r}));`:`${n}min(bitcast<${i}>(oldValue), (${r}))${s}`;case"mul":return`${n}(bitcast<${i}>(oldValue) * (${r}))${s}`;default:throw new Error(`Reduction ${e} is not supported.`)}},S1=(e,t)=>{let r=e[0].dims,i=e[1].dims,n=r,s=1,a=Math.ceil(z.sizeToDimension(i,i.length-1)/s),o=i[i.length-1],u=z.sizeFromDimension(r,o),d=[{type:12,data:a},{type:12,data:o},{type:12,data:u},...X(e[1].dims,e[2].dims,n)],p=h=>{let m=B("indices",e[1].dataType,e[1].dims.length),_=B("updates",e[2].dataType,e[2].dims.length,s),y=t.reduction!=="none"&&t.reduction!==""?Q0("output",e[0].dataType,n.length):H("output",e[0].dataType,n.length,s);return`
      ${h.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(m,_,y)}
      ${h.mainStart()}
        ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var data_offset = 0u;
  let indices_start = uniforms.last_index_dimension * global_idx;
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${e[0].dims.length===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${x1(t.reduction,"output[data_offset + i]","value",y.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:d}),getShaderSource:p}},E_=e=>$e({reduction:e.reduction}),T_=(e,t)=>{e.compute(S1(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),k1,E1,T1,ou,I1,A1,C1,O1,z1,R1,M1,N1,uu,B1,D1,L1,P1,U1,I_,A_,Bx=L(()=>{"use strict";ae(),le(),Fe(),de(),k1=(e,t)=>{if(e.every(r=>r>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},E1=(e,t,r)=>{t.every(n=>n>=0&&n<r||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let i=new Array(r).fill(1);return t.forEach((n,s)=>i[n]=e[s]),i},T1=(e,t,r,i,n,s)=>{let[a,o,u]=r>10?[1,2,3]:[-1,e.length>1?1:-1,-1],d=e[0].dims.length;if(a>0&&e.length>a&&e[a].dims.length>0)e[a].getFloat32Array().forEach(p=>s.push(p));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(o>0&&e.length>o&&e[o].dims.length===1&&e[o].dims[0]>0){if(e[o].getFloat32Array().forEach(p=>i.push(p)),i.length!==0&&i.length!==d&&r>=18&&i.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");k1(i,t),t.axes.length>0&&E1(i,t.axes,d).forEach((p,h)=>i[h]=p)}if(u>0&&e.length>u&&e[u].dims.length===1&&e[u].dims[0]>0&&(e[u].getBigInt64Array().forEach(p=>n.push(Number(p))),n.length!==0&&n.length!==d&&r>=18&&n.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(i.length!==0&&i.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(n.length!==0&&n.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof i<"u"&&typeof n<"u"&&i.length>0&&n.length>d)throw new Error("Resize requires only of scales or sizes to be specified")},ou=(e,t,r,i)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${i}(big / (${r}));
  let fract = ${i}(big % (${r})) / ${i}(${r});
  return whole + fract;
`,I1=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${ou("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${ou("xResized","lengthOriginal - 1","lengthResized - 1",t)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",A1=(e,t,r)=>`fn getNearestPixelFromOriginal(xOriginal: ${r}, isDownSample: bool) -> ${r} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",C1=(e,t,r)=>{let i=new Array(r).fill(0).concat(new Array(r).fill(1)),n=e.length===0?i:e.slice();return t.length>0?(t.forEach((s,a)=>{i[s]=n[a],i[a+r]=n[t.length+a]}),i):n},O1=(e,t,r,i)=>{let n=[];if(r.length>0)if(i.length>0){if(e.forEach(s=>n.push(s)),Math.max(...i)>e.length)throw new Error("axes is out of bound");i.forEach((s,a)=>n[s]=r[a])}else r.forEach(s=>n.push(s));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");n=e.map((s,a)=>Math.round(s*t[a]))}return n},z1=(e,t,r)=>{let i=(()=>{switch(r.keepAspectRatioPolicy){case"not_larger":return r.axes.length>0?Math.min(...r.axes.map(s=>t[s]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return r.axes.length>0?Math.max(...r.axes.map(s=>t[s]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${r.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let n=e.slice();return r.axes.length>0?(r.axes.forEach(s=>t[s]=i),r.axes.forEach(s=>n[s]=Math.round(e[s]*t[s]))):(t.fill(i,0,t.length),n.forEach((s,a)=>n[a]=Math.round(s*t[a]))),n},R1=(e,t,r,i,n)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${r.length}> {
      var original_indices: array<${e.type.value}, ${r.length}>;
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${Z("uniforms.scales","i",i)};
        var roi_low = ${Z("uniforms.roi","i",n)};
        var roi_hi = ${Z("uniforms.roi",`i + ${t.length}`,n)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${Z("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${Z("uniforms.output_shape","i",r.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,M1=(e,t,r,i,n,s,a)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${i.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${Z("uniforms.scales","i",n)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${Z("uniforms.roi","i",s)};
          var roi_hi = ${Z("uniforms.roi",`i + ${r.length}`,s)};
          var input_shape_i = ${Z("uniforms.input_shape","i",r.length)};
          var output_shape_i = ${Z("uniforms.output_shape","i",i.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${a} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,N1=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${Z("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,uu=(e,t,r,i)=>e.rank>i?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",r,"batch")};
`:"",B1=(e,t,r,i,n)=>{let[s,a,o,u]=r.length===2?[-1,0,1,-1]:[0,2,3,1],d=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${d} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",a,`max(0, min(row, ${r[a]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(col, ${r[o]} - 1))`)};
      ${uu(e,u,s,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${d} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${d} = originalIndices[${a}];
      var col:${d} = originalIndices[${o}];
      ${i?`if (row < 0 || row > (${r[a]} - 1) || col < 0 || col > (${r[o]} - 1)) {
        return ${n};
      }`:""};
      row = max(0, min(row, ${r[a]} - 1));
      col = max(0, min(col, ${r[o]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${r.length>2?`u32(originalIndices[${u}])`:"0"};
      var batch: u32 =  ${r.length>2?`u32(originalIndices[${s}])`:"0"};
      var x11: ${d} = getInputValue(batch, channel, row1, col1);
      var x12: ${d} = getInputValue(batch, channel, row1, col2);
      var x21: ${d} = getInputValue(batch, channel, row2, col1);
      var x22: ${d} = getInputValue(batch, channel, row2, col2);
      var dx1: ${d} = abs(row - ${d}(row1));
      var dx2: ${d} = abs(${d}(row2) - row);
      var dy1: ${d} = abs(col - ${d}(col1));
      var dy2: ${d} = abs(${d}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},D1=(e,t,r,i,n,s,a,o,u,d)=>{let p=r.length===2,h=!0,[m,_]=p?[0,1]:h?[2,3]:[1,2],y=e.type.value,x=S=>{let b=S===m?"row":"col";return`
      fn ${b}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${y} {
        var output_index = ${t.indicesGet("output_indices",S)};
        var originalIdx: ${y} = getOriginalCoordinateFromResizedCoordinate(output_index, ${n[S]},
        ${i[S]}, ${r[S]}, ${s[S]}, ${s[S]} + ${r.length});
        var fractOriginalIdx: ${y} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${o} && (originalIdx < 0 || originalIdx > (${r[S]} - 1))) {
          return ${u};
        }
        var data: array<${y}, 4> = array<${y}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${b}: ${y} = originalIdx + ${y}(i);
          if (${b} < 0 || ${b} >= ${r[S]}) {
            ${d?`coefs[i + 1] = 0.0;
                        continue;`:o?`return ${u};`:`${b} = max(0, min(${b}, ${r[S]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",S,`u32(${b})`)};
          data[i + 1] = ${S===m?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${x(m)};
    ${x(_)};
  fn getCubicInterpolationCoefs(s: ${y}) -> array<${y}, 4> {
    var absS = abs(s);
    var coeffs: array<${y}, 4> = array<${y}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${y} = 1.0 - absS;
    var twoMinusAbsS: ${y} = 2.0 - absS;
    var onePlusAbsS: ${y} = 1.0 + absS;
    coeffs[0] = ((${a} * onePlusAbsS - 5 * ${a}) * onePlusAbsS + 8 * ${a}) * onePlusAbsS - 4 * ${a};
    coeffs[1] = ((${a} + 2) * absS - (${a} + 3)) * absS * absS + 1;
    coeffs[2] = ((${a} + 2) * oneMinusAbsS - (${a} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${a} * twoMinusAbsS - 5 * ${a}) * twoMinusAbsS + 8 * ${a}) * twoMinusAbsS - 4 * ${a};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${y}, 4>, coefs: array<${y}, 4>) -> ${y} {
    var coefsSum: ${y} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${y} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},L1=(e,t,r,i,n)=>{let[s,a,o,u,d]=r.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],p=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${p} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",a,`max(0, min(depth, ${r[a]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(height, ${r[o]} - 1))`)};
      ${e.indicesSet("input_indices",u,`max(0, min(width, ${r[u]} - 1))`)};
      ${uu(e,d,s,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${p} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${p} = originalIndices[${a}];
      var height:${p} = originalIndices[${o}];
      var width:${p} = originalIndices[${u}];
      ${i?`if (depth < 0 || depth > (${r[a]} - 1) || height < 0 || height > (${r[o]} - 1) || width < 0 || (width > ${r[u]} - 1)) {
      return ${n};
        }`:""};

    depth = max(0, min(depth, ${r[a]} - 1));
      height = max(0, min(height, ${r[o]} - 1));
      width = max(0, min(width, ${r[u]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${r.length>3?`u32(originalIndices[${d}])`:"0"};
      var batch: u32 =  ${r.length>3?`u32(originalIndices[${s}])`:"0"};

      var x111: ${p} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${p} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${p} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${p} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${p} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${p} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${p} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${p} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${p} = abs(depth - ${p}(depth1));
      var dx2: ${p} = abs(${p}(depth2) - depth);
      var dy1: ${p} = abs(height - ${p}(height1));
      var dy2: ${p} = abs(${p}(height2) - height);
      var dz1: ${p} = abs(width - ${p}(width1));
      var dz2: ${p} = abs(${p}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},P1=(e,t,r,i,n,s)=>{let a=e.dims,o=C1(s,t.axes,a.length),u=O1(a,i,n,t.axes),d=i.slice();i.length===0&&(d=a.map((w,k)=>w===0?1:u[k]/w),t.keepAspectRatioPolicy!=="stretch"&&(u=z1(a,d,t)));let p=H("output",e.dataType,u.length),h=B("input",e.dataType,a.length),m=z.size(u),_=a.length===u.length&&a.every((w,k)=>w===u[k]),y=t.coordinateTransformMode==="tf_crop_and_resize",x=t.extrapolationValue,S=h.type.value,b=w=>`
      ${_?"":`
      ${I1(t.coordinateTransformMode,S)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${N1(h,a)};
              ${A1(t.nearestMode,r,S)};
              ${M1(h,p,a,u,d.length,o.length,y)};
              `;case"linear":return`
              ${R1(p,a,u,d.length,o.length)};
              ${(()=>{if(a.length===2||a.length===4)return`${B1(h,p,a,y,x)}`;if(a.length===3||a.length===5)return`${L1(h,p,a,y,x)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(a.length===2||a.length===4)return`${D1(h,p,a,u,d,o,t.cubicCoeffA,y,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${w.registerUniform("output_size","u32").registerUniform("scales","f32",d.length).registerUniform("roi","f32",o.length).declareVariables(h,p)}
      ${w.mainStart()}
        ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${_?"output[global_idx] = input[global_idx];":`
        let output_indices = ${p.offsetToIndices("global_idx")};
        var input_indices: ${h.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${h.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${a.length===2||a.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${r}|${d.length>0?t.mode==="cubic"?d:d.length:""}|${n.length>0?n:""}|${o.length>0?o:""}|${_}|${t.mode==="nearest"?a.length:a}`,inputDependencies:["rank"]},getShaderSource:b,getRunData:()=>({outputs:[{dims:u,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:[{type:12,data:m},{type:1,data:d},{type:1,data:o},...X(a,u)]})}},U1=e=>{let t=e.customDataBuffer;return new Uint32Array(t.buffer,t.byteOffset,1)[0]},I_=(e,t)=>{let r=[],i=[],n=[],s=U1(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");T1(e.inputs,t,s,r,i,n),e.compute(P1(e.inputs[0],t,s,r,i,n),{inputs:[0]})},A_=e=>{let t=e.antialias,r=e.axes,i=e.coordinateTransformMode,n=e.cubicCoeffA,s=e.excludeOutside!==0,a=e.extrapolationValue,o=e.keepAspectRatioPolicy,u=e.mode,d=e.nearestMode===""?"simple":e.nearestMode;return $e({antialias:t,axes:r,coordinateTransformMode:i,cubicCoeffA:n,excludeOutside:s,extrapolationValue:a,keepAspectRatioPolicy:o,mode:u,nearestMode:d})}}),F1,V1,C_,Dx=L(()=>{"use strict";ae(),le(),de(),F1=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],r=e[1],i=e[2];if(t.dataType!==r.dataType||t.dataType!==i.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(r.dims.length!==3&&r.dims.length!==2)throw new Error("Skip must be 2D or 3D");let n=t.dims[t.dims.length-1],s=t.dims[t.dims.length-2];if(r.dims[r.dims.length-1]!==n)throw new Error("Skip must have the same hidden size as input");if(r.dims[r.dims.length-2]!==s)throw new Error("Skip must have the same sequence length as input");if(i.dims.length!==1)throw new Error("Gamma must be 1D");if(i.dims[i.dims.length-1]!==n)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let a=e[3];if(a.dims.length!==1)throw new Error("Beta must be 1D");if(a.dims[a.dims.length-1]!==n)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let a=e[4];if(a.dims.length!==1)throw new Error("Bias must be 1D");if(a.dims[a.dims.length-1]!==n)throw new Error("Bias must have the same hidden size as input")}},V1=(e,t,r,i)=>{let n=t.simplified,s=e[0].dims,a=z.size(s),o=s,u=a,d=s.slice(-1)[0],p=i?s.slice(0,-1).concat(1):[],h=!n&&e.length>3,m=e.length>4,_=i&&r>1,y=i&&r>2,x=r>3,S=64,b=Pe(d),w=[{type:12,data:u},{type:12,data:b},{type:12,data:d},{type:1,data:t.epsilon}],k=I=>{let A=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],O=[B("x",e[0].dataType,e[0].dims,b),B("skip",e[1].dataType,e[1].dims,b),B("gamma",e[2].dataType,e[2].dims,b)];h&&O.push(B("beta",e[3].dataType,e[3].dims,b)),m&&O.push(B("bias",e[4].dataType,e[4].dims,b)),O.push(H("output",e[0].dataType,o,b)),_&&O.push(H("mean_output",1,p)),y&&O.push(H("inv_std_output",1,p)),x&&O.push(H("input_skip_bias_sum",e[0].dataType,o,b));let v=nt(e[0].dataType),D=nt(1,b);return`

      ${I.registerUniforms(A).declareVariables(...O)}
      var<workgroup> sum_shared : array<${D}, ${S}>;
      var<workgroup> sum_squared_shared : array<${D}, ${S}>;

      ${I.mainStart([S,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${S};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${S};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${S-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${m?"bias[offset1d + i]":v+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${x?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${Hi(v,b,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${S};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${Yr("sum",b)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${Yr("square_sum",b)} / f32(uniforms.hidden_size) ${n?"":"- mean * mean"} + uniforms.epsilon);
        ${_?"mean_output[global_idx] = mean;":""}
        ${y?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${n?"":`- ${v}(mean)`}) *
            ${v}(inv_std_dev) * gamma[offset1d + i]
            ${h?"+ beta[offset1d + i]":""};
        }
      }`},T=[{dims:o,dataType:e[0].dataType}];return r>1&&T.push({dims:p,dataType:1}),r>2&&T.push({dims:p,dataType:1}),r>3&&T.push({dims:s,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${b};${_};${y};${x}`,inputDependencies:e.map((I,A)=>"type")},getShaderSource:k,getRunData:()=>({outputs:T,dispatchGroup:{x:Math.ceil(u/d)},programUniforms:w})}},C_=(e,t)=>{F1(e.inputs);let r=[0];e.outputCount>1&&r.push(-3),e.outputCount>2&&r.push(-3),e.outputCount>3&&r.push(3),e.compute(V1(e.inputs,t,e.outputCount,!1),{outputs:r})}}),G1,Mn,q1,lu,W1,H1,O_,z_,Lx=L(()=>{"use strict";ae(),le(),Fe(),de(),G1=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((r,i)=>{if(e[i+1].dataType!==6&&e[i+1].dataType!==7)throw new Error(`Input ${i} must be an array of int32 or int64`)})},Mn=(e,t)=>{let r=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(i=>r.push(Number(i)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(i=>r.push(Number(i)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return r},q1=(e,t)=>{if(e.length>1){let r=Mn(e,1),i=Mn(e,2),n=Mn(e,3);return n.length===0&&(n=[...Array(e[0].dims.length).keys()]),$e({starts:r,ends:i,axes:n})}else return t},lu=(e,t,r,i,n)=>{let s=e;return e<0&&(s+=r[i[t]]),n[t]<0?Math.max(0,Math.min(s,r[i[t]]-1)):Math.max(0,Math.min(s,r[i[t]]))},W1=(e,t,r)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${r.length-1}; i >= 0; i--) {
            let input_shape_i = ${Z("uniforms.input_shape","i",r.length)};
            let steps_i = ${Z("uniforms.steps","i",r.length)};
            let signs_i = ${Z("uniforms.signs","i",r.length)};
            let starts_i = ${Z("uniforms.starts","i",r.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,H1=(e,t)=>{let r=e[0].dims,i=z.size(r),n=t.axes.length>0?z.normalizeAxes(t.axes,r.length):[...Array(r.length).keys()],s=Mn(e,4);s.forEach(b=>b!==0||(()=>{throw new Error("step cannot be 0")})),s.length===0&&(s=Array(n.length).fill(1));let a=t.starts.map((b,w)=>lu(b,w,r,n,s)),o=t.ends.map((b,w)=>lu(b,w,r,n,s));if(n.length!==a.length||n.length!==o.length)throw new Error("start, ends and axes should have the same number of elements");if(n.length!==r.length)for(let b=0;b<r.length;++b)n.includes(b)||(a.splice(b,0,0),o.splice(b,0,r[b]),s.splice(b,0,1));let u=s.map(b=>Math.sign(b));s.forEach((b,w,k)=>{if(b<0){let T=(o[w]-a[w])/b,I=a[w],A=I+T*s[w];a[w]=A,o[w]=I,k[w]=-b}});let d=r.slice(0);n.forEach((b,w)=>{d[b]=Math.ceil((o[b]-a[b])/s[b])});let p={dims:d,dataType:e[0].dataType},h=H("output",e[0].dataType,d.length),m=B("input",e[0].dataType,e[0].dims.length),_=z.size(d),y=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:a.length},{name:"signs",type:"i32",length:u.length},{name:"steps",type:"u32",length:s.length}],x=[{type:12,data:_},{type:12,data:a},{type:6,data:u},{type:12,data:s},...X(e[0].dims,d)],S=b=>`
      ${b.registerUniforms(y).declareVariables(m,h)}
        ${W1(m,h,r)}
        ${b.mainStart()}
          ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${h.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${h.setByOffset("global_idx",m.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${u.length}_${a.length}_${s.length}`,inputDependencies:["rank"]},getShaderSource:S,getRunData:()=>({outputs:[p],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:x})}},O_=(e,t)=>{G1(e.inputs,t);let r=q1(e.inputs,t);e.compute(H1(e.inputs,r),{inputs:[0]})},z_=e=>{let t=e.starts,r=e.ends,i=e.axes;return $e({starts:t,ends:r,axes:i})}}),j1,K1,R_,M_,Px=L(()=>{"use strict";ae(),le(),Fe(),Jr(),de(),j1=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},K1=(e,t)=>{let r=e.inputs[0],i=r.dims,n=z.size(i),s=i.length,a=z.normalizeAxis(t.axis,s),o=a<i.length-1,u,d=[];o?(d=Array.from({length:s},(O,v)=>v),d[a]=s-1,d[s-1]=a,u=e.compute(Rt(r,d),{inputs:[r],outputs:[-1]})[0]):u=r;let p=u.dims,h=p[s-1],m=n/h,_=Pe(h),y=h/_,x=64;m===1&&(x=256);let S=(O,v)=>v===4?`max(max(${O}.x, ${O}.y), max(${O}.z, ${O}.w))`:v===2?`max(${O}.x, ${O}.y)`:v===3?`max(max(${O}.x, ${O}.y), ${O}.z)`:O,b=B("x",u.dataType,u.dims,_),w=H("result",u.dataType,u.dims,_),k=b.type.value,T=nt(u.dataType)==="f32"?`var threadMax = ${k}(-3.4028234663852886e+38f);`:`var threadMax = ${k}(-65504.0h);`,I=O=>`
      var<workgroup> rowMaxShared : ${k};
      var<workgroup> rowSumShared : ${k};
      var<workgroup> threadShared : array<${k}, ${x}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${k} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${k}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${O.registerUniform("packedCols","i32").declareVariables(b,w)}
      ${O.mainStart(x)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${x};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${T}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${k}(${S("threadShared[0]",_)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${k}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${k}(${Yr("threadShared[0]",_)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${k}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`,A=e.compute({name:"Softmax",shaderCache:{hint:`${_};${x}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:p,dataType:u.dataType}],dispatchGroup:{x:m},programUniforms:[{type:6,data:y}]}),getShaderSource:I},{inputs:[u],outputs:[o?-1:0]})[0];o&&e.compute(Rt(A,d),{inputs:[A]})},R_=(e,t)=>{j1(e.inputs),K1(e,t)},M_=e=>$e({axis:e.axis})}),du,Z1,Y1,X1,N_,Ux=L(()=>{"use strict";ae(),le(),de(),du=e=>Array.from(e.getBigInt64Array(),Number),Z1=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(du(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},Y1=(e,t)=>{let r=[];for(let i=0;i<e.length;++i)r.push(e[i]*t[i]);return r},X1=(e,t)=>{let r=e[0].dims,i=t??du(e[1]),n=Y1(r,i),s=z.size(n),a=e[0].dataType,o=B("input",a,r.length),u=H("output",a,n.length),d=p=>`
      const inputShape = ${o.indices(...r)};
      ${p.registerUniform("output_size","u32").declareVariables(o,u)}
      ${p.mainStart()}
      ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${u.offsetToIndices("global_idx")};
      var input_indices: ${o.type.indices};
      for (var i = 0; i < ${r.length}; i++) {
        let input_dim_i = ${o.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${u.indicesGet("output_indices","i")}  % input_dim_i;

        ${o.indicesSet("input_indices","i","input_dim_value")}
      }
      ${u.setByOffset("global_idx",o.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${i}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:[{type:12,data:s},...X(e[0].dims,n)]}),getShaderSource:d}},N_=e=>{Z1(e.inputs),e.compute(X1(e.inputs),{inputs:[0]})}}),Q1,J1,B_,Fx=L(()=>{"use strict";ae(),le(),de(),Q1=(e,t,r,i,n)=>{let s=H("output_data",n,r.length,4),a=B("a_data",t[1].dataType,t[1].dims.length,4),o=B("b_data",t[2].dataType,t[2].dims.length,4),u=B("c_data",t[0].dataType,t[0].dims.length,4),d,p=(h,m,_)=>`select(${m}, ${h}, ${_})`;if(!i)d=s.setByOffset("global_idx",p(a.getByOffset("global_idx"),o.getByOffset("global_idx"),u.getByOffset("global_idx")));else{let h=(m,_,y="")=>{let x=`a_data[index_a${_}][component_a${_}]`,S=`b_data[index_b${_}][component_b${_}]`,b=`bool(c_data[index_c${_}] & (0xffu << (component_c${_} * 8)))`;return`
            let output_indices${_} = ${s.offsetToIndices(`global_idx * 4u + ${_}u`)};
            let offset_a${_} = ${a.broadcastedIndicesToOffset(`output_indices${_}`,s)};
            let offset_b${_} = ${o.broadcastedIndicesToOffset(`output_indices${_}`,s)};
            let offset_c${_} = ${u.broadcastedIndicesToOffset(`output_indices${_}`,s)};
            let index_a${_} = offset_a${_} / 4u;
            let index_b${_} = offset_b${_} / 4u;
            let index_c${_} = offset_c${_} / 4u;
            let component_a${_} = offset_a${_} % 4u;
            let component_b${_} = offset_b${_} % 4u;
            let component_c${_} = offset_c${_} % 4u;
            ${m}[${_}] = ${y}(${p(x,S,b)});
          `};n===9?d=`
            var data = vec4<u32>(0);
            ${h("data",0,"u32")}
            ${h("data",1,"u32")}
            ${h("data",2,"u32")}
            ${h("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:d=`
            ${h("output_data[global_idx]",0)}
            ${h("output_data[global_idx]",1)}
            ${h("output_data[global_idx]",2)}
            ${h("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(u,a,o,s)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${d}
      }`},J1=e=>{let t=e[1].dims,r=e[2].dims,i=e[0].dims,n=e[1].dataType,s=!(z.areEqual(t,r)&&z.areEqual(r,i)),a=t,o=z.size(t);if(s){let d=un.calcShape(un.calcShape(t,r,!1),i,!1);if(!d)throw new Error("Can't perform where op on the given tensors");a=d,o=z.size(a)}let u=Math.ceil(o/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:d=>Q1(d,e,a,s,n),getRunData:()=>({outputs:[{dims:a,dataType:n}],dispatchGroup:{x:Math.ceil(o/64/4)},programUniforms:[{type:12,data:u},...X(i,t,r,a)]})}},B_=e=>{e.compute(J1(e.inputs))}}),D_,Vx=L(()=>{"use strict";tx(),od(),rx(),ix(),nx(),sx(),ax(),cx(),hx(),fx(),mx(),gx(),yx(),_x(),wx(),bx(),$x(),vx(),xx(),Sx(),kx(),Ex(),Tx(),Ix(),Ax(),Cx(),r_(),Ox(),zx(),Rx(),Mx(),Nx(),ad(),Bx(),o_(),Dx(),Lx(),Px(),s_(),Ux(),Jr(),ud(),Fx(),D_=new Map([["Abs",[T3]],["Acos",[I3]],["Acosh",[A3]],["Add",[dy]],["ArgMax",[x3,Lu]],["ArgMin",[v3,Lu]],["Asin",[C3]],["Asinh",[O3]],["Atan",[z3]],["Atanh",[R3]],["Attention",[S3]],["AveragePool",[g_,m_]],["BatchNormalization",[k3]],["BiasAdd",[E3]],["BiasSplitGelu",[ly]],["Cast",[N3,M3]],["Ceil",[D3]],["Clip",[B3]],["Concat",[by,$y]],["Conv",[qu,Gu]],["ConvTranspose",[Oy,Cy]],["Cos",[L3]],["Cosh",[P3]],["CumSum",[zy,Ry]],["DepthToSpace",[My,Ny]],["DequantizeLinear",[x_,S_]],["DFT",[By,Dy]],["Div",[cy]],["Einsum",[Ly,Py]],["Elu",[U3,Fn]],["Equal",[py]],["Erf",[F3]],["Exp",[V3]],["Expand",[Uy]],["FastGelu",[Fy]],["Floor",[G3]],["FusedConv",[qu,Gu]],["Gather",[Gy,Vy]],["GatherElements",[Zy,Ky]],["GatherBlockQuantized",[Hy,jy]],["GatherND",[qy,Wy]],["Gelu",[q3]],["Gemm",[Xy,Yy]],["GlobalAveragePool",[__,y_]],["GlobalMaxPool",[v_,$_]],["Greater",[gy]],["GreaterOrEqual",[_y]],["GridSample",[Qy,Jy]],["GroupQueryAttention",[u_]],["HardSigmoid",[Q3,X3]],["HardSwish",[J3]],["InstanceNormalization",[l_]],["LayerNormalization",[d_]],["LeakyRelu",[W3,Fn]],["Less",[yy]],["LessOrEqual",[wy]],["Log",[oy]],["MatMul",[c_]],["MatMulNBits",[p_,h_]],["MaxPool",[w_,b_]],["Mul",[hy]],["MultiHeadAttention",[t_,e_]],["Neg",[j3]],["Not",[H3]],["Pad",[f_]],["Pow",[fy]],["QuickGelu",[uy,Fn]],["Range",[k_]],["Reciprocal",[K3]],["ReduceMin",[y3]],["ReduceMean",[p3]],["ReduceMax",[g3]],["ReduceSum",[w3]],["ReduceProd",[_3]],["ReduceL1",[h3]],["ReduceL2",[f3]],["ReduceLogSum",[$3]],["ReduceLogSumExp",[m3]],["ReduceSumSquare",[b3]],["Relu",[Z3]],["Resize",[I_,A_]],["RotaryEmbedding",[a_]],["ScatterND",[T_,E_]],["Sigmoid",[Y3]],["Sin",[ey]],["Sinh",[ty]],["Slice",[O_,z_]],["SkipLayerNormalization",[C_]],["Split",[i_,n_]],["Sqrt",[ry]],["Softmax",[R_,M_]],["Sub",[my]],["Tan",[iy]],["Tanh",[ny]],["ThresholdedRelu",[ay,Fn]],["Tile",[N_]],["Transpose",[e3,t3]],["Where",[B_]]])}),L_,Gx=L(()=>{"use strict";Pt(),Mr(),de(),L_=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,r,i,n){Wt(e.programInfo.name);let s=this.backend.device,a=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let o=[];for(let d of t)o.push({binding:o.length,resource:{buffer:d.buffer}});for(let d of r)o.push({binding:o.length,resource:{buffer:d.buffer}});n&&o.push({binding:o.length,resource:n});let u=s.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:o,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let d={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:u,dispatchGroup:i};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(d)}a.setPipeline(e.computePipeline),a.setBindGroup(0,u),a.dispatchWorkgroups(...i),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),zt(e.programInfo.name)}dispose(){}build(e,t){Wt(e.name);let r=this.backend.device,i=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(d=>{r.features.has(d.feature)&&i.push(`enable ${d.extension};`)});let n=J0(t,this.backend.device.limits),s=e.getShaderSource(n),a=`${i.join(`
`)}
${n.additionalImplementations}
${s}`,o=r.createShaderModule({code:a,label:e.name});ge("verbose",()=>`[WebGPU] ${e.name} shader code: ${a}`);let u=r.createComputePipeline({compute:{module:o,entryPoint:"main"},layout:"auto",label:e.name});return zt(e.name),{programInfo:e,computePipeline:u,uniformVariablesInfo:n.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,r=typeof e=="number"?1:e.y||1,i=typeof e=="number"?1:e.z||1,n=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=n&&r<=n&&i<=n)return[t,r,i];let s=t*r*i,a=Math.ceil(Math.sqrt(s));if(a>n){if(a=Math.ceil(Math.cbrt(s)),a>n)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[a,a,a]}else return[a,a,1]}}}),P_={};vn(P_,{WebGpuBackend:()=>U_});var e2,t2,r2,U_,qx=L(()=>{"use strict";Pt(),ae(),Mr(),K0(),J4(),Vx(),Gx(),e2=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let r=[];for(let i=0;i<e.length;++i){let n=e[i].dataType;switch(t[i]){case"none":{r.push("");break}case"type":{r.push(`${n}`);break}case"rank":{let s=e[i].dims.length;r.push(`${n};${s}`);break}case"dims":{let s=e[i].dims.join(",");r.push(`${n};${s}`);break}default:throw new Error(`unsupported input dependency: ${t[i]}`)}}return r.join("|")},t2=(e,t,r)=>{var n,s;let i=e.name;return(n=e.shaderCache)!=null&&n.hint&&(i+="["+e.shaderCache.hint+"]"),i+=":"+r+`:${e2(t,((s=e.shaderCache)==null?void 0:s.inputDependencies)??new Array(t.length).fill("dims"))}`,i},r2=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},U_=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let r=[],i={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:r},n=o=>t.features.has(o)&&r.push(o)&&!0;n("chromium-experimental-timestamp-query-inside-passes")||n("timestamp-query"),n("shader-f16"),n("subgroups"),this.device=await t.requestDevice(i);let s=t,a=t.info??(typeof s.requestAdapterInfo=="function"?await s.requestAdapterInfo():void 0);this.adapterInfo=new r2(a),this.gpuDataManager=X0(this),this.programManager=new L_(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,rd(e.logLevel,!!e.debug),this.device.onuncapturederror=o=>{o.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${o.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!0}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){var e;typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose(),this.device&&((e=this.env)!=null&&e.webgpu)&&this.device.lost.then(()=>{delete this.env.webgpu.device})}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;Wt(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{var i;let t=new BigUint64Array(e.getMappedRange()),r=this.pendingQueries.get(e);for(let n=0;n<t.length/2;n++){let s=r[n],a=s.kernelId,o=this.kernels.get(a),u=o.kernelType,d=o.kernelName,p=s.programName,h=s.inputTensorViews,m=s.outputTensorViews,_=t[n*2],y=t[n*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=_);let x=Number(_-this.queryTimeBase),S=Number(y-this.queryTimeBase);if(!Number.isSafeInteger(x)||!Number.isSafeInteger(S))throw new RangeError("incorrect timestamp range");if((i=this.env.webgpu.profiling)!=null&&i.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:h.map(b=>({dims:b.dims,dataType:Ar(b.dataType)})),outputsMetadata:m.map(b=>({dims:b.dims,dataType:Ar(b.dataType)})),kernelId:a,kernelType:u,kernelName:d,programName:p,startTime:x,endTime:S});else{let b="";h.forEach((k,T)=>{b+=`input[${T}]: [${k.dims}] | ${Ar(k.dataType)}, `});let w="";m.forEach((k,T)=>{w+=`output[${T}]: [${k.dims}] | ${Ar(k.dataType)}, `}),console.log(`[profiling] kernel "${a}|${u}|${d}|${p}" ${b}${w}start time: ${x} ns, execution time: ${S-x} ns`)}ea("GPU",`${p}::${_}::${y}`)}e.unmap(),this.pendingQueries.delete(e)}),zt()}run(e,t,r,i,n,s){Wt(e.name);let a=[];for(let w=0;w<t.length;++w){let k=t[w].data;if(k===0)continue;let T=this.gpuDataManager.get(k);if(!T)throw new Error(`no GPU data for input: ${k}`);a.push(T)}let{outputs:o,dispatchGroup:u,programUniforms:d}=e.getRunData(t),p=r.length===0?o.map((w,k)=>k):r;if(p.length!==o.length)throw new Error(`Output size ${p.length} must be equal to ${o.length}.`);let h=[],m=[];for(let w=0;w<o.length;++w){if(!Number.isInteger(p[w])||p[w]<-3||p[w]>=s)throw new Error(`Invalid output index: ${p[w]}`);if(p[w]===-3)continue;let k=p[w]===-1,T=p[w]===-2,I=k||T?n(o[w].dataType,o[w].dims):i(p[w],o[w].dataType,o[w].dims);if(h.push(I),I.data===0)continue;let A=this.gpuDataManager.get(I.data);if(!A)throw new Error(`no GPU data for output: ${I.data}`);if(k&&this.temporaryData.push(A),T){let O=this.kernelPersistentData.get(this.currentKernelId);O||(O=[],this.kernelPersistentData.set(this.currentKernelId,O)),O.push(A)}m.push(A)}if(a.length!==t.length||m.length!==h.length){if(m.length===0)return zt(e.name),h;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let _;if(d){let w=0,k=[];d.forEach(O=>{let v=typeof O.data=="number"?[O.data]:O.data;if(v.length===0)return;let D=O.type===10?2:4,P,q;O.type===10?(q=v.length>4?16:v.length>2?8:v.length*D,P=v.length>4?16:D*v.length):(q=v.length<=2?v.length*D:16,P=16),w=Math.ceil(w/q)*q,k.push(w);let V=O.type===10?8:4;w+=v.length>4?Math.ceil(v.length/V)*P:v.length*D});let T=16;w=Math.ceil(w/T)*T;let I=new ArrayBuffer(w);d.forEach((O,v)=>{let D=k[v],P=typeof O.data=="number"?[O.data]:O.data;if(O.type===6)new Int32Array(I,D,P.length).set(P);else if(O.type===12)new Uint32Array(I,D,P.length).set(P);else if(O.type===10)new Uint16Array(I,D,P.length).set(P);else if(O.type===1)new Float32Array(I,D,P.length).set(P);else throw new Error(`Unsupported uniform type: ${Ar(O.type)}`)});let A=this.gpuDataManager.create(w,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(A.buffer,0,I,0,w),this.gpuDataManager.release(A.id),_={offset:0,size:w,buffer:A.buffer}}let y=this.programManager.normalizeDispatchGroupSize(u),x=y[1]===1&&y[2]===1,S=t2(e,t,x),b=this.programManager.getArtifact(S);if(b||(b=this.programManager.build(e,y),this.programManager.setArtifact(S,b),ge("info",()=>`[artifact] key: ${S}, programName: ${e.name}`)),d&&b.uniformVariablesInfo){if(d.length!==b.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${b.uniformVariablesInfo.length}, got ${d.length} in program "${b.programInfo.name}".`);for(let w=0;w<d.length;w++){let k=d[w],T=k.type,I=typeof k.data=="number"?1:k.data.length,[A,O]=b.uniformVariablesInfo[w];if(T!==A||I!==O)throw new Error(`Uniform variable ${w} mismatch: expect type ${A} with size ${O}, got type ${T} with size ${I} in program "${b.programInfo.name}".`)}}if(ge("info",()=>`[ProgramManager] run "${e.name}" (key=${S}) with ${y[0]}x${y[1]}x${y[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let w={kernelId:this.currentKernelId,programName:b.programInfo.name,inputTensorViews:t,outputTensorViews:h};this.pendingKernels.push(w),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(w)}return this.programManager.run(b,a,m,y,_),zt(e.name),h}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,r,i){let n=D_.get(e);if(!n)throw new Error(`kernel not implemented: ${e}`);let s={kernelType:e,kernelName:i,kernelEntry:n[0],attributes:[n[1],r]};this.kernels.set(t,s)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let r of t)this.gpuDataManager.release(r.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,r){let i=this.kernels.get(e);if(!i)throw new Error(`kernel not created: ${e}`);let n=i.kernelType,s=i.kernelName,a=i.kernelEntry,o=i.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${n}] ${s}" is not allowed to be called recursively`);this.currentKernelId=e,o[0]&&(o[1]=o[0](o[1]),o[0]=void 0),ge("info",()=>`[WebGPU] Start to run kernel "[${n}] ${s}"...`);let u=this.env.debug;this.temporaryData=[];try{return u&&this.device.pushErrorScope("validation"),a(t,o[1]),0}catch(d){return r.push(Promise.resolve(`[WebGPU] Kernel "[${n}] ${s}" failed. ${d}`)),1}finally{u&&r.push(this.device.popErrorScope().then(d=>d?`GPU validation error for kernel "[${n}] ${s}": ${d.message}`:null));for(let d of this.temporaryData)this.gpuDataManager.release(d.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,r,i){let n=this.sessionExternalDataMapping.get(e);n||(n=new Map,this.sessionExternalDataMapping.set(e,n));let s=n.get(t),a=this.gpuDataManager.registerExternalBuffer(r,i,s);return n.set(t,[a,r]),a}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(r=>this.gpuDataManager.unregisterExternalBuffer(r[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,r){return async()=>{let i=await Nu(this,e,t);return id(i.buffer,r)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){var e;this.queryType="none",(((e=this.env.webgpu.profiling)==null?void 0:e.mode)==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){ge("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){ge("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){ge("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),r=e.length;this.pendingKernels=[];for(let i=0;i<r;i++){let n=this.getComputePassEncoder(),s=e[i];this.writeTimestamp(this.pendingDispatchNumber*2),n.setPipeline(s.computePipeline),n.setBindGroup(0,s.bindGroup),n.dispatchWorkgroups(...s.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[i]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),F_={};vn(F_,{init:()=>V_});var Us,i2,V_,Wx=L(()=>{"use strict";ae(),Mr(),le(),Q4(),Us=class G_{constructor(t,r,i,n){this.module=t,this.dataType=r,this.data=i,this.dims=n}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=z.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=z.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=z.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=z.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(z.size(t)!==z.size(this.dims))throw new Error("Invalid new shape");return new G_(this.module,this.dataType,this.data,t)}},i2=class{constructor(e,t,r){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo,this.deviceLimits=t.device.limits;let i=e.PTR_SIZE,n=r/e.PTR_SIZE,s=i===4?"i32":"i64";this.opKernelContext=Number(e.getValue(i*n++,s));let a=Number(e.getValue(i*n++,s));this.outputCount=Number(e.getValue(i*n++,s)),this.customDataOffset=Number(e.getValue(i*n++,"*")),this.customDataSize=Number(e.getValue(i*n++,s));let o=[];for(let u=0;u<a;u++){let d=Number(e.getValue(i*n++,s)),p=Number(e.getValue(i*n++,"*")),h=Number(e.getValue(i*n++,s)),m=[];for(let _=0;_<h;_++)m.push(Number(e.getValue(i*n++,s)));o.push(new Us(e,d,p,m))}this.inputs=o}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){var a;let r=((a=t==null?void 0:t.inputs)==null?void 0:a.map(o=>typeof o=="number"?this.inputs[o]:o))??this.inputs,i=(t==null?void 0:t.outputs)??[],n=(o,u,d)=>new Us(this.module,u,this.output(o,d),d),s=(o,u)=>{let d=mi(o,u);if(!d)throw new Error(`Unsupported data type: ${o}`);let p=d>0?this.backend.gpuDataManager.create(d).id:0;return new Us(this.module,o,p,u)};return this.backend.run(e,r,i,n,s,this.outputCount)}output(e,t){let r=this.module.stackSave();try{let i=this.module.PTR_SIZE,n=i===4?"i32":"i64",s=this.module.stackAlloc((1+t.length)*i);this.module.setValue(s,t.length,n);for(let a=0;a<t.length;a++)this.module.setValue(s+i*(a+1),t[a],n);return this.module._JsepOutput(this.opKernelContext,e,s)}catch(i){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${i}`)}finally{this.module.stackRestore(r)}}},V_=async(e,t,r,i)=>{let n=t.jsepInit;if(!n)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let s=(qx(),Jn(P_)).WebGpuBackend,a=new s;await a.initialize(r,i),n("webgpu",[a,o=>a.alloc(Number(o)),o=>a.free(o),(o,u,d,p=!1)=>{if(p)ge("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(o)}, dst=${Number(u)}, size=${Number(d)}`),a.memcpy(Number(o),Number(u));else{ge("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(o)}, gpuDataId=${Number(u)}, size=${Number(d)}`);let h=t.HEAPU8.subarray(Number(o>>>0),Number(o>>>0)+Number(d));a.upload(Number(u),h)}},async(o,u,d)=>{ge("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${o}, dataOffset=${u}, size=${d}`),await a.download(Number(o),()=>t.HEAPU8.subarray(Number(u)>>>0,Number(u+d)>>>0))},(o,u,d)=>a.createKernel(o,Number(u),d,t.UTF8ToString(t._JsepGetNodeName(Number(u)))),o=>a.releaseKernel(o),(o,u,d,p)=>{ge("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${d}, kernel=${o}, contextDataOffset=${u}`);let h=new i2(t,a,Number(u));return a.computeKernel(Number(o),h,p)},()=>a.captureBegin(),()=>a.captureEnd(),()=>a.replay()])}else{let s=new Y0(r);n("webnn",[s,()=>s.reserveTensorId(),a=>s.releaseTensorId(a),async(a,o,u,d,p)=>s.ensureTensor(a,o,u,d,p),(a,o)=>{s.uploadTensor(a,o)},async(a,o)=>s.downloadTensor(a,o),(a,o)=>s.registerMLContext(a,o),!!r.trace])}}}),n2,fd,md,Vr,s2,cu,oa,gd,yd,Nn,a2,di,q_,W_,pu,_d,wd,bd,H_=L(()=>{"use strict";Pt(),Z4(),Y4(),ae(),Ni(),Ql(),td(),n2=(e,t)=>{Te()._OrtInit(e,t)!==0&&we("Can't initialize onnxruntime.")},fd=async e=>{n2(e.wasm.numThreads,ra(e.logLevel))},md=async(e,t)=>{var i,n;(n=(i=Te()).asyncInit)==null||n.call(i);let r=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(r){if(typeof r.limits!="object"||typeof r.features!="object"||typeof r.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let s=e.webgpu.powerPreference;if(s!==void 0&&s!=="low-power"&&s!=="high-performance")throw new Error(`Invalid powerPreference setting: "${s}"`);let a=e.webgpu.forceFallbackAdapter;if(a!==void 0&&typeof a!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${a}"`);if(r=await navigator.gpu.requestAdapter({powerPreference:s,forceFallbackAdapter:a}),!r)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");{let s=(Wx(),Jn(F_)).init;t==="webgpu"&&await s("webgpu",Te(),e,r),t==="webnn"&&await s("webnn",Te(),e)}},Vr=new Map,s2=e=>{let t=Te(),r=t.stackSave();try{let i=t.PTR_SIZE,n=t.stackAlloc(2*i);t._OrtGetInputOutputCount(e,n,n+i)!==0&&we("Can't get session input/output count.");let s=i===4?"i32":"i64";return[Number(t.getValue(n,s)),Number(t.getValue(n+i,s))]}finally{t.stackRestore(r)}},cu=(e,t)=>{let r=Te(),i=r.stackSave(),n=0;try{let s=r.PTR_SIZE,a=r.stackAlloc(2*s);r._OrtGetInputOutputMetadata(e,t,a,a+s)!==0&&we("Can't get session input/output metadata.");let o=Number(r.getValue(a,"*"));n=Number(r.getValue(a+s,"*"));let u=r.HEAP32[n/4];if(u===0)return[o,0];let d=r.HEAPU32[n/4+1],p=[];for(let h=0;h<d;h++){let m=Number(r.getValue(n+8+h*s,"*"));p.push(m!==0?r.UTF8ToString(m):Number(r.getValue(n+8+(h+d)*s,"*")))}return[o,u,p]}finally{r.stackRestore(i),n!==0&&r._OrtFree(n)}},oa=e=>{let t=Te(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},gd=async(e,t)=>{var h,m,_,y;let r,i,n=Te();Array.isArray(e)?[r,i]=e:e.buffer===n.HEAPU8.buffer?[r,i]=[e.byteOffset,e.byteLength]:[r,i]=oa(e);let s=0,a=0,o=0,u=[],d=[],p=[];try{if([a,u]=await q0(t),(t==null?void 0:t.externalData)&&n.mountExternalData){let v=[];for(let D of t.externalData){let P=typeof D=="string"?D:D.path,q=typeof D=="string"?D:D.data;v.push(Ra(q).then(V=>{n.mountExternalData(P,V)}))}await Promise.all(v)}for(let v of(t==null?void 0:t.executionProviders)??[])if((typeof v=="string"?v:v.name)==="webnn"){if(n.shouldTransferToMLTensor=!1,typeof v!="string"){let D=v,P=D==null?void 0:D.context,q=D==null?void 0:D.gpuDevice,V=D==null?void 0:D.deviceType,W=D==null?void 0:D.powerPreference;P?n.currentContext=P:q?n.currentContext=await n.webnnCreateMLContext(q):n.currentContext=await n.webnnCreateMLContext({deviceType:V,powerPreference:W})}else n.currentContext=await n.webnnCreateMLContext();break}s=await n._OrtCreateSession(r,i,a),(h=n.webgpuOnCreateSession)==null||h.call(n,s),s===0&&we("Can't create a session."),(m=n.jsepOnCreateSession)==null||m.call(n),n.currentContext&&(n.webnnRegisterMLContext(s,n.currentContext),n.currentContext=void 0,n.shouldTransferToMLTensor=!0);let[x,S]=s2(s),b=!!(t!=null&&t.enableGraphCapture),w=[],k=[],T=[],I=[],A=[];for(let v=0;v<x;v++){let[D,P,q]=cu(s,v);D===0&&we("Can't get an input name."),d.push(D);let V=n.UTF8ToString(D);w.push(V),T.push(P===0?{name:V,isTensor:!1}:{name:V,isTensor:!0,type:Ar(P),shape:q})}for(let v=0;v<S;v++){let[D,P,q]=cu(s,v+x);D===0&&we("Can't get an output name."),p.push(D);let V=n.UTF8ToString(D);k.push(V),I.push(P===0?{name:V,isTensor:!1}:{name:V,isTensor:!0,type:Ar(P),shape:q});{if(b&&(t==null?void 0:t.preferredOutputLocation)===void 0){A.push("gpu-buffer");continue}let W=typeof(t==null?void 0:t.preferredOutputLocation)=="string"?t.preferredOutputLocation:((_=t==null?void 0:t.preferredOutputLocation)==null?void 0:_[V])??"cpu",R=n.webnnIsGraphOutput;if(W==="cpu"&&R&&R(s,V)){A.push("ml-tensor-cpu-output");continue}if(W!=="cpu"&&W!=="cpu-pinned"&&W!=="gpu-buffer"&&W!=="ml-tensor")throw new Error(`Not supported preferred output location: ${W}.`);if(b&&W!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${W}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);A.push(W)}}let O=null;return A.some(v=>v==="gpu-buffer"||v==="ml-tensor"||v==="ml-tensor-cpu-output")&&(o=n._OrtCreateBinding(s),o===0&&we("Can't create IO binding."),O={handle:o,outputPreferredLocations:A,outputPreferredLocationsEncoded:A.map(v=>v==="ml-tensor-cpu-output"?"ml-tensor":v).map(v=>Mu(v))}),Vr.set(s,[s,d,p,O,b,!1]),[s,w,k,T,I]}catch(x){throw d.forEach(S=>n._OrtFree(S)),p.forEach(S=>n._OrtFree(S)),o!==0&&n._OrtReleaseBinding(o)!==0&&we("Can't release IO binding."),s!==0&&n._OrtReleaseSession(s)!==0&&we("Can't release session."),x}finally{n._free(r),a!==0&&n._OrtReleaseSessionOptions(a)!==0&&we("Can't release session options."),u.forEach(x=>n._free(x)),(y=n.unmountExternalData)==null||y.call(n)}},yd=e=>{var u,d,p;let t=Te(),r=Vr.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[i,n,s,a,o]=r;a&&(o&&t._OrtClearBoundOutputs(a.handle)!==0&&we("Can't clear bound outputs."),t._OrtReleaseBinding(a.handle)!==0&&we("Can't release IO binding.")),(u=t.jsepOnReleaseSession)==null||u.call(t,e),(d=t.webnnOnReleaseSession)==null||d.call(t,e),(p=t.webgpuOnReleaseSession)==null||p.call(t,e),n.forEach(h=>t._OrtFree(h)),s.forEach(h=>t._OrtFree(h)),t._OrtReleaseSession(i)!==0&&we("Can't release session."),Vr.delete(e)},Nn=new Map,a2=1,di=new Map,q_=e=>{let t=Te(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a LoRA adapter. failed to allocate a buffer of size ${e.byteLength}.`);try{t.HEAPU8.set(e,r);let i=t._OrtCreateLoraAdapter(r,e.byteLength);i===0&&we("Can't create a LoRA adapter.");let n=a2++;return Nn.set(n,i),n}finally{t._free(r)}},W_=e=>{let t=Te(),r=Nn.get(e);if(r===void 0)throw new Error(`cannot release LoRA adapter. invalid adapter id: ${e}`);if(di.has(e))throw new Error(`cannot release LoRA adapter. the adapter is used by a run in progress. adapter id: ${e}`);t._OrtReleaseLoraAdapter(r)!==0&&we("Can't release LoRA adapter."),Nn.delete(e)},pu=async(e,t,r,i,n,s,a=!1)=>{if(!e){t.push(0);return}let o=Te(),u=o.PTR_SIZE,d=e[0],p=e[1],h=e[3],m=h,_,y;if(d==="string"&&(h==="gpu-buffer"||h==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(a&&h!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${s} when enableGraphCapture is true.`);if(h==="gpu-buffer"){let b=e[2].gpuBuffer;y=mi(fi(d),p);{let w=o.jsepRegisterBuffer;if(!w)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');_=w(i,s,b,y)}}else if(h==="ml-tensor"){let b=e[2].mlTensor;y=mi(fi(d),p);let w=o.webnnRegisterMLTensor;if(!w)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');_=w(i,b,fi(d),p)}else{let b=e[2];if(Array.isArray(b)){y=u*b.length,_=o._malloc(y),r.push(_);for(let w=0;w<b.length;w++){if(typeof b[w]!="string")throw new TypeError(`tensor data at index ${w} is not a string`);o.setValue(_+w*u,tr(b[w],r),"*")}}else{let w=o.webnnIsGraphInput,k=o.webnnIsGraphOutput;if(d!=="string"&&w&&k){let T=o.UTF8ToString(n);if(w(i,T)||k(i,T)){let I=fi(d);y=mi(I,p),m="ml-tensor";let A=o.webnnCreateTemporaryTensor,O=o.webnnUploadTensor;if(!A||!O)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let v=await A(i,I,p);O(v,new Uint8Array(b.buffer,b.byteOffset,b.byteLength)),_=v}else y=b.byteLength,_=o._malloc(y),r.push(_),o.HEAPU8.set(new Uint8Array(b.buffer,b.byteOffset,y),_)}else y=b.byteLength,_=o._malloc(y),r.push(_),o.HEAPU8.set(new Uint8Array(b.buffer,b.byteOffset,y),_)}}let x=o.stackSave(),S=o.stackAlloc(4*p.length);try{p.forEach((w,k)=>o.setValue(S+k*u,w,u===4?"i32":"i64"));let b=o._OrtCreateTensor(fi(d),_,y,S,p.length,Mu(m));b===0&&we(`Can't create tensor for input/output. session=${i}, index=${s}.`),t.push(b)}finally{o.stackRestore(x)}},_d=async(e,t,r,i,n,s,a=[])=>{var R,j,J,ne;let o=Te(),u=o.PTR_SIZE,d=Vr.get(e);if(!d)throw new Error(`cannot run inference. invalid session id: ${e}`);let p=d[0],h=d[1],m=d[2],_=d[3],y=d[4],x=d[5],S=[];if(a.length>0){if(_)throw new Error("LoRA adapters are not supported for a session that uses IO binding, e.g. when an output is preferred to be on GPU, or when the WebNN execution provider produces an output.");for(let ue of a){let ee=Nn.get(ue);if(ee===void 0)throw new Error(`cannot run inference. invalid LoRA adapter id: ${ue}`);S.push(ee)}}let b=t.length,w=i.length,k=0,T=[],I=[],A=[],O=[],v=[],D=o.stackSave(),P=o.stackAlloc(b*u),q=o.stackAlloc(b*u),V=o.stackAlloc(w*u),W=o.stackAlloc(w*u);try{for(let M of a)di.set(M,(di.get(M)??0)+1);[k,T]=G0(s,S),Si("wasm prepareInputOutputTensor");for(let M=0;M<b;M++)await pu(r[M],I,O,e,h[t[M]],t[M],y);for(let M=0;M<w;M++)await pu(n[M],A,O,e,m[i[M]],b+i[M],y);ki("wasm prepareInputOutputTensor");for(let M=0;M<b;M++)o.setValue(P+M*u,I[M],"*"),o.setValue(q+M*u,h[t[M]],"*");for(let M=0;M<w;M++)o.setValue(V+M*u,A[M],"*"),o.setValue(W+M*u,m[i[M]],"*");if(_&&!x){let{handle:M,outputPreferredLocations:K,outputPreferredLocationsEncoded:Q}=_;if(h.length!==b)throw new Error(`input count from feeds (${b}) is expected to be always equal to model's input count (${h.length}).`);Si("wasm bindInputsOutputs");for(let U=0;U<b;U++){let Ae=t[U];await o._OrtBindInput(M,h[Ae],I[U])!==0&&we(`Can't bind input[${U}] for session=${e}.`)}for(let U=0;U<w;U++){let Ae=i[U];(R=n[U])!=null&&R[3]?(v.push(A[U]),o._OrtBindOutput(M,m[Ae],A[U],0)!==0&&we(`Can't bind pre-allocated output[${U}] for session=${e}.`)):o._OrtBindOutput(M,m[Ae],0,Q[Ae])!==0&&we(`Can't bind output[${U}] to ${K[U]} for session=${e}.`)}ki("wasm bindInputsOutputs"),Vr.set(e,[p,h,m,_,y,!0])}(j=o.jsepOnRunStart)==null||j.call(o,p),(J=o.webnnOnRunStart)==null||J.call(o,p);let ue;_?ue=await o._OrtRunWithBinding(p,_.handle,w,V,k):ue=await o._OrtRun(p,q,P,b,W,w,V,k),ue!==0&&we("failed to call OrtRun().");let ee=[],Ie=[];Si("wasm ProcessOutputTensor");for(let M=0;M<w;M++){let K=Number(o.getValue(V+M*u,"*"));if(K===A[M]||v.includes(A[M])){ee.push(n[M]),K!==A[M]&&o._OrtReleaseTensor(K)!==0&&we("Can't release tensor.");continue}let Q=o.stackSave(),U=o.stackAlloc(4*u),Ae=!1,Re,Ee=0;try{o._OrtGetTensorData(K,U,U+u,U+2*u,U+3*u)!==0&&we(`Can't access output tensor data on index ${M}.`);let yt=u===4?"i32":"i64",dt=Number(o.getValue(U,yt));Ee=o.getValue(U+u,"*");let ei=o.getValue(U+u*2,"*"),ti=Number(o.getValue(U+u*3,yt)),Kt=[];for(let He=0;He<ti;He++)Kt.push(Number(o.getValue(ei+He*u,yt)));o._OrtFree(ei)!==0&&we("Can't free memory for tensor dims.");let ct=Kt.reduce((He,Be)=>He*Be,1);Re=Ar(dt);let xe=_==null?void 0:_.outputPreferredLocations[i[M]];if(Re==="string"){if(xe==="gpu-buffer"||xe==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let He=[];for(let Be=0;Be<ct;Be++){let St=o.getValue(Ee+Be*u,"*"),or=o.getValue(Ee+(Be+1)*u,"*"),ri=Be===ct-1?void 0:or-St;He.push(o.UTF8ToString(St,ri))}ee.push([Re,Kt,He,"cpu"])}else if(xe==="gpu-buffer"&&ct>0){let He=o.jsepGetBuffer;if(!He)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let Be=He(Ee),St=mi(dt,ct);if(St===void 0||!Jl(Re))throw new Error(`Unsupported data type: ${Re}`);Ae=!0,ee.push([Re,Kt,{gpuBuffer:Be,download:o.jsepCreateDownloader(Be,St,Re),dispose:()=>{o._OrtReleaseTensor(K)!==0&&we("Can't release tensor.")}},"gpu-buffer"])}else if(xe==="ml-tensor"&&ct>0){let He=o.webnnEnsureTensor,Be=o.webnnIsGraphInputOutputTypeSupported;if(!He||!Be)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(mi(dt,ct)===void 0||!ed(Re))throw new Error(`Unsupported data type: ${Re}`);if(!Be(e,Re,!1))throw new Error(`preferredLocation "ml-tensor" for ${Re} output is not supported by current WebNN Context.`);let St=await He(e,Ee,dt,Kt,!1);Ae=!0,ee.push([Re,Kt,{mlTensor:St,download:o.webnnCreateMLTensorDownloader(Ee,Re),dispose:()=>{o.webnnReleaseTensorId(Ee),o._OrtReleaseTensor(K)}},"ml-tensor"])}else if(xe==="ml-tensor-cpu-output"&&ct>0){let He=o.webnnCreateMLTensorDownloader(Ee,Re)(),Be=ee.length;Ae=!0,Ie.push((async()=>{let St=[Be,await He];return o.webnnReleaseTensorId(Ee),o._OrtReleaseTensor(K),St})()),ee.push([Re,Kt,[],"cpu"])}else{let He=za(Re),Be=new He(ct);new Uint8Array(Be.buffer,Be.byteOffset,Be.byteLength).set(o.HEAPU8.subarray(Ee,Ee+Be.byteLength)),ee.push([Re,Kt,Be,"cpu"])}}finally{o.stackRestore(Q),Re==="string"&&Ee&&o._free(Ee),Ae||o._OrtReleaseTensor(K)}}_&&!y&&(o._OrtClearBoundOutputs(_.handle)!==0&&we("Can't clear bound outputs."),Vr.set(e,[p,h,m,_,y,!1]));for(let[M,K]of await Promise.all(Ie))ee[M][2]=K;return ki("wasm ProcessOutputTensor"),ee}finally{(ne=o.webnnOnRunEnd)==null||ne.call(o,p),o.stackRestore(D),I.forEach(ue=>o._OrtReleaseTensor(ue)),A.forEach(ue=>o._OrtReleaseTensor(ue)),O.forEach(ue=>o._free(ue)),k!==0&&o._OrtReleaseRunOptions(k),T.forEach(ue=>o._free(ue));for(let ue of a){let ee=di.get(ue)-1;ee===0?di.delete(ue):di.set(ue,ee)}}},wd=e=>{let t=Te(),r=Vr.get(e);if(!r)throw new Error("invalid session id");let i=r[0],n=t._OrtEndProfiling(i);n===0&&we("Can't get an profile file name."),t._OrtFree(n)},bd=e=>{let t=[];for(let r of e){let i=r[2];!Array.isArray(i)&&"buffer"in i&&t.push(i.buffer)}return t}}),fr,bt,Vi,Bn,Dn,Fs,hu,Vs,ci,pi,o2,j_,K_,Z_,Y_,X_,Q_,J_,ew,tw,$d=L(()=>{"use strict";Pt(),H_(),Ni(),Yl(),td(),fr=()=>!!Oe.wasm.proxy&&typeof document<"u",Vi=!1,Bn=!1,Dn=!1,Vs=new Map,ci=(e,t)=>{let r=Vs.get(e);r?r.push(t):Vs.set(e,[t])},pi=()=>{if(Vi||!Bn||Dn||!bt)throw new Error("worker not ready")},o2=e=>{switch(e.data.type){case"init-wasm":Vi=!1,e.data.err?(Dn=!0,hu[1](e.data.err)):(Bn=!0,hu[0]()),Fs&&(URL.revokeObjectURL(Fs),Fs=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=Vs.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},j_=async()=>{if(!Bn){if(Vi)throw new Error("multiple calls to 'initWasm()' detected.");if(Dn)throw new Error("previous call to 'initWasm()' failed.");if(Vi=!0,fr())return new Promise((e,t)=>{bt==null||bt.terminate(),F0().then(([r,i])=>{try{bt=i,bt.onerror=s=>t(s),bt.onmessage=o2,hu=[e,t];let n={type:"init-wasm",in:Oe};!n.in.wasm.wasmPaths&&(r||Ru)&&(n.in.wasm.wasmPaths={wasm:new URL("/hackodisha-6.0/assets/ort-wasm-simd-threaded.jsep-Dt5UNR3U.wasm",import.meta.url).href}),bt.postMessage(n),Fs=r}catch(n){t(n)}},t)});try{await Xl(Oe.wasm),await fd(Oe),Bn=!0}catch(e){throw Dn=!0,e}finally{Vi=!1}}},K_=async e=>{if(fr())return pi(),new Promise((t,r)=>{ci("init-ep",[t,r]);let i={type:"init-ep",in:{epName:e,env:Oe}};bt.postMessage(i)});await md(Oe,e)},Z_=async e=>fr()?(pi(),new Promise((t,r)=>{ci("copy-from",[t,r]);let i={type:"copy-from",in:{buffer:e}};bt.postMessage(i,[e.buffer])})):oa(e),Y_=async(e,t)=>{if(fr()){if(t!=null&&t.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return pi(),new Promise((r,i)=>{ci("create",[r,i]);let n={type:"create",in:{model:e,options:{...t}}},s=[];e instanceof Uint8Array&&s.push(e.buffer),bt.postMessage(n,s)})}else return gd(e,t)},X_=async e=>{if(fr())return pi(),new Promise((t,r)=>{ci("release",[t,r]);let i={type:"release",in:e};bt.postMessage(i)});yd(e)},Q_=async e=>{if(fr())throw new Error("LoRA adapter is not supported for proxy.");let t=typeof e=="string"?await Ra(e):e;return q_(t)},J_=async e=>{if(fr())throw new Error("LoRA adapter is not supported for proxy.");W_(e)},ew=async(e,t,r,i,n,s,a)=>{if(fr()){if(a.length>0)throw new Error("LoRA adapter is not supported for proxy.");if(r.some(o=>o[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(n.some(o=>o))throw new Error("pre-allocated output tensor is not supported for proxy.");return pi(),new Promise((o,u)=>{ci("run",[o,u]);let d=r,p={type:"run",in:{sessionId:e,inputIndices:t,inputs:d,outputIndices:i,options:s}};bt.postMessage(p,bd(d))})}else return _d(e,t,r,i,n,s,a)},tw=async e=>{if(fr())return pi(),new Promise((t,r)=>{ci("end-profiling",[t,r]);let i={type:"end-profiling",in:e};bt.postMessage(i)});wd(e)}}),vd,rw=L(()=>{"use strict";Pt(),$d(),vd=class{async loadAdapter(e){Wt(),this.adapterId=await Q_(e),zt()}async dispose(){return J_(this.adapterId)}}}),fu,u2,iw,Hx=L(()=>{"use strict";Pt(),rw(),$d(),ae(),Zl(),td(),fu=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},u2=e=>{switch(e[3]){case"cpu":return new rr(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!Jl(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:i,dispose:n}=e[2];return rr.fromGpuBuffer(r,{dataType:t,dims:e[1],download:i,dispose:n})}case"ml-tensor":{let t=e[0];if(!ed(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:i,dispose:n}=e[2];return rr.fromMLTensor(r,{dataType:t,dims:e[1],download:i,dispose:n})}default:throw new Error(`invalid data location: ${e[3]}`)}},iw=class{async fetchModelAndCopyToWasmMemory(e){return Z_(await Ra(e))}async loadModel(e,t){Wt();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await Y_(r,t),zt()}async dispose(){return X_(this.sessionId)}async run(e,t,r,i=[]){Wt();let n=i.map(_=>{if(!(_ instanceof vd))throw new Error("LoRA adapter was not created by the WebAssembly backend.");return _.adapterId}),s=[],a=[];Object.entries(e).forEach(_=>{let y=_[0],x=_[1],S=this.inputNames.indexOf(y);if(S===-1)throw new Error(`invalid input '${y}'`);s.push(x),a.push(S)});let o=[],u=[];Object.entries(t).forEach(_=>{let y=_[0],x=_[1],S=this.outputNames.indexOf(y);if(S===-1)throw new Error(`invalid output '${y}'`);o.push(x),u.push(S)});let d=s.map((_,y)=>fu(_,()=>`input "${this.inputNames[a[y]]}"`)),p=o.map((_,y)=>_?fu(_,()=>`output "${this.outputNames[u[y]]}"`):null),h=await ew(this.sessionId,a,d,u,p,r,n),m={};for(let _=0;_<h.length;_++)m[this.outputNames[u[_]]]=o[_]??u2(h[_]);return zt(),m}startProfiling(){}endProfiling(){tw(this.sessionId)}}}),nw,jx=L(()=>{"use strict";nw=e=>{if(e!=null&&e.epContextDataRead)throw new Error('session option "epContextDataRead" is not supported by ONNX Runtime Web')}}),sw={};vn(sw,{OnnxruntimeWebAssemblyBackend:()=>ju,initializeFlags:()=>Hu,wasmBackend:()=>aw});var Hu,ju,aw,Kx=L(()=>{"use strict";Pt(),rw(),$d(),Hx(),jx(),Hu=()=>{(typeof Oe.wasm.initTimeout!="number"||Oe.wasm.initTimeout<0)&&(Oe.wasm.initTimeout=0);let e=Oe.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),Oe.wasm.simd=!1),typeof Oe.wasm.proxy!="boolean"&&(Oe.wasm.proxy=!1),typeof Oe.wasm.trace!="boolean"&&(Oe.wasm.trace=!1),typeof Oe.wasm.numThreads!="number"||!Number.isInteger(Oe.wasm.numThreads)||Oe.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)Oe.wasm.numThreads=1;else{let t=typeof navigator>"u"?C4("node:os").cpus().length:navigator.hardwareConcurrency;Oe.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},ju=class{async init(e){Hu(),await j_(),await K_(e)}async createInferenceSessionHandler(e,t){nw(t);let r=new iw;return await r.loadModel(e,t),r}async createLoraAdapterHandler(e){let t=new vd;return await t.loadAdapter(e),t}},aw=new ju});Pt();Pt();Pt();var Zx="1.31.1";{let e=(Kx(),Jn(sw)).wasmBackend;Wi("webgpu",e,5),Wi("webnn",e,5),Wi("cpu",e,10),Wi("wasm",e,10)}Object.defineProperty(Oe.versions,"web",{value:Zx,enumerable:!0});/**
* @license
* Copyright 2021 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*//**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 *//**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Yx(e){const t=e.length,r=new Float32Array(t);if(t===0)return r;let i=-1/0;for(let s=0;s<t;s++){const a=e[s];a>i&&(i=a)}let n=0;for(let s=0;s<t;s++){const a=Math.exp(e[s]-i);r[s]=a,n+=a}if(n>0){const s=1/n;for(let a=0;a<t;a++)r[a]=r[a]*s}return r}const Xx=new Set(["NO-SIGN","UNKNOWN"]);function Qx(e,t=ts,r={}){const i={...w$,...r},n=[];for(let d=0;d<Math.min(e.length,t.length);d++)n.push({sign:t[d],p:e[d]});n.sort((d,p)=>p.p-d.p);const s=n.slice(0,3),a=s[0],o=s[1];if(!a||Xx.has(a.sign))return{top3:s,decision:"retry"};const u=o?a.p-o.p:a.p;return a.p>=i.singleThreshold&&u>=i.marginThreshold?{top3:s,decision:"single"}:a.p>=i.fallbackThreshold?{top3:s,decision:"top2"}:{top3:s,decision:"retry"}}class Jx{constructor(t){ce(this,"session",null);ce(this,"inputName","landmarks");ce(this,"outputName","logits");ce(this,"classes");ce(this,"gating");ce(this,"options");ce(this,"loadTimeMs",0);this.options=t,this.classes=t.classes??ts,this.gating=t.gating??{}}async init(){if(this.session)return;this.options.wasmPaths&&(Oe.wasm.wasmPaths=this.options.wasmPaths),typeof crossOriginIsolated<"u"&&!crossOriginIsolated&&(Oe.wasm.numThreads=1);const t=performance.now();this.session=await Kl.create(this.options.modelUrl,{executionProviders:this.options.executionProviders??["wasm"],graphOptimizationLevel:"all"}),this.loadTimeMs=performance.now()-t,this.session.inputNames.length>0&&(this.inputName=this.session.inputNames[0]),this.session.outputNames.length>0&&(this.outputName=this.session.outputNames[0])}async classify(t){if(!this.session)throw new Error("OnnxSignClassifier.init() must be called before classify()");const r=Gn*gi;if(t.length!==r)throw new Error(`Expected ${r} floats (${Gn}x${gi}), got ${t.length}`);const i=performance.now(),n=new rr("float32",t,[1,Gn,gi]),a=(await this.session.run({[this.inputName]:n}))[this.outputName];if(!a)throw new Error(`Missing output tensor "${this.outputName}"`);const o=a.data,u=Yx(o),{top3:d,decision:p}=Qx(u,this.classes,this.gating),h=performance.now()-i;return{top3:d,decision:p,inferenceMs:h}}async close(){this.session&&(await this.session.release(),this.session=null)}}class $S{constructor(t){ce(this,"extractor");ce(this,"classifier");ce(this,"segmenter");ce(this,"minFrameIntervalMs");ce(this,"qualityListeners",new Set);ce(this,"candidateListeners",new Set);ce(this,"videoElement",null);ce(this,"rafId",null);ce(this,"running",!1);ce(this,"lastVideoTime",-1);ce(this,"lastProcessMs",0);ce(this,"lastQuality",null);ce(this,"inferInFlight",!1);this.extractor=new m0(t.landmarkOptions),this.classifier=new Jx({modelUrl:t.modelUrl,...t.wasmPaths!==void 0?{wasmPaths:t.wasmPaths}:{},...t.gating!==void 0?{gating:t.gating}:{}}),this.segmenter=new D$(t.segmentation),this.minFrameIntervalMs=t.minFrameIntervalMs??33}async start(t){this.running&&this.stop(),this.videoElement=t,this.segmenter.reset(),this.lastVideoTime=-1,this.lastQuality=null,await Promise.all([this.extractor.init(),this.classifier.init()]),this.running=!0;const r=()=>{!this.running||!this.videoElement||(this.tick(),this.rafId=requestAnimationFrame(r))};this.rafId=requestAnimationFrame(r)}stop(){this.running=!1,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.videoElement=null,this.segmenter.reset(),this.extractor.close(),this.classifier.close()}onQuality(t){return this.qualityListeners.add(t),()=>{this.qualityListeners.delete(t)}}onCandidates(t){return this.candidateListeners.add(t),()=>{this.candidateListeners.delete(t)}}manualStart(){this.segmenter.manualStart()}manualDone(){const t=this.segmenter.manualDone();t&&t.length>0?this.classifySegment(t):this.emitCandidates([],"retry")}tick(){const t=this.videoElement;if(!t||t.readyState<2||t.videoWidth===0)return;const r=performance.now();if(r-this.lastProcessMs<this.minFrameIntervalMs||t.currentTime===this.lastVideoTime)return;this.lastVideoTime=t.currentTime,this.lastProcessMs=r;const{frame:i,quality:n}=this.extractor.extract(t,r);if(n!==this.lastQuality){this.lastQuality=n;for(const a of this.qualityListeners)a(n)}const s=this.segmenter.push(i);s&&s.length>0&&this.classifySegment(s)}async classifySegment(t){if(!this.inferInFlight){this.inferInFlight=!0;try{const r=R$(t),i=await this.classifier.classify(r);this.emitCandidates(i.top3,i.decision)}finally{this.inferInFlight=!1}}}emitCandidates(t,r){for(const i of this.candidateListeners)i(t,r)}}function e6(e){return e?{x:Number(e.x.toFixed(6)),y:Number(e.y.toFixed(6)),z:Number(e.z.toFixed(6))}:null}function l2(e){return{tMs:Math.round(e.tMs*100)/100,pose:e.pose.slice(0,ua.length).map(e6),leftHand:e.leftHand?e.leftHand.slice(0,Hr).map(t=>({x:Number(t.x.toFixed(6)),y:Number(t.y.toFixed(6)),z:Number(t.z.toFixed(6))})):null,rightHand:e.rightHand?e.rightHand.slice(0,Hr).map(t=>({x:Number(t.x.toFixed(6)),y:Number(t.y.toFixed(6)),z:Number(t.z.toFixed(6))})):null,...e.luma!==void 0?{luma:Math.round(e.luma*10)/10}:{}}}function t6(e){if(e.length<2)return 0;const t=(e[e.length-1].tMs-e[0].tMs)/1e3;return t<=0?0:Math.round((e.length-1)/t*10)/10}function r6(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():`take-${Date.now()}-${Math.random().toString(36).slice(2,8)}`}class vS{constructor(t={}){ce(this,"extractor");ce(this,"takes",[]);ce(this,"videoElement",null);ce(this,"rafId",null);ce(this,"running",!1);ce(this,"recording",!1);ce(this,"activeInput",null);ce(this,"recordedFrames",[]);ce(this,"lastVideoTime",-1);ce(this,"onFrameCallback",null);this.extractor=new m0(t)}async startPreview(t){this.running&&this.stopPreview(),this.videoElement=t,this.lastVideoTime=-1,await this.extractor.init(),this.running=!0;const r=()=>{var n;if(!this.running||!this.videoElement)return;const i=this.videoElement;if(i.readyState>=2&&i.videoWidth>0&&i.currentTime!==this.lastVideoTime){this.lastVideoTime=i.currentTime;const s=performance.now(),{frame:a,quality:o}=this.extractor.extract(i,s);this.recording&&this.recordedFrames.push(l2(a)),(n=this.onFrameCallback)==null||n.call(this,a,o,this.recording)}this.rafId=requestAnimationFrame(r)};this.rafId=requestAnimationFrame(r)}stopPreview(){this.running=!1,this.recording=!1,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.videoElement=null,this.extractor.close()}startTake(t){if(!t.consentConfirmed)throw new Error("Signer consent must be confirmed before recording landmarks.");if(!t.signerId.trim())throw new Error("signerId is required.");if(!ts.includes(t.signLabel))throw new Error(`Invalid signLabel "${t.signLabel}". Must be one of the 26 vocabulary classes.`);this.activeInput=t,this.recordedFrames=[],this.recording=!0}stopTake(){if(!this.recording||!this.activeInput)throw new Error("No active take is recording.");this.recording=!1;const t=this.recordedFrames;this.recordedFrames=[];const r=t.length>0?t[0].tMs:0,i=t.map(a=>({...a,tMs:Math.round((a.tMs-r)*100)/100})),s={metadata:{schemaVersion:"1.0.0",takeId:r6(),signerId:this.activeInput.signerId.trim(),signLabel:this.activeInput.signLabel,dominantHand:this.activeInput.dominantHand??"right",lighting:this.activeInput.lighting??"normal",source:this.activeInput.source??"team imitation",fluency:this.activeInput.fluency??"none",consentConfirmed:this.activeInput.consentConfirmed,capturedAt:new Date().toISOString(),fpsEstimate:t6(i),...this.activeInput.notes?{notes:this.activeInput.notes}:{}},poseIndices:[...ua],frames:i};return this.activeInput=null,this.takes.push(s),s}discardTake(t){const r=this.takes.findIndex(i=>i.metadata.takeId===t);return r===-1?!1:(this.takes.splice(r,1),!0)}getTakes(){return this.takes}clearTakes(){this.takes.length=0}buildExportPayload(){return{schemaVersion:"1.0.0",exportedAt:new Date().toISOString(),deviceInfo:{userAgent:typeof navigator<"u"?navigator.userAgent:"node",platform:typeof navigator<"u"?navigator.platform:process.platform},takes:this.takes.map(t=>({metadata:{...t.metadata},poseIndices:[...t.poseIndices],frames:t.frames.map(l2)}))}}exportJSON(t=!0){const r=this.buildExportPayload();return JSON.stringify(r,null,t?2:0)}exportPerTakeQA(){const t=new Map;return this.takes.map(r=>{const i=`${r.metadata.signerId}_${r.metadata.signLabel}`,n=(t.get(i)??0)+1;t.set(i,n);const s=r.frames.length,a=r.frames.filter(m=>!m.leftHand&&!m.rightHand).length,o=s>0?Math.round(a/s*1e3)/1e3:1,u=i6(r.frames).map(m=>{const _=Array.from({length:33},()=>[0,0,0,0]);return r.poseIndices.forEach((y,x)=>{const S=m.pose[x];S&&(_[y]=[Math.round(S.x*1e5)/1e5,Math.round(S.y*1e5)/1e5,Math.round(S.z*1e5)/1e5,1])}),{pose:_,left_hand:m.leftHand?m.leftHand.map(y=>[Math.round(y.x*1e5)/1e5,Math.round(y.y*1e5)/1e5,Math.round(y.z*1e5)/1e5]):null,right_hand:m.rightHand?m.rightHand.map(y=>[Math.round(y.x*1e5)/1e5,Math.round(y.y*1e5)/1e5,Math.round(y.z*1e5)/1e5]):null}}),d=r.metadata.dominantHand==="left"?"left":"right",p={signer_code:r.metadata.signerId,sign:r.metadata.signLabel,take:n,source:r.metadata.source??"team imitation",handedness:d,fluency:r.metadata.fluency??"none",device_lighting:r.metadata.lighting,fps_src:r.metadata.fpsEstimate||30,n_frames_src:s,hands_missing_frac:o,qa_flag:o>.3?"REVIEW":"ok"},h=String(n).padStart(2,"0");return{filename:`${r.metadata.signerId}_${r.metadata.signLabel}_${h}.json`,payload:{meta:p,frames:u}}})}}function i6(e){if(e.length===0)return[];if(e.length===30)return e;const t=[];for(let r=0;r<30;r++){const i=Math.round(r*(e.length-1)/29);t.push(e[i])}return t}function xS(e){const t=[];if(!e||typeof e!="object")return{valid:!1,errors:["Export payload must be an object."]};const r=e;if(r.schemaVersion!=="1.0.0"&&t.push(`Unsupported schemaVersion: ${String(r.schemaVersion)}`),!Array.isArray(r.takes))return t.push("Missing takes array."),{valid:!1,errors:t};for(let i=0;i<r.takes.length;i++){const n=r.takes[i],s=n==null?void 0:n.metadata;if(!s){t.push(`takes[${i}]: missing metadata`);continue}s.consentConfirmed!==!0&&t.push(`takes[${i}]: consentConfirmed must be true`),(typeof s.signerId!="string"||!s.signerId)&&t.push(`takes[${i}]: missing signerId`),(typeof s.signLabel!="string"||!ts.includes(s.signLabel))&&t.push(`takes[${i}]: invalid signLabel "${String(s.signLabel)}"`),Array.isArray(n.frames)||t.push(`takes[${i}]: frames must be an array`)}return{valid:t.length===0,errors:t}}export{ts as CLASSES,w$ as DEFAULT_GATING_THRESHOLDS,M$ as DEFAULT_SEGMENTATION_CONFIG,gi as FEATURE_DIM,vS as LandmarkCaptureTool,m0 as LandmarkExtractor,u6 as NUM_CLASSES,Hr as NUM_HAND_LANDMARKS,qn as NUM_POSE_LANDMARKS,d2 as NUM_TOTAL_LANDMARKS,Jx as OnnxSignClassifier,ua as POSE_LANDMARK_INDICES,Gn as SEQUENCE_LENGTH,a6 as SIGNS,o6 as SPECIAL_CLASSES,It as STATIC_DIM,D$ as SegmentationStateMachine,$S as SignalCareRecognizer,s6 as VOCAB_VERSION,Qx as applyConfidenceGate,E4 as assessFrameQuality,R$ as buildFeatureTensor,O$ as computeShoulderFrame,c2 as normalizeFrame,z$ as resampleStaticSequence,Yx as softmax,xS as validateCaptureExport};
