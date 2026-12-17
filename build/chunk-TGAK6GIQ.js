import{a as Qe}from"./chunk-FUWU6YEC.js";import{a as Je}from"./chunk-7SALIOEM.js";import{b as H,c as Ke,i as qe,j as Ze}from"./chunk-Z6C6VOJK.js";import{Aa as N,Ga as Ne,Jb as L,Ka as I,Va as Ie,aa as De,ac as je,bd as ze,dd as $e,ec as We,ed as Ge,fc as j,gb as Le,gc as Fe,h as Ae,jc as He,ra as D,sc as Ve,ua as Be,uc as W,xa as B,yd as F}from"./chunk-MNQZZ3XI.js";import{A as z,B as Y,C as ee,Cc as f,Eb as p,Fa as pe,Fb as n,G as te,Gb as c,Hb as C,Hc as A,I as re,Ja as ue,K as ie,Lb as fe,Mb as _e,Nb as T,O as ne,Qb as ve,Ra as S,Rc as b,Sb as y,Ua as o,V as oe,W as ae,Wb as Ce,Xb as ye,Y as w,Yb as be,Z as O,_ as ce,aa as P,ac as Me,bc as E,bd as Ee,c as K,cc as R,cd as Re,d as q,dc as xe,ec as s,f as Z,fa as se,fc as ke,ga as me,gb as v,gc as U,h as V,hb as ge,ia as le,ka as l,m as J,mb as he,nd as Ue,qc as we,r as u,s as X,sc as Oe,ua as $,va as de,vb as d,wc as Pe,xc as Se,yb as g,yc as Te,zb as h}from"./chunk-CZOBXBJE.js";import{a as _}from"./chunk-QXIBXHVB.js";var st=["determinateSpinner"];function mt(t,a){if(t&1&&($(),n(0,"svg",11),C(1,"circle",12),c()),t&2){let e=y();d("viewBox",e._viewBox()),o(),E("stroke-dasharray",e._strokeCircumference(),"px")("stroke-dashoffset",e._strokeCircumference()/2,"px")("stroke-width",e._circleStrokeWidth(),"%"),d("r",e._circleRadius())}}var lt=new le("mat-progress-spinner-default-options",{providedIn:"root",factory:()=>({diameter:Xe})}),Xe=100,dt=10,Ye=(()=>{class t{_elementRef=l(ue);_noopAnimations;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;_defaultColor="primary";_determinateCircle;constructor(){let e=l(lt),r=je(),i=this._elementRef.nativeElement;this._noopAnimations=r==="di-disabled"&&!!e&&!e._forceAnimations,this.mode=i.nodeName.toLowerCase()==="mat-spinner"?"indeterminate":"determinate",!this._noopAnimations&&r==="reduced-motion"&&i.classList.add("mat-progress-spinner-reduced-motion"),e&&(e.color&&(this.color=this._defaultColor=e.color),e.diameter&&(this.diameter=e.diameter),e.strokeWidth&&(this.strokeWidth=e.strokeWidth))}mode;get value(){return this.mode==="determinate"?this._value:0}set value(e){this._value=Math.max(0,Math.min(100,e||0))}_value=0;get diameter(){return this._diameter}set diameter(e){this._diameter=e||0}_diameter=Xe;get strokeWidth(){return this._strokeWidth??this.diameter/10}set strokeWidth(e){this._strokeWidth=e||0}_strokeWidth;_circleRadius(){return(this.diameter-dt)/2}_viewBox(){let e=this._circleRadius()*2+this.strokeWidth;return`0 0 ${e} ${e}`}_strokeCircumference(){return 2*Math.PI*this._circleRadius()}_strokeDashOffset(){return this.mode==="determinate"?this._strokeCircumference()*(100-this._value)/100:null}_circleStrokeWidth(){return this.strokeWidth/this.diameter*100}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=v({type:t,selectors:[["mat-progress-spinner"],["mat-spinner"]],viewQuery:function(r,i){if(r&1&&Ce(st,5),r&2){let m;ye(m=be())&&(i._determinateCircle=m.first)}},hostAttrs:["role","progressbar","tabindex","-1",1,"mat-mdc-progress-spinner","mdc-circular-progress"],hostVars:18,hostBindings:function(r,i){r&2&&(d("aria-valuemin",0)("aria-valuemax",100)("aria-valuenow",i.mode==="determinate"?i.value:null)("mode",i.mode),xe("mat-"+i.color),E("width",i.diameter,"px")("height",i.diameter,"px")("--mat-progress-spinner-size",i.diameter+"px")("--mat-progress-spinner-active-indicator-width",i.diameter+"px"),R("_mat-animation-noopable",i._noopAnimations)("mdc-circular-progress--indeterminate",i.mode==="indeterminate"))},inputs:{color:"color",mode:"mode",value:[2,"value","value",b],diameter:[2,"diameter","diameter",b],strokeWidth:[2,"strokeWidth","strokeWidth",b]},exportAs:["matProgressSpinner"],decls:14,vars:11,consts:[["circle",""],["determinateSpinner",""],["aria-hidden","true",1,"mdc-circular-progress__determinate-container"],["xmlns","http://www.w3.org/2000/svg","focusable","false",1,"mdc-circular-progress__determinate-circle-graphic"],["cx","50%","cy","50%",1,"mdc-circular-progress__determinate-circle"],["aria-hidden","true",1,"mdc-circular-progress__indeterminate-container"],[1,"mdc-circular-progress__spinner-layer"],[1,"mdc-circular-progress__circle-clipper","mdc-circular-progress__circle-left"],[3,"ngTemplateOutlet"],[1,"mdc-circular-progress__gap-patch"],[1,"mdc-circular-progress__circle-clipper","mdc-circular-progress__circle-right"],["xmlns","http://www.w3.org/2000/svg","focusable","false",1,"mdc-circular-progress__indeterminate-circle-graphic"],["cx","50%","cy","50%"]],template:function(r,i){if(r&1&&(he(0,mt,2,8,"ng-template",null,0,Te),n(2,"div",2,1),$(),n(4,"svg",3),C(5,"circle",4),c()(),de(),n(6,"div",5)(7,"div",6)(8,"div",7),T(9,8),c(),n(10,"div",9),T(11,8),c(),n(12,"div",10),T(13,8),c()()()),r&2){let m=Me(1);o(4),d("viewBox",i._viewBox()),o(),E("stroke-dasharray",i._strokeCircumference(),"px")("stroke-dashoffset",i._strokeDashOffset(),"px")("stroke-width",i._circleStrokeWidth(),"%"),d("r",i._circleRadius()),o(4),p("ngTemplateOutlet",m),o(2),p("ngTemplateOutlet",m),o(2),p("ngTemplateOutlet",m)}},dependencies:[Ee],styles:[`.mat-mdc-progress-spinner {
  --mat-progress-spinner-animation-multiplier: 1;
  display: block;
  overflow: hidden;
  line-height: 0;
  position: relative;
  direction: ltr;
  transition: opacity 250ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mat-mdc-progress-spinner circle {
  stroke-width: var(--mat-progress-spinner-active-indicator-width, 4px);
}
.mat-mdc-progress-spinner._mat-animation-noopable, .mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__determinate-circle {
  transition: none !important;
}
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-circle-graphic,
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__spinner-layer,
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-container {
  animation: none !important;
}
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-container circle {
  stroke-dasharray: 0 !important;
}
@media (forced-colors: active) {
  .mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic,
  .mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle {
    stroke: currentColor;
    stroke: CanvasText;
  }
}

.mat-progress-spinner-reduced-motion {
  --mat-progress-spinner-animation-multiplier: 1.25;
}

.mdc-circular-progress__determinate-container,
.mdc-circular-progress__indeterminate-circle-graphic,
.mdc-circular-progress__indeterminate-container,
.mdc-circular-progress__spinner-layer {
  position: absolute;
  width: 100%;
  height: 100%;
}

.mdc-circular-progress__determinate-container {
  transform: rotate(-90deg);
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__determinate-container {
  opacity: 0;
}

.mdc-circular-progress__indeterminate-container {
  font-size: 0;
  letter-spacing: 0;
  white-space: nowrap;
  opacity: 0;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__indeterminate-container {
  opacity: 1;
  animation: mdc-circular-progress-container-rotate calc(1568.2352941176ms * var(--mat-progress-spinner-animation-multiplier)) linear infinite;
}

.mdc-circular-progress__determinate-circle-graphic,
.mdc-circular-progress__indeterminate-circle-graphic {
  fill: transparent;
}

.mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle,
.mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic {
  stroke: var(--mat-progress-spinner-active-indicator-color, var(--mat-sys-primary));
}
@media (forced-colors: active) {
  .mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle,
  .mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic {
    stroke: CanvasText;
  }
}

.mdc-circular-progress__determinate-circle {
  transition: stroke-dashoffset 500ms cubic-bezier(0, 0, 0.2, 1);
}

.mdc-circular-progress__gap-patch {
  position: absolute;
  top: 0;
  left: 47.5%;
  box-sizing: border-box;
  width: 5%;
  height: 100%;
  overflow: hidden;
}

.mdc-circular-progress__gap-patch .mdc-circular-progress__indeterminate-circle-graphic {
  left: -900%;
  width: 2000%;
  transform: rotate(180deg);
}
.mdc-circular-progress__circle-clipper .mdc-circular-progress__indeterminate-circle-graphic {
  width: 200%;
}
.mdc-circular-progress__circle-right .mdc-circular-progress__indeterminate-circle-graphic {
  left: -100%;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__circle-left .mdc-circular-progress__indeterminate-circle-graphic {
  animation: mdc-circular-progress-left-spin calc(1333ms * var(--mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__circle-right .mdc-circular-progress__indeterminate-circle-graphic {
  animation: mdc-circular-progress-right-spin calc(1333ms * var(--mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}

.mdc-circular-progress__circle-clipper {
  display: inline-flex;
  position: relative;
  width: 50%;
  height: 100%;
  overflow: hidden;
}

.mdc-circular-progress--indeterminate .mdc-circular-progress__spinner-layer {
  animation: mdc-circular-progress-spinner-layer-rotate calc(5332ms * var(--mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}

@keyframes mdc-circular-progress-container-rotate {
  to {
    transform: rotate(360deg);
  }
}
@keyframes mdc-circular-progress-spinner-layer-rotate {
  12.5% {
    transform: rotate(135deg);
  }
  25% {
    transform: rotate(270deg);
  }
  37.5% {
    transform: rotate(405deg);
  }
  50% {
    transform: rotate(540deg);
  }
  62.5% {
    transform: rotate(675deg);
  }
  75% {
    transform: rotate(810deg);
  }
  87.5% {
    transform: rotate(945deg);
  }
  100% {
    transform: rotate(1080deg);
  }
}
@keyframes mdc-circular-progress-left-spin {
  from {
    transform: rotate(265deg);
  }
  50% {
    transform: rotate(130deg);
  }
  to {
    transform: rotate(265deg);
  }
}
@keyframes mdc-circular-progress-right-spin {
  from {
    transform: rotate(-265deg);
  }
  50% {
    transform: rotate(-130deg);
  }
  to {
    transform: rotate(-265deg);
  }
}
`],encapsulation:2,changeDetection:0})}return t})();var et=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=ge({type:t});static \u0275inj=me({imports:[Le]})}return t})();var _t=t=>({url:t}),tt=(()=>{class t{url=A.required();snackbar=l(Qe);copyUrl(){navigator.clipboard.writeText(this.url()),this.snackbar.open("Link copied","",!1,"start",{duration:5e3})}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=v({type:t,selectors:[["hra-copyable-url-container"]],inputs:{url:[1,"url"]},decls:11,vars:5,consts:[["hraFeature","copyable-url"],[1,"link"],["mat-icon-button","","hraClickEvent","","target","_blank","rel","noopener noreferrer","hraPlainTooltip","Open in new tab","aria-label","Open link"],[1,"text"],["mat-button","","hraFeature","copy","hraPlainTooltip","Copy link",1,"copy",3,"click","hraClickEvent"]],template:function(r,i){r&1&&(fe(0,0),n(1,"div",1)(2,"a",2)(3,"mat-icon"),s(4,"open_in_new"),c()(),n(5,"span",3),s(6),c()(),n(7,"button",4),ve("click",function(){return i.copyUrl()}),n(8,"mat-icon"),s(9,"content_copy"),c(),s(10," Copy "),c(),_e()),r&2&&(o(2),d("href",i.url(),S),o(4),U(" ",i.url()," "),o(),p("hraClickEvent",Oe(3,_t,i.url())))},dependencies:[L,N,B,F,W,Ve,j,He,We],styles:["[_nghost-%COMP%]{display:flex;align-items:flex-start;gap:.25rem;flex-direction:column}@media(min-width:362px){[_nghost-%COMP%]{flex-direction:row}}[_nghost-%COMP%]   .link[_ngcontent-%COMP%]{font:var(--mat-sys-label-medium);letter-spacing:var(--mat-sys-label-medium-tracking);padding-right:1rem;display:flex;gap:.125rem;border-radius:2rem;background-color:var(--mat-sys-surface-container);min-width:16.25rem}[_nghost-%COMP%]   .link[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{min-width:1.5rem}[_nghost-%COMP%]   .text[_ngcontent-%COMP%]{color:var(--mat-sys-primary);padding:.625rem 0}[_nghost-%COMP%]   .copy[_ngcontent-%COMP%]{font:var(--mat-sys-label-medium);letter-spacing:var(--mat-sys-label-medium-tracking);min-width:auto;border-radius:2rem}"]})}return t})();function rt(t){let a=t?.threshold??500,e=t?.loadingTime??1e3;return function(r){let i=r.pipe(oe({connector:()=>new V(1),resetOnComplete:!1,resetOnRefCountZero:!0,resetOnError:!0}));return ee(z(a).pipe(u(()=>!0),ce(i)),X([i,z(a+e)]).pipe(u(()=>!1))).pipe(w(!1),ne(),vt())}}function vt(){return t=>new q(a=>{let e=new V(1),r=t.pipe(re(()=>e)).subscribe(a);return e.next(void 0),()=>r.unsubscribe()})}var it={apiEndpointUrl:"https://demo.cns.iu.edu/cns-api/archive.php",redirectBaseUrl:"https://wayback.archive-it.org/219/",defaultAppHref:"https://cns.iu.edu/"},nt=D(()=>it),Ct=nt[0],nr=nt[1],ot=(()=>{class t{options=_(_({},it),Ct());http=l(Ue);appHref=Ne();pageBaseUrl=f(()=>this.appHref()||this.options.defaultAppHref);loadByRoute(e){return this.http.get(this.options.apiEndpointUrl,{responseType:"text",params:{url:I(this.pageBaseUrl(),e)}}).pipe(u(r=>this.parseCdxResponse(r)))}parseCdxResponse(e){let r=[];for(let i of e.split(`
`)){let m=i.trim(),[x,M]=m.split(" "),k=this.parseCdxTimestamp(x);k&&M&&r.push({timestamp:k,url:M,redirectUrl:this.constructRedirectUrl(x,M)})}return r}parseCdxTimestamp(e){let r=Number(e.slice(0,4)),i=Number(e.slice(4,6))-1,m=Number(e.slice(6,8)),x=Number(e.slice(8,10)),M=Number(e.slice(10,12)),k=Number(e.slice(12,14));return Date.UTC(r,i,m,x,M,k)}constructRedirectUrl(e,r){let i=I(this.options.redirectBaseUrl,e);return I(i,r)}static \u0275fac=function(r){return new(r||t)};static \u0275prov=se({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var yt={isLoading:!1,entries:null},Q=Ke(Ze(yt),qe((t,a=l(ot))=>({getEntryBefore:e=>t.entries()?.reduce((r,i)=>i.timestamp<=e&&(!r||r.timestamp<i.timestamp)?i:r,void 0),loadEntries:Je(K(P(()=>H(t,{isLoading:!1,entries:null})),O(e=>a.loadByRoute(e)),te(()=>J([])),P(e=>H(t,{entries:e})),rt({threshold:200,loadingTime:3e3}),P(e=>H(t,{isLoading:e}))))})));function bt(t,a){t&1&&s(0," This page has been archived ")}function Mt(t,a){t&1&&s(0," This page isn\u2019t available ")}function xt(t,a){t&1&&s(0," Check the page address or try searching Google for this URL. ")}function kt(t,a){t&1&&s(0," No archived pages found. Check the page address or try searching Google for this URL. ")}function wt(t,a){if(t&1&&(n(0,"p",7),g(1,xt,1,0)(2,kt,1,0),c(),C(3,"hra-copyable-url-container",8)),t&2){let e=y();o(),h(e.isLoading()?1:2),o(2),p("url",e.currentUrl())}}function Ot(t,a){t&1&&s(0," Looking for archived pages... ")}function Pt(t,a){if(t&1&&(n(0,"div",12),s(1),Pe(2,"async"),c(),n(3,"div",13),s(4),c()),t&2){let e=y(2);o(),U("Redirecting in ",Se(2,2,e.countdown$)),o(3),ke(e.redirectUrl())}}function St(t,a){if(t&1&&(n(0,"div",9),C(1,"mat-progress-spinner",10),n(2,"div",11),g(3,Ot,1,0)(4,Pt,5,4),c()()),t&2){let e=y();R("large",!!e.redirectUrl()),o(3),h(e.isLoading()?3:4)}}function Tt(t,a){t&1&&(n(0,"a",4),s(1," View archived page "),n(2,"mat-icon",6),s(3,"arrow_right_alt"),c()()),t&2&&d("href",a,S)}var at={timestamp:Date.UTC(2026,2,9),redirectDelaySeconds:5},ct=D(()=>at),Et=ct[0],Ur=ct[1];function Rt(t){return Y(1e3).pipe(ie(t),u(a=>t-a-1),w(t))}var Ar=(()=>{class t{timestamp=A();options=_(_({},at),Et());window=Be();store=l(Q);activatedRoute=l(Ae);parsedTimestamp=f(()=>{let e=this.options.timestamp,r=b(this.timestamp(),e);return Number.isFinite(r)&&r>0?Math.floor(r):e});currentUrl=f(()=>this.window.location.href);redirectUrl=f(()=>this.store.getEntryBefore(this.parsedTimestamp())?.redirectUrl);isLoading=f(()=>this.store.isLoading());startCountdown$=new Z;countdown$=this.startCountdown$.pipe(O(()=>Rt(this.options.redirectDelaySeconds)),De(),ae(1));constructor(){let e=this.activatedRoute.url.pipe(u(r=>r.map(i=>i.toString()).join("/")));this.store.loadEntries(e),pe(()=>{let r=this.redirectUrl();!this.isLoading()&&r&&this.startCountdown$.next()}),this.countdown$.subscribe(r=>{let i=this.redirectUrl();r===0&&i&&(this.window.location.href=i)})}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=v({type:t,selectors:[["cns-archive-redirect"]],inputs:{timestamp:[1,"timestamp"]},features:[we([Q])],decls:12,vars:5,consts:[["id","main-content","role","main","hraFeature","archive-redirect-page",1,"content"],[1,"title"],[1,"card",3,"large"],[1,"actions"],["mat-button","","hraCtaButton","","hraPrimaryButton","","hraFeature","archived","hraClickEvent","",1,"archive-link"],["mat-button","","hraCtaButton","","hraFeature","home","hraClickEvent","","hraLink","/",1,"home-link",3,"hraButtonVariant"],["iconPositionEnd",""],[1,"description"],[1,"copy-url",3,"url"],[1,"card"],["mode","indeterminate","diameter","48","strokeWidth","4","aria-labelledby","spinner-text",1,"spinner"],["id","spinner-text",1,"spinner-text"],[1,"line-1"],[1,"line-2"]],template:function(r,i){if(r&1&&(n(0,"div",0)(1,"h2",1),g(2,bt,1,0)(3,Mt,1,0),c(),g(4,wt,4,2),g(5,St,5,3,"div",2),n(6,"div",3),g(7,Tt,4,1,"a",4),n(8,"a",5),s(9," Go to homepage "),n(10,"mat-icon",6),s(11,"arrow_right_alt"),c()()()()),r&2){let m;o(2),h(i.redirectUrl()?2:3),o(2),h(i.redirectUrl()?-1:4),o(),h(i.redirectUrl()||i.isLoading()?5:-1),o(2),h((m=i.redirectUrl())?7:-1,m),o(),p("hraButtonVariant",i.redirectUrl()?"secondary":"primary")}},dependencies:[L,N,B,F,W,j,$e,ze,Ge,tt,Ie,Fe,et,Ye,Re],styles:["[_nghost-%COMP%]{display:flex;flex-direction:column;justify-content:center;align-items:center;height:calc(100dvh - 3.5rem)}[_nghost-%COMP%]   .content[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;margin:7.5rem max(1rem,env(safe-area-inset-right)) 7.5rem max(1rem,env(safe-area-inset-left))}@media(min-width:640px){[_nghost-%COMP%]   .content[_ngcontent-%COMP%]{margin:7.5rem max(2.5rem,env(safe-area-inset-right)) 7.5rem max(2.5rem,env(safe-area-inset-left))}}[_nghost-%COMP%]   .title[_ngcontent-%COMP%]{color:var(--mat-sys-on-background);text-align:center;margin-bottom:1rem;font:var(--mat-sys-display-medium);letter-spacing:var(--mat-sys-display-medium-tracking)}[_nghost-%COMP%]   .title[_ngcontent-%COMP%]:has(+.card){margin-bottom:2.5rem}[_nghost-%COMP%]   .description[_ngcontent-%COMP%]{color:var(--mat-sys-on-surface-variant);margin-bottom:2rem;text-align:center;font:var(--mat-sys-body-large);letter-spacing:var(--mat-sys-body-large-tracking)}[_nghost-%COMP%]   .copy-url[_ngcontent-%COMP%]:has(+.card){margin-bottom:2.5rem}[_nghost-%COMP%]   .card[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;max-width:360px;padding:2rem;border:1px solid var(--mat-sys-outline-variant);border-radius:var(--mat-sys-corner-medium)}[_nghost-%COMP%]   .card.large[_ngcontent-%COMP%]{max-width:28rem}[_nghost-%COMP%]   .card[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%]{margin-bottom:1rem;--mat-progress-spinner-active-indicator-color: var(--mat-sys-secondary)}[_nghost-%COMP%]   .card[_ngcontent-%COMP%]   .spinner-text[_ngcontent-%COMP%]{color:var(--mat-sys-on-surface-variant);text-align:center;font:var(--mat-sys-body-large);letter-spacing:var(--mat-sys-body-large-tracking)}[_nghost-%COMP%]   .card[_ngcontent-%COMP%]   .spinner-text[_ngcontent-%COMP%]   .line-1[_ngcontent-%COMP%]{margin-bottom:1rem}[_nghost-%COMP%]   .card[_ngcontent-%COMP%]   .spinner-text[_ngcontent-%COMP%]   .line-2[_ngcontent-%COMP%]{color:var(--mat-sys-on-surface)}[_nghost-%COMP%]   .actions[_ngcontent-%COMP%]{display:flex;justify-content:center;gap:4rem;margin-top:4rem}"],changeDetection:0})}return t})();export{Ar as ArchiveRedirectComponent,Et as injectArchiveRedirectOptions,Ur as provideArchiveRedirectOptions};
