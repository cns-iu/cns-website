import{Aa as Pi,Ab as Fi,Bb as Ue,Db as zi,Eb as Ni,Ec as Ze,Hb as qe,Ia as Ti,Jb as dt,Ka as Oi,Mb as se,Nb as Vi,Pa as Fe,Pb as ji,Rb as Gi,Sb as Hi,Va as ze,Vb as Wi,Wc as Zi,Xb as Ui,Ya as Ne,Yc as Ke,Za as Et,_a as Ve,ab as je,bb as kt,bc as vt,bd as Ki,ca as ki,cc as qi,cd as Ji,da as xi,dc as $i,dd as ta,ec as Qi,fa as Si,fc as Ut,fd as ea,gb as xt,gc as Yi,hc as qt,ib as Ge,jb as Ii,jc as $e,nb as K,oa as ae,ob as re,pb as He,qb as Ei,qc as le,r as kn,ra as Ht,rb as Ai,rc as Qe,sb as St,sc as Ye,t as wi,tb as oe,ub as Wt,uc as Xe,ud as na,v as xn,va as ur,vb as We,w as Be,wa as Mi,xa as Di,xb as Ri,xc as Xi,yb as Li,yd as $t,zb as Bi}from"./chunk-MNQZZ3XI.js";import{$ as Xt,$a as at,$b as ui,A as ti,Aa as k,B as Se,Ba as Pt,Bb as pn,Bc as It,C as Ct,Cb as Kt,Cc as H,Db as Jt,Dc as Re,E as bt,Ea as A,Eb as y,Ec as Cn,Fa as ot,Fb as c,G as ei,Ga as X,Gb as m,Gc as ee,Ha as U,Hb as u,Hc as _,Ib as bn,Ic as fi,J as ni,Ja as D,Jb as hi,K as Ft,Ka as ci,Kb as pi,L as ii,Ma as De,Mc as _i,N as dn,Ob as Ot,Oc as ct,Pb as te,Q as ai,Qb as T,Qc as C,Ra as di,Rc as Z,Sb as O,Sc as wn,Tb as q,Tc as ne,Ua as h,Ub as $,V as ri,Vb as Ie,Wb as ft,Wc as vi,X as oi,Xa as st,Xb as L,Y as rt,Ya as Vt,Yb as B,Z as J,Za as Pe,Zc as yi,_ as tt,_a as it,_b as bi,a as ht,aa as Y,ac as wt,ba as si,bb as mn,bc as lt,cb as Te,cc as S,d as Yn,dc as V,ea as li,ec as x,f as j,fa as W,fc as jt,ga as E,gb as p,gc as un,gd as Gt,h as cn,hb as R,hd as ie,ia as w,ib as v,j as Xn,ja as ut,jc as gn,k as Zn,ka as s,kb as Zt,kc as fn,l as Yt,lb as P,lc as _n,m as Bt,ma as zt,mb as Tt,mc as gi,md as Ci,n as Kn,na as Nt,nb as mi,nc as vn,nd as Le,oc as yn,pc as _t,qc as F,r as pt,s as Jn,sa as et,ta as nt,tb as hn,ua as Me,ub as Oe,vb as g,w as xe,wa as G,wc as Ee,xa as gt,xc as Ae,y as Q,yb as z,zb as N}from"./chunk-CZOBXBJE.js";import{a as M,b as Dt,f as br}from"./chunk-QXIBXHVB.js";var gr={duration:468,easing:{x1:.42,y1:0,x2:.58,y2:1}},fr=new w("SMOOTH_SCROLL_OPTIONS",{providedIn:"root",factory:()=>gr});var ia=(()=>{class n{document=s(gt);_defaultOptions=s(fr);onGoingAnimations=new Map;abortControllers=new Map;getElement(t,e){return typeof t=="string"?(e||this.document).querySelector(t):wi(t)}cancelOngoingAnimation(t){let e=this.onGoingAnimations.get(t);e&&e.cancel(),this.cleanup(t)}cleanup(t){let e=this.abortControllers.get(t);e&&(e.abort(),this.abortControllers.delete(t)),this.onGoingAnimations.delete(t)}applyScrollToOptions(t,e){return this.cancelOngoingAnimation(t),e.duration?new Promise(i=>{let a=t.scrollLeft,o=t.scrollTop,l=e.left??a,d=e.top??o,b=`cubic-bezier(${e.easing.x1}, ${e.easing.y1}, ${e.easing.x2}, ${e.easing.y2})`,f=t.animate([],{duration:e.duration,easing:b});this.onGoingAnimations.set(t,f);let mt=new AbortController;this.abortControllers.set(t,mt);let Lt=()=>mt.abort();t.addEventListener("wheel",Lt,{passive:!0,capture:!0,signal:mt.signal}),t.addEventListener("touchmove",Lt,{passive:!0,capture:!0,signal:mt.signal});let we=()=>{if(f.playState!=="running"||mt.signal.aborted)return;let ke=f.effect?.getComputedTiming().progress??1;t.scrollLeft=a+(l-a)*ke,t.scrollTop=o+(d-o)*ke,requestAnimationFrame(we)};requestAnimationFrame(we),f.onfinish=()=>{mt.signal.aborted||(t.scrollLeft=l,t.scrollTop=d),this.cleanup(t),requestAnimationFrame(()=>{requestAnimationFrame(()=>i())})},f.oncancel=()=>{this.cleanup(t),i()},mt.signal.addEventListener("abort",()=>f.cancel(),{once:!0})}):(t.scrollLeft=e.left??t.scrollLeft,t.scrollTop=e.top??t.scrollTop,new Promise(i=>requestAnimationFrame(()=>i())))}scrollTo(t,e){let i=this.getElement(t),a=getComputedStyle(i).direction==="rtl",o=Dt(M(M({},this._defaultOptions),e),{left:e.left==null?a?e.end:e.start:e.left,right:e.right==null?a?e.start:e.end:e.right});return o.bottom!=null&&(o.top=i.scrollHeight-i.clientHeight-o.bottom),a?(o.left!=null&&(o.right=i.scrollWidth-i.clientWidth-o.left),o.left=o.right?-o.right:o.right):o.right!=null&&(o.left=i.scrollWidth-i.clientWidth-o.right),this.applyScrollToOptions(i,o)}scrollToElement(t,e,i={}){let a=this.getElement(t),o=this.getElement(e,a),l=getComputedStyle(a).direction==="rtl";if(!o||!a)return Promise.resolve();let d=a.getBoundingClientRect(),b=o.getBoundingClientRect(),f=Dt(M(M({},this._defaultOptions),i),{top:b.top+a.scrollTop-d.top+(i.top||0),left:i.left==null?l?i.end:i.start:i.left,right:i.right==null?l?i.start:i.end:i.right});if(i.center){let Lt=d.left+d.width/2,we=d.top+d.height/2,ke=b.left+b.width/2,pr=b.top+b.height/2;return f.left=ke-Lt+a.scrollLeft,f.top=pr-we+a.scrollTop,this.applyScrollToOptions(a,f)}if(f.bottom!=null){let Lt=d.height-b.height;f.top=b.top+a.scrollTop-d.top-Lt+(i.bottom||0)}f.left=b.left-d.left+a.scrollLeft+(f.left||0),f.right!=null&&(f.left=b.right-d.left+a.scrollLeft-d.width+(f.right||0));let mt={top:f.top,left:f.left,easing:f.easing,duration:f.duration};return this.applyScrollToOptions(a,mt)}static \u0275fac=function(e){return new(e||n)};static \u0275prov=W({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var Qt=["*"],_r="[_nghost-%COMP%]{position:relative;width:100%;height:100%;cursor:default;z-index:1;order:2}",vr="[_nghost-%COMP%]{--_thumb-size-percent: var(--_fixed-thumb-size-percent, max(var(--_thumb-size-percent-raw), var(--_min-thumb-size-percent)));--_effective-thumb-ratio: calc(var(--_thumb-size-percent) / 100);--_scrollbar-thumb-transform-to-value: calc((100 / var(--_effective-thumb-ratio) - 100) * 1%);box-sizing:border-box;position:absolute;background:var(--_scrollbar-thumb-color);transition:var(--scrollbar-thumb-transition, none);border-radius:var(--scrollbar-thumb-shape, inherit);will-change:transform;animation-name:_ngcontent-%COMP%_scrollbarThumbAnimation;animation-duration:1ms;animation-timing-function:linear;-webkit-user-select:none;user-select:none}[_nghost-%COMP%]:hover{background:var(--_scrollbar-thumb-hover-color)}[_nghost-%COMP%]:active{background:var(--_scrollbar-thumb-active-color)}@keyframes _ngcontent-%COMP%_scrollbarThumbAnimation{0%{translate:var(--_scrollbar-thumb-transform-from)}to{translate:var(--_scrollbar-thumb-transform-to)}}",yr=["scrollbarButton",""];function Cr(n,r){if(n&1&&u(0,"button",2)(1,"button",3),n&2){let t=O();V(_t("ng-scrollbar-button ",t.cmp.buttonClass())),y("disabled",!t.cmp.isVerticallyScrollable()),h(),V(_t("ng-scrollbar-button ",t.cmp.buttonClass())),y("disabled",!t.cmp.isVerticallyScrollable())}}function wr(n,r){if(n&1&&u(0,"button",2)(1,"button",3),n&2){let t=O();V(_t("ng-scrollbar-button ",t.cmp.buttonClass())),y("disabled",!t.cmp.isHorizontallyScrollable()),h(),V(_t("ng-scrollbar-button ",t.cmp.buttonClass())),y("disabled",!t.cmp.isHorizontallyScrollable())}}var kr="[_nghost-%COMP%]{display:block;height:var(--_scrollbar-wrapper-height);width:var(--_scrollbar-wrapper-width);position:sticky;z-index:100;opacity:var(--_scrollbar-hover-opacity);transition:var(--_scrollbar-opacity-transition);background:var(--scrollbar-container-color, transparent);border-radius:var(--scrollbar-container-shape, 0px)}.ng-scrollbar-track-wrapper[_ngcontent-%COMP%]{touch-action:none;-webkit-user-select:none;user-select:none;gap:var(--scrollbar-button-gap, 0px);inset-block-start:var(--_scrollbar-track-inset-block-start);inset-block-end:var(--_scrollbar-track-inset-block-end);inset-inline-start:var(--_scrollbar-track-inset-inline-start);inset-inline-end:var(--_scrollbar-track-inset-inline-end);transition:var(--scrollbar-track-wrapper-transition, width 60ms linear, height 60ms linear);position:absolute;overflow:hidden;display:flex;place-items:center}.track-inner[_ngcontent-%COMP%]{position:absolute;border-radius:var(--scrollbar-track-shape, 0);background:var(--scrollbar-track-color, rgba(128, 128, 128, .5))}";function xr(n,r){n&1&&u(0,"scrollbar-y")}function Sr(n,r){n&1&&u(0,"scrollbar-x")}var Mr='[_nghost-%COMP%]{--_scrollbar-track-thickness-px: var(--scrollbar-track-thickness, 7px);--_scrollbar-container-offset-px: var(--scrollbar-container-offset, 0px);--_scrollbar-total-thickness-px: calc(var(--_scrollbar-track-thickness-px) + var(--_scrollbar-container-offset-px) * 2);--_scrollbar-thumb-min-size: var(--scrollbar-thumb-min-size, 20);position:relative!important;box-sizing:border-box!important;padding:0!important;-webkit-overflow-scrolling:touch;will-change:scroll-position;scrollbar-width:none!important}[_nghost-%COMP%]    >.ng-scroll-spacer{position:absolute;inset-block-start:0;inset-inline-start:0;width:calc(var(--_spacer-width) * 1px);height:calc(var(--_spacer-height) * 1px);min-width:100%;min-height:100%}[_nghost-%COMP%]{--_viewport-overflow: auto;--_scrollbar-content-width: fit-content;overflow:var(--_viewport-overflow)}[orientation=vertical][_nghost-%COMP%]{--_viewport-overflow: hidden auto;--_scrollbar-content-width: unset}[orientation=horizontal][_nghost-%COMP%]{--_viewport-overflow: auto hidden}[_nghost-%COMP%]{--_vertical-inset-block-start: var(--_scrollbar-container-offset-px);--_vertical-inset-block-end: var(--_scrollbar-container-offset-px);--_horizontal-inline-start: var(--_scrollbar-container-offset-px);--_horizontal-inline-end: var(--_scrollbar-container-offset-px);--_scrollbar-grid-template: ". scrollbar-y" 1fr "scrollbar-x ." auto / 1fr auto;--_scrollbar-wrapper-y-start: initial;--_scrollbar-wrapper-y-end: 0;--_scrollbar-wrapper-x-top: initial;--_scrollbar-wrapper-x-bottom: 0}[position=invertY][_nghost-%COMP%]{--_scrollbar-grid-template: "scrollbar-y ." 1fr ". scrollbar-x" auto / auto 1fr}[position=invertX][_nghost-%COMP%]{--_scrollbar-grid-template: "scrollbar-x ." auto ". scrollbar-y" 1fr / 1fr auto}[position=invertAll][_nghost-%COMP%]{--_scrollbar-grid-template: ". scrollbar-x" auto "scrollbar-y ." 1fr / auto 1fr }[_nghost-%COMP%]{--_horizontal-block-start: initial;--_horizontal-block-end: var(--_scrollbar-container-offset-px)}[_nghost-%COMP%]:is([position=invertX],[position=invertAll]){--_horizontal-block-start: var(--_scrollbar-container-offset-px);--_horizontal-block-end: initial;--_scrollbar-wrapper-x-top: 0;--_scrollbar-wrapper-x-bottom: initial}[_nghost-%COMP%]{--_vertical-inset-inline-end: var(--_scrollbar-container-offset-px);--_vertical-inset-inline-start: initial}[_nghost-%COMP%]:is([position=invertY],[position=invertAll]){--_vertical-inset-inline-start: var(--_scrollbar-container-offset-px);--_vertical-inset-inline-end: initial;--_scrollbar-wrapper-y-start: 0;--_scrollbar-wrapper-y-end: initial}[verticalUsed=true][horizontalUsed=true][_nghost-%COMP%]{--_scrollbar-thickness-margin-px: calc(var(--_scrollbar-track-thickness-px) + var(--_scrollbar-container-offset-px) * 3)}[horizontalUsed=true][_nghost-%COMP%]{--_vertical-inset-block-start: var(--_scrollbar-container-offset-px);--_vertical-inset-block-end: var(--_scrollbar-thickness-margin-px)}[horizontalUsed=true][_nghost-%COMP%]:is([position=invertX],[position=invertAll]){--_vertical-inset-block-start: var(--_scrollbar-thickness-margin-px);--_vertical-inset-block-end: var(--_scrollbar-container-offset-px)}[verticalUsed=true][_nghost-%COMP%]{--_horizontal-inline-start: var(--_scrollbar-container-offset-px);--_horizontal-inline-end: var(--_scrollbar-thickness-margin-px)}[verticalUsed=true][_nghost-%COMP%]:is([position=invertY],[position=invertAll]){--_horizontal-inline-start: var(--_scrollbar-thickness-margin-px);--_horizontal-inline-end: var(--_scrollbar-container-offset-px)}[_nghost-%COMP%]{--_viewport-padding-block-start: 0;--_viewport-padding-block-end: 0;--_viewport-padding-inline-start: 0;--_viewport-padding-inline-end: 0}[appearance=native][verticalUsed=true][_nghost-%COMP%]{--_viewport-padding-inline-start: 0;--_viewport-padding-inline-end: var(--_scrollbar-total-thickness-px)}[appearance=native][verticalUsed=true][_nghost-%COMP%]:is([position=invertY],[position=invertAll]){--_viewport-padding-inline-start: var(--_scrollbar-total-thickness-px);--_viewport-padding-inline-end: 0}[appearance=native][horizontalUsed=true][_nghost-%COMP%]{--_viewport-padding-block-start: 0;--_viewport-padding-block-end: var(--_scrollbar-total-thickness-px)}[appearance=native][horizontalUsed=true][_nghost-%COMP%]:is([position=invertX],[position=invertAll]){--_viewport-padding-block-start: var(--_scrollbar-total-thickness-px);--_viewport-padding-block-end: 0}[_nghost-%COMP%]{--_horizontal-thumb-display: block;--_vertical-thumb-display: block}[isVerticallyScrollable=false][_nghost-%COMP%]{--_vertical-thumb-display: none}[isHorizontallyScrollable=false][_nghost-%COMP%]{--_horizontal-thumb-display: none}[visibility=hover][_nghost-%COMP%]{--_scrollbar-hover-opacity: 0;--_scrollbar-opacity-transition: opacity var(--scrollbar-hover-opacity-transition-leave-duration, .4s) var(--scrollbar-hover-opacity-transition-leave-delay, 1s)}[visibility=hover][scrolling=true][_nghost-%COMP%], [visibility=hover][_nghost-%COMP%]:hover, [visibility=hover][_nghost-%COMP%]:active, [visibility=hover][_nghost-%COMP%]:focus{--_scrollbar-hover-opacity: 1;--_scrollbar-opacity-transition: opacity var(--scrollbar-hover-opacity-transition-enter-duration, 0)}[_nghost-%COMP%]{--_viewport_scroll-timeline: unset;--_animation-timeline-y: unset;--_scrollbar-thumb-transform-from: unset;--_scrollbar-thumb-transform-to: unset}[verticalUsed=true][_nghost-%COMP%]{--_timeline-scope: --scrollerY;--_animation-timeline-y: --scrollerY;--_viewport_scroll-timeline: --scrollerY y}[horizontalUsed=true][_nghost-%COMP%]{--_timeline-scope: --scrollerX;--_animation-timeline-x: --scrollerX;--_viewport_scroll-timeline: --scrollerX x}[verticalUsed=true][horizontalUsed=true][_nghost-%COMP%]{--_timeline-scope: --scrollerX, --scrollerY;--_viewport_scroll-timeline: --scrollerX x, --scrollerY y}[_nghost-%COMP%]{scroll-timeline:var(--_viewport_scroll-timeline);--_scrollbar-hover-thickness-px: var(--scrollbar-track-hover-thickness, var(--_scrollbar-track-thickness-px));--_scrollbar-active-thickness-px: var(--scrollbar-track-active-thickness, var(--_scrollbar-hover-thickness-px));--_track-y-thickness-px: var(--_scrollbar-track-thickness-px);--_track-x-thickness-px: var(--_scrollbar-track-thickness-px);-webkit-user-select:var(--_viewport-user-select);user-select:var(--_viewport-user-select)}[dragging=x][_nghost-%COMP%], [dragging=y][_nghost-%COMP%]{--_viewport-user-select: none}[dragging=x][_nghost-%COMP%]{--_track-x-thickness-px: var(--_scrollbar-active-thickness-px)}[dragging=y][_nghost-%COMP%]{--_track-y-thickness-px: var(--_scrollbar-active-thickness-px)}[_nghost-%COMP%]{overscroll-behavior:var(--scrollbar-overscroll-behavior, initial)}[mobile=true][_nghost-%COMP%]{overscroll-behavior:var(--scrollbar-mobile-overscroll-behavior, none)}[_nghost-%COMP%]{--_viewport-pointer-events: auto;--_scrollbar-y-pointer-events: auto;--_scrollbar-x-pointer-events: auto;pointer-events:var(--_viewport-pointer-events)}[disableInteraction=true][_nghost-%COMP%]{--_viewport-pointer-events: none;--_scrollbar-y-pointer-events: none;--_scrollbar-x-pointer-events: none}[isVerticallyScrollable=false][_nghost-%COMP%]{--_scrollbar-y-pointer-events: none}[isHorizontallyScrollable=false][_nghost-%COMP%]{--_scrollbar-x-pointer-events: none}[_nghost-%COMP%]{--_scrollbar-thumb-color: var(--scrollbar-thumb-color, #1e90ff);--_scrollbar-thumb-hover-color: var(--scrollbar-thumb-hover-color, var(--_scrollbar-thumb-color));--_scrollbar-thumb-active-color: var(--scrollbar-thumb-active-color, var(--_scrollbar-thumb-hover-color));--_scrollbar-button-color: var(--scrollbar-button-color, transparent);--_scrollbar-button-hover-color: var(--scrollbar-button-hover-color, var(--_scrollbar-button-color));--_scrollbar-button-active-color: var(--scrollbar-button-active-color, var(--_scrollbar-button-hover-color));--_scrollbar-button-inactive-color: var(--scrollbar-button-inactive-color, color-mix(in srgb, var(--_scrollbar-button-color), #000 35%));--_scrollbar-button-fill: var(--scrollbar-button-fill, var(--_scrollbar-thumb-color));--_scrollbar-button-hover-fill: var(--scrollbar-button-hover-fill, var(--_scrollbar-thumb-hover-color));--_scrollbar-button-active-fill: var(--scrollbar-button-active-fill, var(--_scrollbar-thumb-active-color));--_scrollbar-button-inactive-fill: var(--scrollbar-button-inactive-fill, color-mix(in srgb, var(--_scrollbar-button-fill), #000 35%))}@layer default{[_nghost-%COMP%]{display:block;max-height:100%;max-width:100%}}',Dr=["externalViewport",""],ce=[];function Pr(n){let r=n.getSelection();if(ce=[],!!r?.rangeCount)for(let t=0;t<r.rangeCount;t++)ce.push(r.getRangeAt(t).cloneRange())}function Tr(n){if(!ce?.length)return;let r=n.getSelection();r.removeAllRanges(),ce.forEach(t=>r.addRange(t)),ce=[]}function Mn(n){return Y(()=>{Pr(n),n.getSelection()?.removeAllRanges(),n.onselectstart=()=>!1})}function Dn(n){return Y(()=>{Tr(n),n.onselectstart=null})}function de(){return Y(n=>n.stopPropagation())}function Or(n,r){return r?n.pipe(si(r,null,{leading:!1,trailing:!0})):n}var Pn=(function(n){return n.Viewport="ng-scroll-viewport",n.Content="ng-scroll-content",n.Spacer="ng-scroll-spacer",n})(Pn||{}),ra={trackClass:"",thumbClass:"",buttonClass:"",orientation:"auto",appearance:"native",visibility:"native",position:"native",trackScrollDuration:50,sensorThrottleTime:0,disableSensor:!1,disableInteraction:!1,withButtons:!1,hoverOffset:!1,scrollHideDelay:400,scrollThrottleTime:200},Ir="https://cdn.jsdelivr.net/gh/MurhafSousli/ngx-scrollbar@19.1.0/projects/ngx-scrollbar/src/assets/scroll-timeline-polyfill.js",Sn=(function(n){return n.AfterInit="AfterInit",n.Resized="ResizeObserver",n})(Sn||{}),oa=new w("NG_SCROLLBAR_OPTIONS",{providedIn:"root",factory:()=>ra}),sa=new w("NG_SCROLLBAR_POLYFILL",{providedIn:"root",factory:()=>Ir}),Er=(()=>{class n{options=s(oa);orientation=_(this.options.orientation);visibility=_(this.options.visibility);withButtons=_(this.options.withButtons,{transform:C});disableInteraction=_(this.options.disableInteraction,{transform:C});disableSensor=_(this.options.disableSensor,{transform:C});sensorThrottleTime=_(this.options.sensorThrottleTime,{transform:Z});hoverOffset=_(this.options.hoverOffset,{transform:C});trackScrollDuration=_(this.options.trackScrollDuration,{transform:Z});appearance=_(this.options.appearance);position=_(this.options.position);trackClass=_(this.options.trackClass);thumbClass=_(this.options.thumbClass);buttonClass=_(this.options.thumbClass);afterInit=ee();afterUpdate=ee();static \u0275fac=function(e){return new(e||n)};static \u0275dir=v({type:n,inputs:{orientation:[1,"orientation"],visibility:[1,"visibility"],withButtons:[1,"withButtons"],disableInteraction:[1,"disableInteraction"],disableSensor:[1,"disableSensor"],sensorThrottleTime:[1,"sensorThrottleTime"],hoverOffset:[1,"hoverOffset"],trackScrollDuration:[1,"trackScrollDuration"],appearance:[1,"appearance"],position:[1,"position"],trackClass:[1,"trackClass"],thumbClass:[1,"thumbClass"],buttonClass:[1,"buttonClass"]},outputs:{afterInit:"afterInit",afterUpdate:"afterUpdate"}})}return n})(),aa={width:0,height:0},yt=(()=>{class n extends Er{smoothScroll=s(ia);dir=s(kt);dragging=A(null);state=H(()=>{let t=!1,e=!1,i=!1,a=!1,o=this.orientation(),l=this.visibility(),d=this.viewportDimension(),b=this.contentDimension();return(o==="auto"||o==="vertical")&&(i=b.height>d.height,t=l==="visible"||i),(o==="auto"||o==="horizontal")&&(a=b.width>d.width,e=l==="visible"||a),{verticalUsed:t,horizontalUsed:e,isVerticallyScrollable:i,isHorizontallyScrollable:a}});isVerticallyScrollable=H(()=>this.state().isVerticallyScrollable);isHorizontallyScrollable=H(()=>this.state().isHorizontallyScrollable);verticalUsed=H(()=>this.state().verticalUsed);horizontalUsed=H(()=>this.state().horizontalUsed);viewportDimension=A(aa);contentDimension=A(aa);viewportElement;contentWrapperElement;initialized=A(!1);get clientHeight(){return this.viewportElement.clientHeight}get clientWidth(){return this.viewportElement.clientWidth}get scrollTop(){return this.viewportElement.scrollTop}get scrollLeft(){return this.viewportElement.scrollLeft}get contentHeight(){return this.contentWrapperElement.clientHeight}get contentWidth(){return this.contentWrapperElement.clientWidth}get scrollMaxX(){return this.contentWidth-this.clientWidth}get scrollMaxY(){return this.contentHeight-this.clientHeight}init(t,e,i){this.viewportElement=t,i?(i.classList.add(Pn.Spacer),this.contentWrapperElement=i):this.contentWrapperElement=e,this.initialized.set(!0)}reset(){this.viewportElement=null,this.contentWrapperElement=null,this.initialized.set(!1)}scrollYTo(t){this.viewportElement.scrollTop=t}scrollXTo(t){this.viewportElement.scrollLeft=t}scrollTo(t){return this.smoothScroll.scrollTo(this.viewportElement,t)}scrollToElement(t,e){return this.smoothScroll.scrollToElement(this.viewportElement,t,e)}static \u0275fac=(()=>{let t;return function(i){return(t||(t=U(n)))(i||n)}})();static \u0275dir=v({type:n,features:[P]})}return n})(),me=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275cmp=p({type:n,selectors:[["ng-scroll-content"]],hostVars:2,hostBindings:function(e,i){e&2&&S("ng-scroll-content",!0)},ngContentSelectors:Qt,decls:1,vars:0,template:function(e,i){e&1&&(q(),$(0))},styles:["[_nghost-%COMP%]{box-sizing:border-box;width:var(--_scrollbar-content-width);z-index:1;min-width:100%;min-height:100%;padding-block-start:var(--_viewport-padding-block-start, 0);padding-block-end:var(--_viewport-padding-block-end, 0);padding-inline-start:var(--_viewport-padding-inline-start, 0);padding-inline-end:var(--_viewport-padding-inline-end, 0)}@layer default{[_nghost-%COMP%]{position:relative}[_nghost-%COMP%]:not(table){display:flow-root}}"],changeDetection:0})}return n})(),Tn=new w("SCROLLBAR_CONTROL"),la=(()=>{class n{cmp=s(yt);static \u0275fac=function(e){return new(e||n)};static \u0275dir=v({type:n,hostVars:4,hostBindings:function(e,i){e&2&&S("ng-scrollbar-sticky",!0)("ng-scrollbar-hover",i.cmp.hoverOffset())}})}return n})(),ca=(()=>{class n{_polyfillUrl=s(sa);document=s(gt);window=this.document.defaultView;scrollTimelinePolyfill=A(null);constructor(){st({earlyRead:()=>{(!this.window.ScrollTimeline||!CSS.supports("animation-timeline","scroll()"))&&this.initPolyfill()}})}async initPolyfill(){try{let t=this.document.createElement("script");t.src=this._polyfillUrl,t.async=!0,await new Promise((e,i)=>{t.onload=e,t.onerror=i,this.document.head.appendChild(t)}),this.window.ScrollTimeline?this.scrollTimelinePolyfill.set(this.window.ScrollTimeline):console.error("[NgScrollbar]: Polyfill script loaded but ScrollTimeline not found.")}catch(t){console.error("[NgScrollbar]: Error loading ScrollTimeline script:",t)}}static \u0275fac=function(e){return new(e||n)};static \u0275prov=W({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),he=class{adapter=s(yt);control=s(Tn);document=s(gt);nativeElement=s(D).nativeElement;_pointerEventsSub;constructor(){ot(r=>{let t=this.adapter.disableInteraction();It(()=>{t||(this._pointerEventsSub=this.pointerEvents.subscribe()),r(()=>this._pointerEventsSub?.unsubscribe())})})}},pe=(()=>{class n extends he{pointerOut$=Q(this.nativeElement,"pointerout",{passive:!0});currMousePosition;scrollDirection;scrollMax;get viewportSize(){return this.adapter[this.control.sizeProperty]}get clientRect(){return this.nativeElement.getBoundingClientRect()}get offset(){return this.clientRect[this.control.rectOffsetProperty]}get size(){return this.nativeElement[this.control.sizeProperty]}get pointerEvents(){let t=Q(this.nativeElement,"pointerdown").pipe(de(),Mn(this.document)),e=Q(this.document,"pointerup",{passive:!0}).pipe(Dn(this.document)),i=Q(this.nativeElement,"pointerover",{passive:!0}).pipe(Y(o=>this.currMousePosition=this.getPointerPosition(o)),rt({})),a=Q(this.nativeElement,"pointermove",{passive:!0}).pipe(Y(o=>this.currMousePosition=this.getPointerPosition(o)));return t.pipe(J(o=>(a.pipe(tt(e)).subscribe(),this.onTrackFirstClick(o).pipe(dn(200),J(()=>i.pipe(bt(()=>this.scrollDirection===this.getScrollDirection(this.currMousePosition)),J(()=>this.onTrackOngoingMousedown()))),tt(e)))))}constructor(){super()}getPointerPosition(t){return t[this.control.clientProperty]-this.offset}onTrackFirstClick(t){return this.currMousePosition=this.getPointerPosition(t),this.scrollDirection=this.getScrollDirection(this.currMousePosition),this.scrollMax=this.control.viewportScrollMax,this.scrollTo(this.nextStep())}nextStep(){if(this.scrollDirection==="forward"){let e=this.getScrollForwardStep();return e>=this.scrollMax?this.scrollMax:e}let t=this.getScrollBackwardStep();return t<=0?0:t}onTrackOngoingMousedown(){let t=this.nextStep();return this.scrollTo(t).pipe(tt(this.pointerOut$),Xt(()=>!this.isReachedByOffset()),J(()=>this.onTrackOngoingMousedown()))}isReachedByOffset(){return this.scrollDirection==="forward"?this.control.viewportScrollOffset>=this.scrollMax:this.control.viewportScrollOffset<=0}static \u0275fac=function(e){return new(e||n)};static \u0275dir=v({type:n,features:[P]})}return n})(),Ar=(()=>{class n extends pe{get contentSize(){return this.adapter.contentHeight}getThumbStartPosition(){return this.control.viewportScrollOffset*this.size/this.contentSize}getThumbEndPosition(){return(this.control.viewportScrollOffset+this.viewportSize)*this.size/this.contentSize}getScrollDirection(t){return t>this.getThumbEndPosition()?"forward":t<this.getThumbStartPosition()?"backward":null}scrollTo(t){return Yt(this.adapter.scrollTo({top:t,duration:this.adapter.trackScrollDuration()}))}getScrollForwardStep(){return this.control.viewportScrollOffset+this.viewportSize}getScrollBackwardStep(){return this.control.viewportScrollOffset-this.viewportSize}static \u0275fac=(()=>{let t;return function(i){return(t||(t=U(n)))(i||n)}})();static \u0275cmp=p({type:n,selectors:[["scrollbar-track-y"]],features:[F([{provide:pe,useExisting:n}]),P],ngContentSelectors:Qt,decls:1,vars:0,template:function(e,i){e&1&&(q(),$(0))},styles:["[_nghost-%COMP%]{position:relative;width:100%;height:100%;cursor:default;z-index:1;order:2}"],changeDetection:0})}return n})(),Rr=(()=>{class n extends pe{get contentSize(){return this.adapter.contentWidth}getThumbStartPosition;getThumbEndPosition;getScrollDirection;constructor(){ot(()=>{this.adapter.dir.valueSignal()==="rtl"?(this.getThumbStartPosition=()=>(this.contentSize-this.viewportSize-this.control.viewportScrollOffset)*this.size/this.contentSize,this.getThumbEndPosition=()=>(this.contentSize-this.control.viewportScrollOffset)*this.size/this.contentSize,this.getScrollDirection=t=>t<this.getThumbStartPosition()?"forward":t>this.getThumbEndPosition()?"backward":null):(this.getThumbStartPosition=()=>this.control.viewportScrollOffset*this.size/this.contentSize,this.getThumbEndPosition=()=>(this.control.viewportScrollOffset+this.viewportSize)*this.size/this.contentSize,this.getScrollDirection=t=>t>this.getThumbEndPosition()?"forward":t<this.getThumbStartPosition()?"backward":null)}),super()}scrollTo(t){return Yt(this.adapter.scrollTo({start:t,duration:this.adapter.trackScrollDuration()}))}getScrollForwardStep(){return this.control.viewportScrollOffset+this.viewportSize}getScrollBackwardStep(){return this.control.viewportScrollOffset-this.viewportSize}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=p({type:n,selectors:[["scrollbar-track-x"]],features:[F([{provide:pe,useExisting:n}]),P],ngContentSelectors:Qt,decls:1,vars:0,template:function(e,i){e&1&&(q(),$(0))},styles:[_r],changeDetection:0})}return n})(),Je=(()=>{class n extends he{manager=s(ca);track=s(pe);_animation;get size(){return this.nativeElement.getBoundingClientRect()[this.control.rectSizeProperty]}get trackMax(){return this.track.size-this.size}get pointerEvents(){return Q(this.nativeElement,"pointerdown").pipe(de(),Mn(this.document),J(t=>{let e,i,a=Bt(t).pipe(Y(()=>{e=this.trackMax,i=this.control.viewportScrollMax,this.adapter.dragging.set(this.control.axis)})),o=Q(this.document,"pointermove").pipe(de()),l=Q(this.document,"pointerup",{capture:!0}).pipe(de(),Dn(this.document),Y(()=>this.adapter.dragging.set(null)));return a.pipe(pt(d=>d[this.control.offsetProperty]),J(d=>o.pipe(pt(b=>b[this.control.clientProperty]),pt(b=>b-this.track.offset),pt(b=>i*(b-d)/e),Y(b=>this.control.instantScrollTo(b,i)),tt(l))))}))}constructor(){wn({earlyRead:()=>{let t=this.manager.scrollTimelinePolyfill();It(()=>{t&&!this._animation&&(this._animation=Lr(t,this.nativeElement,this.adapter.viewportElement,this.control.axis))})}}),super()}static \u0275fac=function(e){return new(e||n)};static \u0275dir=v({type:n,features:[P]})}return n})();function Lr(n,r,t,e){return r.animate({translate:["var(--_scrollbar-thumb-transform-from)","var(--_scrollbar-thumb-transform-to)"]},{fill:"both",easing:"linear",timeline:new n({source:t,axis:e})})}var Br=(()=>{class n extends Je{static \u0275fac=(()=>{let t;return function(i){return(t||(t=U(n)))(i||n)}})();static \u0275cmp=p({type:n,selectors:[["scrollbar-thumb-y"]],features:[F([{provide:Je,useExisting:n}]),P],decls:0,vars:0,template:function(e,i){},styles:["[_nghost-%COMP%]{--_thumb-size-percent: var(--_fixed-thumb-size-percent, max(var(--_thumb-size-percent-raw), var(--_min-thumb-size-percent)));--_effective-thumb-ratio: calc(var(--_thumb-size-percent) / 100);--_scrollbar-thumb-transform-to-value: calc((100 / var(--_effective-thumb-ratio) - 100) * 1%);box-sizing:border-box;position:absolute;background:var(--_scrollbar-thumb-color);transition:var(--scrollbar-thumb-transition, none);border-radius:var(--scrollbar-thumb-shape, inherit);will-change:transform;animation-name:_ngcontent-%COMP%_scrollbarThumbAnimation;animation-duration:1ms;animation-timing-function:linear;-webkit-user-select:none;user-select:none}[_nghost-%COMP%]:hover{background:var(--_scrollbar-thumb-hover-color)}[_nghost-%COMP%]:active{background:var(--_scrollbar-thumb-active-color)}@keyframes _ngcontent-%COMP%_scrollbarThumbAnimation{0%{translate:var(--_scrollbar-thumb-transform-from)}to{translate:var(--_scrollbar-thumb-transform-to)}}","[_nghost-%COMP%]{animation-timeline:var(--_animation-timeline-y);display:var(--_vertical-thumb-display);height:calc(var(--_thumb-size-percent) * 1%);width:100%;--_thumb-size-percent-raw: calc(var(--viewport-height) / var(--content-height) * 100);--_min-thumb-size-percent: calc(var(--_scrollbar-thumb-min-size) / var(--viewport-height) * 100);--_fixed-thumb-size-percent: calc(var(--scrollbar-thumb-size) / var(--viewport-height) * 100);--_scrollbar-thumb-transform-from: 0 0;--_scrollbar-thumb-transform-to: 0 var(--_scrollbar-thumb-transform-to-value)}"],changeDetection:0})}return n})(),Fr=(()=>{class n extends Je{static \u0275fac=(()=>{let t;return function(i){return(t||(t=U(n)))(i||n)}})();static \u0275cmp=p({type:n,selectors:[["scrollbar-thumb-x"]],features:[F([{provide:Je,useExisting:n}]),P],decls:0,vars:0,template:function(e,i){},styles:[vr,"[_nghost-%COMP%]{animation-timeline:var(--_animation-timeline-x);display:var(--_horizontal-thumb-display);height:100%;width:calc(var(--_thumb-size-percent) * 1%);--_thumb-size-percent-raw: calc(var(--viewport-width) / var(--content-width) * 100);--_min-thumb-size-percent: calc(var(--_scrollbar-thumb-min-size) / var(--viewport-width) * 100);--_fixed-thumb-size-percent: calc(var(--scrollbar-thumb-size) / var(--viewport-width) * 100);--_scrollbar-thumb-transform-from: 0;--_scrollbar-thumb-transform-to: var(--_scrollbar-thumb-transform-to-value)}[dir=rtl][_nghost-%COMP%]{animation-name:_ngcontent-%COMP%_scrollbarThumbRTLAnimation;will-change:right;--_scrollbar-thumb-transform-to: calc(var(--_scrollbar-thumb-transform-to-value) * -1)}@keyframes _ngcontent-%COMP%_scrollbarThumbRTLAnimation{0%{right:var(--_scrollbar-thumb-transform-from)}to{right:calc((var(--_effective-thumb-ratio) - 100 + var(--_effective-thumb-ratio) * 100) * -1%)}}"],changeDetection:0})}return n})(),zr={forward:(n,r)=>n<r,backward:n=>n>0},da={forward:(n,r)=>r+n,backward:(n,r)=>r-n},Nr={rtl:{forward:(n,r,t)=>t-r-n,backward:(n,r,t)=>t-r+n},ltr:da},ma=(()=>{class n extends he{scrollbarButton=_.required();scrollDirection=_.required();afterFirstClickDelay=120;firstClickDuration=100;scrollBy=50;onGoingScrollBy=12;nextStep;canScroll;get pointerEvents(){let t=Q(this.nativeElement,"pointerdown").pipe(de(),Mn(this.document)),e=Q(this.document,"pointerup",{passive:!0}).pipe(Dn(this.document)),i=Q(this.nativeElement,"pointerleave",{passive:!0}),a=Ct(e,i);return t.pipe(J(()=>this.firstScrollStep().pipe(dn(this.afterFirstClickDelay),J(()=>this.onOngoingPointerdown()),tt(a))))}constructor(){ot(()=>{let t=this.scrollDirection(),e=this.adapter.dir.valueSignal();It(()=>{this.canScroll=zr[t],this.control.axis==="x"?this.nextStep=Nr[e][t]:this.nextStep=da[t]})}),super()}firstScrollStep(){let t=this.nextStep(this.scrollBy,this.control.viewportScrollOffset,this.control.viewportScrollMax);return this.control.scrollTo(t,this.firstClickDuration)}onGoingScrollStep(){let t=this.control.viewportScrollMax,e=this.nextStep(this.onGoingScrollBy,this.control.viewportScrollOffset,t);this.control.instantScrollTo(e,t)}onOngoingPointerdown(){return Se(0,Xn).pipe(Xt(()=>this.canScroll(this.control.viewportScrollOffset,this.control.viewportScrollMax)),Y(()=>this.onGoingScrollStep()))}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=p({type:n,selectors:[["button","scrollbarButton",""]],inputs:{scrollbarButton:[1,"scrollbarButton"],scrollDirection:[1,"scrollDirection"]},features:[P],attrs:yr,decls:3,vars:0,consts:[[1,"ng-scrollbar-button-icon"],["viewBox","0 0 512 512","xmlns","http://www.w3.org/2000/svg"],["d","M413.1,327.3l-1.8-2.1l-136-156.5c-4.6-5.3-11.5-8.6-19.2-8.6c-7.7,0-14.6,3.4-19.2,8.6L101,324.9l-2.3,2.6  C97,330,96,333,96,336.2c0,8.7,7.4,15.8,16.6,15.8v0h286.8v0c9.2,0,16.6-7.1,16.6-15.8C416,332.9,414.9,329.8,413.1,327.3z"]],template:function(e,i){e&1&&(bn(0,"div",0),Me(),bn(1,"svg",1),pi(2,"path",2),hi()())},styles:["[_nghost-%COMP%]{position:relative;border:none;margin:0;padding:0;border-radius:var(--scrollbar-button-shape);appearance:none;background:var(--_scrollbar-button-color);flex:0 0 var(--scrollbar-button-size, var(--_scrollbar-track-thickness-px));block-size:100%}[_nghost-%COMP%]   svg[_ngcontent-%COMP%]{width:100%;height:100%;fill:var(--_scrollbar-button-fill)}[_nghost-%COMP%]:hover{background:var(--_scrollbar-button-hover-color)}[_nghost-%COMP%]:hover   svg[_ngcontent-%COMP%]{fill:var(--_scrollbar-button-hover-fill)}[_nghost-%COMP%]:active{background:var(--_scrollbar-button-active-color)}[_nghost-%COMP%]:active   svg[_ngcontent-%COMP%]{fill:var(--_scrollbar-button-active-fill)}[_nghost-%COMP%]:disabled{background:var(--_scrollbar-button-inactive-color)}[_nghost-%COMP%]:disabled   svg[_ngcontent-%COMP%]{fill:var(--_scrollbar-button-inactive-fill)}[scrollbarButton=top][_nghost-%COMP%]{--_button-rotate: var(--_button-icon-rotate-top)}[scrollbarButton=bottom][_nghost-%COMP%]{--_button-rotate: var(--_button-icon-rotate-bottom)}[scrollbarButton=start][_nghost-%COMP%]{--_button-rotate: var(--_button-icon-rotate-start)}[scrollbarButton=end][_nghost-%COMP%]{--_button-rotate: var(--_button-icon-rotate-end)}[_nghost-%COMP%]:is([scrollbarButton=top],[scrollbarButton=start]){order:1}[_nghost-%COMP%]:is([scrollbarButton=bottom],[scrollbarButton=end]){order:3}.ng-scrollbar-button-icon[_ngcontent-%COMP%]{rotate:var(--_button-rotate);display:flex;place-content:center;place-items:center;width:100%;height:100%}"],changeDetection:0})}return n})(),Vr=(()=>{class n extends la{rectOffsetProperty="top";rectSizeProperty="height";sizeProperty="clientHeight";clientProperty="clientY";offsetProperty="offsetY";axis="y";get viewportScrollMax(){return this.cmp.scrollMaxY}get viewportScrollOffset(){return this.cmp.scrollTop}scrollTo(t,e){return Yt(this.cmp.scrollTo({top:t,duration:e}))}instantScrollTo(t){this.cmp.scrollYTo(t)}static \u0275fac=(()=>{let t;return function(i){return(t||(t=U(n)))(i||n)}})();static \u0275cmp=p({type:n,selectors:[["scrollbar-y"]],features:[F([{provide:Tn,useExisting:n}]),P],decls:5,vars:9,consts:[[1,"ng-scrollbar-track-wrapper"],[1,"track-inner"],["scrollbarButton","top","scrollDirection","backward",3,"disabled"],["scrollbarButton","bottom","scrollDirection","forward",3,"disabled"]],template:function(e,i){e&1&&(c(0,"div",0)(1,"scrollbar-track-y")(2,"div",1),u(3,"scrollbar-thumb-y"),m()(),z(4,Cr,2,8),m()),e&2&&(S("ng-scrollbar-hover",!i.cmp.hoverOffset()),h(),V(_t("ng-scrollbar-track ",i.cmp.trackClass())),h(2),V(_t("ng-scrollbar-thumb ",i.cmp.thumbClass())),h(),N(i.cmp.withButtons()?4:-1))},dependencies:[Ar,Br,ma],styles:["[_nghost-%COMP%]{display:block;height:var(--_scrollbar-wrapper-height);width:var(--_scrollbar-wrapper-width);position:sticky;z-index:100;opacity:var(--_scrollbar-hover-opacity);transition:var(--_scrollbar-opacity-transition);background:var(--scrollbar-container-color, transparent);border-radius:var(--scrollbar-container-shape, 0px)}.ng-scrollbar-track-wrapper[_ngcontent-%COMP%]{touch-action:none;-webkit-user-select:none;user-select:none;gap:var(--scrollbar-button-gap, 0px);inset-block-start:var(--_scrollbar-track-inset-block-start);inset-block-end:var(--_scrollbar-track-inset-block-end);inset-inline-start:var(--_scrollbar-track-inset-inline-start);inset-inline-end:var(--_scrollbar-track-inset-inline-end);transition:var(--scrollbar-track-wrapper-transition, width 60ms linear, height 60ms linear);position:absolute;overflow:hidden;display:flex;place-items:center}.track-inner[_ngcontent-%COMP%]{position:absolute;border-radius:var(--scrollbar-track-shape, 0);background:var(--scrollbar-track-color, rgba(128, 128, 128, .5))}","[_nghost-%COMP%]{--_scrollbar-wrapper-height: calc(var(--viewport-height) * 1px);--_scrollbar-wrapper-width: var(--_scrollbar-total-thickness-px);--_scrollbar-track-inset-block-start: var(--_vertical-inset-block-start);--_scrollbar-track-inset-block-end: var(--_vertical-inset-block-end);--_scrollbar-track-inset-inline-end: var(--_vertical-inset-inline-end);--_scrollbar-track-inset-inline-start: var(--_vertical-inset-inline-start);--_button-icon-rotate-top: 0deg;--_button-icon-rotate-bottom: 180deg;grid-area:scrollbar-y;pointer-events:var(--_scrollbar-y-pointer-events);inset-block-start:0;inset-block-end:0;inset-inline-start:var(--_scrollbar-wrapper-y-start);inset-inline-end:var(--_scrollbar-wrapper-y-end)}.ng-scrollbar-hover[_nghost-%COMP%]:hover, .ng-scrollbar-hover[_ngcontent-%COMP%]:hover{--_track-y-thickness-px: var(--_scrollbar-hover-thickness-px)}.ng-scrollbar-hover[_nghost-%COMP%]:active, .ng-scrollbar-hover[_ngcontent-%COMP%]:active{--_track-y-thickness-px: var(--_scrollbar-active-thickness-px)}.ng-scrollbar-track-wrapper[_ngcontent-%COMP%]{width:var(--_track-y-thickness-px);flex-direction:column}.track-inner[_ngcontent-%COMP%]{inset-inline-start:var(--scrollbar-track-offset, 0px);inset-inline-end:var(--scrollbar-track-offset, 0px);inset-block-start:0;inset-block-end:0}"],changeDetection:0})}return n})(),jr=(()=>{class n extends la{manager=s(ca);rectOffsetProperty="left";rectSizeProperty="width";sizeProperty="clientWidth";clientProperty="clientX";offsetProperty="offsetX";axis="x";handlePosition;get viewportScrollMax(){return this.cmp.scrollMaxX}get viewportScrollOffset(){return Math.abs(this.cmp.scrollLeft)}constructor(){ot(()=>{this.cmp.dir.valueSignal()==="rtl"?this.handlePosition=(t,e)=>-(e-t):this.handlePosition=t=>t}),super()}scrollTo(t,e){return Yt(this.cmp.scrollTo({left:t,duration:e}))}instantScrollTo(t,e){this.cmp.scrollXTo(this.handlePosition(t,e))}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=p({type:n,selectors:[["scrollbar-x"]],hostVars:1,hostBindings:function(e,i){e&2&&g("dir",i.cmp.dir.valueSignal())},features:[F([{provide:Tn,useExisting:n}]),P],decls:5,vars:10,consts:[[1,"ng-scrollbar-track-wrapper"],[1,"track-inner"],["scrollbarButton","start","scrollDirection","backward",3,"disabled"],["scrollbarButton","end","scrollDirection","forward",3,"disabled"]],template:function(e,i){e&1&&(c(0,"div",0)(1,"scrollbar-track-x")(2,"div",1),u(3,"scrollbar-thumb-x"),m()(),z(4,wr,2,8),m()),e&2&&(S("ng-scrollbar-hover",!i.cmp.hoverOffset()),h(),V(_t("ng-scrollbar-track ",i.cmp.trackClass())),h(2),V(_t("ng-scrollbar-thumb ",i.cmp.thumbClass())),g("dir",i.cmp.dir.valueSignal()),h(),N(i.cmp.withButtons()?4:-1))},dependencies:[Rr,Fr,ma],styles:[kr,"[_nghost-%COMP%]{--_scrollbar-wrapper-height: var(--_scrollbar-total-thickness-px);--_scrollbar-wrapper-width: calc(var(--viewport-width) * 1px);--_scrollbar-track-inset-block-start: var(--_horizontal-block-start);--_scrollbar-track-inset-block-end: var(--_horizontal-block-end);--_scrollbar-track-inset-inline-end: var(--_horizontal-inline-end);--_scrollbar-track-inset-inline-start: var(--_horizontal-inline-start);--_button-icon-rotate-start: -90deg;--_button-icon-rotate-end: 90deg}[dir=rtl][_nghost-%COMP%]{--_button-icon-rotate-start: 90deg;--_button-icon-rotate-end: -90deg}[_nghost-%COMP%]{grid-area:scrollbar-x;pointer-events:var(--_scrollbar-x-pointer-events);inset-block-start:var(--_scrollbar-wrapper-x-top);inset-block-end:var(--_scrollbar-wrapper-x-bottom);inset-inline-start:0;inset-inline-end:0}.ng-scrollbar-hover[_nghost-%COMP%]:hover, .ng-scrollbar-hover[_ngcontent-%COMP%]:hover{--_track-x-thickness-px: var(--_scrollbar-hover-thickness-px)}.ng-scrollbar-hover[_nghost-%COMP%]:active, .ng-scrollbar-hover[_ngcontent-%COMP%]:active{--_track-x-thickness-px: var(--_scrollbar-active-thickness-px)}.ng-scrollbar-track-wrapper[_ngcontent-%COMP%]{height:var(--_track-x-thickness-px);flex-direction:row}.track-inner[_ngcontent-%COMP%]{inset-inline-start:0;inset-inline-end:0;inset-block-start:var(--scrollbar-track-offset, 0px);inset-block-end:var(--scrollbar-track-offset, 0px)}"],changeDetection:0})}return n})(),ha=(()=>{class n{adapter=s(yt);static \u0275fac=function(e){return new(e||n)};static \u0275cmp=p({type:n,selectors:[["scrollbars"]],decls:2,vars:2,template:function(e,i){e&1&&(z(0,xr,1,0,"scrollbar-y"),z(1,Sr,1,0,"scrollbar-x")),e&2&&(N(i.adapter.verticalUsed()?0:-1),h(),N(i.adapter.horizontalUsed()?1:-1))},dependencies:[jr,Vr],styles:["[_nghost-%COMP%]{pointer-events:none;position:absolute;inset:0;display:grid;grid-template:var(--_scrollbar-grid-template)}"],changeDetection:0})}return n})(),pa=(()=>{class n{platform=s(Et);sharedResizeObserver=s(Ze);adapter=s(yt);nativeElement=s(D).nativeElement;isMobile=this.platform.IOS||this.platform.ANDROID;constructor(){let t,e;wn({earlyRead:i=>{let a=this.adapter.disableSensor(),o=this.adapter.sensorThrottleTime(),l=this.adapter.initialized();It(()=>{l&&(a?requestAnimationFrame(()=>this.update(Sn.AfterInit)):t=Or(Jn([this.sharedResizeObserver.observe(this.adapter.viewportElement),this.sharedResizeObserver.observe(this.adapter.contentWrapperElement)]),o).subscribe(()=>{this.updateDimensions(),e?this.adapter.afterUpdate.emit():this.adapter.afterInit.emit(),e=!0})),i(()=>t?.unsubscribe())})}})}update(t){this.updateDimensions(),t===Sn.AfterInit?this.adapter.afterInit.emit():this.adapter.afterUpdate.emit()}updateDimensions(){this.adapter.viewportDimension.set({width:this.adapter.clientWidth,height:this.adapter.clientHeight}),this.adapter.contentDimension.set({width:this.adapter.contentWidth,height:this.adapter.contentHeight})}static \u0275fac=function(e){return new(e||n)};static \u0275dir=v({type:n,hostVars:22,hostBindings:function(e,i){e&2&&(g("mobile",i.isMobile)("dir",i.adapter.dir.valueSignal())("dragging",i.adapter.dragging())("position",i.adapter.position())("appearance",i.adapter.appearance())("visibility",i.adapter.visibility())("orientation",i.adapter.orientation())("disableInteraction",i.adapter.disableInteraction())("verticalUsed",i.adapter.verticalUsed())("horizontalUsed",i.adapter.horizontalUsed())("isVerticallyScrollable",i.adapter.isVerticallyScrollable())("isHorizontallyScrollable",i.adapter.isHorizontallyScrollable()),lt("--content-height",i.adapter.contentDimension().height)("--content-width",i.adapter.contentDimension().width)("--viewport-height",i.adapter.viewportDimension().height)("--viewport-width",i.adapter.viewportDimension().width),S("ng-scroll-viewport",!0))}})}return n})(),Gr=(()=>{class n extends pa{renderer=s(it);appRef=s(hn);injector=s(G);scrollbarsRef;contentWrapperRef;contentWrapperElement;spacerElement;constructor(){st({write:()=>{this.createContentWrapper(this.contentWrapperElement),this.attachScrollbars(this.spacerElement||this.contentWrapperElement),this.adapter.init(this.nativeElement,this.contentWrapperElement,this.spacerElement),this.spacerElement?.classList.add(Pn.Spacer)}}),super()}ngOnDestroy(){this.adapter.reset(),this.scrollbarsRef&&(this.appRef.detachView(this.scrollbarsRef.hostView),this.scrollbarsRef.destroy(),this.scrollbarsRef=null),this.contentWrapperRef&&(this.appRef.detachView(this.contentWrapperRef.hostView),this.contentWrapperRef.destroy(),this.contentWrapperRef=null)}createContentWrapper(t){t?this.contentWrapperRef=ne(me,{hostElement:t,elementInjector:this.injector,environmentInjector:this.appRef.injector,projectableNodes:[Array.from(t.childNodes)]}):(this.contentWrapperRef=ne(me,{elementInjector:this.injector,environmentInjector:this.appRef.injector,projectableNodes:[Array.from(this.nativeElement.childNodes)]}),this.contentWrapperElement=this.contentWrapperRef.location.nativeElement,this.renderer.appendChild(this.nativeElement,this.contentWrapperElement)),this.appRef.attachView(this.contentWrapperRef.hostView)}attachScrollbars(t){this.scrollbarsRef=ne(ha,{elementInjector:this.injector,environmentInjector:this.appRef.injector}),this.renderer.appendChild(t,this.scrollbarsRef.location.nativeElement),this.appRef.attachView(this.scrollbarsRef.hostView)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=p({type:n,selectors:[["ng-scroll-viewport"]],inputs:{contentWrapperElement:"contentWrapperElement",spacerElement:"spacerElement"},features:[P],ngContentSelectors:Qt,decls:1,vars:0,template:function(e,i){e&1&&(q(),$(0))},styles:['[_nghost-%COMP%]{--_scrollbar-track-thickness-px: var(--scrollbar-track-thickness, 7px);--_scrollbar-container-offset-px: var(--scrollbar-container-offset, 0px);--_scrollbar-total-thickness-px: calc(var(--_scrollbar-track-thickness-px) + var(--_scrollbar-container-offset-px) * 2);--_scrollbar-thumb-min-size: var(--scrollbar-thumb-min-size, 20);position:relative!important;box-sizing:border-box!important;padding:0!important;-webkit-overflow-scrolling:touch;will-change:scroll-position;scrollbar-width:none!important}[_nghost-%COMP%]    >.ng-scroll-spacer{position:absolute;inset-block-start:0;inset-inline-start:0;width:calc(var(--_spacer-width) * 1px);height:calc(var(--_spacer-height) * 1px);min-width:100%;min-height:100%}[_nghost-%COMP%]{--_viewport-overflow: auto;--_scrollbar-content-width: fit-content;overflow:var(--_viewport-overflow)}[orientation=vertical][_nghost-%COMP%]{--_viewport-overflow: hidden auto;--_scrollbar-content-width: unset}[orientation=horizontal][_nghost-%COMP%]{--_viewport-overflow: auto hidden}[_nghost-%COMP%]{--_vertical-inset-block-start: var(--_scrollbar-container-offset-px);--_vertical-inset-block-end: var(--_scrollbar-container-offset-px);--_horizontal-inline-start: var(--_scrollbar-container-offset-px);--_horizontal-inline-end: var(--_scrollbar-container-offset-px);--_scrollbar-grid-template: ". scrollbar-y" 1fr "scrollbar-x ." auto / 1fr auto;--_scrollbar-wrapper-y-start: initial;--_scrollbar-wrapper-y-end: 0;--_scrollbar-wrapper-x-top: initial;--_scrollbar-wrapper-x-bottom: 0}[position=invertY][_nghost-%COMP%]{--_scrollbar-grid-template: "scrollbar-y ." 1fr ". scrollbar-x" auto / auto 1fr}[position=invertX][_nghost-%COMP%]{--_scrollbar-grid-template: "scrollbar-x ." auto ". scrollbar-y" 1fr / 1fr auto}[position=invertAll][_nghost-%COMP%]{--_scrollbar-grid-template: ". scrollbar-x" auto "scrollbar-y ." 1fr / auto 1fr }[_nghost-%COMP%]{--_horizontal-block-start: initial;--_horizontal-block-end: var(--_scrollbar-container-offset-px)}[_nghost-%COMP%]:is([position=invertX],[position=invertAll]){--_horizontal-block-start: var(--_scrollbar-container-offset-px);--_horizontal-block-end: initial;--_scrollbar-wrapper-x-top: 0;--_scrollbar-wrapper-x-bottom: initial}[_nghost-%COMP%]{--_vertical-inset-inline-end: var(--_scrollbar-container-offset-px);--_vertical-inset-inline-start: initial}[_nghost-%COMP%]:is([position=invertY],[position=invertAll]){--_vertical-inset-inline-start: var(--_scrollbar-container-offset-px);--_vertical-inset-inline-end: initial;--_scrollbar-wrapper-y-start: 0;--_scrollbar-wrapper-y-end: initial}[verticalUsed=true][horizontalUsed=true][_nghost-%COMP%]{--_scrollbar-thickness-margin-px: calc(var(--_scrollbar-track-thickness-px) + var(--_scrollbar-container-offset-px) * 3)}[horizontalUsed=true][_nghost-%COMP%]{--_vertical-inset-block-start: var(--_scrollbar-container-offset-px);--_vertical-inset-block-end: var(--_scrollbar-thickness-margin-px)}[horizontalUsed=true][_nghost-%COMP%]:is([position=invertX],[position=invertAll]){--_vertical-inset-block-start: var(--_scrollbar-thickness-margin-px);--_vertical-inset-block-end: var(--_scrollbar-container-offset-px)}[verticalUsed=true][_nghost-%COMP%]{--_horizontal-inline-start: var(--_scrollbar-container-offset-px);--_horizontal-inline-end: var(--_scrollbar-thickness-margin-px)}[verticalUsed=true][_nghost-%COMP%]:is([position=invertY],[position=invertAll]){--_horizontal-inline-start: var(--_scrollbar-thickness-margin-px);--_horizontal-inline-end: var(--_scrollbar-container-offset-px)}[_nghost-%COMP%]{--_viewport-padding-block-start: 0;--_viewport-padding-block-end: 0;--_viewport-padding-inline-start: 0;--_viewport-padding-inline-end: 0}[appearance=native][verticalUsed=true][_nghost-%COMP%]{--_viewport-padding-inline-start: 0;--_viewport-padding-inline-end: var(--_scrollbar-total-thickness-px)}[appearance=native][verticalUsed=true][_nghost-%COMP%]:is([position=invertY],[position=invertAll]){--_viewport-padding-inline-start: var(--_scrollbar-total-thickness-px);--_viewport-padding-inline-end: 0}[appearance=native][horizontalUsed=true][_nghost-%COMP%]{--_viewport-padding-block-start: 0;--_viewport-padding-block-end: var(--_scrollbar-total-thickness-px)}[appearance=native][horizontalUsed=true][_nghost-%COMP%]:is([position=invertX],[position=invertAll]){--_viewport-padding-block-start: var(--_scrollbar-total-thickness-px);--_viewport-padding-block-end: 0}[_nghost-%COMP%]{--_horizontal-thumb-display: block;--_vertical-thumb-display: block}[isVerticallyScrollable=false][_nghost-%COMP%]{--_vertical-thumb-display: none}[isHorizontallyScrollable=false][_nghost-%COMP%]{--_horizontal-thumb-display: none}[visibility=hover][_nghost-%COMP%]{--_scrollbar-hover-opacity: 0;--_scrollbar-opacity-transition: opacity var(--scrollbar-hover-opacity-transition-leave-duration, .4s) var(--scrollbar-hover-opacity-transition-leave-delay, 1s)}[visibility=hover][scrolling=true][_nghost-%COMP%], [visibility=hover][_nghost-%COMP%]:hover, [visibility=hover][_nghost-%COMP%]:active, [visibility=hover][_nghost-%COMP%]:focus{--_scrollbar-hover-opacity: 1;--_scrollbar-opacity-transition: opacity var(--scrollbar-hover-opacity-transition-enter-duration, 0)}[_nghost-%COMP%]{--_viewport_scroll-timeline: unset;--_animation-timeline-y: unset;--_scrollbar-thumb-transform-from: unset;--_scrollbar-thumb-transform-to: unset}[verticalUsed=true][_nghost-%COMP%]{--_timeline-scope: --scrollerY;--_animation-timeline-y: --scrollerY;--_viewport_scroll-timeline: --scrollerY y}[horizontalUsed=true][_nghost-%COMP%]{--_timeline-scope: --scrollerX;--_animation-timeline-x: --scrollerX;--_viewport_scroll-timeline: --scrollerX x}[verticalUsed=true][horizontalUsed=true][_nghost-%COMP%]{--_timeline-scope: --scrollerX, --scrollerY;--_viewport_scroll-timeline: --scrollerX x, --scrollerY y}[_nghost-%COMP%]{scroll-timeline:var(--_viewport_scroll-timeline);--_scrollbar-hover-thickness-px: var(--scrollbar-track-hover-thickness, var(--_scrollbar-track-thickness-px));--_scrollbar-active-thickness-px: var(--scrollbar-track-active-thickness, var(--_scrollbar-hover-thickness-px));--_track-y-thickness-px: var(--_scrollbar-track-thickness-px);--_track-x-thickness-px: var(--_scrollbar-track-thickness-px);-webkit-user-select:var(--_viewport-user-select);user-select:var(--_viewport-user-select)}[dragging=x][_nghost-%COMP%], [dragging=y][_nghost-%COMP%]{--_viewport-user-select: none}[dragging=x][_nghost-%COMP%]{--_track-x-thickness-px: var(--_scrollbar-active-thickness-px)}[dragging=y][_nghost-%COMP%]{--_track-y-thickness-px: var(--_scrollbar-active-thickness-px)}[_nghost-%COMP%]{overscroll-behavior:var(--scrollbar-overscroll-behavior, initial)}[mobile=true][_nghost-%COMP%]{overscroll-behavior:var(--scrollbar-mobile-overscroll-behavior, none)}[_nghost-%COMP%]{--_viewport-pointer-events: auto;--_scrollbar-y-pointer-events: auto;--_scrollbar-x-pointer-events: auto;pointer-events:var(--_viewport-pointer-events)}[disableInteraction=true][_nghost-%COMP%]{--_viewport-pointer-events: none;--_scrollbar-y-pointer-events: none;--_scrollbar-x-pointer-events: none}[isVerticallyScrollable=false][_nghost-%COMP%]{--_scrollbar-y-pointer-events: none}[isHorizontallyScrollable=false][_nghost-%COMP%]{--_scrollbar-x-pointer-events: none}[_nghost-%COMP%]{--_scrollbar-thumb-color: var(--scrollbar-thumb-color, #1e90ff);--_scrollbar-thumb-hover-color: var(--scrollbar-thumb-hover-color, var(--_scrollbar-thumb-color));--_scrollbar-thumb-active-color: var(--scrollbar-thumb-active-color, var(--_scrollbar-thumb-hover-color));--_scrollbar-button-color: var(--scrollbar-button-color, transparent);--_scrollbar-button-hover-color: var(--scrollbar-button-hover-color, var(--_scrollbar-button-color));--_scrollbar-button-active-color: var(--scrollbar-button-active-color, var(--_scrollbar-button-hover-color));--_scrollbar-button-inactive-color: var(--scrollbar-button-inactive-color, color-mix(in srgb, var(--_scrollbar-button-color), #000 35%));--_scrollbar-button-fill: var(--scrollbar-button-fill, var(--_scrollbar-thumb-color));--_scrollbar-button-hover-fill: var(--scrollbar-button-hover-fill, var(--_scrollbar-thumb-hover-color));--_scrollbar-button-active-fill: var(--scrollbar-button-active-fill, var(--_scrollbar-thumb-active-color));--_scrollbar-button-inactive-fill: var(--scrollbar-button-inactive-fill, color-mix(in srgb, var(--_scrollbar-button-fill), #000 35%))}@layer default{[_nghost-%COMP%]{display:block;max-height:100%;max-width:100%}}'],changeDetection:0})}return n})(),ba=(()=>{class n extends pa{contentWrapper=fi.required(me,{read:D});contentWrapperElement=H(()=>this.contentWrapper().nativeElement);constructor(){ot(()=>{let t=this.contentWrapperElement();It(()=>{this.adapter.init(this.nativeElement,t)})}),super()}scrollTo(t){return this.adapter.scrollTo(t)}scrollToElement(t,e){return this.adapter.scrollToElement(t,e)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=p({type:n,selectors:[["ng-scrollbar",3,"externalViewport",""],["","ngScrollbar",""]],viewQuery:function(e,i){e&1&&bi(i.contentWrapper,me,5,D),e&2&&ui()},hostVars:2,hostBindings:function(e,i){e&2&&S("ng-scrollbar",!0)},exportAs:["ngScrollbar"],features:[Zt([{directive:yt,inputs:["position","position","withButtons","withButtons","appearance","appearance","thumbClass","thumbClass","trackClass","trackClass","buttonClass","buttonClass","visibility","visibility","hoverOffset","hoverOffset","orientation","orientation","disableSensor","disableSensor","sensorThrottleTime","sensorThrottleTime","disableInteraction","disableInteraction","trackScrollDuration","trackScrollDuration"],outputs:["afterInit","afterInit","afterUpdate","afterUpdate"]}]),P],ngContentSelectors:Qt,decls:3,vars:0,template:function(e,i){e&1&&(q(),c(0,"ng-scroll-content"),$(1),u(2,"scrollbars"),m())},dependencies:[ha,me],styles:[Mr],changeDetection:0})}return n})(),Ns=(()=>{class n{appRef=s(hn);injector=s(G);adapter=s(yt);nativeElement=s(D).nativeElement;viewportRef;externalViewport=_.required();externalContentWrapper=_();externalSpacer=_();viewportElement=Re({source:this.externalViewport,computation:t=>this._getElement(t)});viewportError=H(()=>this.viewportElement()?null:`[NgScrollbar]: Could not find the viewport element for the provided selector "${this.externalViewport()}"`);contentWrapperElement=Re({source:this.externalContentWrapper,computation:t=>this._getElement(t)});contentWrapperError=H(()=>!this.contentWrapperElement()&&this.externalContentWrapper()?`[NgScrollbar]: Content wrapper element not found for the provided selector "${this.externalContentWrapper()}"`:null);spacerElement=Re({source:this.externalSpacer,computation:t=>this._getElement(t)});spacerError=H(()=>!this.spacerElement()&&this.externalSpacer()?`[NgScrollbar]: Spacer element not found for the provided selector "${this.externalSpacer()}"`:null);skipInit=!1;constructor(){st({earlyRead:()=>{if(this.skipInit)return;let t=this.viewportElement(),e=this.contentWrapperElement(),i=this.spacerElement(),a=this.viewportError(),o=this.contentWrapperError(),l=this.spacerError();It(()=>{let d=a||o||l;d?console.error(d):this.initialize(t,e,i)})}})}ngOnDestroy(){this._destroy()}initialize(t,e,i){this.viewportRef=ne(Gr,{hostElement:t,projectableNodes:[Array.from(t.childNodes)],environmentInjector:this.appRef.injector,elementInjector:this.injector,bindings:[mn("contentWrapperElement",()=>e),mn("spacerElement",()=>i)]}),this.appRef.attachView(this.viewportRef.hostView)}_destroy(){this.viewportRef&&(this.appRef.detachView(this.viewportRef.hostView),this.viewportRef.destroy(),this.viewportRef=null)}_getElement(t){return t?this.nativeElement.querySelector(t):null}scrollTo(t){return this.adapter.scrollTo(t)}scrollToElement(t,e){return this.adapter.scrollToElement(t,e)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=p({type:n,selectors:[["ng-scrollbar","externalViewport",""]],inputs:{externalViewport:[1,"externalViewport"],externalContentWrapper:[1,"externalContentWrapper"],externalSpacer:[1,"externalSpacer"]},exportAs:["ngScrollbar"],features:[Zt([{directive:yt,inputs:["position","position","withButtons","withButtons","appearance","appearance","thumbClass","thumbClass","trackClass","trackClass","buttonClass","buttonClass","visibility","visibility","hoverOffset","hoverOffset","orientation","orientation","disableSensor","disableSensor","sensorThrottleTime","sensorThrottleTime","disableInteraction","disableInteraction","trackScrollDuration","trackScrollDuration"],outputs:["afterInit","afterInit","afterUpdate","afterUpdate"]}])],attrs:Dr,ngContentSelectors:Qt,decls:1,vars:0,template:function(e,i){e&1&&(q(),$(0))},encapsulation:2,changeDetection:0})}return n})();var ua=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275mod=R({type:n});static \u0275inj=E({})}return n})();function ga(n){return[{provide:oa,useValue:M(M({},ra),n)}]}function fa(n){return zt([{provide:sa,useValue:n}])}var Wr=new w("SCROLL_TIMELINE_QUERY_INTERVAL",{providedIn:"root",factory:()=>Se(100)}),_a=new w("SCROLL_TIMELINE",{providedIn:"root",factory:()=>{let n=s(gt).defaultView;if(!Gt(s(De))||!n)return A(null);let r=()=>"ScrollTimeline"in n&&typeof n.ScrollTimeline=="function";if(r())return A(n.ScrollTimeline);let t=s(Wr).pipe(Xt(()=>!r()),ii(),ai(null),pt(()=>n.ScrollTimeline));return ki(t,{initialValue:null})}});var Ur=[{opacity:0},{offset:.02,opacity:1},{opacity:1}],qr=[{opacity:1},{offset:.98,opacity:1},{opacity:0}],$r=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275cmp=p({type:n,selectors:[["hra-scroll-overflow-fade-styles"]],decls:0,vars:0,template:function(e,i){},styles:[`.hra-scroll-overflow-fade-gradient-top,.hra-scroll-overflow-fade-gradient-bottom{--_hra-scroll-overflow-fade-height: var(--hra-scroll-overflow-fade-height, 32px);--_hra-scroll-overflow-fade-color: var(--hra-scroll-overflow-fade-color, var(--mat-sys-surface-container-lowest));display:block;position:sticky;pointer-events:none;z-index:99;width:100%;height:var(--_hra-scroll-overflow-fade-height)}.hra-scroll-overflow-fade-gradient-top{top:var(--hra-scroll-overflow-fade-offset, 0px);margin-bottom:calc(-1 * var(--_hra-scroll-overflow-fade-height));background:linear-gradient(to bottom,var(--_hra-scroll-overflow-fade-color),transparent)}.hra-scroll-overflow-fade-gradient-bottom{bottom:var(--hra-scroll-overflow-fade-bottom-offset, 0px);margin-top:calc(-1 * var(--_hra-scroll-overflow-fade-height));background:linear-gradient(to top,var(--_hra-scroll-overflow-fade-color),transparent)}.ng-scroll-viewport[isVerticallyScrollable=false]>*>.hra-scroll-overflow-fade-gradient-top,.ng-scroll-viewport[isVerticallyScrollable=false]>*>.hra-scroll-overflow-fade-gradient-bottom{display:none}
`],encapsulation:2,changeDetection:0})}return n})(),va=(()=>{class n{scrollOverflowFadeOffset=_(0,{transform:Z});scrollOverflowFadeBottomOffset=_(0,{transform:Z});renderer=s(it);adapter=s(yt);scrollTimeline=s(_a);constructor(){qi([$r]),ot(t=>{let e=this.scrollTimeline();if(!this.adapter.initialized()||!e)return;let{viewportElement:i,contentWrapperElement:a}=this.adapter,o=[this.attachGradient(i,a,"top",e,Ur),this.attachGradient(i,a,"bottom",e,qr)];t(()=>o.forEach(l=>l()))})}attachGradient(t,e,i,a,o){let l=this.createGradientElement(i);i==="top"?this.renderer.insertBefore(e,l,e.firstChild):this.renderer.appendChild(e,l);let d=this.animateGradient(a,l,t,o);return()=>{l.remove(),d.cancel()}}createGradientElement(t){let e=this.renderer.createElement("div");return this.renderer.addClass(e,`hra-scroll-overflow-fade-gradient-${t}`),e}animateGradient(t,e,i,a){return e.animate(a,{fill:"both",easing:"linear",timeline:new t({source:i,axis:"y"})})}static \u0275fac=function(e){return new(e||n)};static \u0275dir=v({type:n,selectors:[["","hraScrollOverflowFade",""]],hostVars:4,hostBindings:function(e,i){e&2&&lt("--hra-scroll-overflow-fade-offset",i.scrollOverflowFadeOffset(),"px")("--hra-scroll-overflow-fade-bottom-offset",i.scrollOverflowFadeBottomOffset(),"px")},inputs:{scrollOverflowFadeOffset:[1,"scrollOverflowFadeOffset"],scrollOverflowFadeBottomOffset:[1,"scrollOverflowFadeBottomOffset"]}})}return n})();var ya=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275cmp=p({type:n,selectors:[["hra-scrollbar-styles"]],decls:0,vars:0,template:function(e,i){},styles:[`.hra-app{--scrollbar-border-radius: 1rem;--scrollbar-track-color: transparent;--scrollbar-track-thickness: 8px;--scrollbar-thumb-color: rgb(from var(--mat-sys-primary) r g b / .72);--scrollbar-thumb-shape: 1rem}
`],encapsulation:2,changeDetection:0})}return n})();var Yr="assets/polyfills/scroll-timeline-polyfill.js";function ll(n){let r=Ti(),t=/^https?:/.test(r)?new URL("./",r).toString():"",e=Oi(t,n?.polyfillUrl??Yr);return zt([$i(ya),fa(e),ga(M({visibility:"hover",appearance:"compact",trackClass:"hra-scrollbar-track",thumbClass:"hra-scrollbar-thumb"},n))])}var Ca=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275mod=R({type:n});static \u0275inj=E({imports:[ua]})}return n})();var tn=(()=>{class n{get vertical(){return this._vertical}set vertical(t){this._vertical=xn(t)}_vertical=!1;get inset(){return this._inset}set inset(t){this._inset=xn(t)}_inset=!1;static \u0275fac=function(e){return new(e||n)};static \u0275cmp=p({type:n,selectors:[["mat-divider"]],hostAttrs:["role","separator",1,"mat-divider"],hostVars:7,hostBindings:function(e,i){e&2&&(g("aria-orientation",i.vertical?"vertical":"horizontal"),S("mat-divider-vertical",i.vertical)("mat-divider-horizontal",!i.vertical)("mat-divider-inset",i.inset))},inputs:{vertical:"vertical",inset:"inset"},decls:0,vars:0,template:function(e,i){},styles:[`.mat-divider {
  display: block;
  margin: 0;
  border-top-style: solid;
  border-top-color: var(--mat-divider-color, var(--mat-sys-outline-variant));
  border-top-width: var(--mat-divider-width, 1px);
}
.mat-divider.mat-divider-vertical {
  border-top: 0;
  border-right-style: solid;
  border-right-color: var(--mat-divider-color, var(--mat-sys-outline-variant));
  border-right-width: var(--mat-divider-width, 1px);
}
.mat-divider.mat-divider-inset {
  margin-left: 80px;
}
[dir=rtl] .mat-divider.mat-divider-inset {
  margin-left: auto;
  margin-right: 80px;
}
`],encapsulation:2,changeDetection:0})}return n})(),en=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275mod=R({type:n});static \u0275inj=E({imports:[xt]})}return n})();var Xr=[{size:"regular",src:"assets/brand/logo/regular.svg",width:178,height:74},{size:"small",src:"assets/brand/logo/small.svg",width:116,height:48}],Zr={label:"Human Reference Atlas",url:"https://humanatlas.io",logos:Xr},ka=Ht(()=>Zr),xa=ka[0],Kr=ka[1];var nn=(function(){function n(r){this._ranScripts={},this._renderer=r.createRenderer(null,null)}return n.prototype.insertEl=function(r,t,e,i,a){if(i&&!a){var o=r._prevSVG&&r._prevSVG.parentNode;o&&this._renderer.removeChild(o,r._prevSVG),t.innerHTML=""}a?this._renderer.insertBefore(t,e,t.firstChild):this._renderer.appendChild(t,e),e.nodeName==="svg"&&(r._prevSVG=e)},n.prototype.evalScripts=function(r,t,e){for(var i=r.querySelectorAll("script"),a=[],o=0;o<i.length;o++){var l=i[o].getAttribute("type");if(!l||l==="application/ecmascript"||l==="application/javascript"){var d=i[o].innerText||i[o].textContent;a.push(d),this._renderer.removeChild(i[o].parentNode,i[o])}}if(a.length>0&&(e==="always"||e==="once"&&!this._ranScripts[t])){for(var o=0;o<a.length;o++)new Function(a[o])(window);this._ranScripts[t]=!0}},n.\u0275fac=function(t){return new(t||n)(ut(Pe))},n.\u0275prov=W({token:n,factory:n.\u0275fac,providedIn:"root"}),n})();var be=(function(){function n(r,t){this._inlineSVGService=r,this._el=t}return n.prototype.ngAfterViewInit=function(){this._updateContent()},n.prototype.ngOnChanges=function(r){r.content&&this._updateContent()},n.prototype._updateContent=function(){this._inlineSVGService.insertEl(this.context,this._el.nativeElement,this.content,this.replaceContents,this.prepend)},n.\u0275fac=function(t){return new(t||n)(at(nn),at(D))},n.\u0275cmp=p({type:n,selectors:[["inline-svg"]],inputs:{context:"context",content:"content",replaceContents:"replaceContents",prepend:"prepend"},features:[X],decls:0,vars:0,template:function(t,e){},encapsulation:2,changeDetection:0}),n})();var At=(function(){function n(){}return n})();var ue=(function(){function n(r,t,e,i,a,o){this._appBase=r,this._location=t,this._config=e,this._http=e&&!e.bypassHttpClientInterceptorChain?i:new Le(a),this._renderer=o.createRenderer(null,null),this.setBaseUrl(),n._cache||(n._cache=new Map),n._inProgressReqs||(n._inProgressReqs=new Map)}return n.prototype.getSVG=function(r,t,e){var i=this;e===void 0&&(e=!0);var a=(t?this.getAbsoluteUrl(r):r).replace(/#.+$/,"");if(e&&n._cache.has(a))return Bt(this._cloneSVG(n._cache.get(a)));if(n._inProgressReqs.has(a))return n._inProgressReqs.get(a);var o=this._http.get(a,{responseType:"text"}).pipe(Y(function(){n._inProgressReqs.delete(a)}),ei(function(l){return n._inProgressReqs.delete(a),Kn(l.message)}),ri(),pt(function(l){var d=i._svgElementFromString(l);return n._cache.set(a,d),i._cloneSVG(d)}));return n._inProgressReqs.set(a,o),o},n.prototype.setBaseUrl=function(){this._config?this._baseUrl=this._config.baseUrl:this._appBase!==null?this._baseUrl=this._appBase:this._location!==null&&(this._baseUrl=this._location.getBaseHrefFromDOM())},n.prototype.getAbsoluteUrl=function(r){this._baseUrl&&!/^https?:\/\//i.test(r)&&(r=this._baseUrl+r,r.indexOf("//")===0&&(r=r.substring(1)));var t=this._renderer.createElement("BASE");return t.href=r,t.href},n.prototype._svgElementFromString=function(r){var t=this._renderer.createElement("DIV");t.innerHTML=r;var e=t.querySelector("svg");if(!e)throw new Error("No SVG found in loaded contents");return e},n.prototype._cloneSVG=function(r){return r.cloneNode(!0)},n.\u0275fac=function(t){return new(t||n)(ut(yi,8),ut(vi,8),ut(At,8),ut(Le),ut(Ci),ut(Pe))},n.\u0275prov=W({token:n,factory:n.\u0275fac,providedIn:"root"}),n})();function Da(n){return n.charAt(0)==="#"||n.indexOf(".svg#")>-1}function Pa(){return typeof SVGRect<"u"}function Ta(n,r,t){var e=r.querySelector('[id="'.concat(t,'"]'));if(!e)throw new Error('Symbol "'.concat(t,'" not found'));var i=n.createElement("svg","svg");n.appendChild(i,e);var a=n.createElement("use","svg");return n.setAttribute(a,"href","#".concat(t),"xlink"),n.appendChild(i,a),i}function On(n,r){for(var t=0;t<r.length;t++){var e=n.getAttribute(r[t]);e&&n.removeAttribute(r[t])}for(var i=n.getElementsByTagName("*"),t=0;t<i.length;t++)On(i[t],r)}function Oa(n,r){for(var t in r)n.setAttribute(t,r[t])}var ge=(function(){function n(r,t,e,i,a,o,l){this._el=r,this._viewContainerRef=t,this._svgCache=e,this._renderer=i,this._inlineSVGService=a,this._config=o,this.platformId=l,this.resolveSVGUrl=!0,this.replaceContents=!0,this.prepend=!1,this.injectComponent=!1,this.cacheSVG=!0,this.forceEvalStyles=!1,this.evalScripts="always",this.onSVGInserted=new k,this.onSVGFailed=new k,this._supportsSVG=Pa(),!ie(this.platformId)&&!this._supportsSVG&&this._fail("Embed SVG are not supported by this browser")}return n.prototype.ngOnInit=function(){!this._isValidPlatform()||this._isSSRDisabled()||this._insertSVG()},n.prototype.ngOnChanges=function(r){if(!(!this._isValidPlatform()||this._isSSRDisabled())){var t=!!r.setSVGAttributes;(r.inlineSVG||t)&&this._insertSVG(t)}},n.prototype.ngOnDestroy=function(){this._subscription&&this._subscription.unsubscribe()},n.prototype._insertSVG=function(r){var t=this;if(r===void 0&&(r=!1),!(!ie(this.platformId)&&!this._supportsSVG)){if(!this.inlineSVG){this._fail("No URL passed to [inlineSVG]");return}!r&&this.inlineSVG===this._prevUrl||(this._prevUrl=this.inlineSVG,this._subscription=this._svgCache.getSVG(this.inlineSVG,this.resolveSVGUrl,this.cacheSVG).subscribe(function(e){if(Da(t.inlineSVG)){var i=t.inlineSVG.split("#")[1];e=Ta(t._renderer,e,i)}t._processSvg(e)},function(e){t._fail(e)}))}},n.prototype._processSvg=function(r){if(r){if(this.removeSVGAttributes&&Gt(this.platformId)&&On(r,this.removeSVGAttributes),this.setSVGAttributes&&Oa(r,this.setSVGAttributes),this.onSVGLoaded&&(r=this.onSVGLoaded(r,this._el.nativeElement)),this._insertEl(r),Gt(this.platformId)&&this._inlineSVGService.evalScripts(r,this.inlineSVG,this.evalScripts),this.forceEvalStyles){var t=r.querySelectorAll("style");Array.from(t).forEach(function(e){return e.textContent+=""})}this.onSVGInserted.emit(r)}},n.prototype._insertEl=function(r){this.injectComponent?(this._svgComp||(this._svgComp=this._viewContainerRef.createComponent(be)),this._svgComp.instance.context=this,this._svgComp.instance.replaceContents=this.replaceContents,this._svgComp.instance.prepend=this.prepend,this._svgComp.instance.content=r,this._renderer.appendChild(this._el.nativeElement,this._svgComp.injector.get(be)._el.nativeElement)):this._inlineSVGService.insertEl(this,this._el.nativeElement,r,this.replaceContents,this.prepend)},n.prototype._fail=function(r){if(this.onSVGFailed.emit(r),this.fallbackImgUrl){var t=this._renderer.createElement("IMG");this._renderer.setAttribute(t,"src",this.fallbackImgUrl),this._insertEl(t)}else this.fallbackSVG&&this.fallbackSVG!==this.inlineSVG&&(this.inlineSVG=this.fallbackSVG,this._insertSVG())},n.prototype._isValidPlatform=function(){return ie(this.platformId)||Gt(this.platformId)},n.prototype._isSSRDisabled=function(){return ie(this.platformId)&&this._config&&this._config.clientOnly},n.\u0275fac=function(t){return new(t||n)(at(D),at(Te),at(ue),at(it),at(nn),at(At,8),at(De))},n.\u0275dir=v({type:n,selectors:[["","inlineSVG",""]],inputs:{inlineSVG:"inlineSVG",resolveSVGUrl:"resolveSVGUrl",replaceContents:"replaceContents",prepend:"prepend",injectComponent:"injectComponent",cacheSVG:"cacheSVG",setSVGAttributes:"setSVGAttributes",removeSVGAttributes:"removeSVGAttributes",forceEvalStyles:"forceEvalStyles",evalScripts:"evalScripts",fallbackImgUrl:"fallbackImgUrl",fallbackSVG:"fallbackSVG",onSVGLoaded:"onSVGLoaded"},outputs:{onSVGInserted:"onSVGInserted",onSVGFailed:"onSVGFailed"},features:[F([ue]),X]}),n})();var fe=(function(){function n(){}return n.forRoot=function(r){return{ngModule:n,providers:[{provide:At,useValue:r}]}},n.\u0275fac=function(t){return new(t||n)},n.\u0275mod=R({type:n}),n.\u0275inj=E({imports:[be]}),n})();var Rt=(()=>{class n{size=_("regular");tooltip=_();brandConfig=_(xa());NEVER_EVAL_SCRIPTS="never";data=H(()=>Be(this.brandConfig().logos,({size:t})=>t===this.size()));static \u0275fac=function(e){return new(e||n)};static \u0275cmp=p({type:n,selectors:[["hra-brand-logo"]],hostVars:2,hostBindings:function(e,i){e&2&&V("hra-brand-logo-size-"+i.size())},inputs:{size:[1,"size"],tooltip:[1,"tooltip"],brandConfig:[1,"brandConfig"]},decls:2,vars:11,consts:[["hraFeature","logo","hraClickEvent","","target","_self",1,"logo",3,"hraLink","inlineSVG","evalScripts","hraPlainTooltip"]],template:function(e,i){e&1&&(u(0,"a",0),Ee(1,"assetUrl")),e&2&&(lt("height",`var(--hra-brand-logo-height, ${i.data().height}px)`)("width",`calc(var(--hra-brand-logo-height, ${i.data().height}px) * ${i.data().width} / ${i.data().height})`),y("hraLink",i.brandConfig().url)("inlineSVG",Ae(1,9,i.data().src))("evalScripts",i.NEVER_EVAL_SCRIPTS)("hraPlainTooltip",i.tooltip()),g("aria-label",`Visit ${i.brandConfig().label}`))},dependencies:[dt,Pi,Di,fe,ge,Qi,Ne,ze,Fe],styles:["[_nghost-%COMP%]{display:block;color:var(--hra-brand-logo-text-color, var(--mat-sys-on-surface))}[_nghost-%COMP%]   .logo[_ngcontent-%COMP%]{display:block;color:inherit}[_nghost-%COMP%]   .logo[_ngcontent-%COMP%]     svg{display:block;width:100%;height:100%}"],changeDetection:0})}return n})();var io=[{variant:"default",src:"assets/brand/mark/default.svg",width:226,height:226},{variant:"contrast",src:"assets/brand/mark/contrast.svg",width:226,height:226},{variant:"small",src:"assets/brand/mark/small.svg",width:40,height:40}],Aa=Ht(()=>io),Ra=Aa[0],fc=Aa[1];var In=(()=>{class n{variant=_("default");marks=_(Ra());NEVER_EVAL_SCRIPTS="never";data=H(()=>Be(this.marks(),({variant:t})=>t===this.variant()));static \u0275fac=function(e){return new(e||n)};static \u0275cmp=p({type:n,selectors:[["hra-brand-mark"]],inputs:{variant:[1,"variant"],marks:[1,"marks"]},decls:2,vars:8,consts:[["aria-label","Human Reference Atlas brandmark",1,"hra-brandmark",3,"inlineSVG","evalScripts"]],template:function(e,i){e&1&&(u(0,"div",0),Ee(1,"assetUrl")),e&2&&(lt("width",i.data().width,"px")("height",i.data().height,"px"),y("inlineSVG",Ae(1,6,i.data().src))("evalScripts",i.NEVER_EVAL_SCRIPTS))},dependencies:[dt,fe,ge,Fe],styles:["[_nghost-%COMP%]{color:var(--hra-brand-mark-color, var(--mat-sys-tertiary))}"],changeDetection:0})}return n})();var _e=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275mod=R({type:n});static \u0275inj=E({imports:[Rt,In]})}return n})();var ao={color:"#ffffff",backgroundColor:"#4b4b5e"};function ro(){return(n,r)=>r==="misc"?ao:void 0}function En(){return Nt(()=>{s(qt).addIconConfigResolver(ro())})}var oo={color:"#ffffff",backgroundColor:"#ff0043"};function so(){return(n,r)=>r==="organ"?oo:void 0}function An(){return Nt(()=>{s(qt).addIconConfigResolver(so())})}var lo={color:"#ffffff",backgroundColor:"#201e3d"};function co(){return(n,r)=>r==="product"?lo:void 0}function Rn(){return Nt(()=>{s(qt).addIconConfigResolver(co())})}function mo(){return zt([En(),An(),Rn()])}function ho(n,r){}var Mt=class{viewContainerRef;injector;id;role="dialog";panelClass="";hasBackdrop=!0;backdropClass="";disableClose=!1;closePredicate;width="";height="";minWidth;minHeight;maxWidth;maxHeight;positionStrategy;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus="first-tabbable";restoreFocus=!0;scrollStrategy;closeOnNavigation=!0;closeOnDestroy=!0;closeOnOverlayDetachments=!0;disableAnimations=!1;providers;container;templateContext};var Bn=(()=>{class n extends Ei{_elementRef=s(D);_focusTrapFactory=s(Hi);_config;_interactivityChecker=s(Gi);_ngZone=s(Pt);_focusMonitor=s(se);_renderer=s(it);_changeDetectorRef=s(ct);_injector=s(G);_platform=s(Et);_document=s(gt);_portalOutlet;_focusTrapped=new j;_focusTrap=null;_elementFocusedBeforeDialogWasOpened=null;_closeInteractionType=null;_ariaLabelledByQueue=[];_isDestroyed=!1;constructor(){super(),this._config=s(Mt,{optional:!0})||new Mt,this._config.ariaLabelledBy&&this._ariaLabelledByQueue.push(this._config.ariaLabelledBy)}_addAriaLabelledBy(t){this._ariaLabelledByQueue.push(t),this._changeDetectorRef.markForCheck()}_removeAriaLabelledBy(t){let e=this._ariaLabelledByQueue.indexOf(t);e>-1&&(this._ariaLabelledByQueue.splice(e,1),this._changeDetectorRef.markForCheck())}_contentAttached(){this._initializeFocusTrap(),this._captureInitialFocus()}_captureInitialFocus(){this._trapFocus()}ngOnDestroy(){this._focusTrapped.complete(),this._isDestroyed=!0,this._restoreFocus()}attachComponentPortal(t){this._portalOutlet.hasAttached();let e=this._portalOutlet.attachComponentPortal(t);return this._contentAttached(),e}attachTemplatePortal(t){this._portalOutlet.hasAttached();let e=this._portalOutlet.attachTemplatePortal(t);return this._contentAttached(),e}attachDomPortal=t=>{this._portalOutlet.hasAttached();let e=this._portalOutlet.attachDomPortal(t);return this._contentAttached(),e};_recaptureFocus(){this._containsFocus()||this._trapFocus()}_forceFocus(t,e){this._interactivityChecker.isFocusable(t)||(t.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let i=()=>{a(),o(),t.removeAttribute("tabindex")},a=this._renderer.listen(t,"blur",i),o=this._renderer.listen(t,"mousedown",i)})),t.focus(e)}_focusByCssSelector(t,e){let i=this._elementRef.nativeElement.querySelector(t);i&&this._forceFocus(i,e)}_trapFocus(t){this._isDestroyed||st(()=>{let e=this._elementRef.nativeElement;switch(this._config.autoFocus){case!1:case"dialog":this._containsFocus()||e.focus(t);break;case!0:case"first-tabbable":this._focusTrap?.focusInitialElement(t)||this._focusDialogContainer(t);break;case"first-heading":this._focusByCssSelector('h1, h2, h3, h4, h5, h6, [role="heading"]',t);break;default:this._focusByCssSelector(this._config.autoFocus,t);break}this._focusTrapped.next()},{injector:this._injector})}_restoreFocus(){let t=this._config.restoreFocus,e=null;if(typeof t=="string"?e=this._document.querySelector(t):typeof t=="boolean"?e=t?this._elementFocusedBeforeDialogWasOpened:null:t&&(e=t),this._config.restoreFocus&&e&&typeof e.focus=="function"){let i=Ve(),a=this._elementRef.nativeElement;(!i||i===this._document.body||i===a||a.contains(i))&&(this._focusMonitor?(this._focusMonitor.focusVia(e,this._closeInteractionType),this._closeInteractionType=null):e.focus())}this._focusTrap&&this._focusTrap.destroy()}_focusDialogContainer(t){this._elementRef.nativeElement.focus?.(t)}_containsFocus(){let t=this._elementRef.nativeElement,e=Ve();return t===e||t.contains(e)}_initializeFocusTrap(){this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._document&&(this._elementFocusedBeforeDialogWasOpened=Ve()))}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=p({type:n,selectors:[["cdk-dialog-container"]],viewQuery:function(e,i){if(e&1&&ft(St,7),e&2){let a;L(a=B())&&(i._portalOutlet=a.first)}},hostAttrs:["tabindex","-1",1,"cdk-dialog-container"],hostVars:6,hostBindings:function(e,i){e&2&&g("id",i._config.id||null)("role",i._config.role)("aria-modal",i._config.ariaModal)("aria-labelledby",i._config.ariaLabel?null:i._ariaLabelledByQueue[0])("aria-label",i._config.ariaLabel)("aria-describedby",i._config.ariaDescribedBy||null)},features:[P],decls:1,vars:0,consts:[["cdkPortalOutlet",""]],template:function(e,i){e&1&&Tt(0,ho,0,0,"ng-template",0)},dependencies:[St],styles:[`.cdk-dialog-container {
  display: block;
  width: 100%;
  height: 100%;
  min-height: inherit;
  max-height: inherit;
}
`],encapsulation:2})}return n})(),ve=class{overlayRef;config;componentInstance=null;componentRef=null;containerInstance;disableClose;closed=new j;backdropClick;keydownEvents;outsidePointerEvents;id;_detachSubscription;constructor(r,t){this.overlayRef=r,this.config=t,this.disableClose=t.disableClose,this.backdropClick=r.backdropClick(),this.keydownEvents=r.keydownEvents(),this.outsidePointerEvents=r.outsidePointerEvents(),this.id=t.id,this.keydownEvents.subscribe(e=>{e.keyCode===27&&!this.disableClose&&!Wt(e)&&(e.preventDefault(),this.close(void 0,{focusOrigin:"keyboard"}))}),this.backdropClick.subscribe(()=>{!this.disableClose&&this._canClose()?this.close(void 0,{focusOrigin:"mouse"}):this.containerInstance._recaptureFocus?.()}),this._detachSubscription=r.detachments().subscribe(()=>{t.closeOnOverlayDetachments!==!1&&this.close()})}close(r,t){if(this._canClose(r)){let e=this.closed;this.containerInstance._closeInteractionType=t?.focusOrigin||"program",this._detachSubscription.unsubscribe(),this.overlayRef.dispose(),e.next(r),e.complete(),this.componentInstance=this.containerInstance=null}}updatePosition(){return this.overlayRef.updatePosition(),this}updateSize(r="",t=""){return this.overlayRef.updateSize({width:r,height:t}),this}addPanelClass(r){return this.overlayRef.addPanelClass(r),this}removePanelClass(r){return this.overlayRef.removePanelClass(r),this}_canClose(r){let t=this.config;return!!this.containerInstance&&(!t.closePredicate||t.closePredicate(r,t,this.componentInstance))}},po=new w("DialogScrollStrategy",{providedIn:"root",factory:()=>{let n=s(G);return()=>We(n)}}),bo=new w("DialogData"),uo=new w("DefaultDialogConfig");function go(n){let r=A(n),t=new k;return{valueSignal:r,get value(){return r()},change:t,ngOnDestroy(){t.complete()}}}var Fn=(()=>{class n{_injector=s(G);_defaultOptions=s(uo,{optional:!0});_parentDialog=s(n,{optional:!0,skipSelf:!0});_overlayContainer=s(Bi);_idGenerator=s(K);_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new j;_afterOpenedAtThisLevel=new j;_ariaHiddenElements=new Map;_scrollStrategy=s(po);get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}afterAllClosed=xe(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(rt(void 0)));constructor(){}open(t,e){let i=this._defaultOptions||new Mt;e=M(M({},i),e),e.id=e.id||this._idGenerator.getId("cdk-dialog-"),e.id&&this.getDialogById(e.id);let a=this._getOverlayConfig(e),o=zi(this._injector,a),l=new ve(o,e),d=this._attachContainer(o,l,e);if(l.containerInstance=d,!this.openDialogs.length){let b=this._overlayContainer.getContainerElement();d._focusTrapped?d._focusTrapped.pipe(Ft(1)).subscribe(()=>{this._hideNonDialogContentFromAssistiveTechnology(b)}):this._hideNonDialogContentFromAssistiveTechnology(b)}return this._attachDialogContent(t,l,d,e),this.openDialogs.push(l),l.closed.subscribe(()=>this._removeOpenDialog(l,!0)),this.afterOpened.next(l),l}closeAll(){Ln(this.openDialogs,t=>t.close())}getDialogById(t){return this.openDialogs.find(e=>e.id===t)}ngOnDestroy(){Ln(this._openDialogsAtThisLevel,t=>{t.config.closeOnDestroy===!1&&this._removeOpenDialog(t,!1)}),Ln(this._openDialogsAtThisLevel,t=>t.close()),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete(),this._openDialogsAtThisLevel=[]}_getOverlayConfig(t){let e=new Li({positionStrategy:t.positionStrategy||Ue().centerHorizontally().centerVertically(),scrollStrategy:t.scrollStrategy||this._scrollStrategy(),panelClass:t.panelClass,hasBackdrop:t.hasBackdrop,direction:t.direction,minWidth:t.minWidth,minHeight:t.minHeight,maxWidth:t.maxWidth,maxHeight:t.maxHeight,width:t.width,height:t.height,disposeOnNavigation:t.closeOnNavigation,disableAnimations:t.disableAnimations});return t.backdropClass&&(e.backdropClass=t.backdropClass),e}_attachContainer(t,e,i){let a=i.injector||i.viewContainerRef?.injector,o=[{provide:Mt,useValue:i},{provide:ve,useValue:e},{provide:Fi,useValue:t}],l;i.container?typeof i.container=="function"?l=i.container:(l=i.container.type,o.push(...i.container.providers(i))):l=Bn;let d=new re(l,i.viewContainerRef,G.create({parent:a||this._injector,providers:o}));return t.attach(d).instance}_attachDialogContent(t,e,i,a){if(t instanceof Vt){let o=this._createInjector(a,e,i,void 0),l={$implicit:a.data,dialogRef:e};a.templateContext&&(l=M(M({},l),typeof a.templateContext=="function"?a.templateContext():a.templateContext)),i.attachTemplatePortal(new He(t,null,l,o))}else{let o=this._createInjector(a,e,i,this._injector),l=i.attachComponentPortal(new re(t,a.viewContainerRef,o));e.componentRef=l,e.componentInstance=l.instance}}_createInjector(t,e,i,a){let o=t.injector||t.viewContainerRef?.injector,l=[{provide:bo,useValue:t.data},{provide:ve,useValue:e}];return t.providers&&(typeof t.providers=="function"?l.push(...t.providers(e,t,i)):l.push(...t.providers)),t.direction&&(!o||!o.get(kt,null,{optional:!0}))&&l.push({provide:kt,useValue:go(t.direction)}),G.create({parent:o||a,providers:l})}_removeOpenDialog(t,e){let i=this.openDialogs.indexOf(t);i>-1&&(this.openDialogs.splice(i,1),this.openDialogs.length||(this._ariaHiddenElements.forEach((a,o)=>{a?o.setAttribute("aria-hidden",a):o.removeAttribute("aria-hidden")}),this._ariaHiddenElements.clear(),e&&this._getAfterAllClosed().next()))}_hideNonDialogContentFromAssistiveTechnology(t){if(t.parentElement){let e=t.parentElement.children;for(let i=e.length-1;i>-1;i--){let a=e[i];a!==t&&a.nodeName!=="SCRIPT"&&a.nodeName!=="STYLE"&&!a.hasAttribute("aria-live")&&!a.hasAttribute("popover")&&(this._ariaHiddenElements.set(a,a.getAttribute("aria-hidden")),a.setAttribute("aria-hidden","true"))}}}_getAfterAllClosed(){let t=this._parentDialog;return t?t._getAfterAllClosed():this._afterAllClosedAtThisLevel}static \u0275fac=function(e){return new(e||n)};static \u0275prov=W({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function Ln(n,r){let t=n.length;for(;t--;)r(n[t])}var Ba=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275mod=R({type:n});static \u0275inj=E({providers:[Fn],imports:[qe,oe,Wi,oe]})}return n})();function fo(n,r){}var rn=class{viewContainerRef;injector;id;role="dialog";panelClass="";hasBackdrop=!0;backdropClass="";disableClose=!1;closePredicate;width="";height="";minWidth;minHeight;maxWidth;maxHeight;position;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus="first-tabbable";restoreFocus=!0;delayFocusTrap=!0;scrollStrategy;closeOnNavigation=!0;enterAnimationDuration;exitAnimationDuration},zn="mdc-dialog--open",Fa="mdc-dialog--opening",za="mdc-dialog--closing",_o=150,vo=75,yo=(()=>{class n extends Bn{_animationStateChanged=new k;_animationsEnabled=!vt();_actionSectionCount=0;_hostElement=this._elementRef.nativeElement;_enterAnimationDuration=this._animationsEnabled?Va(this._config.enterAnimationDuration)??_o:0;_exitAnimationDuration=this._animationsEnabled?Va(this._config.exitAnimationDuration)??vo:0;_animationTimer=null;_contentAttached(){super._contentAttached(),this._startOpenAnimation()}_startOpenAnimation(){this._animationStateChanged.emit({state:"opening",totalTime:this._enterAnimationDuration}),this._animationsEnabled?(this._hostElement.style.setProperty(Na,`${this._enterAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(Fa,zn)),this._waitForAnimationToComplete(this._enterAnimationDuration,this._finishDialogOpen)):(this._hostElement.classList.add(zn),Promise.resolve().then(()=>this._finishDialogOpen()))}_startExitAnimation(){this._animationStateChanged.emit({state:"closing",totalTime:this._exitAnimationDuration}),this._hostElement.classList.remove(zn),this._animationsEnabled?(this._hostElement.style.setProperty(Na,`${this._exitAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(za)),this._waitForAnimationToComplete(this._exitAnimationDuration,this._finishDialogClose)):Promise.resolve().then(()=>this._finishDialogClose())}_updateActionSectionCount(t){this._actionSectionCount+=t,this._changeDetectorRef.markForCheck()}_finishDialogOpen=()=>{this._clearAnimationClasses(),this._openAnimationDone(this._enterAnimationDuration)};_finishDialogClose=()=>{this._clearAnimationClasses(),this._animationStateChanged.emit({state:"closed",totalTime:this._exitAnimationDuration})};_clearAnimationClasses(){this._hostElement.classList.remove(Fa,za)}_waitForAnimationToComplete(t,e){this._animationTimer!==null&&clearTimeout(this._animationTimer),this._animationTimer=setTimeout(e,t)}_requestAnimationFrame(t){this._ngZone.runOutsideAngular(()=>{typeof requestAnimationFrame=="function"?requestAnimationFrame(t):t()})}_captureInitialFocus(){this._config.delayFocusTrap||this._trapFocus()}_openAnimationDone(t){this._config.delayFocusTrap&&this._trapFocus(),this._animationStateChanged.next({state:"opened",totalTime:t})}ngOnDestroy(){super.ngOnDestroy(),this._animationTimer!==null&&clearTimeout(this._animationTimer)}attachComponentPortal(t){let e=super.attachComponentPortal(t);return e.location.nativeElement.classList.add("mat-mdc-dialog-component-host"),e}static \u0275fac=(()=>{let t;return function(i){return(t||(t=U(n)))(i||n)}})();static \u0275cmp=p({type:n,selectors:[["mat-dialog-container"]],hostAttrs:["tabindex","-1",1,"mat-mdc-dialog-container","mdc-dialog"],hostVars:10,hostBindings:function(e,i){e&2&&(te("id",i._config.id),g("aria-modal",i._config.ariaModal)("role",i._config.role)("aria-labelledby",i._config.ariaLabel?null:i._ariaLabelledByQueue[0])("aria-label",i._config.ariaLabel)("aria-describedby",i._config.ariaDescribedBy||null),S("_mat-animation-noopable",!i._animationsEnabled)("mat-mdc-dialog-container-with-actions",i._actionSectionCount>0))},features:[P],decls:3,vars:0,consts:[[1,"mat-mdc-dialog-inner-container","mdc-dialog__container"],[1,"mat-mdc-dialog-surface","mdc-dialog__surface"],["cdkPortalOutlet",""]],template:function(e,i){e&1&&(c(0,"div",0)(1,"div",1),Tt(2,fo,0,0,"ng-template",2),m()())},dependencies:[St],styles:[`.mat-mdc-dialog-container {
  width: 100%;
  height: 100%;
  display: block;
  box-sizing: border-box;
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  outline: 0;
}

.cdk-overlay-pane.mat-mdc-dialog-panel {
  max-width: var(--mat-dialog-container-max-width, 560px);
  min-width: var(--mat-dialog-container-min-width, 280px);
}
@media (max-width: 599px) {
  .cdk-overlay-pane.mat-mdc-dialog-panel {
    max-width: var(--mat-dialog-container-small-max-width, calc(100vw - 32px));
  }
}

.mat-mdc-dialog-inner-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  box-sizing: border-box;
  height: 100%;
  opacity: 0;
  transition: opacity linear var(--mat-dialog-transition-duration, 0ms);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
}
.mdc-dialog--closing .mat-mdc-dialog-inner-container {
  transition: opacity 75ms linear;
  transform: none;
}
.mdc-dialog--open .mat-mdc-dialog-inner-container {
  opacity: 1;
}
._mat-animation-noopable .mat-mdc-dialog-inner-container {
  transition: none;
}

.mat-mdc-dialog-surface {
  display: flex;
  flex-direction: column;
  flex-grow: 0;
  flex-shrink: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  position: relative;
  overflow-y: auto;
  outline: 0;
  transform: scale(0.8);
  transition: transform var(--mat-dialog-transition-duration, 0ms) cubic-bezier(0, 0, 0.2, 1);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  box-shadow: var(--mat-dialog-container-elevation-shadow, none);
  border-radius: var(--mat-dialog-container-shape, var(--mat-sys-corner-extra-large, 4px));
  background-color: var(--mat-dialog-container-color, var(--mat-sys-surface, white));
}
[dir=rtl] .mat-mdc-dialog-surface {
  text-align: right;
}
.mdc-dialog--open .mat-mdc-dialog-surface, .mdc-dialog--closing .mat-mdc-dialog-surface {
  transform: none;
}
._mat-animation-noopable .mat-mdc-dialog-surface {
  transition: none;
}
.mat-mdc-dialog-surface::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 2px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}

.mat-mdc-dialog-title {
  display: block;
  position: relative;
  flex-shrink: 0;
  box-sizing: border-box;
  margin: 0 0 1px;
  padding: var(--mat-dialog-headline-padding, 6px 24px 13px);
}
.mat-mdc-dialog-title::before {
  display: inline-block;
  width: 0;
  height: 40px;
  content: "";
  vertical-align: 0;
}
[dir=rtl] .mat-mdc-dialog-title {
  text-align: right;
}
.mat-mdc-dialog-container .mat-mdc-dialog-title {
  color: var(--mat-dialog-subhead-color, var(--mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--mat-dialog-subhead-font, var(--mat-sys-headline-small-font, inherit));
  line-height: var(--mat-dialog-subhead-line-height, var(--mat-sys-headline-small-line-height, 1.5rem));
  font-size: var(--mat-dialog-subhead-size, var(--mat-sys-headline-small-size, 1rem));
  font-weight: var(--mat-dialog-subhead-weight, var(--mat-sys-headline-small-weight, 400));
  letter-spacing: var(--mat-dialog-subhead-tracking, var(--mat-sys-headline-small-tracking, 0.03125em));
}

.mat-mdc-dialog-content {
  display: block;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  overflow: auto;
  max-height: 65vh;
}
.mat-mdc-dialog-content > :first-child {
  margin-top: 0;
}
.mat-mdc-dialog-content > :last-child {
  margin-bottom: 0;
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  color: var(--mat-dialog-supporting-text-color, var(--mat-sys-on-surface-variant, rgba(0, 0, 0, 0.6)));
  font-family: var(--mat-dialog-supporting-text-font, var(--mat-sys-body-medium-font, inherit));
  line-height: var(--mat-dialog-supporting-text-line-height, var(--mat-sys-body-medium-line-height, 1.5rem));
  font-size: var(--mat-dialog-supporting-text-size, var(--mat-sys-body-medium-size, 1rem));
  font-weight: var(--mat-dialog-supporting-text-weight, var(--mat-sys-body-medium-weight, 400));
  letter-spacing: var(--mat-dialog-supporting-text-tracking, var(--mat-sys-body-medium-tracking, 0.03125em));
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  padding: var(--mat-dialog-content-padding, 20px 24px);
}
.mat-mdc-dialog-container-with-actions .mat-mdc-dialog-content {
  padding: var(--mat-dialog-with-actions-content-padding, 20px 24px 0);
}
.mat-mdc-dialog-container .mat-mdc-dialog-title + .mat-mdc-dialog-content {
  padding-top: 0;
}

.mat-mdc-dialog-actions {
  display: flex;
  position: relative;
  flex-shrink: 0;
  flex-wrap: wrap;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  margin: 0;
  border-top: 1px solid transparent;
  padding: var(--mat-dialog-actions-padding, 16px 24px);
  justify-content: var(--mat-dialog-actions-alignment, flex-end);
}
@media (forced-colors: active) {
  .mat-mdc-dialog-actions {
    border-top-color: CanvasText;
  }
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-start, .mat-mdc-dialog-actions[align=start] {
  justify-content: start;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-center, .mat-mdc-dialog-actions[align=center] {
  justify-content: center;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-end, .mat-mdc-dialog-actions[align=end] {
  justify-content: flex-end;
}
.mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
.mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 8px;
}
[dir=rtl] .mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
[dir=rtl] .mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 0;
  margin-right: 8px;
}

.mat-mdc-dialog-component-host {
  display: contents;
}
`],encapsulation:2})}return n})(),Na="--mat-dialog-transition-duration";function Va(n){return n==null?null:typeof n=="number"?n:n.endsWith("ms")?kn(n.substring(0,n.length-2)):n.endsWith("s")?kn(n.substring(0,n.length-1))*1e3:n==="0"?0:null}var an=(function(n){return n[n.OPEN=0]="OPEN",n[n.CLOSING=1]="CLOSING",n[n.CLOSED=2]="CLOSED",n})(an||{}),ye=class{_ref;_config;_containerInstance;componentInstance;componentRef=null;disableClose;id;_afterOpened=new cn(1);_beforeClosed=new cn(1);_result;_closeFallbackTimeout;_state=an.OPEN;_closeInteractionType;constructor(r,t,e){this._ref=r,this._config=t,this._containerInstance=e,this.disableClose=t.disableClose,this.id=r.id,r.addPanelClass("mat-mdc-dialog-panel"),e._animationStateChanged.pipe(bt(i=>i.state==="opened"),Ft(1)).subscribe(()=>{this._afterOpened.next(),this._afterOpened.complete()}),e._animationStateChanged.pipe(bt(i=>i.state==="closed"),Ft(1)).subscribe(()=>{clearTimeout(this._closeFallbackTimeout),this._finishDialogClose()}),r.overlayRef.detachments().subscribe(()=>{this._beforeClosed.next(this._result),this._beforeClosed.complete(),this._finishDialogClose()}),Ct(this.backdropClick(),this.keydownEvents().pipe(bt(i=>i.keyCode===27&&!this.disableClose&&!Wt(i)))).subscribe(i=>{this.disableClose||(i.preventDefault(),ja(this,i.type==="keydown"?"keyboard":"mouse"))})}close(r){let t=this._config.closePredicate;t&&!t(r,this._config,this.componentInstance)||(this._result=r,this._containerInstance._animationStateChanged.pipe(bt(e=>e.state==="closing"),Ft(1)).subscribe(e=>{this._beforeClosed.next(r),this._beforeClosed.complete(),this._ref.overlayRef.detachBackdrop(),this._closeFallbackTimeout=setTimeout(()=>this._finishDialogClose(),e.totalTime+100)}),this._state=an.CLOSING,this._containerInstance._startExitAnimation())}afterOpened(){return this._afterOpened}afterClosed(){return this._ref.closed}beforeClosed(){return this._beforeClosed}backdropClick(){return this._ref.backdropClick}keydownEvents(){return this._ref.keydownEvents}updatePosition(r){let t=this._ref.config.positionStrategy;return r&&(r.left||r.right)?r.left?t.left(r.left):t.right(r.right):t.centerHorizontally(),r&&(r.top||r.bottom)?r.top?t.top(r.top):t.bottom(r.bottom):t.centerVertically(),this._ref.updatePosition(),this}updateSize(r="",t=""){return this._ref.updateSize(r,t),this}addPanelClass(r){return this._ref.addPanelClass(r),this}removePanelClass(r){return this._ref.removePanelClass(r),this}getState(){return this._state}_finishDialogClose(){this._state=an.CLOSED,this._ref.close(this._result,{focusOrigin:this._closeInteractionType}),this.componentInstance=null}};function ja(n,r,t){return n._closeInteractionType=r,n.close(t)}var Nn=new w("MatMdcDialogData"),Co=new w("mat-mdc-dialog-default-options"),wo=new w("mat-mdc-dialog-scroll-strategy",{providedIn:"root",factory:()=>{let n=s(G);return()=>We(n)}}),Ce=(()=>{class n{_defaultOptions=s(Co,{optional:!0});_scrollStrategy=s(wo);_parentDialog=s(n,{optional:!0,skipSelf:!0});_idGenerator=s(K);_injector=s(G);_dialog=s(Fn);_animationsDisabled=vt();_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new j;_afterOpenedAtThisLevel=new j;dialogConfigClass=rn;_dialogRefConstructor;_dialogContainerType;_dialogDataToken;get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}_getAfterAllClosed(){let t=this._parentDialog;return t?t._getAfterAllClosed():this._afterAllClosedAtThisLevel}afterAllClosed=xe(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(rt(void 0)));constructor(){this._dialogRefConstructor=ye,this._dialogContainerType=yo,this._dialogDataToken=Nn}open(t,e){let i;e=M(M({},this._defaultOptions||new rn),e),e.id=e.id||this._idGenerator.getId("mat-mdc-dialog-"),e.scrollStrategy=e.scrollStrategy||this._scrollStrategy();let a=this._dialog.open(t,Dt(M({},e),{positionStrategy:Ue(this._injector).centerHorizontally().centerVertically(),disableClose:!0,closePredicate:void 0,closeOnDestroy:!1,closeOnOverlayDetachments:!1,disableAnimations:this._animationsDisabled||e.enterAnimationDuration?.toLocaleString()==="0"||e.exitAnimationDuration?.toString()==="0",container:{type:this._dialogContainerType,providers:()=>[{provide:this.dialogConfigClass,useValue:e},{provide:Mt,useValue:e}]},templateContext:()=>({dialogRef:i}),providers:(o,l,d)=>(i=new this._dialogRefConstructor(o,e,d),i.updatePosition(e?.position),[{provide:this._dialogContainerType,useValue:d},{provide:this._dialogDataToken,useValue:l.data},{provide:this._dialogRefConstructor,useValue:i}])}));return i.componentRef=a.componentRef,i.componentInstance=a.componentInstance,this.openDialogs.push(i),this.afterOpened.next(i),i.afterClosed().subscribe(()=>{let o=this.openDialogs.indexOf(i);o>-1&&(this.openDialogs.splice(o,1),this.openDialogs.length||this._getAfterAllClosed().next())}),i}closeAll(){this._closeDialogs(this.openDialogs)}getDialogById(t){return this.openDialogs.find(e=>e.id===t)}ngOnDestroy(){this._closeDialogs(this._openDialogsAtThisLevel),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete()}_closeDialogs(t){let e=t.length;for(;e--;)t[e].close()}static \u0275fac=function(e){return new(e||n)};static \u0275prov=W({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),Ga=(()=>{class n{dialogRef=s(ye,{optional:!0});_elementRef=s(D);_dialog=s(Ce);ariaLabel;type="button";dialogResult;_matDialogClose;constructor(){}ngOnInit(){this.dialogRef||(this.dialogRef=Wa(this._elementRef,this._dialog.openDialogs))}ngOnChanges(t){let e=t._matDialogClose||t._matDialogCloseResult;e&&(this.dialogResult=e.currentValue)}_onButtonClick(t){ja(this.dialogRef,t.screenX===0&&t.screenY===0?"keyboard":"mouse",this.dialogResult)}static \u0275fac=function(e){return new(e||n)};static \u0275dir=v({type:n,selectors:[["","mat-dialog-close",""],["","matDialogClose",""]],hostVars:2,hostBindings:function(e,i){e&1&&T("click",function(o){return i._onButtonClick(o)}),e&2&&g("aria-label",i.ariaLabel||null)("type",i.type)},inputs:{ariaLabel:[0,"aria-label","ariaLabel"],type:"type",dialogResult:[0,"mat-dialog-close","dialogResult"],_matDialogClose:[0,"matDialogClose","_matDialogClose"]},exportAs:["matDialogClose"],features:[X]})}return n})(),Ha=(()=>{class n{_dialogRef=s(ye,{optional:!0});_elementRef=s(D);_dialog=s(Ce);constructor(){}ngOnInit(){this._dialogRef||(this._dialogRef=Wa(this._elementRef,this._dialog.openDialogs)),this._dialogRef&&Promise.resolve().then(()=>{this._onAdd()})}ngOnDestroy(){this._dialogRef?._containerInstance&&Promise.resolve().then(()=>{this._onRemove()})}static \u0275fac=function(e){return new(e||n)};static \u0275dir=v({type:n})}return n})(),Vd=(()=>{class n extends Ha{id=s(K).getId("mat-mdc-dialog-title-");_onAdd(){this._dialogRef._containerInstance?._addAriaLabelledBy?.(this.id)}_onRemove(){this._dialogRef?._containerInstance?._removeAriaLabelledBy?.(this.id)}static \u0275fac=(()=>{let t;return function(i){return(t||(t=U(n)))(i||n)}})();static \u0275dir=v({type:n,selectors:[["","mat-dialog-title",""],["","matDialogTitle",""]],hostAttrs:[1,"mat-mdc-dialog-title","mdc-dialog__title"],hostVars:1,hostBindings:function(e,i){e&2&&te("id",i.id)},inputs:{id:"id"},exportAs:["matDialogTitle"],features:[P]})}return n})(),jd=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275dir=v({type:n,selectors:[["","mat-dialog-content",""],["mat-dialog-content"],["","matDialogContent",""]],hostAttrs:[1,"mat-mdc-dialog-content","mdc-dialog__content"],features:[Zt([Ge])]})}return n})(),Gd=(()=>{class n extends Ha{align;_onAdd(){this._dialogRef._containerInstance?._updateActionSectionCount?.(1)}_onRemove(){this._dialogRef._containerInstance?._updateActionSectionCount?.(-1)}static \u0275fac=(()=>{let t;return function(i){return(t||(t=U(n)))(i||n)}})();static \u0275dir=v({type:n,selectors:[["","mat-dialog-actions",""],["mat-dialog-actions"],["","matDialogActions",""]],hostAttrs:[1,"mat-mdc-dialog-actions","mdc-dialog__actions"],hostVars:6,hostBindings:function(e,i){e&2&&S("mat-mdc-dialog-actions-align-start",i.align==="start")("mat-mdc-dialog-actions-align-center",i.align==="center")("mat-mdc-dialog-actions-align-end",i.align==="end")},inputs:{align:"align"},features:[P]})}return n})();function Wa(n,r){let t=n.nativeElement.parentElement;for(;t&&!t.classList.contains("mat-mdc-dialog-container");)t=t.parentElement;return t?r.find(e=>e.id===t.id):null}var on=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275mod=R({type:n});static \u0275inj=E({providers:[Ce],imports:[Ba,qe,oe,xt]})}return n})();var $a="hra-consent-banner-panel",Mo="consentBannerDialogTitle",Qa={privacyPolicyUrl:"https://humanatlas.io/privacy-policy"},Ya=Ht(()=>Qa),Do=Ya[0],em=Ya[1],Xa=(()=>{class n{buttonClick=ee();ariaLabelledbyId=Mo;config=M(M({},Qa),Do());static \u0275fac=function(e){return new(e||n)};static \u0275cmp=p({type:n,selectors:[["hra-consent-banner"]],hostAttrs:["role","region","aria-labelledby","consentBannerDialogTitle"],outputs:{buttonClick:"buttonClick"},decls:23,vars:2,consts:[[1,"left"],[1,"spacer"],[1,"middle"],[1,"text-area"],[1,"text1"],[1,"text2"],[1,"hyperlink"],["hraHyperlink","",1,"privacy-policy-button",3,"hraLink"],[1,"right"],[1,"consent-buttons"],["mat-flat-button","","hraButtonSize","large","hraButtonVariant","primary",3,"click"],["mat-button","","hraButtonSize","large","hraButtonVariant","primary",1,"customize-button",3,"click"]],template:function(e,i){e&1&&(c(0,"div",0),u(1,"hra-brand-logo"),m(),u(2,"div",1),c(3,"div",2)(4,"div",3)(5,"span",4),x(6,"Manage your privacy preferences"),m(),c(7,"span",5),x(8,"Cookies and similar technologies are used to play videos and to improve this website."),m()(),c(9,"div",6)(10,"a",7),x(11," Privacy Policy "),c(12,"mat-icon"),x(13,"arrow_right_alt"),m()()()(),u(14,"div",1),c(15,"div",8)(16,"div",9)(17,"button",10),T("click",function(){return i.buttonClick.emit("allow-all")}),x(18," Allow all "),m(),c(19,"button",10),T("click",function(){return i.buttonClick.emit("allow-necessary")}),x(20," Allow necessary only "),m()(),c(21,"button",11),T("click",function(){return i.buttonClick.emit("customize")}),x(22," Customize "),m()()),e&2&&(h(5),g("id",i.ariaLabelledbyId),h(5),y("hraLink",i.config.privacyPolicyUrl))},dependencies:[dt,on,Yi,Ut,_e,Rt,$t,Xe,Ji,ta,Ke,Ne,ze],styles:["[_nghost-%COMP%]{display:flex;flex-direction:row;padding:1.5rem;width:100%;max-width:100%;box-sizing:border-box;background-color:var(--mat-sys-surface-variant);border-radius:var(--mat-sys-corner-large) var(--mat-sys-corner-large) 0 0}[_nghost-%COMP%]   hra-brand-logo[_ngcontent-%COMP%]{--hra-brand-logo-text-color: vars.$secondary}[_nghost-%COMP%]   .left[_ngcontent-%COMP%]{padding:0 1.5rem;flex-shrink:0}[_nghost-%COMP%]   .middle[_ngcontent-%COMP%]{padding:0 1.5rem}[_nghost-%COMP%]   .middle[_ngcontent-%COMP%]   .text-area[_ngcontent-%COMP%]{display:flex;flex-direction:column;row-gap:1rem;padding-bottom:1.5rem}[_nghost-%COMP%]   .middle[_ngcontent-%COMP%]   .text-area[_ngcontent-%COMP%]   .text1[_ngcontent-%COMP%]{font:var(--mat-sys-title-small);letter-spacing:var(--mat-sys-title-small-tracking)}[_nghost-%COMP%]   .middle[_ngcontent-%COMP%]   .text-area[_ngcontent-%COMP%]   .text2[_ngcontent-%COMP%]{font:var(--mat-sys-label-large);letter-spacing:var(--mat-sys-label-large-tracking)}[_nghost-%COMP%]   .middle[_ngcontent-%COMP%]   .hyperlink[_ngcontent-%COMP%]{padding:.25rem 0}[_nghost-%COMP%]   .middle[_ngcontent-%COMP%]   .hyperlink[_ngcontent-%COMP%]   .privacy-policy-button[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;width:fit-content;font:var(--mat-sys-label-large);letter-spacing:var(--mat-sys-label-large-tracking)}[_nghost-%COMP%]   .right[_ngcontent-%COMP%]{display:flex;flex-direction:column;justify-content:center;row-gap:.75rem;padding-left:1rem;padding-right:1.5rem;min-width:11.25rem;flex-shrink:0;align-self:flex-start}[_nghost-%COMP%]   .right[_ngcontent-%COMP%]   .consent-buttons[_ngcontent-%COMP%]{display:flex;flex-direction:column;row-gap:.75rem;width:100%}[_nghost-%COMP%]   .right[_ngcontent-%COMP%]   .consent-buttons[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{width:100%;white-space:nowrap}[_nghost-%COMP%]   .right[_ngcontent-%COMP%]   .customize-button[_ngcontent-%COMP%]{padding:.25rem 1rem;width:100%;white-space:nowrap}[_nghost-%COMP%]   .spacer[_ngcontent-%COMP%]{flex-grow:1}@media(max-width:639px){[_nghost-%COMP%]{flex-direction:column;row-gap:2rem;padding:1.5rem}[_nghost-%COMP%]   .middle[_ngcontent-%COMP%]   .text-area[_ngcontent-%COMP%]{padding-bottom:1rem;gap:1rem}[_nghost-%COMP%]   .middle[_ngcontent-%COMP%]   .hyperlink[_ngcontent-%COMP%]{padding:.25rem 0}[_nghost-%COMP%]   .middle[_ngcontent-%COMP%]   .hyperlink[_ngcontent-%COMP%]   .privacy-policy-button[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;font:var(--mat-sys-label-large);letter-spacing:var(--mat-sys-label-large-tracking)}[_nghost-%COMP%]   .right[_ngcontent-%COMP%]{min-width:auto;row-gap:.75rem;width:100%;align-items:stretch}[_nghost-%COMP%]   .right[_ngcontent-%COMP%]   .consent-buttons[_ngcontent-%COMP%]{width:100%}[_nghost-%COMP%]   .right[_ngcontent-%COMP%]   .consent-buttons[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{width:100%;white-space:nowrap}[_nghost-%COMP%]   .right[_ngcontent-%COMP%]   .customize-button[_ngcontent-%COMP%]{width:100%;white-space:nowrap}hra-brand-logo[_ngcontent-%COMP%]{--hra-brand-logo-text-color: vars.$secondary}.middle[_ngcontent-%COMP%]{min-width:11.25rem;max-width:44.75rem}.middle[_ngcontent-%COMP%]   .text1[_ngcontent-%COMP%]{font:var(--mat-sys-title-small);letter-spacing:var(--mat-sys-title-small-tracking)}.middle[_ngcontent-%COMP%]   .text2[_ngcontent-%COMP%]{font:var(--mat-sys-label-large);letter-spacing:var(--mat-sys-label-large-tracking)}}  .hra-consent-banner-panel{box-shadow:0 -1rem 2rem 2rem rgb(from var(--mat-sys-tertiary) r g b/24%);-webkit-backdrop-filter:blur(10rem);backdrop-filter:blur(10rem);animation:_ngcontent-%COMP%_slideUpFromBottom .6s cubic-bezier(.25,.8,.25,1);border-radius:var(--mat-sys-corner-large) var(--mat-sys-corner-large) 0 0}@keyframes _ngcontent-%COMP%_slideUpFromBottom{0%{transform:translateY(100%);opacity:0}to{transform:translateY(0);opacity:1}}"],changeDetection:0})}return n})();var Wn=["*"];function Oo(n,r){n&1&&$(0)}var Io=["tabListContainer"],Eo=["tabList"],Ao=["tabListInner"],Ro=["nextPaginator"],Lo=["previousPaginator"],Bo=["content"];function Fo(n,r){}var zo=["tabBodyWrapper"],No=["tabHeader"];function Vo(n,r){}function jo(n,r){if(n&1&&Tt(0,Vo,0,0,"ng-template",12),n&2){let t=O().$implicit;y("cdkPortalOutlet",t.templateLabel)}}function Go(n,r){if(n&1&&x(0),n&2){let t=O().$implicit;jt(t.textLabel)}}function Ho(n,r){if(n&1){let t=Ot();c(0,"div",7,2),T("click",function(){let i=et(t),a=i.$implicit,o=i.$index,l=O(),d=wt(1);return nt(l._handleClick(a,d,o))})("cdkFocusChange",function(i){let a=et(t).$index,o=O();return nt(o._tabFocusChanged(i,a))}),u(2,"span",8)(3,"div",9),c(4,"span",10)(5,"span",11),z(6,jo,1,1,null,12)(7,Go,1,1),m()()()}if(n&2){let t=r.$implicit,e=r.$index,i=wt(1),a=O();V(t.labelClass),S("mdc-tab--active",a.selectedIndex===e),y("id",a._getTabLabelId(t,e))("disabled",t.disabled)("fitInkBarToContent",a.fitInkBarToContent),g("tabIndex",a._getTabIndex(e))("aria-posinset",e+1)("aria-setsize",a._tabs.length)("aria-controls",a._getTabContentId(e))("aria-selected",a.selectedIndex===e)("aria-label",t.ariaLabel||null)("aria-labelledby",!t.ariaLabel&&t.ariaLabelledby?t.ariaLabelledby:null),h(3),y("matRippleTrigger",i)("matRippleDisabled",t.disabled||a.disableRipple),h(3),N(t.templateLabel?6:7)}}function Wo(n,r){n&1&&$(0)}function Uo(n,r){if(n&1){let t=Ot();c(0,"mat-tab-body",13),T("_onCentered",function(){et(t);let i=O();return nt(i._removeTabBodyWrapperHeight())})("_onCentering",function(i){et(t);let a=O();return nt(a._setTabBodyWrapperHeight(i))})("_beforeCentering",function(i){et(t);let a=O();return nt(a._bodyCentered(i))}),m()}if(n&2){let t=r.$implicit,e=r.$index,i=O();V(t.bodyClass),y("id",i._getTabContentId(e))("content",t.content)("position",t.position)("animationDuration",i.animationDuration)("preserveContent",i.preserveContent),g("tabindex",i.contentTabIndex!=null&&i.selectedIndex===e?i.contentTabIndex:null)("aria-labelledby",i._getTabLabelId(t,e))("aria-hidden",i.selectedIndex!==e)}}var qo=new w("MatTabContent"),$o=(()=>{class n{template=s(Vt);constructor(){}static \u0275fac=function(e){return new(e||n)};static \u0275dir=v({type:n,selectors:[["","matTabContent",""]],features:[F([{provide:qo,useExisting:n}])]})}return n})(),Qo=new w("MatTabLabel"),tr=new w("MAT_TAB"),Yo=(()=>{class n extends Ai{_closestTab=s(tr,{optional:!0});static \u0275fac=(()=>{let t;return function(i){return(t||(t=U(n)))(i||n)}})();static \u0275dir=v({type:n,selectors:[["","mat-tab-label",""],["","matTabLabel",""]],features:[F([{provide:Qo,useExisting:n}]),P]})}return n})(),er=new w("MAT_TAB_GROUP"),Un=(()=>{class n{_viewContainerRef=s(Te);_closestTabGroup=s(er,{optional:!0});disabled=!1;get templateLabel(){return this._templateLabel}set templateLabel(t){this._setTemplateLabelInput(t)}_templateLabel;_explicitContent=void 0;_implicitContent;textLabel="";ariaLabel;ariaLabelledby;labelClass;bodyClass;id=null;_contentPortal=null;get content(){return this._contentPortal}_stateChanges=new j;position=null;origin=null;isActive=!1;constructor(){s(je).load(Qe)}ngOnChanges(t){(t.hasOwnProperty("textLabel")||t.hasOwnProperty("disabled"))&&this._stateChanges.next()}ngOnDestroy(){this._stateChanges.complete()}ngOnInit(){this._contentPortal=new He(this._explicitContent||this._implicitContent,this._viewContainerRef)}_setTemplateLabelInput(t){t&&t._closestTab===this&&(this._templateLabel=t)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=p({type:n,selectors:[["mat-tab"]],contentQueries:function(e,i,a){if(e&1&&Ie(a,Yo,5)(a,$o,7,Vt),e&2){let o;L(o=B())&&(i.templateLabel=o.first),L(o=B())&&(i._explicitContent=o.first)}},viewQuery:function(e,i){if(e&1&&ft(Vt,7),e&2){let a;L(a=B())&&(i._implicitContent=a.first)}},hostAttrs:["hidden",""],hostVars:1,hostBindings:function(e,i){e&2&&g("id",null)},inputs:{disabled:[2,"disabled","disabled",C],textLabel:[0,"label","textLabel"],ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],labelClass:"labelClass",bodyClass:"bodyClass",id:"id"},exportAs:["matTab"],features:[F([{provide:tr,useExisting:n}]),X],ngContentSelectors:Wn,decls:1,vars:0,template:function(e,i){e&1&&(q(),mi(0,Oo,1,0,"ng-template"))},encapsulation:2})}return n})(),Vn="mdc-tab-indicator--active",Za="mdc-tab-indicator--no-transition",jn=class{_items;_currentItem;constructor(r){this._items=r}hide(){this._items.forEach(r=>r.deactivateInkBar()),this._currentItem=void 0}alignToElement(r){let t=this._items.find(i=>i.elementRef.nativeElement===r),e=this._currentItem;if(t!==e&&(e?.deactivateInkBar(),t)){let i=e?.elementRef.nativeElement.getBoundingClientRect?.();t.activateInkBar(i),this._currentItem=t}}},Xo=(()=>{class n{_elementRef=s(D);_inkBarElement=null;_inkBarContentElement=null;_fitToContent=!1;get fitInkBarToContent(){return this._fitToContent}set fitInkBarToContent(t){this._fitToContent!==t&&(this._fitToContent=t,this._inkBarElement&&this._appendInkBarElement())}activateInkBar(t){let e=this._elementRef.nativeElement;if(!t||!e.getBoundingClientRect||!this._inkBarContentElement){e.classList.add(Vn);return}let i=e.getBoundingClientRect(),a=t.width/i.width,o=t.left-i.left;e.classList.add(Za),this._inkBarContentElement.style.setProperty("transform",`translateX(${o}px) scaleX(${a})`),e.getBoundingClientRect(),e.classList.remove(Za),e.classList.add(Vn),this._inkBarContentElement.style.setProperty("transform","")}deactivateInkBar(){this._elementRef.nativeElement.classList.remove(Vn)}ngOnInit(){this._createInkBarElement()}ngOnDestroy(){this._inkBarElement?.remove(),this._inkBarElement=this._inkBarContentElement=null}_createInkBarElement(){let t=this._elementRef.nativeElement.ownerDocument||document,e=this._inkBarElement=t.createElement("span"),i=this._inkBarContentElement=t.createElement("span");e.className="mdc-tab-indicator",i.className="mdc-tab-indicator__content mdc-tab-indicator__content--underline",e.appendChild(this._inkBarContentElement),this._appendInkBarElement()}_appendInkBarElement(){this._inkBarElement;let t=this._fitToContent?this._elementRef.nativeElement.querySelector(".mdc-tab__content"):this._elementRef.nativeElement;t.appendChild(this._inkBarElement)}static \u0275fac=function(e){return new(e||n)};static \u0275dir=v({type:n,inputs:{fitInkBarToContent:[2,"fitInkBarToContent","fitInkBarToContent",C]}})}return n})();var nr=(()=>{class n extends Xo{elementRef=s(D);disabled=!1;focus(){this.elementRef.nativeElement.focus()}getOffsetLeft(){return this.elementRef.nativeElement.offsetLeft}getOffsetWidth(){return this.elementRef.nativeElement.offsetWidth}static \u0275fac=(()=>{let t;return function(i){return(t||(t=U(n)))(i||n)}})();static \u0275dir=v({type:n,selectors:[["","matTabLabelWrapper",""]],hostVars:3,hostBindings:function(e,i){e&2&&(g("aria-disabled",!!i.disabled),S("mat-mdc-tab-disabled",i.disabled))},inputs:{disabled:[2,"disabled","disabled",C]},features:[P]})}return n})(),Ka={passive:!0},Zo=650,Ko=100,Jo=(()=>{class n{_elementRef=s(D);_changeDetectorRef=s(ct);_viewportRuler=s(Ii);_dir=s(kt,{optional:!0});_ngZone=s(Pt);_platform=s(Et);_sharedResizeObserver=s(Ze);_injector=s(G);_renderer=s(it);_animationsDisabled=vt();_eventCleanups;_scrollDistance=0;_selectedIndexChanged=!1;_destroyed=new j;_showPaginationControls=!1;_disableScrollAfter=!0;_disableScrollBefore=!0;_tabLabelCount;_scrollDistanceChanged=!1;_keyManager;_currentTextContent;_stopScrolling=new j;disablePagination=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(t){let e=isNaN(t)?0:t;this._selectedIndex!=e&&(this._selectedIndexChanged=!0,this._selectedIndex=e,this._keyManager&&this._keyManager.updateActiveItem(e))}_selectedIndex=0;selectFocusedIndex=new k;indexFocused=new k;constructor(){this._eventCleanups=this._ngZone.runOutsideAngular(()=>[this._renderer.listen(this._elementRef.nativeElement,"mouseleave",()=>this._stopInterval())])}ngAfterViewInit(){this._eventCleanups.push(this._renderer.listen(this._previousPaginator.nativeElement,"touchstart",()=>this._handlePaginatorPress("before"),Ka),this._renderer.listen(this._nextPaginator.nativeElement,"touchstart",()=>this._handlePaginatorPress("after"),Ka))}ngAfterContentInit(){let t=this._dir?this._dir.change:Bt("ltr"),e=this._sharedResizeObserver.observe(this._elementRef.nativeElement).pipe(ni(32),tt(this._destroyed)),i=this._viewportRuler.change(150).pipe(tt(this._destroyed)),a=()=>{this.updatePagination(),this._alignInkBarToSelectedTab()};this._keyManager=new Ui(this._items).withHorizontalOrientation(this._getLayoutDirection()).withHomeAndEnd().withWrap().skipPredicate(()=>!1),this._keyManager.updateActiveItem(Math.max(this._selectedIndex,0)),st(a,{injector:this._injector}),Ct(t,i,e,this._items.changes,this._itemsResized()).pipe(tt(this._destroyed)).subscribe(()=>{this._ngZone.run(()=>{Promise.resolve().then(()=>{this._scrollDistance=Math.max(0,Math.min(this._getMaxScrollDistance(),this._scrollDistance)),a()})}),this._keyManager?.withHorizontalOrientation(this._getLayoutDirection())}),this._keyManager.change.subscribe(o=>{this.indexFocused.emit(o),this._setTabFocus(o)})}_itemsResized(){return typeof ResizeObserver!="function"?Zn:this._items.changes.pipe(rt(this._items),J(t=>new Yn(e=>this._ngZone.runOutsideAngular(()=>{let i=new ResizeObserver(a=>e.next(a));return t.forEach(a=>i.observe(a.elementRef.nativeElement)),()=>{i.disconnect()}}))),oi(1),bt(t=>t.some(e=>e.contentRect.width>0&&e.contentRect.height>0)))}ngAfterContentChecked(){this._tabLabelCount!=this._items.length&&(this.updatePagination(),this._tabLabelCount=this._items.length,this._changeDetectorRef.markForCheck()),this._selectedIndexChanged&&(this._scrollToLabel(this._selectedIndex),this._checkScrollingControls(),this._alignInkBarToSelectedTab(),this._selectedIndexChanged=!1,this._changeDetectorRef.markForCheck()),this._scrollDistanceChanged&&(this._updateTabScrollPosition(),this._scrollDistanceChanged=!1,this._changeDetectorRef.markForCheck())}ngOnDestroy(){this._eventCleanups.forEach(t=>t()),this._keyManager?.destroy(),this._destroyed.next(),this._destroyed.complete(),this._stopScrolling.complete()}_handleKeydown(t){if(!Wt(t))switch(t.keyCode){case 13:case 32:if(this.focusIndex!==this.selectedIndex){let e=this._items.get(this.focusIndex);e&&!e.disabled&&(this.selectFocusedIndex.emit(this.focusIndex),this._itemSelected(t))}break;default:this._keyManager?.onKeydown(t)}}_onContentChanges(){let t=this._elementRef.nativeElement.textContent;t!==this._currentTextContent&&(this._currentTextContent=t||"",this._ngZone.run(()=>{this.updatePagination(),this._alignInkBarToSelectedTab(),this._changeDetectorRef.markForCheck()}))}updatePagination(){this._checkPaginationEnabled(),this._checkScrollingControls(),this._updateTabScrollPosition()}get focusIndex(){return this._keyManager?this._keyManager.activeItemIndex:0}set focusIndex(t){!this._isValidIndex(t)||this.focusIndex===t||!this._keyManager||this._keyManager.setActiveItem(t)}_isValidIndex(t){return this._items?!!this._items.toArray()[t]:!0}_setTabFocus(t){if(this._showPaginationControls&&this._scrollToLabel(t),this._items&&this._items.length){this._items.toArray()[t].focus();let e=this._tabListContainer.nativeElement;this._getLayoutDirection()=="ltr"?e.scrollLeft=0:e.scrollLeft=e.scrollWidth-e.offsetWidth}}_getLayoutDirection(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}_updateTabScrollPosition(){if(this.disablePagination)return;let t=this.scrollDistance,e=this._getLayoutDirection()==="ltr"?-t:t;this._tabList.nativeElement.style.transform=`translateX(${Math.round(e)}px)`,(this._platform.TRIDENT||this._platform.EDGE)&&(this._tabListContainer.nativeElement.scrollLeft=0)}get scrollDistance(){return this._scrollDistance}set scrollDistance(t){this._scrollTo(t)}_scrollHeader(t){let e=this._tabListContainer.nativeElement.offsetWidth,i=(t=="before"?-1:1)*e/3;return this._scrollTo(this._scrollDistance+i)}_handlePaginatorClick(t){this._stopInterval(),this._scrollHeader(t)}_scrollToLabel(t){if(this.disablePagination)return;let e=this._items?this._items.toArray()[t]:null;if(!e)return;let i=this._tabListContainer.nativeElement.offsetWidth,{offsetLeft:a,offsetWidth:o}=e.elementRef.nativeElement,l,d;this._getLayoutDirection()=="ltr"?(l=a,d=l+o):(d=this._tabListInner.nativeElement.offsetWidth-a,l=d-o);let b=this.scrollDistance,f=this.scrollDistance+i;l<b?this.scrollDistance-=b-l:d>f&&(this.scrollDistance+=Math.min(d-f,l-b))}_checkPaginationEnabled(){if(this.disablePagination)this._showPaginationControls=!1;else{let t=this._tabListInner.nativeElement.scrollWidth,e=this._elementRef.nativeElement.offsetWidth,i=t-e>=5;i||(this.scrollDistance=0),i!==this._showPaginationControls&&(this._showPaginationControls=i,this._changeDetectorRef.markForCheck())}}_checkScrollingControls(){this.disablePagination?this._disableScrollAfter=this._disableScrollBefore=!0:(this._disableScrollBefore=this.scrollDistance==0,this._disableScrollAfter=this.scrollDistance==this._getMaxScrollDistance(),this._changeDetectorRef.markForCheck())}_getMaxScrollDistance(){let t=this._tabListInner.nativeElement.scrollWidth,e=this._tabListContainer.nativeElement.offsetWidth;return t-e||0}_alignInkBarToSelectedTab(){let t=this._items&&this._items.length?this._items.toArray()[this.selectedIndex]:null,e=t?t.elementRef.nativeElement:null;e?this._inkBar.alignToElement(e):this._inkBar.hide()}_stopInterval(){this._stopScrolling.next()}_handlePaginatorPress(t,e){e&&e.button!=null&&e.button!==0||(this._stopInterval(),ti(Zo,Ko).pipe(tt(Ct(this._stopScrolling,this._destroyed))).subscribe(()=>{let{maxScrollDistance:i,distance:a}=this._scrollHeader(t);(a===0||a>=i)&&this._stopInterval()}))}_scrollTo(t){if(this.disablePagination)return{maxScrollDistance:0,distance:0};let e=this._getMaxScrollDistance();return this._scrollDistance=Math.max(0,Math.min(e,t)),this._scrollDistanceChanged=!0,this._checkScrollingControls(),{maxScrollDistance:e,distance:this._scrollDistance}}static \u0275fac=function(e){return new(e||n)};static \u0275dir=v({type:n,inputs:{disablePagination:[2,"disablePagination","disablePagination",C],selectedIndex:[2,"selectedIndex","selectedIndex",Z]},outputs:{selectFocusedIndex:"selectFocusedIndex",indexFocused:"indexFocused"}})}return n})(),ts=(()=>{class n extends Jo{_items;_tabListContainer;_tabList;_tabListInner;_nextPaginator;_previousPaginator;_inkBar;ariaLabel;ariaLabelledby;disableRipple=!1;ngAfterContentInit(){this._inkBar=new jn(this._items),super.ngAfterContentInit()}_itemSelected(t){t.preventDefault()}static \u0275fac=(()=>{let t;return function(i){return(t||(t=U(n)))(i||n)}})();static \u0275cmp=p({type:n,selectors:[["mat-tab-header"]],contentQueries:function(e,i,a){if(e&1&&Ie(a,nr,4),e&2){let o;L(o=B())&&(i._items=o)}},viewQuery:function(e,i){if(e&1&&ft(Io,7)(Eo,7)(Ao,7)(Ro,5)(Lo,5),e&2){let a;L(a=B())&&(i._tabListContainer=a.first),L(a=B())&&(i._tabList=a.first),L(a=B())&&(i._tabListInner=a.first),L(a=B())&&(i._nextPaginator=a.first),L(a=B())&&(i._previousPaginator=a.first)}},hostAttrs:[1,"mat-mdc-tab-header"],hostVars:4,hostBindings:function(e,i){e&2&&S("mat-mdc-tab-header-pagination-controls-enabled",i._showPaginationControls)("mat-mdc-tab-header-rtl",i._getLayoutDirection()=="rtl")},inputs:{ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],disableRipple:[2,"disableRipple","disableRipple",C]},features:[P],ngContentSelectors:Wn,decls:13,vars:10,consts:[["previousPaginator",""],["tabListContainer",""],["tabList",""],["tabListInner",""],["nextPaginator",""],["mat-ripple","",1,"mat-mdc-tab-header-pagination","mat-mdc-tab-header-pagination-before",3,"click","mousedown","touchend","matRippleDisabled"],[1,"mat-mdc-tab-header-pagination-chevron"],[1,"mat-mdc-tab-label-container",3,"keydown"],["role","tablist",1,"mat-mdc-tab-list",3,"cdkObserveContent"],[1,"mat-mdc-tab-labels"],["mat-ripple","",1,"mat-mdc-tab-header-pagination","mat-mdc-tab-header-pagination-after",3,"mousedown","click","touchend","matRippleDisabled"]],template:function(e,i){e&1&&(q(),c(0,"div",5,0),T("click",function(){return i._handlePaginatorClick("before")})("mousedown",function(o){return i._handlePaginatorPress("before",o)})("touchend",function(){return i._stopInterval()}),u(2,"div",6),m(),c(3,"div",7,1),T("keydown",function(o){return i._handleKeydown(o)}),c(5,"div",8,2),T("cdkObserveContent",function(){return i._onContentChanges()}),c(7,"div",9,3),$(9),m()()(),c(10,"div",10,4),T("mousedown",function(o){return i._handlePaginatorPress("after",o)})("click",function(){return i._handlePaginatorClick("after")})("touchend",function(){return i._stopInterval()}),u(12,"div",6),m()),e&2&&(S("mat-mdc-tab-header-pagination-disabled",i._disableScrollBefore),y("matRippleDisabled",i._disableScrollBefore||i.disableRipple),h(3),S("_mat-animation-noopable",i._animationsDisabled),h(2),g("aria-label",i.ariaLabel||null)("aria-labelledby",i.ariaLabelledby||null),h(5),S("mat-mdc-tab-header-pagination-disabled",i._disableScrollAfter),y("matRippleDisabled",i._disableScrollAfter||i.disableRipple))},dependencies:[le,ji],styles:[`.mat-mdc-tab-header {
  display: flex;
  overflow: hidden;
  position: relative;
  flex-shrink: 0;
}

.mdc-tab-indicator .mdc-tab-indicator__content {
  transition-duration: var(--mat-tab-animation-duration, 250ms);
}

.mat-mdc-tab-header-pagination {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: none;
  justify-content: center;
  align-items: center;
  min-width: 32px;
  cursor: pointer;
  z-index: 2;
  -webkit-tap-highlight-color: transparent;
  touch-action: none;
  box-sizing: content-box;
  outline: 0;
}
.mat-mdc-tab-header-pagination::-moz-focus-inner {
  border: 0;
}
.mat-mdc-tab-header-pagination .mat-ripple-element {
  opacity: 0.12;
  background-color: var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab-header-pagination-controls-enabled .mat-mdc-tab-header-pagination {
  display: flex;
}

.mat-mdc-tab-header-pagination-before,
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after {
  padding-left: 4px;
}
.mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {
  transform: rotate(-135deg);
}

.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before,
.mat-mdc-tab-header-pagination-after {
  padding-right: 4px;
}
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {
  transform: rotate(45deg);
}

.mat-mdc-tab-header-pagination-chevron {
  border-style: solid;
  border-width: 2px 2px 0 0;
  height: 8px;
  width: 8px;
  border-color: var(--mat-tab-pagination-icon-color, var(--mat-sys-on-surface));
}

.mat-mdc-tab-header-pagination-disabled {
  box-shadow: none;
  cursor: default;
  pointer-events: none;
}
.mat-mdc-tab-header-pagination-disabled .mat-mdc-tab-header-pagination-chevron {
  opacity: 0.4;
}

.mat-mdc-tab-list {
  flex-grow: 1;
  position: relative;
  transition: transform 500ms cubic-bezier(0.35, 0, 0.25, 1);
}
._mat-animation-noopable .mat-mdc-tab-list {
  transition: none;
}

.mat-mdc-tab-label-container {
  display: flex;
  flex-grow: 1;
  overflow: hidden;
  z-index: 1;
  border-bottom-style: solid;
  border-bottom-width: var(--mat-tab-divider-height, 1px);
  border-bottom-color: var(--mat-tab-divider-color, var(--mat-sys-surface-variant));
}
.mat-mdc-tab-group-inverted-header .mat-mdc-tab-label-container {
  border-bottom: none;
  border-top-style: solid;
  border-top-width: var(--mat-tab-divider-height, 1px);
  border-top-color: var(--mat-tab-divider-color, var(--mat-sys-surface-variant));
}

.mat-mdc-tab-labels {
  display: flex;
  flex: 1 0 auto;
}
[mat-align-tabs=center] > .mat-mdc-tab-header .mat-mdc-tab-labels {
  justify-content: center;
}
[mat-align-tabs=end] > .mat-mdc-tab-header .mat-mdc-tab-labels {
  justify-content: flex-end;
}
.cdk-drop-list .mat-mdc-tab-labels, .mat-mdc-tab-labels.cdk-drop-list {
  min-height: var(--mat-tab-container-height, 48px);
}

.mat-mdc-tab::before {
  margin: 5px;
}
@media (forced-colors: active) {
  .mat-mdc-tab[aria-disabled=true] {
    color: GrayText;
  }
}
`],encapsulation:2})}return n})(),es=new w("MAT_TABS_CONFIG"),Ja=(()=>{class n extends St{_host=s(Gn);_ngZone=s(Pt);_centeringSub=ht.EMPTY;_leavingSub=ht.EMPTY;constructor(){super()}ngOnInit(){super.ngOnInit(),this._centeringSub=this._host._beforeCentering.pipe(rt(this._host._isCenterPosition())).subscribe(t=>{this._host._content&&t&&!this.hasAttached()&&this._ngZone.run(()=>{Promise.resolve().then(),this.attach(this._host._content)})}),this._leavingSub=this._host._afterLeavingCenter.subscribe(()=>{this._host.preserveContent||this._ngZone.run(()=>this.detach())})}ngOnDestroy(){super.ngOnDestroy(),this._centeringSub.unsubscribe(),this._leavingSub.unsubscribe()}static \u0275fac=function(e){return new(e||n)};static \u0275dir=v({type:n,selectors:[["","matTabBodyHost",""]],features:[P]})}return n})(),Gn=(()=>{class n{_elementRef=s(D);_dir=s(kt,{optional:!0});_ngZone=s(Pt);_injector=s(G);_renderer=s(it);_diAnimationsDisabled=vt();_eventCleanups;_initialized=!1;_fallbackTimer;_positionIndex;_dirChangeSubscription=ht.EMPTY;_position;_previousPosition;_onCentering=new k;_beforeCentering=new k;_afterLeavingCenter=new k;_onCentered=new k(!0);_portalHost;_contentElement;_content;animationDuration="500ms";preserveContent=!1;set position(t){this._positionIndex=t,this._computePositionAnimationState()}constructor(){if(this._dir){let t=s(ct);this._dirChangeSubscription=this._dir.change.subscribe(e=>{this._computePositionAnimationState(e),t.markForCheck()})}}ngOnInit(){this._bindTransitionEvents(),this._position==="center"&&(this._setActiveClass(!0),st(()=>this._onCentering.emit(this._elementRef.nativeElement.clientHeight),{injector:this._injector})),this._initialized=!0}ngOnDestroy(){clearTimeout(this._fallbackTimer),this._eventCleanups?.forEach(t=>t()),this._dirChangeSubscription.unsubscribe()}_bindTransitionEvents(){this._ngZone.runOutsideAngular(()=>{let t=this._elementRef.nativeElement,e=i=>{i.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.remove("mat-tab-body-animating"),i.type==="transitionend"&&this._transitionDone())};this._eventCleanups=[this._renderer.listen(t,"transitionstart",i=>{i.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.add("mat-tab-body-animating"),this._transitionStarted())}),this._renderer.listen(t,"transitionend",e),this._renderer.listen(t,"transitioncancel",e)]})}_transitionStarted(){clearTimeout(this._fallbackTimer);let t=this._position==="center";this._beforeCentering.emit(t),t&&this._onCentering.emit(this._elementRef.nativeElement.clientHeight)}_transitionDone(){this._position==="center"?this._onCentered.emit():this._previousPosition==="center"&&this._afterLeavingCenter.emit()}_setActiveClass(t){this._elementRef.nativeElement.classList.toggle("mat-mdc-tab-body-active",t)}_getLayoutDirection(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}_isCenterPosition(){return this._positionIndex===0}_computePositionAnimationState(t=this._getLayoutDirection()){this._previousPosition=this._position,this._positionIndex<0?this._position=t=="ltr"?"left":"right":this._positionIndex>0?this._position=t=="ltr"?"right":"left":this._position="center",this._animationsDisabled()?this._simulateTransitionEvents():this._initialized&&(this._position==="center"||this._previousPosition==="center")&&(clearTimeout(this._fallbackTimer),this._fallbackTimer=this._ngZone.runOutsideAngular(()=>setTimeout(()=>this._simulateTransitionEvents(),100)))}_simulateTransitionEvents(){this._transitionStarted(),st(()=>this._transitionDone(),{injector:this._injector})}_animationsDisabled(){return this._diAnimationsDisabled||this.animationDuration==="0ms"||this.animationDuration==="0s"}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=p({type:n,selectors:[["mat-tab-body"]],viewQuery:function(e,i){if(e&1&&ft(Ja,5)(Bo,5),e&2){let a;L(a=B())&&(i._portalHost=a.first),L(a=B())&&(i._contentElement=a.first)}},hostAttrs:[1,"mat-mdc-tab-body"],hostVars:1,hostBindings:function(e,i){e&2&&g("inert",i._position==="center"?null:"")},inputs:{_content:[0,"content","_content"],animationDuration:"animationDuration",preserveContent:"preserveContent",position:"position"},outputs:{_onCentering:"_onCentering",_beforeCentering:"_beforeCentering",_onCentered:"_onCentered"},decls:3,vars:6,consts:[["content",""],["cdkScrollable","",1,"mat-mdc-tab-body-content"],["matTabBodyHost",""]],template:function(e,i){e&1&&(c(0,"div",1,0),Tt(2,Fo,0,0,"ng-template",2),m()),e&2&&S("mat-tab-body-content-left",i._position==="left")("mat-tab-body-content-right",i._position==="right")("mat-tab-body-content-can-animate",i._position==="center"||i._previousPosition==="center")},dependencies:[Ja,Ge],styles:[`.mat-mdc-tab-body {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  overflow: hidden;
  outline: 0;
  flex-basis: 100%;
}
.mat-mdc-tab-body.mat-mdc-tab-body-active {
  position: relative;
  overflow-x: hidden;
  overflow-y: auto;
  z-index: 1;
  flex-grow: 1;
}
.mat-mdc-tab-group.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body.mat-mdc-tab-body-active {
  overflow-y: hidden;
}

.mat-mdc-tab-body-content {
  height: 100%;
  overflow: auto;
  transform: none;
  visibility: hidden;
}
.mat-tab-body-animating > .mat-mdc-tab-body-content, .mat-mdc-tab-body-active > .mat-mdc-tab-body-content {
  visibility: visible;
}
.mat-tab-body-animating > .mat-mdc-tab-body-content {
  min-height: 1px;
}
.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body-content {
  overflow: hidden;
}

.mat-tab-body-content-can-animate {
  transition: transform var(--mat-tab-animation-duration) 1ms cubic-bezier(0.35, 0, 0.25, 1);
}
.mat-mdc-tab-body-wrapper._mat-animation-noopable .mat-tab-body-content-can-animate {
  transition: none;
}

.mat-tab-body-content-left {
  transform: translate3d(-100%, 0, 0);
}

.mat-tab-body-content-right {
  transform: translate3d(100%, 0, 0);
}
`],encapsulation:2})}return n})(),ir=(()=>{class n{_elementRef=s(D);_changeDetectorRef=s(ct);_ngZone=s(Pt);_tabsSubscription=ht.EMPTY;_tabLabelSubscription=ht.EMPTY;_tabBodySubscription=ht.EMPTY;_diAnimationsDisabled=vt();_allTabs;_tabBodies;_tabBodyWrapper;_tabHeader;_tabs=new ci;_indexToSelect=0;_lastFocusedTabIndex=null;_tabBodyWrapperHeight=0;color;get fitInkBarToContent(){return this._fitInkBarToContent}set fitInkBarToContent(t){this._fitInkBarToContent=t,this._changeDetectorRef.markForCheck()}_fitInkBarToContent=!1;stretchTabs=!0;alignTabs=null;dynamicHeight=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(t){this._indexToSelect=isNaN(t)?null:t}_selectedIndex=null;headerPosition="above";get animationDuration(){return this._animationDuration}set animationDuration(t){let e=t+"";this._animationDuration=/^\d+$/.test(e)?t+"ms":e}_animationDuration;get contentTabIndex(){return this._contentTabIndex}set contentTabIndex(t){this._contentTabIndex=isNaN(t)?null:t}_contentTabIndex=null;disablePagination=!1;disableRipple=!1;preserveContent=!1;get backgroundColor(){return this._backgroundColor}set backgroundColor(t){let e=this._elementRef.nativeElement.classList;e.remove("mat-tabs-with-background",`mat-background-${this.backgroundColor}`),t&&e.add("mat-tabs-with-background",`mat-background-${t}`),this._backgroundColor=t}_backgroundColor;ariaLabel;ariaLabelledby;selectedIndexChange=new k;focusChange=new k;animationDone=new k;selectedTabChange=new k(!0);_groupId;_isServer=!s(Et).isBrowser;constructor(){let t=s(es,{optional:!0});this._groupId=s(K).getId("mat-tab-group-"),this.animationDuration=t&&t.animationDuration?t.animationDuration:"500ms",this.disablePagination=t&&t.disablePagination!=null?t.disablePagination:!1,this.dynamicHeight=t&&t.dynamicHeight!=null?t.dynamicHeight:!1,t?.contentTabIndex!=null&&(this.contentTabIndex=t.contentTabIndex),this.preserveContent=!!t?.preserveContent,this.fitInkBarToContent=t&&t.fitInkBarToContent!=null?t.fitInkBarToContent:!1,this.stretchTabs=t&&t.stretchTabs!=null?t.stretchTabs:!0,this.alignTabs=t&&t.alignTabs!=null?t.alignTabs:null}ngAfterContentChecked(){let t=this._indexToSelect=this._clampTabIndex(this._indexToSelect);if(this._selectedIndex!=t){let e=this._selectedIndex==null;if(!e){this.selectedTabChange.emit(this._createChangeEvent(t));let i=this._tabBodyWrapper.nativeElement;i.style.minHeight=i.clientHeight+"px"}Promise.resolve().then(()=>{this._tabs.forEach((i,a)=>i.isActive=a===t),e||(this.selectedIndexChange.emit(t),this._tabBodyWrapper.nativeElement.style.minHeight="")})}this._tabs.forEach((e,i)=>{e.position=i-t,this._selectedIndex!=null&&e.position==0&&!e.origin&&(e.origin=t-this._selectedIndex)}),this._selectedIndex!==t&&(this._selectedIndex=t,this._lastFocusedTabIndex=null,this._changeDetectorRef.markForCheck())}ngAfterContentInit(){this._subscribeToAllTabChanges(),this._subscribeToTabLabels(),this._tabsSubscription=this._tabs.changes.subscribe(()=>{let t=this._clampTabIndex(this._indexToSelect);if(t===this._selectedIndex){let e=this._tabs.toArray(),i;for(let a=0;a<e.length;a++)if(e[a].isActive){this._indexToSelect=this._selectedIndex=a,this._lastFocusedTabIndex=null,i=e[a];break}!i&&e[t]&&Promise.resolve().then(()=>{e[t].isActive=!0,this.selectedTabChange.emit(this._createChangeEvent(t))})}this._changeDetectorRef.markForCheck()})}ngAfterViewInit(){this._tabBodySubscription=this._tabBodies.changes.subscribe(()=>this._bodyCentered(!0))}_subscribeToAllTabChanges(){this._allTabs.changes.pipe(rt(this._allTabs)).subscribe(t=>{this._tabs.reset(t.filter(e=>e._closestTabGroup===this||!e._closestTabGroup)),this._tabs.notifyOnChanges()})}ngOnDestroy(){this._tabs.destroy(),this._tabsSubscription.unsubscribe(),this._tabLabelSubscription.unsubscribe(),this._tabBodySubscription.unsubscribe()}realignInkBar(){this._tabHeader&&this._tabHeader._alignInkBarToSelectedTab()}updatePagination(){this._tabHeader&&this._tabHeader.updatePagination()}focusTab(t){let e=this._tabHeader;e&&(e.focusIndex=t)}_focusChanged(t){this._lastFocusedTabIndex=t,this.focusChange.emit(this._createChangeEvent(t))}_createChangeEvent(t){let e=new Hn;return e.index=t,this._tabs&&this._tabs.length&&(e.tab=this._tabs.toArray()[t]),e}_subscribeToTabLabels(){this._tabLabelSubscription&&this._tabLabelSubscription.unsubscribe(),this._tabLabelSubscription=Ct(...this._tabs.map(t=>t._stateChanges)).subscribe(()=>this._changeDetectorRef.markForCheck())}_clampTabIndex(t){return Math.min(this._tabs.length-1,Math.max(t||0,0))}_getTabLabelId(t,e){return t.id||`${this._groupId}-label-${e}`}_getTabContentId(t){return`${this._groupId}-content-${t}`}_setTabBodyWrapperHeight(t){if(!this.dynamicHeight||!this._tabBodyWrapperHeight){this._tabBodyWrapperHeight=t;return}let e=this._tabBodyWrapper.nativeElement;e.style.height=this._tabBodyWrapperHeight+"px",this._tabBodyWrapper.nativeElement.offsetHeight&&(e.style.height=t+"px")}_removeTabBodyWrapperHeight(){let t=this._tabBodyWrapper.nativeElement;this._tabBodyWrapperHeight=t.clientHeight,t.style.height="",this._ngZone.run(()=>this.animationDone.emit())}_handleClick(t,e,i){e.focusIndex=i,t.disabled||(this.selectedIndex=i)}_getTabIndex(t){let e=this._lastFocusedTabIndex??this.selectedIndex;return t===e?0:-1}_tabFocusChanged(t,e){t&&t!=="mouse"&&t!=="touch"&&(this._tabHeader.focusIndex=e)}_bodyCentered(t){t&&this._tabBodies?.forEach((e,i)=>e._setActiveClass(i===this._selectedIndex))}_animationsDisabled(){return this._diAnimationsDisabled||this.animationDuration==="0"||this.animationDuration==="0ms"}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=p({type:n,selectors:[["mat-tab-group"]],contentQueries:function(e,i,a){if(e&1&&Ie(a,Un,5),e&2){let o;L(o=B())&&(i._allTabs=o)}},viewQuery:function(e,i){if(e&1&&ft(zo,5)(No,5)(Gn,5),e&2){let a;L(a=B())&&(i._tabBodyWrapper=a.first),L(a=B())&&(i._tabHeader=a.first),L(a=B())&&(i._tabBodies=a)}},hostAttrs:[1,"mat-mdc-tab-group"],hostVars:11,hostBindings:function(e,i){e&2&&(g("mat-align-tabs",i.alignTabs),V("mat-"+(i.color||"primary")),lt("--mat-tab-animation-duration",i.animationDuration),S("mat-mdc-tab-group-dynamic-height",i.dynamicHeight)("mat-mdc-tab-group-inverted-header",i.headerPosition==="below")("mat-mdc-tab-group-stretch-tabs",i.stretchTabs))},inputs:{color:"color",fitInkBarToContent:[2,"fitInkBarToContent","fitInkBarToContent",C],stretchTabs:[2,"mat-stretch-tabs","stretchTabs",C],alignTabs:[0,"mat-align-tabs","alignTabs"],dynamicHeight:[2,"dynamicHeight","dynamicHeight",C],selectedIndex:[2,"selectedIndex","selectedIndex",Z],headerPosition:"headerPosition",animationDuration:"animationDuration",contentTabIndex:[2,"contentTabIndex","contentTabIndex",Z],disablePagination:[2,"disablePagination","disablePagination",C],disableRipple:[2,"disableRipple","disableRipple",C],preserveContent:[2,"preserveContent","preserveContent",C],backgroundColor:"backgroundColor",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"]},outputs:{selectedIndexChange:"selectedIndexChange",focusChange:"focusChange",animationDone:"animationDone",selectedTabChange:"selectedTabChange"},exportAs:["matTabGroup"],features:[F([{provide:er,useExisting:n}])],ngContentSelectors:Wn,decls:9,vars:8,consts:[["tabHeader",""],["tabBodyWrapper",""],["tabNode",""],[3,"indexFocused","selectFocusedIndex","selectedIndex","disableRipple","disablePagination","aria-label","aria-labelledby"],["role","tab","matTabLabelWrapper","","cdkMonitorElementFocus","",1,"mdc-tab","mat-mdc-tab","mat-focus-indicator",3,"id","mdc-tab--active","class","disabled","fitInkBarToContent"],[1,"mat-mdc-tab-body-wrapper"],["role","tabpanel",3,"id","class","content","position","animationDuration","preserveContent"],["role","tab","matTabLabelWrapper","","cdkMonitorElementFocus","",1,"mdc-tab","mat-mdc-tab","mat-focus-indicator",3,"click","cdkFocusChange","id","disabled","fitInkBarToContent"],[1,"mdc-tab__ripple"],["mat-ripple","",1,"mat-mdc-tab-ripple",3,"matRippleTrigger","matRippleDisabled"],[1,"mdc-tab__content"],[1,"mdc-tab__text-label"],[3,"cdkPortalOutlet"],["role","tabpanel",3,"_onCentered","_onCentering","_beforeCentering","id","content","position","animationDuration","preserveContent"]],template:function(e,i){e&1&&(q(),c(0,"mat-tab-header",3,0),T("indexFocused",function(o){return i._focusChanged(o)})("selectFocusedIndex",function(o){return i.selectedIndex=o}),Kt(2,Ho,8,17,"div",4,pn),m(),z(4,Wo,1,0),c(5,"div",5,1),Kt(7,Uo,1,10,"mat-tab-body",6,pn),m()),e&2&&(y("selectedIndex",i.selectedIndex||0)("disableRipple",i.disableRipple)("disablePagination",i.disablePagination),Oe("aria-label",i.ariaLabel)("aria-labelledby",i.ariaLabelledby),h(2),Jt(i._tabs),h(2),N(i._isServer?4:-1),h(),S("_mat-animation-noopable",i._animationsDisabled()),h(2),Jt(i._tabs))},dependencies:[ts,nr,Vi,le,St,Gn],styles:[`.mdc-tab {
  min-width: 90px;
  padding: 0 24px;
  display: flex;
  flex: 1 0 auto;
  justify-content: center;
  box-sizing: border-box;
  border: none;
  outline: none;
  text-align: center;
  white-space: nowrap;
  cursor: pointer;
  z-index: 1;
  touch-action: manipulation;
}

.mdc-tab__content {
  display: flex;
  align-items: center;
  justify-content: center;
  height: inherit;
  pointer-events: none;
}

.mdc-tab__text-label {
  transition: 150ms color linear;
  display: inline-block;
  line-height: 1;
  z-index: 2;
}

.mdc-tab--active .mdc-tab__text-label {
  transition-delay: 100ms;
}

._mat-animation-noopable .mdc-tab__text-label {
  transition: none;
}

.mdc-tab-indicator {
  display: flex;
  position: absolute;
  top: 0;
  left: 0;
  justify-content: center;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.mdc-tab-indicator__content {
  transition: var(--mat-tab-animation-duration, 250ms) transform cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: left;
  opacity: 0;
}

.mdc-tab-indicator__content--underline {
  align-self: flex-end;
  box-sizing: border-box;
  width: 100%;
  border-top-style: solid;
}

.mdc-tab-indicator--active .mdc-tab-indicator__content {
  opacity: 1;
}

._mat-animation-noopable .mdc-tab-indicator__content, .mdc-tab-indicator--no-transition .mdc-tab-indicator__content {
  transition: none;
}

.mat-mdc-tab-ripple.mat-mdc-tab-ripple {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  pointer-events: none;
}

.mat-mdc-tab {
  -webkit-tap-highlight-color: transparent;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-decoration: none;
  background: none;
  height: var(--mat-tab-container-height, 48px);
  font-family: var(--mat-tab-label-text-font, var(--mat-sys-title-small-font));
  font-size: var(--mat-tab-label-text-size, var(--mat-sys-title-small-size));
  letter-spacing: var(--mat-tab-label-text-tracking, var(--mat-sys-title-small-tracking));
  line-height: var(--mat-tab-label-text-line-height, var(--mat-sys-title-small-line-height));
  font-weight: var(--mat-tab-label-text-weight, var(--mat-sys-title-small-weight));
}
.mat-mdc-tab.mdc-tab {
  flex-grow: 0;
}
.mat-mdc-tab .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-active-indicator-color, var(--mat-sys-primary));
  border-top-width: var(--mat-tab-active-indicator-height, 2px);
  border-radius: var(--mat-tab-active-indicator-shape, 0);
}
.mat-mdc-tab:hover .mdc-tab__text-label {
  color: var(--mat-tab-inactive-hover-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab:focus .mdc-tab__text-label {
  color: var(--mat-tab-inactive-focus-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active .mdc-tab__text-label {
  color: var(--mat-tab-active-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active .mdc-tab__ripple::before,
.mat-mdc-tab.mdc-tab--active .mat-ripple-element {
  background-color: var(--mat-tab-active-ripple-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active:hover .mdc-tab__text-label {
  color: var(--mat-tab-active-hover-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active:hover .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-active-hover-indicator-color, var(--mat-sys-primary));
}
.mat-mdc-tab.mdc-tab--active:focus .mdc-tab__text-label {
  color: var(--mat-tab-active-focus-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active:focus .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-active-focus-indicator-color, var(--mat-sys-primary));
}
.mat-mdc-tab.mat-mdc-tab-disabled {
  opacity: 0.4;
  pointer-events: none;
}
.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__content {
  pointer-events: none;
}
.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__ripple::before,
.mat-mdc-tab.mat-mdc-tab-disabled .mat-ripple-element {
  background-color: var(--mat-tab-disabled-ripple-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-tab .mdc-tab__ripple::before {
  content: "";
  display: block;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  opacity: 0;
  pointer-events: none;
  background-color: var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab .mdc-tab__text-label {
  color: var(--mat-tab-inactive-label-text-color, var(--mat-sys-on-surface));
  display: inline-flex;
  align-items: center;
}
.mat-mdc-tab .mdc-tab__content {
  position: relative;
  pointer-events: auto;
}
.mat-mdc-tab:hover .mdc-tab__ripple::before {
  opacity: 0.04;
}
.mat-mdc-tab.cdk-program-focused .mdc-tab__ripple::before, .mat-mdc-tab.cdk-keyboard-focused .mdc-tab__ripple::before {
  opacity: 0.12;
}
.mat-mdc-tab .mat-ripple-element {
  opacity: 0.12;
  background-color: var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab-group.mat-mdc-tab-group-stretch-tabs > .mat-mdc-tab-header .mat-mdc-tab {
  flex-grow: 1;
}

.mat-mdc-tab-group {
  display: flex;
  flex-direction: column;
  max-width: 100%;
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination {
  background-color: var(--mat-tab-background-color);
}
.mat-mdc-tab-group.mat-tabs-with-background.mat-primary > .mat-mdc-tab-header .mat-mdc-tab .mdc-tab__text-label {
  color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background.mat-primary > .mat-mdc-tab-header .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab__text-label {
  color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-focus-indicator::before, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-focus-indicator::before {
  border-color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-ripple-element, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mdc-tab__ripple::before, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-ripple-element, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mdc-tab__ripple::before {
  background-color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron {
  color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header {
  flex-direction: column-reverse;
}
.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header .mdc-tab-indicator__content--underline {
  align-self: flex-start;
}

.mat-mdc-tab-body-wrapper {
  position: relative;
  overflow: hidden;
  display: flex;
  transition: height 500ms cubic-bezier(0.35, 0, 0.25, 1);
}
.mat-mdc-tab-body-wrapper._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
`],encapsulation:2})}return n})(),Hn=class{index;tab};var ar=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275mod=R({type:n});static \u0275inj=E({imports:[xt]})}return n})();var qn=new w("CdkAccordion"),rr=(()=>{class n{_stateChanges=new j;_openCloseAllActions=new j;id=s(K).getId("cdk-accordion-");multi=!1;openAll(){this.multi&&this._openCloseAllActions.next(!0)}closeAll(){this._openCloseAllActions.next(!1)}ngOnChanges(t){this._stateChanges.next(t)}ngOnDestroy(){this._stateChanges.complete(),this._openCloseAllActions.complete()}static \u0275fac=function(e){return new(e||n)};static \u0275dir=v({type:n,selectors:[["cdk-accordion"],["","cdkAccordion",""]],inputs:{multi:[2,"multi","multi",C]},exportAs:["cdkAccordion"],features:[F([{provide:qn,useExisting:n}]),X]})}return n})(),or=(()=>{class n{accordion=s(qn,{optional:!0,skipSelf:!0});_changeDetectorRef=s(ct);_expansionDispatcher=s(Xi);_openCloseAllSubscription=ht.EMPTY;closed=new k;opened=new k;destroyed=new k;expandedChange=new k;id=s(K).getId("cdk-accordion-child-");get expanded(){return this._expanded}set expanded(t){if(this._expanded!==t){if(this._expanded=t,this.expandedChange.emit(t),t){this.opened.emit();let e=this.accordion?this.accordion.id:this.id;this._expansionDispatcher.notify(this.id,e)}else this.closed.emit();this._changeDetectorRef.markForCheck()}}_expanded=!1;get disabled(){return this._disabled()}set disabled(t){this._disabled.set(t)}_disabled=A(!1);_removeUniqueSelectionListener=()=>{};constructor(){}ngOnInit(){this._removeUniqueSelectionListener=this._expansionDispatcher.listen((t,e)=>{this.accordion&&!this.accordion.multi&&this.accordion.id===e&&this.id!==t&&(this.expanded=!1)}),this.accordion&&(this._openCloseAllSubscription=this._subscribeToOpenCloseAllActions())}ngOnDestroy(){this.opened.complete(),this.closed.complete(),this.destroyed.emit(),this.destroyed.complete(),this._removeUniqueSelectionListener(),this._openCloseAllSubscription.unsubscribe()}toggle(){this.disabled||(this.expanded=!this.expanded)}close(){this.disabled||(this.expanded=!1)}open(){this.disabled||(this.expanded=!0)}_subscribeToOpenCloseAllActions(){return this.accordion._openCloseAllActions.subscribe(t=>{this.disabled||(this.expanded=t)})}static \u0275fac=function(e){return new(e||n)};static \u0275dir=v({type:n,selectors:[["cdk-accordion-item"],["","cdkAccordionItem",""]],inputs:{expanded:[2,"expanded","expanded",C],disabled:[2,"disabled","disabled",C]},outputs:{closed:"closed",opened:"opened",destroyed:"destroyed",expandedChange:"expandedChange"},exportAs:["cdkAccordionItem"],features:[F([{provide:qn,useValue:void 0}])]})}return n})(),sr=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275mod=R({type:n});static \u0275inj=E({})}return n})();var as=["switch"],rs=["*"];function os(n,r){n&1&&(c(0,"span",11),Me(),c(1,"svg",13),u(2,"path",14),m(),c(3,"svg",15),u(4,"path",16),m()())}var ss=new w("mat-slide-toggle-default-options",{providedIn:"root",factory:()=>({disableToggleValue:!1,hideIcon:!1,disabledInteractive:!1})}),sn=class{source;checked;constructor(r,t){this.source=r,this.checked=t}},$n=(()=>{class n{_elementRef=s(D);_focusMonitor=s(se);_changeDetectorRef=s(ct);defaults=s(ss);_onChange=t=>{};_onTouched=()=>{};_validatorOnChange=()=>{};_uniqueId;_checked=!1;_createChangeEvent(t){return new sn(this,t)}_labelId;get buttonId(){return`${this.id||this._uniqueId}-button`}_switchElement;focus(){this._switchElement.nativeElement.focus()}_noopAnimations=vt();_focused=!1;name=null;id;labelPosition="after";ariaLabel=null;ariaLabelledby=null;ariaDescribedby;required=!1;color;disabled=!1;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(t){this._checked=t,this._changeDetectorRef.markForCheck()}hideIcon;disabledInteractive;change=new k;toggleChange=new k;get inputId(){return`${this.id||this._uniqueId}-input`}constructor(){s(je).load(Qe);let t=s(new Cn("tabindex"),{optional:!0}),e=this.defaults;this.tabIndex=t==null?0:parseInt(t)||0,this.color=e.color||"accent",this.id=this._uniqueId=s(K).getId("mat-mdc-slide-toggle-"),this.hideIcon=e.hideIcon??!1,this.disabledInteractive=e.disabledInteractive??!1,this._labelId=this._uniqueId+"-label"}ngAfterContentInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(t=>{t==="keyboard"||t==="program"?(this._focused=!0,this._changeDetectorRef.markForCheck()):t||Promise.resolve().then(()=>{this._focused=!1,this._onTouched(),this._changeDetectorRef.markForCheck()})})}ngOnChanges(t){t.required&&this._validatorOnChange()}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef)}writeValue(t){this.checked=!!t}registerOnChange(t){this._onChange=t}registerOnTouched(t){this._onTouched=t}validate(t){return this.required&&t.value!==!0?{required:!0}:null}registerOnValidatorChange(t){this._validatorOnChange=t}setDisabledState(t){this.disabled=t,this._changeDetectorRef.markForCheck()}toggle(){this.checked=!this.checked,this._onChange(this.checked)}_emitChangeEvent(){this._onChange(this.checked),this.change.emit(this._createChangeEvent(this.checked))}_handleClick(){this.disabled||(this.toggleChange.emit(),this.defaults.disableToggleValue||(this.checked=!this.checked,this._onChange(this.checked),this.change.emit(new sn(this,this.checked))))}_getAriaLabelledBy(){return this.ariaLabelledby?this.ariaLabelledby:this.ariaLabel?null:this._labelId}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=p({type:n,selectors:[["mat-slide-toggle"]],viewQuery:function(e,i){if(e&1&&ft(as,5),e&2){let a;L(a=B())&&(i._switchElement=a.first)}},hostAttrs:[1,"mat-mdc-slide-toggle"],hostVars:13,hostBindings:function(e,i){e&2&&(te("id",i.id),g("tabindex",null)("aria-label",null)("name",null)("aria-labelledby",null),V(i.color?"mat-"+i.color:""),S("mat-mdc-slide-toggle-focused",i._focused)("mat-mdc-slide-toggle-checked",i.checked)("_mat-animation-noopable",i._noopAnimations))},inputs:{name:"name",id:"id",labelPosition:"labelPosition",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],required:[2,"required","required",C],color:"color",disabled:[2,"disabled","disabled",C],disableRipple:[2,"disableRipple","disableRipple",C],tabIndex:[2,"tabIndex","tabIndex",t=>t==null?0:Z(t)],checked:[2,"checked","checked",C],hideIcon:[2,"hideIcon","hideIcon",C],disabledInteractive:[2,"disabledInteractive","disabledInteractive",C]},outputs:{change:"change",toggleChange:"toggleChange"},exportAs:["matSlideToggle"],features:[F([{provide:xi,useExisting:li(()=>n),multi:!0},{provide:Si,useExisting:n,multi:!0}]),X],ngContentSelectors:rs,decls:14,vars:27,consts:[["switch",""],["mat-internal-form-field","",3,"labelPosition"],["role","switch","type","button",1,"mdc-switch",3,"click","tabIndex","disabled"],[1,"mat-mdc-slide-toggle-touch-target"],[1,"mdc-switch__track"],[1,"mdc-switch__handle-track"],[1,"mdc-switch__handle"],[1,"mdc-switch__shadow"],[1,"mdc-elevation-overlay"],[1,"mdc-switch__ripple"],["mat-ripple","",1,"mat-mdc-slide-toggle-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled","matRippleCentered"],[1,"mdc-switch__icons"],[1,"mdc-label",3,"click","for"],["viewBox","0 0 24 24","aria-hidden","true",1,"mdc-switch__icon","mdc-switch__icon--on"],["d","M19.69,5.23L8.96,15.96l-4.23-4.23L2.96,13.5l6,6L21.46,7L19.69,5.23z"],["viewBox","0 0 24 24","aria-hidden","true",1,"mdc-switch__icon","mdc-switch__icon--off"],["d","M20 13H4v-2h16v2z"]],template:function(e,i){if(e&1&&(q(),c(0,"div",1)(1,"button",2,0),T("click",function(){return i._handleClick()}),u(3,"div",3)(4,"span",4),c(5,"span",5)(6,"span",6)(7,"span",7),u(8,"span",8),m(),c(9,"span",9),u(10,"span",10),m(),z(11,os,5,0,"span",11),m()()(),c(12,"label",12),T("click",function(o){return o.stopPropagation()}),$(13),m()()),e&2){let a=wt(2);y("labelPosition",i.labelPosition),h(),S("mdc-switch--selected",i.checked)("mdc-switch--unselected",!i.checked)("mdc-switch--checked",i.checked)("mdc-switch--disabled",i.disabled)("mat-mdc-slide-toggle-disabled-interactive",i.disabledInteractive),y("tabIndex",i.disabled&&!i.disabledInteractive?-1:i.tabIndex)("disabled",i.disabled&&!i.disabledInteractive),g("id",i.buttonId)("name",i.name)("aria-label",i.ariaLabel)("aria-labelledby",i._getAriaLabelledBy())("aria-describedby",i.ariaDescribedby)("aria-required",i.required||null)("aria-checked",i.checked)("aria-disabled",i.disabled&&i.disabledInteractive?"true":null),h(9),y("matRippleTrigger",a)("matRippleDisabled",i.disableRipple||i.disabled)("matRippleCentered",!0),h(),N(i.hideIcon?-1:11),h(),y("for",i.buttonId),g("id",i._labelId)}},dependencies:[le,Zi],styles:[`.mdc-switch {
  align-items: center;
  background: none;
  border: none;
  cursor: pointer;
  display: inline-flex;
  flex-shrink: 0;
  margin: 0;
  outline: none;
  overflow: visible;
  padding: 0;
  position: relative;
  width: var(--mat-slide-toggle-track-width, 52px);
}
.mdc-switch.mdc-switch--disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-switch.mat-mdc-slide-toggle-disabled-interactive {
  pointer-events: auto;
}

.mdc-switch__track {
  overflow: hidden;
  position: relative;
  width: 100%;
  height: var(--mat-slide-toggle-track-height, 32px);
  border-radius: var(--mat-slide-toggle-track-shape, var(--mat-sys-corner-full));
}
.mdc-switch--disabled.mdc-switch .mdc-switch__track {
  opacity: var(--mat-slide-toggle-disabled-track-opacity, 0.12);
}
.mdc-switch__track::before, .mdc-switch__track::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  width: 100%;
  border-width: var(--mat-slide-toggle-track-outline-width, 2px);
  border-color: var(--mat-slide-toggle-track-outline-color, var(--mat-sys-outline));
}
.mdc-switch--selected .mdc-switch__track::before, .mdc-switch--selected .mdc-switch__track::after {
  border-width: var(--mat-slide-toggle-selected-track-outline-width, 2px);
  border-color: var(--mat-slide-toggle-selected-track-outline-color, transparent);
}
.mdc-switch--disabled .mdc-switch__track::before, .mdc-switch--disabled .mdc-switch__track::after {
  border-width: var(--mat-slide-toggle-disabled-unselected-track-outline-width, 2px);
  border-color: var(--mat-slide-toggle-disabled-unselected-track-outline-color, var(--mat-sys-on-surface));
}
@media (forced-colors: active) {
  .mdc-switch__track {
    border-color: currentColor;
  }
}
.mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: translateX(0);
  background: var(--mat-slide-toggle-unselected-track-color, var(--mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch--selected .mdc-switch__track::before {
  transform: translateX(-100%);
}
.mdc-switch--selected .mdc-switch__track::before {
  opacity: var(--mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::before {
  opacity: var(--mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::before {
  background: var(--mat-slide-toggle-unselected-hover-track-color, var(--mat-sys-surface-variant));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::before {
  background: var(--mat-slide-toggle-unselected-focus-track-color, var(--mat-sys-surface-variant));
}
.mdc-switch:enabled:active .mdc-switch__track::before {
  background: var(--mat-slide-toggle-unselected-pressed-track-color, var(--mat-sys-surface-variant));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:hover:not(:focus):not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:focus:not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:active .mdc-switch__track::before, .mdc-switch.mdc-switch--disabled .mdc-switch__track::before {
  background: var(--mat-slide-toggle-disabled-unselected-track-color, var(--mat-sys-surface-variant));
}
.mdc-switch__track::after {
  transform: translateX(-100%);
  background: var(--mat-slide-toggle-selected-track-color, var(--mat-sys-primary));
}
[dir=rtl] .mdc-switch__track::after {
  transform: translateX(100%);
}
.mdc-switch--selected .mdc-switch__track::after {
  transform: translateX(0);
}
.mdc-switch--selected .mdc-switch__track::after {
  opacity: var(--mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::after {
  opacity: var(--mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::after {
  background: var(--mat-slide-toggle-selected-hover-track-color, var(--mat-sys-primary));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::after {
  background: var(--mat-slide-toggle-selected-focus-track-color, var(--mat-sys-primary));
}
.mdc-switch:enabled:active .mdc-switch__track::after {
  background: var(--mat-slide-toggle-selected-pressed-track-color, var(--mat-sys-primary));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:hover:not(:focus):not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:focus:not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:active .mdc-switch__track::after, .mdc-switch.mdc-switch--disabled .mdc-switch__track::after {
  background: var(--mat-slide-toggle-disabled-selected-track-color, var(--mat-sys-on-surface));
}

.mdc-switch__handle-track {
  height: 100%;
  pointer-events: none;
  position: absolute;
  top: 0;
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  left: 0;
  right: auto;
  transform: translateX(0);
  width: calc(100% - var(--mat-slide-toggle-handle-width));
}
[dir=rtl] .mdc-switch__handle-track {
  left: auto;
  right: 0;
}
.mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(-100%);
}

.mdc-switch__handle {
  display: flex;
  pointer-events: auto;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: 0;
  right: auto;
  transition: width 75ms cubic-bezier(0.4, 0, 0.2, 1), height 75ms cubic-bezier(0.4, 0, 0.2, 1), margin 75ms cubic-bezier(0.4, 0, 0.2, 1);
  width: var(--mat-slide-toggle-handle-width);
  height: var(--mat-slide-toggle-handle-height);
  border-radius: var(--mat-slide-toggle-handle-shape, var(--mat-sys-corner-full));
}
[dir=rtl] .mdc-switch__handle {
  left: auto;
  right: 0;
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle {
  width: var(--mat-slide-toggle-unselected-handle-size, 16px);
  height: var(--mat-slide-toggle-unselected-handle-size, 16px);
  margin: var(--mat-slide-toggle-unselected-handle-horizontal-margin, 0 8px);
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--mat-slide-toggle-unselected-with-icon-handle-horizontal-margin, 0 4px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle {
  width: var(--mat-slide-toggle-selected-handle-size, 24px);
  height: var(--mat-slide-toggle-selected-handle-size, 24px);
  margin: var(--mat-slide-toggle-selected-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--mat-slide-toggle-selected-with-icon-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch__handle:has(.mdc-switch__icons) {
  width: var(--mat-slide-toggle-with-icon-handle-size, 24px);
  height: var(--mat-slide-toggle-with-icon-handle-size, 24px);
}
.mat-mdc-slide-toggle .mdc-switch:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  width: var(--mat-slide-toggle-pressed-handle-size, 28px);
  height: var(--mat-slide-toggle-pressed-handle-size, 28px);
}
.mat-mdc-slide-toggle .mdc-switch--selected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--mat-slide-toggle-selected-pressed-handle-horizontal-margin, 0 22px);
}
.mat-mdc-slide-toggle .mdc-switch--unselected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--mat-slide-toggle-unselected-pressed-handle-horizontal-margin, 0 2px);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__handle::after {
  opacity: var(--mat-slide-toggle-disabled-selected-handle-opacity, 1);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__handle::after {
  opacity: var(--mat-slide-toggle-disabled-unselected-handle-opacity, 0.38);
}
.mdc-switch__handle::before, .mdc-switch__handle::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  width: 100%;
  height: 100%;
  left: 0;
  position: absolute;
  top: 0;
  transition: background-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1), border-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  z-index: -1;
}
@media (forced-colors: active) {
  .mdc-switch__handle::before, .mdc-switch__handle::after {
    border-color: currentColor;
  }
}
.mdc-switch--selected:enabled .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-selected-handle-color, var(--mat-sys-on-primary));
}
.mdc-switch--selected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-selected-hover-handle-color, var(--mat-sys-primary-container));
}
.mdc-switch--selected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-selected-focus-handle-color, var(--mat-sys-primary-container));
}
.mdc-switch--selected:enabled:active .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-selected-pressed-handle-color, var(--mat-sys-primary-container));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--selected:hover:not(:focus):not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--selected:focus:not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--selected:active .mdc-switch__handle::after, .mdc-switch--selected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-disabled-selected-handle-color, var(--mat-sys-surface));
}
.mdc-switch--unselected:enabled .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-unselected-handle-color, var(--mat-sys-outline));
}
.mdc-switch--unselected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-unselected-hover-handle-color, var(--mat-sys-on-surface-variant));
}
.mdc-switch--unselected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-unselected-focus-handle-color, var(--mat-sys-on-surface-variant));
}
.mdc-switch--unselected:enabled:active .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-unselected-pressed-handle-color, var(--mat-sys-on-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-disabled-unselected-handle-color, var(--mat-sys-on-surface));
}
.mdc-switch__handle::before {
  background: var(--mat-slide-toggle-handle-surface-color);
}

.mdc-switch__shadow {
  border-radius: inherit;
  bottom: 0;
  left: 0;
  position: absolute;
  right: 0;
  top: 0;
}
.mdc-switch:enabled .mdc-switch__shadow {
  box-shadow: var(--mat-slide-toggle-handle-elevation-shadow);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:hover:not(:focus):not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:focus:not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:active .mdc-switch__shadow, .mdc-switch.mdc-switch--disabled .mdc-switch__shadow {
  box-shadow: var(--mat-slide-toggle-disabled-handle-elevation-shadow);
}

.mdc-switch__ripple {
  left: 50%;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: -1;
  width: var(--mat-slide-toggle-state-layer-size, 40px);
  height: var(--mat-slide-toggle-state-layer-size, 40px);
}
.mdc-switch__ripple::after {
  content: "";
  opacity: 0;
}
.mdc-switch--disabled .mdc-switch__ripple::after {
  display: none;
}
.mat-mdc-slide-toggle-disabled-interactive .mdc-switch__ripple::after {
  display: block;
}
.mdc-switch:hover .mdc-switch__ripple::after {
  transition: 75ms opacity cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:enabled:focus .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:enabled:active .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:enabled:hover:not(:focus) .mdc-switch__ripple::after, .mdc-switch--unselected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--mat-slide-toggle-unselected-hover-state-layer-color, var(--mat-sys-on-surface));
  opacity: var(--mat-slide-toggle-unselected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mdc-switch--unselected:enabled:focus .mdc-switch__ripple::after {
  background: var(--mat-slide-toggle-unselected-focus-state-layer-color, var(--mat-sys-on-surface));
  opacity: var(--mat-slide-toggle-unselected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mdc-switch--unselected:enabled:active .mdc-switch__ripple::after {
  background: var(--mat-slide-toggle-unselected-pressed-state-layer-color, var(--mat-sys-on-surface));
  opacity: var(--mat-slide-toggle-unselected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}
.mdc-switch--selected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--mat-slide-toggle-selected-hover-state-layer-color, var(--mat-sys-primary));
  opacity: var(--mat-slide-toggle-selected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mdc-switch--selected:enabled:focus .mdc-switch__ripple::after {
  background: var(--mat-slide-toggle-selected-focus-state-layer-color, var(--mat-sys-primary));
  opacity: var(--mat-slide-toggle-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mdc-switch--selected:enabled:active .mdc-switch__ripple::after {
  background: var(--mat-slide-toggle-selected-pressed-state-layer-color, var(--mat-sys-primary));
  opacity: var(--mat-slide-toggle-selected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}

.mdc-switch__icons {
  position: relative;
  height: 100%;
  width: 100%;
  z-index: 1;
  transform: translateZ(0);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__icons {
  opacity: var(--mat-slide-toggle-disabled-unselected-icon-opacity, 0.38);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__icons {
  opacity: var(--mat-slide-toggle-disabled-selected-icon-opacity, 0.38);
}

.mdc-switch__icon {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  opacity: 0;
  transition: opacity 30ms 0ms cubic-bezier(0.4, 0, 1, 1);
}
.mdc-switch--unselected .mdc-switch__icon {
  width: var(--mat-slide-toggle-unselected-icon-size, 16px);
  height: var(--mat-slide-toggle-unselected-icon-size, 16px);
  fill: var(--mat-slide-toggle-unselected-icon-color, var(--mat-sys-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--mat-slide-toggle-disabled-unselected-icon-color, var(--mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__icon {
  width: var(--mat-slide-toggle-selected-icon-size, 16px);
  height: var(--mat-slide-toggle-selected-icon-size, 16px);
  fill: var(--mat-slide-toggle-selected-icon-color, var(--mat-sys-on-primary-container));
}
.mdc-switch--selected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--mat-slide-toggle-disabled-selected-icon-color, var(--mat-sys-on-surface));
}

.mdc-switch--selected .mdc-switch__icon--on,
.mdc-switch--unselected .mdc-switch__icon--off {
  opacity: 1;
  transition: opacity 45ms 30ms cubic-bezier(0, 0, 0.2, 1);
}

.mat-mdc-slide-toggle {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  -webkit-tap-highlight-color: transparent;
  outline: 0;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple,
.mat-mdc-slide-toggle .mdc-switch__ripple::after {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple:not(:empty),
.mat-mdc-slide-toggle .mdc-switch__ripple::after:not(:empty) {
  transform: translateZ(0);
}
.mat-mdc-slide-toggle.mat-mdc-slide-toggle-focused .mat-focus-indicator::before {
  content: "";
}
.mat-mdc-slide-toggle .mat-internal-form-field {
  color: var(--mat-slide-toggle-label-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-slide-toggle-label-text-font, var(--mat-sys-body-medium-font));
  line-height: var(--mat-slide-toggle-label-text-line-height, var(--mat-sys-body-medium-line-height));
  font-size: var(--mat-slide-toggle-label-text-size, var(--mat-sys-body-medium-size));
  letter-spacing: var(--mat-slide-toggle-label-text-tracking, var(--mat-sys-body-medium-tracking));
  font-weight: var(--mat-slide-toggle-label-text-weight, var(--mat-sys-body-medium-weight));
}
.mat-mdc-slide-toggle .mat-ripple-element {
  opacity: 0.12;
}
.mat-mdc-slide-toggle .mat-focus-indicator::before {
  border-radius: 50%;
}
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle-track,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__icon,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::after,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::after {
  transition: none;
}
.mat-mdc-slide-toggle .mdc-switch:enabled + .mdc-label {
  cursor: pointer;
}
.mat-mdc-slide-toggle .mdc-switch--disabled + label {
  color: var(--mat-slide-toggle-disabled-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-slide-toggle label:empty {
  display: none;
}

.mat-mdc-slide-toggle-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--mat-slide-toggle-touch-target-size, 48px);
  width: 100%;
  transform: translate(-50%, -50%);
  display: var(--mat-slide-toggle-touch-target-display, block);
}
[dir=rtl] .mat-mdc-slide-toggle-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2,changeDetection:0})}return n})(),lr=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275mod=R({type:n});static \u0275inj=E({imports:[$n,xt]})}return n})();var cr=[{id:ae.Necessary,title:"Necessary",description:`Necessary cookies and similar technologies make websites usable by enabling basic functions like page navigation.
      The website cannot function properly without this feature.`,provider:"Human Reference Atlas",providerLink:"https://humanatlas.io/privacy-policy",required:!0},{id:ae.Preferences,title:"Preferences",description:`Preference cookies remember your choices, like your preferred language or display settings.
      They help the site behave in a way that matches your preferences.`,details:"We do not use cookies or technology of this type"},{id:ae.Statistics,title:"Statistics",description:`We use statistics cookies and similar technologies to collect aggregated,
      anonymous data that help us understand traffic patterns, popular pages, and overall performance.
      This information supports continuous improvements to our website.`,provider:"Human Reference Atlas",providerLink:"https://humanatlas.io/privacy-policy"},{id:ae.Marketing,title:"Marketing",description:`These cookies are used by third-party services, such as YouTube, to enable embedded video playback.
      If these cookies are disabled, embedded videos will not play on this site.`,provider:"YouTube",providerLink:"https://policies.google.com/privacy"}];var cs=(n,r)=>r.id;function ds(n,r){if(n&1&&(c(0,"p",9),x(1),m()),n&2){let t=O(2).$implicit;h(),jt(t.details)}}function ms(n,r){if(n&1&&(c(0,"p",10),x(1),m(),c(2,"div",11)(3,"a",12),x(4," Learn more about this provider "),m(),c(5,"mat-icon"),x(6,"open_in_new"),m()()),n&2){let t=O(2).$implicit;h(),jt(t.provider),h(2),g("href",t.providerLink,di)}}function hs(n,r){if(n&1&&(c(0,"div",7)(1,"div",8),z(2,ds,2,1,"p",9),z(3,ms,7,2),m()()),n&2){let t=O().$implicit,e=yn(0),i=yn(1);g("id",i)("aria-labelledby",e),h(2),N(t.details?2:-1),h(),N(t.provider&&t.providerLink?3:-1)}}function ps(n,r){n&1&&u(0,"mat-divider")}function bs(n,r){if(n&1){let t=Ot();gi(0)(1),c(2,"cdk-accordion-item",null,0)(4,"div",1)(5,"button",2),T("click",function(){et(t);let i=wt(3);return nt(i.toggle())}),c(6,"mat-icon"),x(7),m()(),c(8,"span",3),x(9),m(),u(10,"div",4),c(11,"mat-slide-toggle",5),T("change",function(i){let a=et(t).$implicit,o=O();return nt(o.toggleCategory(a.id,i.checked))}),m()(),c(12,"p",6),x(13),m(),z(14,hs,4,4,"div",7),z(15,ps,1,0,"mat-divider"),m()}if(n&2){let t=r.$implicit,e=r.$index,i=r.$count,a=wt(3),o=vn(`privacy-preferences-category-${t.id}-header`);h();let l=vn(`privacy-preferences-category-${t.id}-body`);h(3),g("id",o)("aria-label",`${t.title} cookies`);let d=O().categories()[t.id],b=`${a.expanded?"Close":"Open"} ${t.id.toLowerCase()} details`,f=`${d?"Disallow":"Allow"} ${t.id.toLowerCase()} cookies`;h(),g("aria-controls",l)("aria-expanded",a.expanded)("aria-label",b),h(2),un(" ",a.expanded?"remove":"add"," "),h(2),jt(t.title),h(2),y("checked",d)("disabled",t.required),Oe("aria-label",f),h(2),un(" ",t.description," "),h(),N(a.expanded?14:-1),h(),N(e!==i-1?15:-1)}}var dr=(()=>{class n{categories=_i.required();categoryDefs=cr;toggleCategory(t,e){this.categories.update(i=>Dt(M({},i),{[t]:e}))}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=p({type:n,selectors:[["hra-categories"]],inputs:{categories:[1,"categories"]},outputs:{categories:"categoriesChange"},decls:3,vars:0,consts:[["item","cdkAccordionItem"],[1,"header"],["mat-icon-button","",1,"detail-toggle",3,"click"],[1,"title"],[1,"filler"],[3,"change","checked","disabled","aria-label"],[1,"description"],["role","region",1,"details"],[1,"privacy-details"],[1,"privacy-text"],[1,"provider-title"],[1,"provider-link-container"],["hraHyperlink","",1,"provider-link"]],template:function(e,i){e&1&&(c(0,"cdk-accordion"),Kt(1,bs,16,15,"cdk-accordion-item",null,cs),m()),e&2&&(h(),Jt(i.categoryDefs))},dependencies:[dt,sr,rr,or,$t,Ye,Ut,Ke,$e,en,tn,lr,$n],styles:["[_nghost-%COMP%]{display:block}[_nghost-%COMP%]   cdk-accordion[_ngcontent-%COMP%]{display:flex;flex-direction:column}[_nghost-%COMP%]   cdk-accordion-item[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:1rem;margin:1rem 0}[_nghost-%COMP%]   cdk-accordion-item[_ngcontent-%COMP%]:first-of-type{margin-top:0}[_nghost-%COMP%]   cdk-accordion-item[_ngcontent-%COMP%]:last-of-type{margin-bottom:0}[_nghost-%COMP%]   .header[_ngcontent-%COMP%]{display:flex;align-items:center}[_nghost-%COMP%]   .header[_ngcontent-%COMP%]   .detail-toggle[_ngcontent-%COMP%]{margin-right:.5rem;transition:transform .2s ease}[_nghost-%COMP%]   .title[_ngcontent-%COMP%]{margin:0;font:var(--mat-sys-label-large)}[_nghost-%COMP%]   .filler[_ngcontent-%COMP%]{flex-grow:1}[_nghost-%COMP%]   .description[_ngcontent-%COMP%]{font:var(--mat-sys-label-medium);margin:0}[_nghost-%COMP%]   .details[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_expandIn .2s ease-out}[_nghost-%COMP%]   .privacy-details[_ngcontent-%COMP%]{font:var(--mat-sys-label-medium);color:var(--mat-sys-secondary);border:solid .0625rem var(--mat-sys-outline-variant);border-radius:.5rem;padding:.75rem 1rem}[_nghost-%COMP%]   .privacy-details[_ngcontent-%COMP%]   .privacy-text[_ngcontent-%COMP%], [_nghost-%COMP%]   .privacy-details[_ngcontent-%COMP%]   .provider-title[_ngcontent-%COMP%]{margin:0}[_nghost-%COMP%]   .privacy-details[_ngcontent-%COMP%]   .provider-title[_ngcontent-%COMP%]{margin-bottom:.5rem}[_nghost-%COMP%]   .privacy-details[_ngcontent-%COMP%]   .provider-link-container[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:center}@keyframes _ngcontent-%COMP%_expandIn{0%{opacity:0;transform:translateY(-.5rem)}to{opacity:1;transform:translateY(0)}}"],changeDetection:0})}return n})();function us(n,r){if(n&1){let t=Ot();c(0,"button",14),T("click",function(){et(t);let i=O();return nt(i.tabIndex.set(1))}),x(1,"Customize"),m()}}function gs(n,r){if(n&1&&(c(0,"button",12),x(1,"Allow selection"),m()),n&2){let t=O();y("mat-dialog-close",t.categories())}}var fs={consent:0,manage:1},mr=(()=>{class n{data=s(Nn);tabIndex=A(fs[this.data.tab??"consent"]);categories=A(this.data.categories);static \u0275fac=function(e){return new(e||n)};static \u0275cmp=p({type:n,selectors:[["hra-privacy-preferences"]],decls:24,vars:3,consts:[[1,"header"],["size","small"],["mat-icon-button","","mat-dialog-close","dismiss","aria-label","Close privacy preferences"],["mat-stretch-tabs","",1,"tab-group",3,"selectedIndexChange","selectedIndex"],["label","Consent"],[1,"consent-content"],["label","Details"],["hraScrollOverflowFade","",1,"details"],[1,"categories",3,"categoriesChange","categories"],[1,"footer-buttons"],["mat-flat-button","","hraCtaButton","","hraPrimaryButton","","mat-dialog-close","allow-necessary"],["mat-button","","hraCtaButton","","hraSecondaryButton",""],["mat-flat-button","","hraCtaButton","","hraPrimaryButton","",3,"mat-dialog-close"],["mat-flat-button","","hraCtaButton","","hraPrimaryButton","","mat-dialog-close","allow-all"],["mat-button","","hraCtaButton","","hraSecondaryButton","",3,"click"]],template:function(e,i){e&1&&(c(0,"div",0),u(1,"hra-brand-logo",1),c(2,"button",2)(3,"mat-icon"),x(4,"close"),m()()(),u(5,"mat-divider"),c(6,"mat-tab-group",3),_n("selectedIndexChange",function(o){return fn(i.tabIndex,o)||(i.tabIndex=o),o}),c(7,"mat-tab",4)(8,"div",5)(9,"p"),x(10,"This website uses cookies and similar technologies."),m(),c(11,"p"),x(12," We use anonymized statistics data insights to improve our website. Marketing cookies are needed to watch videos on this website. "),m()()(),c(13,"mat-tab",6)(14,"ng-scrollbar",7)(15,"hra-categories",8),_n("categoriesChange",function(o){return fn(i.categories,o)||(i.categories=o),o}),m()()()(),u(16,"mat-divider"),c(17,"div",9)(18,"button",10),x(19,"Allow necessary only"),m(),z(20,us,2,0,"button",11)(21,gs,2,1,"button",12),c(22,"button",13),x(23,"Allow all"),m()()),e&2&&(h(6),gn("selectedIndex",i.tabIndex),h(9),gn("categories",i.categories),h(5),N(i.tabIndex()===0?20:21))},dependencies:[dt,_e,Rt,$t,Xe,Ye,Ut,Ki,ea,$e,on,Ga,en,tn,ar,Un,ir,Ca,ba,va,dr],styles:["[_nghost-%COMP%]{display:flex;flex-direction:column;max-height:inherit;overflow:hidden;background-color:var(--mat-sys-surface-container-high)}[_nghost-%COMP%]   .header[_ngcontent-%COMP%], [_nghost-%COMP%]   mat-divider[_ngcontent-%COMP%], [_nghost-%COMP%]   .footer-buttons[_ngcontent-%COMP%]{flex-shrink:0}[_nghost-%COMP%]   .header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;padding:1rem}[_nghost-%COMP%]   .header[_ngcontent-%COMP%]   button[mat-icon-button][_ngcontent-%COMP%]{color:var(--mat-sys-on-surface)}[_nghost-%COMP%]   .tab-group[_ngcontent-%COMP%]{flex:1;min-height:0;overflow:hidden}[_nghost-%COMP%]   .tab-group[_ngcontent-%COMP%]     .mat-mdc-tab-body-wrapper{flex:1;min-height:0;overflow:hidden}[_nghost-%COMP%]   .tab-group[_ngcontent-%COMP%]     .mat-mdc-tab-body, [_nghost-%COMP%]   .tab-group[_ngcontent-%COMP%]     .mat-mdc-tab-body-content{overflow:hidden}[_nghost-%COMP%]   .details[_ngcontent-%COMP%]{height:100%;--scrollbar-overscroll-behavior: contain}[_nghost-%COMP%]   .details[_ngcontent-%COMP%]   .categories[_ngcontent-%COMP%]{margin:1rem 1.5rem}[_nghost-%COMP%]   .consent-content[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.75rem;padding:1.5rem;font:var(--mat-sys-label-large)}[_nghost-%COMP%]   .consent-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0}[_nghost-%COMP%]   .footer-buttons[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem;padding:1.5rem}[_nghost-%COMP%]   .footer-buttons[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:1 1 auto;width:14.0831rem;white-space:nowrap}@media(min-width:640px){[_nghost-%COMP%]   .footer-buttons[_ngcontent-%COMP%]{flex-wrap:nowrap}}@media(min-width:480px)and (max-width:639px){[_nghost-%COMP%]   .footer-buttons[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:1 1 calc(50% - .5rem)}[_nghost-%COMP%]   .footer-buttons[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:nth-child(3){flex:1 1 100%}}@media(max-width:479px){[_nghost-%COMP%]   .footer-buttons[_ngcontent-%COMP%]{flex-direction:column}[_nghost-%COMP%]   .footer-buttons[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{width:100%}}  .hra-privacy-preferences-panel{--mat-dialog-container-elevation-shadow: 0rem .75rem 2rem 1.5rem rgb(from var(--mat-sys-tertiary) r g b/24%)}"],changeDetection:0})}return n})();var ln=br(ur());var Qn="__hra-analytics-privacy-preferences",Nh=(()=>{class n{overlay=s(Ni);dialog=s(Ce);consent=s(Mi);repositionScrollStrategy=s(Ri).reposition();syncEnabled=A(!1);hasActiveDialog=A(!1);constructor(){ot(()=>{if(this.syncEnabled()){let t=this.consent.categories();ln.default.local.set(Qn,t)}})}launch(){this.hasPrivacyPreferences()?(this.consent.updateCategories(this.getPrivacyPreferences()),this.enableSync()):this.openConsentBanner()}hasPrivacyPreferences(){return ln.default.local.has(Qn)}getPrivacyPreferences(){return ln.default.local.get(Qn)??{}}enableSync(){this.syncEnabled.set(!0)}openConsentBanner(){if(this.hasActiveDialog())return;let t=this.overlay.create({disposeOnNavigation:!1,hasBackdrop:!1,minWidth:"100%",panelClass:$a,positionStrategy:this.overlay.position().global().bottom("0").left("0").right("0"),scrollStrategy:this.repositionScrollStrategy}),e=new re(Xa);t.attach(e).instance.buttonClick.subscribe(a=>{this.handleDialogResult(a),t.dispose()}),this.hasActiveDialog.set(!0)}openPrivacyPreferences(t){if(this.hasActiveDialog())return;this.dialog.open(mr,{ariaLabel:"Manage privacy preferences",ariaModal:!0,autoFocus:!0,closeOnNavigation:!1,data:{categories:this.consent.categories(),tab:t},hasBackdrop:!0,maxHeight:"calc(100dvh - 2rem - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px))",maxWidth:"46.75rem",minWidth:"20rem",panelClass:"hra-privacy-preferences-panel",restoreFocus:!0}).afterClosed().subscribe(i=>this.handleDialogResult(i)),this.hasActiveDialog.set(!0)}handleDialogResult(t="dismiss"){switch(this.hasActiveDialog.set(!1),t){case"allow-all":this.consent.enableAllCategories(),this.enableSync();break;case"allow-necessary":this.consent.disableAllCategories(),this.enableSync();break;case"customize":this.openPrivacyPreferences("consent");break;case"dismiss":this.syncEnabled()||this.openConsentBanner();break;default:this.consent.updateCategories(t),this.enableSync();break}}static \u0275fac=function(e){return new(e||n)};static \u0275prov=W({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var hr={$schema:"../types/social-media.schema.json",socials:[{id:"linkedin",label:"Connect with CNS on LinkedIn",icon:"social:linkedin",link:"https://www.linkedin.com/company/cns-indiana-university-bloomington"},{id:"youtube",label:"Learn about CNS on YouTube",icon:"social:youtube",link:"https://www.youtube.com/@CNSCenter/"},{id:"instagram",label:"Connect with CNS on Instagram",icon:"social:instagram",link:"https://www.instagram.com/cns_at_iu/"},{id:"facebook",label:"Connect with CNS on Facebook",icon:"social:facebook",link:"https://www.facebook.com/cnscenter/"},{id:"github",label:"CNS GitHub",icon:"social:github",link:"https://github.com/cns-iu"},{id:"bluesky",label:"Connect with CNS on Bluesky",icon:"social:bluesky",link:"https://bsky.app/profile/cnscenter.bsky.social"},{id:"x",label:"Connect with CNS on X (formerly Twitter)",icon:"social:x",link:"https://twitter.com/cnscenter"},{id:"email",label:"Email us",icon:"email",link:"mailto:cnscntr@iu.edu",isFontIcon:!0}]};var vs=na.parse(hr).socials,Wh=vs.map(({id:n})=>n);export{Kr as a,ge as b,fe as c,Rt as d,_e as e,mo as f,ba as g,Ns as h,va as i,ll as j,Ca as k,es as l,tn as m,en as n,rr as o,or as p,sr as q,Nn as r,Ce as s,Ga as t,Vd as u,jd as v,Gd as w,em as x,Nh as y,vs as z,Wh as A};
