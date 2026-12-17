import{$b as _t,Aa as ot,Bb as dt,Db as pt,Jb as ut,Ob as ht,Ub as ft,Za as rt,bc as N,cd as gt,fc as bt,gc as kt,nb as st,ob as z,od as Ct,pb as ct,qb as lt,sb as L,sc as vt,uc as O,xa as it,yb as mt,yd as yt}from"./chunk-MNQZZ3XI.js";import{Ba as U,Fb as l,Gb as m,Hb as E,Ja as K,Lb as Y,Mb as tt,Ob as M,Oc as at,Qb as b,Sb as h,Ua as c,Wb as et,Xa as I,Xb as F,Ya as X,Yb as j,_ as Q,cc as T,ec as f,f as u,fa as w,fc as nt,gb as x,gc as B,ia as P,ib as D,ka as r,lb as G,m as Z,mb as $,sa as g,ta as C,vb as J,wa as y,xa as W,yb as S,zb as A}from"./chunk-CZOBXBJE.js";import{a as p,b as H}from"./chunk-QXIBXHVB.js";function wt(a,d){if(a&1){let t=M();l(0,"div",1)(1,"button",2),b("click",function(){g(t);let n=h();return C(n.action())}),f(2),m()()}if(a&2){let t=h();c(2),B(" ",t.data.action," ")}}var Dt=["label"];function Et(a,d){}var Tt=Math.pow(2,31)-1,_=class{_overlayRef;instance;containerInstance;_afterDismissed=new u;_afterOpened=new u;_onAction=new u;_durationTimeoutId;_dismissedByAction=!1;constructor(d,t){this._overlayRef=t,this.containerInstance=d,d._onExit.subscribe(()=>this._finishDismiss())}dismiss(){this._afterDismissed.closed||this.containerInstance.exit(),clearTimeout(this._durationTimeoutId)}dismissWithAction(){this._onAction.closed||(this._dismissedByAction=!0,this._onAction.next(),this._onAction.complete(),this.dismiss()),clearTimeout(this._durationTimeoutId)}closeWithAction(){this.dismissWithAction()}_dismissAfter(d){this._durationTimeoutId=setTimeout(()=>this.dismiss(),Math.min(d,Tt))}_open(){this._afterOpened.closed||(this._afterOpened.next(),this._afterOpened.complete())}_finishDismiss(){this._overlayRef.dispose(),this._onAction.closed||this._onAction.complete(),this._afterDismissed.next({dismissedByAction:this._dismissedByAction}),this._afterDismissed.complete(),this._dismissedByAction=!1}afterDismissed(){return this._afterDismissed}afterOpened(){return this.containerInstance._onEnter}onAction(){return this._onAction}},R=new P("MatSnackBarData"),k=class{politeness="polite";announcementMessage="";viewContainerRef;duration=0;panelClass;direction;data=null;horizontalPosition="center";verticalPosition="bottom"},Ot=(()=>{class a{static \u0275fac=function(e){return new(e||a)};static \u0275dir=D({type:a,selectors:[["","matSnackBarLabel",""]],hostAttrs:[1,"mat-mdc-snack-bar-label","mdc-snackbar__label"]})}return a})(),Rt=(()=>{class a{static \u0275fac=function(e){return new(e||a)};static \u0275dir=D({type:a,selectors:[["","matSnackBarActions",""]],hostAttrs:[1,"mat-mdc-snack-bar-actions","mdc-snackbar__actions"]})}return a})(),Pt=(()=>{class a{static \u0275fac=function(e){return new(e||a)};static \u0275dir=D({type:a,selectors:[["","matSnackBarAction",""]],hostAttrs:[1,"mat-mdc-snack-bar-action","mdc-snackbar__action"]})}return a})(),It=(()=>{class a{snackBarRef=r(_);data=r(R);constructor(){}action(){this.snackBarRef.dismissWithAction()}get hasAction(){return!!this.data.action}static \u0275fac=function(e){return new(e||a)};static \u0275cmp=x({type:a,selectors:[["simple-snack-bar"]],hostAttrs:[1,"mat-mdc-simple-snack-bar"],exportAs:["matSnackBar"],decls:3,vars:2,consts:[["matSnackBarLabel",""],["matSnackBarActions",""],["matButton","","matSnackBarAction","",3,"click"]],template:function(e,n){e&1&&(l(0,"div",0),f(1),m(),S(2,wt,3,1,"div",1)),e&2&&(c(),B(" ",n.data.message,`
`),c(),A(n.hasAction?2:-1))},dependencies:[O,Ot,Rt,Pt],styles:[`.mat-mdc-simple-snack-bar {
  display: flex;
}
.mat-mdc-simple-snack-bar .mat-mdc-snack-bar-label {
  max-height: 50vh;
  overflow: auto;
}
`],encapsulation:2,changeDetection:0})}return a})(),V="_mat-snack-bar-enter",q="_mat-snack-bar-exit",Ft=(()=>{class a extends lt{_ngZone=r(U);_elementRef=r(K);_changeDetectorRef=r(at);_platform=r(rt);_animationsDisabled=N();snackBarConfig=r(k);_document=r(W);_trackedModals=new Set;_enterFallback;_exitFallback;_injector=r(y);_announceDelay=150;_announceTimeoutId;_destroyed=!1;_portalOutlet;_onAnnounce=new u;_onExit=new u;_onEnter=new u;_animationState="void";_live;_label;_role;_liveElementId=r(st).getId("mat-snack-bar-container-live-");constructor(){super();let t=this.snackBarConfig;t.politeness==="assertive"&&!t.announcementMessage?this._live="assertive":t.politeness==="off"?this._live="off":this._live="polite",this._platform.FIREFOX&&(this._live==="polite"&&(this._role="status"),this._live==="assertive"&&(this._role="alert"))}attachComponentPortal(t){this._assertNotAttached();let e=this._portalOutlet.attachComponentPortal(t);return this._afterPortalAttached(),e}attachTemplatePortal(t){this._assertNotAttached();let e=this._portalOutlet.attachTemplatePortal(t);return this._afterPortalAttached(),e}attachDomPortal=t=>{this._assertNotAttached();let e=this._portalOutlet.attachDomPortal(t);return this._afterPortalAttached(),e};onAnimationEnd(t){t===q?this._completeExit():t===V&&(clearTimeout(this._enterFallback),this._ngZone.run(()=>{this._onEnter.next(),this._onEnter.complete()}))}enter(){this._destroyed||(this._animationState="visible",this._changeDetectorRef.markForCheck(),this._changeDetectorRef.detectChanges(),this._screenReaderAnnounce(),this._animationsDisabled?I(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(V)))},{injector:this._injector}):(clearTimeout(this._enterFallback),this._enterFallback=setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-snack-bar-fallback-visible"),this.onAnimationEnd(V)},200)))}exit(){return this._destroyed?Z(void 0):(this._ngZone.run(()=>{this._animationState="hidden",this._changeDetectorRef.markForCheck(),this._elementRef.nativeElement.setAttribute("mat-exit",""),clearTimeout(this._announceTimeoutId),this._animationsDisabled?I(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(q)))},{injector:this._injector}):(clearTimeout(this._exitFallback),this._exitFallback=setTimeout(()=>this.onAnimationEnd(q),200))}),this._onExit)}ngOnDestroy(){this._destroyed=!0,this._clearFromModals(),this._completeExit()}_completeExit(){clearTimeout(this._exitFallback),queueMicrotask(()=>{this._onExit.next(),this._onExit.complete()})}_afterPortalAttached(){let t=this._elementRef.nativeElement,e=this.snackBarConfig.panelClass;e&&(Array.isArray(e)?e.forEach(o=>t.classList.add(o)):t.classList.add(e)),this._exposeToModals();let n=this._label.nativeElement,i="mdc-snackbar__label";n.classList.toggle(i,!n.querySelector(`.${i}`))}_exposeToModals(){let t=this._liveElementId,e=this._document.querySelectorAll('body > .cdk-overlay-container [aria-modal="true"]');for(let n=0;n<e.length;n++){let i=e[n],o=i.getAttribute("aria-owns");this._trackedModals.add(i),o?o.indexOf(t)===-1&&i.setAttribute("aria-owns",o+" "+t):i.setAttribute("aria-owns",t)}}_clearFromModals(){this._trackedModals.forEach(t=>{let e=t.getAttribute("aria-owns");if(e){let n=e.replace(this._liveElementId,"").trim();n.length>0?t.setAttribute("aria-owns",n):t.removeAttribute("aria-owns")}}),this._trackedModals.clear()}_assertNotAttached(){this._portalOutlet.hasAttached()}_screenReaderAnnounce(){this._announceTimeoutId||this._ngZone.runOutsideAngular(()=>{this._announceTimeoutId=setTimeout(()=>{if(this._destroyed)return;let t=this._elementRef.nativeElement,e=t.querySelector("[aria-hidden]"),n=t.querySelector("[aria-live]");if(e&&n){let i=null;this._platform.isBrowser&&document.activeElement instanceof HTMLElement&&e.contains(document.activeElement)&&(i=document.activeElement),e.removeAttribute("aria-hidden"),n.appendChild(e),i?.focus(),this._onAnnounce.next(),this._onAnnounce.complete()}},this._announceDelay)})}static \u0275fac=function(e){return new(e||a)};static \u0275cmp=x({type:a,selectors:[["mat-snack-bar-container"]],viewQuery:function(e,n){if(e&1&&et(L,7)(Dt,7),e&2){let i;F(i=j())&&(n._portalOutlet=i.first),F(i=j())&&(n._label=i.first)}},hostAttrs:[1,"mdc-snackbar","mat-mdc-snack-bar-container"],hostVars:6,hostBindings:function(e,n){e&1&&b("animationend",function(o){return n.onAnimationEnd(o.animationName)})("animationcancel",function(o){return n.onAnimationEnd(o.animationName)}),e&2&&T("mat-snack-bar-container-enter",n._animationState==="visible")("mat-snack-bar-container-exit",n._animationState==="hidden")("mat-snack-bar-container-animations-enabled",!n._animationsDisabled)},features:[G],decls:6,vars:3,consts:[["label",""],[1,"mdc-snackbar__surface","mat-mdc-snackbar-surface"],[1,"mat-mdc-snack-bar-label"],["aria-hidden","true"],["cdkPortalOutlet",""]],template:function(e,n){e&1&&(l(0,"div",1)(1,"div",2,0)(3,"div",3),$(4,Et,0,0,"ng-template",4),m(),E(5,"div"),m()()),e&2&&(c(5),J("aria-live",n._live)("role",n._role)("id",n._liveElementId))},dependencies:[L],styles:[`@keyframes _mat-snack-bar-enter {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
@keyframes _mat-snack-bar-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-snack-bar-container {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
  margin: 8px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snack-bar-container {
  width: 100vw;
}

.mat-snack-bar-container-animations-enabled {
  opacity: 0;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-fallback-visible {
  opacity: 1;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-enter {
  animation: _mat-snack-bar-enter 150ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-exit {
  animation: _mat-snack-bar-exit 75ms cubic-bezier(0.4, 0, 1, 1) forwards;
}

.mat-mdc-snackbar-surface {
  box-shadow: 0px 3px 5px -1px rgba(0, 0, 0, 0.2), 0px 6px 10px 0px rgba(0, 0, 0, 0.14), 0px 1px 18px 0px rgba(0, 0, 0, 0.12);
  display: flex;
  align-items: center;
  justify-content: flex-start;
  box-sizing: border-box;
  padding-left: 0;
  padding-right: 8px;
}
[dir=rtl] .mat-mdc-snackbar-surface {
  padding-right: 0;
  padding-left: 8px;
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  min-width: 344px;
  max-width: 672px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snackbar-surface {
  width: 100%;
  min-width: 0;
}
@media (forced-colors: active) {
  .mat-mdc-snackbar-surface {
    outline: solid 1px;
  }
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  color: var(--mat-snack-bar-supporting-text-color, var(--mat-sys-inverse-on-surface));
  border-radius: var(--mat-snack-bar-container-shape, var(--mat-sys-corner-extra-small));
  background-color: var(--mat-snack-bar-container-color, var(--mat-sys-inverse-surface));
}

.mdc-snackbar__label {
  width: 100%;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  padding: 14px 8px 14px 16px;
}
[dir=rtl] .mdc-snackbar__label {
  padding-left: 8px;
  padding-right: 16px;
}
.mat-mdc-snack-bar-container .mdc-snackbar__label {
  font-family: var(--mat-snack-bar-supporting-text-font, var(--mat-sys-body-medium-font));
  font-size: var(--mat-snack-bar-supporting-text-size, var(--mat-sys-body-medium-size));
  font-weight: var(--mat-snack-bar-supporting-text-weight, var(--mat-sys-body-medium-weight));
  line-height: var(--mat-snack-bar-supporting-text-line-height, var(--mat-sys-body-medium-line-height));
}

.mat-mdc-snack-bar-actions {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  box-sizing: border-box;
}

.mat-mdc-snack-bar-handset,
.mat-mdc-snack-bar-container,
.mat-mdc-snack-bar-label {
  flex: 1 1 auto;
}

.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled).mat-unthemed {
  color: var(--mat-snack-bar-button-color, var(--mat-sys-inverse-primary));
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) {
  --mat-button-text-state-layer-color: currentColor;
  --mat-button-text-ripple-color: currentColor;
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) .mat-ripple-element {
  opacity: 0.1;
}
`],encapsulation:2})}return a})(),jt=new P("mat-snack-bar-default-options",{providedIn:"root",factory:()=>new k}),St=(()=>{class a{_live=r(ft);_injector=r(y);_breakpointObserver=r(ht);_parentSnackBar=r(a,{optional:!0,skipSelf:!0});_defaultConfig=r(jt);_animationsDisabled=N();_snackBarRefAtThisLevel=null;simpleSnackBarComponent=It;snackBarContainerComponent=Ft;handsetCssClass="mat-mdc-snack-bar-handset";get _openedSnackBarRef(){let t=this._parentSnackBar;return t?t._openedSnackBarRef:this._snackBarRefAtThisLevel}set _openedSnackBarRef(t){this._parentSnackBar?this._parentSnackBar._openedSnackBarRef=t:this._snackBarRefAtThisLevel=t}constructor(){}openFromComponent(t,e){return this._attach(t,e)}openFromTemplate(t,e){return this._attach(t,e)}open(t,e="",n){let i=p(p({},this._defaultConfig),n);return i.data={message:t,action:e},i.announcementMessage===t&&(i.announcementMessage=void 0),this.openFromComponent(this.simpleSnackBarComponent,i)}dismiss(){this._openedSnackBarRef&&this._openedSnackBarRef.dismiss()}ngOnDestroy(){this._snackBarRefAtThisLevel&&this._snackBarRefAtThisLevel.dismiss()}_attachSnackBarContainer(t,e){let n=e&&e.viewContainerRef&&e.viewContainerRef.injector,i=y.create({parent:n||this._injector,providers:[{provide:k,useValue:e}]}),o=new z(this.snackBarContainerComponent,e.viewContainerRef,i),s=t.attach(o);return s.instance.snackBarConfig=e,s.instance}_attach(t,e){let n=p(p(p({},new k),this._defaultConfig),e),i=this._createOverlay(n),o=this._attachSnackBarContainer(i,n),s=new _(o,i);if(t instanceof X){let v=new ct(t,null,{$implicit:n.data,snackBarRef:s});s.instance=o.attachTemplatePortal(v)}else{let v=this._createInjector(n,s),Mt=new z(t,void 0,v),Bt=o.attachComponentPortal(Mt);s.instance=Bt.instance}return this._breakpointObserver.observe(_t.HandsetPortrait).pipe(Q(i.detachments())).subscribe(v=>{i.overlayElement.classList.toggle(this.handsetCssClass,v.matches)}),n.announcementMessage&&o._onAnnounce.subscribe(()=>{this._live.announce(n.announcementMessage,n.politeness)}),this._animateSnackBar(s,n),this._openedSnackBarRef=s,this._openedSnackBarRef}_animateSnackBar(t,e){t.afterDismissed().subscribe(()=>{this._openedSnackBarRef==t&&(this._openedSnackBarRef=null),e.announcementMessage&&this._live.clear()}),e.duration&&e.duration>0&&t.afterOpened().subscribe(()=>t._dismissAfter(e.duration)),this._openedSnackBarRef?(this._openedSnackBarRef.afterDismissed().subscribe(()=>{t.containerInstance.enter()}),this._openedSnackBarRef.dismiss()):t.containerInstance.enter()}_createOverlay(t){let e=new mt;e.direction=t.direction;let n=dt(this._injector),i=t.direction==="rtl",o=t.horizontalPosition==="left"||t.horizontalPosition==="start"&&!i||t.horizontalPosition==="end"&&i,s=!o&&t.horizontalPosition!=="center";return o?n.left("0"):s?n.right("0"):n.centerHorizontally(),t.verticalPosition==="top"?n.top("0"):n.bottom("0"),e.positionStrategy=n,e.disableAnimations=this._animationsDisabled,pt(this._injector,e)}_createInjector(t,e){let n=t&&t.viewContainerRef&&t.viewContainerRef.injector;return y.create({parent:n||this._injector,providers:[{provide:_,useValue:e},{provide:R,useValue:t.data}]})}static \u0275fac=function(e){return new(e||a)};static \u0275prov=w({token:a,factory:a.\u0275fac,providedIn:"root"})}return a})();function zt(a,d){if(a&1){let t=M();l(0,"span",6)(1,"button",7),b("click",function(){g(t);let n=h();return C(n.snackbarRef.dismissWithAction())}),f(2),m()()}if(a&2){let t=h();T("position-end",t.data.actionButtonPosition==="end"),c(2),B(" ",t.data.action," ")}}function Lt(a,d){if(a&1){let t=M();l(0,"button",8),b("click",function(){g(t);let n=h();return C(n.snackbarRef.dismiss())}),l(1,"mat-icon"),f(2," close "),m()()}}var At=(()=>{class a{snackbarRef=r(_);data=r(R);static \u0275fac=function(e){return new(e||a)};static \u0275cmp=x({type:a,selectors:[["hra-snackbar"]],decls:7,vars:3,consts:[["hraFeature","snackbar"],["matSnackbarLabel","",1,"label"],[2,"flex-grow","1"],[1,"actions"],["matSnackBarActions","",3,"position-end"],["mat-icon-button","","hraFeature","close","hraClickEvent","","hraIconButtonSize","large","data-testid","close-btn"],["matSnackBarActions",""],["mat-button","","matSnackBarAction","","hraFeature","action","hraClickEvent","","hraButtonSize","medium","disableRipple","",3,"click"],["mat-icon-button","","hraFeature","close","hraClickEvent","","hraIconButtonSize","large","data-testid","close-btn",3,"click"]],template:function(e,n){e&1&&(Y(0,0),l(1,"span",1),f(2),m(),E(3,"div",2),l(4,"div",3),S(5,zt,3,3,"span",4),S(6,Lt,3,0,"button",5),m(),tt()),e&2&&(c(2),nt(n.data.message),c(3),A(n.data.action?5:-1),c(),A(n.data.close?6:-1))},dependencies:[ut,ot,it,kt,bt,yt,O,vt,Ct,gt],styles:["[_nghost-%COMP%]{display:flex;align-items:center;font:var(--mat-sys-label-medium);gap:.25rem}[_nghost-%COMP%]   .label[_ngcontent-%COMP%]{padding:1rem}[_nghost-%COMP%]:has([matSnackBarActions])   .label[_ngcontent-%COMP%]{padding:.875rem .25rem .875rem 1rem}[_nghost-%COMP%]:has([matSnackBarActions]):has(.position-end)   .label[_ngcontent-%COMP%]{padding:.875rem 1rem .5rem}[_nghost-%COMP%]:has(button[mat-icon-button])   .label[_ngcontent-%COMP%]{padding:.8438rem 1rem}[_nghost-%COMP%]:has(.position-end){flex-direction:column;gap:0}[_nghost-%COMP%]:has(.position-end)   [matSnackBarLabel][_ngcontent-%COMP%]{padding-top:.875rem;padding-bottom:.5rem}[_nghost-%COMP%]:has(.position-end)   .actions[_ngcontent-%COMP%]{align-self:flex-end}[_nghost-%COMP%]   .actions[_ngcontent-%COMP%]{display:flex;align-items:center}[_nghost-%COMP%]   .actions[_ngcontent-%COMP%]   .position-end[_ngcontent-%COMP%]{align-self:flex-end}[_nghost-%COMP%]   .actions[_ngcontent-%COMP%]   [matSnackBarActions][_ngcontent-%COMP%]:not(:has(+button[mat-icon-button])){margin-right:.5rem}  .hra-snackbar-panel{--mat-snack-bar-container-color: var(--mat-sys-inverse-surface);--mat-snack-bar-supporting-text-color: var(--mat-sys-surface);max-width:30rem}  .hra-snackbar-panel .mat-mdc-snackbar-surface{padding:0;box-shadow:0 5px 16px rgb(from var(--mat-sys-secondary) r g b/.24)}  .hra-snackbar-panel .mat-mdc-snackbar-surface .mat-mdc-snack-bar-label{padding:0}  .hra-snackbar-panel button[mat-button][matSnackBarAction]{color:var(--mat-sys-inverse-primary)}  .hra-snackbar-panel button[mat-icon-button]{--mat-icon-button-icon-color: var(--mat-sys-surface)}"],changeDetection:0})}return a})();var we=(()=>{class a{matSnackbar=r(St);open(t,e,n=!1,i="start",o){return this.matSnackbar.openFromComponent(At,H(p({announcementMessage:t},o),{data:{message:t,action:e,close:n,actionButtonPosition:i},panelClass:["hra-snackbar-panel"]}))}static \u0275fac=function(e){return new(e||a)};static \u0275prov=w({token:a,factory:a.\u0275fac,providedIn:"root"})}return a})();export{we as a};
