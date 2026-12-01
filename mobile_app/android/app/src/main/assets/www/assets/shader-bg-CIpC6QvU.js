import{a as Fm,g as Im,j as W,r as J,d as Um}from"./motion-vendor-COpDxS9b.js";import{C as ff,U as Il,M as Mm,D as bm,u as ni,a as df,B as Ul,O as Ml,F as sr,b as Hm,S as Bl,V as Uc,W as mf,R as Vm,L as lr,E as jm,c as $m,d as $e,P as Ym,e as Wm,f as pf,g as Mt,h as ri,i as vf,j as Gm,k as Qm,l as Zm,H as ti,m as xl,n as go,o as qm,p as Km,q as ho,r as Xm,s as Jm,t as ep,v as tp,Q as Mc,w as np,x as rp,y as ip}from"./three-core-rNAjXbAM.js";var _o={},Cl={exports:{}},Je={},wl={exports:{}},El={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bc;function op(){return bc||(bc=1,(function(u){function a($,ee){var Q=$.length;$.push(ee);e:for(;0<Q;){var pe=Q-1>>>1,he=$[pe];if(0<h(he,ee))$[pe]=ee,$[Q]=he,Q=pe;else break e}}function l($){return $.length===0?null:$[0]}function d($){if($.length===0)return null;var ee=$[0],Q=$.pop();if(Q!==ee){$[0]=Q;e:for(var pe=0,he=$.length,bt=he>>>1;pe<bt;){var dt=2*(pe+1)-1,cr=$[dt],mt=dt+1,zn=$[mt];if(0>h(cr,Q))mt<he&&0>h(zn,cr)?($[pe]=zn,$[mt]=Q,pe=mt):($[pe]=cr,$[dt]=Q,pe=dt);else if(mt<he&&0>h(zn,Q))$[pe]=zn,$[mt]=Q,pe=mt;else break e}}return ee}function h($,ee){var Q=$.sortIndex-ee.sortIndex;return Q!==0?Q:$.id-ee.id}if(typeof performance=="object"&&typeof performance.now=="function"){var g=performance;u.unstable_now=function(){return g.now()}}else{var y=Date,A=y.now();u.unstable_now=function(){return y.now()-A}}var _=[],T=[],D=1,O=null,U=3,F=!1,V=!1,k=!1,N=typeof setTimeout=="function"?setTimeout:null,S=typeof clearTimeout=="function"?clearTimeout:null,c=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function v($){for(var ee=l(T);ee!==null;){if(ee.callback===null)d(T);else if(ee.startTime<=$)d(T),ee.sortIndex=ee.expirationTime,a(_,ee);else break;ee=l(T)}}function x($){if(k=!1,v($),!V)if(l(_)!==null)V=!0,Ye(E);else{var ee=l(T);ee!==null&&Tn(x,ee.startTime-$)}}function E($,ee){V=!1,k&&(k=!1,S(b),b=-1),F=!0;var Q=U;try{for(v(ee),O=l(_);O!==null&&(!(O.expirationTime>ee)||$&&!Re());){var pe=O.callback;if(typeof pe=="function"){O.callback=null,U=O.priorityLevel;var he=pe(O.expirationTime<=ee);ee=u.unstable_now(),typeof he=="function"?O.callback=he:O===l(_)&&d(_),v(ee)}else d(_);O=l(_)}if(O!==null)var bt=!0;else{var dt=l(T);dt!==null&&Tn(x,dt.startTime-ee),bt=!1}return bt}finally{O=null,U=Q,F=!1}}var w=!1,M=null,b=-1,ie=5,Le=-1;function Re(){return!(u.unstable_now()-Le<ie)}function oe(){if(M!==null){var $=u.unstable_now();Le=$;var ee=!0;try{ee=M(!0,$)}finally{ee?Fe():(w=!1,M=null)}}else w=!1}var Fe;if(typeof c=="function")Fe=function(){c(oe)};else if(typeof MessageChannel<"u"){var Ee=new MessageChannel,Se=Ee.port2;Ee.port1.onmessage=oe,Fe=function(){Se.postMessage(null)}}else Fe=function(){N(oe,0)};function Ye($){M=$,w||(w=!0,Fe())}function Tn($,ee){b=N(function(){$(u.unstable_now())},ee)}u.unstable_IdlePriority=5,u.unstable_ImmediatePriority=1,u.unstable_LowPriority=4,u.unstable_NormalPriority=3,u.unstable_Profiling=null,u.unstable_UserBlockingPriority=2,u.unstable_cancelCallback=function($){$.callback=null},u.unstable_continueExecution=function(){V||F||(V=!0,Ye(E))},u.unstable_forceFrameRate=function($){0>$||125<$?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ie=0<$?Math.floor(1e3/$):5},u.unstable_getCurrentPriorityLevel=function(){return U},u.unstable_getFirstCallbackNode=function(){return l(_)},u.unstable_next=function($){switch(U){case 1:case 2:case 3:var ee=3;break;default:ee=U}var Q=U;U=ee;try{return $()}finally{U=Q}},u.unstable_pauseExecution=function(){},u.unstable_requestPaint=function(){},u.unstable_runWithPriority=function($,ee){switch($){case 1:case 2:case 3:case 4:case 5:break;default:$=3}var Q=U;U=$;try{return ee()}finally{U=Q}},u.unstable_scheduleCallback=function($,ee,Q){var pe=u.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?pe+Q:pe):Q=pe,$){case 1:var he=-1;break;case 2:he=250;break;case 5:he=1073741823;break;case 4:he=1e4;break;default:he=5e3}return he=Q+he,$={id:D++,callback:ee,priorityLevel:$,startTime:Q,expirationTime:he,sortIndex:-1},Q>pe?($.sortIndex=Q,a(T,$),l(_)===null&&$===l(T)&&(k?(S(b),b=-1):k=!0,Tn(x,Q-pe))):($.sortIndex=he,a(_,$),V||F||(V=!0,Ye(E))),$},u.unstable_shouldYield=Re,u.unstable_wrapCallback=function($){var ee=U;return function(){var Q=U;U=ee;try{return $.apply(this,arguments)}finally{U=Q}}}})(El)),El}var Hc;function ap(){return Hc||(Hc=1,wl.exports=op()),wl.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vc;function lp(){if(Vc)return Je;Vc=1;var u=Fm(),a=ap();function l(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var d=new Set,h={};function g(e,t){y(e,t),y(e+"Capture",t)}function y(e,t){for(h[e]=t,e=0;e<t.length;e++)d.add(t[e])}var A=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),_=Object.prototype.hasOwnProperty,T=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,D={},O={};function U(e){return _.call(O,e)?!0:_.call(D,e)?!1:T.test(e)?O[e]=!0:(D[e]=!0,!1)}function F(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function V(e,t,n,r){if(t===null||typeof t>"u"||F(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function k(e,t,n,r,i,o,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=s}var N={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){N[e]=new k(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];N[t]=new k(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){N[e]=new k(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){N[e]=new k(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){N[e]=new k(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){N[e]=new k(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){N[e]=new k(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){N[e]=new k(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){N[e]=new k(e,5,!1,e.toLowerCase(),null,!1,!1)});var S=/[\-:]([a-z])/g;function c(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(S,c);N[t]=new k(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(S,c);N[t]=new k(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(S,c);N[t]=new k(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){N[e]=new k(e,1,!1,e.toLowerCase(),null,!1,!1)}),N.xlinkHref=new k("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){N[e]=new k(e,1,!1,e.toLowerCase(),null,!0,!0)});function v(e,t,n,r){var i=N.hasOwnProperty(t)?N[t]:null;(i!==null?i.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(V(t,n,i,r)&&(n=null),r||i===null?U(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):i.mustUseProperty?e[i.propertyName]=n===null?i.type===3?!1:"":n:(t=i.attributeName,r=i.attributeNamespace,n===null?e.removeAttribute(t):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var x=u.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,E=Symbol.for("react.element"),w=Symbol.for("react.portal"),M=Symbol.for("react.fragment"),b=Symbol.for("react.strict_mode"),ie=Symbol.for("react.profiler"),Le=Symbol.for("react.provider"),Re=Symbol.for("react.context"),oe=Symbol.for("react.forward_ref"),Fe=Symbol.for("react.suspense"),Ee=Symbol.for("react.suspense_list"),Se=Symbol.for("react.memo"),Ye=Symbol.for("react.lazy"),Tn=Symbol.for("react.offscreen"),$=Symbol.iterator;function ee(e){return e===null||typeof e!="object"?null:(e=$&&e[$]||e["@@iterator"],typeof e=="function"?e:null)}var Q=Object.assign,pe;function he(e){if(pe===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);pe=t&&t[1]||""}return`
`+pe+e}var bt=!1;function dt(e,t){if(!e||bt)return"";bt=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(z){var r=z}Reflect.construct(e,[],t)}else{try{t.call()}catch(z){r=z}e.call(t.prototype)}else{try{throw Error()}catch(z){r=z}e()}}catch(z){if(z&&r&&typeof z.stack=="string"){for(var i=z.stack.split(`
`),o=r.stack.split(`
`),s=i.length-1,f=o.length-1;1<=s&&0<=f&&i[s]!==o[f];)f--;for(;1<=s&&0<=f;s--,f--)if(i[s]!==o[f]){if(s!==1||f!==1)do if(s--,f--,0>f||i[s]!==o[f]){var m=`
`+i[s].replace(" at new "," at ");return e.displayName&&m.includes("<anonymous>")&&(m=m.replace("<anonymous>",e.displayName)),m}while(1<=s&&0<=f);break}}}finally{bt=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?he(e):""}function cr(e){switch(e.tag){case 5:return he(e.type);case 16:return he("Lazy");case 13:return he("Suspense");case 19:return he("SuspenseList");case 0:case 2:case 15:return e=dt(e.type,!1),e;case 11:return e=dt(e.type.render,!1),e;case 1:return e=dt(e.type,!0),e;default:return""}}function mt(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case M:return"Fragment";case w:return"Portal";case ie:return"Profiler";case b:return"StrictMode";case Fe:return"Suspense";case Ee:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Re:return(e.displayName||"Context")+".Consumer";case Le:return(e._context.displayName||"Context")+".Provider";case oe:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Se:return t=e.displayName||null,t!==null?t:mt(e.type)||"Memo";case Ye:t=e._payload,e=e._init;try{return mt(e(t))}catch{}}return null}function zn(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return mt(t);case 8:return t===b?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Ht(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function jl(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Mf(e){var t=jl(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(s){r=""+s,o.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(s){r=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function oi(e){e._valueTracker||(e._valueTracker=Mf(e))}function $l(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=jl(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function ai(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function zo(e,t){var n=t.checked;return Q({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Yl(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=Ht(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Wl(e,t){t=t.checked,t!=null&&v(e,"checked",t,!1)}function Do(e,t){Wl(e,t);var n=Ht(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Ao(e,t.type,n):t.hasOwnProperty("defaultValue")&&Ao(e,t.type,Ht(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Gl(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Ao(e,t,n){(t!=="number"||ai(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var fr=Array.isArray;function Dn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Ht(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function No(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(l(91));return Q({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Ql(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(l(92));if(fr(n)){if(1<n.length)throw Error(l(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Ht(n)}}function Zl(e,t){var n=Ht(t.value),r=Ht(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function ql(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Kl(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Lo(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Kl(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var li,Xl=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,i)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(li=li||document.createElement("div"),li.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=li.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function dr(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var mr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},bf=["Webkit","ms","Moz","O"];Object.keys(mr).forEach(function(e){bf.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),mr[t]=mr[e]})});function Jl(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||mr.hasOwnProperty(e)&&mr[e]?(""+t).trim():t+"px"}function es(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,i=Jl(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,i):e[n]=i}}var Hf=Q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Oo(e,t){if(t){if(Hf[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(l(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(l(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(l(61))}if(t.style!=null&&typeof t.style!="object")throw Error(l(62))}}function ko(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Bo=null;function Ro(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Fo=null,An=null,Nn=null;function ts(e){if(e=Rr(e)){if(typeof Fo!="function")throw Error(l(280));var t=e.stateNode;t&&(t=Ni(t),Fo(e.stateNode,e.type,t))}}function ns(e){An?Nn?Nn.push(e):Nn=[e]:An=e}function rs(){if(An){var e=An,t=Nn;if(Nn=An=null,ts(e),t)for(e=0;e<t.length;e++)ts(t[e])}}function is(e,t){return e(t)}function os(){}var Io=!1;function as(e,t,n){if(Io)return e(t,n);Io=!0;try{return is(e,t,n)}finally{Io=!1,(An!==null||Nn!==null)&&(os(),rs())}}function pr(e,t){var n=e.stateNode;if(n===null)return null;var r=Ni(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(l(231,t,typeof n));return n}var Uo=!1;if(A)try{var vr={};Object.defineProperty(vr,"passive",{get:function(){Uo=!0}}),window.addEventListener("test",vr,vr),window.removeEventListener("test",vr,vr)}catch{Uo=!1}function Vf(e,t,n,r,i,o,s,f,m){var z=Array.prototype.slice.call(arguments,3);try{t.apply(n,z)}catch(R){this.onError(R)}}var gr=!1,si=null,ui=!1,Mo=null,jf={onError:function(e){gr=!0,si=e}};function $f(e,t,n,r,i,o,s,f,m){gr=!1,si=null,Vf.apply(jf,arguments)}function Yf(e,t,n,r,i,o,s,f,m){if($f.apply(this,arguments),gr){if(gr){var z=si;gr=!1,si=null}else throw Error(l(198));ui||(ui=!0,Mo=z)}}function cn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function ls(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ss(e){if(cn(e)!==e)throw Error(l(188))}function Wf(e){var t=e.alternate;if(!t){if(t=cn(e),t===null)throw Error(l(188));return t!==e?null:e}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var o=i.alternate;if(o===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return ss(i),e;if(o===r)return ss(i),t;o=o.sibling}throw Error(l(188))}if(n.return!==r.return)n=i,r=o;else{for(var s=!1,f=i.child;f;){if(f===n){s=!0,n=i,r=o;break}if(f===r){s=!0,r=i,n=o;break}f=f.sibling}if(!s){for(f=o.child;f;){if(f===n){s=!0,n=o,r=i;break}if(f===r){s=!0,r=o,n=i;break}f=f.sibling}if(!s)throw Error(l(189))}}if(n.alternate!==r)throw Error(l(190))}if(n.tag!==3)throw Error(l(188));return n.stateNode.current===n?e:t}function us(e){return e=Wf(e),e!==null?cs(e):null}function cs(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=cs(e);if(t!==null)return t;e=e.sibling}return null}var fs=a.unstable_scheduleCallback,ds=a.unstable_cancelCallback,Gf=a.unstable_shouldYield,Qf=a.unstable_requestPaint,Pe=a.unstable_now,Zf=a.unstable_getCurrentPriorityLevel,bo=a.unstable_ImmediatePriority,ms=a.unstable_UserBlockingPriority,ci=a.unstable_NormalPriority,qf=a.unstable_LowPriority,ps=a.unstable_IdlePriority,fi=null,Et=null;function Kf(e){if(Et&&typeof Et.onCommitFiberRoot=="function")try{Et.onCommitFiberRoot(fi,e,void 0,(e.current.flags&128)===128)}catch{}}var pt=Math.clz32?Math.clz32:ed,Xf=Math.log,Jf=Math.LN2;function ed(e){return e>>>=0,e===0?32:31-(Xf(e)/Jf|0)|0}var di=64,mi=4194304;function hr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function pi(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,i=e.suspendedLanes,o=e.pingedLanes,s=n&268435455;if(s!==0){var f=s&~i;f!==0?r=hr(f):(o&=s,o!==0&&(r=hr(o)))}else s=n&~i,s!==0?r=hr(s):o!==0&&(r=hr(o));if(r===0)return 0;if(t!==0&&t!==r&&(t&i)===0&&(i=r&-r,o=t&-t,i>=o||i===16&&(o&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-pt(t),i=1<<n,r|=e[n],t&=~i;return r}function td(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function nd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,o=e.pendingLanes;0<o;){var s=31-pt(o),f=1<<s,m=i[s];m===-1?((f&n)===0||(f&r)!==0)&&(i[s]=td(f,t)):m<=t&&(e.expiredLanes|=f),o&=~f}}function Ho(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function vs(){var e=di;return di<<=1,(di&4194240)===0&&(di=64),e}function Vo(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function _r(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-pt(t),e[t]=n}function rd(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-pt(n),o=1<<i;t[i]=0,r[i]=-1,e[i]=-1,n&=~o}}function jo(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-pt(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}var ce=0;function gs(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var hs,$o,_s,ys,xs,Yo=!1,vi=[],Vt=null,jt=null,$t=null,yr=new Map,xr=new Map,Yt=[],id="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Cs(e,t){switch(e){case"focusin":case"focusout":Vt=null;break;case"dragenter":case"dragleave":jt=null;break;case"mouseover":case"mouseout":$t=null;break;case"pointerover":case"pointerout":yr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":xr.delete(t.pointerId)}}function Cr(e,t,n,r,i,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[i]},t!==null&&(t=Rr(t),t!==null&&$o(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function od(e,t,n,r,i){switch(t){case"focusin":return Vt=Cr(Vt,e,t,n,r,i),!0;case"dragenter":return jt=Cr(jt,e,t,n,r,i),!0;case"mouseover":return $t=Cr($t,e,t,n,r,i),!0;case"pointerover":var o=i.pointerId;return yr.set(o,Cr(yr.get(o)||null,e,t,n,r,i)),!0;case"gotpointercapture":return o=i.pointerId,xr.set(o,Cr(xr.get(o)||null,e,t,n,r,i)),!0}return!1}function ws(e){var t=fn(e.target);if(t!==null){var n=cn(t);if(n!==null){if(t=n.tag,t===13){if(t=ls(n),t!==null){e.blockedOn=t,xs(e.priority,function(){_s(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function gi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Go(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Bo=r,n.target.dispatchEvent(r),Bo=null}else return t=Rr(n),t!==null&&$o(t),e.blockedOn=n,!1;t.shift()}return!0}function Es(e,t,n){gi(e)&&n.delete(t)}function ad(){Yo=!1,Vt!==null&&gi(Vt)&&(Vt=null),jt!==null&&gi(jt)&&(jt=null),$t!==null&&gi($t)&&($t=null),yr.forEach(Es),xr.forEach(Es)}function wr(e,t){e.blockedOn===t&&(e.blockedOn=null,Yo||(Yo=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,ad)))}function Er(e){function t(i){return wr(i,e)}if(0<vi.length){wr(vi[0],e);for(var n=1;n<vi.length;n++){var r=vi[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Vt!==null&&wr(Vt,e),jt!==null&&wr(jt,e),$t!==null&&wr($t,e),yr.forEach(t),xr.forEach(t),n=0;n<Yt.length;n++)r=Yt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Yt.length&&(n=Yt[0],n.blockedOn===null);)ws(n),n.blockedOn===null&&Yt.shift()}var Ln=x.ReactCurrentBatchConfig,hi=!0;function ld(e,t,n,r){var i=ce,o=Ln.transition;Ln.transition=null;try{ce=1,Wo(e,t,n,r)}finally{ce=i,Ln.transition=o}}function sd(e,t,n,r){var i=ce,o=Ln.transition;Ln.transition=null;try{ce=4,Wo(e,t,n,r)}finally{ce=i,Ln.transition=o}}function Wo(e,t,n,r){if(hi){var i=Go(e,t,n,r);if(i===null)ca(e,t,r,_i,n),Cs(e,r);else if(od(i,e,t,n,r))r.stopPropagation();else if(Cs(e,r),t&4&&-1<id.indexOf(e)){for(;i!==null;){var o=Rr(i);if(o!==null&&hs(o),o=Go(e,t,n,r),o===null&&ca(e,t,r,_i,n),o===i)break;i=o}i!==null&&r.stopPropagation()}else ca(e,t,r,null,n)}}var _i=null;function Go(e,t,n,r){if(_i=null,e=Ro(r),e=fn(e),e!==null)if(t=cn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=ls(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return _i=e,null}function Ss(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Zf()){case bo:return 1;case ms:return 4;case ci:case qf:return 16;case ps:return 536870912;default:return 16}default:return 16}}var Wt=null,Qo=null,yi=null;function Ps(){if(yi)return yi;var e,t=Qo,n=t.length,r,i="value"in Wt?Wt.value:Wt.textContent,o=i.length;for(e=0;e<n&&t[e]===i[e];e++);var s=n-e;for(r=1;r<=s&&t[n-r]===i[o-r];r++);return yi=i.slice(e,1<r?1-r:void 0)}function xi(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ci(){return!0}function Ts(){return!1}function tt(e){function t(n,r,i,o,s){this._reactName=n,this._targetInst=i,this.type=r,this.nativeEvent=o,this.target=s,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(n=e[f],this[f]=n?n(o):o[f]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Ci:Ts,this.isPropagationStopped=Ts,this}return Q(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ci)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ci)},persist:function(){},isPersistent:Ci}),t}var On={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Zo=tt(On),Sr=Q({},On,{view:0,detail:0}),ud=tt(Sr),qo,Ko,Pr,wi=Q({},Sr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Jo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Pr&&(Pr&&e.type==="mousemove"?(qo=e.screenX-Pr.screenX,Ko=e.screenY-Pr.screenY):Ko=qo=0,Pr=e),qo)},movementY:function(e){return"movementY"in e?e.movementY:Ko}}),zs=tt(wi),cd=Q({},wi,{dataTransfer:0}),fd=tt(cd),dd=Q({},Sr,{relatedTarget:0}),Xo=tt(dd),md=Q({},On,{animationName:0,elapsedTime:0,pseudoElement:0}),pd=tt(md),vd=Q({},On,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),gd=tt(vd),hd=Q({},On,{data:0}),Ds=tt(hd),_d={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},yd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},xd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Cd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=xd[e])?!!t[e]:!1}function Jo(){return Cd}var wd=Q({},Sr,{key:function(e){if(e.key){var t=_d[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=xi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?yd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Jo,charCode:function(e){return e.type==="keypress"?xi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?xi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Ed=tt(wd),Sd=Q({},wi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),As=tt(Sd),Pd=Q({},Sr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Jo}),Td=tt(Pd),zd=Q({},On,{propertyName:0,elapsedTime:0,pseudoElement:0}),Dd=tt(zd),Ad=Q({},wi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Nd=tt(Ad),Ld=[9,13,27,32],ea=A&&"CompositionEvent"in window,Tr=null;A&&"documentMode"in document&&(Tr=document.documentMode);var Od=A&&"TextEvent"in window&&!Tr,Ns=A&&(!ea||Tr&&8<Tr&&11>=Tr),Ls=" ",Os=!1;function ks(e,t){switch(e){case"keyup":return Ld.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Bs(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var kn=!1;function kd(e,t){switch(e){case"compositionend":return Bs(t);case"keypress":return t.which!==32?null:(Os=!0,Ls);case"textInput":return e=t.data,e===Ls&&Os?null:e;default:return null}}function Bd(e,t){if(kn)return e==="compositionend"||!ea&&ks(e,t)?(e=Ps(),yi=Qo=Wt=null,kn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ns&&t.locale!=="ko"?null:t.data;default:return null}}var Rd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Rs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Rd[e.type]:t==="textarea"}function Fs(e,t,n,r){ns(r),t=zi(t,"onChange"),0<t.length&&(n=new Zo("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var zr=null,Dr=null;function Fd(e){eu(e,0)}function Ei(e){var t=Un(e);if($l(t))return e}function Id(e,t){if(e==="change")return t}var Is=!1;if(A){var ta;if(A){var na="oninput"in document;if(!na){var Us=document.createElement("div");Us.setAttribute("oninput","return;"),na=typeof Us.oninput=="function"}ta=na}else ta=!1;Is=ta&&(!document.documentMode||9<document.documentMode)}function Ms(){zr&&(zr.detachEvent("onpropertychange",bs),Dr=zr=null)}function bs(e){if(e.propertyName==="value"&&Ei(Dr)){var t=[];Fs(t,Dr,e,Ro(e)),as(Fd,t)}}function Ud(e,t,n){e==="focusin"?(Ms(),zr=t,Dr=n,zr.attachEvent("onpropertychange",bs)):e==="focusout"&&Ms()}function Md(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ei(Dr)}function bd(e,t){if(e==="click")return Ei(t)}function Hd(e,t){if(e==="input"||e==="change")return Ei(t)}function Vd(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var vt=typeof Object.is=="function"?Object.is:Vd;function Ar(e,t){if(vt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!_.call(t,i)||!vt(e[i],t[i]))return!1}return!0}function Hs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Vs(e,t){var n=Hs(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Hs(n)}}function js(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?js(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function $s(){for(var e=window,t=ai();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=ai(e.document)}return t}function ra(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function jd(e){var t=$s(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&js(n.ownerDocument.documentElement,n)){if(r!==null&&ra(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=n.textContent.length,o=Math.min(r.start,i);r=r.end===void 0?o:Math.min(r.end,i),!e.extend&&o>r&&(i=r,r=o,o=i),i=Vs(n,o);var s=Vs(n,r);i&&s&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var $d=A&&"documentMode"in document&&11>=document.documentMode,Bn=null,ia=null,Nr=null,oa=!1;function Ys(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;oa||Bn==null||Bn!==ai(r)||(r=Bn,"selectionStart"in r&&ra(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Nr&&Ar(Nr,r)||(Nr=r,r=zi(ia,"onSelect"),0<r.length&&(t=new Zo("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Bn)))}function Si(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Rn={animationend:Si("Animation","AnimationEnd"),animationiteration:Si("Animation","AnimationIteration"),animationstart:Si("Animation","AnimationStart"),transitionend:Si("Transition","TransitionEnd")},aa={},Ws={};A&&(Ws=document.createElement("div").style,"AnimationEvent"in window||(delete Rn.animationend.animation,delete Rn.animationiteration.animation,delete Rn.animationstart.animation),"TransitionEvent"in window||delete Rn.transitionend.transition);function Pi(e){if(aa[e])return aa[e];if(!Rn[e])return e;var t=Rn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Ws)return aa[e]=t[n];return e}var Gs=Pi("animationend"),Qs=Pi("animationiteration"),Zs=Pi("animationstart"),qs=Pi("transitionend"),Ks=new Map,Xs="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Gt(e,t){Ks.set(e,t),g(t,[e])}for(var la=0;la<Xs.length;la++){var sa=Xs[la],Yd=sa.toLowerCase(),Wd=sa[0].toUpperCase()+sa.slice(1);Gt(Yd,"on"+Wd)}Gt(Gs,"onAnimationEnd"),Gt(Qs,"onAnimationIteration"),Gt(Zs,"onAnimationStart"),Gt("dblclick","onDoubleClick"),Gt("focusin","onFocus"),Gt("focusout","onBlur"),Gt(qs,"onTransitionEnd"),y("onMouseEnter",["mouseout","mouseover"]),y("onMouseLeave",["mouseout","mouseover"]),y("onPointerEnter",["pointerout","pointerover"]),y("onPointerLeave",["pointerout","pointerover"]),g("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),g("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),g("onBeforeInput",["compositionend","keypress","textInput","paste"]),g("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),g("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),g("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Lr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Gd=new Set("cancel close invalid load scroll toggle".split(" ").concat(Lr));function Js(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Yf(r,t,void 0,e),e.currentTarget=null}function eu(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var s=r.length-1;0<=s;s--){var f=r[s],m=f.instance,z=f.currentTarget;if(f=f.listener,m!==o&&i.isPropagationStopped())break e;Js(i,f,z),o=m}else for(s=0;s<r.length;s++){if(f=r[s],m=f.instance,z=f.currentTarget,f=f.listener,m!==o&&i.isPropagationStopped())break e;Js(i,f,z),o=m}}}if(ui)throw e=Mo,ui=!1,Mo=null,e}function ve(e,t){var n=t[ga];n===void 0&&(n=t[ga]=new Set);var r=e+"__bubble";n.has(r)||(tu(t,e,2,!1),n.add(r))}function ua(e,t,n){var r=0;t&&(r|=4),tu(n,e,r,t)}var Ti="_reactListening"+Math.random().toString(36).slice(2);function Or(e){if(!e[Ti]){e[Ti]=!0,d.forEach(function(n){n!=="selectionchange"&&(Gd.has(n)||ua(n,!1,e),ua(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Ti]||(t[Ti]=!0,ua("selectionchange",!1,t))}}function tu(e,t,n,r){switch(Ss(t)){case 1:var i=ld;break;case 4:i=sd;break;default:i=Wo}n=i.bind(null,t,n,e),i=void 0,!Uo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function ca(e,t,n,r,i){var o=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var f=r.stateNode.containerInfo;if(f===i||f.nodeType===8&&f.parentNode===i)break;if(s===4)for(s=r.return;s!==null;){var m=s.tag;if((m===3||m===4)&&(m=s.stateNode.containerInfo,m===i||m.nodeType===8&&m.parentNode===i))return;s=s.return}for(;f!==null;){if(s=fn(f),s===null)return;if(m=s.tag,m===5||m===6){r=o=s;continue e}f=f.parentNode}}r=r.return}as(function(){var z=o,R=Ro(n),I=[];e:{var B=Ks.get(e);if(B!==void 0){var j=Zo,G=e;switch(e){case"keypress":if(xi(n)===0)break e;case"keydown":case"keyup":j=Ed;break;case"focusin":G="focus",j=Xo;break;case"focusout":G="blur",j=Xo;break;case"beforeblur":case"afterblur":j=Xo;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":j=zs;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":j=fd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":j=Td;break;case Gs:case Qs:case Zs:j=pd;break;case qs:j=Dd;break;case"scroll":j=ud;break;case"wheel":j=Nd;break;case"copy":case"cut":case"paste":j=gd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":j=As}var Z=(t&4)!==0,Te=!Z&&e==="scroll",C=Z?B!==null?B+"Capture":null:B;Z=[];for(var p=z,P;p!==null;){P=p;var H=P.stateNode;if(P.tag===5&&H!==null&&(P=H,C!==null&&(H=pr(p,C),H!=null&&Z.push(kr(p,H,P)))),Te)break;p=p.return}0<Z.length&&(B=new j(B,G,null,n,R),I.push({event:B,listeners:Z}))}}if((t&7)===0){e:{if(B=e==="mouseover"||e==="pointerover",j=e==="mouseout"||e==="pointerout",B&&n!==Bo&&(G=n.relatedTarget||n.fromElement)&&(fn(G)||G[Nt]))break e;if((j||B)&&(B=R.window===R?R:(B=R.ownerDocument)?B.defaultView||B.parentWindow:window,j?(G=n.relatedTarget||n.toElement,j=z,G=G?fn(G):null,G!==null&&(Te=cn(G),G!==Te||G.tag!==5&&G.tag!==6)&&(G=null)):(j=null,G=z),j!==G)){if(Z=zs,H="onMouseLeave",C="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(Z=As,H="onPointerLeave",C="onPointerEnter",p="pointer"),Te=j==null?B:Un(j),P=G==null?B:Un(G),B=new Z(H,p+"leave",j,n,R),B.target=Te,B.relatedTarget=P,H=null,fn(R)===z&&(Z=new Z(C,p+"enter",G,n,R),Z.target=P,Z.relatedTarget=Te,H=Z),Te=H,j&&G)t:{for(Z=j,C=G,p=0,P=Z;P;P=Fn(P))p++;for(P=0,H=C;H;H=Fn(H))P++;for(;0<p-P;)Z=Fn(Z),p--;for(;0<P-p;)C=Fn(C),P--;for(;p--;){if(Z===C||C!==null&&Z===C.alternate)break t;Z=Fn(Z),C=Fn(C)}Z=null}else Z=null;j!==null&&nu(I,B,j,Z,!1),G!==null&&Te!==null&&nu(I,Te,G,Z,!0)}}e:{if(B=z?Un(z):window,j=B.nodeName&&B.nodeName.toLowerCase(),j==="select"||j==="input"&&B.type==="file")var q=Id;else if(Rs(B))if(Is)q=Hd;else{q=Md;var K=Ud}else(j=B.nodeName)&&j.toLowerCase()==="input"&&(B.type==="checkbox"||B.type==="radio")&&(q=bd);if(q&&(q=q(e,z))){Fs(I,q,n,R);break e}K&&K(e,B,z),e==="focusout"&&(K=B._wrapperState)&&K.controlled&&B.type==="number"&&Ao(B,"number",B.value)}switch(K=z?Un(z):window,e){case"focusin":(Rs(K)||K.contentEditable==="true")&&(Bn=K,ia=z,Nr=null);break;case"focusout":Nr=ia=Bn=null;break;case"mousedown":oa=!0;break;case"contextmenu":case"mouseup":case"dragend":oa=!1,Ys(I,n,R);break;case"selectionchange":if($d)break;case"keydown":case"keyup":Ys(I,n,R)}var X;if(ea)e:{switch(e){case"compositionstart":var te="onCompositionStart";break e;case"compositionend":te="onCompositionEnd";break e;case"compositionupdate":te="onCompositionUpdate";break e}te=void 0}else kn?ks(e,n)&&(te="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(te="onCompositionStart");te&&(Ns&&n.locale!=="ko"&&(kn||te!=="onCompositionStart"?te==="onCompositionEnd"&&kn&&(X=Ps()):(Wt=R,Qo="value"in Wt?Wt.value:Wt.textContent,kn=!0)),K=zi(z,te),0<K.length&&(te=new Ds(te,e,null,n,R),I.push({event:te,listeners:K}),X?te.data=X:(X=Bs(n),X!==null&&(te.data=X)))),(X=Od?kd(e,n):Bd(e,n))&&(z=zi(z,"onBeforeInput"),0<z.length&&(R=new Ds("onBeforeInput","beforeinput",null,n,R),I.push({event:R,listeners:z}),R.data=X))}eu(I,t)})}function kr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function zi(e,t){for(var n=t+"Capture",r=[];e!==null;){var i=e,o=i.stateNode;i.tag===5&&o!==null&&(i=o,o=pr(e,n),o!=null&&r.unshift(kr(e,o,i)),o=pr(e,t),o!=null&&r.push(kr(e,o,i))),e=e.return}return r}function Fn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function nu(e,t,n,r,i){for(var o=t._reactName,s=[];n!==null&&n!==r;){var f=n,m=f.alternate,z=f.stateNode;if(m!==null&&m===r)break;f.tag===5&&z!==null&&(f=z,i?(m=pr(n,o),m!=null&&s.unshift(kr(n,m,f))):i||(m=pr(n,o),m!=null&&s.push(kr(n,m,f)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var Qd=/\r\n?/g,Zd=/\u0000|\uFFFD/g;function ru(e){return(typeof e=="string"?e:""+e).replace(Qd,`
`).replace(Zd,"")}function Di(e,t,n){if(t=ru(t),ru(e)!==t&&n)throw Error(l(425))}function Ai(){}var fa=null,da=null;function ma(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var pa=typeof setTimeout=="function"?setTimeout:void 0,qd=typeof clearTimeout=="function"?clearTimeout:void 0,iu=typeof Promise=="function"?Promise:void 0,Kd=typeof queueMicrotask=="function"?queueMicrotask:typeof iu<"u"?function(e){return iu.resolve(null).then(e).catch(Xd)}:pa;function Xd(e){setTimeout(function(){throw e})}function va(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(r===0){e.removeChild(i),Er(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=i}while(n);Er(t)}function Qt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function ou(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var In=Math.random().toString(36).slice(2),St="__reactFiber$"+In,Br="__reactProps$"+In,Nt="__reactContainer$"+In,ga="__reactEvents$"+In,Jd="__reactListeners$"+In,em="__reactHandles$"+In;function fn(e){var t=e[St];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Nt]||n[St]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ou(e);e!==null;){if(n=e[St])return n;e=ou(e)}return t}e=n,n=e.parentNode}return null}function Rr(e){return e=e[St]||e[Nt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Un(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(l(33))}function Ni(e){return e[Br]||null}var ha=[],Mn=-1;function Zt(e){return{current:e}}function ge(e){0>Mn||(e.current=ha[Mn],ha[Mn]=null,Mn--)}function de(e,t){Mn++,ha[Mn]=e.current,e.current=t}var qt={},be=Zt(qt),Qe=Zt(!1),dn=qt;function bn(e,t){var n=e.type.contextTypes;if(!n)return qt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var i={},o;for(o in n)i[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function Ze(e){return e=e.childContextTypes,e!=null}function Li(){ge(Qe),ge(be)}function au(e,t,n){if(be.current!==qt)throw Error(l(168));de(be,t),de(Qe,n)}function lu(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var i in r)if(!(i in t))throw Error(l(108,zn(e)||"Unknown",i));return Q({},n,r)}function Oi(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||qt,dn=be.current,de(be,e),de(Qe,Qe.current),!0}function su(e,t,n){var r=e.stateNode;if(!r)throw Error(l(169));n?(e=lu(e,t,dn),r.__reactInternalMemoizedMergedChildContext=e,ge(Qe),ge(be),de(be,e)):ge(Qe),de(Qe,n)}var Lt=null,ki=!1,_a=!1;function uu(e){Lt===null?Lt=[e]:Lt.push(e)}function tm(e){ki=!0,uu(e)}function Kt(){if(!_a&&Lt!==null){_a=!0;var e=0,t=ce;try{var n=Lt;for(ce=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Lt=null,ki=!1}catch(i){throw Lt!==null&&(Lt=Lt.slice(e+1)),fs(bo,Kt),i}finally{ce=t,_a=!1}}return null}var Hn=[],Vn=0,Bi=null,Ri=0,ot=[],at=0,mn=null,Ot=1,kt="";function pn(e,t){Hn[Vn++]=Ri,Hn[Vn++]=Bi,Bi=e,Ri=t}function cu(e,t,n){ot[at++]=Ot,ot[at++]=kt,ot[at++]=mn,mn=e;var r=Ot;e=kt;var i=32-pt(r)-1;r&=~(1<<i),n+=1;var o=32-pt(t)+i;if(30<o){var s=i-i%5;o=(r&(1<<s)-1).toString(32),r>>=s,i-=s,Ot=1<<32-pt(t)+i|n<<i|r,kt=o+e}else Ot=1<<o|n<<i|r,kt=e}function ya(e){e.return!==null&&(pn(e,1),cu(e,1,0))}function xa(e){for(;e===Bi;)Bi=Hn[--Vn],Hn[Vn]=null,Ri=Hn[--Vn],Hn[Vn]=null;for(;e===mn;)mn=ot[--at],ot[at]=null,kt=ot[--at],ot[at]=null,Ot=ot[--at],ot[at]=null}var nt=null,rt=null,_e=!1,gt=null;function fu(e,t){var n=ct(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function du(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,nt=e,rt=Qt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,nt=e,rt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=mn!==null?{id:Ot,overflow:kt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=ct(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,nt=e,rt=null,!0):!1;default:return!1}}function Ca(e){return(e.mode&1)!==0&&(e.flags&128)===0}function wa(e){if(_e){var t=rt;if(t){var n=t;if(!du(e,t)){if(Ca(e))throw Error(l(418));t=Qt(n.nextSibling);var r=nt;t&&du(e,t)?fu(r,n):(e.flags=e.flags&-4097|2,_e=!1,nt=e)}}else{if(Ca(e))throw Error(l(418));e.flags=e.flags&-4097|2,_e=!1,nt=e}}}function mu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;nt=e}function Fi(e){if(e!==nt)return!1;if(!_e)return mu(e),_e=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!ma(e.type,e.memoizedProps)),t&&(t=rt)){if(Ca(e))throw pu(),Error(l(418));for(;t;)fu(e,t),t=Qt(t.nextSibling)}if(mu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(l(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){rt=Qt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}rt=null}}else rt=nt?Qt(e.stateNode.nextSibling):null;return!0}function pu(){for(var e=rt;e;)e=Qt(e.nextSibling)}function jn(){rt=nt=null,_e=!1}function Ea(e){gt===null?gt=[e]:gt.push(e)}var nm=x.ReactCurrentBatchConfig;function Fr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(l(309));var r=n.stateNode}if(!r)throw Error(l(147,e));var i=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(s){var f=i.refs;s===null?delete f[o]:f[o]=s},t._stringRef=o,t)}if(typeof e!="string")throw Error(l(284));if(!n._owner)throw Error(l(290,e))}return e}function Ii(e,t){throw e=Object.prototype.toString.call(t),Error(l(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function vu(e){var t=e._init;return t(e._payload)}function gu(e){function t(C,p){if(e){var P=C.deletions;P===null?(C.deletions=[p],C.flags|=16):P.push(p)}}function n(C,p){if(!e)return null;for(;p!==null;)t(C,p),p=p.sibling;return null}function r(C,p){for(C=new Map;p!==null;)p.key!==null?C.set(p.key,p):C.set(p.index,p),p=p.sibling;return C}function i(C,p){return C=an(C,p),C.index=0,C.sibling=null,C}function o(C,p,P){return C.index=P,e?(P=C.alternate,P!==null?(P=P.index,P<p?(C.flags|=2,p):P):(C.flags|=2,p)):(C.flags|=1048576,p)}function s(C){return e&&C.alternate===null&&(C.flags|=2),C}function f(C,p,P,H){return p===null||p.tag!==6?(p=pl(P,C.mode,H),p.return=C,p):(p=i(p,P),p.return=C,p)}function m(C,p,P,H){var q=P.type;return q===M?R(C,p,P.props.children,H,P.key):p!==null&&(p.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===Ye&&vu(q)===p.type)?(H=i(p,P.props),H.ref=Fr(C,p,P),H.return=C,H):(H=lo(P.type,P.key,P.props,null,C.mode,H),H.ref=Fr(C,p,P),H.return=C,H)}function z(C,p,P,H){return p===null||p.tag!==4||p.stateNode.containerInfo!==P.containerInfo||p.stateNode.implementation!==P.implementation?(p=vl(P,C.mode,H),p.return=C,p):(p=i(p,P.children||[]),p.return=C,p)}function R(C,p,P,H,q){return p===null||p.tag!==7?(p=wn(P,C.mode,H,q),p.return=C,p):(p=i(p,P),p.return=C,p)}function I(C,p,P){if(typeof p=="string"&&p!==""||typeof p=="number")return p=pl(""+p,C.mode,P),p.return=C,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case E:return P=lo(p.type,p.key,p.props,null,C.mode,P),P.ref=Fr(C,null,p),P.return=C,P;case w:return p=vl(p,C.mode,P),p.return=C,p;case Ye:var H=p._init;return I(C,H(p._payload),P)}if(fr(p)||ee(p))return p=wn(p,C.mode,P,null),p.return=C,p;Ii(C,p)}return null}function B(C,p,P,H){var q=p!==null?p.key:null;if(typeof P=="string"&&P!==""||typeof P=="number")return q!==null?null:f(C,p,""+P,H);if(typeof P=="object"&&P!==null){switch(P.$$typeof){case E:return P.key===q?m(C,p,P,H):null;case w:return P.key===q?z(C,p,P,H):null;case Ye:return q=P._init,B(C,p,q(P._payload),H)}if(fr(P)||ee(P))return q!==null?null:R(C,p,P,H,null);Ii(C,P)}return null}function j(C,p,P,H,q){if(typeof H=="string"&&H!==""||typeof H=="number")return C=C.get(P)||null,f(p,C,""+H,q);if(typeof H=="object"&&H!==null){switch(H.$$typeof){case E:return C=C.get(H.key===null?P:H.key)||null,m(p,C,H,q);case w:return C=C.get(H.key===null?P:H.key)||null,z(p,C,H,q);case Ye:var K=H._init;return j(C,p,P,K(H._payload),q)}if(fr(H)||ee(H))return C=C.get(P)||null,R(p,C,H,q,null);Ii(p,H)}return null}function G(C,p,P,H){for(var q=null,K=null,X=p,te=p=0,Be=null;X!==null&&te<P.length;te++){X.index>te?(Be=X,X=null):Be=X.sibling;var le=B(C,X,P[te],H);if(le===null){X===null&&(X=Be);break}e&&X&&le.alternate===null&&t(C,X),p=o(le,p,te),K===null?q=le:K.sibling=le,K=le,X=Be}if(te===P.length)return n(C,X),_e&&pn(C,te),q;if(X===null){for(;te<P.length;te++)X=I(C,P[te],H),X!==null&&(p=o(X,p,te),K===null?q=X:K.sibling=X,K=X);return _e&&pn(C,te),q}for(X=r(C,X);te<P.length;te++)Be=j(X,C,te,P[te],H),Be!==null&&(e&&Be.alternate!==null&&X.delete(Be.key===null?te:Be.key),p=o(Be,p,te),K===null?q=Be:K.sibling=Be,K=Be);return e&&X.forEach(function(ln){return t(C,ln)}),_e&&pn(C,te),q}function Z(C,p,P,H){var q=ee(P);if(typeof q!="function")throw Error(l(150));if(P=q.call(P),P==null)throw Error(l(151));for(var K=q=null,X=p,te=p=0,Be=null,le=P.next();X!==null&&!le.done;te++,le=P.next()){X.index>te?(Be=X,X=null):Be=X.sibling;var ln=B(C,X,le.value,H);if(ln===null){X===null&&(X=Be);break}e&&X&&ln.alternate===null&&t(C,X),p=o(ln,p,te),K===null?q=ln:K.sibling=ln,K=ln,X=Be}if(le.done)return n(C,X),_e&&pn(C,te),q;if(X===null){for(;!le.done;te++,le=P.next())le=I(C,le.value,H),le!==null&&(p=o(le,p,te),K===null?q=le:K.sibling=le,K=le);return _e&&pn(C,te),q}for(X=r(C,X);!le.done;te++,le=P.next())le=j(X,C,te,le.value,H),le!==null&&(e&&le.alternate!==null&&X.delete(le.key===null?te:le.key),p=o(le,p,te),K===null?q=le:K.sibling=le,K=le);return e&&X.forEach(function(Rm){return t(C,Rm)}),_e&&pn(C,te),q}function Te(C,p,P,H){if(typeof P=="object"&&P!==null&&P.type===M&&P.key===null&&(P=P.props.children),typeof P=="object"&&P!==null){switch(P.$$typeof){case E:e:{for(var q=P.key,K=p;K!==null;){if(K.key===q){if(q=P.type,q===M){if(K.tag===7){n(C,K.sibling),p=i(K,P.props.children),p.return=C,C=p;break e}}else if(K.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===Ye&&vu(q)===K.type){n(C,K.sibling),p=i(K,P.props),p.ref=Fr(C,K,P),p.return=C,C=p;break e}n(C,K);break}else t(C,K);K=K.sibling}P.type===M?(p=wn(P.props.children,C.mode,H,P.key),p.return=C,C=p):(H=lo(P.type,P.key,P.props,null,C.mode,H),H.ref=Fr(C,p,P),H.return=C,C=H)}return s(C);case w:e:{for(K=P.key;p!==null;){if(p.key===K)if(p.tag===4&&p.stateNode.containerInfo===P.containerInfo&&p.stateNode.implementation===P.implementation){n(C,p.sibling),p=i(p,P.children||[]),p.return=C,C=p;break e}else{n(C,p);break}else t(C,p);p=p.sibling}p=vl(P,C.mode,H),p.return=C,C=p}return s(C);case Ye:return K=P._init,Te(C,p,K(P._payload),H)}if(fr(P))return G(C,p,P,H);if(ee(P))return Z(C,p,P,H);Ii(C,P)}return typeof P=="string"&&P!==""||typeof P=="number"?(P=""+P,p!==null&&p.tag===6?(n(C,p.sibling),p=i(p,P),p.return=C,C=p):(n(C,p),p=pl(P,C.mode,H),p.return=C,C=p),s(C)):n(C,p)}return Te}var $n=gu(!0),hu=gu(!1),Ui=Zt(null),Mi=null,Yn=null,Sa=null;function Pa(){Sa=Yn=Mi=null}function Ta(e){var t=Ui.current;ge(Ui),e._currentValue=t}function za(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Wn(e,t){Mi=e,Sa=Yn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(qe=!0),e.firstContext=null)}function lt(e){var t=e._currentValue;if(Sa!==e)if(e={context:e,memoizedValue:t,next:null},Yn===null){if(Mi===null)throw Error(l(308));Yn=e,Mi.dependencies={lanes:0,firstContext:e}}else Yn=Yn.next=e;return t}var vn=null;function Da(e){vn===null?vn=[e]:vn.push(e)}function _u(e,t,n,r){var i=t.interleaved;return i===null?(n.next=n,Da(t)):(n.next=i.next,i.next=n),t.interleaved=n,Bt(e,r)}function Bt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Xt=!1;function Aa(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function yu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Rt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Jt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(ae&2)!==0){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,Bt(e,n)}return i=r.interleaved,i===null?(t.next=t,Da(r)):(t.next=i.next,i.next=t),r.interleaved=t,Bt(e,n)}function bi(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,jo(e,n)}}function xu(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?i=o=s:o=o.next=s,n=n.next}while(n!==null);o===null?i=o=t:o=o.next=t}else i=o=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Hi(e,t,n,r){var i=e.updateQueue;Xt=!1;var o=i.firstBaseUpdate,s=i.lastBaseUpdate,f=i.shared.pending;if(f!==null){i.shared.pending=null;var m=f,z=m.next;m.next=null,s===null?o=z:s.next=z,s=m;var R=e.alternate;R!==null&&(R=R.updateQueue,f=R.lastBaseUpdate,f!==s&&(f===null?R.firstBaseUpdate=z:f.next=z,R.lastBaseUpdate=m))}if(o!==null){var I=i.baseState;s=0,R=z=m=null,f=o;do{var B=f.lane,j=f.eventTime;if((r&B)===B){R!==null&&(R=R.next={eventTime:j,lane:0,tag:f.tag,payload:f.payload,callback:f.callback,next:null});e:{var G=e,Z=f;switch(B=t,j=n,Z.tag){case 1:if(G=Z.payload,typeof G=="function"){I=G.call(j,I,B);break e}I=G;break e;case 3:G.flags=G.flags&-65537|128;case 0:if(G=Z.payload,B=typeof G=="function"?G.call(j,I,B):G,B==null)break e;I=Q({},I,B);break e;case 2:Xt=!0}}f.callback!==null&&f.lane!==0&&(e.flags|=64,B=i.effects,B===null?i.effects=[f]:B.push(f))}else j={eventTime:j,lane:B,tag:f.tag,payload:f.payload,callback:f.callback,next:null},R===null?(z=R=j,m=I):R=R.next=j,s|=B;if(f=f.next,f===null){if(f=i.shared.pending,f===null)break;B=f,f=B.next,B.next=null,i.lastBaseUpdate=B,i.shared.pending=null}}while(!0);if(R===null&&(m=I),i.baseState=m,i.firstBaseUpdate=z,i.lastBaseUpdate=R,t=i.shared.interleaved,t!==null){i=t;do s|=i.lane,i=i.next;while(i!==t)}else o===null&&(i.shared.lanes=0);_n|=s,e.lanes=s,e.memoizedState=I}}function Cu(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],i=r.callback;if(i!==null){if(r.callback=null,r=n,typeof i!="function")throw Error(l(191,i));i.call(r)}}}var Ir={},Pt=Zt(Ir),Ur=Zt(Ir),Mr=Zt(Ir);function gn(e){if(e===Ir)throw Error(l(174));return e}function Na(e,t){switch(de(Mr,t),de(Ur,e),de(Pt,Ir),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Lo(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Lo(t,e)}ge(Pt),de(Pt,t)}function Gn(){ge(Pt),ge(Ur),ge(Mr)}function wu(e){gn(Mr.current);var t=gn(Pt.current),n=Lo(t,e.type);t!==n&&(de(Ur,e),de(Pt,n))}function La(e){Ur.current===e&&(ge(Pt),ge(Ur))}var ye=Zt(0);function Vi(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Oa=[];function ka(){for(var e=0;e<Oa.length;e++)Oa[e]._workInProgressVersionPrimary=null;Oa.length=0}var ji=x.ReactCurrentDispatcher,Ba=x.ReactCurrentBatchConfig,hn=0,xe=null,Ae=null,Oe=null,$i=!1,br=!1,Hr=0,rm=0;function He(){throw Error(l(321))}function Ra(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!vt(e[n],t[n]))return!1;return!0}function Fa(e,t,n,r,i,o){if(hn=o,xe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ji.current=e===null||e.memoizedState===null?lm:sm,e=n(r,i),br){o=0;do{if(br=!1,Hr=0,25<=o)throw Error(l(301));o+=1,Oe=Ae=null,t.updateQueue=null,ji.current=um,e=n(r,i)}while(br)}if(ji.current=Gi,t=Ae!==null&&Ae.next!==null,hn=0,Oe=Ae=xe=null,$i=!1,t)throw Error(l(300));return e}function Ia(){var e=Hr!==0;return Hr=0,e}function Tt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Oe===null?xe.memoizedState=Oe=e:Oe=Oe.next=e,Oe}function st(){if(Ae===null){var e=xe.alternate;e=e!==null?e.memoizedState:null}else e=Ae.next;var t=Oe===null?xe.memoizedState:Oe.next;if(t!==null)Oe=t,Ae=e;else{if(e===null)throw Error(l(310));Ae=e,e={memoizedState:Ae.memoizedState,baseState:Ae.baseState,baseQueue:Ae.baseQueue,queue:Ae.queue,next:null},Oe===null?xe.memoizedState=Oe=e:Oe=Oe.next=e}return Oe}function Vr(e,t){return typeof t=="function"?t(e):t}function Ua(e){var t=st(),n=t.queue;if(n===null)throw Error(l(311));n.lastRenderedReducer=e;var r=Ae,i=r.baseQueue,o=n.pending;if(o!==null){if(i!==null){var s=i.next;i.next=o.next,o.next=s}r.baseQueue=i=o,n.pending=null}if(i!==null){o=i.next,r=r.baseState;var f=s=null,m=null,z=o;do{var R=z.lane;if((hn&R)===R)m!==null&&(m=m.next={lane:0,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null}),r=z.hasEagerState?z.eagerState:e(r,z.action);else{var I={lane:R,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null};m===null?(f=m=I,s=r):m=m.next=I,xe.lanes|=R,_n|=R}z=z.next}while(z!==null&&z!==o);m===null?s=r:m.next=f,vt(r,t.memoizedState)||(qe=!0),t.memoizedState=r,t.baseState=s,t.baseQueue=m,n.lastRenderedState=r}if(e=n.interleaved,e!==null){i=e;do o=i.lane,xe.lanes|=o,_n|=o,i=i.next;while(i!==e)}else i===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Ma(e){var t=st(),n=t.queue;if(n===null)throw Error(l(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,o=t.memoizedState;if(i!==null){n.pending=null;var s=i=i.next;do o=e(o,s.action),s=s.next;while(s!==i);vt(o,t.memoizedState)||(qe=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Eu(){}function Su(e,t){var n=xe,r=st(),i=t(),o=!vt(r.memoizedState,i);if(o&&(r.memoizedState=i,qe=!0),r=r.queue,ba(zu.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||Oe!==null&&Oe.memoizedState.tag&1){if(n.flags|=2048,jr(9,Tu.bind(null,n,r,i,t),void 0,null),ke===null)throw Error(l(349));(hn&30)!==0||Pu(n,t,i)}return i}function Pu(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=xe.updateQueue,t===null?(t={lastEffect:null,stores:null},xe.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Tu(e,t,n,r){t.value=n,t.getSnapshot=r,Du(t)&&Au(e)}function zu(e,t,n){return n(function(){Du(t)&&Au(e)})}function Du(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!vt(e,n)}catch{return!0}}function Au(e){var t=Bt(e,1);t!==null&&xt(t,e,1,-1)}function Nu(e){var t=Tt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Vr,lastRenderedState:e},t.queue=e,e=e.dispatch=am.bind(null,xe,e),[t.memoizedState,e]}function jr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=xe.updateQueue,t===null?(t={lastEffect:null,stores:null},xe.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Lu(){return st().memoizedState}function Yi(e,t,n,r){var i=Tt();xe.flags|=e,i.memoizedState=jr(1|t,n,void 0,r===void 0?null:r)}function Wi(e,t,n,r){var i=st();r=r===void 0?null:r;var o=void 0;if(Ae!==null){var s=Ae.memoizedState;if(o=s.destroy,r!==null&&Ra(r,s.deps)){i.memoizedState=jr(t,n,o,r);return}}xe.flags|=e,i.memoizedState=jr(1|t,n,o,r)}function Ou(e,t){return Yi(8390656,8,e,t)}function ba(e,t){return Wi(2048,8,e,t)}function ku(e,t){return Wi(4,2,e,t)}function Bu(e,t){return Wi(4,4,e,t)}function Ru(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Fu(e,t,n){return n=n!=null?n.concat([e]):null,Wi(4,4,Ru.bind(null,t,e),n)}function Ha(){}function Iu(e,t){var n=st();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ra(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Uu(e,t){var n=st();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ra(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Mu(e,t,n){return(hn&21)===0?(e.baseState&&(e.baseState=!1,qe=!0),e.memoizedState=n):(vt(n,t)||(n=vs(),xe.lanes|=n,_n|=n,e.baseState=!0),t)}function im(e,t){var n=ce;ce=n!==0&&4>n?n:4,e(!0);var r=Ba.transition;Ba.transition={};try{e(!1),t()}finally{ce=n,Ba.transition=r}}function bu(){return st().memoizedState}function om(e,t,n){var r=rn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Hu(e))Vu(t,n);else if(n=_u(e,t,n,r),n!==null){var i=Ge();xt(n,e,r,i),ju(n,t,r)}}function am(e,t,n){var r=rn(e),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Hu(e))Vu(t,i);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var s=t.lastRenderedState,f=o(s,n);if(i.hasEagerState=!0,i.eagerState=f,vt(f,s)){var m=t.interleaved;m===null?(i.next=i,Da(t)):(i.next=m.next,m.next=i),t.interleaved=i;return}}catch{}finally{}n=_u(e,t,i,r),n!==null&&(i=Ge(),xt(n,e,r,i),ju(n,t,r))}}function Hu(e){var t=e.alternate;return e===xe||t!==null&&t===xe}function Vu(e,t){br=$i=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function ju(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,jo(e,n)}}var Gi={readContext:lt,useCallback:He,useContext:He,useEffect:He,useImperativeHandle:He,useInsertionEffect:He,useLayoutEffect:He,useMemo:He,useReducer:He,useRef:He,useState:He,useDebugValue:He,useDeferredValue:He,useTransition:He,useMutableSource:He,useSyncExternalStore:He,useId:He,unstable_isNewReconciler:!1},lm={readContext:lt,useCallback:function(e,t){return Tt().memoizedState=[e,t===void 0?null:t],e},useContext:lt,useEffect:Ou,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Yi(4194308,4,Ru.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Yi(4194308,4,e,t)},useInsertionEffect:function(e,t){return Yi(4,2,e,t)},useMemo:function(e,t){var n=Tt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Tt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=om.bind(null,xe,e),[r.memoizedState,e]},useRef:function(e){var t=Tt();return e={current:e},t.memoizedState=e},useState:Nu,useDebugValue:Ha,useDeferredValue:function(e){return Tt().memoizedState=e},useTransition:function(){var e=Nu(!1),t=e[0];return e=im.bind(null,e[1]),Tt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=xe,i=Tt();if(_e){if(n===void 0)throw Error(l(407));n=n()}else{if(n=t(),ke===null)throw Error(l(349));(hn&30)!==0||Pu(r,t,n)}i.memoizedState=n;var o={value:n,getSnapshot:t};return i.queue=o,Ou(zu.bind(null,r,o,e),[e]),r.flags|=2048,jr(9,Tu.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=Tt(),t=ke.identifierPrefix;if(_e){var n=kt,r=Ot;n=(r&~(1<<32-pt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Hr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=rm++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},sm={readContext:lt,useCallback:Iu,useContext:lt,useEffect:ba,useImperativeHandle:Fu,useInsertionEffect:ku,useLayoutEffect:Bu,useMemo:Uu,useReducer:Ua,useRef:Lu,useState:function(){return Ua(Vr)},useDebugValue:Ha,useDeferredValue:function(e){var t=st();return Mu(t,Ae.memoizedState,e)},useTransition:function(){var e=Ua(Vr)[0],t=st().memoizedState;return[e,t]},useMutableSource:Eu,useSyncExternalStore:Su,useId:bu,unstable_isNewReconciler:!1},um={readContext:lt,useCallback:Iu,useContext:lt,useEffect:ba,useImperativeHandle:Fu,useInsertionEffect:ku,useLayoutEffect:Bu,useMemo:Uu,useReducer:Ma,useRef:Lu,useState:function(){return Ma(Vr)},useDebugValue:Ha,useDeferredValue:function(e){var t=st();return Ae===null?t.memoizedState=e:Mu(t,Ae.memoizedState,e)},useTransition:function(){var e=Ma(Vr)[0],t=st().memoizedState;return[e,t]},useMutableSource:Eu,useSyncExternalStore:Su,useId:bu,unstable_isNewReconciler:!1};function ht(e,t){if(e&&e.defaultProps){t=Q({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Va(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:Q({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Qi={isMounted:function(e){return(e=e._reactInternals)?cn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Ge(),i=rn(e),o=Rt(r,i);o.payload=t,n!=null&&(o.callback=n),t=Jt(e,o,i),t!==null&&(xt(t,e,i,r),bi(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Ge(),i=rn(e),o=Rt(r,i);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=Jt(e,o,i),t!==null&&(xt(t,e,i,r),bi(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ge(),r=rn(e),i=Rt(n,r);i.tag=2,t!=null&&(i.callback=t),t=Jt(e,i,r),t!==null&&(xt(t,e,r,n),bi(t,e,r))}};function $u(e,t,n,r,i,o,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,s):t.prototype&&t.prototype.isPureReactComponent?!Ar(n,r)||!Ar(i,o):!0}function Yu(e,t,n){var r=!1,i=qt,o=t.contextType;return typeof o=="object"&&o!==null?o=lt(o):(i=Ze(t)?dn:be.current,r=t.contextTypes,o=(r=r!=null)?bn(e,i):qt),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Qi,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=o),t}function Wu(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Qi.enqueueReplaceState(t,t.state,null)}function ja(e,t,n,r){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},Aa(e);var o=t.contextType;typeof o=="object"&&o!==null?i.context=lt(o):(o=Ze(t)?dn:be.current,i.context=bn(e,o)),i.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(Va(e,t,o,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(t=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),t!==i.state&&Qi.enqueueReplaceState(i,i.state,null),Hi(e,n,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function Qn(e,t){try{var n="",r=t;do n+=cr(r),r=r.return;while(r);var i=n}catch(o){i=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:i,digest:null}}function $a(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Ya(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var cm=typeof WeakMap=="function"?WeakMap:Map;function Gu(e,t,n){n=Rt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){to||(to=!0,al=r),Ya(e,t)},n}function Qu(e,t,n){n=Rt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=t.value;n.payload=function(){return r(i)},n.callback=function(){Ya(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){Ya(e,t),typeof r!="function"&&(tn===null?tn=new Set([this]):tn.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),n}function Zu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new cm;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(i.add(n),e=Sm.bind(null,e,t,n),t.then(e,e))}function qu(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Ku(e,t,n,r,i){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Rt(-1,1),t.tag=2,Jt(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=i,e)}var fm=x.ReactCurrentOwner,qe=!1;function We(e,t,n,r){t.child=e===null?hu(t,null,n,r):$n(t,e.child,n,r)}function Xu(e,t,n,r,i){n=n.render;var o=t.ref;return Wn(t,i),r=Fa(e,t,n,r,o,i),n=Ia(),e!==null&&!qe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Ft(e,t,i)):(_e&&n&&ya(t),t.flags|=1,We(e,t,r,i),t.child)}function Ju(e,t,n,r,i){if(e===null){var o=n.type;return typeof o=="function"&&!ml(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,ec(e,t,o,r,i)):(e=lo(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,(e.lanes&i)===0){var s=o.memoizedProps;if(n=n.compare,n=n!==null?n:Ar,n(s,r)&&e.ref===t.ref)return Ft(e,t,i)}return t.flags|=1,e=an(o,r),e.ref=t.ref,e.return=t,t.child=e}function ec(e,t,n,r,i){if(e!==null){var o=e.memoizedProps;if(Ar(o,r)&&e.ref===t.ref)if(qe=!1,t.pendingProps=r=o,(e.lanes&i)!==0)(e.flags&131072)!==0&&(qe=!0);else return t.lanes=e.lanes,Ft(e,t,i)}return Wa(e,t,n,r,i)}function tc(e,t,n){var r=t.pendingProps,i=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},de(qn,it),it|=n;else{if((n&1073741824)===0)return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,de(qn,it),it|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,de(qn,it),it|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,de(qn,it),it|=r;return We(e,t,i,n),t.child}function nc(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Wa(e,t,n,r,i){var o=Ze(n)?dn:be.current;return o=bn(t,o),Wn(t,i),n=Fa(e,t,n,r,o,i),r=Ia(),e!==null&&!qe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Ft(e,t,i)):(_e&&r&&ya(t),t.flags|=1,We(e,t,n,i),t.child)}function rc(e,t,n,r,i){if(Ze(n)){var o=!0;Oi(t)}else o=!1;if(Wn(t,i),t.stateNode===null)qi(e,t),Yu(t,n,r),ja(t,n,r,i),r=!0;else if(e===null){var s=t.stateNode,f=t.memoizedProps;s.props=f;var m=s.context,z=n.contextType;typeof z=="object"&&z!==null?z=lt(z):(z=Ze(n)?dn:be.current,z=bn(t,z));var R=n.getDerivedStateFromProps,I=typeof R=="function"||typeof s.getSnapshotBeforeUpdate=="function";I||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(f!==r||m!==z)&&Wu(t,s,r,z),Xt=!1;var B=t.memoizedState;s.state=B,Hi(t,r,s,i),m=t.memoizedState,f!==r||B!==m||Qe.current||Xt?(typeof R=="function"&&(Va(t,n,R,r),m=t.memoizedState),(f=Xt||$u(t,n,f,r,B,m,z))?(I||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=m),s.props=r,s.state=m,s.context=z,r=f):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{s=t.stateNode,yu(e,t),f=t.memoizedProps,z=t.type===t.elementType?f:ht(t.type,f),s.props=z,I=t.pendingProps,B=s.context,m=n.contextType,typeof m=="object"&&m!==null?m=lt(m):(m=Ze(n)?dn:be.current,m=bn(t,m));var j=n.getDerivedStateFromProps;(R=typeof j=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(f!==I||B!==m)&&Wu(t,s,r,m),Xt=!1,B=t.memoizedState,s.state=B,Hi(t,r,s,i);var G=t.memoizedState;f!==I||B!==G||Qe.current||Xt?(typeof j=="function"&&(Va(t,n,j,r),G=t.memoizedState),(z=Xt||$u(t,n,z,r,B,G,m)||!1)?(R||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(r,G,m),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(r,G,m)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||f===e.memoizedProps&&B===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&B===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=G),s.props=r,s.state=G,s.context=m,r=z):(typeof s.componentDidUpdate!="function"||f===e.memoizedProps&&B===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&B===e.memoizedState||(t.flags|=1024),r=!1)}return Ga(e,t,n,r,o,i)}function Ga(e,t,n,r,i,o){nc(e,t);var s=(t.flags&128)!==0;if(!r&&!s)return i&&su(t,n,!1),Ft(e,t,o);r=t.stateNode,fm.current=t;var f=s&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&s?(t.child=$n(t,e.child,null,o),t.child=$n(t,null,f,o)):We(e,t,f,o),t.memoizedState=r.state,i&&su(t,n,!0),t.child}function ic(e){var t=e.stateNode;t.pendingContext?au(e,t.pendingContext,t.pendingContext!==t.context):t.context&&au(e,t.context,!1),Na(e,t.containerInfo)}function oc(e,t,n,r,i){return jn(),Ea(i),t.flags|=256,We(e,t,n,r),t.child}var Qa={dehydrated:null,treeContext:null,retryLane:0};function Za(e){return{baseLanes:e,cachePool:null,transitions:null}}function ac(e,t,n){var r=t.pendingProps,i=ye.current,o=!1,s=(t.flags&128)!==0,f;if((f=s)||(f=e!==null&&e.memoizedState===null?!1:(i&2)!==0),f?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),de(ye,i&1),e===null)return wa(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(s=r.children,e=r.fallback,o?(r=t.mode,o=t.child,s={mode:"hidden",children:s},(r&1)===0&&o!==null?(o.childLanes=0,o.pendingProps=s):o=so(s,r,0,null),e=wn(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=Za(n),t.memoizedState=Qa,e):qa(t,s));if(i=e.memoizedState,i!==null&&(f=i.dehydrated,f!==null))return dm(e,t,s,r,f,i,n);if(o){o=r.fallback,s=t.mode,i=e.child,f=i.sibling;var m={mode:"hidden",children:r.children};return(s&1)===0&&t.child!==i?(r=t.child,r.childLanes=0,r.pendingProps=m,t.deletions=null):(r=an(i,m),r.subtreeFlags=i.subtreeFlags&14680064),f!==null?o=an(f,o):(o=wn(o,s,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,s=e.child.memoizedState,s=s===null?Za(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},o.memoizedState=s,o.childLanes=e.childLanes&~n,t.memoizedState=Qa,r}return o=e.child,e=o.sibling,r=an(o,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function qa(e,t){return t=so({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Zi(e,t,n,r){return r!==null&&Ea(r),$n(t,e.child,null,n),e=qa(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function dm(e,t,n,r,i,o,s){if(n)return t.flags&256?(t.flags&=-257,r=$a(Error(l(422))),Zi(e,t,s,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,i=t.mode,r=so({mode:"visible",children:r.children},i,0,null),o=wn(o,i,s,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,(t.mode&1)!==0&&$n(t,e.child,null,s),t.child.memoizedState=Za(s),t.memoizedState=Qa,o);if((t.mode&1)===0)return Zi(e,t,s,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var f=r.dgst;return r=f,o=Error(l(419)),r=$a(o,r,void 0),Zi(e,t,s,r)}if(f=(s&e.childLanes)!==0,qe||f){if(r=ke,r!==null){switch(s&-s){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=(i&(r.suspendedLanes|s))!==0?0:i,i!==0&&i!==o.retryLane&&(o.retryLane=i,Bt(e,i),xt(r,e,i,-1))}return dl(),r=$a(Error(l(421))),Zi(e,t,s,r)}return i.data==="$?"?(t.flags|=128,t.child=e.child,t=Pm.bind(null,e),i._reactRetry=t,null):(e=o.treeContext,rt=Qt(i.nextSibling),nt=t,_e=!0,gt=null,e!==null&&(ot[at++]=Ot,ot[at++]=kt,ot[at++]=mn,Ot=e.id,kt=e.overflow,mn=t),t=qa(t,r.children),t.flags|=4096,t)}function lc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),za(e.return,t,n)}function Ka(e,t,n,r,i){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i)}function sc(e,t,n){var r=t.pendingProps,i=r.revealOrder,o=r.tail;if(We(e,t,r.children,n),r=ye.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&lc(e,n,t);else if(e.tag===19)lc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(de(ye,r),(t.mode&1)===0)t.memoizedState=null;else switch(i){case"forwards":for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&Vi(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Ka(t,!1,i,n,o);break;case"backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Vi(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Ka(t,!0,n,null,o);break;case"together":Ka(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function qi(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Ft(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),_n|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(l(153));if(t.child!==null){for(e=t.child,n=an(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=an(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function mm(e,t,n){switch(t.tag){case 3:ic(t),jn();break;case 5:wu(t);break;case 1:Ze(t.type)&&Oi(t);break;case 4:Na(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,i=t.memoizedProps.value;de(Ui,r._currentValue),r._currentValue=i;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(de(ye,ye.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?ac(e,t,n):(de(ye,ye.current&1),e=Ft(e,t,n),e!==null?e.sibling:null);de(ye,ye.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return sc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),de(ye,ye.current),r)break;return null;case 22:case 23:return t.lanes=0,tc(e,t,n)}return Ft(e,t,n)}var uc,Xa,cc,fc;uc=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},Xa=function(){},cc=function(e,t,n,r){var i=e.memoizedProps;if(i!==r){e=t.stateNode,gn(Pt.current);var o=null;switch(n){case"input":i=zo(e,i),r=zo(e,r),o=[];break;case"select":i=Q({},i,{value:void 0}),r=Q({},r,{value:void 0}),o=[];break;case"textarea":i=No(e,i),r=No(e,r),o=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Ai)}Oo(n,r);var s;n=null;for(z in i)if(!r.hasOwnProperty(z)&&i.hasOwnProperty(z)&&i[z]!=null)if(z==="style"){var f=i[z];for(s in f)f.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else z!=="dangerouslySetInnerHTML"&&z!=="children"&&z!=="suppressContentEditableWarning"&&z!=="suppressHydrationWarning"&&z!=="autoFocus"&&(h.hasOwnProperty(z)?o||(o=[]):(o=o||[]).push(z,null));for(z in r){var m=r[z];if(f=i!=null?i[z]:void 0,r.hasOwnProperty(z)&&m!==f&&(m!=null||f!=null))if(z==="style")if(f){for(s in f)!f.hasOwnProperty(s)||m&&m.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in m)m.hasOwnProperty(s)&&f[s]!==m[s]&&(n||(n={}),n[s]=m[s])}else n||(o||(o=[]),o.push(z,n)),n=m;else z==="dangerouslySetInnerHTML"?(m=m?m.__html:void 0,f=f?f.__html:void 0,m!=null&&f!==m&&(o=o||[]).push(z,m)):z==="children"?typeof m!="string"&&typeof m!="number"||(o=o||[]).push(z,""+m):z!=="suppressContentEditableWarning"&&z!=="suppressHydrationWarning"&&(h.hasOwnProperty(z)?(m!=null&&z==="onScroll"&&ve("scroll",e),o||f===m||(o=[])):(o=o||[]).push(z,m))}n&&(o=o||[]).push("style",n);var z=o;(t.updateQueue=z)&&(t.flags|=4)}},fc=function(e,t,n,r){n!==r&&(t.flags|=4)};function $r(e,t){if(!_e)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Ve(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function pm(e,t,n){var r=t.pendingProps;switch(xa(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ve(t),null;case 1:return Ze(t.type)&&Li(),Ve(t),null;case 3:return r=t.stateNode,Gn(),ge(Qe),ge(be),ka(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Fi(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,gt!==null&&(ul(gt),gt=null))),Xa(e,t),Ve(t),null;case 5:La(t);var i=gn(Mr.current);if(n=t.type,e!==null&&t.stateNode!=null)cc(e,t,n,r,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(l(166));return Ve(t),null}if(e=gn(Pt.current),Fi(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[St]=t,r[Br]=o,e=(t.mode&1)!==0,n){case"dialog":ve("cancel",r),ve("close",r);break;case"iframe":case"object":case"embed":ve("load",r);break;case"video":case"audio":for(i=0;i<Lr.length;i++)ve(Lr[i],r);break;case"source":ve("error",r);break;case"img":case"image":case"link":ve("error",r),ve("load",r);break;case"details":ve("toggle",r);break;case"input":Yl(r,o),ve("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},ve("invalid",r);break;case"textarea":Ql(r,o),ve("invalid",r)}Oo(n,o),i=null;for(var s in o)if(o.hasOwnProperty(s)){var f=o[s];s==="children"?typeof f=="string"?r.textContent!==f&&(o.suppressHydrationWarning!==!0&&Di(r.textContent,f,e),i=["children",f]):typeof f=="number"&&r.textContent!==""+f&&(o.suppressHydrationWarning!==!0&&Di(r.textContent,f,e),i=["children",""+f]):h.hasOwnProperty(s)&&f!=null&&s==="onScroll"&&ve("scroll",r)}switch(n){case"input":oi(r),Gl(r,o,!0);break;case"textarea":oi(r),ql(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=Ai)}r=i,t.updateQueue=r,r!==null&&(t.flags|=4)}else{s=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Kl(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=s.createElement(n,{is:r.is}):(e=s.createElement(n),n==="select"&&(s=e,r.multiple?s.multiple=!0:r.size&&(s.size=r.size))):e=s.createElementNS(e,n),e[St]=t,e[Br]=r,uc(e,t,!1,!1),t.stateNode=e;e:{switch(s=ko(n,r),n){case"dialog":ve("cancel",e),ve("close",e),i=r;break;case"iframe":case"object":case"embed":ve("load",e),i=r;break;case"video":case"audio":for(i=0;i<Lr.length;i++)ve(Lr[i],e);i=r;break;case"source":ve("error",e),i=r;break;case"img":case"image":case"link":ve("error",e),ve("load",e),i=r;break;case"details":ve("toggle",e),i=r;break;case"input":Yl(e,r),i=zo(e,r),ve("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=Q({},r,{value:void 0}),ve("invalid",e);break;case"textarea":Ql(e,r),i=No(e,r),ve("invalid",e);break;default:i=r}Oo(n,i),f=i;for(o in f)if(f.hasOwnProperty(o)){var m=f[o];o==="style"?es(e,m):o==="dangerouslySetInnerHTML"?(m=m?m.__html:void 0,m!=null&&Xl(e,m)):o==="children"?typeof m=="string"?(n!=="textarea"||m!=="")&&dr(e,m):typeof m=="number"&&dr(e,""+m):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(h.hasOwnProperty(o)?m!=null&&o==="onScroll"&&ve("scroll",e):m!=null&&v(e,o,m,s))}switch(n){case"input":oi(e),Gl(e,r,!1);break;case"textarea":oi(e),ql(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Ht(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?Dn(e,!!r.multiple,o,!1):r.defaultValue!=null&&Dn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=Ai)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ve(t),null;case 6:if(e&&t.stateNode!=null)fc(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(l(166));if(n=gn(Mr.current),gn(Pt.current),Fi(t)){if(r=t.stateNode,n=t.memoizedProps,r[St]=t,(o=r.nodeValue!==n)&&(e=nt,e!==null))switch(e.tag){case 3:Di(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Di(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[St]=t,t.stateNode=r}return Ve(t),null;case 13:if(ge(ye),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(_e&&rt!==null&&(t.mode&1)!==0&&(t.flags&128)===0)pu(),jn(),t.flags|=98560,o=!1;else if(o=Fi(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(l(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(l(317));o[St]=t}else jn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ve(t),o=!1}else gt!==null&&(ul(gt),gt=null),o=!0;if(!o)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(ye.current&1)!==0?Ne===0&&(Ne=3):dl())),t.updateQueue!==null&&(t.flags|=4),Ve(t),null);case 4:return Gn(),Xa(e,t),e===null&&Or(t.stateNode.containerInfo),Ve(t),null;case 10:return Ta(t.type._context),Ve(t),null;case 17:return Ze(t.type)&&Li(),Ve(t),null;case 19:if(ge(ye),o=t.memoizedState,o===null)return Ve(t),null;if(r=(t.flags&128)!==0,s=o.rendering,s===null)if(r)$r(o,!1);else{if(Ne!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(s=Vi(e),s!==null){for(t.flags|=128,$r(o,!1),r=s.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,s=o.alternate,s===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=s.childLanes,o.lanes=s.lanes,o.child=s.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=s.memoizedProps,o.memoizedState=s.memoizedState,o.updateQueue=s.updateQueue,o.type=s.type,e=s.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return de(ye,ye.current&1|2),t.child}e=e.sibling}o.tail!==null&&Pe()>Kn&&(t.flags|=128,r=!0,$r(o,!1),t.lanes=4194304)}else{if(!r)if(e=Vi(s),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),$r(o,!0),o.tail===null&&o.tailMode==="hidden"&&!s.alternate&&!_e)return Ve(t),null}else 2*Pe()-o.renderingStartTime>Kn&&n!==1073741824&&(t.flags|=128,r=!0,$r(o,!1),t.lanes=4194304);o.isBackwards?(s.sibling=t.child,t.child=s):(n=o.last,n!==null?n.sibling=s:t.child=s,o.last=s)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=Pe(),t.sibling=null,n=ye.current,de(ye,r?n&1|2:n&1),t):(Ve(t),null);case 22:case 23:return fl(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(it&1073741824)!==0&&(Ve(t),t.subtreeFlags&6&&(t.flags|=8192)):Ve(t),null;case 24:return null;case 25:return null}throw Error(l(156,t.tag))}function vm(e,t){switch(xa(t),t.tag){case 1:return Ze(t.type)&&Li(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Gn(),ge(Qe),ge(be),ka(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return La(t),null;case 13:if(ge(ye),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(l(340));jn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ge(ye),null;case 4:return Gn(),null;case 10:return Ta(t.type._context),null;case 22:case 23:return fl(),null;case 24:return null;default:return null}}var Ki=!1,je=!1,gm=typeof WeakSet=="function"?WeakSet:Set,Y=null;function Zn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){we(e,t,r)}else n.current=null}function Ja(e,t,n){try{n()}catch(r){we(e,t,r)}}var dc=!1;function hm(e,t){if(fa=hi,e=$s(),ra(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var s=0,f=-1,m=-1,z=0,R=0,I=e,B=null;t:for(;;){for(var j;I!==n||i!==0&&I.nodeType!==3||(f=s+i),I!==o||r!==0&&I.nodeType!==3||(m=s+r),I.nodeType===3&&(s+=I.nodeValue.length),(j=I.firstChild)!==null;)B=I,I=j;for(;;){if(I===e)break t;if(B===n&&++z===i&&(f=s),B===o&&++R===r&&(m=s),(j=I.nextSibling)!==null)break;I=B,B=I.parentNode}I=j}n=f===-1||m===-1?null:{start:f,end:m}}else n=null}n=n||{start:0,end:0}}else n=null;for(da={focusedElem:e,selectionRange:n},hi=!1,Y=t;Y!==null;)if(t=Y,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,Y=e;else for(;Y!==null;){t=Y;try{var G=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(G!==null){var Z=G.memoizedProps,Te=G.memoizedState,C=t.stateNode,p=C.getSnapshotBeforeUpdate(t.elementType===t.type?Z:ht(t.type,Z),Te);C.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var P=t.stateNode.containerInfo;P.nodeType===1?P.textContent="":P.nodeType===9&&P.documentElement&&P.removeChild(P.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(l(163))}}catch(H){we(t,t.return,H)}if(e=t.sibling,e!==null){e.return=t.return,Y=e;break}Y=t.return}return G=dc,dc=!1,G}function Yr(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var o=i.destroy;i.destroy=void 0,o!==void 0&&Ja(t,n,o)}i=i.next}while(i!==r)}}function Xi(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function el(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function mc(e){var t=e.alternate;t!==null&&(e.alternate=null,mc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[St],delete t[Br],delete t[ga],delete t[Jd],delete t[em])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function pc(e){return e.tag===5||e.tag===3||e.tag===4}function vc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||pc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function tl(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Ai));else if(r!==4&&(e=e.child,e!==null))for(tl(e,t,n),e=e.sibling;e!==null;)tl(e,t,n),e=e.sibling}function nl(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(nl(e,t,n),e=e.sibling;e!==null;)nl(e,t,n),e=e.sibling}var Ie=null,_t=!1;function en(e,t,n){for(n=n.child;n!==null;)gc(e,t,n),n=n.sibling}function gc(e,t,n){if(Et&&typeof Et.onCommitFiberUnmount=="function")try{Et.onCommitFiberUnmount(fi,n)}catch{}switch(n.tag){case 5:je||Zn(n,t);case 6:var r=Ie,i=_t;Ie=null,en(e,t,n),Ie=r,_t=i,Ie!==null&&(_t?(e=Ie,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Ie.removeChild(n.stateNode));break;case 18:Ie!==null&&(_t?(e=Ie,n=n.stateNode,e.nodeType===8?va(e.parentNode,n):e.nodeType===1&&va(e,n),Er(e)):va(Ie,n.stateNode));break;case 4:r=Ie,i=_t,Ie=n.stateNode.containerInfo,_t=!0,en(e,t,n),Ie=r,_t=i;break;case 0:case 11:case 14:case 15:if(!je&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var o=i,s=o.destroy;o=o.tag,s!==void 0&&((o&2)!==0||(o&4)!==0)&&Ja(n,t,s),i=i.next}while(i!==r)}en(e,t,n);break;case 1:if(!je&&(Zn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(f){we(n,t,f)}en(e,t,n);break;case 21:en(e,t,n);break;case 22:n.mode&1?(je=(r=je)||n.memoizedState!==null,en(e,t,n),je=r):en(e,t,n);break;default:en(e,t,n)}}function hc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new gm),t.forEach(function(r){var i=Tm.bind(null,e,r);n.has(r)||(n.add(r),r.then(i,i))})}}function yt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];try{var o=e,s=t,f=s;e:for(;f!==null;){switch(f.tag){case 5:Ie=f.stateNode,_t=!1;break e;case 3:Ie=f.stateNode.containerInfo,_t=!0;break e;case 4:Ie=f.stateNode.containerInfo,_t=!0;break e}f=f.return}if(Ie===null)throw Error(l(160));gc(o,s,i),Ie=null,_t=!1;var m=i.alternate;m!==null&&(m.return=null),i.return=null}catch(z){we(i,t,z)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)_c(t,e),t=t.sibling}function _c(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(yt(t,e),zt(e),r&4){try{Yr(3,e,e.return),Xi(3,e)}catch(Z){we(e,e.return,Z)}try{Yr(5,e,e.return)}catch(Z){we(e,e.return,Z)}}break;case 1:yt(t,e),zt(e),r&512&&n!==null&&Zn(n,n.return);break;case 5:if(yt(t,e),zt(e),r&512&&n!==null&&Zn(n,n.return),e.flags&32){var i=e.stateNode;try{dr(i,"")}catch(Z){we(e,e.return,Z)}}if(r&4&&(i=e.stateNode,i!=null)){var o=e.memoizedProps,s=n!==null?n.memoizedProps:o,f=e.type,m=e.updateQueue;if(e.updateQueue=null,m!==null)try{f==="input"&&o.type==="radio"&&o.name!=null&&Wl(i,o),ko(f,s);var z=ko(f,o);for(s=0;s<m.length;s+=2){var R=m[s],I=m[s+1];R==="style"?es(i,I):R==="dangerouslySetInnerHTML"?Xl(i,I):R==="children"?dr(i,I):v(i,R,I,z)}switch(f){case"input":Do(i,o);break;case"textarea":Zl(i,o);break;case"select":var B=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!o.multiple;var j=o.value;j!=null?Dn(i,!!o.multiple,j,!1):B!==!!o.multiple&&(o.defaultValue!=null?Dn(i,!!o.multiple,o.defaultValue,!0):Dn(i,!!o.multiple,o.multiple?[]:"",!1))}i[Br]=o}catch(Z){we(e,e.return,Z)}}break;case 6:if(yt(t,e),zt(e),r&4){if(e.stateNode===null)throw Error(l(162));i=e.stateNode,o=e.memoizedProps;try{i.nodeValue=o}catch(Z){we(e,e.return,Z)}}break;case 3:if(yt(t,e),zt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Er(t.containerInfo)}catch(Z){we(e,e.return,Z)}break;case 4:yt(t,e),zt(e);break;case 13:yt(t,e),zt(e),i=e.child,i.flags&8192&&(o=i.memoizedState!==null,i.stateNode.isHidden=o,!o||i.alternate!==null&&i.alternate.memoizedState!==null||(ol=Pe())),r&4&&hc(e);break;case 22:if(R=n!==null&&n.memoizedState!==null,e.mode&1?(je=(z=je)||R,yt(t,e),je=z):yt(t,e),zt(e),r&8192){if(z=e.memoizedState!==null,(e.stateNode.isHidden=z)&&!R&&(e.mode&1)!==0)for(Y=e,R=e.child;R!==null;){for(I=Y=R;Y!==null;){switch(B=Y,j=B.child,B.tag){case 0:case 11:case 14:case 15:Yr(4,B,B.return);break;case 1:Zn(B,B.return);var G=B.stateNode;if(typeof G.componentWillUnmount=="function"){r=B,n=B.return;try{t=r,G.props=t.memoizedProps,G.state=t.memoizedState,G.componentWillUnmount()}catch(Z){we(r,n,Z)}}break;case 5:Zn(B,B.return);break;case 22:if(B.memoizedState!==null){Cc(I);continue}}j!==null?(j.return=B,Y=j):Cc(I)}R=R.sibling}e:for(R=null,I=e;;){if(I.tag===5){if(R===null){R=I;try{i=I.stateNode,z?(o=i.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(f=I.stateNode,m=I.memoizedProps.style,s=m!=null&&m.hasOwnProperty("display")?m.display:null,f.style.display=Jl("display",s))}catch(Z){we(e,e.return,Z)}}}else if(I.tag===6){if(R===null)try{I.stateNode.nodeValue=z?"":I.memoizedProps}catch(Z){we(e,e.return,Z)}}else if((I.tag!==22&&I.tag!==23||I.memoizedState===null||I===e)&&I.child!==null){I.child.return=I,I=I.child;continue}if(I===e)break e;for(;I.sibling===null;){if(I.return===null||I.return===e)break e;R===I&&(R=null),I=I.return}R===I&&(R=null),I.sibling.return=I.return,I=I.sibling}}break;case 19:yt(t,e),zt(e),r&4&&hc(e);break;case 21:break;default:yt(t,e),zt(e)}}function zt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(pc(n)){var r=n;break e}n=n.return}throw Error(l(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(dr(i,""),r.flags&=-33);var o=vc(e);nl(e,o,i);break;case 3:case 4:var s=r.stateNode.containerInfo,f=vc(e);tl(e,f,s);break;default:throw Error(l(161))}}catch(m){we(e,e.return,m)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function _m(e,t,n){Y=e,yc(e)}function yc(e,t,n){for(var r=(e.mode&1)!==0;Y!==null;){var i=Y,o=i.child;if(i.tag===22&&r){var s=i.memoizedState!==null||Ki;if(!s){var f=i.alternate,m=f!==null&&f.memoizedState!==null||je;f=Ki;var z=je;if(Ki=s,(je=m)&&!z)for(Y=i;Y!==null;)s=Y,m=s.child,s.tag===22&&s.memoizedState!==null?wc(i):m!==null?(m.return=s,Y=m):wc(i);for(;o!==null;)Y=o,yc(o),o=o.sibling;Y=i,Ki=f,je=z}xc(e)}else(i.subtreeFlags&8772)!==0&&o!==null?(o.return=i,Y=o):xc(e)}}function xc(e){for(;Y!==null;){var t=Y;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:je||Xi(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!je)if(n===null)r.componentDidMount();else{var i=t.elementType===t.type?n.memoizedProps:ht(t.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&Cu(t,o,r);break;case 3:var s=t.updateQueue;if(s!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Cu(t,s,n)}break;case 5:var f=t.stateNode;if(n===null&&t.flags&4){n=f;var m=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":m.autoFocus&&n.focus();break;case"img":m.src&&(n.src=m.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var z=t.alternate;if(z!==null){var R=z.memoizedState;if(R!==null){var I=R.dehydrated;I!==null&&Er(I)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(l(163))}je||t.flags&512&&el(t)}catch(B){we(t,t.return,B)}}if(t===e){Y=null;break}if(n=t.sibling,n!==null){n.return=t.return,Y=n;break}Y=t.return}}function Cc(e){for(;Y!==null;){var t=Y;if(t===e){Y=null;break}var n=t.sibling;if(n!==null){n.return=t.return,Y=n;break}Y=t.return}}function wc(e){for(;Y!==null;){var t=Y;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Xi(4,t)}catch(m){we(t,n,m)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var i=t.return;try{r.componentDidMount()}catch(m){we(t,i,m)}}var o=t.return;try{el(t)}catch(m){we(t,o,m)}break;case 5:var s=t.return;try{el(t)}catch(m){we(t,s,m)}}}catch(m){we(t,t.return,m)}if(t===e){Y=null;break}var f=t.sibling;if(f!==null){f.return=t.return,Y=f;break}Y=t.return}}var ym=Math.ceil,Ji=x.ReactCurrentDispatcher,rl=x.ReactCurrentOwner,ut=x.ReactCurrentBatchConfig,ae=0,ke=null,ze=null,Ue=0,it=0,qn=Zt(0),Ne=0,Wr=null,_n=0,eo=0,il=0,Gr=null,Ke=null,ol=0,Kn=1/0,It=null,to=!1,al=null,tn=null,no=!1,nn=null,ro=0,Qr=0,ll=null,io=-1,oo=0;function Ge(){return(ae&6)!==0?Pe():io!==-1?io:io=Pe()}function rn(e){return(e.mode&1)===0?1:(ae&2)!==0&&Ue!==0?Ue&-Ue:nm.transition!==null?(oo===0&&(oo=vs()),oo):(e=ce,e!==0||(e=window.event,e=e===void 0?16:Ss(e.type)),e)}function xt(e,t,n,r){if(50<Qr)throw Qr=0,ll=null,Error(l(185));_r(e,n,r),((ae&2)===0||e!==ke)&&(e===ke&&((ae&2)===0&&(eo|=n),Ne===4&&on(e,Ue)),Xe(e,r),n===1&&ae===0&&(t.mode&1)===0&&(Kn=Pe()+500,ki&&Kt()))}function Xe(e,t){var n=e.callbackNode;nd(e,t);var r=pi(e,e===ke?Ue:0);if(r===0)n!==null&&ds(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&ds(n),t===1)e.tag===0?tm(Sc.bind(null,e)):uu(Sc.bind(null,e)),Kd(function(){(ae&6)===0&&Kt()}),n=null;else{switch(gs(r)){case 1:n=bo;break;case 4:n=ms;break;case 16:n=ci;break;case 536870912:n=ps;break;default:n=ci}n=Oc(n,Ec.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Ec(e,t){if(io=-1,oo=0,(ae&6)!==0)throw Error(l(327));var n=e.callbackNode;if(Xn()&&e.callbackNode!==n)return null;var r=pi(e,e===ke?Ue:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=ao(e,r);else{t=r;var i=ae;ae|=2;var o=Tc();(ke!==e||Ue!==t)&&(It=null,Kn=Pe()+500,xn(e,t));do try{wm();break}catch(f){Pc(e,f)}while(!0);Pa(),Ji.current=o,ae=i,ze!==null?t=0:(ke=null,Ue=0,t=Ne)}if(t!==0){if(t===2&&(i=Ho(e),i!==0&&(r=i,t=sl(e,i))),t===1)throw n=Wr,xn(e,0),on(e,r),Xe(e,Pe()),n;if(t===6)on(e,r);else{if(i=e.current.alternate,(r&30)===0&&!xm(i)&&(t=ao(e,r),t===2&&(o=Ho(e),o!==0&&(r=o,t=sl(e,o))),t===1))throw n=Wr,xn(e,0),on(e,r),Xe(e,Pe()),n;switch(e.finishedWork=i,e.finishedLanes=r,t){case 0:case 1:throw Error(l(345));case 2:Cn(e,Ke,It);break;case 3:if(on(e,r),(r&130023424)===r&&(t=ol+500-Pe(),10<t)){if(pi(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){Ge(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=pa(Cn.bind(null,e,Ke,It),t);break}Cn(e,Ke,It);break;case 4:if(on(e,r),(r&4194240)===r)break;for(t=e.eventTimes,i=-1;0<r;){var s=31-pt(r);o=1<<s,s=t[s],s>i&&(i=s),r&=~o}if(r=i,r=Pe()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*ym(r/1960))-r,10<r){e.timeoutHandle=pa(Cn.bind(null,e,Ke,It),r);break}Cn(e,Ke,It);break;case 5:Cn(e,Ke,It);break;default:throw Error(l(329))}}}return Xe(e,Pe()),e.callbackNode===n?Ec.bind(null,e):null}function sl(e,t){var n=Gr;return e.current.memoizedState.isDehydrated&&(xn(e,t).flags|=256),e=ao(e,t),e!==2&&(t=Ke,Ke=n,t!==null&&ul(t)),e}function ul(e){Ke===null?Ke=e:Ke.push.apply(Ke,e)}function xm(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],o=i.getSnapshot;i=i.value;try{if(!vt(o(),i))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function on(e,t){for(t&=~il,t&=~eo,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-pt(t),r=1<<n;e[n]=-1,t&=~r}}function Sc(e){if((ae&6)!==0)throw Error(l(327));Xn();var t=pi(e,0);if((t&1)===0)return Xe(e,Pe()),null;var n=ao(e,t);if(e.tag!==0&&n===2){var r=Ho(e);r!==0&&(t=r,n=sl(e,r))}if(n===1)throw n=Wr,xn(e,0),on(e,t),Xe(e,Pe()),n;if(n===6)throw Error(l(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Cn(e,Ke,It),Xe(e,Pe()),null}function cl(e,t){var n=ae;ae|=1;try{return e(t)}finally{ae=n,ae===0&&(Kn=Pe()+500,ki&&Kt())}}function yn(e){nn!==null&&nn.tag===0&&(ae&6)===0&&Xn();var t=ae;ae|=1;var n=ut.transition,r=ce;try{if(ut.transition=null,ce=1,e)return e()}finally{ce=r,ut.transition=n,ae=t,(ae&6)===0&&Kt()}}function fl(){it=qn.current,ge(qn)}function xn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,qd(n)),ze!==null)for(n=ze.return;n!==null;){var r=n;switch(xa(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Li();break;case 3:Gn(),ge(Qe),ge(be),ka();break;case 5:La(r);break;case 4:Gn();break;case 13:ge(ye);break;case 19:ge(ye);break;case 10:Ta(r.type._context);break;case 22:case 23:fl()}n=n.return}if(ke=e,ze=e=an(e.current,null),Ue=it=t,Ne=0,Wr=null,il=eo=_n=0,Ke=Gr=null,vn!==null){for(t=0;t<vn.length;t++)if(n=vn[t],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,o=n.pending;if(o!==null){var s=o.next;o.next=i,r.next=s}n.pending=r}vn=null}return e}function Pc(e,t){do{var n=ze;try{if(Pa(),ji.current=Gi,$i){for(var r=xe.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}$i=!1}if(hn=0,Oe=Ae=xe=null,br=!1,Hr=0,rl.current=null,n===null||n.return===null){Ne=1,Wr=t,ze=null;break}e:{var o=e,s=n.return,f=n,m=t;if(t=Ue,f.flags|=32768,m!==null&&typeof m=="object"&&typeof m.then=="function"){var z=m,R=f,I=R.tag;if((R.mode&1)===0&&(I===0||I===11||I===15)){var B=R.alternate;B?(R.updateQueue=B.updateQueue,R.memoizedState=B.memoizedState,R.lanes=B.lanes):(R.updateQueue=null,R.memoizedState=null)}var j=qu(s);if(j!==null){j.flags&=-257,Ku(j,s,f,o,t),j.mode&1&&Zu(o,z,t),t=j,m=z;var G=t.updateQueue;if(G===null){var Z=new Set;Z.add(m),t.updateQueue=Z}else G.add(m);break e}else{if((t&1)===0){Zu(o,z,t),dl();break e}m=Error(l(426))}}else if(_e&&f.mode&1){var Te=qu(s);if(Te!==null){(Te.flags&65536)===0&&(Te.flags|=256),Ku(Te,s,f,o,t),Ea(Qn(m,f));break e}}o=m=Qn(m,f),Ne!==4&&(Ne=2),Gr===null?Gr=[o]:Gr.push(o),o=s;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var C=Gu(o,m,t);xu(o,C);break e;case 1:f=m;var p=o.type,P=o.stateNode;if((o.flags&128)===0&&(typeof p.getDerivedStateFromError=="function"||P!==null&&typeof P.componentDidCatch=="function"&&(tn===null||!tn.has(P)))){o.flags|=65536,t&=-t,o.lanes|=t;var H=Qu(o,f,t);xu(o,H);break e}}o=o.return}while(o!==null)}Dc(n)}catch(q){t=q,ze===n&&n!==null&&(ze=n=n.return);continue}break}while(!0)}function Tc(){var e=Ji.current;return Ji.current=Gi,e===null?Gi:e}function dl(){(Ne===0||Ne===3||Ne===2)&&(Ne=4),ke===null||(_n&268435455)===0&&(eo&268435455)===0||on(ke,Ue)}function ao(e,t){var n=ae;ae|=2;var r=Tc();(ke!==e||Ue!==t)&&(It=null,xn(e,t));do try{Cm();break}catch(i){Pc(e,i)}while(!0);if(Pa(),ae=n,Ji.current=r,ze!==null)throw Error(l(261));return ke=null,Ue=0,Ne}function Cm(){for(;ze!==null;)zc(ze)}function wm(){for(;ze!==null&&!Gf();)zc(ze)}function zc(e){var t=Lc(e.alternate,e,it);e.memoizedProps=e.pendingProps,t===null?Dc(e):ze=t,rl.current=null}function Dc(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=pm(n,t,it),n!==null){ze=n;return}}else{if(n=vm(n,t),n!==null){n.flags&=32767,ze=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Ne=6,ze=null;return}}if(t=t.sibling,t!==null){ze=t;return}ze=t=e}while(t!==null);Ne===0&&(Ne=5)}function Cn(e,t,n){var r=ce,i=ut.transition;try{ut.transition=null,ce=1,Em(e,t,n,r)}finally{ut.transition=i,ce=r}return null}function Em(e,t,n,r){do Xn();while(nn!==null);if((ae&6)!==0)throw Error(l(327));n=e.finishedWork;var i=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(l(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(rd(e,o),e===ke&&(ze=ke=null,Ue=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||no||(no=!0,Oc(ci,function(){return Xn(),null})),o=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||o){o=ut.transition,ut.transition=null;var s=ce;ce=1;var f=ae;ae|=4,rl.current=null,hm(e,n),_c(n,e),jd(da),hi=!!fa,da=fa=null,e.current=n,_m(n),Qf(),ae=f,ce=s,ut.transition=o}else e.current=n;if(no&&(no=!1,nn=e,ro=i),o=e.pendingLanes,o===0&&(tn=null),Kf(n.stateNode),Xe(e,Pe()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)i=t[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(to)throw to=!1,e=al,al=null,e;return(ro&1)!==0&&e.tag!==0&&Xn(),o=e.pendingLanes,(o&1)!==0?e===ll?Qr++:(Qr=0,ll=e):Qr=0,Kt(),null}function Xn(){if(nn!==null){var e=gs(ro),t=ut.transition,n=ce;try{if(ut.transition=null,ce=16>e?16:e,nn===null)var r=!1;else{if(e=nn,nn=null,ro=0,(ae&6)!==0)throw Error(l(331));var i=ae;for(ae|=4,Y=e.current;Y!==null;){var o=Y,s=o.child;if((Y.flags&16)!==0){var f=o.deletions;if(f!==null){for(var m=0;m<f.length;m++){var z=f[m];for(Y=z;Y!==null;){var R=Y;switch(R.tag){case 0:case 11:case 15:Yr(8,R,o)}var I=R.child;if(I!==null)I.return=R,Y=I;else for(;Y!==null;){R=Y;var B=R.sibling,j=R.return;if(mc(R),R===z){Y=null;break}if(B!==null){B.return=j,Y=B;break}Y=j}}}var G=o.alternate;if(G!==null){var Z=G.child;if(Z!==null){G.child=null;do{var Te=Z.sibling;Z.sibling=null,Z=Te}while(Z!==null)}}Y=o}}if((o.subtreeFlags&2064)!==0&&s!==null)s.return=o,Y=s;else e:for(;Y!==null;){if(o=Y,(o.flags&2048)!==0)switch(o.tag){case 0:case 11:case 15:Yr(9,o,o.return)}var C=o.sibling;if(C!==null){C.return=o.return,Y=C;break e}Y=o.return}}var p=e.current;for(Y=p;Y!==null;){s=Y;var P=s.child;if((s.subtreeFlags&2064)!==0&&P!==null)P.return=s,Y=P;else e:for(s=p;Y!==null;){if(f=Y,(f.flags&2048)!==0)try{switch(f.tag){case 0:case 11:case 15:Xi(9,f)}}catch(q){we(f,f.return,q)}if(f===s){Y=null;break e}var H=f.sibling;if(H!==null){H.return=f.return,Y=H;break e}Y=f.return}}if(ae=i,Kt(),Et&&typeof Et.onPostCommitFiberRoot=="function")try{Et.onPostCommitFiberRoot(fi,e)}catch{}r=!0}return r}finally{ce=n,ut.transition=t}}return!1}function Ac(e,t,n){t=Qn(n,t),t=Gu(e,t,1),e=Jt(e,t,1),t=Ge(),e!==null&&(_r(e,1,t),Xe(e,t))}function we(e,t,n){if(e.tag===3)Ac(e,e,n);else for(;t!==null;){if(t.tag===3){Ac(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(tn===null||!tn.has(r))){e=Qn(n,e),e=Qu(t,e,1),t=Jt(t,e,1),e=Ge(),t!==null&&(_r(t,1,e),Xe(t,e));break}}t=t.return}}function Sm(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Ge(),e.pingedLanes|=e.suspendedLanes&n,ke===e&&(Ue&n)===n&&(Ne===4||Ne===3&&(Ue&130023424)===Ue&&500>Pe()-ol?xn(e,0):il|=n),Xe(e,t)}function Nc(e,t){t===0&&((e.mode&1)===0?t=1:(t=mi,mi<<=1,(mi&130023424)===0&&(mi=4194304)));var n=Ge();e=Bt(e,t),e!==null&&(_r(e,t,n),Xe(e,n))}function Pm(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Nc(e,n)}function Tm(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(l(314))}r!==null&&r.delete(t),Nc(e,n)}var Lc;Lc=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Qe.current)qe=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return qe=!1,mm(e,t,n);qe=(e.flags&131072)!==0}else qe=!1,_e&&(t.flags&1048576)!==0&&cu(t,Ri,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;qi(e,t),e=t.pendingProps;var i=bn(t,be.current);Wn(t,n),i=Fa(null,t,r,e,i,n);var o=Ia();return t.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ze(r)?(o=!0,Oi(t)):o=!1,t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,Aa(t),i.updater=Qi,t.stateNode=i,i._reactInternals=t,ja(t,r,e,n),t=Ga(null,t,r,!0,o,n)):(t.tag=0,_e&&o&&ya(t),We(null,t,i,n),t=t.child),t;case 16:r=t.elementType;e:{switch(qi(e,t),e=t.pendingProps,i=r._init,r=i(r._payload),t.type=r,i=t.tag=Dm(r),e=ht(r,e),i){case 0:t=Wa(null,t,r,e,n);break e;case 1:t=rc(null,t,r,e,n);break e;case 11:t=Xu(null,t,r,e,n);break e;case 14:t=Ju(null,t,r,ht(r.type,e),n);break e}throw Error(l(306,r,""))}return t;case 0:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:ht(r,i),Wa(e,t,r,i,n);case 1:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:ht(r,i),rc(e,t,r,i,n);case 3:e:{if(ic(t),e===null)throw Error(l(387));r=t.pendingProps,o=t.memoizedState,i=o.element,yu(e,t),Hi(t,r,null,n);var s=t.memoizedState;if(r=s.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){i=Qn(Error(l(423)),t),t=oc(e,t,r,n,i);break e}else if(r!==i){i=Qn(Error(l(424)),t),t=oc(e,t,r,n,i);break e}else for(rt=Qt(t.stateNode.containerInfo.firstChild),nt=t,_e=!0,gt=null,n=hu(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(jn(),r===i){t=Ft(e,t,n);break e}We(e,t,r,n)}t=t.child}return t;case 5:return wu(t),e===null&&wa(t),r=t.type,i=t.pendingProps,o=e!==null?e.memoizedProps:null,s=i.children,ma(r,i)?s=null:o!==null&&ma(r,o)&&(t.flags|=32),nc(e,t),We(e,t,s,n),t.child;case 6:return e===null&&wa(t),null;case 13:return ac(e,t,n);case 4:return Na(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=$n(t,null,r,n):We(e,t,r,n),t.child;case 11:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:ht(r,i),Xu(e,t,r,i,n);case 7:return We(e,t,t.pendingProps,n),t.child;case 8:return We(e,t,t.pendingProps.children,n),t.child;case 12:return We(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,i=t.pendingProps,o=t.memoizedProps,s=i.value,de(Ui,r._currentValue),r._currentValue=s,o!==null)if(vt(o.value,s)){if(o.children===i.children&&!Qe.current){t=Ft(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var f=o.dependencies;if(f!==null){s=o.child;for(var m=f.firstContext;m!==null;){if(m.context===r){if(o.tag===1){m=Rt(-1,n&-n),m.tag=2;var z=o.updateQueue;if(z!==null){z=z.shared;var R=z.pending;R===null?m.next=m:(m.next=R.next,R.next=m),z.pending=m}}o.lanes|=n,m=o.alternate,m!==null&&(m.lanes|=n),za(o.return,n,t),f.lanes|=n;break}m=m.next}}else if(o.tag===10)s=o.type===t.type?null:o.child;else if(o.tag===18){if(s=o.return,s===null)throw Error(l(341));s.lanes|=n,f=s.alternate,f!==null&&(f.lanes|=n),za(s,n,t),s=o.sibling}else s=o.child;if(s!==null)s.return=o;else for(s=o;s!==null;){if(s===t){s=null;break}if(o=s.sibling,o!==null){o.return=s.return,s=o;break}s=s.return}o=s}We(e,t,i.children,n),t=t.child}return t;case 9:return i=t.type,r=t.pendingProps.children,Wn(t,n),i=lt(i),r=r(i),t.flags|=1,We(e,t,r,n),t.child;case 14:return r=t.type,i=ht(r,t.pendingProps),i=ht(r.type,i),Ju(e,t,r,i,n);case 15:return ec(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:ht(r,i),qi(e,t),t.tag=1,Ze(r)?(e=!0,Oi(t)):e=!1,Wn(t,n),Yu(t,r,i),ja(t,r,i,n),Ga(null,t,r,!0,e,n);case 19:return sc(e,t,n);case 22:return tc(e,t,n)}throw Error(l(156,t.tag))};function Oc(e,t){return fs(e,t)}function zm(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ct(e,t,n,r){return new zm(e,t,n,r)}function ml(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Dm(e){if(typeof e=="function")return ml(e)?1:0;if(e!=null){if(e=e.$$typeof,e===oe)return 11;if(e===Se)return 14}return 2}function an(e,t){var n=e.alternate;return n===null?(n=ct(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function lo(e,t,n,r,i,o){var s=2;if(r=e,typeof e=="function")ml(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case M:return wn(n.children,i,o,t);case b:s=8,i|=8;break;case ie:return e=ct(12,n,t,i|2),e.elementType=ie,e.lanes=o,e;case Fe:return e=ct(13,n,t,i),e.elementType=Fe,e.lanes=o,e;case Ee:return e=ct(19,n,t,i),e.elementType=Ee,e.lanes=o,e;case Tn:return so(n,i,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Le:s=10;break e;case Re:s=9;break e;case oe:s=11;break e;case Se:s=14;break e;case Ye:s=16,r=null;break e}throw Error(l(130,e==null?e:typeof e,""))}return t=ct(s,n,t,i),t.elementType=e,t.type=r,t.lanes=o,t}function wn(e,t,n,r){return e=ct(7,e,r,t),e.lanes=n,e}function so(e,t,n,r){return e=ct(22,e,r,t),e.elementType=Tn,e.lanes=n,e.stateNode={isHidden:!1},e}function pl(e,t,n){return e=ct(6,e,null,t),e.lanes=n,e}function vl(e,t,n){return t=ct(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Am(e,t,n,r,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Vo(0),this.expirationTimes=Vo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Vo(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function gl(e,t,n,r,i,o,s,f,m){return e=new Am(e,t,n,f,m),t===1?(t=1,o===!0&&(t|=8)):t=0,o=ct(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Aa(o),e}function Nm(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:w,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function kc(e){if(!e)return qt;e=e._reactInternals;e:{if(cn(e)!==e||e.tag!==1)throw Error(l(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Ze(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(l(171))}if(e.tag===1){var n=e.type;if(Ze(n))return lu(e,n,t)}return t}function Bc(e,t,n,r,i,o,s,f,m){return e=gl(n,r,!0,e,i,o,s,f,m),e.context=kc(null),n=e.current,r=Ge(),i=rn(n),o=Rt(r,i),o.callback=t??null,Jt(n,o,i),e.current.lanes=i,_r(e,i,r),Xe(e,r),e}function uo(e,t,n,r){var i=t.current,o=Ge(),s=rn(i);return n=kc(n),t.context===null?t.context=n:t.pendingContext=n,t=Rt(o,s),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Jt(i,t,s),e!==null&&(xt(e,i,s,o),bi(e,i,s)),s}function co(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Rc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function hl(e,t){Rc(e,t),(e=e.alternate)&&Rc(e,t)}function Lm(){return null}var Fc=typeof reportError=="function"?reportError:function(e){console.error(e)};function _l(e){this._internalRoot=e}fo.prototype.render=_l.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(l(409));uo(e,t,null,null)},fo.prototype.unmount=_l.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;yn(function(){uo(null,e,null,null)}),t[Nt]=null}};function fo(e){this._internalRoot=e}fo.prototype.unstable_scheduleHydration=function(e){if(e){var t=ys();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Yt.length&&t!==0&&t<Yt[n].priority;n++);Yt.splice(n,0,e),n===0&&ws(e)}};function yl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function mo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Ic(){}function Om(e,t,n,r,i){if(i){if(typeof r=="function"){var o=r;r=function(){var z=co(s);o.call(z)}}var s=Bc(t,r,e,0,null,!1,!1,"",Ic);return e._reactRootContainer=s,e[Nt]=s.current,Or(e.nodeType===8?e.parentNode:e),yn(),s}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var f=r;r=function(){var z=co(m);f.call(z)}}var m=gl(e,0,!1,null,null,!1,!1,"",Ic);return e._reactRootContainer=m,e[Nt]=m.current,Or(e.nodeType===8?e.parentNode:e),yn(function(){uo(t,m,n,r)}),m}function po(e,t,n,r,i){var o=n._reactRootContainer;if(o){var s=o;if(typeof i=="function"){var f=i;i=function(){var m=co(s);f.call(m)}}uo(t,s,e,i)}else s=Om(n,t,e,i,r);return co(s)}hs=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=hr(t.pendingLanes);n!==0&&(jo(t,n|1),Xe(t,Pe()),(ae&6)===0&&(Kn=Pe()+500,Kt()))}break;case 13:yn(function(){var r=Bt(e,1);if(r!==null){var i=Ge();xt(r,e,1,i)}}),hl(e,1)}},$o=function(e){if(e.tag===13){var t=Bt(e,134217728);if(t!==null){var n=Ge();xt(t,e,134217728,n)}hl(e,134217728)}},_s=function(e){if(e.tag===13){var t=rn(e),n=Bt(e,t);if(n!==null){var r=Ge();xt(n,e,t,r)}hl(e,t)}},ys=function(){return ce},xs=function(e,t){var n=ce;try{return ce=e,t()}finally{ce=n}},Fo=function(e,t,n){switch(t){case"input":if(Do(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=Ni(r);if(!i)throw Error(l(90));$l(r),Do(r,i)}}}break;case"textarea":Zl(e,n);break;case"select":t=n.value,t!=null&&Dn(e,!!n.multiple,t,!1)}},is=cl,os=yn;var km={usingClientEntryPoint:!1,Events:[Rr,Un,Ni,ns,rs,cl]},Zr={findFiberByHostInstance:fn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Bm={bundleType:Zr.bundleType,version:Zr.version,rendererPackageName:Zr.rendererPackageName,rendererConfig:Zr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:x.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=us(e),e===null?null:e.stateNode},findFiberByHostInstance:Zr.findFiberByHostInstance||Lm,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var vo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!vo.isDisabled&&vo.supportsFiber)try{fi=vo.inject(Bm),Et=vo}catch{}}return Je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=km,Je.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!yl(t))throw Error(l(200));return Nm(e,t,null,n)},Je.createRoot=function(e,t){if(!yl(e))throw Error(l(299));var n=!1,r="",i=Fc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=gl(e,1,!1,null,null,n,!1,r,i),e[Nt]=t.current,Or(e.nodeType===8?e.parentNode:e),new _l(t)},Je.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(l(188)):(e=Object.keys(e).join(","),Error(l(268,e)));return e=us(t),e=e===null?null:e.stateNode,e},Je.flushSync=function(e){return yn(e)},Je.hydrate=function(e,t,n){if(!mo(t))throw Error(l(200));return po(null,e,t,!0,n)},Je.hydrateRoot=function(e,t,n){if(!yl(e))throw Error(l(405));var r=n!=null&&n.hydratedSources||null,i=!1,o="",s=Fc;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),t=Bc(t,null,e,1,n??null,i,!1,o,s),e[Nt]=t.current,Or(e),r)for(e=0;e<r.length;e++)n=r[e],i=n._getVersion,i=i(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,i]:t.mutableSourceEagerHydrationData.push(n,i);return new fo(t)},Je.render=function(e,t,n){if(!mo(t))throw Error(l(200));return po(null,e,t,!1,n)},Je.unmountComponentAtNode=function(e){if(!mo(e))throw Error(l(40));return e._reactRootContainer?(yn(function(){po(null,null,e,!1,function(){e._reactRootContainer=null,e[Nt]=null})}),!0):!1},Je.unstable_batchedUpdates=cl,Je.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!mo(n))throw Error(l(200));if(e==null||e._reactInternals===void 0)throw Error(l(38));return po(e,t,n,!1,r)},Je.version="18.3.1-next-f1338f8080-20240426",Je}var jc;function sp(){if(jc)return Cl.exports;jc=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(a){console.error(a)}}return u(),Cl.exports=lp(),Cl.exports}var $c;function up(){if($c)return _o;$c=1;var u=sp();return _o.createRoot=u.createRoot,_o.hydrateRoot=u.hydrateRoot,_o}var cp=up();const p0=Im(cp),fp="modulepreload",dp=function(u,a){return new URL(u,a).href},Yc={},v0=function(a,l,d){let h=Promise.resolve();if(l&&l.length>0){let y=function(D){return Promise.all(D.map(O=>Promise.resolve(O).then(U=>({status:"fulfilled",value:U}),U=>({status:"rejected",reason:U}))))};const A=document.getElementsByTagName("link"),_=document.querySelector("meta[property=csp-nonce]"),T=(_==null?void 0:_.nonce)||(_==null?void 0:_.getAttribute("nonce"));h=y(l.map(D=>{if(D=dp(D,d),D in Yc)return;Yc[D]=!0;const O=D.endsWith(".css"),U=O?'[rel="stylesheet"]':"";if(!!d)for(let k=A.length-1;k>=0;k--){const N=A[k];if(N.href===D&&(!O||N.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${D}"]${U}`))return;const V=document.createElement("link");if(V.rel=O?"stylesheet":fp,O||(V.as="script"),V.crossOrigin="",V.href=D,T&&V.setAttribute("nonce",T),document.head.appendChild(V),O)return new Promise((k,N)=>{V.addEventListener("load",k),V.addEventListener("error",()=>N(new Error(`Unable to preload CSS for ${D}`)))})}))}function g(y){const A=new Event("vite:preloadError",{cancelable:!0});if(A.payload=y,window.dispatchEvent(A),!A.defaultPrevented)throw y}return h.then(y=>{for(const A of y||[])A.status==="rejected"&&g(A.reason);return a().catch(g)})};var yo=192;function mp({type:u}){return W.jsxs(W.Fragment,{children:[u==="plane"&&W.jsx("planeGeometry",{args:[10,10,1,yo]}),u==="sphere"&&W.jsx("icosahedronGeometry",{args:[1,yo/3]}),u==="waterPlane"&&W.jsx("planeGeometry",{args:[10,10,yo,yo]})]})}function pp(u){let a=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(u);return a?{r:parseInt(a[1],16),g:parseInt(a[2],16),b:parseInt(a[3],16)}:null}function vp(u){let a=u.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);return a?{r:parseInt(a[1]),g:parseInt(a[2]),b:parseInt(a[3])}:null}function ar(u){if(u.startsWith("#"))return pp(u);if(u.startsWith("rgb"))return vp(u);throw new Error("Invalid color format")}function Ut(u=0){return u/255}var gp=Object.create,Po=Object.defineProperty,hp=Object.defineProperties,_p=Object.getOwnPropertyDescriptor,yp=Object.getOwnPropertyDescriptors,xp=Object.getOwnPropertyNames,So=Object.getOwnPropertySymbols,Cp=Object.getPrototypeOf,bl=Object.prototype.hasOwnProperty,gf=Object.prototype.propertyIsEnumerable,Wc=(u,a,l)=>a in u?Po(u,a,{enumerable:!0,configurable:!0,writable:!0,value:l}):u[a]=l,fe=(u,a)=>{for(var l in a||(a={}))bl.call(a,l)&&Wc(u,l,a[l]);if(So)for(var l of So(a))gf.call(a,l)&&Wc(u,l,a[l]);return u},ur=(u,a)=>hp(u,yp(a)),Pn=(u,a)=>{var l={};for(var d in u)bl.call(u,d)&&a.indexOf(d)<0&&(l[d]=u[d]);if(u!=null&&So)for(var d of So(u))a.indexOf(d)<0&&gf.call(u,d)&&(l[d]=u[d]);return l},ii=(u,a)=>()=>(a||u((a={exports:{}}).exports,a),a.exports),Me=(u,a)=>{for(var l in a)Po(u,l,{get:a[l],enumerable:!0})},wp=(u,a,l,d)=>{if(a&&typeof a=="object"||typeof a=="function")for(let h of xp(a))!bl.call(u,h)&&h!==l&&Po(u,h,{get:()=>a[h],enumerable:!(d=_p(a,h))||d.enumerable});return u},Ep=(u,a,l)=>(l=u!=null?gp(Cp(u)):{},wp(!u||!u.__esModule?Po(l,"default",{value:u,enumerable:!0}):l,u)),Sp=({animate:u,range:a,rangeStart:l,rangeEnd:d,loop:h,loopDuration:g,reflection:y,uniforms:A,vertexShader:_,fragmentShader:T,onInit:D,shader:O})=>{let U=J.useRef(new ff),F=J.useMemo(()=>{let V=Object.entries(A),k=A.colors,N=ar(k[0]),S=ar(k[1]),c=ar(k[2]),v={uC1r:{value:Ut(N==null?void 0:N.r)},uC1g:{value:Ut(N==null?void 0:N.g)},uC1b:{value:Ut(N==null?void 0:N.b)},uC2r:{value:Ut(S==null?void 0:S.r)},uC2g:{value:Ut(S==null?void 0:S.g)},uC2b:{value:Ut(S==null?void 0:S.b)},uC3r:{value:Ut(c==null?void 0:c.r)},uC3g:{value:Ut(c==null?void 0:c.g)},uC3b:{value:Ut(c==null?void 0:c.b)}},x=V.reduce((M,[b,ie])=>{let Le=Il.clone({[b]:{value:ie}});return fe(fe({},M),Le)},{}),E={userData:x,metalness:O==="glass"?0:.2,roughness:O==="glass"?.1:1-(typeof y=="number"?y:.1),side:bm,onBeforeCompile:M=>{M.uniforms=fe(fe(fe({},M.uniforms),x),v),M.vertexShader=_,M.fragmentShader=T}};O==="glass"&&(E.transparent=!0,E.opacity=.3,E.transmission=.9,E.thickness=.5,E.clearcoat=1,E.clearcoatRoughness=0,E.ior=1.5,E.envMapIntensity=1);let w=new Mm(E);return V.forEach(([M])=>Object.defineProperty(w,M,{get:()=>w.uniforms[M].value,set:b=>w.uniforms[M].value=b})),D&&D(w),w},[A,_,T,D,y,O]);return J.useEffect(()=>()=>{F.dispose()},[F]),J.useEffect(()=>{u==="on"?U.current.start():U.current.stop()},[u]),ni(()=>{if(u==="on"&&F.userData.uTime){let V=U.current.getElapsedTime();h==="on"&&Number.isFinite(g)&&g>0?(V=V%g,F.userData.uLoop&&(F.userData.uLoop.value=1),F.userData.uLoopDuration&&(F.userData.uLoopDuration.value=g)):(F.userData.uLoop&&(F.userData.uLoop.value=0),a==="enabled"&&Number.isFinite(l)&&Number.isFinite(d)&&d>l&&(V=l+V,V>=d&&(V=l,U.current.start()))),F.userData.uTime.value=V}}),W.jsx("primitive",{attach:"material",object:F})},hf={};Me(hf,{fragment:()=>Pp,vertex:()=>Tp});var Pp=`
#define STANDARD
#ifdef PHYSICAL
#define REFLECTIVITY
#define CLEARCOAT
#define TRANSMISSION
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

#ifdef TRANSMISSION
uniform float transmission;
#endif
#ifdef REFLECTIVITY
uniform float reflectivity;
#endif
#ifdef CLEARCOAT
uniform float clearcoat;
uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
uniform vec3 sheen;
#endif
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <color_pars_fragment>
#include <common>
#include <dithering_pars_fragment>
#include <emissivemap_pars_fragment>
#include <lightmap_pars_fragment>
#include <map_pars_fragment>
#include <packing>
#include <uv2_pars_fragment>
#include <uv_pars_fragment>
// #include <transmissionmap_pars_fragment>
#include <bsdfs>
#include <bumpmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <shadowmap_pars_fragment>
// include를 통해 가져온 값은 대부분 환경, 빛 등을 계산하기 위해서 기본 fragment
// shader의 값들을 받아왔습니다. 일단은 무시하셔도 됩니다.

varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;

uniform float uC1r;
uniform float uC1g;
uniform float uC1b;
uniform float uC2r;
uniform float uC2g;
uniform float uC2b;
uniform float uC3r;
uniform float uC3g;
uniform float uC3b;

varying vec3 color1;
varying vec3 color2;
varying vec3 color3;

// for npm package, need to add this manually
float linearToRelativeLuminance2( const in vec3 color ) {
    vec3 weights = vec3( 0.2126, 0.7152, 0.0722 );
    return dot( weights, color.rgb );
}

void main() {

  //-------- basic gradient ------------
  vec3 color1 = vec3(uC1r, uC1g, uC1b);
  vec3 color2 = vec3(uC2r, uC2g, uC2b);
  vec3 color3 = vec3(uC3r, uC3g, uC3b);
  float clearcoat = 1.0;
  float clearcoatRoughness = 0.5;

  #include <clipping_planes_fragment>

  vec4 diffuseColor = vec4(
      mix(mix(color1, color2, smoothstep(-3.0, 3.0, vPos.x)), color3, vPos.z),
      1);
  // diffuseColor는 오브젝트의 베이스 색상 (환경이나 빛이 고려되지 않은 본연의
  // 색)

  // mix(x, y, a): a를 축으로 했을 때 가장 낮은 값에서 x값의 영향력을 100%, 가장
  // 높은 값에서 y값의 영향력을 100%로 만든다. smoothstep(x, y, a): a축을
  // 기준으로 x를 최소값, y를 최대값으로 그 사이의 값을 쪼갠다. x와 y 사이를
  // 0-100 사이의 그라디언트처럼 단계별로 표현하고, x 미만의 값은 0, y 이상의
  // 값은 100으로 처리

  // 1. smoothstep(-3.0, 3.0,vPos.x)로 x축의 그라디언트가 표현 될 범위를 -3,
  // 3으로 정한다.
  // 2. mix(color1, color3, smoothstep(-3.0, 3.0,vPos.x))로 color1과 color3을
  // 위의 범위 안에서 그라디언트로 표현한다.
  // 예를 들어 color1이 노랑, color3이 파랑이라고 치면, x축 기준 -3부터 3까지
  // 노랑과 파랑 사이의 그라디언트가 나타나고, -3보다 작은 값에서는 계속 노랑,
  // 3보다 큰 값에서는 계속 파랑이 나타난다.
  // 3. mix()를 한 번 더 사용해서 위의 그라디언트와 color2를 z축 기준으로
  // 분배한다.

  //-------- materiality ------------
  ReflectedLight reflectedLight =
      ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  vec3 totalEmissiveRadiance = emissive;

  #ifdef TRANSMISSION
    float totalTransmission = transmission;
  #endif
  #include <logdepthbuf_fragment>
  #include <map_fragment>
  #include <color_fragment>
  #include <alphamap_fragment>
  #include <alphatest_fragment>
  #include <roughnessmap_fragment>
  #include <metalnessmap_fragment>
  #include <normal_fragment_begin>
  #include <normal_fragment_maps>
  #include <clearcoat_normal_fragment_begin>
  #include <clearcoat_normal_fragment_maps>
  #include <emissivemap_fragment>
  // #include <transmissionmap_fragment>
  #include <lights_physical_fragment>
  #include <lights_fragment_begin>
  #include <lights_fragment_maps>
  #include <lights_fragment_end>
  #include <aomap_fragment>
    vec3 outgoingLight =
        reflectedLight.directDiffuse + reflectedLight.indirectDiffuse +
        reflectedLight.directSpecular + reflectedLight.indirectSpecular;
    //위에서 정의한 diffuseColor에 환경이나 반사값들을 반영한 값.
  #ifdef TRANSMISSION
    diffuseColor.a *=
        mix(saturate(1. - totalTransmission +
                    linearToRelativeLuminance2(reflectedLight.directSpecular +
                                              reflectedLight.indirectSpecular)),
            1.0, metalness);
  #endif


  #include <tonemapping_fragment>
  #include <encodings_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>


  gl_FragColor = vec4(outgoingLight, diffuseColor.a);
  // gl_FragColor가 fragment shader를 통해 나타나는 최종값으로, diffuseColor에서
  // 정의한 그라디언트 색상 위에 반사나 빛을 계산한 값을 최종값으로 정의.
  // gl_FragColor = vec4(mix(mix(color1, color3, smoothstep(-3.0, 3.0,vPos.x)),
  // color2, vNormal.z), 1.0); 위처럼 최종값을 그라디언트 값 자체를 넣으면 환경
  // 영향없는 그라디언트만 표현됨.
}
`,Tp=`// #pragma glslify: cnoise3 = require(glsl-noise/classic/3d) 

// noise source from https://github.com/hughsk/glsl-noise/blob/master/periodic/3d.glsl

vec3 mod289(vec3 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x)
{
  return mod289(((x*34.0)+1.0)*x);
}

vec4 taylorInvSqrt(vec4 r)
{
  return 1.79284291400159 - 0.85373472095314 * r;
}

vec3 fade(vec3 t) {
  return t*t*t*(t*(t*6.0-15.0)+10.0);
}

float cnoise(vec3 P)
{
  vec3 Pi0 = floor(P); // Integer part for indexing
  vec3 Pi1 = Pi0 + vec3(1.0); // Integer part + 1
  Pi0 = mod289(Pi0);
  Pi1 = mod289(Pi1);
  vec3 Pf0 = fract(P); // Fractional part for interpolation
  vec3 Pf1 = Pf0 - vec3(1.0); // Fractional part - 1.0
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;

  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);

  vec4 gx0 = ixy0 * (1.0 / 7.0);
  vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);

  vec4 gx1 = ixy1 * (1.0 / 7.0);
  vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);

  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
  vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
  vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
  vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
  vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
  g000 *= norm0.x;
  g010 *= norm0.y;
  g100 *= norm0.z;
  g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
  g001 *= norm1.x;
  g011 *= norm1.y;
  g101 *= norm1.z;
  g111 *= norm1.w;

  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);

  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x); 
  return 2.2 * n_xyz;
}

//-------- start here ------------

mat3 rotation3dY(float angle) {
  float s = sin(angle);
  float c = cos(angle);

  return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}

vec3 rotateY(vec3 v, float angle) { return rotation3dY(angle) * v; }

varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;

varying vec2 vUv;

uniform float uTime;
uniform float uSpeed;
uniform float uLoop;
uniform float uLoopDuration;

uniform float uLoadingTime;

uniform float uNoiseDensity;
uniform float uNoiseStrength;

#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <clipping_planes_pars_vertex>
#include <color_pars_vertex>
#include <common>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <morphtarget_pars_vertex>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
#include <uv2_pars_vertex>
#include <uv_pars_vertex>

void main() {

  #include <beginnormal_vertex>
  #include <color_vertex>
  #include <defaultnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <uv2_vertex>
  #include <uv_vertex>
  #ifndef FLAT_SHADED
    vNormal = normalize(transformedNormal);
  #ifdef USE_TANGENT
    vTangent = normalize(transformedTangent);
    vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);
  #endif
  #endif
  #include <begin_vertex>

  #include <clipping_planes_vertex>
  #include <displacementmap_vertex>
  #include <logdepthbuf_vertex>
  #include <morphtarget_vertex>
  #include <project_vertex>
  #include <skinning_vertex>
    vViewPosition = -mvPosition.xyz;
  #include <fog_vertex>
  #include <shadowmap_vertex>
  #include <worldpos_vertex>

  //-------- start vertex ------------
  vUv = uv;

  float t = uTime * uSpeed;
  
  // For seamless loops, sample noise using 4D-like circular interpolation
  vec3 noisePos = 0.43 * position * uNoiseDensity;
  float distortion;
  
  if (uLoop > 0.5) {
    // Create truly dynamic seamless loop using 4D noise simulation
    // Loop progress only depends on time and duration, not speed
    float loopProgress = uTime / uLoopDuration;
    float angle = loopProgress * 6.28318530718; // 2*PI
    
    // Radius scales with speed to maintain consistent visual speed
    // Larger radius = more distance traveled = faster perceived motion
    float radius = 5.0 * uSpeed;
    
    // Sample 4 noise values at cardinal points around the circle
    vec3 offset0 = vec3(cos(angle) * radius, sin(angle) * radius, 0.0);
    vec3 offset1 = vec3(cos(angle + 1.57079632679) * radius, sin(angle + 1.57079632679) * radius, 0.0);
    vec3 offset2 = vec3(cos(angle + 3.14159265359) * radius, sin(angle + 3.14159265359) * radius, 0.0);
    vec3 offset3 = vec3(cos(angle + 4.71238898038) * radius, sin(angle + 4.71238898038) * radius, 0.0);
    
    // Get noise at all 4 points
    float n0 = cnoise(noisePos + offset0);
    float n1 = cnoise(noisePos + offset1);
    float n2 = cnoise(noisePos + offset2);
    float n3 = cnoise(noisePos + offset3);
    
    // Smooth interpolation weights using cosine
    float w0 = (cos(angle) + 1.0) * 0.5;
    float w1 = (cos(angle + 1.57079632679) + 1.0) * 0.5;
    float w2 = (cos(angle + 3.14159265359) + 1.0) * 0.5;
    float w3 = (cos(angle + 4.71238898038) + 1.0) * 0.5;
    
    // Normalize weights
    float totalWeight = w0 + w1 + w2 + w3;
    w0 /= totalWeight;
    w1 /= totalWeight;
    w2 /= totalWeight;
    w3 /= totalWeight;
    
    // Blend all samples with amplitude boost to match single-sample strength
    // Blending reduces amplitude by ~30%, so we compensate
    float blendedNoise = n0 * w0 + n1 * w1 + n2 * w2 + n3 * w3;
    distortion = 0.75 * blendedNoise * 1.5;
  } else {
    // Normal linear time progression
    distortion = 0.75 * cnoise(noisePos + t);
  }

  vec3 pos = position + normal * distortion * uNoiseStrength * uLoadingTime;
  vPos = pos;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.);
}
`,_f={};Me(_f,{fragment:()=>zp,vertex:()=>Dp});var zp=`
#define STANDARD
#ifdef PHYSICAL
#define REFLECTIVITY
#define CLEARCOAT
#define TRANSMISSION
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef TRANSMISSION
uniform float transmission;
#endif
#ifdef REFLECTIVITY
uniform float reflectivity;
#endif
#ifdef CLEARCOAT
uniform float clearcoat;
uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
uniform vec3 sheen;
#endif
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <color_pars_fragment>
#include <common>
#include <dithering_pars_fragment>
#include <emissivemap_pars_fragment>
#include <lightmap_pars_fragment>
#include <map_pars_fragment>
#include <packing>
#include <uv2_pars_fragment>
#include <uv_pars_fragment>
// #include <transmissionmap_pars_fragment>
#include <bsdfs>
#include <bumpmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <shadowmap_pars_fragment>
// include를 통해 가져온 값은 대부분 환경, 빛 등을 계산하기 위해서 기본 fragment
// shader의 값들을 받아왔습니다. 일단은 무시하셔도 됩니다.
varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;
uniform float uC1r;
uniform float uC1g;
uniform float uC1b;
uniform float uC2r;
uniform float uC2g;
uniform float uC2b;
uniform float uC3r;
uniform float uC3g;
uniform float uC3b;
varying vec3 color1;
varying vec3 color2;
varying vec3 color3;
varying float distanceToCenter;


// for npm package, need to add this manually
// 'linearToRelativeLuminance' : function already has a body
float linearToRelativeLuminance2( const in vec3 color ) {
    vec3 weights = vec3( 0.2126, 0.7152, 0.0722 );
    return dot( weights, color.rgb );
}

void main() {
  //-------- basic gradient ------------
  vec3 color1 = vec3(uC1r, uC1g, uC1b);
  vec3 color2 = vec3(uC2r, uC2g, uC2b);
  vec3 color3 = vec3(uC3r, uC3g, uC3b);
  float clearcoat = 1.0;
  float clearcoatRoughness = 0.5;
#include <clipping_planes_fragment>

  float distanceToCenter = distance(vPos, vec3(0, 0, 0));
  // distanceToCenter로 중심점과의 거리를 구함.

  vec4 diffuseColor =
      vec4(mix(color3, mix(color2, color1, smoothstep(-1.0, 1.0, vPos.y)),
               distanceToCenter),
           1);

  //-------- materiality ------------
  ReflectedLight reflectedLight =
      ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  vec3 totalEmissiveRadiance = emissive;
#ifdef TRANSMISSION
  float totalTransmission = transmission;
#endif
#include <logdepthbuf_fragment>
#include <map_fragment>
#include <color_fragment>
#include <alphamap_fragment>
#include <alphatest_fragment>
#include <roughnessmap_fragment>
#include <metalnessmap_fragment>
#include <normal_fragment_begin>
#include <normal_fragment_maps>
#include <clearcoat_normal_fragment_begin>
#include <clearcoat_normal_fragment_maps>
#include <emissivemap_fragment>
// #include <transmissionmap_fragment>
#include <lights_physical_fragment>
#include <lights_fragment_begin>
#include <lights_fragment_maps>
#include <lights_fragment_end>
#include <aomap_fragment>
  vec3 outgoingLight =
      reflectedLight.directDiffuse + reflectedLight.indirectDiffuse +
      reflectedLight.directSpecular + reflectedLight.indirectSpecular;
//위에서 정의한 diffuseColor에 환경이나 반사값들을 반영한 값.
#ifdef TRANSMISSION
  diffuseColor.a *=
      mix(saturate(1. - totalTransmission +
                   linearToRelativeLuminance2(reflectedLight.directSpecular +
                                             reflectedLight.indirectSpecular)),
          1.0, metalness);
#endif
  gl_FragColor = vec4(outgoingLight, diffuseColor.a);
  // gl_FragColor가 fragment shader를 통해 나타나는 최종값으로, diffuseColor에서
  // 정의한 그라디언트 색상 위에 반사나 빛을 계산한 값을 최종값으로 정의.
  // gl_FragColor = vec4(mix(mix(color1, color3, smoothstep(-3.0, 3.0,vPos.x)),
  // color2, vNormal.z), 1.0); 위처럼 최종값을 그라디언트 값 자체를 넣으면 환경
  // 영향없는 그라디언트만 표현됨.

#include <tonemapping_fragment>
#include <encodings_fragment>
#include <fog_fragment>
#include <premultiplied_alpha_fragment>
#include <dithering_fragment>
}
`,Dp=`// #pragma glslify: pnoise = require(glsl-noise/periodic/3d)

vec3 mod289(vec3 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x)
{
  return mod289(((x*34.0)+1.0)*x);
}

vec4 taylorInvSqrt(vec4 r)
{
  return 1.79284291400159 - 0.85373472095314 * r;
}

vec3 fade(vec3 t) {
  return t*t*t*(t*(t*6.0-15.0)+10.0);
}

// Classic Perlin noise, periodic variant
float pnoise(vec3 P, vec3 rep)
{
  vec3 Pi0 = mod(floor(P), rep); // Integer part, modulo period
  vec3 Pi1 = mod(Pi0 + vec3(1.0), rep); // Integer part + 1, mod period
  Pi0 = mod289(Pi0);
  Pi1 = mod289(Pi1);
  vec3 Pf0 = fract(P); // Fractional part for interpolation
  vec3 Pf1 = Pf0 - vec3(1.0); // Fractional part - 1.0
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;

  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);

  vec4 gx0 = ixy0 * (1.0 / 7.0);
  vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);

  vec4 gx1 = ixy1 * (1.0 / 7.0);
  vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);

  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
  vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
  vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
  vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
  vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
  g000 *= norm0.x;
  g010 *= norm0.y;
  g100 *= norm0.z;
  g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
  g001 *= norm1.x;
  g011 *= norm1.y;
  g101 *= norm1.z;
  g111 *= norm1.w;

  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);

  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x);
  return 2.2 * n_xyz;
}


//-------- start here ------------

varying vec3 vNormal;
uniform float uTime;
uniform float uSpeed;
uniform float uLoop;
uniform float uLoopDuration;
uniform float uNoiseDensity;
uniform float uNoiseStrength;
uniform float uFrequency;
uniform float uAmplitude;
varying vec3 vPos;
varying float vDistort;
varying vec2 vUv;
varying vec3 vViewPosition;

#define STANDARD
#ifndef FLAT_SHADED
  #ifdef USE_TANGENT
    varying vec3 vTangent;
    varying vec3 vBitangent;
  #endif
#endif

#include <clipping_planes_pars_vertex>
#include <color_pars_vertex>
#include <common>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <morphtarget_pars_vertex>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
#include <uv2_pars_vertex>
#include <uv_pars_vertex>


// rotation
mat3 rotation3dY(float angle) {
  float s = sin(angle);
  float c = cos(angle);
  return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}

vec3 rotateY(vec3 v, float angle) { return rotation3dY(angle) * v; }

void main() {
  #include <beginnormal_vertex>
  #include <color_vertex>
  #include <defaultnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <uv2_vertex>
  #include <uv_vertex>
  #ifndef FLAT_SHADED
    vNormal = normalize(transformedNormal);
  #ifdef USE_TANGENT
    vTangent = normalize(transformedTangent);
    vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);
  #endif
  #endif
  #include <begin_vertex>

  #include <clipping_planes_vertex>
  #include <displacementmap_vertex>
  #include <logdepthbuf_vertex>
  #include <morphtarget_vertex>
  #include <project_vertex>
  #include <skinning_vertex>
    vViewPosition = -mvPosition.xyz;
  #include <fog_vertex>
  #include <shadowmap_vertex>
  #include <worldpos_vertex>

  //-------- start vertex ------------
  float t = uTime * uSpeed;
  
  // For seamless loops, sample noise using 4D-like circular interpolation
  float distortion;
  float angle;
  
  if (uLoop > 0.5) {
    // Create truly dynamic seamless loop using 4D noise simulation
    float loopProgress = uTime / uLoopDuration;
    float loopAngle = loopProgress * 6.28318530718; // 2*PI
    
    // Radius scales with speed to maintain consistent visual speed
    float radius = 5.0 * uSpeed;
    
    // Sample 4 noise values at cardinal points
    vec3 offset0 = vec3(cos(loopAngle) * radius, sin(loopAngle) * radius, 0.0);
    vec3 offset1 = vec3(cos(loopAngle + 1.57079632679) * radius, sin(loopAngle + 1.57079632679) * radius, 0.0);
    vec3 offset2 = vec3(cos(loopAngle + 3.14159265359) * radius, sin(loopAngle + 3.14159265359) * radius, 0.0);
    vec3 offset3 = vec3(cos(loopAngle + 4.71238898038) * radius, sin(loopAngle + 4.71238898038) * radius, 0.0);
    
    // Get noise at all 4 points
    float n0 = pnoise((normal + offset0) * uNoiseDensity, vec3(10.0));
    float n1 = pnoise((normal + offset1) * uNoiseDensity, vec3(10.0));
    float n2 = pnoise((normal + offset2) * uNoiseDensity, vec3(10.0));
    float n3 = pnoise((normal + offset3) * uNoiseDensity, vec3(10.0));
    
    // Smooth interpolation weights
    float w0 = (cos(loopAngle) + 1.0) * 0.5;
    float w1 = (cos(loopAngle + 1.57079632679) + 1.0) * 0.5;
    float w2 = (cos(loopAngle + 3.14159265359) + 1.0) * 0.5;
    float w3 = (cos(loopAngle + 4.71238898038) + 1.0) * 0.5;
    
    float totalWeight = w0 + w1 + w2 + w3;
    w0 /= totalWeight;
    w1 /= totalWeight;
    w2 /= totalWeight;
    w3 /= totalWeight;
    
    // Blend samples with amplitude boost to match single-sample strength
    float blendedNoise = n0 * w0 + n1 * w1 + n2 * w2 + n3 * w3;
    distortion = blendedNoise * 1.5 * uNoiseStrength;
    
    // Apply loop to spiral effect with blended offset
    float angleOffset = offset0.x * w0 + offset1.x * w1 + offset2.x * w2 + offset3.x * w3;
    angle = sin(uv.y * uFrequency + angleOffset) * uAmplitude;
  } else {
    // Normal linear time progression
    distortion = pnoise((normal + t) * uNoiseDensity, vec3(10.0)) * uNoiseStrength;
    angle = sin(uv.y * uFrequency + t) * uAmplitude;
  }
  
  vec3 pos = position + (normal * distortion);
  pos = rotateY(pos, angle);

  vPos = pos;
  vDistort = distortion;
  vNormal = normal;
  vUv = uv;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.);
}
`,yf={};Me(yf,{fragment:()=>Ap,vertex:()=>Np});var Ap=`
#define STANDARD
#ifdef PHYSICAL
#define REFLECTIVITY
#define CLEARCOAT
#define TRANSMISSION
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

#ifdef TRANSMISSION
uniform float transmission;
#endif
#ifdef REFLECTIVITY
uniform float reflectivity;
#endif
#ifdef CLEARCOAT
uniform float clearcoat;
uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
uniform vec3 sheen;
#endif
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <color_pars_fragment>
#include <common>
#include <dithering_pars_fragment>
#include <emissivemap_pars_fragment>
#include <lightmap_pars_fragment>
#include <map_pars_fragment>
#include <packing>
#include <uv2_pars_fragment>
#include <uv_pars_fragment>
// #include <transmissionmap_pars_fragment>
#include <bsdfs>
#include <bumpmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <shadowmap_pars_fragment>
// include를 통해 가져온 값은 대부분 환경, 빛 등을 계산하기 위해서 기본 fragment
// shader의 값들을 받아왔습니다. 일단은 무시하셔도 됩니다.

varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;

uniform float uC1r;
uniform float uC1g;
uniform float uC1b;
uniform float uC2r;
uniform float uC2g;
uniform float uC2b;
uniform float uC3r;
uniform float uC3g;
uniform float uC3b;

varying vec3 color1;
varying vec3 color2;
varying vec3 color3;

// for npm package, need to add this manually
// 'linearToRelativeLuminance' : function already has a body
float linearToRelativeLuminance2( const in vec3 color ) {
    vec3 weights = vec3( 0.2126, 0.7152, 0.0722 );
    return dot( weights, color.rgb );
}

void main() {

  //-------- basic gradient ------------
  vec3 color1 = vec3(uC1r, uC1g, uC1b);
  vec3 color2 = vec3(uC2r, uC2g, uC2b);
  vec3 color3 = vec3(uC3r, uC3g, uC3b);
  float clearcoat = 1.0;
  float clearcoatRoughness = 0.5;

  #include <clipping_planes_fragment>

  vec4 diffuseColor = vec4(
      mix(mix(color1, color2, smoothstep(-3.0, 3.0, vPos.x)), color3, vPos.z),
      1);
  // diffuseColor는 오브젝트의 베이스 색상 (환경이나 빛이 고려되지 않은 본연의
  // 색)

  // mix(x, y, a): a를 축으로 했을 때 가장 낮은 값에서 x값의 영향력을 100%, 가장
  // 높은 값에서 y값의 영향력을 100%로 만든다. smoothstep(x, y, a): a축을
  // 기준으로 x를 최소값, y를 최대값으로 그 사이의 값을 쪼갠다. x와 y 사이를
  // 0-100 사이의 그라디언트처럼 단계별로 표현하고, x 미만의 값은 0, y 이상의
  // 값은 100으로 처리

  // 1. smoothstep(-3.0, 3.0,vPos.x)로 x축의 그라디언트가 표현 될 범위를 -3,
  // 3으로 정한다.
  // 2. mix(color1, color3, smoothstep(-3.0, 3.0,vPos.x))로 color1과 color3을
  // 위의 범위 안에서 그라디언트로 표현한다.
  // 예를 들어 color1이 노랑, color3이 파랑이라고 치면, x축 기준 -3부터 3까지
  // 노랑과 파랑 사이의 그라디언트가 나타나고, -3보다 작은 값에서는 계속 노랑,
  // 3보다 큰 값에서는 계속 파랑이 나타난다.
  // 3. mix()를 한 번 더 사용해서 위의 그라디언트와 color2를 z축 기준으로
  // 분배한다.

  //-------- materiality ------------
  ReflectedLight reflectedLight =
      ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  vec3 totalEmissiveRadiance = emissive;

  #ifdef TRANSMISSION
    float totalTransmission = transmission;
  #endif
  #include <logdepthbuf_fragment>
  #include <map_fragment>
  #include <color_fragment>
  #include <alphamap_fragment>
  #include <alphatest_fragment>
  #include <roughnessmap_fragment>
  #include <metalnessmap_fragment>
  #include <normal_fragment_begin>
  #include <normal_fragment_maps>
  #include <clearcoat_normal_fragment_begin>
  #include <clearcoat_normal_fragment_maps>
  #include <emissivemap_fragment>
  // #include <transmissionmap_fragment>
  #include <lights_physical_fragment>
  #include <lights_fragment_begin>
  #include <lights_fragment_maps>
  #include <lights_fragment_end>
  #include <aomap_fragment>
    vec3 outgoingLight =
        reflectedLight.directDiffuse + reflectedLight.indirectDiffuse +
        reflectedLight.directSpecular + reflectedLight.indirectSpecular;
    //위에서 정의한 diffuseColor에 환경이나 반사값들을 반영한 값.
  #ifdef TRANSMISSION
    diffuseColor.a *=
        mix(saturate(1. - totalTransmission +
                    linearToRelativeLuminance2(reflectedLight.directSpecular +
                                              reflectedLight.indirectSpecular)),
            1.0, metalness);
  #endif


  #include <tonemapping_fragment>
  #include <encodings_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>


  gl_FragColor = vec4(outgoingLight, diffuseColor.a);
  // gl_FragColor가 fragment shader를 통해 나타나는 최종값으로, diffuseColor에서
  // 정의한 그라디언트 색상 위에 반사나 빛을 계산한 값을 최종값으로 정의.
  // gl_FragColor = vec4(mix(mix(color1, color3, smoothstep(-3.0, 3.0,vPos.x)),
  // color2, vNormal.z), 1.0); 위처럼 최종값을 그라디언트 값 자체를 넣으면 환경
  // 영향없는 그라디언트만 표현됨.
}
`,Np=`// #pragma glslify: cnoise3 = require(glsl-noise/classic/3d) 
vec3 mod289(vec3 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x)
{
  return mod289(((x*34.0)+1.0)*x);
}

vec4 taylorInvSqrt(vec4 r)
{
  return 1.79284291400159 - 0.85373472095314 * r;
}

vec3 fade(vec3 t) {
  return t*t*t*(t*(t*6.0-15.0)+10.0);
}

float cnoise(vec3 P)
{
  vec3 Pi0 = floor(P); // Integer part for indexing
  vec3 Pi1 = Pi0 + vec3(1.0); // Integer part + 1
  Pi0 = mod289(Pi0);
  Pi1 = mod289(Pi1);
  vec3 Pf0 = fract(P); // Fractional part for interpolation
  vec3 Pf1 = Pf0 - vec3(1.0); // Fractional part - 1.0
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;

  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);

  vec4 gx0 = ixy0 * (1.0 / 7.0);
  vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);

  vec4 gx1 = ixy1 * (1.0 / 7.0);
  vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);

  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
  vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
  vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
  vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
  vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
  g000 *= norm0.x;
  g010 *= norm0.y;
  g100 *= norm0.z;
  g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
  g001 *= norm1.x;
  g011 *= norm1.y;
  g101 *= norm1.z;
  g111 *= norm1.w;

  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);

  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x); 
  return 2.2 * n_xyz;
}

//-------- start here ------------

mat3 rotation3dY(float angle) {
  float s = sin(angle);
  float c = cos(angle);

  return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}

vec3 rotateY(vec3 v, float angle) { return rotation3dY(angle) * v; }

varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;

uniform float uTime;
uniform float uSpeed;
uniform float uLoop;
uniform float uLoopDuration;
uniform float uNoiseDensity;
uniform float uNoiseStrength;

#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <clipping_planes_pars_vertex>
#include <color_pars_vertex>
#include <common>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <morphtarget_pars_vertex>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
#include <uv2_pars_vertex>
#include <uv_pars_vertex>

void main() {

  #include <beginnormal_vertex>
  #include <color_vertex>
  #include <defaultnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <uv2_vertex>
  #include <uv_vertex>
  #ifndef FLAT_SHADED
    vNormal = normalize(transformedNormal);
  #ifdef USE_TANGENT
    vTangent = normalize(transformedTangent);
    vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);
  #endif
  #endif
  #include <begin_vertex>

  #include <clipping_planes_vertex>
  #include <displacementmap_vertex>
  #include <logdepthbuf_vertex>
  #include <morphtarget_vertex>
  #include <project_vertex>
  #include <skinning_vertex>
    vViewPosition = -mvPosition.xyz;
  #include <fog_vertex>
  #include <shadowmap_vertex>
  #include <worldpos_vertex>

  //-------- start vertex ------------
  float t = uTime * uSpeed;
  
  // For seamless loops, sample noise using 4D-like circular interpolation
  vec3 noisePos = 0.43 * position * uNoiseDensity;
  float distortion;
  
  if (uLoop > 0.5) {
    // Create truly dynamic seamless loop using 4D noise simulation
    float loopProgress = uTime / uLoopDuration;
    float angle = loopProgress * 6.28318530718; // 2*PI
    
    // Radius scales with speed to maintain consistent visual speed
    float radius = 5.0 * uSpeed;
    
    // Sample 4 noise values at cardinal points
    vec3 offset0 = vec3(cos(angle) * radius, sin(angle) * radius, 0.0);
    vec3 offset1 = vec3(cos(angle + 1.57079632679) * radius, sin(angle + 1.57079632679) * radius, 0.0);
    vec3 offset2 = vec3(cos(angle + 3.14159265359) * radius, sin(angle + 3.14159265359) * radius, 0.0);
    vec3 offset3 = vec3(cos(angle + 4.71238898038) * radius, sin(angle + 4.71238898038) * radius, 0.0);
    
    // Get noise at all 4 points
    float n0 = cnoise(noisePos + offset0);
    float n1 = cnoise(noisePos + offset1);
    float n2 = cnoise(noisePos + offset2);
    float n3 = cnoise(noisePos + offset3);
    
    // Smooth interpolation weights
    float w0 = (cos(angle) + 1.0) * 0.5;
    float w1 = (cos(angle + 1.57079632679) + 1.0) * 0.5;
    float w2 = (cos(angle + 3.14159265359) + 1.0) * 0.5;
    float w3 = (cos(angle + 4.71238898038) + 1.0) * 0.5;
    
    float totalWeight = w0 + w1 + w2 + w3;
    w0 /= totalWeight;
    w1 /= totalWeight;
    w2 /= totalWeight;
    w3 /= totalWeight;
    
    // Blend samples with amplitude boost to match single-sample strength
    float blendedNoise = n0 * w0 + n1 * w1 + n2 * w2 + n3 * w3;
    distortion = 0.75 * blendedNoise * 1.5;
  } else {
    // Normal linear time progression
    distortion = 0.75 * cnoise(noisePos + t);
  }

  vec3 pos = position + normal * distortion * uNoiseStrength;
  vPos = pos;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.);
}
`,xf={};Me(xf,{plane:()=>hf,sphere:()=>_f,waterPlane:()=>yf});var Cf={};Me(Cf,{fragment:()=>Lp,vertex:()=>Op});var Lp=`// Glass Plane Fragment Shader - Transparency & Refraction

#define STANDARD
#ifdef PHYSICAL
#define REFLECTIVITY
#define CLEARCOAT
#define TRANSMISSION
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

// transmission is already defined by Three.js when TRANSMISSION is enabled
#ifdef REFLECTIVITY
uniform float reflectivity;
#endif
#ifdef CLEARCOAT
uniform float clearcoat;
uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
uniform vec3 sheen;
#endif

varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif

#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <color_pars_fragment>
#include <common>
#include <dithering_pars_fragment>
#include <emissivemap_pars_fragment>
#include <lightmap_pars_fragment>
#include <map_pars_fragment>
#include <packing>
#include <uv2_pars_fragment>
#include <uv_pars_fragment>
#include <bsdfs>
#include <bumpmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <shadowmap_pars_fragment>
#include <transmission_pars_fragment>

// Custom uniforms for glass effect
uniform float uTime;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
uniform float uTransparency;
uniform float uRefraction;
uniform float uChromaticAberration;
uniform float uFresnelPower;
uniform float uReflectivity;
// envMap and envMapIntensity are provided by Three.js

varying vec2 vUv;
varying vec3 vPosition;
varying vec3 vNormal;
varying vec3 vGlassWorldPos;
varying vec3 vReflect;
varying vec3 vRefract;

// Fresnel calculation
float fresnel(vec3 viewDirection, vec3 normal, float power) {
  return pow(1.0 - dot(viewDirection, normal), power);
}

// Chromatic aberration for refraction
vec3 chromaticRefraction(vec3 viewDirection, vec3 normal, float ior, float chromaticStrength) {
  vec3 refractedR = refract(viewDirection, normal, 1.0 / (ior - chromaticStrength));
  vec3 refractedG = refract(viewDirection, normal, 1.0 / ior);
  vec3 refractedB = refract(viewDirection, normal, 1.0 / (ior + chromaticStrength));
  
  #ifdef ENVMAP_TYPE_CUBE
  return vec3(
    textureCube(envMap, refractedR).r,
    textureCube(envMap, refractedG).g,
    textureCube(envMap, refractedB).b
  );
  #else
  return vec3(0.5);
  #endif
}

void main() {
  #include <clipping_planes_fragment>
  
  vec4 diffuseColor = vec4(diffuse, opacity);
  ReflectedLight reflectedLight = ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  vec3 totalEmissiveRadiance = emissive;
  
  #include <logdepthbuf_fragment>
  #include <map_fragment>
  #include <color_fragment>
  #include <alphamap_fragment>
  #include <alphatest_fragment>
  #include <specularmap_fragment>
  #include <roughnessmap_fragment>
  #include <metalnessmap_fragment>
  #include <normal_fragment_begin>
  #include <normal_fragment_maps>
  #include <clearcoat_normal_fragment_begin>
  #include <clearcoat_normal_fragment_maps>
  #include <emissivemap_fragment>
  
  // Glass-specific calculations
  vec3 viewDirection = normalize(vViewPosition);
  vec3 worldNormal = normalize(vNormal);
  
  // Calculate Fresnel effect
  float fresnelFactor = fresnel(viewDirection, worldNormal, uFresnelPower);
  
  // Base glass color gradient
  vec3 gradientColor = mix(uColor1, uColor2, vUv.y);
  gradientColor = mix(gradientColor, uColor3, fresnelFactor);
  
  // Reflection
  #ifdef ENVMAP_TYPE_CUBE
  vec3 reflectionColor = textureCube(envMap, vReflect).rgb * envMapIntensity;
  #else
  vec3 reflectionColor = vec3(0.5);
  #endif
  
  // Refraction with chromatic aberration
  vec3 refractionColor;
  #ifdef ENVMAP_TYPE_CUBE
  if (uChromaticAberration > 0.0) {
    refractionColor = chromaticRefraction(-viewDirection, worldNormal, uRefraction, uChromaticAberration);
  } else {
    refractionColor = textureCube(envMap, vRefract).rgb;
  }
  refractionColor *= envMapIntensity;
  #else
  refractionColor = vec3(0.3);
  #endif
  
  // Mix reflection and refraction based on Fresnel
  vec3 envColor = mix(refractionColor, reflectionColor, fresnelFactor * uReflectivity);
  
  // Combine with gradient color
  vec3 finalColor = mix(gradientColor, envColor, 0.7);
  
  // Apply transparency
  float finalAlpha = mix(uTransparency, 1.0, fresnelFactor * 0.5);
  
  // Set diffuse color for standard lighting
  diffuseColor.rgb = finalColor;
  diffuseColor.a = finalAlpha;
  
  // Skip transmission_fragment to avoid conflicts
  
  vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + 
                       reflectedLight.directSpecular + reflectedLight.indirectSpecular + 
                       totalEmissiveRadiance;
  
  // Add our glass color contribution
  outgoingLight += finalColor * 0.8;
  
  gl_FragColor = vec4(outgoingLight, diffuseColor.a);
  
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>
}
`,Op=`// Glass Plane Vertex Shader - Refraction & Transparency Effects

#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <clipping_planes_pars_vertex>
#include <color_pars_vertex>
#include <common>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <morphtarget_pars_vertex>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
#include <uv2_pars_vertex>
#include <uv_pars_vertex>

varying vec2 vUv;
varying vec3 vPosition;
varying vec3 vNormal;
varying vec3 vGlassWorldPos;
varying vec3 vReflect;
varying vec3 vRefract;

uniform float uTime;
uniform float uSpeed;
uniform float uWaveAmplitude;
uniform float uWaveFrequency;
uniform float uNoiseStrength;
uniform float uDistortion;

// Noise functions for glass distortion
vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x) {
  return mod289(((x * 34.0) + 1.0) * x);
}

vec4 taylorInvSqrt(vec4 r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1),
    dot(p2, x2), dot(p3, x3)));
}

void main() {
  #include <uv_pars_vertex>
  #include <uv_vertex>
  #include <uv2_pars_vertex>
  #include <uv2_vertex>
  #include <color_pars_vertex>
  #include <color_vertex>
  #include <morphcolor_vertex>
  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <defaultnormal_vertex>
  #include <normal_vertex>
  
  #ifndef FLAT_SHADED
  vNormal = normalize(transformedNormal);
  #ifdef USE_TANGENT
  vTangent = normalize(transformedTangent);
  vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);
  #endif
  #endif
  
  #include <begin_vertex>
  #include <morphtarget_vertex>
  #include <skinning_vertex>
  #include <displacementmap_vertex>
  
  // Pass UV coordinates
  vUv = uv;

  // Calculate time-based animation
  float time = uTime * uSpeed;
  
  // Create subtle wave distortion for glass effect
  float waveX = sin(position.x * uWaveFrequency + time) * uWaveAmplitude;
  float waveY = cos(position.y * uWaveFrequency + time) * uWaveAmplitude;
  float waveZ = sin(position.z * uWaveFrequency + time * 0.5) * uWaveAmplitude * 0.5;
  
  // Add noise for organic glass distortion
  vec3 noisePos = position + vec3(time * 0.1);
  float noise = snoise(noisePos * 0.5) * uNoiseStrength;
  
  // Apply distortion to transformed position
  transformed += vec3(waveX, waveY, waveZ) * uDistortion + normal * noise;
  
  #include <project_vertex>
  #include <logdepthbuf_vertex>
  #include <clipping_planes_vertex>
  
  vViewPosition = -mvPosition.xyz;
  vPosition = transformed;
  
  // Calculate world position for refraction
  vec4 worldPosition = modelMatrix * vec4(transformed, 1.0);
  vGlassWorldPos = worldPosition.xyz;
  
  // Calculate reflection and refraction vectors
  vec3 worldNormal = normalize(mat3(modelMatrix) * normal);
  vec3 viewVector = normalize(cameraPosition - worldPosition.xyz);
  
  // Reflection vector
  vReflect = reflect(-viewVector, worldNormal);
  
  // Refraction vector with index of refraction for glass (1.5)
  float ior = 1.5;
  vRefract = refract(-viewVector, worldNormal, 1.0 / ior);
  
  #include <fog_vertex>
  #include <shadowmap_vertex>
}
`,wf={};Me(wf,{fragment:()=>kp,vertex:()=>Bp});var kp=`// Glass Sphere Fragment Shader - Transparency & Refraction

#define STANDARD
#ifdef PHYSICAL
#define REFLECTIVITY
#define CLEARCOAT
#define TRANSMISSION
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

// transmission is already defined by Three.js when TRANSMISSION is enabled
#ifdef REFLECTIVITY
uniform float reflectivity;
#endif
#ifdef CLEARCOAT
uniform float clearcoat;
uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
uniform vec3 sheen;
#endif

varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif

#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <color_pars_fragment>
#include <common>
#include <dithering_pars_fragment>
#include <emissivemap_pars_fragment>
#include <lightmap_pars_fragment>
#include <map_pars_fragment>
#include <packing>
#include <uv2_pars_fragment>
#include <uv_pars_fragment>
#include <bsdfs>
#include <bumpmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <shadowmap_pars_fragment>
#include <transmission_pars_fragment>

// Custom uniforms for glass effect
uniform float uTime;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
uniform float uTransparency;
uniform float uRefraction;
uniform float uChromaticAberration;
uniform float uFresnelPower;
uniform float uReflectivity;
// envMap and envMapIntensity are provided by Three.js

varying vec2 vUv;
varying vec3 vPosition;
varying vec3 vNormal;
varying vec3 vGlassWorldPos;
varying vec3 vReflect;
varying vec3 vRefract;
varying float vDistortion;

// Fresnel calculation
float fresnel(vec3 viewDirection, vec3 normal, float power) {
  return pow(1.0 - abs(dot(viewDirection, normal)), power);
}

// Chromatic aberration for refraction
vec3 chromaticRefraction(vec3 viewDirection, vec3 normal, float ior, float chromaticStrength) {
  vec3 refractedR = refract(viewDirection, normal, 1.0 / (ior - chromaticStrength));
  vec3 refractedG = refract(viewDirection, normal, 1.0 / ior);
  vec3 refractedB = refract(viewDirection, normal, 1.0 / (ior + chromaticStrength));
  
  #ifdef ENVMAP_TYPE_CUBE
  return vec3(
    textureCube(envMap, refractedR).r,
    textureCube(envMap, refractedG).g,
    textureCube(envMap, refractedB).b
  );
  #else
  return vec3(0.5);
  #endif
}

// Caustics simulation for sphere
float caustics(vec3 position, float time) {
  float c1 = sin(position.x * 4.0 + time) * sin(position.y * 4.0 + time * 0.8);
  float c2 = sin(position.z * 3.0 - time * 1.2) * sin(position.x * 3.0 + time);
  return (c1 + c2) * 0.5 + 0.5;
}

void main() {
  #include <clipping_planes_fragment>
  
  vec4 diffuseColor = vec4(diffuse, opacity);
  ReflectedLight reflectedLight = ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  vec3 totalEmissiveRadiance = emissive;
  
  #include <logdepthbuf_fragment>
  #include <map_fragment>
  #include <color_fragment>
  #include <alphamap_fragment>
  #include <alphatest_fragment>
  #include <specularmap_fragment>
  #include <roughnessmap_fragment>
  #include <metalnessmap_fragment>
  #include <normal_fragment_begin>
  #include <normal_fragment_maps>
  #include <clearcoat_normal_fragment_begin>
  #include <clearcoat_normal_fragment_maps>
  #include <emissivemap_fragment>
  
  // Glass-specific calculations
  vec3 viewDirection = normalize(vViewPosition);
  vec3 worldNormal = normalize(vNormal);
  
  // Calculate Fresnel effect
  float fresnelFactor = fresnel(viewDirection, worldNormal, uFresnelPower);
  
  // For sphere, use spherical UV mapping for gradient
  float sphericalU = atan(vPosition.z, vPosition.x) / (2.0 * PI) + 0.5;
  float sphericalV = acos(vPosition.y / length(vPosition)) / PI;
  vec2 sphericalUV = vec2(sphericalU, sphericalV);
  
  // Create color gradient based on spherical coordinates
  vec3 gradientColor = mix(uColor1, uColor2, sphericalUV.y);
  gradientColor = mix(gradientColor, uColor3, pow(fresnelFactor, 1.5));
  
  // Add caustics effect for sphere
  float causticsValue = caustics(vGlassWorldPos, uTime);
  gradientColor += vec3(causticsValue * 0.1);
  
  // Reflection
  #ifdef ENVMAP_TYPE_CUBE
  vec3 reflectionColor = textureCube(envMap, vReflect).rgb * envMapIntensity;
  #else
  vec3 reflectionColor = vec3(0.5);
  #endif
  
  // Refraction with chromatic aberration (enhanced for sphere)
  vec3 refractionColor;
  #ifdef ENVMAP_TYPE_CUBE
  if (uChromaticAberration > 0.0) {
    float chromaticIntensity = uChromaticAberration * (1.0 + vDistortion * 0.5);
    refractionColor = chromaticRefraction(-viewDirection, worldNormal, uRefraction, chromaticIntensity);
  } else {
    refractionColor = textureCube(envMap, vRefract).rgb;
  }
  refractionColor *= envMapIntensity;
  #else
  refractionColor = vec3(0.3);
  #endif
  
  // Mix reflection and refraction based on Fresnel (stronger effect for sphere)
  vec3 envColor = mix(refractionColor, reflectionColor, fresnelFactor * uReflectivity);
  
  // Add inner glow effect for sphere
  float innerGlow = pow(1.0 - abs(dot(viewDirection, worldNormal)), 3.0);
  vec3 glowColor = mix(uColor2, uColor3, innerGlow) * innerGlow * 0.5;
  
  // Combine all effects
  vec3 finalColor = mix(gradientColor, envColor, 0.8) + glowColor;
  
  // Apply transparency with sphere thickness consideration
  float thickness = 1.0 - pow(abs(dot(viewDirection, worldNormal)), 0.5);
  float finalAlpha = mix(uTransparency * thickness, 1.0, fresnelFactor * 0.7);
  
  // Set diffuse color for standard lighting
  diffuseColor.rgb = finalColor;
  diffuseColor.a = finalAlpha;
  
  // Skip transmission_fragment to avoid conflicts
  
  vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + 
                       reflectedLight.directSpecular + reflectedLight.indirectSpecular + 
                       totalEmissiveRadiance;
  
  // Add our glass color contribution
  outgoingLight += finalColor * 0.9;
  
  gl_FragColor = vec4(outgoingLight, diffuseColor.a);
  
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>
}
`,Bp=`// Glass Sphere Vertex Shader - Refraction & Transparency Effects

#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <clipping_planes_pars_vertex>
#include <color_pars_vertex>
#include <common>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <morphtarget_pars_vertex>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
#include <uv2_pars_vertex>
#include <uv_pars_vertex>

varying vec2 vUv;
varying vec3 vPosition;
varying vec3 vNormal;
varying vec3 vGlassWorldPos;
varying vec3 vReflect;
varying vec3 vRefract;
varying float vDistortion;

uniform float uTime;
uniform float uSpeed;
uniform float uWaveAmplitude;
uniform float uWaveFrequency;
uniform float uNoiseStrength;
uniform float uDistortion;

// Noise functions for glass distortion
vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x) {
  return mod289(((x * 34.0) + 1.0) * x);
}

vec4 taylorInvSqrt(vec4 r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1),
    dot(p2, x2), dot(p3, x3)));
}

void main() {
  #include <uv_pars_vertex>
  #include <uv_vertex>
  #include <uv2_pars_vertex>
  #include <uv2_vertex>
  #include <color_pars_vertex>
  #include <color_vertex>
  #include <morphcolor_vertex>
  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <defaultnormal_vertex>
  #include <normal_vertex>
  
  #ifndef FLAT_SHADED
  vNormal = normalize(transformedNormal);
  #ifdef USE_TANGENT
  vTangent = normalize(transformedTangent);
  vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);
  #endif
  #endif
  
  #include <begin_vertex>
  #include <morphtarget_vertex>
  #include <skinning_vertex>
  #include <displacementmap_vertex>
  
  // Pass UV coordinates
  vUv = uv;

  // Calculate time-based animation
  float time = uTime * uSpeed;
  
  // For sphere, use spherical coordinates for better distortion
  float theta = atan(position.z, position.x);
  float phi = acos(position.y / length(position));
  
  // Create waves based on spherical coordinates
  float waveTheta = sin(theta * uWaveFrequency * 2.0 + time) * uWaveAmplitude;
  float wavePhi = cos(phi * uWaveFrequency + time * 1.5) * uWaveAmplitude;
  
  // Add noise for organic glass distortion
  vec3 noisePos = position + vec3(time * 0.1);
  float noise = snoise(noisePos * 0.8) * uNoiseStrength;
  
  // Calculate distortion based on position on sphere
  float distortionAmount = (waveTheta + wavePhi) * uDistortion + noise;
  vDistortion = distortionAmount;
  
  // Apply distortion along normal for sphere
  transformed += normal * distortionAmount;
  
  #include <project_vertex>
  #include <logdepthbuf_vertex>
  #include <clipping_planes_vertex>
  
  vViewPosition = -mvPosition.xyz;
  vPosition = transformed;
  
  // Calculate world position for refraction
  vec4 worldPosition = modelMatrix * vec4(transformed, 1.0);
  vGlassWorldPos = worldPosition.xyz;
  
  // Calculate reflection and refraction vectors
  vec3 worldNormal = normalize(mat3(modelMatrix) * normal);
  vec3 viewVector = normalize(cameraPosition - worldPosition.xyz);
  
  // Reflection vector
  vReflect = reflect(-viewVector, worldNormal);
  
  // Refraction vector with index of refraction for glass (1.5)
  // For sphere, adjust IOR based on curvature
  float ior = 1.5 + sin(theta * 2.0 + time) * 0.1;
  vRefract = refract(-viewVector, worldNormal, 1.0 / ior);
  
  #include <fog_vertex>
  #include <shadowmap_vertex>
}
`,Ef={};Me(Ef,{fragment:()=>Rp,vertex:()=>Fp});var Rp=`// Glass WaterPlane Fragment Shader - Liquid Glass Effect

#define STANDARD
#ifdef PHYSICAL
#define REFLECTIVITY
#define CLEARCOAT
#define TRANSMISSION
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

// transmission is already defined by Three.js when TRANSMISSION is enabled
#ifdef REFLECTIVITY
uniform float reflectivity;
#endif
#ifdef CLEARCOAT
uniform float clearcoat;
uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
uniform vec3 sheen;
#endif

varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif

#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <color_pars_fragment>
#include <common>
#include <dithering_pars_fragment>
#include <emissivemap_pars_fragment>
#include <lightmap_pars_fragment>
#include <map_pars_fragment>
#include <packing>
#include <uv2_pars_fragment>
#include <uv_pars_fragment>
#include <bsdfs>
#include <bumpmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <shadowmap_pars_fragment>
#include <transmission_pars_fragment>

// Custom uniforms for liquid glass effect
uniform float uTime;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
uniform float uTransparency;
uniform float uRefraction;
uniform float uChromaticAberration;
uniform float uFresnelPower;
uniform float uReflectivity;
// envMap and envMapIntensity are provided by Three.js
uniform float uLiquidEffect;
uniform float uFoamIntensity;

varying vec2 vUv;
varying vec3 vPosition;
varying vec3 vNormal;
varying vec3 vGlassWorldPos;
varying vec3 vReflect;
varying vec3 vRefract;
varying float vWaveHeight;
varying vec3 vWaveNormal;

// Fresnel calculation
float fresnel(vec3 viewDirection, vec3 normal, float power) {
  return pow(1.0 - abs(dot(viewDirection, normal)), power);
}

// Chromatic aberration for refraction
vec3 chromaticRefraction(vec3 viewDirection, vec3 normal, float ior, float chromaticStrength) {
  vec3 refractedR = refract(viewDirection, normal, 1.0 / (ior - chromaticStrength));
  vec3 refractedG = refract(viewDirection, normal, 1.0 / ior);
  vec3 refractedB = refract(viewDirection, normal, 1.0 / (ior + chromaticStrength));
  
  #ifdef ENVMAP_TYPE_CUBE
  vec3 result = vec3(
    textureCube(envMap, refractedR).r,
    textureCube(envMap, refractedG).g,
    textureCube(envMap, refractedB).b
  );
  
  // Add distortion based on wave height
  float distortion = vWaveHeight * 0.1;
  result = mix(result, textureCube(envMap, refractedG + vec3(distortion)).rgb, 0.3);
  #else
  vec3 result = vec3(0.5);
  #endif
  
  return result;
}

// Foam effect for water surface
float foam(vec2 uv, float waveHeight, float time) {
  float foamThreshold = 0.3;
  float foamAmount = smoothstep(foamThreshold - 0.1, foamThreshold + 0.1, abs(waveHeight));
  
  // Add foam texture pattern
  float foamPattern = sin(uv.x * 40.0 + time) * cos(uv.y * 30.0 - time * 0.5);
  foamPattern += sin(uv.x * 25.0 - time * 0.8) * sin(uv.y * 35.0 + time);
  foamPattern = clamp(foamPattern * 0.5 + 0.5, 0.0, 1.0);
  
  return foamAmount * foamPattern;
}

// Caustics for underwater effect
vec3 caustics(vec3 position, float time) {
  float c1 = sin(position.x * 6.0 + time * 1.5) * sin(position.z * 6.0 + time);
  float c2 = cos(position.x * 4.0 - time) * cos(position.z * 5.0 + time * 1.2);
  float c3 = sin((position.x + position.z) * 3.0 + time * 0.8);
  
  float causticPattern = (c1 + c2 + c3) / 3.0;
  causticPattern = pow(max(0.0, causticPattern), 2.0);
  
  return vec3(causticPattern) * vec3(0.3, 0.6, 1.0);
}

void main() {
  #include <clipping_planes_fragment>
  
  vec4 diffuseColor = vec4(diffuse, opacity);
  ReflectedLight reflectedLight = ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  vec3 totalEmissiveRadiance = emissive;
  
  #include <logdepthbuf_fragment>
  #include <map_fragment>
  #include <color_fragment>
  #include <alphamap_fragment>
  #include <alphatest_fragment>
  #include <specularmap_fragment>
  #include <roughnessmap_fragment>
  #include <metalnessmap_fragment>
  #include <normal_fragment_begin>
  #include <normal_fragment_maps>
  #include <clearcoat_normal_fragment_begin>
  #include <clearcoat_normal_fragment_maps>
  #include <emissivemap_fragment>
  
  // Use wave normal for more accurate water surface
  vec3 viewDirection = normalize(vViewPosition);
  vec3 worldNormal = normalize(vWaveNormal);
  
  // Calculate Fresnel effect
  float fresnelFactor = fresnel(viewDirection, worldNormal, uFresnelPower);
  
  // Water color gradient with depth effect
  float depth = 1.0 - abs(vWaveHeight) * 2.0;
  vec3 shallowColor = mix(uColor1, uColor2, vUv.y);
  vec3 deepColor = mix(uColor2, uColor3, depth);
  vec3 gradientColor = mix(shallowColor, deepColor, fresnelFactor);
  
  // Add foam effect
  float foamAmount = foam(vUv, vWaveHeight, uTime) * uFoamIntensity;
  vec3 foamColor = vec3(1.0, 1.0, 1.0);
  gradientColor = mix(gradientColor, foamColor, foamAmount);
  
  // Reflection
  #ifdef ENVMAP_TYPE_CUBE
  vec3 reflectionColor = textureCube(envMap, vReflect).rgb * envMapIntensity;
  
  // Add slight blur to reflection for water effect
  vec3 blurredReflection = reflectionColor;
  for (int i = 0; i < 4; i++) {
    vec3 offset = vec3(
      sin(float(i) * 2.0) * 0.01,
      0.0,
      cos(float(i) * 2.0) * 0.01
    );
    blurredReflection += textureCube(envMap, vReflect + offset).rgb * envMapIntensity;
  }
  blurredReflection /= 5.0;
  reflectionColor = mix(reflectionColor, blurredReflection, uLiquidEffect);
  #else
  vec3 reflectionColor = vec3(0.5);
  #endif
  
  // Refraction with chromatic aberration (stronger for water)
  vec3 refractionColor;
  #ifdef ENVMAP_TYPE_CUBE
  if (uChromaticAberration > 0.0) {
    float waterIOR = 1.33 + vWaveHeight * 0.1;
    refractionColor = chromaticRefraction(-viewDirection, worldNormal, waterIOR, uChromaticAberration * 1.5);
  } else {
    refractionColor = textureCube(envMap, vRefract).rgb;
  }
  refractionColor *= envMapIntensity;
  #else
  refractionColor = vec3(0.3);
  #endif
  
  // Add caustics to refraction
  vec3 causticsColor = caustics(vGlassWorldPos, uTime);
  refractionColor += causticsColor * 0.3 * uLiquidEffect;
  
  // Mix reflection and refraction based on Fresnel and wave
  float reflectionMix = fresnelFactor * uReflectivity * (1.0 + abs(vWaveHeight));
  vec3 envColor = mix(refractionColor, reflectionColor, clamp(reflectionMix, 0.0, 1.0));
  
  // Combine all effects
  vec3 finalColor = mix(gradientColor, envColor, 0.85);
  
  // Apply transparency with wave variation
  float waveAlpha = 1.0 - abs(vWaveHeight) * 0.3;
  float finalAlpha = mix(uTransparency * waveAlpha, 1.0, fresnelFactor * 0.6 + foamAmount * 0.4);
  
  // Set diffuse color for standard lighting
  diffuseColor.rgb = finalColor;
  diffuseColor.a = finalAlpha;
  
  // Skip transmission_fragment to avoid conflicts
  
  vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + 
                       reflectedLight.directSpecular + reflectedLight.indirectSpecular + 
                       totalEmissiveRadiance;
  
  // Add our liquid glass color contribution
  outgoingLight += finalColor * 0.95;
  
  gl_FragColor = vec4(outgoingLight, diffuseColor.a);
  
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>
}
`,Fp=`// Glass WaterPlane Vertex Shader - Liquid Glass Effect

#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <clipping_planes_pars_vertex>
#include <color_pars_vertex>
#include <common>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <morphtarget_pars_vertex>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
#include <uv2_pars_vertex>
#include <uv_pars_vertex>

varying vec2 vUv;
varying vec3 vPosition;
varying vec3 vNormal;
varying vec3 vGlassWorldPos;
varying vec3 vReflect;
varying vec3 vRefract;
varying float vWaveHeight;
varying vec3 vWaveNormal;

uniform float uTime;
uniform float uSpeed;
uniform float uWaveAmplitude;
uniform float uWaveFrequency;
uniform float uNoiseStrength;
uniform float uDistortion;
uniform float uFlowSpeed;
uniform vec2 uFlowDirection;

// Noise functions for water-like glass distortion
vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x) {
  return mod289(((x * 34.0) + 1.0) * x);
}

vec4 taylorInvSqrt(vec4 r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1),
    dot(p2, x2), dot(p3, x3)));
}

// Water wave function
vec3 waterWave(vec2 pos, float time) {
  // Flow effect
  vec2 flowPos = pos + uFlowDirection * time * uFlowSpeed;
  
  // Multiple wave layers for realistic water
  float wave1 = sin(flowPos.x * uWaveFrequency + time) * cos(flowPos.y * uWaveFrequency * 0.8 + time * 0.7);
  float wave2 = sin(flowPos.x * uWaveFrequency * 1.7 - time * 1.3) * sin(flowPos.y * uWaveFrequency * 1.3 + time);
  float wave3 = cos(flowPos.x * uWaveFrequency * 0.5 + time * 0.5) * sin(flowPos.y * uWaveFrequency * 0.6 - time * 0.8);
  
  // Combine waves
  float height = (wave1 * 0.5 + wave2 * 0.3 + wave3 * 0.2) * uWaveAmplitude;
  
  // Calculate wave normals
  float dx = cos(flowPos.x * uWaveFrequency + time) * uWaveFrequency * 0.5 * uWaveAmplitude;
  float dz = -sin(flowPos.y * uWaveFrequency * 0.8 + time * 0.7) * uWaveFrequency * 0.8 * 0.5 * uWaveAmplitude;
  
  return vec3(dx, height, dz);
}

void main() {
  #include <uv_pars_vertex>
  #include <uv_vertex>
  #include <uv2_pars_vertex>
  #include <uv2_vertex>
  #include <color_pars_vertex>
  #include <color_vertex>
  #include <morphcolor_vertex>
  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <defaultnormal_vertex>
  #include <normal_vertex>
  
  // Pass UV coordinates
  vUv = uv;

  // Calculate time-based animation
  float time = uTime * uSpeed;
  
  // Calculate water waves
  vec3 waveData = waterWave(position.xz, time);
  float waveHeight = waveData.y;
  vec2 waveGradient = waveData.xz;
  
  // Add noise for organic water movement
  vec3 noisePos = vec3(position.x, position.y, position.z) + vec3(time * 0.05);
  float noise = snoise(noisePos * 1.2) * uNoiseStrength * 0.5;
  
  // Store wave height for fragment shader
  vWaveHeight = waveHeight + noise;
  
  // Calculate perturbed normal for water surface
  vec3 waveNormal = normalize(vec3(-waveGradient.x, 1.0, -waveGradient.y));
  vWaveNormal = waveNormal;
  
  // Blend original normal with wave normal
  vec3 blendedNormal = normalize(mix(normal, waveNormal, 0.7));
  
  #ifndef FLAT_SHADED
  vNormal = normalize(mat3(modelViewMatrix) * blendedNormal);
  #ifdef USE_TANGENT
  vTangent = normalize(transformedTangent);
  vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);
  #endif
  #endif
  
  #include <begin_vertex>
  #include <morphtarget_vertex>
  #include <skinning_vertex>
  #include <displacementmap_vertex>
  
  // Apply wave displacement and additional distortion
  transformed.y += waveHeight + noise;
  transformed += blendedNormal * uDistortion * noise;
  
  #include <project_vertex>
  #include <logdepthbuf_vertex>
  #include <clipping_planes_vertex>
  
  vViewPosition = -mvPosition.xyz;
  vPosition = transformed;
  
  // Calculate world position for refraction
  vec4 worldPosition = modelMatrix * vec4(transformed, 1.0);
  vGlassWorldPos = worldPosition.xyz;
  
  // Calculate reflection and refraction vectors with wave normal
  vec3 worldNormal = normalize(mat3(modelMatrix) * blendedNormal);
  vec3 viewVector = normalize(cameraPosition - worldPosition.xyz);
  
  // Reflection vector
  vReflect = reflect(-viewVector, worldNormal);
  
  // Refraction vector with varying IOR for water effect
  float ior = 1.33 + sin(time + position.x * 2.0) * 0.1; // Water IOR ~1.33
  vRefract = refract(-viewVector, worldNormal, 1.0 / ior);
  
  #include <fog_vertex>
  #include <shadowmap_vertex>
}
`,Sf={};Me(Sf,{plane:()=>Cf,sphere:()=>wf,waterPlane:()=>Ef});var Pf={};Me(Pf,{fragment:()=>Ip,vertex:()=>Up});var Ip=`uniform float uC1r;
uniform float uC1g;
uniform float uC1b;
uniform float uC2r;
uniform float uC2g;
uniform float uC2b;
uniform float uC3r;
uniform float uC3g;
uniform float uC3b;


varying vec3 vNormal;
varying vec3 vPos;

void main() {
  vec3 color1 = vec3(uC1r, uC1g, uC1b);
  vec3 color2 = vec3(uC2r, uC2g, uC2b);
  vec3 color3 = vec3(uC3r, uC3g, uC3b);

  gl_FragColor = vec4(color1 * vPos.x + color2 * vPos.y + color3 * vPos.z, 1.);

}
`,Up=`// #pragma glslify: cnoise3 = require(glsl-noise/classic/3d) 

// noise source from https://github.com/hughsk/glsl-noise/blob/master/periodic/3d.glsl

vec3 mod289(vec3 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x)
{
  return mod289(((x*34.0)+1.0)*x);
}

vec4 taylorInvSqrt(vec4 r)
{
  return 1.79284291400159 - 0.85373472095314 * r;
}

vec3 fade(vec3 t) {
  return t*t*t*(t*(t*6.0-15.0)+10.0);
}

float cnoise(vec3 P)
{
  vec3 Pi0 = floor(P); // Integer part for indexing
  vec3 Pi1 = Pi0 + vec3(1.0); // Integer part + 1
  Pi0 = mod289(Pi0);
  Pi1 = mod289(Pi1);
  vec3 Pf0 = fract(P); // Fractional part for interpolation
  vec3 Pf1 = Pf0 - vec3(1.0); // Fractional part - 1.0
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;

  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);

  vec4 gx0 = ixy0 * (1.0 / 7.0);
  vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);

  vec4 gx1 = ixy1 * (1.0 / 7.0);
  vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);

  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
  vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
  vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
  vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
  vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
  g000 *= norm0.x;
  g010 *= norm0.y;
  g100 *= norm0.z;
  g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
  g001 *= norm1.x;
  g011 *= norm1.y;
  g101 *= norm1.z;
  g111 *= norm1.w;

  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);

  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x); 
  return 2.2 * n_xyz;
}

//-------- start here ------------

mat3 rotation3dY(float angle) {
  float s = sin(angle);
  float c = cos(angle);

  return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}

vec3 rotateY(vec3 v, float angle) { return rotation3dY(angle) * v; }

varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;

varying vec2 vUv;

uniform float uTime;
uniform float uSpeed;

uniform float uLoadingTime;

uniform float uNoiseDensity;
uniform float uNoiseStrength;

#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <clipping_planes_pars_vertex>
#include <color_pars_vertex>
#include <common>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <morphtarget_pars_vertex>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
#include <uv2_pars_vertex>
#include <uv_pars_vertex>

void main() {

  #include <beginnormal_vertex>
  #include <color_vertex>
  #include <defaultnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <uv2_vertex>
  #include <uv_vertex>
  #ifndef FLAT_SHADED
    vNormal = normalize(transformedNormal);
  #ifdef USE_TANGENT
    vTangent = normalize(transformedTangent);
    vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);
  #endif
  #endif
  #include <begin_vertex>

  #include <clipping_planes_vertex>
  #include <displacementmap_vertex>
  #include <logdepthbuf_vertex>
  #include <morphtarget_vertex>
  #include <project_vertex>
  #include <skinning_vertex>
    vViewPosition = -mvPosition.xyz;
  #include <fog_vertex>
  #include <shadowmap_vertex>
  #include <worldpos_vertex>

  //-------- start vertex ------------
  vUv = uv;

  // vNormal = normal;

  float t = uTime * uSpeed;
  // Create a sine wave from top to bottom of the sphere
  float distortion = 0.75 * cnoise(0.43 * position * uNoiseDensity + t);

  vec3 pos = position + normal * distortion * uNoiseStrength * uLoadingTime;
  vPos = pos;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.);
}
`,Tf={};Me(Tf,{fragment:()=>Mp,vertex:()=>bp});var Mp=`
#define STANDARD
#ifdef PHYSICAL
#define REFLECTIVITY
#define CLEARCOAT
#define TRANSMISSION
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef TRANSMISSION
uniform float transmission;
#endif
#ifdef REFLECTIVITY
uniform float reflectivity;
#endif
#ifdef CLEARCOAT
uniform float clearcoat;
uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
uniform vec3 sheen;
#endif
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <color_pars_fragment>
#include <common>
#include <dithering_pars_fragment>
#include <emissivemap_pars_fragment>
#include <lightmap_pars_fragment>
#include <map_pars_fragment>
#include <packing>
#include <uv2_pars_fragment>
#include <uv_pars_fragment>
// #include <transmissionmap_pars_fragment>
#include <bsdfs>
#include <bumpmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <shadowmap_pars_fragment>
// include를 통해 가져온 값은 대부분 환경, 빛 등을 계산하기 위해서 기본 fragment
// shader의 값들을 받아왔습니다. 일단은 무시하셔도 됩니다.
varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;
uniform float uC1r;
uniform float uC1g;
uniform float uC1b;
uniform float uC2r;
uniform float uC2g;
uniform float uC2b;
uniform float uC3r;
uniform float uC3g;
uniform float uC3b;
varying vec3 color1;
varying vec3 color2;
varying vec3 color3;
varying float distanceToCenter;
void main() {
  //-------- basic gradient ------------
  vec3 color1 = vec3(uC1r, uC1g, uC1b);
  vec3 color2 = vec3(uC2r, uC2g, uC2b);
  vec3 color3 = vec3(uC3r, uC3g, uC3b);
  float clearcoat = 1.0;
  float clearcoatRoughness = 0.5;
#include <clipping_planes_fragment>

  float distanceToCenter = distance(vPos, vec3(0, 0, 0));
  // distanceToCenter로 중심점과의 거리를 구함.

  vec4 diffuseColor =
      vec4(mix(color3, mix(color2, color1, smoothstep(-1.0, 1.0, vPos.y)),
               distanceToCenter),
           1);

  //-------- materiality ------------
  ReflectedLight reflectedLight =
      ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  vec3 totalEmissiveRadiance = emissive;
#ifdef TRANSMISSION
  float totalTransmission = transmission;
#endif
#include <logdepthbuf_fragment>
#include <map_fragment>
#include <color_fragment>
#include <alphamap_fragment>
#include <alphatest_fragment>
#include <roughnessmap_fragment>
#include <metalnessmap_fragment>
#include <normal_fragment_begin>
#include <normal_fragment_maps>
#include <clearcoat_normal_fragment_begin>
#include <clearcoat_normal_fragment_maps>
#include <emissivemap_fragment>
// #include <transmissionmap_fragment>
#include <lights_physical_fragment>
#include <lights_fragment_begin>
#include <lights_fragment_maps>
#include <lights_fragment_end>
#include <aomap_fragment>
  vec3 outgoingLight =
      reflectedLight.directDiffuse + reflectedLight.indirectDiffuse +
      reflectedLight.directSpecular + reflectedLight.indirectSpecular;
//위에서 정의한 diffuseColor에 환경이나 반사값들을 반영한 값.
#ifdef TRANSMISSION
  diffuseColor.a *=
      mix(saturate(1. - totalTransmission +
                   linearToRelativeLuminance(reflectedLight.directSpecular +
                                             reflectedLight.indirectSpecular)),
          1.0, metalness);
#endif
  gl_FragColor = vec4(outgoingLight, diffuseColor.a);
  // gl_FragColor가 fragment shader를 통해 나타나는 최종값으로, diffuseColor에서
  // 정의한 그라디언트 색상 위에 반사나 빛을 계산한 값을 최종값으로 정의.
  // gl_FragColor = vec4(mix(mix(color1, color3, smoothstep(-3.0, 3.0,vPos.x)),
  // color2, vNormal.z), 1.0); 위처럼 최종값을 그라디언트 값 자체를 넣으면 환경
  // 영향없는 그라디언트만 표현됨.

#include <tonemapping_fragment>
#include <encodings_fragment>
#include <fog_fragment>
#include <premultiplied_alpha_fragment>
#include <dithering_fragment>
}
`,bp=`// #pragma glslify: pnoise = require(glsl-noise/periodic/3d)

vec3 mod289(vec3 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x)
{
  return mod289(((x*34.0)+1.0)*x);
}

vec4 taylorInvSqrt(vec4 r)
{
  return 1.79284291400159 - 0.85373472095314 * r;
}

vec3 fade(vec3 t) {
  return t*t*t*(t*(t*6.0-15.0)+10.0);
}

// Classic Perlin noise, periodic variant
float pnoise(vec3 P, vec3 rep)
{
  vec3 Pi0 = mod(floor(P), rep); // Integer part, modulo period
  vec3 Pi1 = mod(Pi0 + vec3(1.0), rep); // Integer part + 1, mod period
  Pi0 = mod289(Pi0);
  Pi1 = mod289(Pi1);
  vec3 Pf0 = fract(P); // Fractional part for interpolation
  vec3 Pf1 = Pf0 - vec3(1.0); // Fractional part - 1.0
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;

  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);

  vec4 gx0 = ixy0 * (1.0 / 7.0);
  vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);

  vec4 gx1 = ixy1 * (1.0 / 7.0);
  vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);

  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
  vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
  vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
  vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
  vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
  g000 *= norm0.x;
  g010 *= norm0.y;
  g100 *= norm0.z;
  g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
  g001 *= norm1.x;
  g011 *= norm1.y;
  g101 *= norm1.z;
  g111 *= norm1.w;

  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);

  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x);
  return 2.2 * n_xyz;
}


//-------- start here ------------

varying vec3 vNormal;
uniform float uTime;
uniform float uSpeed;
uniform float uNoiseDensity;
uniform float uNoiseStrength;
uniform float uFrequency;
uniform float uAmplitude;
varying vec3 vPos;
varying float vDistort;
varying vec2 vUv;
varying vec3 vViewPosition;

#define STANDARD
#ifndef FLAT_SHADED
  #ifdef USE_TANGENT
    varying vec3 vTangent;
    varying vec3 vBitangent;
  #endif
#endif

#include <clipping_planes_pars_vertex>
#include <color_pars_vertex>
#include <common>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <morphtarget_pars_vertex>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
#include <uv2_pars_vertex>
#include <uv_pars_vertex>


// rotation
mat3 rotation3dY(float angle) {
  float s = sin(angle);
  float c = cos(angle);
  return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}

vec3 rotateY(vec3 v, float angle) { return rotation3dY(angle) * v; }

void main() {
  #include <beginnormal_vertex>
  #include <color_vertex>
  #include <defaultnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <uv2_vertex>
  #include <uv_vertex>
  #ifndef FLAT_SHADED
    vNormal = normalize(transformedNormal);
  #ifdef USE_TANGENT
    vTangent = normalize(transformedTangent);
    vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);
  #endif
  #endif
  #include <begin_vertex>

  #include <clipping_planes_vertex>
  #include <displacementmap_vertex>
  #include <logdepthbuf_vertex>
  #include <morphtarget_vertex>
  #include <project_vertex>
  #include <skinning_vertex>
    vViewPosition = -mvPosition.xyz;
  #include <fog_vertex>
  #include <shadowmap_vertex>
  #include <worldpos_vertex>

  //-------- start vertex ------------
  float t = uTime * uSpeed;
  float distortion =
      pnoise((normal + t) * uNoiseDensity, vec3(10.0)) * uNoiseStrength;
  vec3 pos = position + (normal * distortion);
  float angle = sin(uv.y * uFrequency + t) * uAmplitude;
  pos = rotateY(pos, angle);

  vPos = pos;
  vDistort = distortion;
  vNormal = normal;
  vUv = uv;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.);
}
`,zf={};Me(zf,{fragment:()=>Hp,vertex:()=>Vp});var Hp=`uniform float uC1r;
uniform float uC1g;
uniform float uC1b;
uniform float uC2r;
uniform float uC2g;
uniform float uC2b;
uniform float uC3r;
uniform float uC3g;
uniform float uC3b;


varying vec3 vNormal;
varying vec3 vPos;

void main() {
  vec3 color1 = vec3(uC1r, uC1g, uC1b);
  vec3 color2 = vec3(uC2r, uC2g, uC2b);
  vec3 color3 = vec3(uC3r, uC3g, uC3b);

  gl_FragColor = vec4(color1 * vPos.x + color2 * vPos.y + color3 * vPos.z, 1.);

}
`,Vp=`// #pragma glslify: cnoise3 = require(glsl-noise/classic/3d) 

// noise source from https://github.com/hughsk/glsl-noise/blob/master/periodic/3d.glsl

vec3 mod289(vec3 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x)
{
  return mod289(((x*34.0)+1.0)*x);
}

vec4 taylorInvSqrt(vec4 r)
{
  return 1.79284291400159 - 0.85373472095314 * r;
}

vec3 fade(vec3 t) {
  return t*t*t*(t*(t*6.0-15.0)+10.0);
}

float cnoise(vec3 P)
{
  vec3 Pi0 = floor(P); // Integer part for indexing
  vec3 Pi1 = Pi0 + vec3(1.0); // Integer part + 1
  Pi0 = mod289(Pi0);
  Pi1 = mod289(Pi1);
  vec3 Pf0 = fract(P); // Fractional part for interpolation
  vec3 Pf1 = Pf0 - vec3(1.0); // Fractional part - 1.0
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;

  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);

  vec4 gx0 = ixy0 * (1.0 / 7.0);
  vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);

  vec4 gx1 = ixy1 * (1.0 / 7.0);
  vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);

  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
  vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
  vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
  vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
  vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
  g000 *= norm0.x;
  g010 *= norm0.y;
  g100 *= norm0.z;
  g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
  g001 *= norm1.x;
  g011 *= norm1.y;
  g101 *= norm1.z;
  g111 *= norm1.w;

  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);

  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x); 
  return 2.2 * n_xyz;
}

//-------- start here ------------

mat3 rotation3dY(float angle) {
  float s = sin(angle);
  float c = cos(angle);

  return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}

vec3 rotateY(vec3 v, float angle) { return rotation3dY(angle) * v; }

varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;

varying vec2 vUv;

uniform float uTime;
uniform float uSpeed;

uniform float uLoadingTime;

uniform float uNoiseDensity;
uniform float uNoiseStrength;

#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <clipping_planes_pars_vertex>
#include <color_pars_vertex>
#include <common>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <morphtarget_pars_vertex>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
#include <uv2_pars_vertex>
#include <uv_pars_vertex>

void main() {

  #include <beginnormal_vertex>
  #include <color_vertex>
  #include <defaultnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <uv2_vertex>
  #include <uv_vertex>
  #ifndef FLAT_SHADED
    vNormal = normalize(transformedNormal);
  #ifdef USE_TANGENT
    vTangent = normalize(transformedTangent);
    vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);
  #endif
  #endif
  #include <begin_vertex>

  #include <clipping_planes_vertex>
  #include <displacementmap_vertex>
  #include <logdepthbuf_vertex>
  #include <morphtarget_vertex>
  #include <project_vertex>
  #include <skinning_vertex>
    vViewPosition = -mvPosition.xyz;
  #include <fog_vertex>
  #include <shadowmap_vertex>
  #include <worldpos_vertex>

  //-------- start vertex ------------
  vUv = uv;

  // vNormal = normal;

  float t = uTime * uSpeed;
  // Create a sine wave from top to bottom of the sphere
  float distortion = 0.75 * cnoise(0.43 * position * uNoiseDensity + t);

  vec3 pos = position + normal * distortion * uNoiseStrength * uLoadingTime;
  vPos = pos;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.);
}
`,Df={};Me(Df,{plane:()=>Pf,sphere:()=>Tf,waterPlane:()=>zf});var Af={};Me(Af,{fragment:()=>jp,vertex:()=>$p});var jp=`// Cosmic Plane Fragment Shader - Holographic Gradient

#define STANDARD
#ifdef PHYSICAL
#define REFLECTIVITY
#define CLEARCOAT
#define TRANSMISSION
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

#ifdef TRANSMISSION
uniform float transmission;
#endif
#ifdef REFLECTIVITY
uniform float reflectivity;
#endif
#ifdef CLEARCOAT
uniform float clearcoat;
uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
uniform vec3 sheen;
#endif
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <color_pars_fragment>
#include <common>
#include <dithering_pars_fragment>
#include <emissivemap_pars_fragment>
#include <lightmap_pars_fragment>
#include <map_pars_fragment>
#include <packing>
#include <uv2_pars_fragment>
#include <uv_pars_fragment>
#include <bsdfs>
#include <bumpmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <shadowmap_pars_fragment>

varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;
varying vec2 vUv;
varying float vHolographicIntensity;
varying float vCosmicWave;

uniform float uTime;
uniform float uSpeed;

uniform float uC1r;
uniform float uC1g;
uniform float uC1b;
uniform float uC2r;
uniform float uC2g;
uniform float uC2b;
uniform float uC3r;
uniform float uC3g;
uniform float uC3b;

// Holographic helper functions
float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise2D(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    
    return mix(mix(hash(i + vec2(0.0, 0.0)), 
                   hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), 
                   hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

// for npm package, need to add this manually
float linearToRelativeLuminance2( const in vec3 color ) {
    vec3 weights = vec3( 0.2126, 0.7152, 0.0722 );
    return dot( weights, color.rgb );
}

void main() {

  //-------- Cosmic Holographic Gradient ------------
  vec3 color1 = vec3(uC1r, uC1g, uC1b);
  vec3 color2 = vec3(uC2r, uC2g, uC2b);
  vec3 color3 = vec3(uC3r, uC3g, uC3b);
  
  float clearcoat = 1.0;
  float clearcoatRoughness = 0.2; // More reflective for holographic effect

  #include <clipping_planes_fragment>

  float t = uTime * uSpeed;
  
  // Create holographic interference patterns
  float interference1 = sin(vPos.x * 20.0 + t * 3.0) * cos(vPos.y * 15.0 + t * 2.0);
  float interference2 = sin(vPos.x * 35.0 + t * 4.0) * sin(vPos.y * 30.0 + t * 3.5);
  float interference3 = cos(vPos.x * 50.0 + t * 5.0) * cos(vPos.y * 45.0 + t * 4.5);
  
  // Combine interference patterns
  float holographicPattern = (interference1 + interference2 * 0.5 + interference3 * 0.25) / 1.75;
  
  // Create cosmic shimmer effect
  float shimmer = noise2D(vPos.xy * 40.0 + t * 2.0) * 0.3;
  float cosmicGlow = noise2D(vPos.xy * 8.0 + t * 0.5) * 0.5;
  
  // Holographic color shifting
  vec3 holographicShift = vec3(
    sin(vPos.x * 10.0 + t * 2.0 + 0.0) * 0.1,
    sin(vPos.x * 10.0 + t * 2.0 + 2.094) * 0.1,  // 120 degrees
    sin(vPos.x * 10.0 + t * 2.0 + 4.188) * 0.1   // 240 degrees
  );
  
  // Enhanced gradient mixing with cosmic effects
  float gradientX = smoothstep(-4.0, 4.0, vPos.x + holographicPattern * 2.0);
  float gradientY = smoothstep(-4.0, 4.0, vPos.y + vCosmicWave * 1.5);
  float gradientZ = smoothstep(-2.0, 2.0, vPos.z + shimmer);
  
  // Multi-layer color mixing for depth
  vec3 baseGradient = mix(
    mix(color1, color2, gradientX), 
    color3, 
    gradientY * 0.7 + gradientZ * 0.3
  );
  
  // Apply holographic color shifts
  vec3 holographicColor = baseGradient + holographicShift;
  
  // Add cosmic glow and shimmer
  vec3 cosmicEnhancement = vec3(
    cosmicGlow * 0.2,
    shimmer * 0.15,
    (cosmicGlow + shimmer) * 0.1
  );
  
  // Holographic intensity modulation
  float intensityMod = 1.0 + vHolographicIntensity * 0.5 + abs(holographicPattern) * 0.3;
  
  // Final color with cosmic and holographic effects
  vec3 finalColor = (holographicColor + cosmicEnhancement) * intensityMod;
  
  // Add subtle iridescence
  float iridescence = sin(vPos.x * 25.0 + t * 3.0) * cos(vPos.y * 20.0 + t * 2.5) * 0.1;
  finalColor += vec3(iridescence * 0.2, iridescence * 0.3, iridescence * 0.4);

  vec4 diffuseColor = vec4(finalColor, 1.0);

  //-------- Enhanced Materiality for Holographic Effect ------------
  ReflectedLight reflectedLight = ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  vec3 totalEmissiveRadiance = emissive + finalColor * 0.1; // Add some emission for glow

  #ifdef TRANSMISSION
    float totalTransmission = transmission;
  #endif
  #include <logdepthbuf_fragment>
  #include <map_fragment>
  #include <color_fragment>
  #include <alphamap_fragment>
  #include <alphatest_fragment>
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
  
  vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse +
                      reflectedLight.directSpecular + reflectedLight.indirectSpecular +
                      totalEmissiveRadiance;

  #ifdef TRANSMISSION
    diffuseColor.a *= mix(saturate(1. - totalTransmission +
                        linearToRelativeLuminance2(reflectedLight.directSpecular +
                                                  reflectedLight.indirectSpecular)),
                1.0, metalness);
  #endif

  #include <tonemapping_fragment>
  #include <encodings_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>

  gl_FragColor = vec4(outgoingLight, diffuseColor.a);
}
`,$p=`// Cosmic Plane Vertex Shader - Holographic Effect
// #pragma glslify: cnoise3 = require(glsl-noise/classic/3d) 

// noise source from https://github.com/hughsk/glsl-noise/blob/master/periodic/3d.glsl

vec3 mod289(vec3 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x)
{
  return mod289(((x*34.0)+1.0)*x);
}

vec4 taylorInvSqrt(vec4 r)
{
  return 1.79284291400159 - 0.85373472095314 * r;
}

vec3 fade(vec3 t) {
  return t*t*t*(t*(t*6.0-15.0)+10.0);
}

float cnoise(vec3 P)
{
  vec3 Pi0 = floor(P); // Integer part for indexing
  vec3 Pi1 = Pi0 + vec3(1.0); // Integer part + 1
  Pi0 = mod289(Pi0);
  Pi1 = mod289(Pi1);
  vec3 Pf0 = fract(P); // Fractional part for interpolation
  vec3 Pf1 = Pf0 - vec3(1.0); // Fractional part - 1.0
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;

  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);

  vec4 gx0 = ixy0 * (1.0 / 7.0);
  vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);

  vec4 gx1 = ixy1 * (1.0 / 7.0);
  vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);

  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
  vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
  vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
  vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
  vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
  g000 *= norm0.x;
  g010 *= norm0.y;
  g100 *= norm0.z;
  g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
  g001 *= norm1.x;
  g011 *= norm1.y;
  g101 *= norm1.z;
  g111 *= norm1.w;

  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);

  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x); 
  return 2.2 * n_xyz;
}

//-------- Holographic Effect Functions ------------

mat3 rotation3dY(float angle) {
  float s = sin(angle);
  float c = cos(angle);
  return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}

mat3 rotation3dX(float angle) {
  float s = sin(angle);
  float c = cos(angle);
  return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c);
}

vec3 rotateY(vec3 v, float angle) { return rotation3dY(angle) * v; }
vec3 rotateX(vec3 v, float angle) { return rotation3dX(angle) * v; }

varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;
varying vec2 vUv;
varying float vHolographicIntensity;
varying float vCosmicWave;

uniform float uTime;
uniform float uSpeed;
uniform float uLoadingTime;
uniform float uNoiseDensity;
uniform float uNoiseStrength;

#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <clipping_planes_pars_vertex>
#include <color_pars_vertex>
#include <common>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <morphtarget_pars_vertex>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
#include <uv2_pars_vertex>
#include <uv_pars_vertex>

void main() {

  #include <beginnormal_vertex>
  #include <color_vertex>
  #include <defaultnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <uv2_vertex>
  #include <uv_vertex>
  #ifndef FLAT_SHADED
    vNormal = normalize(transformedNormal);
  #ifdef USE_TANGENT
    vTangent = normalize(transformedTangent);
    vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);
  #endif
  #endif
  #include <begin_vertex>

  #include <clipping_planes_vertex>
  #include <displacementmap_vertex>
  #include <logdepthbuf_vertex>
  #include <morphtarget_vertex>
  #include <project_vertex>
  #include <skinning_vertex>
    vViewPosition = -mvPosition.xyz;
  #include <fog_vertex>
  #include <shadowmap_vertex>
  #include <worldpos_vertex>

  //-------- Cosmic Holographic Effect ------------
  vUv = uv;
  
  float t = uTime * uSpeed;
  
  // Create holographic interference patterns
  float holographicPattern = sin(position.x * 15.0 + t * 2.0) * 
                            sin(position.y * 12.0 + t * 1.5) * 0.1;
  
  // Cosmic wave distortion
  float cosmicWave = cnoise(position * uNoiseDensity * 0.5 + vec3(t * 0.3, t * 0.2, t * 0.4));
  vCosmicWave = cosmicWave;
  
  // Multi-layer noise for depth
  float noise1 = cnoise(position * uNoiseDensity * 2.0 + t * 0.8);
  float noise2 = cnoise(position * uNoiseDensity * 0.3 + t * 0.2) * 0.5;
  float noise3 = cnoise(position * uNoiseDensity * 4.0 + t * 1.2) * 0.25;
  
  float combinedNoise = noise1 + noise2 + noise3;
  
  // Holographic shimmer effect
  float shimmer = sin(position.x * 30.0 + t * 4.0) * 
                  cos(position.y * 25.0 + t * 3.0) * 0.05;
  
  // Calculate holographic intensity for fragment shader
  vHolographicIntensity = abs(holographicPattern) + abs(shimmer) * 2.0;
  
  // Apply displacement with holographic and cosmic effects
  float totalDisplacement = (combinedNoise + holographicPattern + shimmer) * uNoiseStrength * uLoadingTime;
  
  vec3 pos = position + normal * totalDisplacement;
  vPos = pos;
  
  // Add subtle rotation effect for cosmic feel
  pos = rotateY(pos, sin(t * 0.1) * 0.05);
  pos = rotateX(pos, cos(t * 0.07) * 0.03);

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`,Nf={};Me(Nf,{fragment:()=>Yp,vertex:()=>Wp});var Yp=`// Cosmic Sphere Fragment Shader - Nebula Particle Effect

#define STANDARD
#ifdef PHYSICAL
#define REFLECTIVITY
#define CLEARCOAT
#define TRANSMISSION
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

#ifdef TRANSMISSION
uniform float transmission;
#endif
#ifdef REFLECTIVITY
uniform float reflectivity;
#endif
#ifdef CLEARCOAT
uniform float clearcoat;
uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
uniform vec3 sheen;
#endif
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <color_pars_fragment>
#include <common>
#include <dithering_pars_fragment>
#include <emissivemap_pars_fragment>
#include <lightmap_pars_fragment>
#include <map_pars_fragment>
#include <packing>
#include <uv2_pars_fragment>
#include <uv_pars_fragment>
#include <bsdfs>
#include <bumpmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <shadowmap_pars_fragment>

varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;
varying vec2 vUv;
varying float vNebulaIntensity;
varying float vParticleDensity;
varying vec3 vCosmicSwirl;

uniform float uTime;
uniform float uSpeed;

uniform float uC1r;
uniform float uC1g;
uniform float uC1b;
uniform float uC2r;
uniform float uC2g;
uniform float uC2b;
uniform float uC3r;
uniform float uC3g;
uniform float uC3b;

// Nebula helper functions
float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise2D(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    
    return mix(mix(hash(i + vec2(0.0, 0.0)), 
                   hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), 
                   hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

// Fractal Brownian Motion for complex nebula patterns
float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    float frequency = 1.0;
    
    for(int i = 0; i < 5; i++) {
        value += amplitude * noise2D(p * frequency);
        amplitude *= 0.5;
        frequency *= 2.0;
    }
    return value;
}

// Star field generation
float stars(vec2 p, float density) {
    vec2 n = floor(p * density);
    vec2 f = fract(p * density);
    
    float d = 1.0;
    for(int i = -1; i <= 1; i++) {
        for(int j = -1; j <= 1; j++) {
            vec2 g = vec2(float(i), float(j));
            vec2 o = hash(n + g) * vec2(1.0);
            vec2 r = g + o - f;
            d = min(d, dot(r, r));
        }
    }
    
    return 1.0 - smoothstep(0.0, 0.02, sqrt(d));
}

// for npm package, need to add this manually
float linearToRelativeLuminance2( const in vec3 color ) {
    vec3 weights = vec3( 0.2126, 0.7152, 0.0722 );
    return dot( weights, color.rgb );
}

void main() {

  //-------- Cosmic Nebula Gradient ------------
  vec3 color1 = vec3(uC1r, uC1g, uC1b);
  vec3 color2 = vec3(uC2r, uC2g, uC2b);
  vec3 color3 = vec3(uC3r, uC3g, uC3b);
  
  float clearcoat = 1.0;
  float clearcoatRoughness = 0.1; // Very reflective for cosmic shine

  #include <clipping_planes_fragment>

  float t = uTime * uSpeed;
  
  // Calculate distance from center for radial effects
  float distanceFromCenter = length(vPos);
  float angle = atan(vPos.y, vPos.x);
  
  // Create complex nebula patterns using FBM
  vec2 nebulaCoords = vPos.xy * 3.0 + vCosmicSwirl.xy;
  float nebulaPattern1 = fbm(nebulaCoords + t * 0.1);
  float nebulaPattern2 = fbm(nebulaCoords * 2.0 + t * 0.15);
  float nebulaPattern3 = fbm(nebulaCoords * 4.0 + t * 0.2);
  
  // Combine nebula patterns
  float combinedNebula = (nebulaPattern1 + nebulaPattern2 * 0.5 + nebulaPattern3 * 0.25) / 1.75;
  
  // Create particle-like bright spots
  float particleField = stars(vPos.xy * 20.0 + t * 0.5, 50.0);
  float microParticles = stars(vPos.xy * 80.0 + t * 1.0, 200.0) * 0.5;
  
  // Create cosmic dust clouds
  float dustClouds = fbm(vPos.xy * 8.0 + t * 0.05) * 0.3;
  
  // Energy streams
  float energyStream1 = sin(vPos.x * 15.0 + t * 3.0 + angle * 2.0) * 0.1;
  float energyStream2 = cos(vPos.y * 20.0 + t * 2.5 + distanceFromCenter * 5.0) * 0.1;
  
  // Cosmic gradient mixing with nebula influence
  float gradientX = smoothstep(-3.0, 3.0, vPos.x + combinedNebula * 2.0 + vCosmicSwirl.x * 3.0);
  float gradientY = smoothstep(-3.0, 3.0, vPos.y + vNebulaIntensity * 1.5 + vCosmicSwirl.y * 2.0);
  float gradientZ = smoothstep(-2.0, 2.0, vPos.z + dustClouds * 2.0);
  
  // Multi-layer color mixing
  vec3 baseGradient = mix(
    mix(color1, color2, gradientX), 
    color3, 
    gradientY * 0.6 + gradientZ * 0.4
  );
  
  // Add nebula color variations
  vec3 nebulaColor = baseGradient;
  nebulaColor.r += combinedNebula * 0.3 + energyStream1;
  nebulaColor.g += vNebulaIntensity * 0.2 + energyStream2;
  nebulaColor.b += dustClouds * 0.4 + abs(vCosmicSwirl.z) * 0.5;
  
  // Add particle brightness
  vec3 particleGlow = vec3(
    particleField * 0.8 + microParticles * 0.4,
    particleField * 0.6 + microParticles * 0.3,
    particleField * 0.9 + microParticles * 0.5
  );
  
  // Create pulsing cosmic energy
  float cosmicPulse = sin(t * 1.5 + distanceFromCenter * 3.0) * 0.1 + 1.0;
  
  // Combine all effects
  vec3 finalColor = (nebulaColor + particleGlow * 2.0) * cosmicPulse;
  
  // Add cosmic rim lighting effect
  float rimLight = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.0);
  finalColor += rimLight * 0.3 * (color1 + color2 + color3) / 3.0;
  
  // Enhance particle density areas
  finalColor = mix(finalColor, finalColor * 1.5, vParticleDensity * 0.5);
  
  // Add subtle color temperature variation
  float temperature = sin(angle * 3.0 + t * 0.8) * 0.1;
  finalColor.r += temperature * 0.1;
  finalColor.b -= temperature * 0.1;

  vec4 diffuseColor = vec4(finalColor, 1.0);

  //-------- Enhanced Materiality for Cosmic Effect ------------
  ReflectedLight reflectedLight = ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  vec3 totalEmissiveRadiance = emissive + finalColor * 0.2; // Strong emission for nebula glow

  #ifdef TRANSMISSION
    float totalTransmission = transmission;
  #endif
  #include <logdepthbuf_fragment>
  #include <map_fragment>
  #include <color_fragment>
  #include <alphamap_fragment>
  #include <alphatest_fragment>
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
  
  vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse +
                      reflectedLight.directSpecular + reflectedLight.indirectSpecular +
                      totalEmissiveRadiance;

  #ifdef TRANSMISSION
    diffuseColor.a *= mix(saturate(1. - totalTransmission +
                        linearToRelativeLuminance2(reflectedLight.directSpecular +
                                                  reflectedLight.indirectSpecular)),
                1.0, metalness);
  #endif

  #include <tonemapping_fragment>
  #include <encodings_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>

  gl_FragColor = vec4(outgoingLight, diffuseColor.a);
}
`,Wp=`// Cosmic Sphere Vertex Shader - Nebula Effect
// #pragma glslify: cnoise3 = require(glsl-noise/classic/3d) 

// noise source from https://github.com/hughsk/glsl-noise/blob/master/periodic/3d.glsl

vec3 mod289(vec3 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x)
{
  return mod289(((x*34.0)+1.0)*x);
}

vec4 taylorInvSqrt(vec4 r)
{
  return 1.79284291400159 - 0.85373472095314 * r;
}

vec3 fade(vec3 t) {
  return t*t*t*(t*(t*6.0-15.0)+10.0);
}

float cnoise(vec3 P)
{
  vec3 Pi0 = floor(P); // Integer part for indexing
  vec3 Pi1 = Pi0 + vec3(1.0); // Integer part + 1
  Pi0 = mod289(Pi0);
  Pi1 = mod289(Pi1);
  vec3 Pf0 = fract(P); // Fractional part for interpolation
  vec3 Pf1 = Pf0 - vec3(1.0); // Fractional part - 1.0
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;

  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);

  vec4 gx0 = ixy0 * (1.0 / 7.0);
  vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);

  vec4 gx1 = ixy1 * (1.0 / 7.0);
  vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);

  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
  vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
  vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
  vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
  vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
  g000 *= norm0.x;
  g010 *= norm0.y;
  g100 *= norm0.z;
  g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
  g001 *= norm1.x;
  g011 *= norm1.y;
  g101 *= norm1.z;
  g111 *= norm1.w;

  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);

  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x); 
  return 2.2 * n_xyz;
}

//-------- Nebula Effect Functions ------------

mat3 rotation3dY(float angle) {
  float s = sin(angle);
  float c = cos(angle);
  return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}

mat3 rotation3dX(float angle) {
  float s = sin(angle);
  float c = cos(angle);
  return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c);
}

mat3 rotation3dZ(float angle) {
  float s = sin(angle);
  float c = cos(angle);
  return mat3(c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0);
}

vec3 rotateY(vec3 v, float angle) { return rotation3dY(angle) * v; }
vec3 rotateX(vec3 v, float angle) { return rotation3dX(angle) * v; }
vec3 rotateZ(vec3 v, float angle) { return rotation3dZ(angle) * v; }

varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;
varying vec2 vUv;
varying float vNebulaIntensity;
varying float vParticleDensity;
varying vec3 vCosmicSwirl;

uniform float uTime;
uniform float uSpeed;
uniform float uLoadingTime;
uniform float uNoiseDensity;
uniform float uNoiseStrength;

#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <clipping_planes_pars_vertex>
#include <color_pars_vertex>
#include <common>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <morphtarget_pars_vertex>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
#include <uv2_pars_vertex>
#include <uv_pars_vertex>

void main() {

  #include <beginnormal_vertex>
  #include <color_vertex>
  #include <defaultnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <uv2_vertex>
  #include <uv_vertex>
  #ifndef FLAT_SHADED
    vNormal = normalize(transformedNormal);
  #ifdef USE_TANGENT
    vTangent = normalize(transformedTangent);
    vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);
  #endif
  #endif
  #include <begin_vertex>

  #include <clipping_planes_vertex>
  #include <displacementmap_vertex>
  #include <logdepthbuf_vertex>
  #include <morphtarget_vertex>
  #include <project_vertex>
  #include <skinning_vertex>
    vViewPosition = -mvPosition.xyz;
  #include <fog_vertex>
  #include <shadowmap_vertex>
  #include <worldpos_vertex>

  //-------- Cosmic Nebula Effect ------------
  vUv = uv;
  
  float t = uTime * uSpeed;
  
  // Create swirling nebula patterns
  vec3 swirlCenter = vec3(0.0, 0.0, 0.0);
  vec3 toCenter = position - swirlCenter;
  float distanceFromCenter = length(toCenter);
  
  // Create spiral motion
  float angle = atan(toCenter.y, toCenter.x);
  float spiralAngle = angle + distanceFromCenter * 2.0 + t * 0.5;
  
  // Multi-octave noise for nebula density
  float nebula1 = cnoise(position * uNoiseDensity * 0.8 + vec3(t * 0.2, t * 0.3, t * 0.1));
  float nebula2 = cnoise(position * uNoiseDensity * 1.5 + vec3(t * 0.4, t * 0.2, t * 0.5)) * 0.7;
  float nebula3 = cnoise(position * uNoiseDensity * 3.0 + vec3(t * 0.8, t * 0.6, t * 0.9)) * 0.4;
  float nebula4 = cnoise(position * uNoiseDensity * 6.0 + vec3(t * 1.2, t * 1.0, t * 1.4)) * 0.2;
  
  // Combine nebula layers for complexity
  float nebulaPattern = nebula1 + nebula2 + nebula3 + nebula4;
  vNebulaIntensity = abs(nebulaPattern);
  
  // Create particle-like density variations
  float particleDensity = cnoise(position * uNoiseDensity * 8.0 + vec3(t * 2.0, t * 1.5, t * 2.5));
  vParticleDensity = smoothstep(-0.3, 0.8, particleDensity);
  
  // Create cosmic swirl effect
  vec3 swirl = vec3(
    sin(spiralAngle + t * 0.3) * distanceFromCenter * 0.1,
    cos(spiralAngle + t * 0.2) * distanceFromCenter * 0.1,
    sin(distanceFromCenter * 3.0 + t * 0.4) * 0.05
  );
  vCosmicSwirl = swirl;
  
  // Create pulsing effect for cosmic energy
  float pulse = sin(t * 2.0 + distanceFromCenter * 5.0) * 0.1 + 1.0;
  
  // Apply complex displacement
  float totalDisplacement = nebulaPattern * uNoiseStrength * uLoadingTime * pulse;
  
  // Add swirl displacement
  vec3 pos = position + normal * totalDisplacement + swirl * 0.3;
  vPos = pos;
  
  // Add cosmic rotation for dynamic feel
  pos = rotateY(pos, sin(t * 0.1 + distanceFromCenter) * 0.1);
  pos = rotateX(pos, cos(t * 0.08 + angle) * 0.08);
  pos = rotateZ(pos, sin(t * 0.05 + spiralAngle) * 0.05);

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`,Lf={};Me(Lf,{fragment:()=>Gp,vertex:()=>Qp});var Gp=`// Cosmic WaterPlane Fragment Shader - Aurora Wave Effect

#define STANDARD
#ifdef PHYSICAL
#define REFLECTIVITY
#define CLEARCOAT
#define TRANSMISSION
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

#ifdef TRANSMISSION
uniform float transmission;
#endif
#ifdef REFLECTIVITY
uniform float reflectivity;
#endif
#ifdef CLEARCOAT
uniform float clearcoat;
uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
uniform vec3 sheen;
#endif
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <color_pars_fragment>
#include <common>
#include <dithering_pars_fragment>
#include <emissivemap_pars_fragment>
#include <lightmap_pars_fragment>
#include <map_pars_fragment>
#include <packing>
#include <uv2_pars_fragment>
#include <uv_pars_fragment>
#include <bsdfs>
#include <bumpmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <shadowmap_pars_fragment>

varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;
varying vec2 vUv;
varying float vAuroraIntensity;
varying float vWaveHeight;
varying vec3 vFlowDirection;

uniform float uTime;
uniform float uSpeed;

uniform float uC1r;
uniform float uC1g;
uniform float uC1b;
uniform float uC2r;
uniform float uC2g;
uniform float uC2b;
uniform float uC3r;
uniform float uC3g;
uniform float uC3b;

// Aurora helper functions
float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise2D(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    
    return mix(mix(hash(i + vec2(0.0, 0.0)), 
                   hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), 
                   hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

// Fractal Brownian Motion for aurora patterns
float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    float frequency = 1.0;
    
    for(int i = 0; i < 4; i++) {
        value += amplitude * noise2D(p * frequency);
        amplitude *= 0.5;
        frequency *= 2.0;
    }
    return value;
}

// Aurora curtain effect
float aurora(vec2 p, float time) {
    vec2 q = vec2(fbm(p + vec2(0.0, time * 0.1)),
                  fbm(p + vec2(5.2, time * 0.15)));
    
    vec2 r = vec2(fbm(p + 4.0 * q + vec2(1.7, time * 0.2)),
                  fbm(p + 4.0 * q + vec2(8.3, time * 0.18)));
    
    return fbm(p + 4.0 * r);
}

// Water caustics effect
float caustics(vec2 p, float time) {
    vec2 uv = p * 4.0;
    vec2 p0 = uv + vec2(time * 0.3, time * 0.2);
    vec2 p1 = uv + vec2(time * -0.4, time * 0.3);
    
    float c1 = sin(length(p0) * 8.0 - time * 2.0) * 0.5 + 0.5;
    float c2 = sin(length(p1) * 6.0 - time * 1.5) * 0.5 + 0.5;
    
    return (c1 + c2) * 0.5;
}

// for npm package, need to add this manually
float linearToRelativeLuminance2( const in vec3 color ) {
    vec3 weights = vec3( 0.2126, 0.7152, 0.0722 );
    return dot( weights, color.rgb );
}

void main() {

  //-------- Cosmic Aurora Water Gradient ------------
  vec3 color1 = vec3(uC1r, uC1g, uC1b);
  vec3 color2 = vec3(uC2r, uC2g, uC2b);
  vec3 color3 = vec3(uC3r, uC3g, uC3b);
  
  float clearcoat = 1.0;
  float clearcoatRoughness = 0.05; // Very smooth for water-like reflection

  #include <clipping_planes_fragment>

  float t = uTime * uSpeed;
  
  // Create aurora patterns
  vec2 auroraCoords = vPos.xy * 2.0 + vFlowDirection.xy * t * 0.5;
  float auroraPattern1 = aurora(auroraCoords, t);
  float auroraPattern2 = aurora(auroraCoords * 1.5 + vec2(3.0, 1.0), t * 1.2);
  float auroraPattern3 = aurora(auroraCoords * 0.7 + vec2(-2.0, 4.0), t * 0.8);
  
  // Combine aurora layers
  float combinedAurora = (auroraPattern1 + auroraPattern2 * 0.7 + auroraPattern3 * 0.5) / 2.2;
  
  // Create water caustics
  float causticsPattern = caustics(vPos.xy, t);
  
  // Create flowing light streams
  float lightStream1 = sin(vPos.x * 8.0 + t * 2.0 + combinedAurora * 3.0) * 0.2;
  float lightStream2 = cos(vPos.y * 6.0 + t * 1.5 + vWaveHeight * 4.0) * 0.15;
  float lightStream3 = sin((vPos.x + vPos.y) * 10.0 + t * 2.5) * 0.1;
  
  // Create cosmic energy waves
  float distanceFromCenter = length(vPos.xy);
  float energyWave = sin(distanceFromCenter * 5.0 - t * 3.0) * 
                     exp(-distanceFromCenter * 0.05) * 0.3;
  
  // Aurora color shifting effect
  vec3 auroraShift = vec3(
    sin(combinedAurora * 6.28 + t * 1.0) * 0.2,
    sin(combinedAurora * 6.28 + t * 1.0 + 2.094) * 0.2,  // 120 degrees
    sin(combinedAurora * 6.28 + t * 1.0 + 4.188) * 0.2   // 240 degrees
  );
  
  // Enhanced gradient mixing with aurora and water effects
  float gradientX = smoothstep(-4.0, 4.0, vPos.x + combinedAurora * 3.0 + vFlowDirection.x * 2.0);
  float gradientY = smoothstep(-4.0, 4.0, vPos.y + vWaveHeight * 2.0 + lightStream1 * 3.0);
  float gradientZ = smoothstep(-3.0, 3.0, vPos.z + causticsPattern * 2.0);
  
  // Multi-layer color mixing
  vec3 baseGradient = mix(
    mix(color1, color2, gradientX), 
    color3, 
    gradientY * 0.7 + gradientZ * 0.3
  );
  
  // Apply aurora color shifts
  vec3 auroraColor = baseGradient + auroraShift;
  
  // Add water caustics coloring
  vec3 causticsColor = vec3(
    causticsPattern * 0.3,
    causticsPattern * 0.4,
    causticsPattern * 0.5
  );
  
  // Add light streams
  vec3 lightStreams = vec3(
    abs(lightStream1) * 0.4,
    abs(lightStream2) * 0.3,
    abs(lightStream3) * 0.5
  );
  
  // Aurora intensity modulation
  float auroraIntensityMod = 1.0 + vAuroraIntensity * 0.8 + abs(combinedAurora) * 0.6;
  
  // Combine all effects
  vec3 finalColor = (auroraColor + causticsColor + lightStreams + vec3(energyWave * 0.2)) * auroraIntensityMod;
  
  // Add water-like shimmer
  float shimmer = sin(vPos.x * 20.0 + t * 4.0) * 
                  cos(vPos.y * 18.0 + t * 3.5) * 
                  vWaveHeight * 0.1;
  finalColor += vec3(shimmer * 0.3, shimmer * 0.4, shimmer * 0.6);
  
  // Add aurora dancing effect
  float auroraMovement = sin(vPos.x * 3.0 + t * 1.2 + combinedAurora * 2.0) * 
                         cos(vPos.y * 2.5 + t * 0.9) * 0.15;
  finalColor.g += abs(auroraMovement) * 0.4;
  finalColor.b += abs(auroraMovement) * 0.2;
  
  // Add cosmic depth variation
  float depthVariation = noise2D(vPos.xy * 5.0 + t * 0.3) * 0.1;
  finalColor *= (1.0 + depthVariation);

  vec4 diffuseColor = vec4(finalColor, 1.0);

  //-------- Enhanced Materiality for Water Aurora Effect ------------
  ReflectedLight reflectedLight = ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  vec3 totalEmissiveRadiance = emissive + finalColor * 0.15; // Moderate emission for aurora glow

  #ifdef TRANSMISSION
    float totalTransmission = transmission;
  #endif
  #include <logdepthbuf_fragment>
  #include <map_fragment>
  #include <color_fragment>
  #include <alphamap_fragment>
  #include <alphatest_fragment>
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
  
  vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse +
                      reflectedLight.directSpecular + reflectedLight.indirectSpecular +
                      totalEmissiveRadiance;

  #ifdef TRANSMISSION
    diffuseColor.a *= mix(saturate(1. - totalTransmission +
                        linearToRelativeLuminance2(reflectedLight.directSpecular +
                                                  reflectedLight.indirectSpecular)),
                1.0, metalness);
  #endif

  #include <tonemapping_fragment>
  #include <encodings_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>

  gl_FragColor = vec4(outgoingLight, diffuseColor.a);
}
`,Qp=`// Cosmic WaterPlane Vertex Shader - Aurora Wave Effect
// #pragma glslify: cnoise3 = require(glsl-noise/classic/3d) 

// noise source from https://github.com/hughsk/glsl-noise/blob/master/periodic/3d.glsl

vec3 mod289(vec3 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x)
{
  return mod289(((x*34.0)+1.0)*x);
}

vec4 taylorInvSqrt(vec4 r)
{
  return 1.79284291400159 - 0.85373472095314 * r;
}

vec3 fade(vec3 t) {
  return t*t*t*(t*(t*6.0-15.0)+10.0);
}

float cnoise(vec3 P)
{
  vec3 Pi0 = floor(P); // Integer part for indexing
  vec3 Pi1 = Pi0 + vec3(1.0); // Integer part + 1
  Pi0 = mod289(Pi0);
  Pi1 = mod289(Pi1);
  vec3 Pf0 = fract(P); // Fractional part for interpolation
  vec3 Pf1 = Pf0 - vec3(1.0); // Fractional part - 1.0
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;

  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);

  vec4 gx0 = ixy0 * (1.0 / 7.0);
  vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);

  vec4 gx1 = ixy1 * (1.0 / 7.0);
  vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);

  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
  vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
  vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
  vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
  vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
  g000 *= norm0.x;
  g010 *= norm0.y;
  g100 *= norm0.z;
  g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
  g001 *= norm1.x;
  g011 *= norm1.y;
  g101 *= norm1.z;
  g111 *= norm1.w;

  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);

  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x); 
  return 2.2 * n_xyz;
}

//-------- Aurora Wave Effect Functions ------------

mat3 rotation3dY(float angle) {
  float s = sin(angle);
  float c = cos(angle);
  return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}

vec3 rotateY(vec3 v, float angle) { return rotation3dY(angle) * v; }

varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;
varying vec2 vUv;
varying float vAuroraIntensity;
varying float vWaveHeight;
varying vec3 vFlowDirection;

uniform float uTime;
uniform float uSpeed;
uniform float uLoadingTime;
uniform float uNoiseDensity;
uniform float uNoiseStrength;

#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <clipping_planes_pars_vertex>
#include <color_pars_vertex>
#include <common>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <morphtarget_pars_vertex>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
#include <uv2_pars_vertex>
#include <uv_pars_vertex>

void main() {

  #include <beginnormal_vertex>
  #include <color_vertex>
  #include <defaultnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <uv2_vertex>
  #include <uv_vertex>
  #ifndef FLAT_SHADED
    vNormal = normalize(transformedNormal);
  #ifdef USE_TANGENT
    vTangent = normalize(transformedTangent);
    vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);
  #endif
  #endif
  #include <begin_vertex>

  #include <clipping_planes_vertex>
  #include <displacementmap_vertex>
  #include <logdepthbuf_vertex>
  #include <morphtarget_vertex>
  #include <project_vertex>
  #include <skinning_vertex>
    vViewPosition = -mvPosition.xyz;
  #include <fog_vertex>
  #include <shadowmap_vertex>
  #include <worldpos_vertex>

  //-------- Cosmic Aurora Wave Effect ------------
  vUv = uv;
  
  float t = uTime * uSpeed;
  
  // Create flowing aurora patterns
  float auroraFlow1 = sin(position.x * 5.0 + t * 1.5) * cos(position.y * 3.0 + t * 1.0);
  float auroraFlow2 = sin(position.x * 8.0 + t * 2.0) * sin(position.y * 6.0 + t * 1.8);
  float auroraFlow3 = cos(position.x * 12.0 + t * 2.5) * cos(position.y * 9.0 + t * 2.2);
  
  // Combine aurora flows
  float auroraPattern = (auroraFlow1 + auroraFlow2 * 0.7 + auroraFlow3 * 0.4) / 2.1;
  vAuroraIntensity = abs(auroraPattern);
  
  // Create multi-layered waves
  float wave1 = cnoise(vec3(position.xy * uNoiseDensity * 0.5, t * 0.3));
  float wave2 = cnoise(vec3(position.xy * uNoiseDensity * 1.2, t * 0.5)) * 0.6;
  float wave3 = cnoise(vec3(position.xy * uNoiseDensity * 2.5, t * 0.8)) * 0.3;
  float wave4 = cnoise(vec3(position.xy * uNoiseDensity * 5.0, t * 1.2)) * 0.15;
  
  // Combine waves for complex water surface
  float combinedWaves = wave1 + wave2 + wave3 + wave4;
  vWaveHeight = combinedWaves;
  
  // Create flowing current patterns
  vec2 flowDirection = vec2(
    sin(position.x * 2.0 + t * 0.8) + cos(position.y * 1.5 + t * 0.6),
    cos(position.x * 1.8 + t * 0.7) + sin(position.y * 2.2 + t * 0.9)
  );
  vFlowDirection = vec3(normalize(flowDirection), 0.0);
  
  // Aurora-influenced wave distortion
  float auroraWave = sin(position.x * 15.0 + t * 3.0 + auroraPattern * 5.0) * 
                     cos(position.y * 12.0 + t * 2.5 + auroraPattern * 4.0) * 0.2;
  
  // Create cosmic energy ripples
  float distanceFromCenter = length(position.xy);
  float cosmicRipple = sin(distanceFromCenter * 8.0 - t * 4.0) * 
                       exp(-distanceFromCenter * 0.1) * 0.3;
  
  // Pulsing effect for cosmic energy
  float cosmicPulse = sin(t * 1.5 + distanceFromCenter * 2.0) * 0.1 + 1.0;
  
  // Apply complex displacement
  float totalDisplacement = (combinedWaves + auroraWave + cosmicRipple) * 
                           uNoiseStrength * uLoadingTime * cosmicPulse;
  
  vec3 pos = position + normal * totalDisplacement;
  vPos = pos;
  
  // Add subtle rotation for cosmic flow
  pos = rotateY(pos, sin(t * 0.05 + distanceFromCenter * 0.1) * 0.02);

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`,Of={};Me(Of,{plane:()=>Af,sphere:()=>Nf,waterPlane:()=>Lf});var kf={};Me(kf,{cosmic:()=>Of,defaults:()=>xf,glass:()=>Sf,positionMix:()=>Df});var sn={performance:!1,render:!0},Bf={enable:u=>{sn[u]=!0},disable:u=>{sn[u]=!1},enableAll:()=>{Object.keys(sn).forEach(u=>{sn[u]=!0})},disableAll:()=>{Object.keys(sn).forEach(u=>{sn[u]=!1})},performance:(...u)=>{sn.performance&&console.log("[Performance]",...u)},render:(...u)=>{sn.render&&console.log("[Render]",...u)}};typeof window<"u"&&(window.debug=Bf);function Rl(u){return u/180*Math.PI}function Zp(u){return u.map(a=>Rl(a))}function qp(u){return u.replace("http://localhost:3001/customize","").replace("https://shadergradient.co/customize","").replace("https://www.shadergradient.co/customize","")}function Kp({animate:u,range:a,rangeStart:l,rangeEnd:d,loop:h,loopDuration:g,positionX:y,positionY:A,positionZ:_,rotationX:T,rotationY:D,rotationZ:O,type:U,color1:F,color2:V,color3:k,reflection:N,uTime:S,uSpeed:c,uDensity:v,uStrength:x,uFrequency:E,uAmplitude:w,shader:M}){let{vertex:b,fragment:ie}=kf[M][U],Le={colors:[F,V,k],uTime:S,uSpeed:c,uLoadingTime:1,uNoiseDensity:v,uNoiseStrength:x,uFrequency:E,uAmplitude:w,uIntensity:.5,uLoop:h==="on"?1:0,uLoopDuration:g||5},Re=M==="glass"?{uColor1:ar(F),uColor2:ar(V),uColor3:ar(k),uTransparency:.1,uRefraction:1.5,uChromaticAberration:.1,uFresnelPower:2,uReflectivity:.9,uWaveAmplitude:.02,uWaveFrequency:5,uDistortion:.1,uFlowSpeed:.1,uFlowDirection:{x:1,y:.5},uLiquidEffect:.5,uFoamIntensity:.3,envMapIntensity:1}:{},oe=fe(fe({},Le),Re);return W.jsxs("mesh",{name:"shadergradient-mesh",position:[y,A,_],rotation:Zp([T,D,O]),children:[W.jsx(mp,{type:U}),W.jsx(Sp,{animate:u,range:a,rangeStart:l,rangeEnd:d,loop:h,loopDuration:g,reflection:N,shader:M,uniforms:oe,vertexShader:b,fragmentShader:ie,onInit:Fe=>{Bf.performance("material (onInit)",Fe)}})]})}var To=class{constructor(){this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}},Xp=new Ml(-1,1,1,-1,0,1),Hl=new Ul;Hl.setAttribute("position",new sr([-1,3,0,-1,-1,0,3,-1,0],3));Hl.setAttribute("uv",new sr([0,2,0,0,2,0],2));var Jp=class{constructor(a){this._mesh=new df(Hl,a)}dispose(){this._mesh.geometry.dispose()}render(a){a.render(this._mesh,Xp)}get material(){return this._mesh.material}set material(a){this._mesh.material=a}},ev=class extends To{constructor(a,l,d,h,g){super(),this.scene=a,this.camera=l,this.overrideMaterial=d,this.clearColor=h,this.clearAlpha=g!==void 0?g:0,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Hm}render(a,l,d){let h=a.autoClear;a.autoClear=!1;let g,y;this.overrideMaterial!==void 0&&(y=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor&&(a.getClearColor(this._oldClearColor),g=a.getClearAlpha(),a.setClearColor(this.clearColor,this.clearAlpha)),this.clearDepth&&a.clearDepth(),a.setRenderTarget(this.renderToScreen?null:d),this.clear&&a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil),a.render(this.scene,this.camera),this.clearColor&&a.setClearColor(this._oldClearColor,g),this.overrideMaterial!==void 0&&(this.scene.overrideMaterial=y),a.autoClear=h}},Gc=class extends To{constructor(a,l){super(),this.textureID=l!==void 0?l:"tDiffuse",a instanceof Bl?(this.uniforms=a.uniforms,this.material=a):a&&(this.uniforms=Il.clone(a.uniforms),this.material=new Bl({defines:Object.assign({},a.defines),uniforms:this.uniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader})),this.fsQuad=new Jp(this.material)}render(a,l,d){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=d.texture),this.fsQuad.material=this.material,this.renderToScreen?(a.setRenderTarget(null),this.fsQuad.render(a)):(a.setRenderTarget(l),this.clear&&a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil),this.fsQuad.render(a))}},Qc={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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

		}`},Zc=class extends To{constructor(a,l){super(),this.scene=a,this.camera=l,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(a,l,d){let h=a.getContext(),g=a.state;g.buffers.color.setMask(!1),g.buffers.depth.setMask(!1),g.buffers.color.setLocked(!0),g.buffers.depth.setLocked(!0);let y,A;this.inverse?(y=0,A=1):(y=1,A=0),g.buffers.stencil.setTest(!0),g.buffers.stencil.setOp(h.REPLACE,h.REPLACE,h.REPLACE),g.buffers.stencil.setFunc(h.ALWAYS,y,4294967295),g.buffers.stencil.setClear(A),g.buffers.stencil.setLocked(!0),a.setRenderTarget(d),this.clear&&a.clear(),a.render(this.scene,this.camera),a.setRenderTarget(l),this.clear&&a.clear(),a.render(this.scene,this.camera),g.buffers.color.setLocked(!1),g.buffers.depth.setLocked(!1),g.buffers.stencil.setLocked(!1),g.buffers.stencil.setFunc(h.EQUAL,1,4294967295),g.buffers.stencil.setOp(h.KEEP,h.KEEP,h.KEEP),g.buffers.stencil.setLocked(!0)}},tv=class extends To{constructor(){super(),this.needsSwap=!1}render(a){a.state.buffers.stencil.setLocked(!1),a.state.buffers.stencil.setTest(!1)}},nv=class{constructor(a,l){if(this.renderer=a,l===void 0){let d={minFilter:lr,magFilter:lr,format:Vm},h=a.getSize(new Uc);this._pixelRatio=a.getPixelRatio(),this._width=h.width,this._height=h.height,l=new mf(this._width*this._pixelRatio,this._height*this._pixelRatio,d),l.texture.name="EffectComposer.rt1"}else this._pixelRatio=1,this._width=l.width,this._height=l.height;this.renderTarget1=l,this.renderTarget2=l.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],Qc===void 0&&console.error("THREE.EffectComposer relies on CopyShader"),Gc===void 0&&console.error("THREE.EffectComposer relies on ShaderPass"),this.copyPass=new Gc(Qc),this.clock=new ff}swapBuffers(){let a=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=a}addPass(a){this.passes.push(a),a.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(a,l){this.passes.splice(l,0,a),a.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(a){let l=this.passes.indexOf(a);l!==-1&&this.passes.splice(l,1)}isLastEnabledPass(a){for(let l=a+1;l<this.passes.length;l++)if(this.passes[l].enabled)return!1;return!0}render(a){a===void 0&&(a=this.clock.getDelta());let l=this.renderer.getRenderTarget(),d=!1;for(let h=0,g=this.passes.length;h<g;h++){let y=this.passes[h];if(y.enabled!==!1){if(y.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(h),y.render(this.renderer,this.writeBuffer,this.readBuffer,a,d),y.needsSwap){if(d){let A=this.renderer.getContext(),_=this.renderer.state.buffers.stencil;_.setFunc(A.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,a),_.setFunc(A.EQUAL,1,4294967295)}this.swapBuffers()}Zc!==void 0&&(y instanceof Zc?d=!0:y instanceof tv&&(d=!1))}}this.renderer.setRenderTarget(l)}reset(a){if(a===void 0){let l=this.renderer.getSize(new Uc);this._pixelRatio=this.renderer.getPixelRatio(),this._width=l.width,this._height=l.height,a=this.renderTarget1.clone(),a.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=a,this.renderTarget2=a.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(a,l){this._width=a,this._height=l;let d=this._width*this._pixelRatio,h=this._height*this._pixelRatio;this.renderTarget1.setSize(d,h),this.renderTarget2.setSize(d,h);for(let g=0;g<this.passes.length;g++)this.passes[g].setSize(d,h)}setPixelRatio(a){this._pixelRatio=a,this.setSize(this._width,this._height)}};new Ml(-1,1,1,-1,0,1);var Rf=new Ul;Rf.setAttribute("position",new sr([-1,3,0,-1,-1,0,3,-1,0],3));Rf.setAttribute("uv",new sr([0,2,0,0,2,0],2));var Jn={uniforms:{tDiffuse:{value:null},shape:{value:1},radius:{value:2},rotateR:{value:Math.PI/12*1},rotateG:{value:Math.PI/12*2},rotateB:{value:Math.PI/12*3},scatter:{value:1},width:{value:20},height:{value:20},blending:{value:1},blendingMode:{value:1},greyscale:{value:!1},disable:{value:!1}},vertexShader:`

		varying vec2 vUV;
		varying vec3 vPosition;

		void main() {

			vUV = uv;
			vPosition = position;

			gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);

		}`,fragmentShader:`

		#define SQRT2_MINUS_ONE 0.41421356
		#define SQRT2_HALF_MINUS_ONE 0.20710678
		#define PI2 6.28318531
		#define SHAPE_DOT 1
		#define SHAPE_ELLIPSE 2
		#define SHAPE_LINE 3
		#define SHAPE_SQUARE 4
		#define BLENDING_LINEAR 1
		#define BLENDING_MULTIPLY 2
		#define BLENDING_ADD 3
		#define BLENDING_LIGHTER 4
		#define BLENDING_DARKER 5
		uniform sampler2D tDiffuse;
		uniform float radius;
		uniform float rotateR;
		uniform float rotateG;
		uniform float rotateB;
		uniform float scatter;
		uniform float width;
		uniform float height;
		uniform int shape;
		uniform bool disable;
		uniform float blending;
		uniform int blendingMode;
		varying vec2 vUV;
		varying vec3 vPosition;
		uniform bool greyscale;
		const int samples = 8;

		float blend( float a, float b, float t ) {

		// linear blend
			return a * ( 1.0 - t ) + b * t;

		}

		float hypot( float x, float y ) {

		// vector magnitude
			return sqrt( x * x + y * y );

		}

		float rand( vec2 seed ){

		// get pseudo-random number
			return fract( sin( dot( seed.xy, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );

		}

		float distanceToDotRadius( float channel, vec2 coord, vec2 normal, vec2 p, float angle, float rad_max ) {

		// apply shape-specific transforms
			float dist = hypot( coord.x - p.x, coord.y - p.y );
			float rad = channel;

			if ( shape == SHAPE_DOT ) {

				rad = pow( abs( rad ), 1.125 ) * rad_max;

			} else if ( shape == SHAPE_ELLIPSE ) {

				rad = pow( abs( rad ), 1.125 ) * rad_max;

				if ( dist != 0.0 ) {
					float dot_p = abs( ( p.x - coord.x ) / dist * normal.x + ( p.y - coord.y ) / dist * normal.y );
					dist = ( dist * ( 1.0 - SQRT2_HALF_MINUS_ONE ) ) + dot_p * dist * SQRT2_MINUS_ONE;
				}

			} else if ( shape == SHAPE_LINE ) {

				rad = pow( abs( rad ), 1.5) * rad_max;
				float dot_p = ( p.x - coord.x ) * normal.x + ( p.y - coord.y ) * normal.y;
				dist = hypot( normal.x * dot_p, normal.y * dot_p );

			} else if ( shape == SHAPE_SQUARE ) {

				float theta = atan( p.y - coord.y, p.x - coord.x ) - angle;
				float sin_t = abs( sin( theta ) );
				float cos_t = abs( cos( theta ) );
				rad = pow( abs( rad ), 1.4 );
				rad = rad_max * ( rad + ( ( sin_t > cos_t ) ? rad - sin_t * rad : rad - cos_t * rad ) );

			}

			return rad - dist;

		}

		struct Cell {

		// grid sample positions
			vec2 normal;
			vec2 p1;
			vec2 p2;
			vec2 p3;
			vec2 p4;
			float samp2;
			float samp1;
			float samp3;
			float samp4;

		};

		vec4 getSample( vec2 point ) {

		// multi-sampled point
			vec4 tex = texture2D( tDiffuse, vec2( point.x / width, point.y / height ) );
			float base = rand( vec2( floor( point.x ), floor( point.y ) ) ) * PI2;
			float step = PI2 / float( samples );
			// float dist = radius * 0.66;
			float dist = radius * 0.0;

			for ( int i = 0; i < samples; ++i ) {

				float r = base + step * float( i );
				vec2 coord = point + vec2( cos( r ) * dist, sin( r ) * dist );
				tex += texture2D( tDiffuse, vec2( coord.x / width, coord.y / height ) );

			}

			tex /= float( samples ) + 1.0;
			return tex;

		}

		float getDotColour( Cell c, vec2 p, int channel, float angle, float aa ) {

		// get colour for given point
			float dist_c_1, dist_c_2, dist_c_3, dist_c_4, res;

			if ( channel == 0 ) {

				c.samp1 = getSample( c.p1 ).r;
				c.samp2 = getSample( c.p2 ).r;
				c.samp3 = getSample( c.p3 ).r;
				c.samp4 = getSample( c.p4 ).r;

			} else if (channel == 1) {

				c.samp1 = getSample( c.p1 ).g;
				c.samp2 = getSample( c.p2 ).g;
				c.samp3 = getSample( c.p3 ).g;
				c.samp4 = getSample( c.p4 ).g;

			} else {

				c.samp1 = getSample( c.p1 ).b;
				c.samp3 = getSample( c.p3 ).b;
				c.samp2 = getSample( c.p2 ).b;
				c.samp4 = getSample( c.p4 ).b;

			}

			dist_c_1 = distanceToDotRadius( c.samp1, c.p1, c.normal, p, angle, radius );
			dist_c_2 = distanceToDotRadius( c.samp2, c.p2, c.normal, p, angle, radius );
			dist_c_3 = distanceToDotRadius( c.samp3, c.p3, c.normal, p, angle, radius );
			dist_c_4 = distanceToDotRadius( c.samp4, c.p4, c.normal, p, angle, radius );
			res = ( dist_c_1 > 0.0 ) ? clamp( dist_c_1 / aa, 0.0, 1.0 ) : 0.0;
			// res = 0.0;
			res += ( dist_c_2 > 0.0 ) ? clamp( dist_c_2 / aa, 0.0, 1.0 ) : 0.0;
			res += ( dist_c_3 > 0.0 ) ? clamp( dist_c_3 / aa, 0.0, 1.0 ) : 0.0;
			res += ( dist_c_4 > 0.0 ) ? clamp( dist_c_4 / aa, 0.0, 1.0 ) : 0.0;
			res = clamp( res, 0.0, 1.0 );

			return res;
			// return 2

		}

		Cell getReferenceCell( vec2 p, vec2 origin, float grid_angle, float step ) {

		// get containing cell
			Cell c;

		// calc grid
			vec2 n = vec2( cos( grid_angle ), sin( grid_angle ) );
			float threshold = step * 0.5;
			float dot_normal = n.x * ( p.x - origin.x ) + n.y * ( p.y - origin.y );
			float dot_line = -n.y * ( p.x - origin.x ) + n.x * ( p.y - origin.y );
			vec2 offset = vec2( n.x * dot_normal, n.y * dot_normal );
			float offset_normal = mod( hypot( offset.x, offset.y ), step );
			float normal_dir = ( dot_normal < 0.0 ) ? 1.0 : -1.0;
			float normal_scale = ( ( offset_normal < threshold ) ? -offset_normal : step - offset_normal ) * normal_dir;
			float offset_line = mod( hypot( ( p.x - offset.x ) - origin.x, ( p.y - offset.y ) - origin.y ), step );
			float line_dir = ( dot_line < 0.0 ) ? 1.0 : -1.0;
			float line_scale = ( ( offset_line < threshold ) ? -offset_line : step - offset_line ) * line_dir;

		// get closest corner
			c.normal = n;
			c.p1.x = p.x - n.x * normal_scale + n.y * line_scale;
			c.p1.y = p.y - n.y * normal_scale - n.x * line_scale;

		// scatter
			if ( scatter != 0.0 ) {

				float off_mag = scatter * threshold * 0.5;
				float off_angle = rand( vec2( floor( c.p1.x ), floor( c.p1.y ) ) ) * PI2;
				c.p1.x += cos( off_angle ) * off_mag;
				c.p1.y += sin( off_angle ) * off_mag;

			}

		// find corners
			float normal_step = normal_dir * ( ( offset_normal < threshold ) ? step : -step );
			float line_step = line_dir * ( ( offset_line < threshold ) ? step : -step );
			c.p2.x = c.p1.x - n.x * normal_step;
			c.p2.y = c.p1.y - n.y * normal_step;
			c.p3.x = c.p1.x + n.y * line_step;
			c.p3.y = c.p1.y - n.x * line_step;
			c.p4.x = c.p1.x - n.x * normal_step + n.y * line_step;
			c.p4.y = c.p1.y - n.y * normal_step - n.x * line_step;

			return c;

		}

		float blendColour( float a, float b, float t ) {

		// blend colours
			if ( blendingMode == BLENDING_LINEAR ) {
				return blend( a, b, 1.0 - t );
			} else if ( blendingMode == BLENDING_ADD ) {
				return blend( a, min( 1.0, a + b ), t );
			} else if ( blendingMode == BLENDING_MULTIPLY ) {
				return blend( a, max( 0.0, a * b ), t );
			} else if ( blendingMode == BLENDING_LIGHTER ) {
				return blend( a, max( a, b ), t );
			} else if ( blendingMode == BLENDING_DARKER ) {
				return blend( a, min( a, b ), t );
			} else {
				return blend( a, b, 1.0 - t );
			}

		}

		void main() {

			if ( ! disable ) {

		// setup
				vec2 p = vec2( vUV.x * width, vUV.y * height ) - vec2(vPosition.x, vPosition.y) * 3.0; // - position values to remove black borders.
				vec2 origin = vec2( 0, 0 );
				float aa = ( radius < 2.5 ) ? radius * 0.5 : 1.25;
				// float aa = 0.0;

		// get channel samples
				Cell cell_r = getReferenceCell( p, origin, rotateR, radius );
				Cell cell_g = getReferenceCell( p, origin, rotateG, radius );
				Cell cell_b = getReferenceCell( p, origin, rotateB, radius );
				float r = getDotColour( cell_r, p, 0, rotateR, aa );
				float g = getDotColour( cell_g, p, 1, rotateG, aa );
				float b = getDotColour( cell_b, p, 2, rotateB, aa );

		// blend with original
				vec4 colour = texture2D( tDiffuse, vUV );
				
				// add masking before blendColour
				if (colour.r == 0.0) {
					r = 0.0;
				} else {
					r = blendColour( r, colour.r, blending );
				}

				if (colour.g == 0.0) {
					g = 0.0;
				} else {
					g = blendColour( g, colour.g, blending );
				}

				if (colour.b == 0.0) {
					b = 0.0;
				} else {
					b = blendColour( b, colour.b, blending );
				}
				
				
				

				if ( greyscale ) {
					r = g = b = (r + b + g) / 3.0;
				}

				// add alpha channel to each r, g, b colors
				vec4 vR;
				vec4 vG;
				vec4 vB;
	
				// apply transparent to outside of mesh
				if (r == 0.0 && colour.r == 0.0) {
					vR = vec4( 0, 0, 0, 0 );
				} else {
					vR = vec4( r, 0, 0, 1 );
				}
	
				if (g == 0.0 && colour.g == 0.0) {
					vG = vec4( 0, 0, 0, 0 );
				} else {
					vG = vec4( 0, g, 0, 1 );
				}
	
				if (b == 0.0 && colour.b == 0.0) {
					vB = vec4( 0, 0, 0, 0 );
				} else {
					vB = vec4( 0, 0, b, 1 );
				}

				// gl_FragColor = vec4( r, g, b, 1.0 );
				gl_FragColor = vR + vG + vB;

			} else {

				gl_FragColor = texture2D( tDiffuse, vUV );

			}

		}`},rv=class{constructor(){this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}},iv=new Ml(-1,1,1,-1,0,1),Vl=new Ul;Vl.setAttribute("position",new sr([-1,3,0,-1,-1,0,3,-1,0],3));Vl.setAttribute("uv",new sr([0,2,0,0,2,0],2));var ov=class{constructor(a){this._mesh=new df(Vl,a)}dispose(){this._mesh.geometry.dispose()}render(a){a.render(this._mesh,iv)}get material(){return this._mesh.material}set material(a){this._mesh.material=a}},De={SKIP:0,ADD:1,ALPHA:2,AVERAGE:3,COLOR_BURN:4,COLOR_DODGE:5,DARKEN:6,DIFFERENCE:7,EXCLUSION:8,LIGHTEN:9,MULTIPLY:10,DIVIDE:11,NEGATION:12,NORMAL:13,OVERLAY:14,REFLECT:15,SCREEN:16,SOFT_LIGHT:17,SUBTRACT:18},av=`vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	return min(x + y, 1.0) * opacity + x * (1.0 - opacity);

}
`,lv=`vec3 blend(const in vec3 x, const in vec3 y, const in float opacity) {

	return y * opacity + x * (1.0 - opacity);

}

vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	float a = min(y.a, opacity);

	return vec4(blend(x.rgb, y.rgb, a), max(x.a, a));

}
`,sv=`vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	return (x + y) * 0.5 * opacity + x * (1.0 - opacity);

}
`,uv=`float blend(const in float x, const in float y) {

	return (y == 0.0) ? y : max(1.0 - (1.0 - x) / y, 0.0);

}

vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	vec4 z = vec4(
		blend(x.r, y.r),
		blend(x.g, y.g),
		blend(x.b, y.b),
		blend(x.a, y.a)
	);

	return z * opacity + x * (1.0 - opacity);

}
`,cv=`float blend(const in float x, const in float y) {

	return (y == 1.0) ? y : min(x / (1.0 - y), 1.0);

}

vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	vec4 z = vec4(
		blend(x.r, y.r),
		blend(x.g, y.g),
		blend(x.b, y.b),
		blend(x.a, y.a)
	);

	return z * opacity + x * (1.0 - opacity);

}
`,fv=`vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	return min(x, y) * opacity + x * (1.0 - opacity);

}
`,dv=`vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	return abs(x - y) * opacity + x * (1.0 - opacity);

}
`,mv=`float blend(const in float x, const in float y) {

	return (y > 0.0) ? min(x / y, 1.0) : 1.0;

}

vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	vec4 z = vec4(
		blend(x.r, y.r),
		blend(x.g, y.g),
		blend(x.b, y.b),
		blend(x.a, y.a)
	);

	return z * opacity + x * (1.0 - opacity);

}
`,pv=`vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	return (x + y - 2.0 * x * y) * opacity + x * (1.0 - opacity);

}
`,vv=`vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	return max(x, y) * opacity + x * (1.0 - opacity);

}
`,gv=`vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	return x * y * opacity + x * (1.0 - opacity);

}
`,hv=`vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	return (1.0 - abs(1.0 - x - y)) * opacity + x * (1.0 - opacity);

}
`,_v=`vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	return y * opacity + x * (1.0 - opacity);

}
`,yv=`float blend(const in float x, const in float y) {

	return (x < 0.5) ? (2.0 * x * y) : (1.0 - 2.0 * (1.0 - x) * (1.0 - y));

}

vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	vec4 z = vec4(
		blend(x.r, y.r),
		blend(x.g, y.g),
		blend(x.b, y.b),
		blend(x.a, y.a)
	);

	return z * opacity + x * (1.0 - opacity);

}
`,xv=`float blend(const in float x, const in float y) {

	return (y == 1.0) ? y : min(x * x / (1.0 - y), 1.0);

}

vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	vec4 z = vec4(
		blend(x.r, y.r),
		blend(x.g, y.g),
		blend(x.b, y.b),
		blend(x.a, y.a)
	);

	return z * opacity + x * (1.0 - opacity);

}
`,Cv=`vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	return (1.0 - (1.0 - x) * (1.0 - y)) * opacity + x * (1.0 - opacity);

}
`,wv=`float blend(const in float x, const in float y) {

	return (y < 0.5) ?
		(2.0 * x * y + x * x * (1.0 - 2.0 * y)) :
		(sqrt(x) * (2.0 * y - 1.0) + 2.0 * x * (1.0 - y));

}

vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	vec4 z = vec4(
		blend(x.r, y.r),
		blend(x.g, y.g),
		blend(x.b, y.b),
		blend(x.a, y.a)
	);

	return z * opacity + x * (1.0 - opacity);

}
`,Ev=`vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	return max(x + y - 1.0, 0.0) * opacity + x * (1.0 - opacity);

}
`,Sv=new Map([[De.SKIP,null],[De.ADD,av],[De.ALPHA,lv],[De.AVERAGE,sv],[De.COLOR_BURN,uv],[De.COLOR_DODGE,cv],[De.DARKEN,fv],[De.DIFFERENCE,dv],[De.EXCLUSION,pv],[De.LIGHTEN,vv],[De.MULTIPLY,gv],[De.DIVIDE,mv],[De.NEGATION,hv],[De.NORMAL,_v],[De.OVERLAY,yv],[De.REFLECT,xv],[De.SCREEN,Cv],[De.SOFT_LIGHT,wv],[De.SUBTRACT,Ev]]),Pv=class extends jm{constructor(u,a=1){super(),this.blendFunction=u,this.opacity=new $m(a)}getBlendFunction(){return this.blendFunction}setBlendFunction(u){this.blendFunction=u,this.dispatchEvent({type:"change"})}getShaderCode(){return Sv.get(this.blendFunction)}},Tv=class extends rv{constructor(a,l,d){super(),Jn===void 0&&console.error("THREE.HalftonePass requires HalftoneShader"),this.uniforms=Il.clone(Jn.uniforms),this.material=new Bl({uniforms:this.uniforms,fragmentShader:Jn.fragmentShader,vertexShader:Jn.vertexShader}),this.uniforms.width.value=a,this.uniforms.height.value=l,this.uniforms.disable.value=d.disable,this.fsQuad=new ov(this.material),this.blendMode=new Pv(De.SCREEN),this.extensions=null}render(a,l,d){this.material.uniforms.tDiffuse.value=d.texture,this.renderToScreen?(a.setRenderTarget(null),this.fsQuad.render(a)):(a.setRenderTarget(l),this.clear&&a.clear(),this.fsQuad.render(a))}setSize(a,l){this.uniforms.width.value=a,this.uniforms.height.value=l}initialize(a,l,d){}addEventListener(){}getAttributes(){return this.attributes}getFragmentShader(){return Jn.fragmentShader}getVertexShader(){return Jn.vertexShader}update(a,l,d){}};function zv({disable:u=!1}){let{gl:a,scene:l,camera:d,size:h}=$e(),g=J.useRef(null),y=J.useRef(null),A=J.useMemo(()=>({shape:1,radius:2,rotateR:Math.PI/12,rotateB:Math.PI/12*2,rotateG:Math.PI/12*3,scatter:1,blending:1,blendingMode:1,greyscale:!1}),[]);return J.useEffect(()=>{let _=new nv(a),T=new ev(l,d),D=new Tv(h.width,h.height,ur(fe({},A),{disable:u}));return _.addPass(T),_.addPass(D),g.current=_,y.current=D,()=>{var O,U,F,V,k,N,S,c;(O=T.dispose)==null||O.call(T),(U=D.fsQuad)!=null&&U.dispose&&D.fsQuad.dispose(),(V=(F=D.material)==null?void 0:F.dispose)==null||V.call(F),(N=(k=_.renderTarget1)==null?void 0:k.dispose)==null||N.call(k),(c=(S=_.renderTarget2)==null?void 0:S.dispose)==null||c.call(S),g.current=null,y.current=null}},[d,a,A,l]),J.useEffect(()=>{var _;let T=g.current;T&&(T.setSize(h.width,h.height),(_=y.current)==null||_.setSize(h.width,h.height))},[h.height,h.width]),J.useEffect(()=>{var _,T;(T=(_=y.current)==null?void 0:_.uniforms)!=null&&T.disable&&(y.current.uniforms.disable.value=u)},[u]),ni((_,T)=>{let D=g.current;D&&(a.autoClear=!0,D.render(T))},1),W.jsx(W.Fragment,{})}var Dv=(u,a,l)=>({dpr:u,camera:{fov:a},linear:!0,flat:!0,gl:{preserveDrawingBuffer:l==null?void 0:l.preserveDrawingBuffer,powerPreference:l==null?void 0:l.powerPreference}}),Av=1,Nv=14,qc={zoom:1,distance:14},Kc={zoom:5,distance:14},Lv="https://ruucm.github.io/shadergradient/ui@0.0.0/assets/hdr/";function Ov({type:u,cAzimuthAngle:a,cPolarAngle:l,cDistance:d,cameraZoom:h,zoomOut:g,enableTransition:y=!0}){let A=J.useRef();return ni((_,T)=>A.current.update(T)),J.useEffect(()=>{let _=A.current;_==null||_.rotateTo(Rl(a),Rl(l),y)},[A,a,l,y]),J.useEffect(()=>{let _=A.current;g?u==="sphere"?(_==null||_.dollyTo(Kc.distance,y),_==null||_.zoomTo(Kc.zoom,y)):(_==null||_.dollyTo(qc.distance,y),_==null||_.zoomTo(qc.zoom,y)):u==="sphere"?(_==null||_.zoomTo(h,y),_==null||_.dollyTo(Nv,y)):(_==null||_.dollyTo(d,y),_==null||_.zoomTo(Av,y))},[A,g,u,h,d,y]),A}var Ce={LEFT:1,RIGHT:2,MIDDLE:4},L=Object.freeze({NONE:0,ROTATE:1,TRUCK:2,OFFSET:4,DOLLY:8,ZOOM:16,TOUCH_ROTATE:32,TOUCH_TRUCK:64,TOUCH_OFFSET:128,TOUCH_DOLLY:256,TOUCH_ZOOM:512,TOUCH_DOLLY_TRUCK:1024,TOUCH_DOLLY_OFFSET:2048,TOUCH_DOLLY_ROTATE:4096,TOUCH_ZOOM_TRUCK:8192,TOUCH_ZOOM_OFFSET:16384,TOUCH_ZOOM_ROTATE:32768}),er={NONE:0,IN:1,OUT:-1};function En(u){return u.isPerspectiveCamera}function un(u){return u.isOrthographicCamera}var tr=Math.PI*2,Xc=Math.PI/2,Ff=1e-5,qr=Math.PI/180;function wt(u,a,l){return Math.max(a,Math.min(l,u))}function me(u,a=Ff){return Math.abs(u)<a}function ue(u,a,l=Ff){return me(u-a,l)}function Jc(u,a){return Math.round(u/a)*a}function Kr(u){return isFinite(u)?u:u<0?-Number.MAX_VALUE:Number.MAX_VALUE}function Xr(u){return Math.abs(u)<Number.MAX_VALUE?u:u*(1/0)}function xo(u,a,l,d,h=1/0,g){d=Math.max(1e-4,d);let y=2/d,A=y*g,_=1/(1+A+.48*A*A+.235*A*A*A),T=u-a,D=a,O=h*d;T=wt(T,-O,O),a=u-T;let U=(l.value+y*T)*g;l.value=(l.value-y*U)*_;let F=a+(T+U)*_;return D-u>0==F>D&&(F=D,l.value=(F-D)/g),F}function ef(u,a,l,d,h=1/0,g,y){d=Math.max(1e-4,d);let A=2/d,_=A*g,T=1/(1+_+.48*_*_+.235*_*_*_),D=a.x,O=a.y,U=a.z,F=u.x-D,V=u.y-O,k=u.z-U,N=D,S=O,c=U,v=h*d,x=v*v,E=F*F+V*V+k*k;if(E>x){let Se=Math.sqrt(E);F=F/Se*v,V=V/Se*v,k=k/Se*v}D=u.x-F,O=u.y-V,U=u.z-k;let w=(l.x+A*F)*g,M=(l.y+A*V)*g,b=(l.z+A*k)*g;l.x=(l.x-A*w)*T,l.y=(l.y-A*M)*T,l.z=(l.z-A*b)*T,y.x=D+(F+w)*T,y.y=O+(V+M)*T,y.z=U+(k+b)*T;let ie=N-u.x,Le=S-u.y,Re=c-u.z,oe=y.x-N,Fe=y.y-S,Ee=y.z-c;return ie*oe+Le*Fe+Re*Ee>0&&(y.x=N,y.y=S,y.z=c,l.x=(y.x-N)/g,l.y=(y.y-S)/g,l.z=(y.z-c)/g),y}function Sl(u,a){a.set(0,0),u.forEach(l=>{a.x+=l.clientX,a.y+=l.clientY}),a.x/=u.length,a.y/=u.length}function Pl(u,a){return un(u)?(console.warn(`${a} is not supported in OrthographicCamera`),!0):!1}var kv=class{constructor(){this._listeners={}}addEventListener(u,a){let l=this._listeners;l[u]===void 0&&(l[u]=[]),l[u].indexOf(a)===-1&&l[u].push(a)}hasEventListener(u,a){let l=this._listeners;return l[u]!==void 0&&l[u].indexOf(a)!==-1}removeEventListener(u,a){let l=this._listeners[u];if(l!==void 0){let d=l.indexOf(a);d!==-1&&l.splice(d,1)}}removeAllEventListeners(u){if(!u){this._listeners={};return}Array.isArray(this._listeners[u])&&(this._listeners[u].length=0)}dispatchEvent(u){let a=this._listeners[u.type];if(a!==void 0){u.target=this;let l=a.slice(0);for(let d=0,h=l.length;d<h;d++)l[d].call(this,u)}}},Tl,Bv="2.9.0",Co=1/8,Rv=/Mac/.test((Tl=globalThis==null?void 0:globalThis.navigator)===null||Tl===void 0?void 0:Tl.platform),ne,tf,wo,zl,et,re,se,nr,Jr,Dt,At,Sn,nf,rf,ft,ei,rr,of,Dl,af,Al,Nl,Eo,Ct=class Fl extends kv{static install(a){ne=a.THREE,tf=Object.freeze(new ne.Vector3(0,0,0)),wo=Object.freeze(new ne.Vector3(0,1,0)),zl=Object.freeze(new ne.Vector3(0,0,1)),et=new ne.Vector2,re=new ne.Vector3,se=new ne.Vector3,nr=new ne.Vector3,Jr=new ne.Vector3,Dt=new ne.Vector3,At=new ne.Vector3,Sn=new ne.Vector3,nf=new ne.Vector3,rf=new ne.Vector3,ft=new ne.Spherical,ei=new ne.Spherical,rr=new ne.Box3,of=new ne.Box3,Dl=new ne.Sphere,af=new ne.Quaternion,Al=new ne.Quaternion,Nl=new ne.Matrix4,Eo=new ne.Raycaster}static get ACTION(){return L}constructor(a,l){super(),this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.minDistance=Number.EPSILON,this.maxDistance=1/0,this.infinityDolly=!1,this.minZoom=.01,this.maxZoom=1/0,this.smoothTime=.25,this.draggingSmoothTime=.125,this.maxSpeed=1/0,this.azimuthRotateSpeed=1,this.polarRotateSpeed=1,this.dollySpeed=1,this.dollyDragInverted=!1,this.truckSpeed=2,this.dollyToCursor=!1,this.dragToOffset=!1,this.verticalDragToForward=!1,this.boundaryFriction=0,this.restThreshold=.01,this.colliderMeshes=[],this.cancel=()=>{},this._enabled=!0,this._state=L.NONE,this._viewport=null,this._changedDolly=0,this._changedZoom=0,this._hasRested=!0,this._boundaryEnclosesCamera=!1,this._needsUpdate=!0,this._updatedLastTime=!1,this._elementRect=new DOMRect,this._isDragging=!1,this._dragNeedsUpdate=!0,this._activePointers=[],this._lockedPointer=null,this._interactiveArea=new DOMRect(0,0,1,1),this._isUserControllingRotate=!1,this._isUserControllingDolly=!1,this._isUserControllingTruck=!1,this._isUserControllingOffset=!1,this._isUserControllingZoom=!1,this._lastDollyDirection=er.NONE,this._thetaVelocity={value:0},this._phiVelocity={value:0},this._radiusVelocity={value:0},this._targetVelocity=new ne.Vector3,this._focalOffsetVelocity=new ne.Vector3,this._zoomVelocity={value:0},this._truckInternal=(S,c,v)=>{let x,E;if(En(this._camera)){let w=re.copy(this._camera.position).sub(this._target),M=this._camera.getEffectiveFOV()*qr,b=w.length()*Math.tan(M*.5);x=this.truckSpeed*S*b/this._elementRect.height,E=this.truckSpeed*c*b/this._elementRect.height}else if(un(this._camera)){let w=this._camera;x=S*(w.right-w.left)/w.zoom/this._elementRect.width,E=c*(w.top-w.bottom)/w.zoom/this._elementRect.height}else return;this.verticalDragToForward?(v?this.setFocalOffset(this._focalOffsetEnd.x+x,this._focalOffsetEnd.y,this._focalOffsetEnd.z,!0):this.truck(x,0,!0),this.forward(-E,!0)):v?this.setFocalOffset(this._focalOffsetEnd.x+x,this._focalOffsetEnd.y+E,this._focalOffsetEnd.z,!0):this.truck(x,E,!0)},this._rotateInternal=(S,c)=>{let v=tr*this.azimuthRotateSpeed*S/this._elementRect.height,x=tr*this.polarRotateSpeed*c/this._elementRect.height;this.rotate(v,x,!0)},this._dollyInternal=(S,c,v)=>{let x=Math.pow(.95,-S*this.dollySpeed),E=this._sphericalEnd.radius,w=this._sphericalEnd.radius*x,M=wt(w,this.minDistance,this.maxDistance),b=M-w;this.infinityDolly&&this.dollyToCursor?this._dollyToNoClamp(w,!0):this.infinityDolly&&!this.dollyToCursor?(this.dollyInFixed(b,!0),this._dollyToNoClamp(M,!0)):this._dollyToNoClamp(M,!0),this.dollyToCursor&&(this._changedDolly+=(this.infinityDolly?w:M)-E,this._dollyControlCoord.set(c,v)),this._lastDollyDirection=Math.sign(-S)},this._zoomInternal=(S,c,v)=>{let x=Math.pow(.95,S*this.dollySpeed),E=this._zoom,w=this._zoom*x;this.zoomTo(w,!0),this.dollyToCursor&&(this._changedZoom+=w-E,this._dollyControlCoord.set(c,v))},typeof ne>"u"&&console.error("camera-controls: `THREE` is undefined. You must first run `CameraControls.install( { THREE: THREE } )`. Check the docs for further information."),this._camera=a,this._yAxisUpSpace=new ne.Quaternion().setFromUnitVectors(this._camera.up,wo),this._yAxisUpSpaceInverse=this._yAxisUpSpace.clone().invert(),this._state=L.NONE,this._target=new ne.Vector3,this._targetEnd=this._target.clone(),this._focalOffset=new ne.Vector3,this._focalOffsetEnd=this._focalOffset.clone(),this._spherical=new ne.Spherical().setFromVector3(re.copy(this._camera.position).applyQuaternion(this._yAxisUpSpace)),this._sphericalEnd=this._spherical.clone(),this._lastDistance=this._spherical.radius,this._zoom=this._camera.zoom,this._zoomEnd=this._zoom,this._lastZoom=this._zoom,this._nearPlaneCorners=[new ne.Vector3,new ne.Vector3,new ne.Vector3,new ne.Vector3],this._updateNearPlaneCorners(),this._boundary=new ne.Box3(new ne.Vector3(-1/0,-1/0,-1/0),new ne.Vector3(1/0,1/0,1/0)),this._cameraUp0=this._camera.up.clone(),this._target0=this._target.clone(),this._position0=this._camera.position.clone(),this._zoom0=this._zoom,this._focalOffset0=this._focalOffset.clone(),this._dollyControlCoord=new ne.Vector2,this.mouseButtons={left:L.ROTATE,middle:L.DOLLY,right:L.TRUCK,wheel:En(this._camera)?L.DOLLY:un(this._camera)?L.ZOOM:L.NONE},this.touches={one:L.TOUCH_ROTATE,two:En(this._camera)?L.TOUCH_DOLLY_TRUCK:un(this._camera)?L.TOUCH_ZOOM_TRUCK:L.NONE,three:L.TOUCH_TRUCK};let d=new ne.Vector2,h=new ne.Vector2,g=new ne.Vector2,y=S=>{if(!this._enabled||!this._domElement)return;if(this._interactiveArea.left!==0||this._interactiveArea.top!==0||this._interactiveArea.width!==1||this._interactiveArea.height!==1){let x=this._domElement.getBoundingClientRect(),E=S.clientX/x.width,w=S.clientY/x.height;if(E<this._interactiveArea.left||E>this._interactiveArea.right||w<this._interactiveArea.top||w>this._interactiveArea.bottom)return}let c=S.pointerType!=="mouse"?null:(S.buttons&Ce.LEFT)===Ce.LEFT?Ce.LEFT:(S.buttons&Ce.MIDDLE)===Ce.MIDDLE?Ce.MIDDLE:(S.buttons&Ce.RIGHT)===Ce.RIGHT?Ce.RIGHT:null;if(c!==null){let x=this._findPointerByMouseButton(c);x&&this._disposePointer(x)}if((S.buttons&Ce.LEFT)===Ce.LEFT&&this._lockedPointer)return;let v={pointerId:S.pointerId,clientX:S.clientX,clientY:S.clientY,deltaX:0,deltaY:0,mouseButton:c};this._activePointers.push(v),this._domElement.ownerDocument.removeEventListener("pointermove",A,{passive:!1}),this._domElement.ownerDocument.removeEventListener("pointerup",_),this._domElement.ownerDocument.addEventListener("pointermove",A,{passive:!1}),this._domElement.ownerDocument.addEventListener("pointerup",_),this._isDragging=!0,U(S)},A=S=>{S.cancelable&&S.preventDefault();let c=S.pointerId,v=this._lockedPointer||this._findPointerById(c);if(v){if(v.clientX=S.clientX,v.clientY=S.clientY,v.deltaX=S.movementX,v.deltaY=S.movementY,this._state=0,S.pointerType==="touch")switch(this._activePointers.length){case 1:this._state=this.touches.one;break;case 2:this._state=this.touches.two;break;case 3:this._state=this.touches.three;break}else(!this._isDragging&&this._lockedPointer||this._isDragging&&(S.buttons&Ce.LEFT)===Ce.LEFT)&&(this._state=this._state|this.mouseButtons.left),this._isDragging&&(S.buttons&Ce.MIDDLE)===Ce.MIDDLE&&(this._state=this._state|this.mouseButtons.middle),this._isDragging&&(S.buttons&Ce.RIGHT)===Ce.RIGHT&&(this._state=this._state|this.mouseButtons.right);F()}},_=S=>{let c=this._findPointerById(S.pointerId);if(!(c&&c===this._lockedPointer)){if(c&&this._disposePointer(c),S.pointerType==="touch")switch(this._activePointers.length){case 0:this._state=L.NONE;break;case 1:this._state=this.touches.one;break;case 2:this._state=this.touches.two;break;case 3:this._state=this.touches.three;break}else this._state=L.NONE;V()}},T=-1,D=S=>{if(!this._domElement||!this._enabled||this.mouseButtons.wheel===L.NONE)return;if(this._interactiveArea.left!==0||this._interactiveArea.top!==0||this._interactiveArea.width!==1||this._interactiveArea.height!==1){let w=this._domElement.getBoundingClientRect(),M=S.clientX/w.width,b=S.clientY/w.height;if(M<this._interactiveArea.left||M>this._interactiveArea.right||b<this._interactiveArea.top||b>this._interactiveArea.bottom)return}if(S.preventDefault(),this.dollyToCursor||this.mouseButtons.wheel===L.ROTATE||this.mouseButtons.wheel===L.TRUCK){let w=performance.now();T-w<1e3&&this._getClientRect(this._elementRect),T=w}let c=Rv?-1:-3,v=S.deltaMode===1?S.deltaY/c:S.deltaY/(c*10),x=this.dollyToCursor?(S.clientX-this._elementRect.x)/this._elementRect.width*2-1:0,E=this.dollyToCursor?(S.clientY-this._elementRect.y)/this._elementRect.height*-2+1:0;switch(this.mouseButtons.wheel){case L.ROTATE:{this._rotateInternal(S.deltaX,S.deltaY),this._isUserControllingRotate=!0;break}case L.TRUCK:{this._truckInternal(S.deltaX,S.deltaY,!1),this._isUserControllingTruck=!0;break}case L.OFFSET:{this._truckInternal(S.deltaX,S.deltaY,!0),this._isUserControllingOffset=!0;break}case L.DOLLY:{this._dollyInternal(-v,x,E),this._isUserControllingDolly=!0;break}case L.ZOOM:{this._zoomInternal(-v,x,E),this._isUserControllingZoom=!0;break}}this.dispatchEvent({type:"control"})},O=S=>{if(!(!this._domElement||!this._enabled)){if(this.mouseButtons.right===Fl.ACTION.NONE){let c=S instanceof PointerEvent?S.pointerId:0,v=this._findPointerById(c);v&&this._disposePointer(v),this._domElement.ownerDocument.removeEventListener("pointermove",A,{passive:!1}),this._domElement.ownerDocument.removeEventListener("pointerup",_);return}S.preventDefault()}},U=S=>{if(this._enabled){if(Sl(this._activePointers,et),this._getClientRect(this._elementRect),d.copy(et),h.copy(et),this._activePointers.length>=2){let c=et.x-this._activePointers[1].clientX,v=et.y-this._activePointers[1].clientY,x=Math.sqrt(c*c+v*v);g.set(0,x);let E=(this._activePointers[0].clientX+this._activePointers[1].clientX)*.5,w=(this._activePointers[0].clientY+this._activePointers[1].clientY)*.5;h.set(E,w)}if(this._state=0,!S)this._lockedPointer&&(this._state=this._state|this.mouseButtons.left);else if("pointerType"in S&&S.pointerType==="touch")switch(this._activePointers.length){case 1:this._state=this.touches.one;break;case 2:this._state=this.touches.two;break;case 3:this._state=this.touches.three;break}else!this._lockedPointer&&(S.buttons&Ce.LEFT)===Ce.LEFT&&(this._state=this._state|this.mouseButtons.left),(S.buttons&Ce.MIDDLE)===Ce.MIDDLE&&(this._state=this._state|this.mouseButtons.middle),(S.buttons&Ce.RIGHT)===Ce.RIGHT&&(this._state=this._state|this.mouseButtons.right);((this._state&L.ROTATE)===L.ROTATE||(this._state&L.TOUCH_ROTATE)===L.TOUCH_ROTATE||(this._state&L.TOUCH_DOLLY_ROTATE)===L.TOUCH_DOLLY_ROTATE||(this._state&L.TOUCH_ZOOM_ROTATE)===L.TOUCH_ZOOM_ROTATE)&&(this._sphericalEnd.theta=this._spherical.theta,this._sphericalEnd.phi=this._spherical.phi,this._thetaVelocity.value=0,this._phiVelocity.value=0),((this._state&L.TRUCK)===L.TRUCK||(this._state&L.TOUCH_TRUCK)===L.TOUCH_TRUCK||(this._state&L.TOUCH_DOLLY_TRUCK)===L.TOUCH_DOLLY_TRUCK||(this._state&L.TOUCH_ZOOM_TRUCK)===L.TOUCH_ZOOM_TRUCK)&&(this._targetEnd.copy(this._target),this._targetVelocity.set(0,0,0)),((this._state&L.DOLLY)===L.DOLLY||(this._state&L.TOUCH_DOLLY)===L.TOUCH_DOLLY||(this._state&L.TOUCH_DOLLY_TRUCK)===L.TOUCH_DOLLY_TRUCK||(this._state&L.TOUCH_DOLLY_OFFSET)===L.TOUCH_DOLLY_OFFSET||(this._state&L.TOUCH_DOLLY_ROTATE)===L.TOUCH_DOLLY_ROTATE)&&(this._sphericalEnd.radius=this._spherical.radius,this._radiusVelocity.value=0),((this._state&L.ZOOM)===L.ZOOM||(this._state&L.TOUCH_ZOOM)===L.TOUCH_ZOOM||(this._state&L.TOUCH_ZOOM_TRUCK)===L.TOUCH_ZOOM_TRUCK||(this._state&L.TOUCH_ZOOM_OFFSET)===L.TOUCH_ZOOM_OFFSET||(this._state&L.TOUCH_ZOOM_ROTATE)===L.TOUCH_ZOOM_ROTATE)&&(this._zoomEnd=this._zoom,this._zoomVelocity.value=0),((this._state&L.OFFSET)===L.OFFSET||(this._state&L.TOUCH_OFFSET)===L.TOUCH_OFFSET||(this._state&L.TOUCH_DOLLY_OFFSET)===L.TOUCH_DOLLY_OFFSET||(this._state&L.TOUCH_ZOOM_OFFSET)===L.TOUCH_ZOOM_OFFSET)&&(this._focalOffsetEnd.copy(this._focalOffset),this._focalOffsetVelocity.set(0,0,0)),this.dispatchEvent({type:"controlstart"})}},F=()=>{if(!this._enabled||!this._dragNeedsUpdate)return;this._dragNeedsUpdate=!1,Sl(this._activePointers,et);let S=this._domElement&&this._domElement.ownerDocument.pointerLockElement===this._domElement?this._lockedPointer||this._activePointers[0]:null,c=S?-S.deltaX:h.x-et.x,v=S?-S.deltaY:h.y-et.y;if(h.copy(et),((this._state&L.ROTATE)===L.ROTATE||(this._state&L.TOUCH_ROTATE)===L.TOUCH_ROTATE||(this._state&L.TOUCH_DOLLY_ROTATE)===L.TOUCH_DOLLY_ROTATE||(this._state&L.TOUCH_ZOOM_ROTATE)===L.TOUCH_ZOOM_ROTATE)&&(this._rotateInternal(c,v),this._isUserControllingRotate=!0),(this._state&L.DOLLY)===L.DOLLY||(this._state&L.ZOOM)===L.ZOOM){let x=this.dollyToCursor?(d.x-this._elementRect.x)/this._elementRect.width*2-1:0,E=this.dollyToCursor?(d.y-this._elementRect.y)/this._elementRect.height*-2+1:0,w=this.dollyDragInverted?-1:1;(this._state&L.DOLLY)===L.DOLLY?(this._dollyInternal(w*v*Co,x,E),this._isUserControllingDolly=!0):(this._zoomInternal(w*v*Co,x,E),this._isUserControllingZoom=!0)}if((this._state&L.TOUCH_DOLLY)===L.TOUCH_DOLLY||(this._state&L.TOUCH_ZOOM)===L.TOUCH_ZOOM||(this._state&L.TOUCH_DOLLY_TRUCK)===L.TOUCH_DOLLY_TRUCK||(this._state&L.TOUCH_ZOOM_TRUCK)===L.TOUCH_ZOOM_TRUCK||(this._state&L.TOUCH_DOLLY_OFFSET)===L.TOUCH_DOLLY_OFFSET||(this._state&L.TOUCH_ZOOM_OFFSET)===L.TOUCH_ZOOM_OFFSET||(this._state&L.TOUCH_DOLLY_ROTATE)===L.TOUCH_DOLLY_ROTATE||(this._state&L.TOUCH_ZOOM_ROTATE)===L.TOUCH_ZOOM_ROTATE){let x=et.x-this._activePointers[1].clientX,E=et.y-this._activePointers[1].clientY,w=Math.sqrt(x*x+E*E),M=g.y-w;g.set(0,w);let b=this.dollyToCursor?(h.x-this._elementRect.x)/this._elementRect.width*2-1:0,ie=this.dollyToCursor?(h.y-this._elementRect.y)/this._elementRect.height*-2+1:0;(this._state&L.TOUCH_DOLLY)===L.TOUCH_DOLLY||(this._state&L.TOUCH_DOLLY_ROTATE)===L.TOUCH_DOLLY_ROTATE||(this._state&L.TOUCH_DOLLY_TRUCK)===L.TOUCH_DOLLY_TRUCK||(this._state&L.TOUCH_DOLLY_OFFSET)===L.TOUCH_DOLLY_OFFSET?(this._dollyInternal(M*Co,b,ie),this._isUserControllingDolly=!0):(this._zoomInternal(M*Co,b,ie),this._isUserControllingZoom=!0)}((this._state&L.TRUCK)===L.TRUCK||(this._state&L.TOUCH_TRUCK)===L.TOUCH_TRUCK||(this._state&L.TOUCH_DOLLY_TRUCK)===L.TOUCH_DOLLY_TRUCK||(this._state&L.TOUCH_ZOOM_TRUCK)===L.TOUCH_ZOOM_TRUCK)&&(this._truckInternal(c,v,!1),this._isUserControllingTruck=!0),((this._state&L.OFFSET)===L.OFFSET||(this._state&L.TOUCH_OFFSET)===L.TOUCH_OFFSET||(this._state&L.TOUCH_DOLLY_OFFSET)===L.TOUCH_DOLLY_OFFSET||(this._state&L.TOUCH_ZOOM_OFFSET)===L.TOUCH_ZOOM_OFFSET)&&(this._truckInternal(c,v,!0),this._isUserControllingOffset=!0),this.dispatchEvent({type:"control"})},V=()=>{Sl(this._activePointers,et),h.copy(et),this._dragNeedsUpdate=!1,(this._activePointers.length===0||this._activePointers.length===1&&this._activePointers[0]===this._lockedPointer)&&(this._isDragging=!1),this._activePointers.length===0&&this._domElement&&(this._domElement.ownerDocument.removeEventListener("pointermove",A,{passive:!1}),this._domElement.ownerDocument.removeEventListener("pointerup",_),this.dispatchEvent({type:"controlend"}))};this.lockPointer=()=>{!this._enabled||!this._domElement||(this.cancel(),this._lockedPointer={pointerId:-1,clientX:0,clientY:0,deltaX:0,deltaY:0,mouseButton:null},this._activePointers.push(this._lockedPointer),this._domElement.ownerDocument.removeEventListener("pointermove",A,{passive:!1}),this._domElement.ownerDocument.removeEventListener("pointerup",_),this._domElement.requestPointerLock(),this._domElement.ownerDocument.addEventListener("pointerlockchange",k),this._domElement.ownerDocument.addEventListener("pointerlockerror",N),this._domElement.ownerDocument.addEventListener("pointermove",A,{passive:!1}),this._domElement.ownerDocument.addEventListener("pointerup",_),U())},this.unlockPointer=()=>{var S,c,v;this._lockedPointer!==null&&(this._disposePointer(this._lockedPointer),this._lockedPointer=null),(S=this._domElement)===null||S===void 0||S.ownerDocument.exitPointerLock(),(c=this._domElement)===null||c===void 0||c.ownerDocument.removeEventListener("pointerlockchange",k),(v=this._domElement)===null||v===void 0||v.ownerDocument.removeEventListener("pointerlockerror",N),this.cancel()};let k=()=>{this._domElement&&this._domElement.ownerDocument.pointerLockElement===this._domElement||this.unlockPointer()},N=()=>{this.unlockPointer()};this._addAllEventListeners=S=>{this._domElement=S,this._domElement.style.touchAction="none",this._domElement.style.userSelect="none",this._domElement.style.webkitUserSelect="none",this._domElement.addEventListener("pointerdown",y),this._domElement.addEventListener("pointercancel",_),this._domElement.addEventListener("wheel",D,{passive:!1}),this._domElement.addEventListener("contextmenu",O)},this._removeAllEventListeners=()=>{this._domElement&&(this._domElement.style.touchAction="",this._domElement.style.userSelect="",this._domElement.style.webkitUserSelect="",this._domElement.removeEventListener("pointerdown",y),this._domElement.removeEventListener("pointercancel",_),this._domElement.removeEventListener("wheel",D,{passive:!1}),this._domElement.removeEventListener("contextmenu",O),this._domElement.ownerDocument.removeEventListener("pointermove",A,{passive:!1}),this._domElement.ownerDocument.removeEventListener("pointerup",_),this._domElement.ownerDocument.removeEventListener("pointerlockchange",k),this._domElement.ownerDocument.removeEventListener("pointerlockerror",N))},this.cancel=()=>{this._state!==L.NONE&&(this._state=L.NONE,this._activePointers.length=0,V())},l&&this.connect(l),this.update(0)}get camera(){return this._camera}set camera(a){this._camera=a,this.updateCameraUp(),this._camera.updateProjectionMatrix(),this._updateNearPlaneCorners(),this._needsUpdate=!0}get enabled(){return this._enabled}set enabled(a){this._enabled=a,this._domElement&&(a?(this._domElement.style.touchAction="none",this._domElement.style.userSelect="none",this._domElement.style.webkitUserSelect="none"):(this.cancel(),this._domElement.style.touchAction="",this._domElement.style.userSelect="",this._domElement.style.webkitUserSelect=""))}get active(){return!this._hasRested}get currentAction(){return this._state}get distance(){return this._spherical.radius}set distance(a){this._spherical.radius===a&&this._sphericalEnd.radius===a||(this._spherical.radius=a,this._sphericalEnd.radius=a,this._needsUpdate=!0)}get azimuthAngle(){return this._spherical.theta}set azimuthAngle(a){this._spherical.theta===a&&this._sphericalEnd.theta===a||(this._spherical.theta=a,this._sphericalEnd.theta=a,this._needsUpdate=!0)}get polarAngle(){return this._spherical.phi}set polarAngle(a){this._spherical.phi===a&&this._sphericalEnd.phi===a||(this._spherical.phi=a,this._sphericalEnd.phi=a,this._needsUpdate=!0)}get boundaryEnclosesCamera(){return this._boundaryEnclosesCamera}set boundaryEnclosesCamera(a){this._boundaryEnclosesCamera=a,this._needsUpdate=!0}set interactiveArea(a){this._interactiveArea.width=wt(a.width,0,1),this._interactiveArea.height=wt(a.height,0,1),this._interactiveArea.x=wt(a.x,0,1-this._interactiveArea.width),this._interactiveArea.y=wt(a.y,0,1-this._interactiveArea.height)}addEventListener(a,l){super.addEventListener(a,l)}removeEventListener(a,l){super.removeEventListener(a,l)}rotate(a,l,d=!1){return this.rotateTo(this._sphericalEnd.theta+a,this._sphericalEnd.phi+l,d)}rotateAzimuthTo(a,l=!1){return this.rotateTo(a,this._sphericalEnd.phi,l)}rotatePolarTo(a,l=!1){return this.rotateTo(this._sphericalEnd.theta,a,l)}rotateTo(a,l,d=!1){this._isUserControllingRotate=!1;let h=wt(a,this.minAzimuthAngle,this.maxAzimuthAngle),g=wt(l,this.minPolarAngle,this.maxPolarAngle);this._sphericalEnd.theta=h,this._sphericalEnd.phi=g,this._sphericalEnd.makeSafe(),this._needsUpdate=!0,d||(this._spherical.theta=this._sphericalEnd.theta,this._spherical.phi=this._sphericalEnd.phi);let y=!d||ue(this._spherical.theta,this._sphericalEnd.theta,this.restThreshold)&&ue(this._spherical.phi,this._sphericalEnd.phi,this.restThreshold);return this._createOnRestPromise(y)}dolly(a,l=!1){return this.dollyTo(this._sphericalEnd.radius-a,l)}dollyTo(a,l=!1){return this._isUserControllingDolly=!1,this._lastDollyDirection=er.NONE,this._changedDolly=0,this._dollyToNoClamp(wt(a,this.minDistance,this.maxDistance),l)}_dollyToNoClamp(a,l=!1){let d=this._sphericalEnd.radius;if(this.colliderMeshes.length>=1){let g=this._collisionTest(),y=ue(g,this._spherical.radius);if(!(d>a)&&y)return Promise.resolve();this._sphericalEnd.radius=Math.min(a,g)}else this._sphericalEnd.radius=a;this._needsUpdate=!0,l||(this._spherical.radius=this._sphericalEnd.radius);let h=!l||ue(this._spherical.radius,this._sphericalEnd.radius,this.restThreshold);return this._createOnRestPromise(h)}dollyInFixed(a,l=!1){this._targetEnd.add(this._getCameraDirection(Jr).multiplyScalar(a)),l||this._target.copy(this._targetEnd);let d=!l||ue(this._target.x,this._targetEnd.x,this.restThreshold)&&ue(this._target.y,this._targetEnd.y,this.restThreshold)&&ue(this._target.z,this._targetEnd.z,this.restThreshold);return this._createOnRestPromise(d)}zoom(a,l=!1){return this.zoomTo(this._zoomEnd+a,l)}zoomTo(a,l=!1){this._isUserControllingZoom=!1,this._zoomEnd=wt(a,this.minZoom,this.maxZoom),this._needsUpdate=!0,l||(this._zoom=this._zoomEnd);let d=!l||ue(this._zoom,this._zoomEnd,this.restThreshold);return this._changedZoom=0,this._createOnRestPromise(d)}pan(a,l,d=!1){return console.warn("`pan` has been renamed to `truck`"),this.truck(a,l,d)}truck(a,l,d=!1){this._camera.updateMatrix(),Dt.setFromMatrixColumn(this._camera.matrix,0),At.setFromMatrixColumn(this._camera.matrix,1),Dt.multiplyScalar(a),At.multiplyScalar(-l);let h=re.copy(Dt).add(At),g=se.copy(this._targetEnd).add(h);return this.moveTo(g.x,g.y,g.z,d)}forward(a,l=!1){re.setFromMatrixColumn(this._camera.matrix,0),re.crossVectors(this._camera.up,re),re.multiplyScalar(a);let d=se.copy(this._targetEnd).add(re);return this.moveTo(d.x,d.y,d.z,l)}elevate(a,l=!1){return re.copy(this._camera.up).multiplyScalar(a),this.moveTo(this._targetEnd.x+re.x,this._targetEnd.y+re.y,this._targetEnd.z+re.z,l)}moveTo(a,l,d,h=!1){this._isUserControllingTruck=!1;let g=re.set(a,l,d).sub(this._targetEnd);this._encloseToBoundary(this._targetEnd,g,this.boundaryFriction),this._needsUpdate=!0,h||this._target.copy(this._targetEnd);let y=!h||ue(this._target.x,this._targetEnd.x,this.restThreshold)&&ue(this._target.y,this._targetEnd.y,this.restThreshold)&&ue(this._target.z,this._targetEnd.z,this.restThreshold);return this._createOnRestPromise(y)}lookInDirectionOf(a,l,d,h=!1){let g=re.set(a,l,d).sub(this._targetEnd).normalize().multiplyScalar(-this._sphericalEnd.radius).add(this._targetEnd);return this.setPosition(g.x,g.y,g.z,h)}fitToBox(a,l,{cover:d=!1,paddingLeft:h=0,paddingRight:g=0,paddingBottom:y=0,paddingTop:A=0}={}){let _=[],T=a.isBox3?rr.copy(a):rr.setFromObject(a);T.isEmpty()&&(console.warn("camera-controls: fitTo() cannot be used with an empty box. Aborting"),Promise.resolve());let D=Jc(this._sphericalEnd.theta,Xc),O=Jc(this._sphericalEnd.phi,Xc);_.push(this.rotateTo(D,O,l));let U=re.setFromSpherical(this._sphericalEnd).normalize(),F=af.setFromUnitVectors(U,zl),V=ue(Math.abs(U.y),1);V&&F.multiply(Al.setFromAxisAngle(wo,D)),F.multiply(this._yAxisUpSpaceInverse);let k=of.makeEmpty();se.copy(T.min).applyQuaternion(F),k.expandByPoint(se),se.copy(T.min).setX(T.max.x).applyQuaternion(F),k.expandByPoint(se),se.copy(T.min).setY(T.max.y).applyQuaternion(F),k.expandByPoint(se),se.copy(T.max).setZ(T.min.z).applyQuaternion(F),k.expandByPoint(se),se.copy(T.min).setZ(T.max.z).applyQuaternion(F),k.expandByPoint(se),se.copy(T.max).setY(T.min.y).applyQuaternion(F),k.expandByPoint(se),se.copy(T.max).setX(T.min.x).applyQuaternion(F),k.expandByPoint(se),se.copy(T.max).applyQuaternion(F),k.expandByPoint(se),k.min.x-=h,k.min.y-=y,k.max.x+=g,k.max.y+=A,F.setFromUnitVectors(zl,U),V&&F.premultiply(Al.invert()),F.premultiply(this._yAxisUpSpace);let N=k.getSize(re),S=k.getCenter(se).applyQuaternion(F);if(En(this._camera)){let c=this.getDistanceToFitBox(N.x,N.y,N.z,d);_.push(this.moveTo(S.x,S.y,S.z,l)),_.push(this.dollyTo(c,l)),_.push(this.setFocalOffset(0,0,0,l))}else if(un(this._camera)){let c=this._camera,v=c.right-c.left,x=c.top-c.bottom,E=d?Math.max(v/N.x,x/N.y):Math.min(v/N.x,x/N.y);_.push(this.moveTo(S.x,S.y,S.z,l)),_.push(this.zoomTo(E,l)),_.push(this.setFocalOffset(0,0,0,l))}return Promise.all(_)}fitToSphere(a,l){let d=[],h="isObject3D"in a?Fl.createBoundingSphere(a,Dl):Dl.copy(a);if(d.push(this.moveTo(h.center.x,h.center.y,h.center.z,l)),En(this._camera)){let g=this.getDistanceToFitSphere(h.radius);d.push(this.dollyTo(g,l))}else if(un(this._camera)){let g=this._camera.right-this._camera.left,y=this._camera.top-this._camera.bottom,A=2*h.radius,_=Math.min(g/A,y/A);d.push(this.zoomTo(_,l))}return d.push(this.setFocalOffset(0,0,0,l)),Promise.all(d)}setLookAt(a,l,d,h,g,y,A=!1){this._isUserControllingRotate=!1,this._isUserControllingDolly=!1,this._isUserControllingTruck=!1,this._lastDollyDirection=er.NONE,this._changedDolly=0;let _=se.set(h,g,y),T=re.set(a,l,d);this._targetEnd.copy(_),this._sphericalEnd.setFromVector3(T.sub(_).applyQuaternion(this._yAxisUpSpace)),this.normalizeRotations(),this._needsUpdate=!0,A||(this._target.copy(this._targetEnd),this._spherical.copy(this._sphericalEnd));let D=!A||ue(this._target.x,this._targetEnd.x,this.restThreshold)&&ue(this._target.y,this._targetEnd.y,this.restThreshold)&&ue(this._target.z,this._targetEnd.z,this.restThreshold)&&ue(this._spherical.theta,this._sphericalEnd.theta,this.restThreshold)&&ue(this._spherical.phi,this._sphericalEnd.phi,this.restThreshold)&&ue(this._spherical.radius,this._sphericalEnd.radius,this.restThreshold);return this._createOnRestPromise(D)}lerpLookAt(a,l,d,h,g,y,A,_,T,D,O,U,F,V=!1){this._isUserControllingRotate=!1,this._isUserControllingDolly=!1,this._isUserControllingTruck=!1,this._lastDollyDirection=er.NONE,this._changedDolly=0;let k=re.set(h,g,y),N=se.set(a,l,d);ft.setFromVector3(N.sub(k).applyQuaternion(this._yAxisUpSpace));let S=nr.set(D,O,U),c=se.set(A,_,T);ei.setFromVector3(c.sub(S).applyQuaternion(this._yAxisUpSpace)),this._targetEnd.copy(k.lerp(S,F));let v=ei.theta-ft.theta,x=ei.phi-ft.phi,E=ei.radius-ft.radius;this._sphericalEnd.set(ft.radius+E*F,ft.phi+x*F,ft.theta+v*F),this.normalizeRotations(),this._needsUpdate=!0,V||(this._target.copy(this._targetEnd),this._spherical.copy(this._sphericalEnd));let w=!V||ue(this._target.x,this._targetEnd.x,this.restThreshold)&&ue(this._target.y,this._targetEnd.y,this.restThreshold)&&ue(this._target.z,this._targetEnd.z,this.restThreshold)&&ue(this._spherical.theta,this._sphericalEnd.theta,this.restThreshold)&&ue(this._spherical.phi,this._sphericalEnd.phi,this.restThreshold)&&ue(this._spherical.radius,this._sphericalEnd.radius,this.restThreshold);return this._createOnRestPromise(w)}setPosition(a,l,d,h=!1){return this.setLookAt(a,l,d,this._targetEnd.x,this._targetEnd.y,this._targetEnd.z,h)}setTarget(a,l,d,h=!1){let g=this.getPosition(re),y=this.setLookAt(g.x,g.y,g.z,a,l,d,h);return this._sphericalEnd.phi=wt(this._sphericalEnd.phi,this.minPolarAngle,this.maxPolarAngle),y}setFocalOffset(a,l,d,h=!1){this._isUserControllingOffset=!1,this._focalOffsetEnd.set(a,l,d),this._needsUpdate=!0,h||this._focalOffset.copy(this._focalOffsetEnd);let g=!h||ue(this._focalOffset.x,this._focalOffsetEnd.x,this.restThreshold)&&ue(this._focalOffset.y,this._focalOffsetEnd.y,this.restThreshold)&&ue(this._focalOffset.z,this._focalOffsetEnd.z,this.restThreshold);return this._createOnRestPromise(g)}setOrbitPoint(a,l,d){this._camera.updateMatrixWorld(),Dt.setFromMatrixColumn(this._camera.matrixWorldInverse,0),At.setFromMatrixColumn(this._camera.matrixWorldInverse,1),Sn.setFromMatrixColumn(this._camera.matrixWorldInverse,2);let h=re.set(a,l,d),g=h.distanceTo(this._camera.position),y=h.sub(this._camera.position);Dt.multiplyScalar(y.x),At.multiplyScalar(y.y),Sn.multiplyScalar(y.z),re.copy(Dt).add(At).add(Sn),re.z=re.z+g,this.dollyTo(g,!1),this.setFocalOffset(-re.x,re.y,-re.z,!1),this.moveTo(a,l,d,!1)}setBoundary(a){if(!a){this._boundary.min.set(-1/0,-1/0,-1/0),this._boundary.max.set(1/0,1/0,1/0),this._needsUpdate=!0;return}this._boundary.copy(a),this._boundary.clampPoint(this._targetEnd,this._targetEnd),this._needsUpdate=!0}setViewport(a,l,d,h){if(a===null){this._viewport=null;return}this._viewport=this._viewport||new ne.Vector4,typeof a=="number"?this._viewport.set(a,l,d,h):this._viewport.copy(a)}getDistanceToFitBox(a,l,d,h=!1){if(Pl(this._camera,"getDistanceToFitBox"))return this._spherical.radius;let g=a/l,y=this._camera.getEffectiveFOV()*qr,A=this._camera.aspect;return((h?g>A:g<A)?l:a/A)*.5/Math.tan(y*.5)+d*.5}getDistanceToFitSphere(a){if(Pl(this._camera,"getDistanceToFitSphere"))return this._spherical.radius;let l=this._camera.getEffectiveFOV()*qr,d=Math.atan(Math.tan(l*.5)*this._camera.aspect)*2,h=1<this._camera.aspect?l:d;return a/Math.sin(h*.5)}getTarget(a,l=!0){return(a&&a.isVector3?a:new ne.Vector3).copy(l?this._targetEnd:this._target)}getPosition(a,l=!0){return(a&&a.isVector3?a:new ne.Vector3).setFromSpherical(l?this._sphericalEnd:this._spherical).applyQuaternion(this._yAxisUpSpaceInverse).add(l?this._targetEnd:this._target)}getSpherical(a,l=!0){return(a||new ne.Spherical).copy(l?this._sphericalEnd:this._spherical)}getFocalOffset(a,l=!0){return(a&&a.isVector3?a:new ne.Vector3).copy(l?this._focalOffsetEnd:this._focalOffset)}normalizeRotations(){this._sphericalEnd.theta=this._sphericalEnd.theta%tr,this._sphericalEnd.theta<0&&(this._sphericalEnd.theta+=tr),this._spherical.theta+=tr*Math.round((this._sphericalEnd.theta-this._spherical.theta)/tr)}stop(){this._focalOffset.copy(this._focalOffsetEnd),this._target.copy(this._targetEnd),this._spherical.copy(this._sphericalEnd),this._zoom=this._zoomEnd}reset(a=!1){if(!ue(this._camera.up.x,this._cameraUp0.x)||!ue(this._camera.up.y,this._cameraUp0.y)||!ue(this._camera.up.z,this._cameraUp0.z)){this._camera.up.copy(this._cameraUp0);let d=this.getPosition(re);this.updateCameraUp(),this.setPosition(d.x,d.y,d.z)}let l=[this.setLookAt(this._position0.x,this._position0.y,this._position0.z,this._target0.x,this._target0.y,this._target0.z,a),this.setFocalOffset(this._focalOffset0.x,this._focalOffset0.y,this._focalOffset0.z,a),this.zoomTo(this._zoom0,a)];return Promise.all(l)}saveState(){this._cameraUp0.copy(this._camera.up),this.getTarget(this._target0),this.getPosition(this._position0),this._zoom0=this._zoom,this._focalOffset0.copy(this._focalOffset)}updateCameraUp(){this._yAxisUpSpace.setFromUnitVectors(this._camera.up,wo),this._yAxisUpSpaceInverse.copy(this._yAxisUpSpace).invert()}applyCameraUp(){let a=re.subVectors(this._target,this._camera.position).normalize(),l=se.crossVectors(a,this._camera.up);this._camera.up.crossVectors(l,a).normalize(),this._camera.updateMatrixWorld();let d=this.getPosition(re);this.updateCameraUp(),this.setPosition(d.x,d.y,d.z)}update(a){let l=this._sphericalEnd.theta-this._spherical.theta,d=this._sphericalEnd.phi-this._spherical.phi,h=this._sphericalEnd.radius-this._spherical.radius,g=nf.subVectors(this._targetEnd,this._target),y=rf.subVectors(this._focalOffsetEnd,this._focalOffset),A=this._zoomEnd-this._zoom;if(me(l))this._thetaVelocity.value=0,this._spherical.theta=this._sphericalEnd.theta;else{let D=this._isUserControllingRotate?this.draggingSmoothTime:this.smoothTime;this._spherical.theta=xo(this._spherical.theta,this._sphericalEnd.theta,this._thetaVelocity,D,1/0,a),this._needsUpdate=!0}if(me(d))this._phiVelocity.value=0,this._spherical.phi=this._sphericalEnd.phi;else{let D=this._isUserControllingRotate?this.draggingSmoothTime:this.smoothTime;this._spherical.phi=xo(this._spherical.phi,this._sphericalEnd.phi,this._phiVelocity,D,1/0,a),this._needsUpdate=!0}if(me(h))this._radiusVelocity.value=0,this._spherical.radius=this._sphericalEnd.radius;else{let D=this._isUserControllingDolly?this.draggingSmoothTime:this.smoothTime;this._spherical.radius=xo(this._spherical.radius,this._sphericalEnd.radius,this._radiusVelocity,D,this.maxSpeed,a),this._needsUpdate=!0}if(me(g.x)&&me(g.y)&&me(g.z))this._targetVelocity.set(0,0,0),this._target.copy(this._targetEnd);else{let D=this._isUserControllingTruck?this.draggingSmoothTime:this.smoothTime;ef(this._target,this._targetEnd,this._targetVelocity,D,this.maxSpeed,a,this._target),this._needsUpdate=!0}if(me(y.x)&&me(y.y)&&me(y.z))this._focalOffsetVelocity.set(0,0,0),this._focalOffset.copy(this._focalOffsetEnd);else{let D=this._isUserControllingOffset?this.draggingSmoothTime:this.smoothTime;ef(this._focalOffset,this._focalOffsetEnd,this._focalOffsetVelocity,D,this.maxSpeed,a,this._focalOffset),this._needsUpdate=!0}if(me(A))this._zoomVelocity.value=0,this._zoom=this._zoomEnd;else{let D=this._isUserControllingZoom?this.draggingSmoothTime:this.smoothTime;this._zoom=xo(this._zoom,this._zoomEnd,this._zoomVelocity,D,1/0,a)}if(this.dollyToCursor){if(En(this._camera)&&this._changedDolly!==0){let D=this._spherical.radius-this._lastDistance,O=this._camera,U=this._getCameraDirection(Jr),F=re.copy(U).cross(O.up).normalize();F.lengthSq()===0&&(F.x=1);let V=se.crossVectors(F,U),k=this._sphericalEnd.radius*Math.tan(O.getEffectiveFOV()*qr*.5),N=(this._sphericalEnd.radius-D-this._sphericalEnd.radius)/this._sphericalEnd.radius,S=nr.copy(this._targetEnd).add(F.multiplyScalar(this._dollyControlCoord.x*k*O.aspect)).add(V.multiplyScalar(this._dollyControlCoord.y*k)),c=re.copy(this._targetEnd).lerp(S,N),v=this._lastDollyDirection===er.IN&&this._spherical.radius<=this.minDistance,x=this._lastDollyDirection===er.OUT&&this.maxDistance<=this._spherical.radius;if(this.infinityDolly&&(v||x)){this._sphericalEnd.radius-=D,this._spherical.radius-=D;let w=se.copy(U).multiplyScalar(-D);c.add(w)}this._boundary.clampPoint(c,c);let E=se.subVectors(c,this._targetEnd);this._targetEnd.copy(c),this._target.add(E),this._changedDolly-=D,me(this._changedDolly)&&(this._changedDolly=0)}else if(un(this._camera)&&this._changedZoom!==0){let D=this._zoom-this._lastZoom,O=this._camera,U=re.set(this._dollyControlCoord.x,this._dollyControlCoord.y,(O.near+O.far)/(O.near-O.far)).unproject(O),F=se.set(0,0,-1).applyQuaternion(O.quaternion),V=nr.copy(U).add(F.multiplyScalar(-U.dot(O.up))),k=-(this._zoom-D-this._zoom)/this._zoom,N=this._getCameraDirection(Jr),S=this._targetEnd.dot(N),c=re.copy(this._targetEnd).lerp(V,k),v=c.dot(N),x=N.multiplyScalar(v-S);c.sub(x),this._boundary.clampPoint(c,c);let E=se.subVectors(c,this._targetEnd);this._targetEnd.copy(c),this._target.add(E),this._changedZoom-=D,me(this._changedZoom)&&(this._changedZoom=0)}}this._camera.zoom!==this._zoom&&(this._camera.zoom=this._zoom,this._camera.updateProjectionMatrix(),this._updateNearPlaneCorners(),this._needsUpdate=!0),this._dragNeedsUpdate=!0;let _=this._collisionTest();this._spherical.radius=Math.min(this._spherical.radius,_),this._spherical.makeSafe(),this._camera.position.setFromSpherical(this._spherical).applyQuaternion(this._yAxisUpSpaceInverse).add(this._target),this._camera.lookAt(this._target),(!me(this._focalOffset.x)||!me(this._focalOffset.y)||!me(this._focalOffset.z))&&(this._camera.updateMatrixWorld(),Dt.setFromMatrixColumn(this._camera.matrix,0),At.setFromMatrixColumn(this._camera.matrix,1),Sn.setFromMatrixColumn(this._camera.matrix,2),Dt.multiplyScalar(this._focalOffset.x),At.multiplyScalar(-this._focalOffset.y),Sn.multiplyScalar(this._focalOffset.z),re.copy(Dt).add(At).add(Sn),this._camera.position.add(re)),this._boundaryEnclosesCamera&&this._encloseToBoundary(this._camera.position.copy(this._target),re.setFromSpherical(this._spherical).applyQuaternion(this._yAxisUpSpaceInverse),1);let T=this._needsUpdate;return T&&!this._updatedLastTime?(this._hasRested=!1,this.dispatchEvent({type:"wake"}),this.dispatchEvent({type:"update"})):T?(this.dispatchEvent({type:"update"}),me(l,this.restThreshold)&&me(d,this.restThreshold)&&me(h,this.restThreshold)&&me(g.x,this.restThreshold)&&me(g.y,this.restThreshold)&&me(g.z,this.restThreshold)&&me(y.x,this.restThreshold)&&me(y.y,this.restThreshold)&&me(y.z,this.restThreshold)&&me(A,this.restThreshold)&&!this._hasRested&&(this._hasRested=!0,this.dispatchEvent({type:"rest"}))):!T&&this._updatedLastTime&&this.dispatchEvent({type:"sleep"}),this._lastDistance=this._spherical.radius,this._lastZoom=this._zoom,this._updatedLastTime=T,this._needsUpdate=!1,T}toJSON(){return JSON.stringify({enabled:this._enabled,minDistance:this.minDistance,maxDistance:Kr(this.maxDistance),minZoom:this.minZoom,maxZoom:Kr(this.maxZoom),minPolarAngle:this.minPolarAngle,maxPolarAngle:Kr(this.maxPolarAngle),minAzimuthAngle:Kr(this.minAzimuthAngle),maxAzimuthAngle:Kr(this.maxAzimuthAngle),smoothTime:this.smoothTime,draggingSmoothTime:this.draggingSmoothTime,dollySpeed:this.dollySpeed,truckSpeed:this.truckSpeed,dollyToCursor:this.dollyToCursor,verticalDragToForward:this.verticalDragToForward,target:this._targetEnd.toArray(),position:re.setFromSpherical(this._sphericalEnd).add(this._targetEnd).toArray(),zoom:this._zoomEnd,focalOffset:this._focalOffsetEnd.toArray(),target0:this._target0.toArray(),position0:this._position0.toArray(),zoom0:this._zoom0,focalOffset0:this._focalOffset0.toArray()})}fromJSON(a,l=!1){let d=JSON.parse(a);this.enabled=d.enabled,this.minDistance=d.minDistance,this.maxDistance=Xr(d.maxDistance),this.minZoom=d.minZoom,this.maxZoom=Xr(d.maxZoom),this.minPolarAngle=d.minPolarAngle,this.maxPolarAngle=Xr(d.maxPolarAngle),this.minAzimuthAngle=Xr(d.minAzimuthAngle),this.maxAzimuthAngle=Xr(d.maxAzimuthAngle),this.smoothTime=d.smoothTime,this.draggingSmoothTime=d.draggingSmoothTime,this.dollySpeed=d.dollySpeed,this.truckSpeed=d.truckSpeed,this.dollyToCursor=d.dollyToCursor,this.verticalDragToForward=d.verticalDragToForward,this._target0.fromArray(d.target0),this._position0.fromArray(d.position0),this._zoom0=d.zoom0,this._focalOffset0.fromArray(d.focalOffset0),this.moveTo(d.target[0],d.target[1],d.target[2],l),ft.setFromVector3(re.fromArray(d.position).sub(this._targetEnd).applyQuaternion(this._yAxisUpSpace)),this.rotateTo(ft.theta,ft.phi,l),this.dollyTo(ft.radius,l),this.zoomTo(d.zoom,l),this.setFocalOffset(d.focalOffset[0],d.focalOffset[1],d.focalOffset[2],l),this._needsUpdate=!0}connect(a){if(this._domElement){console.warn("camera-controls is already connected.");return}a.setAttribute("data-camera-controls-version",Bv),this._addAllEventListeners(a),this._getClientRect(this._elementRect)}disconnect(){this.cancel(),this._removeAllEventListeners(),this._domElement&&(this._domElement.removeAttribute("data-camera-controls-version"),this._domElement=void 0)}dispose(){this.removeAllEventListeners(),this.disconnect()}_getTargetDirection(a){return a.setFromSpherical(this._spherical).divideScalar(this._spherical.radius).applyQuaternion(this._yAxisUpSpaceInverse)}_getCameraDirection(a){return this._getTargetDirection(a).negate()}_findPointerById(a){return this._activePointers.find(l=>l.pointerId===a)}_findPointerByMouseButton(a){return this._activePointers.find(l=>l.mouseButton===a)}_disposePointer(a){this._activePointers.splice(this._activePointers.indexOf(a),1)}_encloseToBoundary(a,l,d){let h=l.lengthSq();if(h===0)return a;let g=se.copy(l).add(a),y=this._boundary.clampPoint(g,nr).sub(g),A=y.lengthSq();if(A===0)return a.add(l);if(A===h)return a;if(d===0)return a.add(l).add(y);{let _=1+d*A/l.dot(y);return a.add(se.copy(l).multiplyScalar(_)).add(y.multiplyScalar(1-d))}}_updateNearPlaneCorners(){if(En(this._camera)){let a=this._camera,l=a.near,d=a.getEffectiveFOV()*qr,h=Math.tan(d*.5)*l,g=h*a.aspect;this._nearPlaneCorners[0].set(-g,-h,0),this._nearPlaneCorners[1].set(g,-h,0),this._nearPlaneCorners[2].set(g,h,0),this._nearPlaneCorners[3].set(-g,h,0)}else if(un(this._camera)){let a=this._camera,l=1/a.zoom,d=a.left*l,h=a.right*l,g=a.top*l,y=a.bottom*l;this._nearPlaneCorners[0].set(d,g,0),this._nearPlaneCorners[1].set(h,g,0),this._nearPlaneCorners[2].set(h,y,0),this._nearPlaneCorners[3].set(d,y,0)}}_collisionTest(){let a=1/0;if(!(this.colliderMeshes.length>=1)||Pl(this._camera,"_collisionTest"))return a;let l=this._getTargetDirection(Jr);Nl.lookAt(tf,l,this._camera.up);for(let d=0;d<4;d++){let h=se.copy(this._nearPlaneCorners[d]);h.applyMatrix4(Nl);let g=nr.addVectors(this._target,h);Eo.set(g,l),Eo.far=this._spherical.radius+1;let y=Eo.intersectObjects(this.colliderMeshes);y.length!==0&&y[0].distance<a&&(a=y[0].distance)}return a}_getClientRect(a){if(!this._domElement)return;let l=this._domElement.getBoundingClientRect();return a.x=l.left,a.y=l.top,this._viewport?(a.x+=this._viewport.x,a.y+=l.height-this._viewport.w-this._viewport.y,a.width=this._viewport.z,a.height=this._viewport.w):(a.width=l.width,a.height=l.height),a}_createOnRestPromise(a){return a?Promise.resolve():(this._hasRested=!1,this.dispatchEvent({type:"transitionstart"}),new Promise(l=>{let d=()=>{this.removeEventListener("rest",d),l()};this.addEventListener("rest",d)}))}_addAllEventListeners(a){}_removeAllEventListeners(){}get dampingFactor(){return console.warn(".dampingFactor has been deprecated. use smoothTime (in seconds) instead."),0}set dampingFactor(a){console.warn(".dampingFactor has been deprecated. use smoothTime (in seconds) instead.")}get draggingDampingFactor(){return console.warn(".draggingDampingFactor has been deprecated. use draggingSmoothTime (in seconds) instead."),0}set draggingDampingFactor(a){console.warn(".draggingDampingFactor has been deprecated. use draggingSmoothTime (in seconds) instead.")}static createBoundingSphere(a,l=new ne.Sphere){let d=l,h=d.center;rr.makeEmpty(),a.traverseVisible(y=>{y.isMesh&&rr.expandByObject(y)}),rr.getCenter(h);let g=0;return a.traverseVisible(y=>{if(!y.isMesh)return;let A=y,_=A.geometry.clone();_.applyMatrix4(A.matrixWorld);let T=_.attributes.position;for(let D=0,O=T.count;D<O;D++)re.fromBufferAttribute(T,D),g=Math.max(g,h.distanceToSquared(re))}),d.radius=Math.sqrt(g),d}};function Fv(u){var a=u,{smoothTime:l=.05}=a,d=Pn(a,["smoothTime"]);Ct.install({THREE:Ym}),Wm({CameraControls:Ct});let h=$e(T=>T.camera),g=$e(T=>T.gl),y=Ov(d),[A,_]=J.useState(!1);return J.useEffect(()=>{let T=y.current;if(!T)return;let{type:D,onCameraUpdate:O}=d||{};if(!O)return;let U=S=>Math.round(S*180/Math.PI),F=()=>({cAzimuthAngle:U(T.azimuthAngle),cPolarAngle:U(T.polarAngle)}),V=()=>{var S;let c={};if(D==="sphere"){let v=T==null?void 0:T.zoom;if(Number.isFinite(v))c.cameraZoom=Number(v.toFixed(2));else{let x=(S=T==null?void 0:T.camera)==null?void 0:S.zoom;Number.isFinite(x)&&(c.cameraZoom=Number(x.toFixed(2)))}}else Number.isFinite(T.distance)&&(c.cDistance=Number(T.distance.toFixed(2)));return c},k=()=>{_(!0)},N=()=>{_(!1),O(fe(fe({},F()),V()))};return T.addEventListener("controlstart",k),T.addEventListener("rest",N),()=>{T.removeEventListener("controlstart",k),T.removeEventListener("rest",N)}},[y,d]),W.jsx("cameraControls",{ref:y,args:[h,g.domElement],smoothTime:A?0:l,zoomSpeed:10,dollySpeed:5,maxDistance:1e3,restThreshold:.01,mouseButtons:{left:Ct.ACTION.ROTATE,middle:d.type==="sphere"?Ct.ACTION.ZOOM:Ct.ACTION.DOLLY,right:Ct.ACTION.NONE,wheel:d.type==="sphere"?Ct.ACTION.ZOOM:Ct.ACTION.DOLLY},touches:{one:Ct.ACTION.ROTATE,two:Ct.ACTION.NONE,three:Ct.ACTION.NONE}})}/*! Bundled license information:

camera-controls/dist/camera-controls.module.js:
  (*!
   * camera-controls
   * https://github.com/yomotsu/camera-controls
   * (c) 2017 @yomotsu
   * Released under the MIT License.
   *)
*/function Iv(u){return W.jsx(W.Fragment,{children:W.jsx(Fv,fe({},u))})}var Uv=class extends Zm{constructor(u){super(u),this.type=ti}parse(u){let a=function(N,S){switch(N){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(S||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(S||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(S||""))}},l=`
`,d=function(N,S,c){S=S||1024;let v=N.pos,x=-1,E=0,w="",M=String.fromCharCode.apply(null,new Uint16Array(N.subarray(v,v+128)));for(;0>(x=M.indexOf(l))&&E<S&&v<N.byteLength;)w+=M,E+=M.length,v+=128,M+=String.fromCharCode.apply(null,new Uint16Array(N.subarray(v,v+128)));return-1<x?(N.pos+=E+x+1,w+M.slice(0,x)):!1},h=function(N){let S=/^#\?(\S+)/,c=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,v=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,x=/^\s*FORMAT=(\S+)\s*$/,E=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,w={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},M,b;for((N.pos>=N.byteLength||!(M=d(N)))&&a(1,"no header found"),(b=M.match(S))||a(3,"bad initial token"),w.valid|=1,w.programtype=b[1],w.string+=M+`
`;M=d(N),M!==!1;){if(w.string+=M+`
`,M.charAt(0)==="#"){w.comments+=M+`
`;continue}if((b=M.match(c))&&(w.gamma=parseFloat(b[1])),(b=M.match(v))&&(w.exposure=parseFloat(b[1])),(b=M.match(x))&&(w.valid|=2,w.format=b[1]),(b=M.match(E))&&(w.valid|=4,w.height=parseInt(b[1],10),w.width=parseInt(b[2],10)),w.valid&2&&w.valid&4)break}return w.valid&2||a(3,"missing format specifier"),w.valid&4||a(3,"missing image size specifier"),w},g=function(N,S,c){let v=S;if(v<8||v>32767||N[0]!==2||N[1]!==2||N[2]&128)return new Uint8Array(N);v!==(N[2]<<8|N[3])&&a(3,"wrong scanline width");let x=new Uint8Array(4*S*c);x.length||a(4,"unable to allocate buffer space");let E=0,w=0,M=4*v,b=new Uint8Array(4),ie=new Uint8Array(M),Le=c;for(;Le>0&&w<N.byteLength;){w+4>N.byteLength&&a(1),b[0]=N[w++],b[1]=N[w++],b[2]=N[w++],b[3]=N[w++],(b[0]!=2||b[1]!=2||(b[2]<<8|b[3])!=v)&&a(3,"bad rgbe scanline format");let Re=0,oe;for(;Re<M&&w<N.byteLength;){oe=N[w++];let Ee=oe>128;if(Ee&&(oe-=128),(oe===0||Re+oe>M)&&a(3,"bad scanline data"),Ee){let Se=N[w++];for(let Ye=0;Ye<oe;Ye++)ie[Re++]=Se}else ie.set(N.subarray(w,w+oe),Re),Re+=oe,w+=oe}let Fe=v;for(let Ee=0;Ee<Fe;Ee++){let Se=0;x[E]=ie[Ee+Se],Se+=v,x[E+1]=ie[Ee+Se],Se+=v,x[E+2]=ie[Ee+Se],Se+=v,x[E+3]=ie[Ee+Se],E+=4}Le--}return x},y=function(N,S,c,v){let x=N[S+3],E=Math.pow(2,x-128)/255;c[v+0]=N[S+0]*E,c[v+1]=N[S+1]*E,c[v+2]=N[S+2]*E,c[v+3]=1},A=function(N,S,c,v){let x=N[S+3],E=Math.pow(2,x-128)/255;c[v+0]=go.toHalfFloat(Math.min(N[S+0]*E,65504)),c[v+1]=go.toHalfFloat(Math.min(N[S+1]*E,65504)),c[v+2]=go.toHalfFloat(Math.min(N[S+2]*E,65504)),c[v+3]=go.toHalfFloat(1)},_=new Uint8Array(u);_.pos=0;let T=h(_),D=T.width,O=T.height,U=g(_.subarray(_.pos),D,O),F,V,k;switch(this.type){case xl:k=U.length/4;let N=new Float32Array(k*4);for(let c=0;c<k;c++)y(U,c*4,N,c*4);F=N,V=xl;break;case ti:k=U.length/4;let S=new Uint16Array(k*4);for(let c=0;c<k;c++)A(U,c*4,S,c*4);F=S,V=ti;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:D,height:O,data:F,header:T.string,gamma:T.gamma,exposure:T.exposure,type:V}}setDataType(u){return this.type=u,this}load(u,a,l,d){function h(g,y){switch(g.type){case xl:case ti:"colorSpace"in g?g.colorSpace="srgb-linear":g.encoding=3e3,g.minFilter=lr,g.magFilter=lr,g.generateMipmaps=!1,g.flipY=!0;break}a&&a(g,y)}return super.load(u,h,l,d)}};new pf;new Mt;new ri;new Mt;new Mt;new ri;new ri;new ri;new Mt;new vf;new Gm;new Mt;new pf;new Qm;new ri;function Ll(u,{path:a}){return qm(Uv,u,l=>l.setPath(a))}function Mv(u=!0,a=.1,l="0px"){let[d,h]=J.useState(!u),g=J.useRef(null);return J.useEffect(()=>{if(!u)return;let y=new IntersectionObserver(([A])=>{h(A.isIntersecting)},{threshold:a,rootMargin:l});return g.current&&y.observe(g.current),()=>y.disconnect()},[u,a,l]),{isInView:d,containerRef:g}}var If=J.createContext({}),bv=()=>J.useContext(If);function T0({children:u,style:a={},pixelDensity:l=1,fov:d=45,pointerEvents:h,className:g,envBasePath:y,lazyLoad:A=!0,threshold:_=.1,rootMargin:T="0px",preserveDrawingBuffer:D,powerPreference:O}){let{isInView:U,containerRef:F}=Mv(A,_,T),V=J.useMemo(()=>({envBasePath:y}),[y]);return Hv(),W.jsx("div",{ref:F,style:fe({width:"100%",height:"100%"},a),children:(!A||U)&&W.jsx(If.Provider,{value:V,children:W.jsx(Km,ur(fe({id:"gradientCanvas",style:{pointerEvents:h},resize:{offsetSize:!0},className:g},Dv(l,d,{preserveDrawingBuffer:D,powerPreference:O})),{children:u}),l+d)})})}function Hv(){J.useEffect(()=>{ho.uv2_pars_vertex="",ho.uv2_vertex="",ho.uv2_pars_fragment="",ho.encodings_fragment=""},[])}var Vv=u=>u.current&&u.current.isScene,jv=u=>Vv(u)?u.current:u;function $v({background:u=!1,envPreset:a}){let{envBasePath:l}=bv(),d=l||Lv,h=Ll("city.hdr",{path:d}),g=Ll("dawn.hdr",{path:d}),y=Ll("lobby.hdr",{path:d}),A={city:h,dawn:g,lobby:y}[a],_=$e(D=>D.scene);Um.useLayoutEffect(()=>{if(A){let D=jv(_);D.background;let O=D.environment;return u!=="only"&&(D.environment=A),u&&(D.background=A),()=>{u!=="only"&&(D.environment=O),u&&(D.background="black")}}},[_,A,u]);let T=A;return T.mapping=Xm,null}function Yv({lightType:u,brightness:a,envPreset:l}){return W.jsxs(W.Fragment,{children:[u==="3d"&&W.jsx("ambientLight",{intensity:(a||1)*Math.PI}),u==="env"&&W.jsx(J.Suspense,{fallback:W.jsx(Wv,{}),children:W.jsx($v,{envPreset:l,background:!1,loadingCallback:()=>{}})})]})}function Wv(){return W.jsx("ambientLight",{intensity:.4})}function Gv(u,a){let l=$e(h=>h.pointer),[d]=J.useState(()=>{let h=new Jm;return function(g,y){h.setFromCamera(l,u instanceof ep?u:u.current);let A=this.constructor.prototype.raycast.bind(this);A&&A(h,y)}});return d}function Qv(u,a,l){let{gl:d,size:h,viewport:g}=$e(),y=typeof u=="number"?u:h.width*g.dpr,A=h.height*g.dpr,_=(typeof u=="number"?l:u)||{},{samples:T}=_,D=Pn(_,["samples"]),O=J.useMemo(()=>{let U;return U=new mf(y,A,fe({minFilter:lr,magFilter:lr,encoding:d.outputEncoding,type:ti},D)),U.samples=T,U},[]);return J.useLayoutEffect(()=>{O.setSize(y,A),T&&(O.samples=T)},[T,O,y,A]),J.useEffect(()=>()=>O.dispose(),[]),O}function Zv(u,a){if(typeof u=="function")return u(a);u&&(u.current=a)}function qv(u){return a=>{for(let l of u)Zv(l,a)}}var Kv=u=>typeof u=="function",Xv=J.forwardRef((u,a)=>{var l=u,{envMap:d,resolution:h=256,frames:g=1/0,children:y,makeDefault:A}=l,_=Pn(l,["envMap","resolution","frames","children","makeDefault"]);let T=$e(({set:c})=>c),D=$e(({camera:c})=>c),O=$e(({size:c})=>c),U=J.useRef(null),F=J.useRef(null),V=Qv(h);J.useLayoutEffect(()=>{_.manual||U.current.updateProjectionMatrix()},[O,_]),J.useLayoutEffect(()=>{U.current.updateProjectionMatrix()}),J.useLayoutEffect(()=>{if(A){let c=D;return T(()=>({camera:U.current})),()=>T(()=>({camera:c}))}},[U,A,T]);let k=0,N=null,S=Kv(y);return ni(c=>{S&&(g===1/0||k<g)&&(F.current.visible=!1,c.gl.setRenderTarget(V),N=c.scene.background,d&&(c.scene.background=d),c.gl.render(c.scene,U.current),c.scene.background=N,c.gl.setRenderTarget(null),F.current.visible=!0,k++)}),W.jsxs(W.Fragment,{children:[W.jsx("orthographicCamera",ur(fe({left:O.width/-2,right:O.width/2,top:O.height/2,bottom:O.height/-2,ref:qv([U,a])},_),{children:!S&&y})),W.jsx("group",{ref:F,children:S&&y(V.texture)})]})}),Uf=J.createContext({}),Jv=()=>J.useContext(Uf),e0=2*Math.PI,lf=new np,sf=new vf,[ir,Ol]=[new Mc,new Mc],uf=new Mt,cf=new Mt,t0=u=>"minPolarAngle"in u,n0=({alignment:u="bottom-right",margin:a=[80,80],renderPriority:l=0,autoClear:d=!0,onUpdate:h,onTarget:g,children:y})=>{let A=$e(({size:oe})=>oe),_=$e(({camera:oe})=>oe),T=$e(({controls:oe})=>oe),D=$e(({gl:oe})=>oe),O=$e(({scene:oe})=>oe),U=$e(({invalidate:oe})=>oe),F=J.useRef(),V=J.useRef(),k=J.useRef(null),[N]=J.useState(()=>new tp),S=J.useRef(!1),c=J.useRef(0),v=J.useRef(new Mt(0,0,0)),x=J.useRef(new Mt(0,0,0));J.useEffect(()=>{x.current.copy(_.up)},[_]);let E=J.useCallback(oe=>{S.current=!0,(T||g)&&(v.current=(T==null?void 0:T.target)||(g==null?void 0:g())),c.current=_.position.distanceTo(uf),ir.copy(_.quaternion),cf.copy(oe).multiplyScalar(c.current).add(uf),lf.lookAt(cf),Ol.copy(lf.quaternion),U()},[T,_,g,U]);J.useEffect(()=>(O.background&&(F.current=O.background,O.background=null,N.background=F.current),()=>{F.current&&(O.background=F.current)}),[]),ni((oe,Fe)=>{var Ee;if(k.current&&V.current){if(S.current)if(ir.angleTo(Ol)<.01)S.current=!1,t0(T)&&_.up.copy(x.current);else{let Se=Fe*e0;ir.rotateTowards(Ol,Se),_.position.set(0,0,1).applyQuaternion(ir).multiplyScalar(c.current).add(v.current),_.up.set(0,1,0).applyQuaternion(ir).normalize(),_.quaternion.copy(ir),h?h():T&&T.update(),U()}sf.copy(_.matrix).invert(),(Ee=V.current)==null||Ee.quaternion.setFromRotationMatrix(sf),d&&(D.autoClear=!1),D.clearDepth(),D.render(N,k.current)}},l);let w=Gv(k),M=J.useMemo(()=>({tweenCamera:E,raycast:w}),[E]),[b,ie]=a,Le=u.endsWith("-center")?0:u.endsWith("-left")?-A.width/2+b:A.width/2-b,Re=u.startsWith("center-")?0:u.startsWith("top-")?A.height/2-ie:-A.height/2+ie;return rp(W.jsxs(Uf.Provider,{value:M,children:[W.jsx(Xv,{ref:k,position:[0,0,200]}),W.jsx("group",{ref:V,position:[Le,Re,0],children:y})]}),N)};function kl({scale:u=[.8,.05,.05],color:a,rotation:l}){return W.jsx("group",{rotation:l,children:W.jsxs("mesh",{position:[.4,0,0],children:[W.jsx("boxGeometry",{args:u}),W.jsx("meshBasicMaterial",{color:a,toneMapped:!1})]})})}function or(u){var a=u,{onClick:l,font:d,disabled:h,arcStyle:g,label:y,labelColor:A,axisHeadScale:_=1}=a,T=Pn(a,["onClick","font","disabled","arcStyle","label","labelColor","axisHeadScale"]);let D=$e(k=>k.gl),O=J.useMemo(()=>{let k=document.createElement("canvas");k.width=64,k.height=64;let N=k.getContext("2d");return N.beginPath(),N.arc(32,32,16,0,2*Math.PI),N.closePath(),N.fillStyle=g,N.fill(),y&&(N.font=d,N.textAlign="center",N.fillStyle=A,N.fillText(y,32,41)),new ip(k)},[g,y,A,d]),[U,F]=J.useState(!1),V=(y?1:.75)*(U?1.2:1)*_;return W.jsx("sprite",ur(fe({scale:V,onPointerOver:h?void 0:k=>{k.stopPropagation(),F(!0)},onPointerOut:h?void 0:l||(k=>{k.stopPropagation(),F(!1)})},T),{children:W.jsx("spriteMaterial",{map:O,"map-encoding":D.outputEncoding,"map-anisotropy":D.capabilities.getMaxAnisotropy()||1,alphaTest:.3,opacity:y?1:.75,toneMapped:!1})}))}var r0=u=>{var a=u,{hideNegativeAxes:l,hideAxisHeads:d,disabled:h,font:g="18px Inter var, Arial, sans-serif",axisColors:y=["#ff2060","#20df80","#2080ff"],axisHeadScale:A=1,axisScale:_,labels:T=["X","Y","Z"],labelColor:D="#000",onClick:O}=a,U=Pn(a,["hideNegativeAxes","hideAxisHeads","disabled","font","axisColors","axisHeadScale","axisScale","labels","labelColor","onClick"]);let[F,V,k]=y,{tweenCamera:N,raycast:S}=Jv(),c={font:g,disabled:h,labelColor:D,raycast:S,onClick:O,axisHeadScale:A,onPointerDown:h?void 0:v=>{N(v.object.position),v.stopPropagation()}};return W.jsxs("group",ur(fe({scale:40},U),{children:[W.jsx(kl,{color:F,rotation:[0,0,0],scale:_}),W.jsx(kl,{color:V,rotation:[0,0,Math.PI/2],scale:_}),W.jsx(kl,{color:k,rotation:[0,-Math.PI/2,0],scale:_}),!d&&W.jsxs(W.Fragment,{children:[W.jsx(or,fe({arcStyle:F,position:[1,0,0],label:T[0]},c)),W.jsx(or,fe({arcStyle:V,position:[0,1,0],label:T[1]},c)),W.jsx(or,fe({arcStyle:k,position:[0,0,1],label:T[2]},c)),!l&&W.jsxs(W.Fragment,{children:[W.jsx(or,fe({arcStyle:F,position:[-1,0,0]},c)),W.jsx(or,fe({arcStyle:V,position:[0,-1,0]},c)),W.jsx(or,fe({arcStyle:k,position:[0,0,-1]},c))]})]}),W.jsx("ambientLight",{intensity:.5}),W.jsx("pointLight",{position:[10,10,10],intensity:.5})]}))};function i0({margin:u=[65,110]}){return W.jsx(W.Fragment,{children:W.jsx(n0,{alignment:"bottom-right",margin:u,renderPriority:2,children:W.jsx(r0,{axisColors:["#FF430A","#FF430A","#FF430A"],labelColor:"white",hideNegativeAxes:!0,axisHeadScale:.8})})})}var o0={halo:{props:{type:"plane",uAmplitude:1,uDensity:1.3,uSpeed:.4,uStrength:4,uTime:0,uFrequency:5.5,range:"disabled",rangeStart:0,rangeEnd:40,frameRate:10,destination:"onCanvas",format:"gif",axesHelper:"off",brightness:1.2,cAzimuthAngle:180,cDistance:3.6,cPolarAngle:90,cameraZoom:1,color1:"#ff5005",color2:"#dbba95",color3:"#d0bce1",embedMode:"off",envPreset:"city",gizmoHelper:"hide",grain:"on",lightType:"3d",pixelDensity:1,fov:45,positionX:-1.4,positionY:0,positionZ:0,reflection:.1,rotationX:0,rotationY:10,rotationZ:50,shader:"defaults",animate:"on",wireframe:!1}}},a0=ii((u,a)=>{a.exports=l=>encodeURIComponent(l).replace(/[!'()*]/g,d=>`%${d.charCodeAt(0).toString(16).toUpperCase()}`)}),l0=ii((u,a)=>{var l="%[a-f0-9]{2}",d=new RegExp("("+l+")|([^%]+?)","gi"),h=new RegExp("("+l+")+","gi");function g(_,T){try{return[decodeURIComponent(_.join(""))]}catch{}if(_.length===1)return _;T=T||1;var D=_.slice(0,T),O=_.slice(T);return Array.prototype.concat.call([],g(D),g(O))}function y(_){try{return decodeURIComponent(_)}catch{for(var T=_.match(d)||[],D=1;D<T.length;D++)_=g(T,D).join(""),T=_.match(d)||[];return _}}function A(_){for(var T={"%FE%FF":"��","%FF%FE":"��"},D=h.exec(_);D;){try{T[D[0]]=decodeURIComponent(D[0])}catch{var O=y(D[0]);O!==D[0]&&(T[D[0]]=O)}D=h.exec(_)}T["%C2"]="�";for(var U=Object.keys(T),F=0;F<U.length;F++){var V=U[F];_=_.replace(new RegExp(V,"g"),T[V])}return _}a.exports=function(_){if(typeof _!="string")throw new TypeError("Expected `encodedURI` to be of type `string`, got `"+typeof _+"`");try{return _=_.replace(/\+/g," "),decodeURIComponent(_)}catch{return A(_)}}}),s0=ii((u,a)=>{a.exports=(l,d)=>{if(!(typeof l=="string"&&typeof d=="string"))throw new TypeError("Expected the arguments to be of type `string`");if(d==="")return[l];let h=l.indexOf(d);return h===-1?[l]:[l.slice(0,h),l.slice(h+d.length)]}}),u0=ii((u,a)=>{a.exports=function(l,d){for(var h={},g=Object.keys(l),y=Array.isArray(d),A=0;A<g.length;A++){var _=g[A],T=l[_];(y?d.indexOf(_)!==-1:d(_,T,l))&&(h[_]=T)}return h}}),c0=ii(u=>{var a=a0(),l=l0(),d=s0(),h=u0(),g=c=>c==null,y=Symbol("encodeFragmentIdentifier");function A(c){switch(c.arrayFormat){case"index":return v=>(x,E)=>{let w=x.length;return E===void 0||c.skipNull&&E===null||c.skipEmptyString&&E===""?x:E===null?[...x,[D(v,c),"[",w,"]"].join("")]:[...x,[D(v,c),"[",D(w,c),"]=",D(E,c)].join("")]};case"bracket":return v=>(x,E)=>E===void 0||c.skipNull&&E===null||c.skipEmptyString&&E===""?x:E===null?[...x,[D(v,c),"[]"].join("")]:[...x,[D(v,c),"[]=",D(E,c)].join("")];case"colon-list-separator":return v=>(x,E)=>E===void 0||c.skipNull&&E===null||c.skipEmptyString&&E===""?x:E===null?[...x,[D(v,c),":list="].join("")]:[...x,[D(v,c),":list=",D(E,c)].join("")];case"comma":case"separator":case"bracket-separator":{let v=c.arrayFormat==="bracket-separator"?"[]=":"=";return x=>(E,w)=>w===void 0||c.skipNull&&w===null||c.skipEmptyString&&w===""?E:(w=w===null?"":w,E.length===0?[[D(x,c),v,D(w,c)].join("")]:[[E,D(w,c)].join(c.arrayFormatSeparator)])}default:return v=>(x,E)=>E===void 0||c.skipNull&&E===null||c.skipEmptyString&&E===""?x:E===null?[...x,D(v,c)]:[...x,[D(v,c),"=",D(E,c)].join("")]}}function _(c){let v;switch(c.arrayFormat){case"index":return(x,E,w)=>{if(v=/\[(\d*)\]$/.exec(x),x=x.replace(/\[\d*\]$/,""),!v){w[x]=E;return}w[x]===void 0&&(w[x]={}),w[x][v[1]]=E};case"bracket":return(x,E,w)=>{if(v=/(\[\])$/.exec(x),x=x.replace(/\[\]$/,""),!v){w[x]=E;return}if(w[x]===void 0){w[x]=[E];return}w[x]=[].concat(w[x],E)};case"colon-list-separator":return(x,E,w)=>{if(v=/(:list)$/.exec(x),x=x.replace(/:list$/,""),!v){w[x]=E;return}if(w[x]===void 0){w[x]=[E];return}w[x]=[].concat(w[x],E)};case"comma":case"separator":return(x,E,w)=>{let M=typeof E=="string"&&E.includes(c.arrayFormatSeparator),b=typeof E=="string"&&!M&&O(E,c).includes(c.arrayFormatSeparator);E=b?O(E,c):E;let ie=M||b?E.split(c.arrayFormatSeparator).map(Le=>O(Le,c)):E===null?E:O(E,c);w[x]=ie};case"bracket-separator":return(x,E,w)=>{let M=/(\[\])$/.test(x);if(x=x.replace(/\[\]$/,""),!M){w[x]=E&&O(E,c);return}let b=E===null?[]:E.split(c.arrayFormatSeparator).map(ie=>O(ie,c));if(w[x]===void 0){w[x]=b;return}w[x]=[].concat(w[x],b)};default:return(x,E,w)=>{if(w[x]===void 0){w[x]=E;return}w[x]=[].concat(w[x],E)}}}function T(c){if(typeof c!="string"||c.length!==1)throw new TypeError("arrayFormatSeparator must be single character string")}function D(c,v){return v.encode?v.strict?a(c):encodeURIComponent(c):c}function O(c,v){return v.decode?l(c):c}function U(c){return Array.isArray(c)?c.sort():typeof c=="object"?U(Object.keys(c)).sort((v,x)=>Number(v)-Number(x)).map(v=>c[v]):c}function F(c){let v=c.indexOf("#");return v!==-1&&(c=c.slice(0,v)),c}function V(c){let v="",x=c.indexOf("#");return x!==-1&&(v=c.slice(x)),v}function k(c){c=F(c);let v=c.indexOf("?");return v===-1?"":c.slice(v+1)}function N(c,v){return v.parseNumbers&&!Number.isNaN(Number(c))&&typeof c=="string"&&c.trim()!==""?c=Number(c):v.parseBooleans&&c!==null&&(c.toLowerCase()==="true"||c.toLowerCase()==="false")&&(c=c.toLowerCase()==="true"),c}function S(c,v){v=Object.assign({decode:!0,sort:!0,arrayFormat:"none",arrayFormatSeparator:",",parseNumbers:!1,parseBooleans:!1},v),T(v.arrayFormatSeparator);let x=_(v),E=Object.create(null);if(typeof c!="string"||(c=c.trim().replace(/^[?#&]/,""),!c))return E;for(let w of c.split("&")){if(w==="")continue;let[M,b]=d(v.decode?w.replace(/\+/g," "):w,"=");b=b===void 0?null:["comma","separator","bracket-separator"].includes(v.arrayFormat)?b:O(b,v),x(O(M,v),b,E)}for(let w of Object.keys(E)){let M=E[w];if(typeof M=="object"&&M!==null)for(let b of Object.keys(M))M[b]=N(M[b],v);else E[w]=N(M,v)}return v.sort===!1?E:(v.sort===!0?Object.keys(E).sort():Object.keys(E).sort(v.sort)).reduce((w,M)=>{let b=E[M];return b&&typeof b=="object"&&!Array.isArray(b)?w[M]=U(b):w[M]=b,w},Object.create(null))}u.extract=k,u.parse=S,u.stringify=(c,v)=>{if(!c)return"";v=Object.assign({encode:!0,strict:!0,arrayFormat:"none",arrayFormatSeparator:","},v),T(v.arrayFormatSeparator);let x=b=>v.skipNull&&g(c[b])||v.skipEmptyString&&c[b]==="",E=A(v),w={};for(let b of Object.keys(c))x(b)||(w[b]=c[b]);let M=Object.keys(w);return v.sort!==!1&&M.sort(v.sort),M.map(b=>{let ie=c[b];return ie===void 0?"":ie===null?D(b,v):Array.isArray(ie)?ie.length===0&&v.arrayFormat==="bracket-separator"?D(b,v)+"[]":ie.reduce(E(b),[]).join("&"):D(b,v)+"="+D(ie,v)}).filter(b=>b.length>0).join("&")},u.parseUrl=(c,v)=>{v=Object.assign({decode:!0},v);let[x,E]=d(c,"#");return Object.assign({url:x.split("?")[0]||"",query:S(k(c),v)},v&&v.parseFragmentIdentifier&&E?{fragmentIdentifier:O(E,v)}:{})},u.stringifyUrl=(c,v)=>{v=Object.assign({encode:!0,strict:!0,[y]:!0},v);let x=F(c.url).split("?")[0]||"",E=u.extract(c.url),w=u.parse(E,{sort:!1}),M=Object.assign(w,c.query),b=u.stringify(M,v);b&&(b=`?${b}`);let ie=V(c.url);return c.fragmentIdentifier&&(ie=`#${v[y]?D(c.fragmentIdentifier,v):c.fragmentIdentifier}`),`${x}${b}${ie}`},u.pick=(c,v,x)=>{x=Object.assign({parseFragmentIdentifier:!0,[y]:!1},x);let{url:E,query:w,fragmentIdentifier:M}=u.parseUrl(c,x);return u.stringifyUrl({url:E,query:h(w,v),fragmentIdentifier:M},x)},u.exclude=(c,v,x)=>{let E=Array.isArray(v)?w=>!v.includes(w):(w,M)=>!v(w,M);return u.pick(c,E,x)}}),f0=Ep(c0());function z0(u){let a=fe(fe({},o0.halo.props),u),{control:l,urlString:d,onCameraUpdate:h}=a,g=Pn(a,["control","urlString","onCameraUpdate"]);l==="query"&&(g=f0.parse(qp(d),{parseNumbers:!0,parseBooleans:!0,arrayFormat:"index"}));let y=g,{lightType:A,envPreset:_,brightness:T,grain:D,toggleAxis:O}=y;return Pn(y,["lightType","envPreset","brightness","grain","toggleAxis"]),W.jsxs(W.Fragment,{children:[W.jsx(Kp,fe({},g)),W.jsx(Yv,{lightType:A,brightness:T,envPreset:_}),D!=="off"&&W.jsx(zv,{}),O&&W.jsx(i0,{}),W.jsx(Iv,ur(fe({},g),{onCameraUpdate:h}))]})}export{p0 as R,z0 as S,T0 as V,v0 as _};
