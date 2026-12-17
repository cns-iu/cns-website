import{$ as Ef,$a as Ze,$b as wi,$c as Ci,Aa as pe,Ab as Lf,Ba as re,Bc as Ee,C as Xn,Ca as yi,Cb as $f,Cc as ke,Da as Ls,Db as jf,Dc as eo,E as We,Ea as z,Eb as me,Ec as to,F as nu,Fa as mt,Fb as A,Fc as Wf,G as Gr,Ga as Kt,Gb as O,Gc as Ks,H as la,Ha as st,Hb as Be,Hc as k,Ia as Af,Ib as Rt,Ic as ir,J as Wr,Ja as Z,Jb as Yt,K as dn,Ka as er,Kb as mn,Kc as qf,La as $s,Lc as Ys,Ma as js,Mc as Kf,Na as Bs,Nc as no,O as iu,Oa as Of,Ob as Zs,Oc as Je,Pa as Rf,Pb as xi,Qa as Tf,Qb as Ce,Qc as N,R as zs,Ra as Jn,Rb as Gs,Rc as da,S as _i,Sb as ne,Sc as Yf,T as ru,Ta as Kr,Tb as be,Tc as io,U as ou,Ua as R,Ub as $,Uc as Xs,V as Sf,Va as lu,Vb as zn,Vc as hu,W as au,Wa as Pf,Wb as Bt,X as qr,Xa as Et,Xb as he,Xc as Xf,Y as Ot,Ya as Nn,Yb as fe,Yc as ei,Z as vt,Za as yn,Zb as Jr,_ as Fe,_a as Qe,_b as Ws,_c as Qf,a as at,aa as _t,ab as Vs,ac as nr,ad as Jf,bc as pu,bd as eg,c as yf,ca as He,cb as It,cc as le,d as cn,da as If,db as du,dc as qe,e as xf,ea as Qn,eb as Nf,ec as ve,f as U,fa as M,fb as Us,fc as ct,fd as Si,g as jt,ga as W,gb as T,gc as Xt,gd as Qs,h as wf,ha as Df,hb as q,ia as E,ib as C,id as fu,ja as qt,jb as Yr,k as ln,ka as u,kb as Xr,l as gt,la as su,lb as ze,ld as tg,m as H,ma as bt,mb as Qr,mc as Bf,n as Rs,na as kf,nb as Ff,nc as Vf,nd as ng,o as Ts,oa as yt,ob as zf,oc as mu,p as Cf,pa as dt,pb as Fn,qa as St,qb as Hs,qc as ut,qd as ig,r as De,ra as bi,rb as tr,rd as ro,s as ca,sa as Qi,sb as uu,sc as Uf,t as Pn,ta as Ji,tb as pn,u as tu,ua as cu,v as Ps,vb as Y,w as Ns,wa as ce,wc as Hf,x as Fs,xa as ge,xc as Zf,ya as un,yb as oe,yc as qs,za as Mf,zb as ae,zc as Gf}from"./chunk-CZOBXBJE.js";import{a as m,b as S,c as Os,d as J,e as UD,f as eu}from"./chunk-QXIBXHVB.js";var br=J((cH,j0)=>{"use strict";j0.exports=TypeError});var B0=J(()=>{"use strict"});var Ja=J((uH,sw)=>{"use strict";var Im=typeof Map=="function"&&Map.prototype,vm=Object.getOwnPropertyDescriptor&&Im?Object.getOwnPropertyDescriptor(Map.prototype,"size"):null,El=Im&&vm&&typeof vm.get=="function"?vm.get:null,V0=Im&&Map.prototype.forEach,Dm=typeof Set=="function"&&Set.prototype,_m=Object.getOwnPropertyDescriptor&&Dm?Object.getOwnPropertyDescriptor(Set.prototype,"size"):null,Il=Dm&&_m&&typeof _m.get=="function"?_m.get:null,U0=Dm&&Set.prototype.forEach,eT=typeof WeakMap=="function"&&WeakMap.prototype,Ya=eT?WeakMap.prototype.has:null,tT=typeof WeakSet=="function"&&WeakSet.prototype,Xa=tT?WeakSet.prototype.has:null,nT=typeof WeakRef=="function"&&WeakRef.prototype,H0=nT?WeakRef.prototype.deref:null,iT=Boolean.prototype.valueOf,rT=Object.prototype.toString,oT=Function.prototype.toString,aT=String.prototype.match,km=String.prototype.slice,Li=String.prototype.replace,sT=String.prototype.toUpperCase,Z0=String.prototype.toLowerCase,ew=RegExp.prototype.test,G0=Array.prototype.concat,Vn=Array.prototype.join,cT=Array.prototype.slice,W0=Math.floor,xm=typeof BigInt=="function"?BigInt.prototype.valueOf:null,bm=Object.getOwnPropertySymbols,wm=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?Symbol.prototype.toString:null,Po=typeof Symbol=="function"&&typeof Symbol.iterator=="object",Qa=typeof Symbol=="function"&&Symbol.toStringTag&&(typeof Symbol.toStringTag===Po||!0)?Symbol.toStringTag:null,tw=Object.prototype.propertyIsEnumerable,q0=(typeof Reflect=="function"?Reflect.getPrototypeOf:Object.getPrototypeOf)||([].__proto__===Array.prototype?function(e){return e.__proto__}:null);function K0(e,n){if(e===1/0||e===-1/0||e!==e||e&&e>-1e3&&e<1e3||ew.call(/e/,n))return n;var t=/[0-9](?=(?:[0-9]{3})+(?![0-9]))/g;if(typeof e=="number"){var i=e<0?-W0(-e):W0(e);if(i!==e){var r=String(i),o=km.call(n,r.length+1);return Li.call(r,t,"$&_")+"."+Li.call(Li.call(o,/([0-9]{3})/g,"$&_"),/_$/,"")}}return Li.call(n,t,"$&_")}var Cm=B0(),Y0=Cm.custom,X0=rw(Y0)?Y0:null,nw={__proto__:null,double:'"',single:"'"},lT={__proto__:null,double:/(["\\])/g,single:/(['\\])/g};sw.exports=function e(n,t,i,r){var o=t||{};if(di(o,"quoteStyle")&&!di(nw,o.quoteStyle))throw new TypeError('option "quoteStyle" must be "single" or "double"');if(di(o,"maxStringLength")&&(typeof o.maxStringLength=="number"?o.maxStringLength<0&&o.maxStringLength!==1/0:o.maxStringLength!==null))throw new TypeError('option "maxStringLength", if provided, must be a positive integer, Infinity, or `null`');var a=di(o,"customInspect")?o.customInspect:!0;if(typeof a!="boolean"&&a!=="symbol")throw new TypeError("option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`");if(di(o,"indent")&&o.indent!==null&&o.indent!=="	"&&!(parseInt(o.indent,10)===o.indent&&o.indent>0))throw new TypeError('option "indent" must be "\\t", an integer > 0, or `null`');if(di(o,"numericSeparator")&&typeof o.numericSeparator!="boolean")throw new TypeError('option "numericSeparator", if provided, must be `true` or `false`');var s=o.numericSeparator;if(typeof n>"u")return"undefined";if(n===null)return"null";if(typeof n=="boolean")return n?"true":"false";if(typeof n=="string")return aw(n,o);if(typeof n=="number"){if(n===0)return 1/0/n>0?"0":"-0";var c=String(n);return s?K0(n,c):c}if(typeof n=="bigint"){var l=String(n)+"n";return s?K0(n,l):l}var d=typeof o.depth>"u"?5:o.depth;if(typeof i>"u"&&(i=0),i>=d&&d>0&&typeof n=="object")return Sm(n)?"[Array]":"[Object]";var p=DT(o,i);if(typeof r>"u")r=[];else if(ow(r,n)>=0)return"[Circular]";function f(Pe,$e,j){if($e&&(r=cT.call(r),r.push($e)),j){var Ie={depth:o.depth};return di(o,"quoteStyle")&&(Ie.quoteStyle=o.quoteStyle),e(Pe,Ie,i+1,r)}return e(Pe,o,i+1,r)}if(typeof n=="function"&&!Q0(n)){var h=_T(n),g=Sl(n,f);return"[Function"+(h?": "+h:" (anonymous)")+"]"+(g.length>0?" { "+Vn.call(g,", ")+" }":"")}if(rw(n)){var v=Po?Li.call(String(n),/^(Symbol\(.*\))_[^)]*$/,"$1"):wm.call(n);return typeof n=="object"&&!Po?Ka(v):v}if(ST(n)){for(var y="<"+Z0.call(String(n.nodeName)),I=n.attributes||[],F=0;F<I.length;F++)y+=" "+I[F].name+"="+iw(dT(I[F].value),"double",o);return y+=">",n.childNodes&&n.childNodes.length&&(y+="..."),y+="</"+Z0.call(String(n.nodeName))+">",y}if(Sm(n)){if(n.length===0)return"[]";var X=Sl(n,f);return p&&!IT(X)?"["+Em(X,p)+"]":"[ "+Vn.call(X,", ")+" ]"}if(pT(n)){var L=Sl(n,f);return!("cause"in Error.prototype)&&"cause"in n&&!tw.call(n,"cause")?"{ ["+String(n)+"] "+Vn.call(G0.call("[cause]: "+f(n.cause),L),", ")+" }":L.length===0?"["+String(n)+"]":"{ ["+String(n)+"] "+Vn.call(L,", ")+" }"}if(typeof n=="object"&&a){if(X0&&typeof n[X0]=="function"&&Cm)return Cm(n,{depth:d-i});if(a!=="symbol"&&typeof n.inspect=="function")return n.inspect()}if(bT(n)){var w=[];return V0&&V0.call(n,function(Pe,$e){w.push(f($e,n,!0)+" => "+f(Pe,n))}),J0("Map",El.call(n),w,p)}if(wT(n)){var V=[];return U0&&U0.call(n,function(Pe){V.push(f(Pe,n))}),J0("Set",Il.call(n),V,p)}if(yT(n))return ym("WeakMap");if(CT(n))return ym("WeakSet");if(xT(n))return ym("WeakRef");if(hT(n))return Ka(f(Number(n)));if(gT(n))return Ka(f(xm.call(n)));if(fT(n))return Ka(iT.call(n));if(mT(n))return Ka(f(String(n)));if(typeof window<"u"&&n===window)return"{ [object Window] }";if(typeof globalThis<"u"&&n===globalThis||typeof global<"u"&&n===global)return"{ [object globalThis] }";if(!uT(n)&&!Q0(n)){var Q=Sl(n,f),se=q0?q0(n)===Object.prototype:n instanceof Object||n.constructor===Object,ye=n instanceof Object?"":"null prototype",Se=!se&&Qa&&Object(n)===n&&Qa in n?km.call($i(n),8,-1):ye?"Object":"",Te=se||typeof n.constructor!="function"?"":n.constructor.name?n.constructor.name+" ":"",we=Te+(Se||ye?"["+Vn.call(G0.call([],Se||[],ye||[]),": ")+"] ":"");return Q.length===0?we+"{}":p?we+"{"+Em(Q,p)+"}":we+"{ "+Vn.call(Q,", ")+" }"}return String(n)};function iw(e,n,t){var i=t.quoteStyle||n,r=nw[i];return r+e+r}function dT(e){return Li.call(String(e),/"/g,"&quot;")}function yr(e){return!Qa||!(typeof e=="object"&&(Qa in e||typeof e[Qa]<"u"))}function Sm(e){return $i(e)==="[object Array]"&&yr(e)}function uT(e){return $i(e)==="[object Date]"&&yr(e)}function Q0(e){return $i(e)==="[object RegExp]"&&yr(e)}function pT(e){return $i(e)==="[object Error]"&&yr(e)}function mT(e){return $i(e)==="[object String]"&&yr(e)}function hT(e){return $i(e)==="[object Number]"&&yr(e)}function fT(e){return $i(e)==="[object Boolean]"&&yr(e)}function rw(e){if(Po)return e&&typeof e=="object"&&e instanceof Symbol;if(typeof e=="symbol")return!0;if(!e||typeof e!="object"||!wm)return!1;try{return wm.call(e),!0}catch{}return!1}function gT(e){if(!e||typeof e!="object"||!xm)return!1;try{return xm.call(e),!0}catch{}return!1}var vT=Object.prototype.hasOwnProperty||function(e){return e in this};function di(e,n){return vT.call(e,n)}function $i(e){return rT.call(e)}function _T(e){if(e.name)return e.name;var n=aT.call(oT.call(e),/^function\s*([\w$]+)/);return n?n[1]:null}function ow(e,n){if(e.indexOf)return e.indexOf(n);for(var t=0,i=e.length;t<i;t++)if(e[t]===n)return t;return-1}function bT(e){if(!El||!e||typeof e!="object")return!1;try{El.call(e);try{Il.call(e)}catch{return!0}return e instanceof Map}catch{}return!1}function yT(e){if(!Ya||!e||typeof e!="object")return!1;try{Ya.call(e,Ya);try{Xa.call(e,Xa)}catch{return!0}return e instanceof WeakMap}catch{}return!1}function xT(e){if(!H0||!e||typeof e!="object")return!1;try{return H0.call(e),!0}catch{}return!1}function wT(e){if(!Il||!e||typeof e!="object")return!1;try{Il.call(e);try{El.call(e)}catch{return!0}return e instanceof Set}catch{}return!1}function CT(e){if(!Xa||!e||typeof e!="object")return!1;try{Xa.call(e,Xa);try{Ya.call(e,Ya)}catch{return!0}return e instanceof WeakSet}catch{}return!1}function ST(e){return!e||typeof e!="object"?!1:typeof HTMLElement<"u"&&e instanceof HTMLElement?!0:typeof e.nodeName=="string"&&typeof e.getAttribute=="function"}function aw(e,n){if(e.length>n.maxStringLength){var t=e.length-n.maxStringLength,i="... "+t+" more character"+(t>1?"s":"");return aw(km.call(e,0,n.maxStringLength),n)+i}var r=lT[n.quoteStyle||"single"];r.lastIndex=0;var o=Li.call(Li.call(e,r,"\\$1"),/[\x00-\x1f]/g,ET);return iw(o,"single",n)}function ET(e){var n=e.charCodeAt(0),t={8:"b",9:"t",10:"n",12:"f",13:"r"}[n];return t?"\\"+t:"\\x"+(n<16?"0":"")+sT.call(n.toString(16))}function Ka(e){return"Object("+e+")"}function ym(e){return e+" { ? }"}function J0(e,n,t,i){var r=i?Em(t,i):Vn.call(t,", ");return e+" ("+n+") {"+r+"}"}function IT(e){for(var n=0;n<e.length;n++)if(ow(e[n],`
`)>=0)return!1;return!0}function DT(e,n){var t;if(e.indent==="	")t="	";else if(typeof e.indent=="number"&&e.indent>0)t=Vn.call(Array(e.indent+1)," ");else return null;return{base:t,prev:Vn.call(Array(n+1),t)}}function Em(e,n){if(e.length===0)return"";var t=`
`+n.prev+n.base;return t+Vn.call(e,","+t)+`
`+n.prev}function Sl(e,n){var t=Sm(e),i=[];if(t){i.length=e.length;for(var r=0;r<e.length;r++)i[r]=di(e,r)?n(e[r],e):""}var o=typeof bm=="function"?bm(e):[],a;if(Po){a={};for(var s=0;s<o.length;s++)a["$"+o[s]]=o[s]}for(var c in e)di(e,c)&&(t&&String(Number(c))===c&&c<e.length||Po&&a["$"+c]instanceof Symbol||(ew.call(/[^\w$]/,c)?i.push(n(c,e)+": "+n(e[c],e)):i.push(c+": "+n(e[c],e))));if(typeof bm=="function")for(var l=0;l<o.length;l++)tw.call(e,o[l])&&i.push("["+n(o[l])+"]: "+n(e[o[l]],e));return i}});var lw=J((pH,cw)=>{"use strict";var kT=Ja(),MT=br(),Dl=function(e,n,t){for(var i=e,r;(r=i.next)!=null;i=r)if(r.key===n)return i.next=r.next,t||(r.next=e.next,e.next=r),r},AT=function(e,n){if(e){var t=Dl(e,n);return t&&t.value}},OT=function(e,n,t){var i=Dl(e,n);i?i.value=t:e.next={key:n,next:e.next,value:t}},RT=function(e,n){return e?!!Dl(e,n):!1},TT=function(e,n){if(e)return Dl(e,n,!0)};cw.exports=function(){var n,t={assert:function(i){if(!t.has(i))throw new MT("Side channel does not contain "+kT(i))},delete:function(i){var r=TT(n,i);return r&&n&&!n.next&&(n=void 0),!!r},get:function(i){return AT(n,i)},has:function(i){return RT(n,i)},set:function(i,r){n||(n={next:void 0}),OT(n,i,r)}};return t}});var Mm=J((mH,dw)=>{"use strict";dw.exports=Object});var pw=J((hH,uw)=>{"use strict";uw.exports=Error});var hw=J((fH,mw)=>{"use strict";mw.exports=EvalError});var gw=J((gH,fw)=>{"use strict";fw.exports=RangeError});var _w=J((vH,vw)=>{"use strict";vw.exports=ReferenceError});var yw=J((_H,bw)=>{"use strict";bw.exports=SyntaxError});var ww=J((bH,xw)=>{"use strict";xw.exports=URIError});var Sw=J((yH,Cw)=>{"use strict";Cw.exports=Math.abs});var Iw=J((xH,Ew)=>{"use strict";Ew.exports=Math.floor});var kw=J((wH,Dw)=>{"use strict";Dw.exports=Math.max});var Aw=J((CH,Mw)=>{"use strict";Mw.exports=Math.min});var Rw=J((SH,Ow)=>{"use strict";Ow.exports=Math.pow});var Pw=J((EH,Tw)=>{"use strict";Tw.exports=Math.round});var Fw=J((IH,Nw)=>{"use strict";Nw.exports=Number.isNaN||function(n){return n!==n}});var Lw=J((DH,zw)=>{"use strict";var PT=Fw();zw.exports=function(n){return PT(n)||n===0?n:n<0?-1:1}});var jw=J((kH,$w)=>{"use strict";$w.exports=Object.getOwnPropertyDescriptor});var Am=J((MH,Bw)=>{"use strict";var kl=jw();if(kl)try{kl([],"length")}catch{kl=null}Bw.exports=kl});var Om=J((AH,Vw)=>{"use strict";var Ml=Object.defineProperty||!1;if(Ml)try{Ml({},"a",{value:1})}catch{Ml=!1}Vw.exports=Ml});var Hw=J((OH,Uw)=>{"use strict";Uw.exports=function(){if(typeof Symbol!="function"||typeof Object.getOwnPropertySymbols!="function")return!1;if(typeof Symbol.iterator=="symbol")return!0;var n={},t=Symbol("test"),i=Object(t);if(typeof t=="string"||Object.prototype.toString.call(t)!=="[object Symbol]"||Object.prototype.toString.call(i)!=="[object Symbol]")return!1;var r=42;n[t]=r;for(var o in n)return!1;if(typeof Object.keys=="function"&&Object.keys(n).length!==0||typeof Object.getOwnPropertyNames=="function"&&Object.getOwnPropertyNames(n).length!==0)return!1;var a=Object.getOwnPropertySymbols(n);if(a.length!==1||a[0]!==t||!Object.prototype.propertyIsEnumerable.call(n,t))return!1;if(typeof Object.getOwnPropertyDescriptor=="function"){var s=Object.getOwnPropertyDescriptor(n,t);if(s.value!==r||s.enumerable!==!0)return!1}return!0}});var Ww=J((RH,Gw)=>{"use strict";var Zw=typeof Symbol<"u"&&Symbol,NT=Hw();Gw.exports=function(){return typeof Zw!="function"||typeof Symbol!="function"||typeof Zw("foo")!="symbol"||typeof Symbol("bar")!="symbol"?!1:NT()}});var Rm=J((TH,qw)=>{"use strict";qw.exports=typeof Reflect<"u"&&Reflect.getPrototypeOf||null});var Tm=J((PH,Kw)=>{"use strict";var FT=Mm();Kw.exports=FT.getPrototypeOf||null});var Qw=J((NH,Xw)=>{"use strict";var zT="Function.prototype.bind called on incompatible ",LT=Object.prototype.toString,$T=Math.max,jT="[object Function]",Yw=function(n,t){for(var i=[],r=0;r<n.length;r+=1)i[r]=n[r];for(var o=0;o<t.length;o+=1)i[o+n.length]=t[o];return i},BT=function(n,t){for(var i=[],r=t||0,o=0;r<n.length;r+=1,o+=1)i[o]=n[r];return i},VT=function(e,n){for(var t="",i=0;i<e.length;i+=1)t+=e[i],i+1<e.length&&(t+=n);return t};Xw.exports=function(n){var t=this;if(typeof t!="function"||LT.apply(t)!==jT)throw new TypeError(zT+t);for(var i=BT(arguments,1),r,o=function(){if(this instanceof r){var d=t.apply(this,Yw(i,arguments));return Object(d)===d?d:this}return t.apply(n,Yw(i,arguments))},a=$T(0,t.length-i.length),s=[],c=0;c<a;c++)s[c]="$"+c;if(r=Function("binder","return function ("+VT(s,",")+"){ return binder.apply(this,arguments); }")(o),t.prototype){var l=function(){};l.prototype=t.prototype,r.prototype=new l,l.prototype=null}return r}});var es=J((FH,Jw)=>{"use strict";var UT=Qw();Jw.exports=Function.prototype.bind||UT});var Al=J((zH,eC)=>{"use strict";eC.exports=Function.prototype.call});var Pm=J((LH,tC)=>{"use strict";tC.exports=Function.prototype.apply});var iC=J(($H,nC)=>{"use strict";nC.exports=typeof Reflect<"u"&&Reflect&&Reflect.apply});var oC=J((jH,rC)=>{"use strict";var HT=es(),ZT=Pm(),GT=Al(),WT=iC();rC.exports=WT||HT.call(GT,ZT)});var Nm=J((BH,aC)=>{"use strict";var qT=es(),KT=br(),YT=Al(),XT=oC();aC.exports=function(n){if(n.length<1||typeof n[0]!="function")throw new KT("a function is required");return XT(qT,YT,n)}});var pC=J((VH,uC)=>{"use strict";var QT=Nm(),sC=Am(),lC;try{lC=[].__proto__===Array.prototype}catch(e){if(!e||typeof e!="object"||!("code"in e)||e.code!=="ERR_PROTO_ACCESS")throw e}var Fm=!!lC&&sC&&sC(Object.prototype,"__proto__"),dC=Object,cC=dC.getPrototypeOf;uC.exports=Fm&&typeof Fm.get=="function"?QT([Fm.get]):typeof cC=="function"?function(n){return cC(n==null?n:dC(n))}:!1});var vC=J((UH,gC)=>{"use strict";var mC=Rm(),hC=Tm(),fC=pC();gC.exports=mC?function(n){return mC(n)}:hC?function(n){if(!n||typeof n!="object"&&typeof n!="function")throw new TypeError("getProto: not an object");return hC(n)}:fC?function(n){return fC(n)}:null});var bC=J((HH,_C)=>{"use strict";var JT=Function.prototype.call,eP=Object.prototype.hasOwnProperty,tP=es();_C.exports=tP.call(JT,eP)});var Tl=J((ZH,EC)=>{"use strict";var _e,nP=Mm(),iP=pw(),rP=hw(),oP=gw(),aP=_w(),Lo=yw(),zo=br(),sP=ww(),cP=Sw(),lP=Iw(),dP=kw(),uP=Aw(),pP=Rw(),mP=Pw(),hP=Lw(),CC=Function,zm=function(e){try{return CC('"use strict"; return ('+e+").constructor;")()}catch{}},ts=Am(),fP=Om(),Lm=function(){throw new zo},gP=ts?(function(){try{return arguments.callee,Lm}catch{try{return ts(arguments,"callee").get}catch{return Lm}}})():Lm,No=Ww()(),ht=vC(),vP=Tm(),_P=Rm(),SC=Pm(),ns=Al(),Fo={},bP=typeof Uint8Array>"u"||!ht?_e:ht(Uint8Array),xr={__proto__:null,"%AggregateError%":typeof AggregateError>"u"?_e:AggregateError,"%Array%":Array,"%ArrayBuffer%":typeof ArrayBuffer>"u"?_e:ArrayBuffer,"%ArrayIteratorPrototype%":No&&ht?ht([][Symbol.iterator]()):_e,"%AsyncFromSyncIteratorPrototype%":_e,"%AsyncFunction%":Fo,"%AsyncGenerator%":Fo,"%AsyncGeneratorFunction%":Fo,"%AsyncIteratorPrototype%":Fo,"%Atomics%":typeof Atomics>"u"?_e:Atomics,"%BigInt%":typeof BigInt>"u"?_e:BigInt,"%BigInt64Array%":typeof BigInt64Array>"u"?_e:BigInt64Array,"%BigUint64Array%":typeof BigUint64Array>"u"?_e:BigUint64Array,"%Boolean%":Boolean,"%DataView%":typeof DataView>"u"?_e:DataView,"%Date%":Date,"%decodeURI%":decodeURI,"%decodeURIComponent%":decodeURIComponent,"%encodeURI%":encodeURI,"%encodeURIComponent%":encodeURIComponent,"%Error%":iP,"%eval%":eval,"%EvalError%":rP,"%Float16Array%":typeof Float16Array>"u"?_e:Float16Array,"%Float32Array%":typeof Float32Array>"u"?_e:Float32Array,"%Float64Array%":typeof Float64Array>"u"?_e:Float64Array,"%FinalizationRegistry%":typeof FinalizationRegistry>"u"?_e:FinalizationRegistry,"%Function%":CC,"%GeneratorFunction%":Fo,"%Int8Array%":typeof Int8Array>"u"?_e:Int8Array,"%Int16Array%":typeof Int16Array>"u"?_e:Int16Array,"%Int32Array%":typeof Int32Array>"u"?_e:Int32Array,"%isFinite%":isFinite,"%isNaN%":isNaN,"%IteratorPrototype%":No&&ht?ht(ht([][Symbol.iterator]())):_e,"%JSON%":typeof JSON=="object"?JSON:_e,"%Map%":typeof Map>"u"?_e:Map,"%MapIteratorPrototype%":typeof Map>"u"||!No||!ht?_e:ht(new Map()[Symbol.iterator]()),"%Math%":Math,"%Number%":Number,"%Object%":nP,"%Object.getOwnPropertyDescriptor%":ts,"%parseFloat%":parseFloat,"%parseInt%":parseInt,"%Promise%":typeof Promise>"u"?_e:Promise,"%Proxy%":typeof Proxy>"u"?_e:Proxy,"%RangeError%":oP,"%ReferenceError%":aP,"%Reflect%":typeof Reflect>"u"?_e:Reflect,"%RegExp%":RegExp,"%Set%":typeof Set>"u"?_e:Set,"%SetIteratorPrototype%":typeof Set>"u"||!No||!ht?_e:ht(new Set()[Symbol.iterator]()),"%SharedArrayBuffer%":typeof SharedArrayBuffer>"u"?_e:SharedArrayBuffer,"%String%":String,"%StringIteratorPrototype%":No&&ht?ht(""[Symbol.iterator]()):_e,"%Symbol%":No?Symbol:_e,"%SyntaxError%":Lo,"%ThrowTypeError%":gP,"%TypedArray%":bP,"%TypeError%":zo,"%Uint8Array%":typeof Uint8Array>"u"?_e:Uint8Array,"%Uint8ClampedArray%":typeof Uint8ClampedArray>"u"?_e:Uint8ClampedArray,"%Uint16Array%":typeof Uint16Array>"u"?_e:Uint16Array,"%Uint32Array%":typeof Uint32Array>"u"?_e:Uint32Array,"%URIError%":sP,"%WeakMap%":typeof WeakMap>"u"?_e:WeakMap,"%WeakRef%":typeof WeakRef>"u"?_e:WeakRef,"%WeakSet%":typeof WeakSet>"u"?_e:WeakSet,"%Function.prototype.call%":ns,"%Function.prototype.apply%":SC,"%Object.defineProperty%":fP,"%Object.getPrototypeOf%":vP,"%Math.abs%":cP,"%Math.floor%":lP,"%Math.max%":dP,"%Math.min%":uP,"%Math.pow%":pP,"%Math.round%":mP,"%Math.sign%":hP,"%Reflect.getPrototypeOf%":_P};if(ht)try{null.error}catch(e){yC=ht(ht(e)),xr["%Error.prototype%"]=yC}var yC,yP=function e(n){var t;if(n==="%AsyncFunction%")t=zm("async function () {}");else if(n==="%GeneratorFunction%")t=zm("function* () {}");else if(n==="%AsyncGeneratorFunction%")t=zm("async function* () {}");else if(n==="%AsyncGenerator%"){var i=e("%AsyncGeneratorFunction%");i&&(t=i.prototype)}else if(n==="%AsyncIteratorPrototype%"){var r=e("%AsyncGenerator%");r&&ht&&(t=ht(r.prototype))}return xr[n]=t,t},xC={__proto__:null,"%ArrayBufferPrototype%":["ArrayBuffer","prototype"],"%ArrayPrototype%":["Array","prototype"],"%ArrayProto_entries%":["Array","prototype","entries"],"%ArrayProto_forEach%":["Array","prototype","forEach"],"%ArrayProto_keys%":["Array","prototype","keys"],"%ArrayProto_values%":["Array","prototype","values"],"%AsyncFunctionPrototype%":["AsyncFunction","prototype"],"%AsyncGenerator%":["AsyncGeneratorFunction","prototype"],"%AsyncGeneratorPrototype%":["AsyncGeneratorFunction","prototype","prototype"],"%BooleanPrototype%":["Boolean","prototype"],"%DataViewPrototype%":["DataView","prototype"],"%DatePrototype%":["Date","prototype"],"%ErrorPrototype%":["Error","prototype"],"%EvalErrorPrototype%":["EvalError","prototype"],"%Float32ArrayPrototype%":["Float32Array","prototype"],"%Float64ArrayPrototype%":["Float64Array","prototype"],"%FunctionPrototype%":["Function","prototype"],"%Generator%":["GeneratorFunction","prototype"],"%GeneratorPrototype%":["GeneratorFunction","prototype","prototype"],"%Int8ArrayPrototype%":["Int8Array","prototype"],"%Int16ArrayPrototype%":["Int16Array","prototype"],"%Int32ArrayPrototype%":["Int32Array","prototype"],"%JSONParse%":["JSON","parse"],"%JSONStringify%":["JSON","stringify"],"%MapPrototype%":["Map","prototype"],"%NumberPrototype%":["Number","prototype"],"%ObjectPrototype%":["Object","prototype"],"%ObjProto_toString%":["Object","prototype","toString"],"%ObjProto_valueOf%":["Object","prototype","valueOf"],"%PromisePrototype%":["Promise","prototype"],"%PromiseProto_then%":["Promise","prototype","then"],"%Promise_all%":["Promise","all"],"%Promise_reject%":["Promise","reject"],"%Promise_resolve%":["Promise","resolve"],"%RangeErrorPrototype%":["RangeError","prototype"],"%ReferenceErrorPrototype%":["ReferenceError","prototype"],"%RegExpPrototype%":["RegExp","prototype"],"%SetPrototype%":["Set","prototype"],"%SharedArrayBufferPrototype%":["SharedArrayBuffer","prototype"],"%StringPrototype%":["String","prototype"],"%SymbolPrototype%":["Symbol","prototype"],"%SyntaxErrorPrototype%":["SyntaxError","prototype"],"%TypedArrayPrototype%":["TypedArray","prototype"],"%TypeErrorPrototype%":["TypeError","prototype"],"%Uint8ArrayPrototype%":["Uint8Array","prototype"],"%Uint8ClampedArrayPrototype%":["Uint8ClampedArray","prototype"],"%Uint16ArrayPrototype%":["Uint16Array","prototype"],"%Uint32ArrayPrototype%":["Uint32Array","prototype"],"%URIErrorPrototype%":["URIError","prototype"],"%WeakMapPrototype%":["WeakMap","prototype"],"%WeakSetPrototype%":["WeakSet","prototype"]},is=es(),Ol=bC(),xP=is.call(ns,Array.prototype.concat),wP=is.call(SC,Array.prototype.splice),wC=is.call(ns,String.prototype.replace),Rl=is.call(ns,String.prototype.slice),CP=is.call(ns,RegExp.prototype.exec),SP=/[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g,EP=/\\(\\)?/g,IP=function(n){var t=Rl(n,0,1),i=Rl(n,-1);if(t==="%"&&i!=="%")throw new Lo("invalid intrinsic syntax, expected closing `%`");if(i==="%"&&t!=="%")throw new Lo("invalid intrinsic syntax, expected opening `%`");var r=[];return wC(n,SP,function(o,a,s,c){r[r.length]=s?wC(c,EP,"$1"):a||o}),r},DP=function(n,t){var i=n,r;if(Ol(xC,i)&&(r=xC[i],i="%"+r[0]+"%"),Ol(xr,i)){var o=xr[i];if(o===Fo&&(o=yP(i)),typeof o>"u"&&!t)throw new zo("intrinsic "+n+" exists, but is not available. Please file an issue!");return{alias:r,name:i,value:o}}throw new Lo("intrinsic "+n+" does not exist!")};EC.exports=function(n,t){if(typeof n!="string"||n.length===0)throw new zo("intrinsic name must be a non-empty string");if(arguments.length>1&&typeof t!="boolean")throw new zo('"allowMissing" argument must be a boolean');if(CP(/^%?[^%]*%?$/,n)===null)throw new Lo("`%` may not be present anywhere but at the beginning and end of the intrinsic name");var i=IP(n),r=i.length>0?i[0]:"",o=DP("%"+r+"%",t),a=o.name,s=o.value,c=!1,l=o.alias;l&&(r=l[0],wP(i,xP([0,1],l)));for(var d=1,p=!0;d<i.length;d+=1){var f=i[d],h=Rl(f,0,1),g=Rl(f,-1);if((h==='"'||h==="'"||h==="`"||g==='"'||g==="'"||g==="`")&&h!==g)throw new Lo("property names with quotes must have matching quotes");if((f==="constructor"||!p)&&(c=!0),r+="."+f,a="%"+r+"%",Ol(xr,a))s=xr[a];else if(s!=null){if(!(f in s)){if(!t)throw new zo("base intrinsic for "+n+" exists, but the property is not available.");return}if(ts&&d+1>=i.length){var v=ts(s,f);p=!!v,p&&"get"in v&&!("originalValue"in v.get)?s=v.get:s=s[f]}else p=Ol(s,f),s=s[f];p&&!c&&(xr[a]=s)}}return s}});var $m=J((GH,kC)=>{"use strict";var IC=Tl(),DC=Nm(),kP=DC([IC("%String.prototype.indexOf%")]);kC.exports=function(n,t){var i=IC(n,!!t);return typeof i=="function"&&kP(n,".prototype.")>-1?DC([i]):i}});var jm=J((WH,AC)=>{"use strict";var MP=Tl(),rs=$m(),AP=Ja(),OP=br(),MC=MP("%Map%",!0),RP=rs("Map.prototype.get",!0),TP=rs("Map.prototype.set",!0),PP=rs("Map.prototype.has",!0),NP=rs("Map.prototype.delete",!0),FP=rs("Map.prototype.size",!0);AC.exports=!!MC&&function(){var n,t={assert:function(i){if(!t.has(i))throw new OP("Side channel does not contain "+AP(i))},delete:function(i){if(n){var r=NP(n,i);return FP(n)===0&&(n=void 0),r}return!1},get:function(i){if(n)return RP(n,i)},has:function(i){return n?PP(n,i):!1},set:function(i,r){n||(n=new MC),TP(n,i,r)}};return t}});var RC=J((qH,OC)=>{"use strict";var zP=Tl(),Nl=$m(),LP=Ja(),Pl=jm(),$P=br(),$o=zP("%WeakMap%",!0),jP=Nl("WeakMap.prototype.get",!0),BP=Nl("WeakMap.prototype.set",!0),VP=Nl("WeakMap.prototype.has",!0),UP=Nl("WeakMap.prototype.delete",!0);OC.exports=$o?function(){var n,t,i={assert:function(r){if(!i.has(r))throw new $P("Side channel does not contain "+LP(r))},delete:function(r){if($o&&r&&(typeof r=="object"||typeof r=="function")){if(n)return UP(n,r)}else if(Pl&&t)return t.delete(r);return!1},get:function(r){return $o&&r&&(typeof r=="object"||typeof r=="function")&&n?jP(n,r):t&&t.get(r)},has:function(r){return $o&&r&&(typeof r=="object"||typeof r=="function")&&n?VP(n,r):!!t&&t.has(r)},set:function(r,o){$o&&r&&(typeof r=="object"||typeof r=="function")?(n||(n=new $o),BP(n,r,o)):Pl&&(t||(t=Pl()),t.set(r,o))}};return i}:Pl});var Fl=J((KH,TC)=>{"use strict";var HP=br(),ZP=Ja(),GP=lw(),WP=jm(),qP=RC(),KP=qP||WP||GP;TC.exports=function(){var n,t={assert:function(i){if(!t.has(i)){var r=i&&Object(i)===i?"the given object key":ZP(i);throw new HP("Side channel does not contain "+r)}},delete:function(i){return!!n&&n.delete(i)},get:function(i){return n&&n.get(i)},has:function(i){return!!n&&n.has(i)},set:function(i,r){n||(n=KP()),n.set(i,r)}};return t}});var Ll=J((YH,FC)=>{"use strict";var PC=String.prototype.replace,NC=/%20/g,zl={RFC1738:"RFC1738",RFC3986:"RFC3986",WHATWG:"WHATWG"};FC.exports={default:zl.RFC3986,formatters:{RFC1738:function(e){return PC.call(e,NC,"+")},RFC3986:function(e){return String(e)},WHATWG:function(e){return PC.call(e,NC,"+")}},RFC1738:zl.RFC1738,RFC3986:zl.RFC3986,WHATWG:zl.WHATWG}});var Zm=J((XH,VC)=>{"use strict";var Bm=Ll(),Ul=Fl(),zC=Om(),Bl=Object.prototype.hasOwnProperty,Hn=Array.isArray,Hl=Ul(),ji=function(n,t){return Hl.set(n,t),n},wr=function(n){return Hl.has(n)},os=function(n){return Hl.get(n)},Um=function(n,t){Hl.set(n,t)},Hm=Ul(),$l=function(n,t){return Hm.set(n,t),n},Vm=function(n){return Hm.has(n)},LC=function(n){return Hm.get(n)},Un=(function(){for(var e=[],n=0;n<256;++n)e[e.length]="%"+((n<16?"0":"")+n.toString(16)).toUpperCase();return e})(),YP=function(n){for(;n.length>1;){var t=n.pop(),i=t.obj[t.prop];if(Hn(i)){for(var r=[],o=0;o<i.length;++o)typeof i[o]<"u"&&(r[r.length]=i[o]);t.obj[t.prop]=r}}},Cr=function(n,t){for(var i=t&&t.plainObjects?{__proto__:null}:{},r=0;r<n.length;++r)typeof n[r]<"u"&&(i[r]=n[r]);return i},Vl=function(n,t,i){t==="__proto__"&&zC?zC(n,t,{configurable:!0,enumerable:!0,value:i,writable:!0}):n[t]=i},XP=function(n,t){for(var i=t,r=Object.keys(n),o=0;o<r.length;++o){var a=parseInt(r[o],10);String(a)===r[o]&&a>i&&(i=a)}return i},$C=function(n){for(var t=0,i=0;i<n.length;++i)Bl.call(n,i)&&(t+=1);return t},jC=function(n,t,i){var r=[n,t];if(i&&typeof i.arrayLimit=="number"&&r.length>i.arrayLimit){if(i.throwOnLimitExceeded)throw new RangeError("Array limit exceeded. Only "+i.arrayLimit+" element"+(i.arrayLimit===1?"":"s")+" allowed in an array.");return ji(Cr(r,i),1)}return r},QP=function e(n,t,i){if(!t)return n;if(typeof t!="object"&&typeof t!="function"){if(Hn(n)){var r=n.length;if(i&&typeof i.arrayLimit=="number"&&$C(n)>=i.arrayLimit){if(i.throwOnLimitExceeded)throw new RangeError("Array limit exceeded. Only "+i.arrayLimit+" element"+(i.arrayLimit===1?"":"s")+" allowed in an array.");return ji(Cr(n.concat(t),i),r)}n[r]=t}else if(n&&typeof n=="object")if(wr(n)){var o=os(n)+1;n[o]=t,Um(n,o)}else if(i&&i.strictMerge&&Vm(n)){var a=LC(n)+1;if(i.throwOnLimitExceeded&&typeof i.arrayLimit=="number"&&a>=i.arrayLimit)throw new RangeError("Array limit exceeded. Only "+i.arrayLimit+" element"+(i.arrayLimit===1?"":"s")+" allowed in an array.");n[a]=t,$l(n,a)}else if(i&&i.strictMerge){var s=jC(n,t,i);return Hn(s)?$l(s,1):s}else(i&&(i.plainObjects||i.allowPrototypes)||!Bl.call(Object.prototype,t))&&(n[t]=!0);else return jC(n,t,i);return n}if(!n||typeof n!="object"){if(wr(t)){for(var c=Object.keys(t),l=i&&i.plainObjects?{__proto__:null,0:n}:{0:n},d=0;d<c.length;d++){var p=parseInt(c[d],10);l[p+1]=t[c[d]]}return ji(l,os(t)+1)}var f=[n].concat(t);if(i&&typeof i.arrayLimit=="number"&&f.length>i.arrayLimit){if(i.throwOnLimitExceeded)throw new RangeError("Array limit exceeded. Only "+i.arrayLimit+" element"+(i.arrayLimit===1?"":"s")+" allowed in an array.");return ji(Cr(f,i),f.length-1)}return f}var h=n;if(Hn(n)&&!Hn(t)&&(h=Cr(n,i),Vm(n)&&$l(h,n.length-1)),Hn(n)&&Hn(t)){if(t.forEach(function(g,v){if(Bl.call(n,v)){var y=n[v];y&&typeof y=="object"&&g&&typeof g=="object"?n[v]=e(y,g,i):n[n.length]=g}else n[v]=g}),i&&typeof i.arrayLimit=="number"&&$C(n)>i.arrayLimit){if(i.throwOnLimitExceeded)throw new RangeError("Array limit exceeded. Only "+i.arrayLimit+" element"+(i.arrayLimit===1?"":"s")+" allowed in an array.");return ji(Cr(n,i),n.length-1)}return n}return Object.keys(t).reduce(function(g,v){var y=t[v];if(Bl.call(g,v)?Vl(g,v,e(g[v],y,i)):Vl(g,v,y),wr(t)&&!wr(g)&&ji(g,XP(g,os(t))),wr(g)){var I=parseInt(v,10);String(I)===v&&I>=0&&I>os(g)&&Um(g,I)}if(Vm(g)){var F=parseInt(v,10);String(F)===v&&F>LC(g)&&$l(g,F)}return g},h)},JP=function(n,t){return Object.keys(t).reduce(function(i,r){return Vl(i,r,t[r]),i},n)},e1=function(e,n,t){if(typeof e=="string"&&e.indexOf("%")===-1)return e.indexOf("+")===-1?e:e.replace(/\+/g," ");var i=e.replace(/\+/g," ");if(t==="iso-8859-1")return i.replace(/%[0-9a-f]{2}/gi,unescape);try{return decodeURIComponent(i)}catch{return i}},t1=typeof Symbol=="function"&&typeof Symbol.toPrimitive=="symbol",n1=Array.prototype.join,i1=Array.prototype.toString,r1=Object.prototype.toString,BC=function e(n,t){if(!n||typeof n!="object"&&typeof n!="function"||t1&&n[Symbol.toPrimitive]!=null)return n;if(Hn(n)&&n.toString===i1&&n.join===n1){var i=t||Ul();if(i.has(n))return"";i.set(n,!0);for(var r,o=0;o<n.length;o+=1){var a=n[o],s=e(a,i);if(!r&&s!==a){r=[];for(var c=0;c<o;c+=1)r[c]=n[c]}r&&(r[o]=s)}return i.delete(n),r||n}if(typeof n.toString=="function")return n;var l=n.valueOf;if(typeof l=="function"){var d=l.call(n);if(!d||typeof d!="object"&&typeof d!="function")return String(d)}return r1.call(n)},jl=1024,o1=function(n,t,i,r,o){if(n.length===0)return n;var a=n;if(typeof n=="symbol"?a=Symbol.prototype.toString.call(n):typeof n!="string"&&(a=String(BC(n))),i==="iso-8859-1")return escape(a).replace(/%u[0-9a-f]{4}/gi,function(v){return"%26%23"+parseInt(v.slice(2),16)+"%3B"}).replace(/\+/g,"%2B");for(var s="",c=0;c<a.length;c+=jl){var l=a.length>=jl?a.slice(c,c+jl):a;if(c+jl<a.length){var d=l.charCodeAt(l.length-1);d>=55296&&d<=56319&&(l=l.slice(0,-1),c-=1)}for(var p=[],f=0;f<l.length;++f){var h=l.charCodeAt(f);if(h===45||h===46||h===95||h===126&&o!==Bm.WHATWG||h>=48&&h<=57||h>=65&&h<=90||h>=97&&h<=122||o===Bm.RFC1738&&(h===40||h===41)||o===Bm.WHATWG&&h===42){p[p.length]=l.charAt(f);continue}if(h<128){p[p.length]=Un[h];continue}if(h<2048){p[p.length]=Un[192|h>>6]+Un[128|h&63];continue}if(h<55296||h>=57344){p[p.length]=Un[224|h>>12]+Un[128|h>>6&63]+Un[128|h&63];continue}var g=l.charCodeAt(f+1);h<=56319&&g>=56320&&g<=57343?(f+=1,h=65536+((h&1023)<<10|g&1023),p[p.length]=Un[240|h>>18]+Un[128|h>>12&63]+Un[128|h>>6&63]+Un[128|h&63]):p[p.length]="%EF%BF%BD"}s+=p.join("")}return s},a1=function(n){for(var t=[{obj:{o:n},prop:"o"}],i=Ul(),r=0;r<t.length;++r)for(var o=t[r],a=o.obj[o.prop],s=Object.keys(a),c=0;c<s.length;++c){var l=s[c],d=a[l];typeof d=="object"&&d!==null&&!i.has(d)&&(t[t.length]={obj:a,prop:l},i.set(d,!0))}return YP(t),n},s1=function(n){return Object.prototype.toString.call(n)==="[object RegExp]"},c1=function(n){return!n||typeof n!="object"?!1:!!(n.constructor&&typeof n.constructor.isBuffer=="function"&&n.constructor.isBuffer(n))},l1=function(n,t,i,r,o){if(wr(n)){if(o)throw new RangeError("Array limit exceeded. Only "+i+" element"+(i===1?"":"s")+" allowed in an array.");for(var a=Hn(t)?t:[t],s=os(n),c=0;c<a.length;++c)s+=1,n[s]=a[c];return Um(n,s),n}var l=[].concat(n,t);if(l.length>i){if(o)throw new RangeError("Array limit exceeded. Only "+i+" element"+(i===1?"":"s")+" allowed in an array.");return ji(Cr(l,{plainObjects:r}),l.length-1)}return l},d1=function(n,t){if(Hn(n)){for(var i=[],r=0;r<n.length;r+=1)i[i.length]=t(n[r]);return i}return t(n)};VC.exports={arrayToObject:Cr,assign:JP,combine:l1,compact:a1,decode:e1,encode:o1,isBuffer:c1,isOverflow:wr,isRegExp:s1,markOverflow:ji,maybeMap:d1,merge:QP,setProperty:Vl,toCoercible:BC}});var KC=J((QH,qC)=>{"use strict";var ZC=Fl(),as=Zm(),ss=Ll(),UC=Object.prototype.hasOwnProperty,GC={brackets:function(n){return n+"[]"},comma:"comma",indices:function(n,t){return n+"["+t+"]"},repeat:function(n){return n}},Zn=Array.isArray,u1=Array.prototype.push,WC=function(e,n){u1.apply(e,Zn(n)?n:[n])},p1=Date.prototype.toISOString,HC=ss.default,nt={addQueryPrefix:!1,allowDots:!1,allowEmptyArrays:!1,arrayFormat:"indices",charset:"utf-8",charsetSentinel:!1,commaRoundTrip:!1,delimiter:"&",depth:1/0,encode:!0,encodeDotInKeys:!1,encoder:as.encode,encodeValuesOnly:!1,filter:void 0,format:HC,formatter:ss.formatters[HC],indices:!1,serializeDate:function(n){return p1.call(n)},skipNulls:!1,strictNullHandling:!1},m1=function(n){return typeof n=="string"||typeof n=="number"||typeof n=="boolean"||typeof n=="symbol"||typeof n=="bigint"},Gm={},h1=function e(n,t,i,r,o,a,s,c,l,d,p,f,h,g,v,y,I,F,X,L){var w=n;if(L>X)throw new RangeError("Input depth exceeded depth option of "+X);for(var V=F,Q=0,se=!1;(V=V.get(Gm))!==void 0&&!se;){var ye=V.get(n);if(Q+=1,typeof ye<"u"){if(ye===Q)throw new RangeError("Cyclic object value");se=!0}typeof V.get(Gm)>"u"&&(Q=0)}if(w=typeof d=="function"?d(t,w):w,w instanceof Date?w=h(w):i==="comma"&&Zn(w)&&(w=as.maybeMap(w,function(G){return G instanceof Date?h(G):G})),w===null){if(a)return v(l&&!y?l(t,nt.encoder,I,"key",g):t);w=""}if(m1(w)||as.isBuffer(w)){if(l){var Se=y?t:l(t,nt.encoder,I,"key",g);return[v(Se)+"="+v(l(w,nt.encoder,I,"value",g))]}return[v(t)+"="+v(String(w))]}var Te=[];if(typeof w>"u")return Te;var we;if(i==="comma"&&Zn(w))y&&l&&(w=as.maybeMap(w,function(G){return G==null?G:l(G,nt.encoder,I,"value",g)})),we=[{value:w.length>0?as.toCoercible(w).join(",")||null:void 0}];else if(Zn(d))we=d;else{var Pe=Object.keys(w);we=p?Pe.sort(p):Pe}var $e=String(t),j=r&&Zn(w)&&w.length===1?$e+"[]":$e;if(o&&Zn(w)&&w.length===0&&Object.keys(w).length===0)return v(l&&!y?l(j,nt.encoder,I,"key",g):j)+"[]";for(var Ie=0;Ie<we.length;++Ie){var Le=we[Ie],bn=typeof Le=="object"&&Le&&typeof Le.value<"u"?Le.value:w[Le];if(!(s&&bn===null)){var b=f&&c?String(Le).replace(/\./g,"%2E"):String(Le),x=Zn(w)?typeof i=="function"?i(j,b):j:j+(f?"."+b:"["+b+"]");F.set(n,Q);var P=ZC();P.set(Gm,F),WC(Te,e(bn,x,i,r,o,a,s,c,i==="comma"&&y&&Zn(w)?null:l,d,p,f,h,g,v,y,I,P,X,L+1))}}return Te},f1=function(n){if(!n)return nt;if(typeof n.allowEmptyArrays<"u"&&typeof n.allowEmptyArrays!="boolean")throw new TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");if(typeof n.encodeDotInKeys<"u"&&typeof n.encodeDotInKeys!="boolean")throw new TypeError("`encodeDotInKeys` option can only be `true` or `false`, when provided");if(n.encoder!==null&&typeof n.encoder<"u"&&typeof n.encoder!="function")throw new TypeError("Encoder has to be a function.");var t=n.charset||nt.charset;if(typeof n.charset<"u"&&n.charset!=="utf-8"&&n.charset!=="iso-8859-1")throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");var i=ss.default;if(typeof n.format<"u"){if(!UC.call(ss.formatters,n.format))throw new TypeError("Unknown format option provided.");i=n.format}var r=ss.formatters[i],o=nt.filter;(typeof n.filter=="function"||Zn(n.filter))&&(o=n.filter);var a;if(UC.call(GC,n.arrayFormat)?a=n.arrayFormat:"indices"in n?a=n.indices?"indices":"repeat":a=nt.arrayFormat,"commaRoundTrip"in n&&typeof n.commaRoundTrip!="boolean")throw new TypeError("`commaRoundTrip` must be a boolean, or absent");var s=typeof n.allowDots>"u"?n.encodeDotInKeys===!0?!0:nt.allowDots:!!n.allowDots;return{addQueryPrefix:typeof n.addQueryPrefix=="boolean"?n.addQueryPrefix:nt.addQueryPrefix,allowDots:s,allowEmptyArrays:typeof n.allowEmptyArrays=="boolean"?!!n.allowEmptyArrays:nt.allowEmptyArrays,arrayFormat:a,charset:t,charsetSentinel:typeof n.charsetSentinel=="boolean"?n.charsetSentinel:nt.charsetSentinel,commaRoundTrip:!!n.commaRoundTrip,delimiter:typeof n.delimiter>"u"?nt.delimiter:n.delimiter,depth:typeof n.depth=="number"?n.depth:nt.depth,encode:typeof n.encode=="boolean"?n.encode:nt.encode,encodeDotInKeys:typeof n.encodeDotInKeys=="boolean"?n.encodeDotInKeys:nt.encodeDotInKeys,encoder:typeof n.encoder=="function"?n.encoder:nt.encoder,encodeValuesOnly:typeof n.encodeValuesOnly=="boolean"?n.encodeValuesOnly:nt.encodeValuesOnly,filter:o,format:i,formatter:r,serializeDate:typeof n.serializeDate=="function"?n.serializeDate:nt.serializeDate,skipNulls:typeof n.skipNulls=="boolean"?n.skipNulls:nt.skipNulls,sort:typeof n.sort=="function"?n.sort:null,strictNullHandling:typeof n.strictNullHandling=="boolean"?n.strictNullHandling:nt.strictNullHandling}};qC.exports=function(e,n){var t=e,i=f1(n),r,o;typeof i.filter=="function"?(o=i.filter,t=o("",t)):Zn(i.filter)&&(o=i.filter.slice(),r=o);var a=[];if(typeof t!="object"||t===null)return"";var s=GC[i.arrayFormat],c=s==="comma"&&i.commaRoundTrip;r||(r=Object.keys(t)),i.sort&&r.sort(i.sort);for(var l=ZC(),d=0;d<r.length;++d){var p=r[d];if(!(typeof p>"u"||p===null)){var f=t[p];if(!(i.skipNulls&&f===null)){var h=i.encodeDotInKeys?String(p).replace(/\./g,"%2E"):String(p);WC(a,h1(f,h,s,c,i.allowEmptyArrays,i.strictNullHandling,i.skipNulls,i.encodeDotInKeys,i.encode?i.encoder:null,o,i.sort,i.allowDots,i.serializeDate,i.format,i.formatter,i.encodeValuesOnly,i.charset,l,i.depth,0))}}}var g=a.join(i.delimiter),v=i.addQueryPrefix===!0?"?":"";return i.charsetSentinel&&(i.charset==="iso-8859-1"?v+="utf8=%26%2310003%3B"+i.delimiter:v+="utf8=%E2%9C%93"+i.delimiter),g.length>0?v+g:""}});var tS=J((JH,eS)=>{"use strict";var g1=Fl(),rn=Zm(),Zl=Object.prototype.hasOwnProperty,cs=Array.isArray,XC=Object.getPrototypeOf,YC=String.fromCharCode,v1=function(n){if(!n||typeof n!="object")return!1;if(cs(n))return!0;var t=XC(n);return t===Object.prototype||t===null},_1=function(n){if(cs(n)){var t=[];return t.length=n.length,t}return XC(n)===null?{__proto__:null}:{}},b1=function(n){for(var t=g1(),i={},r=[{source:n,target:i}],o=0;o<r.length;++o)for(var a=r[o].source,s=r[o].target,c=Object.keys(a),l=0;l<c.length;++l){var d=a[c[l]];if(v1(d)){if(!t.has(d)){var p=_1(d);t.set(d,p),r[r.length]={source:d,target:p}}rn.setProperty(s,c[l],t.get(d))}else rn.setProperty(s,c[l],d)}return i},Ye={allowDots:!1,allowEmptyArrays:!1,allowPrototypes:!1,allowSparse:!1,arrayLimit:20,charset:"utf-8",charsetSentinel:!1,comma:!1,decodeDotInKeys:!1,decoder:rn.decode,delimiter:"&",depth:5,duplicates:"combine",ignoreQueryPrefix:!1,interpretNumericEntities:!1,parameterLimit:1e3,parseArrays:!0,plainObjects:!1,strictDepth:!1,strictMerge:!0,strictNullHandling:!1,throwOnLimitExceeded:!1},y1=function(e){return e.replace(/&#(\d+);/g,function(n,t){var i=parseInt(t,10);return i>65535&&i<=1114111?(i-=65536,YC(55296|i>>10,56320|i&1023)):YC(i)})},QC=function(e,n,t){if(e&&typeof e=="string"&&n.comma&&e.indexOf(",")>-1){if(n.throwOnLimitExceeded)for(var i=0,r=e.indexOf(",");r>-1;){if(i+=1,i>=n.arrayLimit)throw new RangeError("Array limit exceeded. Only "+n.arrayLimit+" element"+(n.arrayLimit===1?"":"s")+" allowed in an array.");r=e.indexOf(",",r+1)}return e.split(",")}if(n.throwOnLimitExceeded&&t>=n.arrayLimit&&t>0)throw new RangeError("Array limit exceeded. Only "+n.arrayLimit+" element"+(n.arrayLimit===1?"":"s")+" allowed in an array.");return e},x1="utf8=%26%2310003%3B",w1="utf8=%E2%9C%93",C1=function(n,t){var i={__proto__:null},r=t.ignoreQueryPrefix?n.replace(/^\?/,""):n;r=r.replace(/%5B/gi,"[").replace(/%5D/gi,"]");var o=t.parameterLimit===1/0?void 0:t.parameterLimit,a=r.split(t.delimiter,t.throwOnLimitExceeded&&typeof o<"u"?o+1:o);if(t.throwOnLimitExceeded&&typeof o<"u"&&a.length>o)throw new RangeError("Parameter limit exceeded. Only "+o+" parameter"+(o===1?"":"s")+" allowed.");var s=-1,c,l=t.charset;if(t.charsetSentinel)for(c=0;c<a.length;++c)a[c].indexOf("utf8=")===0&&(a[c]===w1?l="utf-8":a[c]===x1&&(l="iso-8859-1"),s=c,c=a.length);for(c=0;c<a.length;++c)if(c!==s){var d=a[c],p=d.indexOf("]="),f=p===-1?d.indexOf("="):p+1,h=f>1&&d.slice(f-2,f)==="[]",g,v;if(f===-1?(g=t.decoder(d,Ye.decoder,l,"key"),v=t.strictNullHandling?null:""):(g=t.decoder(d.slice(0,f),Ye.decoder,l,"key"),g!==null&&(v=rn.maybeMap(QC(d.slice(f+1),t,cs(i[g])&&(t.duplicates==="combine"||h)?i[g].length:0),function(I){return t.decoder(I,Ye.decoder,l,"value")}))),v&&t.interpretNumericEntities&&l==="iso-8859-1"&&(v=rn.maybeMap(v,function(I){return I&&y1(String(I))})),h&&(v=cs(v)?[v]:v),t.comma&&cs(v)&&v.length>t.arrayLimit&&(v=rn.combine([],v,t.arrayLimit,t.plainObjects,t.throwOnLimitExceeded)),g!==null){var y=Zl.call(i,g);y&&(t.duplicates==="combine"||h)?i[g]=rn.combine(i[g],v,t.arrayLimit,t.plainObjects,t.throwOnLimitExceeded):(!y||t.duplicates==="last")&&(i[g]=v)}}return i},JC=function(n){return n.charAt(0)==="["&&n.charAt(n.length-1)==="]"?n.slice(1,-1):n},S1=function(e,n,t,i){var r=0;if(e.length>0&&e[e.length-1]==="[]"){var o=e.slice(0,-1).join("");r=Array.isArray(n)&&n[o]?n[o].length:0}for(var a=i?n:QC(n,t,r),s=e.length-1;s>=0;--s){var c,l=e[s];if(l==="[]"&&t.parseArrays)rn.isOverflow(a)?c=a:c=t.allowEmptyArrays&&(a===""||t.strictNullHandling&&a===null)?[]:rn.combine([],a,t.arrayLimit,t.plainObjects,t.throwOnLimitExceeded);else{c=t.plainObjects?{__proto__:null}:{};var d=JC(l),p=t.decodeDotInKeys?d.replace(/%2E/gi,"."):d,f=parseInt(p,10),h=!isNaN(f)&&l!==p&&String(f)===p&&f>=0&&t.parseArrays;if(!t.parseArrays&&p==="")c[0]=a;else if(h&&f<t.arrayLimit)c=[],c[f]=a;else{if(h&&t.throwOnLimitExceeded)throw new RangeError("Array limit exceeded. Only "+t.arrayLimit+" element"+(t.arrayLimit===1?"":"s")+" allowed in an array.");h?(c[f]=a,rn.markOverflow(c,f)):p!=="__proto__"&&(c[p]=a)}}a=c}return a},E1=function(n){for(var t="",i=0,r=0;r<n.length;r+=1){var o=n.charCodeAt(r);if(o===91)i+=1,t+="[";else if(o===93)i>0&&(i-=1),t+="]";else if(o===46&&i===0&&r+1<n.length&&n.charCodeAt(r+1)!==46&&n.charCodeAt(r+1)!==91){for(var a=r+1,s=a;s<n.length&&n.charCodeAt(s)!==46&&n.charCodeAt(s)!==91;)s+=1;t+="["+n.slice(a,s)+"]",r=s-1}else t+=n.charAt(r)}return t},I1=function(n,t){var i=t.allowDots?E1(n):n;if(t.depth<=0)return!t.plainObjects&&Zl.call(Object.prototype,JC(i))&&!t.allowPrototypes?void 0:[i];var r=[],o=i.indexOf("["),a=o>=0?i.slice(0,o):i;if(a){if(!t.plainObjects&&Zl.call(Object.prototype,a)&&!t.allowPrototypes)return;r[r.length]=a}for(var s=i.length,c=o,l=0;c>=0&&l<t.depth;){for(var d=1,p=c+1,f=-1;p<s&&f<0;){var h=i.charCodeAt(p);h===91?d+=1:h===93&&(d-=1,d===0&&(f=p)),p+=1}if(f<0)return r[r.length]="["+i.slice(c)+"]",r;var g=i.slice(c,f+1),v=g.slice(1,-1);if(!t.plainObjects&&Zl.call(Object.prototype,v)&&!t.allowPrototypes)return;r[r.length]=g,l+=1,c=i.indexOf("[",f+1)}if(c>=0){if(t.strictDepth===!0)throw new RangeError("Input depth exceeded depth option of "+t.depth+" and strictDepth is true");r[r.length]="["+i.slice(c)+"]"}return r},D1=function(n,t,i,r){if(n){var o=I1(n,i);if(o)return S1(o,t,i,r)}},k1=function(n){if(!n)return Ye;if(typeof n.allowEmptyArrays<"u"&&typeof n.allowEmptyArrays!="boolean")throw new TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");if(typeof n.decodeDotInKeys<"u"&&typeof n.decodeDotInKeys!="boolean")throw new TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");if(n.decoder!==null&&typeof n.decoder<"u"&&typeof n.decoder!="function")throw new TypeError("Decoder has to be a function.");if(typeof n.charset<"u"&&n.charset!=="utf-8"&&n.charset!=="iso-8859-1")throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");if(typeof n.throwOnLimitExceeded<"u"&&typeof n.throwOnLimitExceeded!="boolean")throw new TypeError("`throwOnLimitExceeded` option must be a boolean");var t=typeof n.charset>"u"?Ye.charset:n.charset,i=typeof n.duplicates>"u"?Ye.duplicates:n.duplicates;if(i!=="combine"&&i!=="first"&&i!=="last")throw new TypeError("The duplicates option must be either combine, first, or last");var r=typeof n.allowDots>"u"?n.decodeDotInKeys===!0?!0:Ye.allowDots:!!n.allowDots;return{allowDots:r,allowEmptyArrays:typeof n.allowEmptyArrays=="boolean"?!!n.allowEmptyArrays:Ye.allowEmptyArrays,allowPrototypes:typeof n.allowPrototypes=="boolean"?n.allowPrototypes:Ye.allowPrototypes,allowSparse:typeof n.allowSparse=="boolean"?n.allowSparse:Ye.allowSparse,arrayLimit:typeof n.arrayLimit=="number"?n.arrayLimit:Ye.arrayLimit,charset:t,charsetSentinel:typeof n.charsetSentinel=="boolean"?n.charsetSentinel:Ye.charsetSentinel,comma:typeof n.comma=="boolean"?n.comma:Ye.comma,decodeDotInKeys:typeof n.decodeDotInKeys=="boolean"?n.decodeDotInKeys:Ye.decodeDotInKeys,decoder:typeof n.decoder=="function"?n.decoder:Ye.decoder,delimiter:typeof n.delimiter=="string"||rn.isRegExp(n.delimiter)?n.delimiter:Ye.delimiter,depth:typeof n.depth=="number"||n.depth===!1?+n.depth:Ye.depth,duplicates:i,ignoreQueryPrefix:n.ignoreQueryPrefix===!0,interpretNumericEntities:typeof n.interpretNumericEntities=="boolean"?n.interpretNumericEntities:Ye.interpretNumericEntities,parameterLimit:typeof n.parameterLimit=="number"?n.parameterLimit:Ye.parameterLimit,parseArrays:n.parseArrays!==!1,plainObjects:typeof n.plainObjects=="boolean"?n.plainObjects:Ye.plainObjects,strictDepth:typeof n.strictDepth=="boolean"?!!n.strictDepth:Ye.strictDepth,strictMerge:typeof n.strictMerge=="boolean"?!!n.strictMerge:Ye.strictMerge,strictNullHandling:typeof n.strictNullHandling=="boolean"?n.strictNullHandling:Ye.strictNullHandling,throwOnLimitExceeded:typeof n.throwOnLimitExceeded=="boolean"?n.throwOnLimitExceeded:!1}};eS.exports=function(e,n){var t=k1(n);if(e===""||e===null||typeof e>"u")return t.plainObjects?{__proto__:null}:{};for(var i=typeof e=="string"?C1(e,t):b1(e),r=t.plainObjects?{__proto__:null}:{},o=Object.keys(i),a=0;a<o.length;++a){var s=o[a],c=D1(s,i[s],t,typeof e=="string");r=rn.merge(r,c,t)}return t.allowSparse===!0?r:rn.compact(r)}});var iS=J((eZ,nS)=>{"use strict";var M1=KC(),A1=tS(),O1=Ll();nS.exports={formats:O1,parse:A1,stringify:M1}});var uS=J((Ym,Xm)=>{"use strict";(function(e,n){typeof Ym=="object"&&typeof Xm<"u"?Xm.exports=function(t,i,r,o,a){for(i=i.split?i.split("."):i,o=0;o<i.length;o++)t=t?t[i[o]]:a;return t===a?r:t}:e.dlv=function(t,i,r,o,a){for(i=i.split?i.split("."):i,o=0;o<i.length;o++)t=t?t[i[o]]:a;return t===a?r:t}})(Ym)});var nE=J((sd,cd)=>{"use strict";(function(e,n){var t={version:"2.14.4",areas:{},apis:{},nsdelim:".",inherit:function(r,o){for(var a in r)o.hasOwnProperty(a)||Object.defineProperty(o,a,Object.getOwnPropertyDescriptor(r,a));return o},stringify:function(r,o){return r===void 0||typeof r=="function"?r+"":JSON.stringify(r,o||t.replace)},parse:function(r,o){try{return JSON.parse(r,o||t.revive)}catch{return r}},fn:function(r,o){t.storeAPI[r]=o;for(var a in t.apis)t.apis[a][r]=o},get:function(r,o){return r.getItem(o)},set:function(r,o,a){r.setItem(o,a)},remove:function(r,o){r.removeItem(o)},key:function(r,o){return r.key(o)},length:function(r){return r.length},clear:function(r){r.clear()},Store:function(r,o,a){var s=t.inherit(t.storeAPI,function(l,d,p){return arguments.length===0?s.getAll():typeof d=="function"?s.transact(l,d,p):d!==void 0?s.set(l,d,p):typeof l=="string"||typeof l=="number"?s.get(l):typeof l=="function"?s.each(l):l?s.setAll(l,d):s.clear()});s._id=r;try{var c="__store2_test";o.setItem(c,"ok"),s._area=o,o.removeItem(c)}catch{s._area=t.storage("fake")}return s._ns=a||"",t.areas[r]||(t.areas[r]=s._area),t.apis[s._ns+s._id]||(t.apis[s._ns+s._id]=s),s},storeAPI:{area:function(r,o){var a=this[r];return(!a||!a.area)&&(a=t.Store(r,o,this._ns),this[r]||(this[r]=a)),a},namespace:function(r,o,a){if(a=a||this._delim||t.nsdelim,!r)return this._ns?this._ns.substring(0,this._ns.length-a.length):"";var s=r,c=this[s];if((!c||!c.namespace)&&(c=t.Store(this._id,this._area,this._ns+s+a),c._delim=a,this[s]||(this[s]=c),!o))for(var l in t.areas)c.area(l,t.areas[l]);return c},isFake:function(r){return r?(this._real=this._area,this._area=t.storage("fake")):r===!1&&(this._area=this._real||this._area),this._area.name==="fake"},toString:function(){return"store"+(this._ns?"."+this.namespace():"")+"["+this._id+"]"},has:function(r){return this._area.has?this._area.has(this._in(r)):this._in(r)in this._area},size:function(){return this.keys().length},each:function(r,o){for(var a=0,s=t.length(this._area);a<s;a++){var c=this._out(t.key(this._area,a));if(c!==void 0&&r.call(this,c,this.get(c),o)===!1)break;s>t.length(this._area)&&(s--,a--)}return o||this},keys:function(r){return this.each(function(o,a,s){s.push(o)},r||[])},get:function(r,o){var a=t.get(this._area,this._in(r)),s;return typeof o=="function"&&(s=o,o=null),a!==null?t.parse(a,s):o??a},getAll:function(r){return this.each(function(o,a,s){s[o]=a},r||{})},transact:function(r,o,a){var s=this.get(r,a),c=o(s);return this.set(r,c===void 0?s:c),this},set:function(r,o,a){var s=this.get(r),c;return s!=null&&a===!1?o:(typeof a=="function"&&(c=a,a=void 0),t.set(this._area,this._in(r),t.stringify(o,c),a)||s)},setAll:function(r,o){var a,s;for(var c in r)s=r[c],this.set(c,s,o)!==s&&(a=!0);return a},add:function(r,o,a){var s=this.get(r);if(s instanceof Array)o=s.concat(o);else if(s!==null){var c=typeof s;if(c===typeof o&&c==="object"){for(var l in o)s[l]=o[l];o=s}else o=s+o}return t.set(this._area,this._in(r),t.stringify(o,a)),o},remove:function(r,o){var a=this.get(r,o);return t.remove(this._area,this._in(r)),a},clear:function(){return this._ns?this.each(function(r){t.remove(this._area,this._in(r))},1):t.clear(this._area),this},clearAll:function(){var r=this._area;for(var o in t.areas)t.areas.hasOwnProperty(o)&&(this._area=t.areas[o],this.clear());return this._area=r,this},_in:function(r){return typeof r!="string"&&(r=t.stringify(r)),this._ns?this._ns+r:r},_out:function(r){return this._ns?r&&r.indexOf(this._ns)===0?r.substring(this._ns.length):void 0:r}},storage:function(r){return t.inherit(t.storageAPI,{items:{},name:r})},storageAPI:{length:0,has:function(r){return this.items.hasOwnProperty(r)},key:function(r){var o=0;for(var a in this.items)if(this.has(a)&&r===o++)return a},setItem:function(r,o){this.has(r)||this.length++,this.items[r]=o},removeItem:function(r){this.has(r)&&(delete this.items[r],this.length--)},getItem:function(r){return this.has(r)?this.items[r]:null},clear:function(){for(var r in this.items)this.removeItem(r)}}},i=t.Store("local",(function(){try{return localStorage}catch{}})());i.local=i,i._=t,i.area("session",(function(){try{return sessionStorage}catch{}})()),i.area("page",t.storage("page")),typeof n=="function"&&n.amd!==void 0?n("store2",[],function(){return i}):typeof cd<"u"&&cd.exports?cd.exports=i:(e.store&&(t.conflict=e.store),e.store=i)})(sd,sd&&sd.define)});var ie="primary",wa=Symbol("RouteTitle"),xu=class{params;constructor(n){this.params=n||{}}has(n){return Object.prototype.hasOwnProperty.call(this.params,n)}get(n){if(this.has(n)){let t=this.params[n];return Array.isArray(t)?t[0]:t}return null}getAll(n){if(this.has(n)){let t=this.params[n];return Array.isArray(t)?t:[t]}return[]}get keys(){return Object.keys(this.params)}};function or(e){return new xu(e)}function gu(e,n,t){for(let i=0;i<e.length;i++){let r=e[i],o=n[i];if(r[0]===":")t[r.substring(1)]=o;else if(r!==o.path)return!1}return!0}function ug(e,n,t){let i=t.path.split("/"),r=i.indexOf("**");if(r===-1){if(i.length>e.length||t.pathMatch==="full"&&(n.hasChildren()||i.length<e.length))return null;let c={},l=e.slice(0,i.length);return gu(i,l,c)?{consumed:l,posParams:c}:null}if(r!==i.lastIndexOf("**"))return null;let o=i.slice(0,r),a=i.slice(r+1);if(o.length+a.length>e.length||t.pathMatch==="full"&&n.hasChildren()&&t.path!=="**")return null;let s={};return!gu(o,e.slice(0,o.length),s)||!gu(a,e.slice(e.length-a.length),s)?null:{consumed:e,posParams:s}}function rc(e){return new Promise((n,t)=>{e.pipe(_i()).subscribe({next:i=>n(i),error:i=>t(i)})})}function ZD(e,n){if(e.length!==n.length)return!1;for(let t=0;t<e.length;++t)if(!$n(e[t],n[t]))return!1;return!0}function $n(e,n){let t=e?wu(e):void 0,i=n?wu(n):void 0;if(!t||!i||t.length!=i.length)return!1;let r;for(let o=0;o<t.length;o++)if(r=t[o],!pg(e[r],n[r]))return!1;return!0}function wu(e){return[...Object.keys(e),...Object.getOwnPropertySymbols(e)]}function pg(e,n){if(Array.isArray(e)&&Array.isArray(n)){if(e.length!==n.length)return!1;let t=[...e].sort(),i=[...n].sort();return t.every((r,o)=>i[o]===r)}else return e===n}function GD(e){return e.length>0?e[e.length-1]:null}function sr(e){return Ts(e)?e:Hs(e)?gt(Promise.resolve(e)):H(e)}function mg(e){return Ts(e)?rc(e):Promise.resolve(e)}var WD={exact:gg,subset:vg},hg={exact:qD,subset:KD,ignored:()=>!0},fg={paths:"exact",fragment:"ignored",matrixParams:"ignored",queryParams:"exact"},Cu={paths:"subset",fragment:"ignored",matrixParams:"ignored",queryParams:"subset"};function rg(e,n,t){return WD[t.paths](e.root,n.root,t.matrixParams)&&hg[t.queryParams](e.queryParams,n.queryParams)&&!(t.fragment==="exact"&&e.fragment!==n.fragment)}function qD(e,n){return $n(e,n)}function gg(e,n,t){if(!rr(e.segments,n.segments)||!tc(e.segments,n.segments,t)||e.numberOfChildren!==n.numberOfChildren)return!1;for(let i in n.children)if(!e.children[i]||!gg(e.children[i],n.children[i],t))return!1;return!0}function KD(e,n){return Object.keys(n).length<=Object.keys(e).length&&Object.keys(n).every(t=>pg(e[t],n[t]))}function vg(e,n,t){return _g(e,n,n.segments,t)}function _g(e,n,t,i){if(e.segments.length>t.length){let r=e.segments.slice(0,t.length);return!(!rr(r,t)||n.hasChildren()||!tc(r,t,i))}else if(e.segments.length===t.length){if(!rr(e.segments,t)||!tc(e.segments,t,i))return!1;for(let r in n.children)if(!e.children[r]||!vg(e.children[r],n.children[r],i))return!1;return!0}else{let r=t.slice(0,e.segments.length),o=t.slice(e.segments.length);return!rr(e.segments,r)||!tc(e.segments,r,i)||!e.children[ie]?!1:_g(e.children[ie],n,o,i)}}function tc(e,n,t){return n.every((i,r)=>hg[t](e[r].parameters,i.parameters))}var Qt=class{root;queryParams;fragment;_queryParamMap;constructor(n=new Ae([],{}),t={},i=null){this.root=n,this.queryParams=t,this.fragment=i}get queryParamMap(){return this._queryParamMap??=or(this.queryParams),this._queryParamMap}toString(){return QD.serialize(this)}},Ae=class{segments;children;parent=null;constructor(n,t){this.segments=n,this.children=t,Object.values(t).forEach(i=>i.parent=this)}hasChildren(){return this.numberOfChildren>0}get numberOfChildren(){return Object.keys(this.children).length}toString(){return nc(this)}},Ei=class{path;parameters;_parameterMap;constructor(n,t){this.path=n,this.parameters=t}get parameterMap(){return this._parameterMap??=or(this.parameters),this._parameterMap}toString(){return yg(this)}};function YD(e,n){return rr(e,n)&&e.every((t,i)=>$n(t.parameters,n[i].parameters))}function rr(e,n){return e.length!==n.length?!1:e.every((t,i)=>t.path===n[i].path)}function XD(e,n){let t=[];return Object.entries(e.children).forEach(([i,r])=>{i===ie&&(t=t.concat(n(r,i)))}),Object.entries(e.children).forEach(([i,r])=>{i!==ie&&(t=t.concat(n(r,i)))}),t}var ki=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:()=>new ti,providedIn:"root"})}return e})(),ti=class{parse(n){let t=new Eu(n);return new Qt(t.parseRootSegment(),t.parseQueryParams(),t.parseFragment())}serialize(n){let t=`/${ua(n.root,!0)}`,i=tk(n.queryParams),r=typeof n.fragment=="string"?`#${JD(n.fragment)}`:"";return`${t}${i}${r}`}},QD=new ti;function nc(e){return e.segments.map(n=>yg(n)).join("/")}function ua(e,n){if(!e.hasChildren())return nc(e);if(n){let t=e.children[ie]?ua(e.children[ie],!1):"",i=[];return Object.entries(e.children).forEach(([r,o])=>{r!==ie&&i.push(`${r}:${ua(o,!1)}`)}),i.length>0?`${t}(${i.join("//")})`:t}else{let t=XD(e,(i,r)=>r===ie?[ua(e.children[ie],!1)]:[`${r}:${ua(i,!1)}`]);return Object.keys(e.children).length===1&&e.children[ie]!=null?`${nc(e)}/${t[0]}`:`${nc(e)}/(${t.join("//")})`}}function bg(e){return encodeURIComponent(e).replace(/%40/g,"@").replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",")}function Js(e){return bg(e).replace(/%3B/gi,";")}function JD(e){return encodeURI(e)}function Su(e){return bg(e).replace(/\(/g,"%28").replace(/\)/g,"%29").replace(/%26/gi,"&")}function ic(e){return decodeURIComponent(e)}function og(e){return ic(e.replace(/\+/g,"%20"))}function yg(e){return`${Su(e.path)}${ek(e.parameters)}`}function ek(e){return Object.entries(e).map(([n,t])=>`;${Su(n)}=${Su(t)}`).join("")}function tk(e){let n=Object.entries(e).map(([t,i])=>Array.isArray(i)?i.map(r=>`${Js(t)}=${Js(r)}`).join("&"):`${Js(t)}=${Js(i)}`).filter(t=>t);return n.length?`?${n.join("&")}`:""}var vu=1073741824;function oc(e,n,t){Number(n)>=32&&!Object.hasOwn(e,vu)&&(e[vu]=t,delete e[vu]),e[n]=t}var nk=/^[^\/()?;#]+/;function _u(e){let n=e.match(nk);return n?n[0]:""}var ik=/^[^\/()?;=#]+/;function rk(e){let n=e.match(ik);return n?n[0]:""}var ok=/^[^=?&#]+/;function ak(e){let n=e.match(ok);return n?n[0]:""}var sk=/^[^&#]+/;function ck(e){let n=e.match(sk);return n?n[0]:""}var Eu=class{url;remaining;constructor(n){this.url=n,this.remaining=n}parseRootSegment(){for(;this.consumeOptional("/"););return this.remaining===""||this.peekStartsWith("?")||this.peekStartsWith("#")?new Ae([],{}):new Ae([],this.parseChildren())}parseQueryParams(){let n={};if(this.consumeOptional("?"))do this.parseQueryParam(n);while(this.consumeOptional("&"));return n}parseFragment(){return this.consumeOptional("#")?decodeURIComponent(this.remaining):null}parseChildren(n=0){if(n>50)throw new He(4010,!1);if(this.remaining==="")return{};this.consumeOptional("/");let t=[];for(this.peekStartsWith("(")||t.push(this.parseSegment());this.peekStartsWith("/")&&!this.peekStartsWith("//")&&!this.peekStartsWith("/(");)this.capture("/"),t.push(this.parseSegment());let i={};this.peekStartsWith("/(")&&(this.capture("/"),i=this.parseParens(!0,n));let r={};return this.peekStartsWith("(")&&(r=this.parseParens(!1,n)),(t.length>0||Object.keys(i).length>0)&&(r[ie]=new Ae(t,i)),r}parseSegment(){let n=_u(this.remaining);if(n===""&&this.peekStartsWith(";"))throw new He(4009,!1);return this.capture(n),new Ei(ic(n),this.parseMatrixParams())}parseMatrixParams(){let n={};for(;this.consumeOptional(";");)this.parseParam(n);return n}parseParam(n){let t=rk(this.remaining);if(!t)return;this.capture(t);let i="";if(this.consumeOptional("=")){let r=_u(this.remaining);r&&(i=r,this.capture(i))}oc(n,ic(t),ic(i))}parseQueryParam(n){let t=ak(this.remaining);if(!t)return;this.capture(t);let i="";if(this.consumeOptional("=")){let a=ck(this.remaining);a&&(i=a,this.capture(i))}let r=og(t),o=og(i);if(n.hasOwnProperty(r)){let a=n[r];Array.isArray(a)||(a=[a],n[r]=a),a.push(o)}else n[r]=o}parseParens(n,t){let i={};for(this.capture("(");!this.consumeOptional(")")&&this.remaining.length>0;){let r=_u(this.remaining),o=this.remaining[r.length];if(o!=="/"&&o!==")"&&o!==";")throw new He(4010,!1);let a;r.indexOf(":")>-1?(a=r.slice(0,r.indexOf(":")),this.capture(a),this.capture(":")):n&&(a=ie);let s=this.parseChildren(t+1),c=Object.keys(s).length===1&&s[ie]?s[ie]:new Ae([],s);oc(i,a??ie,c),this.consumeOptional("//")}return i}peekStartsWith(n){return this.remaining.startsWith(n)}consumeOptional(n){return this.peekStartsWith(n)?(this.remaining=this.remaining.substring(n.length),!0):!1}capture(n){if(!this.consumeOptional(n))throw new He(4011,!1)}};function xg(e){return e.segments.length>0?new Ae([],{[ie]:e}):e}function wg(e){let n={};for(let[i,r]of Object.entries(e.children)){let o=wg(r);if(i===ie&&o.segments.length===0&&o.hasChildren())for(let[a,s]of Object.entries(o.children))oc(n,a,s);else(o.segments.length>0||o.hasChildren())&&oc(n,i,o)}let t=new Ae(e.segments,n);return lk(t)}function lk(e){if(e.numberOfChildren===1&&e.children[ie]){let n=e.children[ie];return new Ae(e.segments.concat(n.segments),n.children)}return e}function Ii(e){return e instanceof Qt}function Cg(e,n,t=null,i=null,r=new ti){let o=Sg(e);return Eg(o,n,t,i,r)}function Sg(e){let n;function t(o){let a={};for(let c of o.children){let l=t(c);a[c.outlet]=l}let s=new Ae(o.url,a);return o===e&&(n=s),s}let i=t(e.root),r=xg(i);return n??r}function Eg(e,n,t,i,r){let o=e;for(;o.parent;)o=o.parent;if(n.length===0)return bu(o,o,o,t,i,r);let a=dk(n);if(a.toRoot())return bu(o,o,new Ae([],{}),t,i,r);let s=uk(a,o,e),c=s.processChildren?ma(s.segmentGroup,s.index,a.commands):Dg(s.segmentGroup,s.index,a.commands);return bu(o,s.segmentGroup,c,t,i,r)}function ac(e){return typeof e=="object"&&e!=null&&!e.outlets&&!e.segmentPath}function fa(e){return typeof e=="object"&&e!=null&&e.outlets}function ag(e,n,t){e||="\u0275";let i=new Qt;return i.queryParams={[e]:n},t.parse(t.serialize(i)).queryParams[e]}function bu(e,n,t,i,r,o){let a={};for(let[l,d]of Object.entries(i??{}))a[l]=Array.isArray(d)?d.map(p=>ag(l,p,o)):ag(l,d,o);let s;e===n?s=t:s=Ig(e,n,t);let c=xg(wg(s));return new Qt(c,a,r)}function Ig(e,n,t){let i={};return Object.entries(e.children).forEach(([r,o])=>{o===n?i[r]=t:i[r]=Ig(o,n,t)}),new Ae(e.segments,i)}var sc=class{isAbsolute;numberOfDoubleDots;commands;constructor(n,t,i){if(this.isAbsolute=n,this.numberOfDoubleDots=t,this.commands=i,n&&i.length>0&&ac(i[0]))throw new He(4003,!1);let r=i.find(fa);if(r&&r!==GD(i))throw new He(4004,!1)}toRoot(){return this.isAbsolute&&this.commands.length===1&&this.commands[0]=="/"}};function dk(e){if(typeof e[0]=="string"&&e.length===1&&e[0]==="/")return new sc(!0,0,e);let n=0,t=!1,i=e.reduce((r,o,a)=>{if(typeof o=="object"&&o!=null){if(o.outlets){let s={};return Object.entries(o.outlets).forEach(([c,l])=>{s[c]=typeof l=="string"?l.split("/"):l}),[...r,{outlets:s}]}if(o.segmentPath)return[...r,o.segmentPath]}return typeof o!="string"?[...r,o]:a===0?(o.split("/").forEach((s,c)=>{c==0&&s==="."||(c==0&&s===""?t=!0:s===".."?n++:s!=""&&r.push(s))}),r):[...r,o]},[]);return new sc(t,n,i)}var ao=class{segmentGroup;processChildren;index;constructor(n,t,i){this.segmentGroup=n,this.processChildren=t,this.index=i}};function uk(e,n,t){if(e.isAbsolute)return new ao(n,!0,0);if(!t)return new ao(n,!1,NaN);if(t.parent===null)return new ao(t,!0,0);let i=ac(e.commands[0])?0:1,r=t.segments.length-1+i;return pk(t,r,e.numberOfDoubleDots)}function pk(e,n,t){let i=e,r=n,o=t;for(;o>r;){if(o-=r,i=i.parent,!i)throw new He(4005,!1);r=i.segments.length}return new ao(i,!1,r-o)}function mk(e){return fa(e[0])?e[0].outlets:{[ie]:e}}function Dg(e,n,t){if(e??=new Ae([],{}),e.segments.length===0&&e.hasChildren())return ma(e,n,t);let i=hk(e,n,t),r=t.slice(i.commandIndex);if(i.match&&i.pathIndex<e.segments.length){let o=new Ae(e.segments.slice(0,i.pathIndex),{});return o.children[ie]=new Ae(e.segments.slice(i.pathIndex),e.children),ma(o,0,r)}else return i.match&&r.length===0?new Ae(e.segments,{}):i.match&&!e.hasChildren()?Iu(e,n,t):i.match?ma(e,0,r):Iu(e,n,t)}function ma(e,n,t){if(t.length===0)return new Ae(e.segments,{});{let i=mk(t),r={};if(Object.keys(i).some(o=>o!==ie)&&e.children[ie]&&e.numberOfChildren===1&&e.children[ie].segments.length===0){let o=ma(e.children[ie],n,t);return new Ae(e.segments,o.children)}return Object.entries(i).forEach(([o,a])=>{typeof a=="string"&&(a=[a]),a!==null&&(r[o]=Dg(e.children[o],n,a))}),Object.entries(e.children).forEach(([o,a])=>{i[o]===void 0&&(r[o]=a)}),new Ae(e.segments,r)}}function hk(e,n,t){let i=0,r=n,o={match:!1,pathIndex:0,commandIndex:0};for(;r<e.segments.length;){if(i>=t.length)return o;let a=e.segments[r],s=t[i];if(fa(s))break;let c=`${s}`,l=i<t.length-1?t[i+1]:null;if(r>0&&c===void 0)break;if(c&&l&&typeof l=="object"&&l.outlets===void 0){if(!cg(c,l,a))return o;i+=2}else{if(!cg(c,{},a))return o;i++}r++}return{match:!0,pathIndex:r,commandIndex:i}}function Iu(e,n,t){let i=e.segments.slice(0,n),r=0;for(;r<t.length;){let o=t[r];if(fa(o)){let c=fk(o.outlets);return new Ae(i,c)}if(r===0&&ac(t[0])){let c=e.segments[n];i.push(new Ei(c.path,sg(t[0]))),r++;continue}let a=fa(o)?o.outlets[ie]:`${o}`,s=r<t.length-1?t[r+1]:null;a&&s&&ac(s)?(i.push(new Ei(a,sg(s))),r+=2):(i.push(new Ei(a,{})),r++)}return new Ae(i,{})}function fk(e){let n={};return Object.entries(e).forEach(([t,i])=>{typeof i=="string"&&(i=[i]),i!==null&&(n[t]=Iu(new Ae([],{}),0,i))}),n}function sg(e){let n={};return Object.entries(e).forEach(([t,i])=>n[t]=`${i}`),n}function cg(e,n,t){return e==t.path&&$n(n,t.parameters)}var so="imperative",et=(function(e){return e[e.NavigationStart=0]="NavigationStart",e[e.NavigationEnd=1]="NavigationEnd",e[e.NavigationCancel=2]="NavigationCancel",e[e.NavigationError=3]="NavigationError",e[e.RoutesRecognized=4]="RoutesRecognized",e[e.ResolveStart=5]="ResolveStart",e[e.ResolveEnd=6]="ResolveEnd",e[e.GuardsCheckStart=7]="GuardsCheckStart",e[e.GuardsCheckEnd=8]="GuardsCheckEnd",e[e.RouteConfigLoadStart=9]="RouteConfigLoadStart",e[e.RouteConfigLoadEnd=10]="RouteConfigLoadEnd",e[e.ChildActivationStart=11]="ChildActivationStart",e[e.ChildActivationEnd=12]="ChildActivationEnd",e[e.ActivationStart=13]="ActivationStart",e[e.ActivationEnd=14]="ActivationEnd",e[e.Scroll=15]="Scroll",e[e.NavigationSkipped=16]="NavigationSkipped",e})(et||{}),Jt=class{id;url;constructor(n,t){this.id=n,this.url=t}},Di=class extends Jt{type=et.NavigationStart;navigationTrigger;restoredState;constructor(n,t,i="imperative",r=null){super(n,t),this.navigationTrigger=i,this.restoredState=r}toString(){return`NavigationStart(id: ${this.id}, url: '${this.url}')`}},Vt=class extends Jt{urlAfterRedirects;type=et.NavigationEnd;constructor(n,t,i){super(n,t),this.urlAfterRedirects=i}toString(){return`NavigationEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}')`}},Dt=(function(e){return e[e.Redirect=0]="Redirect",e[e.SupersededByNewNavigation=1]="SupersededByNewNavigation",e[e.NoDataFromResolver=2]="NoDataFromResolver",e[e.GuardRejected=3]="GuardRejected",e[e.Aborted=4]="Aborted",e})(Dt||{}),lo=(function(e){return e[e.IgnoredSameUrlNavigation=0]="IgnoredSameUrlNavigation",e[e.IgnoredByUrlHandlingStrategy=1]="IgnoredByUrlHandlingStrategy",e})(lo||{}),hn=class extends Jt{reason;code;type=et.NavigationCancel;constructor(n,t,i,r){super(n,t),this.reason=i,this.code=r}toString(){return`NavigationCancel(id: ${this.id}, url: '${this.url}')`}};function kg(e){return e instanceof hn&&(e.code===Dt.Redirect||e.code===Dt.SupersededByNewNavigation)}var jn=class extends Jt{reason;code;type=et.NavigationSkipped;constructor(n,t,i,r){super(n,t),this.reason=i,this.code=r}},ar=class extends Jt{error;target;type=et.NavigationError;constructor(n,t,i,r){super(n,t),this.error=i,this.target=r}toString(){return`NavigationError(id: ${this.id}, url: '${this.url}', error: ${this.error})`}},ga=class extends Jt{urlAfterRedirects;state;type=et.RoutesRecognized;constructor(n,t,i,r){super(n,t),this.urlAfterRedirects=i,this.state=r}toString(){return`RoutesRecognized(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},cc=class extends Jt{urlAfterRedirects;state;type=et.GuardsCheckStart;constructor(n,t,i,r){super(n,t),this.urlAfterRedirects=i,this.state=r}toString(){return`GuardsCheckStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},lc=class extends Jt{urlAfterRedirects;state;shouldActivate;type=et.GuardsCheckEnd;constructor(n,t,i,r,o){super(n,t),this.urlAfterRedirects=i,this.state=r,this.shouldActivate=o}toString(){return`GuardsCheckEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state}, shouldActivate: ${this.shouldActivate})`}},dc=class extends Jt{urlAfterRedirects;state;type=et.ResolveStart;constructor(n,t,i,r){super(n,t),this.urlAfterRedirects=i,this.state=r}toString(){return`ResolveStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},uc=class extends Jt{urlAfterRedirects;state;type=et.ResolveEnd;constructor(n,t,i,r){super(n,t),this.urlAfterRedirects=i,this.state=r}toString(){return`ResolveEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},pc=class{route;type=et.RouteConfigLoadStart;constructor(n){this.route=n}toString(){return`RouteConfigLoadStart(path: ${this.route.path})`}},mc=class{route;type=et.RouteConfigLoadEnd;constructor(n){this.route=n}toString(){return`RouteConfigLoadEnd(path: ${this.route.path})`}},hc=class{snapshot;type=et.ChildActivationStart;constructor(n){this.snapshot=n}toString(){return`ChildActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},fc=class{snapshot;type=et.ChildActivationEnd;constructor(n){this.snapshot=n}toString(){return`ChildActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},gc=class{snapshot;type=et.ActivationStart;constructor(n){this.snapshot=n}toString(){return`ActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},vc=class{snapshot;type=et.ActivationEnd;constructor(n){this.snapshot=n}toString(){return`ActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},uo=class{routerEvent;position;anchor;scrollBehavior;type=et.Scroll;constructor(n,t,i,r){this.routerEvent=n,this.position=t,this.anchor=i,this.scrollBehavior=r}toString(){let n=this.position?`${this.position[0]}, ${this.position[1]}`:null;return`Scroll(anchor: '${this.anchor}', position: '${n}')`}},po=class{},va=class{},mo=class{url;navigationBehaviorOptions;constructor(n,t){this.url=n,this.navigationBehaviorOptions=t}};function gk(e){return!(e instanceof po)&&!(e instanceof mo)&&!(e instanceof va)}var _c=class{rootInjector;outlet=null;route=null;children;attachRef=null;get injector(){return this.route?.snapshot._environmentInjector??this.rootInjector}constructor(n){this.rootInjector=n,this.children=new cr(this.rootInjector)}},cr=(()=>{class e{rootInjector;contexts=new Map;constructor(t){this.rootInjector=t}onChildOutletCreated(t,i){let r=this.getOrCreateContext(t);r.outlet=i,this.contexts.set(t,r)}onChildOutletDestroyed(t){let i=this.getContext(t);i&&(i.outlet=null,i.attachRef=null)}onOutletDeactivated(){let t=this.contexts;return this.contexts=new Map,t}onOutletReAttached(t){this.contexts=t}getOrCreateContext(t){let i=this.getContext(t);return i||(i=new _c(this.rootInjector),this.contexts.set(t,i)),i}getContext(t){return this.contexts.get(t)||null}static \u0275fac=function(i){return new(i||e)(qt(yt))};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),bc=class{_root;constructor(n){this._root=n}get root(){return this._root.value}parent(n){let t=this.pathFromRoot(n);return t.length>1?t[t.length-2]:null}children(n){let t=Du(n,this._root);return t?t.children.map(i=>i.value):[]}firstChild(n){let t=Du(n,this._root);return t&&t.children.length>0?t.children[0].value:null}siblings(n){let t=ku(n,this._root);return t.length<2?[]:t[t.length-2].children.map(r=>r.value).filter(r=>r!==n)}pathFromRoot(n){return ku(n,this._root).map(t=>t.value)}};function Du(e,n){if(e===n.value)return n;for(let t of n.children){let i=Du(e,t);if(i)return i}return null}function ku(e,n){if(e===n.value)return[n];for(let t of n.children){let i=ku(e,t);if(i.length)return i.unshift(n),i}return[]}var Tt=class{value;children;constructor(n,t){this.value=n,this.children=t}toString(){return`TreeNode(${this.value})`}};function oo(e){let n={};return e&&e.children.forEach(t=>n[t.value.outlet]=t),n}var _a=class extends bc{snapshot;constructor(n,t){super(n),this.snapshot=t,zu(this,n)}toString(){return this.snapshot.toString()}};function Mg(e,n){let t=vk(e,n),i=new jt([new Ei("",{})]),r=new jt({}),o=new jt({}),a=new jt({}),s=new jt(""),c=new Bn(i,r,a,s,o,ie,e,t.root);return c.snapshot=t.root,new _a(new Tt(c,[]),t)}function vk(e,n){let t={},i={},r={},a=new ho([],t,r,"",i,ie,e,null,{},n);return new ba("",new Tt(a,[]))}var Bn=class{urlSubject;paramsSubject;queryParamsSubject;fragmentSubject;dataSubject;outlet;component;snapshot;_futureSnapshot;_routerState;_paramMap;_queryParamMap;title;url;params;queryParams;fragment;data;constructor(n,t,i,r,o,a,s,c){this.urlSubject=n,this.paramsSubject=t,this.queryParamsSubject=i,this.fragmentSubject=r,this.dataSubject=o,this.outlet=a,this.component=s,this._futureSnapshot=c,this.title=this.dataSubject?.pipe(De(l=>l[wa]))??H(void 0),this.url=n,this.params=t,this.queryParams=i,this.fragment=r,this.data=o}get routeConfig(){return this._futureSnapshot.routeConfig}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=this.params.pipe(De(n=>or(n))),this._paramMap}get queryParamMap(){return this._queryParamMap??=this.queryParams.pipe(De(n=>or(n))),this._queryParamMap}toString(){return this.snapshot?this.snapshot.toString():`Future(${this._futureSnapshot})`}};function Fu(e,n,t="emptyOnly"){let i,{routeConfig:r}=e;return n!==null&&(t==="always"||r?.path===""||!n.component&&!n.routeConfig?.loadComponent)?i={params:Object.keys(e.params).length===0?n.params:Object.freeze(m(m({},n.params),e.params)),data:Object.freeze(m(m({},n.data),e.data)),resolve:m(m(m(m({},e.data),n.data),r?.data),e._resolvedData)}:i={params:Object.freeze(m({},e.params)),data:Object.freeze(m({},e.data)),resolve:m(m({},e.data),e._resolvedData??{})},r&&Og(r)&&(i.resolve[wa]=r.title),i}var ho=class{url;params;queryParams;fragment;data;outlet;component;routeConfig;_resolve;_resolvedData;_routerState;_paramMap;_queryParamMap;_environmentInjector;get title(){return this.data?.[wa]}constructor(n,t,i,r,o,a,s,c,l,d){this.url=n,this.params=t,this.queryParams=i,this.fragment=r,this.data=o,this.outlet=a,this.component=s,this.routeConfig=c,this._resolve=l,this._environmentInjector=d}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=or(this.params),this._paramMap}get queryParamMap(){return this._queryParamMap??=or(this.queryParams),this._queryParamMap}toString(){let n=this.url.map(i=>i.toString()).join("/"),t=this.routeConfig?this.routeConfig.path:"";return`Route(url:'${n}', path:'${t}')`}},ba=class extends bc{url;constructor(n,t){super(t),this.url=n,zu(this,t)}toString(){return Ag(this._root)}};function zu(e,n){n.value._routerState=e,n.children.forEach(t=>zu(e,t))}function Ag(e){let n=e.children.length>0?` { ${e.children.map(Ag).join(", ")} } `:"";return`${e.value}${n}`}function yu(e){if(e.snapshot){let n=e.snapshot,t=e._futureSnapshot;e.snapshot=t,$n(n.queryParams,t.queryParams)||e.queryParamsSubject.next(t.queryParams),n.fragment!==t.fragment&&e.fragmentSubject.next(t.fragment),$n(n.params,t.params)||e.paramsSubject.next(t.params),ZD(n.url,t.url)||e.urlSubject.next(t.url),$n(n.data,t.data)||e.dataSubject.next(t.data)}else e.snapshot=e._futureSnapshot,e.dataSubject.next(e._futureSnapshot.data)}function Mu(e,n){let t=$n(e.params,n.params)&&YD(e.url,n.url),i=!e.parent!=!n.parent;return t&&!i&&(!e.parent||Mu(e.parent,n.parent))}function Og(e){return typeof e.title=="string"||e.title===null}var Rg=new E(""),Lu=(()=>{class e{activated=null;get activatedComponentRef(){return this.activated}_activatedRoute=null;name=ie;activateEvents=new pe;deactivateEvents=new pe;attachEvents=new pe;detachEvents=new pe;routerOutletData=k();parentContexts=u(cr);location=u(It);changeDetector=u(Je);inputBinder=u(Ca,{optional:!0});supportsBindingToComponentInputs=!0;ngOnChanges(t){if(t.name){let{firstChange:i,previousValue:r}=t.name;if(i)return;this.isTrackedInParentContexts(r)&&(this.deactivate(),this.parentContexts.onChildOutletDestroyed(r)),this.initializeOutletWithName()}}ngOnDestroy(){this.isTrackedInParentContexts(this.name)&&this.parentContexts.onChildOutletDestroyed(this.name),this.inputBinder?.unsubscribeFromRouteData(this)}isTrackedInParentContexts(t){return this.parentContexts.getContext(t)?.outlet===this}ngOnInit(){this.initializeOutletWithName()}initializeOutletWithName(){if(this.parentContexts.onChildOutletCreated(this.name,this),this.activated)return;let t=this.parentContexts.getContext(this.name);t?.route&&(t.attachRef?this.attach(t.attachRef,t.route):this.activateWith(t.route,t.injector))}get isActivated(){return!!this.activated}get component(){if(!this.activated)throw new He(4012,!1);return this.activated.instance}get activatedRoute(){if(!this.activated)throw new He(4012,!1);return this._activatedRoute}get activatedRouteData(){return this._activatedRoute?this._activatedRoute.snapshot.data:{}}detach(){if(!this.activated)throw new He(4012,!1);this.location.detach();let t=this.activated;return this.activated=null,this._activatedRoute=null,this.detachEvents.emit(t.instance),t}attach(t,i){this.activated=t,this._activatedRoute=i,this.location.insert(t.hostView),this.inputBinder?.bindActivatedRouteToOutletComponent(this),this.attachEvents.emit(t.instance)}deactivate(){if(this.activated){let t=this.component;this.activated.destroy(),this.activated=null,this._activatedRoute=null,this.deactivateEvents.emit(t)}}activateWith(t,i){if(this.isActivated)throw new He(4013,!1);this._activatedRoute=t;let r=this.location,a=t.snapshot.component,s=this.parentContexts.getOrCreateContext(this.name).children,c=new Au(t,s,r.injector,this.routerOutletData);this.activated=r.createComponent(a,{index:r.length,injector:c,environmentInjector:i}),this.changeDetector.markForCheck(),this.inputBinder?.bindActivatedRouteToOutletComponent(this),this.activateEvents.emit(this.activated.instance)}static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["router-outlet"]],inputs:{name:"name",routerOutletData:[1,"routerOutletData"]},outputs:{activateEvents:"activate",deactivateEvents:"deactivate",attachEvents:"attach",detachEvents:"detach"},exportAs:["outlet"],features:[Kt]})}return e})(),Au=class{route;childContexts;parent;outletData;constructor(n,t,i,r){this.route=n,this.childContexts=t,this.parent=i,this.outletData=r}get(n,t){return n===Bn?this.route:n===cr?this.childContexts:n===Rg?this.outletData:this.parent.get(n,t)}},Ca=new E(""),$u=(()=>{class e{outletDataSubscriptions=new Map;bindActivatedRouteToOutletComponent(t){this.unsubscribeFromRouteData(t),this.subscribeToRouteData(t)}unsubscribeFromRouteData(t){this.outletDataSubscriptions.get(t)?.unsubscribe(),this.outletDataSubscriptions.delete(t)}subscribeToRouteData(t){let{activatedRoute:i}=t,r=ca([i.queryParams,i.params,i.data]).pipe(vt(([o,a,s],c)=>(s=m(m(m({},o),a),s),c===0?H(s):Promise.resolve(s)))).subscribe(o=>{if(!t.isActivated||!t.activatedComponentRef||t.activatedRoute!==i||i.component===null){this.unsubscribeFromRouteData(t);return}let a=Xs(i.component);if(!a){this.unsubscribeFromRouteData(t);return}for(let{templateName:s}of a.inputs)t.activatedComponentRef.setInput(s,o[s])});this.outletDataSubscriptions.set(t,r)}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac})}return e})(),ju=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["ng-component"]],exportAs:["emptyRouterOutlet"],decls:1,vars:0,template:function(i,r){i&1&&Be(0,"router-outlet")},dependencies:[Lu],encapsulation:2})}return e})();function Bu(e){let n=e.children&&e.children.map(Bu),t=n?S(m({},e),{children:n}):m({},e);return!t.component&&!t.loadComponent&&(n||t.loadChildren)&&t.outlet&&t.outlet!==ie&&(t.component=ju),t}function _k(e,n,t){let i=ya(e,n._root,t?t._root:void 0);return new _a(i,n)}function ya(e,n,t){if(t&&e.shouldReuseRoute(n.value,t.value.snapshot)){let i=t.value;i._futureSnapshot=n.value;let r=bk(e,n,t);return new Tt(i,r)}else{if(e.shouldAttach(n.value)){let o=e.retrieve(n.value);if(o!==null){let a=o.route;return a.value._futureSnapshot=n.value,a.children=n.children.map(s=>ya(e,s)),a}}let i=yk(n.value),r=n.children.map(o=>ya(e,o));return new Tt(i,r)}}function bk(e,n,t){return n.children.map(i=>{for(let r of t.children)if(e.shouldReuseRoute(i.value,r.value.snapshot))return ya(e,i,r);return ya(e,i)})}function yk(e){return new Bn(new jt(e.url),new jt(e.params),new jt(e.queryParams),new jt(e.fragment),new jt(e.data),e.outlet,e.component,e)}var fo=class{redirectTo;navigationBehaviorOptions;constructor(n,t){this.redirectTo=n,this.navigationBehaviorOptions=t}},Tg="ngNavigationCancelingError";function yc(e,n){let{redirectTo:t,navigationBehaviorOptions:i}=Ii(n)?{redirectTo:n,navigationBehaviorOptions:void 0}:n,r=Pg(!1,Dt.Redirect);return r.url=t,r.navigationBehaviorOptions=i,r}function Pg(e,n){let t=new Error(`NavigationCancelingError: ${e||""}`);return t[Tg]=!0,t.cancellationCode=n,t}function xk(e){return Ng(e)&&Ii(e.url)}function Ng(e){return!!e&&e[Tg]}var Ou=class{routeReuseStrategy;futureState;currState;forwardEvent;inputBindingEnabled;constructor(n,t,i,r,o){this.routeReuseStrategy=n,this.futureState=t,this.currState=i,this.forwardEvent=r,this.inputBindingEnabled=o}activate(n){let t=this.futureState._root,i=this.currState?this.currState._root:null;this.deactivateChildRoutes(t,i,n),yu(this.futureState.root),this.activateChildRoutes(t,i,n)}deactivateChildRoutes(n,t,i){let r=oo(t);n.children.forEach(o=>{let a=o.value.outlet;this.deactivateRoutes(o,r[a],i),delete r[a]}),Object.values(r).forEach(o=>{this.deactivateRouteAndItsChildren(o,i)})}deactivateRoutes(n,t,i){let r=n.value,o=t?t.value:null;if(r===o)if(r.component){let a=i.getContext(r.outlet);a&&this.deactivateChildRoutes(n,t,a.children)}else this.deactivateChildRoutes(n,t,i);else o&&this.deactivateRouteAndItsChildren(t,i)}deactivateRouteAndItsChildren(n,t){n.value.component&&this.routeReuseStrategy.shouldDetach(n.value.snapshot)?this.detachAndStoreRouteSubtree(n,t):this.deactivateRouteAndOutlet(n,t)}detachAndStoreRouteSubtree(n,t){let i=t.getContext(n.value.outlet),r=i&&n.value.component?i.children:t,o=oo(n);for(let a of Object.values(o))this.deactivateRouteAndItsChildren(a,r);if(i&&i.outlet){let a=i.outlet.detach(),s=i.children.onOutletDeactivated();this.routeReuseStrategy.store(n.value.snapshot,{componentRef:a,route:n,contexts:s})}}deactivateRouteAndOutlet(n,t){let i=t.getContext(n.value.outlet),r=i&&n.value.component?i.children:t,o=oo(n);for(let a of Object.values(o))this.deactivateRouteAndItsChildren(a,r);i&&(i.outlet&&(i.outlet.deactivate(),i.children.onOutletDeactivated()),i.attachRef=null,i.route=null)}activateChildRoutes(n,t,i){let r=oo(t);n.children.forEach(o=>{this.activateRoutes(o,r[o.value.outlet],i),this.forwardEvent(new vc(o.value.snapshot))}),n.children.length&&this.forwardEvent(new fc(n.value.snapshot))}activateRoutes(n,t,i){let r=n.value,o=t?t.value:null;if(yu(r),r===o)if(r.component){let a=i.getOrCreateContext(r.outlet);this.activateChildRoutes(n,t,a.children)}else this.activateChildRoutes(n,t,i);else if(r.component){let a=i.getOrCreateContext(r.outlet);if(this.routeReuseStrategy.shouldAttach(r.snapshot)){let s=this.routeReuseStrategy.retrieve(r.snapshot);this.routeReuseStrategy.store(r.snapshot,null),a.children.onOutletReAttached(s.contexts),a.attachRef=s.componentRef,a.route=s.route.value,a.outlet&&a.outlet.attach(s.componentRef,s.route.value),yu(s.route.value),this.activateChildRoutes(n,null,a.children)}else a.attachRef=null,a.route=r,a.outlet&&a.outlet.activateWith(r,a.injector),this.activateChildRoutes(n,null,a.children)}else this.activateChildRoutes(n,null,i)}},xc=class{path;route;constructor(n){this.path=n,this.route=this.path[this.path.length-1]}},co=class{component;route;constructor(n,t){this.component=n,this.route=t}};function wk(e,n,t){let i=e._root,r=n?n._root:null;return pa(i,r,t,[i.value])}function Ck(e){let n=e.routeConfig?e.routeConfig.canActivateChild:null;return!n||n.length===0?null:{node:e,guards:n}}function vo(e,n){let t=Symbol(),i=n.get(e,t);return i===t?typeof e=="function"&&!Df(e)?e:n.get(e):i}function pa(e,n,t,i,r={canDeactivateChecks:[],canActivateChecks:[]}){let o=oo(n);return e.children.forEach(a=>{Sk(a,o[a.value.outlet],t,i.concat([a.value]),r),delete o[a.value.outlet]}),Object.entries(o).forEach(([a,s])=>ha(s,t.getContext(a),r)),r}function Sk(e,n,t,i,r={canDeactivateChecks:[],canActivateChecks:[]}){let o=e.value,a=n?n.value:null,s=t?t.getContext(e.value.outlet):null;if(a&&o.routeConfig===a.routeConfig){let c=Ek(a,o,o.routeConfig.runGuardsAndResolvers);c?r.canActivateChecks.push(new xc(i)):(o.data=a.data,o._resolvedData=a._resolvedData),o.component?pa(e,n,s?s.children:null,i,r):pa(e,n,t,i,r),c&&s&&s.outlet&&s.outlet.isActivated&&r.canDeactivateChecks.push(new co(s.outlet.component,a))}else a&&ha(n,s,r),r.canActivateChecks.push(new xc(i)),o.component?pa(e,null,s?s.children:null,i,r):pa(e,null,t,i,r);return r}function Ek(e,n,t){if(typeof t=="function")return dt(n._environmentInjector,()=>t(e,n));switch(t){case"pathParamsChange":return!rr(e.url,n.url);case"pathParamsOrQueryParamsChange":return!rr(e.url,n.url)||!$n(e.queryParams,n.queryParams);case"always":return!0;case"paramsOrQueryParamsChange":return!Mu(e,n)||!$n(e.queryParams,n.queryParams);default:return!Mu(e,n)}}function ha(e,n,t){let i=oo(e),r=e.value;Object.entries(i).forEach(([o,a])=>{r.component?n?ha(a,n.children.getContext(o),t):ha(a,null,t):ha(a,n,t)}),r.component?n&&n.outlet&&n.outlet.isActivated?t.canDeactivateChecks.push(new co(n.outlet.component,r)):t.canDeactivateChecks.push(new co(null,r)):t.canDeactivateChecks.push(new co(null,r))}function Sa(e){return typeof e=="function"}function Ik(e){return typeof e=="boolean"}function Dk(e){return e&&Sa(e.canLoad)}function kk(e){return e&&Sa(e.canActivate)}function Mk(e){return e&&Sa(e.canActivateChild)}function Ak(e){return e&&Sa(e.canDeactivate)}function Ok(e){return e&&Sa(e.canMatch)}function Fg(e){return e instanceof Cf||e?.name==="EmptyError"}var ec=Symbol("INITIAL_VALUE");function go(){return vt(e=>ca(e.map(n=>n.pipe(dn(1),Ot(ec)))).pipe(De(n=>{for(let t of n)if(t!==!0){if(t===ec)return ec;if(t===!1||Rk(t))return t}return!0}),We(n=>n!==ec),dn(1)))}function Rk(e){return Ii(e)||e instanceof fo}function zg(e){return e.aborted?H(void 0).pipe(dn(1)):new cn(n=>{let t=()=>{n.next(),n.complete()};return e.addEventListener("abort",t),()=>e.removeEventListener("abort",t)})}function Lg(e){return Fe(zg(e))}function Tk(e){return Pn(n=>{let{targetSnapshot:t,currentSnapshot:i,guards:{canActivateChecks:r,canDeactivateChecks:o}}=n;return o.length===0&&r.length===0?H(S(m({},n),{guardsResult:!0})):Pk(o,t,i).pipe(Pn(a=>a&&Ik(a)?Nk(t,r,e):H(a)),De(a=>S(m({},n),{guardsResult:a})))})}function Pk(e,n,t){return gt(e).pipe(Pn(i=>jk(i.component,i.route,t,n)),_i(i=>i!==!0,!0))}function Nk(e,n,t){return gt(n).pipe(la(i=>Ps(zk(i.route.parent,t),Fk(i.route,t),$k(e,i.path),Lk(e,i.route))),_i(i=>i!==!0,!0))}function Fk(e,n){return e!==null&&n&&n(new gc(e)),H(!0)}function zk(e,n){return e!==null&&n&&n(new hc(e)),H(!0)}function Lk(e,n){let t=n.routeConfig?n.routeConfig.canActivate:null;if(!t||t.length===0)return H(!0);let i=t.map(r=>Ns(()=>{let o=n._environmentInjector,a=vo(r,o),s=kk(a)?a.canActivate(n,e):dt(o,()=>a(n,e));return sr(s).pipe(_i())}));return H(i).pipe(go())}function $k(e,n){let t=n[n.length-1],r=n.slice(0,n.length-1).reverse().map(o=>Ck(o)).filter(o=>o!==null).map(o=>Ns(()=>{let a=o.guards.map(s=>{let c=o.node._environmentInjector,l=vo(s,c),d=Mk(l)?l.canActivateChild(t,e):dt(c,()=>l(t,e));return sr(d).pipe(_i())});return H(a).pipe(go())}));return H(r).pipe(go())}function jk(e,n,t,i){let r=n&&n.routeConfig?n.routeConfig.canDeactivate:null;if(!r||r.length===0)return H(!0);let o=r.map(a=>{let s=n._environmentInjector,c=vo(a,s),l=Ak(c)?c.canDeactivate(e,n,t,i):dt(s,()=>c(e,n,t,i));return sr(l).pipe(_i())});return H(o).pipe(go())}function Bk(e,n,t,i,r){let o=n.canLoad;if(o===void 0||o.length===0)return H(!0);let a=o.map(s=>{let c=vo(s,e),l=Dk(c)?c.canLoad(n,t):dt(e,()=>c(n,t)),d=sr(l);return r?d.pipe(Lg(r)):d});return H(a).pipe(go(),$g(i))}function $g(e){return yf(_t(n=>{if(typeof n!="boolean")throw yc(e,n)}),De(n=>n===!0))}function Vk(e,n,t,i,r,o){let a=n.canMatch;if(!a||a.length===0)return H(!0);let s=a.map(c=>{let l=vo(c,e),d=Ok(l)?l.canMatch(n,t,r):dt(e,()=>l(n,t,r));return sr(d).pipe(Lg(o))});return H(s).pipe(go(),$g(i))}var Ln=class e extends Error{segmentGroup;constructor(n){super(),this.segmentGroup=n||null,Object.setPrototypeOf(this,e.prototype)}},xa=class e extends Error{urlTree;constructor(n){super(),this.urlTree=n,Object.setPrototypeOf(this,e.prototype)}};function Uk(e){throw new He(4e3,!1)}function Hk(e){throw Pg(!1,Dt.GuardRejected)}var Ru=class{urlSerializer;urlTree;constructor(n,t){this.urlSerializer=n,this.urlTree=t}async lineralizeSegments(n,t){let i=[],r=t.root;for(;;){if(i=i.concat(r.segments),r.numberOfChildren===0)return i;if(r.numberOfChildren>1||!r.children[ie])throw Uk(`${n.redirectTo}`);r=r.children[ie]}}async applyRedirectCommands(n,t,i,r,o){let a=await Zk(t,r,o);if(a instanceof Qt)throw new xa(a);let s=this.applyRedirectCreateUrlTree(a,this.urlSerializer.parse(a),n,i);if(a[0]==="/")throw new xa(s);return s}applyRedirectCreateUrlTree(n,t,i,r){let o=this.createSegmentGroup(n,t.root,i,r);return new Qt(o,this.createQueryParams(t.queryParams,this.urlTree.queryParams),t.fragment)}createQueryParams(n,t){let i={};return Object.entries(n).forEach(([r,o])=>{if(typeof o=="string"&&o[0]===":"){let s=o.substring(1);i[r]=t[s]}else i[r]=o}),i}createSegmentGroup(n,t,i,r){let o=this.createSegments(n,t.segments,i,r),a={};return Object.entries(t.children).forEach(([s,c])=>{a[s]=this.createSegmentGroup(n,c,i,r)}),new Ae(o,a)}createSegments(n,t,i,r){return t.map(o=>o.path[0]===":"?this.findPosParam(n,o,r):this.findOrReturn(o,i))}findPosParam(n,t,i){let r=i[t.path.substring(1)];if(!r)throw new He(4001,!1);return r}findOrReturn(n,t){let i=0;for(let r of t){if(r.path===n.path)return t.splice(i),r;i++}return n}};function Zk(e,n,t){if(typeof e=="string")return Promise.resolve(e);let i=e;return rc(sr(dt(t,()=>i(n))))}function Gk(e,n){return e.providers&&!e._injector&&(e._injector=Us(e.providers,n,`Route: ${e.path}`)),e._injector??n}function xn(e){return e.outlet||ie}function Wk(e,n){let t=e.filter(i=>xn(i)===n);return t.push(...e.filter(i=>xn(i)!==n)),t}var Tu={matched:!1,consumedSegments:[],remainingSegments:[],parameters:{},positionalParamSegments:{}};function jg(e){return{routeConfig:e.routeConfig,url:e.url,params:e.params,queryParams:e.queryParams,fragment:e.fragment,data:e.data,outlet:e.outlet,title:e.title,paramMap:e.paramMap,queryParamMap:e.queryParamMap}}function qk(e,n,t,i,r,o,a){let s=Bg(e,n,t);if(!s.matched)return H(s);let c=jg(o(s));return i=Gk(n,i),Vk(i,n,t,r,c,a).pipe(De(l=>l===!0?s:m({},Tu)))}function Bg(e,n,t){if(n.path==="")return n.pathMatch==="full"&&(e.hasChildren()||t.length>0)?m({},Tu):{matched:!0,consumedSegments:[],remainingSegments:t,parameters:{},positionalParamSegments:{}};let r=(n.matcher||ug)(t,e,n);if(!r)return m({},Tu);let o={};Object.entries(r.posParams??{}).forEach(([s,c])=>{o[s]=c.path});let a=r.consumed.length>0?m(m({},o),r.consumed[r.consumed.length-1].parameters):o;return{matched:!0,consumedSegments:r.consumed,remainingSegments:t.slice(r.consumed.length),parameters:a,positionalParamSegments:r.posParams??{}}}function lg(e,n,t,i,r){return t.length>0&&Xk(e,t,i,r)?{segmentGroup:new Ae(n,Yk(i,new Ae(t,e.children))),slicedSegments:[]}:t.length===0&&Qk(e,t,i)?{segmentGroup:new Ae(e.segments,Kk(e,t,i,e.children)),slicedSegments:t}:{segmentGroup:new Ae(e.segments,e.children),slicedSegments:t}}function Kk(e,n,t,i){let r={};for(let o of t)if(Cc(e,n,o)&&!i[xn(o)]){let a=new Ae([],{});r[xn(o)]=a}return m(m({},i),r)}function Yk(e,n){let t={};t[ie]=n;for(let i of e)if(i.path===""&&xn(i)!==ie){let r=new Ae([],{});t[xn(i)]=r}return t}function Xk(e,n,t,i){return t.some(r=>!Cc(e,n,r)||!(xn(r)!==ie)?!1:!(i!==void 0&&xn(r)===i))}function Qk(e,n,t){return t.some(i=>Cc(e,n,i))}function Cc(e,n,t){return(e.hasChildren()||n.length>0)&&t.pathMatch==="full"?!1:t.path===""}function Jk(e,n,t){return n.length===0&&!e.hasChildren()}var Pu=class{};async function eM(e,n,t,i,r,o,a="emptyOnly",s){return new Nu(e,n,t,i,r,a,o,s).recognize()}var tM=31,Nu=class{injector;configLoader;rootComponentType;config;urlTree;paramsInheritanceStrategy;urlSerializer;abortSignal;applyRedirects;absoluteRedirectCount=0;allowRedirects=!0;queryParams;constructor(n,t,i,r,o,a,s,c){this.injector=n,this.configLoader=t,this.rootComponentType=i,this.config=r,this.urlTree=o,this.paramsInheritanceStrategy=a,this.urlSerializer=s,this.abortSignal=c,this.applyRedirects=new Ru(this.urlSerializer,this.urlTree),this.queryParams=Object.freeze(m({},this.urlTree.queryParams))}noMatchError(n){return new He(4002,`'${n.segmentGroup}'`)}async recognize(){let n=lg(this.urlTree.root,[],[],this.config).segmentGroup,{children:t,rootSnapshot:i}=await this.match(n),r=new Tt(i,t),o=new ba("",r),a=Cg(i,[],this.urlTree.queryParams,this.urlTree.fragment);return a.queryParams=this.urlTree.queryParams,o.url=this.urlSerializer.serialize(a),{state:o,tree:a}}async match(n){let t=new ho([],Object.freeze({}),this.queryParams,this.urlTree.fragment,Object.freeze({}),ie,this.rootComponentType,null,{},this.injector);try{return{children:await this.processSegmentGroup(this.injector,this.config,n,ie,t),rootSnapshot:t}}catch(i){if(i instanceof xa)return this.urlTree=i.urlTree,this.queryParams=Object.freeze(m({},this.urlTree.queryParams)),this.match(i.urlTree.root);throw i instanceof Ln?this.noMatchError(i):i}}async processSegmentGroup(n,t,i,r,o){if(i.segments.length===0&&i.hasChildren())return this.processChildren(n,t,i,o);let a=await this.processSegment(n,t,i,i.segments,r,!0,o);return a instanceof Tt?[a]:[]}async processChildren(n,t,i,r){let o=[];for(let c of Object.keys(i.children))c==="primary"?o.unshift(c):o.push(c);let a=[];for(let c of o){let l=i.children[c],d=Wk(t,c),p=await this.processSegment(n,d,l,l.segments,c,!0,r);p instanceof Tt&&a.push(p)}let s=Vg(a);return nM(s),s}async processSegment(n,t,i,r,o,a,s){for(let c of t)try{return await this.processSegmentAgainstRoute(c._injector??n,t,c,i,r,o,a,s)}catch(l){if(l instanceof Ln||Fg(l))continue;throw l}if(Jk(i,r))return new Pu;throw new Ln(i)}async processSegmentAgainstRoute(n,t,i,r,o,a,s,c){if(xn(i)!==a&&(a===ie||!Cc(r,o,i)||!i.children?.length&&!i.loadChildren||o.length===0&&!r.hasChildren()))throw new Ln(r);if(i.redirectTo===void 0)return this.matchSegmentAgainstRoute(n,r,i,o,a,c);if(this.allowRedirects&&s)return this.expandSegmentAgainstRouteUsingRedirect(n,r,t,i,o,a,c);throw new Ln(r)}async expandSegmentAgainstRouteUsingRedirect(n,t,i,r,o,a,s){let{matched:c,parameters:l,consumedSegments:d,positionalParamSegments:p,remainingSegments:f}=Bg(t,r,o);if(!c)throw new Ln(t);typeof r.redirectTo=="string"&&r.redirectTo[0]==="/"&&(this.absoluteRedirectCount++,this.absoluteRedirectCount>tM&&(this.allowRedirects=!1));let h=this.createSnapshot(n,r,o,l,s);if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let g=await this.applyRedirects.applyRedirectCommands(d,r.redirectTo,p,jg(h),n),v=await this.applyRedirects.lineralizeSegments(r,g);return this.processSegment(n,i,t,v.concat(f),a,!1,s)}createSnapshot(n,t,i,r,o){let a=new ho(i,r,this.queryParams,this.urlTree.fragment,oM(t),xn(t),t.component??t._loadedComponent??null,t,aM(t),n),s=Fu(a,o,this.paramsInheritanceStrategy);return a.params=s.params,a.data=s.data,a}async matchSegmentAgainstRoute(n,t,i,r,o,a){if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let s=X=>this.createSnapshot(n,i,X.consumedSegments,X.parameters,a),c=await rc(qk(t,i,r,n,this.urlSerializer,s,this.abortSignal));if(i.path==="**"&&(t.children={}),!c?.matched)throw new Ln(t);n=i._injector??n;let{routes:l}=await this.getChildConfig(n,i,r),d=i._loadedInjector??n,{parameters:p,consumedSegments:f,remainingSegments:h}=c,g=this.createSnapshot(n,i,f,p,a),{segmentGroup:v,slicedSegments:y}=lg(t,f,h,l,o),I=xn(i)===o;if(I&&y.length===0&&v.hasChildren()){let X=await this.processChildren(d,l,v,g);return new Tt(g,X)}if(I&&l.length===0&&y.length===0)return new Tt(g,[]);let F=await this.processSegment(d,l,v,y,I?ie:o,!0,g);if(!I&&!(F instanceof Tt))throw new Ln(t);return new Tt(g,F instanceof Tt?[F]:[])}async getChildConfig(n,t,i){if(t.children)return{routes:t.children,injector:n};if(t.loadChildren){if(t._loadedRoutes!==void 0){let o=t._loadedNgModuleFactory;return o&&!t._loadedInjector&&(t._loadedInjector=o.create(n).injector),{routes:t._loadedRoutes,injector:t._loadedInjector}}if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);if(await rc(Bk(n,t,i,this.urlSerializer,this.abortSignal))){let o=await this.configLoader.loadChildren(n,t);return t._loadedRoutes=o.routes,t._loadedInjector=o.injector,t._loadedNgModuleFactory=o.factory,o}throw Hk(t)}return{routes:[],injector:n}}};function nM(e){e.sort((n,t)=>n.value.outlet===ie?-1:t.value.outlet===ie?1:n.value.outlet.localeCompare(t.value.outlet))}function iM(e){let n=e.value.routeConfig;return n&&n.path===""}function Vg(e){let n=[],t=new Set;for(let r of e){if(!iM(r)){n.push(r);continue}let o=n.find(a=>r.value.routeConfig===a.value.routeConfig);o!==void 0?(o.children.push(...r.children),t.add(o)):n.push(r)}for(let r of t){let o=Vg(r.children);n.push(new Tt(r.value,o))}let i=n.filter(r=>!t.has(r));return rM(i),i}function rM(e){let n=Object.create(null);e.forEach(t=>{let i=n[t.value.outlet];if(i){let r=i.url.map(a=>a.toString()).join("/"),o=t.value.url.map(a=>a.toString()).join("/");throw new He(4006,!1)}n[t.value.outlet]=t.value})}function oM(e){return e.data||{}}function aM(e){return e.resolve||{}}function sM(e,n,t,i,r,o,a){return Pn(async s=>{let{state:c,tree:l}=await eM(e,n,t,i,s.extractedUrl,r,o,a);return S(m({},s),{targetSnapshot:c,urlAfterRedirects:l})})}function cM(e){return Pn(n=>{let{targetSnapshot:t,guards:{canActivateChecks:i}}=n;if(!i.length)return H(n);let r=new Set(i.map(s=>s.route)),o=new Set;for(let s of r)if(!o.has(s))for(let c of Ug(s))o.add(c);let a=0;return gt(o).pipe(la(s=>r.has(s)?lM(s,t,e):(s.data=Fu(s,s.parent,e).resolve,H(void 0))),_t(()=>a++),ru(1),Pn(s=>a===o.size?H(n):ln))})}function Ug(e){let n=e.children.map(t=>Ug(t)).flat();return[e,...n]}function lM(e,n,t){let i=e.routeConfig,r=e._resolve;return i?.title!==void 0&&!Og(i)&&(r[wa]=i.title),Ns(()=>(e.data=Fu(e,e.parent,t).resolve,dM(r,e,n).pipe(De(o=>(e._resolvedData=o,e.data=m(m({},e.data),o),null)))))}function dM(e,n,t){let i=wu(e);if(i.length===0)return H({});let r={};return gt(i).pipe(Pn(o=>uM(e[o],n,t).pipe(_i(),_t(a=>{if(a instanceof fo)throw yc(new ti,a);r[o]=a}))),ru(1),De(()=>r),Gr(o=>Fg(o)?ln:Rs(o)))}function uM(e,n,t){let i=n._environmentInjector,r=vo(e,i),o=r.resolve?r.resolve(n,t):dt(i,()=>r(n,t));return sr(o)}function dg(e){return vt(n=>{let t=e(n);return t?gt(t).pipe(De(()=>n)):H(n)})}var Vu=(()=>{class e{buildTitle(t){let i,r=t.root;for(;r!==void 0;)i=this.getResolvedTitleForRoute(r)??i,r=r.children.find(o=>o.outlet===ie);return i}getResolvedTitleForRoute(t){return t.data[wa]}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:()=>u(Hg),providedIn:"root"})}return e})(),Hg=(()=>{class e extends Vu{title;constructor(t){super(),this.title=t}updateTitle(t){let i=this.buildTitle(t);i!==void 0&&this.title.setTitle(i)}static \u0275fac=function(i){return new(i||e)(qt(ig))};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),Mi=new E("",{factory:()=>({})}),lr=new E(""),Sc=(()=>{class e{componentLoaders=new WeakMap;childrenLoaders=new WeakMap;onLoadStartListener;onLoadEndListener;compiler=u(Gf);async loadComponent(t,i){if(this.componentLoaders.get(i))return this.componentLoaders.get(i);if(i._loadedComponent)return Promise.resolve(i._loadedComponent);this.onLoadStartListener&&this.onLoadStartListener(i);let r=(async()=>{try{let o=await mg(dt(t,()=>i.loadComponent())),a=await Wg(Gg(o));return this.onLoadEndListener&&this.onLoadEndListener(i),i._loadedComponent=a,a}finally{this.componentLoaders.delete(i)}})();return this.componentLoaders.set(i,r),r}loadChildren(t,i){if(this.childrenLoaders.get(i))return this.childrenLoaders.get(i);if(i._loadedRoutes)return Promise.resolve({routes:i._loadedRoutes,injector:i._loadedInjector});this.onLoadStartListener&&this.onLoadStartListener(i);let r=(async()=>{try{let o=await Zg(i,this.compiler,t,this.onLoadEndListener);return i._loadedRoutes=o.routes,i._loadedInjector=o.injector,i._loadedNgModuleFactory=o.factory,o}finally{this.childrenLoaders.delete(i)}})();return this.childrenLoaders.set(i,r),r}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();async function Zg(e,n,t,i){let r=await mg(dt(t,()=>e.loadChildren())),o=await Wg(Gg(r)),a;o instanceof Nf||Array.isArray(o)?a=o:a=await n.compileModuleAsync(o),i&&i(e);let s,c,l=!1,d;return Array.isArray(a)?(c=a,l=!0):(s=a.create(t).injector,d=a,c=s.get(lr,[],{optional:!0,self:!0}).flat()),{routes:c.map(Bu),injector:s,factory:d}}function pM(e){return e&&typeof e=="object"&&"default"in e}function Gg(e){return pM(e)?e.default:e}async function Wg(e){return e}var Ec=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:()=>u(mM),providedIn:"root"})}return e})(),mM=(()=>{class e{shouldProcessUrl(t){return!0}extract(t){return t}merge(t,i){return t}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),Uu=new E(""),Hu=new E("");function qg(e,n,t){let i=e.get(Hu),r=e.get(ge);if(!r.startViewTransition||i.skipNextTransition)return i.skipNextTransition=!1,new Promise(l=>setTimeout(l));let o,a=new Promise(l=>{o=l}),s=r.startViewTransition(()=>(o(),hM(e)));s.updateCallbackDone.catch(l=>{}),s.ready.catch(l=>{}),s.finished.catch(l=>{});let{onViewTransitionCreated:c}=i;return c&&dt(e,()=>c({transition:s,from:n,to:t})),a}function hM(e){return new Promise(n=>{Et({read:()=>setTimeout(n)},{injector:e})})}var fM=()=>{},Ic=new E(""),Dc=(()=>{class e{currentNavigation=z(null,{equal:()=>!1});currentTransition=null;lastSuccessfulNavigation=z(null);events=new U;transitionAbortWithErrorSubject=new U;configLoader=u(Sc);environmentInjector=u(yt);destroyRef=u(un);urlSerializer=u(ki);rootContexts=u(cr);location=u(Ci);inputBindingEnabled=u(Ca,{optional:!0})!==null;titleStrategy=u(Vu);options=u(Mi,{optional:!0})||{};paramsInheritanceStrategy=this.options.paramsInheritanceStrategy||"emptyOnly";urlHandlingStrategy=u(Ec);createViewTransition=u(Uu,{optional:!0});navigationErrorHandler=u(Ic,{optional:!0});navigationId=0;get hasRequestedNavigation(){return this.navigationId!==0}transitions;afterPreactivation=()=>H(void 0);rootComponentType=null;destroyed=!1;constructor(){let t=r=>this.events.next(new pc(r)),i=r=>this.events.next(new mc(r));this.configLoader.onLoadEndListener=i,this.configLoader.onLoadStartListener=t,this.destroyRef.onDestroy(()=>{this.destroyed=!0})}complete(){this.transitions?.complete()}handleNavigationRequest(t){let i=++this.navigationId;Ee(()=>{this.transitions?.next(S(m({},t),{extractedUrl:this.urlHandlingStrategy.extract(t.rawUrl),targetSnapshot:null,targetRouterState:null,guards:{canActivateChecks:[],canDeactivateChecks:[]},guardsResult:null,id:i,routesRecognizeHandler:{},beforeActivateHandler:{}}))})}setupNavigations(t){return this.transitions=new jt(null),this.transitions.pipe(We(i=>i!==null),vt(i=>{let r=!1,o=new AbortController,a=()=>!r&&this.currentTransition?.id===i.id;return H(i).pipe(vt(s=>{if(this.navigationId>i.id)return this.cancelNavigationTransition(i,"",Dt.SupersededByNewNavigation),ln;this.currentTransition=i;let c=this.lastSuccessfulNavigation();this.currentNavigation.set({id:s.id,initialUrl:s.rawUrl,extractedUrl:s.extractedUrl,targetBrowserUrl:typeof s.extras.browserUrl=="string"?this.urlSerializer.parse(s.extras.browserUrl):s.extras.browserUrl,trigger:s.source,extras:s.extras,previousNavigation:c?S(m({},c),{previousNavigation:null}):null,abort:()=>o.abort(),routesRecognizeHandler:s.routesRecognizeHandler,beforeActivateHandler:s.beforeActivateHandler});let l=!t.navigated||this.isUpdatingInternalState()||this.isUpdatedBrowserUrl(),d=s.extras.onSameUrlNavigation??t.onSameUrlNavigation;if(!l&&d!=="reload")return this.events.next(new jn(s.id,this.urlSerializer.serialize(s.rawUrl),"",lo.IgnoredSameUrlNavigation)),s.resolve(!1),ln;if(this.urlHandlingStrategy.shouldProcessUrl(s.rawUrl))return H(s).pipe(vt(p=>(this.events.next(new Di(p.id,this.urlSerializer.serialize(p.extractedUrl),p.source,p.restoredState)),p.id!==this.navigationId?ln:Promise.resolve(p))),sM(this.environmentInjector,this.configLoader,this.rootComponentType,t.config,this.urlSerializer,this.paramsInheritanceStrategy,o.signal),_t(p=>{i.targetSnapshot=p.targetSnapshot,i.urlAfterRedirects=p.urlAfterRedirects,this.currentNavigation.update(f=>(f.finalUrl=p.urlAfterRedirects,f)),this.events.next(new va)}),vt(p=>gt(i.routesRecognizeHandler.deferredHandle??H(void 0)).pipe(De(()=>p))),_t(()=>{let p=new ga(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);this.events.next(p)}));if(l&&this.urlHandlingStrategy.shouldProcessUrl(s.currentRawUrl)){let{id:p,extractedUrl:f,source:h,restoredState:g,extras:v}=s,y=new Di(p,this.urlSerializer.serialize(f),h,g);this.events.next(y);let I=Mg(this.rootComponentType,this.environmentInjector).snapshot;return this.currentTransition=i=S(m({},s),{targetSnapshot:I,urlAfterRedirects:f,extras:S(m({},v),{skipLocationChange:!1,replaceUrl:!1})}),this.currentNavigation.update(F=>(F.finalUrl=f,F)),H(i)}else return this.events.next(new jn(s.id,this.urlSerializer.serialize(s.extractedUrl),"",lo.IgnoredByUrlHandlingStrategy)),s.resolve(!1),ln}),De(s=>{let c=new cc(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);return this.events.next(c),this.currentTransition=i=S(m({},s),{guards:wk(s.targetSnapshot,s.currentSnapshot,this.rootContexts)}),i}),Tk(s=>this.events.next(s)),vt(s=>{if(i.guardsResult=s.guardsResult,s.guardsResult&&typeof s.guardsResult!="boolean")throw yc(this.urlSerializer,s.guardsResult);let c=new lc(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot,!!s.guardsResult);if(this.events.next(c),!a())return ln;if(!s.guardsResult)return this.cancelNavigationTransition(s,"",Dt.GuardRejected),ln;if(s.guards.canActivateChecks.length===0)return H(s);let l=new dc(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);if(this.events.next(l),!a())return ln;let d=!1;return H(s).pipe(cM(this.paramsInheritanceStrategy),_t({next:()=>{d=!0;let p=new uc(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);this.events.next(p)},complete:()=>{d||this.cancelNavigationTransition(s,"",Dt.NoDataFromResolver)}}))}),dg(s=>{let c=d=>{let p=[];if(d.routeConfig?._loadedComponent)d.component=d.routeConfig?._loadedComponent;else if(d.routeConfig?.loadComponent){let f=d._environmentInjector;p.push(this.configLoader.loadComponent(f,d.routeConfig).then(h=>{d.component=h}))}for(let f of d.children)p.push(...c(f));return p},l=c(s.targetSnapshot.root);return l.length===0?H(s):gt(Promise.all(l).then(()=>s))}),dg(()=>this.afterPreactivation()),vt(()=>{let{currentSnapshot:s,targetSnapshot:c}=i,l=this.createViewTransition?.(this.environmentInjector,s.root,c.root);return l?gt(l).pipe(De(()=>i)):H(i)}),dn(1),vt(s=>{let c=_k(t.routeReuseStrategy,s.targetSnapshot,s.currentRouterState);this.currentTransition=i=s=S(m({},s),{targetRouterState:c}),this.currentNavigation.update(d=>(d.targetRouterState=c,d)),this.events.next(new po);let l=i.beforeActivateHandler.deferredHandle;return l?gt(l.then(()=>s)):H(s)}),_t(s=>{new Ou(t.routeReuseStrategy,i.targetRouterState,i.currentRouterState,c=>this.events.next(c),this.inputBindingEnabled).activate(this.rootContexts),a()&&(r=!0,this.currentNavigation.update(c=>(c.abort=fM,c)),this.lastSuccessfulNavigation.set(Ee(this.currentNavigation)),this.events.next(new Vt(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects))),this.titleStrategy?.updateTitle(s.targetRouterState.snapshot),s.resolve(!0))}),Fe(zg(o.signal).pipe(We(()=>!r&&!i.targetRouterState),_t(()=>{this.cancelNavigationTransition(i,o.signal.reason+"",Dt.Aborted)}))),_t({complete:()=>{r=!0}}),Fe(this.transitionAbortWithErrorSubject.pipe(_t(s=>{throw s}))),zs(()=>{o.abort(),r||this.cancelNavigationTransition(i,"",Dt.SupersededByNewNavigation),this.currentTransition?.id===i.id&&(this.currentNavigation.set(null),this.currentTransition=null)}),Gr(s=>{if(r=!0,this.destroyed)return i.resolve(!1),ln;if(Ng(s))this.events.next(new hn(i.id,this.urlSerializer.serialize(i.extractedUrl),s.message,s.cancellationCode)),xk(s)?this.events.next(new mo(s.url,s.navigationBehaviorOptions)):i.resolve(!1);else{let c=new ar(i.id,this.urlSerializer.serialize(i.extractedUrl),s,i.targetSnapshot??void 0);try{let l=dt(this.environmentInjector,()=>this.navigationErrorHandler?.(c));if(l instanceof fo){let{message:d,cancellationCode:p}=yc(this.urlSerializer,l);this.events.next(new hn(i.id,this.urlSerializer.serialize(i.extractedUrl),d,p)),this.events.next(new mo(l.redirectTo,l.navigationBehaviorOptions))}else throw this.events.next(c),s}catch(l){this.options.resolveNavigationPromiseOnError?i.resolve(!1):i.reject(l)}}return ln}))}))}cancelNavigationTransition(t,i,r){let o=new hn(t.id,this.urlSerializer.serialize(t.extractedUrl),i,r);this.events.next(o),t.resolve(!1)}isUpdatingInternalState(){return this.currentTransition?.extractedUrl.toString()!==this.currentTransition?.currentUrlTree.toString()}isUpdatedBrowserUrl(){let t=this.urlHandlingStrategy.extract(this.urlSerializer.parse(this.location.path(!0))),i=Ee(this.currentNavigation),r=i?.targetBrowserUrl??i?.extractedUrl;return t.toString()!==r?.toString()&&!i?.extras.skipLocationChange}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();function gM(e){return e!==so}var Kg=new E("");var Yg=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:()=>u(vM),providedIn:"root"})}return e})(),wc=class{shouldDetach(n){return!1}store(n,t){}shouldAttach(n){return!1}retrieve(n){return null}shouldReuseRoute(n,t){return n.routeConfig===t.routeConfig}shouldDestroyInjector(n){return!0}},vM=(()=>{class e extends wc{static \u0275fac=(()=>{let t;return function(r){return(t||(t=st(e)))(r||e)}})();static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),kc=(()=>{class e{urlSerializer=u(ki);options=u(Mi,{optional:!0})||{};canceledNavigationResolution=this.options.canceledNavigationResolution||"replace";location=u(Ci);urlHandlingStrategy=u(Ec);urlUpdateStrategy=this.options.urlUpdateStrategy||"deferred";currentUrlTree=new Qt;getCurrentUrlTree(){return this.currentUrlTree}rawUrlTree=this.currentUrlTree;getRawUrlTree(){return this.rawUrlTree}createBrowserPath({finalUrl:t,initialUrl:i,targetBrowserUrl:r}){let o=t!==void 0?this.urlHandlingStrategy.merge(t,i):i,a=r??o;return a instanceof Qt?this.urlSerializer.serialize(a):a}routerUrlState(t){return t?.targetBrowserUrl===void 0||t?.finalUrl===void 0?{}:{\u0275routerUrl:this.urlSerializer.serialize(t.finalUrl)}}commitTransition({targetRouterState:t,finalUrl:i,initialUrl:r}){i&&t?(this.currentUrlTree=i,this.rawUrlTree=this.urlHandlingStrategy.merge(i,r),this.routerState=t):this.rawUrlTree=r}routerState=Mg(null,u(yt));getRouterState(){return this.routerState}_stateMemento=this.createStateMemento();get stateMemento(){return this._stateMemento}updateStateMemento(){this._stateMemento=this.createStateMemento()}createStateMemento(){return{rawUrlTree:this.rawUrlTree,currentUrlTree:this.currentUrlTree,routerState:this.routerState}}restoredState(){return this.location.getState()}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:()=>u(_M),providedIn:"root"})}return e})(),_M=(()=>{class e extends kc{currentPageId=0;lastSuccessfulId=-1;get browserPageId(){return this.canceledNavigationResolution!=="computed"?this.currentPageId:this.restoredState()?.\u0275routerPageId??this.currentPageId}registerNonRouterCurrentEntryChangeListener(t){return this.location.subscribe(i=>{i.type==="popstate"&&setTimeout(()=>{t(i.url,i.state,"popstate",{replaceUrl:!0})})})}handleRouterEvent(t,i){t instanceof Di?this.updateStateMemento():t instanceof jn?this.commitTransition(i):t instanceof ga?this.urlUpdateStrategy==="eager"&&(i.extras.skipLocationChange||this.setBrowserUrl(this.createBrowserPath(i),i)):t instanceof po?(this.commitTransition(i),this.urlUpdateStrategy==="deferred"&&!i.extras.skipLocationChange&&this.setBrowserUrl(this.createBrowserPath(i),i)):t instanceof hn&&!kg(t)?this.restoreHistory(i):t instanceof ar?this.restoreHistory(i,!0):t instanceof Vt&&(this.lastSuccessfulId=t.id,this.currentPageId=this.browserPageId)}setBrowserUrl(t,i){let{extras:r,id:o}=i,{replaceUrl:a,state:s}=r;if(this.location.isCurrentPathEqualTo(t)||a){let c=this.browserPageId,l=m(m({},s),this.generateNgRouterState(o,c,i));this.location.replaceState(t,"",l)}else{let c=m(m({},s),this.generateNgRouterState(o,this.browserPageId+1,i));this.location.go(t,"",c)}}restoreHistory(t,i=!1){if(this.canceledNavigationResolution==="computed"){let r=this.browserPageId,o=this.currentPageId-r;o!==0?this.location.historyGo(o):this.getCurrentUrlTree()===t.finalUrl&&o===0&&(this.resetInternalState(t),this.resetUrlToCurrentUrlTree())}else this.canceledNavigationResolution==="replace"&&(i&&this.resetInternalState(t),this.resetUrlToCurrentUrlTree())}resetInternalState({finalUrl:t}){this.routerState=this.stateMemento.routerState,this.currentUrlTree=this.stateMemento.currentUrlTree,this.rawUrlTree=this.urlHandlingStrategy.merge(this.currentUrlTree,t??this.rawUrlTree)}resetUrlToCurrentUrlTree(){this.location.replaceState(this.urlSerializer.serialize(this.getRawUrlTree()),"",this.generateNgRouterState(this.lastSuccessfulId,this.currentPageId))}generateNgRouterState(t,i,r){return this.canceledNavigationResolution==="computed"?m({navigationId:t,\u0275routerPageId:i},this.routerUrlState(r)):m({navigationId:t},this.routerUrlState(r))}static \u0275fac=(()=>{let t;return function(r){return(t||(t=st(e)))(r||e)}})();static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();function Mc(e,n){e.events.pipe(We(t=>t instanceof Vt||t instanceof hn||t instanceof ar||t instanceof jn),De(t=>t instanceof Vt||t instanceof jn?0:(t instanceof hn?t.code===Dt.Redirect||t.code===Dt.SupersededByNewNavigation:!1)?2:1),We(t=>t!==2),dn(1)).subscribe(()=>{n()})}var Ut=(()=>{class e{get currentUrlTree(){return this.stateManager.getCurrentUrlTree()}get rawUrlTree(){return this.stateManager.getRawUrlTree()}disposed=!1;nonRouterCurrentEntryChangeSubscription;console=u(zf);stateManager=u(kc);options=u(Mi,{optional:!0})||{};pendingTasks=u(Mf);urlUpdateStrategy=this.options.urlUpdateStrategy||"deferred";navigationTransitions=u(Dc);urlSerializer=u(ki);location=u(Ci);urlHandlingStrategy=u(Ec);injector=u(yt);_events=new U;get events(){return this._events}get routerState(){return this.stateManager.getRouterState()}navigated=!1;routeReuseStrategy=u(Yg);injectorCleanup=u(Kg,{optional:!0});onSameUrlNavigation=this.options.onSameUrlNavigation||"ignore";config=u(lr,{optional:!0})?.flat()??[];componentInputBindingEnabled=!!u(Ca,{optional:!0});currentNavigation=this.navigationTransitions.currentNavigation.asReadonly();constructor(){this.resetConfig(this.config),this.navigationTransitions.setupNavigations(this).subscribe({error:t=>{}}),this.subscribeToNavigationEvents()}eventsSubscription=new at;subscribeToNavigationEvents(){let t=this.navigationTransitions.events.subscribe(i=>{try{let r=this.navigationTransitions.currentTransition,o=Ee(this.navigationTransitions.currentNavigation);if(r!==null&&o!==null){if(this.stateManager.handleRouterEvent(i,o),i instanceof hn&&i.code!==Dt.Redirect&&i.code!==Dt.SupersededByNewNavigation)this.navigated=!0;else if(i instanceof Vt)this.navigated=!0,this.injectorCleanup?.(this.routeReuseStrategy,this.routerState,this.config);else if(i instanceof mo){let a=i.navigationBehaviorOptions,s=this.urlHandlingStrategy.merge(i.url,r.currentRawUrl),c=m({scroll:r.extras.scroll,browserUrl:r.extras.browserUrl,info:r.extras.info,skipLocationChange:r.extras.skipLocationChange,replaceUrl:r.extras.replaceUrl||this.urlUpdateStrategy==="eager"||gM(r.source)},a);this.scheduleNavigation(s,so,null,c,{resolve:r.resolve,reject:r.reject,promise:r.promise})}}gk(i)&&this._events.next(i)}catch(r){this.navigationTransitions.transitionAbortWithErrorSubject.next(r)}});this.eventsSubscription.add(t)}resetRootComponentType(t){this.routerState.root.component=t,this.navigationTransitions.rootComponentType=t}initialNavigation(){this.setUpLocationChangeListener(),this.navigationTransitions.hasRequestedNavigation||this.navigateToSyncWithBrowser(this.location.path(!0),so,this.stateManager.restoredState(),{replaceUrl:!0})}setUpLocationChangeListener(){this.nonRouterCurrentEntryChangeSubscription??=this.stateManager.registerNonRouterCurrentEntryChangeListener((t,i,r,o)=>{this.navigateToSyncWithBrowser(t,r,i,o)})}navigateToSyncWithBrowser(t,i,r,o){let a=r?.navigationId?r:null,s=r?.\u0275routerUrl??t;if(r?.\u0275routerUrl&&(o=S(m({},o),{browserUrl:t})),r){let l=m({},r);delete l.navigationId,delete l.\u0275routerPageId,delete l.\u0275routerUrl,Object.keys(l).length!==0&&(o.state=l)}let c=this.parseUrl(s);this.scheduleNavigation(c,i,a,o).catch(l=>{this.disposed||this.injector.get(Ls)(l)})}get url(){return this.serializeUrl(this.currentUrlTree)}getCurrentNavigation(){return Ee(this.navigationTransitions.currentNavigation)}get lastSuccessfulNavigation(){return this.navigationTransitions.lastSuccessfulNavigation}resetConfig(t){this.config=t.map(Bu),this.navigated=!1}ngOnDestroy(){this.dispose()}dispose(){this._events.unsubscribe(),this.navigationTransitions.complete(),this.nonRouterCurrentEntryChangeSubscription?.unsubscribe(),this.nonRouterCurrentEntryChangeSubscription=void 0,this.disposed=!0,this.eventsSubscription.unsubscribe()}createUrlTree(t,i={}){let{relativeTo:r,queryParams:o,fragment:a,queryParamsHandling:s,preserveFragment:c}=i,l=c?this.currentUrlTree.fragment:a,d=null;switch(s??this.options.defaultQueryParamsHandling){case"merge":d=m(m({},this.currentUrlTree.queryParams),o);break;case"preserve":d=this.currentUrlTree.queryParams;break;default:d=o||null}d!==null&&(d=this.removeEmptyProps(d));let p;try{let f=r?r.snapshot:this.routerState.snapshot.root;p=Sg(f)}catch{(typeof t[0]!="string"||t[0][0]!=="/")&&(t=[]),p=this.currentUrlTree.root}return Eg(p,t,d,l??null,this.urlSerializer)}navigateByUrl(t,i={skipLocationChange:!1}){let r=Ii(t)?t:this.parseUrl(t),o=this.urlHandlingStrategy.merge(r,this.rawUrlTree);return this.scheduleNavigation(o,so,null,i)}navigate(t,i={skipLocationChange:!1}){return bM(t),this.navigateByUrl(this.createUrlTree(t,i),i)}serializeUrl(t){return this.urlSerializer.serialize(t)}parseUrl(t){try{return this.urlSerializer.parse(t)}catch{return this.console.warn(If(4018,!1)),this.urlSerializer.parse("/")}}isActive(t,i){let r;if(i===!0?r=m({},fg):i===!1?r=m({},Cu):r=m(m({},Cu),i),Ii(t))return rg(this.currentUrlTree,t,r);let o=this.parseUrl(t);return rg(this.currentUrlTree,o,r)}removeEmptyProps(t){return Object.entries(t).reduce((i,[r,o])=>(o!=null&&(i[r]=o),i),{})}scheduleNavigation(t,i,r,o,a){if(this.disposed)return Promise.resolve(!1);let s,c,l;a?(s=a.resolve,c=a.reject,l=a.promise):l=new Promise((p,f)=>{s=p,c=f});let d=this.pendingTasks.add();return Mc(this,()=>{queueMicrotask(()=>this.pendingTasks.remove(d))}),this.navigationTransitions.handleNavigationRequest({source:i,restoredState:r,currentUrlTree:this.currentUrlTree,currentRawUrl:this.currentUrlTree,rawUrl:t,extras:o,resolve:s,reject:c,promise:l,currentSnapshot:this.routerState.snapshot,currentRouterState:this.routerState}),l.catch(Promise.reject.bind(Promise))}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();function bM(e){for(let n=0;n<e.length;n++)if(e[n]==null)throw new He(4008,!1)}var xM=(()=>{class e{router=u(Ut);stateManager=u(kc);fragment=z("");queryParams=z({});path=z("");serializer=u(ki);constructor(){this.updateState(),this.router.events?.subscribe(t=>{t instanceof Vt&&this.updateState()})}updateState(){let{fragment:t,root:i,queryParams:r}=this.stateManager.getCurrentUrlTree();this.fragment.set(t),this.queryParams.set(r),this.path.set(this.serializer.serialize(new Qt(i)))}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),Xg=(()=>{class e{router;route;tabIndexAttribute;renderer;el;locationStrategy;hrefAttributeValue=u(new to("href"),{optional:!0});reactiveHref=eo(()=>{if(!this.isAnchorElement)return this.hrefAttributeValue;this.reactiveRouterState.path(),this._preserveFragment()&&this.reactiveRouterState.fragment();let t=i=>i==="preserve"||i==="merge";return(t(this._queryParamsHandling())||t(this.options?.defaultQueryParamsHandling))&&this.reactiveRouterState.queryParams(),this.computeHref(this.createUrlTree())});get href(){return Ee(this.reactiveHref)}set href(t){this.reactiveHref.set(t)}set target(t){this._target.set(t)}get target(){return Ee(this._target)}_target=z(void 0);set queryParams(t){this._queryParams.set(t)}get queryParams(){return Ee(this._queryParams)}_queryParams=z(void 0,{equal:()=>!1});set fragment(t){this._fragment.set(t)}get fragment(){return Ee(this._fragment)}_fragment=z(void 0);set queryParamsHandling(t){this._queryParamsHandling.set(t)}get queryParamsHandling(){return Ee(this._queryParamsHandling)}_queryParamsHandling=z(void 0);set state(t){this._state.set(t)}get state(){return Ee(this._state)}_state=z(void 0,{equal:()=>!1});set info(t){this._info.set(t)}get info(){return Ee(this._info)}_info=z(void 0,{equal:()=>!1});set relativeTo(t){this._relativeTo.set(t)}get relativeTo(){return Ee(this._relativeTo)}_relativeTo=z(void 0);set preserveFragment(t){this._preserveFragment.set(t)}get preserveFragment(){return Ee(this._preserveFragment)}_preserveFragment=z(!1);set skipLocationChange(t){this._skipLocationChange.set(t)}get skipLocationChange(){return Ee(this._skipLocationChange)}_skipLocationChange=z(!1);set replaceUrl(t){this._replaceUrl.set(t)}get replaceUrl(){return Ee(this._replaceUrl)}_replaceUrl=z(!1);isAnchorElement;onChanges=new U;applicationErrorHandler=u(Ls);options=u(Mi,{optional:!0});reactiveRouterState=u(xM);constructor(t,i,r,o,a,s){this.router=t,this.route=i,this.tabIndexAttribute=r,this.renderer=o,this.el=a,this.locationStrategy=s;let c=a.nativeElement.tagName?.toLowerCase();this.isAnchorElement=c==="a"||c==="area"||!!(typeof customElements=="object"&&customElements.get(c)?.observedAttributes?.includes?.("href"))}setTabIndexIfNotOnNativeEl(t){this.tabIndexAttribute!=null||this.isAnchorElement||this.applyAttributeValue("tabindex",t)}ngOnChanges(t){this.onChanges.next(this)}routerLinkInput=z(null);set routerLink(t){t==null?(this.routerLinkInput.set(null),this.setTabIndexIfNotOnNativeEl(null)):(Ii(t)?this.routerLinkInput.set(t):this.routerLinkInput.set(Array.isArray(t)?t:[t]),this.setTabIndexIfNotOnNativeEl("0"))}onClick(t,i,r,o,a){let s=this.urlTree;if(s===null||this.isAnchorElement&&(t!==0||i||r||o||a||typeof this.target=="string"&&this.target!="_self"))return!0;let c={skipLocationChange:this.skipLocationChange,replaceUrl:this.replaceUrl,state:this.state,info:this.info};return this.router.navigateByUrl(s,c)?.catch(l=>{this.applicationErrorHandler(l)}),!this.isAnchorElement}ngOnDestroy(){}applyAttributeValue(t,i){let r=this.renderer,o=this.el.nativeElement;i!==null?r.setAttribute(o,t,i):r.removeAttribute(o,t)}createUrlTree(){let t=this.routerLinkInput();return t===null||!this.router.createUrlTree?null:Ii(t)?t:this.router.createUrlTree(t,{relativeTo:this._relativeTo()!==void 0?this._relativeTo():this.route,queryParams:this._queryParams(),fragment:this._fragment(),queryParamsHandling:this._queryParamsHandling(),preserveFragment:this._preserveFragment()})}get urlTree(){return Ee(()=>this.createUrlTree())}computeHref(t){return t!==null&&this.locationStrategy?this.locationStrategy?.prepareExternalUrl(this.router.serializeUrl(t))??"":null}static \u0275fac=function(i){return new(i||e)(Ze(Ut),Ze(Bn),Af("tabindex"),Ze(Qe),Ze(Z),Ze(ei))};static \u0275dir=C({type:e,selectors:[["","routerLink",""]],hostVars:2,hostBindings:function(i,r){i&1&&Ce("click",function(a){return r.onClick(a.button,a.ctrlKey,a.shiftKey,a.altKey,a.metaKey)}),i&2&&Y("href",r.reactiveHref(),Kr)("target",r._target())},inputs:{target:"target",queryParams:"queryParams",fragment:"fragment",queryParamsHandling:"queryParamsHandling",state:"state",info:"info",relativeTo:"relativeTo",preserveFragment:[2,"preserveFragment","preserveFragment",N],skipLocationChange:[2,"skipLocationChange","skipLocationChange",N],replaceUrl:[2,"replaceUrl","replaceUrl",N],routerLink:"routerLink"},features:[Kt]})}return e})();var Ea=class{};var Qg=(()=>{class e{router;injector;preloadingStrategy;loader;subscription;constructor(t,i,r,o){this.router=t,this.injector=i,this.preloadingStrategy=r,this.loader=o}setUpPreloading(){this.subscription=this.router.events.pipe(We(t=>t instanceof Vt),la(()=>this.preload())).subscribe(()=>{})}preload(){return this.processRoutes(this.injector,this.router.config)}ngOnDestroy(){this.subscription?.unsubscribe()}processRoutes(t,i){let r=[];for(let o of i){o.providers&&!o._injector&&(o._injector=Us(o.providers,t,""));let a=o._injector??t;o._loadedNgModuleFactory&&!o._loadedInjector&&(o._loadedInjector=o._loadedNgModuleFactory.create(a).injector);let s=o._loadedInjector??a;(o.loadChildren&&!o._loadedRoutes&&o.canLoad===void 0||o.loadComponent&&!o._loadedComponent)&&r.push(this.preloadConfig(a,o)),(o.children||o._loadedRoutes)&&r.push(this.processRoutes(s,o.children??o._loadedRoutes))}return gt(r).pipe(tu())}preloadConfig(t,i){return this.preloadingStrategy.preload(i,()=>{if(t.destroyed)return H(null);let r;i.loadChildren&&i.canLoad===void 0?r=gt(this.loader.loadChildren(t,i)):r=H(null);let o=r.pipe(Pn(a=>a===null?H(void 0):(i._loadedRoutes=a.routes,i._loadedInjector=a.injector,i._loadedNgModuleFactory=a.factory,this.processRoutes(a.injector??t,a.routes))));if(i.loadComponent&&!i._loadedComponent){let a=this.loader.loadComponent(t,i);return gt([o,a]).pipe(tu())}else return o})}static \u0275fac=function(i){return new(i||e)(qt(Ut),qt(yt),qt(Ea),qt(Sc))};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),Gu=new E(""),Jg=(()=>{class e{options;routerEventsSubscription;scrollEventsSubscription;lastId=0;lastSource=so;restoredId=0;store={};isHydrating=u(Rf,{optional:!0})??!1;urlSerializer=u(ki);zone=u(re);viewportScroller=u(fu);transitions=u(Dc);constructor(t){this.options=t,this.options.scrollPositionRestoration||="disabled",this.options.anchorScrolling||="disabled",this.isHydrating&&u(pn).whenStable().then(()=>{this.isHydrating=!1})}init(){this.options.scrollPositionRestoration!=="disabled"&&this.viewportScroller.setHistoryScrollRestoration("manual"),this.routerEventsSubscription=this.createScrollEvents(),this.scrollEventsSubscription=this.consumeScrollEvents()}createScrollEvents(){return this.transitions.events.subscribe(t=>{t instanceof Di?(this.store[this.lastId]=this.viewportScroller.getScrollPosition(),this.lastSource=t.navigationTrigger,this.restoredId=t.restoredState?t.restoredState.navigationId:0):t instanceof Vt?(this.lastId=t.id,this.scheduleScrollEvent(t,this.urlSerializer.parse(t.urlAfterRedirects).fragment)):t instanceof jn&&t.code===lo.IgnoredSameUrlNavigation&&(this.lastSource=void 0,this.restoredId=0,this.scheduleScrollEvent(t,this.urlSerializer.parse(t.url).fragment))})}consumeScrollEvents(){return this.transitions.events.subscribe(t=>{if(!(t instanceof uo)||t.scrollBehavior==="manual")return;let i={behavior:"instant"};t.position?this.options.scrollPositionRestoration==="top"?this.viewportScroller.scrollToPosition([0,0],i):this.options.scrollPositionRestoration==="enabled"&&this.viewportScroller.scrollToPosition(t.position,i):t.anchor&&this.options.anchorScrolling==="enabled"?this.viewportScroller.scrollToAnchor(t.anchor):this.options.scrollPositionRestoration!=="disabled"&&this.viewportScroller.scrollToPosition([0,0])})}scheduleScrollEvent(t,i){if(this.isHydrating)return;let r=Ee(this.transitions.currentNavigation)?.extras.scroll;this.zone.runOutsideAngular(async()=>{await new Promise(o=>{setTimeout(o),typeof requestAnimationFrame<"u"&&requestAnimationFrame(o)}),this.zone.run(()=>{this.transitions.events.next(new uo(t,this.lastSource==="popstate"?this.store[this.restoredId]:null,i,r))})})}ngOnDestroy(){this.routerEventsSubscription?.unsubscribe(),this.scrollEventsSubscription?.unsubscribe()}static \u0275fac=function(i){Vs()};static \u0275prov=M({token:e,factory:e.\u0275fac})}return e})();function wM(e,...n){return bt([{provide:lr,multi:!0,useValue:e},[],{provide:Bn,useFactory:ev},{provide:uu,multi:!0,useFactory:tv},n.map(t=>t.\u0275providers)])}function ev(){return u(Ut).routerState.root}function dr(e,n){return{\u0275kind:e,\u0275providers:n}}function CM(e={}){return dr(4,[{provide:Gu,useFactory:()=>new Jg(e)}])}function tv(){let e=u(ce);return n=>{let t=e.get(pn);if(n!==t.components[0])return;let i=e.get(Ut),r=e.get(nv);e.get(Wu)===1&&i.initialNavigation(),e.get(ov,null,{optional:!0})?.setUpPreloading(),e.get(Gu,null,{optional:!0})?.init(),i.resetRootComponentType(t.componentTypes[0]),r.closed||(r.next(),r.complete(),r.unsubscribe())}}var nv=new E("",{factory:()=>new U}),Wu=new E("",{factory:()=>1});function iv(){let e=[{provide:Tf,useValue:!0},{provide:Wu,useValue:0},tr(()=>{let n=u(ce);return n.get(Xf,Promise.resolve()).then(()=>new Promise(i=>{let r=n.get(Ut),o=n.get(nv);Mc(r,()=>{i(!0)}),n.get(Dc).afterPreactivation=()=>(i(!0),o.closed?H(void 0):o),r.initialNavigation()}))})];return dr(2,e)}function rv(){let e=[tr(()=>{u(Ut).setUpLocationChangeListener()}),{provide:Wu,useValue:2}];return dr(3,e)}var ov=new E("");function av(e){return dr(0,[{provide:ov,useExisting:Qg},{provide:Ea,useExisting:e}])}function SM(e){return dr(7,[{provide:Ic,useValue:e}])}function sv(){return dr(8,[$u,{provide:Ca,useExisting:$u}])}function cv(e){Pf("NgRouterViewTransitions");let n=[{provide:Uu,useValue:qg},{provide:Hu,useValue:m({skipNextTransition:!!e?.skipInitialTransition},e)}];return dr(9,n)}var lv=[Ci,{provide:ki,useClass:ti},Ut,cr,{provide:Bn,useFactory:ev},Sc,[]],EM=(()=>{class e{constructor(){}static forRoot(t,i){return{ngModule:e,providers:[lv,[],{provide:lr,multi:!0,useValue:t},[],i?.errorHandler?{provide:Ic,useValue:i.errorHandler}:[],{provide:Mi,useValue:i||{}},i?.useHash?DM():kM(),IM(),i?.preloadingStrategy?av(i.preloadingStrategy).\u0275providers:[],i?.initialNavigation?MM(i):[],i?.bindToComponentInputs?sv().\u0275providers:[],i?.enableViewTransitions?cv().\u0275providers:[],AM()]}}static forChild(t){return{ngModule:e,providers:[{provide:lr,multi:!0,useValue:t}]}}static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({})}return e})();function IM(){return{provide:Gu,useFactory:()=>{let e=u(fu),n=u(Mi);return n.scrollOffset&&e.setOffset(n.scrollOffset),new Jg(n)}}}function DM(){return{provide:ei,useClass:Jf}}function kM(){return{provide:ei,useClass:Qf}}function MM(e){return[e.initialNavigation==="disabled"?rv().\u0275providers:[],e.initialNavigation==="enabledBlocking"?iv().\u0275providers:[]]}var Zu=new E("");function AM(){return[{provide:Zu,useFactory:tv},{provide:uu,multi:!0,useExisting:Zu}]}function wn(e){return Array.isArray(e)?e:[e]}function ur(e,n=0){return dv(e)?Number(e):arguments.length===2?n:0}function dv(e){return!isNaN(parseFloat(e))&&!isNaN(Number(e))}function Pt(e){return e instanceof Z?e.nativeElement:e}function it(e){return e==null?"":typeof e=="string"?e:`${e}px`}function Ia(e){return e!=null&&`${e}`!="false"}var OM="Could not find a matching item";function RM(e=OM){return new Error(typeof e=="function"?e():e)}function Da(e,n,t){let i=e.find(n);if(i===void 0)throw RM(t);return i}var TM=new E("Content Template Controllers");var uv=(()=>{class e{controllers=new Map;constructor(){let t=u(TM,{optional:!0})??[];for(let i of t.flat(1))this.registerController(i.id,i)}registerController(t,i){this.controllers.set(t,i)}getController(t){return this.controllers.get(t)}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var pv=new E("Content Template Defs");function PM(e){return bt([{provide:pv,useValue:e,multi:!0}])}var qu=(()=>{class e{defs=new Map;constructor(){let t=u(pv,{optional:!0})??[];for(let i of t.flat(1))this.registerDef(i)}registerDef(t){let i=t.spec.shape.component.value;this.defs.set(i,t)}getDef(t){return this.defs.get(t)}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();function*mv(e){if(e)typeof e=="string"&&(e=e.split(/\s+/g));else return;if(Array.isArray(e)){yield*e.filter(n=>n!=="");return}for(let[n,t]of Object.entries(e))t&&n!==""&&(yield n)}function*hv(e){if(e)for(let[n,t]of NM(e)){let i=String(t).trim(),r=lu.DashCase;i.endsWith("!important")&&(r&=lu.Important,i=i.slice(0,-10)),yield[n,i,r]}}function*NM(e){if(typeof e!="string"){yield*Object.entries(e);return}for(let n of e.split(";"))yield n.split(":",1)}function FM(e){return new Error(`No component definition for ${e}`)}function zM(e){return new Error(`Unable to retrieve runtime information for ${e}`)}var LM=(()=>{class e{data=k.required({alias:"hraContentTemplateOutlet"});viewContainerRef=u(It);renderer=u(Qe);errorHandler=u(yi);defRegistry=u(qu);controllerRegistry=u(uv);constructor(){mt(t=>{let i=this.data();i!==void 0&&(this.render(i),t(()=>this.viewContainerRef.clear()))})}render(t){let{viewContainerRef:i}=this,r=i.length;try{let{component:o,spec:a,projectedProperties:s}=this.getDefinition(t.component),c=a.parse(t),l=this.reflectComponent(t.component,o),d=l.inputs.map(I=>I.propName),p=[...l.ngContentSelectors],f=this.getControllers(c.controllers),h=ce.create({providers:f,parent:this.viewContainerRef.injector}),g=this.renderProjectedContent(p,s,c),v=this.viewContainerRef.createComponent(o,{injector:h,projectableNodes:g}),y=Pt(v.location);return this.bindClasses(y,c.classes),this.bindStyles(y,c.styles),this.bindInputs(v,d,c),this.attachControllers(v,f,c),v}catch(o){for(;i.length>r;)i.remove();return this.handleError(t,o)}}getDefinition(t){let i=this.defRegistry.getDef(t);if(i)return i;throw FM(t)}reflectComponent(t,i){let r=Xs(i);if(r)return r;throw zM(t)}getControllers(t){if(t===void 0)return[];let{controllerRegistry:i}=this;return t.map(({id:r})=>i.getController(r)).filter(r=>r!==void 0)}renderProjectedContent(t,i,r){if(!(t.length===0||i===void 0))return t.map(o=>this.renderProjectedContentForSelector(o,i,r))}renderProjectedContentForSelector(t,i,r){let o=i[t],a=o&&r[o];return a===void 0?[]:wn(a).map(s=>Pt(this.render(s).location))}bindClasses(t,i){for(let r of mv(i))this.renderer.addClass(t,r)}bindStyles(t,i){for(let[r,o,a]of hv(i))this.renderer.setStyle(t,r,o,a)}bindInputs(t,i,r){for(let o of i)o in r&&t.setInput(o,r[o])}attachControllers(t,i,r){if(r.controllers!==void 0)for(let o of i){let a=Da(r.controllers,c=>c.id===o.id),s=t.injector.get(o);s.attach(t,a),t.onDestroy(()=>s.detach())}}handleError(t,i){throw this.errorHandler.handleError(i),new Error("TODO render error component instead",{cause:i})}static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["","hraContentTemplateOutlet",""]],inputs:{data:[1,"hraContentTemplateOutlet","data"]}})}return e})();var K={};UD(K,{BIGINT_FORMAT_RANGES:()=>Tc,CONSTANT_CATCH:()=>Sv,Class:()=>Xu,NUMBER_FORMAT_RANGES:()=>Ma,aborted:()=>Sn,allowsEval:()=>ip,assert:()=>HM,assertEqual:()=>$M,assertIs:()=>VM,assertNever:()=>UM,assertNotEqual:()=>jM,assignProp:()=>en,attachSchema:()=>Aa,base64ToUint8Array:()=>wv,base64urlToUint8Array:()=>lA,cached:()=>xo,captureStackTrace:()=>Oc,cleanEnum:()=>cA,cleanRegex:()=>ka,clone:()=>Cn,cloneDef:()=>WM,codePointLength:()=>Oa,constantCatch:()=>Ev,createTransparentProxy:()=>JM,defineLazy:()=>ep,defineLazyInternal:()=>de,derived:()=>mA,esc:()=>tp,escapeRegex:()=>ri,explicitlyAborted:()=>ap,extend:()=>nA,finalizeIssue:()=>En,floatSafeRemainder:()=>Ju,getElementAtPath:()=>qM,getEnumValues:()=>bo,getLengthableOrigin:()=>Ra,getParsedType:()=>QM,getSizableOrigin:()=>xv,hexToUint8Array:()=>uA,hide:()=>Fc,installLazyProp:()=>vA,isObject:()=>mr,isPlainObject:()=>Ri,issue:()=>Co,joinValues:()=>Ac,jsonStringifyReplacer:()=>yo,members:()=>cp,merge:()=>rA,mergeDefs:()=>ii,normalizeParams:()=>B,nullish:()=>Qu,numKeys:()=>XM,objectClone:()=>ZM,omit:()=>tA,optionalKeys:()=>op,own:()=>Oi,parsedType:()=>sp,partial:()=>oA,pick:()=>eA,prefixIssues:()=>oi,primitiveTypes:()=>bv,promiseAllObject:()=>KM,propertyKeyTypes:()=>rp,randomString:()=>YM,rawShape:()=>wo,required:()=>aA,safeExtend:()=>iA,shallowClone:()=>_v,sizeCaps:()=>Nc,slugify:()=>np,stringifyPrimitive:()=>Rc,toZod:()=>BM,uint8ArrayToBase64:()=>Cv,uint8ArrayToBase64url:()=>dA,uint8ArrayToHex:()=>pA,unwrapMessage:()=>_o});function $M(e){return e}function jM(e){return e}function BM(){return e=>e}function VM(e){}function UM(e){throw new Error("Unexpected value in exhaustive check")}function HM(e){}function bo(e){let n=Object.values(e).filter(i=>typeof i=="number");return Object.entries(e).filter(([i,r])=>n.indexOf(+i)===-1).map(([i,r])=>r)}function Ac(e,n="|"){return e.map(t=>Rc(t)).join(n)}function yo(e,n){return typeof n=="bigint"?n.toString():n}var Yu=class{constructor(n){this._getter=n,this._value=void 0}get value(){let n=this._getter;return n!==void 0&&(this._value=n(),this._getter=void 0),this._value}};function xo(e){return new Yu(e)}function Qu(e){return e==null}function ka(e){let n=e.startsWith("^")?1:0,t=e.endsWith("$")?e.length-1:e.length;return e.slice(n,t)}function Ju(e,n){let t=e/n,i=Math.round(t),r=4*Number.EPSILON*Math.max(Math.abs(t),1);return Math.abs(t-i)<r?0:t-i}var fv=Symbol("evaluating");function ep(e,n,t){let i;Object.defineProperty(e,n,{get(){if(i!==fv)return i===void 0&&(i=fv,i=t()),i},set(r){Object.defineProperty(e,n,{value:r})},configurable:!0})}function ZM(e){return Object.create(Object.getPrototypeOf(e),Object.getOwnPropertyDescriptors(e))}function en(e,n,t){Object.defineProperty(e,n,{value:t,writable:!0,enumerable:!0,configurable:!0})}function wo(e){let n=Object.getOwnPropertyDescriptor(e,"shape");return n?.get?n.get.raw:n?.value}function ni(e){return wo(e._zod.def)??e._zod.def.shape}function gv(e,n,t){Object.defineProperty(e,n,{get(){let i=t();return en(this,n,i),i},enumerable:!0,configurable:!0})}function vv(e,n,t){n in e?en(e,n,t):e[n]=t}function pr(e,n,t,i){let r=ni(n);for(let o of t){let a=Object.getOwnPropertyDescriptor(r,o);a.enumerable&&(a.get?gv(e,o,()=>{let s=n._zod.def.shape[o];return i?i(s,o):s}):vv(e,o,i?i(a.value,o):a.value))}}function GM(e,n){for(let t of Reflect.ownKeys(n)){let i=Object.getOwnPropertyDescriptor(n,t);i.enumerable&&(i.get?gv(e,t,()=>n[t]):vv(e,t,i.value))}}function ii(...e){let n={};for(let t of e){let i=Object.getOwnPropertyDescriptors(t);Object.assign(n,i)}return Object.defineProperties({},n)}function WM(e){return ii(e._zod.def)}function qM(e,n){return n?n.reduce((t,i)=>t?.[i],e):e}function KM(e){let n=Object.keys(e),t=n.map(i=>e[i]);return Promise.all(t).then(i=>{let r={};for(let o=0;o<n.length;o++)r[n[o]]=i[o];return r})}function YM(e=10){let n="abcdefghijklmnopqrstuvwxyz",t="";for(let i=0;i<e;i++)t+=n[Math.floor(Math.random()*n.length)];return t}function tp(e){return JSON.stringify(e)}function np(e){return e.toLowerCase().trim().replace(/[^\w\s-]/g,"").replace(/[\s_-]+/g,"-").replace(/^-+|-+$/g,"")}var Oc="captureStackTrace"in Error?Error.captureStackTrace:(...e)=>{};function mr(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}var ip=xo(()=>{if(Ht.jitless||typeof navigator<"u"&&navigator?.userAgent?.includes("Cloudflare"))return!1;try{let e=Function;return new e(""),!0}catch{return!1}});function Ri(e){if(mr(e)===!1)return!1;let n=e.constructor;if(n===void 0||typeof n!="function")return!0;let t=n.prototype;return!(mr(t)===!1||Object.prototype.hasOwnProperty.call(t,"isPrototypeOf")===!1)}function _v(e){return Ri(e)?m({},e):Array.isArray(e)?[...e]:e instanceof Map?new Map(e):e instanceof Set?new Set(e):e}function XM(e){let n=0;for(let t in e)Object.prototype.hasOwnProperty.call(e,t)&&n++;return n}var QM=e=>{let n=typeof e;switch(n){case"undefined":return"undefined";case"string":return"string";case"number":return Number.isNaN(e)?"nan":"number";case"boolean":return"boolean";case"function":return"function";case"bigint":return"bigint";case"symbol":return"symbol";case"object":return Array.isArray(e)?"array":e===null?"null":e.then&&typeof e.then=="function"&&e.catch&&typeof e.catch=="function"?"promise":typeof Map<"u"&&e instanceof Map?"map":typeof Set<"u"&&e instanceof Set?"set":typeof Date<"u"&&e instanceof Date?"date":typeof File<"u"&&e instanceof File?"file":"object";default:throw new Error(`Unknown data type: ${n}`)}},rp=new Set(["string","number","symbol"]),bv=new Set(["string","number","bigint","boolean","symbol","undefined"]);function ri(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Cn(e,n,t){let i=new e._zod.constr(n??e._zod.def);return(!n||t?.parent)&&(i._zod.parent=e),i}function B(e){let n=e;if(!n)return{};if(typeof n=="string")return{error:()=>n};if(n?.message!==void 0){if(n?.error!==void 0)throw new Error("Cannot specify both `message` and `error` params");n.error=n.message}return delete n.message,typeof n.error=="string"?S(m({},n),{error:()=>n.error}):n}function JM(e){let n;return new Proxy({},{get(t,i,r){return n??(n=e()),Reflect.get(n,i,r)},set(t,i,r,o){return n??(n=e()),Reflect.set(n,i,r,o)},has(t,i){return n??(n=e()),Reflect.has(n,i)},deleteProperty(t,i){return n??(n=e()),Reflect.deleteProperty(n,i)},ownKeys(t){return n??(n=e()),Reflect.ownKeys(n)},getOwnPropertyDescriptor(t,i){return n??(n=e()),Reflect.getOwnPropertyDescriptor(n,i)},defineProperty(t,i,r){return n??(n=e()),Reflect.defineProperty(n,i,r)}})}function Rc(e){return typeof e=="bigint"?e.toString()+"n":typeof e=="string"?`"${e}"`:`${e}`}function op(e){return Object.keys(e).filter(n=>e[n]._zod.optin!==void 0&&e[n]._zod.optout==="optional")}var Ma={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},Tc={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),BigInt("18446744073709551615")]};function eA(e,n){let t=e._zod.def,i=t.checks;if(i&&i.length>0)throw new Error(".pick() cannot be used on object schemas containing refinements");let o={};return pr(o,e,Pc(e,n)),Cn(e,ii(t,{shape:o,checks:[]}))}function Pc(e,n){let t=ni(e),i=[];for(let r of Reflect.ownKeys(n)){if(!Object.getOwnPropertyDescriptor(t,r)?.enumerable)throw new Error(`Unrecognized key: "${String(r)}"`);n[r]&&i.push(r)}return i}function tA(e,n){let t=e._zod.def,i=t.checks;if(i&&i.length>0)throw new Error(".omit() cannot be used on object schemas containing refinements");let o=new Set(Pc(e,n)),a={};return pr(a,e,Reflect.ownKeys(ni(e)).filter(s=>!o.has(s))),Cn(e,ii(t,{shape:a,checks:[]}))}function nA(e,n){if(!Ri(n))throw new Error("Invalid input to extend: expected a plain object");let t=e._zod.def.checks;if(t&&t.length>0){let r=ni(e);for(let o of Reflect.ownKeys(n))if(Object.getOwnPropertyDescriptor(r,o)!==void 0)throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return Cn(e,ii(e._zod.def,{shape:yv(e,n)}))}function yv(e,n){let t={};return pr(t,e,Reflect.ownKeys(ni(e))),GM(t,n),t}function iA(e,n){if(!Ri(n))throw new Error("Invalid input to safeExtend: expected a plain object");return Cn(e,ii(e._zod.def,{shape:yv(e,n)}))}function rA(e,n){if(!n?._zod?.def)throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(e._zod.def.checks?.length)throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");let t={};pr(t,e,Reflect.ownKeys(ni(e))),pr(t,n,Reflect.ownKeys(ni(n)));let i=ii(e._zod.def,{shape:t,get catchall(){return n._zod.def.catchall},checks:n._zod.def.checks??[]});return Cn(e,i)}function oA(e,n,t,i="partial"){let o=n._zod.def.checks;if(o&&o.length>0)throw new Error(`.${i}() cannot be used on object schemas containing refinements`);let s=t?new Set(Pc(n,t)):void 0,c={};return pr(c,n,Reflect.ownKeys(ni(n)),e&&((l,d)=>s&&!s.has(d)?l:new e({type:"optional",innerType:l}))),Cn(n,ii(n._zod.def,{shape:c,checks:[]}))}function aA(e,n,t){let i=t?new Set(Pc(n,t)):void 0,r={};return pr(r,n,Reflect.ownKeys(ni(n)),(o,a)=>i&&!i.has(a)?o:new e({type:"nonoptional",innerType:o})),Cn(n,ii(n._zod.def,{shape:r}))}function Sn(e,n=0){if(e.aborted===!0)return!0;for(let t=n;t<e.issues.length;t++)if(e.issues[t]?.continue!==!0)return!0;return!1}function ap(e,n=0){if(e.aborted===!0)return!0;for(let t=n;t<e.issues.length;t++)if(e.issues[t]?.continue===!1)return!0;return!1}function oi(e,n){return n.map(t=>{var i;return(i=t).path??(i.path=[]),t.path.unshift(e),t})}function _o(e){return typeof e=="string"?e:e?.message}function Nc(e){let n=[];for(let t of e??[]){let i=t._zod.def;if(!/_(length|size)$|_equals$/.test(i.check))break;let r=i.maximum??i.length??i.size;r>=0&&n.push([r,t])}return n}function Aa(e,n,t){var i;for(let r=n;r<e.length;r++)(i=e[r]).schema??(i.schema=t)}function En(e,n,t){var i;let r=e.inst?._zod?.traits;r?.has("$ZodType")&&(r.has("$ZodCheck")?(i=e).schema??(i.schema=e.inst):e.schema=e.inst);let o=e.schema!==e.inst?e.schema?._zod.def?.error:void 0,a=e.message?e.message:_o(e.inst?._zod.def?.error?.(e))??_o(o?.(e))??_o(n?.error?.(e))??_o(t.customError?.(e))??_o(t.localeError?.(e))??"Invalid input",s={};for(let c of Object.keys(e))c==="inst"||c==="schema"||c==="continue"||c==="input"||c==="__proto__"||(s[c]=e[c]);return s.path??(s.path=[]),s.message=a,n?.reportInput&&(s.input=e.input),s}function xv(e){return e instanceof Set?"set":e instanceof Map?"map":e instanceof File?"file":"unknown"}var sA=/[\uD800-\uDBFF]/;function Oa(e){let n=e.length;if(!sA.test(e))return n;let t=n;for(let i=0;i<n-1;i++)(e.charCodeAt(i)&64512)===55296&&(e.charCodeAt(i+1)&64512)===56320&&(t--,i++);return t}function Ra(e){return Array.isArray(e)?"array":typeof e=="string"?"string":"unknown"}function sp(e){let n=typeof e;switch(n){case"number":return Number.isNaN(e)?"nan":"number";case"object":{if(e===null)return"null";if(Array.isArray(e))return"array";let t=e;if(t&&Object.getPrototypeOf(t)!==Object.prototype&&"constructor"in t&&t.constructor)return t.constructor.name}}return n}function Co(...e){let[n,t,i]=e;return typeof n=="string"?{message:n,code:"custom",input:t,inst:i}:m({},n)}function cA(e){return Object.entries(e).filter(([n,t])=>Number.isNaN(Number.parseInt(n,10))).map(n=>n[1])}function wv(e){let n=atob(e),t=new Uint8Array(n.length);for(let i=0;i<n.length;i++)t[i]=n.charCodeAt(i);return t}function Cv(e){let n="";for(let t=0;t<e.length;t++)n+=String.fromCharCode(e[t]);return btoa(n)}function lA(e){let n=e.replace(/-/g,"+").replace(/_/g,"/"),t="=".repeat((4-n.length%4)%4);return wv(n+t)}function dA(e){return Cv(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=/g,"")}function uA(e){let n=e.replace(/^0x/,"");if(n.length%2!==0)throw new Error("Invalid hex string length");let t=new Uint8Array(n.length/2);for(let i=0;i<n.length;i+=2)t[i/2]=Number.parseInt(n.slice(i,i+2),16);return t}function pA(e){return Array.from(e).map(n=>n.toString(16).padStart(2,"0")).join("")}var Xu=class{constructor(...n){}};function cp(e,n){for(let t in n){let i=Object.getOwnPropertyDescriptor(n,t);i.get?Object.defineProperty(e,t,S(m({},i),{enumerable:!1})):hA(e,t,i.value)}}function Oi(e,n,t,i=!0){return Object.defineProperty(e,n,{configurable:!0,writable:!0,enumerable:i,value:t}),t}function Fc(e,n,t){return Oi(e,n,t,!1)}function mA(e,n){for(let t in e){let i=e[t];Object.defineProperty(n,t,{configurable:!0,enumerable:!0,get(){return Oi(this,t,i(this))},set(r){Oi(this,t,r)}})}return n}function hA(e,n,t){Object.defineProperty(e,n,{configurable:!0,get(){return this==null?t:Oi(this,n,t.bind(this))},set(i){Oi(this,n,i)}})}function fA(e,n){let t=Object.getPrototypeOf(e);return n in t?void 0:t}var Ku,Ai=!1,gA={configurable:!0,get(){Ai=!0}};function de(e,n,t){let i=Object.getPrototypeOf(e._zod);if(n in i&&Ku!==e._zod){Ku=void 0;return}Ku=e._zod,Object.defineProperty(i,n,{configurable:!0,get(){Object.defineProperty(this,n,gA);let r=Ai;Ai=!1;try{let o=t(this);return Ai?delete this[n]:Object.defineProperty(this,n,{configurable:!0,writable:!0,value:o}),Ai=Ai||r,o}catch(o){throw delete this[n],Ai=Ai||r,o}},set(r){Object.defineProperty(this,n,{configurable:!0,writable:!0,value:r})}})}function vA(e,n,t,i){let r=fA(e,n);r&&Object.defineProperty(r,n,{configurable:!0,get(){let o={configurable:!0,writable:!0,enumerable:i,value:void 0};return Object.defineProperty(this,n,o),o.value=t(this),Object.defineProperty(this,n,o),o.value},set(o){Object.defineProperty(this,n,{configurable:!0,writable:!0,enumerable:i,value:o})}})}var Sv="~constantCatch";function Ev(e){let n=()=>e;return n[Sv]=!0,n}var Iv;var lp={value:void 0,enumerable:!1},Dv="captureStackTrace"in Error?Error:null;function _A(e){let n=Dv;if(n){let t=n.stackTraceLimit;if(typeof t=="number"){try{n.stackTraceLimit=0}catch{return Dv=null,new e}try{return new e}finally{n.stackTraceLimit=t}}}return new e}function _(e,n,t,i){let r={};function o(f){this.def=f,this.constr=p,this.traits=new Set}o.prototype=r;let a=t,s=a&&new WeakSet;function c(f,h){if(f._zod){if(f._zod.traits.has(e))return}else{lp.value=new o(h);try{Object.defineProperty(f,"_zod",lp)}finally{lp.value=void 0}}if(f._zod.traits.add(e),n(f,h),s){let v=Object.getPrototypeOf(f),y=f._zod.constr.prototype,I=v;for(;I&&I!==y;)I=Object.getPrototypeOf(I);let F=I??v;s.has(F)||(s.add(F),cp(F,a))}let g=p.prototype;for(let v in g)Object.prototype.hasOwnProperty.call(g,v)&&(v in f||(f[v]=g[v].bind(f)))}let l=i?.Parent??Object;class d extends l{}Object.defineProperty(d,"name",{value:e});function p(f){let h=i?.Parent?_A(d):this;c(h,f);let g=h._zod.deferred;if(g){for(let y of g)y();h._zod.deferred=void 0}let v=globalThis.__zod_globalConfig?.postProcessor;return v&&v(h),h}return Object.defineProperty(p,"init",{value:c}),Object.defineProperty(p,Symbol.hasInstance,{value:f=>i?.Parent&&f instanceof i.Parent?!0:f?._zod?.traits?.has(e)}),Object.defineProperty(p,"name",{value:e}),p}var In=class extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}},So=class extends Error{constructor(n){super(`Encountered unidirectional transform during encode: ${n}`),this.name="ZodEncodeError"}};(Iv=globalThis).__zod_globalConfig??(Iv.__zod_globalConfig={});var Ht=globalThis.__zod_globalConfig;function tn(e){return e&&Object.assign(Ht,e),Ht}function bA(){let e=this._zod;return e.message??(e.message=JSON.stringify(e.def,yo,2)),e.message}function yA(e){this._zod.message=e}var xA={get:bA,set:yA,enumerable:!0,configurable:!0},up={value:void 0,enumerable:!1},kv=new WeakSet([Object.prototype,Error.prototype]),Mv=(e,n)=>{e.name="$ZodError",up.value=n,Object.defineProperty(e,"issues",up),up.value=void 0,Object.defineProperty(e,"message",xA);let t=Object.getPrototypeOf(e);kv.has(t)||(kv.add(t),Object.defineProperty(t,"toString",{configurable:!0,enumerable:!1,get(){let i=()=>this.message;return Object.defineProperty(this,"toString",{value:i,configurable:!0,writable:!0}),i},set(i){Object.defineProperty(this,"toString",{value:i,configurable:!0,writable:!0})}}))},Av=_("$ZodError",Mv),lB=_("$ZodError",Mv,void 0,{Parent:Error});function wA(e,n,t){return Object.prototype.hasOwnProperty.call(e,n)||(n==="__proto__"?Object.defineProperty(e,n,{value:t(),writable:!0,enumerable:!0,configurable:!0}):e[n]=t()),e[n]}function Ov(e,n=t=>t.message){let t={},i=[];for(let r of e.issues)r.path.length>0?wA(t,r.path[0],()=>[]).push(n(r)):i.push(n(r));return{formErrors:i,fieldErrors:t}}function Rv(e,n=t=>t.message){let t={_errors:[]},i=(r,o=[])=>{for(let a of r.issues)if(a.code==="invalid_union"&&a.errors.length)a.errors.map(s=>i({issues:s},[...o,...a.path]));else if(a.code==="invalid_key")i({issues:a.issues},[...o,...a.path]);else if(a.code==="invalid_element")i({issues:a.issues},[...o,...a.path]);else{let s=[...o,...a.path];if(s.length===0)t._errors.push(n(a));else{let c=t,l=0;for(;l<s.length;){let d=s[l],p=l===s.length-1;if(d==="_errors"){p&&c._errors.push(n(a)),l++;continue}Object.prototype.hasOwnProperty.call(c,d)||Object.defineProperty(c,d,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});let f=c[d];p&&f._errors.push(n(a)),c=f,l++}}}};return i(e),t}function zc(e,n){return{callee:n?.callee??e,Err:n?.Err}}var Lc=e=>{let n=(t,i,r,o)=>{let a=r?S(m({},r),{async:!1}):{async:!1},s=t._zod.run({value:i,issues:[]},a);if(s instanceof Promise)throw new In;if(s.issues.length){let c=new(o?.Err??e)(s.issues.map(l=>En(l,a,tn())));throw Oc(c,o?.callee??n),c}return s.value};return n};var $c=e=>{let n=async(t,i,r,o)=>{let a=r?S(m({},r),{async:!0}):{async:!0},s=t._zod.run({value:i,issues:[]},a);if(s instanceof Promise&&(s=await s),s.issues.length){let c=new(o?.Err??e)(s.issues.map(l=>En(l,a,tn())));throw Oc(c,o?.callee??n),c}return s.value};return n};var jc=e=>(n,t,i)=>{let r=i?S(m({},i),{async:!1}):{async:!1},o=n._zod.run({value:t,issues:[]},r);if(o instanceof Promise)throw new In;return o.issues.length?Tv(e,o.issues,r):{success:!0,data:o.value}};function Tv(e,n,t){let i;return{success:!1,get error(){return i||(i=new e(n.map(r=>En(r,t,tn()))),n=void 0,t=void 0),i},set error(r){i=r,n=void 0,t=void 0}}}var Bc=e=>async(n,t,i)=>{let r=i?S(m({},i),{async:!0}):{async:!0},o=n._zod.run({value:t,issues:[]},r);return o instanceof Promise&&(o=await o),o.issues.length?Tv(e,o.issues,r):{success:!0,data:o.value}};var CA=Symbol.for("zod.compile.invalid"),SA=Symbol.for("zod.compile.fallback"),pp=(e,n,t)=>{let i=e._zod.bag.validator;if(i!==void 0){if(i(n)!==CA)return!0;if(i.definite===!0&&t===void 0)return!1}return EA(e,n,t)};function EA(e,n,t){let i=t?S(m({},t),{async:!1,abortEarly:!0}):{async:!1,abortEarly:!0},r=e._zod.bag.fallbackRun,o;if(r?(i[SA]=!0,o=r({value:n,issues:[]},i)):o=e._zod.run({value:n,issues:[]},i),o instanceof Promise)throw new In;return o.issues.length===0}var mp=async(e,n,t)=>{let i=t?S(m({},t),{async:!0,abortEarly:!0}):{async:!0,abortEarly:!0},r=e._zod.run({value:n,issues:[]},i);return r instanceof Promise&&(r=await r),r.issues.length===0},Pv=e=>{let n=Lc(e),t=(i,r,o,a)=>{let s=o?S(m({},o),{direction:"backward"}):{direction:"backward"};return n(i,r,s,zc(t,a))};return t};var Nv=e=>{let n=Lc(e),t=(i,r,o,a)=>n(i,r,o,zc(t,a));return t};var Fv=e=>{let n=$c(e),t=async(i,r,o,a)=>{let s=o?S(m({},o),{direction:"backward"}):{direction:"backward"};return await n(i,r,s,zc(t,a))};return t};var zv=e=>{let n=$c(e),t=async(i,r,o,a)=>await n(i,r,o,zc(t,a));return t};var Lv=e=>(n,t,i)=>{let r=i?S(m({},i),{direction:"backward"}):{direction:"backward"};return jc(e)(n,t,r)};var $v=e=>(n,t,i)=>jc(e)(n,t,i);var jv=e=>async(n,t,i)=>{let r=i?S(m({},i),{direction:"backward"}):{direction:"backward"};return Bc(e)(n,t,r)};var Bv=e=>async(n,t,i)=>Bc(e)(n,t,i);var Vv=/^[cC][0-9a-z]{6,}$/,Uv=/^[0-9a-z]+$/,Hv=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,Zv=/^[0-9a-vA-V]{20}$/,Gv=/^[A-Za-z0-9]{27}$/,Wv=/^[a-zA-Z0-9_-]{21}$/;function qv(e){return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`)}var Kv=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;var Yv=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,fp=e=>e?new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;var Xv=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;var IA="^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";function Qv(){return new RegExp(IA,"u")}var Jv=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,e_=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;var t_=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,n_=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,i_=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,r_=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/;var o_=/^https?$/,a_=/^\+[1-9]\d{6,14}$/;var s_="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";function DA(e){return new RegExp(`^${e}$`)}var c_=DA(s_);function hp(e){let n="(?:[01]\\d|2[0-3]):[0-5]\\d";return typeof e.precision=="number"?e.precision===-1?`${n}`:e.precision===0?`${n}:[0-5]\\d`:`${n}:[0-5]\\d\\.\\d{${e.precision}}`:e.seconds?`${n}:[0-5]\\d(?:\\.\\d+)?`:`${n}(?::[0-5]\\d(?:\\.\\d+)?)?`}function l_(e){return new RegExp(`^${hp(e)}$`)}function d_(e){let n=["Z"];e.offset&&n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");let t=`${hp({precision:e.precision,seconds:!0})}(?:${n.join("|")})`,i=e.local?`${t}|${hp({precision:e.precision})}`:t;return new RegExp(`^${s_}T(?:${i})$`)}var u_=/^[\s\S]{0,}$/;var p_=/^-?\d+n?$/,gp=/^-?\d+$/,Ta=/^-?\d+(?:\.\d+)?$/,m_=/^(?:true|false)$/i;var h_=/^undefined$/i;var f_=/^[^A-Z]*$/,g_=/^[^a-z]*$/;var xt=_("$ZodCheck",(e,n)=>{var t;e._zod??(e._zod={}),e._zod.def=n,(t=e._zod).onattach??(t.onattach=[])});var vp=e=>{let n=e.value;return!Qu(n)&&n.length!==void 0},Vc={number:"number",bigint:"bigint",object:"date"},_p=_("$ZodCheckLessThan",(e,n)=>{xt.init(e,n);let t=Vc[typeof n.value];e._zod.check=i=>{(n.inclusive?i.value<=n.value:i.value<n.value)||i.issues.push({origin:Vc[typeof i.value]??t,code:"too_big",maximum:typeof n.value=="object"?n.value.getTime():n.value,input:i.value,inclusive:n.inclusive,inst:e,continue:!n.abort})}}),bp=_("$ZodCheckGreaterThan",(e,n)=>{xt.init(e,n);let t=Vc[typeof n.value];e._zod.check=i=>{(n.inclusive?i.value>=n.value:i.value>n.value)||i.issues.push({origin:Vc[typeof i.value]??t,code:"too_small",minimum:typeof n.value=="object"?n.value.getTime():n.value,input:i.value,inclusive:n.inclusive,inst:e,continue:!n.abort})}}),v_=_("$ZodCheckMultipleOf",(e,n)=>{xt.init(e,n),e._zod.check=t=>{if(typeof t.value!=typeof n.value)throw new Error("Cannot mix number and bigint in multiple_of check.");(typeof t.value=="bigint"?n.value!==BigInt(0)&&t.value%n.value===BigInt(0):Ju(t.value,n.value)===0)||t.issues.push({origin:typeof t.value,code:"not_multiple_of",divisor:n.value,input:t.value,inst:e,continue:!n.abort})}}),__=_("$ZodCheckNumberFormat",(e,n)=>{xt.init(e,n),n.format=n.format||"float64";let t=n.format?.includes("int"),i=t?"int":"number",[r,o]=Ma[n.format];e._zod.check=a=>{let s=a.value;if(t){if(!Number.isInteger(s)){a.issues.push({expected:i,format:n.format,code:"invalid_type",continue:!1,input:s,inst:e});return}if(!Number.isSafeInteger(s)){s>0?a.issues.push({input:s,code:"too_big",maximum:Number.MAX_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:i,inclusive:!0,continue:!n.abort}):a.issues.push({input:s,code:"too_small",minimum:Number.MIN_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:i,inclusive:!0,continue:!n.abort});return}}s<r&&a.issues.push({origin:"number",input:s,code:"too_small",minimum:r,inclusive:!0,inst:e,continue:!n.abort}),s>o&&a.issues.push({origin:"number",input:s,code:"too_big",maximum:o,inclusive:!0,inst:e,continue:!n.abort})}});var b_=_("$ZodCheckMaxLength",(e,n)=>{var t;xt.init(e,n),(t=e._zod.def).when??(t.when=vp),e._zod.check=i=>{let r=i.value,o=r.length;if((typeof r=="string"&&o>n.maximum?Oa(r):o)<=n.maximum)return;let s=Ra(r);i.issues.push({origin:s,code:"too_big",maximum:n.maximum,inclusive:!0,input:r,inst:e,continue:!n.abort})}}),y_=_("$ZodCheckMinLength",(e,n)=>{var t;xt.init(e,n),(t=e._zod.def).when??(t.when=vp),e._zod.check=i=>{let r=i.value,o=r.length;if((typeof r=="string"&&o>=n.minimum&&o<n.minimum*2?Oa(r):o)>=n.minimum)return;let s=Ra(r);i.issues.push({origin:s,code:"too_small",minimum:n.minimum,inclusive:!0,input:r,inst:e,continue:!n.abort})}}),x_=_("$ZodCheckLengthEquals",(e,n)=>{var t;xt.init(e,n),(t=e._zod.def).when??(t.when=vp),e._zod.check=i=>{let r=i.value,o=r.length,a=typeof r=="string"&&o>=n.length&&o<=n.length*2?Oa(r):o;if(a===n.length)return;let s=Ra(r),c=a>n.length;i.issues.push(S(m({origin:s},c?{code:"too_big",maximum:n.length}:{code:"too_small",minimum:n.length}),{inclusive:!0,exact:!0,input:i.value,inst:e,continue:!n.abort}))}}),Na=_("$ZodCheckStringFormat",(e,n)=>{var t,i;xt.init(e,n),n.pattern?(t=e._zod).check??(t.check=r=>{n.pattern.lastIndex=0,!n.pattern.test(r.value)&&r.issues.push(S(m({origin:"string",code:"invalid_format",format:n.format,input:r.value},n.pattern?{pattern:n.pattern.toString()}:{}),{inst:e,continue:!n.abort}))}):(i=e._zod).check??(i.check=()=>{})}),w_=_("$ZodCheckRegex",(e,n)=>{Na.init(e,n),e._zod.check=t=>{n.pattern.lastIndex=0,!n.pattern.test(t.value)&&t.issues.push({origin:"string",code:"invalid_format",format:"regex",input:t.value,pattern:n.pattern.toString(),inst:e,continue:!n.abort})}}),C_=_("$ZodCheckLowerCase",(e,n)=>{n.pattern??(n.pattern=f_),Na.init(e,n)}),S_=_("$ZodCheckUpperCase",(e,n)=>{n.pattern??(n.pattern=g_),Na.init(e,n)}),E_=_("$ZodCheckIncludes",(e,n)=>{xt.init(e,n);let t=ri(n.includes),i=new RegExp(typeof n.position=="number"?`^.{${n.position},}${t}`:t);n.pattern=i,e._zod.check=r=>{r.value.includes(n.includes,n.position)||r.issues.push({origin:"string",code:"invalid_format",format:"includes",includes:n.includes,input:r.value,inst:e,continue:!n.abort})}}),I_=_("$ZodCheckStartsWith",(e,n)=>{xt.init(e,n);let t=new RegExp(`^${ri(n.prefix)}.*`);n.pattern??(n.pattern=t),e._zod.check=i=>{i.value.startsWith(n.prefix)||i.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:n.prefix,input:i.value,inst:e,continue:!n.abort})}}),D_=_("$ZodCheckEndsWith",(e,n)=>{xt.init(e,n);let t=new RegExp(`.*${ri(n.suffix)}$`);n.pattern??(n.pattern=t),e._zod.check=i=>{i.value.endsWith(n.suffix)||i.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:n.suffix,input:i.value,inst:e,continue:!n.abort})}});var k_=_("$ZodCheckOverwrite",(e,n)=>{xt.init(e,n),e._zod.check=t=>{t.value=n.tx(t.value)}});var Uc=class{constructor(n=[],t={}){this.content=[],this.indent=0,this.args=n,this.closed=t}indented(n){this.indent+=1;try{n(this)}finally{this.indent-=1}}write(n){if(typeof n=="function"){n(this,{execution:"sync"}),n(this,{execution:"async"});return}let i=n.split(`
`).filter(a=>a),r=Math.min(...i.map(a=>a.length-a.trimStart().length)),o=i.map(a=>a.slice(r)).map(a=>" ".repeat(this.indent*2)+a);for(let a of o)this.content.push(a)}compile(){let n=Function,t=this?.content??[""];return new n(...Object.keys(this.closed),`return function (${this.args.join(", ")}) {
${t.join(`
`)}
};`)(...Object.values(this.closed))}};var A_={major:4,minor:6,patch:7};var Oe=_("$ZodType",(e,n)=>{var t;e??(e={}),e._zod.def=n,e._zod.bag=e._zod.bag||{},e._zod.version=A_;let i=e._zod.def.checks,r=e._zod.traits.has("$ZodCheck")?[e,...i??[]]:i?.length?[...i]:[];for(let o of r)for(let a of o._zod.onattach)a(e);if(r.length===0)(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{let o=(s,c,l)=>{if(s.memo)return s;let d=Sn(s),p;for(let f of c){if(f._zod.def.when){if(ap(s)||!f._zod.def.when(s))continue}else if(d)continue;let h=s.issues.length,g=f._zod.check(s);if(g instanceof Promise&&l?.async===!1)throw new In;if(p||g instanceof Promise)p=(p??Promise.resolve()).then(async()=>{await g,s.issues.length!==h&&(Aa(s.issues,h,e),d||(d=Sn(s,h)))});else{if(s.issues.length===h)continue;Aa(s.issues,h,e),d||(d=Sn(s,h))}}return p?p.then(()=>s):s},a=(s,c,l)=>{if(Sn(s))return s.aborted=!0,s;let d=o(c,r,l);if(d instanceof Promise){if(l.async===!1)throw new In;return d.then(p=>e._zod.parse(p,l))}return e._zod.parse(d,l)};e._zod.run=(s,c)=>{if(c.skipChecks)return e._zod.parse(s,c);if(c.direction==="backward"){let d=e._zod.parse({value:s.value,issues:[]},S(m({},c),{skipChecks:!0}));return d instanceof Promise?d.then(p=>a(p,s,c)):a(d,s,c)}let l=e._zod.parse(s,c);if(l instanceof Promise){if(c.async===!1)throw new In;return l.then(d=>o(d,r,c))}return o(l,r,c)}}},{get"~standard"(){return Fc(this,"~standard",xp(this))},set"~standard"(e){Oi(this,"~standard",e)}}),B_=(e,n)=>e.issues.length?{issues:e.issues.map(t=>En(t,n,tn()))}:{value:e.value};async function kA(e,n){let t={async:!0};return B_(await e._zod.run({value:n,issues:[]},t),t)}function xp(e){return{validate:n=>{let t={async:!1};try{let i=e._zod.run({value:n,issues:[]},t);if(!(i instanceof Promise))return B_(i,t)}catch{}return kA(e,n)},vendor:"zod",version:1}}var Eo=_("$ZodString",(e,n)=>{Oe.init(e,n),e._zod.pattern=n.pattern??u_,e._zod.parse=(t,i)=>{if(n.coerce)try{t.value=String(t.value)}catch{}return typeof t.value=="string"||t.issues.push({expected:"string",code:"invalid_type",input:t.value,inst:e}),t}}),Ge=_("$ZodStringFormat",(e,n)=>{Na.init(e,n),Eo.init(e,n)}),V_=_("$ZodGUID",(e,n)=>{n.pattern??(n.pattern=Yv),Ge.init(e,n)}),U_=_("$ZodUUID",(e,n)=>{if(n.version){let i={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[n.version];if(i===void 0)throw new Error(`Invalid UUID version: "${n.version}"`);n.pattern??(n.pattern=fp(i))}else n.pattern??(n.pattern=fp());Ge.init(e,n)}),H_=_("$ZodEmail",(e,n)=>{n.pattern??(n.pattern=Xv),Ge.init(e,n)}),Z_=1,Wc=2;function G_(e){try{return typeof URL<"u"&&typeof URL.canParse=="function"?URL.canParse(e):(new URL(e),!0)}catch{return!1}}function MA(e,n){return!("normalize"in n)&&!("hostname"in n)&&!("protocol"in n)?G_(e)||Wc:AA(e,n)}function AA(e,n){if(!n.normalize&&n.protocol?.source===o_.source&&!/^https?:\/\//i.test(e))return Z_;try{if(typeof URL<"u"){let t=URL;if(typeof t.parse=="function")return t.parse(e)??Wc}return new URL(e)}catch{return Wc}}var OA=/[\t\n\r]/g;function O_(e){return e.replace(OA,"")}function RA(e,n){return n.lastIndex=0,n.test(e.hostname)}function TA(e,n){return n.lastIndex=0,n.test(e.protocol.endsWith(":")?e.protocol.slice(0,-1):e.protocol)}var W_=_("$ZodURL",(e,n)=>{Ge.init(e,n),e._zod.check=t=>{try{let i=t.value.trim(),r=MA(i,n);if(r===Z_){t.issues.push({code:"invalid_format",format:"url",note:"Invalid URL format",input:t.value,inst:e,continue:!n.abort});return}if(r===Wc){t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:e,continue:!n.abort});return}if(r===!0){t.value=O_(i);return}n.hostname&&!RA(r,n.hostname)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:n.hostname.source,input:t.value,inst:e,continue:!n.abort}),n.protocol&&!TA(r,n.protocol)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:n.protocol.source,input:t.value,inst:e,continue:!n.abort}),t.value=n.normalize?r.href:O_(i);return}catch{t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:e,continue:!n.abort})}}}),q_=_("$ZodEmoji",(e,n)=>{n.pattern??(n.pattern=Qv()),Ge.init(e,n)}),K_=_("$ZodNanoID",(e,n)=>{if(n.length!==void 0&&(!Number.isInteger(n.length)||n.length<1))throw new Error(`Invalid nanoid length: ${n.length}`);n.pattern??(n.pattern=n.length===void 0?Wv:qv(n.length)),Ge.init(e,n)}),Y_=_("$ZodCUID",(e,n)=>{n.pattern??(n.pattern=Vv),Ge.init(e,n)}),X_=_("$ZodCUID2",(e,n)=>{n.pattern??(n.pattern=Uv),Ge.init(e,n)}),Q_=_("$ZodULID",(e,n)=>{n.pattern??(n.pattern=Hv),Ge.init(e,n)}),J_=_("$ZodXID",(e,n)=>{n.pattern??(n.pattern=Zv),Ge.init(e,n)}),eb=_("$ZodKSUID",(e,n)=>{n.pattern??(n.pattern=Gv),Ge.init(e,n)}),tb=_("$ZodISODateTime",(e,n)=>{n.pattern??(n.pattern=d_(n)),Ge.init(e,n)}),nb=_("$ZodISODate",(e,n)=>{n.pattern??(n.pattern=c_),Ge.init(e,n)}),ib=_("$ZodISOTime",(e,n)=>{n.pattern??(n.pattern=l_(n)),Ge.init(e,n)}),rb=_("$ZodISODuration",(e,n)=>{n.pattern??(n.pattern=Kv),Ge.init(e,n)}),ob=_("$ZodIPv4",(e,n)=>{n.pattern??(n.pattern=Jv),Ge.init(e,n)}),PA=/^[0-9a-fA-F:.]+$/;function ab(e){return PA.test(e)?G_(`http://[${e}]`):!1}var sb=_("$ZodIPv6",(e,n)=>{n.pattern??(n.pattern=e_),Ge.init(e,n),e._zod.check=t=>{ab(t.value)||t.issues.push({code:"invalid_format",format:"ipv6",input:t.value,inst:e,continue:!n.abort})}});var cb=_("$ZodCIDRv4",(e,n)=>{n.pattern??(n.pattern=t_),Ge.init(e,n)});function NA(e){let n=e.split("/");if(n.length!==2)return!1;let[t,i]=n;if(!i)return!1;let r=Number(i);return`${r}`!==i||r<0||r>128?!1:ab(t)}var lb=_("$ZodCIDRv6",(e,n)=>{n.pattern??(n.pattern=n_),Ge.init(e,n),e._zod.check=t=>{NA(t.value)||t.issues.push({code:"invalid_format",format:"cidrv6",input:t.value,inst:e,continue:!n.abort})}});function db(e){if(e==="")return!0;if(/\s/.test(e)||e.length%4!==0)return!1;try{return atob(e),!0}catch{return!1}}var wp=/^[0-9a-zA-Z+/]*={0,2}$/,ub=_("$ZodBase64",(e,n)=>{n.pattern??(n.pattern=wp),Ge.init(e,n),e._zod.check=t=>{db(t.value)||t.issues.push({code:"invalid_format",format:"base64",input:t.value,inst:e,continue:!n.abort})}}),Kc=/^[A-Za-z0-9_-]*$/;function FA(e){if(!Kc.test(e))return!1;let n=e.replace(/[-_]/g,i=>i==="-"?"+":"/"),t=n.padEnd(Math.ceil(n.length/4)*4,"=");return db(t)}var pb=_("$ZodBase64URL",(e,n)=>{n.pattern??(n.pattern=Kc),Ge.init(e,n),e._zod.check=t=>{FA(t.value)||t.issues.push({code:"invalid_format",format:"base64url",input:t.value,inst:e,continue:!n.abort})}}),mb=_("$ZodE164",(e,n)=>{n.pattern??(n.pattern=a_),Ge.init(e,n)});function zA(e,n=null){try{let t=e.split(".");if(t.length!==3)return!1;let[i]=t;if(!i)return!1;let r=JSON.parse(atob(i));return!("typ"in r&&r?.typ!=="JWT"||!r.alg||n&&(!("alg"in r)||r.alg!==n))}catch{return!1}}var hb=_("$ZodJWT",(e,n)=>{Ge.init(e,n),e._zod.check=t=>{zA(t.value,n.alg)||t.issues.push({code:"invalid_format",format:"jwt",input:t.value,inst:e,continue:!n.abort})}});var Cp=_("$ZodNumber",(e,n)=>{Oe.init(e,n),e._zod.pattern=Ta,e._zod.parse=(t,i)=>{if(n.coerce)try{t.value=Number(t.value)}catch{}let r=t.value;if(typeof r=="number"&&!Number.isNaN(r)&&Number.isFinite(r))return t;let o=typeof r=="number"?Number.isNaN(r)?"NaN":Number.isFinite(r)?void 0:String(r):void 0;return t.issues.push(m({expected:"number",code:"invalid_type",input:r,inst:e},o?{received:o}:{})),t}}),fb=_("$ZodNumberFormat",(e,n)=>{__.init(e,n),Cp.init(e,n)}),Yc=_("$ZodBoolean",(e,n)=>{Oe.init(e,n),e._zod.pattern=m_,e._zod.parse=(t,i)=>{if(n.coerce)try{t.value=!!t.value}catch{}let r=t.value;return typeof r=="boolean"||t.issues.push({expected:"boolean",code:"invalid_type",input:r,inst:e}),t}}),gb=_("$ZodBigInt",(e,n)=>{Oe.init(e,n),e._zod.pattern=p_,e._zod.parse=(t,i)=>{if(n.coerce)try{t.value=BigInt(t.value)}catch{}return typeof t.value=="bigint"||t.issues.push({expected:"bigint",code:"invalid_type",input:t.value,inst:e}),t}});var vb=_("$ZodUndefined",(e,n)=>{Oe.init(e,n),e._zod.pattern=h_,e._zod.values=new Set([void 0]),e._zod.parse=(t,i)=>{let r=t.value;return typeof r>"u"||t.issues.push({expected:"undefined",code:"invalid_type",input:r,inst:e}),t}});var _b=_("$ZodAny",(e,n)=>{Oe.init(e,n),e._zod.parse=t=>t}),bb=_("$ZodUnknown",(e,n)=>{Oe.init(e,n),e._zod.parse=t=>t}),yb=_("$ZodNever",(e,n)=>{Oe.init(e,n),e._zod.parse=(t,i)=>(t.issues.push({expected:"never",code:"invalid_type",input:t.value,inst:e}),t)});var xb=_("$ZodDate",(e,n)=>{Oe.init(e,n),e._zod.parse=(t,i)=>{if(n.coerce)try{t.value=new Date(t.value)}catch{}let r=t.value,o=r instanceof Date;return o&&!Number.isNaN(r.getTime())||t.issues.push(S(m({expected:"date",code:"invalid_type",input:r},o?{received:"Invalid Date"}:{}),{inst:e})),t}});function LA(e,n){let t=Nc(e._zod.def.checks);if(!t.length)return;let i=Math.min(...t.map(o=>o[0])),r=e._zod.parse;e._zod.parse=(o,a)=>{let s=n(o.value);if(s>i&&!a?.skipChecks&&a?.direction!=="backward"){for(let[c,l]of Nc(e._zod.def.checks))if(s>c&&l._zod.def.when(o)){let d=o.issues.length;return l._zod.check(o),o.issues[d].continue=!1,Aa(o.issues,d,e),o}}return r(o,a)}}var $A=e=>Array.isArray(e)?e.length:-1;function R_(e,n,t){e.issues.length&&n.issues.push(...oi(t,e.issues)),n.value[t]=e.value}var wb=_("$ZodArray",(e,n)=>{Oe.init(e,n);let t=Ht.memoizer;t?.attach(e),e._zod.parse=(i,r)=>{let o=i.value;if(!Array.isArray(o))return i.issues.push({expected:"array",code:"invalid_type",input:o,inst:e}),i;i.value=t?t.alloc(e,i,Array(o.length),r):Array(o.length);let a=[],s=r?.abortEarly;for(let c=0;c<o.length;c++){let l=o[c],d=n.element._zod.run({value:l,issues:[]},r);if(d instanceof Promise)a.push(d.then(p=>R_(p,i,c)));else if(R_(d,i,c),s&&d.issues.length!==0&&Sn(d))break}return a.length?Promise.all(a).then(()=>i):i},LA(e,$A)});function qc(e,n,t,i,r,o){let a=t in i,s=o==="optional";if(!(!a&&s&&r==="optional")){if(e.issues.length){if(r!==void 0&&s&&!a)return;n.issues.push(...oi(t,e.issues))}if(!a&&r===void 0){e.issues.length||n.issues.push({code:"invalid_type",expected:"nonoptional",input:void 0,path:[t]});return}e.value===void 0?(a||r==="defaulted"&&!s)&&(n.value[t]=void 0):n.value[t]=e.value}}var jA=[];function Cb(e){let n=Object.keys(e.shape),t=Object.getOwnPropertySymbols(e.shape),i=t.length?t:jA,r=i.length?[...n,...i]:n;for(let a of r)if(!e.shape?.[a]?._zod?.traits?.has("$ZodType"))throw new Error(`Invalid element at key "${String(a)}": expected a Zod schema`);let o=op(e.shape);return S(m({},e),{allKeys:r,symbolKeys:i,keySet:new Set(n),numKeys:n.length,optionalKeys:new Set(o)})}function Sb(e,n,t,i,r,o,a){let s=[],c=r.keySet,l=r.catchall._zod,d=l.def.type,p=l.optin,f=l.optout,h=0;for(let g in n){if(a&&t.issues.length!==h){if(Sn(t,h))break;h=t.issues.length}if(c.has(g))continue;if(g==="__proto__"){d==="never"&&s.push(g);continue}if(d==="never"){s.push(g);continue}let v=l.run({value:n[g],issues:[]},i);v instanceof Promise?e.push(v.then(y=>qc(y,t,g,n,p,f))):qc(v,t,g,n,p,f)}return s.length&&t.issues.push({code:"unrecognized_keys",keys:s,input:n,inst:o,continue:!0}),e.length?Promise.all(e).then(()=>t):t}var BA=_("$ZodObject",(e,n)=>{Oe.init(e,n);let t=Object.getOwnPropertyDescriptor(n,"shape"),i=t?.get?t.get.raw:n.shape??{};if(i){let l=()=>{let d=m({},i);return Object.defineProperty(n,"shape",{value:d}),l.raw=d,d};l.raw=i,Object.defineProperty(n,"shape",{get:l})}let r=xo(()=>Cb(n));de(e,"propValues",l=>{let d=l.def.shape,p={};for(let f in d){let h=d[f]._zod;if(h.values){Object.prototype.hasOwnProperty.call(p,f)||en(p,f,new Set);for(let g of h.values)p[f].add(g);h.optin!==void 0&&p[f].add(void 0)}}return p});let o=mr,a=n.catchall,s,c=Ht.memoizer;c?.attach(e),e._zod.parse=(l,d)=>{s??(s=r.value);let p=l.value;if(!o(p))return l.issues.push({expected:"object",code:"invalid_type",input:p,inst:e}),l;l.value=c?c.alloc(e,l,{},d):{};let f=[],h=s.shape,g=d?.abortEarly,v=l.issues.length;for(let y of s.allKeys){if(g&&l.issues.length!==v){if(Sn(l,v))break;v=l.issues.length}if(y==="__proto__")continue;let I=h[y],F=I._zod.optin,X=I._zod.optout,L=I._zod.run({value:p[y],issues:[]},d);L instanceof Promise?f.push(L.then(w=>qc(w,l,y,p,F,X))):qc(L,l,y,p,F,X)}return a?Sb(f,p,l,d,r.value,e,g===!0):f.length?Promise.all(f).then(()=>l):l}}),Eb=_("$ZodObjectJIT",(e,n)=>{BA.init(e,n);let t=e._zod.parse,i=xo(()=>Cb(n)),r=Ht.memoizer,o=h=>{let g=i.value,v=g.symbolKeys,y=new Uc(["payload","ctx"],{shape:h,inst:e,memo:r,syms:v}),I=w=>`shape[${w}]._zod.run({ value: input[${w}], issues: [] }, ctx)`,F=(w,V)=>`
          let ${w}_ab = false;
          for (let i = 0; i < ${w}.issues.length; i++) {
            const iss = ${w}.issues[i];
            iss.path = iss.path ? [${V}, ...iss.path] : [${V}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${w}_ab = true;
          }
          if (${w}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;y.write("const input = payload.value;");let X=Object.create(null),L=0;for(let w of g.allKeys)X[w]=`key_${L++}`;y.write(r?"const newResult = memo.alloc(inst, payload, {}, ctx);":"const newResult = {};");for(let w of g.allKeys){if(w==="__proto__")continue;let V=X[w],Q=typeof w=="symbol"?`syms[${v.indexOf(w)}]`:tp(w),se=`${Q} in input`,ye=h[w],Se=ye?._zod?.optin,Te=Se!==void 0,we=ye?._zod?.optout==="optional";if(y.write(`const ${V} = ${I(Q)};`),Te&&we){let Pe=Se==="optional"?`${V}_present`:`${V}.value !== undefined || ${V}_present`;y.write(`
        const ${V}_present = ${se};
        if (!${V}.issues.length || ${V}_present) {
          if (${V}.issues.length) {${F(V,Q)}
          }

          if (${Pe}) {
            newResult[${Q}] = ${V}.value;
          }
        }

      `)}else Te?(y.write(`
        if (${V}.issues.length) {${F(V,Q)}
        }
      `),Se==="defaulted"?y.write(`newResult[${Q}] = ${V}.value;`):y.write(`
        if (${V}.value !== undefined || ${se}) {
          newResult[${Q}] = ${V}.value;
        }
      `)):y.write(`
        const ${V}_present = ${se};
        if (${V}.issues.length) {${F(V,Q)}
        }
        if (!${V}_present && !${V}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${Q}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${V}_present) {
          newResult[${Q}] = ${V}.value;
        }

      `)}return y.write("payload.value = newResult;"),y.write("return payload;"),y.compile()},a,s=mr,c=!Ht.jitless,d=c&&ip.value,p=n.catchall,f;e._zod.parse=(h,g)=>{f??(f=i.value);let v=h.value;return s(v)?c&&d&&g?.async===!1&&g.jitless!==!0?(a||(a=o(n.shape)),h=a(h,g),p?Sb([],v,h,g,f,e,g?.abortEarly===!0):h):t(h,g):(h.issues.push({expected:"object",code:"invalid_type",input:v,inst:e}),h)}});function T_(e,n,t,i){for(let o of e)if(o.issues.length===0)return n.value=o.value,n;let r=e.filter(o=>!Sn(o));return r.length===1?(n.value=r[0].value,r[0]):(n.issues.push({code:"invalid_union",input:n.value,inst:t,errors:e.map(o=>o.issues.map(a=>En(a,i,tn())))}),n)}var Sp=_("$ZodUnion",(e,n)=>{Oe.init(e,n),de(e,"optin",i=>i.def.options.some(r=>r._zod.optin==="defaulted")?"defaulted":i.def.options.some(r=>r._zod.optin!==void 0)?"optional":void 0),de(e,"optout",i=>i.def.options.some(r=>r._zod.optout==="optional")?"optional":void 0),de(e,"values",i=>{if(i.def.options.every(r=>r._zod.values))return new Set(i.def.options.flatMap(r=>Array.from(r._zod.values)))}),de(e,"pattern",i=>{if(i.def.options.every(r=>r._zod.pattern)){let r=i.def.options.map(o=>o._zod.pattern);return new RegExp(`^(${r.map(o=>ka(o.source)).join("|")})$`)}});let t=n.options.length===1?n.options[0]._zod.run:null;e._zod.parse=(i,r)=>{if(t)return t(i,r);let o=!1,a=[];for(let s of n.options){let c=s._zod.run({value:i.value,issues:[]},r);if(c instanceof Promise)a.push(c),o=!0;else{if(c.issues.length===0)return c;a.push(c)}}return o?Promise.all(a).then(s=>T_(s,i,e,r)):T_(a,i,e,r)}});function VA(e){let n=new Map;for(let t of e.options){let i=t._zod.propValues?.[e.discriminator];if(!i||i.size===0)throw new Error(`Invalid discriminated union option at index "${e.options.indexOf(t)}"`);for(let r of i)if(n.has(r)){if(r!==void 0)throw new Error(`Duplicate discriminator value "${String(r)}"`);n.set(r,null)}else n.set(r,t)}return n}var Ib=_("$ZodDiscriminatedUnion",(e,n)=>{n.inclusive=!1,Sp.init(e,n);let t=e._zod.parse;de(e,"propValues",r=>{let o={},a=0;for(let s of r.def.options){let c=s._zod.propValues;if(!c||Object.keys(c).length===0)throw new Error(`Invalid discriminated union option at index "${r.def.options.indexOf(s)}"`);c[r.def.discriminator]?.has(void 0)&&a++;for(let[l,d]of Object.entries(c)){Object.prototype.hasOwnProperty.call(o,l)||en(o,l,new Set);for(let p of d)o[l].add(p)}}return!r.def.unionFallback&&a>1&&o[r.def.discriminator]?.delete(void 0),o}),n.options.forEach((r,o)=>{let a=wo(r._zod.def);if(a&&!Object.prototype.hasOwnProperty.call(a,n.discriminator))throw new Error(`Invalid discriminated union option at index "${o}"`)});let i=xo(()=>VA(n));e._zod.parse=(r,o)=>{let a=r.value;if(!mr(a))return r.issues.push({code:"invalid_type",expected:"object",input:a,inst:e}),r;let s=a?.[n.discriminator],c=i.value.get(s);return c&&(s!==void 0||o.direction!=="backward")?c._zod.run(r,o):n.unionFallback||o.direction==="backward"?t(r,o):(r.issues.push({code:"invalid_union",errors:[],note:"No matching discriminator",discriminator:n.discriminator,options:Array.from(i.value.keys()).filter(l=>i.value.get(l)!==null),input:a,path:[n.discriminator],inst:e}),r)}}),Db=_("$ZodIntersection",(e,n)=>{Oe.init(e,n),e._zod.parse=(t,i)=>{let r=t.value,o=n.left._zod.run({value:r,issues:[]},i),a=n.right._zod.run({value:r,issues:[]},i);return o instanceof Promise||a instanceof Promise?Promise.all([o,a]).then(([c,l])=>P_(t,c,l)):P_(t,o,a)}});function yp(e,n){if(e===n)return{valid:!0,data:e};if(e instanceof Date&&n instanceof Date&&+e==+n)return{valid:!0,data:e};if(Ri(e)&&Ri(n)){let t=Object.keys(n),i=Object.keys(e).filter(o=>t.indexOf(o)!==-1),r=m(m({},e),n);Object.prototype.hasOwnProperty.call(r,"__proto__")&&delete r.__proto__;for(let o of i){if(o==="__proto__")continue;let a=yp(e[o],n[o]);if(!a.valid)return{valid:!1,mergeErrorPath:[o,...a.mergeErrorPath]};r[o]=a.data}return{valid:!0,data:r}}if(Array.isArray(e)&&Array.isArray(n)){if(e.length!==n.length)return{valid:!1,mergeErrorPath:[]};let t=[];for(let i=0;i<e.length;i++){let r=e[i],o=n[i],a=yp(r,o);if(!a.valid)return{valid:!1,mergeErrorPath:[i,...a.mergeErrorPath]};t.push(a.data)}return{valid:!0,data:t}}return{valid:!1,mergeErrorPath:[]}}function P_(e,n,t){let i=new Map,r,o=new Map,a=(l,d)=>{let p;if(l.code==="unrecognized_keys"&&!l.path?.length)r??(r=l),p=l.keys;else if(l.code==="invalid_key"&&l.origin==="record"&&l.path?.length===1){let f=String(l.path[0]);o.has(f)||o.set(f,l),p=[f]}else return!1;for(let f of p)i.has(f)||i.set(f,{}),i.get(f)[d]=!0;return!0};for(let l of n.issues)a(l,"l")||e.issues.push(l);for(let l of t.issues)a(l,"r")||e.issues.push(l);let s=[...i].filter(([,l])=>l.l&&l.r).map(([l])=>l);if(s.length){let l=r?s.filter(d=>r.keys.includes(d)):[];l.length&&e.issues.push(S(m({},r),{keys:l}));for(let d of s)!l.includes(d)&&o.has(d)&&e.issues.push(o.get(d))}let c=yp(n.value,t.value);if(!c.valid){if(Sn(e))return e;throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`)}return e.value=c.data,e}var kb=_("$ZodRecord",(e,n)=>{Oe.init(e,n);let t=Ht.memoizer;t?.attach(e),e._zod.parse=(i,r)=>{let o=i.value;if(!Ri(o))return i.issues.push({expected:"record",code:"invalid_type",input:o,inst:e}),i;let a=[],s=n.keyType._zod.values;if(s&&!n.partial){i.value=t?t.alloc(e,i,{},r):{};let c=new Set;for(let d of s)if(typeof d=="string"||typeof d=="number"||typeof d=="symbol"){if(c.add(typeof d=="number"?d.toString():d),d==="__proto__")continue;let p=n.keyType._zod.run({value:d,issues:[]},r);if(p instanceof Promise)throw new Error("Async schemas not supported in object keys currently");if(p.issues.length){i.issues.push({code:"invalid_key",origin:"record",issues:p.issues.map(g=>En(g,r,tn())),input:d,path:[d],inst:e});continue}let f=p.value;if(f==="__proto__")continue;let h=n.valueType._zod.run({value:o[d],issues:[]},r);h instanceof Promise?a.push(h.then(g=>{g.issues.length&&i.issues.push(...oi(d,g.issues)),i.value[f]=g.value})):(h.issues.length&&i.issues.push(...oi(d,h.issues)),i.value[f]=h.value)}let l;for(let d in o)if(!c.has(d))if(n.mode==="loose"){if(d==="__proto__")continue;i.value[d]=o[d]}else l=l??[],l.push(d);l&&l.length>0&&i.issues.push({code:"unrecognized_keys",input:o,inst:e,keys:l,continue:!0})}else{i.value=t?t.alloc(e,i,{},r):{};let c;for(let l of Reflect.ownKeys(o)){if(l==="__proto__"||!Object.prototype.propertyIsEnumerable.call(o,l))continue;let d=n.keyType._zod.run({value:l,issues:[]},r);if(d instanceof Promise)throw new Error("Async schemas not supported in object keys currently");if(typeof l=="string"&&Ta.test(l)&&d.issues.length){let g=n.keyType._zod.run({value:Number(l),issues:[]},r);if(g instanceof Promise)throw new Error("Async schemas not supported in object keys currently");g.issues.length===0&&(d=g)}if(d.issues.length){n.mode==="loose"?i.value[l]=o[l]:s?(c=c??[],c.push(l)):i.issues.push({code:"invalid_key",origin:"record",issues:d.issues.map(g=>En(g,r,tn())),input:l,path:[l],inst:e});continue}let f=d.value;if(f==="__proto__")continue;let h=n.valueType._zod.run({value:o[l],issues:[]},r);h instanceof Promise?a.push(h.then(g=>{g.issues.length&&i.issues.push(...oi(l,g.issues)),i.value[f]=g.value})):(h.issues.length&&i.issues.push(...oi(l,h.issues)),i.value[f]=h.value)}c&&c.length>0&&i.issues.push({code:"unrecognized_keys",input:o,inst:e,keys:c,continue:!0})}return a.length?Promise.all(a).then(()=>i):i}});var Mb=_("$ZodEnum",(e,n)=>{Oe.init(e,n);let t=bo(n.entries),i=new Set(t);e._zod.values=i,de(e,"pattern",r=>{let o=bo(r.def.entries).filter(a=>rp.has(typeof a));return new RegExp(o.length?`^(${o.map(a=>ri(a.toString())).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(r,o)=>{let a=r.value;return i.has(a)||r.issues.push({code:"invalid_value",values:t,input:a,inst:e}),r}}),Ab=_("$ZodLiteral",(e,n)=>{Oe.init(e,n);let t=new Set(n.values);e._zod.values=t,de(e,"pattern",i=>{let r=i.def.values;return new RegExp(r.length?`^(${r.map(o=>typeof o=="string"?ri(o):o?ri(o.toString()):String(o)).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(i,r)=>{let o=i.value;return t.has(o)||i.issues.push({code:"invalid_value",values:n.values,input:o,inst:e}),i}});var Ob=_("$ZodTransform",(e,n)=>{Oe.init(e,n),e._zod.optin="optional",Ht.memoizer?.guard(e),e._zod.parse=(t,i)=>{if(i.direction==="backward")throw new So(e.constructor.name);let r=n.transform(t.value,t);if(i.async)return(r instanceof Promise?r:Promise.resolve(r)).then(a=>(t.value=a,t));if(r instanceof Promise)throw new In;return t.value=r,t}});function N_(e,n){return e.value=n.issues.length?void 0:n.value,e}var Ep=_("$ZodOptional",(e,n)=>{Oe.init(e,n),de(e,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),e._zod.optout="optional",de(e,"values",t=>{let i=t.def.innerType._zod.values;return i?new Set([...i,void 0]):void 0}),de(e,"pattern",t=>{let i=t.def.innerType._zod.pattern;return i?new RegExp(`^(${ka(i.source)})?$`):void 0}),e._zod.parse=(t,i)=>{if(t.value===void 0){if(n.innerType._zod.optin!=="defaulted")return t;let r=n.innerType._zod.run({value:t.value,issues:[]},i);return r instanceof Promise?r.then(o=>N_(t,o)):N_(t,r)}return n.innerType._zod.run(t,i)}}),Rb=_("$ZodExactOptional",(e,n)=>{Ep.init(e,n),de(e,"values",t=>t.def.innerType._zod.values),de(e,"pattern",t=>t.def.innerType._zod.pattern),e._zod.parse=(t,i)=>n.innerType._zod.run(t,i)}),Tb=_("$ZodNullable",(e,n)=>{Oe.init(e,n),de(e,"optin",t=>t.def.innerType._zod.optin),de(e,"optout",t=>t.def.innerType._zod.optout),de(e,"pattern",t=>{let i=t.def.innerType._zod.pattern;return i?new RegExp(`^(${ka(i.source)}|null)$`):void 0}),de(e,"values",t=>t.def.innerType._zod.values?new Set([...t.def.innerType._zod.values,null]):void 0),e._zod.parse=(t,i)=>t.value===null?t:n.innerType._zod.run(t,i)}),Pb=_("$ZodDefault",(e,n)=>{Oe.init(e,n),e._zod.optin="defaulted",de(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,i)=>{if(i.direction==="backward")return n.innerType._zod.run(t,i);if(t.value===void 0)return t.value=n.defaultValue,t;let r=n.innerType._zod.run(t,i);return r instanceof Promise?r.then(o=>F_(o,n)):F_(r,n)}});function F_(e,n){return e.value===void 0&&(e.value=n.defaultValue),e}var Nb=_("$ZodPrefault",(e,n)=>{Oe.init(e,n),e._zod.optin="defaulted",de(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,i)=>(i.direction==="backward"||t.value===void 0&&(t.value=n.defaultValue),n.innerType._zod.run(t,i))}),Fb=_("$ZodNonOptional",(e,n)=>{Oe.init(e,n),de(e,"values",t=>{let i=t.def.innerType._zod.values;return i?new Set([...i].filter(r=>r!==void 0)):void 0}),e._zod.parse=(t,i)=>{let r=n.innerType._zod.run(t,i);return r instanceof Promise?r.then(o=>z_(o,e)):z_(r,e)}});function z_(e,n){return!e.issues.length&&e.value===void 0&&e.issues.push({code:"invalid_type",expected:"nonoptional",input:e.value,inst:n}),e}function L_(e,n,t,i){return n.issues.length?(e.value=t.catchValue(S(m({},n),{value:e.value,error:{issues:n.issues.map(r=>En(r,i,tn()))},input:e.value})),e):(e.value=n.value,n.memo&&(e.memo=!0),e)}var zb=_("$ZodCatch",(e,n)=>{Oe.init(e,n),de(e,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),de(e,"optout",t=>t.def.innerType._zod.optout),de(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,i)=>{if(i.direction==="backward")return n.innerType._zod.run(t,i);let r=n.innerType._zod.run({value:t.value,issues:[]},i);return r instanceof Promise?r.then(o=>L_(t,o,n,i)):L_(t,r,n,i)}});var Ip=_("$ZodPipe",(e,n)=>{Oe.init(e,n),de(e,"values",t=>t.def.in._zod.values),de(e,"optin",t=>t.def.in._zod.optin),de(e,"optout",t=>t.def.out._zod.optout),de(e,"propValues",t=>t.def.in._zod.propValues),e._zod.parse=(t,i)=>{if(i.direction==="backward"){let o=n.out._zod.run(t,i);return o instanceof Promise?o.then(a=>Hc(a,n.in,i)):Hc(o,n.in,i)}let r=n.in._zod.run(t,i);return r instanceof Promise?r.then(o=>Hc(o,n.out,i)):Hc(r,n.out,i)}});function Hc(e,n,t){return e.issues.some(i=>i.code!=="unrecognized_keys")?(e.aborted=!0,e):n._zod.run({value:e.value,issues:e.issues},t)}var Xc=_("$ZodCodec",(e,n)=>{Oe.init(e,n),de(e,"values",t=>t.def.in._zod.values),de(e,"optin",t=>t.def.in._zod.optin),de(e,"optout",t=>t.def.out._zod.optout),de(e,"propValues",t=>t.def.in._zod.propValues),e._zod.parse=(t,i)=>{if((i.direction||"forward")==="forward"){let o=n.in._zod.run(t,i);return o instanceof Promise?o.then(a=>Zc(a,n,i)):Zc(o,n,i)}else{let o=n.out._zod.run(t,i);return o instanceof Promise?o.then(a=>Zc(a,n,i)):Zc(o,n,i)}}});function Zc(e,n,t){if(e.issues.length)return e.aborted=!0,e;if((t.direction||"forward")==="forward"){let r=n.transform(e.value,e);return r instanceof Promise?r.then(o=>Gc(e,o,n.out,t)):Gc(e,r,n.out,t)}else{let r=n.reverseTransform(e.value,e);return r instanceof Promise?r.then(o=>Gc(e,o,n.in,t)):Gc(e,r,n.in,t)}}function Gc(e,n,t,i){return e.issues.length?(e.aborted=!0,e):t._zod.run({value:n,issues:e.issues},i)}var Lb=_("$ZodPreprocess",(e,n)=>{Ip.init(e,n)}),$b=_("$ZodReadonly",(e,n)=>{Oe.init(e,n),de(e,"propValues",t=>t.def.innerType._zod.propValues),de(e,"values",t=>t.def.innerType._zod.values),de(e,"optin",t=>t.def.innerType?._zod?.optin),de(e,"optout",t=>t.def.innerType?._zod?.optout),e._zod.parse=(t,i)=>{if(i.direction==="backward")return n.innerType._zod.run(t,i);let r=n.innerType._zod.run(t,i);return r instanceof Promise?r.then($_):$_(r)}});function $_(e){return e.memo||(e.value=Object.freeze(e.value)),e}var jb=_("$ZodLazy",(e,n)=>{Oe.init(e,n),ep(e._zod,"innerType",()=>{let t=n;return t._cachedInner||(t._cachedInner=n.getter()),t._cachedInner}),de(e,"pattern",t=>t.innerType?._zod?.pattern),de(e,"propValues",t=>t.innerType?._zod?.propValues),de(e,"optin",t=>t.innerType?._zod?.optin??void 0),de(e,"optout",t=>t.innerType?._zod?.optout??void 0),e._zod.parse=(t,i)=>e._zod.innerType._zod.run(t,i)}),Bb=_("$ZodCustom",(e,n)=>{xt.init(e,n),Oe.init(e,n),e._zod.parse=(t,i)=>t,e._zod.check=t=>{let i=t.value,r=n.fn(i);if(r instanceof Promise)return r.then(o=>j_(o,t,i,e));j_(r,t,i,e)}});function j_(e,n,t,i){if(!e){let r={code:"custom",input:t,inst:i,path:[...i._zod.def.path??[]],continue:!i._zod.def.abort};i._zod.def.params&&(r.params=i._zod.def.params),n.issues.push(Co(r))}}var kp=class extends Error{constructor(){super("Cannot parse a reference cycle that closes through a transform"),this.name="ZodCyclicError"}},Mp="~memo",Vb=[];function Ub(e){return e!==null&&typeof e=="object"}function Dp(e){return e.map(n=>n.path?S(m({},n),{path:n.path.slice()}):m({},n))}var Hb=new WeakMap,Fa=0,el=1,za=2;function tl(e,n,t){let i=Hb.get(e);if(i!==void 0)return i?za:Fa;if(n.has(e))return za;n.add(e);let r=Fa,o=d=>{if(r!==za&&d?._zod){let p=tl(d,n,t);p>r&&(r=p)}},a=(d,p)=>{let f=Fa;for(let h of Reflect.ownKeys(d)){let g=Object.getOwnPropertyDescriptor(d,h);if(p&&!g.enumerable)continue;let v=g.get?el:g.value?._zod?tl(g.value,n,t):Fa;v>f&&(f=v)}return f},s=d=>{d>r&&(r=d)},c=e._zod.def,l=c.type;switch(l){case"object":{let d=wo(c);s(d?a(d,!0):el),o(c.catchall);break}case"array":o(c.element);break;case"tuple":for(let d of c.items)o(d);o(c.rest);break;case"record":case"map":o(c.keyType),o(c.valueType);break;case"set":o(c.valueType);break;case"union":for(let d of c.options)o(d);break;case"intersection":o(c.left),o(c.right);break;case"optional":case"nullable":case"default":case"prefault":case"catch":case"readonly":case"nonoptional":case"promise":case"success":o(c.innerType);break;case"pipe":o(c.in),o(c.out);break;case"function":o(c.input),o(c.output);break;case"lazy":{let d=c._cachedInner??(t?e._zod.innerType:void 0);s(d?tl(d,n,!1):el);break}case"template_literal":case"string":case"number":case"int":case"boolean":case"bigint":case"symbol":case"undefined":case"null":case"void":case"never":case"any":case"unknown":case"date":case"nan":case"enum":case"literal":case"file":case"transform":case"custom":break;default:for(let d in c){let p=Object.getOwnPropertyDescriptor(c,d);if(!p||p.get)continue;let f=p.value;if(!(!f||typeof f!="object")){if(f._zod)o(f);else if(Array.isArray(f))for(let h of f)o(h)}}}return n.delete(e),HA(e,r)}function HA(e,n){return n!==el&&Hb.set(e,n===za),n}function ZA(e,n){let t=e.buckets.get(n);return t||(t=new WeakMap,e.buckets.set(n,t)),t}var Qc,Jc=[],GA={alloc(e,n,t){let i=Qc;if(!i)return t;Qc=void 0;let r={value:t,issues:null};return i.set(n.value,r),Jc.push(r),t},guard(e){var n;(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred.push(()=>{let t=e._zod.parse,i=(r,o)=>{if(o.direction!=="backward"&&WA(o,r.value))throw new kp;return t(r,o)};e._zod.parse=i,e._zod.run===t&&(e._zod.run=i)})},attach(e){var n;let t,i=!1,r,o;(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred.push(()=>{let a=e._zod.parse,s=(c,l)=>{if(t===void 0){let I=tl(e,new Set,!1);if(I===Fa)return e._zod.parse=a,e._zod.run===s&&(e._zod.run=a),a(c,l);I===za||i?t=!0:i=!0}let d=c.value;if(!Ub(d))return a(c,l);let p=l[Mp];p||(p={buckets:new WeakMap,backEdges:void 0},l[Mp]=p);let f;r===l?f=o:(f=ZA(p,e),r=l,o=f);let h=f.get(d);if(h)return c.value=h.value,h.issues?h.issues.length&&c.issues.push(...Dp(h.issues)):(c.memo=!0,p.backEdges??(p.backEdges=new WeakSet),p.backEdges.add(h.value)),c;Qc=f;let g=Jc.length,v=a(c,l);Qc=void 0;let y=Jc.length>g?Jc.pop():void 0;return v instanceof Promise?v.then(I=>(y&&(y.issues=I.issues.length?Dp(I.issues):Vb),I)):(y&&(y.issues=v.issues.length?Dp(v.issues):Vb),v)};e._zod.parse=s,e._zod.run===a&&(e._zod.run=s)})}};function Zb(){return GA}function WA(e,n){let t=e[Mp]?.backEdges;return t!==void 0&&Ub(n)&&t.has(n)}var qA=()=>{let e={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"to have"},set:{unit:"items",verb:"to have"},map:{unit:"entries",verb:"to have"}};function n(o){return e[o]??null}let t={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",mac:"MAC address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 number",currency_code:"currency code",credit_card:"credit card number",iban:"IBAN",jwt:"JWT",template_literal:"input"},i={nan:"NaN"};function r(o,a){return o==="number"&&typeof a=="number"&&!Number.isFinite(a)?String(a):i[o]??o}return o=>{switch(o.code){case"invalid_type":{let a=r(o.expected),s=sp(o.input),c=r(s,o.input);return`Invalid input: expected ${a}, received ${c}`}case"invalid_value":return o.values.length===1?`Invalid input: expected ${Rc(o.values[0])}`:`Invalid option: expected one of ${Ac(o.values,"|")}`;case"too_big":{let a=o.exact?"exactly ":o.inclusive?"<=":"<",s=n(o.origin);return s?`Too big: expected ${o.origin??"value"} to have ${a}${o.maximum.toString()} ${s.unit??"elements"}`:`Too big: expected ${o.origin??"value"} to be ${a}${o.maximum.toString()}`}case"too_small":{let a=o.exact?"exactly ":o.inclusive?">=":">",s=n(o.origin);return s?`Too small: expected ${o.origin} to have ${a}${o.minimum.toString()} ${s.unit}`:`Too small: expected ${o.origin} to be ${a}${o.minimum.toString()}`}case"invalid_format":{let a=o;return a.format==="starts_with"?`Invalid string: must start with "${a.prefix}"`:a.format==="ends_with"?`Invalid string: must end with "${a.suffix}"`:a.format==="includes"?`Invalid string: must include "${a.includes}"`:a.format==="regex"?`Invalid string: must match pattern ${a.pattern}`:`Invalid ${t[a.format]??o.format}`}case"not_multiple_of":return`Invalid number: must be a multiple of ${o.divisor}`;case"unrecognized_keys":return`Unrecognized key${o.keys.length>1?"s":""}: ${Ac(o.keys,", ")}`;case"invalid_key":return`Invalid key in ${o.origin}`;case"invalid_union":return o.options&&Array.isArray(o.options)&&o.options.length>0?`Invalid discriminator value. Expected ${o.options.map(s=>`'${s}'`).join(" | ")}`:o.inclusive===!1?"Invalid input: more than one option matched":"Invalid input";case"invalid_element":return`Invalid value in ${o.origin}`;default:return"Invalid input"}}};function Gb(){return{localeError:qA()}}var Wb;var Ap=class{constructor(){this._map=new WeakMap,this._idmap=new Map}add(n,...t){let i=t[0];return this._map.set(n,i),i&&typeof i=="object"&&"id"in i&&this._idmap.set(i.id,n),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(n){let t=this._map.get(n);return t&&typeof t=="object"&&"id"in t&&this._idmap.delete(t.id),this._map.delete(n),this}get(n){let t=n._zod.parent;if(t){let i=m({},this.get(t)??{});delete i.id;let r=m(m({},i),this._map.get(n));return Object.keys(r).length?r:void 0}return this._map.get(n)}has(n){return this._map.has(n)}};function KA(){return new Ap}(Wb=globalThis).__zod_globalRegistry??(Wb.__zod_globalRegistry=KA());var hr=globalThis.__zod_globalRegistry;function nl(e){return e.checks&&(e.checks=[...e.checks]),e}function qb(e,n){return new e(nl(m({type:"string"},B(n))))}function zB(e,n){return new e(nl(m({type:"string",coerce:!0},B(n))))}function Kb(e,n){return new e(m({type:"string",format:"email",check:"string_format",abort:!1},B(n)))}function Yb(e,n){return new e(m({type:"string",format:"guid",check:"string_format",abort:!1},B(n)))}function Xb(e,n){return new e(m({type:"string",format:"uuid",check:"string_format",abort:!1},B(n)))}function Qb(e,n){return new e(m({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v4"},B(n)))}function Jb(e,n){return new e(m({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v6"},B(n)))}function ey(e,n){return new e(m({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v7"},B(n)))}function ty(e,n){return new e(m({type:"string",format:"url",check:"string_format",abort:!1},B(n)))}function ny(e,n){return new e(m({type:"string",format:"emoji",check:"string_format",abort:!1},B(n)))}function iy(e,n){return new e(m({type:"string",format:"nanoid",check:"string_format",abort:!1},B(n)))}function ry(e,n){return new e(m({type:"string",format:"cuid",check:"string_format",abort:!1},B(n)))}function oy(e,n){return new e(m({type:"string",format:"cuid2",check:"string_format",abort:!1},B(n)))}function ay(e,n){return new e(m({type:"string",format:"ulid",check:"string_format",abort:!1},B(n)))}function sy(e,n){return new e(m({type:"string",format:"xid",check:"string_format",abort:!1},B(n)))}function cy(e,n){return new e(m({type:"string",format:"ksuid",check:"string_format",abort:!1},B(n)))}function ly(e,n){return new e(m({type:"string",format:"ipv4",check:"string_format",abort:!1},B(n)))}function dy(e,n){return new e(m({type:"string",format:"ipv6",check:"string_format",abort:!1},B(n)))}function uy(e,n){return new e(m({type:"string",format:"cidrv4",check:"string_format",abort:!1},B(n)))}function py(e,n){return new e(m({type:"string",format:"cidrv6",check:"string_format",abort:!1},B(n)))}function my(e,n){return new e(m({type:"string",format:"base64",check:"string_format",abort:!1},B(n)))}function hy(e,n){return new e(m({type:"string",format:"base64url",check:"string_format",abort:!1},B(n)))}function fy(e,n){return new e(m({type:"string",format:"e164",check:"string_format",abort:!1},B(n)))}function gy(e,n){return new e(m({type:"string",format:"jwt",check:"string_format",abort:!1},B(n)))}function vy(e,n){return new e(m({type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null},B(n)))}function _y(e,n){return new e(m({type:"string",format:"date",check:"string_format"},B(n)))}function by(e,n){return new e(m({type:"string",format:"time",check:"string_format",precision:null},B(n)))}function yy(e,n){return new e(m({type:"string",format:"duration",check:"string_format"},B(n)))}function xy(e,n){return new e(nl(m({type:"number",checks:[]},B(n))))}function LB(e,n){return new e(nl(m({type:"number",coerce:!0,checks:[]},B(n))))}function wy(e,n){return new e(m({type:"number",check:"number_format",abort:!1,format:"safeint"},B(n)))}function Cy(e,n){return new e(m({type:"boolean"},B(n)))}function $B(e,n){return new e(m({type:"boolean",coerce:!0},B(n)))}function jB(e,n){return new e(m({type:"bigint",coerce:!0},B(n)))}function Sy(e,n){return new e(m({type:"undefined"},B(n)))}function Ey(e){return new e({type:"any"})}function Iy(e){return new e({type:"unknown"})}function Dy(e,n){return new e(m({type:"never"},B(n)))}function ky(e,n){return new e(m({type:"date"},B(n)))}function BB(e,n){return new e(m({type:"date",coerce:!0},B(n)))}function Io(e,n){return new _p(S(m({check:"less_than"},B(n)),{value:e,inclusive:!1}))}function ai(e,n){return new _p(S(m({check:"less_than"},B(n)),{value:e,inclusive:!0}))}function Do(e,n){return new bp(S(m({check:"greater_than"},B(n)),{value:e,inclusive:!1}))}function si(e,n){return new bp(S(m({check:"greater_than"},B(n)),{value:e,inclusive:!0}))}function La(e,n){return new v_(S(m({check:"multiple_of"},B(n)),{value:e}))}function il(e,n){return new b_(S(m({check:"max_length"},B(n)),{maximum:e}))}function ko(e,n){return new y_(S(m({check:"min_length"},B(n)),{minimum:e}))}function rl(e,n){return new x_(S(m({check:"length_equals"},B(n)),{length:e}))}function Op(e,n){return new w_(S(m({check:"string_format",format:"regex"},B(n)),{pattern:e}))}function Rp(e){return new C_(m({check:"string_format",format:"lowercase"},B(e)))}function Tp(e){return new S_(m({check:"string_format",format:"uppercase"},B(e)))}function Pp(e,n){return new E_(S(m({check:"string_format",format:"includes"},B(n)),{includes:e}))}function Np(e,n){return new I_(S(m({check:"string_format",format:"starts_with"},B(n)),{prefix:e}))}function Fp(e,n){return new D_(S(m({check:"string_format",format:"ends_with"},B(n)),{suffix:e}))}function Ti(e){return new k_({check:"overwrite",tx:e})}function zp(e){return Ti(n=>n.normalize(e))}function Lp(){return Ti(e=>e.trim())}function $p(){return Ti(e=>e.toLowerCase())}function jp(){return Ti(e=>e.toUpperCase())}function Bp(){return Ti(e=>np(e))}function My(e,n,t){return new e(m({type:"array",element:n},B(t)))}function Ay(e,n,t){return new e(m({type:"custom",check:"custom",fn:n},B(t)))}function Oy(e,n){let t=YA(i=>(i.addIssue=r=>{if(typeof r=="string")i.issues.push(Co(r,i.value,t._zod.def));else{let o=r;o.fatal&&(o.continue=!1),o.code??(o.code="custom"),"input"in o||(o.input=i.value),o.inst??(o.inst=t),o.continue??(o.continue=!t._zod.def.abort),i.issues.push(Co(o))}},e(i.value,i)),n);return t}function YA(e,n){let t=new xt(m({check:"custom"},B(n)));return t._zod.check=e,t}function Ry(e,n){let t=B(n),i=t.truthy??["true","1","yes","on","y","enabled"],r=t.falsy??["false","0","no","off","n","disabled"];t.case!=="sensitive"&&(i=i.map(h=>typeof h=="string"?h.toLowerCase():h),r=r.map(h=>typeof h=="string"?h.toLowerCase():h));let o=new Set(i),a=new Set(r),s=e.Codec??Xc,c=e.Boolean??Yc,l=e.String??Eo,d=new l({type:"string",error:t.error}),p=new c({type:"boolean",error:t.error}),f=new s({type:"pipe",in:d,out:p,transform:(h,g)=>{let v=h;return t.case!=="sensitive"&&(v=v.toLowerCase()),o.has(v)?!0:a.has(v)?!1:(g.issues.push({code:"invalid_value",expected:"stringbool",values:[...o,...a],input:g.value,inst:f,continue:!1}),{})},reverseTransform:(h,g)=>h===!0?i[0]||"true":r[0]||"false",error:t.error});return f._zod.bag.truthy=i,f._zod.bag.falsy=r,f._zod.bag.case=t.case??"insensitive",f}function $a(e,...n){for(let t of n)for(let i of Reflect.ownKeys(t))Object.prototype.propertyIsEnumerable.call(t,i)&&en(e,i,t[i]);return e}function Up(e){let n=e?.target??"draft-2020-12";return n==="draft-4"&&(n="draft-04"),n==="draft-7"&&(n="draft-07"),{processors:e.processors??{},metadataRegistry:e?.metadata??hr,target:n,unrepresentable:e?.unrepresentable??"throw",override:e?.override??(()=>{}),io:e?.io??"output",counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:e?.cycles??"ref",reused:e?.reused??"inline",intersections:[],deferred:[],external:e?.external??void 0}}function fn(e,n,t,i,r){let o=typeof n.unrepresentable=="function"?n.unrepresentable({zodSchema:e,path:i.path,message:r}):n.unrepresentable;if(o==="any")return!1;if(o===void 0||o==="throw")throw new Error(r);return Object.assign(t,o),!0}function tt(e,n,t={path:[],schemaPath:[]}){var i;let r=e._zod.def,o=n.seen.get(e);if(o)return o.count++,t.schemaPath.includes(e)&&(o.cycle=t.path),o.schema;let a={schema:{},count:1,cycle:void 0,path:t.path};n.seen.set(e,a),n.sharedDefsExtractedFor=void 0,n.sharedEmitDoneFor=void 0;let s=e._zod.toJSONSchema?.();if(s)a.schema=s;else{let d=S(m({},t),{schemaPath:[...t.schemaPath,e],path:t.path});if(e._zod.processJSONSchema)e._zod.processJSONSchema(n,a.schema,d);else{let f=a.schema,h=n.processors[r.type];if(!h)throw new Error(`[toJSONSchema]: Non-representable type encountered: ${r.type}`);h(e,n,f,d)}let p=e._zod.parent;p&&(a.ref||(a.ref=p),tt(p,n,d),n.seen.get(p).isParent=!0)}let c=n.metadataRegistry.get(e);return c&&$a(a.schema,c),n.io==="input"&&Nt(e)&&(delete a.schema.examples,delete a.schema.default),n.io==="input"&&"_prefault"in a.schema&&((i=a.schema).default??(i.default=a.schema._prefault)),delete a.schema._prefault,n.seen.get(e).schema}function Ty(e){return e.replace(/~/g,"~0").replace(/\//g,"~1")}function Hp(e,n){let t=e.seen.get(n);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");if(e.external&&e.sharedDefsExtractedFor===e.external)return;let i=new Map;for(let a of e.seen.entries()){let s=e.metadataRegistry.get(a[0])?.id;if(s){let c=i.get(s);if(c&&c!==a[0])throw new Error(`Duplicate schema id "${s}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);i.set(s,a[0])}}let r=a=>{let s=e.target==="draft-2020-12"?"$defs":"definitions";if(e.external){let p=e.external.registry.get(a[0])?.id,f=e.external.uri??(g=>g);if(p)return{ref:f(p)};let h=a[1].defId??a[1].schema.id??`schema${e.counter++}`;return a[1].defId=h,{defId:h,ref:`${f("__shared")}#/${s}/${Ty(h)}`}}let c="#",l=`${c}/${s}/`;if(a[1]===t&&!a[1].schema.id)return{ref:c};let d=a[1].schema.id??`__schema${e.counter++}`;return{defId:d,ref:l+Ty(d)}},o=a=>{if(a[1].schema.$ref)return;let s=a[1],{ref:c,defId:l}=r(a);s.def=m({},s.schema),l&&(s.defId=l);let d=s.schema;for(let p in d)delete d[p];d.$ref=c};if(e.cycles==="throw")for(let a of e.seen.entries()){let s=a[1];if(s.cycle)throw new Error(`Cycle detected: #/${s.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(let a of e.seen.entries()){let s=a[1];if(n===a[0]){o(a);continue}if(e.external){let l=e.external.registry.get(a[0])?.id;if(n!==a[0]&&l){o(a);continue}}if(e.metadataRegistry.get(a[0])?.id){o(a);continue}if(s.cycle){o(a);continue}s.count>1&&e.reused==="ref"&&o(a)}e.external&&(e.sharedDefsExtractedFor=e.external)}function Fy(e){let n=e.anyOf;if(!Array.isArray(n)||n.length===0||e.type!==void 0)return;let t=[];for(let i of n){if(!i||typeof i!="object")return;Fy(i);let r=Object.keys(i);if(r.length!==1||r[0]!=="type")return;let o=i.type;for(let a of Array.isArray(o)?o:[o]){if(typeof a!="string")return;t.includes(a)||t.push(a)}}delete e.anyOf,e.type=t.length===1?t[0]:t}var zy=new Set(["type","properties","required","additionalProperties"]),Py=["oneOf","anyOf"];function Ny(e){let n=e.additionalProperties;return n===void 0||n===!1||typeof n!="object"||n===null?null:Object.keys(n).length?n:null}function Vp(e){let n=[];for(let o of e){if(typeof o!="object"||o.type!=="object")return null;for(let a in o)if(!zy.has(a))return null;n.push(o)}let t={},i=new Set;for(let o of n){for(let a in o.properties){if(Object.prototype.hasOwnProperty.call(t,a))continue;let s=[];for(let l of n){let d=l.properties?.[a]??Ny(l);d!=null&&(s.some(p=>JSON.stringify(p)===JSON.stringify(d))||s.push(d))}let c=s.length===1?s[0]:Vp(s)??{allOf:s};en(t,a,c)}for(let a of o.required??[])i.add(a)}let r={type:"object",properties:t};if(i.size&&(r.required=[...i]),n.every(o=>o.additionalProperties===!1))r.additionalProperties=!1;else{let o=[];for(let a of n){let s=Ny(a);s&&!o.some(c=>JSON.stringify(c)===JSON.stringify(s))&&o.push(s)}o.length===1?r.additionalProperties=o[0]:o.length>1&&(r.additionalProperties={allOf:o})}return r}function XA(e){let n=e.allOf;if(!Array.isArray(n)||n.length<2)return;for(let r of zy)if(r in e)return;let t=n.filter(r=>Py.some(o=>Array.isArray(r[o]))),i=null;if(!t.length)i=Vp(n);else{let r=t[0],o=Py.find(c=>Array.isArray(r[c]));if(Object.keys(r).length!==1)return;let a=n.filter(c=>c!==r),s=r[o].map(c=>Vp([...a,c]));if(s.some(c=>!c))return;i={[o]:s}}i&&(delete e.allOf,$a(e,i))}function Zp(e,n){let t=e.seen.get(n);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");let i=s=>{let c=e.seen.get(s);if(c.ref===null)return;let l=c.def??c.schema,d=m({},l),p=c.ref;if(c.ref=null,p){i(p);let h=e.seen.get(p),g=h.schema;if(g.$ref&&(e.target==="draft-07"||e.target==="draft-04"||e.target==="openapi-3.0")?(l.allOf=l.allOf??[],l.allOf.push(g)):$a(l,g),$a(l,d),s._zod.parent===p)for(let y in l)y==="$ref"||y==="allOf"||y in d||delete l[y];if(g.$ref&&h.def)for(let y in l)y==="$ref"||y==="allOf"||y in h.def&&JSON.stringify(l[y])===JSON.stringify(h.def[y])&&delete l[y]}let f=s._zod.parent;if(f&&f!==p){i(f);let h=e.seen.get(f);if(h?.schema.$ref&&(l.$ref=h.schema.$ref,h.def))for(let g in l)g==="$ref"||g==="allOf"||g in h.def&&JSON.stringify(l[g])===JSON.stringify(h.def[g])&&delete l[g]}e.override({zodSchema:s,jsonSchema:l,path:c.path??[]})};if(!e.external||e.sharedEmitDoneFor!==e.external){for(let s of[...e.seen.entries()].reverse())i(s[0]);if(e.target!=="openapi-3.0")for(let s of e.seen.entries())Fy(s[1].def??s[1].schema);for(let s of e.deferred)s();if(e.intersections.length){let s=new Map;for(let c of e.seen.values())for(let l of[c.schema,c.def]){let d=l?.allOf;if(!Array.isArray(d))continue;let p=s.get(d);p?p.push(l):s.set(d,[l])}for(let c of e.intersections)for(let l of s.get(c)??[])XA(l)}}let r={};if(e.target==="draft-2020-12"?r.$schema="https://json-schema.org/draft/2020-12/schema":e.target==="draft-07"?r.$schema="http://json-schema.org/draft-07/schema#":e.target==="draft-04"?r.$schema="http://json-schema.org/draft-04/schema#":e.target,e.external?.uri){let s=e.external.registry.get(n)?.id;if(!s)throw new Error("Schema is missing an `id` property");r.$id=e.external.uri(s)}$a(r,t.defId?t.schema:t.def??t.schema);let o=e.metadataRegistry.get(n)?.id;o!==void 0&&r.id===o&&delete r.id;let a=e.external?.defs??{};if(!e.external||e.sharedEmitDoneFor!==e.external)for(let s of e.seen.entries()){let c=s[1];c.def&&c.defId&&(c.def.id===c.defId&&delete c.def.id,en(a,c.defId,c.def))}e.external&&(e.sharedEmitDoneFor=e.external),e.external||Object.keys(a).length>0&&(e.target==="draft-2020-12"?r.$defs=a:r.definitions=a);try{let s=JSON.parse(JSON.stringify(r));return Object.defineProperty(s,"~standard",{value:S(m({},n["~standard"]),{jsonSchema:{input:ja(n,"input",e.processors),output:ja(n,"output",e.processors)}}),enumerable:!1,writable:!1}),s}catch{throw new Error("Error converting schema to JSON.")}}function Nt(e,n){let t=n??{seen:new Set};if(t.seen.has(e))return!1;t.seen.add(e);let i=e._zod.def;if(i.type==="transform")return!0;if(i.type==="array")return Nt(i.element,t);if(i.type==="set")return Nt(i.valueType,t);if(i.type==="lazy")return Nt(i.getter(),t);if(i.type==="promise"||i.type==="optional"||i.type==="nonoptional"||i.type==="nullable"||i.type==="readonly"||i.type==="default"||i.type==="prefault"||i.type==="catch")return Nt(i.innerType,t);if(i.type==="intersection")return Nt(i.left,t)||Nt(i.right,t);if(i.type==="record"||i.type==="map")return Nt(i.keyType,t)||Nt(i.valueType,t);if(i.type==="pipe")return e._zod.traits.has("$ZodCodec")?!0:Nt(i.in,t)||Nt(i.out,t);if(i.type==="object"){for(let r in i.shape)if(Nt(i.shape[r],t))return!0;return!1}if(i.type==="union"){for(let r of i.options)if(Nt(r,t))return!0;return!1}if(i.type==="tuple"){for(let r of i.items)if(Nt(r,t))return!0;return!!(i.rest&&Nt(i.rest,t))}return!1}var Ly=(e,n={})=>t=>{let i=Up(S(m({},t),{processors:n}));return tt(e,i),Hp(i,e),Zp(i,e)},ja=(e,n,t={})=>i=>{let{libraryOptions:r,target:o}=i??{},a=Up(S(m({},r??{}),{target:o,io:n,processors:t}));return tt(e,a),Hp(a,e),Zp(a,e)};var Mo=(e,n,t)=>{(e[n]===void 0||t>e[n])&&(e[n]=t)},Ao=(e,n,t)=>{(e[n]===void 0||t<e[n])&&(e[n]=t)},$y=(e,n)=>{Mo(e,"minimum",n),Ao(e,"maximum",n)},Uy=(e,n)=>{e.multipleOf??(e.multipleOf=[]),e.multipleOf.includes(n)||e.multipleOf.push(n)},Hy=(e,n)=>{e.patterns??(e.patterns=new Set),e.patterns.add(n)},Zy=(e,n)=>{e.mime=e.mime?e.mime.filter(t=>n.includes(t)):[...n]},Gy=(e,n)=>{e.format=n,n.includes("int")&&(e.isInt=!0)},jy=(e,n)=>Mo(e,"minimum",n.minimum),By=(e,n)=>Ao(e,"maximum",n.maximum),Vy=e=>(n,t)=>{Gy(n,t.format);let[i,r]=e[t.format];Mo(n,"minimum",i),Ao(n,"maximum",r)},QA={greater_than:(e,n)=>Mo(e,n.inclusive?"minimum":"exclusiveMinimum",n.value),less_than:(e,n)=>Ao(e,n.inclusive?"maximum":"exclusiveMaximum",n.value),multiple_of:(e,n)=>Uy(e,n.value),number_format:Vy(Ma),bigint_format:Vy(Tc),min_length:jy,max_length:By,length_equals:(e,n)=>$y(e,n.length),min_size:jy,max_size:By,size_equals:(e,n)=>$y(e,n.size),string_format:(e,n)=>{Gy(e,n.format),n.pattern&&Hy(e,n.pattern),(n.format==="base64"||n.format==="base64url")&&(e.contentEncoding=n.format),(n.local||n.precision===-1)&&(e.laxFormat=!0)},mime_type:(e,n)=>Zy(e,n.mime)};function wt(e){let n={},t=e._zod.def,i=e._zod.traits.has("$ZodCheck")?[e,...t.checks??[]]:t.checks??[];for(let o of i)QA[o._zod.def.check]?.(n,o._zod.def);let r=e._zod.bag;r.minimum!==void 0&&Mo(n,"minimum",r.minimum),r.exclusiveMinimum!==void 0&&Mo(n,"exclusiveMinimum",r.exclusiveMinimum),r.maximum!==void 0&&Ao(n,"maximum",r.maximum),r.exclusiveMaximum!==void 0&&Ao(n,"exclusiveMaximum",r.exclusiveMaximum),r.multipleOf!==void 0&&Uy(n,r.multipleOf),r.format!==void 0&&(n.format??(n.format=r.format),r.format.includes("int")&&(n.isInt=!0)),r.mime&&Zy(n,r.mime);for(let o of r.patterns??[])Hy(n,o);return n}var JA={guid:"uuid",url:"uri",datetime:"date-time",json_string:"json-string",regex:""},eO=new Map([[wp,i_],[Kc,r_]]),Wy=e=>eO.get(e)??e,qy=(e,n,t,i)=>{let r=t;r.type="string";let{minimum:o,maximum:a,format:s,patterns:c,contentEncoding:l,laxFormat:d}=wt(e);if(typeof o=="number"&&(r.minLength=o),typeof a=="number"&&(r.maxLength=a),s&&(r.format=JA[s]??s,r.format===""&&delete r.format,(s==="time"||d)&&delete r.format),l&&(r.contentEncoding=l),c&&c.size>0){let p=[...c].map(Wy);p.length===1?r.pattern=p[0].source:p.length>1&&(r.allOf=[...p.map(f=>S(m({},n.target==="draft-07"||n.target==="draft-04"||n.target==="openapi-3.0"?{type:"string"}:{}),{pattern:f.source}))])}},Ky=(e,n,t,i)=>{let r=t,{minimum:o,maximum:a,multipleOf:s,exclusiveMaximum:c,exclusiveMinimum:l,isInt:d}=wt(e);r.type=d?"integer":"number";let p=typeof l=="number"&&l>=(o??Number.NEGATIVE_INFINITY),f=typeof c=="number"&&c<=(a??Number.POSITIVE_INFINITY),h=n.target==="draft-04"||n.target==="openapi-3.0";if(p?h?(r.minimum=l,r.exclusiveMinimum=!0):r.exclusiveMinimum=l:typeof o=="number"&&(r.minimum=o),f?h?(r.maximum=c,r.exclusiveMaximum=!0):r.exclusiveMaximum=c:typeof a=="number"&&(r.maximum=a),s){let g=new Set;for(let I of s)Number.isFinite(I)&&I!==0?g.add(Math.abs(I)):fn(e,n,r,i,`A multipleOf divisor of ${I} cannot be represented in JSON Schema`);let[v,...y]=g;v!==void 0&&(r.multipleOf=v),y.length&&(r.allOf=[...r.allOf??[],...y.map(I=>({multipleOf:I}))])}},Yy=(e,n,t,i)=>{t.type="boolean"},Xy=(e,n,t,i)=>{fn(e,n,t,i,"BigInt cannot be represented in JSON Schema")};var Qy=(e,n,t,i)=>{fn(e,n,t,i,"Undefined cannot be represented in JSON Schema")};var Jy=(e,n,t,i)=>{t.not={}},ex=(e,n,t,i)=>{},tx=(e,n,t,i)=>{},nx=(e,n,t,i)=>{fn(e,n,t,i,"Date cannot be represented in JSON Schema")},ix=(e,n,t,i)=>{let r=e._zod.def,o=bo(r.entries);if(o.length===0){t.not={};return}o.every(a=>typeof a=="number")&&(t.type="number"),o.every(a=>typeof a=="string")&&(t.type="string"),t.enum=o},rx=(e,n,t,i)=>{let r=e._zod.def;if(r.values.length===0){t.not={};return}let o=[];for(let a of r.values)if(a===void 0){if(fn(e,n,t,i,"Literal `undefined` cannot be represented in JSON Schema"))return}else if(typeof a=="bigint"){if(fn(e,n,t,i,"BigInt literals cannot be represented in JSON Schema"))return;o.push(Number(a))}else o.push(a);if(o.length!==0)if(o.length===1){let a=o[0];t.type=a===null?"null":typeof a,n.target==="draft-04"||n.target==="openapi-3.0"?t.enum=[a]:t.const=a}else o.every(a=>typeof a=="number")&&(t.type="number"),o.every(a=>typeof a=="string")&&(t.type="string"),o.every(a=>typeof a=="boolean")&&(t.type="boolean"),o.every(a=>a===null)&&(t.type="null"),t.enum=o};var ox=(e,n,t,i)=>{fn(e,n,t,i,"Custom types cannot be represented in JSON Schema")};var ax=(e,n,t,i)=>{fn(e,n,t,i,"Transforms cannot be represented in JSON Schema")};var sx=(e,n,t,i)=>{let r=t,o=e._zod.def,{minimum:a,maximum:s}=wt(e);typeof a=="number"&&(r.minItems=a),typeof s=="number"&&(r.maxItems=s),r.type="array",r.items=tt(o.element,n,S(m({},i),{path:[...i.path,"items"]}))};function ol(e){let n=e._zod.def;return n.type==="pipe"&&n.in._zod.traits.has("$ZodTransform")?ol(n.out):n.type==="catch"?ol(n.innerType):e._zod.optin}var cx=(e,n,t,i)=>{let r=t,o=e._zod.def,a=o.shape;if(Object.getOwnPropertySymbols(a).length&&fn(e,n,r,i,"Symbol keys cannot be represented in JSON Schema"))return;r.type="object",r.properties={};for(let l in a)en(r.properties,l,tt(a[l],n,S(m({},i),{path:[...i.path,"properties",l]})));let c=[];for(let l of Object.keys(a)){let d=o.shape[l];(n.io==="input"?ol(d)===void 0:d._zod.optout===void 0)&&c.push(l)}c.length>0&&(r.required=c),o.catchall?._zod.def.type==="never"?r.additionalProperties=!1:o.catchall?o.catchall&&(r.additionalProperties=tt(o.catchall,n,S(m({},i),{path:[...i.path,"additionalProperties"]}))):n.io==="output"&&(r.additionalProperties=!1)},lx=(e,n,t,i)=>{let r=e._zod.def,o=r.inclusive===!1,a=r.options.map((s,c)=>tt(s,n,S(m({},i),{path:[...i.path,o?"oneOf":"anyOf",c]})));o?t.oneOf=a:t.anyOf=a},dx=(e,n,t,i)=>{let r=e._zod.def,o=tt(r.left,n,S(m({},i),{path:[...i.path,"allOf",0]})),a=tt(r.right,n,S(m({},i),{path:[...i.path,"allOf",1]})),s=l=>"allOf"in l&&Object.keys(l).length===1,c=[...s(o)?o.allOf:[o],...s(a)?a.allOf:[a]];t.allOf=c,n.intersections.push(c)};function Gp(e,n,t){if(n.$ref){if(t.has(n))return n;t.add(n);let v=e.get(n)?.def;if(!v)return n;let y=Gp(e,v,t);return y===v?n:y}for(let v of["anyOf","oneOf"]){let y=n[v];if(!Array.isArray(y))continue;let I=y.map(F=>Gp(e,F,t));I.some((F,X)=>F!==y[X])&&(n=S(m({},n),{[v]:I}))}let i=Array.isArray(n.type)?n.type:[n.type],r=!i.includes("string")&&i.some(v=>v==="number"||v==="integer"),o=n.enum??(n.const!==void 0?[n.const]:void 0);if(!r&&!o?.some(v=>typeof v=="number"))return n;let g=n,{minimum:a,maximum:s,exclusiveMinimum:c,exclusiveMaximum:l,multipleOf:d,format:p,id:f}=g,h=Os(g,["minimum","maximum","exclusiveMinimum","exclusiveMaximum","multipleOf","format","id"]);return h.enum?h.enum=h.enum.map(v=>typeof v=="number"?String(v):v):typeof h.const=="number"&&(h.const=String(h.const)),r&&(h.type="string",o||(h.pattern=(i.includes("number")?Ta:gp).source)),h}var Wp=new WeakMap;function tO(e){let n=new Map;for(let i of e.seen.values())i.def&&!n.has(i.schema)&&n.set(i.schema,i);let t=new Map;for(let i of Wp.get(e)??[]){let r=e.seen.get(i),o=(r?.def??r?.schema)?.propertyNames;if(!o||o===!0||t.has(o))continue;let a=Gp(n,o,new Set);a!==o&&t.set(o,a)}if(t.size)for(let i of e.seen.values())for(let r of[i.schema,i.def]){let o=r&&t.get(r.propertyNames);o&&(r.propertyNames=o)}}var ux=(e,n,t,i)=>{let r=t,o=e._zod.def;r.type="object";let a=o.keyType,s=wt(a).patterns;if(o.mode==="loose"&&s&&s.size>0){let d=tt(o.valueType,n,S(m({},i),{path:[...i.path,"patternProperties","*"]}));r.patternProperties={};for(let p of s)en(r.patternProperties,Wy(p).source,d)}else{if(n.target==="draft-07"||n.target==="draft-2020-12"){r.propertyNames=tt(o.keyType,n,S(m({},i),{path:[...i.path,"propertyNames"]}));let d=Wp.get(n);d||(d=[],Wp.set(n,d),n.deferred.push(()=>tO(n))),d.push(e)}r.additionalProperties=tt(o.valueType,n,S(m({},i),{path:[...i.path,"additionalProperties"]}))}let c=a._zod.values,l=n.io==="input"&&ol(o.valueType)!==void 0;if(c&&!o.partial&&!l){let d=[...c].filter(p=>typeof p=="string"||typeof p=="number");d.length>0&&(r.required=d.map(String))}},px=(e,n,t,i)=>{let r=e._zod.def,o=tt(r.innerType,n,i),a=n.seen.get(e);n.target==="openapi-3.0"?(a.ref=r.innerType,t.nullable=!0):t.anyOf=[o,{type:"null"}]},mx=(e,n,t,i)=>{let r=e._zod.def;tt(r.innerType,n,i);let o=n.seen.get(e);o.ref=r.innerType},qp=Symbol();function hx(e,n,t,i,r){let o=!1,a=JSON.stringify(e,(s,c)=>typeof c!="bigint"?c:(o=!0,null));return o?(fn(n,t,i,r,"BigInt defaults cannot be represented in JSON Schema"),qp):JSON.parse(a)}var fx=(e,n,t,i)=>{let r=e._zod.def;tt(r.innerType,n,i);let o=n.seen.get(e);o.ref=r.innerType;let a=hx(r.defaultValue,e,n,t,i);a!==qp&&(t.default=a)},gx=(e,n,t,i)=>{let r=e._zod.def;tt(r.innerType,n,i);let o=n.seen.get(e);if(o.ref=r.innerType,n.io!=="input")return;let a=hx(r.defaultValue,e,n,t,i);a!==qp&&(t._prefault=a)},vx=(e,n,t,i)=>{let r=e._zod.def;tt(r.innerType,n,i);let o=n.seen.get(e);o.ref=r.innerType;let a;try{a=r.catchValue(void 0)}catch{fn(e,n,t,i,"Dynamic catch values are not supported in JSON Schema");return}t.default=a},_x=(e,n,t,i)=>{let r=e._zod.def,o=r.in._zod.traits.has("$ZodTransform"),a=n.io==="input"?o?r.out:r.in:r.out;tt(a,n,i);let s=n.seen.get(e);s.ref=a},bx=(e,n,t,i)=>{let r=e._zod.def;tt(r.innerType,n,i);let o=n.seen.get(e);o.ref=r.innerType,t.readOnly=!0};var Kp=(e,n,t,i)=>{let r=e._zod.def;tt(r.innerType,n,i);let o=n.seen.get(e);o.ref=r.innerType},yx=(e,n,t,i)=>{let r=e._zod.innerType;tt(r,n,i);let o=n.seen.get(e);o.ref=r};var xx=new WeakSet([Object.prototype,Error.prototype]);function al(e,n,t){Object.defineProperty(e,n,{configurable:!0,enumerable:!1,get(){let i=t(this);return Object.defineProperty(this,n,{value:i,configurable:!0,writable:!0}),i},set(i){Object.defineProperty(this,n,{value:i,configurable:!0,writable:!0})}})}var wx=(e,n)=>{Av.init(e,n),e.name="ZodError";let t=Object.getPrototypeOf(e);xx.has(t)||(xx.add(t),al(t,"format",i=>r=>Rv(i,r)),al(t,"flatten",i=>r=>Ov(i,r)),al(t,"addIssue",i=>r=>{i.issues.push(r),i.message=JSON.stringify(i.issues,yo,2)}),al(t,"addIssues",i=>r=>{i.issues.push(...r),i.message=JSON.stringify(i.issues,yo,2)}),Object.defineProperty(t,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},Cx=_("ZodError",wx),nn=_("ZodError",wx,void 0,{Parent:Error});var Sx=Lc(nn),Ex=$c(nn),Ix=jc(nn),Dx=Bc(nn),kx=Pv(nn),Mx=Nv(nn),Ax=Fv(nn),Ox=zv(nn),Rx=Lv(nn),Tx=$v(nn),Px=jv(nn),Nx=Bv(nn);function dO(){Ht.localeError||tn(Gb())}function cl(){Ht.memoizer||tn({memoizer:Zb()})}var je=_("ZodType",(e,n)=>(dO(),Oe.init(e,n),e.def=n,e.type=n.type,e),{check(...e){let n=this.def;return this.clone(K.mergeDefs(n,{checks:[...n.checks??[],...e.map(t=>typeof t=="function"?{_zod:{check:t,def:{check:"custom"},onattach:[]}}:t)]}),{parent:!0})},with(...e){return this.check(...e)},clone(e,n){return Cn(this,e,n)},brand(){return this},register(e,n){return e.add(this,n),this},refine(e,n){return this.check(lR(e,n))},superRefine(e,n){return this.check(dR(e,n))},overwrite(e){return this.check(Ti(e))},optional(){return Lx(this)},exactOptional(){return qO(this)},nullable(){return $x(this)},nullish(){return Lx($x(this))},nonoptional(e){return eR(this,e)},array(){return BO(this)},or(e){return li([this,e])},and(e){return ZO(this,e)},transform(e){return jx(this,Wx(e))},default(e){return XO(this,e)},prefault(e){return JO(this,e)},catch(e){return nR(this,e)},pipe(e){return jx(this,e)},readonly(){return aR(this)},describe(e){let n=this.clone();return hr.add(n,{description:e}),n},meta(...e){if(e.length===0)return hr.get(this);let n=this.clone();return hr.add(n,e[0]),n},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(e,...n){return n.length===0?e(this):e(this,...n)},get"~standard"(){return K.hide(this,"~standard",S(m({},xp(this)),{jsonSchema:{input:ja(this,"input"),output:ja(this,"output")}}))},set"~standard"(e){K.own(this,"~standard",e)},parse:function e(n,t){return Sx(this,n,t,{callee:e})},parseAsync:async function e(n,t){return await Ex(this,n,t,{callee:e})},safeParse(e,n){return Ix(this,e,n)},async safeParseAsync(e,n){return Dx(this,e,n)},get spa(){return this?.safeParseAsync},set spa(e){K.own(this,"spa",e)},validate(e,n){return pp(this,e,n)},validateAsync(e,n){return mp(this,e,n)},encode:function e(n,t){return kx(this,n,t,{callee:e})},decode:function e(n,t){return Mx(this,n,t,{callee:e})},encodeAsync:async function e(n,t){return await Ax(this,n,t,{callee:e})},decodeAsync:async function e(n,t){return await Ox(this,n,t,{callee:e})},safeEncode(e,n){return Rx(this,e,n)},safeDecode(e,n){return Tx(this,e,n)},async safeEncodeAsync(e,n){return Px(this,e,n)},async safeDecodeAsync(e,n){return Nx(this,e,n)},toJSONSchema(e){return Ly(this,{})(e)},get description(){return hr.get(this)?.description},get _def(){return this._zod.def}}),Bx=_("_ZodString",(e,n)=>{Eo.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>qy(e,t,i,r)},K.derived({format:e=>wt(e).format??null,minLength:e=>wt(e).minimum??null,maxLength:e=>wt(e).maximum??null},{regex(...e){return this.check(Op(...e))},includes(...e){return this.check(Pp(...e))},startsWith(...e){return this.check(Np(...e))},endsWith(...e){return this.check(Fp(...e))},min(...e){return this.check(ko(...e))},max(...e){return this.check(il(...e))},length(...e){return this.check(rl(...e))},nonempty(...e){return this.check(ko(1,...e))},lowercase(e){return this.check(Rp(e))},uppercase(e){return this.check(Tp(e))},trim(){return this.check(Lp())},normalize(...e){return this.check(zp(...e))},toLowerCase(){return this.check($p())},toUpperCase(){return this.check(jp())},slugify(){return this.check(Bp())}})),Vx=_("ZodString",(e,n)=>{Eo.init(e,n),Bx.init(e,n)},{email(e){return this.check(Kb(fO,e))},url(e){return this.check(ty(vO,e))},jwt(e){return this.check(gy(RO,e))},emoji(e){return this.check(ny(_O,e))},guid(e){return this.check(Yb(gO,e))},uuid(e){return this.check(Xb(sl,e))},uuidv4(e){return this.check(Qb(sl,e))},uuidv6(e){return this.check(Jb(sl,e))},uuidv7(e){return this.check(ey(sl,e))},nanoid(e){return this.check(iy(bO,e))},cuid(e){return this.check(ry(yO,e))},cuid2(e){return this.check(oy(xO,e))},ulid(e){return this.check(ay(wO,e))},base64(e){return this.check(my(MO,e))},base64url(e){return this.check(hy(AO,e))},xid(e){return this.check(sy(CO,e))},ksuid(e){return this.check(cy(SO,e))},ipv4(e){return this.check(ly(EO,e))},ipv6(e){return this.check(dy(IO,e))},cidrv4(e){return this.check(uy(DO,e))},cidrv6(e){return this.check(py(kO,e))},e164(e){return this.check(fy(OO,e))},datetime(e){return this.check(vy(uO,e))},date(e){return this.check(_y(pO,e))},time(e){return this.check(by(mO,e))},duration(e){return this.check(yy(hO,e))}});function Re(e){return qb(Vx,e)}var Ke=_("ZodStringFormat",(e,n)=>{Ge.init(e,n),Bx.init(e,n)}),uO=_("ZodISODateTime",(e,n)=>{tb.init(e,n),Ke.init(e,n)}),pO=_("ZodISODate",(e,n)=>{nb.init(e,n),Ke.init(e,n)}),mO=_("ZodISOTime",(e,n)=>{ib.init(e,n),Ke.init(e,n)}),hO=_("ZodISODuration",(e,n)=>{rb.init(e,n),Ke.init(e,n)}),fO=_("ZodEmail",(e,n)=>{H_.init(e,n),Ke.init(e,n)});var gO=_("ZodGUID",(e,n)=>{V_.init(e,n),Ke.init(e,n)});var sl=_("ZodUUID",(e,n)=>{U_.init(e,n),Ke.init(e,n)});var vO=_("ZodURL",(e,n)=>{W_.init(e,n),Ke.init(e,n)});var _O=_("ZodEmoji",(e,n)=>{q_.init(e,n),Ke.init(e,n)});var bO=_("ZodNanoID",(e,n)=>{K_.init(e,n),Ke.init(e,n)});var yO=_("ZodCUID",(e,n)=>{Y_.init(e,n),Ke.init(e,n)});var xO=_("ZodCUID2",(e,n)=>{X_.init(e,n),Ke.init(e,n)});var wO=_("ZodULID",(e,n)=>{Q_.init(e,n),Ke.init(e,n)});var CO=_("ZodXID",(e,n)=>{J_.init(e,n),Ke.init(e,n)});var SO=_("ZodKSUID",(e,n)=>{eb.init(e,n),Ke.init(e,n)});var EO=_("ZodIPv4",(e,n)=>{ob.init(e,n),Ke.init(e,n)});var IO=_("ZodIPv6",(e,n)=>{sb.init(e,n),Ke.init(e,n)});var DO=_("ZodCIDRv4",(e,n)=>{cb.init(e,n),Ke.init(e,n)});var kO=_("ZodCIDRv6",(e,n)=>{lb.init(e,n),Ke.init(e,n)});var MO=_("ZodBase64",(e,n)=>{ub.init(e,n),Ke.init(e,n)});var AO=_("ZodBase64URL",(e,n)=>{pb.init(e,n),Ke.init(e,n)});var OO=_("ZodE164",(e,n)=>{mb.init(e,n),Ke.init(e,n)});var RO=_("ZodJWT",(e,n)=>{hb.init(e,n),Ke.init(e,n)});var Ux=_("ZodNumber",(e,n)=>{Cp.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>Ky(e,t,i,r),e.isFinite=!0},K.derived({minValue:e=>{let{minimum:n,exclusiveMinimum:t}=wt(e);return Math.max(n??Number.NEGATIVE_INFINITY,t??Number.NEGATIVE_INFINITY)},maxValue:e=>{let{maximum:n,exclusiveMaximum:t}=wt(e);return Math.min(n??Number.POSITIVE_INFINITY,t??Number.POSITIVE_INFINITY)},isInt:e=>{let{isInt:n,multipleOf:t}=wt(e);return!!n||!!t?.some(Number.isSafeInteger)},format:e=>wt(e).format??null},{gt(e,n){return this.check(Do(e,n))},gte(e,n){return this.check(si(e,n))},min(e,n){return this.check(si(e,n))},lt(e,n){return this.check(Io(e,n))},lte(e,n){return this.check(ai(e,n))},max(e,n){return this.check(ai(e,n))},int(e){return this.check(Fx(e))},safe(e){return this.check(Fx(e))},positive(e){return this.check(Do(0,e))},nonnegative(e){return this.check(si(0,e))},negative(e){return this.check(Io(0,e))},nonpositive(e){return this.check(ai(0,e))},multipleOf(e,n){return this.check(La(e,n))},step(e,n){return this.check(La(e,n))},finite(){return this}}));function y2(e){return xy(Ux,e)}var TO=_("ZodNumberFormat",(e,n)=>{fb.init(e,n),Ux.init(e,n)});function Fx(e){return wy(TO,e)}var Hx=_("ZodBoolean",(e,n)=>{Yc.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>Yy(e,t,i,r)});function ci(e){return Cy(Hx,e)}var x2=_("ZodBigInt",(e,n)=>{gb.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>Xy(e,t,i,r)},K.derived({minValue:e=>wt(e).minimum??null,maxValue:e=>wt(e).maximum??null,format:e=>wt(e).format??null},{gte(e,n){return this.check(si(e,n))},min(e,n){return this.check(si(e,n))},gt(e,n){return this.check(Do(e,n))},lt(e,n){return this.check(Io(e,n))},lte(e,n){return this.check(ai(e,n))},max(e,n){return this.check(ai(e,n))},positive(e){return this.check(Do(BigInt(0),e))},negative(e){return this.check(Io(BigInt(0),e))},nonpositive(e){return this.check(ai(BigInt(0),e))},nonnegative(e){return this.check(si(BigInt(0),e))},multipleOf(e,n){return this.check(La(e,n))}}));var PO=_("ZodUndefined",(e,n)=>{vb.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>Qy(e,t,i,r)});function w2(e){return Sy(PO,e)}var NO=_("ZodAny",(e,n)=>{_b.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>ex(e,t,i,r)});function Jp(){return Ey(NO)}var FO=_("ZodUnknown",(e,n)=>{bb.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>tx(e,t,i,r)});function zx(){return Iy(FO)}var zO=_("ZodNever",(e,n)=>{yb.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>Jy(e,t,i,r)});function LO(e){return Dy(zO,e)}var $O=_("ZodDate",(e,n)=>{xb.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>nx(e,t,i,r),e.min=(t,i)=>e.check(si(t,i)),e.max=(t,i)=>e.check(ai(t,i))},K.derived({minDate:e=>{let{minimum:n}=wt(e);return n?new Date(n):null},maxDate:e=>{let{maximum:n}=wt(e);return n?new Date(n):null}},{}));function C2(e){return ky($O,e)}var jO=_("ZodArray",(e,n)=>{cl(),wb.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>sx(e,t,i,r),e.element=n.element},{min(e,n){return this.check(ko(e,n))},nonempty(e){return this.check(ko(1,e))},max(e,n){return this.check(il(e,n))},length(e,n){return this.check(rl(e,n))},unwrap(){return this.element}});function BO(e,n){return My(jO,e,n)}var VO=_("ZodObject",(e,n)=>{cl(),Eb.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>cx(e,t,i,r),K.installLazyProp(e,"shape",t=>t._zod.def.shape,!1)},{keyof(){return Ba(Object.keys(this._zod.def.shape))},catchall(e){return this.clone(K.mergeDefs(this._zod.def,{catchall:e}))},passthrough(){return this.clone(K.mergeDefs(this._zod.def,{catchall:zx()}))},loose(){return this.clone(K.mergeDefs(this._zod.def,{catchall:zx()}))},strict(){return this.clone(K.mergeDefs(this._zod.def,{catchall:LO()}))},strip(){return this.clone(K.mergeDefs(this._zod.def,{catchall:void 0}))},extend(e){return K.extend(this,e)},safeExtend(e){return K.safeExtend(this,e)},merge(e){return K.merge(this,e)},pick(e){return K.pick(this,e)},omit(e){return K.omit(this,e)},partial(...e){return K.partial(qx,this,e[0])},exactPartial(...e){return K.partial(Kx,this,e[0],"exactPartial")},required(...e){return K.required(Yx,this,e[0])}});function Pi(e,n){let t=m({type:"object",shape:e??{}},K.normalizeParams(n));return new VO(t)}var Zx=_("ZodUnion",(e,n)=>{Sp.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>lx(e,t,i,r),e.options=n.options});function li(e,n){return new Zx(m({type:"union",options:e},K.normalizeParams(n)))}var UO=_("ZodDiscriminatedUnion",(e,n)=>{Zx.init(e,n),Ib.init(e,n)});function Gx(e,n,t){return new UO(m({type:"union",options:n,discriminator:e},K.normalizeParams(t)))}var HO=_("ZodIntersection",(e,n)=>{Db.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>dx(e,t,i,r)});function ZO(e,n){return new HO({type:"intersection",left:e,right:n})}var Xp=_("ZodRecord",(e,n)=>{cl(),kb.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>ux(e,t,i,r),e.keyType=n.keyType,e.valueType=n.valueType});function em(e,n,t){return!n||!n._zod?new Xp(m({type:"record",keyType:Re(),valueType:e},K.normalizeParams(n))):new Xp(m({type:"record",keyType:e,valueType:n},K.normalizeParams(t)))}function S2(e,n,t){return new Xp(S(m({type:"record",keyType:e,valueType:n},K.normalizeParams(t)),{partial:!0}))}var Qp=_("ZodEnum",(e,n)=>{Mb.init(e,n),je.init(e,n),e._zod.processJSONSchema=(i,r,o)=>ix(e,i,r,o),e.enum=n.entries,e.options=[...e._zod.values];let t=new Set(Object.keys(n.entries));e.extract=(i,r)=>{let o={};for(let a of i)if(t.has(a))o[a]=n.entries[a];else throw new Error(`Key ${a} not found in enum`);return new Qp(S(m(S(m({},n),{checks:[]}),K.normalizeParams(r)),{entries:o}))},e.exclude=(i,r)=>{let o=m({},n.entries);for(let a of i)if(t.has(a))delete o[a];else throw new Error(`Key ${a} not found in enum`);return new Qp(S(m(S(m({},n),{checks:[]}),K.normalizeParams(r)),{entries:o}))}});function Ba(e,n){let t=Array.isArray(e)?Object.fromEntries(e.map(i=>[i,i])):e;return new Qp(m({type:"enum",entries:t},K.normalizeParams(n)))}var GO=_("ZodLiteral",(e,n)=>{Ab.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>rx(e,t,i,r),e.values=new Set(n.values),Object.defineProperty(e,"value",{get(){if(n.values.length>1)throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");return n.values[0]}})});function Oo(e,n){return new GO(m({type:"literal",values:Array.isArray(e)?e:[e]},K.normalizeParams(n)))}var WO=_("ZodTransform",(e,n)=>{cl(),Ob.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>ax(e,t,i,r),e._zod.parse=(t,i)=>{if(i.direction==="backward")throw new So(e.constructor.name);t.addIssue=o=>{if(typeof o=="string")t.issues.push(K.issue(o,t.value,n));else{let a=o;a.fatal&&(a.continue=!1),a.code??(a.code="custom"),"input"in a||(a.input=t.value),a.inst??(a.inst=e),t.issues.push(K.issue(a))}};let r=n.transform(t.value,t);return r instanceof Promise?r.then(o=>(t.value=o,t)):(t.value=r,t)}});function Wx(e){return new WO({type:"transform",transform:e})}var qx=_("ZodOptional",(e,n)=>{Ep.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>Kp(e,t,i,r),e.unwrap=()=>e._zod.def.innerType});function Lx(e){return new qx({type:"optional",innerType:e})}var Kx=_("ZodExactOptional",(e,n)=>{Rb.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>Kp(e,t,i,r),e.unwrap=()=>e._zod.def.innerType});function qO(e){return new Kx({type:"optional",innerType:e})}var KO=_("ZodNullable",(e,n)=>{Tb.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>px(e,t,i,r),e.unwrap=()=>e._zod.def.innerType});function $x(e){return new KO({type:"nullable",innerType:e})}var YO=_("ZodDefault",(e,n)=>{Pb.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>fx(e,t,i,r),e.unwrap=()=>e._zod.def.innerType,e.removeDefault=e.unwrap});function XO(e,n){return new YO({type:"default",innerType:e,get defaultValue(){return typeof n=="function"?n():K.shallowClone(n)}})}var QO=_("ZodPrefault",(e,n)=>{Nb.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>gx(e,t,i,r),e.unwrap=()=>e._zod.def.innerType});function JO(e,n){return new QO({type:"prefault",innerType:e,get defaultValue(){return typeof n=="function"?n():K.shallowClone(n)}})}var Yx=_("ZodNonOptional",(e,n)=>{Fb.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>mx(e,t,i,r),e.unwrap=()=>e._zod.def.innerType});function eR(e,n){return new Yx(m({type:"nonoptional",innerType:e},K.normalizeParams(n)))}var tR=_("ZodCatch",(e,n)=>{zb.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>vx(e,t,i,r),e.unwrap=()=>e._zod.def.innerType,e.removeCatch=e.unwrap});function nR(e,n){return new tR({type:"catch",innerType:e,catchValue:typeof n=="function"?n:K.constantCatch(n)})}var tm=_("ZodPipe",(e,n)=>{Ip.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>_x(e,t,i,r),e.in=n.in,e.out=n.out});function jx(e,n){return new tm({type:"pipe",in:e,out:n})}var iR=_("ZodCodec",(e,n)=>{tm.init(e,n),Xc.init(e,n)});var rR=_("ZodPreprocess",(e,n)=>{tm.init(e,n),Lb.init(e,n)}),oR=_("ZodReadonly",(e,n)=>{$b.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>bx(e,t,i,r),e.unwrap=()=>e._zod.def.innerType});function aR(e){return new oR({type:"readonly",innerType:e})}var sR=_("ZodLazy",(e,n)=>{jb.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>yx(e,t,i,r),e.unwrap=()=>e._zod.def.getter()});function Xx(e){return new sR({type:"lazy",getter:e})}var cR=_("ZodCustom",(e,n)=>{Bb.init(e,n),je.init(e,n),e._zod.processJSONSchema=(t,i,r)=>ox(e,t,i,r)});function lR(e,n={}){return Ay(cR,e,n)}function dR(e,n){return Oy(e,n)}var E2=(...e)=>Ry({Codec:iR,Boolean:Hx,String:Vx},...e);function I2(e,n){return new rR({type:"pipe",in:Wx(e),out:n})}var Jx=li([Re(),Re().array(),em(Re(),Jp())]).meta({id:"Classes"}),e0=li([Re(),em(Re(),Jp())]).meta({id:"Styles"}),t0=Pi({id:Re()}).loose().meta({id:"Controller"}),Ni=Pi({component:Re(),classes:Jx.optional(),styles:e0.optional(),controllers:t0.array().optional()}).meta({id:"ContentTemplate"}),uR=Ni.loose().meta({id:"ContentTemplateWithProps"}),Qx,nm=Xx(()=>Qx===void 0?uR:Gx("component",Qx)).meta({id:"AnyContentTemplate"}),pR=li([nm,nm.array()]).meta({id:"ProjectedContentTemplate"});function fr(e){e||(e=u(un));let n=new cn(t=>{if(e.destroyed){t.next();return}return e.onDestroy(t.next.bind(t))});return t=>t.pipe(Fe(n))}function Z2(e,n){let t=n?.injector??u(ce),i=new wf(1),r=mt(()=>{let o;try{o=e()}catch(a){Ee(()=>i.error(a));return}Ee(()=>i.next(o))},{injector:t,manualCleanup:!0});return t.get(un).onDestroy(()=>{r.destroy(),i.complete()}),i.asObservable()}function G2(e,n){let i=!n?.manualCleanup?n?.injector?.get(un)??u(un):null,r=mR(n?.equal),o;n?.requireSync?o=z({kind:0},{equal:r}):o=z({kind:1,value:n?.initialValue},{equal:r});let a,s=e.subscribe({next:c=>o.set({kind:1,value:c}),error:c=>{o.set({kind:2,error:c}),a?.()},complete:()=>{a?.()}});if(n?.requireSync&&o().kind===0)throw new He(601,!1);return a=i?.onDestroy(s.unsubscribe.bind(s)),ke(()=>{let c=o();switch(c.kind){case 1:return c.value;case 2:throw c.error;case 0:throw new He(601,!1)}},{equal:n?.equal})}function mR(e=Object.is){return(n,t)=>n.kind===1&&t.kind===1&&e(n.value,t.value)}var d0=(()=>{class e{_renderer;_elementRef;onChange=t=>{};onTouched=()=>{};constructor(t,i){this._renderer=t,this._elementRef=i}setProperty(t,i){this._renderer.setProperty(this._elementRef.nativeElement,t,i)}registerOnTouched(t){this.onTouched=t}registerOnChange(t){this.onChange=t}setDisabledState(t){this.setProperty("disabled",t)}static \u0275fac=function(i){return new(i||e)(Ze(Qe),Ze(Z))};static \u0275dir=C({type:e})}return e})(),hR=(()=>{class e extends d0{static \u0275fac=(()=>{let t;return function(r){return(t||(t=st(e)))(r||e)}})();static \u0275dir=C({type:e,features:[ze]})}return e})(),xl=new E("");var fR={provide:xl,useExisting:Qn(()=>u0),multi:!0};function gR(){let e=hu()?hu().getUserAgent():"";return/android (\d+)/.test(e.toLowerCase())}var vR=new E(""),u0=(()=>{class e extends d0{_compositionMode;_composing=!1;constructor(t,i,r){super(t,i),this._compositionMode=r,this._compositionMode==null&&(this._compositionMode=!gR())}writeValue(t){let i=t??"";this.setProperty("value",i)}_handleInput(t){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(t)}_compositionStart(){this._composing=!0}_compositionEnd(t){this._composing=!1,this._compositionMode&&this.onChange(t)}static \u0275fac=function(i){return new(i||e)(Ze(Qe),Ze(Z),Ze(vR,8))};static \u0275dir=C({type:e,selectors:[["input","formControlName","",3,"type","checkbox"],["textarea","formControlName",""],["input","formControl","",3,"type","checkbox"],["textarea","formControl",""],["input","ngModel","",3,"type","checkbox"],["textarea","ngModel",""],["","ngDefaultControl",""]],hostBindings:function(i,r){i&1&&Ce("input",function(a){return r._handleInput(a.target.value)})("blur",function(){return r.onTouched()})("compositionstart",function(){return r._compositionStart()})("compositionend",function(a){return r._compositionEnd(a.target.value)})},standalone:!1,features:[ut([fR]),ze]})}return e})();function om(e){return e==null||am(e)===0}function am(e){return e==null?null:Array.isArray(e)||typeof e=="string"?e.length:e instanceof Set?e.size:null}var sm=new E(""),cm=new E(""),_R=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,n0=class{static min(n){return bR(n)}static max(n){return yR(n)}static required(n){return xR(n)}static requiredTrue(n){return wR(n)}static email(n){return CR(n)}static minLength(n){return SR(n)}static maxLength(n){return ER(n)}static pattern(n){return IR(n)}static nullValidator(n){return p0()}static compose(n){return _0(n)}static composeAsync(n){return b0(n)}};function bR(e){return n=>{if(n.value==null||e==null)return null;let t=parseFloat(n.value);return!isNaN(t)&&t<e?{min:{min:e,actual:n.value}}:null}}function yR(e){return n=>{if(n.value==null||e==null)return null;let t=parseFloat(n.value);return!isNaN(t)&&t>e?{max:{max:e,actual:n.value}}:null}}function xR(e){return om(e.value)?{required:!0}:null}function wR(e){return e.value===!0?null:{required:!0}}function CR(e){return om(e.value)||_R.test(e.value)?null:{email:!0}}function SR(e){return n=>{let t=n.value?.length??am(n.value);return t===null||t===0?null:t<e?{minlength:{requiredLength:e,actualLength:t}}:null}}function ER(e){return n=>{let t=n.value?.length??am(n.value);return t!==null&&t>e?{maxlength:{requiredLength:e,actualLength:t}}:null}}function IR(e){if(!e)return p0;let n,t;return typeof e=="string"?(t="",e.charAt(0)!=="^"&&(t+="^"),t+=e,e.charAt(e.length-1)!=="$"&&(t+="$"),n=new RegExp(t)):(t=e.toString(),n=e),i=>{if(om(i.value))return null;let r=i.value;return n.test(r)?null:{pattern:{requiredPattern:t,actualValue:r}}}}function p0(e){return null}function m0(e){return e!=null}function h0(e){return Hs(e)?gt(e):e}function f0(e){let n={};return e.forEach(t=>{n=t!=null?m(m({},n),t):n}),Object.keys(n).length===0?null:n}function g0(e,n){return n.map(t=>t(e))}function DR(e){return!e.validate}function v0(e){return e.map(n=>DR(n)?n:t=>n.validate(t))}function _0(e){if(!e)return null;let n=e.filter(m0);return n.length==0?null:function(t){return f0(g0(t,n))}}function lm(e){return e!=null?_0(v0(e)):null}function b0(e){if(!e)return null;let n=e.filter(m0);return n.length==0?null:function(t){let i=g0(t,n).map(h0);return Fs(i).pipe(De(f0))}}function dm(e){return e!=null?b0(v0(e)):null}function i0(e,n){return e===null?[n]:Array.isArray(e)?[...e,n]:[e,n]}function y0(e){return e._rawValidators}function x0(e){return e._rawAsyncValidators}function im(e){return e?Array.isArray(e)?e:[e]:[]}function ul(e,n){return Array.isArray(e)?e.includes(n):e===n}function r0(e,n){let t=im(n);return im(e).forEach(r=>{ul(t,r)||t.push(r)}),t}function o0(e,n){return im(n).filter(t=>!ul(e,t))}var pl=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(n){this._rawValidators=n||[],this._composedValidatorFn=lm(this._rawValidators)}_setAsyncValidators(n){this._rawAsyncValidators=n||[],this._composedAsyncValidatorFn=dm(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(n){this._onDestroyCallbacks.push(n)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(n=>n()),this._onDestroyCallbacks=[]}reset(n=void 0){this.control?.reset(n)}hasError(n,t){return this.control?this.control.hasError(n,t):!1}getError(n,t){return this.control?this.control.getError(n,t):null}},gr=class extends pl{name;get formDirective(){return null}get path(){return null}},vr=class extends pl{_parent=null;name=null;valueAccessor=null},rm=class{_cd;constructor(n){this._cd=n}get isTouched(){return this._cd?.control?._touched?.(),!!this._cd?.control?.touched}get isUntouched(){return!!this._cd?.control?.untouched}get isPristine(){return this._cd?.control?._pristine?.(),!!this._cd?.control?.pristine}get isDirty(){return!!this._cd?.control?.dirty}get isValid(){return this._cd?.control?._status?.(),!!this._cd?.control?.valid}get isInvalid(){return!!this._cd?.control?.invalid}get isPending(){return!!this._cd?.control?.pending}get isSubmitted(){return this._cd?._submitted?.(),!!this._cd?.submitted}};var uU=(()=>{class e extends rm{constructor(t){super(t)}static \u0275fac=function(i){return new(i||e)(Ze(vr,2))};static \u0275dir=C({type:e,selectors:[["","formControlName",""],["","ngModel",""],["","formControl",""]],hostVars:14,hostBindings:function(i,r){i&2&&le("ng-untouched",r.isUntouched)("ng-touched",r.isTouched)("ng-pristine",r.isPristine)("ng-dirty",r.isDirty)("ng-valid",r.isValid)("ng-invalid",r.isInvalid)("ng-pending",r.isPending)},standalone:!1,features:[ze]})}return e})();var Va="VALID",dl="INVALID",Ro="PENDING",Ua="DISABLED",Fi=class{},ml=class extends Fi{value;source;constructor(n,t){super(),this.value=n,this.source=t}},Za=class extends Fi{pristine;source;constructor(n,t){super(),this.pristine=n,this.source=t}},Ga=class extends Fi{touched;source;constructor(n,t){super(),this.touched=n,this.source=t}},To=class extends Fi{status;source;constructor(n,t){super(),this.status=n,this.source=t}},hl=class extends Fi{source;constructor(n){super(),this.source=n}},fl=class extends Fi{source;constructor(n){super(),this.source=n}};function w0(e){return(wl(e)?e.validators:e)||null}function kR(e){return Array.isArray(e)?lm(e):e||null}function C0(e,n){return(wl(n)?n.asyncValidators:e)||null}function MR(e){return Array.isArray(e)?dm(e):e||null}function wl(e){return e!=null&&!Array.isArray(e)&&typeof e=="object"}function AR(e,n,t){let i=e.controls;if(!(n?Object.keys(i):i).length)throw new He(1e3,"");if(!i[t])throw new He(1001,"")}function OR(e,n,t){e._forEachChild((i,r)=>{if(t[r]===void 0)throw new He(-1002,"")})}var gl=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(n,t){this._assignValidators(n),this._assignAsyncValidators(t)}get validator(){return this._composedValidatorFn}set validator(n){this._rawValidators=this._composedValidatorFn=n}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(n){this._rawAsyncValidators=this._composedAsyncValidatorFn=n}get parent(){return this._parent}get status(){return Ee(this.statusReactive)}set status(n){Ee(()=>this.statusReactive.set(n))}_status=ke(()=>this.statusReactive());statusReactive=z(void 0);get valid(){return this.status===Va}get invalid(){return this.status===dl}get pending(){return this.status===Ro}get disabled(){return this.status===Ua}get enabled(){return this.status!==Ua}errors;get pristine(){return Ee(this.pristineReactive)}set pristine(n){Ee(()=>this.pristineReactive.set(n))}_pristine=ke(()=>this.pristineReactive());pristineReactive=z(!0);get dirty(){return!this.pristine}get touched(){return Ee(this.touchedReactive)}set touched(n){Ee(()=>this.touchedReactive.set(n))}_touched=ke(()=>this.touchedReactive());touchedReactive=z(!1);get untouched(){return!this.touched}_events=new U;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:"change"}setValidators(n){this._assignValidators(n)}setAsyncValidators(n){this._assignAsyncValidators(n)}addValidators(n){this.setValidators(r0(n,this._rawValidators))}addAsyncValidators(n){this.setAsyncValidators(r0(n,this._rawAsyncValidators))}removeValidators(n){this.setValidators(o0(n,this._rawValidators))}removeAsyncValidators(n){this.setAsyncValidators(o0(n,this._rawAsyncValidators))}hasValidator(n){return ul(this._rawValidators,n)}hasAsyncValidator(n){return ul(this._rawAsyncValidators,n)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(n={}){let t=this.touched===!1;this.touched=!0;let i=n.sourceControl??this;n.onlySelf||this._parent?.markAsTouched(S(m({},n),{sourceControl:i})),t&&n.emitEvent!==!1&&this._events.next(new Ga(!0,i))}markAllAsDirty(n={}){this.markAsDirty({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:this}),this._forEachChild(t=>t.markAllAsDirty(n))}markAllAsTouched(n={}){this.markAsTouched({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:this}),this._forEachChild(t=>t.markAllAsTouched(n))}markAsUntouched(n={}){let t=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let i=n.sourceControl??this;this._forEachChild(r=>{r.markAsUntouched({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:i})}),n.onlySelf||this._parent?._updateTouched(n,i),t&&n.emitEvent!==!1&&this._events.next(new Ga(!1,i))}markAsDirty(n={}){let t=this.pristine===!0;this.pristine=!1;let i=n.sourceControl??this;n.onlySelf||this._parent?.markAsDirty(S(m({},n),{sourceControl:i})),t&&n.emitEvent!==!1&&this._events.next(new Za(!1,i))}markAsPristine(n={}){let t=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let i=n.sourceControl??this;this._forEachChild(r=>{r.markAsPristine({onlySelf:!0,emitEvent:n.emitEvent})}),n.onlySelf||this._parent?._updatePristine(n,i),t&&n.emitEvent!==!1&&this._events.next(new Za(!0,i))}markAsPending(n={}){this.status=Ro;let t=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new To(this.status,t)),this.statusChanges.emit(this.status)),n.onlySelf||this._parent?.markAsPending(S(m({},n),{sourceControl:t}))}disable(n={}){let t=this._parentMarkedDirty(n.onlySelf);this.status=Ua,this.errors=null,this._forEachChild(r=>{r.disable(S(m({},n),{onlySelf:!0}))}),this._updateValue();let i=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new ml(this.value,i)),this._events.next(new To(this.status,i)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(S(m({},n),{skipPristineCheck:t}),this),this._onDisabledChange.forEach(r=>r(!0))}enable(n={}){let t=this._parentMarkedDirty(n.onlySelf);this.status=Va,this._forEachChild(i=>{i.enable(S(m({},n),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:n.emitEvent}),this._updateAncestors(S(m({},n),{skipPristineCheck:t}),this),this._onDisabledChange.forEach(i=>i(!1))}_updateAncestors(n,t){n.onlySelf||(this._parent?.updateValueAndValidity(n),n.skipPristineCheck||this._parent?._updatePristine({},t),this._parent?._updateTouched({},t))}setParent(n){this._parent=n}getRawValue(){return this.value}updateValueAndValidity(n={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let i=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===Va||this.status===Ro)&&this._runAsyncValidator(i,n.emitEvent)}let t=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new ml(this.value,t)),this._events.next(new To(this.status,t)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),n.onlySelf||this._parent?.updateValueAndValidity(S(m({},n),{sourceControl:t}))}_updateTreeValidity(n={emitEvent:!0}){this._forEachChild(t=>t._updateTreeValidity(n)),this.updateValueAndValidity({onlySelf:!0,emitEvent:n.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?Ua:Va}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(n,t){if(this.asyncValidator){this.status=Ro,this._hasOwnPendingAsyncValidator={emitEvent:t!==!1,shouldHaveEmitted:n!==!1};let i=h0(this.asyncValidator(this));this._asyncValidationSubscription=i.subscribe(r=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(r,{emitEvent:t,shouldHaveEmitted:n})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let n=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,n}return!1}setErrors(n,t={}){this.errors=n,this._updateControlsErrors(t.emitEvent!==!1,this,t.shouldHaveEmitted)}get(n){let t=n;return t==null||(Array.isArray(t)||(t=t.split(".")),t.length===0)?null:t.reduce((i,r)=>i&&i._find(r),this)}getError(n,t){let i=t?this.get(t):this;return i?.errors?i.errors[n]:null}hasError(n,t){return!!this.getError(n,t)}get root(){let n=this;for(;n._parent;)n=n._parent;return n}_updateControlsErrors(n,t,i){this.status=this._calculateStatus(),n&&this.statusChanges.emit(this.status),(n||i)&&this._events.next(new To(this.status,t)),this._parent&&this._parent._updateControlsErrors(n,t,i)}_initObservables(){this.valueChanges=new pe,this.statusChanges=new pe}_calculateStatus(){return this._allControlsDisabled()?Ua:this.errors?dl:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(Ro)?Ro:this._anyControlsHaveStatus(dl)?dl:Va}_anyControlsHaveStatus(n){return this._anyControls(t=>t.status===n)}_anyControlsDirty(){return this._anyControls(n=>n.dirty)}_anyControlsTouched(){return this._anyControls(n=>n.touched)}_updatePristine(n,t){let i=!this._anyControlsDirty(),r=this.pristine!==i;this.pristine=i,n.onlySelf||this._parent?._updatePristine(n,t),r&&this._events.next(new Za(this.pristine,t))}_updateTouched(n={},t){this.touched=this._anyControlsTouched(),this._events.next(new Ga(this.touched,t)),n.onlySelf||this._parent?._updateTouched(n,t)}_onDisabledChange=[];_registerOnCollectionChange(n){this._onCollectionChange=n}_setUpdateStrategy(n){wl(n)&&n.updateOn!=null&&(this._updateOn=n.updateOn)}_parentMarkedDirty(n){return!n&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(n){return null}_assignValidators(n){this._rawValidators=Array.isArray(n)?n.slice():n,this._composedValidatorFn=kR(this._rawValidators)}_assignAsyncValidators(n){this._rawAsyncValidators=Array.isArray(n)?n.slice():n,this._composedAsyncValidatorFn=MR(this._rawAsyncValidators)}},vl=class extends gl{constructor(n,t,i){super(w0(t),C0(i,t)),this.controls=n,this._initObservables(),this._setUpdateStrategy(t),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(n,t){return this.controls[n]?this.controls[n]:(this.controls[n]=t,t.setParent(this),t._registerOnCollectionChange(this._onCollectionChange),t)}addControl(n,t,i={}){this.registerControl(n,t),this.updateValueAndValidity({emitEvent:i.emitEvent}),this._onCollectionChange()}removeControl(n,t={}){this.controls[n]&&this.controls[n]._registerOnCollectionChange(()=>{}),delete this.controls[n],this.updateValueAndValidity({emitEvent:t.emitEvent}),this._onCollectionChange()}setControl(n,t,i={}){this.controls[n]&&this.controls[n]._registerOnCollectionChange(()=>{}),delete this.controls[n],t&&this.registerControl(n,t),this.updateValueAndValidity({emitEvent:i.emitEvent}),this._onCollectionChange()}contains(n){return this.controls.hasOwnProperty(n)&&this.controls[n].enabled}setValue(n,t={}){OR(this,!0,n),Object.keys(n).forEach(i=>{AR(this,!0,i),this.controls[i].setValue(n[i],{onlySelf:!0,emitEvent:t.emitEvent})}),this.updateValueAndValidity(t)}patchValue(n,t={}){n!=null&&(Object.keys(n).forEach(i=>{let r=this.controls[i];r&&r.patchValue(n[i],{onlySelf:!0,emitEvent:t.emitEvent})}),this.updateValueAndValidity(t))}reset(n={},t={}){this._forEachChild((i,r)=>{i.reset(n?n[r]:null,S(m({},t),{onlySelf:!0}))}),this._updatePristine(t,this),this._updateTouched(t,this),this.updateValueAndValidity(t),t?.emitEvent!==!1&&this._events.next(new fl(this))}getRawValue(){return this._reduceChildren({},(n,t,i)=>(n[i]=t.getRawValue(),n))}_syncPendingControls(){let n=this._reduceChildren(!1,(t,i)=>i._syncPendingControls()?!0:t);return n&&this.updateValueAndValidity({onlySelf:!0}),n}_forEachChild(n){Object.keys(this.controls).forEach(t=>{let i=this.controls[t];i&&n(i,t)})}_setUpControls(){this._forEachChild(n=>{n.setParent(this),n._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(n){for(let[t,i]of Object.entries(this.controls))if(this.contains(t)&&n(i))return!0;return!1}_reduceValue(){let n={};return this._reduceChildren(n,(t,i,r)=>((i.enabled||this.disabled)&&(t[r]=i.value),t))}_reduceChildren(n,t){let i=n;return this._forEachChild((r,o)=>{i=t(i,r,o)}),i}_allControlsDisabled(){for(let n of Object.keys(this.controls))if(this.controls[n].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(n){return this.controls.hasOwnProperty(n)?this.controls[n]:null}};var Wa=new E("",{factory:()=>Cl}),Cl="always";function RR(e,n){return[...n.path,e]}function _l(e,n,t=Cl){um(e,n),n.valueAccessor.writeValue(e.value),(e.disabled||t==="always")&&n.valueAccessor.setDisabledState?.(e.disabled),PR(e,n),FR(e,n),NR(e,n),TR(e,n)}function a0(e,n,t=!0){let i=()=>{};n?.valueAccessor?.registerOnChange(i),n?.valueAccessor?.registerOnTouched(i),yl(e,n),e&&(n._invokeOnDestroyCallbacks(),e._registerOnCollectionChange(()=>{}))}function bl(e,n){e.forEach(t=>{t.registerOnValidatorChange&&t.registerOnValidatorChange(n)})}function TR(e,n){if(n.valueAccessor.setDisabledState){let t=i=>{n.valueAccessor.setDisabledState(i)};e.registerOnDisabledChange(t),n._registerOnDestroy(()=>{e._unregisterOnDisabledChange(t)})}}function um(e,n){let t=y0(e);n.validator!==null?e.setValidators(i0(t,n.validator)):typeof t=="function"&&e.setValidators([t]);let i=x0(e);n.asyncValidator!==null?e.setAsyncValidators(i0(i,n.asyncValidator)):typeof i=="function"&&e.setAsyncValidators([i]);let r=()=>e.updateValueAndValidity();bl(n._rawValidators,r),bl(n._rawAsyncValidators,r)}function yl(e,n){let t=!1;if(e!==null){if(n.validator!==null){let r=y0(e);if(Array.isArray(r)&&r.length>0){let o=r.filter(a=>a!==n.validator);o.length!==r.length&&(t=!0,e.setValidators(o))}}if(n.asyncValidator!==null){let r=x0(e);if(Array.isArray(r)&&r.length>0){let o=r.filter(a=>a!==n.asyncValidator);o.length!==r.length&&(t=!0,e.setAsyncValidators(o))}}}let i=()=>{};return bl(n._rawValidators,i),bl(n._rawAsyncValidators,i),t}function PR(e,n){n.valueAccessor.registerOnChange(t=>{e._pendingValue=t,e._pendingChange=!0,e._pendingDirty=!0,e.updateOn==="change"&&S0(e,n)})}function NR(e,n){n.valueAccessor.registerOnTouched(()=>{e._pendingTouched=!0,e.updateOn==="blur"&&e._pendingChange&&S0(e,n),e.updateOn!=="submit"&&e.markAsTouched()})}function S0(e,n){e._pendingDirty&&e.markAsDirty(),e.setValue(e._pendingValue,{emitModelToViewChange:!1}),n.viewToModelUpdate(e._pendingValue),e._pendingChange=!1}function FR(e,n){let t=(i,r)=>{n.valueAccessor.writeValue(i),r&&n.viewToModelUpdate(i)};e.registerOnChange(t),n._registerOnDestroy(()=>{e._unregisterOnChange(t)})}function E0(e,n){e==null,um(e,n)}function zR(e,n){return yl(e,n)}function LR(e,n){if(!e.hasOwnProperty("model"))return!1;let t=e.model;return t.isFirstChange()?!0:!Object.is(n,t.currentValue)}function $R(e){return Object.getPrototypeOf(e.constructor)===hR}function I0(e,n){e._syncPendingControls(),n.forEach(t=>{let i=t.control;i.updateOn==="submit"&&i._pendingChange&&(t.viewToModelUpdate(i._pendingValue),i._pendingChange=!1)})}function jR(e,n){if(!n)return null;Array.isArray(n);let t,i,r;return n.forEach(o=>{o.constructor===u0?t=o:$R(o)?i=o:r=o}),r||i||t||null}function BR(e,n){let t=e.indexOf(n);t>-1&&e.splice(t,1)}var VR={provide:gr,useExisting:Qn(()=>UR)},Ha=Promise.resolve(),UR=(()=>{class e extends gr{callSetDisabledState;get submitted(){return Ee(this.submittedReactive)}_submitted=ke(()=>this.submittedReactive());submittedReactive=z(!1);_directives=new Set;form;ngSubmit=new pe;options;constructor(t,i,r){super(),this.callSetDisabledState=r,this.form=new vl({},lm(t),dm(i))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(t){Ha.then(()=>{let i=this._findContainer(t.path);t.control=i.registerControl(t.name,t.control),_l(t.control,t,this.callSetDisabledState),t.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(t)})}getControl(t){return this.form.get(t.path)}removeControl(t){Ha.then(()=>{this._findContainer(t.path)?.removeControl(t.name),this._directives.delete(t)})}addFormGroup(t){Ha.then(()=>{let i=this._findContainer(t.path),r=new vl({});E0(r,t),i.registerControl(t.name,r),r.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(t){Ha.then(()=>{this._findContainer(t.path)?.removeControl?.(t.name)})}getFormGroup(t){return this.form.get(t.path)}updateModel(t,i){Ha.then(()=>{this.form.get(t.path).setValue(i)})}setValue(t){this.control.setValue(t)}onSubmit(t){return this.submittedReactive.set(!0),I0(this.form,this._directives),this.ngSubmit.emit(t),this.form._events.next(new hl(this.control)),t?.target?.method==="dialog"}onReset(){this.resetForm()}resetForm(t=void 0){this.form.reset(t),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(t){return t.pop(),t.length?this.form.get(t):this.form}static \u0275fac=function(i){return new(i||e)(Ze(sm,10),Ze(cm,10),Ze(Wa,8))};static \u0275dir=C({type:e,selectors:[["form",3,"ngNoForm","",3,"formGroup","",3,"formArray",""],["ng-form"],["","ngForm",""]],hostBindings:function(i,r){i&1&&Ce("submit",function(a){return r.onSubmit(a)})("reset",function(){return r.onReset()})},inputs:{options:[0,"ngFormOptions","options"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[ut([VR]),ze]})}return e})();function s0(e,n){let t=e.indexOf(n);t>-1&&e.splice(t,1)}function c0(e){return typeof e=="object"&&e!==null&&Object.keys(e).length===2&&"value"in e&&"disabled"in e}var D0=class extends gl{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(n=null,t,i){super(w0(t),C0(i,t)),this._applyFormState(n),this._setUpdateStrategy(t),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),wl(t)&&(t.nonNullable||t.initialValueIsDefault)&&(c0(n)?this.defaultValue=n.value:this.defaultValue=n)}setValue(n,t={}){this.value=this._pendingValue=n,this._onChange.length&&t.emitModelToViewChange!==!1&&this._onChange.forEach(i=>i(this.value,t.emitViewToModelChange!==!1)),this.updateValueAndValidity(t)}patchValue(n,t={}){this.setValue(n,t)}reset(n=this.defaultValue,t={}){this._applyFormState(n),this.markAsPristine(t),this.markAsUntouched(t),this.setValue(this.value,t),t.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,t?.emitEvent!==!1&&this._events.next(new fl(this))}_updateValue(){}_anyControls(n){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(n){this._onChange.push(n)}_unregisterOnChange(n){s0(this._onChange,n)}registerOnDisabledChange(n){this._onDisabledChange.push(n)}_unregisterOnDisabledChange(n){s0(this._onDisabledChange,n)}_forEachChild(n){}_syncPendingControls(){return this.updateOn==="submit"&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(n){c0(n)?(this.value=this._pendingValue=n.value,n.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=n}};var HR=e=>e instanceof D0;var ZR={provide:vr,useExisting:Qn(()=>GR)},l0=Promise.resolve(),GR=(()=>{class e extends vr{_changeDetectorRef;callSetDisabledState;control=new D0;static ngAcceptInputType_isDisabled;_registered=!1;viewModel;name="";isDisabled;model;options;update=new pe;constructor(t,i,r,o,a,s){super(),this._changeDetectorRef=a,this.callSetDisabledState=s,this._parent=t,this._setValidators(i),this._setAsyncValidators(r),this.valueAccessor=jR(this,o)}ngOnChanges(t){if(this._checkForErrors(),!this._registered||"name"in t){if(this._registered&&(this._checkName(),this.formDirective)){let i=t.name.previousValue;this.formDirective.removeControl({name:i,path:this._getPath(i)})}this._setUpControl()}"isDisabled"in t&&this._updateDisabled(t),LR(t,this.viewModel)&&(this._updateValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.formDirective?.removeControl(this)}get path(){return this._getPath(this.name)}get formDirective(){return this._parent?this._parent.formDirective:null}viewToModelUpdate(t){this.viewModel=t,this.update.emit(t)}_setUpControl(){this._setUpdateStrategy(),this._isStandalone()?this._setUpStandalone():this.formDirective.addControl(this),this._registered=!0}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.control._updateOn=this.options.updateOn)}_isStandalone(){return!this._parent||!!(this.options&&this.options.standalone)}_setUpStandalone(){_l(this.control,this,this.callSetDisabledState),this.control.updateValueAndValidity({emitEvent:!1})}_checkForErrors(){this._checkName()}_checkName(){this.options&&this.options.name&&(this.name=this.options.name),!this._isStandalone()&&this.name}_updateValue(t){l0.then(()=>{this.control.setValue(t,{emitViewToModelChange:!1}),this._changeDetectorRef?.markForCheck()})}_updateDisabled(t){let i=t.isDisabled.currentValue,r=i!==0&&N(i);l0.then(()=>{r&&!this.control.disabled?this.control.disable():!r&&this.control.disabled&&this.control.enable(),this._changeDetectorRef?.markForCheck()})}_getPath(t){return this._parent?RR(t,this._parent):[t]}static \u0275fac=function(i){return new(i||e)(Ze(gr,9),Ze(sm,10),Ze(cm,10),Ze(xl,10),Ze(Je,8),Ze(Wa,8))};static \u0275dir=C({type:e,selectors:[["","ngModel","",3,"formControlName","",3,"formControl",""]],inputs:{name:"name",isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"],options:[0,"ngModelOptions","options"]},outputs:{update:"ngModelChange"},exportAs:["ngModel"],standalone:!1,features:[ut([ZR]),ze,Kt]})}return e})();var WR=(()=>{class e extends gr{callSetDisabledState;get submitted(){return Ee(this._submittedReactive)}set submitted(t){this._submittedReactive.set(t)}_submitted=ke(()=>this._submittedReactive());_submittedReactive=z(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(t,i,r){super(),this.callSetDisabledState=r,this._setValidators(t),this._setAsyncValidators(i)}ngOnChanges(t){this.onChanges(t)}ngOnDestroy(){this.onDestroy()}onChanges(t){this._checkFormPresent(),t.hasOwnProperty("form")&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(yl(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(t){let i=this.form.get(t.path);return _l(i,t,this.callSetDisabledState),i.updateValueAndValidity({emitEvent:!1}),this.directives.push(t),i}getControl(t){return this.form.get(t.path)}removeControl(t){a0(t.control||null,t,!1),BR(this.directives,t)}addFormGroup(t){this._setUpFormContainer(t)}removeFormGroup(t){this._cleanUpFormContainer(t)}getFormGroup(t){return this.form.get(t.path)}getFormArray(t){return this.form.get(t.path)}addFormArray(t){this._setUpFormContainer(t)}removeFormArray(t){this._cleanUpFormContainer(t)}updateModel(t,i){this.form.get(t.path).setValue(i)}onReset(){this.resetForm()}resetForm(t=void 0,i={}){this.form.reset(t,i),this._submittedReactive.set(!1)}onSubmit(t){return this.submitted=!0,I0(this.form,this.directives),this.ngSubmit.emit(t),this.form._events.next(new hl(this.control)),t?.target?.method==="dialog"}_updateDomValue(){this.directives.forEach(t=>{let i=t.control,r=this.form.get(t.path);i!==r&&(a0(i||null,t),HR(r)&&(_l(r,t,this.callSetDisabledState),t.control=r))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(t){let i=this.form.get(t.path);E0(i,t),i.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(t){let i=this.form?.get(t.path);i&&zR(i,t)&&i.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){um(this.form,this),this._oldForm&&yl(this._oldForm,this)}_checkFormPresent(){this.form}static \u0275fac=function(i){return new(i||e)(Ze(sm,10),Ze(cm,10),Ze(Wa,8))};static \u0275dir=C({type:e,features:[ze,Kt]})}return e})();var qR=new E("");var KR={provide:gr,useExisting:Qn(()=>YR)},YR=(()=>{class e extends WR{form=null;ngSubmit=new pe;get control(){return this.form}static \u0275fac=(()=>{let t;return function(r){return(t||(t=st(e)))(r||e)}})();static \u0275dir=C({type:e,selectors:[["","formGroup",""]],hostBindings:function(i,r){i&1&&Ce("submit",function(a){return r.onSubmit(a)})("reset",function(){return r.onReset()})},inputs:{form:[0,"formGroup","form"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[ut([KR]),ze]})}return e})();var k0=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({})}return e})();var mU=(()=>{class e{static withConfig(t){return{ngModule:e,providers:[{provide:Wa,useValue:t.callSetDisabledState??Cl}]}}static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({imports:[k0]})}return e})(),hU=(()=>{class e{static withConfig(t){return{ngModule:e,providers:[{provide:qR,useValue:t.warnOnNgModelWithFormControl??"always"},{provide:Wa,useValue:t.callSetDisabledState??Cl}]}}static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({imports:[k0]})}return e})();function M0(e,n,t){!n&&St(e);let i=n??u(ce);return t?dt(i,t):i}function pm(e){return function(i={}){var r=i,{injector:n}=r,t=Os(r,["injector"]);return n=M0(this,n),dt(n,()=>u(e,t))}}function mm(e,n,t={}){let{deps:i=[],multi:r=!1,extraProviders:o=[],isFunctionValue:a=!1}=t;return(s,c=a)=>{let l;return typeof s<"u"?l={provide:e,useFactory:typeof s=="function"?c?()=>s:s:()=>s,multi:r}:l={provide:e,useFactory:n,deps:i,multi:r},[o,l]}}function Zt(e,n){let t=e.name||e.toString(),i=n??{isRoot:!0};if(i.isRoot??=!0,i.multi&&(i.isRoot=!1),i.isRoot){if(i.token)throw new Error(`createInjectionToken is creating a root InjectionToken but an external token is passed in.
`);let o=new E(`Token for ${t}`,{factory:()=>i.deps&&Array.isArray(i.deps)?e(...i.deps.map(s=>(s=Array.isArray(s)?s.at(-1):s,u(s)))):e()}),a=pm(o);return[a,mm(o,e,i),o,()=>({provide:su,useValue:()=>a(),multi:!0})]}let r=i.token||new E(`Token for ${t}`);return[pm(r),mm(r,e,i),r,()=>[]]}function zi(e,n){let t=n?.token||new E(e);return[pm(t),mm(t,()=>null,n||{}),t,()=>[]]}function A0(){return u(ge)}function XR(){return A0().defaultView??window}var O0=Zt(XR),hm=O0[0],QR=O0[1];var R0=Zt(()=>({})),qa=R0[0],JR=R0[1];function fm(){return St(fm),u(_r,{optional:!0})?.path??z("")}var _r=(()=>{class e{name=k.required({alias:"hraFeature"});path=ke(()=>{let t=this.parent?.path(),i=this.name();return t?`${t}.${i}`:i});parent=u(e,{skipSelf:!0,optional:!0});static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["","hraFeature",""]],inputs:{name:[1,"hraFeature","name"]}})}return e})();var pt=(function(e){return e.Necessary="necessary",e.Statistics="statistics",e.Preferences="preferences",e.Marketing="marketing",e})(pt||{});function Ft(e,n,t){return{type:e,category:n,trigger:t}}var T0=Ft("click",pt.Statistics,"click");var P0=Ft("doubleClick",pt.Statistics,"dblclick");var N0=Ft("error",pt.Necessary);var F0=Ft("hover",pt.Statistics,"mouseenter");var z0=Ft("keyboard",pt.Statistics,"keydown");var L0=Ft("modelChange",pt.Statistics);var $0=Ft("pageView",pt.Statistics);var Gt={Click:T0,DoubleClick:P0,Error:N0,Hover:F0,Keyboard:z0,ModelChange:L0,PageView:$0};var cS=eu(iS());function rS(e,n,t={}){if(e.length<=n)return e;let{truncatedSuffix:i=encodeURIComponent("... [truncated]"),minValueLength:r=100}=t,o=e.split("&"),a=[...o].sort((c,l)=>l.length-c.length),s=e.length;for(;s>n;){let c=a.shift();if(!c)throw new Error(`Unable to truncate query string to length ${n}`);let[l,d]=c.split("=");if(d.length<=r+i.length)throw new Error(`Unable to truncate any more values to minimum length ${r}`);let p=Math.max(r,d.length-i.length-(s-n)),f=d.slice(0,p)+i,h=`${l}=${f}`,g=o.indexOf(c);o[g]=h,s-=c.length-h.length}return o.join("&")}function Wm(e){if(typeof e!="object"||e===null)return e;if(e instanceof Date)return e.toISOString();if(e instanceof Cx){let n=Sr(e,["name","stack"]);return S(m({},n),{issues:JSON.stringify(e.issues)})}else{if(e instanceof Error)return Sr(e,["name","message","stack"]);if(e instanceof tg)return Sr(e,["status","url","message","error"]);if(e instanceof Event){if(e instanceof ErrorEvent)return Sr(e,["message","filename","lineno","colno"]);if(e instanceof KeyboardEvent)return oS(Sr(e,["key","altKey","ctrlKey","metaKey","shiftKey","repeat"]));if(e instanceof MouseEvent){let t=Sr(e,["button","buttons","altKey","ctrlKey","metaKey","shiftKey"]),{type:i,currentTarget:r}=e,s=i==="click"&&r instanceof HTMLAnchorElement?R1(r,["href","type","target","download"]):{};return oS(m(m({},t),s))}return Sr(e,["type"])}else{if(e instanceof Map)return{map:[...e]};if(e instanceof Set)return{set:[...e]}}}return e}function Sr(e,n){return n.reduce((t,i)=>(t[i]=e[i],t),{})}function R1(e,n){return n.reduce((t,i)=>{let r=e.getAttribute(i);return r!==null&&(t[i]=r),t},{})}function oS(e){let n={};for(let t in e)e[t]!==!1&&(n[t]=e[t]);return n}var aS=Zt(()=>{let e=`https://cdn.humanatlas.io/tr${no()?"-dev":""}`;return z(e)}),sS=zi("Parameter filter",{multi:!0,isFunctionValue:!0}),qm=aS[0],T1=aS[1],Km=sS[0],P1=sS[1];var lS=(()=>{class e{static DEFAULT_MAX_QUERY_STRING_LENGTH=7e3;endpoint=qm();filters=Km({optional:!0})??[];send(t,i=fetch){i(`${this.endpoint()}?${this.stringify(t)}`,{method:"GET",cache:"no-store",keepalive:!0})}stringify(t,i=e.DEFAULT_MAX_QUERY_STRING_LENGTH,r){let o=(0,cS.stringify)(t,{allowDots:!0,arrayFormat:"indices",skipNulls:!0,filter:(a,s)=>{for(let c of this.filters){let l=c(a,s);if(l!==s)return Wm(l)}return Wm(s)}});return rS(o,i,r)}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();function Gl(e){St(Gl);let n=u(lS);return{name:"hra-analytics",config:e,page({config:t,instance:i,payload:r}){n.send(dS(i,t,Gt.PageView.type,r.properties))},track({config:t,instance:i,payload:{event:r,properties:o}}){n.send(dS(i,t,r,o))}}}function dS(e,n,t,i){let{trigger:r,triggerData:o}=i,a;return t!==Gt.PageView.type&&(a=i.path,i=m({},i),delete i.path,delete i.trigger,delete i.triggerData),{sv:0,sessionId:n.sessionId,app:e.getState("context.app"),version:e.getState("context.version"),event:t,path:a,trigger:r,triggerData:o,e:i}}function Wl(e){St(Wl);let n=Qs(u(js)),{isEventEnabled:t}=e,i=(r,o,a)=>{if(!n||!t(r,o))return a(`Event '${r}' is disabled`)};return{name:"hra-event-filter",config:{},pageStart({abort:r}){let{type:o,category:a}=Gt.PageView;return i(o,a,r)},identifyStart({abort:r}){return r("Identify disabled")},trackStart({abort:r,payload:o}){let{event:a,options:{category:s}}=o;return i(a,s,r)}}}var Ql=eu(uS(),1);var N1="function",F1="string",gn="undefined",z1="boolean",jo="object",L1="array",$1="number",j1="symbol",B1="null";var Qm="any",Jm="*";var ui="__",V1="form",U1="input",H1="button",Z1="select";var ql=typeof process!==gn?process:{},DZ=ql.env&&ql.env.NODE_ENV||"";var Gn=typeof document!==gn,kZ=Gn&&window.location.hostname==="localhost",MZ=ql.versions!=null&&ql.versions.node!=null,AZ=typeof Deno!==gn&&typeof Deno.core!==gn,OZ=typeof self===jo&&self.constructor&&self.constructor.name==="DedicatedWorkerGlobalScope",RZ=Gn&&window.name==="nodejs"||typeof navigator!==gn&&typeof navigator.userAgent!==gn&&(navigator.userAgent.includes("Node.js")||navigator.userAgent.includes("jsdom"));function pS(e,n){return n.charAt(0)[e]()+n.slice(1)}var G1=pS.bind(null,"toUpperCase"),W1=pS.bind(null,"toLowerCase");function q1(e){return hS(e)?G1(B1):typeof e===jo?X1(e):Object.prototype.toString.call(e).slice(8,-1)}function Kl(e,n){n===void 0&&(n=!0);var t=q1(e);return n?W1(t):t}function ls(e,n){return typeof n===e}var Dn=ls.bind(null,N1),pi=ls.bind(null,F1),Er=ls.bind(null,gn);var mS=ls.bind(null,z1),TZ=ls.bind(null,j1);function hS(e){return e===null}function K1(e){return Kl(e)===$1&&!isNaN(e)}function fS(e){return Kl(e)===L1}function kt(e){if(!Y1(e))return!1;for(var n=e;Object.getPrototypeOf(n)!==null;)n=Object.getPrototypeOf(n);return Object.getPrototypeOf(e)===n}function Y1(e){return e&&(typeof e===jo||e!==null)}function X1(e){return Dn(e.constructor)?e.constructor.name:null}function Q1(e){return e instanceof Error||pi(e.message)&&e.constructor&&K1(e.constructor.stackTraceLimit)}function gS(e,n){if(typeof n!="object"||hS(n))return!1;if(n instanceof e)return!0;var t=Kl(new e(""));if(Q1(n))for(;n;){if(Kl(n)===t)return!0;n=Object.getPrototypeOf(n)}return!1}var PZ=gS.bind(null,TypeError),NZ=gS.bind(null,SyntaxError);function Yl(e,n){var t=e instanceof Element||e instanceof HTMLDocument;return t&&n?J1(e,n):t}function J1(e,n){return n===void 0&&(n=""),e&&e.nodeName===n.toUpperCase()}function Xl(e){var n=[].slice.call(arguments,1);return function(){return e.apply(void 0,[].slice.call(arguments).concat(n))}}var FZ=Xl(Yl,V1),zZ=Xl(Yl,H1),LZ=Xl(Yl,U1),$Z=Xl(Yl,Z1);function vS(e){try{return decodeURIComponent(e.replace(/\+/g," "))}catch{return null}}function _S(e){return(function(n){for(var t,i=Object.create(null),r=/([^&=]+)=?([^&]*)/g;t=r.exec(n);){var o=vS(t[1]),a=vS(t[2]);if(o)if(o.substring(o.length-2)==="[]"){var s=i[o=o.substring(0,o.length-2)]||(i[o]=[]);i[o]=Array.isArray(s)?s:[],i[o].push(a)}else i[o]=a===""||a}for(var c in i){var l=c.split("[");l.length>1&&(eN(i,l.map(function(d){return d.replace(/[?[\]\\ ]/g,"")}),i[c]),delete i[c])}return i})((function(n){if(n){var t=n.match(/\?(.*)/);return t&&t[1]?t[1].split("#")[0]:""}return Gn&&window.location.search.substring(1)})(e))}function eN(e,n,t){for(var i=n.length-1,r=0;r<i;++r){var o=n[r];if(o==="__proto__"||o==="constructor")break;o in e||(e[o]={}),e=e[o]}e[n[i]]=t}function ds(){for(var e="",n=0,t=4294967295*Math.random()|0;n++<36;){var i="xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx"[n-1],r=15&t;e+=i=="-"||i=="4"?i:(i=="x"?r:3&r|8).toString(16),t=n%8==0?4294967295*Math.random()|0:t>>4}return e}var Bi="global",Ir=ui+Bi+ui,Dr=typeof self===jo&&self.self===self&&self||typeof global===jo&&global[Bi]===global&&global||void 0;function vn(e){return Dr[Ir][e]}function _n(e,n){return Dr[Ir][e]=n}function kn(e){delete Dr[Ir][e]}function Vi(e,n,t){var i;try{if(us(e)){var r=window[e];i=r[n].bind(r)}}catch{}return i||t}Dr[Ir]||(Dr[Ir]={});var Jl={};function us(e){if(typeof Jl[e]!==gn)return Jl[e];try{var n=window[e];n.setItem(gn,gn),n.removeItem(gn)}catch{return Jl[e]=!1}return Jl[e]=!0}function ee(){return ee=Object.assign?Object.assign.bind():function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var i in t)({}).hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},ee.apply(null,arguments)}var Hi="function",mi="undefined",ms="reducer",zS="@@redux/",rh=zS+"INIT",tN=zS+Math.random().toString(36),bS=(function(){return typeof Symbol===Hi&&Symbol.observable||"@@observable"})(),ed=" != "+Hi;function LS(e,n,t){var i;if(typeof n===Hi&&typeof t===mi&&(t=n,n=void 0),typeof t!==mi){if(typeof t!==Hi)throw new Error("enhancer"+ed);return t(LS)(e,n)}if(typeof e!==Hi)throw new Error(ms+ed);var r=e,o=n,a=[],s=a,c=!1;function l(){s===a&&(s=a.slice())}function d(){return o}function p(h){if(typeof h!==Hi)throw new Error("Listener"+ed);var g=!0;return l(),s.push(h),function(){if(g){g=!1,l();var v=s.indexOf(h);s.splice(v,1)}}}function f(h){if(!kt(h))throw new Error("Act != obj");if(typeof h.type===mi)throw new Error("ActType "+mi);if(c)throw new Error("Dispatch in "+ms);try{c=!0,o=r(o,h)}finally{c=!1}for(var g=a=s,v=0;v<g.length;v++)(0,g[v])();return h}return f({type:rh}),(i={dispatch:f,subscribe:p,getState:d,replaceReducer:function(h){if(typeof h!==Hi)throw new Error("next "+ms+ed);r=h,f({type:rh})}})[bS]=function(){var h,g=p;return(h={subscribe:function(v){if(typeof v!="object")throw new TypeError("Observer != obj");function y(){v.next&&v.next(d())}return y(),{unsubscribe:g(y)}}})[bS]=function(){return this},h},i}function nN(e,n){var t=n&&n.type;return"action "+(t&&t.toString()||"?")+ms+" "+e+" returns "+mi}function Ho(){var e=[].slice.call(arguments);return e.length===0?function(n){return n}:e.length===1?e[0]:e.reduce(function(n,t){return function(){return n(t.apply(void 0,[].slice.call(arguments)))}})}function iN(){var e=arguments;return function(n){return function(t,i,r){var o,a=n(t,i,r),s=a.dispatch,c={getState:a.getState,dispatch:function(l){return s(l)}};return o=[].slice.call(e).map(function(l){return l(c)}),ee({},a,{dispatch:s=Ho.apply(void 0,o)(a.dispatch)})}}}var Zi=ui+"anon_id",kr=ui+"user_id",Vo=ui+"user_traits";var oh="analytics",Ui="userId",Bo="anonymousId",id=["bootstrap","params","campaign","initializeStart","initialize","initializeEnd","ready","resetStart","reset","resetEnd","pageStart","page","pageEnd","pageAborted","trackStart","track","trackEnd","trackAborted","identifyStart","identify","identifyEnd","identifyAborted","userIdChanged","registerPlugins","enablePlugin","disablePlugin","online","offline","setItemStart","setItem","setItemEnd","setItemAborted","removeItemStart","removeItem","removeItemEnd","removeItemAborted"],ah=["name","EVENTS","config","loaded"],te=id.reduce(function(e,n){return e[n]=n,e},{registerPluginType:function(e){return"registerPlugin:"+e},pluginReadyType:function(e){return"ready:"+e}}),yS=/^utm_/,xS=/^an_prop_/,wS=/^an_trait_/;function rN(e){var n=e.storage.setItem;return function(t){return function(i){return function(r){if(r.type===te.bootstrap){var o=r.params,a=r.user,s=r.persistedUser,c=r.initialUser,l=s.userId===a.userId;s.anonymousId!==a.anonymousId&&n(Zi,a.anonymousId),l||n(kr,a.userId),c.traits&&n(Vo,ee({},l&&s.traits?s.traits:{},c.traits));var d=Object.keys(r.params);if(d.length){var p=o.an_uid,f=o.an_event,h=d.reduce(function(g,v){if(v.match(yS)||v.match(/^(d|g)clid/)){var y=v.replace(yS,"");g.campaign[y==="campaign"?"name":y]=o[v]}return v.match(xS)&&(g.props[v.replace(xS,"")]=o[v]),v.match(wS)&&(g.traits[v.replace(wS,"")]=o[v]),g},{campaign:{},props:{},traits:{}});t.dispatch(ee({type:te.params,raw:o},h,p?{userId:p}:{})),p&&setTimeout(function(){return e.identify(p,h.traits)},0),f&&setTimeout(function(){return e.track(f,h.props)},0),Object.keys(h.campaign).length&&t.dispatch({type:te.campaign,campaign:h.campaign})}}return i(r)}}}}function oN(e){return function(n,t){if(n===void 0&&(n={}),t===void 0&&(t={}),t.type===te.setItemEnd){if(t.key===Zi)return ee({},n,{anonymousId:t.value});if(t.key===kr)return ee({},n,{userId:t.value})}switch(t.type){case te.identify:return Object.assign({},n,{userId:t.userId,traits:ee({},n.traits,t.traits)});case te.reset:return[kr,Zi,Vo].forEach(function(i){e.removeItem(i)}),Object.assign({},n,{userId:null,anonymousId:null,traits:{}});default:return n}}}function CS(e){return{userId:e.getItem(kr),anonymousId:e.getItem(Zi),traits:e.getItem(Vo)}}var sh=function(e){return ui+"TEMP"+ui+e};function aN(e){var n=e.storage,t=n.setItem,i=n.removeItem,r=n.getItem;return function(o){return function(a){return function(s){var c=s.userId,l=s.traits,d=s.options;if(s.type===te.reset&&([kr,Vo,Zi].forEach(function(h){i(h)}),[Ui,Bo,"traits"].forEach(function(h){kn(sh(h))})),s.type===te.identify){r(Zi)||t(Zi,ds());var p=r(kr),f=r(Vo)||{};p&&p!==c&&o.dispatch({type:te.userIdChanged,old:{userId:p,traits:f},new:{userId:c,traits:l},options:d}),c&&t(kr,c),l&&t(Vo,ee({},f,l))}return a(s)}}}}var ps={};function SS(e,n){ps[e]&&Dn(ps[e])&&(ps[e](n),delete ps[e])}function $S(e,n,t){return new Promise(function(i,r){return n()?i(e):t<1?r(ee({},e,{queue:!0})):new Promise(function(o){return setTimeout(o,10)}).then(function(o){return $S(e,n,t-10).then(i,r)})})}function sN(e){return{abort:e}}var eh=function(e){var n=e.data,t=e.action,i=e.instance,r=e.state,o=e.allPlugins,a=e.allMatches,s=e.store,c=e.EVENTS;try{var l=r.plugins,d=r.context,p=t.type,f=p.match(Uo),h=n.exact.map(function(y){return y.pluginName});f&&(h=a.during.map(function(y){return y.pluginName}));var g=(function(y,I){return function(F,X,L){var w=X.config,V=X.name,Q=V+"."+F.type;L&&(Q=L.event);var se=F.type.match(Uo)?(function(ye,Se,Te,we,Pe){return function($e,j){var Ie=we?we.name:ye,Le=j&&hs(j)?j:Te;if(we&&(!(Le=j&&hs(j)?j:[ye]).includes(ye)||Le.length!==1))throw new Error("Method "+Se+" can only abort "+ye+" plugin. "+JSON.stringify(Le)+" input valid");return ee({},Pe,{abort:{reason:$e,plugins:Le,caller:Se,_:Ie}})}})(V,Q,I,L,F):(function(ye,Se){return function(){throw new Error(ye.type+" action not cancellable. Remove abort in "+Se)}})(F,Q);return{payload:cN(F),instance:y,config:w||{},abort:se}}})(i,h),v=n.exact.reduce(function(y,I){var F=I.pluginName,X=I.methodName,L=!1;return X.match(/^initialize/)||X.match(/^reset/)||(L=!l[F].loaded),d.offline&&X.match(/^(page|track|identify)/)&&(L=!0),y[""+F]=L,y},{});return Promise.resolve(n.exact.reduce(function(y,I,F){var X=I.pluginName;return Promise.resolve(y).then(function(L){function w(){return Promise.resolve(L)}var V=(function(){if(n.namespaced&&n.namespaced[X])return Promise.resolve(n.namespaced[X].reduce(function(Q,se,ye){return Promise.resolve(Q).then(function(Se){return se.method&&Dn(se.method)?((function($e,j){var Ie=OS($e);if(Ie&&Ie.name===j){var Le=OS(Ie.method);throw new Error([j+" plugin is calling method "+$e,"Plugins cant call self","Use "+Ie.method+" "+(Le?"or "+Le.method:"")+" in "+j+" plugin insteadof "+$e].join(`
`))}})(se.methodName,se.pluginName),Promise.resolve(se.method({payload:Se,instance:i,abort:(Te=Se,we=X,Pe=se.pluginName,function($e,j){return ee({},Te,{abort:{reason:$e,plugins:j||[we],caller:p,from:Pe||we}})}),config:DS(se.pluginName,l,o),plugins:l})).then(function($e){var j=kt($e)?$e:{};return Promise.resolve(ee({},Se,j))})):Se;var Te,we,Pe})},Promise.resolve(t))).then(function(Q){L[X]=Q});L[X]=t})();return V&&V.then?V.then(w):w()})},Promise.resolve({}))).then(function(y){return Promise.resolve(n.exact.reduce(function(I,F,X){try{var L=n.exact.length===X+1,w=F.pluginName,V=o[w];return Promise.resolve(I).then(function(Q){var se=y[w]?y[w]:{};if(f&&(se=Q),nh(se,w))return th({data:se,method:p,instance:i,pluginName:w,store:s}),Promise.resolve(Q);if(nh(Q,w))return L&&th({data:Q,method:p,instance:i,store:s}),Promise.resolve(Q);if(v.hasOwnProperty(w)&&v[w]===!0)return s.dispatch({type:"queue",plugin:w,payload:se,_:{called:"queue",from:"queueMechanism"}}),Promise.resolve(Q);var ye=g(y[w],o[w]);return Promise.resolve(V[p]({abort:ye.abort,payload:se,instance:i,config:DS(w,l,o),plugins:l})).then(function(Se){var Te=kt(Se)?Se:{},we=ee({},Q,Te),Pe=y[w];if(nh(Pe,w))th({data:Pe,method:p,instance:i,pluginName:w,store:s});else{var $e=p+":"+w;($e.match(/:/g)||[]).length<2&&!p.match(ES)&&!p.match(IS)&&i.dispatch(ee({},f?we:se,{type:$e,_:{called:$e,from:"submethod"}}))}return Promise.resolve(we)})})}catch(Q){return Promise.reject(Q)}},Promise.resolve(t))).then(function(I){if(!(p.match(Uo)||p.match(/^registerPlugin/)||p.match(IS)||p.match(ES)||p.match(/^params/)||p.match(/^userIdChanged/))){if(c.plugins.includes(p),I._&&I._.originalAction===p)return I;var F=ee({},I,{_:{originalAction:I.type,called:I.type,from:"engineEnd"}});jS(I,n.exact.length)&&!p.match(/End$/)&&(F=ee({},F,{type:I.type+"Aborted"})),s.dispatch(F)}return I})})}catch(y){return Promise.reject(y)}},Uo=/Start$/,ES=/^bootstrap/,IS=/^ready/;function th(e){var n=e.pluginName,t=e.method+"Aborted"+(n?":"+n:"");e.store.dispatch(ee({},e.data,{type:t,_:{called:t,from:"abort"}}))}function DS(e,n,t){var i=n[e]||t[e];return i&&i.config?i.config:{}}function kS(e,n){return n.reduce(function(t,i){return i[e]?t.concat({methodName:e,pluginName:i.name,method:i[e]}):t},[])}function MS(e,n){var t=e.replace(Uo,""),i=n?":"+n:"";return[""+e+i,""+t+i,t+"End"+i]}function nh(e,n){var t=e.abort;return!!t&&(t===!0||AS(t,n)||t&&AS(t.plugins,n))}function jS(e,n){var t=e.abort;if(!t)return!1;if(t===!0||pi(t))return!0;var i=t.plugins;return hs(t)&&t.length===n||hs(i)&&i.length===n}function hs(e){return Array.isArray(e)}function AS(e,n){return!(!e||!hs(e))&&e.includes(n)}function OS(e){var n=e.match(/(.*):(.*)/);return!!n&&{method:n[1],name:n[2]}}function cN(e){return Object.keys(e).reduce(function(n,t){return t==="type"||(n[t]=kt(e[t])?Object.assign({},e[t]):e[t]),n},{})}function lN(e,n,t){var i={};return function(r){return function(o){return function(a){try{var s,c=function(L){return s?L:o(p)},l=a.type,d=a.plugins,p=a;if(a.abort)return Promise.resolve(o(a));if(l===te.enablePlugin&&r.dispatch({type:te.initializeStart,plugins:d,disabled:[],fromEnable:!0,meta:a.meta}),l===te.disablePlugin&&setTimeout(function(){return SS(a.meta.rid,{payload:a})},0),l===te.initializeEnd){var f=n(),h=Object.keys(f),g=h.filter(function(L){return d.includes(L)}).map(function(L){return f[L]}),v=[],y=[],I=a.disabled,F=g.map(function(L){var w=L.loaded,V=L.name,Q=L.config;return $S(L,function(){return w({config:Q})},1e4).then(function(se){return i[V]||(r.dispatch({type:te.pluginReadyType(V),name:V,events:Object.keys(L).filter(function(ye){return!ah.includes(ye)})}),i[V]=!0),v=v.concat(V),L}).catch(function(se){if(se instanceof Error)throw new Error(se);return y=y.concat(se.name),se})});Promise.all(F).then(function(L){var w={plugins:v,failed:y,disabled:I};setTimeout(function(){h.length===F.length+I.length&&r.dispatch(ee({},{type:te.ready},w))},0)})}var X=(function(){if(l!==te.bootstrap)return/^ready:([^:]*)$/.test(l)&&setTimeout(function(){return(function(L,w,V){var Q={},se=w(),ye=L.getState(),Se=ye.plugins,Te=ye.queue,we=ye.user;if(!ye.context.offline&&Te&&Te.actions&&Te.actions.length){var Pe=Te.actions.reduce(function(j,Ie,Le){return Se[Ie.plugin].loaded?(j.process.push(Ie),j.processIndex.push(Le)):(j.requeue.push(Ie),j.requeueIndex.push(Le)),j},{processIndex:[],process:[],requeue:[],requeueIndex:[]});if(Pe.processIndex&&Pe.processIndex.length){Pe.processIndex.forEach(function(j){var Ie=Te.actions[j],Le=Ie.plugin,bn=Ie.payload.type,b=se[Le][bn];if(b&&Dn(b)){var x,P=(function(ue,Xe){return ue===void 0&&(ue={}),Xe===void 0&&(Xe={}),[Ui,Bo].reduce(function(Me,Ue){return ue.hasOwnProperty(Ue)&&Xe[Ue]&&Xe[Ue]!==ue[Ue]&&(Me[Ue]=Xe[Ue]),Me},ue)})(Ie.payload,we),G=Q[P.meta.rid];if(!G&&(x=b({payload:P,config:Se[Le].config,instance:V,abort:sN}))&&kt(x)&&x.abort)return void(Q[P.meta.rid]=!0);if(!G){var xe=bn+":"+Le;L.dispatch(ee({},P,{type:xe,_:{called:xe,from:"queueDrain"}}))}}});var $e=Te.actions.filter(function(j,Ie){return!~Pe.processIndex.indexOf(Ie)});Te.actions=$e}}})(r,n,e)},0),Promise.resolve((function(L,w,V,Q,se){try{var ye=Dn(w)?w():w,Se=L.type,Te=Se.replace(Uo,"");if(L._&&L._.called)return Promise.resolve(L);var we=V.getState(),Pe=(Ie=ye,(Le=we.plugins)===void 0&&(Le={}),(bn=L.options)===void 0&&(bn={}),Object.keys(Ie).filter(function(b){var x=bn.plugins||{};return mS(x[b])?x[b]:x.all!==!1&&(!Le[b]||Le[b].enabled!==!1)}).map(function(b){return Ie[b]}));Se===te.initializeStart&&L.fromEnable&&(Pe=Object.keys(we.plugins).filter(function(b){var x=we.plugins[b];return L.plugins.includes(b)&&!x.initialized}).map(function(b){return ye[b]}));var $e=Pe.map(function(b){return b.name}),j=(function(b,x){var P=MS(b).map(function(G){return kS(G,x)});return x.reduce(function(G,xe){var ue=xe.name,Xe=MS(b,ue).map(function(Yn){return kS(Yn,x)}),Me=Xe[0],Ue=Xe[1],Ne=Xe[2];return Me.length&&(G.beforeNS[ue]=Me),Ue.length&&(G.duringNS[ue]=Ue),Ne.length&&(G.afterNS[ue]=Ne),G},{before:P[0],beforeNS:{},during:P[1],duringNS:{},after:P[2],afterNS:{}})})(Se,Pe);return Promise.resolve(eh({action:L,data:{exact:j.before,namespaced:j.beforeNS},state:we,allPlugins:ye,allMatches:j,instance:V,store:Q,EVENTS:se})).then(function(b){function x(){var xe=(function(){if(Se.match(Uo))return Promise.resolve(eh({action:ee({},P,{type:Te+"End"}),data:{exact:j.after,namespaced:j.afterNS},state:we,allPlugins:ye,allMatches:j,instance:V,store:Q,EVENTS:se})).then(function(ue){ue.meta&&ue.meta.hasCallback&&SS(ue.meta.rid,{payload:ue})})})();return xe&&xe.then?xe.then(function(){return b}):b}if(jS(b,$e.length))return b;var P,G=(function(){if(Se!==Te)return Promise.resolve(eh({action:ee({},b,{type:Te}),data:{exact:j.during,namespaced:j.duringNS},state:we,allPlugins:ye,allMatches:j,instance:V,store:Q,EVENTS:se})).then(function(xe){P=xe});P=b})();return G&&G.then?G.then(x):x()})}catch(b){return Promise.reject(b)}var Ie,Le,bn})(a,n,e,r,t)).then(function(L){var w=o(L);return s=1,w})})();return Promise.resolve(X&&X.then?X.then(c):c(X))}catch(L){return Promise.reject(L)}}}}}function dN(e){return function(n){return function(t){return function(i){var r=i.type,o=i.key,a=i.value,s=i.options;if(r===te.setItem||r===te.removeItem){if(i.abort)return t(i);r===te.setItem?e.setItem(o,a,s):e.removeItem(o,s)}return t(i)}}}}var uN=function(){var e=this;this.before=[],this.after=[],this.addMiddleware=function(n,t){e[t]=e[t].concat(n)},this.removeMiddleware=function(n,t){var i=e[t].findIndex(function(r){return r===n});i!==-1&&(e[t]=[].concat(e[t].slice(0,i),e[t].slice(i+1)))},this.dynamicMiddlewares=function(n){return function(t){return function(i){return function(r){var o={getState:t.getState,dispatch:function(s){return t.dispatch(s)}},a=e[n].map(function(s){return s(o)});return Ho.apply(void 0,a)(i)(r)}}}}};function pN(e){return function(n,t){n===void 0&&(n={});var i={};if(t.type==="initialize:aborted")return n;if(/^registerPlugin:([^:]*)$/.test(t.type)){var r=RS(t.type,"registerPlugin"),o=e()[r];if(!o||!r)return n;var a=t.enabled,s=o.config;return i[r]={enabled:a,initialized:!!a&&!o.initialize,loaded:!!a&&!!o.loaded({config:s}),config:s},ee({},n,i)}if(/^initialize:([^:]*)$/.test(t.type)){var c=RS(t.type,te.initialize),l=e()[c];return l&&c?(i[c]=ee({},n[c],{initialized:!0,loaded:!!l.loaded({config:l.config})}),ee({},n,i)):n}if(/^ready:([^:]*)$/.test(t.type))return i[t.name]=ee({},n[t.name],{loaded:!0}),ee({},n,i);switch(t.type){case te.disablePlugin:return ee({},n,TS(t.plugins,!1,n));case te.enablePlugin:return ee({},n,TS(t.plugins,!0,n));default:return n}}}function RS(e,n){return e.substring(n.length+1,e.length)}function TS(e,n,t){return e.reduce(function(i,r){return i[r]=ee({},t[r],{enabled:n}),i},t)}function BS(e){try{return JSON.parse(JSON.stringify(e))}catch{}return e}var mN={last:{},history:[]};function hN(e,n){e===void 0&&(e=mN);var t=n.options,i=n.meta;if(n.type===te.track){var r=BS(ee({event:n.event,properties:n.properties},Object.keys(t).length&&{options:t},{meta:i}));return ee({},e,{last:r,history:e.history.concat(r)})}return e}var fN={actions:[]};function gN(e,n){e===void 0&&(e=fN);var t=n.payload;switch(n.type){case"queue":var i;return i=t&&t.type&&t.type===te.identify?[n].concat(e.actions):e.actions.concat(n),ee({},e,{actions:i});case"dequeue":return[];default:return e}}var VS=/#.*$/;function vN(e){var n=/(http[s]?:\/\/)?([^\/\s]+\/)(.*)/g.exec(e);return"/"+(n&&n[3]?n[3].split("?")[0].replace(VS,""):"")}var US,_N=function(e){if(e===void 0&&(e={}),!Gn)return e;var n=document,t=n.title,i=n.referrer,r=window,o=r.location,a=r.innerWidth,s=r.innerHeight,c=o.hash,l=o.search,d=(function(f){var h=(function(){if(Gn){for(var g,v=document.getElementsByTagName("link"),y=0;g=v[y];y++)if(g.getAttribute("rel")==="canonical")return g.getAttribute("href")}})();return h?h.match(/\?/)?h:h+f:window.location.href.replace(VS,"")})(l),p={title:t,url:d,path:vN(d),hash:c,search:l,width:a,height:s};return i&&i!==""&&(p.referrer=i),ee({},p,e)},bN={last:{},history:[]};function yN(e,n){e===void 0&&(e=bN);var t=n.options;if(n.type===te.page){var i=BS(ee({properties:n.properties,meta:n.meta},Object.keys(t).length&&{options:t}));return ee({},e,{last:i,history:e.history.concat(i)})}return e}US={};var PS={initialized:!1,sessionId:ds(),app:null,version:null,debug:!1,offline:!!Gn&&!navigator.onLine,os:{name:"na"},userAgent:Gn?navigator.userAgent:"node",library:{name:oh,version:"0.13.1"},timezone:void 0,locale:void 0,campaign:{},referrer:US};function xN(e,n){e===void 0&&(e=PS);var t=e.initialized,i=n.campaign;switch(n.type){case te.campaign:return ee({},e,{campaign:i});case te.offline:return ee({},e,{offline:!0});case te.online:return ee({},e,{offline:!1});default:return t?e:ee({},PS,e,{initialized:!0})}}var wN=["plugins","reducers","storage"];function HS(){return _n(oh,[]),function(e){return function(n,t,i){var r=e(n,t,i),o=r.dispatch;return Object.assign(r,{dispatch:function(a){return Dr[Ir][oh].push(a.action||a),o(a)}})}}}function NS(e){return function(){return Ho(Ho.apply(null,arguments),HS())}}function ih(e){return e?fS(e)?e:[e]:[]}function FS(e,n,t){e===void 0&&(e={});var i,r,o=ds();return n&&(ps[o]=(i=n,r=(function(a){for(var s,c=a||Array.prototype.slice.call(arguments),l=0;l<c.length;l++)if(Dn(c[l])){s=c[l];break}return s})(t),function(a){r&&r(a),i(a)})),ee({},e,{rid:o,ts:new Date().getTime()},n?{hasCallback:!0}:{})}function ZS(e){e===void 0&&(e={});var n=e.reducers||{},t=e.initialUser||{},i=(e.plugins||[]).reduce(function(b,x){if(Dn(x))return b.middlewares=b.middlewares.concat(x),b;if(x.NAMESPACE&&(x.name=x.NAMESPACE),!x.name)throw new Error("https://lytics.dev/errors/1");x.config||(x.config={});var P=x.EVENTS?Object.keys(x.EVENTS).map(function(ue){return x.EVENTS[ue]}):[];b.pluginEnabled[x.name]=!(x.enabled===!1||x.config.enabled===!1),delete x.enabled,x.methods&&(b.methods[x.name]=Object.keys(x.methods).reduce(function(ue,Xe){var Me;return ue[Xe]=(Me=x.methods[Xe],function(){for(var Ue=Array.prototype.slice.call(arguments),Ne=new Array(Me.length),Yn=0;Yn<Ue.length;Yn++)Ne[Yn]=Ue[Yn];return Ne[Ne.length]=w,Me.apply({instance:w},Ne)}),ue},{}),delete x.methods);var G=Object.keys(x).concat(P),xe=new Set(b.events.concat(G));if(b.events=Array.from(xe),b.pluginsArray=b.pluginsArray.concat(x),b.plugins[x.name])throw new Error(x.name+"AlreadyLoaded");return b.plugins[x.name]=x,b.plugins[x.name].loaded||(b.plugins[x.name].loaded=function(){return!0}),b},{plugins:{},pluginEnabled:{},methods:{},pluginsArray:[],middlewares:[],events:[]}),r=e.storage?e.storage:{getItem:vn,setItem:_n,removeItem:kn},o=(function(b){return function(x,P,G){return P.getState("user")[x]||(G&&kt(G)&&G[x]?G[x]:CS(b)[x]||vn(sh(x))||null)}})(r),a=i.plugins,s=i.events.filter(function(b){return!ah.includes(b)}).sort(),c=new Set(s.concat(id).filter(function(b){return!ah.includes(b)})),l=Array.from(c).sort(),d=function(){return a},p=new uN,f=p.addMiddleware,h=p.removeMiddleware,g=p.dynamicMiddlewares,v=function(){throw new Error("Abort disabled inListener")},y=_S(),I=CS(r),F=ee({},I,t,y.an_uid?{userId:y.an_uid}:{},y.an_aid?{anonymousId:y.an_aid}:{});F.anonymousId||(F.anonymousId=ds());var X=ee({enable:function(b,x){return new Promise(function(P){j.dispatch({type:te.enablePlugin,plugins:ih(b),_:{originalAction:te.enablePlugin}},P,[x])})},disable:function(b,x){return new Promise(function(P){j.dispatch({type:te.disablePlugin,plugins:ih(b),_:{originalAction:te.disablePlugin}},P,[x])})}},i.methods),L=!1,w={identify:function(b,x,P,G){try{var xe=pi(b)?b:null,ue=kt(b)?b:x,Xe=P||{},Me=w.user();_n(sh(Ui),xe);var Ue=xe||ue.userId||o(Ui,w,ue);return Promise.resolve(new Promise(function(Ne){j.dispatch(ee({type:te.identifyStart,userId:Ue,traits:ue||{},options:Xe,anonymousId:Me.anonymousId},Me.id&&Me.id!==xe&&{previousId:Me.id}),Ne,[x,P,G])}))}catch(Ne){return Promise.reject(Ne)}},track:function(b,x,P,G){try{var xe=kt(b)?b.event:b;if(!xe||!pi(xe))throw new Error("EventMissing");var ue=kt(b)?b:x||{},Xe=kt(P)?P:{};return Promise.resolve(new Promise(function(Me){j.dispatch({type:te.trackStart,event:xe,properties:ue,options:Xe,userId:o(Ui,w,x),anonymousId:o(Bo,w,x)},Me,[x,P,G])}))}catch(Me){return Promise.reject(Me)}},page:function(b,x,P){try{var G=kt(b)?b:{},xe=kt(x)?x:{};return Promise.resolve(new Promise(function(ue){j.dispatch({type:te.pageStart,properties:_N(G),options:xe,userId:o(Ui,w,G),anonymousId:o(Bo,w,G)},ue,[b,x,P])}))}catch(ue){return Promise.reject(ue)}},user:function(b){if(b===Ui||b==="id")return o(Ui,w);if(b===Bo||b==="anonId")return o(Bo,w);var x=w.getState("user");return b?(0,Ql.default)(x,b):x},reset:function(b){return new Promise(function(x){j.dispatch({type:te.resetStart},x,b)})},ready:function(b){return L&&b({plugins:X,instance:w}),w.on(te.ready,function(x){b&&b(x),L=!0})},on:function(b,x){if(!b||!Dn(x))return!1;if(b===te.bootstrap)throw new Error(".on disabled for "+b);var P=/Start$|Start:/;if(b==="*"){var G=function(Me){return function(Ue){return function(Ne){return Ne.type.match(P)&&x({payload:Ne,instance:w,plugins:a}),Ue(Ne)}}},xe=function(Me){return function(Ue){return function(Ne){return Ne.type.match(P)||x({payload:Ne,instance:w,plugins:a}),Ue(Ne)}}};return f(G,td),f(xe,nd),function(){h(G,td),h(xe,nd)}}var ue=b.match(P)?td:nd,Xe=function(Me){return function(Ue){return function(Ne){return Ne.type===b&&x({payload:Ne,instance:w,plugins:a,abort:v}),Ue(Ne)}}};return f(Xe,ue),function(){return h(Xe,ue)}},once:function(b,x){if(!b||!Dn(x))return!1;if(b===te.bootstrap)throw new Error(".once disabled for "+b);var P=w.on(b,function(G){x({payload:G.payload,instance:w,plugins:a,abort:v}),P()});return P},getState:function(b){var x=j.getState();return b?(0,Ql.default)(x,b):Object.assign({},x)},dispatch:function(b){var x=pi(b)?{type:b}:b;if(id.includes(x.type))throw new Error("reserved action "+x.type);var P=ee({},x,{_:ee({originalAction:x.type},b._||{})});j.dispatch(P)},enablePlugin:X.enable,disablePlugin:X.disable,plugins:X,storage:{getItem:r.getItem,setItem:function(b,x,P){j.dispatch({type:te.setItemStart,key:b,value:x,options:P})},removeItem:function(b,x){j.dispatch({type:te.removeItemStart,key:b,options:x})}},setAnonymousId:function(b,x){w.storage.setItem(Zi,b,x)},events:{core:id,plugins:s}},V=i.middlewares.concat([function(b){return function(x){return function(P){return P.meta||(P.meta=FS()),x(P)}}},g(td),lN(w,d,{all:l,plugins:s}),dN(r),rN(w),aN(w),g(nd)]),Q={context:xN,user:oN(r),page:yN,track:hN,plugins:pN(d),queue:gN},se=Ho,ye=Ho;if(Gn&&e.debug){var Se=window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__;Se&&(se=Se({trace:!0,traceLimit:25})),ye=function(){return arguments.length===0?HS():kt(typeof arguments[0])?NS():NS().apply(null,arguments)}}var Te,we=(function(b){return Object.keys(b).reduce(function(x,P){return wN.includes(P)||(x[P]=b[P]),x},{})})(e),Pe=i.pluginsArray.reduce(function(b,x){var P=x.name,G=x.config,xe=x.loaded,ue=i.pluginEnabled[P];return b[P]={enabled:ue,initialized:!!ue&&!x.initialize,loaded:!!xe({config:G}),config:G},b},{}),$e={context:we,user:F,plugins:Pe},j=LS((function(b){for(var x=Object.keys(b),P={},G=0;G<x.length;G++){var xe=x[G];typeof b[xe]===Hi&&(P[xe]=b[xe])}var ue,Xe=Object.keys(P);try{(function(Me){Object.keys(Me).forEach(function(Ue){var Ne=Me[Ue];if(typeof Ne(void 0,{type:rh})===mi||typeof Ne(void 0,{type:tN})===mi)throw new Error(ms+" "+Ue+" "+mi)})})(P)}catch(Me){ue=Me}return function(Me,Ue){if(Me===void 0&&(Me={}),ue)throw ue;for(var Ne=!1,Yn={},Qd=0;Qd<Xe.length;Qd++){var As=Xe[Qd],bf=Me[As],Jd=(0,P[As])(bf,Ue);if(typeof Jd===mi){var VD=nN(As,Ue);throw new Error(VD)}Yn[As]=Jd,Ne=Ne||Jd!==bf}return Ne?Yn:Me}})(ee({},Q,n)),$e,ye(se(iN.apply(void 0,V))));j.dispatch=(Te=j.dispatch,function(b,x,P){var G=ee({},b,{meta:FS(b.meta,x,ih(P))});return Te.apply(null,[G])});var Ie=Object.keys(a);j.dispatch({type:te.bootstrap,plugins:Ie,config:we,params:y,user:F,initialUser:t,persistedUser:I});var Le=Ie.filter(function(b){return i.pluginEnabled[b]}),bn=Ie.filter(function(b){return!i.pluginEnabled[b]});return j.dispatch({type:te.registerPlugins,plugins:Ie,enabled:i.pluginEnabled}),i.pluginsArray.map(function(b,x){var P=b.bootstrap,G=b.config,xe=b.name;P&&Dn(P)&&P({instance:w,config:G,payload:b}),j.dispatch({type:te.registerPluginType(xe),name:xe,enabled:i.pluginEnabled[xe],plugin:b}),i.pluginsArray.length===x+1&&j.dispatch({type:te.initializeStart,plugins:Le,disabled:bn})}),w}var td="before",nd="after";var Gi="cookie",Mr=dh(),ch=rd,GS=rd;function lh(e){return Mr?rd(e,"",-1):kn(e)}function dh(){if(Mr!==void 0)return Mr;var e=Gi+Gi;try{rd(e,e),Mr=document.cookie.indexOf(e)!==-1,lh(e)}catch{Mr=!1}return Mr}function rd(e,n,t,i,r,o){if(typeof window<"u"){var a=arguments.length>1;return Mr===!1&&(a?_n(e,n):vn(e)),a?document.cookie=e+"="+encodeURIComponent(n)+(t?"; expires="+new Date(+new Date+1e3*t).toUTCString()+(i?"; path="+i:"")+(r?"; domain="+r:"")+(o?"; secure":""):""):decodeURIComponent((("; "+document.cookie).split("; "+e+"=")[1]||"").split(";")[0])}}var Wn="localStorage",WS=us.bind(null,Wn),JZ=Vi(Wn,"getItem",vn),e4=Vi(Wn,"setItem",_n),t4=Vi(Wn,"removeItem",kn);var qn="sessionStorage",qS=us.bind(null,qn),r4=Vi(qn,"getItem",vn),o4=Vi(qn,"setItem",_n),a4=Vi(qn,"removeItem",kn);function Zo(e){var n=e;try{if((n=JSON.parse(e))==="true")return!0;if(n==="false")return!1;if(kt(n))return n;parseFloat(n)===n&&(n=parseFloat(n))}catch{}if(n!==null&&n!=="")return n}var CN=WS(),SN=qS(),EN=dh();function KS(e,n){if(e){var t=uh(n),i=!fh(t),r=ph(t)?Zo(localStorage.getItem(e)):void 0;if(i&&!Er(r))return r;var o=mh(t)?Zo(ch(e)):void 0;if(i&&o)return o;var a=hh(t)?Zo(sessionStorage.getItem(e)):void 0;if(i&&a)return a;var s=vn(e);return i?s:{localStorage:r,sessionStorage:a,cookie:o,global:s}}}function IN(e,n,t){if(e&&!Er(n)){var i={},r=uh(t),o=JSON.stringify(n),a=!fh(r);return ph(r)&&(i[Wn]=od(Wn,n,Zo(localStorage.getItem(e))),localStorage.setItem(e,o),a)?i[Wn]:mh(r)&&(i[Gi]=od(Gi,n,Zo(ch(e))),GS(e,o),a)?i[Gi]:hh(r)&&(i[qn]=od(qn,n,Zo(sessionStorage.getItem(e))),sessionStorage.setItem(e,o),a)?i[qn]:(i[Bi]=od(Bi,n,vn(e)),_n(e,n),a?i[Bi]:i)}}function DN(e,n){if(e){var t=uh(n),i=KS(e,Jm),r={};return!Er(i.localStorage)&&ph(t)&&(localStorage.removeItem(e),r[Wn]=i.localStorage),!Er(i.cookie)&&mh(t)&&(lh(e),r[Gi]=i.cookie),!Er(i.sessionStorage)&&hh(t)&&(sessionStorage.removeItem(e),r[qn]=i.sessionStorage),!Er(i.global)&&ad(t,Bi)&&(kn(e),r[Bi]=i.global),r}}function uh(e){return e?pi(e)?e:e.storage:Qm}function ph(e){return CN&&ad(e,Wn)}function mh(e){return EN&&ad(e,Gi)}function hh(e){return SN&&ad(e,qn)}function fh(e){return e===Jm||e==="all"}function ad(e,n){return e===Qm||e===n||fh(e)}function od(e,n,t){return{location:e,current:n,previous:t}}var YS={setItem:IN,getItem:KS,removeItem:DN};function kN(e,n,t){return n in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function XS(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);n&&(i=i.filter(function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable})),t.push.apply(t,i)}return t}function QS(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?XS(Object(t),!0).forEach(function(i){kN(e,i,t[i])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):XS(Object(t)).forEach(function(i){Object.defineProperty(e,i,Object.getOwnPropertyDescriptor(t,i))})}return e}function JS(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n={storage:YS};return ZS(QS(QS({},n),e))}var eE="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var tE=(e=21)=>{let n="",t=crypto.getRandomValues(new Uint8Array(e|=0));for(;e--;)n+=eE[t[e]&63];return n};var _h=eu(nE());function iE(e){return Object.values(pt).reduce((n,t)=>(n[t]=e,n),{})}var MN=iE(!0),AN=iE(!1),rE={[pt.Necessary]:!0},gh=m(m({},AN),rE),vh=(()=>{class e{categories_=z(gh);categories=this.categories_.asReadonly();isCategoryEnabled(t){return this.categories()[t]}isEventEnabled(t,i){return i!==void 0&&this.isCategoryEnabled(i)}enableAllCategories(){this.categories_.set(MN)}disableAllCategories(){this.categories_.set(gh)}updateCategories(t){this.categories_.update(i=>m(m(m({},i),t),rE))}enableCategory(t){this.updateCategories({[t]:!0})}disableCategory(t){this.updateCategories({[t]:!1})}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"platform"})}return e})();var oE="__hra-analytics-session-id",aE=zi("Analytics plugins",{multi:!0}),ON=aE[0],N4=aE[1];function ld(){St(ld);let e=u(Go),n=fm();return(t,i)=>e.logEvent(t,m({path:n()},i))}var Go=(()=>{class e{appConfig=qa();plugins=ON({optional:!0})??[];consent=u(vh);instance=JS({app:this.appConfig.name,version:this.appConfig.version,debug:no(),storage:null,plugins:[Wl({isEventEnabled:(t,i)=>this.consent.isEventEnabled(t,i)}),Gl({sessionId:this.getSessionId()}),...this.plugins]});logPageView(t){this.instance.page(t)}logEvent(t,i){let{type:r,category:o}=t;this.instance.track(r,i,{eventObj:t,category:o})}getSessionId(){let t=_h.default.session.get(oE);return(!t||typeof t!="string")&&(t=tE(10),_h.default.session.set(oE,t)),t}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var bh=(()=>{class e{renderer=u(Qe);el=u(Z).nativeElement;logEvent_=ld();constructor(){mt(t=>{let i=this.triggerOn()??this.event().trigger??"click";if(i!=="none"&&!this.disabled()){let{el:r,renderer:o}=this,a=this.logEvent.bind(this,i),s=i.split(":",2),[c,l]=s.length===2?s:[r,i],d=o.listen(c,l,a);t(()=>setTimeout(()=>d()))}})}logEvent(t,i,r={}){let o=this.props();this.logEvent_(this.event(),m(m({trigger:t,triggerData:i},o!==""?o:{}),r))}static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e})}return e})();var on=(()=>{class e extends bh{event=()=>Gt.Click;props=k("",{alias:"hraClickEvent"});triggerOn=k(void 0,{alias:"hraClickEventTriggerOn"});disabled=k(!1,{alias:"hraClickEventDisabled",transform:N});static \u0275fac=(()=>{let t;return function(r){return(t||(t=st(e)))(r||e)}})();static \u0275dir=C({type:e,selectors:[["","hraClickEvent",""]],inputs:{props:[1,"hraClickEvent","props"],triggerOn:[1,"hraClickEventTriggerOn","triggerOn"],disabled:[1,"hraClickEventDisabled","disabled"]},exportAs:["hraClickEvent"],features:[ze]})}return e})();var RN=(()=>{class e extends bh{event=()=>Gt.Hover;props=k("",{alias:"hraHoverEvent"});triggerOn=k(void 0,{alias:"hraHoverEventTriggerOn"});disabled=k(!1,{alias:"hraHoverEventDisabled",transform:N});static \u0275fac=(()=>{let t;return function(r){return(t||(t=st(e)))(r||e)}})();static \u0275dir=C({type:e,selectors:[["","hraHoverEvent",""]],inputs:{props:[1,"hraHoverEvent","props"],triggerOn:[1,"hraHoverEventTriggerOn","triggerOn"],disabled:[1,"hraHoverEventDisabled","disabled"]},exportAs:["hraHoverEvent"],features:[ze]})}return e})();var TN=(()=>{class e extends bh{event=()=>Gt.ModelChange;props=()=>"";propsOrFilter=k("",{alias:"hraModelChangeEvent"});triggerOn=()=>"none";disabled=k(!1,{alias:"hraModelChangeEventDisabled",transform:N});ngControl=u(vr);destroyRef=u(un);ngAfterViewInit(){let{valueChanges:t}=this.ngControl;t?.pipe(fr(this.destroyRef),qr(1)).subscribe(i=>{let r=this.selectProps(i,this.propsOrFilter());this.logEvent(void 0,void 0,r)})}selectProps(t,i){if(i==="")return{value:t};if(typeof i=="function")return{value:i(t)};if(typeof i=="object"&&!Array.isArray(i))return m({value:t},i);if(t==null||i.length===0)return{value:{}};let r=t,o={};for(let a of i)a in r&&(o[a]=r[a]);return{value:o}}static \u0275fac=(()=>{let t;return function(r){return(t||(t=st(e)))(r||e)}})();static \u0275dir=C({type:e,selectors:[["","hraModelChangeEvent",""]],inputs:{propsOrFilter:[1,"hraModelChangeEvent","propsOrFilter"],disabled:[1,"hraModelChangeEventDisabled","disabled"]},exportAs:["hraModelChangeEvent"],features:[ze]})}return e})();function Ar(e){try{return new URL(e),!0}catch{return!1}}function Wi(e,n){if(e){if(!n)return e}else return n;return e=e.replace(/\/+$/,""),n=n.replace(/^\/+/,""),`${e}/${n}`}function yh(e){let n=e.search(/#|\?|$/);return e[n-1]==="/"?e.slice(0,n-1)+e.slice(n):e}function Wo(e){return e&&e[0]==="#"?e.slice(1):e}function sE(){return import.meta.url}function qo(e){return n=>e(()=>{let t=typeof n=="function"&&!Fn(n)?n():n;return Fn(t)?eo(t):z(t)},!1)}function Ko(e,n){let t=new WeakMap;return()=>{let i=e(),r=t.get(i);return r||(r=o=>n(i(),o),t.set(i,r)),r}}function Yo(e){return n=>{let t=e(),i=typeof n=="string"?()=>n:n;return ke(()=>t(i()))}}function PN(){try{let e=new URL("./",sE());if(/https?:/.test(e.protocol))return z(e.href)}catch{}return z("")}function NN(e,n){return Ar(n)?n:Wi(e,n)}var cE=Zt(PN),lE=cE[0],FN=qo(cE[1]),xh=Ko(lE,NN),wh=Yo(xh),Ch=(()=>{class e{resolver=xh();transform(t){return this.resolver(t)}static \u0275fac=function(i){return new(i||e)};static \u0275pipe=Yr({name:"assetUrl",type:e,pure:!0})}return e})();var o3=(()=>{class e{transform(t){return`url("${t}")`}static \u0275fac=function(i){return new(i||e)};static \u0275pipe=Yr({name:"cssUrl",type:e,pure:!0})}return e})();function LN(){let{url:e=""}=qa();return z(e)}function $N(e,n){return e!==""&&(e.endsWith("/")||(e=e+"/"),n.startsWith(e))?n.slice(e.length):n}var dE=Zt(LN),uE=dE[0],jN=qo(dE[1]),ud=Ko(uE,$N),BN=Yo(ud);function VN(){let e=u(ei);return z(e.getBaseHref())}function UN(e,n){return Ar(n)?n:Wi(e,n)}var pE=Zt(VN),mE=pE[0],HN=qo(pE[1]),hE=Ko(mE,UN),ZN=Yo(hE);var Sh=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({})}return e})();function Eh(e,n,t){return t?e===n:e<=n}function gE(e,n){let t=Array.from(e),i=Array.from(n);for(;t.length>0;){let[r,o]=t.pop(),a=i.findIndex(([s,c])=>r.toLowerCase()===s.toLowerCase()&&o===c);if(a<0)return!1;i.splice(a,1)}return!0}function GN(e){let n=e.split(";"),t=n.shift(),i=[];for(let r of n){let[o,...a]=r.split("=");i.push([o,a.join("=")])}return{segment:t,matrix:i}}function fE(e){return e=e.replace(/^\/+|\/+$/g,""),e?e.split("/").map(GN):[]}function WN(e,n,t){return t.matrixParams==="ignored"?!0:Eh(e.length,n.length,t.matrixParams==="exact")?gE(e,n):!1}function qN(e,n,t){if(e===n)return!0;let i=fE(e),r=fE(n);if(!Eh(i.length,r.length,t.paths==="exact"))return!1;for(let o=0;o<i.length;o++){let a=i[o],s=r[o];if(a.segment!==s.segment||!WN(a.matrix,s.matrix,t))return!1}return!0}function KN(e,n,t){return t.queryParams==="ignored"?!0:Eh(e.size,n.size,t.queryParams==="exact")?gE(e,n):!1}function YN(e,n,t){return t.fragment==="ignored"||Wo(e)===Wo(n)}function Ih(e,n,t){let i="http://localhost",r=new URL(e,i),o=new URL(n,i);return(r.origin===o.origin||r.origin===i)&&qN(r.pathname,o.pathname,t)&&KN(r.searchParams,o.searchParams,t)&&YN(r.hash,o.hash,t)}var vE=zi("ROUTER"),Or=vE[0],_E=vE[1];function pd(e){let{button:n,ctrlKey:t,shiftKey:i,altKey:r,metaKey:o}=e;return n!==0||t||i||r||o}var Mn=(()=>{class e{url=k.required({alias:"hraLink"});external=k(!1,{alias:"hraLinkExternal",transform:N});download=k(null,{alias:"hraLinkDownload"});urlTree=ke(()=>{let{router:t,resolve:i}=this;if(t&&!this.external()){let r=i(this.url());if(!Ar(r))return t.parseUrl(yh(r))}});locationStrategy=u(ei,{optional:!0});router=Or({optional:!0});resolve=ud();href=ke(()=>{let{locationStrategy:t,router:i}=this,r=this.urlTree();return r&&t&&i?t.prepareExternalUrl(i.serializeUrl(r)):this.url()});onClick(t){let i=this.urlTree();return!i||t instanceof MouseEvent&&pd(t)||this.download()!==null?!0:(this.router?.navigateByUrl(i),!1)}static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["a","hraLink",""],["area","hraLink",""]],hostVars:4,hostBindings:function(i,r){i&1&&Ce("click",function(a){return r.onClick(a)}),i&2&&Y("href",r.href(),Kr)("target",r.external()?"_blank":null)("rel",r.external()?"noopener noreferrer":null)("download",r.download())},inputs:{url:[1,"hraLink","url"],external:[1,"hraLinkExternal","external"],download:[1,"hraLinkDownload","download"]}})}return e})();var XN=(()=>{class e{fragment=k.required({alias:"hraFragmentLink",transform:Wo});router=Or({optional:!0});onClick(t){let{fragment:i,router:r}=this;return!r||t instanceof MouseEvent&&pd(t)?!0:(r.navigate([],{fragment:i()}),!1)}static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["a","hraFragmentLink",""],["area","hraFragmentLink",""]],hostVars:1,hostBindings:function(i,r){i&1&&Ce("click",function(a){return r.onClick(a)}),i&2&&Y("href","#"+r.fragment(),Kr)},inputs:{fragment:[1,"hraFragmentLink","fragment"]}})}return e})();var QN={deps:[],depsEmitInitially:!0};function bE(e){let n=m(m({},QN),e),t=n.deps.length?eo({source:()=>(n.deps.forEach(i=>i()),n.deps.length&&n.depsEmitInitially?1:0),computation:(i,r)=>r!==void 0?r.value+1:i,equal:()=>!1}):z(0);return{notify:()=>t.update(i=>(i>>>0)+1),listen:t.asReadonly()}}var JN={paths:"subset",queryParams:"subset",fragment:"ignored",matrixParams:"ignored"},eF=(()=>{class e{classes=k("",{alias:"hraLinkActive"});options=k(JN,{alias:"hraLinkActiveOptions"});isActiveChange=Ks();isActive=ke(()=>(this.routeChanges.listen(),this.hasActiveLinks()));link=u(Mn,{optional:!0});sublinks=Ys(Mn,{descendants:!0});links=ke(()=>this.link?[this.link,...this.sublinks()]:this.sublinks());window=hm();router=Or({optional:!0});routeChanges=bE();constructor(){this.router?.events.pipe(fr()).subscribe(i=>{i instanceof Vt&&this.routeChanges.notify()});let t=!0;mt(()=>{let i=this.isActive(),r=t&&!i;t=!1,r||this.isActiveChange.emit(i)})}hasActiveLinks(){let{router:t,window:{location:i}}=this,r=this.links(),o=this.options();return t?r.some(a=>{let s=a.urlTree();return s?t.isActive(s,o):!1}):r.some(a=>Ih(a.url(),i.href,o))}static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["","hraLinkActive",""]],contentQueries:function(i,r,o){i&1&&Jr(o,r.sublinks,Mn,5),i&2&&wi()},hostVars:2,hostBindings:function(i,r){i&2&&qe(r.isActive()?r.classes():null)},inputs:{classes:[1,"hraLinkActive","classes"],options:[1,"hraLinkActiveOptions","options"]},outputs:{isActiveChange:"isActiveChange"},exportAs:["hraLinkActive"]})}return e})();var tF=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({})}return e})();var nF=Symbol(),yE=Symbol();function md(e,n){return{[nF]:e,[yE]:n}}function fs(e){return e[yE]}function iF(...e){return bt([_E(()=>u(Ut)),...e.flatMap(fs)])}var EG=(()=>{class e{transform(t){return t?t.toLowerCase().trim().replace(/\s+/g,"-").replace(/[^\w-]+/g,"").replace(/--+/g,"-").replace(/^-+/,"").replace(/-+$/,""):""}static \u0275fac=function(i){return new(i||e)};static \u0275pipe=Yr({name:"slugify",type:e,pure:!0})}return e})();var Dh=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({})}return e})();var xE=zi("AnalyticsErrorHandlerConfig"),rF=xE[0],wE=xE[1],CE=(()=>{class e{config=rF();analytics=u(Go);handleError(t){this.analytics.logEvent(Gt.Error,{message:"Uncaught error",reason:t}),(this.config.console??no())&&console.error("Uncaught error:",t)}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();function kh(){St(kh);let e=u(Go);u(Ut).events.subscribe(t=>{switch(t.type){case et.NavigationEnd:e.logPageView();break;case et.NavigationError:e.logEvent(Gt.Error,{message:"NavigationError",context:{url:t.url},reason:t.error});break}})}function oF(e={}){return md(0,[wE(e),{provide:yi,useExisting:CE}])}function aF(){return md(2,[tr(kh)])}function sF(...e){return bt([...e.flatMap(fs)])}var An=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({imports:[Si,Dh,Sh]})}return e})();var EE=new E("window",{providedIn:"root",factory:()=>u(ge).defaultView??void 0}),cF=new E("IntersectionObserver",{providedIn:"root",factory:()=>u(EE)?.IntersectionObserver});var hd=new WeakMap,rt=(()=>{class e{_appRef;_injector=u(ce);_environmentInjector=u(yt);load(t){let i=this._appRef=this._appRef||this._injector.get(pn),r=hd.get(i);r||(r={loaders:new Set,refs:[]},hd.set(i,r),i.onDestroy(()=>{hd.get(i)?.refs.forEach(o=>o.destroy()),hd.delete(i)})),r.loaders.has(t)||(r.loaders.add(t),r.refs.push(io(t,{environmentInjector:this._environmentInjector})))}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var qi=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["ng-component"]],exportAs:["cdkVisuallyHidden"],decls:0,vars:0,template:function(i,r){},styles:[`.cdk-visually-hidden {
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 1px;
  white-space: nowrap;
  outline: 0;
  -webkit-appearance: none;
  -moz-appearance: none;
  left: 0;
}
[dir=rtl] .cdk-visually-hidden {
  left: auto;
  right: 0;
}
`],encapsulation:2,changeDetection:0})}return e})(),fd;function lF(){if(fd===void 0&&(fd=null,typeof window<"u")){let e=window;e.trustedTypes!==void 0&&(fd=e.trustedTypes.createPolicy("angular#components",{createHTML:n=>n}))}return fd}function Rr(e){return lF()?.createHTML(e)||e}function IE(e,n,t){let i=t.sanitize(bi.HTML,n);e.innerHTML=Rr(i||"")}function DE(e){return Error(`Unable to find icon with the name "${e}"`)}function dF(){return Error("Could not find HttpClient for use with Angular Material icons. Please add provideHttpClient() to your providers.")}function kE(e){return Error(`The URL provided to MatIconRegistry was not trusted as a resource URL via Angular's DomSanitizer. Attempted URL was "${e}".`)}function ME(e){return Error(`The literal provided to MatIconRegistry was not trusted as safe HTML by Angular's DomSanitizer. Attempted literal was "${e}".`)}var hi=class{url;svgText;options;svgElement=null;constructor(n,t,i){this.url=n,this.svgText=t,this.options=i}},vd=(()=>{class e{_httpClient;_sanitizer;_errorHandler;_document;_svgIconConfigs=new Map;_iconSetConfigs=new Map;_cachedIconsByUrl=new Map;_inProgressUrlFetches=new Map;_fontCssClassesByAlias=new Map;_resolvers=[];_defaultFontSetClass=["material-icons","mat-ligature-font"];constructor(t,i,r,o){this._httpClient=t,this._sanitizer=i,this._errorHandler=o,this._document=r}addSvgIcon(t,i,r){return this.addSvgIconInNamespace("",t,i,r)}addSvgIconLiteral(t,i,r){return this.addSvgIconLiteralInNamespace("",t,i,r)}addSvgIconInNamespace(t,i,r,o){return this._addSvgIconConfig(t,i,new hi(r,null,o))}addSvgIconResolver(t){return this._resolvers.push(t),this}addSvgIconLiteralInNamespace(t,i,r,o){let a=this._sanitizer.sanitize(bi.HTML,r);if(!a)throw ME(r);let s=Rr(a);return this._addSvgIconConfig(t,i,new hi("",s,o))}addSvgIconSet(t,i){return this.addSvgIconSetInNamespace("",t,i)}addSvgIconSetLiteral(t,i){return this.addSvgIconSetLiteralInNamespace("",t,i)}addSvgIconSetInNamespace(t,i,r){return this._addSvgIconSetConfig(t,new hi(i,null,r))}addSvgIconSetLiteralInNamespace(t,i,r){let o=this._sanitizer.sanitize(bi.HTML,i);if(!o)throw ME(i);let a=Rr(o);return this._addSvgIconSetConfig(t,new hi("",a,r))}registerFontClassAlias(t,i=t){return this._fontCssClassesByAlias.set(t,i),this}classNameForFontAlias(t){return this._fontCssClassesByAlias.get(t)||t}setDefaultFontSetClass(...t){return this._defaultFontSetClass=t,this}getDefaultFontSetClass(){return this._defaultFontSetClass}getSvgIconFromUrl(t){let i=this._sanitizer.sanitize(bi.RESOURCE_URL,t);if(!i)throw kE(t);let r=this._cachedIconsByUrl.get(i);return r?H(gd(r)):this._loadSvgIconFromConfig(new hi(t,null)).pipe(_t(o=>this._cachedIconsByUrl.set(i,o)),De(o=>gd(o)))}getNamedSvgIcon(t,i=""){let r=AE(i,t),o=this._svgIconConfigs.get(r);if(o)return this._getSvgFromConfig(o);if(o=this._getIconConfigFromResolvers(i,t),o)return this._svgIconConfigs.set(r,o),this._getSvgFromConfig(o);let a=this._iconSetConfigs.get(i);return a?this._getSvgFromIconSetConfigs(t,a):Rs(DE(r))}ngOnDestroy(){this._resolvers=[],this._svgIconConfigs.clear(),this._iconSetConfigs.clear(),this._cachedIconsByUrl.clear()}_getSvgFromConfig(t){return t.svgText?H(gd(this._svgElementFromConfig(t))):this._loadSvgIconFromConfig(t).pipe(De(i=>gd(i)))}_getSvgFromIconSetConfigs(t,i){let r=this._extractIconWithNameFromAnySet(t,i);if(r)return H(r);let o=i.filter(a=>!a.svgText).map(a=>this._loadSvgIconSetFromConfig(a).pipe(Gr(s=>{let l=`Loading icon set URL: ${this._sanitizer.sanitize(bi.RESOURCE_URL,a.url)} failed: ${s.message}`;return this._errorHandler.handleError(new Error(l)),H(null)})));return Fs(o).pipe(De(()=>{let a=this._extractIconWithNameFromAnySet(t,i);if(!a)throw DE(t);return a}))}_extractIconWithNameFromAnySet(t,i){for(let r=i.length-1;r>=0;r--){let o=i[r];if(o.svgText&&o.svgText.toString().indexOf(t)>-1){let a=this._svgElementFromConfig(o),s=this._extractSvgIconFromSet(a,t,o.options);if(s)return s}}return null}_loadSvgIconFromConfig(t){return this._fetchIcon(t).pipe(_t(i=>t.svgText=i),De(()=>this._svgElementFromConfig(t)))}_loadSvgIconSetFromConfig(t){return t.svgText?H(null):this._fetchIcon(t).pipe(_t(i=>t.svgText=i))}_extractSvgIconFromSet(t,i,r){let o=t.querySelector(`[id="${i}"]`);if(!o)return null;let a=o.cloneNode(!0);if(a.removeAttribute("id"),a.nodeName.toLowerCase()==="svg")return this._setSvgAttributes(a,r);if(a.nodeName.toLowerCase()==="symbol")return this._setSvgAttributes(this._toSvgElement(a),r);let s=this._svgElementFromString(Rr("<svg></svg>"));return s.appendChild(a),this._setSvgAttributes(s,r)}_svgElementFromString(t){let i=this._document.createElement("DIV");i.innerHTML=t;let r=i.querySelector("svg");if(!r)throw Error("<svg> tag not found");return r}_toSvgElement(t){let i=this._svgElementFromString(Rr("<svg></svg>")),r=t.attributes;for(let o=0;o<r.length;o++){let{name:a,value:s}=r[o];a!=="id"&&i.setAttribute(a,s)}for(let o=0;o<t.childNodes.length;o++)t.childNodes[o].nodeType===this._document.ELEMENT_NODE&&i.appendChild(t.childNodes[o].cloneNode(!0));return i}_setSvgAttributes(t,i){return t.setAttribute("fit",""),t.setAttribute("height","100%"),t.setAttribute("width","100%"),t.setAttribute("preserveAspectRatio","xMidYMid meet"),t.setAttribute("focusable","false"),i&&i.viewBox&&t.setAttribute("viewBox",i.viewBox),t}_fetchIcon(t){let{url:i,options:r}=t,o=r?.withCredentials??!1;if(!this._httpClient)throw dF();if(i==null)throw Error(`Cannot fetch icon from URL "${i}".`);let a=this._sanitizer.sanitize(bi.RESOURCE_URL,i);if(!a)throw kE(i);let s=this._inProgressUrlFetches.get(a);if(s)return s;let c=this._httpClient.get(a,{responseType:"text",withCredentials:o}).pipe(De(l=>Rr(l)),zs(()=>this._inProgressUrlFetches.delete(a)),Sf());return this._inProgressUrlFetches.set(a,c),c}_addSvgIconConfig(t,i,r){return this._svgIconConfigs.set(AE(t,i),r),this}_addSvgIconSetConfig(t,i){let r=this._iconSetConfigs.get(t);return r?r.push(i):this._iconSetConfigs.set(t,[i]),this}_svgElementFromConfig(t){if(!t.svgElement){let i=this._svgElementFromString(t.svgText);this._setSvgAttributes(i,t.options),t.svgElement=i}return t.svgElement}_getIconConfigFromResolvers(t,i){for(let r=0;r<this._resolvers.length;r++){let o=this._resolvers[r](i,t);if(o)return uF(o)?new hi(o.url,null,o.options):new hi(o,null)}}static \u0275fac=function(i){return new(i||e)(qt(ng,8),qt(ro),qt(ge,8),qt(yi))};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();function gd(e){return e.cloneNode(!0)}function AE(e,n){return e+":"+n}function uF(e){return!!(e.url&&e.options)}var pF=new E("cdk-dir-doc",{providedIn:"root",factory:()=>u(ge)}),mF=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function OE(e){let n=e?.toLowerCase()||"";return n==="auto"&&typeof navigator<"u"&&navigator?.language?mF.test(navigator.language)?"rtl":"ltr":n==="rtl"?"rtl":"ltr"}var Mt=(()=>{class e{get value(){return this.valueSignal()}valueSignal=z("ltr");change=new pe;constructor(){let t=u(pF,{optional:!0});if(t){let i=t.body?t.body.dir:null,r=t.documentElement?t.documentElement.dir:null;this.valueSignal.set(OE(i||r||"ltr"))}}ngOnDestroy(){this.change.complete()}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var ot=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({})}return e})();var hF=["*"],fF=new E("MAT_ICON_DEFAULT_OPTIONS"),gF=new E("mat-icon-location",{providedIn:"root",factory:()=>{let e=u(ge),n=e?e.location:null;return{getPathname:()=>n?n.pathname+n.search:""}}}),RE=["clip-path","color-profile","src","cursor","fill","filter","marker","marker-start","marker-mid","marker-end","mask","stroke"],vF=RE.map(e=>`[${e}]`).join(", "),_F=/^url\(['"]?#(.*?)['"]?\)$/,At=(()=>{class e{_elementRef=u(Z);_iconRegistry=u(vd);_location=u(gF);_errorHandler=u(yi);_defaultColor;get color(){return this._color||this._defaultColor}set color(t){this._color=t}_color;inline=!1;get svgIcon(){return this._svgIcon}set svgIcon(t){t!==this._svgIcon&&(t?this._updateSvgIcon(t):this._svgIcon&&this._clearSvgElement(),this._svgIcon=t)}_svgIcon;get fontSet(){return this._fontSet}set fontSet(t){let i=this._cleanupFontValue(t);i!==this._fontSet&&(this._fontSet=i,this._updateFontIconClasses())}_fontSet;get fontIcon(){return this._fontIcon}set fontIcon(t){let i=this._cleanupFontValue(t);i!==this._fontIcon&&(this._fontIcon=i,this._updateFontIconClasses())}_fontIcon;_previousFontSetClass=[];_previousFontIconClass;_svgName=null;_svgNamespace=null;_previousPath;_elementsWithExternalReferences;_currentIconFetch=at.EMPTY;constructor(){let t=u(new to("aria-hidden"),{optional:!0}),i=u(fF,{optional:!0});i&&(i.color&&(this.color=this._defaultColor=i.color),i.fontSet&&(this.fontSet=i.fontSet)),t||this._elementRef.nativeElement.setAttribute("aria-hidden","true")}_splitIconName(t){if(!t)return["",""];let i=t.split(":");switch(i.length){case 1:return["",i[0]];case 2:return i;default:throw Error(`Invalid icon name: "${t}"`)}}ngOnInit(){this._updateFontIconClasses()}ngAfterViewChecked(){let t=this._elementsWithExternalReferences;if(t&&t.size){let i=this._location.getPathname();i!==this._previousPath&&(this._previousPath=i,this._prependPathToReferences(i))}}ngOnDestroy(){this._currentIconFetch.unsubscribe(),this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear()}_usingFontIcon(){return!this.svgIcon}_setSvgElement(t){this._clearSvgElement();let i=this._location.getPathname();this._previousPath=i,this._cacheChildrenWithExternalReferences(t),this._prependPathToReferences(i),this._elementRef.nativeElement.appendChild(t)}_clearSvgElement(){let t=this._elementRef.nativeElement,i=t.childNodes.length;for(this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();i--;){let r=t.childNodes[i];(r.nodeType!==1||r.nodeName.toLowerCase()==="svg")&&r.remove()}}_updateFontIconClasses(){if(!this._usingFontIcon())return;let t=this._elementRef.nativeElement,i=(this.fontSet?this._iconRegistry.classNameForFontAlias(this.fontSet).split(/ +/):this._iconRegistry.getDefaultFontSetClass()).filter(r=>r.length>0);this._previousFontSetClass.forEach(r=>t.classList.remove(r)),i.forEach(r=>t.classList.add(r)),this._previousFontSetClass=i,this.fontIcon!==this._previousFontIconClass&&!i.includes("mat-ligature-font")&&(this._previousFontIconClass&&t.classList.remove(this._previousFontIconClass),this.fontIcon&&t.classList.add(this.fontIcon),this._previousFontIconClass=this.fontIcon)}_cleanupFontValue(t){return typeof t=="string"?t.trim().split(" ")[0]:t}_prependPathToReferences(t){let i=this._elementsWithExternalReferences;i&&i.forEach((r,o)=>{r.forEach(a=>{o.setAttribute(a.name,`url('${t}#${a.value}')`)})})}_cacheChildrenWithExternalReferences(t){let i=t.querySelectorAll(vF),r=this._elementsWithExternalReferences=this._elementsWithExternalReferences||new Map;for(let o=0;o<i.length;o++)RE.forEach(a=>{let s=i[o],c=s.getAttribute(a),l=c?c.match(_F):null;if(l){let d=r.get(s);d||(d=[],r.set(s,d)),d.push({name:a,value:l[1]})}})}_updateSvgIcon(t){if(this._svgNamespace=null,this._svgName=null,this._currentIconFetch.unsubscribe(),t){let[i,r]=this._splitIconName(t);i&&(this._svgNamespace=i),r&&(this._svgName=r),this._currentIconFetch=this._iconRegistry.getNamedSvgIcon(r,i).pipe(dn(1)).subscribe(o=>this._setSvgElement(o),o=>{let a=`Error retrieving icon ${i}:${r}! ${o.message}`;this._errorHandler.handleError(new Error(a))})}}static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["mat-icon"]],hostAttrs:["role","img",1,"mat-icon","notranslate"],hostVars:10,hostBindings:function(i,r){i&2&&(Y("data-mat-icon-type",r._usingFontIcon()?"font":"svg")("data-mat-icon-name",r._svgName||r.fontIcon)("data-mat-icon-namespace",r._svgNamespace||r.fontSet)("fontIcon",r._usingFontIcon()?r.fontIcon:null),qe(r.color?"mat-"+r.color:""),le("mat-icon-inline",r.inline)("mat-icon-no-color",r.color!=="primary"&&r.color!=="accent"&&r.color!=="warn"))},inputs:{color:"color",inline:[2,"inline","inline",N],svgIcon:"svgIcon",fontSet:"fontSet",fontIcon:"fontIcon"},exportAs:["matIcon"],ngContentSelectors:hF,decls:1,vars:0,template:function(i,r){i&1&&(be(),$(0))},styles:[`mat-icon, mat-icon.mat-primary, mat-icon.mat-accent, mat-icon.mat-warn {
  color: var(--mat-icon-color, inherit);
}

.mat-icon {
  -webkit-user-select: none;
  user-select: none;
  background-repeat: no-repeat;
  display: inline-block;
  fill: currentColor;
  height: 24px;
  width: 24px;
  overflow: hidden;
}
.mat-icon.mat-icon-inline {
  font-size: inherit;
  height: inherit;
  line-height: inherit;
  width: inherit;
}
.mat-icon.mat-ligature-font[fontIcon]::before {
  content: attr(fontIcon);
}

[dir=rtl] .mat-icon-rtl-mirror {
  transform: scale(-1, 1);
}

.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon {
  display: block;
}
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon-button .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon-button .mat-icon {
  margin: auto;
}
`],encapsulation:2,changeDetection:0})}return e})(),ft=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({imports:[ot]})}return e})();var Mh=(()=>{class e{configs=new Map;resolvers=[];addIconConfigResolver(t){return this.resolvers.push(t),this}setIconConfig(t,i,r){return i===void 0&&([i,t]=this.splitIconName(t)),this.configs.set(`${i}:${t}`,r),this}getIconConfig(t,i){i===void 0&&([i,t]=this.splitIconName(t));let{configs:r}=this,o=`${i}:${t}`;return r.has(o)||r.set(o,this.getIconConfigFromResolvers(t,i)),r.get(o)}getIconConfigFromResolvers(t,i){for(let r of this.resolvers){let o=r(t,i);if(o)return o}}splitIconName(t){let i=t.split(":");if(i.length===1)return["",i[0]];if(i.length===2)return i;throw new Error(`Invalid icon name: "${t}"`)}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var bF=["*"],_d=(()=>{class e{icon=k();svgIcon=k();fontIcon=k();fontSet=k();inline=k(void 0,{transform:N});svgIcon_=this.selectValue("svgIcon","");fontIcon_=this.selectValue("fontIcon","");fontSet_=this.selectValue("fontSet","");inline_=this.selectValue("inline",!1);svgConfig=ke(()=>{let t=this.svgIcon_();return t?this.configRegistry.getIconConfig(t):void 0});configRegistry=u(Mh);selectValue(t,i){return ke(()=>this[t]()||this.icon()?.[t]||i)}static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["hra-icon"]],hostVars:6,hostBindings:function(i,r){if(i&2){let o,a,s;pu("color",((o=r.svgConfig())==null?null:o.color)||null)("background-color",((a=r.svgConfig())==null?null:a.backgroundColor)||null),le("hra-icon-filled",!!((s=r.svgConfig())!=null&&s.backgroundColor))}},inputs:{icon:[1,"icon"],svgIcon:[1,"svgIcon"],fontIcon:[1,"fontIcon"],fontSet:[1,"fontSet"],inline:[1,"inline"]},ngContentSelectors:bF,decls:2,vars:4,consts:[[3,"svgIcon","fontIcon","fontSet","inline"]],template:function(i,r){i&1&&(be(),A(0,"mat-icon",0),$(1),O()),i&2&&me("svgIcon",r.svgIcon_())("fontIcon",r.fontIcon_())("fontSet",r.fontSet_())("inline",r.inline_())},dependencies:[Si,ft,At],styles:["[_nghost-%COMP%]{display:inline-flex;justify-content:center;align-items:center}[_nghost-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:inherit;height:inherit}.hra-icon-filled[_nghost-%COMP%]{width:2.5rem;height:2.5rem;border-radius:var(--mat-sys-corner-full)}.hra-icon-filled[_nghost-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:60%;height:60%}"],changeDetection:0})}return e})();var yF=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({imports:[_d,ft]})}return e})();var TE=new E("FONT_ICONS_CLASSES",{providedIn:"root",factory:()=>["material-symbols-rounded"]}),PE=new E("SVG_ICON_DIRECTORY",{providedIn:"root",factory:()=>"assets/icons/"});function Ah(){St(Ah);let e=u(PE),n=u(ro),t=wh(e);return(i,r)=>{let o=t();return o=Wi(o,r),o=Wi(o,`${i}.svg`),n.bypassSecurityTrustResourceUrl(o)}}function NE(){let e=u(vd),n=[...e.getDefaultFontSetClass(),...u(TE)];e.setDefaultFontSetClass(...n),e.addSvgIconResolver(Ah())}function xF(...e){return bt([kf(NE),...e.map(n=>n.__providers).flat()])}var bd=Pi({svgIcon:Re().optional(),fontIcon:Re().optional(),fontSet:Re().optional(),inline:ci().optional()}).meta({id:"IconData"}),Oh=Ni.extend({component:Oo("Icon")}).merge(bd).meta({id:"Icon"}),wF=li([li([Re(),bd]),li([Re(),bd]).array()]).meta({id:"IconList"});var CF={component:_d,spec:Oh};function SF(e=[]){return wn(e).map(n=>typeof n=="string"?{component:"Icon",svgIcon:n}:m({component:"Icon"},n))}function Tr(e){return e.buttons===0||e.detail===0}function Pr(e){let n=e.touches&&e.touches[0]||e.changedTouches&&e.changedTouches[0];return!!n&&n.identifier===-1&&(n.radiusX==null||n.radiusX===1)&&(n.radiusY==null||n.radiusY===1)}var Rh;function FE(){if(Rh==null){let e=typeof document<"u"?document.head:null;Rh=!!(e&&(e.createShadowRoot||e.attachShadow))}return Rh}function Th(e){if(FE()){let n=e.getRootNode?e.getRootNode():null;if(typeof ShadowRoot<"u"&&ShadowRoot&&n instanceof ShadowRoot)return n}return null}function Ph(){let e=typeof document<"u"&&document?document.activeElement:null;for(;e&&e.shadowRoot;){let n=e.shadowRoot.activeElement;if(n===e)break;e=n}return e}function zt(e){return e.composedPath?e.composedPath()[0]:e.target}var Nh;try{Nh=typeof Intl<"u"&&Intl.v8BreakIterator}catch{Nh=!1}var Ve=(()=>{class e{_platformId=u(js);isBrowser=this._platformId?Qs(this._platformId):typeof document=="object"&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||Nh)&&typeof CSS<"u"&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!("MSStream"in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;constructor(){}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var gs;function zE(){if(gs==null&&typeof window<"u")try{window.addEventListener("test",null,Object.defineProperty({},"passive",{get:()=>gs=!0}))}finally{gs=gs||!1}return gs}function Xo(e){return zE()?e:!!e.capture}var LE=new E("cdk-input-modality-detector-options"),$E={ignoreKeys:[18,17,224,91,16]},jE=650,Fh={passive:!0,capture:!0},BE=(()=>{class e{_platform=u(Ve);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new jt(null);_options;_lastTouchMs=0;_onKeydown=t=>{this._options?.ignoreKeys?.some(i=>i===t.keyCode)||(this._modality.next("keyboard"),this._mostRecentTarget=zt(t))};_onMousedown=t=>{Date.now()-this._lastTouchMs<jE||(this._modality.next(Tr(t)?"keyboard":"mouse"),this._mostRecentTarget=zt(t))};_onTouchstart=t=>{if(Pr(t)){this._modality.next("keyboard");return}this._lastTouchMs=Date.now(),this._modality.next("touch"),this._mostRecentTarget=zt(t)};constructor(){let t=u(re),i=u(ge),r=u(LE,{optional:!0});if(this._options=m(m({},$E),r),this.modalityDetected=this._modality.pipe(qr(1)),this.modalityChanged=this.modalityDetected.pipe(iu()),this._platform.isBrowser){let o=u(yn).createRenderer(null,null);this._listenerCleanups=t.runOutsideAngular(()=>[o.listen(i,"keydown",this._onKeydown,Fh),o.listen(i,"mousedown",this._onMousedown,Fh),o.listen(i,"touchstart",this._onTouchstart,Fh)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(t=>t())}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),vs=(function(e){return e[e.IMMEDIATE=0]="IMMEDIATE",e[e.EVENTUAL=1]="EVENTUAL",e})(vs||{}),VE=new E("cdk-focus-monitor-default-options"),yd=Xo({passive:!0,capture:!0}),an=(()=>{class e{_ngZone=u(re);_platform=u(Ve);_inputModalityDetector=u(BE);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=u(ge);_stopInputModalityDetector=new U;constructor(){let t=u(VE,{optional:!0});this._detectionMode=t?.detectionMode||vs.IMMEDIATE}_rootNodeFocusAndBlurListener=t=>{let i=zt(t);for(let r=i;r;r=r.parentElement)t.type==="focus"?this._onFocus(t,r):this._onBlur(t,r)};monitor(t,i=!1){let r=Pt(t);if(!this._platform.isBrowser||r.nodeType!==1)return H();let o=Th(r)||this._document,a=this._elementInfo.get(r);if(a)return i&&(a.checkChildren=!0),a.subject;let s={checkChildren:i,subject:new U,rootNode:o};return this._elementInfo.set(r,s),this._registerGlobalListeners(s),s.subject}stopMonitoring(t){let i=Pt(t),r=this._elementInfo.get(i);r&&(r.subject.complete(),this._setClasses(i),this._elementInfo.delete(i),this._removeGlobalListeners(r))}focusVia(t,i,r){let o=Pt(t),a=this._document.activeElement;o===a?this._getClosestElementsInfo(o).forEach(([s,c])=>this._originChanged(s,i,c)):(this._setOrigin(i),typeof o.focus=="function"&&o.focus(r))}ngOnDestroy(){this._elementInfo.forEach((t,i)=>this.stopMonitoring(i))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(t){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(t)?"touch":"program":this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:t&&this._isLastInteractionFromInputLabel(t)?"mouse":"program"}_shouldBeAttributedToTouch(t){return this._detectionMode===vs.EVENTUAL||!!t?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(t,i){t.classList.toggle("cdk-focused",!!i),t.classList.toggle("cdk-touch-focused",i==="touch"),t.classList.toggle("cdk-keyboard-focused",i==="keyboard"),t.classList.toggle("cdk-mouse-focused",i==="mouse"),t.classList.toggle("cdk-program-focused",i==="program")}_setOrigin(t,i=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=t,this._originFromTouchInteraction=t==="touch"&&i,this._detectionMode===vs.IMMEDIATE){clearTimeout(this._originTimeoutId);let r=this._originFromTouchInteraction?jE:1;this._originTimeoutId=setTimeout(()=>this._origin=null,r)}})}_onFocus(t,i){let r=this._elementInfo.get(i),o=zt(t);!r||!r.checkChildren&&i!==o||this._originChanged(i,this._getFocusOrigin(o),r)}_onBlur(t,i){let r=this._elementInfo.get(i);!r||r.checkChildren&&t.relatedTarget instanceof Node&&i.contains(t.relatedTarget)||(this._setClasses(i),this._emitOrigin(r,null))}_emitOrigin(t,i){t.subject.observers.length&&this._ngZone.run(()=>t.subject.next(i))}_registerGlobalListeners(t){if(!this._platform.isBrowser)return;let i=t.rootNode,r=this._rootNodeFocusListenerCount.get(i)||0;r||this._ngZone.runOutsideAngular(()=>{i.addEventListener("focus",this._rootNodeFocusAndBlurListener,yd),i.addEventListener("blur",this._rootNodeFocusAndBlurListener,yd)}),this._rootNodeFocusListenerCount.set(i,r+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener("focus",this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(Fe(this._stopInputModalityDetector)).subscribe(o=>{this._setOrigin(o,!0)}))}_removeGlobalListeners(t){let i=t.rootNode;if(this._rootNodeFocusListenerCount.has(i)){let r=this._rootNodeFocusListenerCount.get(i);r>1?this._rootNodeFocusListenerCount.set(i,r-1):(i.removeEventListener("focus",this._rootNodeFocusAndBlurListener,yd),i.removeEventListener("blur",this._rootNodeFocusAndBlurListener,yd),this._rootNodeFocusListenerCount.delete(i))}--this._monitoredElementCount||(this._getWindow().removeEventListener("focus",this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(t,i,r){this._setClasses(t,i),this._emitOrigin(r,i),this._lastFocusOrigin=i}_getClosestElementsInfo(t){let i=[];return this._elementInfo.forEach((r,o)=>{(o===t||r.checkChildren&&o.contains(t))&&i.push([o,r])}),i}_isLastInteractionFromInputLabel(t){let{_mostRecentTarget:i,mostRecentModality:r}=this._inputModalityDetector;if(r!=="mouse"||!i||i===t||t.nodeName!=="INPUT"&&t.nodeName!=="TEXTAREA"||t.disabled)return!1;let o=t.labels;if(o){for(let a=0;a<o.length;a++)if(o[a].contains(i))return!0}return!1}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),EF=(()=>{class e{_elementRef=u(Z);_focusMonitor=u(an);_monitorSubscription;_focusOrigin=null;cdkFocusChange=new pe;constructor(){}get focusOrigin(){return this._focusOrigin}ngAfterViewInit(){let t=this._elementRef.nativeElement;this._monitorSubscription=this._focusMonitor.monitor(t,t.nodeType===1&&t.hasAttribute("cdkMonitorSubtreeFocus")).subscribe(i=>{this._focusOrigin=i,this.cdkFocusChange.emit(i)})}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef),this._monitorSubscription?.unsubscribe()}static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["","cdkMonitorElementFocus",""],["","cdkMonitorSubtreeFocus",""]],outputs:{cdkFocusChange:"cdkFocusChange"},exportAs:["cdkMonitorFocus"]})}return e})();var UE=new Set,Nr,Qo=(()=>{class e{_platform=u(Ve);_nonce=u(Of,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):DF}matchMedia(t){return(this._platform.WEBKIT||this._platform.BLINK)&&IF(t,this._nonce),this._matchMedia(t)}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();function IF(e,n){if(!UE.has(e))try{Nr||(Nr=document.createElement("style"),n&&Nr.setAttribute("nonce",n),Nr.setAttribute("type","text/css"),document.head.appendChild(Nr)),Nr.sheet&&(Nr.sheet.insertRule(`@media ${e} {body{ }}`,0),UE.add(e))}catch(t){console.error(t)}}function DF(e){return{matches:e==="all"||e==="",media:e,addListener:()=>{},removeListener:()=>{}}}var zh=(()=>{class e{_mediaMatcher=u(Qo);_zone=u(re);_queries=new Map;_destroySubject=new U;constructor(){}ngOnDestroy(){this._destroySubject.next(),this._destroySubject.complete()}isMatched(t){return HE(wn(t)).some(r=>this._registerQuery(r).mql.matches)}observe(t){let r=HE(wn(t)).map(a=>this._registerQuery(a).observable),o=ca(r);return o=Ps(o.pipe(dn(1)),o.pipe(qr(1),Wr(0))),o.pipe(De(a=>{let s={matches:!1,breakpoints:{}};return a.forEach(({matches:c,query:l})=>{s.matches=s.matches||c,s.breakpoints[l]=c}),s}))}_registerQuery(t){if(this._queries.has(t))return this._queries.get(t);let i=this._mediaMatcher.matchMedia(t),o={observable:new cn(a=>{let s=c=>this._zone.run(()=>a.next(c));return i.addListener(s),()=>{i.removeListener(s)}}).pipe(Ot(i),De(({matches:a})=>({query:t,matches:a})),Fe(this._destroySubject)),mql:i};return this._queries.set(t,o),o}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();function HE(e){return e.map(n=>n.split(",")).reduce((n,t)=>n.concat(t)).map(n=>n.trim())}function kF(e){if(e.type==="characterData"&&e.target instanceof Comment)return!0;if(e.type==="childList"){for(let n=0;n<e.addedNodes.length;n++)if(!(e.addedNodes[n]instanceof Comment))return!1;for(let n=0;n<e.removedNodes.length;n++)if(!(e.removedNodes[n]instanceof Comment))return!1;return!0}return!1}var ZE=(()=>{class e{create(t){return typeof MutationObserver>"u"?null:new MutationObserver(t)}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),GE=(()=>{class e{_mutationObserverFactory=u(ZE);_observedElements=new Map;_ngZone=u(re);constructor(){}ngOnDestroy(){this._observedElements.forEach((t,i)=>this._cleanupObserver(i))}observe(t){let i=Pt(t);return new cn(r=>{let a=this._observeElement(i).pipe(De(s=>s.filter(c=>!kF(c))),We(s=>!!s.length)).subscribe(s=>{this._ngZone.run(()=>{r.next(s)})});return()=>{a.unsubscribe(),this._unobserveElement(i)}})}_observeElement(t){return this._ngZone.runOutsideAngular(()=>{if(this._observedElements.has(t))this._observedElements.get(t).count++;else{let i=new U,r=this._mutationObserverFactory.create(o=>i.next(o));r&&r.observe(t,{characterData:!0,childList:!0,subtree:!0}),this._observedElements.set(t,{observer:r,stream:i,count:1})}return this._observedElements.get(t).stream})}_unobserveElement(t){this._observedElements.has(t)&&(this._observedElements.get(t).count--,this._observedElements.get(t).count||this._cleanupObserver(t))}_cleanupObserver(t){if(this._observedElements.has(t)){let{observer:i,stream:r}=this._observedElements.get(t);i&&i.disconnect(),r.complete(),this._observedElements.delete(t)}}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),_5=(()=>{class e{_contentObserver=u(GE);_elementRef=u(Z);event=new pe;get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._disabled?this._unsubscribe():this._subscribe()}_disabled=!1;get debounce(){return this._debounce}set debounce(t){this._debounce=ur(t),this._subscribe()}_debounce;_currentSubscription=null;constructor(){}ngAfterContentInit(){!this._currentSubscription&&!this.disabled&&this._subscribe()}ngOnDestroy(){this._unsubscribe()}_subscribe(){this._unsubscribe();let t=this._contentObserver.observe(this._elementRef);this._currentSubscription=(this.debounce?t.pipe(Wr(this.debounce)):t).subscribe(this.event)}_unsubscribe(){this._currentSubscription?.unsubscribe()}static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["","cdkObserveContent",""]],inputs:{disabled:[2,"cdkObserveContentDisabled","disabled",N],debounce:"debounce"},outputs:{event:"cdkObserveContent"},exportAs:["cdkObserveContent"]})}return e})(),WE=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({providers:[ZE]})}return e})();var XE=(()=>{class e{_platform=u(Ve);constructor(){}isDisabled(t){return t.hasAttribute("disabled")}isVisible(t){return AF(t)&&getComputedStyle(t).visibility==="visible"}isTabbable(t){if(!this._platform.isBrowser)return!1;let i=MF(LF(t));if(i&&(qE(i)===-1||!this.isVisible(i)))return!1;let r=t.nodeName.toLowerCase(),o=qE(t);return t.hasAttribute("contenteditable")?o!==-1:r==="iframe"||r==="object"||this._platform.WEBKIT&&this._platform.IOS&&!FF(t)?!1:r==="audio"?t.hasAttribute("controls")?o!==-1:!1:r==="video"?o===-1?!1:o!==null?!0:this._platform.FIREFOX||t.hasAttribute("controls"):t.tabIndex>=0}isFocusable(t,i){return zF(t)&&!this.isDisabled(t)&&(i?.ignoreVisibility||this.isVisible(t))}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();function MF(e){try{return e.frameElement}catch{return null}}function AF(e){return!!(e.offsetWidth||e.offsetHeight||typeof e.getClientRects=="function"&&e.getClientRects().length)}function OF(e){let n=e.nodeName.toLowerCase();return n==="input"||n==="select"||n==="button"||n==="textarea"}function RF(e){return PF(e)&&e.type=="hidden"}function TF(e){return NF(e)&&e.hasAttribute("href")}function PF(e){return e.nodeName.toLowerCase()=="input"}function NF(e){return e.nodeName.toLowerCase()=="a"}function QE(e){if(!e.hasAttribute("tabindex")||e.tabIndex===void 0)return!1;let n=e.getAttribute("tabindex");return!!(n&&!isNaN(parseInt(n,10)))}function qE(e){if(!QE(e))return null;let n=parseInt(e.getAttribute("tabindex")||"",10);return isNaN(n)?-1:n}function FF(e){let n=e.nodeName.toLowerCase(),t=n==="input"&&e.type;return t==="text"||t==="password"||n==="select"||n==="textarea"}function zF(e){return RF(e)?!1:OF(e)||TF(e)||e.hasAttribute("contenteditable")||QE(e)}function LF(e){return e.ownerDocument&&e.ownerDocument.defaultView||window}var xd=class{_element;_checker;_ngZone;_document;_injector;_startAnchor=null;_endAnchor=null;_hasAttached=!1;startAnchorListener=()=>this.focusLastTabbableElement();endAnchorListener=()=>this.focusFirstTabbableElement();get enabled(){return this._enabled}set enabled(n){this._enabled=n,this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(n,this._startAnchor),this._toggleAnchorTabIndex(n,this._endAnchor))}_enabled=!0;constructor(n,t,i,r,o=!1,a){this._element=n,this._checker=t,this._ngZone=i,this._document=r,this._injector=a,o||this.attachAnchors()}destroy(){let n=this._startAnchor,t=this._endAnchor;n&&(n.removeEventListener("focus",this.startAnchorListener),n.remove()),t&&(t.removeEventListener("focus",this.endAnchorListener),t.remove()),this._startAnchor=this._endAnchor=null,this._hasAttached=!1}attachAnchors(){return this._hasAttached?!0:(this._ngZone.runOutsideAngular(()=>{this._startAnchor||(this._startAnchor=this._createAnchor(),this._startAnchor.addEventListener("focus",this.startAnchorListener)),this._endAnchor||(this._endAnchor=this._createAnchor(),this._endAnchor.addEventListener("focus",this.endAnchorListener))}),this._element.parentNode&&(this._element.parentNode.insertBefore(this._startAnchor,this._element),this._element.parentNode.insertBefore(this._endAnchor,this._element.nextSibling),this._hasAttached=!0),this._hasAttached)}focusInitialElementWhenReady(n){return new Promise(t=>{this._executeOnStable(()=>t(this.focusInitialElement(n)))})}focusFirstTabbableElementWhenReady(n){return new Promise(t=>{this._executeOnStable(()=>t(this.focusFirstTabbableElement(n)))})}focusLastTabbableElementWhenReady(n){return new Promise(t=>{this._executeOnStable(()=>t(this.focusLastTabbableElement(n)))})}_getRegionBoundary(n){let t=this._element.querySelectorAll(`[cdk-focus-region-${n}], [cdkFocusRegion${n}], [cdk-focus-${n}]`);return n=="start"?t.length?t[0]:this._getFirstTabbableElement(this._element):t.length?t[t.length-1]:this._getLastTabbableElement(this._element)}focusInitialElement(n){let t=this._element.querySelector("[cdk-focus-initial], [cdkFocusInitial]");if(t){if(!this._checker.isFocusable(t)){let i=this._getFirstTabbableElement(t);return i?.focus(n),!!i}return t.focus(n),!0}return this.focusFirstTabbableElement(n)}focusFirstTabbableElement(n){let t=this._getRegionBoundary("start");return t&&t.focus(n),!!t}focusLastTabbableElement(n){let t=this._getRegionBoundary("end");return t&&t.focus(n),!!t}hasAttached(){return this._hasAttached}_getFirstTabbableElement(n){if(this._checker.isFocusable(n)&&this._checker.isTabbable(n))return n;let t=n.children;for(let i=0;i<t.length;i++){let r=t[i].nodeType===this._document.ELEMENT_NODE?this._getFirstTabbableElement(t[i]):null;if(r)return r}return null}_getLastTabbableElement(n){if(this._checker.isFocusable(n)&&this._checker.isTabbable(n))return n;let t=n.children;for(let i=t.length-1;i>=0;i--){let r=t[i].nodeType===this._document.ELEMENT_NODE?this._getLastTabbableElement(t[i]):null;if(r)return r}return null}_createAnchor(){let n=this._document.createElement("div");return this._toggleAnchorTabIndex(this._enabled,n),n.classList.add("cdk-visually-hidden"),n.classList.add("cdk-focus-trap-anchor"),n.setAttribute("aria-hidden","true"),n}_toggleAnchorTabIndex(n,t){n?t.setAttribute("tabindex","0"):t.removeAttribute("tabindex")}toggleAnchors(n){this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(n,this._startAnchor),this._toggleAnchorTabIndex(n,this._endAnchor))}_executeOnStable(n){this._injector?Et(n,{injector:this._injector}):setTimeout(n)}},JE=(()=>{class e{_checker=u(XE);_ngZone=u(re);_document=u(ge);_injector=u(ce);constructor(){u(rt).load(qi)}create(t,i=!1){return new xd(t,this._checker,this._ngZone,this._document,i,this._injector)}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),$F=(()=>{class e{_elementRef=u(Z);_focusTrapFactory=u(JE);focusTrap=void 0;_previouslyFocusedElement=null;get enabled(){return this.focusTrap?.enabled||!1}set enabled(t){this.focusTrap&&(this.focusTrap.enabled=t)}autoCapture=!1;constructor(){u(Ve).isBrowser&&(this.focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement,!0))}ngOnDestroy(){this.focusTrap?.destroy(),this._previouslyFocusedElement&&(this._previouslyFocusedElement.focus(),this._previouslyFocusedElement=null)}ngAfterContentInit(){this.focusTrap?.attachAnchors(),this.autoCapture&&this._captureFocus()}ngDoCheck(){this.focusTrap&&!this.focusTrap.hasAttached()&&this.focusTrap.attachAnchors()}ngOnChanges(t){let i=t.autoCapture;i&&!i.firstChange&&this.autoCapture&&this.focusTrap?.hasAttached()&&this._captureFocus()}_captureFocus(){this._previouslyFocusedElement=Ph(),this.focusTrap?.focusInitialElementWhenReady()}static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["","cdkTrapFocus",""]],inputs:{enabled:[2,"cdkTrapFocus","enabled",N],autoCapture:[2,"cdkTrapFocusAutoCapture","autoCapture",N]},exportAs:["cdkTrapFocus"],features:[Kt]})}return e})(),eI=new E("liveAnnouncerElement",{providedIn:"root",factory:()=>null}),tI=new E("LIVE_ANNOUNCER_DEFAULT_OPTIONS"),jF=0,BF=(()=>{class e{_ngZone=u(re);_defaultOptions=u(tI,{optional:!0});_liveElement;_document=u(ge);_sanitizer=u(ro);_previousTimeout;_currentPromise;_currentResolve;constructor(){let t=u(eI,{optional:!0});this._liveElement=t||this._createLiveElement()}announce(t,...i){let r=this._defaultOptions,o,a;return i.length===1&&typeof i[0]=="number"?a=i[0]:[o,a]=i,this.clear(),clearTimeout(this._previousTimeout),o||(o=r&&r.politeness?r.politeness:"polite"),a==null&&r&&(a=r.duration),this._liveElement.setAttribute("aria-live",o),this._liveElement.id&&this._exposeAnnouncerToModals(this._liveElement.id),this._ngZone.runOutsideAngular(()=>(this._currentPromise||(this._currentPromise=new Promise(s=>this._currentResolve=s)),clearTimeout(this._previousTimeout),this._previousTimeout=setTimeout(()=>{!t||typeof t=="string"?this._liveElement.textContent=t:IE(this._liveElement,t,this._sanitizer),typeof a=="number"&&(this._previousTimeout=setTimeout(()=>this.clear(),a)),this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0},100),this._currentPromise))}clear(){this._liveElement&&(this._liveElement.textContent="")}ngOnDestroy(){clearTimeout(this._previousTimeout),this._liveElement?.remove(),this._liveElement=null,this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0}_createLiveElement(){let t="cdk-live-announcer-element",i=this._document.getElementsByClassName(t),r=this._document.createElement("div");for(let o=0;o<i.length;o++)i[o].remove();return r.classList.add(t),r.classList.add("cdk-visually-hidden"),r.setAttribute("aria-atomic","true"),r.setAttribute("aria-live","polite"),r.id=`cdk-live-announcer-${jF++}`,this._document.body.appendChild(r),r}_exposeAnnouncerToModals(t){let i=this._document.querySelectorAll('body > .cdk-overlay-container [aria-modal="true"]');for(let r=0;r<i.length;r++){let o=i[r],a=o.getAttribute("aria-owns");a?a.indexOf(t)===-1&&o.setAttribute("aria-owns",a+" "+t):o.setAttribute("aria-owns",t)}}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var Yi=(function(e){return e[e.NONE=0]="NONE",e[e.BLACK_ON_WHITE=1]="BLACK_ON_WHITE",e[e.WHITE_ON_BLACK=2]="WHITE_ON_BLACK",e})(Yi||{}),KE="cdk-high-contrast-black-on-white",YE="cdk-high-contrast-white-on-black",Lh="cdk-high-contrast-active",nI=(()=>{class e{_platform=u(Ve);_hasCheckedHighContrastMode=!1;_document=u(ge);_breakpointSubscription;constructor(){this._breakpointSubscription=u(zh).observe("(forced-colors: active)").subscribe(()=>{this._hasCheckedHighContrastMode&&(this._hasCheckedHighContrastMode=!1,this._applyBodyHighContrastModeCssClasses())})}getHighContrastMode(){if(!this._platform.isBrowser)return Yi.NONE;let t=this._document.createElement("div");t.style.backgroundColor="rgb(1,2,3)",t.style.position="absolute",this._document.body.appendChild(t);let i=this._document.defaultView||window,r=i&&i.getComputedStyle?i.getComputedStyle(t):null,o=(r&&r.backgroundColor||"").replace(/ /g,"");switch(t.remove(),o){case"rgb(0,0,0)":case"rgb(45,50,54)":case"rgb(32,32,32)":return Yi.WHITE_ON_BLACK;case"rgb(255,255,255)":case"rgb(255,250,239)":return Yi.BLACK_ON_WHITE}return Yi.NONE}ngOnDestroy(){this._breakpointSubscription.unsubscribe()}_applyBodyHighContrastModeCssClasses(){if(!this._hasCheckedHighContrastMode&&this._platform.isBrowser&&this._document.body){let t=this._document.body.classList;t.remove(Lh,KE,YE),this._hasCheckedHighContrastMode=!0;let i=this.getHighContrastMode();i===Yi.BLACK_ON_WHITE?t.add(Lh,KE):i===Yi.WHITE_ON_BLACK&&t.add(Lh,YE)}}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),VF=(()=>{class e{constructor(){u(nI)._applyBodyHighContrastModeCssClasses()}static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({imports:[WE]})}return e})();var UF=200,wd=class{_letterKeyStream=new U;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new U;selectedItem=this._selectedItem;constructor(n,t){let i=typeof t?.debounceInterval=="number"?t.debounceInterval:UF;t?.skipPredicate&&(this._skipPredicateFn=t.skipPredicate),this.setItems(n),this._setupKeyHandler(i)}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete()}setCurrentSelectedItemIndex(n){this._selectedItemIndex=n}setItems(n){this._items=n}handleKey(n){let t=n.keyCode;n.key&&n.key.length===1?this._letterKeyStream.next(n.key.toLocaleUpperCase()):(t>=65&&t<=90||t>=48&&t<=57)&&this._letterKeyStream.next(String.fromCharCode(t))}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[]}_setupKeyHandler(n){this._letterKeyStream.pipe(_t(t=>this._pressedLetters.push(t)),Wr(n),We(()=>this._pressedLetters.length>0),De(()=>this._pressedLetters.join("").toLocaleUpperCase())).subscribe(t=>{for(let i=1;i<this._items.length+1;i++){let r=(this._selectedItemIndex+i)%this._items.length,o=this._items[r];if(!this._skipPredicateFn?.(o)&&o.getLabel?.().toLocaleUpperCase().trim().indexOf(t)===0){this._selectedItem.next(o);break}}this._pressedLetters=[]})}};function Wt(e,...n){return n.length?n.some(t=>e[t]):e.altKey||e.shiftKey||e.ctrlKey||e.metaKey}var Jo=class{_items;_activeItemIndex=z(-1);_activeItem=z(null);_wrap=!1;_typeaheadSubscription=at.EMPTY;_itemChangesSubscription;_vertical=!0;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=!1;_pageUpAndDown={enabled:!1,delta:10};_effectRef;_typeahead;_skipPredicateFn=n=>n.disabled;constructor(n,t){this._items=n,n instanceof er?this._itemChangesSubscription=n.changes.subscribe(i=>this._itemsChanged(i.toArray())):Fn(n)&&(this._effectRef=mt(()=>this._itemsChanged(n()),{injector:t}))}tabOut=new U;change=new U;skipPredicate(n){return this._skipPredicateFn=n,this}withWrap(n=!0){return this._wrap=n,this}withVerticalOrientation(n=!0){return this._vertical=n,this}withHorizontalOrientation(n){return this._horizontal=n,this}withAllowedModifierKeys(n){return this._allowedModifierKeys=n,this}withTypeAhead(n=200){this._typeaheadSubscription.unsubscribe();let t=this._getItemsArray();return this._typeahead=new wd(t,{debounceInterval:typeof n=="number"?n:void 0,skipPredicate:i=>this._skipPredicateFn(i)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(i=>{this.setActiveItem(i)}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(n=!0){return this._homeAndEnd=n,this}withPageUpDown(n=!0,t=10){return this._pageUpAndDown={enabled:n,delta:t},this}setActiveItem(n){let t=this._activeItem();this.updateActiveItem(n),this._activeItem()!==t&&this.change.next(this._activeItemIndex())}onKeydown(n){let t=n.keyCode,r=["altKey","ctrlKey","metaKey","shiftKey"].every(o=>!n[o]||this._allowedModifierKeys.indexOf(o)>-1);switch(t){case 9:this.tabOut.next();return;case 40:if(this._vertical&&r){this.setNextItemActive();break}else return;case 38:if(this._vertical&&r){this.setPreviousItemActive();break}else return;case 39:if(this._horizontal&&r){this._horizontal==="rtl"?this.setPreviousItemActive():this.setNextItemActive();break}else return;case 37:if(this._horizontal&&r){this._horizontal==="rtl"?this.setNextItemActive():this.setPreviousItemActive();break}else return;case 36:if(this._homeAndEnd&&r){this.setFirstItemActive();break}else return;case 35:if(this._homeAndEnd&&r){this.setLastItemActive();break}else return;case 33:if(this._pageUpAndDown.enabled&&r){let o=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(o>0?o:0,1);break}else return;case 34:if(this._pageUpAndDown.enabled&&r){let o=this._activeItemIndex()+this._pageUpAndDown.delta,a=this._getItemsArray().length;this._setActiveItemByIndex(o<a?o:a-1,-1);break}else return;default:(r||Wt(n,"shiftKey"))&&this._typeahead?.handleKey(n);return}this._typeahead?.reset(),n.preventDefault()}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return!!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1)}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1)}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1)}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1)}updateActiveItem(n){let t=this._getItemsArray(),i=typeof n=="number"?n:t.indexOf(n),r=t[i];this._activeItem.set(r??null),this._activeItemIndex.set(i),this._typeahead?.setCurrentSelectedItemIndex(i)}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete()}_setActiveItemByDelta(n){this._wrap?this._setActiveInWrapMode(n):this._setActiveInDefaultMode(n)}_setActiveInWrapMode(n){let t=this._getItemsArray();for(let i=1;i<=t.length;i++){let r=(this._activeItemIndex()+n*i+t.length)%t.length,o=t[r];if(!this._skipPredicateFn(o)){this.setActiveItem(r);return}}}_setActiveInDefaultMode(n){this._setActiveItemByIndex(this._activeItemIndex()+n,n)}_setActiveItemByIndex(n,t){let i=this._getItemsArray();if(i[n]){for(;this._skipPredicateFn(i[n]);)if(n+=t,!i[n])return;this.setActiveItem(n)}}_getItemsArray(){return Fn(this._items)?this._items():this._items instanceof er?this._items.toArray():this._items}_itemsChanged(n){this._typeahead?.setItems(n);let t=this._activeItem();if(t){let i=n.indexOf(t);i>-1&&i!==this._activeItemIndex()&&(this._activeItemIndex.set(i),this._typeahead?.setCurrentSelectedItemIndex(i))}}};var $h=class extends Jo{setActiveItem(n){this.activeItem&&this.activeItem.setInactiveStyles(),super.setActiveItem(n),this.activeItem&&this.activeItem.setActiveStyles()}};var Fr=class extends Jo{_origin="program";setFocusOrigin(n){return this._origin=n,this}setActiveItem(n){super.setActiveItem(n),this.activeItem&&this.activeItem.focus(this._origin)}};var jh={},Ct=class e{_appId=u($s);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(n,t=!1){return this._appId!=="ng"&&(n+=this._appId),jh.hasOwnProperty(n)||(jh[n]=0),`${n}${t?e._infix+"-":""}${jh[n]++}`}static \u0275fac=function(t){return new(t||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})};var rI=" ";function HF(e,n,t){let i=Id(e,n);t=t.trim(),!i.some(r=>r.trim()===t)&&(i.push(t),e.setAttribute(n,i.join(rI)))}function ZF(e,n,t){let i=Id(e,n);t=t.trim();let r=i.filter(o=>o!==t);r.length?e.setAttribute(n,r.join(rI)):e.removeAttribute(n)}function Id(e,n){return e.getAttribute(n)?.match(/\S+/g)??[]}var oI="cdk-describedby-message",Ed="cdk-describedby-host",Vh=0,aI=(()=>{class e{_platform=u(Ve);_document=u(ge);_messageRegistry=new Map;_messagesContainer=null;_id=`${Vh++}`;constructor(){u(rt).load(qi),this._id=u($s)+"-"+Vh++}describe(t,i,r){if(!this._canBeDescribed(t,i))return;let o=Bh(i,r);typeof i!="string"?(iI(i,this._id),this._messageRegistry.set(o,{messageElement:i,referenceCount:0})):this._messageRegistry.has(o)||this._createMessageElement(i,r),this._isElementDescribedByMessage(t,o)||this._addMessageReference(t,o)}removeDescription(t,i,r){if(!i||!this._isElementNode(t))return;let o=Bh(i,r);if(this._isElementDescribedByMessage(t,o)&&this._removeMessageReference(t,o),typeof i=="string"){let a=this._messageRegistry.get(o);a&&a.referenceCount===0&&this._deleteMessageElement(o)}this._messagesContainer?.childNodes.length===0&&(this._messagesContainer.remove(),this._messagesContainer=null)}ngOnDestroy(){let t=this._document.querySelectorAll(`[${Ed}="${this._id}"]`);for(let i=0;i<t.length;i++)this._removeCdkDescribedByReferenceIds(t[i]),t[i].removeAttribute(Ed);this._messagesContainer?.remove(),this._messagesContainer=null,this._messageRegistry.clear()}_createMessageElement(t,i){let r=this._document.createElement("div");iI(r,this._id),r.textContent=t,i&&r.setAttribute("role",i),this._createMessagesContainer(),this._messagesContainer.appendChild(r),this._messageRegistry.set(Bh(t,i),{messageElement:r,referenceCount:0})}_deleteMessageElement(t){this._messageRegistry.get(t)?.messageElement?.remove(),this._messageRegistry.delete(t)}_createMessagesContainer(){if(this._messagesContainer)return;let t="cdk-describedby-message-container",i=this._document.querySelectorAll(`.${t}[platform="server"]`);for(let o=0;o<i.length;o++)i[o].remove();let r=this._document.createElement("div");r.style.visibility="hidden",r.classList.add(t),r.classList.add("cdk-visually-hidden"),this._platform.isBrowser||r.setAttribute("platform","server"),this._document.body.appendChild(r),this._messagesContainer=r}_removeCdkDescribedByReferenceIds(t){let i=Id(t,"aria-describedby").filter(r=>r.indexOf(oI)!=0);t.setAttribute("aria-describedby",i.join(" "))}_addMessageReference(t,i){let r=this._messageRegistry.get(i);HF(t,"aria-describedby",r.messageElement.id),t.setAttribute(Ed,this._id),r.referenceCount++}_removeMessageReference(t,i){let r=this._messageRegistry.get(i);r.referenceCount--,ZF(t,"aria-describedby",r.messageElement.id),t.removeAttribute(Ed)}_isElementDescribedByMessage(t,i){let r=Id(t,"aria-describedby"),o=this._messageRegistry.get(i),a=o&&o.messageElement.id;return!!a&&r.indexOf(a)!=-1}_canBeDescribed(t,i){if(!this._isElementNode(t))return!1;if(i&&typeof i=="object")return!0;let r=i==null?"":`${i}`.trim(),o=t.getAttribute("aria-label");return r?!o||o.trim()!==r:!1}_isElementNode(t){return t.nodeType===this._document.ELEMENT_NODE}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();function Bh(e,n){return typeof e=="string"?`${n||""}/${e}`:e}function iI(e,n){e.id||(e.id=`${oI}-${n}-${Vh++}`)}var On=(function(e){return e[e.NORMAL=0]="NORMAL",e[e.NEGATED=1]="NEGATED",e[e.INVERTED=2]="INVERTED",e})(On||{}),Dd,zr;function kd(){if(zr==null){if(typeof document!="object"||!document||typeof Element!="function"||!Element)return zr=!1,zr;if(document.documentElement?.style&&"scrollBehavior"in document.documentElement.style)zr=!0;else{let e=Element.prototype.scrollTo;e?zr=!/\{\s*\[native code\]\s*\}/.test(e.toString()):zr=!1}}return zr}function ea(){if(typeof document!="object"||!document)return On.NORMAL;if(Dd==null){let e=document.createElement("div"),n=e.style;e.dir="rtl",n.width="1px",n.overflow="auto",n.visibility="hidden",n.pointerEvents="none",n.position="absolute";let t=document.createElement("div"),i=t.style;i.width="2px",i.height="1px",e.appendChild(t),document.body.appendChild(e),Dd=On.NORMAL,e.scrollLeft===0&&(e.scrollLeft=1,Dd=e.scrollLeft===0?On.NEGATED:On.INVERTED),e.remove()}return Dd}function Uh(){return typeof __karma__<"u"&&!!__karma__||typeof jasmine<"u"&&!!jasmine||typeof jest<"u"&&!!jest||typeof Mocha<"u"&&!!Mocha}var ta,sI=["color","button","checkbox","date","datetime-local","email","file","hidden","image","month","number","password","radio","range","reset","search","submit","tel","text","time","url","week"];function x8(){if(ta)return ta;if(typeof document!="object"||!document)return ta=new Set(sI),ta;let e=document.createElement("input");return ta=new Set(sI.filter(n=>(e.setAttribute("type",n),e.type===n))),ta}var I8={XSmall:"(max-width: 599.98px)",Small:"(min-width: 600px) and (max-width: 959.98px)",Medium:"(min-width: 960px) and (max-width: 1279.98px)",Large:"(min-width: 1280px) and (max-width: 1919.98px)",XLarge:"(min-width: 1920px)",Handset:"(max-width: 599.98px) and (orientation: portrait), (max-width: 959.98px) and (orientation: landscape)",Tablet:"(min-width: 600px) and (max-width: 839.98px) and (orientation: portrait), (min-width: 960px) and (max-width: 1279.98px) and (orientation: landscape)",Web:"(min-width: 840px) and (orientation: portrait), (min-width: 1280px) and (orientation: landscape)",HandsetPortrait:"(max-width: 599.98px) and (orientation: portrait)",TabletPortrait:"(min-width: 600px) and (max-width: 839.98px) and (orientation: portrait)",WebPortrait:"(min-width: 840px) and (orientation: portrait)",HandsetLandscape:"(max-width: 959.98px) and (orientation: landscape)",TabletLandscape:"(min-width: 960px) and (max-width: 1279.98px) and (orientation: landscape)",WebLandscape:"(min-width: 1280px) and (orientation: landscape)"};var GF=new E("MATERIAL_ANIMATIONS"),cI=null;function WF(){return u(GF,{optional:!0})?.animationsDisabled||u(Bs,{optional:!0})==="NoopAnimations"?"di-disabled":(cI??=u(Qo).matchMedia("(prefers-reduced-motion)").matches,cI?"reduced-motion":"enabled")}function lt(){return WF()!=="enabled"}var sn=(function(e){return e[e.FADING_IN=0]="FADING_IN",e[e.VISIBLE=1]="VISIBLE",e[e.FADING_OUT=2]="FADING_OUT",e[e.HIDDEN=3]="HIDDEN",e})(sn||{}),Md=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=sn.HIDDEN;constructor(n,t,i,r=!1){this._renderer=n,this.element=t,this.config=i,this._animationForciblyDisabledThroughCss=r}fadeOut(){this._renderer.fadeOutRipple(this)}},lI=Xo({passive:!0,capture:!0}),Hh=class{_events=new Map;addHandler(n,t,i,r){let o=this._events.get(t);if(o){let a=o.get(i);a?a.add(r):o.set(i,new Set([r]))}else this._events.set(t,new Map([[i,new Set([r])]])),n.runOutsideAngular(()=>{document.addEventListener(t,this._delegateEventHandler,lI)})}removeHandler(n,t,i){let r=this._events.get(n);if(!r)return;let o=r.get(t);o&&(o.delete(i),o.size===0&&r.delete(t),r.size===0&&(this._events.delete(n),document.removeEventListener(n,this._delegateEventHandler,lI)))}_delegateEventHandler=n=>{let t=zt(n);t&&this._events.get(n.type)?.forEach((i,r)=>{(r===t||r.contains(t))&&i.forEach(o=>o.handleEvent(n))})}},na={enterDuration:225,exitDuration:150},qF=800,dI=Xo({passive:!0,capture:!0}),uI=["mousedown","touchstart"],pI=["mouseup","mouseleave","touchend","touchcancel"],KF=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["ng-component"]],hostAttrs:["mat-ripple-style-loader",""],decls:0,vars:0,template:function(i,r){},styles:[`.mat-ripple {
  overflow: hidden;
  position: relative;
}
.mat-ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-ripple.mat-ripple-unbounded {
  overflow: visible;
}

.mat-ripple-element {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  transition: opacity, transform 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: scale3d(0, 0, 0);
  background-color: var(--mat-ripple-color, color-mix(in srgb, var(--mat-sys-on-surface) 10%, transparent));
}
@media (forced-colors: active) {
  .mat-ripple-element {
    display: none;
  }
}
.cdk-drag-preview .mat-ripple-element, .cdk-drag-placeholder .mat-ripple-element {
  display: none;
}
`],encapsulation:2,changeDetection:0})}return e})(),ia=class e{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new Hh;constructor(n,t,i,r,o){this._target=n,this._ngZone=t,this._platform=r,r.isBrowser&&(this._containerElement=Pt(i)),o&&o.get(rt).load(KF)}fadeInRipple(n,t,i={}){let r=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),o=m(m({},na),i.animation);i.centered&&(n=r.left+r.width/2,t=r.top+r.height/2);let a=i.radius||YF(n,t,r),s=n-r.left,c=t-r.top,l=o.enterDuration,d=document.createElement("div");d.classList.add("mat-ripple-element"),d.style.left=`${s-a}px`,d.style.top=`${c-a}px`,d.style.height=`${a*2}px`,d.style.width=`${a*2}px`,i.color!=null&&(d.style.backgroundColor=i.color),d.style.transitionDuration=`${l}ms`,this._containerElement.appendChild(d);let p=window.getComputedStyle(d),f=p.transitionProperty,h=p.transitionDuration,g=f==="none"||h==="0s"||h==="0s, 0s"||r.width===0&&r.height===0,v=new Md(this,d,i,g);d.style.transform="scale3d(1, 1, 1)",v.state=sn.FADING_IN,i.persistent||(this._mostRecentTransientRipple=v);let y=null;return!g&&(l||o.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let I=()=>{y&&(y.fallbackTimer=null),clearTimeout(X),this._finishRippleTransition(v)},F=()=>this._destroyRipple(v),X=setTimeout(F,l+100);d.addEventListener("transitionend",I),d.addEventListener("transitioncancel",F),y={onTransitionEnd:I,onTransitionCancel:F,fallbackTimer:X}}),this._activeRipples.set(v,y),(g||!l)&&this._finishRippleTransition(v),v}fadeOutRipple(n){if(n.state===sn.FADING_OUT||n.state===sn.HIDDEN)return;let t=n.element,i=m(m({},na),n.config.animation);t.style.transitionDuration=`${i.exitDuration}ms`,t.style.opacity="0",n.state=sn.FADING_OUT,(n._animationForciblyDisabledThroughCss||!i.exitDuration)&&this._finishRippleTransition(n)}fadeOutAll(){this._getActiveRipples().forEach(n=>n.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(n=>{n.config.persistent||n.fadeOut()})}setupTriggerEvents(n){let t=Pt(n);!this._platform.isBrowser||!t||t===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=t,uI.forEach(i=>{e._eventManager.addHandler(this._ngZone,i,t,this)}))}handleEvent(n){n.type==="mousedown"?this._onMousedown(n):n.type==="touchstart"?this._onTouchStart(n):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{pI.forEach(t=>{this._triggerElement.addEventListener(t,this,dI)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(n){n.state===sn.FADING_IN?this._startFadeOutTransition(n):n.state===sn.FADING_OUT&&this._destroyRipple(n)}_startFadeOutTransition(n){let t=n===this._mostRecentTransientRipple,{persistent:i}=n.config;n.state=sn.VISIBLE,!i&&(!t||!this._isPointerDown)&&n.fadeOut()}_destroyRipple(n){let t=this._activeRipples.get(n)??null;this._activeRipples.delete(n),this._activeRipples.size||(this._containerRect=null),n===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),n.state=sn.HIDDEN,t!==null&&(n.element.removeEventListener("transitionend",t.onTransitionEnd),n.element.removeEventListener("transitioncancel",t.onTransitionCancel),t.fallbackTimer!==null&&clearTimeout(t.fallbackTimer)),n.element.remove()}_onMousedown(n){let t=Tr(n),i=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+qF;!this._target.rippleDisabled&&!t&&!i&&(this._isPointerDown=!0,this.fadeInRipple(n.clientX,n.clientY,this._target.rippleConfig))}_onTouchStart(n){if(!this._target.rippleDisabled&&!Pr(n)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let t=n.changedTouches;if(t)for(let i=0;i<t.length;i++)this.fadeInRipple(t[i].clientX,t[i].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(n=>{let t=n.state===sn.VISIBLE||n.config.terminateOnPointerUp&&n.state===sn.FADING_IN;!n.config.persistent&&t&&n.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let n=this._triggerElement;n&&(uI.forEach(t=>e._eventManager.removeHandler(t,n,this)),this._pointerUpEventsRegistered&&(pI.forEach(t=>n.removeEventListener(t,this,dI)),this._pointerUpEventsRegistered=!1))}};function YF(e,n,t){let i=Math.max(Math.abs(e-t.left),Math.abs(e-t.right)),r=Math.max(Math.abs(n-t.top),Math.abs(n-t.bottom));return Math.sqrt(i*i+r*r)}var ra=new E("mat-ripple-global-options"),Rn=(()=>{class e{_elementRef=u(Z);_animationsDisabled=lt();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(t){t&&this.fadeOutAllNonPersistent(),this._disabled=t,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(t){this._trigger=t,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let t=u(re),i=u(Ve),r=u(ra,{optional:!0}),o=u(ce);this._globalOptions=r||{},this._rippleRenderer=new ia(this,t,this._elementRef,i,o)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:m(m(m({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(t,i=0,r){return typeof t=="number"?this._rippleRenderer.fadeInRipple(t,i,m(m({},this.rippleConfig),r)):this._rippleRenderer.fadeInRipple(0,0,m(m({},this.rippleConfig),t))}static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["","mat-ripple",""],["","matRipple",""]],hostAttrs:[1,"mat-ripple"],hostVars:2,hostBindings:function(i,r){i&2&&le("mat-ripple-unbounded",r.unbounded)},inputs:{color:[0,"matRippleColor","color"],unbounded:[0,"matRippleUnbounded","unbounded"],centered:[0,"matRippleCentered","centered"],radius:[0,"matRippleRadius","radius"],animation:[0,"matRippleAnimation","animation"],disabled:[0,"matRippleDisabled","disabled"],trigger:[0,"matRippleTrigger","trigger"]},exportAs:["matRipple"]})}return e})();var XF={capture:!0},QF=["focus","mousedown","mouseenter","touchstart"],Zh="mat-ripple-loader-uninitialized",Gh="mat-ripple-loader-class-name",mI="mat-ripple-loader-centered",Ad="mat-ripple-loader-disabled",Od=(()=>{class e{_document=u(ge);_animationsDisabled=lt();_globalRippleOptions=u(ra,{optional:!0});_platform=u(Ve);_ngZone=u(re);_injector=u(ce);_eventCleanups;_hosts=new Map;constructor(){let t=u(yn).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>QF.map(i=>t.listen(this._document,i,this._onInteraction,XF)))}ngOnDestroy(){let t=this._hosts.keys();for(let i of t)this.destroyRipple(i);this._eventCleanups.forEach(i=>i())}configureRipple(t,i){t.setAttribute(Zh,this._globalRippleOptions?.namespace??""),(i.className||!t.hasAttribute(Gh))&&t.setAttribute(Gh,i.className||""),i.centered&&t.setAttribute(mI,""),i.disabled&&t.setAttribute(Ad,"")}setDisabled(t,i){let r=this._hosts.get(t);r?(r.target.rippleDisabled=i,!i&&!r.hasSetUpEvents&&(r.hasSetUpEvents=!0,r.renderer.setupTriggerEvents(t))):i?t.setAttribute(Ad,""):t.removeAttribute(Ad)}_onInteraction=t=>{let i=zt(t);if(i instanceof HTMLElement){let r=i.closest(`[${Zh}="${this._globalRippleOptions?.namespace??""}"]`);r&&this._createRipple(r)}};_createRipple(t){if(!this._document||this._hosts.has(t))return;t.querySelector(".mat-ripple")?.remove();let i=this._document.createElement("span");i.classList.add("mat-ripple",t.getAttribute(Gh)),t.append(i);let r=this._globalRippleOptions,o=this._animationsDisabled?0:r?.animation?.enterDuration??na.enterDuration,a=this._animationsDisabled?0:r?.animation?.exitDuration??na.exitDuration,s={rippleDisabled:this._animationsDisabled||r?.disabled||t.hasAttribute(Ad),rippleConfig:{centered:t.hasAttribute(mI),terminateOnPointerUp:r?.terminateOnPointerUp,animation:{enterDuration:o,exitDuration:a}}},c=new ia(s,this._ngZone,i,this._platform,this._injector),l=!s.rippleDisabled;l&&c.setupTriggerEvents(t),this._hosts.set(t,{target:s,renderer:c,hasSetUpEvents:l}),t.removeAttribute(Zh)}destroyRipple(t){let i=this._hosts.get(t);i&&(i.renderer._removeTriggerEvents(),this._hosts.delete(t))}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var Tn=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["structural-styles"]],decls:0,vars:0,template:function(i,r){},styles:[`.mat-focus-indicator {
  position: relative;
}
.mat-focus-indicator::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
  display: var(--mat-focus-indicator-display, none);
  border-width: var(--mat-focus-indicator-border-width, 3px);
  border-style: var(--mat-focus-indicator-border-style, solid);
  border-color: var(--mat-focus-indicator-border-color, transparent);
  border-radius: var(--mat-focus-indicator-border-radius, 4px);
}
.mat-focus-indicator:focus-visible::before {
  content: "";
}

@media (forced-colors: active) {
  html {
    --mat-focus-indicator-display: block;
  }
}
`],encapsulation:2,changeDetection:0})}return e})();var JF=["mat-icon-button",""],ez=["*"],tz=new E("MAT_BUTTON_CONFIG");function hI(e){return e==null?void 0:da(e)}var Rd=(()=>{class e{_elementRef=u(Z);_ngZone=u(re);_animationsDisabled=lt();_config=u(tz,{optional:!0});_focusMonitor=u(an);_cleanupClick;_renderer=u(Qe);_rippleLoader=u(Od);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=t,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(t){this.tabIndex=t}constructor(){u(rt).load(Tn);let t=this._elementRef.nativeElement;this._isAnchor=t.tagName==="A",this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(t,{className:"mat-mdc-button-ripple"})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(t="program",i){t?this._focusMonitor.focusVia(this._elementRef.nativeElement,t,i):this._elementRef.nativeElement.focus(i)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,"click",t=>{this.disabled&&(t.preventDefault(),t.stopImmediatePropagation())}))}static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,hostAttrs:[1,"mat-mdc-button-base"],hostVars:13,hostBindings:function(i,r){i&2&&(Y("disabled",r._getDisabledAttribute())("aria-disabled",r._getAriaDisabled())("tabindex",r._getTabIndex()),qe(r.color?"mat-"+r.color:""),le("mat-mdc-button-disabled",r.disabled)("mat-mdc-button-disabled-interactive",r.disabledInteractive)("mat-unthemed",!r.color)("_mat-animation-noopable",r._animationsDisabled))},inputs:{color:"color",disableRipple:[2,"disableRipple","disableRipple",N],disabled:[2,"disabled","disabled",N],ariaDisabled:[2,"aria-disabled","ariaDisabled",N],disabledInteractive:[2,"disabledInteractive","disabledInteractive",N],tabIndex:[2,"tabIndex","tabIndex",hI],_tabindex:[2,"tabindex","_tabindex",hI]}})}return e})(),fi=(()=>{class e extends Rd{constructor(){super(),this._rippleLoader.configureRipple(this._elementRef.nativeElement,{centered:!0})}static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["button","mat-icon-button",""],["a","mat-icon-button",""],["button","matIconButton",""],["a","matIconButton",""]],hostAttrs:[1,"mdc-icon-button","mat-mdc-icon-button"],exportAs:["matButton","matAnchor"],features:[ze],attrs:JF,ngContentSelectors:ez,decls:4,vars:0,consts:[[1,"mat-mdc-button-persistent-ripple","mdc-icon-button__ripple"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(i,r){i&1&&(be(),mn(0,"span",0),$(1),mn(2,"span",1)(3,"span",2))},styles:[`.mat-mdc-icon-button {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  border: none;
  outline: none;
  background-color: transparent;
  fill: currentColor;
  text-decoration: none;
  cursor: pointer;
  z-index: 0;
  overflow: visible;
  border-radius: var(--mat-icon-button-container-shape, var(--mat-sys-corner-full, 50%));
  flex-shrink: 0;
  text-align: center;
  width: var(--mat-icon-button-state-layer-size, 40px);
  height: var(--mat-icon-button-state-layer-size, 40px);
  padding: calc(calc(var(--mat-icon-button-state-layer-size, 40px) - var(--mat-icon-button-icon-size, 24px)) / 2);
  font-size: var(--mat-icon-button-icon-size, 24px);
  color: var(--mat-icon-button-icon-color, var(--mat-sys-on-surface-variant));
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-icon-button .mat-mdc-button-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-icon-button .mdc-button__label,
.mat-mdc-icon-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-icon-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-icon-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-ripple-element {
  background-color: var(--mat-icon-button-ripple-color, color-mix(in srgb, var(--mat-sys-on-surface-variant) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-icon-button-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-icon-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-icon-button-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-icon-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-icon-button-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-icon-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-icon-button-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-icon-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-icon-button-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-icon-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-icon-button-touch-target-size, 48px);
  display: var(--mat-icon-button-touch-target-display, block);
  left: 50%;
  width: var(--mat-icon-button-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-icon-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-icon-button[disabled], .mat-mdc-icon-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-icon-button-disabled-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-icon-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-icon-button img,
.mat-mdc-icon-button svg {
  width: var(--mat-icon-button-icon-size, 24px);
  height: var(--mat-icon-button-icon-size, 24px);
  vertical-align: baseline;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple {
  border-radius: var(--mat-icon-button-container-shape, var(--mat-sys-corner-full, 50%));
}
.mat-mdc-icon-button[hidden] {
  display: none;
}
.mat-mdc-icon-button.mat-unthemed:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-primary:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-accent:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-warn:not(.mdc-ripple-upgraded):focus::before {
  background: transparent;
  opacity: 1;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2,changeDetection:0})}return e})();var Lt=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({imports:[ot]})}return e})();var nz=["matButton",""],gI=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""]]],vI=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd]"],iz=["mat-fab",""];var fI=new Map([["text",["mat-mdc-button"]],["filled",["mdc-button--unelevated","mat-mdc-unelevated-button"]],["elevated",["mdc-button--raised","mat-mdc-raised-button"]],["outlined",["mdc-button--outlined","mat-mdc-outlined-button"]],["tonal",["mat-tonal-button"]]]),Td=(()=>{class e extends Rd{get appearance(){return this._appearance}set appearance(t){this.setAppearance(t||this._config?.defaultAppearance||"text")}_appearance=null;constructor(){super();let t=rz(this._elementRef.nativeElement);t&&this.setAppearance(t)}setAppearance(t){if(t===this._appearance)return;let i=this._elementRef.nativeElement.classList,r=this._appearance?fI.get(this._appearance):null,o=fI.get(t);r&&i.remove(...r),i.add(...o),this._appearance=t}static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["button","matButton",""],["a","matButton",""],["button","mat-button",""],["button","mat-raised-button",""],["button","mat-flat-button",""],["button","mat-stroked-button",""],["a","mat-button",""],["a","mat-raised-button",""],["a","mat-flat-button",""],["a","mat-stroked-button",""]],hostAttrs:[1,"mdc-button"],inputs:{appearance:[0,"matButton","appearance"]},exportAs:["matButton","matAnchor"],features:[ze],attrs:nz,ngContentSelectors:vI,decls:7,vars:4,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(i,r){i&1&&(be(gI),mn(0,"span",0),$(1),Rt(2,"span",1),$(3,1),Yt(),$(4,2),mn(5,"span",2)(6,"span",3)),i&2&&le("mdc-button__ripple",!r._isFab)("mdc-fab__ripple",r._isFab)},styles:[`.mat-mdc-button-base {
  text-decoration: none;
}
.mat-mdc-button-base .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
@media (hover: none) {
  .mat-mdc-button-base:hover > span.mat-mdc-button-persistent-ripple::before {
    opacity: 0;
  }
}

.mdc-button {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 64px;
  border: none;
  outline: none;
  line-height: inherit;
  -webkit-appearance: none;
  overflow: visible;
  vertical-align: middle;
  background: transparent;
  padding: 0 8px;
}
.mdc-button::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mdc-button:active {
  outline: none;
}
.mdc-button:hover {
  cursor: pointer;
}
.mdc-button:disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-button[hidden] {
  display: none;
}
.mdc-button .mdc-button__label {
  position: relative;
}

.mat-mdc-button {
  padding: 0 var(--mat-button-text-horizontal-padding, 12px);
  height: var(--mat-button-text-container-height, 40px);
  font-family: var(--mat-button-text-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-text-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-text-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-text-label-text-transform);
  font-weight: var(--mat-button-text-label-text-weight, var(--mat-sys-label-large-weight));
}
.mat-mdc-button, .mat-mdc-button .mdc-button__ripple {
  border-radius: var(--mat-button-text-container-shape, var(--mat-sys-corner-full));
}
.mat-mdc-button:not(:disabled) {
  color: var(--mat-button-text-label-text-color, var(--mat-sys-primary));
}
.mat-mdc-button[disabled], .mat-mdc-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-button:has(.material-icons, mat-icon, [matButtonIcon]) {
  padding: 0 var(--mat-button-text-with-icon-horizontal-padding, 16px);
}
.mat-mdc-button > .mat-icon {
  margin-right: var(--mat-button-text-icon-spacing, 8px);
  margin-left: var(--mat-button-text-icon-offset, -4px);
}
[dir=rtl] .mat-mdc-button > .mat-icon {
  margin-right: var(--mat-button-text-icon-offset, -4px);
  margin-left: var(--mat-button-text-icon-spacing, 8px);
}
.mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-text-icon-offset, -4px);
  margin-left: var(--mat-button-text-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-text-icon-spacing, 8px);
  margin-left: var(--mat-button-text-icon-offset, -4px);
}
.mat-mdc-button .mat-ripple-element {
  background-color: var(--mat-button-text-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-text-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-text-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-text-touch-target-size, 48px);
  display: var(--mat-button-text-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-unelevated-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-filled-container-height, 40px);
  font-family: var(--mat-button-filled-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-filled-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-filled-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-filled-label-text-transform);
  font-weight: var(--mat-button-filled-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-filled-horizontal-padding, 24px);
}
.mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--mat-button-filled-icon-spacing, 8px);
  margin-left: var(--mat-button-filled-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--mat-button-filled-icon-offset, -8px);
  margin-left: var(--mat-button-filled-icon-spacing, 8px);
}
.mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-filled-icon-offset, -8px);
  margin-left: var(--mat-button-filled-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-filled-icon-spacing, 8px);
  margin-left: var(--mat-button-filled-icon-offset, -8px);
}
.mat-mdc-unelevated-button .mat-ripple-element {
  background-color: var(--mat-button-filled-ripple-color, color-mix(in srgb, var(--mat-sys-on-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-filled-state-layer-color, var(--mat-sys-on-primary));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-filled-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-unelevated-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-unelevated-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-unelevated-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-unelevated-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-filled-touch-target-size, 48px);
  display: var(--mat-button-filled-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-unelevated-button:not(:disabled) {
  color: var(--mat-button-filled-label-text-color, var(--mat-sys-on-primary));
  background-color: var(--mat-button-filled-container-color, var(--mat-sys-primary));
}
.mat-mdc-unelevated-button, .mat-mdc-unelevated-button .mdc-button__ripple {
  border-radius: var(--mat-button-filled-container-shape, var(--mat-sys-corner-full));
}
.mat-mdc-unelevated-button[disabled], .mat-mdc-unelevated-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-filled-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-raised-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--mat-button-protected-container-elevation-shadow, var(--mat-sys-level1));
  height: var(--mat-button-protected-container-height, 40px);
  font-family: var(--mat-button-protected-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-protected-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-protected-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-protected-label-text-transform);
  font-weight: var(--mat-button-protected-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-protected-horizontal-padding, 24px);
}
.mat-mdc-raised-button > .mat-icon {
  margin-right: var(--mat-button-protected-icon-spacing, 8px);
  margin-left: var(--mat-button-protected-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-raised-button > .mat-icon {
  margin-right: var(--mat-button-protected-icon-offset, -8px);
  margin-left: var(--mat-button-protected-icon-spacing, 8px);
}
.mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-protected-icon-offset, -8px);
  margin-left: var(--mat-button-protected-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-protected-icon-spacing, 8px);
  margin-left: var(--mat-button-protected-icon-offset, -8px);
}
.mat-mdc-raised-button .mat-ripple-element {
  background-color: var(--mat-button-protected-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-protected-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-protected-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-raised-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-raised-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-raised-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-raised-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-protected-touch-target-size, 48px);
  display: var(--mat-button-protected-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-raised-button:not(:disabled) {
  color: var(--mat-button-protected-label-text-color, var(--mat-sys-primary));
  background-color: var(--mat-button-protected-container-color, var(--mat-sys-surface));
}
.mat-mdc-raised-button, .mat-mdc-raised-button .mdc-button__ripple {
  border-radius: var(--mat-button-protected-container-shape, var(--mat-sys-corner-full));
}
@media (hover: hover) {
  .mat-mdc-raised-button:hover {
    box-shadow: var(--mat-button-protected-hover-container-elevation-shadow, var(--mat-sys-level2));
  }
}
.mat-mdc-raised-button:focus {
  box-shadow: var(--mat-button-protected-focus-container-elevation-shadow, var(--mat-sys-level1));
}
.mat-mdc-raised-button:active, .mat-mdc-raised-button:focus:active {
  box-shadow: var(--mat-button-protected-pressed-container-elevation-shadow, var(--mat-sys-level1));
}
.mat-mdc-raised-button[disabled], .mat-mdc-raised-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-protected-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-raised-button[disabled].mat-mdc-button-disabled, .mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled {
  box-shadow: var(--mat-button-protected-disabled-container-elevation-shadow, var(--mat-sys-level0));
}
.mat-mdc-raised-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-outlined-button {
  border-style: solid;
  transition: border 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-outlined-container-height, 40px);
  font-family: var(--mat-button-outlined-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-outlined-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-outlined-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-outlined-label-text-transform);
  font-weight: var(--mat-button-outlined-label-text-weight, var(--mat-sys-label-large-weight));
  border-radius: var(--mat-button-outlined-container-shape, var(--mat-sys-corner-full));
  border-width: var(--mat-button-outlined-outline-width, 1px);
  padding: 0 var(--mat-button-outlined-horizontal-padding, 24px);
}
.mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--mat-button-outlined-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--mat-button-outlined-icon-offset, -8px);
  margin-left: var(--mat-button-outlined-icon-spacing, 8px);
}
.mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-outlined-icon-offset, -8px);
  margin-left: var(--mat-button-outlined-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--mat-button-outlined-icon-offset, -8px);
}
.mat-mdc-outlined-button .mat-ripple-element {
  background-color: var(--mat-button-outlined-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-outlined-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-outlined-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-outlined-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-outlined-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-outlined-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-outlined-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-outlined-touch-target-size, 48px);
  display: var(--mat-button-outlined-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-outlined-button:not(:disabled) {
  color: var(--mat-button-outlined-label-text-color, var(--mat-sys-primary));
  border-color: var(--mat-button-outlined-outline-color, var(--mat-sys-outline));
}
.mat-mdc-outlined-button[disabled], .mat-mdc-outlined-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  border-color: var(--mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-tonal-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-tonal-container-height, 40px);
  font-family: var(--mat-button-tonal-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-tonal-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-tonal-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-tonal-label-text-transform);
  font-weight: var(--mat-button-tonal-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-tonal-horizontal-padding, 24px);
}
.mat-tonal-button:not(:disabled) {
  color: var(--mat-button-tonal-label-text-color, var(--mat-sys-on-secondary-container));
  background-color: var(--mat-button-tonal-container-color, var(--mat-sys-secondary-container));
}
.mat-tonal-button, .mat-tonal-button .mdc-button__ripple {
  border-radius: var(--mat-button-tonal-container-shape, var(--mat-sys-corner-full));
}
.mat-tonal-button[disabled], .mat-tonal-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-tonal-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-tonal-button > .mat-icon {
  margin-right: var(--mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--mat-button-tonal-icon-offset, -8px);
}
[dir=rtl] .mat-tonal-button > .mat-icon {
  margin-right: var(--mat-button-tonal-icon-offset, -8px);
  margin-left: var(--mat-button-tonal-icon-spacing, 8px);
}
.mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-tonal-icon-offset, -8px);
  margin-left: var(--mat-button-tonal-icon-spacing, 8px);
}
[dir=rtl] .mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--mat-button-tonal-icon-offset, -8px);
}
.mat-tonal-button .mat-ripple-element {
  background-color: var(--mat-button-tonal-ripple-color, color-mix(in srgb, var(--mat-sys-on-secondary-container) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-tonal-state-layer-color, var(--mat-sys-on-secondary-container));
}
.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-tonal-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-tonal-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-tonal-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-tonal-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-tonal-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-tonal-touch-target-size, 48px);
  display: var(--mat-button-tonal-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-button,
.mat-mdc-unelevated-button,
.mat-mdc-raised-button,
.mat-mdc-outlined-button,
.mat-tonal-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-button .mdc-button__label,
.mat-mdc-button .mat-icon,
.mat-mdc-unelevated-button .mdc-button__label,
.mat-mdc-unelevated-button .mat-icon,
.mat-mdc-raised-button .mdc-button__label,
.mat-mdc-raised-button .mat-icon,
.mat-mdc-outlined-button .mdc-button__label,
.mat-mdc-outlined-button .mat-icon,
.mat-tonal-button .mdc-button__label,
.mat-tonal-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-button .mat-focus-indicator,
.mat-mdc-unelevated-button .mat-focus-indicator,
.mat-mdc-raised-button .mat-focus-indicator,
.mat-mdc-outlined-button .mat-focus-indicator,
.mat-tonal-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-unelevated-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-raised-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-outlined-button:focus-visible > .mat-focus-indicator::before,
.mat-tonal-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-button._mat-animation-noopable,
.mat-mdc-unelevated-button._mat-animation-noopable,
.mat-mdc-raised-button._mat-animation-noopable,
.mat-mdc-outlined-button._mat-animation-noopable,
.mat-tonal-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-button > .mat-icon,
.mat-mdc-unelevated-button > .mat-icon,
.mat-mdc-raised-button > .mat-icon,
.mat-mdc-outlined-button > .mat-icon,
.mat-tonal-button > .mat-icon {
  display: inline-block;
  position: relative;
  vertical-align: top;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}

.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mdc-button__ripple {
  top: -1px;
  left: -1px;
  bottom: -1px;
  right: -1px;
}

.mat-mdc-unelevated-button .mat-focus-indicator::before,
.mat-tonal-button .mat-focus-indicator::before,
.mat-mdc-raised-button .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-outlined-button .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 3px) * -1);
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2,changeDetection:0})}return e})();function rz(e){return e.hasAttribute("mat-raised-button")?"elevated":e.hasAttribute("mat-stroked-button")?"outlined":e.hasAttribute("mat-flat-button")?"filled":e.hasAttribute("mat-button")?"text":null}var oz=new E("mat-mdc-fab-default-options",{providedIn:"root",factory:()=>Wh}),Wh={color:"accent"},_I=(()=>{class e extends Rd{_options=u(oz,{optional:!0});_isFab=!0;extended=!1;constructor(){super(),this._options=this._options||Wh,this.color=this._options.color||Wh.color}static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["button","mat-fab",""],["a","mat-fab",""],["button","matFab",""],["a","matFab",""]],hostAttrs:[1,"mdc-fab","mat-mdc-fab-base","mat-mdc-fab"],hostVars:4,hostBindings:function(i,r){i&2&&le("mdc-fab--extended",r.extended)("mat-mdc-extended-fab",r.extended)},inputs:{extended:[2,"extended","extended",N]},exportAs:["matButton","matAnchor"],features:[ze],attrs:iz,ngContentSelectors:vI,decls:7,vars:4,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(i,r){i&1&&(be(gI),mn(0,"span",0),$(1),Rt(2,"span",1),$(3,1),Yt(),$(4,2),mn(5,"span",2)(6,"span",3)),i&2&&le("mdc-button__ripple",!r._isFab)("mdc-fab__ripple",r._isFab)},styles:[`.mat-mdc-fab-base {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 56px;
  height: 56px;
  padding: 0;
  border: none;
  fill: currentColor;
  text-decoration: none;
  cursor: pointer;
  -moz-appearance: none;
  -webkit-appearance: none;
  overflow: visible;
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1), opacity 15ms linear 30ms, transform 270ms 0ms cubic-bezier(0, 0, 0.2, 1);
  flex-shrink: 0;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-fab-base .mat-mdc-button-ripple,
.mat-mdc-fab-base .mat-mdc-button-persistent-ripple,
.mat-mdc-fab-base .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-fab-base .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-fab-base .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-fab-base .mdc-button__label,
.mat-mdc-fab-base .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-fab-base .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-mdc-fab-base:focus-visible > .mat-focus-indicator::before {
  content: "";
}
.mat-mdc-fab-base._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-fab-base::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 1px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}
.mat-mdc-fab-base[hidden] {
  display: none;
}
.mat-mdc-fab-base::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mat-mdc-fab-base:active, .mat-mdc-fab-base:focus {
  outline: none;
}
.mat-mdc-fab-base:hover {
  cursor: pointer;
}
.mat-mdc-fab-base > svg {
  width: 100%;
}
.mat-mdc-fab-base .mat-icon, .mat-mdc-fab-base .material-icons {
  transition: transform 180ms 90ms cubic-bezier(0, 0, 0.2, 1);
  fill: currentColor;
  will-change: transform;
}
.mat-mdc-fab-base .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 2px) * -1);
}
.mat-mdc-fab-base[disabled], .mat-mdc-fab-base.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-fab-base[disabled], .mat-mdc-fab-base[disabled]:focus, .mat-mdc-fab-base.mat-mdc-button-disabled, .mat-mdc-fab-base.mat-mdc-button-disabled:focus {
  box-shadow: none;
}
.mat-mdc-fab-base.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-fab {
  background-color: var(--mat-fab-container-color, var(--mat-sys-primary-container));
  border-radius: var(--mat-fab-container-shape, var(--mat-sys-corner-large));
  color: var(--mat-fab-foreground-color, var(--mat-sys-on-primary-container, inherit));
  box-shadow: var(--mat-fab-container-elevation-shadow, var(--mat-sys-level3));
}
@media (hover: hover) {
  .mat-mdc-fab:hover {
    box-shadow: var(--mat-fab-hover-container-elevation-shadow, var(--mat-sys-level4));
  }
}
.mat-mdc-fab:focus {
  box-shadow: var(--mat-fab-focus-container-elevation-shadow, var(--mat-sys-level3));
}
.mat-mdc-fab:active, .mat-mdc-fab:focus:active {
  box-shadow: var(--mat-fab-pressed-container-elevation-shadow, var(--mat-sys-level3));
}
.mat-mdc-fab[disabled], .mat-mdc-fab.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-fab-disabled-state-foreground-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-fab-disabled-state-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-fab.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-fab .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-fab-touch-target-size, 48px);
  display: var(--mat-fab-touch-target-display, block);
  left: 50%;
  width: var(--mat-fab-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-fab .mat-ripple-element {
  background-color: var(--mat-fab-ripple-color, color-mix(in srgb, var(--mat-sys-on-primary-container) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-fab .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-fab-state-layer-color, var(--mat-sys-on-primary-container));
}
.mat-mdc-fab.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-fab-disabled-state-layer-color);
}
.mat-mdc-fab:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-fab-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-fab.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-fab.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-fab.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-fab-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-fab:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-fab-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}

.mat-mdc-mini-fab {
  width: 40px;
  height: 40px;
  background-color: var(--mat-fab-small-container-color, var(--mat-sys-primary-container));
  border-radius: var(--mat-fab-small-container-shape, var(--mat-sys-corner-medium));
  color: var(--mat-fab-small-foreground-color, var(--mat-sys-on-primary-container, inherit));
  box-shadow: var(--mat-fab-small-container-elevation-shadow, var(--mat-sys-level3));
}
@media (hover: hover) {
  .mat-mdc-mini-fab:hover {
    box-shadow: var(--mat-fab-small-hover-container-elevation-shadow, var(--mat-sys-level4));
  }
}
.mat-mdc-mini-fab:focus {
  box-shadow: var(--mat-fab-small-focus-container-elevation-shadow, var(--mat-sys-level3));
}
.mat-mdc-mini-fab:active, .mat-mdc-mini-fab:focus:active {
  box-shadow: var(--mat-fab-small-pressed-container-elevation-shadow, var(--mat-sys-level3));
}
.mat-mdc-mini-fab[disabled], .mat-mdc-mini-fab.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-fab-small-disabled-state-foreground-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-fab-small-disabled-state-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-mini-fab.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-mini-fab .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-fab-small-touch-target-size, 48px);
  display: var(--mat-fab-small-touch-target-display);
  left: 50%;
  width: var(--mat-fab-small-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-mini-fab .mat-ripple-element {
  background-color: var(--mat-fab-small-ripple-color, color-mix(in srgb, var(--mat-sys-on-primary-container) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-mini-fab .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-fab-small-state-layer-color, var(--mat-sys-on-primary-container));
}
.mat-mdc-mini-fab.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-fab-small-disabled-state-layer-color);
}
.mat-mdc-mini-fab:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-fab-small-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-mini-fab.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-mini-fab.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-mini-fab.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-fab-small-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-mini-fab:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-fab-small-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}

.mat-mdc-extended-fab {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  padding-left: 20px;
  padding-right: 20px;
  width: auto;
  max-width: 100%;
  line-height: normal;
  box-shadow: var(--mat-fab-extended-container-elevation-shadow, var(--mat-sys-level3));
  height: var(--mat-fab-extended-container-height, 56px);
  border-radius: var(--mat-fab-extended-container-shape, var(--mat-sys-corner-large));
  font-family: var(--mat-fab-extended-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-fab-extended-label-text-size, var(--mat-sys-label-large-size));
  font-weight: var(--mat-fab-extended-label-text-weight, var(--mat-sys-label-large-weight));
  letter-spacing: var(--mat-fab-extended-label-text-tracking, var(--mat-sys-label-large-tracking));
}
@media (hover: hover) {
  .mat-mdc-extended-fab:hover {
    box-shadow: var(--mat-fab-extended-hover-container-elevation-shadow, var(--mat-sys-level4));
  }
}
.mat-mdc-extended-fab:focus {
  box-shadow: var(--mat-fab-extended-focus-container-elevation-shadow, var(--mat-sys-level3));
}
.mat-mdc-extended-fab:active, .mat-mdc-extended-fab:focus:active {
  box-shadow: var(--mat-fab-extended-pressed-container-elevation-shadow, var(--mat-sys-level3));
}
.mat-mdc-extended-fab[disabled], .mat-mdc-extended-fab.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-extended-fab[disabled], .mat-mdc-extended-fab[disabled]:focus, .mat-mdc-extended-fab.mat-mdc-button-disabled, .mat-mdc-extended-fab.mat-mdc-button-disabled:focus {
  box-shadow: none;
}
.mat-mdc-extended-fab.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
[dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .mat-icon, [dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .material-icons,
.mat-mdc-extended-fab > .mat-icon,
.mat-mdc-extended-fab > .material-icons {
  margin-left: -8px;
  margin-right: 12px;
}
.mat-mdc-extended-fab .mdc-button__label + .mat-icon,
.mat-mdc-extended-fab .mdc-button__label + .material-icons, [dir=rtl] .mat-mdc-extended-fab > .mat-icon, [dir=rtl] .mat-mdc-extended-fab > .material-icons {
  margin-left: 12px;
  margin-right: -8px;
}
.mat-mdc-extended-fab .mat-mdc-button-touch-target {
  width: 100%;
}
`],encapsulation:2,changeDetection:0})}return e})();var $t=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({imports:[Lt,ot]})}return e})();var qh=class{};function az(e){return e&&typeof e.connect=="function"&&!(e instanceof xf)}var gi=(function(e){return e[e.REPLACED=0]="REPLACED",e[e.INSERTED=1]="INSERTED",e[e.MOVED=2]="MOVED",e[e.REMOVED=3]="REMOVED",e})(gi||{}),bI=class{viewCacheSize=20;_viewCache=[];applyChanges(n,t,i,r,o){n.forEachOperation((a,s,c)=>{let l,d;if(a.previousIndex==null){let p=()=>i(a,s,c);l=this._insertView(p,c,t,r(a)),d=l?gi.INSERTED:gi.REPLACED}else c==null?(this._detachAndCacheView(s,t),d=gi.REMOVED):(l=this._moveView(s,c,t,r(a)),d=gi.MOVED);o&&o({context:l?.context,operation:d,record:a})})}detach(){for(let n of this._viewCache)n.destroy();this._viewCache=[]}_insertView(n,t,i,r){let o=this._insertViewFromCache(t,i);if(o){o.context.$implicit=r;return}let a=n();return i.createEmbeddedView(a.templateRef,a.context,a.index)}_detachAndCacheView(n,t){let i=t.detach(n);this._maybeCacheView(i,t)}_moveView(n,t,i,r){let o=i.get(n);return i.move(o,t),o.context.$implicit=r,o}_maybeCacheView(n,t){if(this._viewCache.length<this.viewCacheSize)this._viewCache.push(n);else{let i=t.indexOf(n);i===-1?n.destroy():t.remove(i)}}_insertViewFromCache(n,t){let i=this._viewCache.pop();return i&&t.insert(i,n),i||null}};var xs=class{_multiple;_emitChanges;compareWith;_selection=new Set;_deselectedToEmit=[];_selectedToEmit=[];_selected=null;get selected(){return this._selected||(this._selected=Array.from(this._selection.values())),this._selected}changed=new U;constructor(n=!1,t,i=!0,r){this._multiple=n,this._emitChanges=i,this.compareWith=r,t&&t.length&&(n?t.forEach(o=>this._markSelected(o)):this._markSelected(t[0]),this._selectedToEmit.length=0)}select(...n){this._verifyValueAssignment(n),n.forEach(i=>this._markSelected(i));let t=this._hasQueuedChanges();return this._emitChangeEvent(),t}deselect(...n){this._verifyValueAssignment(n),n.forEach(i=>this._unmarkSelected(i));let t=this._hasQueuedChanges();return this._emitChangeEvent(),t}setSelection(...n){this._verifyValueAssignment(n);let t=this.selected,i=new Set(n.map(o=>this._getConcreteValue(o)));n.forEach(o=>this._markSelected(o)),t.filter(o=>!i.has(this._getConcreteValue(o,i))).forEach(o=>this._unmarkSelected(o));let r=this._hasQueuedChanges();return this._emitChangeEvent(),r}toggle(n){return this.isSelected(n)?this.deselect(n):this.select(n)}clear(n=!0){this._unmarkAll();let t=this._hasQueuedChanges();return n&&this._emitChangeEvent(),t}isSelected(n){return this._selection.has(this._getConcreteValue(n))}isEmpty(){return this._selection.size===0}hasValue(){return!this.isEmpty()}sort(n){this._multiple&&this.selected&&this._selected.sort(n)}isMultipleSelection(){return this._multiple}_emitChangeEvent(){this._selected=null,(this._selectedToEmit.length||this._deselectedToEmit.length)&&(this.changed.next({source:this,added:this._selectedToEmit,removed:this._deselectedToEmit}),this._deselectedToEmit=[],this._selectedToEmit=[])}_markSelected(n){n=this._getConcreteValue(n),this.isSelected(n)||(this._multiple||this._unmarkAll(),this.isSelected(n)||this._selection.add(n),this._emitChanges&&this._selectedToEmit.push(n))}_unmarkSelected(n){n=this._getConcreteValue(n),this.isSelected(n)&&(this._selection.delete(n),this._emitChanges&&this._deselectedToEmit.push(n))}_unmarkAll(){this.isEmpty()||this._selection.forEach(n=>this._unmarkSelected(n))}_verifyValueAssignment(n){n.length>1&&this._multiple}_hasQueuedChanges(){return!!(this._deselectedToEmit.length||this._selectedToEmit.length)}_getConcreteValue(n,t){if(this.compareWith){t=t??this._selection;for(let i of t)if(this.compareWith(n,i))return i;return n}else return n}};var sz=(()=>{class e{_listeners=[];notify(t,i){for(let r of this._listeners)r(t,i)}listen(t){return this._listeners.push(t),()=>{this._listeners=this._listeners.filter(i=>t!==i)}}ngOnDestroy(){this._listeners=[]}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var yI=class{applyChanges(n,t,i,r,o){n.forEachOperation((a,s,c)=>{let l,d;if(a.previousIndex==null){let p=i(a,s,c);l=t.createEmbeddedView(p.templateRef,p.context,p.index),d=gi.INSERTED}else c==null?(t.remove(s),d=gi.REMOVED):(l=t.get(s),t.move(l,c),d=gi.MOVED);o&&o({context:l?.context,operation:d,record:a})})}detach(){}};var Pd=(()=>{class e{_animationsDisabled=lt();state="unchecked";disabled=!1;appearance="full";constructor(){}static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["mat-pseudo-checkbox"]],hostAttrs:[1,"mat-pseudo-checkbox"],hostVars:12,hostBindings:function(i,r){i&2&&le("mat-pseudo-checkbox-indeterminate",r.state==="indeterminate")("mat-pseudo-checkbox-checked",r.state==="checked")("mat-pseudo-checkbox-disabled",r.disabled)("mat-pseudo-checkbox-minimal",r.appearance==="minimal")("mat-pseudo-checkbox-full",r.appearance==="full")("_mat-animation-noopable",r._animationsDisabled)},inputs:{state:"state",disabled:"disabled",appearance:"appearance"},decls:0,vars:0,template:function(i,r){},styles:[`.mat-pseudo-checkbox {
  border-radius: 2px;
  cursor: pointer;
  display: inline-block;
  vertical-align: middle;
  box-sizing: border-box;
  position: relative;
  flex-shrink: 0;
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 0.1), background-color 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox::after {
  position: absolute;
  opacity: 0;
  content: "";
  border-bottom: 2px solid currentColor;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-pseudo-checkbox._mat-animation-noopable::after {
  transition: none;
}

.mat-pseudo-checkbox-disabled {
  cursor: default;
}

.mat-pseudo-checkbox-indeterminate::after {
  left: 1px;
  opacity: 1;
  border-radius: 2px;
}

.mat-pseudo-checkbox-checked::after {
  left: 1px;
  border-left: 2px solid currentColor;
  transform: rotate(-45deg);
  opacity: 1;
  box-sizing: content-box;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  color: var(--mat-pseudo-checkbox-minimal-selected-checkmark-color, var(--mat-sys-primary));
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mat-pseudo-checkbox-full {
  border-color: var(--mat-pseudo-checkbox-full-unselected-icon-color, var(--mat-sys-on-surface-variant));
  border-width: 2px;
  border-style: solid;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-disabled {
  border-color: var(--mat-pseudo-checkbox-full-disabled-unselected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate {
  background-color: var(--mat-pseudo-checkbox-full-selected-icon-color, var(--mat-sys-primary));
  border-color: transparent;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  color: var(--mat-pseudo-checkbox-full-selected-checkmark-color, var(--mat-sys-on-primary));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled {
  background-color: var(--mat-pseudo-checkbox-full-disabled-selected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--mat-pseudo-checkbox-full-disabled-selected-checkmark-color, var(--mat-sys-surface));
}

.mat-pseudo-checkbox {
  width: 18px;
  height: 18px;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after {
  width: 14px;
  height: 6px;
  transform-origin: center;
  top: -4.2426406871px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  top: 8px;
  width: 16px;
}

.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after {
  width: 10px;
  height: 4px;
  transform-origin: center;
  top: -2.8284271247px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  top: 6px;
  width: 12px;
}
`],encapsulation:2,changeDetection:0})}return e})();var cz=["button"],lz=["*"];function dz(e,n){if(e&1&&(A(0,"div",2),Be(1,"mat-pseudo-checkbox",6),O()),e&2){let t=ne();R(),me("disabled",t.disabled)}}var Fd=new E("MAT_BUTTON_TOGGLE_DEFAULT_OPTIONS",{providedIn:"root",factory:()=>({hideSingleSelectionIndicator:!1,hideMultipleSelectionIndicator:!1,disabledInteractive:!1})}),xI=new E("MatButtonToggleGroup"),uz={provide:xl,useExisting:Qn(()=>pz),multi:!0},Nd=class{source;value;constructor(n,t){this.source=n,this.value=t}},pz=(()=>{class e{_changeDetector=u(Je);_dir=u(Mt,{optional:!0});_multiple=!1;_disabled=!1;_disabledInteractive=!1;_selectionModel;_rawValue;_controlValueAccessorChangeFn=()=>{};_onTouched=()=>{};_buttonToggles;appearance;get name(){return this._name}set name(t){this._name=t,this._markButtonsForCheck()}_name=u(Ct).getId("mat-button-toggle-group-");vertical=!1;get value(){let t=this._selectionModel?this._selectionModel.selected:[];return this.multiple?t.map(i=>i.value):t[0]?t[0].value:void 0}set value(t){this._setSelectionByValue(t),this.valueChange.emit(this.value)}valueChange=new pe;get selected(){let t=this._selectionModel?this._selectionModel.selected:[];return this.multiple?t:t[0]||null}get multiple(){return this._multiple}set multiple(t){this._multiple=t,this._markButtonsForCheck()}get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._markButtonsForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(t){this._disabledInteractive=t,this._markButtonsForCheck()}get dir(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}change=new pe;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(t){this._hideSingleSelectionIndicator=t,this._markButtonsForCheck()}_hideSingleSelectionIndicator;get hideMultipleSelectionIndicator(){return this._hideMultipleSelectionIndicator}set hideMultipleSelectionIndicator(t){this._hideMultipleSelectionIndicator=t,this._markButtonsForCheck()}_hideMultipleSelectionIndicator;constructor(){let t=u(Fd,{optional:!0});this.appearance=t&&t.appearance?t.appearance:"standard",this._hideSingleSelectionIndicator=t?.hideSingleSelectionIndicator??!1,this._hideMultipleSelectionIndicator=t?.hideMultipleSelectionIndicator??!1}ngOnInit(){this._selectionModel=new xs(this.multiple,void 0,!1)}ngAfterContentInit(){this._selectionModel.select(...this._buttonToggles.filter(t=>t.checked)),this.multiple||this._initializeTabIndex()}writeValue(t){this.value=t,this._changeDetector.markForCheck()}registerOnChange(t){this._controlValueAccessorChangeFn=t}registerOnTouched(t){this._onTouched=t}setDisabledState(t){this.disabled=t}_keydown(t){if(this.multiple||this.disabled||Wt(t))return;let r=t.target.id,o=this._buttonToggles.toArray().findIndex(s=>s.buttonId===r),a=null;switch(t.keyCode){case 32:case 13:a=this._buttonToggles.get(o)||null;break;case 38:a=this._getNextButton(o,-1);break;case 37:a=this._getNextButton(o,this.dir==="ltr"?-1:1);break;case 40:a=this._getNextButton(o,1);break;case 39:a=this._getNextButton(o,this.dir==="ltr"?1:-1);break;default:return}a&&(t.preventDefault(),a._onButtonClick(),a.focus())}_emitChangeEvent(t){let i=new Nd(t,this.value);this._rawValue=i.value,this._controlValueAccessorChangeFn(i.value),this.change.emit(i)}_syncButtonToggle(t,i,r=!1,o=!1){!this.multiple&&this.selected&&!t.checked&&(this.selected.checked=!1),this._selectionModel?i?this._selectionModel.select(t):this._selectionModel.deselect(t):o=!0,o?Promise.resolve().then(()=>this._updateModelValue(t,r)):this._updateModelValue(t,r)}_isSelected(t){return this._selectionModel&&this._selectionModel.isSelected(t)}_isPrechecked(t){return typeof this._rawValue>"u"?!1:this.multiple&&Array.isArray(this._rawValue)?this._rawValue.some(i=>t.value!=null&&i===t.value):t.value===this._rawValue}_initializeTabIndex(){if(this._buttonToggles.forEach(t=>{t.tabIndex=-1}),this.selected)this.selected.tabIndex=0;else for(let t=0;t<this._buttonToggles.length;t++){let i=this._buttonToggles.get(t);if(!i.disabled){i.tabIndex=0;break}}}_getNextButton(t,i){let r=this._buttonToggles;for(let o=1;o<=r.length;o++){let a=(t+i*o+r.length)%r.length,s=r.get(a);if(s&&!s.disabled)return s}return null}_setSelectionByValue(t){if(this._rawValue=t,!this._buttonToggles)return;let i=this._buttonToggles.toArray();if(this.multiple&&t?(Array.isArray(t),this._clearSelection(),t.forEach(r=>this._selectValue(r,i))):(this._clearSelection(),this._selectValue(t,i)),!this.multiple&&i.every(r=>r.tabIndex===-1)){for(let r of i)if(!r.disabled){r.tabIndex=0;break}}}_clearSelection(){this._selectionModel.clear(),this._buttonToggles.forEach(t=>{t.checked=!1,this.multiple||(t.tabIndex=-1)})}_selectValue(t,i){for(let r of i)if(r.value===t){r.checked=!0,this._selectionModel.select(r),this.multiple||(r.tabIndex=0);break}}_updateModelValue(t,i){i&&this._emitChangeEvent(t),this.valueChange.emit(this.value)}_markButtonsForCheck(){this._buttonToggles?.forEach(t=>t._markForCheck())}static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["mat-button-toggle-group"]],contentQueries:function(i,r,o){if(i&1&&zn(o,zd,5),i&2){let a;he(a=fe())&&(r._buttonToggles=a)}},hostAttrs:[1,"mat-button-toggle-group"],hostVars:6,hostBindings:function(i,r){i&1&&Ce("keydown",function(a){return r._keydown(a)}),i&2&&(Y("role",r.multiple?"group":"radiogroup")("aria-disabled",r.disabled),le("mat-button-toggle-vertical",r.vertical)("mat-button-toggle-group-appearance-standard",r.appearance==="standard"))},inputs:{appearance:"appearance",name:"name",vertical:[2,"vertical","vertical",N],value:"value",multiple:[2,"multiple","multiple",N],disabled:[2,"disabled","disabled",N],disabledInteractive:[2,"disabledInteractive","disabledInteractive",N],hideSingleSelectionIndicator:[2,"hideSingleSelectionIndicator","hideSingleSelectionIndicator",N],hideMultipleSelectionIndicator:[2,"hideMultipleSelectionIndicator","hideMultipleSelectionIndicator",N]},outputs:{valueChange:"valueChange",change:"change"},exportAs:["matButtonToggleGroup"],features:[ut([uz,{provide:xI,useExisting:e}])]})}return e})(),zd=(()=>{class e{_changeDetectorRef=u(Je);_elementRef=u(Z);_focusMonitor=u(an);_idGenerator=u(Ct);_animationDisabled=lt();_checked=!1;ariaLabel;ariaLabelledby=null;_buttonElement;buttonToggleGroup;get buttonId(){return`${this.id}-button`}id;name;value;get tabIndex(){return this._tabIndex()}set tabIndex(t){this._tabIndex.set(t)}_tabIndex;disableRipple=!1;get appearance(){return this.buttonToggleGroup?this.buttonToggleGroup.appearance:this._appearance}set appearance(t){this._appearance=t}_appearance;get checked(){return this.buttonToggleGroup?this.buttonToggleGroup._isSelected(this):this._checked}set checked(t){t!==this._checked&&(this._checked=t,this.buttonToggleGroup&&this.buttonToggleGroup._syncButtonToggle(this,this._checked),this._changeDetectorRef.markForCheck())}get disabled(){return this._disabled||this.buttonToggleGroup&&this.buttonToggleGroup.disabled}set disabled(t){this._disabled=t}_disabled=!1;get disabledInteractive(){return this._disabledInteractive||this.buttonToggleGroup!==null&&this.buttonToggleGroup.disabledInteractive}set disabledInteractive(t){this._disabledInteractive=t}_disabledInteractive;change=new pe;constructor(){u(rt).load(Tn);let t=u(xI,{optional:!0}),i=u(new to("tabindex"),{optional:!0})||"",r=u(Fd,{optional:!0});this._tabIndex=z(parseInt(i)||0),this.buttonToggleGroup=t,this._appearance=r&&r.appearance?r.appearance:"standard",this._disabledInteractive=r?.disabledInteractive??!1}ngOnInit(){let t=this.buttonToggleGroup;this.id=this.id||this._idGenerator.getId("mat-button-toggle-"),t&&(t._isPrechecked(this)?this.checked=!0:t._isSelected(this)!==this._checked&&t._syncButtonToggle(this,this._checked))}ngAfterViewInit(){this._animationDisabled||this._elementRef.nativeElement.classList.add("mat-button-toggle-animations-enabled"),this._focusMonitor.monitor(this._elementRef,!0)}ngOnDestroy(){let t=this.buttonToggleGroup;this._focusMonitor.stopMonitoring(this._elementRef),t&&t._isSelected(this)&&t._syncButtonToggle(this,!1,!1,!0)}focus(t){this._buttonElement.nativeElement.focus(t)}_onButtonClick(){if(this.disabled)return;let t=this.isSingleSelector()?!0:!this._checked;if(t!==this._checked&&(this._checked=t,this.buttonToggleGroup&&(this.buttonToggleGroup._syncButtonToggle(this,this._checked,!0),this.buttonToggleGroup._onTouched())),this.isSingleSelector()){let i=this.buttonToggleGroup._buttonToggles.find(r=>r.tabIndex===0);i&&(i.tabIndex=-1),this.tabIndex=0}this.change.emit(new Nd(this,this.value))}_markForCheck(){this._changeDetectorRef.markForCheck()}_getButtonName(){return this.isSingleSelector()?this.buttonToggleGroup.name:this.name||null}isSingleSelector(){return this.buttonToggleGroup&&!this.buttonToggleGroup.multiple}static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["mat-button-toggle"]],viewQuery:function(i,r){if(i&1&&Bt(cz,5),i&2){let o;he(o=fe())&&(r._buttonElement=o.first)}},hostAttrs:["role","presentation",1,"mat-button-toggle"],hostVars:14,hostBindings:function(i,r){i&1&&Ce("focus",function(){return r.focus()}),i&2&&(Y("aria-label",null)("aria-labelledby",null)("id",r.id)("name",null),le("mat-button-toggle-standalone",!r.buttonToggleGroup)("mat-button-toggle-checked",r.checked)("mat-button-toggle-disabled",r.disabled)("mat-button-toggle-disabled-interactive",r.disabledInteractive)("mat-button-toggle-appearance-standard",r.appearance==="standard"))},inputs:{ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],id:"id",name:"name",value:"value",tabIndex:"tabIndex",disableRipple:[2,"disableRipple","disableRipple",N],appearance:"appearance",checked:[2,"checked","checked",N],disabled:[2,"disabled","disabled",N],disabledInteractive:[2,"disabledInteractive","disabledInteractive",N]},outputs:{change:"change"},exportAs:["matButtonToggle"],ngContentSelectors:lz,decls:7,vars:13,consts:[["button",""],["type","button",1,"mat-button-toggle-button","mat-focus-indicator",3,"click","id","disabled"],[1,"mat-button-toggle-checkbox-wrapper"],[1,"mat-button-toggle-label-content"],[1,"mat-button-toggle-focus-overlay"],["matRipple","",1,"mat-button-toggle-ripple",3,"matRippleTrigger","matRippleDisabled"],["state","checked","aria-hidden","true","appearance","minimal",3,"disabled"]],template:function(i,r){if(i&1&&(be(),A(0,"button",1,0),Ce("click",function(){return r._onButtonClick()}),oe(2,dz,2,1,"div",2),A(3,"span",3),$(4),O()(),Be(5,"span",4)(6,"span",5)),i&2){let o=nr(1);me("id",r.buttonId)("disabled",r.disabled&&!r.disabledInteractive||null),Y("role",r.isSingleSelector()?"radio":"button")("tabindex",r.disabled&&!r.disabledInteractive?-1:r.tabIndex)("aria-pressed",r.isSingleSelector()?null:r.checked)("aria-checked",r.isSingleSelector()?r.checked:null)("name",r._getButtonName())("aria-label",r.ariaLabel)("aria-labelledby",r.ariaLabelledby)("aria-disabled",r.disabled&&r.disabledInteractive?"true":null),R(2),ae(r.buttonToggleGroup&&(!r.buttonToggleGroup.multiple&&!r.buttonToggleGroup.hideSingleSelectionIndicator||r.buttonToggleGroup.multiple&&!r.buttonToggleGroup.hideMultipleSelectionIndicator)?2:-1),R(4),me("matRippleTrigger",o)("matRippleDisabled",r.disableRipple||r.disabled)}},dependencies:[Rn,Pd],styles:[`.mat-button-toggle-standalone,
.mat-button-toggle-group {
  position: relative;
  display: inline-flex;
  flex-direction: row;
  white-space: nowrap;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;
  border-radius: var(--mat-button-toggle-legacy-shape);
  transform: translateZ(0);
}
.mat-button-toggle-standalone:not([class*=mat-elevation-z]),
.mat-button-toggle-group:not([class*=mat-elevation-z]) {
  box-shadow: 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12);
}
@media (forced-colors: active) {
  .mat-button-toggle-standalone,
  .mat-button-toggle-group {
    outline: solid 1px;
  }
}

.mat-button-toggle-standalone.mat-button-toggle-appearance-standard,
.mat-button-toggle-group-appearance-standard {
  border-radius: var(--mat-button-toggle-shape, var(--mat-sys-corner-extra-large));
  border: solid 1px var(--mat-button-toggle-divider-color, var(--mat-sys-outline));
}
.mat-button-toggle-standalone.mat-button-toggle-appearance-standard .mat-pseudo-checkbox,
.mat-button-toggle-group-appearance-standard .mat-pseudo-checkbox {
  --mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--mat-button-toggle-selected-state-text-color, var(--mat-sys-on-secondary-container));
}
.mat-button-toggle-standalone.mat-button-toggle-appearance-standard:not([class*=mat-elevation-z]),
.mat-button-toggle-group-appearance-standard:not([class*=mat-elevation-z]) {
  box-shadow: none;
}
@media (forced-colors: active) {
  .mat-button-toggle-standalone.mat-button-toggle-appearance-standard,
  .mat-button-toggle-group-appearance-standard {
    outline: 0;
  }
}

.mat-button-toggle-vertical {
  flex-direction: column;
}
.mat-button-toggle-vertical .mat-button-toggle-label-content {
  display: block;
}

.mat-button-toggle {
  white-space: nowrap;
  position: relative;
  color: var(--mat-button-toggle-legacy-text-color);
  font-family: var(--mat-button-toggle-legacy-label-text-font);
  font-size: var(--mat-button-toggle-legacy-label-text-size);
  line-height: var(--mat-button-toggle-legacy-label-text-line-height);
  font-weight: var(--mat-button-toggle-legacy-label-text-weight);
  letter-spacing: var(--mat-button-toggle-legacy-label-text-tracking);
  --mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--mat-button-toggle-legacy-selected-state-text-color);
}
.mat-button-toggle.cdk-keyboard-focused .mat-button-toggle-focus-overlay {
  opacity: var(--mat-button-toggle-legacy-focus-state-layer-opacity);
}
.mat-button-toggle .mat-icon svg {
  vertical-align: top;
}

.mat-button-toggle-checkbox-wrapper {
  display: inline-block;
  justify-content: flex-start;
  align-items: center;
  width: 0;
  height: 18px;
  line-height: 18px;
  overflow: hidden;
  box-sizing: border-box;
  position: absolute;
  top: 50%;
  left: 16px;
  transform: translate3d(0, -50%, 0);
}
[dir=rtl] .mat-button-toggle-checkbox-wrapper {
  left: auto;
  right: 16px;
}
.mat-button-toggle-appearance-standard .mat-button-toggle-checkbox-wrapper {
  left: 12px;
}
[dir=rtl] .mat-button-toggle-appearance-standard .mat-button-toggle-checkbox-wrapper {
  left: auto;
  right: 12px;
}
.mat-button-toggle-checked .mat-button-toggle-checkbox-wrapper {
  width: 18px;
}
.mat-button-toggle-animations-enabled .mat-button-toggle-checkbox-wrapper {
  transition: width 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-button-toggle-vertical .mat-button-toggle-checkbox-wrapper {
  transition: none;
}

.mat-button-toggle-checked {
  color: var(--mat-button-toggle-legacy-selected-state-text-color);
  background-color: var(--mat-button-toggle-legacy-selected-state-background-color);
}

.mat-button-toggle-disabled {
  pointer-events: none;
  color: var(--mat-button-toggle-legacy-disabled-state-text-color);
  background-color: var(--mat-button-toggle-legacy-disabled-state-background-color);
  --mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color: var(--mat-button-toggle-legacy-disabled-state-text-color);
}
.mat-button-toggle-disabled.mat-button-toggle-checked {
  background-color: var(--mat-button-toggle-legacy-disabled-selected-state-background-color);
}

.mat-button-toggle-disabled-interactive {
  pointer-events: auto;
}

.mat-button-toggle-appearance-standard {
  color: var(--mat-button-toggle-text-color, var(--mat-sys-on-surface));
  background-color: var(--mat-button-toggle-background-color, transparent);
  font-family: var(--mat-button-toggle-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-toggle-label-text-size, var(--mat-sys-label-large-size));
  line-height: var(--mat-button-toggle-label-text-line-height, var(--mat-sys-label-large-line-height));
  font-weight: var(--mat-button-toggle-label-text-weight, var(--mat-sys-label-large-weight));
  letter-spacing: var(--mat-button-toggle-label-text-tracking, var(--mat-sys-label-large-tracking));
}
.mat-button-toggle-group-appearance-standard .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: solid 1px var(--mat-button-toggle-divider-color, var(--mat-sys-outline));
}
[dir=rtl] .mat-button-toggle-group-appearance-standard .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: none;
  border-right: solid 1px var(--mat-button-toggle-divider-color, var(--mat-sys-outline));
}
.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: none;
  border-right: none;
  border-top: solid 1px var(--mat-button-toggle-divider-color, var(--mat-sys-outline));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-checked {
  color: var(--mat-button-toggle-selected-state-text-color, var(--mat-sys-on-secondary-container));
  background-color: var(--mat-button-toggle-selected-state-background-color, var(--mat-sys-secondary-container));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled {
  color: var(--mat-button-toggle-disabled-state-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-toggle-disabled-state-background-color, transparent);
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled .mat-pseudo-checkbox {
  --mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color: var(--mat-button-toggle-disabled-selected-state-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled.mat-button-toggle-checked {
  color: var(--mat-button-toggle-disabled-selected-state-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-toggle-disabled-selected-state-background-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-button-toggle-appearance-standard .mat-button-toggle-focus-overlay {
  background-color: var(--mat-button-toggle-state-layer-color, var(--mat-sys-on-surface));
}
.mat-button-toggle-appearance-standard:hover .mat-button-toggle-focus-overlay {
  opacity: var(--mat-button-toggle-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-button-toggle-appearance-standard.cdk-keyboard-focused .mat-button-toggle-focus-overlay {
  opacity: var(--mat-button-toggle-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
@media (hover: none) {
  .mat-button-toggle-appearance-standard:hover .mat-button-toggle-focus-overlay {
    display: none;
  }
}

.mat-button-toggle-label-content {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  padding: 0 16px;
  line-height: var(--mat-button-toggle-legacy-height);
  position: relative;
}
.mat-button-toggle-appearance-standard .mat-button-toggle-label-content {
  padding: 0 12px;
  line-height: var(--mat-button-toggle-height, 40px);
}

.mat-button-toggle-label-content > * {
  vertical-align: middle;
}

.mat-button-toggle-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  background-color: var(--mat-button-toggle-legacy-state-layer-color);
}

@media (forced-colors: active) {
  .mat-button-toggle-checked .mat-button-toggle-focus-overlay {
    border-bottom: solid 500px;
    opacity: 0.5;
    height: 0;
  }
  .mat-button-toggle-checked:hover .mat-button-toggle-focus-overlay {
    opacity: 0.6;
  }
  .mat-button-toggle-checked.mat-button-toggle-appearance-standard .mat-button-toggle-focus-overlay {
    border-bottom: solid 500px;
  }
}
.mat-button-toggle .mat-button-toggle-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}

.mat-button-toggle-button {
  border: 0;
  background: none;
  color: inherit;
  padding: 0;
  margin: 0;
  font: inherit;
  outline: none;
  width: 100%;
  cursor: pointer;
}
.mat-button-toggle-animations-enabled .mat-button-toggle-button {
  transition: padding 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-button-toggle-vertical .mat-button-toggle-button {
  transition: none;
}
.mat-button-toggle-disabled .mat-button-toggle-button {
  cursor: default;
}
.mat-button-toggle-button::-moz-focus-inner {
  border: 0;
}
.mat-button-toggle-checked .mat-button-toggle-button:has(.mat-button-toggle-checkbox-wrapper) {
  padding-left: 30px;
}
[dir=rtl] .mat-button-toggle-checked .mat-button-toggle-button:has(.mat-button-toggle-checkbox-wrapper) {
  padding-left: 0;
  padding-right: 30px;
}

.mat-button-toggle-standalone.mat-button-toggle-appearance-standard {
  --mat-focus-indicator-border-radius: var(--mat-button-toggle-shape, var(--mat-sys-corner-extra-large));
}

.mat-button-toggle-group-appearance-standard:not(.mat-button-toggle-vertical) .mat-button-toggle:last-of-type .mat-button-toggle-button::before {
  border-top-right-radius: var(--mat-button-toggle-shape, var(--mat-sys-corner-extra-large));
  border-bottom-right-radius: var(--mat-button-toggle-shape, var(--mat-sys-corner-extra-large));
}
.mat-button-toggle-group-appearance-standard:not(.mat-button-toggle-vertical) .mat-button-toggle:first-of-type .mat-button-toggle-button::before {
  border-top-left-radius: var(--mat-button-toggle-shape, var(--mat-sys-corner-extra-large));
  border-bottom-left-radius: var(--mat-button-toggle-shape, var(--mat-sys-corner-extra-large));
}

.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle:last-of-type .mat-button-toggle-button::before {
  border-bottom-right-radius: var(--mat-button-toggle-shape, var(--mat-sys-corner-extra-large));
  border-bottom-left-radius: var(--mat-button-toggle-shape, var(--mat-sys-corner-extra-large));
}
.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle:first-of-type .mat-button-toggle-button::before {
  border-top-right-radius: var(--mat-button-toggle-shape, var(--mat-sys-corner-extra-large));
  border-top-left-radius: var(--mat-button-toggle-shape, var(--mat-sys-corner-extra-large));
}
`],encapsulation:2,changeDetection:0})}return e})(),ws=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({imports:[Lt,zd,ot]})}return e})();var Kh=class{_box;_destroyed=new U;_resizeSubject=new U;_resizeObserver;_elementObservables=new Map;constructor(n){this._box=n,typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(t=>this._resizeSubject.next(t)))}observe(n){return this._elementObservables.has(n)||this._elementObservables.set(n,new cn(t=>{let i=this._resizeSubject.subscribe(t);return this._resizeObserver?.observe(n,{box:this._box}),()=>{this._resizeObserver?.unobserve(n),i.unsubscribe(),this._elementObservables.delete(n)}}).pipe(We(t=>t.some(i=>i.target===n)),au({bufferSize:1,refCount:!0}),Fe(this._destroyed))),this._elementObservables.get(n)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}},wI=(()=>{class e{_cleanupErrorListener;_observers=new Map;_ngZone=u(re);constructor(){typeof ResizeObserver<"u"}ngOnDestroy(){for(let[,t]of this._observers)t.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(t,i){let r=i?.box||"content-box";return this._observers.has(r)||this._observers.set(r,new Kh(r)),this._observers.get(r).observe(t)}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var hz=["notch"],fz=["matFormFieldNotchedOutline",""],gz=["*"],CI=["iconPrefixContainer"],SI=["textPrefixContainer"],EI=["iconSuffixContainer"],II=["textSuffixContainer"],vz=["textField"],_z=["*",[["mat-label"]],[["","matPrefix",""],["","matIconPrefix",""]],[["","matTextPrefix",""]],[["","matTextSuffix",""]],[["","matSuffix",""],["","matIconSuffix",""]],[["mat-error"],["","matError",""]],[["mat-hint",3,"align","end"]],[["mat-hint","align","end"]]],bz=["*","mat-label","[matPrefix], [matIconPrefix]","[matTextPrefix]","[matTextSuffix]","[matSuffix], [matIconSuffix]","mat-error, [matError]","mat-hint:not([align='end'])","mat-hint[align='end']"];function yz(e,n){e&1&&Be(0,"span",21)}function xz(e,n){if(e&1&&(A(0,"label",20),$(1,1),oe(2,yz,1,0,"span",21),O()),e&2){let t=ne(2);me("floating",t._shouldLabelFloat())("monitorResize",t._hasOutline())("id",t._labelId),Y("for",t._control.disableAutomaticLabeling?null:t._control.id),R(2),ae(!t.hideRequiredMarker&&t._control.required?2:-1)}}function wz(e,n){if(e&1&&oe(0,xz,3,5,"label",20),e&2){let t=ne();ae(t._hasFloatingLabel()?0:-1)}}function Cz(e,n){e&1&&Be(0,"div",7)}function Sz(e,n){}function Ez(e,n){if(e&1&&Qr(0,Sz,0,0,"ng-template",13),e&2){ne(2);let t=nr(1);me("ngTemplateOutlet",t)}}function Iz(e,n){if(e&1&&(A(0,"div",9),oe(1,Ez,1,1,null,13),O()),e&2){let t=ne();me("matFormFieldNotchedOutlineOpen",t._shouldLabelFloat()),R(),ae(t._forceDisplayInfixLabel()?-1:1)}}function Dz(e,n){e&1&&(A(0,"div",10,2),$(2,2),O())}function kz(e,n){e&1&&(A(0,"div",11,3),$(2,3),O())}function Mz(e,n){}function Az(e,n){if(e&1&&Qr(0,Mz,0,0,"ng-template",13),e&2){ne();let t=nr(1);me("ngTemplateOutlet",t)}}function Oz(e,n){e&1&&(A(0,"div",14,4),$(2,4),O())}function Rz(e,n){e&1&&(A(0,"div",15,5),$(2,5),O())}function Tz(e,n){e&1&&Be(0,"div",16)}function Pz(e,n){e&1&&(A(0,"div",18),$(1,6),O())}function Nz(e,n){if(e&1&&(A(0,"mat-hint",22),ve(1),O()),e&2){let t=ne(2);me("id",t._hintLabelId),R(),ct(t.hintLabel)}}function Fz(e,n){if(e&1&&(A(0,"div",19),oe(1,Nz,2,2,"mat-hint",22),$(2,7),Be(3,"div",23),$(4,8),O()),e&2){let t=ne();R(),ae(t.hintLabel?1:-1)}}var DI=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["mat-label"]]})}return e})(),zz=new E("MatError");var kI=(()=>{class e{align="start";id=u(Ct).getId("mat-mdc-hint-");static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["mat-hint"]],hostAttrs:[1,"mat-mdc-form-field-hint","mat-mdc-form-field-bottom-align"],hostVars:4,hostBindings:function(i,r){i&2&&(xi("id",r.id),Y("align",null),le("mat-mdc-form-field-hint-end",r.align==="end"))},inputs:{align:"align",id:"id"}})}return e})(),NI=new E("MatPrefix"),D9=(()=>{class e{set _isTextSelector(t){this._isText=!0}_isText=!1;static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["","matPrefix",""],["","matIconPrefix",""],["","matTextPrefix",""]],inputs:{_isTextSelector:[0,"matTextPrefix","_isTextSelector"]},features:[ut([{provide:NI,useExisting:e}])]})}return e})(),FI=new E("MatSuffix"),k9=(()=>{class e{set _isTextSelector(t){this._isText=!0}_isText=!1;static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["","matSuffix",""],["","matIconSuffix",""],["","matTextSuffix",""]],inputs:{_isTextSelector:[0,"matTextSuffix","_isTextSelector"]},features:[ut([{provide:FI,useExisting:e}])]})}return e})(),zI=new E("FloatingLabelParent"),MI=(()=>{class e{_elementRef=u(Z);get floating(){return this._floating}set floating(t){this._floating=t,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(t){this._monitorResize=t,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=u(wI);_ngZone=u(re);_parent=u(zI);_resizeSubscription=new at;constructor(){}ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return Lz(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:"border-box"}).subscribe(()=>this._handleResize())})}static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["label","matFormFieldFloatingLabel",""]],hostAttrs:[1,"mdc-floating-label","mat-mdc-floating-label"],hostVars:2,hostBindings:function(i,r){i&2&&le("mdc-floating-label--float-above",r.floating)},inputs:{floating:"floating",monitorResize:"monitorResize"}})}return e})();function Lz(e){let n=e;if(n.offsetParent!==null)return n.scrollWidth;let t=n.cloneNode(!0);t.style.setProperty("position","absolute"),t.style.setProperty("transform","translate(-9999px, -9999px)"),document.documentElement.appendChild(t);let i=t.scrollWidth;return t.remove(),i}var AI="mdc-line-ripple--active",Ld="mdc-line-ripple--deactivating",OI=(()=>{class e{_elementRef=u(Z);_cleanupTransitionEnd;constructor(){let t=u(re),i=u(Qe);t.runOutsideAngular(()=>{this._cleanupTransitionEnd=i.listen(this._elementRef.nativeElement,"transitionend",this._handleTransitionEnd)})}activate(){let t=this._elementRef.nativeElement.classList;t.remove(Ld),t.add(AI)}deactivate(){this._elementRef.nativeElement.classList.add(Ld)}_handleTransitionEnd=t=>{let i=this._elementRef.nativeElement.classList,r=i.contains(Ld);t.propertyName==="opacity"&&r&&i.remove(AI,Ld)};ngOnDestroy(){this._cleanupTransitionEnd()}static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["div","matFormFieldLineRipple",""]],hostAttrs:[1,"mdc-line-ripple"]})}return e})(),RI=(()=>{class e{_elementRef=u(Z);_ngZone=u(re);open=!1;_notch;ngAfterViewInit(){let t=this._elementRef.nativeElement,i=t.querySelector(".mdc-floating-label");i?(t.classList.add("mdc-notched-outline--upgraded"),typeof requestAnimationFrame=="function"&&(i.style.transitionDuration="0s",this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>i.style.transitionDuration="")}))):t.classList.add("mdc-notched-outline--no-label")}_setNotchWidth(t){let i=this._notch.nativeElement;!this.open||!t?i.style.width="":i.style.width=`calc(${t}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(t){this._notch.nativeElement.style.setProperty("--mat-form-field-notch-max-width",`calc(100% - ${t}px)`)}static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["div","matFormFieldNotchedOutline",""]],viewQuery:function(i,r){if(i&1&&Bt(hz,5),i&2){let o;he(o=fe())&&(r._notch=o.first)}},hostAttrs:[1,"mdc-notched-outline"],hostVars:2,hostBindings:function(i,r){i&2&&le("mdc-notched-outline--notched",r.open)},inputs:{open:[0,"matFormFieldNotchedOutlineOpen","open"]},attrs:fz,ngContentSelectors:gz,decls:5,vars:0,consts:[["notch",""],[1,"mat-mdc-notch-piece","mdc-notched-outline__leading"],[1,"mat-mdc-notch-piece","mdc-notched-outline__notch"],[1,"mat-mdc-notch-piece","mdc-notched-outline__trailing"]],template:function(i,r){i&1&&(be(),mn(0,"div",1),Rt(1,"div",2,0),$(3),Yt(),mn(4,"div",3))},encapsulation:2,changeDetection:0})}return e})(),$z=(()=>{class e{value=null;stateChanges;id;placeholder;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e})}return e})();var jz=new E("MatFormField"),Bz=new E("MAT_FORM_FIELD_DEFAULT_OPTIONS"),TI="fill",Vz="auto",PI="fixed",Uz="translateY(-50%)",M9=(()=>{class e{_elementRef=u(Z);_changeDetectorRef=u(Je);_platform=u(Ve);_idGenerator=u(Ct);_ngZone=u(re);_defaults=u(Bz,{optional:!0});_currentDirection;_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=ir("iconPrefixContainer");_textPrefixContainerSignal=ir("textPrefixContainer");_iconSuffixContainerSignal=ir("iconSuffixContainer");_textSuffixContainerSignal=ir("textSuffixContainer");_prefixSuffixContainers=ke(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(t=>t?.nativeElement).filter(t=>t!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=qf(DI);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(t){this._hideRequiredMarker=Ia(t)}_hideRequiredMarker=!1;color="primary";get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||Vz}set floatLabel(t){t!==this._floatLabel&&(this._floatLabel=t,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(t){let i=t||this._defaults?.appearance||TI;this._appearanceSignal.set(i)}_appearanceSignal=z(TI);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||PI}set subscriptSizing(t){this._subscriptSizing=t||this._defaults?.subscriptSizing||PI}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(t){this._hintLabel=t,this._processHints()}_hintLabel="";_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId("mat-mdc-form-field-label-");_hintLabelId=this._idGenerator.getId("mat-mdc-hint-");_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(t){this._explicitFormFieldControl=t}_destroyed=new U;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=lt();constructor(){let t=this._defaults,i=u(Mt);t&&(t.appearance&&(this.appearance=t.appearance),this._hideRequiredMarker=!!t?.hideRequiredMarker,t.color&&(this.color=t.color)),mt(()=>this._currentDirection=i.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-form-field-animations-enabled")},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=this._control.ngControl.control.validator),this._previousControl=this._control),this._control.ngControl&&this._control.ngControl.control&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=ke(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel="always")}_initializeControl(t){let i=this._control,r="mat-mdc-form-field-type-";t&&this._elementRef.nativeElement.classList.remove(r+t.controlType),i.controlType&&this._elementRef.nativeElement.classList.add(r+i.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=i.stateChanges.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=i.stateChanges.pipe(Ot([void 0,void 0]),De(()=>[i.errorState,i.userAriaDescribedBy]),ou(),We(([[o,a],[s,c]])=>o!==s||a!==c)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),i.ngControl&&i.ngControl.valueChanges&&(this._valueChanges=i.ngControl.valueChanges.pipe(Fe(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(t=>!t._isText),this._hasTextPrefix=!!this._prefixChildren.find(t=>t._isText),this._hasIconSuffix=!!this._suffixChildren.find(t=>!t._isText),this._hasTextSuffix=!!this._suffixChildren.find(t=>t._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),Xn(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let t=this._control.focused;t&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!t&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle("mat-focused",t),this._textField?.nativeElement.classList.toggle("mdc-text-field--focused",t)}_syncOutlineLabelOffset(){Yf({earlyRead:()=>{if(this._appearanceSignal()!=="outline")return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let t of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(t,{box:"border-box"})}return this._getOutlinedLabelOffset()},write:t=>this._writeOutlinedLabelStyles(t())})}_shouldAlwaysFloat(){return this.floatLabel==="always"}_hasOutline(){return this.appearance==="outline"}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=ke(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._control.shouldLabelFloat||this._shouldAlwaysFloat():!1}_shouldForward(t){let i=this._control?this._control.ngControl:null;return i&&i[t]}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._control.errorState?"error":"hint"}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let t=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy=="string"&&t.push(...this._control.userAriaDescribedBy.split(" ")),this._getSubscriptMessageType()==="hint"){let o=this._hintChildren?this._hintChildren.find(s=>s.align==="start"):null,a=this._hintChildren?this._hintChildren.find(s=>s.align==="end"):null;o?t.push(o.id):this._hintLabel&&t.push(this._hintLabelId),a&&t.push(a.id)}else this._errorChildren&&t.push(...this._errorChildren.map(o=>o.id));let i=this._control.describedByIds,r;if(i){let o=this._describedByIds||t;r=t.concat(i.filter(a=>a&&!o.includes(a)))}else r=t;this._control.setDescribedByIds(r),this._describedByIds=t}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return["",null];if(!this._isAttachedToDom())return null;let t=this._iconPrefixContainer?.nativeElement,i=this._textPrefixContainer?.nativeElement,r=this._iconSuffixContainer?.nativeElement,o=this._textSuffixContainer?.nativeElement,a=t?.getBoundingClientRect().width??0,s=i?.getBoundingClientRect().width??0,c=r?.getBoundingClientRect().width??0,l=o?.getBoundingClientRect().width??0,d=this._currentDirection==="rtl"?"-1":"1",p=`${a+s}px`,h=`calc(${d} * (${p} + var(--mat-mdc-form-field-label-offset-x, 0px)))`,g=`var(--mat-mdc-form-field-label-transform, ${Uz} translateX(${h}))`,v=a+s+c+l;return[g,v]}_writeOutlinedLabelStyles(t){if(t!==null){let[i,r]=t;this._floatingLabel&&(this._floatingLabel.element.style.transform=i),r!==null&&this._notchedOutline?._setMaxWidth(r)}}_isAttachedToDom(){let t=this._elementRef.nativeElement;if(t.getRootNode){let i=t.getRootNode();return i&&i!==t}return document.documentElement.contains(t)}static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["mat-form-field"]],contentQueries:function(i,r,o){if(i&1&&(Jr(o,r._labelChild,DI,5),zn(o,$z,5)(o,NI,5)(o,FI,5)(o,zz,5)(o,kI,5)),i&2){wi();let a;he(a=fe())&&(r._formFieldControl=a.first),he(a=fe())&&(r._prefixChildren=a),he(a=fe())&&(r._suffixChildren=a),he(a=fe())&&(r._errorChildren=a),he(a=fe())&&(r._hintChildren=a)}},viewQuery:function(i,r){if(i&1&&(Ws(r._iconPrefixContainerSignal,CI,5)(r._textPrefixContainerSignal,SI,5)(r._iconSuffixContainerSignal,EI,5)(r._textSuffixContainerSignal,II,5),Bt(vz,5)(CI,5)(SI,5)(EI,5)(II,5)(MI,5)(RI,5)(OI,5)),i&2){wi(4);let o;he(o=fe())&&(r._textField=o.first),he(o=fe())&&(r._iconPrefixContainer=o.first),he(o=fe())&&(r._textPrefixContainer=o.first),he(o=fe())&&(r._iconSuffixContainer=o.first),he(o=fe())&&(r._textSuffixContainer=o.first),he(o=fe())&&(r._floatingLabel=o.first),he(o=fe())&&(r._notchedOutline=o.first),he(o=fe())&&(r._lineRipple=o.first)}},hostAttrs:[1,"mat-mdc-form-field"],hostVars:38,hostBindings:function(i,r){i&2&&le("mat-mdc-form-field-label-always-float",r._shouldAlwaysFloat())("mat-mdc-form-field-has-icon-prefix",r._hasIconPrefix)("mat-mdc-form-field-has-icon-suffix",r._hasIconSuffix)("mat-form-field-invalid",r._control.errorState)("mat-form-field-disabled",r._control.disabled)("mat-form-field-autofilled",r._control.autofilled)("mat-form-field-appearance-fill",r.appearance=="fill")("mat-form-field-appearance-outline",r.appearance=="outline")("mat-form-field-hide-placeholder",r._hasFloatingLabel()&&!r._shouldLabelFloat())("mat-primary",r.color!=="accent"&&r.color!=="warn")("mat-accent",r.color==="accent")("mat-warn",r.color==="warn")("ng-untouched",r._shouldForward("untouched"))("ng-touched",r._shouldForward("touched"))("ng-pristine",r._shouldForward("pristine"))("ng-dirty",r._shouldForward("dirty"))("ng-valid",r._shouldForward("valid"))("ng-invalid",r._shouldForward("invalid"))("ng-pending",r._shouldForward("pending"))},inputs:{hideRequiredMarker:"hideRequiredMarker",color:"color",floatLabel:"floatLabel",appearance:"appearance",subscriptSizing:"subscriptSizing",hintLabel:"hintLabel"},exportAs:["matFormField"],features:[ut([{provide:jz,useExisting:e},{provide:zI,useExisting:e}])],ngContentSelectors:bz,decls:18,vars:21,consts:[["labelTemplate",""],["textField",""],["iconPrefixContainer",""],["textPrefixContainer",""],["textSuffixContainer",""],["iconSuffixContainer",""],[1,"mat-mdc-text-field-wrapper","mdc-text-field",3,"click"],[1,"mat-mdc-form-field-focus-overlay"],[1,"mat-mdc-form-field-flex"],["matFormFieldNotchedOutline","",3,"matFormFieldNotchedOutlineOpen"],[1,"mat-mdc-form-field-icon-prefix"],[1,"mat-mdc-form-field-text-prefix"],[1,"mat-mdc-form-field-infix"],[3,"ngTemplateOutlet"],[1,"mat-mdc-form-field-text-suffix"],[1,"mat-mdc-form-field-icon-suffix"],["matFormFieldLineRipple",""],["aria-atomic","true","aria-live","polite",1,"mat-mdc-form-field-subscript-wrapper","mat-mdc-form-field-bottom-align"],[1,"mat-mdc-form-field-error-wrapper"],[1,"mat-mdc-form-field-hint-wrapper"],["matFormFieldFloatingLabel","",3,"floating","monitorResize","id"],["aria-hidden","true",1,"mat-mdc-form-field-required-marker","mdc-floating-label--required"],[3,"id"],[1,"mat-mdc-form-field-hint-spacer"]],template:function(i,r){if(i&1&&(be(_z),Qr(0,wz,1,1,"ng-template",null,0,qs),A(2,"div",6,1),Ce("click",function(a){return r._control.onContainerClick(a)}),oe(4,Cz,1,0,"div",7),A(5,"div",8),oe(6,Iz,2,2,"div",9),oe(7,Dz,3,0,"div",10),oe(8,kz,3,0,"div",11),A(9,"div",12),oe(10,Az,1,1,null,13),$(11),O(),oe(12,Oz,3,0,"div",14),oe(13,Rz,3,0,"div",15),O(),oe(14,Tz,1,0,"div",16),O(),A(15,"div",17),oe(16,Pz,2,0,"div",18)(17,Fz,5,1,"div",19),O()),i&2){let o;R(2),le("mdc-text-field--filled",!r._hasOutline())("mdc-text-field--outlined",r._hasOutline())("mdc-text-field--no-label",!r._hasFloatingLabel())("mdc-text-field--disabled",r._control.disabled)("mdc-text-field--invalid",r._control.errorState),R(2),ae(!r._hasOutline()&&!r._control.disabled?4:-1),R(2),ae(r._hasOutline()?6:-1),R(),ae(r._hasIconPrefix?7:-1),R(),ae(r._hasTextPrefix?8:-1),R(2),ae(!r._hasOutline()||r._forceDisplayInfixLabel()?10:-1),R(2),ae(r._hasTextSuffix?12:-1),R(),ae(r._hasIconSuffix?13:-1),R(),ae(r._hasOutline()?-1:14),R(),le("mat-mdc-form-field-subscript-dynamic-size",r.subscriptSizing==="dynamic");let a=r._getSubscriptMessageType();R(),ae((o=a)==="error"?16:o==="hint"?17:-1)}},dependencies:[MI,RI,eg,OI,kI],styles:[`.mdc-text-field {
  display: inline-flex;
  align-items: baseline;
  padding: 0 16px;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
  will-change: opacity, transform, color;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}

.mdc-text-field__input {
  width: 100%;
  min-width: 0;
  border: none;
  border-radius: 0;
  background: none;
  padding: 0;
  -moz-appearance: none;
  -webkit-appearance: none;
  height: 28px;
}
.mdc-text-field__input::-webkit-calendar-picker-indicator, .mdc-text-field__input::-webkit-search-cancel-button {
  display: none;
}
.mdc-text-field__input::-ms-clear {
  display: none;
}
.mdc-text-field__input:focus {
  outline: none;
}
.mdc-text-field__input:invalid {
  box-shadow: none;
}
.mdc-text-field__input::placeholder {
  opacity: 0;
}
.mdc-text-field__input::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field__input::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field__input:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mdc-text-field--focused .mdc-text-field__input::placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  opacity: 1;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::placeholder {
  opacity: 0;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--outlined .mdc-text-field__input, .mdc-text-field--filled.mdc-text-field--no-label .mdc-text-field__input {
  height: 100%;
}
.mdc-text-field--outlined .mdc-text-field__input {
  display: flex;
  border: none !important;
  background-color: transparent;
}
.mdc-text-field--disabled .mdc-text-field__input {
  pointer-events: auto;
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--mat-form-field-filled-input-text-color, var(--mat-sys-on-surface));
  caret-color: var(--mat-form-field-filled-caret-color, var(--mat-sys-primary));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--mat-form-field-outlined-input-text-color, var(--mat-sys-on-surface));
  caret-color: var(--mat-form-field-outlined-caret-color, var(--mat-sys-primary));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--mat-form-field-filled-error-caret-color, var(--mat-sys-error));
}
.mdc-text-field--outlined.mdc-text-field--invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--mat-form-field-outlined-error-caret-color, var(--mat-sys-error));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--mat-form-field-filled-disabled-input-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--mat-form-field-outlined-disabled-input-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-text-field__input {
    background-color: Window;
  }
}

.mdc-text-field--filled {
  height: 56px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  border-top-left-radius: var(--mat-form-field-filled-container-shape, var(--mat-sys-corner-extra-small));
  border-top-right-radius: var(--mat-form-field-filled-container-shape, var(--mat-sys-corner-extra-small));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) {
  background-color: var(--mat-form-field-filled-container-color, var(--mat-sys-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled {
  background-color: var(--mat-form-field-filled-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 4%, transparent));
}

.mdc-text-field--outlined {
  height: 56px;
  overflow: visible;
  padding-right: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)));
  padding-left: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)) + 4px);
}
[dir=rtl] .mdc-text-field--outlined {
  padding-right: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)) + 4px);
  padding-left: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)));
}

.mdc-floating-label {
  position: absolute;
  left: 0;
  transform-origin: left top;
  line-height: 1.15rem;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: text;
  overflow: hidden;
  will-change: transform;
}
[dir=rtl] .mdc-floating-label {
  right: 0;
  left: auto;
  transform-origin: right top;
  text-align: right;
}
.mdc-text-field .mdc-floating-label {
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}
.mdc-notched-outline .mdc-floating-label {
  display: inline-block;
  position: relative;
  max-width: 100%;
}
.mdc-text-field--outlined .mdc-floating-label {
  left: 4px;
  right: auto;
}
[dir=rtl] .mdc-text-field--outlined .mdc-floating-label {
  left: auto;
  right: 4px;
}
.mdc-text-field--filled .mdc-floating-label {
  left: 16px;
  right: auto;
}
[dir=rtl] .mdc-text-field--filled .mdc-floating-label {
  left: auto;
  right: 16px;
}
.mdc-text-field--disabled .mdc-floating-label {
  cursor: default;
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-floating-label {
    z-index: 1;
  }
}
.mdc-text-field--filled.mdc-text-field--no-label .mdc-floating-label {
  display: none;
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--mat-form-field-filled-label-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-filled-focus-label-text-color, var(--mat-sys-primary));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--mat-form-field-filled-hover-label-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-floating-label {
  color: var(--mat-form-field-filled-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--mat-form-field-filled-error-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-filled-error-focus-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--mat-form-field-filled-error-hover-label-text-color, var(--mat-sys-on-error-container));
}
.mdc-text-field--filled .mdc-floating-label {
  font-family: var(--mat-form-field-filled-label-text-font, var(--mat-sys-body-large-font));
  font-size: var(--mat-form-field-filled-label-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-form-field-filled-label-text-weight, var(--mat-sys-body-large-weight));
  letter-spacing: var(--mat-form-field-filled-label-text-tracking, var(--mat-sys-body-large-tracking));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--mat-form-field-outlined-label-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-outlined-focus-label-text-color, var(--mat-sys-primary));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--mat-form-field-outlined-hover-label-text-color, var(--mat-sys-on-surface));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-floating-label {
  color: var(--mat-form-field-outlined-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--mat-form-field-outlined-error-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-outlined-error-focus-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--mat-form-field-outlined-error-hover-label-text-color, var(--mat-sys-on-error-container));
}
.mdc-text-field--outlined .mdc-floating-label {
  font-family: var(--mat-form-field-outlined-label-text-font, var(--mat-sys-body-large-font));
  font-size: var(--mat-form-field-outlined-label-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-form-field-outlined-label-text-weight, var(--mat-sys-body-large-weight));
  letter-spacing: var(--mat-form-field-outlined-label-text-tracking, var(--mat-sys-body-large-tracking));
}

.mdc-floating-label--float-above {
  cursor: auto;
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--filled .mdc-floating-label--float-above {
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--outlined .mdc-floating-label--float-above {
  transform: translateY(-37.25px) scale(1);
  font-size: 0.75rem;
}
.mdc-notched-outline .mdc-floating-label--float-above {
  text-overflow: clip;
}
.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: 133.3333333333%;
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  transform: translateY(-34.75px) scale(0.75);
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: 1rem;
}

.mdc-floating-label--required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 1px;
  margin-right: 0;
  content: "*";
}
[dir=rtl] .mdc-floating-label--required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 0;
  margin-right: 1px;
}

.mdc-notched-outline {
  display: flex;
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  height: 100%;
  text-align: left;
  pointer-events: none;
}
[dir=rtl] .mdc-notched-outline {
  text-align: right;
}
.mdc-text-field--outlined .mdc-notched-outline {
  z-index: 1;
}

.mat-mdc-notch-piece {
  box-sizing: border-box;
  height: 100%;
  pointer-events: none;
  border: none;
  border-top: 1px solid;
  border-bottom: 1px solid;
}
.mdc-text-field--focused .mat-mdc-notch-piece {
  border-width: 2px;
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-outline-color, var(--mat-sys-outline));
  border-width: var(--mat-form-field-outlined-outline-width, 1px);
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-hover-outline-color, var(--mat-sys-on-surface));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-focus-outline-color, var(--mat-sys-primary));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-disabled-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-error-outline-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--focused):hover .mdc-notched-outline .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-error-hover-outline-color, var(--mat-sys-on-error-container));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-error-focus-outline-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-notched-outline .mat-mdc-notch-piece {
  border-width: var(--mat-form-field-outlined-focus-outline-width, 2px);
}

.mdc-notched-outline__leading {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__leading {
  width: max(12px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)));
}
[dir=rtl] .mdc-notched-outline__leading {
  border-left: none;
  border-right: 1px solid;
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
  border-top-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}

.mdc-notched-outline__trailing {
  flex-grow: 1;
  border-left: none;
  border-right: 1px solid;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}
[dir=rtl] .mdc-notched-outline__trailing {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}

.mdc-notched-outline__notch {
  flex: 0 0 auto;
  width: auto;
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__notch {
  max-width: min(var(--mat-form-field-notch-max-width, 100%), calc(100% - max(12px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  max-width: min(100%, calc(100% - max(12px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 1px;
}
.mdc-text-field--focused.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 2px;
}
.mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 0;
  padding-right: 8px;
  border-top: none;
}
[dir=rtl] .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 8px;
  padding-right: 0;
}
.mdc-notched-outline--no-label .mdc-notched-outline__notch {
  display: none;
}

.mdc-line-ripple::before, .mdc-line-ripple::after {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  border-bottom-style: solid;
  content: "";
}
.mdc-line-ripple::before {
  z-index: 1;
  border-bottom-width: var(--mat-form-field-filled-active-indicator-height, 1px);
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-active-indicator-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-hover-active-indicator-color, var(--mat-sys-on-surface));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-disabled-active-indicator-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-error-active-indicator-color, var(--mat-sys-error));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-error-hover-active-indicator-color, var(--mat-sys-on-error-container));
}
.mdc-line-ripple::after {
  transform: scaleX(0);
  opacity: 0;
  z-index: 2;
}
.mdc-text-field--filled .mdc-line-ripple::after {
  border-bottom-width: var(--mat-form-field-filled-focus-active-indicator-height, 2px);
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--mat-form-field-filled-focus-active-indicator-color, var(--mat-sys-primary));
}
.mdc-text-field--filled.mdc-text-field--invalid:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--mat-form-field-filled-error-focus-active-indicator-color, var(--mat-sys-error));
}

.mdc-line-ripple--active::after {
  transform: scaleX(1);
  opacity: 1;
}

.mdc-line-ripple--deactivating::after {
  opacity: 0;
}

.mdc-text-field--disabled {
  pointer-events: none;
}

.mat-mdc-form-field-textarea-control {
  vertical-align: middle;
  resize: vertical;
  box-sizing: border-box;
  height: auto;
  margin: 0;
  padding: 0;
  border: none;
  overflow: auto;
}

.mat-mdc-form-field-input-control.mat-mdc-form-field-input-control {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font: inherit;
  letter-spacing: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  border: none;
}

.mat-mdc-form-field .mat-mdc-floating-label.mdc-floating-label {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  line-height: normal;
  pointer-events: all;
  will-change: auto;
}

.mat-mdc-form-field:not(.mat-form-field-disabled) .mat-mdc-floating-label.mdc-floating-label {
  cursor: inherit;
}

.mdc-text-field--no-label:not(.mdc-text-field--textarea) .mat-mdc-form-field-input-control.mdc-text-field__input,
.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control {
  height: auto;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control.mdc-text-field__input[type=color] {
  height: 23px;
}

.mat-mdc-text-field-wrapper {
  height: auto;
  flex: auto;
  will-change: auto;
}

.mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-left: 0;
  --mat-mdc-form-field-label-offset-x: -16px;
}

.mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

[dir=rtl] .mat-mdc-text-field-wrapper {
  padding-left: 16px;
  padding-right: 16px;
}
[dir=rtl] .mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-left: 0;
}
[dir=rtl] .mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

.mat-form-field-disabled .mdc-text-field__input::placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-moz-placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input:-ms-input-placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-label-always-float .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
  opacity: 1;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-infix .mat-mdc-floating-label {
  left: auto;
  right: auto;
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-text-field__input {
  display: inline-block;
}

.mat-mdc-form-field .mat-mdc-text-field-wrapper.mdc-text-field .mdc-notched-outline__notch {
  padding-top: 0;
}

.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: 1px solid transparent;
}

[dir=rtl] .mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: none;
  border-right: 1px solid transparent;
}

.mat-mdc-form-field-infix {
  min-height: var(--mat-form-field-container-height, 56px);
  padding-top: var(--mat-form-field-filled-with-label-container-padding-top, 24px);
  padding-bottom: var(--mat-form-field-filled-with-label-container-padding-bottom, 8px);
}
.mdc-text-field--outlined .mat-mdc-form-field-infix, .mdc-text-field--no-label .mat-mdc-form-field-infix {
  padding-top: var(--mat-form-field-container-vertical-padding, 16px);
  padding-bottom: var(--mat-form-field-container-vertical-padding, 16px);
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-floating-label {
  top: calc(var(--mat-form-field-container-height, 56px) / 2);
}

.mdc-text-field--filled .mat-mdc-floating-label {
  display: var(--mat-form-field-filled-label-display, block);
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  --mat-mdc-form-field-label-transform: translateY(calc(calc(6.75px + var(--mat-form-field-container-height, 56px) / 2) * -1))
    scale(var(--mat-mdc-form-field-floating-label-scale, 0.75));
  transform: var(--mat-mdc-form-field-label-transform);
}

@keyframes _mat-form-field-subscript-animation {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.mat-mdc-form-field-subscript-wrapper {
  box-sizing: border-box;
  width: 100%;
  position: relative;
}

.mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-error-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 0 16px;
  opacity: 1;
  transform: translateY(0);
  animation: _mat-form-field-subscript-animation 0ms cubic-bezier(0.55, 0, 0.55, 0.2);
}

.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-error-wrapper {
  position: static;
}

.mat-mdc-form-field-bottom-align::before {
  content: "";
  display: inline-block;
  height: 16px;
}

.mat-mdc-form-field-bottom-align.mat-mdc-form-field-subscript-dynamic-size::before {
  content: unset;
}

.mat-mdc-form-field-hint-end {
  order: 1;
}

.mat-mdc-form-field-hint-wrapper {
  display: flex;
}

.mat-mdc-form-field-hint-spacer {
  flex: 1 0 1em;
}

.mat-mdc-form-field-error {
  display: block;
  color: var(--mat-form-field-error-text-color, var(--mat-sys-error));
}

.mat-mdc-form-field-subscript-wrapper,
.mat-mdc-form-field-bottom-align::before {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--mat-form-field-subscript-text-font, var(--mat-sys-body-small-font));
  line-height: var(--mat-form-field-subscript-text-line-height, var(--mat-sys-body-small-line-height));
  font-size: var(--mat-form-field-subscript-text-size, var(--mat-sys-body-small-size));
  letter-spacing: var(--mat-form-field-subscript-text-tracking, var(--mat-sys-body-small-tracking));
  font-weight: var(--mat-form-field-subscript-text-weight, var(--mat-sys-body-small-weight));
}

.mat-mdc-form-field-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  opacity: 0;
  pointer-events: none;
  background-color: var(--mat-form-field-state-layer-color, var(--mat-sys-on-surface));
}
.mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-focus-overlay {
  opacity: var(--mat-form-field-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-form-field.mat-focused .mat-mdc-form-field-focus-overlay {
  opacity: var(--mat-form-field-focus-state-layer-opacity, 0);
}

select.mat-mdc-form-field-input-control {
  -moz-appearance: none;
  -webkit-appearance: none;
  background-color: transparent;
  display: inline-flex;
  box-sizing: border-box;
}
select.mat-mdc-form-field-input-control:not(:disabled) {
  cursor: pointer;
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option {
  color: var(--mat-form-field-select-option-text-color, var(--mat-sys-neutral10));
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option:disabled {
  color: var(--mat-form-field-select-disabled-option-text-color, color-mix(in srgb, var(--mat-sys-neutral10) 38%, transparent));
}

.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  content: "";
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid;
  position: absolute;
  right: 0;
  top: 50%;
  margin-top: -2.5px;
  pointer-events: none;
  color: var(--mat-form-field-enabled-select-arrow-color, var(--mat-sys-on-surface-variant));
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  right: auto;
  left: 0;
}
.mat-mdc-form-field-type-mat-native-select.mat-focused .mat-mdc-form-field-infix::after {
  color: var(--mat-form-field-focus-select-arrow-color, var(--mat-sys-primary));
}
.mat-mdc-form-field-type-mat-native-select.mat-form-field-disabled .mat-mdc-form-field-infix::after {
  color: var(--mat-form-field-disabled-select-arrow-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 15px;
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 0;
  padding-left: 15px;
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill .mat-mdc-text-field-wrapper {
    outline: solid 1px;
  }
}
@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-form-field-disabled .mat-mdc-text-field-wrapper {
    outline-color: GrayText;
  }
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-focused .mat-mdc-text-field-wrapper {
    outline: dashed 3px;
  }
}

@media (forced-colors: active) {
  .mat-mdc-form-field.mat-focused .mdc-notched-outline {
    border: dashed 3px;
  }
}

.mat-mdc-form-field-input-control[type=date], .mat-mdc-form-field-input-control[type=datetime], .mat-mdc-form-field-input-control[type=datetime-local], .mat-mdc-form-field-input-control[type=month], .mat-mdc-form-field-input-control[type=week], .mat-mdc-form-field-input-control[type=time] {
  line-height: 1;
}
.mat-mdc-form-field-input-control::-webkit-datetime-edit {
  line-height: 1;
  padding: 0;
  margin-bottom: -2px;
}

.mat-mdc-form-field {
  --mat-mdc-form-field-floating-label-scale: 0.75;
  display: inline-flex;
  flex-direction: column;
  min-width: 0;
  text-align: left;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--mat-form-field-container-text-font, var(--mat-sys-body-large-font));
  line-height: var(--mat-form-field-container-text-line-height, var(--mat-sys-body-large-line-height));
  font-size: var(--mat-form-field-container-text-size, var(--mat-sys-body-large-size));
  letter-spacing: var(--mat-form-field-container-text-tracking, var(--mat-sys-body-large-tracking));
  font-weight: var(--mat-form-field-container-text-weight, var(--mat-sys-body-large-weight));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-floating-label--float-above {
  font-size: calc(var(--mat-form-field-outlined-label-text-populated-size) * var(--mat-mdc-form-field-floating-label-scale));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: var(--mat-form-field-outlined-label-text-populated-size);
}
[dir=rtl] .mat-mdc-form-field {
  text-align: right;
}

.mat-mdc-form-field-flex {
  display: inline-flex;
  align-items: baseline;
  box-sizing: border-box;
  width: 100%;
}

.mat-mdc-text-field-wrapper {
  width: 100%;
  z-index: 0;
}

.mat-mdc-form-field-icon-prefix,
.mat-mdc-form-field-icon-suffix {
  align-self: center;
  line-height: 0;
  pointer-events: auto;
  position: relative;
  z-index: 1;
}
.mat-mdc-form-field-icon-prefix > .mat-icon,
.mat-mdc-form-field-icon-suffix > .mat-icon {
  padding: 0 12px;
  box-sizing: content-box;
}

.mat-mdc-form-field-icon-prefix {
  color: var(--mat-form-field-leading-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-prefix {
  color: var(--mat-form-field-disabled-leading-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-trailing-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-disabled-trailing-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-invalid .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-error-trailing-icon-color, var(--mat-sys-error));
}
.mat-form-field-invalid:not(.mat-focused):not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-error-hover-trailing-icon-color, var(--mat-sys-on-error-container));
}
.mat-form-field-invalid.mat-focused .mat-mdc-text-field-wrapper .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-error-focus-trailing-icon-color, var(--mat-sys-error));
}

.mat-mdc-form-field-icon-prefix,
[dir=rtl] .mat-mdc-form-field-icon-suffix {
  padding: 0 4px 0 0;
}

.mat-mdc-form-field-icon-suffix,
[dir=rtl] .mat-mdc-form-field-icon-prefix {
  padding: 0 0 0 4px;
}

.mat-mdc-form-field-subscript-wrapper .mat-icon,
.mat-mdc-form-field label .mat-icon {
  width: 1em;
  height: 1em;
  font-size: inherit;
}

.mat-mdc-form-field-infix {
  flex: auto;
  min-width: 0;
  width: 180px;
  position: relative;
  box-sizing: border-box;
}
.mat-mdc-form-field-infix:has(textarea[cols]) {
  width: auto;
}

.mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: -1px;
  -webkit-clip-path: inset(-9em -999em -9em 1px);
  clip-path: inset(-9em -999em -9em 1px);
}
[dir=rtl] .mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: 0;
  margin-right: -1px;
  -webkit-clip-path: inset(-9em 1px -9em -999em);
  clip-path: inset(-9em 1px -9em -999em);
}

.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-floating-label {
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1), color 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input {
  transition: opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-moz-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-webkit-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input:-ms-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field--filled:not(.mdc-ripple-upgraded):focus .mdc-text-field__ripple::before {
  transition-duration: 75ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-line-ripple::after {
  transition: transform 180ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-error-wrapper {
  animation-duration: 300ms;
}

.mdc-notched-outline .mdc-floating-label {
  max-width: calc(100% + 1px);
}

.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: calc(133.3333333333% + 1px);
}
`],encapsulation:2,changeDetection:0})}return e})();var Hz=["text"],Zz=[[["mat-icon"]],"*"],Gz=["mat-icon","*"];function Wz(e,n){if(e&1&&Be(0,"mat-pseudo-checkbox",1),e&2){let t=ne();me("disabled",t.disabled)("state",t.selected?"checked":"unchecked")}}function qz(e,n){if(e&1&&Be(0,"mat-pseudo-checkbox",3),e&2){let t=ne();me("disabled",t.disabled)}}function Kz(e,n){if(e&1&&(A(0,"span",4),ve(1),O()),e&2){let t=ne();R(),Xt("(",t.group.label,")")}}var Yz=new E("MAT_OPTION_PARENT_COMPONENT"),Xz=new E("MatOptgroup");var Yh=class{source;isUserInput;constructor(n,t=!1){this.source=n,this.isUserInput=t}},LI=(()=>{class e{_element=u(Z);_changeDetectorRef=u(Je);_parent=u(Yz,{optional:!0});group=u(Xz,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue="";get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=u(Ct).getId("mat-option-");get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(t){this._disabled.set(t)}_disabled=z(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new pe;_text;_stateChanges=new U;constructor(){let t=u(rt);t.load(Tn),t.load(qi),this._signalDisableRipple=!!this._parent&&Fn(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||"").trim()}select(t=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),t&&this._emitSelectionChangeEvent())}deselect(t=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),t&&this._emitSelectionChangeEvent())}focus(t,i){let r=this._getHostElement();typeof r.focus=="function"&&r.focus(i)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(t){(t.keyCode===13||t.keyCode===32)&&!Wt(t)&&(this._selectViaInteraction(),t.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?"-1":"0"}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let t=this.viewValue;t!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=t)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(t=!1){this.onSelectionChange.emit(new Yh(this,t))}static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["mat-option"]],viewQuery:function(i,r){if(i&1&&Bt(Hz,7),i&2){let o;he(o=fe())&&(r._text=o.first)}},hostAttrs:["role","option",1,"mat-mdc-option","mdc-list-item"],hostVars:11,hostBindings:function(i,r){i&1&&Ce("click",function(){return r._selectViaInteraction()})("keydown",function(a){return r._handleKeydown(a)}),i&2&&(xi("id",r.id),Y("aria-selected",r.selected)("aria-disabled",r.disabled.toString()),le("mdc-list-item--selected",r.selected)("mat-mdc-option-multiple",r.multiple)("mat-mdc-option-active",r.active)("mdc-list-item--disabled",r.disabled))},inputs:{value:"value",id:"id",disabled:[2,"disabled","disabled",N]},outputs:{onSelectionChange:"onSelectionChange"},exportAs:["matOption"],ngContentSelectors:Gz,decls:8,vars:5,consts:[["text",""],["aria-hidden","true",1,"mat-mdc-option-pseudo-checkbox",3,"disabled","state"],[1,"mdc-list-item__primary-text"],["state","checked","aria-hidden","true","appearance","minimal",1,"mat-mdc-option-pseudo-checkbox",3,"disabled"],[1,"cdk-visually-hidden"],["aria-hidden","true","mat-ripple","",1,"mat-mdc-option-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled"]],template:function(i,r){i&1&&(be(Zz),oe(0,Wz,1,2,"mat-pseudo-checkbox",1),$(1),A(2,"span",2,0),$(4,1),O(),oe(5,qz,1,1,"mat-pseudo-checkbox",3),oe(6,Kz,2,1,"span",4),Be(7,"div",5)),i&2&&(ae(r.multiple?0:-1),R(5),ae(!r.multiple&&r.selected&&!r.hideSingleSelectionIndicator?5:-1),R(),ae(r.group&&r.group._inert?6:-1),R(),me("matRippleTrigger",r._getHostElement())("matRippleDisabled",r.disabled||r.disableRipple))},dependencies:[Pd,Rn],styles:[`.mat-mdc-option {
  -webkit-user-select: none;
  user-select: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  min-height: 48px;
  padding: 0 16px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  color: var(--mat-option-label-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-option-label-text-font, var(--mat-sys-label-large-font));
  line-height: var(--mat-option-label-text-line-height, var(--mat-sys-label-large-line-height));
  font-size: var(--mat-option-label-text-size, var(--mat-sys-body-large-size));
  letter-spacing: var(--mat-option-label-text-tracking, var(--mat-sys-label-large-tracking));
  font-weight: var(--mat-option-label-text-weight, var(--mat-sys-body-large-weight));
}
.mat-mdc-option:hover:not(.mdc-list-item--disabled) {
  background-color: var(--mat-option-hover-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-option:focus.mdc-list-item, .mat-mdc-option.mat-mdc-option-active.mdc-list-item {
  background-color: var(--mat-option-focus-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent));
  outline: 0;
}
.mat-mdc-option.mdc-list-item--selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) {
  background-color: var(--mat-option-selected-state-layer-color, var(--mat-sys-secondary-container));
}
.mat-mdc-option.mdc-list-item--selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) .mdc-list-item__primary-text {
  color: var(--mat-option-selected-state-label-text-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-option .mat-pseudo-checkbox {
  --mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--mat-option-selected-state-label-text-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-option.mdc-list-item {
  align-items: center;
  background: transparent;
}
.mat-mdc-option.mdc-list-item--disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-option.mdc-list-item--disabled .mat-mdc-option-pseudo-checkbox, .mat-mdc-option.mdc-list-item--disabled .mdc-list-item__primary-text, .mat-mdc-option.mdc-list-item--disabled > mat-icon {
  opacity: 0.38;
}
.mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 32px;
}
[dir=rtl] .mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 16px;
  padding-right: 32px;
}
.mat-mdc-option .mat-icon,
.mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-icon,
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 0;
  margin-left: 16px;
}
.mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-left: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-right: 16px;
  margin-left: 0;
}
.mat-mdc-option .mat-mdc-option-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-option .mdc-list-item__primary-text {
  white-space: normal;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  font-family: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  margin-right: auto;
}
[dir=rtl] .mat-mdc-option .mdc-list-item__primary-text {
  margin-right: 0;
  margin-left: auto;
}
@media (forced-colors: active) {
  .mat-mdc-option.mdc-list-item--selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  [dir=rtl] .mat-mdc-option.mdc-list-item--selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-option-multiple {
  --mat-list-list-item-selected-container-color: var(--mat-list-list-item-container-color, transparent);
}

.mat-mdc-option-active .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2,changeDetection:0})}return e})();function Z9(e,n,t){if(t.length){let i=n.toArray(),r=t.toArray(),o=0;for(let a=0;a<e+1;a++)i[a].group&&i[a].group===r[o]&&o++;return o}return 0}function G9(e,n,t,i){return e<t?e:e+n>t+i?Math.max(0,e-i+n):t}var $I=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["button","mat-button","","hraCtaButton",""],["a","mat-button","","hraCtaButton",""]],hostAttrs:[1,"hra-cta-button"]})}return e})();var Xh=(()=>{class e{variantClass=ke(()=>{let{variant:t}=this;return`hra-button-variant-${Fn(t)?t():t}`});static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,hostVars:2,hostBindings:function(i,r){i&2&&qe(r.variantClass())}})}return e})(),jI=(()=>{class e extends Xh{variant=k.required({alias:"hraButtonVariant"});static \u0275fac=(()=>{let t;return function(r){return(t||(t=st(e)))(r||e)}})();static \u0275dir=C({type:e,selectors:[["button","mat-button","","hraButtonVariant",""],["a","mat-button","","hraButtonVariant",""]],inputs:{variant:[1,"hraButtonVariant","variant"]},features:[ze]})}return e})(),X9=(()=>{class e extends Xh{variant="primary";static \u0275fac=(()=>{let t;return function(r){return(t||(t=st(e)))(r||e)}})();static \u0275dir=C({type:e,selectors:[["button","mat-button","","hraPrimaryButton",""],["a","mat-button","","hraPrimaryButton",""]],features:[ze]})}return e})(),Q9=(()=>{class e extends Xh{variant="secondary";static \u0275fac=(()=>{let t;return function(r){return(t||(t=st(e)))(r||e)}})();static \u0275dir=C({type:e,selectors:[["button","mat-button","","hraSecondaryButton",""],["a","mat-button","","hraSecondaryButton",""]],features:[ze]})}return e})();var nK=(()=>{class e{size=k.required({alias:"hraButtonToggleSize"});static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["mat-button-toggle-group","hraButtonToggleSize",""]],hostVars:2,hostBindings:function(i,r){i&2&&qe("hra-button-toggle-size-"+r.size())},inputs:{size:[1,"hraButtonToggleSize","size"]}})}return e})();var BI=(()=>{class e{isErrorState(t,i){return!!(t&&t.invalid&&(t.touched||i&&i.submitted))}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var VI=class{_defaultMatcher;ngControl;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;constructor(n,t,i,r,o){this._defaultMatcher=n,this.ngControl=t,this._parentFormGroup=i,this._parentForm=r,this._stateChanges=o}updateErrorState(){let n=this.errorState,t=this._parentFormGroup||this._parentForm,i=this.matcher||this._defaultMatcher,r=this.ngControl?this.ngControl.control:null,o=i?.isErrorState(r,t)??!1;o!==n&&(this.errorState=o,this._stateChanges.next())}};var Qz=["*",[["mat-chip-avatar"],["","matChipAvatar",""]],[["mat-chip-trailing-icon"],["","matChipRemove",""],["","matChipTrailingIcon",""]]],Jz=["*","mat-chip-avatar, [matChipAvatar]","mat-chip-trailing-icon,[matChipRemove],[matChipTrailingIcon]"];function eL(e,n){e&1&&(A(0,"span",3),$(1,1),O())}function tL(e,n){e&1&&(A(0,"span",6),$(1,2),O())}var nL=["*"];var iL=new E("mat-chips-default-options",{providedIn:"root",factory:()=>({separatorKeyCodes:[13]})}),UI=new E("MatChipAvatar"),HI=new E("MatChipTrailingIcon"),ZI=new E("MatChipEdit"),Qh=new E("MatChipRemove"),GI=new E("MatChip"),WI=(()=>{class e{_elementRef=u(Z);_parentChip=u(GI);_isPrimary=!0;_isLeading=!1;get disabled(){return this._disabled||this._parentChip?.disabled||!1}set disabled(t){this._disabled=t}_disabled=!1;tabIndex=-1;_allowFocusWhenDisabled=!1;_getDisabledAttribute(){return this.disabled&&!this._allowFocusWhenDisabled?"":null}constructor(){u(rt).load(Tn),this._elementRef.nativeElement.nodeName==="BUTTON"&&this._elementRef.nativeElement.setAttribute("type","button")}focus(){this._elementRef.nativeElement.focus()}static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["","matChipContent",""]],hostAttrs:[1,"mat-mdc-chip-action","mdc-evolution-chip__action","mdc-evolution-chip__action--presentational"],hostVars:8,hostBindings:function(i,r){i&2&&(Y("disabled",r._getDisabledAttribute())("aria-disabled",r.disabled),le("mdc-evolution-chip__action--primary",r._isPrimary)("mdc-evolution-chip__action--secondary",!r._isPrimary)("mdc-evolution-chip__action--trailing",!r._isPrimary&&!r._isLeading))},inputs:{disabled:[2,"disabled","disabled",N],tabIndex:[2,"tabIndex","tabIndex",t=>t==null?-1:da(t)],_allowFocusWhenDisabled:"_allowFocusWhenDisabled"}})}return e})(),qI=(()=>{class e extends WI{_getTabindex(){return this.disabled&&!this._allowFocusWhenDisabled?null:this.tabIndex.toString()}_handleClick(t){!this.disabled&&this._isPrimary&&(t.preventDefault(),this._parentChip._handlePrimaryActionInteraction())}_handleKeydown(t){(t.keyCode===13||t.keyCode===32)&&!this.disabled&&this._isPrimary&&!this._parentChip._isEditing&&(t.preventDefault(),this._parentChip._handlePrimaryActionInteraction())}static \u0275fac=(()=>{let t;return function(r){return(t||(t=st(e)))(r||e)}})();static \u0275dir=C({type:e,selectors:[["","matChipAction",""]],hostVars:3,hostBindings:function(i,r){i&1&&Ce("click",function(a){return r._handleClick(a)})("keydown",function(a){return r._handleKeydown(a)}),i&2&&(Y("tabindex",r._getTabindex()),le("mdc-evolution-chip__action--presentational",!1))},features:[ze]})}return e})();var AK=(()=>{class e extends qI{_isPrimary=!1;_handleClick(t){this.disabled||(t.stopPropagation(),t.preventDefault(),this._parentChip.remove())}_handleKeydown(t){(t.keyCode===13||t.keyCode===32)&&!this.disabled&&(t.stopPropagation(),t.preventDefault(),this._parentChip.remove())}static \u0275fac=(()=>{let t;return function(r){return(t||(t=st(e)))(r||e)}})();static \u0275dir=C({type:e,selectors:[["","matChipRemove",""]],hostAttrs:["role","button",1,"mat-mdc-chip-remove","mat-mdc-chip-trailing-icon","mat-focus-indicator","mdc-evolution-chip__icon","mdc-evolution-chip__icon--trailing"],hostVars:1,hostBindings:function(i,r){i&2&&Y("aria-hidden",null)},features:[ut([{provide:Qh,useExisting:e}]),ze]})}return e})(),rL=(()=>{class e{_changeDetectorRef=u(Je);_elementRef=u(Z);_tagName=u(Wf);_ngZone=u(re);_focusMonitor=u(an);_globalRippleOptions=u(ra,{optional:!0});_document=u(ge);_onFocus=new U;_onBlur=new U;_isBasicChip=!1;role=null;_hasFocusInternal=!1;_pendingFocus=!1;_actionChanges;_animationsDisabled=lt();_allLeadingIcons;_allTrailingIcons;_allEditIcons;_allRemoveIcons;_hasFocus(){return this._hasFocusInternal}id=u(Ct).getId("mat-mdc-chip-");ariaLabel=null;ariaDescription=null;_chipListDisabled=!1;_hadFocusOnRemove=!1;_textElement;get value(){return this._value!==void 0?this._value:this._textElement.textContent.trim()}set value(t){this._value=t}_value;color;removable=!0;highlighted=!1;disableRipple=!1;get disabled(){return this._disabled||this._chipListDisabled}set disabled(t){this._disabled=t}_disabled=!1;removed=new pe;destroyed=new pe;basicChipAttrName="mat-basic-chip";leadingIcon;editIcon;trailingIcon;removeIcon;primaryAction;_rippleLoader=u(Od);_injector=u(ce);constructor(){let t=u(rt);t.load(Tn),t.load(qi),this._monitorFocus(),this._rippleLoader?.configureRipple(this._elementRef.nativeElement,{className:"mat-mdc-chip-ripple",disabled:this._isRippleDisabled()})}ngOnInit(){this._isBasicChip=this._elementRef.nativeElement.hasAttribute(this.basicChipAttrName)||this._tagName.toLowerCase()===this.basicChipAttrName}ngAfterViewInit(){this._textElement=this._elementRef.nativeElement.querySelector(".mat-mdc-chip-action-label"),this._pendingFocus&&(this._pendingFocus=!1,this.focus())}ngAfterContentInit(){this._actionChanges=Xn(this._allLeadingIcons.changes,this._allTrailingIcons.changes,this._allEditIcons.changes,this._allRemoveIcons.changes).subscribe(()=>this._changeDetectorRef.markForCheck())}ngDoCheck(){this._rippleLoader.setDisabled(this._elementRef.nativeElement,this._isRippleDisabled())}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement),this._actionChanges?.unsubscribe(),this.destroyed.emit({chip:this}),this.destroyed.complete()}remove(){this.removable&&(this._hadFocusOnRemove=this._hasFocus(),this.removed.emit({chip:this}))}_isRippleDisabled(){return this.disabled||this.disableRipple||this._animationsDisabled||this._isBasicChip||!this._hasInteractiveActions()||!!this._globalRippleOptions?.disabled}_hasTrailingIcon(){return!!(this.trailingIcon||this.removeIcon)}_handleKeydown(t){(t.keyCode===8&&!t.repeat||t.keyCode===46)&&(t.preventDefault(),this.remove())}focus(){this.disabled||(this.primaryAction?this.primaryAction.focus():this._pendingFocus=!0)}_getSourceAction(t){return this._getActions().find(i=>{let r=i._elementRef.nativeElement;return r===t||r.contains(t)})}_getActions(){let t=[];return this.editIcon&&t.push(this.editIcon),this.primaryAction&&t.push(this.primaryAction),this.removeIcon&&t.push(this.removeIcon),t}_handlePrimaryActionInteraction(){}_hasInteractiveActions(){return this._getActions().length>0}_edit(t){}_monitorFocus(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(t=>{let i=t!==null;i!==this._hasFocusInternal&&(this._hasFocusInternal=i,i?this._onFocus.next({chip:this}):(this._changeDetectorRef.markForCheck(),setTimeout(()=>this._ngZone.run(()=>this._onBlur.next({chip:this})))))})}static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["mat-basic-chip"],["","mat-basic-chip",""],["mat-chip"],["","mat-chip",""]],contentQueries:function(i,r,o){if(i&1&&zn(o,UI,5)(o,ZI,5)(o,HI,5)(o,Qh,5)(o,UI,5)(o,HI,5)(o,ZI,5)(o,Qh,5),i&2){let a;he(a=fe())&&(r.leadingIcon=a.first),he(a=fe())&&(r.editIcon=a.first),he(a=fe())&&(r.trailingIcon=a.first),he(a=fe())&&(r.removeIcon=a.first),he(a=fe())&&(r._allLeadingIcons=a),he(a=fe())&&(r._allTrailingIcons=a),he(a=fe())&&(r._allEditIcons=a),he(a=fe())&&(r._allRemoveIcons=a)}},viewQuery:function(i,r){if(i&1&&Bt(qI,5),i&2){let o;he(o=fe())&&(r.primaryAction=o.first)}},hostAttrs:[1,"mat-mdc-chip"],hostVars:31,hostBindings:function(i,r){i&1&&Ce("keydown",function(a){return r._handleKeydown(a)}),i&2&&(xi("id",r.id),Y("role",r.role)("aria-label",r.ariaLabel),qe("mat-"+(r.color||"primary")),le("mdc-evolution-chip",!r._isBasicChip)("mdc-evolution-chip--disabled",r.disabled)("mdc-evolution-chip--with-trailing-action",r._hasTrailingIcon())("mdc-evolution-chip--with-primary-graphic",r.leadingIcon)("mdc-evolution-chip--with-primary-icon",r.leadingIcon)("mdc-evolution-chip--with-avatar",r.leadingIcon)("mat-mdc-chip-with-avatar",r.leadingIcon)("mat-mdc-chip-highlighted",r.highlighted)("mat-mdc-chip-disabled",r.disabled)("mat-mdc-basic-chip",r._isBasicChip)("mat-mdc-standard-chip",!r._isBasicChip)("mat-mdc-chip-with-trailing-icon",r._hasTrailingIcon())("_mat-animation-noopable",r._animationsDisabled))},inputs:{role:"role",id:"id",ariaLabel:[0,"aria-label","ariaLabel"],ariaDescription:[0,"aria-description","ariaDescription"],value:"value",color:"color",removable:[2,"removable","removable",N],highlighted:[2,"highlighted","highlighted",N],disableRipple:[2,"disableRipple","disableRipple",N],disabled:[2,"disabled","disabled",N]},outputs:{removed:"removed",destroyed:"destroyed"},exportAs:["matChip"],features:[ut([{provide:GI,useExisting:e}])],ngContentSelectors:Jz,decls:8,vars:2,consts:[[1,"mat-mdc-chip-focus-overlay"],[1,"mdc-evolution-chip__cell","mdc-evolution-chip__cell--primary"],["matChipContent",""],[1,"mdc-evolution-chip__graphic","mat-mdc-chip-graphic"],[1,"mdc-evolution-chip__text-label","mat-mdc-chip-action-label"],[1,"mat-mdc-chip-primary-focus-indicator","mat-focus-indicator"],[1,"mdc-evolution-chip__cell","mdc-evolution-chip__cell--trailing"]],template:function(i,r){i&1&&(be(Qz),Be(0,"span",0),A(1,"span",1)(2,"span",2),oe(3,eL,2,0,"span",3),A(4,"span",4),$(5),Be(6,"span",5),O()()(),oe(7,tL,2,0,"span",6)),i&2&&(R(3),ae(r.leadingIcon?3:-1),R(4),ae(r._hasTrailingIcon()?7:-1))},dependencies:[WI],styles:[`.mdc-evolution-chip,
.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  display: inline-flex;
  align-items: center;
}

.mdc-evolution-chip {
  position: relative;
  max-width: 100%;
}

.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  height: 100%;
}

.mdc-evolution-chip__cell--primary {
  flex-basis: 100%;
  overflow-x: hidden;
}

.mdc-evolution-chip__cell--trailing {
  flex: 1 0 auto;
}

.mdc-evolution-chip__action {
  align-items: center;
  background: none;
  border: none;
  box-sizing: content-box;
  cursor: pointer;
  display: inline-flex;
  justify-content: center;
  outline: none;
  padding: 0;
  text-decoration: none;
  color: inherit;
}

.mdc-evolution-chip__action--presentational {
  cursor: auto;
}

.mdc-evolution-chip--disabled,
.mdc-evolution-chip__action:disabled {
  pointer-events: none;
}
@media (forced-colors: active) {
  .mdc-evolution-chip--disabled,
  .mdc-evolution-chip__action:disabled {
    forced-color-adjust: none;
  }
}

.mdc-evolution-chip__action--primary {
  font: inherit;
  letter-spacing: inherit;
  white-space: inherit;
  overflow-x: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--primary::before {
  border-width: var(--mat-chip-outline-width, 1px);
  border-radius: var(--mat-chip-container-shape-radius, 8px);
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  pointer-events: none;
  top: 0;
  width: 100%;
  z-index: 1;
  border-style: solid;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--primary::before {
  border-color: var(--mat-chip-outline-color, var(--mat-sys-outline));
}
.mdc-evolution-chip__action--primary:not(.mdc-evolution-chip__action--presentational):not(.mdc-ripple-upgraded):focus::before {
  border-color: var(--mat-chip-focus-outline-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--primary::before {
  border-color: var(--mat-chip-disabled-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__action--primary::before {
  border-width: var(--mat-chip-flat-selected-outline-width, 0);
}
.mat-mdc-basic-chip .mdc-evolution-chip__action--primary {
  font: inherit;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}

.mdc-evolution-chip__action--secondary {
  position: relative;
  overflow: visible;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--secondary {
  color: var(--mat-chip-with-trailing-icon-trailing-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--secondary {
  color: var(--mat-chip-with-trailing-icon-disabled-trailing-icon-color, var(--mat-sys-on-surface));
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}

.mdc-evolution-chip__text-label {
  -webkit-user-select: none;
  user-select: none;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__text-label {
  font-family: var(--mat-chip-label-text-font, var(--mat-sys-label-large-font));
  line-height: var(--mat-chip-label-text-line-height, var(--mat-sys-label-large-line-height));
  font-size: var(--mat-chip-label-text-size, var(--mat-sys-label-large-size));
  font-weight: var(--mat-chip-label-text-weight, var(--mat-sys-label-large-weight));
  letter-spacing: var(--mat-chip-label-text-tracking, var(--mat-sys-label-large-tracking));
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--mat-chip-label-text-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--mat-chip-selected-label-text-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label, .mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label {
  color: var(--mat-chip-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mdc-evolution-chip__graphic {
  align-items: center;
  display: inline-flex;
  justify-content: center;
  overflow: hidden;
  pointer-events: none;
  position: relative;
  flex: 1 0 auto;
}
.mat-mdc-standard-chip .mdc-evolution-chip__graphic {
  width: var(--mat-chip-with-avatar-avatar-size, 24px);
  height: var(--mat-chip-with-avatar-avatar-size, 24px);
  font-size: var(--mat-chip-with-avatar-avatar-size, 24px);
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__graphic {
  transition: width 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--selectable:not(.mdc-evolution-chip--selected):not(.mdc-evolution-chip--with-primary-icon) .mdc-evolution-chip__graphic {
  width: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__graphic {
  padding-left: 0;
}

.mdc-evolution-chip__checkmark {
  position: absolute;
  opacity: 0;
  top: 50%;
  left: 50%;
  height: 20px;
  width: 20px;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__checkmark {
  color: var(--mat-chip-with-icon-selected-icon-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__checkmark {
  color: var(--mat-chip-with-icon-disabled-icon-color, var(--mat-sys-on-surface));
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark {
  transition: transform 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  transform: translate(-75%, -50%);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  transform: translate(-50%, -50%);
  opacity: 1;
}

.mdc-evolution-chip__checkmark-svg {
  display: block;
}

.mdc-evolution-chip__checkmark-path {
  stroke-width: 2px;
  stroke-dasharray: 29.7833385;
  stroke-dashoffset: 29.7833385;
  stroke: currentColor;
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark-path {
  transition: stroke-dashoffset 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark-path {
  stroke-dashoffset: 0;
}
@media (forced-colors: active) {
  .mdc-evolution-chip__checkmark-path {
    stroke: CanvasText !important;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--trailing {
  height: 18px;
  width: 18px;
  font-size: 18px;
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove {
  opacity: calc(var(--mat-chip-trailing-action-opacity, 1) * var(--mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove:focus {
  opacity: calc(var(--mat-chip-trailing-action-focus-opacity, 1) * var(--mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}

.mat-mdc-standard-chip {
  border-radius: var(--mat-chip-container-shape-radius, 8px);
  height: var(--mat-chip-container-height, 32px);
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) {
  background-color: var(--mat-chip-elevated-container-color, transparent);
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  background-color: var(--mat-chip-elevated-disabled-container-color);
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected:not(.mdc-evolution-chip--disabled) {
  background-color: var(--mat-chip-elevated-selected-container-color, var(--mat-sys-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled {
  background-color: var(--mat-chip-flat-disabled-selected-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-standard-chip {
    outline: solid 1px;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--primary {
  border-radius: var(--mat-chip-with-avatar-avatar-shape-radius, 24px);
  width: var(--mat-chip-with-icon-icon-size, 18px);
  height: var(--mat-chip-with-icon-icon-size, 18px);
  font-size: var(--mat-chip-with-icon-icon-size, 18px);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__icon--primary {
  opacity: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__icon--primary {
  color: var(--mat-chip-with-icon-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--primary {
  color: var(--mat-chip-with-icon-disabled-icon-color, var(--mat-sys-on-surface));
}

.mat-mdc-chip-highlighted {
  --mat-chip-with-icon-icon-color: var(--mat-chip-with-icon-selected-icon-color, var(--mat-sys-on-secondary-container));
  --mat-chip-elevated-container-color: var(--mat-chip-elevated-selected-container-color, var(--mat-sys-secondary-container));
  --mat-chip-label-text-color: var(--mat-chip-selected-label-text-color, var(--mat-sys-on-secondary-container));
  --mat-chip-outline-width: var(--mat-chip-flat-selected-outline-width, 0);
}

.mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-focus-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-chip-selected .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-selected-focus-state-layer-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-chip:hover .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-hover-state-layer-color, var(--mat-sys-on-surface-variant));
  opacity: var(--mat-chip-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip-focus-overlay .mat-mdc-chip-selected:hover, .mat-mdc-chip-highlighted:hover .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-selected-hover-state-layer-color, var(--mat-sys-on-secondary-container));
  opacity: var(--mat-chip-selected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-focus-state-layer-color, var(--mat-sys-on-surface-variant));
  opacity: var(--mat-chip-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-chip-selected.cdk-focused .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-selected-focus-state-layer-color, var(--mat-sys-on-secondary-container));
  opacity: var(--mat-chip-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}

.mdc-evolution-chip--disabled:not(.mdc-evolution-chip--selected) .mat-mdc-chip-avatar {
  opacity: var(--mat-chip-with-avatar-disabled-avatar-opacity, 0.38);
}

.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  opacity: var(--mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38);
}

.mdc-evolution-chip--disabled.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  opacity: var(--mat-chip-with-icon-disabled-icon-opacity, 0.38);
}

.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  opacity: var(--mat-chip-disabled-container-opacity, 1);
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted .mdc-evolution-chip__icon--trailing {
  color: var(--mat-chip-selected-trailing-icon-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  color: var(--mat-chip-selected-disabled-trailing-icon-color, var(--mat-sys-on-surface));
}

.mat-mdc-chip-edit, .mat-mdc-chip-remove {
  opacity: var(--mat-chip-trailing-action-opacity, 1);
}
.mat-mdc-chip-edit:focus, .mat-mdc-chip-remove:focus {
  opacity: var(--mat-chip-trailing-action-focus-opacity, 1);
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  background-color: var(--mat-chip-trailing-action-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-chip-edit:hover::after, .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--mat-chip-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity)) + var(--mat-chip-trailing-action-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity)));
}
.mat-mdc-chip-edit:focus::after, .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--mat-chip-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity)) + var(--mat-chip-trailing-action-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity)));
}

.mat-mdc-chip-selected .mat-mdc-chip-remove::after,
.mat-mdc-chip-highlighted .mat-mdc-chip-remove::after {
  background-color: var(--mat-chip-selected-trailing-action-state-layer-color, var(--mat-sys-on-secondary-container));
}

.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:focus::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--mat-chip-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity)) + var(--mat-chip-trailing-action-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity)));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:hover::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--mat-chip-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity)) + var(--mat-chip-trailing-action-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity)));
}

.mat-mdc-standard-chip {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-standard-chip .mat-mdc-chip-graphic,
.mat-mdc-standard-chip .mat-mdc-chip-trailing-icon {
  box-sizing: content-box;
}
.mat-mdc-standard-chip._mat-animation-noopable,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__graphic,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark-path {
  transition-duration: 1ms;
  animation-duration: 1ms;
}

.mat-mdc-chip-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  opacity: 0;
  border-radius: inherit;
  transition: opacity 150ms linear;
}
._mat-animation-noopable .mat-mdc-chip-focus-overlay {
  transition: none;
}
.mat-mdc-basic-chip .mat-mdc-chip-focus-overlay {
  display: none;
}

.mat-mdc-chip .mat-ripple.mat-mdc-chip-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-chip-avatar {
  text-align: center;
  line-height: 1;
  color: var(--mat-chip-with-icon-icon-color, currentColor);
}

.mat-mdc-chip {
  position: relative;
  z-index: 0;
}

.mat-mdc-chip-action-label {
  text-align: left;
  z-index: 1;
}
[dir=rtl] .mat-mdc-chip-action-label {
  text-align: right;
}
.mat-mdc-chip.mdc-evolution-chip--with-trailing-action .mat-mdc-chip-action-label {
  position: relative;
}
.mat-mdc-chip-action-label .mat-mdc-chip-primary-focus-indicator {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  pointer-events: none;
}
.mat-mdc-chip-action-label .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-chip-edit::before, .mat-mdc-chip-remove::before {
  margin: calc(var(--mat-focus-indicator-border-width, 3px) * -1);
  left: 8px;
  right: 8px;
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  content: "";
  display: block;
  opacity: 0;
  position: absolute;
  top: -3px;
  bottom: -3px;
  left: 5px;
  right: 5px;
  border-radius: 50%;
  box-sizing: border-box;
  padding: 12px;
  margin: -12px;
  background-clip: content-box;
}
.mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  width: 18px;
  height: 18px;
  font-size: 18px;
  box-sizing: content-box;
}

.mat-chip-edit-input {
  cursor: text;
  display: inline-block;
  color: inherit;
  outline: 0;
}

@media (forced-colors: active) {
  .mat-mdc-chip-selected:not(.mat-mdc-chip-multiple) {
    outline-width: 3px;
  }
}

.mat-mdc-chip-action:focus-visible .mat-focus-indicator::before {
  content: "";
}

.mdc-evolution-chip__icon, .mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  min-height: fit-content;
}

img.mdc-evolution-chip__icon {
  min-height: 0;
}
`],encapsulation:2,changeDetection:0})}return e})();var OK=(()=>{class e{_elementRef=u(Z);_changeDetectorRef=u(Je);_dir=u(Mt,{optional:!0});_lastDestroyedFocusedChipIndex=null;_keyManager;_destroyed=new U;_defaultRole="presentation";get chipFocusChanges(){return this._getChipStream(t=>t._onFocus)}get chipDestroyedChanges(){return this._getChipStream(t=>t.destroyed)}get chipRemovedChanges(){return this._getChipStream(t=>t.removed)}get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._syncChipsState()}_disabled=!1;get empty(){return!this._chips||this._chips.length===0}get role(){return this._explicitRole?this._explicitRole:this.empty?null:this._defaultRole}tabIndex=0;set role(t){this._explicitRole=t}_explicitRole=null;get focused(){return this._hasFocusedChip()}_chips;_chipActions=new er;constructor(){}ngAfterViewInit(){this._setUpFocusManagement(),this._trackChipSetChanges(),this._trackDestroyedFocusedChip()}ngOnDestroy(){this._keyManager?.destroy(),this._chipActions.destroy(),this._destroyed.next(),this._destroyed.complete()}_hasFocusedChip(){return this._chips&&this._chips.some(t=>t._hasFocus())}_syncChipsState(){this._chips?.forEach(t=>{t._chipListDisabled=this._disabled,t._changeDetectorRef.markForCheck()})}focus(){}_handleKeydown(t){this._originatesFromChip(t)&&this._keyManager.onKeydown(t)}_isValidIndex(t){return t>=0&&t<this._chips.length}_allowFocusEscape(){let t=this._elementRef.nativeElement.tabIndex;t!==-1&&(this._elementRef.nativeElement.tabIndex=-1,setTimeout(()=>this._elementRef.nativeElement.tabIndex=t))}_getChipStream(t){return this._chips.changes.pipe(Ot(null),vt(()=>Xn(...this._chips.map(t))))}_originatesFromChip(t){let i=t.target;for(;i&&i!==this._elementRef.nativeElement;){if(i.classList.contains("mat-mdc-chip"))return!0;i=i.parentElement}return!1}_setUpFocusManagement(){this._chips.changes.pipe(Ot(this._chips)).subscribe(t=>{let i=[];t.forEach(r=>r._getActions().forEach(o=>i.push(o))),this._chipActions.reset(i),this._chipActions.notifyOnChanges()}),this._keyManager=new Fr(this._chipActions).withVerticalOrientation().withHorizontalOrientation(this._dir?this._dir.value:"ltr").withHomeAndEnd().skipPredicate(t=>this._skipPredicate(t)),this.chipFocusChanges.pipe(Fe(this._destroyed)).subscribe(({chip:t})=>{let i=t._getSourceAction(document.activeElement);i&&this._keyManager.updateActiveItem(i)}),this._dir?.change.pipe(Fe(this._destroyed)).subscribe(t=>this._keyManager.withHorizontalOrientation(t))}_skipPredicate(t){return t.disabled}_trackChipSetChanges(){this._chips.changes.pipe(Ot(null),Fe(this._destroyed)).subscribe(()=>{this.disabled&&Promise.resolve().then(()=>this._syncChipsState()),this._redirectDestroyedChipFocus()})}_trackDestroyedFocusedChip(){this.chipDestroyedChanges.pipe(Fe(this._destroyed)).subscribe(t=>{let r=this._chips.toArray().indexOf(t.chip),o=t.chip._hasFocus(),a=t.chip._hadFocusOnRemove&&this._keyManager.activeItem&&t.chip._getActions().includes(this._keyManager.activeItem),s=o||a;this._isValidIndex(r)&&s&&(this._lastDestroyedFocusedChipIndex=r)})}_redirectDestroyedChipFocus(){if(this._lastDestroyedFocusedChipIndex!=null){if(this._chips.length){let t=Math.min(this._lastDestroyedFocusedChipIndex,this._chips.length-1),i=this._chips.toArray()[t];i.disabled?this._chips.length===1?this.focus():this._keyManager.setPreviousItemActive():i.focus()}else this.focus();this._lastDestroyedFocusedChipIndex=null}}static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["mat-chip-set"]],contentQueries:function(i,r,o){if(i&1&&zn(o,rL,5),i&2){let a;he(a=fe())&&(r._chips=a)}},hostAttrs:[1,"mat-mdc-chip-set","mdc-evolution-chip-set"],hostVars:1,hostBindings:function(i,r){i&1&&Ce("keydown",function(a){return r._handleKeydown(a)}),i&2&&Y("role",r.role)},inputs:{disabled:[2,"disabled","disabled",N],role:"role",tabIndex:[2,"tabIndex","tabIndex",t=>t==null?0:da(t)]},ngContentSelectors:nL,decls:2,vars:0,consts:[["role","presentation",1,"mdc-evolution-chip-set__chips"]],template:function(i,r){i&1&&(be(),Rt(0,"div",0),$(1),Yt())},styles:[`.mat-mdc-chip-set {
  display: flex;
}
.mat-mdc-chip-set:focus {
  outline: none;
}
.mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  min-width: 100%;
  margin-left: -8px;
  margin-right: 0;
}
.mat-mdc-chip-set .mdc-evolution-chip {
  margin: 4px 0 4px 8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  margin-left: 0;
  margin-right: -8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip {
  margin-left: 0;
  margin-right: 8px;
}

.mdc-evolution-chip-set__chips {
  display: flex;
  flex-flow: wrap;
  min-width: 0;
}

.mat-mdc-chip-set-stacked {
  flex-direction: column;
  align-items: flex-start;
}
.mat-mdc-chip-set-stacked .mat-mdc-chip {
  width: 100%;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__graphic {
  flex-grow: 0;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__action--primary {
  flex-basis: 100%;
  justify-content: start;
}

input.mat-mdc-chip-input {
  flex: 1 0 150px;
  margin-left: 8px;
}
[dir=rtl] input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 8px;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-moz-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-webkit-input-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input:-ms-input-placeholder {
  opacity: 1;
}
.mat-mdc-chip-set + input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 0;
}
`],encapsulation:2,changeDetection:0})}return e})();var Jh=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({providers:[BI,{provide:iL,useValue:{separatorKeyCodes:[13]}}],imports:[Lt,ot]})}return e})();var KI=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({imports:[ot]})}return e})();var jK=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({imports:[Lt,KI,LI,ot]})}return e})();var oL=["mat-internal-form-field",""],aL=["*"],VK=(()=>{class e{labelPosition="after";static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["div","mat-internal-form-field",""]],hostAttrs:[1,"mdc-form-field","mat-internal-form-field"],hostVars:2,hostBindings:function(i,r){i&2&&le("mdc-form-field--align-end",r.labelPosition==="before")},inputs:{labelPosition:"labelPosition"},attrs:oL,ngContentSelectors:aL,decls:1,vars:0,template:function(i,r){i&1&&(be(),$(0))},styles:[`.mat-internal-form-field {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
}
.mat-internal-form-field > label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
  order: 0;
}
[dir=rtl] .mat-internal-form-field > label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
}

.mdc-form-field--align-end > label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
  order: -1;
}
[dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
}
`],encapsulation:2,changeDetection:0})}return e})();var XI=(()=>{class e{icon=k.required();tagline=k.required();description=k.required();link=k.required();static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["hra-app-nav-button"]],inputs:{icon:[1,"icon"],tagline:[1,"tagline"],description:[1,"description"],link:[1,"link"]},decls:7,vars:6,consts:[["matRipple","","hraFeature","app-nav","hraClickEvent","","target","_blank","rel","noopener noreferrer"],["alt","",1,"icon"],[1,"tagline"],[1,"description"]],template:function(i,r){i&1&&(A(0,"a",0),Be(1,"img",1),Hf(2,"assetUrl"),A(3,"span",2),ve(4),O(),A(5,"span",3),ve(6),O()()),i&2&&(Y("href",r.link(),Jn),R(),Y("src",Zf(2,4,r.icon()),Jn),R(3),ct(r.tagline()),R(2),ct(r.description()))},dependencies:[An,on,_r,Lt,Rn,Ch],styles:['[_nghost-%COMP%]{display:block}[_nghost-%COMP%]   a[_ngcontent-%COMP%]{display:grid;grid-template:"icon tagline" "icon description"/min-content auto;column-gap:1rem;align-items:center;max-width:38rem;padding:var(--hra-app-nav-button-padding, .5rem);border-radius:var(--mat-sys-corner-large);text-decoration:none}[_nghost-%COMP%]   a[_ngcontent-%COMP%]:hover{background:rgb(from var(--hra-app-nav-button-state-layer-color, var(--mat-sys-on-surface)) r g b/var(--mat-sys-hover-state-layer-opacity))}[_nghost-%COMP%]   a[_ngcontent-%COMP%]:active{background:rgb(from var(--hra-app-nav-button-state-layer-color, var(--mat-sys-on-surface)) r g b/var(--mat-sys-pressed-state-layer-opacity))}[_nghost-%COMP%]   a[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--hra-app-nav-button-focus-color, var(--mat-sys-on-surface));outline-offset:-2px}[_nghost-%COMP%]   a[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%]{grid-area:icon;height:3.5rem;width:3.5rem}[_nghost-%COMP%]   a[_ngcontent-%COMP%]   .tagline[_ngcontent-%COMP%]{grid-area:tagline;color:var(--hra-app-nav-button-tagline-color, var(--mat-sys-on-surface));font:var(--hra-app-nav-button-tagline-font, 600 var(--mat-sys-body-medium-size)/var(--mat-sys-body-medium-line-height) var(--mat-sys-body-medium-font));letter-spacing:var(--hra-app-nav-button-tagline-tracking, var(--mat-sys-body-medium-tracking))}[_nghost-%COMP%]   a[_ngcontent-%COMP%]   .description[_ngcontent-%COMP%]{grid-area:description;color:var(--hra-app-nav-button-description-color, var(--mat-sys-on-surface-variant));font:var(--hra-app-nav-button-description-font, var(--mat-sys-body-small));letter-spacing:var(--hra-app-nav-button-description-tracking, var(--mat-sys-body-small-tracking))}'],changeDetection:0})}return e})();var Cs=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["a","hraHyperlink",""]],hostAttrs:[1,"hra-text-hyperlink"],features:[Xr([{directive:on,inputs:["hraClickEvent","hraHyperlink"]}])]})}return e})();var sL=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["button","hraTextButton",""]],hostAttrs:[1,"hra-text-button"],features:[Xr([{directive:on,inputs:["hraClickEvent","hraTextButton"]}])]})}return e})();function ef(e,n){n?.injector||St(ef);let t=n?.injector??u(ce);return u(tf).registerStyleComponents(e,{injector:t})}var tf=(()=>{class e{registry=new Map;registerStyleComponents(t,i){return dt(i.injector,()=>{let r=this.getInstanceMap(u(pn)),o=u(yt);return t.map(a=>this.getInstance(a,r,o))})}getInstanceMap(t){let i=this.registry.get(t);return i||(i=new Map,this.registry.set(t,i),t.onDestroy(()=>{this.registry.delete(t),i?.forEach(r=>r.destroy())})),i}getInstance(t,i,r){let o=i.get(t);return o||(o=io(t,{environmentInjector:r}),i.set(t,o)),o}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();function QI(...e){return bt([tr(()=>{let n=u(ce);u(tf).registerStyleComponents(e,{injector:n})})])}var JI=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["hra-text-hyperlink-global-styles"]],decls:0,vars:0,template:function(i,r){},styles:[`.hra-app a.hra-text-hyperlink,.hra-app button.hra-text-button,.hra-app markdown a{text-decoration:underline solid currentColor .0625rem;text-underline-offset:.125rem;cursor:pointer}.hra-app a.hra-text-hyperlink:link,.hra-app a.hra-text-hyperlink,.hra-app a.hra-text-hyperlink:link mat-icon,.hra-app button.hra-text-button:link,.hra-app button.hra-text-button,.hra-app button.hra-text-button:link mat-icon,.hra-app markdown a:link,.hra-app markdown a,.hra-app markdown a:link mat-icon{color:var(--ang-text-link-color, var(--mat-sys-tertiary))}.hra-app a.hra-text-hyperlink:visited,.hra-app a.hra-text-hyperlink:visited mat-icon,.hra-app button.hra-text-button:visited,.hra-app button.hra-text-button:visited mat-icon,.hra-app markdown a:visited,.hra-app markdown a:visited mat-icon{color:var(--ang-text-link-color, var(--mat-sys-tertiary))}.hra-app a.hra-text-hyperlink:focus-visible,.hra-app button.hra-text-button:focus-visible,.hra-app markdown a:focus-visible{color:var(--ang-text-link-color, var(--mat-sys-secondary));outline:.125rem solid var(--ang-text-link-color, var(--mat-sys-tertiary));border-radius:.25rem}.hra-app a.hra-text-hyperlink:focus-visible mat-icon,.hra-app button.hra-text-button:focus-visible mat-icon,.hra-app markdown a:focus-visible mat-icon{color:var(--ang-text-link-color, var(--mat-sys-secondary))}.hra-app a.hra-text-hyperlink:hover,.hra-app a.hra-text-hyperlink:hover mat-icon,.hra-app a.hra-text-hyperlink:active,.hra-app a.hra-text-hyperlink:active mat-icon,.hra-app button.hra-text-button:hover,.hra-app button.hra-text-button:hover mat-icon,.hra-app button.hra-text-button:active,.hra-app button.hra-text-button:active mat-icon,.hra-app markdown a:hover,.hra-app markdown a:hover mat-icon,.hra-app markdown a:active,.hra-app markdown a:active mat-icon{color:var(--ang-text-link-color, var(--mat-sys-tertiary))}.hra-app button.hra-text-button{background:none;border:none;padding:0;cursor:pointer;font:inherit;letter-spacing:inherit}.hra-app markdown pre{background-color:var(--mat-sys-surface-container);border-radius:.25rem;border:1px solid var(--mat-sys-outline);padding:.75rem;overflow-x:auto;font:var(--mat-sys-label-medium);letter-spacing:var(--mat-sys-label-medium-tracking)}
`],encapsulation:2,changeDetection:0})}return e})();function uY(){return bt([QI(JI)])}function cL(e,n){e&1&&(A(0,"mat-icon",1),ve(1),O()),e&2&&(R(),ct(n))}var $d=(()=>{class e{text=k.required();url=k.required();icon=k();external=k(!1);ariaLabel=k();download=k(null);static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["hra-text-hyperlink"]],inputs:{text:[1,"text"],url:[1,"url"],icon:[1,"icon"],external:[1,"external"],ariaLabel:[1,"ariaLabel"],download:[1,"download"]},decls:3,vars:6,consts:[["hraHyperlink","",3,"hraLink","hraLinkExternal","hraLinkDownload"],["iconPositionEnd",""]],template:function(i,r){if(i&1&&(A(0,"a",0),ve(1),oe(2,cL,2,1,"mat-icon",1),O()),i&2){let o;me("hraLink",r.url())("hraLinkExternal",r.external())("hraLinkDownload",r.download()),Y("aria-label",r.ariaLabel()),R(),Xt(" ",r.text()," "),R(),ae((o=r.icon())?2:-1,o)}},dependencies:[Si,Mn,$t,ft,At,Cs],styles:["[_nghost-%COMP%]   a[_ngcontent-%COMP%]{display:inline-flex;gap:.375rem;align-items:center}[_nghost-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:1.5rem;height:1.5rem;font-size:1.5rem}"],changeDetection:0})}return e})();var eD=Ni.extend({component:Oo("TextHyperlink"),text:Re(),url:Re(),icon:Re().optional(),external:ci().optional(),ariaLabel:Re().optional(),download:Re().nullable().optional()}).meta({id:"TextHyperlink"});var lL={component:$d,spec:eD};var dL=20,Xi=(()=>{class e{_ngZone=u(re);_platform=u(Ve);_renderer=u(yn).createRenderer(null,null);_cleanupGlobalListener;constructor(){}_scrolled=new U;_scrolledCount=0;scrollContainers=new Map;register(t){this.scrollContainers.has(t)||this.scrollContainers.set(t,t.elementScrolled().subscribe(()=>this._scrolled.next(t)))}deregister(t){let i=this.scrollContainers.get(t);i&&(i.unsubscribe(),this.scrollContainers.delete(t))}scrolled(t=dL){return this._platform.isBrowser?new cn(i=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen("document","scroll",()=>this._scrolled.next())));let r=t>0?this._scrolled.pipe(nu(t)).subscribe(i):this._scrolled.subscribe(i);return this._scrolledCount++,()=>{r.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0)}}):H()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((t,i)=>this.deregister(i)),this._scrolled.complete()}ancestorScrolled(t,i){let r=this.getAncestorScrollContainers(t);return this.scrolled(i).pipe(We(o=>!o||r.indexOf(o)>-1))}getAncestorScrollContainers(t){let i=[];return this.scrollContainers.forEach((r,o)=>{this._scrollableContainsElement(o,t)&&i.push(o)}),i}_scrollableContainsElement(t,i){let r=Pt(i),o=t.getElementRef().nativeElement;do if(r==o)return!0;while(r=r.parentElement);return!1}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),uL=(()=>{class e{elementRef=u(Z);scrollDispatcher=u(Xi);ngZone=u(re);dir=u(Mt,{optional:!0});_scrollElement=this.elementRef.nativeElement;_destroyed=new U;_renderer=u(Qe);_cleanupScroll;_elementScrolled=new U;constructor(){}ngOnInit(){this._cleanupScroll=this.ngZone.runOutsideAngular(()=>this._renderer.listen(this._scrollElement,"scroll",t=>this._elementScrolled.next(t))),this.scrollDispatcher.register(this)}ngOnDestroy(){this._cleanupScroll?.(),this._elementScrolled.complete(),this.scrollDispatcher.deregister(this),this._destroyed.next(),this._destroyed.complete()}elementScrolled(){return this._elementScrolled}getElementRef(){return this.elementRef}scrollTo(t){let i=this.elementRef.nativeElement,r=this.dir&&this.dir.value=="rtl";t.left==null&&(t.left=r?t.end:t.start),t.right==null&&(t.right=r?t.start:t.end),t.bottom!=null&&(t.top=i.scrollHeight-i.clientHeight-t.bottom),r&&ea()!=On.NORMAL?(t.left!=null&&(t.right=i.scrollWidth-i.clientWidth-t.left),ea()==On.INVERTED?t.left=t.right:ea()==On.NEGATED&&(t.left=t.right?-t.right:t.right)):t.right!=null&&(t.left=i.scrollWidth-i.clientWidth-t.right),this._applyScrollToOptions(t)}_applyScrollToOptions(t){let i=this.elementRef.nativeElement;kd()?i.scrollTo(t):(t.top!=null&&(i.scrollTop=t.top),t.left!=null&&(i.scrollLeft=t.left))}measureScrollOffset(t){let i="left",r="right",o=this.elementRef.nativeElement;if(t=="top")return o.scrollTop;if(t=="bottom")return o.scrollHeight-o.clientHeight-o.scrollTop;let a=this.dir&&this.dir.value=="rtl";return t=="start"?t=a?r:i:t=="end"&&(t=a?i:r),a&&ea()==On.INVERTED?t==i?o.scrollWidth-o.clientWidth-o.scrollLeft:o.scrollLeft:a&&ea()==On.NEGATED?t==i?o.scrollLeft+o.scrollWidth-o.clientWidth:-o.scrollLeft:t==i?o.scrollLeft:o.scrollWidth-o.clientWidth-o.scrollLeft}static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["","cdk-scrollable",""],["","cdkScrollable",""]]})}return e})(),pL=20,$r=(()=>{class e{_platform=u(Ve);_listeners;_viewportSize=null;_change=new U;_document=u(ge);constructor(){let t=u(re),i=u(yn).createRenderer(null,null);t.runOutsideAngular(()=>{if(this._platform.isBrowser){let r=o=>this._change.next(o);this._listeners=[i.listen("window","resize",r),i.listen("window","orientationchange",r)]}this.change().subscribe(()=>this._viewportSize=null)})}ngOnDestroy(){this._listeners?.forEach(t=>t()),this._change.complete()}getViewportSize(){this._viewportSize||this._updateViewportSize();let t={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),t}getViewportRect(){let t=this.getViewportScrollPosition(),{width:i,height:r}=this.getViewportSize();return{top:t.top,left:t.left,bottom:t.top+r,right:t.left+i,height:r,width:i}}getViewportScrollPosition(){if(!this._platform.isBrowser)return{top:0,left:0};let t=this._document,i=this._getWindow(),r=t.documentElement,o=r.getBoundingClientRect(),a=-o.top||t.body?.scrollTop||i.scrollY||r.scrollTop||0,s=-o.left||t.body?.scrollLeft||i.scrollX||r.scrollLeft||0;return{top:a,left:s}}change(t=pL){return t>0?this._change.pipe(nu(t)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let t=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:t.innerWidth,height:t.innerHeight}:{width:0,height:0}}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var JY=new E("CDK_VIRTUAL_SCROLL_VIEWPORT");var Ss=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({})}return e})(),nf=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({imports:[ot,Ss,ot,Ss]})}return e})();var Es=class{_attachedHost=null;attach(n){return this._attachedHost=n,n.attach(this)}detach(){let n=this._attachedHost;n!=null&&(this._attachedHost=null,n.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(n){this._attachedHost=n}},Is=class extends Es{component;viewContainerRef;injector;projectableNodes;bindings;constructor(n,t,i,r,o){super(),this.component=n,this.viewContainerRef=t,this.injector=i,this.projectableNodes=r,this.bindings=o||null}},Kn=class extends Es{templateRef;viewContainerRef;context;injector;constructor(n,t,i,r){super(),this.templateRef=n,this.viewContainerRef=t,this.context=i,this.injector=r}get origin(){return this.templateRef.elementRef}attach(n,t=this.context){return this.context=t,super.attach(n)}detach(){return this.context=void 0,super.detach()}},rf=class extends Es{element;constructor(n){super(),this.element=n instanceof Z?n.nativeElement:n}},jd=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(n){if(n instanceof Is)return this._attachedPortal=n,this.attachComponentPortal(n);if(n instanceof Kn)return this._attachedPortal=n,this.attachTemplatePortal(n);if(this.attachDomPortal&&n instanceof rf)return this._attachedPortal=n,this.attachDomPortal(n)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(n){this._disposeFn=n}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}},Ds=class extends jd{outletElement;_appRef;_defaultInjector;constructor(n,t,i){super(),this.outletElement=n,this._appRef=t,this._defaultInjector=i}attachComponentPortal(n){let t;if(n.viewContainerRef){let i=n.injector||n.viewContainerRef.injector,r=i.get(du,null,{optional:!0})||void 0;t=n.viewContainerRef.createComponent(n.component,{index:n.viewContainerRef.length,injector:i,ngModuleRef:r,projectableNodes:n.projectableNodes||void 0,bindings:n.bindings||void 0}),this.setDisposeFn(()=>t.destroy())}else{let i=this._appRef,r=n.injector||this._defaultInjector||ce.NULL,o=r.get(yt,i.injector);t=io(n.component,{elementInjector:r,environmentInjector:o,projectableNodes:n.projectableNodes||void 0,bindings:n.bindings||void 0}),i.attachView(t.hostView),this.setDisposeFn(()=>{i.viewCount>0&&i.detachView(t.hostView),t.destroy()})}return this.outletElement.appendChild(this._getComponentRootNode(t)),this._attachedPortal=n,t}attachTemplatePortal(n){let t=n.viewContainerRef,i=t.createEmbeddedView(n.templateRef,n.context,{injector:n.injector});return i.rootNodes.forEach(r=>this.outletElement.appendChild(r)),i.detectChanges(),this.setDisposeFn(()=>{let r=t.indexOf(i);r!==-1&&t.remove(r)}),this._attachedPortal=n,i}attachDomPortal=n=>{let t=n.element;t.parentNode;let i=this.outletElement.ownerDocument.createComment("dom-portal");t.parentNode.insertBefore(i,t),this.outletElement.appendChild(t),this._attachedPortal=n,super.setDisposeFn(()=>{i.parentNode&&i.parentNode.replaceChild(t,i)})};dispose(){super.dispose(),this.outletElement.remove()}_getComponentRootNode(n){return n.hostView.rootNodes[0]}},aX=(()=>{class e extends Kn{constructor(){let t=u(Nn),i=u(It);super(t,i)}static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["","cdkPortal",""]],exportAs:["cdkPortal"],features:[ze]})}return e})(),sX=(()=>{class e extends jd{_moduleRef=u(du,{optional:!0});_document=u(ge);_viewContainerRef=u(It);_isInitialized=!1;_attachedRef=null;constructor(){super()}get portal(){return this._attachedPortal}set portal(t){this.hasAttached()&&!t&&!this._isInitialized||(this.hasAttached()&&super.detach(),t&&super.attach(t),this._attachedPortal=t||null)}attached=new pe;get attachedRef(){return this._attachedRef}ngOnInit(){this._isInitialized=!0}ngOnDestroy(){super.dispose(),this._attachedRef=this._attachedPortal=null}attachComponentPortal(t){t.setAttachedHost(this);let i=t.viewContainerRef!=null?t.viewContainerRef:this._viewContainerRef,r=i.createComponent(t.component,{index:i.length,injector:t.injector||i.injector,projectableNodes:t.projectableNodes||void 0,ngModuleRef:this._moduleRef||void 0,bindings:t.bindings||void 0});return i!==this._viewContainerRef&&this._getRootNode().appendChild(r.hostView.rootNodes[0]),super.setDisposeFn(()=>r.destroy()),this._attachedPortal=t,this._attachedRef=r,this.attached.emit(r),r}attachTemplatePortal(t){t.setAttachedHost(this);let i=this._viewContainerRef.createEmbeddedView(t.templateRef,t.context,{injector:t.injector});return super.setDisposeFn(()=>this._viewContainerRef.clear()),this._attachedPortal=t,this._attachedRef=i,this.attached.emit(i),i}attachDomPortal=t=>{let i=t.element;i.parentNode;let r=this._document.createComment("dom-portal");t.setAttachedHost(this),i.parentNode.insertBefore(r,i),this._getRootNode().appendChild(i),this._attachedPortal=t,super.setDisposeFn(()=>{r.parentNode&&r.parentNode.replaceChild(i,r)})};_getRootNode(){let t=this._viewContainerRef.element.nativeElement;return t.nodeType===t.ELEMENT_NODE?t:t.parentNode}static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["","cdkPortalOutlet",""]],inputs:{portal:[0,"cdkPortalOutlet","portal"]},outputs:{attached:"attached"},exportAs:["cdkPortalOutlet"],features:[ze]})}return e})(),tD=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({})}return e})();var nD=kd();function lD(e){return new Bd(e.get($r),e.get(ge))}var Bd=class{_viewportRuler;_previousHTMLStyles={top:"",left:""};_previousScrollPosition;_isEnabled=!1;_document;constructor(n,t){this._viewportRuler=n,this._document=t}attach(){}enable(){if(this._canBeEnabled()){let n=this._document.documentElement;this._previousScrollPosition=this._viewportRuler.getViewportScrollPosition(),this._previousHTMLStyles.left=n.style.left||"",this._previousHTMLStyles.top=n.style.top||"",n.style.left=it(-this._previousScrollPosition.left),n.style.top=it(-this._previousScrollPosition.top),n.classList.add("cdk-global-scrollblock"),this._isEnabled=!0}}disable(){if(this._isEnabled){let n=this._document.documentElement,t=this._document.body,i=n.style,r=t.style,o=i.scrollBehavior||"",a=r.scrollBehavior||"";this._isEnabled=!1,i.left=this._previousHTMLStyles.left,i.top=this._previousHTMLStyles.top,n.classList.remove("cdk-global-scrollblock"),nD&&(i.scrollBehavior=r.scrollBehavior="auto"),window.scroll(this._previousScrollPosition.left,this._previousScrollPosition.top),nD&&(i.scrollBehavior=o,r.scrollBehavior=a)}}_canBeEnabled(){if(this._document.documentElement.classList.contains("cdk-global-scrollblock")||this._isEnabled)return!1;let t=this._document.documentElement,i=this._viewportRuler.getViewportSize();return t.scrollHeight>i.height||t.scrollWidth>i.width}};function dD(e,n){return new Vd(e.get(Xi),e.get(re),e.get($r),n)}var Vd=class{_scrollDispatcher;_ngZone;_viewportRuler;_config;_scrollSubscription=null;_overlayRef;_initialScrollPosition;constructor(n,t,i,r){this._scrollDispatcher=n,this._ngZone=t,this._viewportRuler=i,this._config=r}attach(n){this._overlayRef,this._overlayRef=n}enable(){if(this._scrollSubscription)return;let n=this._scrollDispatcher.scrolled(0).pipe(We(t=>!t||!this._overlayRef.overlayElement.contains(t.getElementRef().nativeElement)));this._config&&this._config.threshold&&this._config.threshold>1?(this._initialScrollPosition=this._viewportRuler.getViewportScrollPosition().top,this._scrollSubscription=n.subscribe(()=>{let t=this._viewportRuler.getViewportScrollPosition().top;Math.abs(t-this._initialScrollPosition)>this._config.threshold?this._detach():this._overlayRef.updatePosition()})):this._scrollSubscription=n.subscribe(this._detach)}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}_detach=()=>{this.disable(),this._overlayRef.hasAttached()&&this._ngZone.run(()=>this._overlayRef.detach())}};var ks=class{enable(){}disable(){}attach(){}};function of(e,n){return n.some(t=>{let i=e.bottom<t.top,r=e.top>t.bottom,o=e.right<t.left,a=e.left>t.right;return i||r||o||a})}function iD(e,n){return n.some(t=>{let i=e.top<t.top,r=e.bottom>t.bottom,o=e.left<t.left,a=e.right>t.right;return i||r||o||a})}function Vr(e,n){return new Ud(e.get(Xi),e.get($r),e.get(re),n)}var Ud=class{_scrollDispatcher;_viewportRuler;_ngZone;_config;_scrollSubscription=null;_overlayRef;constructor(n,t,i,r){this._scrollDispatcher=n,this._viewportRuler=t,this._ngZone=i,this._config=r}attach(n){this._overlayRef,this._overlayRef=n}enable(){if(!this._scrollSubscription){let n=this._config?this._config.scrollThrottle:0;this._scrollSubscription=this._scrollDispatcher.scrolled(n).subscribe(()=>{if(this._overlayRef.updatePosition(),this._config&&this._config.autoClose){let t=this._overlayRef.overlayElement.getBoundingClientRect(),{width:i,height:r}=this._viewportRuler.getViewportSize();of(t,[{width:i,height:r,bottom:r,right:i,top:0,left:0}])&&(this.disable(),this._ngZone.run(()=>this._overlayRef.detach()))}})}}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}},uD=(()=>{class e{_injector=u(ce);constructor(){}noop=()=>new ks;close=t=>dD(this._injector,t);block=()=>lD(this._injector);reposition=t=>Vr(this._injector,t);static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),Br=class{positionStrategy;scrollStrategy=new ks;panelClass="";hasBackdrop=!1;backdropClass="cdk-overlay-dark-backdrop";disableAnimations;width;height;minWidth;minHeight;maxWidth;maxHeight;direction;disposeOnNavigation=!1;usePopover;eventPredicate;constructor(n){if(n){let t=Object.keys(n);for(let i of t)n[i]!==void 0&&(this[i]=n[i])}}};var Hd=class{connectionPair;scrollableViewProperties;constructor(n,t){this.connectionPair=n,this.scrollableViewProperties=t}};var pD=(()=>{class e{_attachedOverlays=[];_document=u(ge);_isAttached=!1;constructor(){}ngOnDestroy(){this.detach()}add(t){this.remove(t),this._attachedOverlays.push(t)}remove(t){let i=this._attachedOverlays.indexOf(t);i>-1&&this._attachedOverlays.splice(i,1),this._attachedOverlays.length===0&&this.detach()}canReceiveEvent(t,i,r){return r.observers.length<1?!1:t.eventPredicate?t.eventPredicate(i):!0}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),mD=(()=>{class e extends pD{_ngZone=u(re);_renderer=u(yn).createRenderer(null,null);_cleanupKeydown;add(t){super.add(t),this._isAttached||(this._ngZone.runOutsideAngular(()=>{this._cleanupKeydown=this._renderer.listen("body","keydown",this._keydownListener)}),this._isAttached=!0)}detach(){this._isAttached&&(this._cleanupKeydown?.(),this._isAttached=!1)}_keydownListener=t=>{let i=this._attachedOverlays;for(let r=i.length-1;r>-1;r--){let o=i[r];if(this.canReceiveEvent(o,t,o._keydownEvents)){this._ngZone.run(()=>o._keydownEvents.next(t));break}}};static \u0275fac=(()=>{let t;return function(r){return(t||(t=st(e)))(r||e)}})();static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),hD=(()=>{class e extends pD{_platform=u(Ve);_ngZone=u(re);_renderer=u(yn).createRenderer(null,null);_cursorOriginalValue;_cursorStyleIsSet=!1;_pointerDownEventTarget=null;_cleanups;add(t){if(super.add(t),!this._isAttached){let i=this._document.body,r={capture:!0},o=this._renderer;this._cleanups=this._ngZone.runOutsideAngular(()=>[o.listen(i,"pointerdown",this._pointerDownListener,r),o.listen(i,"click",this._clickListener,r),o.listen(i,"auxclick",this._clickListener,r),o.listen(i,"contextmenu",this._clickListener,r)]),this._platform.IOS&&!this._cursorStyleIsSet&&(this._cursorOriginalValue=i.style.cursor,i.style.cursor="pointer",this._cursorStyleIsSet=!0),this._isAttached=!0}}detach(){this._isAttached&&(this._cleanups?.forEach(t=>t()),this._cleanups=void 0,this._platform.IOS&&this._cursorStyleIsSet&&(this._document.body.style.cursor=this._cursorOriginalValue,this._cursorStyleIsSet=!1),this._isAttached=!1)}_pointerDownListener=t=>{this._pointerDownEventTarget=zt(t)};_clickListener=t=>{let i=zt(t),r=t.type==="click"&&this._pointerDownEventTarget?this._pointerDownEventTarget:i;this._pointerDownEventTarget=null;let o=this._attachedOverlays.slice();for(let a=o.length-1;a>-1;a--){let s=o[a],c=s._outsidePointerEvents;if(!(!s.hasAttached()||!this.canReceiveEvent(s,t,c))){if(rD(s.overlayElement,i)||rD(s.overlayElement,r))break;this._ngZone?this._ngZone.run(()=>c.next(t)):c.next(t)}}};static \u0275fac=(()=>{let t;return function(r){return(t||(t=st(e)))(r||e)}})();static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();function rD(e,n){let t=typeof ShadowRoot<"u"&&ShadowRoot,i=n;for(;i;){if(i===e)return!0;i=t&&i instanceof ShadowRoot?i.host:i.parentNode}return!1}var fD=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["ng-component"]],hostAttrs:["cdk-overlay-style-loader",""],decls:0,vars:0,template:function(i,r){},styles:[`.cdk-overlay-container, .cdk-global-overlay-wrapper {
  pointer-events: none;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
}

.cdk-overlay-container {
  position: fixed;
}
@layer cdk-overlay {
  .cdk-overlay-container {
    z-index: 1000;
  }
}
.cdk-overlay-container:empty {
  display: none;
}

.cdk-global-overlay-wrapper {
  display: flex;
  position: absolute;
}
@layer cdk-overlay {
  .cdk-global-overlay-wrapper {
    z-index: 1000;
  }
}

.cdk-overlay-pane {
  position: absolute;
  pointer-events: auto;
  box-sizing: border-box;
  display: flex;
  max-width: 100%;
  max-height: 100%;
}
@layer cdk-overlay {
  .cdk-overlay-pane {
    z-index: 1000;
  }
}

.cdk-overlay-backdrop {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  pointer-events: auto;
  -webkit-tap-highlight-color: transparent;
  opacity: 0;
  touch-action: manipulation;
}
@layer cdk-overlay {
  .cdk-overlay-backdrop {
    z-index: 1000;
    transition: opacity 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
  }
}
@media (prefers-reduced-motion) {
  .cdk-overlay-backdrop {
    transition-duration: 1ms;
  }
}

.cdk-overlay-backdrop-showing {
  opacity: 1;
}
@media (forced-colors: active) {
  .cdk-overlay-backdrop-showing {
    opacity: 0.6;
  }
}

@layer cdk-overlay {
  .cdk-overlay-dark-backdrop {
    background: rgba(0, 0, 0, 0.32);
  }
}

.cdk-overlay-transparent-backdrop {
  transition: visibility 1ms linear, opacity 1ms linear;
  visibility: hidden;
  opacity: 1;
}
.cdk-overlay-transparent-backdrop.cdk-overlay-backdrop-showing, .cdk-high-contrast-active .cdk-overlay-transparent-backdrop {
  opacity: 0;
  visibility: visible;
}

.cdk-overlay-backdrop-noop-animation {
  transition: none;
}

.cdk-overlay-connected-position-bounding-box {
  position: absolute;
  display: flex;
  flex-direction: column;
  min-width: 1px;
  min-height: 1px;
}
@layer cdk-overlay {
  .cdk-overlay-connected-position-bounding-box {
    z-index: 1000;
  }
}

.cdk-global-scrollblock {
  position: fixed;
  width: 100%;
  overflow-y: scroll;
}

.cdk-overlay-popover {
  background: none;
  border: none;
  padding: 0;
  outline: 0;
  overflow: visible;
  position: fixed;
  pointer-events: none;
  white-space: normal;
  color: inherit;
  text-decoration: none;
  width: 100%;
  height: 100%;
  inset: auto;
  top: 0;
  left: 0;
}
.cdk-overlay-popover::backdrop {
  display: none;
}
.cdk-overlay-popover .cdk-overlay-backdrop {
  position: fixed;
  z-index: auto;
}
`],encapsulation:2,changeDetection:0})}return e})(),cf=(()=>{class e{_platform=u(Ve);_containerElement;_document=u(ge);_styleLoader=u(rt);constructor(){}ngOnDestroy(){this._containerElement?.remove()}getContainerElement(){return this._loadStyles(),this._containerElement||this._createContainer(),this._containerElement}_createContainer(){let t="cdk-overlay-container";if(this._platform.isBrowser||Uh()){let r=this._document.querySelectorAll(`.${t}[platform="server"], .${t}[platform="test"]`);for(let o=0;o<r.length;o++)r[o].remove()}let i=this._document.createElement("div");i.classList.add(t),Uh()?i.setAttribute("platform","test"):this._platform.isBrowser||i.setAttribute("platform","server"),this._document.body.appendChild(i),this._containerElement=i}_loadStyles(){this._styleLoader.load(fD)}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),af=class{_renderer;_ngZone;element;_cleanupClick;_cleanupTransitionEnd;_fallbackTimeout;constructor(n,t,i,r){this._renderer=t,this._ngZone=i,this.element=n.createElement("div"),this.element.classList.add("cdk-overlay-backdrop"),this._cleanupClick=t.listen(this.element,"click",r)}detach(){this._ngZone.runOutsideAngular(()=>{let n=this.element;clearTimeout(this._fallbackTimeout),this._cleanupTransitionEnd?.(),this._cleanupTransitionEnd=this._renderer.listen(n,"transitionend",this.dispose),this._fallbackTimeout=setTimeout(this.dispose,500),n.style.pointerEvents="none",n.classList.remove("cdk-overlay-backdrop-showing")})}dispose=()=>{clearTimeout(this._fallbackTimeout),this._cleanupClick?.(),this._cleanupTransitionEnd?.(),this._cleanupClick=this._cleanupTransitionEnd=this._fallbackTimeout=void 0,this.element.remove()}};function lf(e){return e&&e.nodeType===1}var Zd=class{_portalOutlet;_host;_pane;_config;_ngZone;_keyboardDispatcher;_document;_location;_outsideClickDispatcher;_animationsDisabled;_injector;_renderer;_backdropClick=new U;_attachments=new U;_detachments=new U;_positionStrategy;_scrollStrategy;_locationChanges=at.EMPTY;_backdropRef=null;_detachContentMutationObserver;_detachContentAfterRenderRef;_disposed=!1;_previousHostParent;_keydownEvents=new U;_outsidePointerEvents=new U;_afterNextRenderRef;constructor(n,t,i,r,o,a,s,c,l,d=!1,p,f){this._portalOutlet=n,this._host=t,this._pane=i,this._config=r,this._ngZone=o,this._keyboardDispatcher=a,this._document=s,this._location=c,this._outsideClickDispatcher=l,this._animationsDisabled=d,this._injector=p,this._renderer=f,r.scrollStrategy&&(this._scrollStrategy=r.scrollStrategy,this._scrollStrategy.attach(this)),this._positionStrategy=r.positionStrategy}get overlayElement(){return this._pane}get backdropElement(){return this._backdropRef?.element||null}get hostElement(){return this._host}get eventPredicate(){return this._config?.eventPredicate||null}attach(n){if(this._disposed)return null;this._attachHost();let t=this._portalOutlet.attach(n);return this._positionStrategy?.attach(this),this._updateStackingOrder(),this._updateElementSize(),this._updateElementDirection(),this._scrollStrategy&&this._scrollStrategy.enable(),this._afterNextRenderRef?.destroy(),this._afterNextRenderRef=Et(()=>{this.hasAttached()&&this.updatePosition()},{injector:this._injector}),this._togglePointerEvents(!0),this._config.hasBackdrop&&this._attachBackdrop(),this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!0),this._attachments.next(),this._completeDetachContent(),this._keyboardDispatcher.add(this),this._config.disposeOnNavigation&&(this._locationChanges=this._location.subscribe(()=>this.dispose())),this._outsideClickDispatcher.add(this),typeof t?.onDestroy=="function"&&t.onDestroy(()=>{this.hasAttached()&&this._ngZone.runOutsideAngular(()=>Promise.resolve().then(()=>this.detach()))}),t}detach(){if(!this.hasAttached())return;this.detachBackdrop(),this._togglePointerEvents(!1),this._positionStrategy&&this._positionStrategy.detach&&this._positionStrategy.detach(),this._scrollStrategy&&this._scrollStrategy.disable();let n=this._portalOutlet.detach();return this._detachments.next(),this._completeDetachContent(),this._keyboardDispatcher.remove(this),this._detachContentWhenEmpty(),this._locationChanges.unsubscribe(),this._outsideClickDispatcher.remove(this),n}dispose(){if(this._disposed)return;let n=this.hasAttached();this._positionStrategy&&this._positionStrategy.dispose(),this._disposeScrollStrategy(),this._backdropRef?.dispose(),this._locationChanges.unsubscribe(),this._keyboardDispatcher.remove(this),this._portalOutlet.dispose(),this._attachments.complete(),this._backdropClick.complete(),this._keydownEvents.complete(),this._outsidePointerEvents.complete(),this._outsideClickDispatcher.remove(this),this._host?.remove(),this._afterNextRenderRef?.destroy(),this._previousHostParent=this._pane=this._host=this._backdropRef=null,n&&this._detachments.next(),this._detachments.complete(),this._completeDetachContent(),this._disposed=!0}hasAttached(){return this._portalOutlet.hasAttached()}backdropClick(){return this._backdropClick}attachments(){return this._attachments}detachments(){return this._detachments}keydownEvents(){return this._keydownEvents}outsidePointerEvents(){return this._outsidePointerEvents}getConfig(){return this._config}updatePosition(){this._positionStrategy&&this._positionStrategy.apply()}updatePositionStrategy(n){n!==this._positionStrategy&&(this._positionStrategy&&this._positionStrategy.dispose(),this._positionStrategy=n,this.hasAttached()&&(n.attach(this),this.updatePosition()))}updateSize(n){this._config=m(m({},this._config),n),this._updateElementSize()}setDirection(n){this._config=S(m({},this._config),{direction:n}),this._updateElementDirection()}addPanelClass(n){this._pane&&this._toggleClasses(this._pane,n,!0)}removePanelClass(n){this._pane&&this._toggleClasses(this._pane,n,!1)}getDirection(){let n=this._config.direction;return n?typeof n=="string"?n:n.value:"ltr"}updateScrollStrategy(n){n!==this._scrollStrategy&&(this._disposeScrollStrategy(),this._scrollStrategy=n,this.hasAttached()&&(n.attach(this),n.enable()))}_updateElementDirection(){this._host.setAttribute("dir",this.getDirection())}_updateElementSize(){if(!this._pane)return;let n=this._pane.style;n.width=it(this._config.width),n.height=it(this._config.height),n.minWidth=it(this._config.minWidth),n.minHeight=it(this._config.minHeight),n.maxWidth=it(this._config.maxWidth),n.maxHeight=it(this._config.maxHeight)}_togglePointerEvents(n){this._pane.style.pointerEvents=n?"":"none"}_attachHost(){if(!this._host.parentElement){let n=this._config.usePopover?this._positionStrategy?.getPopoverInsertionPoint?.():null;lf(n)?n.after(this._host):n?.type==="parent"?n.element.appendChild(this._host):this._previousHostParent?.appendChild(this._host)}if(this._config.usePopover)try{this._host.showPopover()}catch{}}_attachBackdrop(){let n="cdk-overlay-backdrop-showing";this._backdropRef?.dispose(),this._backdropRef=new af(this._document,this._renderer,this._ngZone,t=>{this._backdropClick.next(t)}),this._animationsDisabled&&this._backdropRef.element.classList.add("cdk-overlay-backdrop-noop-animation"),this._config.backdropClass&&this._toggleClasses(this._backdropRef.element,this._config.backdropClass,!0),this._config.usePopover?this._host.prepend(this._backdropRef.element):this._host.parentElement.insertBefore(this._backdropRef.element,this._host),!this._animationsDisabled&&typeof requestAnimationFrame<"u"?this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>this._backdropRef?.element.classList.add(n))}):this._backdropRef.element.classList.add(n)}_updateStackingOrder(){!this._config.usePopover&&this._host.nextSibling&&this._host.parentNode.appendChild(this._host)}detachBackdrop(){this._animationsDisabled?(this._backdropRef?.dispose(),this._backdropRef=null):this._backdropRef?.detach()}_toggleClasses(n,t,i){let r=wn(t||[]).filter(o=>!!o);r.length&&(i?n.classList.add(...r):n.classList.remove(...r))}_detachContentWhenEmpty(){let n=!1;try{this._detachContentAfterRenderRef=Et(()=>{n=!0,this._detachContent()},{injector:this._injector})}catch(t){if(n)throw t;this._detachContent()}globalThis.MutationObserver&&this._pane&&(this._detachContentMutationObserver||=new globalThis.MutationObserver(()=>{this._detachContent()}),this._detachContentMutationObserver.observe(this._pane,{childList:!0}))}_detachContent(){(!this._pane||!this._host||this._pane.children.length===0)&&(this._pane&&this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!1),this._host&&this._host.parentElement&&(this._previousHostParent=this._host.parentElement,this._host.remove()),this._completeDetachContent())}_completeDetachContent(){this._detachContentAfterRenderRef?.destroy(),this._detachContentAfterRenderRef=void 0,this._detachContentMutationObserver?.disconnect()}_disposeScrollStrategy(){let n=this._scrollStrategy;n?.disable(),n?.detach?.()}},oD="cdk-overlay-connected-position-bounding-box",mL=/([A-Za-z%]+)$/;function Ur(e,n){return new Gd(n,e.get($r),e.get(ge),e.get(Ve),e.get(cf))}var Gd=class{_viewportRuler;_document;_platform;_overlayContainer;_overlayRef;_isInitialRender=!1;_lastBoundingBoxSize={width:0,height:0};_isPushed=!1;_canPush=!0;_growAfterOpen=!1;_hasFlexibleDimensions=!0;_positionLocked=!1;_originRect;_overlayRect;_viewportRect;_containerRect;_viewportMargin=0;_scrollables=[];_preferredPositions=[];_origin;_pane;_isDisposed=!1;_boundingBox=null;_lastPosition=null;_lastScrollVisibility=null;_positionChanges=new U;_resizeSubscription=at.EMPTY;_offsetX=0;_offsetY=0;_transformOriginSelector;_appliedPanelClasses=[];_previousPushAmount=null;_popoverLocation="global";positionChanges=this._positionChanges;get positions(){return this._preferredPositions}constructor(n,t,i,r,o){this._viewportRuler=t,this._document=i,this._platform=r,this._overlayContainer=o,this.setOrigin(n)}attach(n){this._overlayRef&&this._overlayRef,this._validatePositions(),n.hostElement.classList.add(oD),this._overlayRef=n,this._boundingBox=n.hostElement,this._pane=n.overlayElement,this._isDisposed=!1,this._isInitialRender=!0,this._lastPosition=null,this._resizeSubscription.unsubscribe(),this._resizeSubscription=this._viewportRuler.change().subscribe(()=>{this._isInitialRender=!0,this.apply()})}apply(){if(this._isDisposed||!this._platform.isBrowser)return;if(!this._isInitialRender&&this._positionLocked&&this._lastPosition){this.reapplyLastPosition();return}this._clearPanelClasses(),this._resetOverlayElementStyles(),this._resetBoundingBoxStyles(),this._viewportRect=this._getNarrowedViewportRect(),this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._containerRect=this._getContainerRect();let n=this._originRect,t=this._overlayRect,i=this._viewportRect,r=this._containerRect,o=[],a;for(let s of this._preferredPositions){let c=this._getOriginPoint(n,r,s),l=this._getOverlayPoint(c,t,s),d=this._getOverlayFit(l,t,i,s);if(d.isCompletelyWithinViewport){this._isPushed=!1,this._applyPosition(s,c);return}if(this._canFitWithFlexibleDimensions(d,l,i)){o.push({position:s,origin:c,overlayRect:t,boundingBoxRect:this._calculateBoundingBoxRect(c,s)});continue}(!a||a.overlayFit.visibleArea<d.visibleArea)&&(a={overlayFit:d,overlayPoint:l,originPoint:c,position:s,overlayRect:t})}if(o.length){let s=null,c=-1;for(let l of o){let d=l.boundingBoxRect.width*l.boundingBoxRect.height*(l.position.weight||1);d>c&&(c=d,s=l)}this._isPushed=!1,this._applyPosition(s.position,s.origin);return}if(this._canPush){this._isPushed=!0,this._applyPosition(a.position,a.originPoint);return}this._applyPosition(a.position,a.originPoint)}detach(){this._clearPanelClasses(),this._lastPosition=null,this._previousPushAmount=null,this._resizeSubscription.unsubscribe()}dispose(){this._isDisposed||(this._boundingBox&&jr(this._boundingBox.style,{top:"",left:"",right:"",bottom:"",height:"",width:"",alignItems:"",justifyContent:""}),this._pane&&this._resetOverlayElementStyles(),this._overlayRef&&this._overlayRef.hostElement.classList.remove(oD),this.detach(),this._positionChanges.complete(),this._overlayRef=this._boundingBox=null,this._isDisposed=!0)}reapplyLastPosition(){if(this._isDisposed||!this._platform.isBrowser)return;let n=this._lastPosition;n?(this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._viewportRect=this._getNarrowedViewportRect(),this._containerRect=this._getContainerRect(),this._applyPosition(n,this._getOriginPoint(this._originRect,this._containerRect,n))):this.apply()}withScrollableContainers(n){return this._scrollables=n,this}withPositions(n){return this._preferredPositions=n,n.indexOf(this._lastPosition)===-1&&(this._lastPosition=null),this._validatePositions(),this}withViewportMargin(n){return this._viewportMargin=n,this}withFlexibleDimensions(n=!0){return this._hasFlexibleDimensions=n,this}withGrowAfterOpen(n=!0){return this._growAfterOpen=n,this}withPush(n=!0){return this._canPush=n,this}withLockedPosition(n=!0){return this._positionLocked=n,this}setOrigin(n){return this._origin=n,this}withDefaultOffsetX(n){return this._offsetX=n,this}withDefaultOffsetY(n){return this._offsetY=n,this}withTransformOriginOn(n){return this._transformOriginSelector=n,this}withPopoverLocation(n){return this._popoverLocation=n,this}getPopoverInsertionPoint(){return this._popoverLocation==="global"?null:this._popoverLocation!=="inline"?this._popoverLocation:this._origin instanceof Z?this._origin.nativeElement:lf(this._origin)?this._origin:null}_getOriginPoint(n,t,i){let r;if(i.originX=="center")r=n.left+n.width/2;else{let a=this._isRtl()?n.right:n.left,s=this._isRtl()?n.left:n.right;r=i.originX=="start"?a:s}t.left<0&&(r-=t.left);let o;return i.originY=="center"?o=n.top+n.height/2:o=i.originY=="top"?n.top:n.bottom,t.top<0&&(o-=t.top),{x:r,y:o}}_getOverlayPoint(n,t,i){let r;i.overlayX=="center"?r=-t.width/2:i.overlayX==="start"?r=this._isRtl()?-t.width:0:r=this._isRtl()?0:-t.width;let o;return i.overlayY=="center"?o=-t.height/2:o=i.overlayY=="top"?0:-t.height,{x:n.x+r,y:n.y+o}}_getOverlayFit(n,t,i,r){let o=sD(t),{x:a,y:s}=n,c=this._getOffset(r,"x"),l=this._getOffset(r,"y");c&&(a+=c),l&&(s+=l);let d=0-a,p=a+o.width-i.width,f=0-s,h=s+o.height-i.height,g=this._subtractOverflows(o.width,d,p),v=this._subtractOverflows(o.height,f,h),y=g*v;return{visibleArea:y,isCompletelyWithinViewport:o.width*o.height===y,fitsInViewportVertically:v===o.height,fitsInViewportHorizontally:g==o.width}}_canFitWithFlexibleDimensions(n,t,i){if(this._hasFlexibleDimensions){let r=i.bottom-t.y,o=i.right-t.x,a=aD(this._overlayRef.getConfig().minHeight),s=aD(this._overlayRef.getConfig().minWidth),c=n.fitsInViewportVertically||a!=null&&a<=r,l=n.fitsInViewportHorizontally||s!=null&&s<=o;return c&&l}return!1}_pushOverlayOnScreen(n,t,i){if(this._previousPushAmount&&this._positionLocked)return{x:n.x+this._previousPushAmount.x,y:n.y+this._previousPushAmount.y};let r=sD(t),o=this._viewportRect,a=Math.max(n.x+r.width-o.width,0),s=Math.max(n.y+r.height-o.height,0),c=Math.max(o.top-i.top-n.y,0),l=Math.max(o.left-i.left-n.x,0),d=0,p=0;return r.width<=o.width?d=l||-a:d=n.x<this._getViewportMarginStart()?o.left-i.left-n.x:0,r.height<=o.height?p=c||-s:p=n.y<this._getViewportMarginTop()?o.top-i.top-n.y:0,this._previousPushAmount={x:d,y:p},{x:n.x+d,y:n.y+p}}_applyPosition(n,t){if(this._setTransformOrigin(n),this._setOverlayElementStyles(t,n),this._setBoundingBoxStyles(t,n),n.panelClass&&this._addPanelClasses(n.panelClass),this._positionChanges.observers.length){let i=this._getScrollVisibility();if(n!==this._lastPosition||!this._lastScrollVisibility||!hL(this._lastScrollVisibility,i)){let r=new Hd(n,i);this._positionChanges.next(r)}this._lastScrollVisibility=i}this._lastPosition=n,this._isInitialRender=!1}_setTransformOrigin(n){if(!this._transformOriginSelector)return;let t=this._boundingBox.querySelectorAll(this._transformOriginSelector),i,r=n.overlayY;n.overlayX==="center"?i="center":this._isRtl()?i=n.overlayX==="start"?"right":"left":i=n.overlayX==="start"?"left":"right";for(let o=0;o<t.length;o++)t[o].style.transformOrigin=`${i} ${r}`}_calculateBoundingBoxRect(n,t){let i=this._viewportRect,r=this._isRtl(),o,a,s;if(t.overlayY==="top")a=n.y,o=i.height-a+this._getViewportMarginBottom();else if(t.overlayY==="bottom")s=i.height-n.y+this._getViewportMarginTop()+this._getViewportMarginBottom(),o=i.height-s+this._getViewportMarginTop();else{let h=Math.min(i.bottom-n.y+i.top,n.y),g=this._lastBoundingBoxSize.height;o=h*2,a=n.y-h,o>g&&!this._isInitialRender&&!this._growAfterOpen&&(a=n.y-g/2)}let c=t.overlayX==="start"&&!r||t.overlayX==="end"&&r,l=t.overlayX==="end"&&!r||t.overlayX==="start"&&r,d,p,f;if(l)f=i.width-n.x+this._getViewportMarginStart()+this._getViewportMarginEnd(),d=n.x-this._getViewportMarginStart();else if(c)p=n.x,d=i.right-n.x-this._getViewportMarginEnd();else{let h=Math.min(i.right-n.x+i.left,n.x),g=this._lastBoundingBoxSize.width;d=h*2,p=n.x-h,d>g&&!this._isInitialRender&&!this._growAfterOpen&&(p=n.x-g/2)}return{top:a,left:p,bottom:s,right:f,width:d,height:o}}_setBoundingBoxStyles(n,t){let i=this._calculateBoundingBoxRect(n,t);!this._isInitialRender&&!this._growAfterOpen&&(i.height=Math.min(i.height,this._lastBoundingBoxSize.height),i.width=Math.min(i.width,this._lastBoundingBoxSize.width));let r={};if(this._hasExactPosition())r.top=r.left="0",r.bottom=r.right="auto",r.maxHeight=r.maxWidth="",r.width=r.height="100%";else{let o=this._overlayRef.getConfig().maxHeight,a=this._overlayRef.getConfig().maxWidth;r.width=it(i.width),r.height=it(i.height),r.top=it(i.top)||"auto",r.bottom=it(i.bottom)||"auto",r.left=it(i.left)||"auto",r.right=it(i.right)||"auto",t.overlayX==="center"?r.alignItems="center":r.alignItems=t.overlayX==="end"?"flex-end":"flex-start",t.overlayY==="center"?r.justifyContent="center":r.justifyContent=t.overlayY==="bottom"?"flex-end":"flex-start",o&&(r.maxHeight=it(o)),a&&(r.maxWidth=it(a))}this._lastBoundingBoxSize=i,jr(this._boundingBox.style,r)}_resetBoundingBoxStyles(){jr(this._boundingBox.style,{top:"0",left:"0",right:"0",bottom:"0",height:"",width:"",alignItems:"",justifyContent:""})}_resetOverlayElementStyles(){jr(this._pane.style,{top:"",left:"",bottom:"",right:"",position:"",transform:""})}_setOverlayElementStyles(n,t){let i={},r=this._hasExactPosition(),o=this._hasFlexibleDimensions,a=this._overlayRef.getConfig();if(r){let d=this._viewportRuler.getViewportScrollPosition();jr(i,this._getExactOverlayY(t,n,d)),jr(i,this._getExactOverlayX(t,n,d))}else i.position="static";let s="",c=this._getOffset(t,"x"),l=this._getOffset(t,"y");c&&(s+=`translateX(${c}px) `),l&&(s+=`translateY(${l}px)`),i.transform=s.trim(),a.maxHeight&&(r?i.maxHeight=it(a.maxHeight):o&&(i.maxHeight="")),a.maxWidth&&(r?i.maxWidth=it(a.maxWidth):o&&(i.maxWidth="")),jr(this._pane.style,i)}_getExactOverlayY(n,t,i){let r={top:"",bottom:""},o=this._getOverlayPoint(t,this._overlayRect,n);if(this._isPushed&&(o=this._pushOverlayOnScreen(o,this._overlayRect,i)),n.overlayY==="bottom"){let a=this._document.documentElement.clientHeight;r.bottom=`${a-(o.y+this._overlayRect.height)}px`}else r.top=it(o.y);return r}_getExactOverlayX(n,t,i){let r={left:"",right:""},o=this._getOverlayPoint(t,this._overlayRect,n);this._isPushed&&(o=this._pushOverlayOnScreen(o,this._overlayRect,i));let a;if(this._isRtl()?a=n.overlayX==="end"?"left":"right":a=n.overlayX==="end"?"right":"left",a==="right"){let s=this._document.documentElement.clientWidth;r.right=`${s-(o.x+this._overlayRect.width)}px`}else r.left=it(o.x);return r}_getScrollVisibility(){let n=this._getOriginRect(),t=this._pane.getBoundingClientRect(),i=this._scrollables.map(r=>r.getElementRef().nativeElement.getBoundingClientRect());return{isOriginClipped:iD(n,i),isOriginOutsideView:of(n,i),isOverlayClipped:iD(t,i),isOverlayOutsideView:of(t,i)}}_subtractOverflows(n,...t){return t.reduce((i,r)=>i-Math.max(r,0),n)}_getNarrowedViewportRect(){let n=this._document.documentElement.clientWidth,t=this._document.documentElement.clientHeight,i=this._viewportRuler.getViewportScrollPosition();return{top:i.top+this._getViewportMarginTop(),left:i.left+this._getViewportMarginStart(),right:i.left+n-this._getViewportMarginEnd(),bottom:i.top+t-this._getViewportMarginBottom(),width:n-this._getViewportMarginStart()-this._getViewportMarginEnd(),height:t-this._getViewportMarginTop()-this._getViewportMarginBottom()}}_isRtl(){return this._overlayRef.getDirection()==="rtl"}_hasExactPosition(){return!this._hasFlexibleDimensions||this._isPushed}_getOffset(n,t){return t==="x"?n.offsetX==null?this._offsetX:n.offsetX:n.offsetY==null?this._offsetY:n.offsetY}_validatePositions(){}_addPanelClasses(n){this._pane&&wn(n).forEach(t=>{t!==""&&this._appliedPanelClasses.indexOf(t)===-1&&(this._appliedPanelClasses.push(t),this._pane.classList.add(t))})}_clearPanelClasses(){this._pane&&(this._appliedPanelClasses.forEach(n=>{this._pane.classList.remove(n)}),this._appliedPanelClasses=[])}_getViewportMarginStart(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.start??0}_getViewportMarginEnd(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.end??0}_getViewportMarginTop(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.top??0}_getViewportMarginBottom(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.bottom??0}_getOriginRect(){let n=this._origin;if(n instanceof Z)return n.nativeElement.getBoundingClientRect();if(n instanceof Element)return n.getBoundingClientRect();let t=n.width||0,i=n.height||0;return{top:n.y,bottom:n.y+i,left:n.x,right:n.x+t,height:i,width:t}}_getContainerRect(){let n=this._overlayRef.getConfig().usePopover&&this._popoverLocation!=="global",t=this._overlayContainer.getContainerElement();n&&(t.style.display="block");let i=t.getBoundingClientRect();return n&&(t.style.display=""),i}};function jr(e,n){for(let t in n)n.hasOwnProperty(t)&&(e[t]=n[t]);return e}function aD(e){if(typeof e!="number"&&e!=null){let[n,t]=e.split(mL);return!t||t==="px"?parseFloat(n):null}return e||null}function sD(e){return{top:Math.floor(e.top),right:Math.floor(e.right),bottom:Math.floor(e.bottom),left:Math.floor(e.left),width:Math.floor(e.width),height:Math.floor(e.height)}}function hL(e,n){return e===n?!0:e.isOriginClipped===n.isOriginClipped&&e.isOriginOutsideView===n.isOriginOutsideView&&e.isOverlayClipped===n.isOverlayClipped&&e.isOverlayOutsideView===n.isOverlayOutsideView}var cD="cdk-global-overlay-wrapper";function gD(e){return new Wd}var Wd=class{_overlayRef;_cssPosition="static";_topOffset="";_bottomOffset="";_alignItems="";_xPosition="";_xOffset="";_width="";_height="";_isDisposed=!1;attach(n){let t=n.getConfig();this._overlayRef=n,this._width&&!t.width&&n.updateSize({width:this._width}),this._height&&!t.height&&n.updateSize({height:this._height}),n.hostElement.classList.add(cD),this._isDisposed=!1}top(n=""){return this._bottomOffset="",this._topOffset=n,this._alignItems="flex-start",this}left(n=""){return this._xOffset=n,this._xPosition="left",this}bottom(n=""){return this._topOffset="",this._bottomOffset=n,this._alignItems="flex-end",this}right(n=""){return this._xOffset=n,this._xPosition="right",this}start(n=""){return this._xOffset=n,this._xPosition="start",this}end(n=""){return this._xOffset=n,this._xPosition="end",this}width(n=""){return this._overlayRef?this._overlayRef.updateSize({width:n}):this._width=n,this}height(n=""){return this._overlayRef?this._overlayRef.updateSize({height:n}):this._height=n,this}centerHorizontally(n=""){return this.left(n),this._xPosition="center",this}centerVertically(n=""){return this.top(n),this._alignItems="center",this}apply(){if(!this._overlayRef||!this._overlayRef.hasAttached())return;let n=this._overlayRef.overlayElement.style,t=this._overlayRef.hostElement.style,i=this._overlayRef.getConfig(),{width:r,height:o,maxWidth:a,maxHeight:s}=i,c=(r==="100%"||r==="100vw")&&(!a||a==="100%"||a==="100vw"),l=(o==="100%"||o==="100vh")&&(!s||s==="100%"||s==="100vh"),d=this._xPosition,p=this._xOffset,f=this._overlayRef.getConfig().direction==="rtl",h="",g="",v="";c?v="flex-start":d==="center"?(v="center",f?g=p:h=p):f?d==="left"||d==="end"?(v="flex-end",h=p):(d==="right"||d==="start")&&(v="flex-start",g=p):d==="left"||d==="start"?(v="flex-start",h=p):(d==="right"||d==="end")&&(v="flex-end",g=p),n.position=this._cssPosition,n.marginLeft=c?"0":h,n.marginTop=l?"0":this._topOffset,n.marginBottom=this._bottomOffset,n.marginRight=c?"0":g,t.justifyContent=v,t.alignItems=l?"flex-start":this._alignItems}dispose(){if(this._isDisposed||!this._overlayRef)return;let n=this._overlayRef.overlayElement.style,t=this._overlayRef.hostElement,i=t.style;t.classList.remove(cD),i.justifyContent=i.alignItems=n.marginTop=n.marginBottom=n.marginLeft=n.marginRight=n.position="",this._overlayRef=null,this._isDisposed=!0}},vD=(()=>{class e{_injector=u(ce);constructor(){}global(){return gD()}flexibleConnectedTo(t){return Ur(this._injector,t)}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),df=new E("OVERLAY_DEFAULT_CONFIG");function Hr(e,n){e.get(rt).load(fD);let t=e.get(cf),i=e.get(ge),r=e.get(Ct),o=e.get(pn),a=e.get(Mt),s=e.get(Qe,null,{optional:!0})||e.get(yn).createRenderer(null,null),c=new Br(n),l=e.get(df,null,{optional:!0})?.usePopover??!0;c.direction=c.direction||a.value,"showPopover"in i.body?c.usePopover=n?.usePopover??l:c.usePopover=!1;let d=i.createElement("div"),p=i.createElement("div");d.id=r.getId("cdk-overlay-"),d.classList.add("cdk-overlay-pane"),p.appendChild(d),c.usePopover&&(p.setAttribute("popover","manual"),p.classList.add("cdk-overlay-popover"));let f=c.usePopover?c.positionStrategy?.getPopoverInsertionPoint?.():null;return lf(f)?f.after(p):f?.type==="parent"?f.element.appendChild(p):t.getContainerElement().appendChild(p),new Zd(new Ds(d,o,e),p,d,c,e.get(re),e.get(mD),i,e.get(Ci),e.get(hD),n?.disableAnimations??e.get(Bs,null,{optional:!0})==="NoopAnimations",e.get(yt),s)}var Kd=(()=>{class e{scrollStrategies=u(uD);_positionBuilder=u(vD);_injector=u(ce);constructor(){}create(t){return Hr(this._injector,t)}position(){return this._positionBuilder}static \u0275fac=function(i){return new(i||e)};static \u0275prov=M({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),fL=[{originX:"start",originY:"bottom",overlayX:"start",overlayY:"top"},{originX:"start",originY:"top",overlayX:"start",overlayY:"bottom"},{originX:"end",originY:"top",overlayX:"end",overlayY:"bottom"},{originX:"end",originY:"bottom",overlayX:"end",overlayY:"top"}],gL=new E("cdk-connected-overlay-scroll-strategy",{providedIn:"root",factory:()=>{let e=u(ce);return()=>Vr(e)}}),sf=(()=>{class e{elementRef=u(Z);constructor(){}static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["","cdk-overlay-origin",""],["","overlay-origin",""],["","cdkOverlayOrigin",""]],exportAs:["cdkOverlayOrigin"]})}return e})(),_D=new E("cdk-connected-overlay-default-config"),vL=(()=>{class e{_dir=u(Mt,{optional:!0});_injector=u(ce);_overlayRef;_templatePortal;_backdropSubscription=at.EMPTY;_attachSubscription=at.EMPTY;_detachSubscription=at.EMPTY;_positionSubscription=at.EMPTY;_offsetX;_offsetY;_position;_scrollStrategyFactory=u(gL);_ngZone=u(re);origin;positions;positionStrategy;get offsetX(){return this._offsetX}set offsetX(t){this._offsetX=t,this._position&&this._updatePositionStrategy(this._position)}get offsetY(){return this._offsetY}set offsetY(t){this._offsetY=t,this._position&&this._updatePositionStrategy(this._position)}width;height;minWidth;minHeight;backdropClass;panelClass;viewportMargin=0;scrollStrategy;open=!1;disableClose=!1;transformOriginSelector;hasBackdrop=!1;lockPosition=!1;flexibleDimensions=!1;growAfterOpen=!1;push=!1;disposeOnNavigation=!1;usePopover;matchWidth=!1;set _config(t){typeof t!="string"&&this._assignConfig(t)}backdropClick=new pe;positionChange=new pe;attach=new pe;detach=new pe;overlayKeydown=new pe;overlayOutsideClick=new pe;constructor(){let t=u(Nn),i=u(It),r=u(_D,{optional:!0}),o=u(df,{optional:!0});this.usePopover=o?.usePopover===!1?null:"global",this._templatePortal=new Kn(t,i),this.scrollStrategy=this._scrollStrategyFactory(),r&&this._assignConfig(r)}get overlayRef(){return this._overlayRef}get dir(){return this._dir?this._dir.value:"ltr"}ngOnDestroy(){this._attachSubscription.unsubscribe(),this._detachSubscription.unsubscribe(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this._overlayRef?.dispose()}ngOnChanges(t){this._position&&(this._updatePositionStrategy(this._position),this._overlayRef?.updateSize({width:this._getWidth(),minWidth:this.minWidth,height:this.height,minHeight:this.minHeight}),t.origin&&this.open&&this._position.apply()),t.open&&(this.open?this.attachOverlay():this.detachOverlay())}_createOverlay(){(!this.positions||!this.positions.length)&&(this.positions=fL);let t=this._overlayRef=Hr(this._injector,this._buildConfig());this._attachSubscription=t.attachments().subscribe(()=>this.attach.emit()),this._detachSubscription=t.detachments().subscribe(()=>this.detach.emit()),t.keydownEvents().subscribe(i=>{this.overlayKeydown.next(i),i.keyCode===27&&!this.disableClose&&!Wt(i)&&(i.preventDefault(),this.detachOverlay())}),this._overlayRef.outsidePointerEvents().subscribe(i=>{let r=this._getOriginElement(),o=zt(i);(!r||r!==o&&!r.contains(o))&&this.overlayOutsideClick.next(i)})}_buildConfig(){let t=this._position=this.positionStrategy||this._createPositionStrategy(),i=new Br({direction:this._dir||"ltr",positionStrategy:t,scrollStrategy:this.scrollStrategy,hasBackdrop:this.hasBackdrop,disposeOnNavigation:this.disposeOnNavigation,usePopover:!!this.usePopover});return(this.height||this.height===0)&&(i.height=this.height),(this.minWidth||this.minWidth===0)&&(i.minWidth=this.minWidth),(this.minHeight||this.minHeight===0)&&(i.minHeight=this.minHeight),this.backdropClass&&(i.backdropClass=this.backdropClass),this.panelClass&&(i.panelClass=this.panelClass),i}_updatePositionStrategy(t){let i=this.positions.map(r=>({originX:r.originX,originY:r.originY,overlayX:r.overlayX,overlayY:r.overlayY,offsetX:r.offsetX||this.offsetX,offsetY:r.offsetY||this.offsetY,panelClass:r.panelClass||void 0}));return t.setOrigin(this._getOrigin()).withPositions(i).withFlexibleDimensions(this.flexibleDimensions).withPush(this.push).withGrowAfterOpen(this.growAfterOpen).withViewportMargin(this.viewportMargin).withLockedPosition(this.lockPosition).withTransformOriginOn(this.transformOriginSelector).withPopoverLocation(this.usePopover===null?"global":this.usePopover)}_createPositionStrategy(){let t=Ur(this._injector,this._getOrigin());return this._updatePositionStrategy(t),t}_getOrigin(){return this.origin instanceof sf?this.origin.elementRef:this.origin}_getOriginElement(){return this.origin instanceof sf?this.origin.elementRef.nativeElement:this.origin instanceof Z?this.origin.nativeElement:typeof Element<"u"&&this.origin instanceof Element?this.origin:null}_getWidth(){return this.width?this.width:this.matchWidth?this._getOriginElement()?.getBoundingClientRect?.().width:void 0}attachOverlay(){this._overlayRef||this._createOverlay();let t=this._overlayRef;t.getConfig().hasBackdrop=this.hasBackdrop,t.updateSize({width:this._getWidth()}),t.hasAttached()||t.attach(this._templatePortal),this.hasBackdrop?this._backdropSubscription=t.backdropClick().subscribe(i=>this.backdropClick.emit(i)):this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.positionChange.observers.length>0&&(this._positionSubscription=this._position.positionChanges.pipe(Ef(()=>this.positionChange.observers.length>0)).subscribe(i=>{this._ngZone.run(()=>this.positionChange.emit(i)),this.positionChange.observers.length===0&&this._positionSubscription.unsubscribe()})),this.open=!0}detachOverlay(){this._overlayRef?.detach(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.open=!1}_assignConfig(t){this.origin=t.origin??this.origin,this.positions=t.positions??this.positions,this.positionStrategy=t.positionStrategy??this.positionStrategy,this.offsetX=t.offsetX??this.offsetX,this.offsetY=t.offsetY??this.offsetY,this.width=t.width??this.width,this.height=t.height??this.height,this.minWidth=t.minWidth??this.minWidth,this.minHeight=t.minHeight??this.minHeight,this.backdropClass=t.backdropClass??this.backdropClass,this.panelClass=t.panelClass??this.panelClass,this.viewportMargin=t.viewportMargin??this.viewportMargin,this.scrollStrategy=t.scrollStrategy??this.scrollStrategy,this.disableClose=t.disableClose??this.disableClose,this.transformOriginSelector=t.transformOriginSelector??this.transformOriginSelector,this.hasBackdrop=t.hasBackdrop??this.hasBackdrop,this.lockPosition=t.lockPosition??this.lockPosition,this.flexibleDimensions=t.flexibleDimensions??this.flexibleDimensions,this.growAfterOpen=t.growAfterOpen??this.growAfterOpen,this.push=t.push??this.push,this.disposeOnNavigation=t.disposeOnNavigation??this.disposeOnNavigation,this.usePopover=t.usePopover??this.usePopover,this.matchWidth=t.matchWidth??this.matchWidth}static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["","cdk-connected-overlay",""],["","connected-overlay",""],["","cdkConnectedOverlay",""]],inputs:{origin:[0,"cdkConnectedOverlayOrigin","origin"],positions:[0,"cdkConnectedOverlayPositions","positions"],positionStrategy:[0,"cdkConnectedOverlayPositionStrategy","positionStrategy"],offsetX:[0,"cdkConnectedOverlayOffsetX","offsetX"],offsetY:[0,"cdkConnectedOverlayOffsetY","offsetY"],width:[0,"cdkConnectedOverlayWidth","width"],height:[0,"cdkConnectedOverlayHeight","height"],minWidth:[0,"cdkConnectedOverlayMinWidth","minWidth"],minHeight:[0,"cdkConnectedOverlayMinHeight","minHeight"],backdropClass:[0,"cdkConnectedOverlayBackdropClass","backdropClass"],panelClass:[0,"cdkConnectedOverlayPanelClass","panelClass"],viewportMargin:[0,"cdkConnectedOverlayViewportMargin","viewportMargin"],scrollStrategy:[0,"cdkConnectedOverlayScrollStrategy","scrollStrategy"],open:[0,"cdkConnectedOverlayOpen","open"],disableClose:[0,"cdkConnectedOverlayDisableClose","disableClose"],transformOriginSelector:[0,"cdkConnectedOverlayTransformOriginOn","transformOriginSelector"],hasBackdrop:[2,"cdkConnectedOverlayHasBackdrop","hasBackdrop",N],lockPosition:[2,"cdkConnectedOverlayLockPosition","lockPosition",N],flexibleDimensions:[2,"cdkConnectedOverlayFlexibleDimensions","flexibleDimensions",N],growAfterOpen:[2,"cdkConnectedOverlayGrowAfterOpen","growAfterOpen",N],push:[2,"cdkConnectedOverlayPush","push",N],disposeOnNavigation:[2,"cdkConnectedOverlayDisposeOnNavigation","disposeOnNavigation",N],usePopover:[0,"cdkConnectedOverlayUsePopover","usePopover"],matchWidth:[2,"cdkConnectedOverlayMatchWidth","matchWidth",N],_config:[0,"cdkConnectedOverlay","_config"]},outputs:{backdropClick:"backdropClick",positionChange:"positionChange",attach:"attach",detach:"detach",overlayKeydown:"overlayKeydown",overlayOutsideClick:"overlayOutsideClick"},exportAs:["cdkConnectedOverlay"],features:[Kt]})}return e})(),uf=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({providers:[Kd],imports:[ot,tD,nf,nf]})}return e})();var _L=["tooltip"],bL=20;var yL=new E("mat-tooltip-scroll-strategy",{providedIn:"root",factory:()=>{let e=u(ce);return()=>Vr(e,{scrollThrottle:bL})}}),xL=new E("mat-tooltip-default-options",{providedIn:"root",factory:()=>({showDelay:0,hideDelay:0,touchendHideDelay:1500})});var bD="tooltip-panel",wL={passive:!0},CL=8,SL=8,EL=24,IL=200,Zr=(()=>{class e{_elementRef=u(Z);_ngZone=u(re);_platform=u(Ve);_ariaDescriber=u(aI);_focusMonitor=u(an);_dir=u(Mt);_injector=u(ce);_viewContainerRef=u(It);_mediaMatcher=u(Qo);_document=u(ge);_renderer=u(Qe);_animationsDisabled=lt();_defaultOptions=u(xL,{optional:!0});_overlayRef=null;_tooltipInstance=null;_overlayPanelClass;_portal;_position="below";_positionAtOrigin=!1;_disabled=!1;_tooltipClass;_viewInitialized=!1;_pointerExitEventsInitialized=!1;_tooltipComponent=yD;_viewportMargin=8;_currentPosition;_cssClassPrefix="mat-mdc";_ariaDescriptionPending=!1;_dirSubscribed=!1;get position(){return this._position}set position(t){t!==this._position&&(this._position=t,this._overlayRef&&(this._updatePosition(this._overlayRef),this._tooltipInstance?.show(0),this._overlayRef.updatePosition()))}get positionAtOrigin(){return this._positionAtOrigin}set positionAtOrigin(t){this._positionAtOrigin=Ia(t),this._detach(),this._overlayRef=null}get disabled(){return this._disabled}set disabled(t){let i=Ia(t);this._disabled!==i&&(this._disabled=i,i?this.hide(0):this._setupPointerEnterEventsIfNeeded(),this._syncAriaDescription(this.message))}get showDelay(){return this._showDelay}set showDelay(t){this._showDelay=ur(t)}_showDelay;get hideDelay(){return this._hideDelay}set hideDelay(t){this._hideDelay=ur(t),this._tooltipInstance&&(this._tooltipInstance._mouseLeaveHideDelay=this._hideDelay)}_hideDelay;touchGestures="auto";get message(){return this._message}set message(t){let i=this._message;this._message=t!=null?String(t).trim():"",!this._message&&this._isTooltipVisible()?this.hide(0):(this._setupPointerEnterEventsIfNeeded(),this._updateTooltipMessage()),this._syncAriaDescription(i)}_message="";get tooltipClass(){return this._tooltipClass}set tooltipClass(t){this._tooltipClass=t,this._tooltipInstance&&this._setTooltipClass(this._tooltipClass)}_eventCleanups=[];_touchstartTimeout=null;_destroyed=new U;_isDestroyed=!1;constructor(){let t=this._defaultOptions;t&&(this._showDelay=t.showDelay,this._hideDelay=t.hideDelay,t.position&&(this.position=t.position),t.positionAtOrigin&&(this.positionAtOrigin=t.positionAtOrigin),t.touchGestures&&(this.touchGestures=t.touchGestures),t.tooltipClass&&(this.tooltipClass=t.tooltipClass)),this._viewportMargin=CL}ngAfterViewInit(){this._viewInitialized=!0,this._setupPointerEnterEventsIfNeeded(),this._focusMonitor.monitor(this._elementRef).pipe(Fe(this._destroyed)).subscribe(t=>{t?t==="keyboard"&&this._ngZone.run(()=>this.show()):this._ngZone.run(()=>this.hide(0))})}ngOnDestroy(){let t=this._elementRef.nativeElement;this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this._overlayRef&&(this._overlayRef.dispose(),this._tooltipInstance=null),this._eventCleanups.forEach(i=>i()),this._eventCleanups.length=0,this._destroyed.next(),this._destroyed.complete(),this._isDestroyed=!0,this._ariaDescriber.removeDescription(t,this.message,"tooltip"),this._focusMonitor.stopMonitoring(t)}show(t=this.showDelay,i){if(this.disabled||!this.message||this._isTooltipVisible()){this._tooltipInstance?._cancelPendingAnimations();return}let r=this._createOverlay(i);this._detach(),this._portal=this._portal||new Is(this._tooltipComponent,this._viewContainerRef);let o=this._tooltipInstance=r.attach(this._portal).instance;o._triggerElement=this._elementRef.nativeElement,o._mouseLeaveHideDelay=this._hideDelay,o.afterHidden().pipe(Fe(this._destroyed)).subscribe(()=>this._detach()),this._setTooltipClass(this._tooltipClass),this._updateTooltipMessage(),o.show(t)}hide(t=this.hideDelay){let i=this._tooltipInstance;i&&(i.isVisible()?i.hide(t):(i._cancelPendingAnimations(),this._detach()))}toggle(t){this._isTooltipVisible()?this.hide():this.show(void 0,t)}_isTooltipVisible(){return!!this._tooltipInstance&&this._tooltipInstance.isVisible()}_createOverlay(t){if(this._overlayRef){let a=this._overlayRef.getConfig().positionStrategy;if((!this.positionAtOrigin||!t)&&a._origin instanceof Z)return this._overlayRef;this._detach()}let i=this._injector.get(Xi).getAncestorScrollContainers(this._elementRef),r=`${this._cssClassPrefix}-${bD}`,o=Ur(this._injector,this.positionAtOrigin?t||this._elementRef:this._elementRef).withTransformOriginOn(`.${this._cssClassPrefix}-tooltip`).withFlexibleDimensions(!1).withViewportMargin(this._viewportMargin).withScrollableContainers(i).withPopoverLocation("global");return o.positionChanges.pipe(Fe(this._destroyed)).subscribe(a=>{this._updateCurrentPositionClass(a.connectionPair),this._tooltipInstance&&a.scrollableViewProperties.isOverlayClipped&&this._tooltipInstance.isVisible()&&this._ngZone.run(()=>this.hide(0))}),this._overlayRef=Hr(this._injector,{direction:this._dir,positionStrategy:o,panelClass:this._overlayPanelClass?[...this._overlayPanelClass,r]:r,scrollStrategy:this._injector.get(yL)(),disableAnimations:this._animationsDisabled,eventPredicate:this._overlayEventPredicate}),this._updatePosition(this._overlayRef),this._overlayRef.detachments().pipe(Fe(this._destroyed)).subscribe(()=>this._detach()),this._overlayRef.outsidePointerEvents().pipe(Fe(this._destroyed)).subscribe(()=>this._tooltipInstance?._handleBodyInteraction()),this._overlayRef.keydownEvents().pipe(Fe(this._destroyed)).subscribe(a=>{a.preventDefault(),a.stopPropagation(),this._ngZone.run(()=>this.hide(0))}),this._defaultOptions?.disableTooltipInteractivity&&this._overlayRef.addPanelClass(`${this._cssClassPrefix}-tooltip-panel-non-interactive`),this._dirSubscribed||(this._dirSubscribed=!0,this._dir.change.pipe(Fe(this._destroyed)).subscribe(()=>{this._overlayRef&&this._updatePosition(this._overlayRef)})),this._overlayRef}_detach(){this._overlayRef&&this._overlayRef.hasAttached()&&this._overlayRef.detach(),this._tooltipInstance=null}_updatePosition(t){let i=t.getConfig().positionStrategy,r=this._getOrigin(),o=this._getOverlayPosition();i.withPositions([this._addOffset(m(m({},r.main),o.main)),this._addOffset(m(m({},r.fallback),o.fallback))])}_addOffset(t){let i=SL,r=!this._dir||this._dir.value=="ltr";return t.originY==="top"?t.offsetY=-i:t.originY==="bottom"?t.offsetY=i:t.originX==="start"?t.offsetX=r?-i:i:t.originX==="end"&&(t.offsetX=r?i:-i),t}_getOrigin(){let t=!this._dir||this._dir.value=="ltr",i=this.position,r;i=="above"||i=="below"?r={originX:"center",originY:i=="above"?"top":"bottom"}:i=="before"||i=="left"&&t||i=="right"&&!t?r={originX:"start",originY:"center"}:(i=="after"||i=="right"&&t||i=="left"&&!t)&&(r={originX:"end",originY:"center"});let{x:o,y:a}=this._invertPosition(r.originX,r.originY);return{main:r,fallback:{originX:o,originY:a}}}_getOverlayPosition(){let t=!this._dir||this._dir.value=="ltr",i=this.position,r;i=="above"?r={overlayX:"center",overlayY:"bottom"}:i=="below"?r={overlayX:"center",overlayY:"top"}:i=="before"||i=="left"&&t||i=="right"&&!t?r={overlayX:"end",overlayY:"center"}:(i=="after"||i=="right"&&t||i=="left"&&!t)&&(r={overlayX:"start",overlayY:"center"});let{x:o,y:a}=this._invertPosition(r.overlayX,r.overlayY);return{main:r,fallback:{overlayX:o,overlayY:a}}}_updateTooltipMessage(){this._tooltipInstance&&(this._tooltipInstance.message=this.message,this._tooltipInstance._markForCheck(),Et(()=>{this._tooltipInstance&&this._overlayRef.updatePosition()},{injector:this._injector}))}_setTooltipClass(t){this._tooltipInstance&&(this._tooltipInstance.tooltipClass=t instanceof Set?Array.from(t):t,this._tooltipInstance._markForCheck())}_invertPosition(t,i){return this.position==="above"||this.position==="below"?i==="top"?i="bottom":i==="bottom"&&(i="top"):t==="end"?t="start":t==="start"&&(t="end"),{x:t,y:i}}_updateCurrentPositionClass(t){let{overlayY:i,originX:r,originY:o}=t,a;if(i==="center"?this._dir&&this._dir.value==="rtl"?a=r==="end"?"left":"right":a=r==="start"?"left":"right":a=i==="bottom"&&o==="top"?"above":"below",a!==this._currentPosition){let s=this._overlayRef;if(s){let c=`${this._cssClassPrefix}-${bD}-`;s.removePanelClass(c+this._currentPosition),s.addPanelClass(c+a)}this._currentPosition=a}}_setupPointerEnterEventsIfNeeded(){this._disabled||!this.message||!this._viewInitialized||this._eventCleanups.length||(this._isTouchPlatform()?this.touchGestures!=="off"&&(this._disableNativeGesturesIfNecessary(),this._addListener("touchstart",t=>{let i=t.targetTouches?.[0],r=i?{x:i.clientX,y:i.clientY}:void 0;this._setupPointerExitEventsIfNeeded(),this._touchstartTimeout&&clearTimeout(this._touchstartTimeout);let o=500;this._touchstartTimeout=setTimeout(()=>{this._touchstartTimeout=null,this.show(void 0,r)},this._defaultOptions?.touchLongPressShowDelay??o)})):this._addListener("mouseenter",t=>{this._setupPointerExitEventsIfNeeded();let i;t.x!==void 0&&t.y!==void 0&&(i=t),this.show(void 0,i)}))}_setupPointerExitEventsIfNeeded(){if(!this._pointerExitEventsInitialized){if(this._pointerExitEventsInitialized=!0,!this._isTouchPlatform())this._addListener("mouseleave",t=>{let i=t.relatedTarget;(!i||!this._overlayRef?.overlayElement.contains(i))&&this.hide()}),this._addListener("wheel",t=>{if(this._isTooltipVisible()){let i=this._document.elementFromPoint(t.clientX,t.clientY),r=this._elementRef.nativeElement;i!==r&&!r.contains(i)&&this.hide()}});else if(this.touchGestures!=="off"){this._disableNativeGesturesIfNecessary();let t=()=>{this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this.hide(this._defaultOptions?.touchendHideDelay)};this._addListener("touchend",t),this._addListener("touchcancel",t)}}}_addListener(t,i){this._eventCleanups.push(this._renderer.listen(this._elementRef.nativeElement,t,i,wL))}_isTouchPlatform(){let t=this._defaultOptions?.detectHoverCapability;return typeof t=="function"?!t():this._platform.IOS||this._platform.ANDROID?!0:this._platform.isBrowser?!!t&&this._mediaMatcher.matchMedia("(any-hover: none)").matches:!1}_disableNativeGesturesIfNecessary(){let t=this.touchGestures;if(t!=="off"){let i=this._elementRef.nativeElement,r=i.style;(t==="on"||i.nodeName!=="INPUT"&&i.nodeName!=="TEXTAREA")&&(r.userSelect=r.msUserSelect=r.webkitUserSelect=r.MozUserSelect="none"),(t==="on"||!i.draggable)&&(r.webkitUserDrag="none"),r.touchAction="none",r.webkitTapHighlightColor="transparent"}}_syncAriaDescription(t){this._ariaDescriptionPending||(this._ariaDescriptionPending=!0,this._ariaDescriber.removeDescription(this._elementRef.nativeElement,t,"tooltip"),this._isDestroyed||Et({write:()=>{this._ariaDescriptionPending=!1,this.message&&!this.disabled&&this._ariaDescriber.describe(this._elementRef.nativeElement,this.message,"tooltip")}},{injector:this._injector}))}_overlayEventPredicate=t=>t.type==="keydown"?this._isTooltipVisible()&&t.keyCode===27&&!Wt(t):!0;static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["","matTooltip",""]],hostAttrs:[1,"mat-mdc-tooltip-trigger"],hostVars:2,hostBindings:function(i,r){i&2&&le("mat-mdc-tooltip-disabled",r.disabled)},inputs:{position:[0,"matTooltipPosition","position"],positionAtOrigin:[0,"matTooltipPositionAtOrigin","positionAtOrigin"],disabled:[0,"matTooltipDisabled","disabled"],showDelay:[0,"matTooltipShowDelay","showDelay"],hideDelay:[0,"matTooltipHideDelay","hideDelay"],touchGestures:[0,"matTooltipTouchGestures","touchGestures"],message:[0,"matTooltip","message"],tooltipClass:[0,"matTooltipClass","tooltipClass"]},exportAs:["matTooltip"]})}return e})(),yD=(()=>{class e{_changeDetectorRef=u(Je);_elementRef=u(Z);_isMultiline=!1;message;tooltipClass;_showTimeoutId;_hideTimeoutId;_triggerElement;_mouseLeaveHideDelay;_animationsDisabled=lt();_tooltip;_closeOnInteraction=!1;_isVisible=!1;_onHide=new U;_showAnimation="mat-mdc-tooltip-show";_hideAnimation="mat-mdc-tooltip-hide";constructor(){}show(t){this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=setTimeout(()=>{this._toggleVisibility(!0),this._showTimeoutId=void 0},t)}hide(t){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId=setTimeout(()=>{this._toggleVisibility(!1),this._hideTimeoutId=void 0},t)}afterHidden(){return this._onHide}isVisible(){return this._isVisible}ngOnDestroy(){this._cancelPendingAnimations(),this._onHide.complete(),this._triggerElement=null}_handleBodyInteraction(){this._closeOnInteraction&&this.hide(0)}_markForCheck(){this._changeDetectorRef.markForCheck()}_handleMouseLeave({relatedTarget:t}){(!t||!this._triggerElement.contains(t))&&(this.isVisible()?this.hide(this._mouseLeaveHideDelay):this._finalizeAnimation(!1))}_onShow(){this._isMultiline=this._isTooltipMultiline(),this._markForCheck()}_isTooltipMultiline(){let t=this._elementRef.nativeElement.getBoundingClientRect();return t.height>EL&&t.width>=IL}_handleAnimationEnd({animationName:t}){(t===this._showAnimation||t===this._hideAnimation)&&this._finalizeAnimation(t===this._showAnimation)}_cancelPendingAnimations(){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=this._hideTimeoutId=void 0}_finalizeAnimation(t){t?this._closeOnInteraction=!0:this.isVisible()||this._onHide.next()}_toggleVisibility(t){let i=this._tooltip.nativeElement,r=this._showAnimation,o=this._hideAnimation;if(i.classList.remove(t?o:r),i.classList.add(t?r:o),this._isVisible!==t&&(this._isVisible=t,this._changeDetectorRef.markForCheck()),t&&!this._animationsDisabled&&typeof getComputedStyle=="function"){let a=getComputedStyle(i);(a.getPropertyValue("animation-duration")==="0s"||a.getPropertyValue("animation-name")==="none")&&(this._animationsDisabled=!0)}t&&this._onShow(),this._animationsDisabled&&(i.classList.add("_mat-animation-noopable"),this._finalizeAnimation(t))}static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["mat-tooltip-component"]],viewQuery:function(i,r){if(i&1&&Bt(_L,7),i&2){let o;he(o=fe())&&(r._tooltip=o.first)}},hostAttrs:["aria-hidden","true"],hostBindings:function(i,r){i&1&&Ce("mouseleave",function(a){return r._handleMouseLeave(a)})},decls:4,vars:5,consts:[["tooltip",""],[1,"mdc-tooltip","mat-mdc-tooltip",3,"animationend"],[1,"mat-mdc-tooltip-surface","mdc-tooltip__surface"]],template:function(i,r){i&1&&(Rt(0,"div",1,0),Gs("animationend",function(a){return r._handleAnimationEnd(a)}),Rt(2,"div",2),ve(3),Yt()()),i&2&&(qe(r.tooltipClass),le("mdc-tooltip--multiline",r._isMultiline),R(3),ct(r.message))},styles:[`.mat-mdc-tooltip {
  position: relative;
  transform: scale(0);
  display: inline-flex;
}
.mat-mdc-tooltip::before {
  content: "";
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: -1;
  position: absolute;
}
.mat-mdc-tooltip-panel-below .mat-mdc-tooltip::before {
  top: -8px;
}
.mat-mdc-tooltip-panel-above .mat-mdc-tooltip::before {
  bottom: -8px;
}
.mat-mdc-tooltip-panel-right .mat-mdc-tooltip::before {
  left: -8px;
}
.mat-mdc-tooltip-panel-left .mat-mdc-tooltip::before {
  right: -8px;
}
.mat-mdc-tooltip._mat-animation-noopable {
  animation: none;
  transform: scale(1);
}

.mat-mdc-tooltip-surface {
  word-break: normal;
  overflow-wrap: anywhere;
  padding: 4px 8px;
  min-width: 40px;
  max-width: 200px;
  min-height: 24px;
  max-height: 40vh;
  box-sizing: border-box;
  overflow: hidden;
  text-align: center;
  will-change: transform, opacity;
  background-color: var(--mat-tooltip-container-color, var(--mat-sys-inverse-surface));
  color: var(--mat-tooltip-supporting-text-color, var(--mat-sys-inverse-on-surface));
  border-radius: var(--mat-tooltip-container-shape, var(--mat-sys-corner-extra-small));
  font-family: var(--mat-tooltip-supporting-text-font, var(--mat-sys-body-small-font));
  font-size: var(--mat-tooltip-supporting-text-size, var(--mat-sys-body-small-size));
  font-weight: var(--mat-tooltip-supporting-text-weight, var(--mat-sys-body-small-weight));
  line-height: var(--mat-tooltip-supporting-text-line-height, var(--mat-sys-body-small-line-height));
  letter-spacing: var(--mat-tooltip-supporting-text-tracking, var(--mat-sys-body-small-tracking));
}
.mat-mdc-tooltip-surface::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 1px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}
.mdc-tooltip--multiline .mat-mdc-tooltip-surface {
  text-align: left;
}
[dir=rtl] .mdc-tooltip--multiline .mat-mdc-tooltip-surface {
  text-align: right;
}

.mat-mdc-tooltip-panel {
  line-height: normal;
}
.mat-mdc-tooltip-panel.mat-mdc-tooltip-panel-non-interactive {
  pointer-events: none;
}

@keyframes mat-mdc-tooltip-show {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes mat-mdc-tooltip-hide {
  0% {
    opacity: 1;
    transform: scale(1);
  }
  100% {
    opacity: 0;
    transform: scale(0.8);
  }
}
.mat-mdc-tooltip-show {
  animation: mat-mdc-tooltip-show 150ms cubic-bezier(0, 0, 0.2, 1) forwards;
}

.mat-mdc-tooltip-hide {
  animation: mat-mdc-tooltip-hide 75ms cubic-bezier(0.4, 0, 1, 1) forwards;
}
`],encapsulation:2,changeDetection:0})}return e})();var xD=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["hra-plain-tooltip-styles"]],decls:0,vars:0,template:function(i,r){},styles:[`.hra-app .hra-plain-tooltip{--mat-tooltip-supporting-text-color: var(--mat-sys-on-primary);--mat-tooltip-container-color: color-mix(in srgb, var(--mat-sys-secondary) 96%, transparent)}.hra-app .hra-plain-tooltip .mat-mdc-tooltip-surface{padding:.25rem .5rem;max-width:18.5rem;text-align:left}
`],encapsulation:2,changeDetection:0})}return e})();var kL=new E("PlainTooltipOptions",{providedIn:"root",factory:()=>({hraStyles:!0})});var oa=(()=>{class e{size=k("medium",{alias:"hraPlainTooltipSize"});tooltip=u(Zr);constructor(){u(kL).hraStyles&&(ef([xD]),mt(()=>{this.tooltip.tooltipClass=["hra-plain-tooltip",`hra-plain-tooltip-${this.size()}`]}))}static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["","hraPlainTooltip",""]],inputs:{size:[1,"hraPlainTooltipSize","size"]},features:[Xr([{directive:Zr,inputs:["matTooltip","hraPlainTooltip","matTooltipPosition","hraPlainTooltipPosition"]}])]})}return e})();function ML(e,n){if(e&1&&(A(0,"a",3)(1,"mat-icon"),ve(2),O()()),e&2){let t=ne().$implicit;me("hraLink",t.route)("hraPlainTooltip",t.name),Y("aria-label",t.name),R(2),ct(t.icon)}}function AL(e,n){if(e&1&&(A(0,"a",4),ve(1),O()),e&2){let t=ne().$implicit;me("hraLink",t.route),R(),ct(t.name)}}function OL(e,n){if(e&1&&(A(0,"span",5),ve(1),O()),e&2){let t=ne().$implicit;R(),ct(t.name)}}function RL(e,n){e&1&&(A(0,"div",6),ve(1,"/"),O())}function TL(e,n){if(e&1&&(A(0,"li",2),oe(1,ML,3,4,"a",3)(2,AL,2,2,"a",4)(3,OL,2,1,"span",5),oe(4,RL,2,0,"div",6),O()),e&2){let t=n.$implicit,i=n.$index,r=n.$count;R(),ae(t.route&&t.icon?1:t.route?2:3),R(3),ae(i!==r-1?4:-1)}}var wD=(()=>{class e{crumbs=k([]);static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["hra-breadcrumbs"]],inputs:{crumbs:[1,"crumbs"]},decls:4,vars:0,consts:[[1,"navigation"],[1,"crumbs"],[1,"crumb"],["mat-icon-button","",1,"icon",3,"hraLink","hraPlainTooltip"],["hraHyperlink","",1,"label",3,"hraLink"],[1,"label"],[1,"separator"]],template:function(i,r){i&1&&(A(0,"nav",0)(1,"ol",1),$f(2,TL,5,2,"li",2,Lf),O()()),i&2&&(R(2),jf(r.crumbs()))},dependencies:[Si,Mn,fi,ft,At,oa,Cs],styles:["[_nghost-%COMP%]{display:block}[_nghost-%COMP%]   .navigation[_ngcontent-%COMP%]   .crumbs[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;list-style-type:none;min-height:2.5rem;width:100%;margin:0;padding:0;color:var(--ang-breadcrumbs-crumb-color, var(--mat-sys-primary));font-family:var(--ang-breadcrumbs-text-font, var(--mat-sys-body-medium-font));font-size:var(--ang-breadcrumbs-text-size, var(--mat-sys-body-medium-size));font-weight:var(--ang-breadcrumbs-text-weight, var(--mat-sys-body-medium-weight));line-height:var(--ang-breadcrumbs-text-line-height, var(--mat-sys-body-medium-line-height));letter-spacing:var(--ang-breadcrumbs-text-tracking, var(--mat-sys-body-medium-tracking));white-space:nowrap}[_nghost-%COMP%]   .navigation[_ngcontent-%COMP%]   .crumbs[_ngcontent-%COMP%]   .crumb[_ngcontent-%COMP%]{display:flex;vertical-align:middle;align-items:center}[_nghost-%COMP%]   .navigation[_ngcontent-%COMP%]   .crumbs[_ngcontent-%COMP%]   .crumb[_ngcontent-%COMP%]:last-child{text-wrap:balance}[_nghost-%COMP%]   .navigation[_ngcontent-%COMP%]   .crumbs[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%]{padding:.125rem}[_nghost-%COMP%]   .navigation[_ngcontent-%COMP%]   .crumbs[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%]{--mat-icon-button-icon-size: 1.25rem;--mat-icon-button-state-layer-size: 2rem;--mat-icon-button-icon-color: currentColor;margin-inline:-.375rem -.25rem}[_nghost-%COMP%]   .navigation[_ngcontent-%COMP%]   .crumbs[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:1.25rem;height:1.25rem;font-size:1.25rem;line-height:1.25rem}[_nghost-%COMP%]   .navigation[_ngcontent-%COMP%]   .crumbs[_ngcontent-%COMP%]   .separator[_ngcontent-%COMP%]{padding:.125rem .25rem;color:var(--ang-breadcrumbs-separator-color, var(--mat-sys-on-surface-variant));-webkit-user-select:none;user-select:none}"],changeDetection:0})}return e})();var CD=Ni.extend({component:Oo("Button"),label:Re(),href:Re(),external:ci().optional(),type:Ba(["default","flat","outlined","cta","fab"]).optional(),variant:Ba(["primary","secondary"]).optional(),size:Ba(["small","medium"]).optional(),disabled:ci().optional(),icon:Re().optional()}).meta({id:"Button"});var SD=(()=>{class e{size=k.required({alias:"hraButtonSize"});static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["button","mat-button","","hraButtonSize",""],["button","mat-flat-button","","hraButtonSize",""],["a","mat-button","","hraButtonSize",""],["button","mat-stroked-button","","hraButtonSize",""],["a","mat-stroked-button","","hraButtonSize",""]],hostVars:2,hostBindings:function(i,r){i&2&&qe("hra-button-size-"+r.size())},inputs:{size:[1,"hraButtonSize","size"]}})}return e})();function PL(e,n){if(e&1&&(A(0,"mat-icon"),ve(1),O()),e&2){let t=ne(2);R(),ct(t.icon())}}function NL(e,n){if(e&1&&(A(0,"a",0),ve(1),oe(2,PL,2,1,"mat-icon"),O()),e&2){let t=ne();me("hraButtonVariant",t.variant())("hraButtonSize",t.size())("disabled",t.disabled())("hraLink",t.href())("hraLinkExternal",t.external()),R(),Xt(" ",t.label()," "),R(),ae(t.size()!=="small"&&t.icon()?2:-1)}}function FL(e,n){if(e&1&&(A(0,"a",1),ve(1),A(2,"mat-icon"),ve(3),O()()),e&2){let t=ne();me("disabled",t.disabled())("hraLink",t.href())("hraLinkExternal",t.external()),R(),Xt(" ",t.label()," "),R(2),ct(t.icon())}}function zL(e,n){if(e&1&&(A(0,"mat-icon"),ve(1),O()),e&2){let t=ne(2);R(),ct(t.icon())}}function LL(e,n){if(e&1&&(A(0,"a",2),ve(1),oe(2,zL,2,1,"mat-icon"),O()),e&2){let t=ne();me("disabled",t.disabled())("hraLink",t.href())("hraLinkExternal",t.external()),R(),Xt(" ",t.label()," "),R(),ae(t.icon()?2:-1)}}function $L(e,n){if(e&1&&(A(0,"a",3),ve(1),A(2,"mat-icon",5),ve(3,"arrow_right_alt"),O()()),e&2){let t=ne();me("hraButtonVariant",t.variant())("disabled",t.disabled())("hraLink",t.href())("hraLinkExternal",t.external()),R(),Xt(" ",t.label()," ")}}function jL(e,n){if(e&1&&(A(0,"a",4)(1,"mat-icon"),ve(2),O(),ve(3),O()),e&2){let t=ne();me("disabled",t.disabled())("hraLink",t.href())("hraLinkExternal",t.external()),R(2),ct(t.icon()),R(),Xt(" ",t.label()," ")}}var ED=(()=>{class e{label=k.required();href=k.required();external=k(!0);type=k("default");variant=k("primary");size=k("medium");disabled=k(!1);icon=k();static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["hra-button"]],inputs:{label:[1,"label"],href:[1,"href"],external:[1,"external"],type:[1,"type"],variant:[1,"variant"],size:[1,"size"],disabled:[1,"disabled"],icon:[1,"icon"]},decls:5,vars:1,consts:[["mat-button","",3,"hraButtonVariant","hraButtonSize","disabled","hraLink","hraLinkExternal"],["mat-flat-button","",3,"disabled","hraLink","hraLinkExternal"],["mat-stroked-button","",3,"disabled","hraLink","hraLinkExternal"],["mat-button","","hraCtaButton","",3,"hraButtonVariant","disabled","hraLink","hraLinkExternal"],["mat-fab","","extended","",3,"disabled","hraLink","hraLinkExternal"],["iconPositionEnd",""]],template:function(i,r){if(i&1&&oe(0,NL,3,7,"a",0)(1,FL,4,5,"a",1)(2,LL,3,5,"a",2)(3,$L,4,5,"a",3)(4,jL,4,5,"a",4),i&2){let o;ae((o=r.type())==="default"?0:o==="flat"?1:o==="outlined"?2:o==="cta"?3:o==="fab"?4:-1)}},dependencies:[An,Mn,$t,Td,_I,ft,At,$I,SD,jI],styles:["[_nghost-%COMP%]{display:block}"],changeDetection:0})}return e})();var BL={component:ED,spec:CD};function VL(){return bt([{provide:Fd,useValue:{hideMultipleSelectionIndicator:!0}}])}var UL=["mat-menu-item",""],HL=[[["mat-icon"],["","matMenuItemIcon",""]],"*"],ZL=["mat-icon, [matMenuItemIcon]","*"];function GL(e,n){e&1&&(cu(),A(0,"svg",2),Be(1,"polygon",3),O())}var WL=["*"];function qL(e,n){if(e&1){let t=Zs();Rt(0,"div",0),Gs("click",function(){Qi(t);let r=ne();return Ji(r.closed.emit("click"))})("animationstart",function(r){Qi(t);let o=ne();return Ji(o._onAnimationStart(r.animationName))})("animationend",function(r){Qi(t);let o=ne();return Ji(o._onAnimationDone(r.animationName))})("animationcancel",function(r){Qi(t);let o=ne();return Ji(o._onAnimationDone(r.animationName))}),Rt(1,"div",1),$(2),Yt()()}if(e&2){let t=ne();qe(t._classList),le("mat-menu-panel-animations-disabled",t._animationsDisabled)("mat-menu-panel-exit-animation",t._panelAnimationState==="void")("mat-menu-panel-animating",t._isAnimating()),xi("id",t.panelId),Y("aria-label",t.ariaLabel||null)("aria-labelledby",t.ariaLabelledby||null)("aria-describedby",t.ariaDescribedby||null)}}var hf=new E("MAT_MENU_PANEL"),mf=(()=>{class e{_elementRef=u(Z);_document=u(ge);_focusMonitor=u(an);_parentMenu=u(hf,{optional:!0});_changeDetectorRef=u(Je);role="menuitem";disabled=!1;disableRipple=!1;_hovered=new U;_focused=new U;_highlighted=!1;_triggersSubmenu=!1;constructor(){u(rt).load(Tn),this._parentMenu?.addItem?.(this)}focus(t,i){this._focusMonitor&&t?this._focusMonitor.focusVia(this._getHostElement(),t,i):this._getHostElement().focus(i),this._focused.next(this)}ngAfterViewInit(){this._focusMonitor&&this._focusMonitor.monitor(this._elementRef,!1)}ngOnDestroy(){this._focusMonitor&&this._focusMonitor.stopMonitoring(this._elementRef),this._parentMenu&&this._parentMenu.removeItem&&this._parentMenu.removeItem(this),this._hovered.complete(),this._focused.complete()}_getTabIndex(){return this.disabled?"-1":"0"}_getHostElement(){return this._elementRef.nativeElement}_checkDisabled(t){this.disabled&&(t.preventDefault(),t.stopPropagation())}_handleMouseEnter(){this._hovered.next(this)}getLabel(){let t=this._elementRef.nativeElement.cloneNode(!0),i=t.querySelectorAll("mat-icon, .material-icons");for(let r=0;r<i.length;r++)i[r].remove();return t.textContent?.trim()||""}_setHighlighted(t){this._highlighted=t,this._changeDetectorRef.markForCheck()}_setTriggersSubmenu(t){this._triggersSubmenu=t,this._changeDetectorRef.markForCheck()}_hasFocus(){return this._document&&this._document.activeElement===this._getHostElement()}static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["","mat-menu-item",""]],hostAttrs:[1,"mat-mdc-menu-item","mat-focus-indicator"],hostVars:8,hostBindings:function(i,r){i&1&&Ce("click",function(a){return r._checkDisabled(a)})("mouseenter",function(){return r._handleMouseEnter()}),i&2&&(Y("role",r.role)("tabindex",r._getTabIndex())("aria-disabled",r.disabled)("disabled",r.disabled||null),le("mat-mdc-menu-item-highlighted",r._highlighted)("mat-mdc-menu-item-submenu-trigger",r._triggersSubmenu))},inputs:{role:"role",disabled:[2,"disabled","disabled",N],disableRipple:[2,"disableRipple","disableRipple",N]},exportAs:["matMenuItem"],attrs:UL,ngContentSelectors:ZL,decls:5,vars:3,consts:[[1,"mat-mdc-menu-item-text"],["matRipple","",1,"mat-mdc-menu-ripple",3,"matRippleDisabled","matRippleTrigger"],["viewBox","0 0 5 10","focusable","false","aria-hidden","true",1,"mat-mdc-menu-submenu-icon"],["points","0,0 5,5 0,10"]],template:function(i,r){i&1&&(be(HL),$(0),A(1,"span",0),$(2,1),O(),Be(3,"div",1),oe(4,GL,2,0,":svg:svg",2)),i&2&&(R(3),me("matRippleDisabled",r.disableRipple||r.disabled)("matRippleTrigger",r._getHostElement()),R(),ae(r._triggersSubmenu?4:-1))},dependencies:[Rn],encapsulation:2,changeDetection:0})}return e})();var KL=new E("MatMenuContent");var YL=new E("mat-menu-default-options",{providedIn:"root",factory:()=>({overlapTrigger:!1,xPosition:"after",yPosition:"below",backdropClass:"cdk-overlay-transparent-backdrop"})}),pf="_mat-menu-enter",Yd="_mat-menu-exit",Xd=(()=>{class e{_elementRef=u(Z);_changeDetectorRef=u(Je);_injector=u(ce);_keyManager;_xPosition;_yPosition;_firstItemFocusRef;_exitFallbackTimeout;_animationsDisabled=lt();_allItems;_directDescendantItems=new er;_classList={};_panelAnimationState="void";_animationDone=new U;_isAnimating=z(!1);parentMenu;direction;overlayPanelClass;backdropClass;ariaLabel;ariaLabelledby;ariaDescribedby;get xPosition(){return this._xPosition}set xPosition(t){this._xPosition=t,this.setPositionClasses()}get yPosition(){return this._yPosition}set yPosition(t){this._yPosition=t,this.setPositionClasses()}templateRef;items;lazyContent;overlapTrigger=!1;hasBackdrop;set panelClass(t){let i=this._previousPanelClass,r=m({},this._classList);i&&i.length&&i.split(" ").forEach(o=>{r[o]=!1}),this._previousPanelClass=t,t&&t.length&&(t.split(" ").forEach(o=>{r[o]=!0}),this._elementRef.nativeElement.className=""),this._classList=r}_previousPanelClass;get classList(){return this.panelClass}set classList(t){this.panelClass=t}closed=new pe;close=this.closed;panelId=u(Ct).getId("mat-menu-panel-");constructor(){let t=u(YL);this.overlayPanelClass=t.overlayPanelClass||"",this._xPosition=t.xPosition,this._yPosition=t.yPosition,this.backdropClass=t.backdropClass,this.overlapTrigger=t.overlapTrigger,this.hasBackdrop=t.hasBackdrop}ngOnInit(){this.setPositionClasses()}ngAfterContentInit(){this._updateDirectDescendants(),this._keyManager=new Fr(this._directDescendantItems).withWrap().withTypeAhead().withHomeAndEnd(),this._keyManager.tabOut.subscribe(()=>this.closed.emit("tab")),this._directDescendantItems.changes.pipe(Ot(this._directDescendantItems),vt(t=>Xn(...t.map(i=>i._focused)))).subscribe(t=>this._keyManager.updateActiveItem(t)),this._directDescendantItems.changes.subscribe(t=>{let i=this._keyManager;if(this._panelAnimationState==="enter"&&i.activeItem?._hasFocus()){let r=t.toArray(),o=Math.max(0,Math.min(r.length-1,i.activeItemIndex||0));r[o]&&!r[o].disabled?i.setActiveItem(o):i.setNextItemActive()}})}ngOnDestroy(){this._keyManager?.destroy(),this._directDescendantItems.destroy(),this.closed.complete(),this._firstItemFocusRef?.destroy(),clearTimeout(this._exitFallbackTimeout)}_hovered(){return this._directDescendantItems.changes.pipe(Ot(this._directDescendantItems),vt(i=>Xn(...i.map(r=>r._hovered))))}addItem(t){}removeItem(t){}_handleKeydown(t){let i=t.keyCode,r=this._keyManager;switch(i){case 27:Wt(t)||(t.preventDefault(),this.closed.emit("keydown"));break;case 37:this.parentMenu&&this.direction==="ltr"&&this.closed.emit("keydown");break;case 39:this.parentMenu&&this.direction==="rtl"&&this.closed.emit("keydown");break;default:(i===38||i===40)&&r.setFocusOrigin("keyboard"),r.onKeydown(t);return}}focusFirstItem(t="program"){this._firstItemFocusRef?.destroy(),this._firstItemFocusRef=Et(()=>{let i=this._resolvePanel();if(!i||!i.contains(document.activeElement)){let r=this._keyManager;r.setFocusOrigin(t).setFirstItemActive(),!r.activeItem&&i&&i.focus()}},{injector:this._injector})}resetActiveItem(){this._keyManager.setActiveItem(-1)}setElevation(t){}setPositionClasses(t=this.xPosition,i=this.yPosition){this._classList=S(m({},this._classList),{"mat-menu-before":t==="before","mat-menu-after":t==="after","mat-menu-above":i==="above","mat-menu-below":i==="below"}),this._changeDetectorRef.markForCheck()}_onAnimationDone(t){let i=t===Yd;(i||t===pf)&&(i&&(clearTimeout(this._exitFallbackTimeout),this._exitFallbackTimeout=void 0),this._animationDone.next(i?"void":"enter"),this._isAnimating.set(!1))}_onAnimationStart(t){(t===pf||t===Yd)&&this._isAnimating.set(!0)}_setIsOpen(t){if(this._panelAnimationState=t?"enter":"void",t){if(this._keyManager.activeItemIndex===0){let i=this._resolvePanel();i&&(i.scrollTop=0)}}else this._animationsDisabled||(this._exitFallbackTimeout=setTimeout(()=>this._onAnimationDone(Yd),200));this._animationsDisabled&&setTimeout(()=>{this._onAnimationDone(t?pf:Yd)}),this._changeDetectorRef.markForCheck()}_updateDirectDescendants(){this._allItems.changes.pipe(Ot(this._allItems)).subscribe(t=>{this._directDescendantItems.reset(t.filter(i=>i._parentMenu===this)),this._directDescendantItems.notifyOnChanges()})}_resolvePanel(){let t=null;return this._directDescendantItems.length&&(t=this._directDescendantItems.first._getHostElement().closest('[role="menu"]')),t}static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["mat-menu"]],contentQueries:function(i,r,o){if(i&1&&zn(o,KL,5)(o,mf,5)(o,mf,4),i&2){let a;he(a=fe())&&(r.lazyContent=a.first),he(a=fe())&&(r._allItems=a),he(a=fe())&&(r.items=a)}},viewQuery:function(i,r){if(i&1&&Bt(Nn,5),i&2){let o;he(o=fe())&&(r.templateRef=o.first)}},hostVars:3,hostBindings:function(i,r){i&2&&Y("aria-label",null)("aria-labelledby",null)("aria-describedby",null)},inputs:{backdropClass:"backdropClass",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],xPosition:"xPosition",yPosition:"yPosition",overlapTrigger:[2,"overlapTrigger","overlapTrigger",N],hasBackdrop:[2,"hasBackdrop","hasBackdrop",t=>t==null?null:N(t)],panelClass:[0,"class","panelClass"],classList:"classList"},outputs:{closed:"closed",close:"close"},exportAs:["matMenu"],features:[ut([{provide:hf,useExisting:e}])],ngContentSelectors:WL,decls:1,vars:0,consts:[["tabindex","-1","role","menu",1,"mat-mdc-menu-panel",3,"click","animationstart","animationend","animationcancel","id"],[1,"mat-mdc-menu-content"]],template:function(i,r){i&1&&(be(),Ff(0,qL,3,12,"ng-template"))},styles:[`mat-menu {
  display: none;
}

.mat-mdc-menu-content {
  margin: 0;
  padding: 8px 0;
  outline: 0;
}
.mat-mdc-menu-content,
.mat-mdc-menu-content .mat-mdc-menu-item .mat-mdc-menu-item-text {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  flex: 1;
  white-space: normal;
  font-family: var(--mat-menu-item-label-text-font, var(--mat-sys-label-large-font));
  line-height: var(--mat-menu-item-label-text-line-height, var(--mat-sys-label-large-line-height));
  font-size: var(--mat-menu-item-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-menu-item-label-text-tracking, var(--mat-sys-label-large-tracking));
  font-weight: var(--mat-menu-item-label-text-weight, var(--mat-sys-label-large-weight));
}

@keyframes _mat-menu-enter {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-menu-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-menu-panel {
  min-width: 112px;
  max-width: 280px;
  overflow: auto;
  box-sizing: border-box;
  outline: 0;
  animation: _mat-menu-enter 120ms cubic-bezier(0, 0, 0.2, 1);
  border-radius: var(--mat-menu-container-shape, var(--mat-sys-corner-extra-small));
  background-color: var(--mat-menu-container-color, var(--mat-sys-surface-container));
  box-shadow: var(--mat-menu-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
  will-change: transform, opacity;
}
.mat-mdc-menu-panel.mat-menu-panel-exit-animation {
  animation: _mat-menu-exit 100ms 25ms linear forwards;
}
.mat-mdc-menu-panel.mat-menu-panel-animations-disabled {
  animation: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating {
  pointer-events: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating:has(.mat-mdc-menu-content:empty) {
  display: none;
}
@media (forced-colors: active) {
  .mat-mdc-menu-panel {
    outline: solid 1px;
  }
}
.mat-mdc-menu-panel .mat-divider {
  border-top-color: var(--mat-menu-divider-color, var(--mat-sys-surface-variant));
  margin-bottom: var(--mat-menu-divider-bottom-spacing, 8px);
  margin-top: var(--mat-menu-divider-top-spacing, 8px);
}

.mat-mdc-menu-item {
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  cursor: pointer;
  width: 100%;
  text-align: left;
  box-sizing: border-box;
  color: inherit;
  font-size: inherit;
  background: none;
  text-decoration: none;
  margin: 0;
  min-height: 48px;
  padding-left: var(--mat-menu-item-leading-spacing, 12px);
  padding-right: var(--mat-menu-item-trailing-spacing, 12px);
  -webkit-user-select: none;
  user-select: none;
  cursor: pointer;
  outline: none;
  border: none;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-menu-item::-moz-focus-inner {
  border: 0;
}
[dir=rtl] .mat-mdc-menu-item {
  padding-left: var(--mat-menu-item-trailing-spacing, 12px);
  padding-right: var(--mat-menu-item-leading-spacing, 12px);
}
.mat-mdc-menu-item:has(.material-icons, mat-icon, [matButtonIcon]) {
  padding-left: var(--mat-menu-item-with-icon-leading-spacing, 12px);
  padding-right: var(--mat-menu-item-with-icon-trailing-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-item:has(.material-icons, mat-icon, [matButtonIcon]) {
  padding-left: var(--mat-menu-item-with-icon-trailing-spacing, 12px);
  padding-right: var(--mat-menu-item-with-icon-leading-spacing, 12px);
}
.mat-mdc-menu-item, .mat-mdc-menu-item:visited, .mat-mdc-menu-item:link {
  color: var(--mat-menu-item-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-menu-item .mat-icon-no-color,
.mat-mdc-menu-item .mat-mdc-menu-submenu-icon {
  color: var(--mat-menu-item-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-menu-item[disabled] {
  cursor: default;
  opacity: 0.38;
}
.mat-mdc-menu-item[disabled]::after {
  display: block;
  position: absolute;
  content: "";
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
}
.mat-mdc-menu-item:focus {
  outline: 0;
}
.mat-mdc-menu-item .mat-icon {
  flex-shrink: 0;
  margin-right: var(--mat-menu-item-spacing, 12px);
  height: var(--mat-menu-item-icon-size, 24px);
  width: var(--mat-menu-item-icon-size, 24px);
}
[dir=rtl] .mat-mdc-menu-item {
  text-align: right;
}
[dir=rtl] .mat-mdc-menu-item .mat-icon {
  margin-right: 0;
  margin-left: var(--mat-menu-item-spacing, 12px);
}
.mat-mdc-menu-item:not([disabled]):hover {
  background-color: var(--mat-menu-item-hover-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-menu-item:not([disabled]).cdk-program-focused, .mat-mdc-menu-item:not([disabled]).cdk-keyboard-focused, .mat-mdc-menu-item:not([disabled]).mat-mdc-menu-item-highlighted {
  background-color: var(--mat-menu-item-focus-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent));
}
@media (forced-colors: active) {
  .mat-mdc-menu-item {
    margin-top: 1px;
  }
}

.mat-mdc-menu-submenu-icon {
  width: var(--mat-menu-item-icon-size, 24px);
  height: 10px;
  fill: currentColor;
  padding-left: var(--mat-menu-item-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-submenu-icon {
  padding-right: var(--mat-menu-item-spacing, 12px);
  padding-left: 0;
}
[dir=rtl] .mat-mdc-menu-submenu-icon polygon {
  transform: scaleX(-1);
  transform-origin: center;
}
@media (forced-colors: active) {
  .mat-mdc-menu-submenu-icon {
    fill: CanvasText;
  }
}

.mat-mdc-menu-item .mat-mdc-menu-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
`],encapsulation:2,changeDetection:0})}return e})(),XL=new E("mat-menu-scroll-strategy",{providedIn:"root",factory:()=>{let e=u(ce);return()=>Vr(e)}});var aa=new WeakMap,QL=(()=>{class e{_canHaveBackdrop;_element=u(Z);_viewContainerRef=u(It);_menuItemInstance=u(mf,{optional:!0,self:!0});_dir=u(Mt,{optional:!0});_focusMonitor=u(an);_ngZone=u(re);_injector=u(ce);_scrollStrategy=u(XL);_changeDetectorRef=u(Je);_animationsDisabled=lt();_portal;_overlayRef=null;_menuOpen=!1;_closingActionsSubscription=at.EMPTY;_menuCloseSubscription=at.EMPTY;_pendingRemoval;_parentMaterialMenu;_parentInnerPadding;_openedBy=void 0;get _menu(){return this._menuInternal}set _menu(t){t!==this._menuInternal&&(this._menuInternal=t,this._menuCloseSubscription.unsubscribe(),t&&(this._parentMaterialMenu,this._menuCloseSubscription=t.close.subscribe(i=>{this._destroyMenu(i),(i==="click"||i==="tab")&&this._parentMaterialMenu&&this._parentMaterialMenu.closed.emit(i)})),this._menuItemInstance?._setTriggersSubmenu(this._triggersSubmenu()))}_menuInternal=null;constructor(t){this._canHaveBackdrop=t;let i=u(hf,{optional:!0});this._parentMaterialMenu=i instanceof Xd?i:void 0}ngOnDestroy(){this._menu&&this._ownsMenu(this._menu)&&aa.delete(this._menu),this._pendingRemoval?.unsubscribe(),this._menuCloseSubscription.unsubscribe(),this._closingActionsSubscription.unsubscribe(),this._overlayRef&&(this._overlayRef.dispose(),this._overlayRef=null)}get menuOpen(){return this._menuOpen}get dir(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}_triggersSubmenu(){return!!(this._menuItemInstance&&this._parentMaterialMenu&&this._menu)}_closeMenu(){this._menu?.close.emit()}_openMenu(t){if(this._triggerIsAriaDisabled())return;let i=this._menu;if(this._menuOpen||!i)return;this._pendingRemoval?.unsubscribe();let r=aa.get(i);aa.set(i,this),r&&r!==this&&r._closeMenu();let o=this._createOverlay(i),a=o.getConfig(),s=a.positionStrategy;this._setPosition(i,s),this._canHaveBackdrop?a.hasBackdrop=i.hasBackdrop==null?!this._triggersSubmenu():i.hasBackdrop:a.hasBackdrop=i.hasBackdrop??!1,o.hasAttached()||(o.attach(this._getPortal(i)),i.lazyContent?.attach(this.menuData)),this._closingActionsSubscription=this._menuClosingActions().subscribe(()=>this._closeMenu()),i.parentMenu=this._triggersSubmenu()?this._parentMaterialMenu:void 0,i.direction=this.dir,t&&i.focusFirstItem(this._openedBy||"program"),this._setIsMenuOpen(!0),i instanceof Xd&&(i._setIsOpen(!0),i._directDescendantItems.changes.pipe(Fe(i.close)).subscribe(()=>{s.withLockedPosition(!1).reapplyLastPosition(),s.withLockedPosition(!0)}))}focus(t,i){this._focusMonitor&&t?this._focusMonitor.focusVia(this._element,t,i):this._element.nativeElement.focus(i)}_destroyMenu(t){let i=this._overlayRef,r=this._menu;!i||!this.menuOpen||(this._closingActionsSubscription.unsubscribe(),this._pendingRemoval?.unsubscribe(),r instanceof Xd&&this._ownsMenu(r)?(this._pendingRemoval=r._animationDone.pipe(dn(1)).subscribe(()=>{i.detach(),aa.has(r)||r.lazyContent?.detach()}),r._setIsOpen(!1)):(i.detach(),r?.lazyContent?.detach()),r&&this._ownsMenu(r)&&aa.delete(r),this.restoreFocus&&(t==="keydown"||!this._openedBy||!this._triggersSubmenu())&&this.focus(this._openedBy),this._openedBy=void 0,this._setIsMenuOpen(!1))}_setIsMenuOpen(t){t!==this._menuOpen&&(this._menuOpen=t,this._menuOpen?this.menuOpened.emit():this.menuClosed.emit(),this._triggersSubmenu()&&this._menuItemInstance._setHighlighted(t),this._changeDetectorRef.markForCheck())}_createOverlay(t){if(!this._overlayRef){let i=this._getOverlayConfig(t);this._subscribeToPositions(t,i.positionStrategy),this._overlayRef=Hr(this._injector,i),this._overlayRef.keydownEvents().subscribe(r=>{this._menu instanceof Xd&&this._menu._handleKeydown(r)})}return this._overlayRef}_getOverlayConfig(t){return new Br({positionStrategy:Ur(this._injector,this._getOverlayOrigin()).withLockedPosition().withGrowAfterOpen().withTransformOriginOn(".mat-menu-panel, .mat-mdc-menu-panel"),backdropClass:t.backdropClass||"cdk-overlay-transparent-backdrop",panelClass:t.overlayPanelClass,scrollStrategy:this._scrollStrategy(),direction:this._dir||"ltr",disableAnimations:this._animationsDisabled})}_subscribeToPositions(t,i){t.setPositionClasses&&i.positionChanges.subscribe(r=>{this._ngZone.run(()=>{let o=r.connectionPair.overlayX==="start"?"after":"before",a=r.connectionPair.overlayY==="top"?"below":"above";t.setPositionClasses(o,a)})})}_setPosition(t,i){let[r,o]=t.xPosition==="before"?["end","start"]:["start","end"],[a,s]=t.yPosition==="above"?["bottom","top"]:["top","bottom"],[c,l]=[a,s],[d,p]=[r,o],f=0;if(this._triggersSubmenu()){if(p=r=t.xPosition==="before"?"start":"end",o=d=r==="end"?"start":"end",this._parentMaterialMenu){if(this._parentInnerPadding==null){let h=this._parentMaterialMenu.items.first;this._parentInnerPadding=h?h._getHostElement().offsetTop:0}f=a==="bottom"?this._parentInnerPadding:-this._parentInnerPadding}}else t.overlapTrigger||(c=a==="top"?"bottom":"top",l=s==="top"?"bottom":"top");i.withPositions([{originX:r,originY:c,overlayX:d,overlayY:a,offsetY:f},{originX:o,originY:c,overlayX:p,overlayY:a,offsetY:f},{originX:r,originY:l,overlayX:d,overlayY:s,offsetY:-f},{originX:o,originY:l,overlayX:p,overlayY:s,offsetY:-f}])}_menuClosingActions(){let t=this._getOutsideClickStream(this._overlayRef),i=this._overlayRef.detachments(),r=this._parentMaterialMenu?this._parentMaterialMenu.closed:H(),o=this._parentMaterialMenu?this._parentMaterialMenu._hovered().pipe(We(a=>this._menuOpen&&a!==this._menuItemInstance)):H();return Xn(t,r,o,i)}_getPortal(t){return(!this._portal||this._portal.templateRef!==t.templateRef)&&(this._portal=new Kn(t.templateRef,this._viewContainerRef)),this._portal}_ownsMenu(t){return aa.get(t)===this}_triggerIsAriaDisabled(){return N(this._element.nativeElement.getAttribute("aria-disabled"))}static \u0275fac=function(i){Vs()};static \u0275dir=C({type:e})}return e})(),ID=(()=>{class e extends QL{_cleanupTouchstart;_hoverSubscription=at.EMPTY;get _deprecatedMatMenuTriggerFor(){return this.menu}set _deprecatedMatMenuTriggerFor(t){this.menu=t}get menu(){return this._menu}set menu(t){this._menu=t}menuData;restoreFocus=!0;menuOpened=new pe;onMenuOpen=this.menuOpened;menuClosed=new pe;onMenuClose=this.menuClosed;constructor(){super(!0);let t=u(Qe);this._cleanupTouchstart=t.listen(this._element.nativeElement,"touchstart",i=>{Pr(i)||(this._openedBy="touch")},{passive:!0})}triggersSubmenu(){return super._triggersSubmenu()}toggleMenu(){return this.menuOpen?this.closeMenu():this.openMenu()}openMenu(){this._openMenu(!0)}closeMenu(){this._closeMenu()}updatePosition(){this._overlayRef?.updatePosition()}ngAfterContentInit(){this._handleHover()}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTouchstart(),this._hoverSubscription.unsubscribe()}_getOverlayOrigin(){return this._element}_getOutsideClickStream(t){return t.backdropClick()}_handleMousedown(t){Tr(t)||(this._openedBy=t.button===0?"mouse":void 0,this.triggersSubmenu()&&t.preventDefault())}_handleKeydown(t){let i=t.keyCode;(i===13||i===32)&&(this._openedBy="keyboard"),this.triggersSubmenu()&&(i===39&&this.dir==="ltr"||i===37&&this.dir==="rtl")&&(this._openedBy="keyboard",this.openMenu())}_handleClick(t){this.triggersSubmenu()?(t.stopPropagation(),this.openMenu()):this.toggleMenu()}_handleHover(){this.triggersSubmenu()&&this._parentMaterialMenu&&(this._hoverSubscription=this._parentMaterialMenu._hovered().subscribe(t=>{t===this._menuItemInstance&&!t.disabled&&this._parentMaterialMenu?._panelAnimationState!=="void"&&(this._openedBy="mouse",this._openMenu(!1))}))}static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["","mat-menu-trigger-for",""],["","matMenuTriggerFor",""]],hostAttrs:[1,"mat-mdc-menu-trigger"],hostVars:3,hostBindings:function(i,r){i&1&&Ce("click",function(a){return r._handleClick(a)})("mousedown",function(a){return r._handleMousedown(a)})("keydown",function(a){return r._handleKeydown(a)}),i&2&&Y("aria-haspopup",r.menu?"menu":null)("aria-expanded",r.menuOpen)("aria-controls",r.menuOpen?r.menu==null?null:r.menu.panelId:null)},inputs:{_deprecatedMatMenuTriggerFor:[0,"mat-menu-trigger-for","_deprecatedMatMenuTriggerFor"],menu:[0,"matMenuTriggerFor","menu"],menuData:[0,"matMenuTriggerData","menuData"],restoreFocus:[0,"matMenuTriggerRestoreFocus","restoreFocus"]},outputs:{menuOpened:"menuOpened",onMenuOpen:"onMenuOpen",menuClosed:"menuClosed",onMenuClose:"onMenuClose"},exportAs:["matMenuTrigger"],features:[ze]})}return e})();var DD=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({imports:[Lt,uf,ot,Ss]})}return e})();function e$(e,n){if(e&1&&(A(0,"a",0)(1,"mat-icon"),ve(2,"help"),O()()),e&2){ne();let t=mu(0);Y("href",t,Jn)}}function t$(e,n){if(e&1&&(A(0,"button",1)(1,"mat-icon"),ve(2,"help"),O()()),e&2){ne();let t=mu(0);me("matMenuTriggerFor",t)}}var kD=(()=>{class e{action=k.required();static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["hra-help-button"]],inputs:{action:[1,"action"]},decls:3,vars:2,consts:[["mat-icon-button","","aria-label","Visit help and documentation page","hraPlainTooltip","Help & documentation"],["mat-icon-button","","aria-label","Open help and documentation menu","hraPlainTooltip","Help & documentation",3,"matMenuTriggerFor"]],template:function(i,r){if(i&1&&(Bf(0),oe(1,e$,3,1,"a",0)(2,t$,3,1,"button",1)),i&2){let o=Vf(r.action());R(),ae(typeof o=="string"?1:2)}},dependencies:[ft,At,oa,DD,ID,$t,fi],styles:["[_nghost-%COMP%]{display:block}"],changeDetection:0})}return e})();var MD=(()=>{class e{size=k.required({alias:"hraIconButtonSize"});static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["","hraIconButtonSize",""]],hostVars:2,hostBindings:function(i,r){i&2&&qe("hra-icon-button-size-"+r.size())},inputs:{size:[1,"hraIconButtonSize","size"]}})}return e})();var AD=(()=>{class e{variant=k("dark",{alias:"hraIconButtonVariant"});static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["","hraIconButtonVariant",""]],hostVars:2,hostBindings:function(i,r){i&2&&qe("hra-icon-button-variant-"+r.variant())},inputs:{variant:[1,"hraIconButtonVariant","variant"]}})}return e})();var Ms=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({imports:[$t,ft]})}return e})();var ff=["*"],r$=["container"],o$=[[["hra-rich-tooltip-tagline"]],[["hra-rich-tooltip-content"]],[["hra-rich-tooltip-actions"]]],a$=["hra-rich-tooltip-tagline","hra-rich-tooltip-content","hra-rich-tooltip-actions"];function s$(e,n){if(e&1&&ve(0),e&2){let t=ne().$implicit;Xt(" ",t.tagline()," ")}}function c$(e,n){if(e&1&&ve(0),e&2){let t=ne().$implicit;Xt(" ",t.description()," ")}}function l$(e,n){if(e&1){let t=Zs();A(0,"button",7),Ce("click",function(){Qi(t);let r=ne(2).$implicit;return Ji(r.actionClick.emit())}),ve(1),O()}if(e&2){let t=ne(2).$implicit;R(),ct(t.actionText())}}function d$(e,n){if(e&1&&oe(0,l$,2,1,"button",6),e&2){let t=ne().$implicit;ae(t.actionText()?0:-1)}}function u$(e,n){e&1&&(A(0,"div",2)(1,"div",3),$(2,0,null,s$,1,1),O(),A(4,"div",4),$(5,1,null,c$,1,1),O(),A(7,"div",5),$(8,2,null,d$,1,1),O()())}var p$=(()=>{class e{static ngTemplateContextGuard(t,i){return!0}static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["ng-template","hraRichTooltipContext",""]]})}return e})(),RD=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["hra-rich-tooltip-tagline"]],ngContentSelectors:ff,decls:1,vars:0,template:function(i,r){i&1&&(be(),$(0))},encapsulation:2,changeDetection:0})}return e})(),TD=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["hra-rich-tooltip-content"]],ngContentSelectors:ff,decls:1,vars:0,template:function(i,r){i&1&&(be(),$(0))},encapsulation:2,changeDetection:0})}return e})(),PD=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["hra-rich-tooltip-actions"]],ngContentSelectors:ff,decls:1,vars:0,template:function(i,r){i&1&&(be(),$(0))},encapsulation:2,changeDetection:0})}return e})(),OD=(()=>{class e{controller=void 0;static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["","hraRichTooltipClose",""]],hostBindings:function(i,r){i&1&&Ce("click",function(){return r.controller==null?null:r.controller.close()})}})}return e})(),sa=(()=>{class e{template=ir.required("container",{read:Nn});closeDirectives=Ys(OD,{descendants:!0});static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["hra-rich-tooltip-container"]],contentQueries:function(i,r,o){i&1&&Jr(o,r.closeDirectives,OD,5),i&2&&wi()},viewQuery:function(i,r){i&1&&Ws(r.template,r$,5,Nn),i&2&&wi()},exportAs:["hraRichTooltipContainer"],ngContentSelectors:a$,decls:2,vars:0,consts:[["container",""],["hraRichTooltipContext",""],[1,"container"],[1,"tagline"],[1,"content"],[1,"actions"],["mat-button","","color","accent"],["mat-button","","color","accent",3,"click"]],template:function(i,r){i&1&&(be(o$),Qr(0,u$,10,0,"ng-template",1,0,qs))},dependencies:[p$,$t,Td],styles:["[_nghost-%COMP%]{display:block}.container[_ngcontent-%COMP%]{max-width:19.5rem;width:fit-content;background-color:var(--mat-sys-secondary-container);border-radius:.5rem;box-shadow:0 .125rem .25rem .125rem rgb(from var(--mat-sys-shadow) r g b/24%)}.container[_ngcontent-%COMP%]   .tagline[_ngcontent-%COMP%]{padding:.75rem 1rem .25rem;font:var(--mat-sys-label-medium);letter-spacing:var(--mat-sys-label-medium-tracking);color:var(--mat-sys-on-surface)}.container[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]{padding:0 1rem .25rem;font:var(--mat-sys-label-medium);letter-spacing:var(--mat-sys-label-medium-tracking);color:var(--mat-sys-primary)}.container[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%]{padding:0 .5rem .25rem}.container[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{font:var(--mat-sys-label-medium);letter-spacing:var(--mat-sys-label-medium-tracking)}"],changeDetection:0})}return e})();var h$=8,f$=[{originX:"center",originY:"bottom",overlayX:"center",overlayY:"top"},{originX:"end",originY:"bottom",overlayX:"start",overlayY:"top"},{originX:"start",originY:"bottom",overlayX:"end",overlayY:"top"},{originX:"center",originY:"top",overlayX:"center",overlayY:"bottom"},{originX:"end",originY:"top",overlayX:"start",overlayY:"bottom"},{originX:"start",originY:"top",overlayX:"end",overlayY:"bottom"}],ND=(()=>{class e{customContainer=k(void 0,{alias:"hraRichTooltip"});tagline=k("",{alias:"hraRichTooltipTagline"});description=k("",{alias:"hraRichTooltipDescription"});actionText=k("",{alias:"hraRichTooltipActionText"});positions=k(f$,{alias:"hraRichTooltipPositions"});actionClick=Ks({alias:"hraRichTooltipActionClick"});elementRef=u(Z);viewContainerRef=u(It);overlay=u(Kd);plainTooltip=u(Zr,{optional:!0,self:!0});positionStrategy=ke(()=>this.overlay.position().flexibleConnectedTo(this.elementRef).withFlexibleDimensions(!0).withGrowAfterOpen(!0).withPositions(this.positions()).withViewportMargin(h$));overlayRef=this.overlay.create({disposeOnNavigation:!0,hasBackdrop:!1,positionStrategy:this.positionStrategy(),scrollStrategy:this.overlay.scrollStrategies.reposition()});isOpen=z(!1);container;constructor(){mt(t=>{let i=this.customContainer();if(i)this.container=i;else{let r=this.viewContainerRef.createComponent(sa);this.container=r.instance,t(()=>r.destroy())}}),mt(()=>{this.overlayRef.updatePositionStrategy(this.positionStrategy())}),this.overlayRef.outsidePointerEvents().pipe(fr()).subscribe(t=>{this.elementRef.nativeElement.contains(t.target)||this.close()}),this.overlayRef.keydownEvents().pipe(We(t=>t.key==="Escape"&&!Wt(t)),fr()).subscribe(t=>{t.preventDefault(),this.close()})}open(){this.isOpen()||(this.attach(),this.isOpen.set(!0),this.plainTooltip&&(this.plainTooltip.disabled=!0))}close(){this.isOpen()&&(this.detach(),this.isOpen.set(!1),this.plainTooltip&&(this.plainTooltip.disabled=!1))}toggle(){this.isOpen()?this.close():this.open()}attach(){let t=this.container.template(),i=new Kn(t,this.viewContainerRef,{$implicit:this});this.container.closeDirectives().forEach(r=>r.controller=this),this.overlayRef.attach(i)}detach(){this.overlayRef.detach()}static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["","hraRichTooltip",""]],hostVars:1,hostBindings:function(i,r){i&1&&Ce("click",function(){return r.toggle()}),i&2&&Y("aria-expanded",r.isOpen())},inputs:{customContainer:[1,"hraRichTooltip","customContainer"],tagline:[1,"hraRichTooltipTagline","tagline"],description:[1,"hraRichTooltipDescription","description"],actionText:[1,"hraRichTooltipActionText","actionText"],positions:[1,"hraRichTooltipPositions","positions"]},outputs:{actionClick:"hraRichTooltipActionClick"}})}return e})();var FD=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({imports:[sa]})}return e})();var v$=[[["","hraInfoButtonTagline",""]],"*",[["","hraInfoButtonActions",""]]],_$=["[hraInfoButtonTagline]","*","[hraInfoButtonActions]"],b$=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["","hraInfoButtonTagline",""]]})}return e})(),y$=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275dir=C({type:e,selectors:[["","hraInfoButtonActions",""]]})}return e})(),zD=(()=>{class e{label=k("More information");static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["hra-info-button"]],inputs:{label:[1,"label"]},ngContentSelectors:_$,decls:11,vars:2,consts:[["tooltip",""],["mat-icon-button","","hraPlainTooltip","Info",3,"hraRichTooltip"]],template:function(i,r){if(i&1&&(be(v$),A(0,"button",1)(1,"mat-icon"),ve(2,"info"),O()(),A(3,"hra-rich-tooltip-container",null,0)(5,"hra-rich-tooltip-tagline"),$(6),O(),A(7,"hra-rich-tooltip-content"),$(8,1),O(),A(9,"hra-rich-tooltip-actions"),$(10,2),O()()),i&2){let o=nr(4);me("hraRichTooltip",o),Y("aria-label",r.label())}},dependencies:[ft,At,$t,fi,oa,FD,ND,RD,TD,PD,sa],styles:["[_nghost-%COMP%]{display:inline-block}"],changeDetection:0})}return e})();var x$=[[["","hraNavigationButtonTagline",""]],[["","hraNavigationButtonDescription",""]],[["","hraNavigationIcon","",3,"hraNavigationIcon","leading"]],[["","hraNavigationIcon","leading"]]],w$=["[hraNavigationButtonTagline]","[hraNavigationButtonDescription]","[hraNavigationIcon]:not([hraNavigationIcon='leading'])","[hraNavigationIcon='leading']"];function C$(e,n){e&1&&Be(0,"div",2)}function S$(e,n){e&1&&$(0,3)}var LD=(()=>{class e{link=k.required();variant=k("basic");indented=k(!1,{transform:N});static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["hra-navigation-button"]],hostVars:2,hostBindings:function(i,r){i&2&&qe("hra-navigation-button-"+r.variant())},inputs:{link:[1,"link"],variant:[1,"variant"],indented:[1,"indented"]},ngContentSelectors:w$,decls:8,vars:2,consts:[["matRipple","","hraFeature","navigation-button","hraClickEvent",""],[1,"content"],[1,"indent"],[1,"text-container"]],template:function(i,r){i&1&&(be(x$),A(0,"a",0)(1,"div",1),oe(2,C$,1,0,"div",2)(3,S$,1,0),A(4,"div",3),$(5),$(6,1),O(),$(7,2),O()()),i&2&&(Y("href",r.link(),Jn),R(2),ae(r.indented()?2:3))},dependencies:[An,on,_r,Lt,Rn],styles:["[_nghost-%COMP%]{display:block}[_nghost-%COMP%]   a[_ngcontent-%COMP%]{display:block;min-height:2.75rem;border-radius:.5rem;text-decoration:none;cursor:pointer}[_nghost-%COMP%]   a[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--mat-sys-primary);outline-offset:-2px}[_nghost-%COMP%]   a[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.75rem}[_nghost-%COMP%]   a[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]:has(.supporting-text){align-items:flex-start}[_nghost-%COMP%]   a[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .indent[_ngcontent-%COMP%]{width:1.5rem;height:1.5rem;flex-shrink:0}[_nghost-%COMP%]   a[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .text-container[_ngcontent-%COMP%]{flex:1;display:flex;flex-direction:column;justify-content:center}[_nghost-%COMP%]   a[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .text-container[_ngcontent-%COMP%]:has(.label){color:var(--mat-sys-secondary);font:var(--mat-sys-label-medium);letter-spacing:var(--mat-sys-label-medium-tracking)}[_nghost-%COMP%]   a[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .text-container[_ngcontent-%COMP%]:has(.supporting-text){color:var(--mat-sys-primary);font:var(--mat-sys-label-small);letter-spacing:var(--mat-sys-label-small-tracking);margin-top:.125rem}[_nghost-%COMP%]   a[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]:has(.leading-icon), [_nghost-%COMP%]   a[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]:has(.trailing-icon){color:var(--mat-sys-secondary);flex-shrink:0}.hra-navigation-button-basic[_nghost-%COMP%]   a[_ngcontent-%COMP%]{padding:.5rem .75rem}.hra-navigation-button-basic[_nghost-%COMP%]   a[_ngcontent-%COMP%]:hover{background-color:rgb(from var(--mat-sys-secondary) r g b/8%)}.hra-navigation-button-basic[_nghost-%COMP%]   .text-container[_ngcontent-%COMP%]{gap:.125rem}.hra-navigation-button-cta[_nghost-%COMP%]   a[_ngcontent-%COMP%]{padding:1rem;background-color:var(--mat-sys-surface-container-low);border:.0625rem solid var(--mat-sys-outline-variant)}.hra-navigation-button-cta[_nghost-%COMP%]   a[_ngcontent-%COMP%]:hover{background-color:rgb(from var(--mat-sys-secondary) r g b/8%)}.hra-navigation-button-cta[_nghost-%COMP%]   .text-container[_ngcontent-%COMP%]{gap:.25rem}"],changeDetection:0})}return e})();var E$=["*"],I$=e=>({toggled:e}),$D=(()=>{class e{toggled=Kf(!1);static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["hra-navigation-category-toggle"]],inputs:{toggled:[1,"toggled"]},outputs:{toggled:"toggledChange"},ngContentSelectors:E$,decls:5,vars:4,consts:[["disableRipple","",1,"toggle",3,"change","hraClickEvent","checked"],[1,"text"],[1,"icon"]],template:function(i,r){i&1&&(be(),A(0,"mat-button-toggle",0),Ce("change",function(a){return r.toggled.set(a.source.checked)}),A(1,"span",1),$(2),O(),A(3,"mat-icon",2),ve(4,"expand_more"),O()()),i&2&&me("hraClickEvent",Uf(2,I$,r.toggled()))("checked",r.toggled())},dependencies:[An,on,ws,zd,ft,At],styles:["[_nghost-%COMP%]{display:block;--mat-sys-on-surface: light-dark(#1a1c1e, #e2e7ef);--mat-sys-on-surface-variant: light-dark(#414751, #c1c7d4);--mat-button-toggle-focus-state-layer-opacity: 0;--mat-button-toggle-hover-state-layer-opacity: 0;--mat-button-toggle-label-text-font: var(--mat-sys-body-large-font);--mat-button-toggle-label-text-line-height: var(--mat-sys-body-large-line-height);--mat-button-toggle-label-text-size: var(--mat-sys-body-large-size);--mat-button-toggle-label-text-tracking: var(--mat-sys-body-large-tracking);--mat-button-toggle-label-text-weight: 600;--mat-button-toggle-selected-state-background-color: transparent;--mat-button-toggle-selected-state-text-color: var(--hra-navigation-category-toggle-text-color, var(--mat-sys-on-surface));--mat-button-toggle-text-color: var(--hra-navigation-category-toggle-text-color, var(--mat-sys-on-surface))}[_nghost-%COMP%]   .toggle[_ngcontent-%COMP%]{border:none;border-radius:var(--mat-sys-corner-extra-small)}[_nghost-%COMP%]   .toggle[_ngcontent-%COMP%]   .text[_ngcontent-%COMP%]{display:inline-block;margin-right:.125rem;font:var(--hra-navigation-category-toggle-text-font);letter-spacing:var(--hra-navigation-category-toggle-text-tracking)}[_nghost-%COMP%]   .toggle[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%]{width:var(--hra-navigation-category-toggle-icon-size, 1.5rem);height:var(--hra-navigation-category-toggle-icon-size, 1.5rem);font-size:var(--hra-navigation-category-toggle-icon-size, 1.5rem);line-height:var(--hra-navigation-category-toggle-icon-size, 1.5rem)}@media(prefers-reduced-motion:no-preference){[_nghost-%COMP%]   .toggle[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%]{transition:transform .2s cubic-bezier(.2,0,0,1)}}[_nghost-%COMP%]   .toggle.mat-button-toggle-checked[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%]{transform:rotate(180deg)}:is([_nghost-%COMP%]   .toggle.mat-button-toggle-checked[_ngcontent-%COMP%], [_nghost-%COMP%]   .toggle[_ngcontent-%COMP%]:hover, [_nghost-%COMP%]   .toggle[_ngcontent-%COMP%]:has(:focus-visible))   .text[_ngcontent-%COMP%]{text-decoration:underline;text-underline-offset:.25rem;text-decoration-thickness:.125rem;text-decoration-color:var(--mat-sys-tertiary);text-decoration-color:var(--hra-navigation-category-toggle-underline-color, var(--mat-sys-tertiary))}[_nghost-%COMP%]   .toggle[_ngcontent-%COMP%]     .mat-button-toggle-label-content{display:inline-flex;align-items:center;padding:0 .5rem}[_nghost-%COMP%]   .toggle[_ngcontent-%COMP%]     button:focus-visible{outline:2px solid var(--hra-navigation-category-toggle-focus-color, var(--mat-sys-on-surface));outline-offset:-2px}"],changeDetection:0})}return e})();var D$=Pi({id:Re().brand(),label:Re(),icon:Re(),isFontIcon:ci().optional(),link:Re()}).meta({id:"SocialMedia"}),gf=Pi({$schema:Re(),socials:D$.array()}).meta({id:"Socials"});var jD={$schema:"../types/social-media.schema.json",socials:[{id:"linkedin",label:"Connect with CNS on LinkedIn",icon:"social:linkedin",link:"https://www.linkedin.com/company/cns-indiana-university-bloomington"},{id:"youtube",label:"Learn about CNS on YouTube",icon:"social:youtube",link:"https://www.youtube.com/@CNSCenter/"},{id:"instagram",label:"Connect with CNS on Instagram",icon:"social:instagram",link:"https://www.instagram.com/cns_at_iu/"},{id:"facebook",label:"Connect with CNS on Facebook",icon:"social:facebook",link:"https://www.facebook.com/cnscenter/"},{id:"github",label:"CNS GitHub",icon:"social:github",link:"https://github.com/hubmapconsortium/hra-ui"},{id:"bluesky",label:"Connect with CNS on Bluesky",icon:"social:bluesky",link:"https://bsky.app/profile/cnscenter.bsky.social"},{id:"x",label:"Connect with CNS on X (formerly Twitter)",icon:"social:x",link:"https://twitter.com/cnscenter"},{id:"email",label:"Email us",icon:"email",link:"mailto:infoccf@iu.edu",isFontIcon:!0}]};var vf=gf.parse(jD).socials,M$=vf.map(({id:e})=>e);var BD=Zt(()=>vf),_f=BD[0],A$=BD[1];function O$(e,n){if(e&1&&Be(0,"mat-icon",1),e&2){let t=ne();me("fontIcon",t.data().icon)}}function R$(e,n){if(e&1&&Be(0,"mat-icon",2),e&2){let t=ne();me("svgIcon",t.data().icon)}}var Q7=(()=>{class e{id=k.required();size=k("large");variant=k("dark");socials=_f();data=ke(()=>Da(this.socials,({id:t})=>t===this.id()));static \u0275fac=function(i){return new(i||e)};static \u0275cmp=T({type:e,selectors:[["hra-social-media-button"]],inputs:{id:[1,"id"],size:[1,"size"],variant:[1,"variant"]},decls:3,vars:5,consts:[["mat-icon-button","","hraFeature","social-media","hraClickEvent","","target","_blank","rel","noopener noreferrer",3,"hraIconButtonVariant","hraIconButtonSize"],[3,"fontIcon"],[3,"svgIcon"]],template:function(i,r){i&1&&(A(0,"a",0),oe(1,O$,1,1,"mat-icon",1)(2,R$,1,1,"mat-icon",2),O()),i&2&&(me("hraIconButtonVariant",r.variant())("hraIconButtonSize",r.size()),Y("aria-label",r.data().label)("href",r.data().link,Jn),R(),ae(r.data().isFontIcon?1:2))},dependencies:[An,on,_r,Ms,fi,At,MD,AD],styles:["[_nghost-%COMP%]{display:inline-block}"],changeDetection:0})}return e})();var bee=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=q({type:e});static \u0275inj=W({imports:[$t,ws,Jh,Ms,zD,XI,wD,kD,LD,$D,$d,$t,ws,Jh,Ms]})}return e})();export{Qt as a,Ae as b,et as c,Di as d,Vt as e,lo as f,jn as g,Bn as h,Lu as i,fo as j,Ut as k,Xg as l,wM as m,CM as n,SM as o,sv as p,EM as q,ur as r,dv as s,Pt as t,wn as u,Ia as v,Da as w,PM as x,LM as y,zB as z,LB as A,$B as B,jB as C,BB as D,Vx as E,Re as F,Ux as G,y2 as H,Hx as I,ci as J,x2 as K,w2 as L,Jp as M,$O as N,C2 as O,BO as P,Pi as Q,li as R,Gx as S,em as T,S2 as U,Ba as V,Oo as W,E2 as X,I2 as Y,Ni as Z,nm as _,pR as $,fr as aa,Z2 as ba,G2 as ca,xl as da,u0 as ea,sm as fa,n0 as ga,vr as ha,uU as ia,UR as ja,GR as ka,YR as la,mU as ma,hU as na,pt as oa,Gt as pa,M0 as qa,Zt as ra,T1 as sa,JR as ta,hm as ua,nE as va,vh as wa,_r as xa,ld as ya,Go as za,on as Aa,RN as Ba,TN as Ca,oF as Da,aF as Ea,sF as Fa,uE as Ga,ud as Ha,sE as Ia,Ar as Ja,Wi as Ka,Wo as La,lE as Ma,xh as Na,wh as Oa,Ch as Pa,o3 as Qa,mE as Ra,Or as Sa,XN as Ta,bE as Ua,Mn as Va,eF as Wa,iF as Xa,tF as Ya,Ve as Za,Ph as _a,zt as $a,rt as ab,Mt as bb,qh as cb,az as db,gi as eb,bI as fb,ot as gb,Xi as hb,uL as ib,$r as jb,JY as kb,Ss as lb,nf as mb,Ct as nb,Is as ob,Kn as pb,jd as qb,aX as rb,sX as sb,tD as tb,Wt as ub,lD as vb,Vr as wb,uD as xb,Br as yb,cf as zb,Zd as Ab,gD as Bb,df as Cb,Hr as Db,Kd as Eb,sf as Fb,vL as Gb,uf as Hb,EG as Ib,An as Jb,cF as Kb,x8 as Lb,an as Mb,EF as Nb,zh as Ob,_5 as Pb,WE as Qb,XE as Rb,JE as Sb,$F as Tb,BF as Ub,VF as Vb,$h as Wb,Fr as Xb,HF as Yb,ZF as Zb,aI as _b,I8 as $b,WF as ac,lt as bc,ef as cc,QI as dc,oa as ec,At as fc,ft as gc,Mh as hc,_d as ic,yF as jc,xF as kc,wF as lc,CF as mc,SF as nc,ia as oc,ra as pc,Rn as qc,Tn as rc,fi as sc,Lt as tc,Td as uc,$t as vc,xs as wc,sz as xc,yI as yc,pz as zc,zd as Ac,ws as Bc,BI as Cc,VI as Dc,wI as Ec,DI as Fc,D9 as Gc,k9 as Hc,$z as Ic,jz as Jc,M9 as Kc,AK as Lc,rL as Mc,OK as Nc,Jh as Oc,Yz as Pc,Xz as Qc,LI as Rc,Z9 as Sc,G9 as Tc,KI as Uc,jK as Vc,VK as Wc,XI as Xc,Cs as Yc,sL as Zc,uY as _c,lL as $c,wD as ad,$I as bd,SD as cd,jI as dd,X9 as ed,Q9 as fd,BL as gd,nK as hd,VL as id,mf as jd,Xd as kd,ID as ld,DD as md,kD as nd,MD as od,AD as pd,b$ as qd,y$ as rd,zD as sd,$D as td,gf as ud,M$ as vd,A$ as wd,Q7 as xd,bee as yd};
