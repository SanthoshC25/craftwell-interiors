(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();function zv(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var jp={exports:{}},cl={},zp={exports:{}},We={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sa=Symbol.for("react.element"),Bv=Symbol.for("react.portal"),Hv=Symbol.for("react.fragment"),Vv=Symbol.for("react.strict_mode"),Gv=Symbol.for("react.profiler"),Wv=Symbol.for("react.provider"),Xv=Symbol.for("react.context"),qv=Symbol.for("react.forward_ref"),Yv=Symbol.for("react.suspense"),Kv=Symbol.for("react.memo"),$v=Symbol.for("react.lazy"),nh=Symbol.iterator;function Qv(t){return t===null||typeof t!="object"?null:(t=nh&&t[nh]||t["@@iterator"],typeof t=="function"?t:null)}var Bp={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Hp=Object.assign,Vp={};function ys(t,e,n){this.props=t,this.context=e,this.refs=Vp,this.updater=n||Bp}ys.prototype.isReactComponent={};ys.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};ys.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Gp(){}Gp.prototype=ys.prototype;function Wu(t,e,n){this.props=t,this.context=e,this.refs=Vp,this.updater=n||Bp}var Xu=Wu.prototype=new Gp;Xu.constructor=Wu;Hp(Xu,ys.prototype);Xu.isPureReactComponent=!0;var ih=Array.isArray,Wp=Object.prototype.hasOwnProperty,qu={current:null},Xp={key:!0,ref:!0,__self:!0,__source:!0};function qp(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)Wp.call(e,i)&&!Xp.hasOwnProperty(i)&&(r[i]=e[i]);var l=arguments.length-2;if(l===1)r.children=n;else if(1<l){for(var c=Array(l),u=0;u<l;u++)c[u]=arguments[u+2];r.children=c}if(t&&t.defaultProps)for(i in l=t.defaultProps,l)r[i]===void 0&&(r[i]=l[i]);return{$$typeof:Sa,type:t,key:s,ref:a,props:r,_owner:qu.current}}function Zv(t,e){return{$$typeof:Sa,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Yu(t){return typeof t=="object"&&t!==null&&t.$$typeof===Sa}function Jv(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var rh=/\/+/g;function kl(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Jv(""+t.key):e.toString(36)}function _o(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case Sa:case Bv:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+kl(a,0):i,ih(r)?(n="",t!=null&&(n=t.replace(rh,"$&/")+"/"),_o(r,e,n,"",function(u){return u})):r!=null&&(Yu(r)&&(r=Zv(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(rh,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",ih(t))for(var l=0;l<t.length;l++){s=t[l];var c=i+kl(s,l);a+=_o(s,e,n,c,r)}else if(c=Qv(t),typeof c=="function")for(t=c.call(t),l=0;!(s=t.next()).done;)s=s.value,c=i+kl(s,l++),a+=_o(s,e,n,c,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Pa(t,e,n){if(t==null)return t;var i=[],r=0;return _o(t,i,"","",function(s){return e.call(n,s,r++)}),i}function ex(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var $t={current:null},yo={transition:null},tx={ReactCurrentDispatcher:$t,ReactCurrentBatchConfig:yo,ReactCurrentOwner:qu};function Yp(){throw Error("act(...) is not supported in production builds of React.")}We.Children={map:Pa,forEach:function(t,e,n){Pa(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Pa(t,function(){e++}),e},toArray:function(t){return Pa(t,function(e){return e})||[]},only:function(t){if(!Yu(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};We.Component=ys;We.Fragment=Hv;We.Profiler=Gv;We.PureComponent=Wu;We.StrictMode=Vv;We.Suspense=Yv;We.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=tx;We.act=Yp;We.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Hp({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=qu.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var l=t.type.defaultProps;for(c in e)Wp.call(e,c)&&!Xp.hasOwnProperty(c)&&(i[c]=e[c]===void 0&&l!==void 0?l[c]:e[c])}var c=arguments.length-2;if(c===1)i.children=n;else if(1<c){l=Array(c);for(var u=0;u<c;u++)l[u]=arguments[u+2];i.children=l}return{$$typeof:Sa,type:t.type,key:r,ref:s,props:i,_owner:a}};We.createContext=function(t){return t={$$typeof:Xv,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Wv,_context:t},t.Consumer=t};We.createElement=qp;We.createFactory=function(t){var e=qp.bind(null,t);return e.type=t,e};We.createRef=function(){return{current:null}};We.forwardRef=function(t){return{$$typeof:qv,render:t}};We.isValidElement=Yu;We.lazy=function(t){return{$$typeof:$v,_payload:{_status:-1,_result:t},_init:ex}};We.memo=function(t,e){return{$$typeof:Kv,type:t,compare:e===void 0?null:e}};We.startTransition=function(t){var e=yo.transition;yo.transition={};try{t()}finally{yo.transition=e}};We.unstable_act=Yp;We.useCallback=function(t,e){return $t.current.useCallback(t,e)};We.useContext=function(t){return $t.current.useContext(t)};We.useDebugValue=function(){};We.useDeferredValue=function(t){return $t.current.useDeferredValue(t)};We.useEffect=function(t,e){return $t.current.useEffect(t,e)};We.useId=function(){return $t.current.useId()};We.useImperativeHandle=function(t,e,n){return $t.current.useImperativeHandle(t,e,n)};We.useInsertionEffect=function(t,e){return $t.current.useInsertionEffect(t,e)};We.useLayoutEffect=function(t,e){return $t.current.useLayoutEffect(t,e)};We.useMemo=function(t,e){return $t.current.useMemo(t,e)};We.useReducer=function(t,e,n){return $t.current.useReducer(t,e,n)};We.useRef=function(t){return $t.current.useRef(t)};We.useState=function(t){return $t.current.useState(t)};We.useSyncExternalStore=function(t,e,n){return $t.current.useSyncExternalStore(t,e,n)};We.useTransition=function(){return $t.current.useTransition()};We.version="18.3.1";zp.exports=We;var Be=zp.exports;const nx=zv(Be);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ix=Be,rx=Symbol.for("react.element"),sx=Symbol.for("react.fragment"),ax=Object.prototype.hasOwnProperty,ox=ix.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,lx={key:!0,ref:!0,__self:!0,__source:!0};function Kp(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)ax.call(e,i)&&!lx.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:rx,type:t,key:s,ref:a,props:r,_owner:ox.current}}cl.Fragment=sx;cl.jsx=Kp;cl.jsxs=Kp;jp.exports=cl;var o=jp.exports,Bc={},$p={exports:{}},vn={},Qp={exports:{}},Zp={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(I,P){var O=I.length;I.push(P);e:for(;0<O;){var Y=O-1>>>1,Q=I[Y];if(0<r(Q,P))I[Y]=P,I[O]=Q,O=Y;else break e}}function n(I){return I.length===0?null:I[0]}function i(I){if(I.length===0)return null;var P=I[0],O=I.pop();if(O!==P){I[0]=O;e:for(var Y=0,Q=I.length,q=Q>>>1;Y<q;){var $=2*(Y+1)-1,ae=I[$],he=$+1,fe=I[he];if(0>r(ae,O))he<Q&&0>r(fe,ae)?(I[Y]=fe,I[he]=O,Y=he):(I[Y]=ae,I[$]=O,Y=$);else if(he<Q&&0>r(fe,O))I[Y]=fe,I[he]=O,Y=he;else break e}}return P}function r(I,P){var O=I.sortIndex-P.sortIndex;return O!==0?O:I.id-P.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,l=a.now();t.unstable_now=function(){return a.now()-l}}var c=[],u=[],h=1,p=null,f=3,m=!1,_=!1,y=!1,g=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(I){for(var P=n(u);P!==null;){if(P.callback===null)i(u);else if(P.startTime<=I)i(u),P.sortIndex=P.expirationTime,e(c,P);else break;P=n(u)}}function S(I){if(y=!1,x(I),!_)if(n(c)!==null)_=!0,X(N);else{var P=n(u);P!==null&&K(S,P.startTime-I)}}function N(I,P){_=!1,y&&(y=!1,d(L),L=-1),m=!0;var O=f;try{for(x(P),p=n(c);p!==null&&(!(p.expirationTime>P)||I&&!F());){var Y=p.callback;if(typeof Y=="function"){p.callback=null,f=p.priorityLevel;var Q=Y(p.expirationTime<=P);P=t.unstable_now(),typeof Q=="function"?p.callback=Q:p===n(c)&&i(c),x(P)}else i(c);p=n(c)}if(p!==null)var q=!0;else{var $=n(u);$!==null&&K(S,$.startTime-P),q=!1}return q}finally{p=null,f=O,m=!1}}var A=!1,T=null,L=-1,w=5,E=-1;function F(){return!(t.unstable_now()-E<w)}function G(){if(T!==null){var I=t.unstable_now();E=I;var P=!0;try{P=T(!0,I)}finally{P?Z():(A=!1,T=null)}}else A=!1}var Z;if(typeof v=="function")Z=function(){v(G)};else if(typeof MessageChannel<"u"){var D=new MessageChannel,j=D.port2;D.port1.onmessage=G,Z=function(){j.postMessage(null)}}else Z=function(){g(G,0)};function X(I){T=I,A||(A=!0,Z())}function K(I,P){L=g(function(){I(t.unstable_now())},P)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(I){I.callback=null},t.unstable_continueExecution=function(){_||m||(_=!0,X(N))},t.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<I?Math.floor(1e3/I):5},t.unstable_getCurrentPriorityLevel=function(){return f},t.unstable_getFirstCallbackNode=function(){return n(c)},t.unstable_next=function(I){switch(f){case 1:case 2:case 3:var P=3;break;default:P=f}var O=f;f=P;try{return I()}finally{f=O}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(I,P){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var O=f;f=I;try{return P()}finally{f=O}},t.unstable_scheduleCallback=function(I,P,O){var Y=t.unstable_now();switch(typeof O=="object"&&O!==null?(O=O.delay,O=typeof O=="number"&&0<O?Y+O:Y):O=Y,I){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=O+Q,I={id:h++,callback:P,priorityLevel:I,startTime:O,expirationTime:Q,sortIndex:-1},O>Y?(I.sortIndex=O,e(u,I),n(c)===null&&I===n(u)&&(y?(d(L),L=-1):y=!0,K(S,O-Y))):(I.sortIndex=Q,e(c,I),_||m||(_=!0,X(N))),I},t.unstable_shouldYield=F,t.unstable_wrapCallback=function(I){var P=f;return function(){var O=f;f=P;try{return I.apply(this,arguments)}finally{f=O}}}})(Zp);Qp.exports=Zp;var cx=Qp.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ux=Be,gn=cx;function te(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Jp=new Set,na={};function wr(t,e){cs(t,e),cs(t+"Capture",e)}function cs(t,e){for(na[t]=e,t=0;t<e.length;t++)Jp.add(e[t])}var di=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Hc=Object.prototype.hasOwnProperty,dx=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,sh={},ah={};function hx(t){return Hc.call(ah,t)?!0:Hc.call(sh,t)?!1:dx.test(t)?ah[t]=!0:(sh[t]=!0,!1)}function fx(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function px(t,e,n,i){if(e===null||typeof e>"u"||fx(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Qt(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var Dt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Dt[t]=new Qt(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Dt[e]=new Qt(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Dt[t]=new Qt(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Dt[t]=new Qt(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Dt[t]=new Qt(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Dt[t]=new Qt(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Dt[t]=new Qt(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Dt[t]=new Qt(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Dt[t]=new Qt(t,5,!1,t.toLowerCase(),null,!1,!1)});var Ku=/[\-:]([a-z])/g;function $u(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Ku,$u);Dt[e]=new Qt(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Ku,$u);Dt[e]=new Qt(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Ku,$u);Dt[e]=new Qt(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Dt[t]=new Qt(t,1,!1,t.toLowerCase(),null,!1,!1)});Dt.xlinkHref=new Qt("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Dt[t]=new Qt(t,1,!1,t.toLowerCase(),null,!0,!0)});function Qu(t,e,n,i){var r=Dt.hasOwnProperty(e)?Dt[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(px(e,n,r,i)&&(n=null),i||r===null?hx(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var gi=ux.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,La=Symbol.for("react.element"),Br=Symbol.for("react.portal"),Hr=Symbol.for("react.fragment"),Zu=Symbol.for("react.strict_mode"),Vc=Symbol.for("react.profiler"),em=Symbol.for("react.provider"),tm=Symbol.for("react.context"),Ju=Symbol.for("react.forward_ref"),Gc=Symbol.for("react.suspense"),Wc=Symbol.for("react.suspense_list"),ed=Symbol.for("react.memo"),Mi=Symbol.for("react.lazy"),nm=Symbol.for("react.offscreen"),oh=Symbol.iterator;function As(t){return t===null||typeof t!="object"?null:(t=oh&&t[oh]||t["@@iterator"],typeof t=="function"?t:null)}var dt=Object.assign,Fl;function Bs(t){if(Fl===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Fl=e&&e[1]||""}return`
`+Fl+t}var Ol=!1;function jl(t,e){if(!t||Ol)return"";Ol=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,l=s.length-1;1<=a&&0<=l&&r[a]!==s[l];)l--;for(;1<=a&&0<=l;a--,l--)if(r[a]!==s[l]){if(a!==1||l!==1)do if(a--,l--,0>l||r[a]!==s[l]){var c=`
`+r[a].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=a&&0<=l);break}}}finally{Ol=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Bs(t):""}function mx(t){switch(t.tag){case 5:return Bs(t.type);case 16:return Bs("Lazy");case 13:return Bs("Suspense");case 19:return Bs("SuspenseList");case 0:case 2:case 15:return t=jl(t.type,!1),t;case 11:return t=jl(t.type.render,!1),t;case 1:return t=jl(t.type,!0),t;default:return""}}function Xc(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Hr:return"Fragment";case Br:return"Portal";case Vc:return"Profiler";case Zu:return"StrictMode";case Gc:return"Suspense";case Wc:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case tm:return(t.displayName||"Context")+".Consumer";case em:return(t._context.displayName||"Context")+".Provider";case Ju:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ed:return e=t.displayName||null,e!==null?e:Xc(t.type)||"Memo";case Mi:e=t._payload,t=t._init;try{return Xc(t(e))}catch{}}return null}function gx(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Xc(e);case 8:return e===Zu?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Hi(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function im(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function vx(t){var e=im(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Da(t){t._valueTracker||(t._valueTracker=vx(t))}function rm(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=im(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Do(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function qc(t,e){var n=e.checked;return dt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function lh(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Hi(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function sm(t,e){e=e.checked,e!=null&&Qu(t,"checked",e,!1)}function Yc(t,e){sm(t,e);var n=Hi(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Kc(t,e.type,n):e.hasOwnProperty("defaultValue")&&Kc(t,e.type,Hi(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function ch(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Kc(t,e,n){(e!=="number"||Do(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Hs=Array.isArray;function ts(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Hi(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function $c(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(te(91));return dt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function uh(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(te(92));if(Hs(n)){if(1<n.length)throw Error(te(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Hi(n)}}function am(t,e){var n=Hi(e.value),i=Hi(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function dh(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function om(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Qc(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?om(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ia,lm=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Ia=Ia||document.createElement("div"),Ia.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Ia.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function ia(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Xs={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},xx=["Webkit","ms","Moz","O"];Object.keys(Xs).forEach(function(t){xx.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Xs[e]=Xs[t]})});function cm(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Xs.hasOwnProperty(t)&&Xs[t]?(""+e).trim():e+"px"}function um(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=cm(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var _x=dt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Zc(t,e){if(e){if(_x[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(te(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(te(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(te(61))}if(e.style!=null&&typeof e.style!="object")throw Error(te(62))}}function Jc(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var eu=null;function td(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var tu=null,ns=null,is=null;function hh(t){if(t=Ea(t)){if(typeof tu!="function")throw Error(te(280));var e=t.stateNode;e&&(e=pl(e),tu(t.stateNode,t.type,e))}}function dm(t){ns?is?is.push(t):is=[t]:ns=t}function hm(){if(ns){var t=ns,e=is;if(is=ns=null,hh(t),e)for(t=0;t<e.length;t++)hh(e[t])}}function fm(t,e){return t(e)}function pm(){}var zl=!1;function mm(t,e,n){if(zl)return t(e,n);zl=!0;try{return fm(t,e,n)}finally{zl=!1,(ns!==null||is!==null)&&(pm(),hm())}}function ra(t,e){var n=t.stateNode;if(n===null)return null;var i=pl(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(te(231,e,typeof n));return n}var nu=!1;if(di)try{var Cs={};Object.defineProperty(Cs,"passive",{get:function(){nu=!0}}),window.addEventListener("test",Cs,Cs),window.removeEventListener("test",Cs,Cs)}catch{nu=!1}function yx(t,e,n,i,r,s,a,l,c){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(h){this.onError(h)}}var qs=!1,Io=null,Uo=!1,iu=null,Sx={onError:function(t){qs=!0,Io=t}};function wx(t,e,n,i,r,s,a,l,c){qs=!1,Io=null,yx.apply(Sx,arguments)}function Mx(t,e,n,i,r,s,a,l,c){if(wx.apply(this,arguments),qs){if(qs){var u=Io;qs=!1,Io=null}else throw Error(te(198));Uo||(Uo=!0,iu=u)}}function Mr(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function gm(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function fh(t){if(Mr(t)!==t)throw Error(te(188))}function Ex(t){var e=t.alternate;if(!e){if(e=Mr(t),e===null)throw Error(te(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return fh(r),t;if(s===i)return fh(r),e;s=s.sibling}throw Error(te(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,l=r.child;l;){if(l===n){a=!0,n=r,i=s;break}if(l===i){a=!0,i=r,n=s;break}l=l.sibling}if(!a){for(l=s.child;l;){if(l===n){a=!0,n=s,i=r;break}if(l===i){a=!0,i=s,n=r;break}l=l.sibling}if(!a)throw Error(te(189))}}if(n.alternate!==i)throw Error(te(190))}if(n.tag!==3)throw Error(te(188));return n.stateNode.current===n?t:e}function vm(t){return t=Ex(t),t!==null?xm(t):null}function xm(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=xm(t);if(e!==null)return e;t=t.sibling}return null}var _m=gn.unstable_scheduleCallback,ph=gn.unstable_cancelCallback,bx=gn.unstable_shouldYield,Tx=gn.unstable_requestPaint,gt=gn.unstable_now,Ax=gn.unstable_getCurrentPriorityLevel,nd=gn.unstable_ImmediatePriority,ym=gn.unstable_UserBlockingPriority,ko=gn.unstable_NormalPriority,Cx=gn.unstable_LowPriority,Sm=gn.unstable_IdlePriority,ul=null,$n=null;function Nx(t){if($n&&typeof $n.onCommitFiberRoot=="function")try{$n.onCommitFiberRoot(ul,t,void 0,(t.current.flags&128)===128)}catch{}}var jn=Math.clz32?Math.clz32:Lx,Rx=Math.log,Px=Math.LN2;function Lx(t){return t>>>=0,t===0?32:31-(Rx(t)/Px|0)|0}var Ua=64,ka=4194304;function Vs(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Fo(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var l=a&~r;l!==0?i=Vs(l):(s&=a,s!==0&&(i=Vs(s)))}else a=n&~r,a!==0?i=Vs(a):s!==0&&(i=Vs(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-jn(e),r=1<<n,i|=t[n],e&=~r;return i}function Dx(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ix(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-jn(s),l=1<<a,c=r[a];c===-1?(!(l&n)||l&i)&&(r[a]=Dx(l,e)):c<=e&&(t.expiredLanes|=l),s&=~l}}function ru(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function wm(){var t=Ua;return Ua<<=1,!(Ua&4194240)&&(Ua=64),t}function Bl(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function wa(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-jn(e),t[e]=n}function Ux(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-jn(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function id(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-jn(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var Ke=0;function Mm(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Em,rd,bm,Tm,Am,su=!1,Fa=[],Pi=null,Li=null,Di=null,sa=new Map,aa=new Map,bi=[],kx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function mh(t,e){switch(t){case"focusin":case"focusout":Pi=null;break;case"dragenter":case"dragleave":Li=null;break;case"mouseover":case"mouseout":Di=null;break;case"pointerover":case"pointerout":sa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":aa.delete(e.pointerId)}}function Ns(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Ea(e),e!==null&&rd(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function Fx(t,e,n,i,r){switch(e){case"focusin":return Pi=Ns(Pi,t,e,n,i,r),!0;case"dragenter":return Li=Ns(Li,t,e,n,i,r),!0;case"mouseover":return Di=Ns(Di,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return sa.set(s,Ns(sa.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,aa.set(s,Ns(aa.get(s)||null,t,e,n,i,r)),!0}return!1}function Cm(t){var e=ar(t.target);if(e!==null){var n=Mr(e);if(n!==null){if(e=n.tag,e===13){if(e=gm(n),e!==null){t.blockedOn=e,Am(t.priority,function(){bm(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function So(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=au(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);eu=i,n.target.dispatchEvent(i),eu=null}else return e=Ea(n),e!==null&&rd(e),t.blockedOn=n,!1;e.shift()}return!0}function gh(t,e,n){So(t)&&n.delete(e)}function Ox(){su=!1,Pi!==null&&So(Pi)&&(Pi=null),Li!==null&&So(Li)&&(Li=null),Di!==null&&So(Di)&&(Di=null),sa.forEach(gh),aa.forEach(gh)}function Rs(t,e){t.blockedOn===e&&(t.blockedOn=null,su||(su=!0,gn.unstable_scheduleCallback(gn.unstable_NormalPriority,Ox)))}function oa(t){function e(r){return Rs(r,t)}if(0<Fa.length){Rs(Fa[0],t);for(var n=1;n<Fa.length;n++){var i=Fa[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Pi!==null&&Rs(Pi,t),Li!==null&&Rs(Li,t),Di!==null&&Rs(Di,t),sa.forEach(e),aa.forEach(e),n=0;n<bi.length;n++)i=bi[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<bi.length&&(n=bi[0],n.blockedOn===null);)Cm(n),n.blockedOn===null&&bi.shift()}var rs=gi.ReactCurrentBatchConfig,Oo=!0;function jx(t,e,n,i){var r=Ke,s=rs.transition;rs.transition=null;try{Ke=1,sd(t,e,n,i)}finally{Ke=r,rs.transition=s}}function zx(t,e,n,i){var r=Ke,s=rs.transition;rs.transition=null;try{Ke=4,sd(t,e,n,i)}finally{Ke=r,rs.transition=s}}function sd(t,e,n,i){if(Oo){var r=au(t,e,n,i);if(r===null)Ql(t,e,i,jo,n),mh(t,i);else if(Fx(r,t,e,n,i))i.stopPropagation();else if(mh(t,i),e&4&&-1<kx.indexOf(t)){for(;r!==null;){var s=Ea(r);if(s!==null&&Em(s),s=au(t,e,n,i),s===null&&Ql(t,e,i,jo,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Ql(t,e,i,null,n)}}var jo=null;function au(t,e,n,i){if(jo=null,t=td(i),t=ar(t),t!==null)if(e=Mr(t),e===null)t=null;else if(n=e.tag,n===13){if(t=gm(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return jo=t,null}function Nm(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ax()){case nd:return 1;case ym:return 4;case ko:case Cx:return 16;case Sm:return 536870912;default:return 16}default:return 16}}var Ai=null,ad=null,wo=null;function Rm(){if(wo)return wo;var t,e=ad,n=e.length,i,r="value"in Ai?Ai.value:Ai.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return wo=r.slice(t,1<i?1-i:void 0)}function Mo(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Oa(){return!0}function vh(){return!1}function xn(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var l in t)t.hasOwnProperty(l)&&(n=t[l],this[l]=n?n(s):s[l]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Oa:vh,this.isPropagationStopped=vh,this}return dt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Oa)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Oa)},persist:function(){},isPersistent:Oa}),e}var Ss={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},od=xn(Ss),Ma=dt({},Ss,{view:0,detail:0}),Bx=xn(Ma),Hl,Vl,Ps,dl=dt({},Ma,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ld,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ps&&(Ps&&t.type==="mousemove"?(Hl=t.screenX-Ps.screenX,Vl=t.screenY-Ps.screenY):Vl=Hl=0,Ps=t),Hl)},movementY:function(t){return"movementY"in t?t.movementY:Vl}}),xh=xn(dl),Hx=dt({},dl,{dataTransfer:0}),Vx=xn(Hx),Gx=dt({},Ma,{relatedTarget:0}),Gl=xn(Gx),Wx=dt({},Ss,{animationName:0,elapsedTime:0,pseudoElement:0}),Xx=xn(Wx),qx=dt({},Ss,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Yx=xn(qx),Kx=dt({},Ss,{data:0}),_h=xn(Kx),$x={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Qx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Zx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Jx(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Zx[t])?!!e[t]:!1}function ld(){return Jx}var e0=dt({},Ma,{key:function(t){if(t.key){var e=$x[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Mo(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Qx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ld,charCode:function(t){return t.type==="keypress"?Mo(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Mo(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),t0=xn(e0),n0=dt({},dl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),yh=xn(n0),i0=dt({},Ma,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ld}),r0=xn(i0),s0=dt({},Ss,{propertyName:0,elapsedTime:0,pseudoElement:0}),a0=xn(s0),o0=dt({},dl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),l0=xn(o0),c0=[9,13,27,32],cd=di&&"CompositionEvent"in window,Ys=null;di&&"documentMode"in document&&(Ys=document.documentMode);var u0=di&&"TextEvent"in window&&!Ys,Pm=di&&(!cd||Ys&&8<Ys&&11>=Ys),Sh=" ",wh=!1;function Lm(t,e){switch(t){case"keyup":return c0.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Dm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Vr=!1;function d0(t,e){switch(t){case"compositionend":return Dm(e);case"keypress":return e.which!==32?null:(wh=!0,Sh);case"textInput":return t=e.data,t===Sh&&wh?null:t;default:return null}}function h0(t,e){if(Vr)return t==="compositionend"||!cd&&Lm(t,e)?(t=Rm(),wo=ad=Ai=null,Vr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Pm&&e.locale!=="ko"?null:e.data;default:return null}}var f0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Mh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!f0[t.type]:e==="textarea"}function Im(t,e,n,i){dm(i),e=zo(e,"onChange"),0<e.length&&(n=new od("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Ks=null,la=null;function p0(t){Wm(t,0)}function hl(t){var e=Xr(t);if(rm(e))return t}function m0(t,e){if(t==="change")return e}var Um=!1;if(di){var Wl;if(di){var Xl="oninput"in document;if(!Xl){var Eh=document.createElement("div");Eh.setAttribute("oninput","return;"),Xl=typeof Eh.oninput=="function"}Wl=Xl}else Wl=!1;Um=Wl&&(!document.documentMode||9<document.documentMode)}function bh(){Ks&&(Ks.detachEvent("onpropertychange",km),la=Ks=null)}function km(t){if(t.propertyName==="value"&&hl(la)){var e=[];Im(e,la,t,td(t)),mm(p0,e)}}function g0(t,e,n){t==="focusin"?(bh(),Ks=e,la=n,Ks.attachEvent("onpropertychange",km)):t==="focusout"&&bh()}function v0(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return hl(la)}function x0(t,e){if(t==="click")return hl(e)}function _0(t,e){if(t==="input"||t==="change")return hl(e)}function y0(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Hn=typeof Object.is=="function"?Object.is:y0;function ca(t,e){if(Hn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Hc.call(e,r)||!Hn(t[r],e[r]))return!1}return!0}function Th(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Ah(t,e){var n=Th(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Th(n)}}function Fm(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Fm(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Om(){for(var t=window,e=Do();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Do(t.document)}return e}function ud(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function S0(t){var e=Om(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Fm(n.ownerDocument.documentElement,n)){if(i!==null&&ud(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Ah(n,s);var a=Ah(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var w0=di&&"documentMode"in document&&11>=document.documentMode,Gr=null,ou=null,$s=null,lu=!1;function Ch(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;lu||Gr==null||Gr!==Do(i)||(i=Gr,"selectionStart"in i&&ud(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),$s&&ca($s,i)||($s=i,i=zo(ou,"onSelect"),0<i.length&&(e=new od("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Gr)))}function ja(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Wr={animationend:ja("Animation","AnimationEnd"),animationiteration:ja("Animation","AnimationIteration"),animationstart:ja("Animation","AnimationStart"),transitionend:ja("Transition","TransitionEnd")},ql={},jm={};di&&(jm=document.createElement("div").style,"AnimationEvent"in window||(delete Wr.animationend.animation,delete Wr.animationiteration.animation,delete Wr.animationstart.animation),"TransitionEvent"in window||delete Wr.transitionend.transition);function fl(t){if(ql[t])return ql[t];if(!Wr[t])return t;var e=Wr[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in jm)return ql[t]=e[n];return t}var zm=fl("animationend"),Bm=fl("animationiteration"),Hm=fl("animationstart"),Vm=fl("transitionend"),Gm=new Map,Nh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Wi(t,e){Gm.set(t,e),wr(e,[t])}for(var Yl=0;Yl<Nh.length;Yl++){var Kl=Nh[Yl],M0=Kl.toLowerCase(),E0=Kl[0].toUpperCase()+Kl.slice(1);Wi(M0,"on"+E0)}Wi(zm,"onAnimationEnd");Wi(Bm,"onAnimationIteration");Wi(Hm,"onAnimationStart");Wi("dblclick","onDoubleClick");Wi("focusin","onFocus");Wi("focusout","onBlur");Wi(Vm,"onTransitionEnd");cs("onMouseEnter",["mouseout","mouseover"]);cs("onMouseLeave",["mouseout","mouseover"]);cs("onPointerEnter",["pointerout","pointerover"]);cs("onPointerLeave",["pointerout","pointerover"]);wr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));wr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));wr("onBeforeInput",["compositionend","keypress","textInput","paste"]);wr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));wr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));wr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Gs="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),b0=new Set("cancel close invalid load scroll toggle".split(" ").concat(Gs));function Rh(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,Mx(i,e,void 0,t),t.currentTarget=null}function Wm(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var l=i[a],c=l.instance,u=l.currentTarget;if(l=l.listener,c!==s&&r.isPropagationStopped())break e;Rh(r,l,u),s=c}else for(a=0;a<i.length;a++){if(l=i[a],c=l.instance,u=l.currentTarget,l=l.listener,c!==s&&r.isPropagationStopped())break e;Rh(r,l,u),s=c}}}if(Uo)throw t=iu,Uo=!1,iu=null,t}function nt(t,e){var n=e[fu];n===void 0&&(n=e[fu]=new Set);var i=t+"__bubble";n.has(i)||(Xm(e,t,2,!1),n.add(i))}function $l(t,e,n){var i=0;e&&(i|=4),Xm(n,t,i,e)}var za="_reactListening"+Math.random().toString(36).slice(2);function ua(t){if(!t[za]){t[za]=!0,Jp.forEach(function(n){n!=="selectionchange"&&(b0.has(n)||$l(n,!1,t),$l(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[za]||(e[za]=!0,$l("selectionchange",!1,e))}}function Xm(t,e,n,i){switch(Nm(e)){case 1:var r=jx;break;case 4:r=zx;break;default:r=sd}n=r.bind(null,e,n,t),r=void 0,!nu||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Ql(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var l=i.stateNode.containerInfo;if(l===r||l.nodeType===8&&l.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var c=a.tag;if((c===3||c===4)&&(c=a.stateNode.containerInfo,c===r||c.nodeType===8&&c.parentNode===r))return;a=a.return}for(;l!==null;){if(a=ar(l),a===null)return;if(c=a.tag,c===5||c===6){i=s=a;continue e}l=l.parentNode}}i=i.return}mm(function(){var u=s,h=td(n),p=[];e:{var f=Gm.get(t);if(f!==void 0){var m=od,_=t;switch(t){case"keypress":if(Mo(n)===0)break e;case"keydown":case"keyup":m=t0;break;case"focusin":_="focus",m=Gl;break;case"focusout":_="blur",m=Gl;break;case"beforeblur":case"afterblur":m=Gl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=xh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=Vx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=r0;break;case zm:case Bm:case Hm:m=Xx;break;case Vm:m=a0;break;case"scroll":m=Bx;break;case"wheel":m=l0;break;case"copy":case"cut":case"paste":m=Yx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=yh}var y=(e&4)!==0,g=!y&&t==="scroll",d=y?f!==null?f+"Capture":null:f;y=[];for(var v=u,x;v!==null;){x=v;var S=x.stateNode;if(x.tag===5&&S!==null&&(x=S,d!==null&&(S=ra(v,d),S!=null&&y.push(da(v,S,x)))),g)break;v=v.return}0<y.length&&(f=new m(f,_,null,n,h),p.push({event:f,listeners:y}))}}if(!(e&7)){e:{if(f=t==="mouseover"||t==="pointerover",m=t==="mouseout"||t==="pointerout",f&&n!==eu&&(_=n.relatedTarget||n.fromElement)&&(ar(_)||_[hi]))break e;if((m||f)&&(f=h.window===h?h:(f=h.ownerDocument)?f.defaultView||f.parentWindow:window,m?(_=n.relatedTarget||n.toElement,m=u,_=_?ar(_):null,_!==null&&(g=Mr(_),_!==g||_.tag!==5&&_.tag!==6)&&(_=null)):(m=null,_=u),m!==_)){if(y=xh,S="onMouseLeave",d="onMouseEnter",v="mouse",(t==="pointerout"||t==="pointerover")&&(y=yh,S="onPointerLeave",d="onPointerEnter",v="pointer"),g=m==null?f:Xr(m),x=_==null?f:Xr(_),f=new y(S,v+"leave",m,n,h),f.target=g,f.relatedTarget=x,S=null,ar(h)===u&&(y=new y(d,v+"enter",_,n,h),y.target=x,y.relatedTarget=g,S=y),g=S,m&&_)t:{for(y=m,d=_,v=0,x=y;x;x=Er(x))v++;for(x=0,S=d;S;S=Er(S))x++;for(;0<v-x;)y=Er(y),v--;for(;0<x-v;)d=Er(d),x--;for(;v--;){if(y===d||d!==null&&y===d.alternate)break t;y=Er(y),d=Er(d)}y=null}else y=null;m!==null&&Ph(p,f,m,y,!1),_!==null&&g!==null&&Ph(p,g,_,y,!0)}}e:{if(f=u?Xr(u):window,m=f.nodeName&&f.nodeName.toLowerCase(),m==="select"||m==="input"&&f.type==="file")var N=m0;else if(Mh(f))if(Um)N=_0;else{N=v0;var A=g0}else(m=f.nodeName)&&m.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(N=x0);if(N&&(N=N(t,u))){Im(p,N,n,h);break e}A&&A(t,f,u),t==="focusout"&&(A=f._wrapperState)&&A.controlled&&f.type==="number"&&Kc(f,"number",f.value)}switch(A=u?Xr(u):window,t){case"focusin":(Mh(A)||A.contentEditable==="true")&&(Gr=A,ou=u,$s=null);break;case"focusout":$s=ou=Gr=null;break;case"mousedown":lu=!0;break;case"contextmenu":case"mouseup":case"dragend":lu=!1,Ch(p,n,h);break;case"selectionchange":if(w0)break;case"keydown":case"keyup":Ch(p,n,h)}var T;if(cd)e:{switch(t){case"compositionstart":var L="onCompositionStart";break e;case"compositionend":L="onCompositionEnd";break e;case"compositionupdate":L="onCompositionUpdate";break e}L=void 0}else Vr?Lm(t,n)&&(L="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(L="onCompositionStart");L&&(Pm&&n.locale!=="ko"&&(Vr||L!=="onCompositionStart"?L==="onCompositionEnd"&&Vr&&(T=Rm()):(Ai=h,ad="value"in Ai?Ai.value:Ai.textContent,Vr=!0)),A=zo(u,L),0<A.length&&(L=new _h(L,t,null,n,h),p.push({event:L,listeners:A}),T?L.data=T:(T=Dm(n),T!==null&&(L.data=T)))),(T=u0?d0(t,n):h0(t,n))&&(u=zo(u,"onBeforeInput"),0<u.length&&(h=new _h("onBeforeInput","beforeinput",null,n,h),p.push({event:h,listeners:u}),h.data=T))}Wm(p,e)})}function da(t,e,n){return{instance:t,listener:e,currentTarget:n}}function zo(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=ra(t,n),s!=null&&i.unshift(da(t,s,r)),s=ra(t,e),s!=null&&i.push(da(t,s,r))),t=t.return}return i}function Er(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Ph(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var l=n,c=l.alternate,u=l.stateNode;if(c!==null&&c===i)break;l.tag===5&&u!==null&&(l=u,r?(c=ra(n,s),c!=null&&a.unshift(da(n,c,l))):r||(c=ra(n,s),c!=null&&a.push(da(n,c,l)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var T0=/\r\n?/g,A0=/\u0000|\uFFFD/g;function Lh(t){return(typeof t=="string"?t:""+t).replace(T0,`
`).replace(A0,"")}function Ba(t,e,n){if(e=Lh(e),Lh(t)!==e&&n)throw Error(te(425))}function Bo(){}var cu=null,uu=null;function du(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var hu=typeof setTimeout=="function"?setTimeout:void 0,C0=typeof clearTimeout=="function"?clearTimeout:void 0,Dh=typeof Promise=="function"?Promise:void 0,N0=typeof queueMicrotask=="function"?queueMicrotask:typeof Dh<"u"?function(t){return Dh.resolve(null).then(t).catch(R0)}:hu;function R0(t){setTimeout(function(){throw t})}function Zl(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),oa(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);oa(e)}function Ii(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Ih(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var ws=Math.random().toString(36).slice(2),Yn="__reactFiber$"+ws,ha="__reactProps$"+ws,hi="__reactContainer$"+ws,fu="__reactEvents$"+ws,P0="__reactListeners$"+ws,L0="__reactHandles$"+ws;function ar(t){var e=t[Yn];if(e)return e;for(var n=t.parentNode;n;){if(e=n[hi]||n[Yn]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Ih(t);t!==null;){if(n=t[Yn])return n;t=Ih(t)}return e}t=n,n=t.parentNode}return null}function Ea(t){return t=t[Yn]||t[hi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Xr(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(te(33))}function pl(t){return t[ha]||null}var pu=[],qr=-1;function Xi(t){return{current:t}}function rt(t){0>qr||(t.current=pu[qr],pu[qr]=null,qr--)}function tt(t,e){qr++,pu[qr]=t.current,t.current=e}var Vi={},Bt=Xi(Vi),nn=Xi(!1),pr=Vi;function us(t,e){var n=t.type.contextTypes;if(!n)return Vi;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function rn(t){return t=t.childContextTypes,t!=null}function Ho(){rt(nn),rt(Bt)}function Uh(t,e,n){if(Bt.current!==Vi)throw Error(te(168));tt(Bt,e),tt(nn,n)}function qm(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(te(108,gx(t)||"Unknown",r));return dt({},n,i)}function Vo(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Vi,pr=Bt.current,tt(Bt,t),tt(nn,nn.current),!0}function kh(t,e,n){var i=t.stateNode;if(!i)throw Error(te(169));n?(t=qm(t,e,pr),i.__reactInternalMemoizedMergedChildContext=t,rt(nn),rt(Bt),tt(Bt,t)):rt(nn),tt(nn,n)}var ai=null,ml=!1,Jl=!1;function Ym(t){ai===null?ai=[t]:ai.push(t)}function D0(t){ml=!0,Ym(t)}function qi(){if(!Jl&&ai!==null){Jl=!0;var t=0,e=Ke;try{var n=ai;for(Ke=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}ai=null,ml=!1}catch(r){throw ai!==null&&(ai=ai.slice(t+1)),_m(nd,qi),r}finally{Ke=e,Jl=!1}}return null}var Yr=[],Kr=0,Go=null,Wo=0,Sn=[],wn=0,mr=null,oi=1,li="";function er(t,e){Yr[Kr++]=Wo,Yr[Kr++]=Go,Go=t,Wo=e}function Km(t,e,n){Sn[wn++]=oi,Sn[wn++]=li,Sn[wn++]=mr,mr=t;var i=oi;t=li;var r=32-jn(i)-1;i&=~(1<<r),n+=1;var s=32-jn(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,oi=1<<32-jn(e)+r|n<<r|i,li=s+t}else oi=1<<s|n<<r|i,li=t}function dd(t){t.return!==null&&(er(t,1),Km(t,1,0))}function hd(t){for(;t===Go;)Go=Yr[--Kr],Yr[Kr]=null,Wo=Yr[--Kr],Yr[Kr]=null;for(;t===mr;)mr=Sn[--wn],Sn[wn]=null,li=Sn[--wn],Sn[wn]=null,oi=Sn[--wn],Sn[wn]=null}var fn=null,hn=null,st=!1,Un=null;function $m(t,e){var n=bn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Fh(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,fn=t,hn=Ii(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,fn=t,hn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=mr!==null?{id:oi,overflow:li}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=bn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,fn=t,hn=null,!0):!1;default:return!1}}function mu(t){return(t.mode&1)!==0&&(t.flags&128)===0}function gu(t){if(st){var e=hn;if(e){var n=e;if(!Fh(t,e)){if(mu(t))throw Error(te(418));e=Ii(n.nextSibling);var i=fn;e&&Fh(t,e)?$m(i,n):(t.flags=t.flags&-4097|2,st=!1,fn=t)}}else{if(mu(t))throw Error(te(418));t.flags=t.flags&-4097|2,st=!1,fn=t}}}function Oh(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;fn=t}function Ha(t){if(t!==fn)return!1;if(!st)return Oh(t),st=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!du(t.type,t.memoizedProps)),e&&(e=hn)){if(mu(t))throw Qm(),Error(te(418));for(;e;)$m(t,e),e=Ii(e.nextSibling)}if(Oh(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(te(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){hn=Ii(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}hn=null}}else hn=fn?Ii(t.stateNode.nextSibling):null;return!0}function Qm(){for(var t=hn;t;)t=Ii(t.nextSibling)}function ds(){hn=fn=null,st=!1}function fd(t){Un===null?Un=[t]:Un.push(t)}var I0=gi.ReactCurrentBatchConfig;function Ls(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(te(309));var i=n.stateNode}if(!i)throw Error(te(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var l=r.refs;a===null?delete l[s]:l[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(te(284));if(!n._owner)throw Error(te(290,t))}return t}function Va(t,e){throw t=Object.prototype.toString.call(e),Error(te(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function jh(t){var e=t._init;return e(t._payload)}function Zm(t){function e(d,v){if(t){var x=d.deletions;x===null?(d.deletions=[v],d.flags|=16):x.push(v)}}function n(d,v){if(!t)return null;for(;v!==null;)e(d,v),v=v.sibling;return null}function i(d,v){for(d=new Map;v!==null;)v.key!==null?d.set(v.key,v):d.set(v.index,v),v=v.sibling;return d}function r(d,v){return d=Oi(d,v),d.index=0,d.sibling=null,d}function s(d,v,x){return d.index=x,t?(x=d.alternate,x!==null?(x=x.index,x<v?(d.flags|=2,v):x):(d.flags|=2,v)):(d.flags|=1048576,v)}function a(d){return t&&d.alternate===null&&(d.flags|=2),d}function l(d,v,x,S){return v===null||v.tag!==6?(v=ac(x,d.mode,S),v.return=d,v):(v=r(v,x),v.return=d,v)}function c(d,v,x,S){var N=x.type;return N===Hr?h(d,v,x.props.children,S,x.key):v!==null&&(v.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===Mi&&jh(N)===v.type)?(S=r(v,x.props),S.ref=Ls(d,v,x),S.return=d,S):(S=Ro(x.type,x.key,x.props,null,d.mode,S),S.ref=Ls(d,v,x),S.return=d,S)}function u(d,v,x,S){return v===null||v.tag!==4||v.stateNode.containerInfo!==x.containerInfo||v.stateNode.implementation!==x.implementation?(v=oc(x,d.mode,S),v.return=d,v):(v=r(v,x.children||[]),v.return=d,v)}function h(d,v,x,S,N){return v===null||v.tag!==7?(v=ur(x,d.mode,S,N),v.return=d,v):(v=r(v,x),v.return=d,v)}function p(d,v,x){if(typeof v=="string"&&v!==""||typeof v=="number")return v=ac(""+v,d.mode,x),v.return=d,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case La:return x=Ro(v.type,v.key,v.props,null,d.mode,x),x.ref=Ls(d,null,v),x.return=d,x;case Br:return v=oc(v,d.mode,x),v.return=d,v;case Mi:var S=v._init;return p(d,S(v._payload),x)}if(Hs(v)||As(v))return v=ur(v,d.mode,x,null),v.return=d,v;Va(d,v)}return null}function f(d,v,x,S){var N=v!==null?v.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return N!==null?null:l(d,v,""+x,S);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case La:return x.key===N?c(d,v,x,S):null;case Br:return x.key===N?u(d,v,x,S):null;case Mi:return N=x._init,f(d,v,N(x._payload),S)}if(Hs(x)||As(x))return N!==null?null:h(d,v,x,S,null);Va(d,x)}return null}function m(d,v,x,S,N){if(typeof S=="string"&&S!==""||typeof S=="number")return d=d.get(x)||null,l(v,d,""+S,N);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case La:return d=d.get(S.key===null?x:S.key)||null,c(v,d,S,N);case Br:return d=d.get(S.key===null?x:S.key)||null,u(v,d,S,N);case Mi:var A=S._init;return m(d,v,x,A(S._payload),N)}if(Hs(S)||As(S))return d=d.get(x)||null,h(v,d,S,N,null);Va(v,S)}return null}function _(d,v,x,S){for(var N=null,A=null,T=v,L=v=0,w=null;T!==null&&L<x.length;L++){T.index>L?(w=T,T=null):w=T.sibling;var E=f(d,T,x[L],S);if(E===null){T===null&&(T=w);break}t&&T&&E.alternate===null&&e(d,T),v=s(E,v,L),A===null?N=E:A.sibling=E,A=E,T=w}if(L===x.length)return n(d,T),st&&er(d,L),N;if(T===null){for(;L<x.length;L++)T=p(d,x[L],S),T!==null&&(v=s(T,v,L),A===null?N=T:A.sibling=T,A=T);return st&&er(d,L),N}for(T=i(d,T);L<x.length;L++)w=m(T,d,L,x[L],S),w!==null&&(t&&w.alternate!==null&&T.delete(w.key===null?L:w.key),v=s(w,v,L),A===null?N=w:A.sibling=w,A=w);return t&&T.forEach(function(F){return e(d,F)}),st&&er(d,L),N}function y(d,v,x,S){var N=As(x);if(typeof N!="function")throw Error(te(150));if(x=N.call(x),x==null)throw Error(te(151));for(var A=N=null,T=v,L=v=0,w=null,E=x.next();T!==null&&!E.done;L++,E=x.next()){T.index>L?(w=T,T=null):w=T.sibling;var F=f(d,T,E.value,S);if(F===null){T===null&&(T=w);break}t&&T&&F.alternate===null&&e(d,T),v=s(F,v,L),A===null?N=F:A.sibling=F,A=F,T=w}if(E.done)return n(d,T),st&&er(d,L),N;if(T===null){for(;!E.done;L++,E=x.next())E=p(d,E.value,S),E!==null&&(v=s(E,v,L),A===null?N=E:A.sibling=E,A=E);return st&&er(d,L),N}for(T=i(d,T);!E.done;L++,E=x.next())E=m(T,d,L,E.value,S),E!==null&&(t&&E.alternate!==null&&T.delete(E.key===null?L:E.key),v=s(E,v,L),A===null?N=E:A.sibling=E,A=E);return t&&T.forEach(function(G){return e(d,G)}),st&&er(d,L),N}function g(d,v,x,S){if(typeof x=="object"&&x!==null&&x.type===Hr&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case La:e:{for(var N=x.key,A=v;A!==null;){if(A.key===N){if(N=x.type,N===Hr){if(A.tag===7){n(d,A.sibling),v=r(A,x.props.children),v.return=d,d=v;break e}}else if(A.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===Mi&&jh(N)===A.type){n(d,A.sibling),v=r(A,x.props),v.ref=Ls(d,A,x),v.return=d,d=v;break e}n(d,A);break}else e(d,A);A=A.sibling}x.type===Hr?(v=ur(x.props.children,d.mode,S,x.key),v.return=d,d=v):(S=Ro(x.type,x.key,x.props,null,d.mode,S),S.ref=Ls(d,v,x),S.return=d,d=S)}return a(d);case Br:e:{for(A=x.key;v!==null;){if(v.key===A)if(v.tag===4&&v.stateNode.containerInfo===x.containerInfo&&v.stateNode.implementation===x.implementation){n(d,v.sibling),v=r(v,x.children||[]),v.return=d,d=v;break e}else{n(d,v);break}else e(d,v);v=v.sibling}v=oc(x,d.mode,S),v.return=d,d=v}return a(d);case Mi:return A=x._init,g(d,v,A(x._payload),S)}if(Hs(x))return _(d,v,x,S);if(As(x))return y(d,v,x,S);Va(d,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,v!==null&&v.tag===6?(n(d,v.sibling),v=r(v,x),v.return=d,d=v):(n(d,v),v=ac(x,d.mode,S),v.return=d,d=v),a(d)):n(d,v)}return g}var hs=Zm(!0),Jm=Zm(!1),Xo=Xi(null),qo=null,$r=null,pd=null;function md(){pd=$r=qo=null}function gd(t){var e=Xo.current;rt(Xo),t._currentValue=e}function vu(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function ss(t,e){qo=t,pd=$r=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(en=!0),t.firstContext=null)}function An(t){var e=t._currentValue;if(pd!==t)if(t={context:t,memoizedValue:e,next:null},$r===null){if(qo===null)throw Error(te(308));$r=t,qo.dependencies={lanes:0,firstContext:t}}else $r=$r.next=t;return e}var or=null;function vd(t){or===null?or=[t]:or.push(t)}function eg(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,vd(e)):(n.next=r.next,r.next=n),e.interleaved=n,fi(t,i)}function fi(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Ei=!1;function xd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function tg(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function ui(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Ui(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,qe&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,fi(t,n)}return r=i.interleaved,r===null?(e.next=e,vd(i)):(e.next=r.next,r.next=e),i.interleaved=e,fi(t,n)}function Eo(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,id(t,n)}}function zh(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Yo(t,e,n,i){var r=t.updateQueue;Ei=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,l=r.shared.pending;if(l!==null){r.shared.pending=null;var c=l,u=c.next;c.next=null,a===null?s=u:a.next=u,a=c;var h=t.alternate;h!==null&&(h=h.updateQueue,l=h.lastBaseUpdate,l!==a&&(l===null?h.firstBaseUpdate=u:l.next=u,h.lastBaseUpdate=c))}if(s!==null){var p=r.baseState;a=0,h=u=c=null,l=s;do{var f=l.lane,m=l.eventTime;if((i&f)===f){h!==null&&(h=h.next={eventTime:m,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var _=t,y=l;switch(f=e,m=n,y.tag){case 1:if(_=y.payload,typeof _=="function"){p=_.call(m,p,f);break e}p=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=y.payload,f=typeof _=="function"?_.call(m,p,f):_,f==null)break e;p=dt({},p,f);break e;case 2:Ei=!0}}l.callback!==null&&l.lane!==0&&(t.flags|=64,f=r.effects,f===null?r.effects=[l]:f.push(l))}else m={eventTime:m,lane:f,tag:l.tag,payload:l.payload,callback:l.callback,next:null},h===null?(u=h=m,c=p):h=h.next=m,a|=f;if(l=l.next,l===null){if(l=r.shared.pending,l===null)break;f=l,l=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(h===null&&(c=p),r.baseState=c,r.firstBaseUpdate=u,r.lastBaseUpdate=h,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);vr|=a,t.lanes=a,t.memoizedState=p}}function Bh(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(te(191,r));r.call(i)}}}var ba={},Qn=Xi(ba),fa=Xi(ba),pa=Xi(ba);function lr(t){if(t===ba)throw Error(te(174));return t}function _d(t,e){switch(tt(pa,e),tt(fa,t),tt(Qn,ba),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Qc(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Qc(e,t)}rt(Qn),tt(Qn,e)}function fs(){rt(Qn),rt(fa),rt(pa)}function ng(t){lr(pa.current);var e=lr(Qn.current),n=Qc(e,t.type);e!==n&&(tt(fa,t),tt(Qn,n))}function yd(t){fa.current===t&&(rt(Qn),rt(fa))}var ct=Xi(0);function Ko(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ec=[];function Sd(){for(var t=0;t<ec.length;t++)ec[t]._workInProgressVersionPrimary=null;ec.length=0}var bo=gi.ReactCurrentDispatcher,tc=gi.ReactCurrentBatchConfig,gr=0,ut=null,yt=null,At=null,$o=!1,Qs=!1,ma=0,U0=0;function Ut(){throw Error(te(321))}function wd(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Hn(t[n],e[n]))return!1;return!0}function Md(t,e,n,i,r,s){if(gr=s,ut=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,bo.current=t===null||t.memoizedState===null?j0:z0,t=n(i,r),Qs){s=0;do{if(Qs=!1,ma=0,25<=s)throw Error(te(301));s+=1,At=yt=null,e.updateQueue=null,bo.current=B0,t=n(i,r)}while(Qs)}if(bo.current=Qo,e=yt!==null&&yt.next!==null,gr=0,At=yt=ut=null,$o=!1,e)throw Error(te(300));return t}function Ed(){var t=ma!==0;return ma=0,t}function Xn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return At===null?ut.memoizedState=At=t:At=At.next=t,At}function Cn(){if(yt===null){var t=ut.alternate;t=t!==null?t.memoizedState:null}else t=yt.next;var e=At===null?ut.memoizedState:At.next;if(e!==null)At=e,yt=t;else{if(t===null)throw Error(te(310));yt=t,t={memoizedState:yt.memoizedState,baseState:yt.baseState,baseQueue:yt.baseQueue,queue:yt.queue,next:null},At===null?ut.memoizedState=At=t:At=At.next=t}return At}function ga(t,e){return typeof e=="function"?e(t):e}function nc(t){var e=Cn(),n=e.queue;if(n===null)throw Error(te(311));n.lastRenderedReducer=t;var i=yt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var l=a=null,c=null,u=s;do{var h=u.lane;if((gr&h)===h)c!==null&&(c=c.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var p={lane:h,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};c===null?(l=c=p,a=i):c=c.next=p,ut.lanes|=h,vr|=h}u=u.next}while(u!==null&&u!==s);c===null?a=i:c.next=l,Hn(i,e.memoizedState)||(en=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=c,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,ut.lanes|=s,vr|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function ic(t){var e=Cn(),n=e.queue;if(n===null)throw Error(te(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);Hn(s,e.memoizedState)||(en=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function ig(){}function rg(t,e){var n=ut,i=Cn(),r=e(),s=!Hn(i.memoizedState,r);if(s&&(i.memoizedState=r,en=!0),i=i.queue,bd(og.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||At!==null&&At.memoizedState.tag&1){if(n.flags|=2048,va(9,ag.bind(null,n,i,r,e),void 0,null),Ct===null)throw Error(te(349));gr&30||sg(n,e,r)}return r}function sg(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=ut.updateQueue,e===null?(e={lastEffect:null,stores:null},ut.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function ag(t,e,n,i){e.value=n,e.getSnapshot=i,lg(e)&&cg(t)}function og(t,e,n){return n(function(){lg(e)&&cg(t)})}function lg(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Hn(t,n)}catch{return!0}}function cg(t){var e=fi(t,1);e!==null&&zn(e,t,1,-1)}function Hh(t){var e=Xn();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ga,lastRenderedState:t},e.queue=t,t=t.dispatch=O0.bind(null,ut,t),[e.memoizedState,t]}function va(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=ut.updateQueue,e===null?(e={lastEffect:null,stores:null},ut.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function ug(){return Cn().memoizedState}function To(t,e,n,i){var r=Xn();ut.flags|=t,r.memoizedState=va(1|e,n,void 0,i===void 0?null:i)}function gl(t,e,n,i){var r=Cn();i=i===void 0?null:i;var s=void 0;if(yt!==null){var a=yt.memoizedState;if(s=a.destroy,i!==null&&wd(i,a.deps)){r.memoizedState=va(e,n,s,i);return}}ut.flags|=t,r.memoizedState=va(1|e,n,s,i)}function Vh(t,e){return To(8390656,8,t,e)}function bd(t,e){return gl(2048,8,t,e)}function dg(t,e){return gl(4,2,t,e)}function hg(t,e){return gl(4,4,t,e)}function fg(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function pg(t,e,n){return n=n!=null?n.concat([t]):null,gl(4,4,fg.bind(null,e,t),n)}function Td(){}function mg(t,e){var n=Cn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&wd(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function gg(t,e){var n=Cn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&wd(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function vg(t,e,n){return gr&21?(Hn(n,e)||(n=wm(),ut.lanes|=n,vr|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,en=!0),t.memoizedState=n)}function k0(t,e){var n=Ke;Ke=n!==0&&4>n?n:4,t(!0);var i=tc.transition;tc.transition={};try{t(!1),e()}finally{Ke=n,tc.transition=i}}function xg(){return Cn().memoizedState}function F0(t,e,n){var i=Fi(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},_g(t))yg(e,n);else if(n=eg(t,e,n,i),n!==null){var r=Kt();zn(n,t,i,r),Sg(n,e,i)}}function O0(t,e,n){var i=Fi(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(_g(t))yg(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,l=s(a,n);if(r.hasEagerState=!0,r.eagerState=l,Hn(l,a)){var c=e.interleaved;c===null?(r.next=r,vd(e)):(r.next=c.next,c.next=r),e.interleaved=r;return}}catch{}finally{}n=eg(t,e,r,i),n!==null&&(r=Kt(),zn(n,t,i,r),Sg(n,e,i))}}function _g(t){var e=t.alternate;return t===ut||e!==null&&e===ut}function yg(t,e){Qs=$o=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Sg(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,id(t,n)}}var Qo={readContext:An,useCallback:Ut,useContext:Ut,useEffect:Ut,useImperativeHandle:Ut,useInsertionEffect:Ut,useLayoutEffect:Ut,useMemo:Ut,useReducer:Ut,useRef:Ut,useState:Ut,useDebugValue:Ut,useDeferredValue:Ut,useTransition:Ut,useMutableSource:Ut,useSyncExternalStore:Ut,useId:Ut,unstable_isNewReconciler:!1},j0={readContext:An,useCallback:function(t,e){return Xn().memoizedState=[t,e===void 0?null:e],t},useContext:An,useEffect:Vh,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,To(4194308,4,fg.bind(null,e,t),n)},useLayoutEffect:function(t,e){return To(4194308,4,t,e)},useInsertionEffect:function(t,e){return To(4,2,t,e)},useMemo:function(t,e){var n=Xn();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Xn();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=F0.bind(null,ut,t),[i.memoizedState,t]},useRef:function(t){var e=Xn();return t={current:t},e.memoizedState=t},useState:Hh,useDebugValue:Td,useDeferredValue:function(t){return Xn().memoizedState=t},useTransition:function(){var t=Hh(!1),e=t[0];return t=k0.bind(null,t[1]),Xn().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=ut,r=Xn();if(st){if(n===void 0)throw Error(te(407));n=n()}else{if(n=e(),Ct===null)throw Error(te(349));gr&30||sg(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Vh(og.bind(null,i,s,t),[t]),i.flags|=2048,va(9,ag.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Xn(),e=Ct.identifierPrefix;if(st){var n=li,i=oi;n=(i&~(1<<32-jn(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=ma++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=U0++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},z0={readContext:An,useCallback:mg,useContext:An,useEffect:bd,useImperativeHandle:pg,useInsertionEffect:dg,useLayoutEffect:hg,useMemo:gg,useReducer:nc,useRef:ug,useState:function(){return nc(ga)},useDebugValue:Td,useDeferredValue:function(t){var e=Cn();return vg(e,yt.memoizedState,t)},useTransition:function(){var t=nc(ga)[0],e=Cn().memoizedState;return[t,e]},useMutableSource:ig,useSyncExternalStore:rg,useId:xg,unstable_isNewReconciler:!1},B0={readContext:An,useCallback:mg,useContext:An,useEffect:bd,useImperativeHandle:pg,useInsertionEffect:dg,useLayoutEffect:hg,useMemo:gg,useReducer:ic,useRef:ug,useState:function(){return ic(ga)},useDebugValue:Td,useDeferredValue:function(t){var e=Cn();return yt===null?e.memoizedState=t:vg(e,yt.memoizedState,t)},useTransition:function(){var t=ic(ga)[0],e=Cn().memoizedState;return[t,e]},useMutableSource:ig,useSyncExternalStore:rg,useId:xg,unstable_isNewReconciler:!1};function Dn(t,e){if(t&&t.defaultProps){e=dt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function xu(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:dt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var vl={isMounted:function(t){return(t=t._reactInternals)?Mr(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Kt(),r=Fi(t),s=ui(i,r);s.payload=e,n!=null&&(s.callback=n),e=Ui(t,s,r),e!==null&&(zn(e,t,r,i),Eo(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Kt(),r=Fi(t),s=ui(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Ui(t,s,r),e!==null&&(zn(e,t,r,i),Eo(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Kt(),i=Fi(t),r=ui(n,i);r.tag=2,e!=null&&(r.callback=e),e=Ui(t,r,i),e!==null&&(zn(e,t,i,n),Eo(e,t,i))}};function Gh(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!ca(n,i)||!ca(r,s):!0}function wg(t,e,n){var i=!1,r=Vi,s=e.contextType;return typeof s=="object"&&s!==null?s=An(s):(r=rn(e)?pr:Bt.current,i=e.contextTypes,s=(i=i!=null)?us(t,r):Vi),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=vl,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Wh(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&vl.enqueueReplaceState(e,e.state,null)}function _u(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},xd(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=An(s):(s=rn(e)?pr:Bt.current,r.context=us(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(xu(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&vl.enqueueReplaceState(r,r.state,null),Yo(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function ps(t,e){try{var n="",i=e;do n+=mx(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function rc(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function yu(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var H0=typeof WeakMap=="function"?WeakMap:Map;function Mg(t,e,n){n=ui(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Jo||(Jo=!0,Ru=i),yu(t,e)},n}function Eg(t,e,n){n=ui(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){yu(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){yu(t,e),typeof i!="function"&&(ki===null?ki=new Set([this]):ki.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function Xh(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new H0;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=n_.bind(null,t,e,n),e.then(t,t))}function qh(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Yh(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=ui(-1,1),e.tag=2,Ui(n,e,1))),n.lanes|=1),t)}var V0=gi.ReactCurrentOwner,en=!1;function Xt(t,e,n,i){e.child=t===null?Jm(e,null,n,i):hs(e,t.child,n,i)}function Kh(t,e,n,i,r){n=n.render;var s=e.ref;return ss(e,r),i=Md(t,e,n,i,s,r),n=Ed(),t!==null&&!en?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,pi(t,e,r)):(st&&n&&dd(e),e.flags|=1,Xt(t,e,i,r),e.child)}function $h(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Id(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,bg(t,e,s,i,r)):(t=Ro(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:ca,n(a,i)&&t.ref===e.ref)return pi(t,e,r)}return e.flags|=1,t=Oi(s,i),t.ref=e.ref,t.return=e,e.child=t}function bg(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(ca(s,i)&&t.ref===e.ref)if(en=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(en=!0);else return e.lanes=t.lanes,pi(t,e,r)}return Su(t,e,n,i,r)}function Tg(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},tt(Zr,un),un|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,tt(Zr,un),un|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,tt(Zr,un),un|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,tt(Zr,un),un|=i;return Xt(t,e,r,n),e.child}function Ag(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Su(t,e,n,i,r){var s=rn(n)?pr:Bt.current;return s=us(e,s),ss(e,r),n=Md(t,e,n,i,s,r),i=Ed(),t!==null&&!en?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,pi(t,e,r)):(st&&i&&dd(e),e.flags|=1,Xt(t,e,n,r),e.child)}function Qh(t,e,n,i,r){if(rn(n)){var s=!0;Vo(e)}else s=!1;if(ss(e,r),e.stateNode===null)Ao(t,e),wg(e,n,i),_u(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,l=e.memoizedProps;a.props=l;var c=a.context,u=n.contextType;typeof u=="object"&&u!==null?u=An(u):(u=rn(n)?pr:Bt.current,u=us(e,u));var h=n.getDerivedStateFromProps,p=typeof h=="function"||typeof a.getSnapshotBeforeUpdate=="function";p||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(l!==i||c!==u)&&Wh(e,a,i,u),Ei=!1;var f=e.memoizedState;a.state=f,Yo(e,i,a,r),c=e.memoizedState,l!==i||f!==c||nn.current||Ei?(typeof h=="function"&&(xu(e,n,h,i),c=e.memoizedState),(l=Ei||Gh(e,n,l,i,f,c,u))?(p||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),a.props=i,a.state=c,a.context=u,i=l):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,tg(t,e),l=e.memoizedProps,u=e.type===e.elementType?l:Dn(e.type,l),a.props=u,p=e.pendingProps,f=a.context,c=n.contextType,typeof c=="object"&&c!==null?c=An(c):(c=rn(n)?pr:Bt.current,c=us(e,c));var m=n.getDerivedStateFromProps;(h=typeof m=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(l!==p||f!==c)&&Wh(e,a,i,c),Ei=!1,f=e.memoizedState,a.state=f,Yo(e,i,a,r);var _=e.memoizedState;l!==p||f!==_||nn.current||Ei?(typeof m=="function"&&(xu(e,n,m,i),_=e.memoizedState),(u=Ei||Gh(e,n,u,i,f,_,c)||!1)?(h||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,_,c),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,_,c)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||l===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=_),a.props=i,a.state=_,a.context=c,i=u):(typeof a.componentDidUpdate!="function"||l===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),i=!1)}return wu(t,e,n,i,s,r)}function wu(t,e,n,i,r,s){Ag(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&kh(e,n,!1),pi(t,e,s);i=e.stateNode,V0.current=e;var l=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=hs(e,t.child,null,s),e.child=hs(e,null,l,s)):Xt(t,e,l,s),e.memoizedState=i.state,r&&kh(e,n,!0),e.child}function Cg(t){var e=t.stateNode;e.pendingContext?Uh(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Uh(t,e.context,!1),_d(t,e.containerInfo)}function Zh(t,e,n,i,r){return ds(),fd(r),e.flags|=256,Xt(t,e,n,i),e.child}var Mu={dehydrated:null,treeContext:null,retryLane:0};function Eu(t){return{baseLanes:t,cachePool:null,transitions:null}}function Ng(t,e,n){var i=e.pendingProps,r=ct.current,s=!1,a=(e.flags&128)!==0,l;if((l=a)||(l=t!==null&&t.memoizedState===null?!1:(r&2)!==0),l?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),tt(ct,r&1),t===null)return gu(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=yl(a,i,0,null),t=ur(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Eu(n),e.memoizedState=Mu,t):Ad(e,a));if(r=t.memoizedState,r!==null&&(l=r.dehydrated,l!==null))return G0(t,e,a,i,l,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,l=r.sibling;var c={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=c,e.deletions=null):(i=Oi(r,c),i.subtreeFlags=r.subtreeFlags&14680064),l!==null?s=Oi(l,s):(s=ur(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?Eu(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=Mu,i}return s=t.child,t=s.sibling,i=Oi(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Ad(t,e){return e=yl({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Ga(t,e,n,i){return i!==null&&fd(i),hs(e,t.child,null,n),t=Ad(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function G0(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=rc(Error(te(422))),Ga(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=yl({mode:"visible",children:i.children},r,0,null),s=ur(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&hs(e,t.child,null,a),e.child.memoizedState=Eu(a),e.memoizedState=Mu,s);if(!(e.mode&1))return Ga(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var l=i.dgst;return i=l,s=Error(te(419)),i=rc(s,i,void 0),Ga(t,e,a,i)}if(l=(a&t.childLanes)!==0,en||l){if(i=Ct,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,fi(t,r),zn(i,t,r,-1))}return Dd(),i=rc(Error(te(421))),Ga(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=i_.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,hn=Ii(r.nextSibling),fn=e,st=!0,Un=null,t!==null&&(Sn[wn++]=oi,Sn[wn++]=li,Sn[wn++]=mr,oi=t.id,li=t.overflow,mr=e),e=Ad(e,i.children),e.flags|=4096,e)}function Jh(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),vu(t.return,e,n)}function sc(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function Rg(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Xt(t,e,i.children,n),i=ct.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Jh(t,n,e);else if(t.tag===19)Jh(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(tt(ct,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Ko(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),sc(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Ko(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}sc(e,!0,n,null,s);break;case"together":sc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Ao(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function pi(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),vr|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(te(153));if(e.child!==null){for(t=e.child,n=Oi(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Oi(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function W0(t,e,n){switch(e.tag){case 3:Cg(e),ds();break;case 5:ng(e);break;case 1:rn(e.type)&&Vo(e);break;case 4:_d(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;tt(Xo,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(tt(ct,ct.current&1),e.flags|=128,null):n&e.child.childLanes?Ng(t,e,n):(tt(ct,ct.current&1),t=pi(t,e,n),t!==null?t.sibling:null);tt(ct,ct.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return Rg(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),tt(ct,ct.current),i)break;return null;case 22:case 23:return e.lanes=0,Tg(t,e,n)}return pi(t,e,n)}var Pg,bu,Lg,Dg;Pg=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};bu=function(){};Lg=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,lr(Qn.current);var s=null;switch(n){case"input":r=qc(t,r),i=qc(t,i),s=[];break;case"select":r=dt({},r,{value:void 0}),i=dt({},i,{value:void 0}),s=[];break;case"textarea":r=$c(t,r),i=$c(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Bo)}Zc(n,i);var a;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var l=r[u];for(a in l)l.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(na.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var c=i[u];if(l=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&c!==l&&(c!=null||l!=null))if(u==="style")if(l){for(a in l)!l.hasOwnProperty(a)||c&&c.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in c)c.hasOwnProperty(a)&&l[a]!==c[a]&&(n||(n={}),n[a]=c[a])}else n||(s||(s=[]),s.push(u,n)),n=c;else u==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,l=l?l.__html:void 0,c!=null&&l!==c&&(s=s||[]).push(u,c)):u==="children"?typeof c!="string"&&typeof c!="number"||(s=s||[]).push(u,""+c):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(na.hasOwnProperty(u)?(c!=null&&u==="onScroll"&&nt("scroll",t),s||l===c||(s=[])):(s=s||[]).push(u,c))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};Dg=function(t,e,n,i){n!==i&&(e.flags|=4)};function Ds(t,e){if(!st)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function kt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function X0(t,e,n){var i=e.pendingProps;switch(hd(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return kt(e),null;case 1:return rn(e.type)&&Ho(),kt(e),null;case 3:return i=e.stateNode,fs(),rt(nn),rt(Bt),Sd(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Ha(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Un!==null&&(Du(Un),Un=null))),bu(t,e),kt(e),null;case 5:yd(e);var r=lr(pa.current);if(n=e.type,t!==null&&e.stateNode!=null)Lg(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(te(166));return kt(e),null}if(t=lr(Qn.current),Ha(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Yn]=e,i[ha]=s,t=(e.mode&1)!==0,n){case"dialog":nt("cancel",i),nt("close",i);break;case"iframe":case"object":case"embed":nt("load",i);break;case"video":case"audio":for(r=0;r<Gs.length;r++)nt(Gs[r],i);break;case"source":nt("error",i);break;case"img":case"image":case"link":nt("error",i),nt("load",i);break;case"details":nt("toggle",i);break;case"input":lh(i,s),nt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},nt("invalid",i);break;case"textarea":uh(i,s),nt("invalid",i)}Zc(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var l=s[a];a==="children"?typeof l=="string"?i.textContent!==l&&(s.suppressHydrationWarning!==!0&&Ba(i.textContent,l,t),r=["children",l]):typeof l=="number"&&i.textContent!==""+l&&(s.suppressHydrationWarning!==!0&&Ba(i.textContent,l,t),r=["children",""+l]):na.hasOwnProperty(a)&&l!=null&&a==="onScroll"&&nt("scroll",i)}switch(n){case"input":Da(i),ch(i,s,!0);break;case"textarea":Da(i),dh(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Bo)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=om(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[Yn]=e,t[ha]=i,Pg(t,e,!1,!1),e.stateNode=t;e:{switch(a=Jc(n,i),n){case"dialog":nt("cancel",t),nt("close",t),r=i;break;case"iframe":case"object":case"embed":nt("load",t),r=i;break;case"video":case"audio":for(r=0;r<Gs.length;r++)nt(Gs[r],t);r=i;break;case"source":nt("error",t),r=i;break;case"img":case"image":case"link":nt("error",t),nt("load",t),r=i;break;case"details":nt("toggle",t),r=i;break;case"input":lh(t,i),r=qc(t,i),nt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=dt({},i,{value:void 0}),nt("invalid",t);break;case"textarea":uh(t,i),r=$c(t,i),nt("invalid",t);break;default:r=i}Zc(n,r),l=r;for(s in l)if(l.hasOwnProperty(s)){var c=l[s];s==="style"?um(t,c):s==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&lm(t,c)):s==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&ia(t,c):typeof c=="number"&&ia(t,""+c):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(na.hasOwnProperty(s)?c!=null&&s==="onScroll"&&nt("scroll",t):c!=null&&Qu(t,s,c,a))}switch(n){case"input":Da(t),ch(t,i,!1);break;case"textarea":Da(t),dh(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Hi(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?ts(t,!!i.multiple,s,!1):i.defaultValue!=null&&ts(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Bo)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return kt(e),null;case 6:if(t&&e.stateNode!=null)Dg(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(te(166));if(n=lr(pa.current),lr(Qn.current),Ha(e)){if(i=e.stateNode,n=e.memoizedProps,i[Yn]=e,(s=i.nodeValue!==n)&&(t=fn,t!==null))switch(t.tag){case 3:Ba(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Ba(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Yn]=e,e.stateNode=i}return kt(e),null;case 13:if(rt(ct),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(st&&hn!==null&&e.mode&1&&!(e.flags&128))Qm(),ds(),e.flags|=98560,s=!1;else if(s=Ha(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(te(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(te(317));s[Yn]=e}else ds(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;kt(e),s=!1}else Un!==null&&(Du(Un),Un=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||ct.current&1?St===0&&(St=3):Dd())),e.updateQueue!==null&&(e.flags|=4),kt(e),null);case 4:return fs(),bu(t,e),t===null&&ua(e.stateNode.containerInfo),kt(e),null;case 10:return gd(e.type._context),kt(e),null;case 17:return rn(e.type)&&Ho(),kt(e),null;case 19:if(rt(ct),s=e.memoizedState,s===null)return kt(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Ds(s,!1);else{if(St!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=Ko(t),a!==null){for(e.flags|=128,Ds(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return tt(ct,ct.current&1|2),e.child}t=t.sibling}s.tail!==null&&gt()>ms&&(e.flags|=128,i=!0,Ds(s,!1),e.lanes=4194304)}else{if(!i)if(t=Ko(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Ds(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!st)return kt(e),null}else 2*gt()-s.renderingStartTime>ms&&n!==1073741824&&(e.flags|=128,i=!0,Ds(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=gt(),e.sibling=null,n=ct.current,tt(ct,i?n&1|2:n&1),e):(kt(e),null);case 22:case 23:return Ld(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?un&1073741824&&(kt(e),e.subtreeFlags&6&&(e.flags|=8192)):kt(e),null;case 24:return null;case 25:return null}throw Error(te(156,e.tag))}function q0(t,e){switch(hd(e),e.tag){case 1:return rn(e.type)&&Ho(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return fs(),rt(nn),rt(Bt),Sd(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return yd(e),null;case 13:if(rt(ct),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(te(340));ds()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return rt(ct),null;case 4:return fs(),null;case 10:return gd(e.type._context),null;case 22:case 23:return Ld(),null;case 24:return null;default:return null}}var Wa=!1,zt=!1,Y0=typeof WeakSet=="function"?WeakSet:Set,de=null;function Qr(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){pt(t,e,i)}else n.current=null}function Tu(t,e,n){try{n()}catch(i){pt(t,e,i)}}var ef=!1;function K0(t,e){if(cu=Oo,t=Om(),ud(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,l=-1,c=-1,u=0,h=0,p=t,f=null;t:for(;;){for(var m;p!==n||r!==0&&p.nodeType!==3||(l=a+r),p!==s||i!==0&&p.nodeType!==3||(c=a+i),p.nodeType===3&&(a+=p.nodeValue.length),(m=p.firstChild)!==null;)f=p,p=m;for(;;){if(p===t)break t;if(f===n&&++u===r&&(l=a),f===s&&++h===i&&(c=a),(m=p.nextSibling)!==null)break;p=f,f=p.parentNode}p=m}n=l===-1||c===-1?null:{start:l,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(uu={focusedElem:t,selectionRange:n},Oo=!1,de=e;de!==null;)if(e=de,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,de=t;else for(;de!==null;){e=de;try{var _=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var y=_.memoizedProps,g=_.memoizedState,d=e.stateNode,v=d.getSnapshotBeforeUpdate(e.elementType===e.type?y:Dn(e.type,y),g);d.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(te(163))}}catch(S){pt(e,e.return,S)}if(t=e.sibling,t!==null){t.return=e.return,de=t;break}de=e.return}return _=ef,ef=!1,_}function Zs(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Tu(e,n,s)}r=r.next}while(r!==i)}}function xl(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Au(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Ig(t){var e=t.alternate;e!==null&&(t.alternate=null,Ig(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Yn],delete e[ha],delete e[fu],delete e[P0],delete e[L0])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Ug(t){return t.tag===5||t.tag===3||t.tag===4}function tf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Ug(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Cu(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Bo));else if(i!==4&&(t=t.child,t!==null))for(Cu(t,e,n),t=t.sibling;t!==null;)Cu(t,e,n),t=t.sibling}function Nu(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Nu(t,e,n),t=t.sibling;t!==null;)Nu(t,e,n),t=t.sibling}var Nt=null,In=!1;function vi(t,e,n){for(n=n.child;n!==null;)kg(t,e,n),n=n.sibling}function kg(t,e,n){if($n&&typeof $n.onCommitFiberUnmount=="function")try{$n.onCommitFiberUnmount(ul,n)}catch{}switch(n.tag){case 5:zt||Qr(n,e);case 6:var i=Nt,r=In;Nt=null,vi(t,e,n),Nt=i,In=r,Nt!==null&&(In?(t=Nt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Nt.removeChild(n.stateNode));break;case 18:Nt!==null&&(In?(t=Nt,n=n.stateNode,t.nodeType===8?Zl(t.parentNode,n):t.nodeType===1&&Zl(t,n),oa(t)):Zl(Nt,n.stateNode));break;case 4:i=Nt,r=In,Nt=n.stateNode.containerInfo,In=!0,vi(t,e,n),Nt=i,In=r;break;case 0:case 11:case 14:case 15:if(!zt&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&Tu(n,e,a),r=r.next}while(r!==i)}vi(t,e,n);break;case 1:if(!zt&&(Qr(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(l){pt(n,e,l)}vi(t,e,n);break;case 21:vi(t,e,n);break;case 22:n.mode&1?(zt=(i=zt)||n.memoizedState!==null,vi(t,e,n),zt=i):vi(t,e,n);break;default:vi(t,e,n)}}function nf(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new Y0),e.forEach(function(i){var r=r_.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Nn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,l=a;e:for(;l!==null;){switch(l.tag){case 5:Nt=l.stateNode,In=!1;break e;case 3:Nt=l.stateNode.containerInfo,In=!0;break e;case 4:Nt=l.stateNode.containerInfo,In=!0;break e}l=l.return}if(Nt===null)throw Error(te(160));kg(s,a,r),Nt=null,In=!1;var c=r.alternate;c!==null&&(c.return=null),r.return=null}catch(u){pt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Fg(e,t),e=e.sibling}function Fg(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Nn(e,t),Wn(t),i&4){try{Zs(3,t,t.return),xl(3,t)}catch(y){pt(t,t.return,y)}try{Zs(5,t,t.return)}catch(y){pt(t,t.return,y)}}break;case 1:Nn(e,t),Wn(t),i&512&&n!==null&&Qr(n,n.return);break;case 5:if(Nn(e,t),Wn(t),i&512&&n!==null&&Qr(n,n.return),t.flags&32){var r=t.stateNode;try{ia(r,"")}catch(y){pt(t,t.return,y)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,l=t.type,c=t.updateQueue;if(t.updateQueue=null,c!==null)try{l==="input"&&s.type==="radio"&&s.name!=null&&sm(r,s),Jc(l,a);var u=Jc(l,s);for(a=0;a<c.length;a+=2){var h=c[a],p=c[a+1];h==="style"?um(r,p):h==="dangerouslySetInnerHTML"?lm(r,p):h==="children"?ia(r,p):Qu(r,h,p,u)}switch(l){case"input":Yc(r,s);break;case"textarea":am(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?ts(r,!!s.multiple,m,!1):f!==!!s.multiple&&(s.defaultValue!=null?ts(r,!!s.multiple,s.defaultValue,!0):ts(r,!!s.multiple,s.multiple?[]:"",!1))}r[ha]=s}catch(y){pt(t,t.return,y)}}break;case 6:if(Nn(e,t),Wn(t),i&4){if(t.stateNode===null)throw Error(te(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(y){pt(t,t.return,y)}}break;case 3:if(Nn(e,t),Wn(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{oa(e.containerInfo)}catch(y){pt(t,t.return,y)}break;case 4:Nn(e,t),Wn(t);break;case 13:Nn(e,t),Wn(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Rd=gt())),i&4&&nf(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(zt=(u=zt)||h,Nn(e,t),zt=u):Nn(e,t),Wn(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!h&&t.mode&1)for(de=t,h=t.child;h!==null;){for(p=de=h;de!==null;){switch(f=de,m=f.child,f.tag){case 0:case 11:case 14:case 15:Zs(4,f,f.return);break;case 1:Qr(f,f.return);var _=f.stateNode;if(typeof _.componentWillUnmount=="function"){i=f,n=f.return;try{e=i,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(y){pt(i,n,y)}}break;case 5:Qr(f,f.return);break;case 22:if(f.memoizedState!==null){sf(p);continue}}m!==null?(m.return=f,de=m):sf(p)}h=h.sibling}e:for(h=null,p=t;;){if(p.tag===5){if(h===null){h=p;try{r=p.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(l=p.stateNode,c=p.memoizedProps.style,a=c!=null&&c.hasOwnProperty("display")?c.display:null,l.style.display=cm("display",a))}catch(y){pt(t,t.return,y)}}}else if(p.tag===6){if(h===null)try{p.stateNode.nodeValue=u?"":p.memoizedProps}catch(y){pt(t,t.return,y)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===t)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===t)break e;for(;p.sibling===null;){if(p.return===null||p.return===t)break e;h===p&&(h=null),p=p.return}h===p&&(h=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:Nn(e,t),Wn(t),i&4&&nf(t);break;case 21:break;default:Nn(e,t),Wn(t)}}function Wn(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Ug(n)){var i=n;break e}n=n.return}throw Error(te(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(ia(r,""),i.flags&=-33);var s=tf(t);Nu(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,l=tf(t);Cu(t,l,a);break;default:throw Error(te(161))}}catch(c){pt(t,t.return,c)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function $0(t,e,n){de=t,Og(t)}function Og(t,e,n){for(var i=(t.mode&1)!==0;de!==null;){var r=de,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||Wa;if(!a){var l=r.alternate,c=l!==null&&l.memoizedState!==null||zt;l=Wa;var u=zt;if(Wa=a,(zt=c)&&!u)for(de=r;de!==null;)a=de,c=a.child,a.tag===22&&a.memoizedState!==null?af(r):c!==null?(c.return=a,de=c):af(r);for(;s!==null;)de=s,Og(s),s=s.sibling;de=r,Wa=l,zt=u}rf(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,de=s):rf(t)}}function rf(t){for(;de!==null;){var e=de;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:zt||xl(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!zt)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Dn(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Bh(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Bh(e,a,n)}break;case 5:var l=e.stateNode;if(n===null&&e.flags&4){n=l;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var h=u.memoizedState;if(h!==null){var p=h.dehydrated;p!==null&&oa(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(te(163))}zt||e.flags&512&&Au(e)}catch(f){pt(e,e.return,f)}}if(e===t){de=null;break}if(n=e.sibling,n!==null){n.return=e.return,de=n;break}de=e.return}}function sf(t){for(;de!==null;){var e=de;if(e===t){de=null;break}var n=e.sibling;if(n!==null){n.return=e.return,de=n;break}de=e.return}}function af(t){for(;de!==null;){var e=de;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{xl(4,e)}catch(c){pt(e,n,c)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(c){pt(e,r,c)}}var s=e.return;try{Au(e)}catch(c){pt(e,s,c)}break;case 5:var a=e.return;try{Au(e)}catch(c){pt(e,a,c)}}}catch(c){pt(e,e.return,c)}if(e===t){de=null;break}var l=e.sibling;if(l!==null){l.return=e.return,de=l;break}de=e.return}}var Q0=Math.ceil,Zo=gi.ReactCurrentDispatcher,Cd=gi.ReactCurrentOwner,Tn=gi.ReactCurrentBatchConfig,qe=0,Ct=null,_t=null,Pt=0,un=0,Zr=Xi(0),St=0,xa=null,vr=0,_l=0,Nd=0,Js=null,Jt=null,Rd=0,ms=1/0,si=null,Jo=!1,Ru=null,ki=null,Xa=!1,Ci=null,el=0,ea=0,Pu=null,Co=-1,No=0;function Kt(){return qe&6?gt():Co!==-1?Co:Co=gt()}function Fi(t){return t.mode&1?qe&2&&Pt!==0?Pt&-Pt:I0.transition!==null?(No===0&&(No=wm()),No):(t=Ke,t!==0||(t=window.event,t=t===void 0?16:Nm(t.type)),t):1}function zn(t,e,n,i){if(50<ea)throw ea=0,Pu=null,Error(te(185));wa(t,n,i),(!(qe&2)||t!==Ct)&&(t===Ct&&(!(qe&2)&&(_l|=n),St===4&&Ti(t,Pt)),sn(t,i),n===1&&qe===0&&!(e.mode&1)&&(ms=gt()+500,ml&&qi()))}function sn(t,e){var n=t.callbackNode;Ix(t,e);var i=Fo(t,t===Ct?Pt:0);if(i===0)n!==null&&ph(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&ph(n),e===1)t.tag===0?D0(of.bind(null,t)):Ym(of.bind(null,t)),N0(function(){!(qe&6)&&qi()}),n=null;else{switch(Mm(i)){case 1:n=nd;break;case 4:n=ym;break;case 16:n=ko;break;case 536870912:n=Sm;break;default:n=ko}n=Xg(n,jg.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function jg(t,e){if(Co=-1,No=0,qe&6)throw Error(te(327));var n=t.callbackNode;if(as()&&t.callbackNode!==n)return null;var i=Fo(t,t===Ct?Pt:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=tl(t,i);else{e=i;var r=qe;qe|=2;var s=Bg();(Ct!==t||Pt!==e)&&(si=null,ms=gt()+500,cr(t,e));do try{e_();break}catch(l){zg(t,l)}while(!0);md(),Zo.current=s,qe=r,_t!==null?e=0:(Ct=null,Pt=0,e=St)}if(e!==0){if(e===2&&(r=ru(t),r!==0&&(i=r,e=Lu(t,r))),e===1)throw n=xa,cr(t,0),Ti(t,i),sn(t,gt()),n;if(e===6)Ti(t,i);else{if(r=t.current.alternate,!(i&30)&&!Z0(r)&&(e=tl(t,i),e===2&&(s=ru(t),s!==0&&(i=s,e=Lu(t,s))),e===1))throw n=xa,cr(t,0),Ti(t,i),sn(t,gt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(te(345));case 2:tr(t,Jt,si);break;case 3:if(Ti(t,i),(i&130023424)===i&&(e=Rd+500-gt(),10<e)){if(Fo(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Kt(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=hu(tr.bind(null,t,Jt,si),e);break}tr(t,Jt,si);break;case 4:if(Ti(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-jn(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=gt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Q0(i/1960))-i,10<i){t.timeoutHandle=hu(tr.bind(null,t,Jt,si),i);break}tr(t,Jt,si);break;case 5:tr(t,Jt,si);break;default:throw Error(te(329))}}}return sn(t,gt()),t.callbackNode===n?jg.bind(null,t):null}function Lu(t,e){var n=Js;return t.current.memoizedState.isDehydrated&&(cr(t,e).flags|=256),t=tl(t,e),t!==2&&(e=Jt,Jt=n,e!==null&&Du(e)),t}function Du(t){Jt===null?Jt=t:Jt.push.apply(Jt,t)}function Z0(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Hn(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ti(t,e){for(e&=~Nd,e&=~_l,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-jn(e),i=1<<n;t[n]=-1,e&=~i}}function of(t){if(qe&6)throw Error(te(327));as();var e=Fo(t,0);if(!(e&1))return sn(t,gt()),null;var n=tl(t,e);if(t.tag!==0&&n===2){var i=ru(t);i!==0&&(e=i,n=Lu(t,i))}if(n===1)throw n=xa,cr(t,0),Ti(t,e),sn(t,gt()),n;if(n===6)throw Error(te(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,tr(t,Jt,si),sn(t,gt()),null}function Pd(t,e){var n=qe;qe|=1;try{return t(e)}finally{qe=n,qe===0&&(ms=gt()+500,ml&&qi())}}function xr(t){Ci!==null&&Ci.tag===0&&!(qe&6)&&as();var e=qe;qe|=1;var n=Tn.transition,i=Ke;try{if(Tn.transition=null,Ke=1,t)return t()}finally{Ke=i,Tn.transition=n,qe=e,!(qe&6)&&qi()}}function Ld(){un=Zr.current,rt(Zr)}function cr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,C0(n)),_t!==null)for(n=_t.return;n!==null;){var i=n;switch(hd(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ho();break;case 3:fs(),rt(nn),rt(Bt),Sd();break;case 5:yd(i);break;case 4:fs();break;case 13:rt(ct);break;case 19:rt(ct);break;case 10:gd(i.type._context);break;case 22:case 23:Ld()}n=n.return}if(Ct=t,_t=t=Oi(t.current,null),Pt=un=e,St=0,xa=null,Nd=_l=vr=0,Jt=Js=null,or!==null){for(e=0;e<or.length;e++)if(n=or[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}or=null}return t}function zg(t,e){do{var n=_t;try{if(md(),bo.current=Qo,$o){for(var i=ut.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}$o=!1}if(gr=0,At=yt=ut=null,Qs=!1,ma=0,Cd.current=null,n===null||n.return===null){St=1,xa=e,_t=null;break}e:{var s=t,a=n.return,l=n,c=e;if(e=Pt,l.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var u=c,h=l,p=h.tag;if(!(h.mode&1)&&(p===0||p===11||p===15)){var f=h.alternate;f?(h.updateQueue=f.updateQueue,h.memoizedState=f.memoizedState,h.lanes=f.lanes):(h.updateQueue=null,h.memoizedState=null)}var m=qh(a);if(m!==null){m.flags&=-257,Yh(m,a,l,s,e),m.mode&1&&Xh(s,u,e),e=m,c=u;var _=e.updateQueue;if(_===null){var y=new Set;y.add(c),e.updateQueue=y}else _.add(c);break e}else{if(!(e&1)){Xh(s,u,e),Dd();break e}c=Error(te(426))}}else if(st&&l.mode&1){var g=qh(a);if(g!==null){!(g.flags&65536)&&(g.flags|=256),Yh(g,a,l,s,e),fd(ps(c,l));break e}}s=c=ps(c,l),St!==4&&(St=2),Js===null?Js=[s]:Js.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=Mg(s,c,e);zh(s,d);break e;case 1:l=c;var v=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(ki===null||!ki.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=Eg(s,l,e);zh(s,S);break e}}s=s.return}while(s!==null)}Vg(n)}catch(N){e=N,_t===n&&n!==null&&(_t=n=n.return);continue}break}while(!0)}function Bg(){var t=Zo.current;return Zo.current=Qo,t===null?Qo:t}function Dd(){(St===0||St===3||St===2)&&(St=4),Ct===null||!(vr&268435455)&&!(_l&268435455)||Ti(Ct,Pt)}function tl(t,e){var n=qe;qe|=2;var i=Bg();(Ct!==t||Pt!==e)&&(si=null,cr(t,e));do try{J0();break}catch(r){zg(t,r)}while(!0);if(md(),qe=n,Zo.current=i,_t!==null)throw Error(te(261));return Ct=null,Pt=0,St}function J0(){for(;_t!==null;)Hg(_t)}function e_(){for(;_t!==null&&!bx();)Hg(_t)}function Hg(t){var e=Wg(t.alternate,t,un);t.memoizedProps=t.pendingProps,e===null?Vg(t):_t=e,Cd.current=null}function Vg(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=q0(n,e),n!==null){n.flags&=32767,_t=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{St=6,_t=null;return}}else if(n=X0(n,e,un),n!==null){_t=n;return}if(e=e.sibling,e!==null){_t=e;return}_t=e=t}while(e!==null);St===0&&(St=5)}function tr(t,e,n){var i=Ke,r=Tn.transition;try{Tn.transition=null,Ke=1,t_(t,e,n,i)}finally{Tn.transition=r,Ke=i}return null}function t_(t,e,n,i){do as();while(Ci!==null);if(qe&6)throw Error(te(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(te(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(Ux(t,s),t===Ct&&(_t=Ct=null,Pt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Xa||(Xa=!0,Xg(ko,function(){return as(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Tn.transition,Tn.transition=null;var a=Ke;Ke=1;var l=qe;qe|=4,Cd.current=null,K0(t,n),Fg(n,t),S0(uu),Oo=!!cu,uu=cu=null,t.current=n,$0(n),Tx(),qe=l,Ke=a,Tn.transition=s}else t.current=n;if(Xa&&(Xa=!1,Ci=t,el=r),s=t.pendingLanes,s===0&&(ki=null),Nx(n.stateNode),sn(t,gt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Jo)throw Jo=!1,t=Ru,Ru=null,t;return el&1&&t.tag!==0&&as(),s=t.pendingLanes,s&1?t===Pu?ea++:(ea=0,Pu=t):ea=0,qi(),null}function as(){if(Ci!==null){var t=Mm(el),e=Tn.transition,n=Ke;try{if(Tn.transition=null,Ke=16>t?16:t,Ci===null)var i=!1;else{if(t=Ci,Ci=null,el=0,qe&6)throw Error(te(331));var r=qe;for(qe|=4,de=t.current;de!==null;){var s=de,a=s.child;if(de.flags&16){var l=s.deletions;if(l!==null){for(var c=0;c<l.length;c++){var u=l[c];for(de=u;de!==null;){var h=de;switch(h.tag){case 0:case 11:case 15:Zs(8,h,s)}var p=h.child;if(p!==null)p.return=h,de=p;else for(;de!==null;){h=de;var f=h.sibling,m=h.return;if(Ig(h),h===u){de=null;break}if(f!==null){f.return=m,de=f;break}de=m}}}var _=s.alternate;if(_!==null){var y=_.child;if(y!==null){_.child=null;do{var g=y.sibling;y.sibling=null,y=g}while(y!==null)}}de=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,de=a;else e:for(;de!==null;){if(s=de,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Zs(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,de=d;break e}de=s.return}}var v=t.current;for(de=v;de!==null;){a=de;var x=a.child;if(a.subtreeFlags&2064&&x!==null)x.return=a,de=x;else e:for(a=v;de!==null;){if(l=de,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:xl(9,l)}}catch(N){pt(l,l.return,N)}if(l===a){de=null;break e}var S=l.sibling;if(S!==null){S.return=l.return,de=S;break e}de=l.return}}if(qe=r,qi(),$n&&typeof $n.onPostCommitFiberRoot=="function")try{$n.onPostCommitFiberRoot(ul,t)}catch{}i=!0}return i}finally{Ke=n,Tn.transition=e}}return!1}function lf(t,e,n){e=ps(n,e),e=Mg(t,e,1),t=Ui(t,e,1),e=Kt(),t!==null&&(wa(t,1,e),sn(t,e))}function pt(t,e,n){if(t.tag===3)lf(t,t,n);else for(;e!==null;){if(e.tag===3){lf(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(ki===null||!ki.has(i))){t=ps(n,t),t=Eg(e,t,1),e=Ui(e,t,1),t=Kt(),e!==null&&(wa(e,1,t),sn(e,t));break}}e=e.return}}function n_(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Kt(),t.pingedLanes|=t.suspendedLanes&n,Ct===t&&(Pt&n)===n&&(St===4||St===3&&(Pt&130023424)===Pt&&500>gt()-Rd?cr(t,0):Nd|=n),sn(t,e)}function Gg(t,e){e===0&&(t.mode&1?(e=ka,ka<<=1,!(ka&130023424)&&(ka=4194304)):e=1);var n=Kt();t=fi(t,e),t!==null&&(wa(t,e,n),sn(t,n))}function i_(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Gg(t,n)}function r_(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(te(314))}i!==null&&i.delete(e),Gg(t,n)}var Wg;Wg=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||nn.current)en=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return en=!1,W0(t,e,n);en=!!(t.flags&131072)}else en=!1,st&&e.flags&1048576&&Km(e,Wo,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Ao(t,e),t=e.pendingProps;var r=us(e,Bt.current);ss(e,n),r=Md(null,e,i,t,r,n);var s=Ed();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,rn(i)?(s=!0,Vo(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,xd(e),r.updater=vl,e.stateNode=r,r._reactInternals=e,_u(e,i,t,n),e=wu(null,e,i,!0,s,n)):(e.tag=0,st&&s&&dd(e),Xt(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Ao(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=a_(i),t=Dn(i,t),r){case 0:e=Su(null,e,i,t,n);break e;case 1:e=Qh(null,e,i,t,n);break e;case 11:e=Kh(null,e,i,t,n);break e;case 14:e=$h(null,e,i,Dn(i.type,t),n);break e}throw Error(te(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Dn(i,r),Su(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Dn(i,r),Qh(t,e,i,r,n);case 3:e:{if(Cg(e),t===null)throw Error(te(387));i=e.pendingProps,s=e.memoizedState,r=s.element,tg(t,e),Yo(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=ps(Error(te(423)),e),e=Zh(t,e,i,n,r);break e}else if(i!==r){r=ps(Error(te(424)),e),e=Zh(t,e,i,n,r);break e}else for(hn=Ii(e.stateNode.containerInfo.firstChild),fn=e,st=!0,Un=null,n=Jm(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ds(),i===r){e=pi(t,e,n);break e}Xt(t,e,i,n)}e=e.child}return e;case 5:return ng(e),t===null&&gu(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,du(i,r)?a=null:s!==null&&du(i,s)&&(e.flags|=32),Ag(t,e),Xt(t,e,a,n),e.child;case 6:return t===null&&gu(e),null;case 13:return Ng(t,e,n);case 4:return _d(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=hs(e,null,i,n):Xt(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Dn(i,r),Kh(t,e,i,r,n);case 7:return Xt(t,e,e.pendingProps,n),e.child;case 8:return Xt(t,e,e.pendingProps.children,n),e.child;case 12:return Xt(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,tt(Xo,i._currentValue),i._currentValue=a,s!==null)if(Hn(s.value,a)){if(s.children===r.children&&!nn.current){e=pi(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var l=s.dependencies;if(l!==null){a=s.child;for(var c=l.firstContext;c!==null;){if(c.context===i){if(s.tag===1){c=ui(-1,n&-n),c.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var h=u.pending;h===null?c.next=c:(c.next=h.next,h.next=c),u.pending=c}}s.lanes|=n,c=s.alternate,c!==null&&(c.lanes|=n),vu(s.return,n,e),l.lanes|=n;break}c=c.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(te(341));a.lanes|=n,l=a.alternate,l!==null&&(l.lanes|=n),vu(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Xt(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,ss(e,n),r=An(r),i=i(r),e.flags|=1,Xt(t,e,i,n),e.child;case 14:return i=e.type,r=Dn(i,e.pendingProps),r=Dn(i.type,r),$h(t,e,i,r,n);case 15:return bg(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Dn(i,r),Ao(t,e),e.tag=1,rn(i)?(t=!0,Vo(e)):t=!1,ss(e,n),wg(e,i,r),_u(e,i,r,n),wu(null,e,i,!0,t,n);case 19:return Rg(t,e,n);case 22:return Tg(t,e,n)}throw Error(te(156,e.tag))};function Xg(t,e){return _m(t,e)}function s_(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function bn(t,e,n,i){return new s_(t,e,n,i)}function Id(t){return t=t.prototype,!(!t||!t.isReactComponent)}function a_(t){if(typeof t=="function")return Id(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Ju)return 11;if(t===ed)return 14}return 2}function Oi(t,e){var n=t.alternate;return n===null?(n=bn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Ro(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")Id(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case Hr:return ur(n.children,r,s,e);case Zu:a=8,r|=8;break;case Vc:return t=bn(12,n,e,r|2),t.elementType=Vc,t.lanes=s,t;case Gc:return t=bn(13,n,e,r),t.elementType=Gc,t.lanes=s,t;case Wc:return t=bn(19,n,e,r),t.elementType=Wc,t.lanes=s,t;case nm:return yl(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case em:a=10;break e;case tm:a=9;break e;case Ju:a=11;break e;case ed:a=14;break e;case Mi:a=16,i=null;break e}throw Error(te(130,t==null?t:typeof t,""))}return e=bn(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function ur(t,e,n,i){return t=bn(7,t,i,e),t.lanes=n,t}function yl(t,e,n,i){return t=bn(22,t,i,e),t.elementType=nm,t.lanes=n,t.stateNode={isHidden:!1},t}function ac(t,e,n){return t=bn(6,t,null,e),t.lanes=n,t}function oc(t,e,n){return e=bn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function o_(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Bl(0),this.expirationTimes=Bl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Bl(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Ud(t,e,n,i,r,s,a,l,c){return t=new o_(t,e,n,l,c),e===1?(e=1,s===!0&&(e|=8)):e=0,s=bn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},xd(s),t}function l_(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Br,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function qg(t){if(!t)return Vi;t=t._reactInternals;e:{if(Mr(t)!==t||t.tag!==1)throw Error(te(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(rn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(te(171))}if(t.tag===1){var n=t.type;if(rn(n))return qm(t,n,e)}return e}function Yg(t,e,n,i,r,s,a,l,c){return t=Ud(n,i,!0,t,r,s,a,l,c),t.context=qg(null),n=t.current,i=Kt(),r=Fi(n),s=ui(i,r),s.callback=e??null,Ui(n,s,r),t.current.lanes=r,wa(t,r,i),sn(t,i),t}function Sl(t,e,n,i){var r=e.current,s=Kt(),a=Fi(r);return n=qg(n),e.context===null?e.context=n:e.pendingContext=n,e=ui(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Ui(r,e,a),t!==null&&(zn(t,r,a,s),Eo(t,r,a)),a}function nl(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function cf(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function kd(t,e){cf(t,e),(t=t.alternate)&&cf(t,e)}function c_(){return null}var Kg=typeof reportError=="function"?reportError:function(t){console.error(t)};function Fd(t){this._internalRoot=t}wl.prototype.render=Fd.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(te(409));Sl(t,e,null,null)};wl.prototype.unmount=Fd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;xr(function(){Sl(null,t,null,null)}),e[hi]=null}};function wl(t){this._internalRoot=t}wl.prototype.unstable_scheduleHydration=function(t){if(t){var e=Tm();t={blockedOn:null,target:t,priority:e};for(var n=0;n<bi.length&&e!==0&&e<bi[n].priority;n++);bi.splice(n,0,t),n===0&&Cm(t)}};function Od(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Ml(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function uf(){}function u_(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=nl(a);s.call(u)}}var a=Yg(e,i,t,0,null,!1,!1,"",uf);return t._reactRootContainer=a,t[hi]=a.current,ua(t.nodeType===8?t.parentNode:t),xr(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var l=i;i=function(){var u=nl(c);l.call(u)}}var c=Ud(t,0,!1,null,null,!1,!1,"",uf);return t._reactRootContainer=c,t[hi]=c.current,ua(t.nodeType===8?t.parentNode:t),xr(function(){Sl(e,c,n,i)}),c}function El(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var l=r;r=function(){var c=nl(a);l.call(c)}}Sl(e,a,t,r)}else a=u_(n,e,t,r,i);return nl(a)}Em=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Vs(e.pendingLanes);n!==0&&(id(e,n|1),sn(e,gt()),!(qe&6)&&(ms=gt()+500,qi()))}break;case 13:xr(function(){var i=fi(t,1);if(i!==null){var r=Kt();zn(i,t,1,r)}}),kd(t,1)}};rd=function(t){if(t.tag===13){var e=fi(t,134217728);if(e!==null){var n=Kt();zn(e,t,134217728,n)}kd(t,134217728)}};bm=function(t){if(t.tag===13){var e=Fi(t),n=fi(t,e);if(n!==null){var i=Kt();zn(n,t,e,i)}kd(t,e)}};Tm=function(){return Ke};Am=function(t,e){var n=Ke;try{return Ke=t,e()}finally{Ke=n}};tu=function(t,e,n){switch(e){case"input":if(Yc(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=pl(i);if(!r)throw Error(te(90));rm(i),Yc(i,r)}}}break;case"textarea":am(t,n);break;case"select":e=n.value,e!=null&&ts(t,!!n.multiple,e,!1)}};fm=Pd;pm=xr;var d_={usingClientEntryPoint:!1,Events:[Ea,Xr,pl,dm,hm,Pd]},Is={findFiberByHostInstance:ar,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},h_={bundleType:Is.bundleType,version:Is.version,rendererPackageName:Is.rendererPackageName,rendererConfig:Is.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:gi.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=vm(t),t===null?null:t.stateNode},findFiberByHostInstance:Is.findFiberByHostInstance||c_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var qa=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!qa.isDisabled&&qa.supportsFiber)try{ul=qa.inject(h_),$n=qa}catch{}}vn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=d_;vn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Od(e))throw Error(te(200));return l_(t,e,null,n)};vn.createRoot=function(t,e){if(!Od(t))throw Error(te(299));var n=!1,i="",r=Kg;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Ud(t,1,!1,null,null,n,!1,i,r),t[hi]=e.current,ua(t.nodeType===8?t.parentNode:t),new Fd(e)};vn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(te(188)):(t=Object.keys(t).join(","),Error(te(268,t)));return t=vm(e),t=t===null?null:t.stateNode,t};vn.flushSync=function(t){return xr(t)};vn.hydrate=function(t,e,n){if(!Ml(e))throw Error(te(200));return El(null,t,e,!0,n)};vn.hydrateRoot=function(t,e,n){if(!Od(t))throw Error(te(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=Kg;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=Yg(e,null,t,1,n??null,r,!1,s,a),t[hi]=e.current,ua(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new wl(e)};vn.render=function(t,e,n){if(!Ml(e))throw Error(te(200));return El(null,t,e,!1,n)};vn.unmountComponentAtNode=function(t){if(!Ml(t))throw Error(te(40));return t._reactRootContainer?(xr(function(){El(null,null,t,!1,function(){t._reactRootContainer=null,t[hi]=null})}),!0):!1};vn.unstable_batchedUpdates=Pd;vn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Ml(n))throw Error(te(200));if(t==null||t._reactInternals===void 0)throw Error(te(38));return El(t,e,n,!1,i)};vn.version="18.3.1-next-f1338f8080-20240426";function $g(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE($g)}catch(t){console.error(t)}}$g(),$p.exports=vn;var f_=$p.exports,df=f_;Bc.createRoot=df.createRoot,Bc.hydrateRoot=df.hydrateRoot;const tn={company:{phone:"+91 98765 43210",displayPhone:"+91 98765 43210",email:"contact@craftwelinteriors.com",whatsappNumber:"919876543210",fullAddress:"Craftwel Design Studio, Suite 402, Grand Horizon Corridor, MG Road, Kochi, Kerala 682016, India",workingHours:"Monday – Saturday: 9:00 AM – 7:00 PM (Sunday by Appointment)",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125745.74828113645!2d76.22391065111162!3d9.982670783063595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d514abec6bf%3A0xbd582c10b86527ac!2sKochi%2C%20Kerala!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",socials:{instagram:"https://instagram.com/craftwelinteriors",facebook:"https://facebook.com/craftwelinteriors",twitter:"https://twitter.com/craftwelinteriors"}},services:[{id:"living-space",number:"01",title:"Living Space",shortDescription:"Experience the perfect harmony of comfort and luxury with premium materials, elegant furniture, and thoughtful detailing.",fullDescription:"Experience the perfect harmony of comfort and luxury with Craftwel Interiors. Our living space designs focus on creating timeless elegance through premium materials, elegant furniture, and thoughtful detailing. Whether you prefer a modern, classic, or minimalist style, we bring your vision to life with warmth and sophistication.",icon:"bi-tv",image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",features:["Architectural false ceiling with recessed and circadian cove lighting","Custom media consoles, acoustic wooden slats, and stone fireplace hearths","Handcrafted sectionals, accent recliners, and bespoke coffee tables","Curated soft furnishings, sheer draperies, and tactile rugs"],idealFor:"Villas, Luxury Apartments, Duplex Living Lounges"},{id:"kitchen-space",number:"02",title:"Kitchen Space",shortDescription:"Innovative modular kitchen designs pairing smart layouts, durable materials, and contemporary finishes.",fullDescription:"The kitchen is the heart of every home, and we believe it should be both beautiful and practical. Craftwel Interiors specializes in creating innovative kitchen designs that offer comfort, convenience, and contemporary appeal. With smart layouts, durable materials, and elegant finishes, we turn your kitchen into a space you’ll love to cook, dine, and connect in.",icon:"bi-cup-hot",image:"https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=85",features:["Scratch-resistant acrylic, nano-lacquer, and marine-grade laminate carcasses","Ergonomic German soft-close drawers and motorized lift-up pantry units","Durable quartz and Dekton seamless countertops","Concealed appliance garages and zoned under-cabinet task lighting"],idealFor:"Home Chefs, Modular Kitchen Remodels, New Homes"},{id:"bed-room",number:"03",title:"Bed Room",shortDescription:"Modern, warm, and inviting bedroom sanctuaries balancing smart space utilization with aesthetic charm.",fullDescription:"Your bedroom is where your day begins and ends — it should feel warm, inviting, and beautifully designed. At Craftwel Interiors, we craft modern bedroom interiors that balance functionality with aesthetic charm. With smart space utilization, creative layouts, and premium materials, we turn your bedroom into a cozy sanctuary that complements your lifestyle and enhances everyday comfort.",icon:"bi-moon-stars",image:"https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=85",features:["Custom king-size upholstered bed frames and cushioned headboard walls","Floor-to-ceiling modular wardrobes with sensor LED profiles","Integrated floating dressing vanities with backlit mirrors","Acoustic wall paneling and customized motorized blackout curtains"],idealFor:"Master Bedrooms, Guest Suites, Penthouse Sanctuaries"},{id:"dining-space",number:"04",title:"Dining Space",shortDescription:"Perfect balance of elegance and practicality with modern furnishings, fine materials, and smart lighting.",fullDescription:"At Craftwel Interiors, we believe dining spaces should be both stylish and comfortable. Our designs focus on creating a perfect balance of elegance and practicality, using modern furnishings, fine materials, and smart lighting to enhance every dining experience. Whether it’s a cozy family meal or a grand gathering, we bring sophistication to every table.",icon:"bi-egg-fried",image:"https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=85",features:["Statement dining tables with Italian marble or solid wood surfaces","Custom credenzas, crockery units, and bar counters with fluted glass","Sculptural pendant lighting and dimmer-controlled warm ambience","Comfortable ergonomic dining chairs with stain-resistant upholstery"],idealFor:"Family Dining Suites, Open-Concept Living-Dining Spaces"},{id:"kids-space",number:"05",title:"Kids Space",shortDescription:"Vibrant, creative, and functional spaces designed to spark imagination, energy, and comfort as children grow.",fullDescription:"A child’s room should be full of energy, imagination, and happiness. Craftwel Interiors creates vibrant and functional kids’ spaces designed to spark creativity and comfort. From themed décor and bright hues to practical layouts, we design rooms that evolve with your child’s dreams and personality.",icon:"bi-controller",image:"https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=85",features:["Safe, non-toxic materials with rounded ergonomic edges","Smart study desks with modular book ledges and magnetic pinboards","Creative bunk beds, themed feature walls, and playful storage trunks","Adaptive designs that easily transition from toddler to teen years"],idealFor:"Toddlers, Kids' Playrooms, Teen Study Bedrooms"},{id:"3d-works",number:"06",title:"3D Works & Visualization",shortDescription:"Stunning, lifelike 3D interior renderings and virtual walkthroughs that bring your dream space to life before execution.",fullDescription:"Our 3D interior designs turn imagination into reality. We create stunning, lifelike renderings and virtual walkthroughs that let you explore your space, evaluate lighting and textures, and make informed design choices with complete confidence before site execution begins.",icon:"bi-box",image:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",features:["Hyper-realistic 4K renders showcasing exact materials and finishes","360-degree interactive panoramic virtual tours","Accurate daylight and artificial lighting simulations","Detailed 2D working drawings and MEP blueprints"],idealFor:"All Homeowners, NRIs, Architects, Remodeling Clients"},{id:"all-inclusive-interiors",number:"07",title:"All-Inclusive Luxury Turnkey (45 Days)",shortDescription:"Complete turnkey solution covering false ceilings, premium painting, wallpapers, stylish curtains, and electrical works.",fullDescription:"Transform your home into a masterpiece of comfort and elegance. From ceilings to curtains, we craft every detail with perfection — ensuring stunning interiors delivered within 45 days with zero hassle and absolute precision.",icon:"bi-shield-check",image:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85",features:["Guaranteed 45-day turnkey project completion","Single-point coordination covering false ceilings, painting, curtains & electricals","Fixed transparent pricing with zero surprise charges","Strict site supervision and rigorous multi-stage quality checks"],idealFor:"Busy Professionals, NRIs, Apartment Handover Clients"},{id:"commercial-interiors",number:"08",title:"Commercial & Office Interiors",shortDescription:"Bespoke corporate offices, executive suites, and boutique commercial venues designed for prestige and productivity.",fullDescription:"From high-performing tech hubs and executive boardrooms to boutique retail flagships in Kochi and across Kerala, we craft commercial interiors that embody brand identity, foster collaboration, and leave an indelible impression.",icon:"bi-briefcase",image:"https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85",features:["Executive cabins, modern conference rooms, and collaborative workstations","Commercial-grade acoustic wall treatments and wire management","Reception lobbies, lounge breakout areas, and boutique retail styling","Strict adherence to fire, safety, and commercial ergonomic standards"],idealFor:"Tech Startups, Corporate HQs, Medical Clinics, Retail Boutiques"}],projects:[{id:"panampilly-nagar-penthouse",title:"The Panampilly Penthouse",category:"luxury-villas",categoryLabel:"Luxury Villas & Penthouses",location:"Panampilly Nagar, Kochi",year:"2025",area:"5,400 Sq. Ft.",duration:"45 Days Execution",clientType:"NRI Business Leader",coverImage:"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85",gallery:["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85"],shortDesc:"A multi-level sky penthouse in Panampilly Nagar blending warm travertine, ambient cove lighting, and bespoke woodwork.",concept:"Harmonizing contemporary Kerala architectural lines with European comfort, creating an airy urban sanctuary.",scope:["All-Inclusive Turnkey Interiors","Custom Modular Kitchen","False Ceiling & Lighting Choreography","Italian Marble Flooring"],materials:["Smoked Oak","Bespoke Brass Inlays","Roman Travertine","Custom Sheers"]},{id:"vyttila-waterfront-residence",title:"Villa Serenità Waterfront",category:"luxury-villas",categoryLabel:"Luxury Villas",location:"Vyttila Waterfront, Kochi",year:"2024",area:"7,800 Sq. Ft.",duration:"Turnkey Handover",clientType:"Executive Family",coverImage:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",gallery:["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1400&q=85"],shortDesc:"An expansive private waterfront villa featuring open-concept dining, timber acoustic ceilings, and seamless lake vistas.",concept:"Tropical modernism tailored for Kochi climate, pairing organic teak textures with clean geometric false ceilings.",scope:["Turnkey Architecture & Interiors","Modular Kitchen","Curtain Styling","Complete Painting & Wallpapers"],materials:["Natural Limestone","Teak Battens","Raw Linen Drapery","Frosted Fluted Glass"]},{id:"solaris-kakkanad-apartment",title:"Solaris SmartCity Apartment",category:"modern-apartments",categoryLabel:"Modern Apartments",location:"Kakkanad, Kochi",year:"2025",area:"2,400 Sq. Ft.",duration:"45 Days Guaranteed",clientType:"Tech Professional",coverImage:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85",gallery:["https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=85"],shortDesc:"A modern 3BHK apartment in Kakkanad featuring handleless modular cabinetry, false ceilings, and warm neutral tones.",concept:"Smart space maximization designed for easy daily living with intelligent storage and soothing recessed LED ambiance.",scope:["3BHK All-Inclusive Package","Living & Dining Decor","Master Bedroom Wardrobes","Electrical & Curtains"],materials:["Warm Ivory Acrylic","Smoked Walnut","Brushed Gold Handles","Textured Wallpaper"]},{id:"marine-drive-culinary-studio",title:"Marine Drive Culinary Studio",category:"modular-kitchens",categoryLabel:"Modular Kitchens",location:"Marine Drive, Kochi",year:"2024",area:"480 Sq. Ft.",duration:"30 Days",clientType:"Gourmet Homeowner",coverImage:"https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&q=85",gallery:["https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1400&q=85"],shortDesc:"A seamless modular kitchen with quartz waterfall counter, Blum soft-close mechanics, and integrated pantry.",concept:"Effortless ergonomics combined with durable quartz surfaces and concealed appliance garages.",scope:["Full Modular Execution","Granite & Quartz Installation","Under-Cabinet Lighting"],materials:["Pure White Quartz","Charcoal Anti-fingerprint Acrylic","Oak Tambour Panel"]},{id:"aluwa-riverside-living-suite",title:"Aluva Riverside Living Suite",category:"living-spaces",categoryLabel:"Living Spaces",location:"Aluva, Kochi",year:"2025",area:"1,100 Sq. Ft.",duration:"45 Days",clientType:"Physician & Professor",coverImage:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",gallery:["https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85"],shortDesc:"A warm and inviting living hall featuring custom acoustic wooden wall panels, false ceiling, and bespoke seating.",concept:"Creating a welcoming family gathering hub where lighting, wall textures, and seating work in complete harmony.",scope:["False Ceiling & Electricals","Acoustic TV Feature Wall","Custom L-shape Sofa","Curtains"],materials:["Smoked Oak Slats","Warm Emulsion","Belgian Linen Upholstery","Brass Profiles"]},{id:"chilavannoor-master-sanctuary",title:"Chilavannoor Master Sanctuary",category:"bedroom-interiors",categoryLabel:"Bedroom Interiors",location:"Chilavannoor, Kochi",year:"2024",area:"850 Sq. Ft.",duration:"45 Days",clientType:"Architect & Partner",coverImage:"https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85",gallery:["https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?auto=format&fit=crop&w=1400&q=85"],shortDesc:"A restorative master bedroom retreat with floor-to-ceiling wardrobe, cushioned wall headboard, and cove illumination.",concept:"Restful tranquility blending soft acoustic fabrics with warm diffused LED lighting for deep relaxation.",scope:["Complete Bedroom Turnkey","Wardrobe with Sensor Lights","Dressing Vanity","Motorized Curtains"],materials:["Textured Bouclé Headboard","Smoked Glass Wardrobe","Warm Teak Laminate"]}],processSteps:[{step:"01",title:"Consultation & Vision Alignment",subtitle:"Understanding Your Space & Lifestyle",description:"We begin with an in-depth consultation to understand your unique lifestyle, spatial needs, design preferences, and budget goals.",deliverables:["Space walkthrough & lifestyle assessment","Budget feasibility guidance","Initial scope outline"],duration:"Day 1 – 3",icon:"bi-chat-square-quote"},{step:"02",title:"Concept & Spatial Planning",subtitle:"Layouts & Circulation Flow",description:"Our designers craft tailored 2D ergonomic floor layouts and functional circulation plans to maximize every square foot of your space.",deliverables:["2D floor plans & furniture layouts","Color & material moodboards","False ceiling & electrical layout"],duration:"Day 4 – 10",icon:"bi-compass"},{step:"03",title:"3D Visualization & VR Walkthrough",subtitle:"See Before You Build",description:"Explore your space before execution begins with lifelike 3D renderings showcasing exact colors, lighting, textures, and custom woodwork.",deliverables:["Photorealistic 3D interior renders","Virtual spatial walkthrough","Detailed material approvals"],duration:"Day 11 – 18",icon:"bi-box"},{step:"04",title:"Factory Crafting & Material Precision",subtitle:"Master Joinery & Assembly",description:"Modular carcasses, wardrobe modules, and custom furniture are precision-machined in our advanced manufacturing facility under strict QA.",deliverables:["Factory quality audit","Material verification","Transparent milestone schedule"],duration:"Day 19 – 32",icon:"bi-gear"},{step:"05",title:"On-Site Installation & Finishing",subtitle:"False Ceiling, Painting & Curtains",description:"Our certified installation teams execute civil alterations, false ceilings, electrical fixtures, premium painting, and stylish curtains.",deliverables:["On-site supervisor oversight","Dust-controlled installation","Weekly client progress updates"],duration:"Day 33 – 42",icon:"bi-hammer"},{step:"06",title:"Turnkey Handover in 45 Days",subtitle:"Move-In Ready Perfection",description:"Complete professional cleaning, final quality certification, and celebratory key handover — guaranteed within 45 days.",deliverables:["Move-in ready home","Comprehensive warranty package","Post-handover maintenance support"],duration:"Day 45",icon:"bi-key"}],testimonials:[{id:1,name:"Nabeel",designation:"Homeowner",projectType:"Full Home Interior Solution",location:"Kochi, Kerala",rating:5,review:"We are extremely happy with the work done by Craftwel Interiors. The team was friendly, attentive, and committed to delivering high-quality results. They turned our ideas into a practical and stylish space that we truly love.",avatar:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"},{id:2,name:"Biju & Reena",designation:"3BHK Apartment Owners",projectType:"All-Inclusive Luxury Turnkey (45 Days)",location:"Kakkanad, Kochi",rating:5,review:"Craftwel delivered on their 45-day promise! The false ceiling with warm cove lighting, modular kitchen, and stylish curtains transformed our Kakkanad flat into a luxury home. Transparent pricing with zero surprise costs.",avatar:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"},{id:3,name:"Dr. Arun Kumar",designation:"Villa Owner",projectType:"3D Design & Villa Interior",location:"Panampilly Nagar, Kochi",rating:5,review:"Their 3D design works gave us an exact photorealistic preview of our living and dining space. What we saw in the 3D walkthrough was what got built on-site. The best interior design firm in Ernakulam.",avatar:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"},{id:4,name:"Faisal & Jasmine",designation:"NRI Homeowners",projectType:"Turnkey Residential Interior",location:"Aluva, Kochi",rating:5,review:"Being based in Dubai, managing a home interior in Kerala seemed daunting until we found Craftwel. They shared weekly photo updates and delivered the complete turnkey interior on schedule. Highly recommended!",avatar:"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"}],team:[{name:"Ar. Rahul Varma",role:"Principal Architect & Design Director",bio:"Master of Architecture with 14+ years spearheading luxury residential villas and bespoke turnkey spaces.",image:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"},{name:"Sneha Menon",role:"Lead Interior Designer",bio:"Specializing in modular kitchen layouts, tactile materials, and contemporary living spaces with refined elegance.",image:"https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80"},{name:"Arjun Nair",role:"3D Visualization & BIM Lead",bio:"Expert in photorealistic 4K architectural renderings, lighting simulation, and virtual spatial walkthroughs.",image:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"},{name:"Kavya Pillai",role:"Senior Project Execution Manager",bio:"Oversees site civil works, quality assurance milestones, and ensures our guaranteed 45-day turnkey delivery.",image:"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80"}],faqs:[{q:"What types of projects do you handle?",a:"We specialize in residential and commercial interiors, including luxury homes, apartments, offices, and boutique commercial spaces. Each project is customized to meet the client’s vision, lifestyle, and functional needs."},{q:"How long does a typical interior design project take?",a:"Our All-Inclusive Luxury Interior packages are delivered within 45 days. For larger bespoke residential villas or comprehensive architectural remodels, projects typically take 3 to 6 months depending on scale and complexity. We provide a detailed schedule during the initial consultation to ensure transparency."},{q:"Do you provide end-to-end services?",a:"Yes! We offer complete interior solutions, including conceptual design, space planning, material selection, furniture design, lighting, false ceilings, premium painting, stylish curtains, project management, and installation. Our goal is to provide a seamless and stress-free experience."},{q:"How do you ensure quality in your designs?",a:"Quality is our top priority. We work with trusted artisans, suppliers, and top hardware brands, maintaining rigorous checks throughout every stage. From selecting premium materials to overseeing installation, we ensure each space reflects luxury, durability, and meticulous craftsmanship."},{q:"Can we view 3D renders before work starts?",a:"Absolutely! Our 3D interior design and visualization services turn imagination into reality with lifelike 3D renderings and walkthroughs, allowing you to explore your space and make informed design choices before on-site work begins."}],pillars:[{icon:"bi-stopwatch",title:"45-Day Delivery Promise",desc:"From ceilings to curtains, we craft every detail with perfection — ensuring stunning turnkey interiors delivered within 45 days."},{icon:"bi-award",title:"Over 10 Years of Excellence",desc:"A proven track record of delivering bespoke residential and commercial spaces across Kochi and Kerala."},{icon:"bi-box",title:"Photorealistic 3D Renders",desc:"Explore your space before construction begins with lifelike 3D virtual walkthroughs and lighting simulations."},{icon:"bi-shield-check",title:"All-Inclusive Turnkey Execution",desc:"False ceilings, premium painting, designer wallpapers, stylish curtains, and electrical works under one roof."},{icon:"bi-cash-coin",title:"Transparent Fixed Pricing",desc:"Clear itemized estimates with 2BHK packages from ₹6.5 Lakhs and 3BHK from ₹8.5 Lakhs with zero hidden surprises."},{icon:"bi-geo-alt",title:"Rooted in Kerala",desc:"Based in Vyttila, Kochi — blending rich local architectural insights with international luxury design standards."}]};function p_({currentPage:t,onNavigate:e}){const[n,i]=Be.useState(!1),[r,s]=Be.useState(!1);Be.useEffect(()=>{const l=()=>{window.scrollY>30?i(!0):i(!1)};return window.addEventListener("scroll",l,{passive:!0}),l(),()=>window.removeEventListener("scroll",l)},[]);const a=[{id:"home",label:"Home"},{id:"about",label:"About"},{id:"services",label:"Services"},{id:"projects",label:"Portfolio"},{id:"process",label:"Process"},{id:"contact",label:"Contact"}];return o.jsxs(o.Fragment,{children:[o.jsx("header",{className:"cw-floating-nav-wrapper",children:o.jsxs("nav",{className:`cw-floating-pill-nav ${n?"scrolled":""}`,children:[o.jsxs("button",{onClick:()=>e("home"),className:"cw-pill-brand","aria-label":"Craftwel Interiors Home",children:[o.jsx("div",{className:"cw-brand-symbol fw-bold",style:{backgroundColor:"var(--cw-brand-amber)",color:"var(--cw-brand-teal-dark)",fontSize:"0.82rem",letterSpacing:"-0.02em"},children:"CW"}),o.jsxs("div",{className:"d-flex flex-column text-start ps-1",children:[o.jsx("span",{className:"cw-brand-text",style:{fontSize:"1.15rem",letterSpacing:"0.08em",lineHeight:"1.1"},children:"CRAFTWEL"}),o.jsx("span",{style:{fontSize:"0.55rem",letterSpacing:"0.24em",color:"var(--cw-text-muted)",textTransform:"uppercase",fontWeight:600},children:"INTERIORS"})]})]}),o.jsx("div",{className:"d-none d-lg-flex align-items-center",children:o.jsx("ul",{className:"cw-pill-nav-links",children:a.map(l=>o.jsx("li",{children:o.jsx("button",{onClick:()=>e(l.id),className:`cw-pill-nav-btn ${t===l.id?"active":""}`,children:l.label})},l.id))})}),o.jsxs("div",{className:"d-flex align-items-center gap-2",children:[o.jsxs("button",{onClick:()=>e("consultation"),className:"cw-pill-cta-btn",children:[o.jsx("span",{children:"Book Consultation"}),o.jsx("i",{className:"bi bi-arrow-up-right"})]}),o.jsx("button",{onClick:()=>s(!0),className:"d-lg-none btn btn-sm rounded-circle p-2 ms-1 border-0 d-flex align-items-center justify-content-center",style:{width:38,height:38,backgroundColor:"rgba(37, 35, 33, 0.08)"},"aria-label":"Open navigation menu",children:o.jsx("i",{className:"bi bi-list fs-5 text-dark"})})]})]})}),r&&o.jsx("div",{className:"cw-drawer-backdrop",onClick:()=>s(!1)}),o.jsxs("div",{className:`cw-offcanvas-drawer ${r?"open":""}`,children:[o.jsxs("div",{className:"d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom border-secondary",children:[o.jsxs("div",{className:"d-flex align-items-center gap-2",children:[o.jsx("span",{style:{display:"inline-flex",alignItems:"center",justifyContent:"center",width:28,height:28,borderRadius:"8px",background:"#F9AD66",color:"#10434F",fontWeight:800,fontSize:"0.78rem",letterSpacing:"0.04em"},children:"CW"}),o.jsx("span",{className:"cw-brand-text text-white",style:{fontSize:"1.05rem",letterSpacing:"0.14em"},children:"CRAFTWEL"})]}),o.jsx("button",{onClick:()=>s(!1),className:"btn-close btn-close-white","aria-label":"Close"})]}),o.jsx("ul",{className:"list-unstyled mb-4",children:a.map(l=>o.jsx("li",{className:"mb-2",children:o.jsxs("button",{onClick:()=>{e(l.id),s(!1)},className:`w-100 text-start bg-transparent border-0 text-white py-2 d-flex justify-content-between align-items-center ${t===l.id?"fw-bold text-warning":""}`,style:{fontSize:"1.1rem",letterSpacing:"0.04em"},children:[o.jsx("span",{children:l.label}),t===l.id&&o.jsx("i",{className:"bi bi-arrow-right text-warning"})]})},l.id))}),o.jsxs("button",{onClick:()=>{e("consultation"),s(!1)},className:"cw-pill-cta-btn w-100 justify-content-center py-3 mb-4",children:[o.jsx("span",{children:"Book Consultation"}),o.jsx("i",{className:"bi bi-arrow-up-right ms-1"})]}),o.jsxs("div",{className:"border-top border-secondary pt-3 mt-4 small text-secondary",children:[o.jsx("div",{className:"text-uppercase text-muted mb-1",style:{fontSize:"0.7rem"},children:"Direct Line"}),o.jsx("a",{href:`tel:${tn.company.phone.replace(/[^0-9+]/g,"")}`,className:"text-white d-block mb-1",children:tn.company.displayPhone}),o.jsx("a",{href:`mailto:${tn.company.email}`,className:"text-secondary d-block",children:tn.company.email})]})]})]})}function m_({onNavigate:t}){const{company:e}=tn;return o.jsx("footer",{className:"cw-footer",style:{backgroundColor:"#0D141C",color:"var(--cw-text-light-muted)",padding:"6rem 0 2rem",borderTop:"1px solid rgba(255, 255, 255, 0.08)"},children:o.jsxs("div",{className:"container",children:[o.jsxs("div",{className:"row g-5",children:[o.jsxs("div",{className:"col-lg-4",children:[o.jsxs("div",{className:"d-flex align-items-center gap-2 mb-3",children:[o.jsx("div",{className:"d-flex align-items-center justify-content-center rounded-circle fw-bold",style:{width:36,height:36,backgroundColor:"var(--cw-brand-amber)",color:"var(--cw-brand-teal-dark)",fontSize:"0.85rem"},children:"CW"}),o.jsxs("div",{className:"d-flex flex-column text-start",children:[o.jsx("span",{className:"text-white fw-bold",style:{fontSize:"1.2rem",letterSpacing:"0.08em",lineHeight:"1.1"},children:"CRAFTWEL"}),o.jsx("span",{style:{fontSize:"0.55rem",letterSpacing:"0.24em",color:"var(--cw-brand-amber)",textTransform:"uppercase",fontWeight:600},children:"INTERIORS"})]})]}),o.jsx("p",{className:"text-secondary small mb-4",style:{lineHeight:"1.8"},children:"Craftwel Interiors is a premier luxury interior design firm based in Kochi, Kerala. From ceilings to curtains, we craft every detail with perfection — ensuring stunning interiors delivered within 45 days."}),o.jsxs("div",{className:"d-flex gap-2 mt-3",children:[o.jsx("a",{href:e.socials.instagram,target:"_blank",rel:"noopener noreferrer",className:"btn btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center text-white border-secondary",style:{width:40,height:40},children:o.jsx("i",{className:"bi bi-instagram"})}),o.jsx("a",{href:e.socials.facebook,target:"_blank",rel:"noopener noreferrer",className:"btn btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center text-white border-secondary",style:{width:40,height:40},children:o.jsx("i",{className:"bi bi-facebook"})}),o.jsx("a",{href:e.socials.twitter,target:"_blank",rel:"noopener noreferrer",className:"btn btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center text-white border-secondary",style:{width:40,height:40},children:o.jsx("i",{className:"bi bi-twitter-x"})}),o.jsx("a",{href:`https://wa.me/${e.whatsappNumber}`,target:"_blank",rel:"noopener noreferrer",className:"btn btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center text-white border-secondary",style:{width:40,height:40},children:o.jsx("i",{className:"bi bi-whatsapp"})})]})]}),o.jsxs("div",{className:"col-6 col-lg-2",children:[o.jsx("h4",{className:"font-serif fs-5 text-white mb-3",children:"Explore"}),o.jsxs("ul",{className:"list-unstyled text-secondary small",children:[o.jsx("li",{className:"mb-2",children:o.jsx("button",{onClick:()=>t("home"),className:"bg-transparent border-0 p-0 text-secondary text-start hover-warning",children:"Home"})}),o.jsx("li",{className:"mb-2",children:o.jsx("button",{onClick:()=>t("about"),className:"bg-transparent border-0 p-0 text-secondary text-start hover-warning",children:"About Us"})}),o.jsx("li",{className:"mb-2",children:o.jsx("button",{onClick:()=>t("services"),className:"bg-transparent border-0 p-0 text-secondary text-start hover-warning",children:"Our Services"})}),o.jsx("li",{className:"mb-2",children:o.jsx("button",{onClick:()=>t("projects"),className:"bg-transparent border-0 p-0 text-secondary text-start hover-warning",children:"Portfolio"})}),o.jsx("li",{className:"mb-2",children:o.jsx("button",{onClick:()=>t("process"),className:"bg-transparent border-0 p-0 text-secondary text-start hover-warning",children:"45-Day Process"})}),o.jsx("li",{className:"mb-2",children:o.jsx("button",{onClick:()=>t("consultation"),className:"bg-transparent border-0 p-0 text-secondary text-start hover-warning",children:"Consultation"})})]})]}),o.jsxs("div",{className:"col-6 col-lg-3",children:[o.jsx("h4",{className:"font-serif fs-5 text-white mb-3",children:"Our Services"}),o.jsxs("ul",{className:"list-unstyled text-secondary small",children:[o.jsx("li",{className:"mb-2",children:o.jsx("button",{onClick:()=>t("services"),className:"bg-transparent border-0 p-0 text-secondary text-start",children:"Living Space"})}),o.jsx("li",{className:"mb-2",children:o.jsx("button",{onClick:()=>t("services"),className:"bg-transparent border-0 p-0 text-secondary text-start",children:"Kitchen Space"})}),o.jsx("li",{className:"mb-2",children:o.jsx("button",{onClick:()=>t("services"),className:"bg-transparent border-0 p-0 text-secondary text-start",children:"Bed Room"})}),o.jsx("li",{className:"mb-2",children:o.jsx("button",{onClick:()=>t("services"),className:"bg-transparent border-0 p-0 text-secondary text-start",children:"Dining Space"})}),o.jsx("li",{className:"mb-2",children:o.jsx("button",{onClick:()=>t("services"),className:"bg-transparent border-0 p-0 text-secondary text-start",children:"Kids Space"})}),o.jsx("li",{className:"mb-2",children:o.jsx("button",{onClick:()=>t("services"),className:"bg-transparent border-0 p-0 text-secondary text-start",children:"3D Design Works"})})]})]}),o.jsxs("div",{className:"col-lg-3",children:[o.jsx("h4",{className:"font-serif fs-5 text-white mb-3",children:"Studio & Contact"}),o.jsxs("p",{className:"small text-secondary mb-2",children:[o.jsx("i",{className:"bi bi-geo-alt text-warning me-2"}),o.jsx("span",{children:e.fullAddress})]}),o.jsxs("p",{className:"small text-secondary mb-2",children:[o.jsx("i",{className:"bi bi-telephone text-warning me-2"}),o.jsx("a",{href:`tel:${e.phone.replace(/[^0-9+]/g,"")}`,className:"text-secondary",children:e.displayPhone})]}),o.jsxs("p",{className:"small text-secondary mb-2",children:[o.jsx("i",{className:"bi bi-envelope text-warning me-2"}),o.jsx("a",{href:`mailto:${e.email}`,className:"text-secondary",children:e.email})]}),o.jsxs("p",{className:"small text-secondary mb-3",children:[o.jsx("i",{className:"bi bi-clock text-warning me-2"}),o.jsx("span",{children:e.workingHours})]}),o.jsxs("a",{href:`https://wa.me/${e.whatsappNumber}?text=${encodeURIComponent("Hello Craftwel Interiors, I would like to enquire about your interior design services.")}`,target:"_blank",rel:"noopener noreferrer",className:"btn btn-outline-success btn-sm w-100 text-white border-success",children:[o.jsx("i",{className:"bi bi-whatsapp me-2"}),"Chat on WhatsApp"]})]})]}),o.jsxs("div",{className:"border-top border-secondary pt-4 mt-5 d-flex flex-column flex-md-row justify-content-between align-items-center small text-secondary",children:[o.jsxs("p",{className:"mb-2 mb-md-0",children:["© ",new Date().getFullYear()," CRAFTWEL INTERIORS. All Rights Reserved."]}),o.jsxs("div",{className:"d-flex gap-4",children:[o.jsx("button",{onClick:()=>t("privacy"),className:"bg-transparent border-0 p-0 text-secondary",children:"Privacy Policy"}),o.jsx("button",{onClick:()=>t("terms"),className:"bg-transparent border-0 p-0 text-secondary",children:"Terms of Service"})]})]})]})})}function g_({isOpen:t,imageUrl:e,title:n,onClose:i}){return t?o.jsx("div",{className:"cw-modal-backdrop",onClick:i,style:{zIndex:1200},children:o.jsxs("div",{className:"position-relative text-center",onClick:r=>r.stopPropagation(),style:{maxWidth:"90vw",maxHeight:"90vh"},children:[o.jsx("button",{onClick:i,className:"btn-close btn-close-white position-absolute top-0 end-0 m-3",style:{zIndex:10,padding:"0.75rem"},"aria-label":"Close"}),o.jsx("img",{src:e,alt:n||"Project preview",style:{maxWidth:"100%",maxHeight:"85vh",objectFit:"contain",boxShadow:"0 25px 50px rgba(0, 0, 0, 0.75)"}}),n&&o.jsx("p",{className:"text-white mt-3 font-serif fs-5 mb-0 text-center",children:n})]})}):null}function v_({isOpen:t,waUrl:e,onClose:n}){return t?o.jsx("div",{className:"cw-modal-backdrop",onClick:n,children:o.jsxs("div",{className:"cw-modal-dialog",onClick:i=>i.stopPropagation(),children:[o.jsxs("div",{className:"d-flex justify-content-between align-items-center border-bottom border-secondary pb-3 mb-4",children:[o.jsxs("h5",{className:"font-serif text-warning fs-4 mb-0",children:[o.jsx("i",{className:"bi bi-check-circle-fill text-success me-2"}),"Enquiry Received"]}),o.jsx("button",{type:"button",className:"btn-close btn-close-white",onClick:n,"aria-label":"Close"})]}),o.jsxs("p",{className:"mb-3",style:{lineHeight:"1.7"},children:["Thank you for reaching out to ",o.jsx("strong",{children:"Craftwel Interiors"}),". Your project brief has been logged into our design review queue."]}),o.jsx("p",{className:"small text-secondary mb-4",style:{lineHeight:"1.6"},children:"Would you like to connect immediately with our Principal Design Coordinator via WhatsApp to discuss floor plans or timelines?"}),o.jsxs("a",{href:e,target:"_blank",rel:"noopener noreferrer",className:"btn btn-success w-100 py-3 d-flex align-items-center justify-content-center gap-2 fs-6 mb-2",children:[o.jsx("i",{className:"bi bi-whatsapp fs-5"}),o.jsx("span",{children:"Continue to WhatsApp Chat"})]}),o.jsx("button",{onClick:n,className:"btn btn-outline-secondary w-100 py-2 small text-secondary border-0 mt-2",children:"Close & Return to Browsing"})]})}):null}function x_({toast:t,onClose:e}){return t?o.jsxs("div",{className:"cw-toast",children:[o.jsxs("div",{className:"d-flex align-items-center justify-content-between mb-2",children:[o.jsxs("strong",{style:{color:t.isSuccess?"var(--cw-accent-bronze)":"#DC3545",fontSize:"0.95rem"},children:[o.jsx("i",{className:`bi ${t.isSuccess?"bi-check2-circle":"bi-exclamation-triangle"} me-2`}),t.title]}),o.jsx("button",{type:"button",className:"btn-close btn-close-white",style:{fontSize:"0.65rem"},onClick:e,"aria-label":"Close"})]}),o.jsx("p",{className:"mb-0",style:{fontSize:"0.85rem",color:"var(--cw-text-light-muted)",lineHeight:"1.5"},children:t.message})]}):null}/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jd="160",__=0,hf=1,y_=2,Qg=1,S_=2,ri=3,Gi=0,an=1,Kn=2,ji=0,os=1,ff=2,pf=3,mf=4,w_=5,rr=100,M_=101,E_=102,gf=103,vf=104,b_=200,T_=201,A_=202,C_=203,Iu=204,Uu=205,N_=206,R_=207,P_=208,L_=209,D_=210,I_=211,U_=212,k_=213,F_=214,O_=0,j_=1,z_=2,il=3,B_=4,H_=5,V_=6,G_=7,Zg=0,W_=1,X_=2,zi=0,q_=1,Y_=2,K_=3,Jg=4,$_=5,Q_=6,ev=300,gs=301,vs=302,ku=303,Fu=304,bl=306,Ou=1e3,Fn=1001,ju=1002,qt=1003,xf=1004,lc=1005,Mn=1006,Z_=1007,_a=1008,Bi=1009,J_=1010,ey=1011,zd=1012,tv=1013,Ni=1014,Ri=1015,ya=1016,nv=1017,iv=1018,dr=1020,ty=1021,On=1023,ny=1024,iy=1025,hr=1026,xs=1027,ry=1028,rv=1029,sy=1030,sv=1031,av=1033,cc=33776,uc=33777,dc=33778,hc=33779,_f=35840,yf=35841,Sf=35842,wf=35843,ov=36196,Mf=37492,Ef=37496,bf=37808,Tf=37809,Af=37810,Cf=37811,Nf=37812,Rf=37813,Pf=37814,Lf=37815,Df=37816,If=37817,Uf=37818,kf=37819,Ff=37820,Of=37821,fc=36492,jf=36494,zf=36495,ay=36283,Bf=36284,Hf=36285,Vf=36286,lv=3e3,fr=3001,oy=3200,ly=3201,cv=0,cy=1,En="",Rt="srgb",mi="srgb-linear",Bd="display-p3",Tl="display-p3-linear",rl="linear",it="srgb",sl="rec709",al="p3",br=7680,Gf=519,uy=512,dy=513,hy=514,uv=515,fy=516,py=517,my=518,gy=519,Wf=35044,Xf="300 es",zu=1035,ci=2e3,ol=2001;class Ms{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pc=Math.PI/180,Bu=180/Math.PI;function Ta(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ft[t&255]+Ft[t>>8&255]+Ft[t>>16&255]+Ft[t>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[n&63|128]+Ft[n>>8&255]+"-"+Ft[n>>16&255]+Ft[n>>24&255]+Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]).toLowerCase()}function Yt(t,e,n){return Math.max(e,Math.min(n,t))}function vy(t,e){return(t%e+e)%e}function mc(t,e,n){return(1-n)*t+n*e}function qf(t){return(t&t-1)===0&&t!==0}function Hu(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Us(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Zt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}class Ge{constructor(e=0,n=0){Ge.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ze{constructor(e,n,i,r,s,a,l,c,u){ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,l,c,u)}set(e,n,i,r,s,a,l,c,u){const h=this.elements;return h[0]=e,h[1]=r,h[2]=l,h[3]=n,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],l=i[3],c=i[6],u=i[1],h=i[4],p=i[7],f=i[2],m=i[5],_=i[8],y=r[0],g=r[3],d=r[6],v=r[1],x=r[4],S=r[7],N=r[2],A=r[5],T=r[8];return s[0]=a*y+l*v+c*N,s[3]=a*g+l*x+c*A,s[6]=a*d+l*S+c*T,s[1]=u*y+h*v+p*N,s[4]=u*g+h*x+p*A,s[7]=u*d+h*S+p*T,s[2]=f*y+m*v+_*N,s[5]=f*g+m*x+_*A,s[8]=f*d+m*S+_*T,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],u=e[7],h=e[8];return n*a*h-n*l*u-i*s*h+i*l*c+r*s*u-r*a*c}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],u=e[7],h=e[8],p=h*a-l*u,f=l*c-h*s,m=u*s-a*c,_=n*p+i*f+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/_;return e[0]=p*y,e[1]=(r*u-h*i)*y,e[2]=(l*i-r*a)*y,e[3]=f*y,e[4]=(h*n-r*c)*y,e[5]=(r*s-l*n)*y,e[6]=m*y,e[7]=(i*c-u*n)*y,e[8]=(a*n-i*s)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,l){const c=Math.cos(s),u=Math.sin(s);return this.set(i*c,i*u,-i*(c*a+u*l)+a+e,-r*u,r*c,-r*(-u*a+c*l)+l+n,0,0,1),this}scale(e,n){return this.premultiply(gc.makeScale(e,n)),this}rotate(e){return this.premultiply(gc.makeRotation(-e)),this}translate(e,n){return this.premultiply(gc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const gc=new ze;function dv(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function ll(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function xy(){const t=ll("canvas");return t.style.display="block",t}const Yf={};function ta(t){t in Yf||(Yf[t]=!0,console.warn(t))}const Kf=new ze().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),$f=new ze().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ya={[mi]:{transfer:rl,primaries:sl,toReference:t=>t,fromReference:t=>t},[Rt]:{transfer:it,primaries:sl,toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[Tl]:{transfer:rl,primaries:al,toReference:t=>t.applyMatrix3($f),fromReference:t=>t.applyMatrix3(Kf)},[Bd]:{transfer:it,primaries:al,toReference:t=>t.convertSRGBToLinear().applyMatrix3($f),fromReference:t=>t.applyMatrix3(Kf).convertLinearToSRGB()}},_y=new Set([mi,Tl]),Qe={enabled:!0,_workingColorSpace:mi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!_y.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;const i=Ya[e].toReference,r=Ya[n].fromReference;return r(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return Ya[t].primaries},getTransfer:function(t){return t===En?rl:Ya[t].transfer}};function ls(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function vc(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Tr;class hv{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Tr===void 0&&(Tr=ll("canvas")),Tr.width=e.width,Tr.height=e.height;const i=Tr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Tr}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=ll("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ls(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ls(n[i]/255)*255):n[i]=ls(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let yy=0;class fv{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yy++}),this.uuid=Ta(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?s.push(xc(r[a].image)):s.push(xc(r[a]))}else s=xc(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function xc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?hv.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Sy=0;class pn extends Ms{constructor(e=pn.DEFAULT_IMAGE,n=pn.DEFAULT_MAPPING,i=Fn,r=Fn,s=Mn,a=_a,l=On,c=Bi,u=pn.DEFAULT_ANISOTROPY,h=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sy++}),this.uuid=Ta(),this.name="",this.source=new fv(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(ta("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===fr?Rt:En),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ev)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ou:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case ju:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ou:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case ju:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ta("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Rt?fr:lv}set encoding(e){ta("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===fr?Rt:En}}pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=ev;pn.DEFAULT_ANISOTROPY=1;class at{constructor(e=0,n=0,i=0,r=1){at.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const c=e.elements,u=c[0],h=c[4],p=c[8],f=c[1],m=c[5],_=c[9],y=c[2],g=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(p-y)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+y)<.1&&Math.abs(_+g)<.1&&Math.abs(u+m+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const x=(u+1)/2,S=(m+1)/2,N=(d+1)/2,A=(h+f)/4,T=(p+y)/4,L=(_+g)/4;return x>S&&x>N?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=A/i,s=T/i):S>N?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=A/r,s=L/r):N<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(N),i=T/s,r=L/s),this.set(i,r,s,n),this}let v=Math.sqrt((g-_)*(g-_)+(p-y)*(p-y)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-_)/v,this.y=(p-y)/v,this.z=(f-h)/v,this.w=Math.acos((u+m+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wy extends Ms{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new at(0,0,e,n),this.scissorTest=!1,this.viewport=new at(0,0,e,n);const r={width:e,height:n,depth:1};i.encoding!==void 0&&(ta("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===fr?Rt:En),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new pn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,n,i=1){(this.width!==e||this.height!==n||this.depth!==i)&&(this.width=e,this.height=n,this.depth=i,this.texture.image.width=e,this.texture.image.height=n,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new fv(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _r extends wy{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class pv extends pn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=qt,this.minFilter=qt,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class My extends pn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=qt,this.minFilter=qt,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Aa{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,l){let c=i[r+0],u=i[r+1],h=i[r+2],p=i[r+3];const f=s[a+0],m=s[a+1],_=s[a+2],y=s[a+3];if(l===0){e[n+0]=c,e[n+1]=u,e[n+2]=h,e[n+3]=p;return}if(l===1){e[n+0]=f,e[n+1]=m,e[n+2]=_,e[n+3]=y;return}if(p!==y||c!==f||u!==m||h!==_){let g=1-l;const d=c*f+u*m+h*_+p*y,v=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){const N=Math.sqrt(x),A=Math.atan2(N,d*v);g=Math.sin(g*A)/N,l=Math.sin(l*A)/N}const S=l*v;if(c=c*g+f*S,u=u*g+m*S,h=h*g+_*S,p=p*g+y*S,g===1-l){const N=1/Math.sqrt(c*c+u*u+h*h+p*p);c*=N,u*=N,h*=N,p*=N}}e[n]=c,e[n+1]=u,e[n+2]=h,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,r,s,a){const l=i[r],c=i[r+1],u=i[r+2],h=i[r+3],p=s[a],f=s[a+1],m=s[a+2],_=s[a+3];return e[n]=l*_+h*p+c*m-u*f,e[n+1]=c*_+h*f+u*p-l*m,e[n+2]=u*_+h*m+l*f-c*p,e[n+3]=h*_-l*p-c*f-u*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,l=Math.cos,c=Math.sin,u=l(i/2),h=l(r/2),p=l(s/2),f=c(i/2),m=c(r/2),_=c(s/2);switch(a){case"XYZ":this._x=f*h*p+u*m*_,this._y=u*m*p-f*h*_,this._z=u*h*_+f*m*p,this._w=u*h*p-f*m*_;break;case"YXZ":this._x=f*h*p+u*m*_,this._y=u*m*p-f*h*_,this._z=u*h*_-f*m*p,this._w=u*h*p+f*m*_;break;case"ZXY":this._x=f*h*p-u*m*_,this._y=u*m*p+f*h*_,this._z=u*h*_+f*m*p,this._w=u*h*p-f*m*_;break;case"ZYX":this._x=f*h*p-u*m*_,this._y=u*m*p+f*h*_,this._z=u*h*_-f*m*p,this._w=u*h*p+f*m*_;break;case"YZX":this._x=f*h*p+u*m*_,this._y=u*m*p+f*h*_,this._z=u*h*_-f*m*p,this._w=u*h*p-f*m*_;break;case"XZY":this._x=f*h*p-u*m*_,this._y=u*m*p-f*h*_,this._z=u*h*_+f*m*p,this._w=u*h*p+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],l=n[5],c=n[9],u=n[2],h=n[6],p=n[10],f=i+l+p;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(s-u)*m,this._z=(a-r)*m}else if(i>l&&i>p){const m=2*Math.sqrt(1+i-l-p);this._w=(h-c)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+u)/m}else if(l>p){const m=2*Math.sqrt(1+l-i-p);this._w=(s-u)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(c+h)/m}else{const m=2*Math.sqrt(1+p-i-l);this._w=(a-r)/m,this._x=(s+u)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Yt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,l=n._x,c=n._y,u=n._z,h=n._w;return this._x=i*h+a*l+r*u-s*c,this._y=r*h+a*c+s*l-i*u,this._z=s*h+a*u+i*c-r*l,this._w=a*h-i*l-r*c-s*u,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let l=a*e._w+i*e._x+r*e._y+s*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const c=1-l*l;if(c<=Number.EPSILON){const m=1-n;return this._w=m*a+n*this._w,this._x=m*i+n*this._x,this._y=m*r+n*this._y,this._z=m*s+n*this._z,this.normalize(),this}const u=Math.sqrt(c),h=Math.atan2(u,l),p=Math.sin((1-n)*h)/u,f=Math.sin(n*h)/u;return this._w=a*p+this._w*f,this._x=i*p+this._x*f,this._y=r*p+this._y*f,this._z=s*p+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=Math.random(),n=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(n*Math.cos(r),i*Math.sin(s),i*Math.cos(s),n*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,n=0,i=0){U.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Qf.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Qf.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,l=e.z,c=e.w,u=2*(a*r-l*i),h=2*(l*n-s*r),p=2*(s*i-a*n);return this.x=n+c*u+a*p-l*h,this.y=i+c*h+l*u-s*p,this.z=r+c*p+s*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,l=n.y,c=n.z;return this.x=r*c-s*l,this.y=s*a-i*c,this.z=i*l-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _c.copy(this).projectOnVector(e),this.sub(_c)}reflect(e){return this.sub(_c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _c=new U,Qf=new Aa;class Ca{constructor(e=new U(1/0,1/0,1/0),n=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Rn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Rn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Rn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=s.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(s,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ka.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ka.copy(i.boundingBox)),Ka.applyMatrix4(e.matrixWorld),this.union(Ka)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ks),$a.subVectors(this.max,ks),Ar.subVectors(e.a,ks),Cr.subVectors(e.b,ks),Nr.subVectors(e.c,ks),xi.subVectors(Cr,Ar),_i.subVectors(Nr,Cr),$i.subVectors(Ar,Nr);let n=[0,-xi.z,xi.y,0,-_i.z,_i.y,0,-$i.z,$i.y,xi.z,0,-xi.x,_i.z,0,-_i.x,$i.z,0,-$i.x,-xi.y,xi.x,0,-_i.y,_i.x,0,-$i.y,$i.x,0];return!yc(n,Ar,Cr,Nr,$a)||(n=[1,0,0,0,1,0,0,0,1],!yc(n,Ar,Cr,Nr,$a))?!1:(Qa.crossVectors(xi,_i),n=[Qa.x,Qa.y,Qa.z],yc(n,Ar,Cr,Nr,$a))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Jn=[new U,new U,new U,new U,new U,new U,new U,new U],Rn=new U,Ka=new Ca,Ar=new U,Cr=new U,Nr=new U,xi=new U,_i=new U,$i=new U,ks=new U,$a=new U,Qa=new U,Qi=new U;function yc(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Qi.fromArray(t,s);const l=r.x*Math.abs(Qi.x)+r.y*Math.abs(Qi.y)+r.z*Math.abs(Qi.z),c=e.dot(Qi),u=n.dot(Qi),h=i.dot(Qi);if(Math.max(-Math.max(c,u,h),Math.min(c,u,h))>l)return!1}return!0}const Ey=new Ca,Fs=new U,Sc=new U;class Al{constructor(e=new U,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):Ey.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fs.subVectors(e,this.center);const n=Fs.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Fs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fs.copy(e.center).add(Sc)),this.expandByPoint(Fs.copy(e.center).sub(Sc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ei=new U,wc=new U,Za=new U,yi=new U,Mc=new U,Ja=new U,Ec=new U;class mv{constructor(e=new U,n=new U(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=ei.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,n),ei.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){wc.copy(e).add(n).multiplyScalar(.5),Za.copy(n).sub(e).normalize(),yi.copy(this.origin).sub(wc);const s=e.distanceTo(n)*.5,a=-this.direction.dot(Za),l=yi.dot(this.direction),c=-yi.dot(Za),u=yi.lengthSq(),h=Math.abs(1-a*a);let p,f,m,_;if(h>0)if(p=a*c-l,f=a*l-c,_=s*h,p>=0)if(f>=-_)if(f<=_){const y=1/h;p*=y,f*=y,m=p*(p+a*f+2*l)+f*(a*p+f+2*c)+u}else f=s,p=Math.max(0,-(a*f+l)),m=-p*p+f*(f+2*c)+u;else f=-s,p=Math.max(0,-(a*f+l)),m=-p*p+f*(f+2*c)+u;else f<=-_?(p=Math.max(0,-(-a*s+l)),f=p>0?-s:Math.min(Math.max(-s,-c),s),m=-p*p+f*(f+2*c)+u):f<=_?(p=0,f=Math.min(Math.max(-s,-c),s),m=f*(f+2*c)+u):(p=Math.max(0,-(a*s+l)),f=p>0?s:Math.min(Math.max(-s,-c),s),m=-p*p+f*(f+2*c)+u);else f=a>0?-s:s,p=Math.max(0,-(a*f+l)),m=-p*p+f*(f+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(wc).addScaledVector(Za,f),m}intersectSphere(e,n){ei.subVectors(e.center,this.origin);const i=ei.dot(this.direction),r=ei.dot(ei)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),l=i-a,c=i+a;return c<0?null:l<0?this.at(c,n):this.at(l,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,l,c;const u=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),h>=0?(s=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),p>=0?(l=(e.min.z-f.z)*p,c=(e.max.z-f.z)*p):(l=(e.max.z-f.z)*p,c=(e.min.z-f.z)*p),i>c||l>r)||((l>i||i!==i)&&(i=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,n,i,r,s){Mc.subVectors(n,e),Ja.subVectors(i,e),Ec.crossVectors(Mc,Ja);let a=this.direction.dot(Ec),l;if(a>0){if(r)return null;l=1}else if(a<0)l=-1,a=-a;else return null;yi.subVectors(this.origin,e);const c=l*this.direction.dot(Ja.crossVectors(yi,Ja));if(c<0)return null;const u=l*this.direction.dot(Mc.cross(yi));if(u<0||c+u>a)return null;const h=-l*yi.dot(Ec);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vt{constructor(e,n,i,r,s,a,l,c,u,h,p,f,m,_,y,g){vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,l,c,u,h,p,f,m,_,y,g)}set(e,n,i,r,s,a,l,c,u,h,p,f,m,_,y,g){const d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=l,d[13]=c,d[2]=u,d[6]=h,d[10]=p,d[14]=f,d[3]=m,d[7]=_,d[11]=y,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/Rr.setFromMatrixColumn(e,0).length(),s=1/Rr.setFromMatrixColumn(e,1).length(),a=1/Rr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),l=Math.sin(i),c=Math.cos(r),u=Math.sin(r),h=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const f=a*h,m=a*p,_=l*h,y=l*p;n[0]=c*h,n[4]=-c*p,n[8]=u,n[1]=m+_*u,n[5]=f-y*u,n[9]=-l*c,n[2]=y-f*u,n[6]=_+m*u,n[10]=a*c}else if(e.order==="YXZ"){const f=c*h,m=c*p,_=u*h,y=u*p;n[0]=f+y*l,n[4]=_*l-m,n[8]=a*u,n[1]=a*p,n[5]=a*h,n[9]=-l,n[2]=m*l-_,n[6]=y+f*l,n[10]=a*c}else if(e.order==="ZXY"){const f=c*h,m=c*p,_=u*h,y=u*p;n[0]=f-y*l,n[4]=-a*p,n[8]=_+m*l,n[1]=m+_*l,n[5]=a*h,n[9]=y-f*l,n[2]=-a*u,n[6]=l,n[10]=a*c}else if(e.order==="ZYX"){const f=a*h,m=a*p,_=l*h,y=l*p;n[0]=c*h,n[4]=_*u-m,n[8]=f*u+y,n[1]=c*p,n[5]=y*u+f,n[9]=m*u-_,n[2]=-u,n[6]=l*c,n[10]=a*c}else if(e.order==="YZX"){const f=a*c,m=a*u,_=l*c,y=l*u;n[0]=c*h,n[4]=y-f*p,n[8]=_*p+m,n[1]=p,n[5]=a*h,n[9]=-l*h,n[2]=-u*h,n[6]=m*p+_,n[10]=f-y*p}else if(e.order==="XZY"){const f=a*c,m=a*u,_=l*c,y=l*u;n[0]=c*h,n[4]=-p,n[8]=u*h,n[1]=f*p+y,n[5]=a*h,n[9]=m*p-_,n[2]=_*p-m,n[6]=l*h,n[10]=y*p+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(by,e,Ty)}lookAt(e,n,i){const r=this.elements;return ln.subVectors(e,n),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),Si.crossVectors(i,ln),Si.lengthSq()===0&&(Math.abs(i.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),Si.crossVectors(i,ln)),Si.normalize(),eo.crossVectors(ln,Si),r[0]=Si.x,r[4]=eo.x,r[8]=ln.x,r[1]=Si.y,r[5]=eo.y,r[9]=ln.y,r[2]=Si.z,r[6]=eo.z,r[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],l=i[4],c=i[8],u=i[12],h=i[1],p=i[5],f=i[9],m=i[13],_=i[2],y=i[6],g=i[10],d=i[14],v=i[3],x=i[7],S=i[11],N=i[15],A=r[0],T=r[4],L=r[8],w=r[12],E=r[1],F=r[5],G=r[9],Z=r[13],D=r[2],j=r[6],X=r[10],K=r[14],I=r[3],P=r[7],O=r[11],Y=r[15];return s[0]=a*A+l*E+c*D+u*I,s[4]=a*T+l*F+c*j+u*P,s[8]=a*L+l*G+c*X+u*O,s[12]=a*w+l*Z+c*K+u*Y,s[1]=h*A+p*E+f*D+m*I,s[5]=h*T+p*F+f*j+m*P,s[9]=h*L+p*G+f*X+m*O,s[13]=h*w+p*Z+f*K+m*Y,s[2]=_*A+y*E+g*D+d*I,s[6]=_*T+y*F+g*j+d*P,s[10]=_*L+y*G+g*X+d*O,s[14]=_*w+y*Z+g*K+d*Y,s[3]=v*A+x*E+S*D+N*I,s[7]=v*T+x*F+S*j+N*P,s[11]=v*L+x*G+S*X+N*O,s[15]=v*w+x*Z+S*K+N*Y,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],l=e[5],c=e[9],u=e[13],h=e[2],p=e[6],f=e[10],m=e[14],_=e[3],y=e[7],g=e[11],d=e[15];return _*(+s*c*p-r*u*p-s*l*f+i*u*f+r*l*m-i*c*m)+y*(+n*c*m-n*u*f+s*a*f-r*a*m+r*u*h-s*c*h)+g*(+n*u*p-n*l*m-s*a*p+i*a*m+s*l*h-i*u*h)+d*(-r*l*h-n*c*p+n*l*f+r*a*p-i*a*f+i*c*h)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],u=e[7],h=e[8],p=e[9],f=e[10],m=e[11],_=e[12],y=e[13],g=e[14],d=e[15],v=p*g*u-y*f*u+y*c*m-l*g*m-p*c*d+l*f*d,x=_*f*u-h*g*u-_*c*m+a*g*m+h*c*d-a*f*d,S=h*y*u-_*p*u+_*l*m-a*y*m-h*l*d+a*p*d,N=_*p*c-h*y*c-_*l*f+a*y*f+h*l*g-a*p*g,A=n*v+i*x+r*S+s*N;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return e[0]=v*T,e[1]=(y*f*s-p*g*s-y*r*m+i*g*m+p*r*d-i*f*d)*T,e[2]=(l*g*s-y*c*s+y*r*u-i*g*u-l*r*d+i*c*d)*T,e[3]=(p*c*s-l*f*s-p*r*u+i*f*u+l*r*m-i*c*m)*T,e[4]=x*T,e[5]=(h*g*s-_*f*s+_*r*m-n*g*m-h*r*d+n*f*d)*T,e[6]=(_*c*s-a*g*s-_*r*u+n*g*u+a*r*d-n*c*d)*T,e[7]=(a*f*s-h*c*s+h*r*u-n*f*u-a*r*m+n*c*m)*T,e[8]=S*T,e[9]=(_*p*s-h*y*s-_*i*m+n*y*m+h*i*d-n*p*d)*T,e[10]=(a*y*s-_*l*s+_*i*u-n*y*u-a*i*d+n*l*d)*T,e[11]=(h*l*s-a*p*s-h*i*u+n*p*u+a*i*m-n*l*m)*T,e[12]=N*T,e[13]=(h*y*r-_*p*r+_*i*f-n*y*f-h*i*g+n*p*g)*T,e[14]=(_*l*r-a*y*r-_*i*c+n*y*c+a*i*g-n*l*g)*T,e[15]=(a*p*r-h*l*r+h*i*c-n*p*c-a*i*f+n*l*f)*T,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,l=e.y,c=e.z,u=s*a,h=s*l;return this.set(u*a+i,u*l-r*c,u*c+r*l,0,u*l+r*c,h*l+i,h*c-r*a,0,u*c-r*l,h*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,l=n._z,c=n._w,u=s+s,h=a+a,p=l+l,f=s*u,m=s*h,_=s*p,y=a*h,g=a*p,d=l*p,v=c*u,x=c*h,S=c*p,N=i.x,A=i.y,T=i.z;return r[0]=(1-(y+d))*N,r[1]=(m+S)*N,r[2]=(_-x)*N,r[3]=0,r[4]=(m-S)*A,r[5]=(1-(f+d))*A,r[6]=(g+v)*A,r[7]=0,r[8]=(_+x)*T,r[9]=(g-v)*T,r[10]=(1-(f+y))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=Rr.set(r[0],r[1],r[2]).length();const a=Rr.set(r[4],r[5],r[6]).length(),l=Rr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Pn.copy(this);const u=1/s,h=1/a,p=1/l;return Pn.elements[0]*=u,Pn.elements[1]*=u,Pn.elements[2]*=u,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=p,Pn.elements[9]*=p,Pn.elements[10]*=p,n.setFromRotationMatrix(Pn),i.x=s,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,a,l=ci){const c=this.elements,u=2*s/(n-e),h=2*s/(i-r),p=(n+e)/(n-e),f=(i+r)/(i-r);let m,_;if(l===ci)m=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(l===ol)m=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,l=ci){const c=this.elements,u=1/(n-e),h=1/(i-r),p=1/(a-s),f=(n+e)*u,m=(i+r)*h;let _,y;if(l===ci)_=(a+s)*p,y=-2*p;else if(l===ol)_=s*p,y=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=y,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const Rr=new U,Pn=new vt,by=new U(0,0,0),Ty=new U(1,1,1),Si=new U,eo=new U,ln=new U,Zf=new vt,Jf=new Aa;class Cl{constructor(e=0,n=0,i=0,r=Cl.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],l=r[8],c=r[1],u=r[5],h=r[9],p=r[2],f=r[6],m=r[10];switch(n){case"XYZ":this._y=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Yt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Zf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zf,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Jf.setFromEuler(this),this.setFromQuaternion(Jf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cl.DEFAULT_ORDER="XYZ";class gv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ay=0;const ep=new U,Pr=new Aa,ti=new vt,to=new U,Os=new U,Cy=new U,Ny=new Aa,tp=new U(1,0,0),np=new U(0,1,0),ip=new U(0,0,1),Ry={type:"added"},Py={type:"removed"};class Lt extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ay++}),this.uuid=Ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new U,n=new Cl,i=new Aa,r=new U(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vt},normalMatrix:{value:new ze}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Pr.setFromAxisAngle(e,n),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(e,n){return Pr.setFromAxisAngle(e,n),this.quaternion.premultiply(Pr),this}rotateX(e){return this.rotateOnAxis(tp,e)}rotateY(e){return this.rotateOnAxis(np,e)}rotateZ(e){return this.rotateOnAxis(ip,e)}translateOnAxis(e,n){return ep.copy(e).applyQuaternion(this.quaternion),this.position.add(ep.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(tp,e)}translateY(e){return this.translateOnAxis(np,e)}translateZ(e){return this.translateOnAxis(ip,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?to.copy(e):to.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Os,to,this.up):ti.lookAt(to,Os,this.up),this.quaternion.setFromRotationMatrix(ti),r&&(ti.extractRotation(r.matrixWorld),Pr.setFromRotationMatrix(ti),this.quaternion.premultiply(Pr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Ry)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Py)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,e,Cy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,Ny,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++){const s=n[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++){const l=r[s];l.matrixWorldAutoUpdate===!0&&l.updateWorldMatrix(!1,!0)}}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let u=0,h=c.length;u<h;u++){const p=c[u];s(e.shapes,p)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(s(e.materials,this.material[c]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];r.animations.push(s(e.animations,c))}}if(n){const l=a(e.geometries),c=a(e.materials),u=a(e.textures),h=a(e.images),p=a(e.shapes),f=a(e.skeletons),m=a(e.animations),_=a(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(l){const c=[];for(const u in l){const h=l[u];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Lt.DEFAULT_UP=new U(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ln=new U,ni=new U,bc=new U,ii=new U,Lr=new U,Dr=new U,rp=new U,Tc=new U,Ac=new U,Cc=new U;let no=!1;class kn{constructor(e=new U,n=new U,i=new U){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Ln.subVectors(e,n),r.cross(Ln);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Ln.subVectors(r,n),ni.subVectors(i,n),bc.subVectors(e,n);const a=Ln.dot(Ln),l=Ln.dot(ni),c=Ln.dot(bc),u=ni.dot(ni),h=ni.dot(bc),p=a*u-l*l;if(p===0)return s.set(0,0,0),null;const f=1/p,m=(u*c-l*h)*f,_=(a*h-l*c)*f;return s.set(1-m-_,_,m)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getUV(e,n,i,r,s,a,l,c){return no===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),no=!0),this.getInterpolation(e,n,i,r,s,a,l,c)}static getInterpolation(e,n,i,r,s,a,l,c){return this.getBarycoord(e,n,i,r,ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ii.x),c.addScaledVector(a,ii.y),c.addScaledVector(l,ii.z),c)}static isFrontFacing(e,n,i,r){return Ln.subVectors(i,n),ni.subVectors(e,n),Ln.cross(ni).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Ln.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return kn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return kn.getBarycoord(e,this.a,this.b,this.c,n)}getUV(e,n,i,r,s){return no===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),no=!0),kn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}getInterpolation(e,n,i,r,s){return kn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return kn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return kn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,l;Lr.subVectors(r,i),Dr.subVectors(s,i),Tc.subVectors(e,i);const c=Lr.dot(Tc),u=Dr.dot(Tc);if(c<=0&&u<=0)return n.copy(i);Ac.subVectors(e,r);const h=Lr.dot(Ac),p=Dr.dot(Ac);if(h>=0&&p<=h)return n.copy(r);const f=c*p-h*u;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),n.copy(i).addScaledVector(Lr,a);Cc.subVectors(e,s);const m=Lr.dot(Cc),_=Dr.dot(Cc);if(_>=0&&m<=_)return n.copy(s);const y=m*u-c*_;if(y<=0&&u>=0&&_<=0)return l=u/(u-_),n.copy(i).addScaledVector(Dr,l);const g=h*_-m*p;if(g<=0&&p-h>=0&&m-_>=0)return rp.subVectors(s,r),l=(p-h)/(p-h+(m-_)),n.copy(r).addScaledVector(rp,l);const d=1/(g+y+f);return a=y*d,l=f*d,n.copy(i).addScaledVector(Lr,a).addScaledVector(Dr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const vv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},io={h:0,s:0,l:0};function Nc(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class He{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=Qe.workingColorSpace){return this.r=e,this.g=n,this.b=i,Qe.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=Qe.workingColorSpace){if(e=vy(e,1),n=Yt(n,0,1),i=Yt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Nc(a,s,e+1/3),this.g=Nc(a,s,e),this.b=Nc(a,s,e-1/3)}return Qe.toWorkingColorSpace(this,r),this}setStyle(e,n=Rt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Rt){const i=vv[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}copyLinearToSRGB(e){return this.r=vc(e.r),this.g=vc(e.g),this.b=vc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return Qe.fromWorkingColorSpace(Ot.copy(this),e),Math.round(Yt(Ot.r*255,0,255))*65536+Math.round(Yt(Ot.g*255,0,255))*256+Math.round(Yt(Ot.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Qe.workingColorSpace){Qe.fromWorkingColorSpace(Ot.copy(this),n);const i=Ot.r,r=Ot.g,s=Ot.b,a=Math.max(i,r,s),l=Math.min(i,r,s);let c,u;const h=(l+a)/2;if(l===a)c=0,u=0;else{const p=a-l;switch(u=h<=.5?p/(a+l):p/(2-a-l),a){case i:c=(r-s)/p+(r<s?6:0);break;case r:c=(s-i)/p+2;break;case s:c=(i-r)/p+4;break}c/=6}return e.h=c,e.s=u,e.l=h,e}getRGB(e,n=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(Ot.copy(this),n),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=Rt){Qe.fromWorkingColorSpace(Ot.copy(this),e);const n=Ot.r,i=Ot.g,r=Ot.b;return e!==Rt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+n,wi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(wi),e.getHSL(io);const i=mc(wi.h,io.h,n),r=mc(wi.s,io.s,n),s=mc(wi.l,io.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ot=new He;He.NAMES=vv;let Ly=0;class Es extends Ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ly++}),this.uuid=Ta(),this.name="",this.type="Material",this.blending=os,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Iu,this.blendDst=Uu,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=il,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=br,this.stencilZFail=br,this.stencilZPass=br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(i.blending=this.blending),this.side!==Gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Iu&&(i.blendSrc=this.blendSrc),this.blendDst!==Uu&&(i.blendDst=this.blendDst),this.blendEquation!==rr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==il&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==br&&(i.stencilFail=this.stencilFail),this.stencilZFail!==br&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==br&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const l in s){const c=s[l];delete c.metadata,a.push(c)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Hd extends Es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Zg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xt=new U,ro=new Ge;class Bn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Wf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ro.fromBufferAttribute(this,n),ro.applyMatrix3(e),this.setXY(n,ro.x,ro.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)xt.fromBufferAttribute(this,n),xt.applyMatrix3(e),this.setXYZ(n,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)xt.fromBufferAttribute(this,n),xt.applyMatrix4(e),this.setXYZ(n,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)xt.fromBufferAttribute(this,n),xt.applyNormalMatrix(e),this.setXYZ(n,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)xt.fromBufferAttribute(this,n),xt.transformDirection(e),this.setXYZ(n,xt.x,xt.y,xt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Us(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Zt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Us(n,this.array)),n}setX(e,n){return this.normalized&&(n=Zt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Us(n,this.array)),n}setY(e,n){return this.normalized&&(n=Zt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Us(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Zt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Us(n,this.array)),n}setW(e,n){return this.normalized&&(n=Zt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Zt(n,this.array),i=Zt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=Zt(n,this.array),i=Zt(i,this.array),r=Zt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=Zt(n,this.array),i=Zt(i,this.array),r=Zt(r,this.array),s=Zt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wf&&(e.usage=this.usage),e}}class xv extends Bn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class _v extends Bn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class mn extends Bn{constructor(e,n,i){super(new Float32Array(e),n,i)}}let Dy=0;const yn=new vt,Rc=new Lt,Ir=new U,cn=new Ca,js=new Ca,Tt=new U;class Vn extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dy++}),this.uuid=Ta(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dv(e)?_v:xv)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,n,i){return yn.makeTranslation(e,n,i),this.applyMatrix4(yn),this}scale(e,n,i){return yn.makeScale(e,n,i),this.applyMatrix4(yn),this}lookAt(e){return Rc.lookAt(e),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){const n=[];for(let i=0,r=e.length;i<r;i++){const s=e[i];n.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new mn(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ca);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Al);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const l=n[s];js.setFromBufferAttribute(l),this.morphTargetsRelative?(Tt.addVectors(cn.min,js.min),cn.expandByPoint(Tt),Tt.addVectors(cn.max,js.max),cn.expandByPoint(Tt)):(cn.expandByPoint(js.min),cn.expandByPoint(js.max))}cn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Tt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Tt));if(n)for(let s=0,a=n.length;s<a;s++){const l=n[s],c=this.morphTargetsRelative;for(let u=0,h=l.count;u<h;u++)Tt.fromBufferAttribute(l,u),c&&(Ir.fromBufferAttribute(e,u),Tt.add(Ir)),r=Math.max(r,i.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.array,r=n.position.array,s=n.normal.array,a=n.uv.array,l=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bn(new Float32Array(4*l),4));const c=this.getAttribute("tangent").array,u=[],h=[];for(let E=0;E<l;E++)u[E]=new U,h[E]=new U;const p=new U,f=new U,m=new U,_=new Ge,y=new Ge,g=new Ge,d=new U,v=new U;function x(E,F,G){p.fromArray(r,E*3),f.fromArray(r,F*3),m.fromArray(r,G*3),_.fromArray(a,E*2),y.fromArray(a,F*2),g.fromArray(a,G*2),f.sub(p),m.sub(p),y.sub(_),g.sub(_);const Z=1/(y.x*g.y-g.x*y.y);isFinite(Z)&&(d.copy(f).multiplyScalar(g.y).addScaledVector(m,-y.y).multiplyScalar(Z),v.copy(m).multiplyScalar(y.x).addScaledVector(f,-g.x).multiplyScalar(Z),u[E].add(d),u[F].add(d),u[G].add(d),h[E].add(v),h[F].add(v),h[G].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:i.length}]);for(let E=0,F=S.length;E<F;++E){const G=S[E],Z=G.start,D=G.count;for(let j=Z,X=Z+D;j<X;j+=3)x(i[j+0],i[j+1],i[j+2])}const N=new U,A=new U,T=new U,L=new U;function w(E){T.fromArray(s,E*3),L.copy(T);const F=u[E];N.copy(F),N.sub(T.multiplyScalar(T.dot(F))).normalize(),A.crossVectors(L,F);const Z=A.dot(h[E])<0?-1:1;c[E*4]=N.x,c[E*4+1]=N.y,c[E*4+2]=N.z,c[E*4+3]=Z}for(let E=0,F=S.length;E<F;++E){const G=S[E],Z=G.start,D=G.count;for(let j=Z,X=Z+D;j<X;j+=3)w(i[j+0]),w(i[j+1]),w(i[j+2])}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Bn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const r=new U,s=new U,a=new U,l=new U,c=new U,u=new U,h=new U,p=new U;if(e)for(let f=0,m=e.count;f<m;f+=3){const _=e.getX(f+0),y=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,y),a.fromBufferAttribute(n,g),h.subVectors(a,s),p.subVectors(r,s),h.cross(p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,y),u.fromBufferAttribute(i,g),l.add(h),c.add(h),u.add(h),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let f=0,m=n.count;f<m;f+=3)r.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),a.fromBufferAttribute(n,f+2),h.subVectors(a,s),p.subVectors(r,s),h.cross(p),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Tt.fromBufferAttribute(e,n),Tt.normalize(),e.setXYZ(n,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(l,c){const u=l.array,h=l.itemSize,p=l.normalized,f=new u.constructor(c.length*h);let m=0,_=0;for(let y=0,g=c.length;y<g;y++){l.isInterleavedBufferAttribute?m=c[y]*l.data.stride+l.offset:m=c[y]*h;for(let d=0;d<h;d++)f[_++]=u[m++]}return new Bn(f,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Vn,i=this.index.array,r=this.attributes;for(const l in r){const c=r[l],u=e(c,i);n.setAttribute(l,u)}const s=this.morphAttributes;for(const l in s){const c=[],u=s[l];for(let h=0,p=u.length;h<p;h++){const f=u[h],m=e(f,i);c.push(m)}n.morphAttributes[l]=c}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,c=a.length;l<c;l++){const u=a[l];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const u=i[c];e.data.attributes[c]=u.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],h=[];for(let p=0,f=u.length;p<f;p++){const m=u[p];h.push(m.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const u in r){const h=r[u];this.setAttribute(u,h.clone(n))}const s=e.morphAttributes;for(const u in s){const h=[],p=s[u];for(let f=0,m=p.length;f<m;f++)h.push(p[f].clone(n));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,h=a.length;u<h;u++){const p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sp=new vt,Zi=new mv,so=new Al,ap=new U,Ur=new U,kr=new U,Fr=new U,Pc=new U,ao=new U,oo=new Ge,lo=new Ge,co=new Ge,op=new U,lp=new U,cp=new U,uo=new U,ho=new U;class jt extends Lt{constructor(e=new Vn,n=new Hd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(s&&l){ao.set(0,0,0);for(let c=0,u=s.length;c<u;c++){const h=l[c],p=s[c];h!==0&&(Pc.fromBufferAttribute(p,e),a?ao.addScaledVector(Pc,h):ao.addScaledVector(Pc.sub(n),h))}n.add(ao)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),so.copy(i.boundingSphere),so.applyMatrix4(s),Zi.copy(e.ray).recast(e.near),!(so.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(so,ap)===null||Zi.origin.distanceToSquared(ap)>(e.far-e.near)**2))&&(sp.copy(s).invert(),Zi.copy(e.ray).applyMatrix4(sp),!(i.boundingBox!==null&&Zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Zi)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,l=s.index,c=s.attributes.position,u=s.attributes.uv,h=s.attributes.uv1,p=s.attributes.normal,f=s.groups,m=s.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,y=f.length;_<y;_++){const g=f[_],d=a[g.materialIndex],v=Math.max(g.start,m.start),x=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let S=v,N=x;S<N;S+=3){const A=l.getX(S),T=l.getX(S+1),L=l.getX(S+2);r=fo(this,d,e,i,u,h,p,A,T,L),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const _=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let g=_,d=y;g<d;g+=3){const v=l.getX(g),x=l.getX(g+1),S=l.getX(g+2);r=fo(this,a,e,i,u,h,p,v,x,S),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,y=f.length;_<y;_++){const g=f[_],d=a[g.materialIndex],v=Math.max(g.start,m.start),x=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let S=v,N=x;S<N;S+=3){const A=S,T=S+1,L=S+2;r=fo(this,d,e,i,u,h,p,A,T,L),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const _=Math.max(0,m.start),y=Math.min(c.count,m.start+m.count);for(let g=_,d=y;g<d;g+=3){const v=g,x=g+1,S=g+2;r=fo(this,a,e,i,u,h,p,v,x,S),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}}function Iy(t,e,n,i,r,s,a,l){let c;if(e.side===an?c=i.intersectTriangle(a,s,r,!0,l):c=i.intersectTriangle(r,s,a,e.side===Gi,l),c===null)return null;ho.copy(l),ho.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(ho);return u<n.near||u>n.far?null:{distance:u,point:ho.clone(),object:t}}function fo(t,e,n,i,r,s,a,l,c,u){t.getVertexPosition(l,Ur),t.getVertexPosition(c,kr),t.getVertexPosition(u,Fr);const h=Iy(t,e,n,i,Ur,kr,Fr,uo);if(h){r&&(oo.fromBufferAttribute(r,l),lo.fromBufferAttribute(r,c),co.fromBufferAttribute(r,u),h.uv=kn.getInterpolation(uo,Ur,kr,Fr,oo,lo,co,new Ge)),s&&(oo.fromBufferAttribute(s,l),lo.fromBufferAttribute(s,c),co.fromBufferAttribute(s,u),h.uv1=kn.getInterpolation(uo,Ur,kr,Fr,oo,lo,co,new Ge),h.uv2=h.uv1),a&&(op.fromBufferAttribute(a,l),lp.fromBufferAttribute(a,c),cp.fromBufferAttribute(a,u),h.normal=kn.getInterpolation(uo,Ur,kr,Fr,op,lp,cp,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const p={a:l,b:c,c:u,normal:new U,materialIndex:0};kn.getNormal(Ur,kr,Fr,p.normal),h.face=p}return h}class yr extends Vn{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const l=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],u=[],h=[],p=[];let f=0,m=0;_("z","y","x",-1,-1,i,n,e,a,s,0),_("z","y","x",1,-1,i,n,-e,a,s,1),_("x","z","y",1,1,e,i,n,r,a,2),_("x","z","y",1,-1,e,i,-n,r,a,3),_("x","y","z",1,-1,e,n,i,r,s,4),_("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new mn(u,3)),this.setAttribute("normal",new mn(h,3)),this.setAttribute("uv",new mn(p,2));function _(y,g,d,v,x,S,N,A,T,L,w){const E=S/T,F=N/L,G=S/2,Z=N/2,D=A/2,j=T+1,X=L+1;let K=0,I=0;const P=new U;for(let O=0;O<X;O++){const Y=O*F-Z;for(let Q=0;Q<j;Q++){const q=Q*E-G;P[y]=q*v,P[g]=Y*x,P[d]=D,u.push(P.x,P.y,P.z),P[y]=0,P[g]=0,P[d]=A>0?1:-1,h.push(P.x,P.y,P.z),p.push(Q/T),p.push(1-O/L),K+=1}}for(let O=0;O<L;O++)for(let Y=0;Y<T;Y++){const Q=f+Y+j*O,q=f+Y+j*(O+1),$=f+(Y+1)+j*(O+1),ae=f+(Y+1)+j*O;c.push(Q,q,ae),c.push(q,$,ae),I+=6}l.addGroup(m,I,w),m+=I,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function _s(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function Wt(t){const e={};for(let n=0;n<t.length;n++){const i=_s(t[n]);for(const r in i)e[r]=i[r]}return e}function Uy(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function yv(t){return t.getRenderTarget()===null?t.outputColorSpace:Qe.workingColorSpace}const ky={clone:_s,merge:Wt};var Fy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Oy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Sr extends Es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fy,this.fragmentShader=Oy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=Uy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class Sv extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=ci}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class dn extends Sv{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Bu*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(pc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bu*2*Math.atan(Math.tan(pc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(pc*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/c,n-=a.offsetY*i/u,r*=a.width/c,i*=a.height/u}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Or=-90,jr=1;class jy extends Lt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new dn(Or,jr,e,n);r.layers=this.layers,this.add(r);const s=new dn(Or,jr,e,n);s.layers=this.layers,this.add(s);const a=new dn(Or,jr,e,n);a.layers=this.layers,this.add(a);const l=new dn(Or,jr,e,n);l.layers=this.layers,this.add(l);const c=new dn(Or,jr,e,n);c.layers=this.layers,this.add(c);const u=new dn(Or,jr,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,l,c]=n;for(const u of n)this.remove(u);if(e===ci)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ol)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,l,c,u,h]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,a),e.setRenderTarget(i,2,r),e.render(n,l),e.setRenderTarget(i,3,r),e.render(n,c),e.setRenderTarget(i,4,r),e.render(n,u),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(n,h),e.setRenderTarget(p,f,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class wv extends pn{constructor(e,n,i,r,s,a,l,c,u,h){e=e!==void 0?e:[],n=n!==void 0?n:gs,super(e,n,i,r,s,a,l,c,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zy extends _r{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];n.encoding!==void 0&&(ta("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===fr?Rt:En),this.texture=new wv(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Mn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yr(5,5,5),s=new Sr({name:"CubemapFromEquirect",uniforms:_s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:ji});s.uniforms.tEquirect.value=n;const a=new jt(r,s),l=n.minFilter;return n.minFilter===_a&&(n.minFilter=Mn),new jy(1,10,this).update(e,a),n.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,n,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}const Lc=new U,By=new U,Hy=new ze;class nr{constructor(e=new U(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Lc.subVectors(i,n).cross(By.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(Lc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||Hy.getNormalMatrix(e),r=this.coplanarPoint(Lc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ji=new Al,po=new U;class Vd{constructor(e=new nr,n=new nr,i=new nr,r=new nr,s=new nr,a=new nr){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const l=this.planes;return l[0].copy(e),l[1].copy(n),l[2].copy(i),l[3].copy(r),l[4].copy(s),l[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=ci){const i=this.planes,r=e.elements,s=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],p=r[6],f=r[7],m=r[8],_=r[9],y=r[10],g=r[11],d=r[12],v=r[13],x=r[14],S=r[15];if(i[0].setComponents(c-s,f-u,g-m,S-d).normalize(),i[1].setComponents(c+s,f+u,g+m,S+d).normalize(),i[2].setComponents(c+a,f+h,g+_,S+v).normalize(),i[3].setComponents(c-a,f-h,g-_,S-v).normalize(),i[4].setComponents(c-l,f-p,g-y,S-x).normalize(),n===ci)i[5].setComponents(c+l,f+p,g+y,S+x).normalize();else if(n===ol)i[5].setComponents(l,p,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ji.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(po.x=r.normal.x>0?e.max.x:e.min.x,po.y=r.normal.y>0?e.max.y:e.min.y,po.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(po)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Mv(){let t=null,e=!1,n=null,i=null;function r(s,a){n(s,a),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function Vy(t,e){const n=e.isWebGL2,i=new WeakMap;function r(u,h){const p=u.array,f=u.usage,m=p.byteLength,_=t.createBuffer();t.bindBuffer(h,_),t.bufferData(h,p,f),u.onUploadCallback();let y;if(p instanceof Float32Array)y=t.FLOAT;else if(p instanceof Uint16Array)if(u.isFloat16BufferAttribute)if(n)y=t.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=t.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=t.SHORT;else if(p instanceof Uint32Array)y=t.UNSIGNED_INT;else if(p instanceof Int32Array)y=t.INT;else if(p instanceof Int8Array)y=t.BYTE;else if(p instanceof Uint8Array)y=t.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:u.version,size:m}}function s(u,h,p){const f=h.array,m=h._updateRange,_=h.updateRanges;if(t.bindBuffer(p,u),m.count===-1&&_.length===0&&t.bufferSubData(p,0,f),_.length!==0){for(let y=0,g=_.length;y<g;y++){const d=_[y];n?t.bufferSubData(p,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):t.bufferSubData(p,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}m.count!==-1&&(n?t.bufferSubData(p,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):t.bufferSubData(p,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function a(u){return u.isInterleavedBufferAttribute&&(u=u.data),i.get(u)}function l(u){u.isInterleavedBufferAttribute&&(u=u.data);const h=i.get(u);h&&(t.deleteBuffer(h.buffer),i.delete(u))}function c(u,h){if(u.isGLBufferAttribute){const f=i.get(u);(!f||f.version<u.version)&&i.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}u.isInterleavedBufferAttribute&&(u=u.data);const p=i.get(u);if(p===void 0)i.set(u,r(u,h));else if(p.version<u.version){if(p.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,u,h),p.version=u.version}}return{get:a,remove:l,update:c}}class Nl extends Vn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,l=Math.floor(i),c=Math.floor(r),u=l+1,h=c+1,p=e/l,f=n/c,m=[],_=[],y=[],g=[];for(let d=0;d<h;d++){const v=d*f-a;for(let x=0;x<u;x++){const S=x*p-s;_.push(S,-v,0),y.push(0,0,1),g.push(x/l),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let v=0;v<l;v++){const x=v+u*d,S=v+u*(d+1),N=v+1+u*(d+1),A=v+1+u*d;m.push(x,S,A),m.push(S,N,A)}this.setIndex(m),this.setAttribute("position",new mn(_,3)),this.setAttribute("normal",new mn(y,3)),this.setAttribute("uv",new mn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nl(e.width,e.height,e.widthSegments,e.heightSegments)}}var Gy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wy=`#ifdef USE_ALPHAHASH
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
#endif`,Xy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yy=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Ky=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$y=`#ifdef USE_AOMAP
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
#endif`,Qy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zy=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Jy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,eS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iS=`#ifdef USE_IRIDESCENCE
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
#endif`,rS=`#ifdef USE_BUMPMAP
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
#endif`,sS=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,aS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,oS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,uS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,hS=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,fS=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,pS=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mS=`vec3 transformedNormal = objectNormal;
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
#endif`,gS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_S=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yS="gl_FragColor = linearToOutputTexel( gl_FragColor );",SS=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,wS=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,MS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ES=`#ifdef USE_ENVMAP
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
#endif`,bS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,TS=`#ifdef USE_ENVMAP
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
#endif`,AS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,CS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,NS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,RS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,PS=`#ifdef USE_GRADIENTMAP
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
}`,LS=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,DS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,IS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,US=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kS=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,FS=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,OS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,BS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,HS=`PhysicalMaterial material;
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
#endif`,VS=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,GS=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,WS=`#if defined( RE_IndirectDiffuse )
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
#endif`,XS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qS=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,YS=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KS=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,$S=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,QS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ZS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,JS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ew=`#if defined( USE_POINTS_UV )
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
#endif`,tw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iw=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,sw=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,aw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,ow=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hw=`#ifdef USE_NORMALMAP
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
#endif`,fw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xw=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,_w=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ww=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ew=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Tw=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Aw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cw=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Nw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rw=`#ifdef USE_SKINNING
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
#endif`,Pw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lw=`#ifdef USE_SKINNING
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
#endif`,Dw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Iw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kw=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fw=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ow=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,jw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gw=`uniform sampler2D t2D;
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
}`,Ww=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xw=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kw=`#include <common>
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
}`,$w=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,Qw=`#define DISTANCE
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
}`,Zw=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Jw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tM=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,nM=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iM=`#include <common>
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
}`,rM=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,sM=`#define LAMBERT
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
}`,aM=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,oM=`#define MATCAP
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
}`,lM=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,cM=`#define NORMAL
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
}`,uM=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dM=`#define PHONG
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
}`,hM=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,fM=`#define STANDARD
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
}`,pM=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,mM=`#define TOON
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
}`,gM=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,vM=`uniform float size;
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
}`,xM=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,_M=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,yM=`uniform vec3 color;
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
}`,SM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,wM=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ie={alphahash_fragment:Gy,alphahash_pars_fragment:Wy,alphamap_fragment:Xy,alphamap_pars_fragment:qy,alphatest_fragment:Yy,alphatest_pars_fragment:Ky,aomap_fragment:$y,aomap_pars_fragment:Qy,batching_pars_vertex:Zy,batching_vertex:Jy,begin_vertex:eS,beginnormal_vertex:tS,bsdfs:nS,iridescence_fragment:iS,bumpmap_pars_fragment:rS,clipping_planes_fragment:sS,clipping_planes_pars_fragment:aS,clipping_planes_pars_vertex:oS,clipping_planes_vertex:lS,color_fragment:cS,color_pars_fragment:uS,color_pars_vertex:dS,color_vertex:hS,common:fS,cube_uv_reflection_fragment:pS,defaultnormal_vertex:mS,displacementmap_pars_vertex:gS,displacementmap_vertex:vS,emissivemap_fragment:xS,emissivemap_pars_fragment:_S,colorspace_fragment:yS,colorspace_pars_fragment:SS,envmap_fragment:wS,envmap_common_pars_fragment:MS,envmap_pars_fragment:ES,envmap_pars_vertex:bS,envmap_physical_pars_fragment:FS,envmap_vertex:TS,fog_vertex:AS,fog_pars_vertex:CS,fog_fragment:NS,fog_pars_fragment:RS,gradientmap_pars_fragment:PS,lightmap_fragment:LS,lightmap_pars_fragment:DS,lights_lambert_fragment:IS,lights_lambert_pars_fragment:US,lights_pars_begin:kS,lights_toon_fragment:OS,lights_toon_pars_fragment:jS,lights_phong_fragment:zS,lights_phong_pars_fragment:BS,lights_physical_fragment:HS,lights_physical_pars_fragment:VS,lights_fragment_begin:GS,lights_fragment_maps:WS,lights_fragment_end:XS,logdepthbuf_fragment:qS,logdepthbuf_pars_fragment:YS,logdepthbuf_pars_vertex:KS,logdepthbuf_vertex:$S,map_fragment:QS,map_pars_fragment:ZS,map_particle_fragment:JS,map_particle_pars_fragment:ew,metalnessmap_fragment:tw,metalnessmap_pars_fragment:nw,morphcolor_vertex:iw,morphnormal_vertex:rw,morphtarget_pars_vertex:sw,morphtarget_vertex:aw,normal_fragment_begin:ow,normal_fragment_maps:lw,normal_pars_fragment:cw,normal_pars_vertex:uw,normal_vertex:dw,normalmap_pars_fragment:hw,clearcoat_normal_fragment_begin:fw,clearcoat_normal_fragment_maps:pw,clearcoat_pars_fragment:mw,iridescence_pars_fragment:gw,opaque_fragment:vw,packing:xw,premultiplied_alpha_fragment:_w,project_vertex:yw,dithering_fragment:Sw,dithering_pars_fragment:ww,roughnessmap_fragment:Mw,roughnessmap_pars_fragment:Ew,shadowmap_pars_fragment:bw,shadowmap_pars_vertex:Tw,shadowmap_vertex:Aw,shadowmask_pars_fragment:Cw,skinbase_vertex:Nw,skinning_pars_vertex:Rw,skinning_vertex:Pw,skinnormal_vertex:Lw,specularmap_fragment:Dw,specularmap_pars_fragment:Iw,tonemapping_fragment:Uw,tonemapping_pars_fragment:kw,transmission_fragment:Fw,transmission_pars_fragment:Ow,uv_pars_fragment:jw,uv_pars_vertex:zw,uv_vertex:Bw,worldpos_vertex:Hw,background_vert:Vw,background_frag:Gw,backgroundCube_vert:Ww,backgroundCube_frag:Xw,cube_vert:qw,cube_frag:Yw,depth_vert:Kw,depth_frag:$w,distanceRGBA_vert:Qw,distanceRGBA_frag:Zw,equirect_vert:Jw,equirect_frag:eM,linedashed_vert:tM,linedashed_frag:nM,meshbasic_vert:iM,meshbasic_frag:rM,meshlambert_vert:sM,meshlambert_frag:aM,meshmatcap_vert:oM,meshmatcap_frag:lM,meshnormal_vert:cM,meshnormal_frag:uM,meshphong_vert:dM,meshphong_frag:hM,meshphysical_vert:fM,meshphysical_frag:pM,meshtoon_vert:mM,meshtoon_frag:gM,points_vert:vM,points_frag:xM,shadow_vert:_M,shadow_frag:yM,sprite_vert:SM,sprite_frag:wM},se={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},qn={basic:{uniforms:Wt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Wt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new He(0)}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Wt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Wt([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Wt([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new He(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Wt([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Wt([se.points,se.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Wt([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Wt([se.common,se.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Wt([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Wt([se.sprite,se.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distanceRGBA:{uniforms:Wt([se.common,se.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distanceRGBA_vert,fragmentShader:Ie.distanceRGBA_frag},shadow:{uniforms:Wt([se.lights,se.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};qn.physical={uniforms:Wt([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};const mo={r:0,b:0,g:0};function MM(t,e,n,i,r,s,a){const l=new He(0);let c=s===!0?0:1,u,h,p=null,f=0,m=null;function _(g,d){let v=!1,x=d.isScene===!0?d.background:null;x&&x.isTexture&&(x=(d.backgroundBlurriness>0?n:e).get(x)),x===null?y(l,c):x&&x.isColor&&(y(x,1),v=!0);const S=t.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||v)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),x&&(x.isCubeTexture||x.mapping===bl)?(h===void 0&&(h=new jt(new yr(1,1,1),new Sr({name:"BackgroundCubeMaterial",uniforms:_s(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=Qe.getTransfer(x.colorSpace)!==it,(p!==x||f!==x.version||m!==t.toneMapping)&&(h.material.needsUpdate=!0,p=x,f=x.version,m=t.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(u===void 0&&(u=new jt(new Nl(2,2),new Sr({name:"BackgroundMaterial",uniforms:_s(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=x,u.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,u.material.toneMapped=Qe.getTransfer(x.colorSpace)!==it,x.matrixAutoUpdate===!0&&x.updateMatrix(),u.material.uniforms.uvTransform.value.copy(x.matrix),(p!==x||f!==x.version||m!==t.toneMapping)&&(u.material.needsUpdate=!0,p=x,f=x.version,m=t.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null))}function y(g,d){g.getRGB(mo,yv(t)),i.buffers.color.setClear(mo.r,mo.g,mo.b,d,a)}return{getClearColor:function(){return l},setClearColor:function(g,d=1){l.set(g),c=d,y(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,y(l,c)},render:_}}function EM(t,e,n,i){const r=t.getParameter(t.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,l={},c=g(null);let u=c,h=!1;function p(D,j,X,K,I){let P=!1;if(a){const O=y(K,X,j);u!==O&&(u=O,m(u.object)),P=d(D,K,X,I),P&&v(D,K,X,I)}else{const O=j.wireframe===!0;(u.geometry!==K.id||u.program!==X.id||u.wireframe!==O)&&(u.geometry=K.id,u.program=X.id,u.wireframe=O,P=!0)}I!==null&&n.update(I,t.ELEMENT_ARRAY_BUFFER),(P||h)&&(h=!1,L(D,j,X,K),I!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(I).buffer))}function f(){return i.isWebGL2?t.createVertexArray():s.createVertexArrayOES()}function m(D){return i.isWebGL2?t.bindVertexArray(D):s.bindVertexArrayOES(D)}function _(D){return i.isWebGL2?t.deleteVertexArray(D):s.deleteVertexArrayOES(D)}function y(D,j,X){const K=X.wireframe===!0;let I=l[D.id];I===void 0&&(I={},l[D.id]=I);let P=I[j.id];P===void 0&&(P={},I[j.id]=P);let O=P[K];return O===void 0&&(O=g(f()),P[K]=O),O}function g(D){const j=[],X=[],K=[];for(let I=0;I<r;I++)j[I]=0,X[I]=0,K[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:X,attributeDivisors:K,object:D,attributes:{},index:null}}function d(D,j,X,K){const I=u.attributes,P=j.attributes;let O=0;const Y=X.getAttributes();for(const Q in Y)if(Y[Q].location>=0){const $=I[Q];let ae=P[Q];if(ae===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(ae=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(ae=D.instanceColor)),$===void 0||$.attribute!==ae||ae&&$.data!==ae.data)return!0;O++}return u.attributesNum!==O||u.index!==K}function v(D,j,X,K){const I={},P=j.attributes;let O=0;const Y=X.getAttributes();for(const Q in Y)if(Y[Q].location>=0){let $=P[Q];$===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&($=D.instanceColor));const ae={};ae.attribute=$,$&&$.data&&(ae.data=$.data),I[Q]=ae,O++}u.attributes=I,u.attributesNum=O,u.index=K}function x(){const D=u.newAttributes;for(let j=0,X=D.length;j<X;j++)D[j]=0}function S(D){N(D,0)}function N(D,j){const X=u.newAttributes,K=u.enabledAttributes,I=u.attributeDivisors;X[D]=1,K[D]===0&&(t.enableVertexAttribArray(D),K[D]=1),I[D]!==j&&((i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,j),I[D]=j)}function A(){const D=u.newAttributes,j=u.enabledAttributes;for(let X=0,K=j.length;X<K;X++)j[X]!==D[X]&&(t.disableVertexAttribArray(X),j[X]=0)}function T(D,j,X,K,I,P,O){O===!0?t.vertexAttribIPointer(D,j,X,I,P):t.vertexAttribPointer(D,j,X,K,I,P)}function L(D,j,X,K){if(i.isWebGL2===!1&&(D.isInstancedMesh||K.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();const I=K.attributes,P=X.getAttributes(),O=j.defaultAttributeValues;for(const Y in P){const Q=P[Y];if(Q.location>=0){let q=I[Y];if(q===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(q=D.instanceColor)),q!==void 0){const $=q.normalized,ae=q.itemSize,he=n.get(q);if(he===void 0)continue;const fe=he.buffer,ge=he.type,Me=he.bytesPerElement,Ee=i.isWebGL2===!0&&(ge===t.INT||ge===t.UNSIGNED_INT||q.gpuType===tv);if(q.isInterleavedBufferAttribute){const Xe=q.data,z=Xe.stride,Ht=q.offset;if(Xe.isInstancedInterleavedBuffer){for(let Se=0;Se<Q.locationSize;Se++)N(Q.location+Se,Xe.meshPerAttribute);D.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Xe.meshPerAttribute*Xe.count)}else for(let Se=0;Se<Q.locationSize;Se++)S(Q.location+Se);t.bindBuffer(t.ARRAY_BUFFER,fe);for(let Se=0;Se<Q.locationSize;Se++)T(Q.location+Se,ae/Q.locationSize,ge,$,z*Me,(Ht+ae/Q.locationSize*Se)*Me,Ee)}else{if(q.isInstancedBufferAttribute){for(let Xe=0;Xe<Q.locationSize;Xe++)N(Q.location+Xe,q.meshPerAttribute);D.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Xe=0;Xe<Q.locationSize;Xe++)S(Q.location+Xe);t.bindBuffer(t.ARRAY_BUFFER,fe);for(let Xe=0;Xe<Q.locationSize;Xe++)T(Q.location+Xe,ae/Q.locationSize,ge,$,ae*Me,ae/Q.locationSize*Xe*Me,Ee)}}else if(O!==void 0){const $=O[Y];if($!==void 0)switch($.length){case 2:t.vertexAttrib2fv(Q.location,$);break;case 3:t.vertexAttrib3fv(Q.location,$);break;case 4:t.vertexAttrib4fv(Q.location,$);break;default:t.vertexAttrib1fv(Q.location,$)}}}}A()}function w(){G();for(const D in l){const j=l[D];for(const X in j){const K=j[X];for(const I in K)_(K[I].object),delete K[I];delete j[X]}delete l[D]}}function E(D){if(l[D.id]===void 0)return;const j=l[D.id];for(const X in j){const K=j[X];for(const I in K)_(K[I].object),delete K[I];delete j[X]}delete l[D.id]}function F(D){for(const j in l){const X=l[j];if(X[D.id]===void 0)continue;const K=X[D.id];for(const I in K)_(K[I].object),delete K[I];delete X[D.id]}}function G(){Z(),h=!0,u!==c&&(u=c,m(u.object))}function Z(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:p,reset:G,resetDefaultState:Z,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:F,initAttributes:x,enableAttribute:S,disableUnusedAttributes:A}}function bM(t,e,n,i){const r=i.isWebGL2;let s;function a(h){s=h}function l(h,p){t.drawArrays(s,h,p),n.update(p,s,1)}function c(h,p,f){if(f===0)return;let m,_;if(r)m=t,_="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[_](s,h,p,f),n.update(p,s,f)}function u(h,p,f){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<f;_++)this.render(h[_],p[_]);else{m.multiDrawArraysWEBGL(s,h,0,p,0,f);let _=0;for(let y=0;y<f;y++)_+=p[y];n.update(_,s,1)}}this.setMode=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function TM(t,e,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(T){if(T==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&t.constructor.name==="WebGL2RenderingContext";let l=n.precision!==void 0?n.precision:"highp";const c=s(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);const u=a||e.has("WEBGL_draw_buffers"),h=n.logarithmicDepthBuffer===!0,p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),f=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_TEXTURE_SIZE),_=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),y=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),d=t.getParameter(t.MAX_VARYING_VECTORS),v=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,S=a||e.has("OES_texture_float"),N=x&&S,A=a?t.getParameter(t.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:u,getMaxAnisotropy:r,getMaxPrecision:s,precision:l,logarithmicDepthBuffer:h,maxTextures:p,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:_,maxAttributes:y,maxVertexUniforms:g,maxVaryings:d,maxFragmentUniforms:v,vertexTextures:x,floatFragmentTextures:S,floatVertexTextures:N,maxSamples:A}}function AM(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new nr,l=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){const m=p.length!==0||f||i!==0||r;return r=f,i=p.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,f){n=h(p,f,0)},this.setState=function(p,f,m){const _=p.clippingPlanes,y=p.clipIntersection,g=p.clipShadows,d=t.get(p);if(!r||_===null||_.length===0||s&&!g)s?h(null):u();else{const v=s?0:i,x=v*4;let S=d.clippingState||null;c.value=S,S=h(_,f,x,m);for(let N=0;N!==x;++N)S[N]=n[N];d.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function u(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,f,m,_){const y=p!==null?p.length:0;let g=null;if(y!==0){if(g=c.value,_!==!0||g===null){const d=m+y*4,v=f.matrixWorldInverse;l.getNormalMatrix(v),(g===null||g.length<d)&&(g=new Float32Array(d));for(let x=0,S=m;x!==y;++x,S+=4)a.copy(p[x]).applyMatrix4(v,l),a.normal.toArray(g,S),g[S+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function CM(t){let e=new WeakMap;function n(a,l){return l===ku?a.mapping=gs:l===Fu&&(a.mapping=vs),a}function i(a){if(a&&a.isTexture){const l=a.mapping;if(l===ku||l===Fu)if(e.has(a)){const c=e.get(a).texture;return n(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const u=new zy(c.height/2);return u.fromEquirectangularTexture(t,a),e.set(a,u),a.addEventListener("dispose",r),n(u.texture,a.mapping)}else return null}}return a}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Ev extends Sv{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,l=r+n,c=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Jr=4,up=[.125,.215,.35,.446,.526,.582],sr=20,Dc=new Ev,dp=new He;let Ic=null,Uc=0,kc=0;const ir=(1+Math.sqrt(5))/2,zr=1/ir,hp=[new U(1,1,1),new U(-1,1,1),new U(1,1,-1),new U(-1,1,-1),new U(0,ir,zr),new U(0,ir,-zr),new U(zr,0,ir),new U(-zr,0,ir),new U(ir,zr,0),new U(-ir,zr,0)];class fp{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){Ic=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),kc=this._renderer.getActiveMipmapLevel(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ic,Uc,kc),e.scissorTest=!1,go(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===gs||e.mapping===vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ic=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),kc=this._renderer.getActiveMipmapLevel();const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:ya,format:On,colorSpace:mi,depthBuffer:!1},r=pp(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pp(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=NM(s)),this._blurMaterial=RM(s,e,n)}return r}_compileMaterial(e){const n=new jt(this._lodPlanes[0],e);this._renderer.compile(n,Dc)}_sceneToCubeUV(e,n,i,r){const l=new dn(90,1,n,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,f=h.toneMapping;h.getClearColor(dp),h.toneMapping=zi,h.autoClear=!1;const m=new Hd({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),_=new jt(new yr,m);let y=!1;const g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,y=!0):(m.color.copy(dp),y=!0);for(let d=0;d<6;d++){const v=d%3;v===0?(l.up.set(0,c[d],0),l.lookAt(u[d],0,0)):v===1?(l.up.set(0,0,c[d]),l.lookAt(0,u[d],0)):(l.up.set(0,c[d],0),l.lookAt(0,0,u[d]));const x=this._cubeSize;go(r,v*x,d>2?x:0,x,x),h.setRenderTarget(r),y&&h.render(_,l),h.render(e,l)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=p,e.background=g}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===gs||e.mapping===vs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=gp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mp());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new jt(this._lodPlanes[0],s),l=s.uniforms;l.envMap.value=e;const c=this._cubeSize;go(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(a,Dc)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=hp[(r-1)%hp.length];this._blur(e,r-1,r,s,a)}n.autoClear=i}_blur(e,n,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,a,l){const c=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,p=new jt(this._lodPlanes[r],u),f=u.uniforms,m=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*sr-1),y=s/_,g=isFinite(s)?1+Math.floor(h*y):sr;g>sr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${sr}`);const d=[];let v=0;for(let T=0;T<sr;++T){const L=T/y,w=Math.exp(-L*L/2);d.push(w),T===0?v+=w:T<g&&(v+=2*w)}for(let T=0;T<d.length;T++)d[T]=d[T]/v;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=a==="latitudinal",l&&(f.poleAxis.value=l);const{_lodMax:x}=this;f.dTheta.value=_,f.mipInt.value=x-i;const S=this._sizeLods[r],N=3*S*(r>x-Jr?r-x+Jr:0),A=4*(this._cubeSize-S);go(n,N,A,3*S,2*S),c.setRenderTarget(n),c.render(p,Dc)}}function NM(t){const e=[],n=[],i=[];let r=t;const s=t-Jr+1+up.length;for(let a=0;a<s;a++){const l=Math.pow(2,r);n.push(l);let c=1/l;a>t-Jr?c=up[a-t+Jr-1]:a===0&&(c=0),i.push(c);const u=1/(l-2),h=-u,p=1+u,f=[h,h,p,h,p,p,h,h,p,p,h,p],m=6,_=6,y=3,g=2,d=1,v=new Float32Array(y*_*m),x=new Float32Array(g*_*m),S=new Float32Array(d*_*m);for(let A=0;A<m;A++){const T=A%3*2/3-1,L=A>2?0:-1,w=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];v.set(w,y*_*A),x.set(f,g*_*A);const E=[A,A,A,A,A,A];S.set(E,d*_*A)}const N=new Vn;N.setAttribute("position",new Bn(v,y)),N.setAttribute("uv",new Bn(x,g)),N.setAttribute("faceIndex",new Bn(S,d)),e.push(N),r>Jr&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function pp(t,e,n){const i=new _r(t,e,n);return i.texture.mapping=bl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function go(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function RM(t,e,n){const i=new Float32Array(sr),r=new U(0,1,0);return new Sr({name:"SphericalGaussianBlur",defines:{n:sr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Gd(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function mp(){return new Sr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gd(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function gp(){return new Sr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Gd(){return`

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
	`}function PM(t){let e=new WeakMap,n=null;function i(l){if(l&&l.isTexture){const c=l.mapping,u=c===ku||c===Fu,h=c===gs||c===vs;if(u||h)if(l.isRenderTargetTexture&&l.needsPMREMUpdate===!0){l.needsPMREMUpdate=!1;let p=e.get(l);return n===null&&(n=new fp(t)),p=u?n.fromEquirectangular(l,p):n.fromCubemap(l,p),e.set(l,p),p.texture}else{if(e.has(l))return e.get(l).texture;{const p=l.image;if(u&&p&&p.height>0||h&&p&&r(p)){n===null&&(n=new fp(t));const f=u?n.fromEquirectangular(l):n.fromCubemap(l);return e.set(l,f),l.addEventListener("dispose",s),f.texture}else return null}}}return l}function r(l){let c=0;const u=6;for(let h=0;h<u;h++)l[h]!==void 0&&c++;return c===u}function s(l){const c=l.target;c.removeEventListener("dispose",s);const u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function LM(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){const r=n(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function DM(t,e,n,i){const r={},s=new WeakMap;function a(p){const f=p.target;f.index!==null&&e.remove(f.index);for(const _ in f.attributes)e.remove(f.attributes[_]);for(const _ in f.morphAttributes){const y=f.morphAttributes[_];for(let g=0,d=y.length;g<d;g++)e.remove(y[g])}f.removeEventListener("dispose",a),delete r[f.id];const m=s.get(f);m&&(e.remove(m),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function l(p,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,n.memory.geometries++),f}function c(p){const f=p.attributes;for(const _ in f)e.update(f[_],t.ARRAY_BUFFER);const m=p.morphAttributes;for(const _ in m){const y=m[_];for(let g=0,d=y.length;g<d;g++)e.update(y[g],t.ARRAY_BUFFER)}}function u(p){const f=[],m=p.index,_=p.attributes.position;let y=0;if(m!==null){const v=m.array;y=m.version;for(let x=0,S=v.length;x<S;x+=3){const N=v[x+0],A=v[x+1],T=v[x+2];f.push(N,A,A,T,T,N)}}else if(_!==void 0){const v=_.array;y=_.version;for(let x=0,S=v.length/3-1;x<S;x+=3){const N=x+0,A=x+1,T=x+2;f.push(N,A,A,T,T,N)}}else return;const g=new(dv(f)?_v:xv)(f,1);g.version=y;const d=s.get(p);d&&e.remove(d),s.set(p,g)}function h(p){const f=s.get(p);if(f){const m=p.index;m!==null&&f.version<m.version&&u(p)}else u(p);return s.get(p)}return{get:l,update:c,getWireframeAttribute:h}}function IM(t,e,n,i){const r=i.isWebGL2;let s;function a(m){s=m}let l,c;function u(m){l=m.type,c=m.bytesPerElement}function h(m,_){t.drawElements(s,_,l,m*c),n.update(_,s,1)}function p(m,_,y){if(y===0)return;let g,d;if(r)g=t,d="drawElementsInstanced";else if(g=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[d](s,_,l,m*c,y),n.update(_,s,y)}function f(m,_,y){if(y===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<y;d++)this.render(m[d]/c,_[d]);else{g.multiDrawElementsWEBGL(s,_,0,l,m,0,y);let d=0;for(let v=0;v<y;v++)d+=_[v];n.update(d,s,1)}}this.setMode=a,this.setIndex=u,this.render=h,this.renderInstances=p,this.renderMultiDraw=f}function UM(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,l){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=l*(s/3);break;case t.LINES:n.lines+=l*(s/2);break;case t.LINE_STRIP:n.lines+=l*(s-1);break;case t.LINE_LOOP:n.lines+=l*s;break;case t.POINTS:n.points+=l*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function kM(t,e){return t[0]-e[0]}function FM(t,e){return Math.abs(e[1])-Math.abs(t[1])}function OM(t,e,n){const i={},r=new Float32Array(8),s=new WeakMap,a=new at,l=[];for(let u=0;u<8;u++)l[u]=[u,0];function c(u,h,p){const f=u.morphTargetInfluences;if(e.isWebGL2===!0){const _=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,y=_!==void 0?_.length:0;let g=s.get(h);if(g===void 0||g.count!==y){let j=function(){Z.dispose(),s.delete(h),h.removeEventListener("dispose",j)};var m=j;g!==void 0&&g.texture.dispose();const x=h.morphAttributes.position!==void 0,S=h.morphAttributes.normal!==void 0,N=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],L=h.morphAttributes.color||[];let w=0;x===!0&&(w=1),S===!0&&(w=2),N===!0&&(w=3);let E=h.attributes.position.count*w,F=1;E>e.maxTextureSize&&(F=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const G=new Float32Array(E*F*4*y),Z=new pv(G,E,F,y);Z.type=Ri,Z.needsUpdate=!0;const D=w*4;for(let X=0;X<y;X++){const K=A[X],I=T[X],P=L[X],O=E*F*4*X;for(let Y=0;Y<K.count;Y++){const Q=Y*D;x===!0&&(a.fromBufferAttribute(K,Y),G[O+Q+0]=a.x,G[O+Q+1]=a.y,G[O+Q+2]=a.z,G[O+Q+3]=0),S===!0&&(a.fromBufferAttribute(I,Y),G[O+Q+4]=a.x,G[O+Q+5]=a.y,G[O+Q+6]=a.z,G[O+Q+7]=0),N===!0&&(a.fromBufferAttribute(P,Y),G[O+Q+8]=a.x,G[O+Q+9]=a.y,G[O+Q+10]=a.z,G[O+Q+11]=P.itemSize===4?a.w:1)}}g={count:y,texture:Z,size:new Ge(E,F)},s.set(h,g),h.addEventListener("dispose",j)}let d=0;for(let x=0;x<f.length;x++)d+=f[x];const v=h.morphTargetsRelative?1:1-d;p.getUniforms().setValue(t,"morphTargetBaseInfluence",v),p.getUniforms().setValue(t,"morphTargetInfluences",f),p.getUniforms().setValue(t,"morphTargetsTexture",g.texture,n),p.getUniforms().setValue(t,"morphTargetsTextureSize",g.size)}else{const _=f===void 0?0:f.length;let y=i[h.id];if(y===void 0||y.length!==_){y=[];for(let S=0;S<_;S++)y[S]=[S,0];i[h.id]=y}for(let S=0;S<_;S++){const N=y[S];N[0]=S,N[1]=f[S]}y.sort(FM);for(let S=0;S<8;S++)S<_&&y[S][1]?(l[S][0]=y[S][0],l[S][1]=y[S][1]):(l[S][0]=Number.MAX_SAFE_INTEGER,l[S][1]=0);l.sort(kM);const g=h.morphAttributes.position,d=h.morphAttributes.normal;let v=0;for(let S=0;S<8;S++){const N=l[S],A=N[0],T=N[1];A!==Number.MAX_SAFE_INTEGER&&T?(g&&h.getAttribute("morphTarget"+S)!==g[A]&&h.setAttribute("morphTarget"+S,g[A]),d&&h.getAttribute("morphNormal"+S)!==d[A]&&h.setAttribute("morphNormal"+S,d[A]),r[S]=T,v+=T):(g&&h.hasAttribute("morphTarget"+S)===!0&&h.deleteAttribute("morphTarget"+S),d&&h.hasAttribute("morphNormal"+S)===!0&&h.deleteAttribute("morphNormal"+S),r[S]=0)}const x=h.morphTargetsRelative?1:1-v;p.getUniforms().setValue(t,"morphTargetBaseInfluence",x),p.getUniforms().setValue(t,"morphTargetInfluences",r)}}return{update:c}}function jM(t,e,n,i){let r=new WeakMap;function s(c){const u=i.render.frame,h=c.geometry,p=e.get(c,h);if(r.get(p)!==u&&(e.update(p),r.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return p}function a(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:s,dispose:a}}class bv extends pn{constructor(e,n,i,r,s,a,l,c,u,h){if(h=h!==void 0?h:hr,h!==hr&&h!==xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===hr&&(i=Ni),i===void 0&&h===xs&&(i=dr),super(null,r,s,a,l,c,h,i,u),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=l!==void 0?l:qt,this.minFilter=c!==void 0?c:qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const Tv=new pn,Av=new bv(1,1);Av.compareFunction=uv;const Cv=new pv,Nv=new My,Rv=new wv,vp=[],xp=[],_p=new Float32Array(16),yp=new Float32Array(9),Sp=new Float32Array(4);function bs(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=vp[r];if(s===void 0&&(s=new Float32Array(r),vp[r]=s),e!==0){i.toArray(s,0);for(let a=1,l=0;a!==e;++a)l+=n,t[a].toArray(s,l)}return s}function wt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Mt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Rl(t,e){let n=xp[e];n===void 0&&(n=new Int32Array(e),xp[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function zM(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function BM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(wt(n,e))return;t.uniform2fv(this.addr,e),Mt(n,e)}}function HM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(wt(n,e))return;t.uniform3fv(this.addr,e),Mt(n,e)}}function VM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(wt(n,e))return;t.uniform4fv(this.addr,e),Mt(n,e)}}function GM(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(wt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Mt(n,e)}else{if(wt(n,i))return;Sp.set(i),t.uniformMatrix2fv(this.addr,!1,Sp),Mt(n,i)}}function WM(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(wt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Mt(n,e)}else{if(wt(n,i))return;yp.set(i),t.uniformMatrix3fv(this.addr,!1,yp),Mt(n,i)}}function XM(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(wt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Mt(n,e)}else{if(wt(n,i))return;_p.set(i),t.uniformMatrix4fv(this.addr,!1,_p),Mt(n,i)}}function qM(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function YM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(wt(n,e))return;t.uniform2iv(this.addr,e),Mt(n,e)}}function KM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(wt(n,e))return;t.uniform3iv(this.addr,e),Mt(n,e)}}function $M(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(wt(n,e))return;t.uniform4iv(this.addr,e),Mt(n,e)}}function QM(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function ZM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(wt(n,e))return;t.uniform2uiv(this.addr,e),Mt(n,e)}}function JM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(wt(n,e))return;t.uniform3uiv(this.addr,e),Mt(n,e)}}function eE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(wt(n,e))return;t.uniform4uiv(this.addr,e),Mt(n,e)}}function tE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);const s=this.type===t.SAMPLER_2D_SHADOW?Av:Tv;n.setTexture2D(e||s,r)}function nE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Nv,r)}function iE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||Rv,r)}function rE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Cv,r)}function sE(t){switch(t){case 5126:return zM;case 35664:return BM;case 35665:return HM;case 35666:return VM;case 35674:return GM;case 35675:return WM;case 35676:return XM;case 5124:case 35670:return qM;case 35667:case 35671:return YM;case 35668:case 35672:return KM;case 35669:case 35673:return $M;case 5125:return QM;case 36294:return ZM;case 36295:return JM;case 36296:return eE;case 35678:case 36198:case 36298:case 36306:case 35682:return tE;case 35679:case 36299:case 36307:return nE;case 35680:case 36300:case 36308:case 36293:return iE;case 36289:case 36303:case 36311:case 36292:return rE}}function aE(t,e){t.uniform1fv(this.addr,e)}function oE(t,e){const n=bs(e,this.size,2);t.uniform2fv(this.addr,n)}function lE(t,e){const n=bs(e,this.size,3);t.uniform3fv(this.addr,n)}function cE(t,e){const n=bs(e,this.size,4);t.uniform4fv(this.addr,n)}function uE(t,e){const n=bs(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function dE(t,e){const n=bs(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function hE(t,e){const n=bs(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function fE(t,e){t.uniform1iv(this.addr,e)}function pE(t,e){t.uniform2iv(this.addr,e)}function mE(t,e){t.uniform3iv(this.addr,e)}function gE(t,e){t.uniform4iv(this.addr,e)}function vE(t,e){t.uniform1uiv(this.addr,e)}function xE(t,e){t.uniform2uiv(this.addr,e)}function _E(t,e){t.uniform3uiv(this.addr,e)}function yE(t,e){t.uniform4uiv(this.addr,e)}function SE(t,e,n){const i=this.cache,r=e.length,s=Rl(n,r);wt(i,s)||(t.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==r;++a)n.setTexture2D(e[a]||Tv,s[a])}function wE(t,e,n){const i=this.cache,r=e.length,s=Rl(n,r);wt(i,s)||(t.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||Nv,s[a])}function ME(t,e,n){const i=this.cache,r=e.length,s=Rl(n,r);wt(i,s)||(t.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==r;++a)n.setTextureCube(e[a]||Rv,s[a])}function EE(t,e,n){const i=this.cache,r=e.length,s=Rl(n,r);wt(i,s)||(t.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||Cv,s[a])}function bE(t){switch(t){case 5126:return aE;case 35664:return oE;case 35665:return lE;case 35666:return cE;case 35674:return uE;case 35675:return dE;case 35676:return hE;case 5124:case 35670:return fE;case 35667:case 35671:return pE;case 35668:case 35672:return mE;case 35669:case 35673:return gE;case 5125:return vE;case 36294:return xE;case 36295:return _E;case 36296:return yE;case 35678:case 36198:case 36298:case 36306:case 35682:return SE;case 35679:case 36299:case 36307:return wE;case 35680:case 36300:case 36308:case 36293:return ME;case 36289:case 36303:case 36311:case 36292:return EE}}class TE{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=sE(n.type)}}class AE{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=bE(n.type)}}class CE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const l=r[s];l.setValue(e,n[l.id],i)}}}const Fc=/(\w+)(\])?(\[|\.)?/g;function wp(t,e){t.seq.push(e),t.map[e.id]=e}function NE(t,e,n){const i=t.name,r=i.length;for(Fc.lastIndex=0;;){const s=Fc.exec(i),a=Fc.lastIndex;let l=s[1];const c=s[2]==="]",u=s[3];if(c&&(l=l|0),u===void 0||u==="["&&a+2===r){wp(n,u===void 0?new TE(l,t,e):new AE(l,t,e));break}else{let p=n.map[l];p===void 0&&(p=new CE(l),wp(n,p)),n=p}}}class Po{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),a=e.getUniformLocation(n,s.name);NE(s,a,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const l=n[s],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function Mp(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const RE=37297;let PE=0;function LE(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const l=a+1;i.push(`${l===e?">":" "} ${l}: ${n[a]}`)}return i.join(`
`)}function DE(t){const e=Qe.getPrimaries(Qe.workingColorSpace),n=Qe.getPrimaries(t);let i;switch(e===n?i="":e===al&&n===sl?i="LinearDisplayP3ToLinearSRGB":e===sl&&n===al&&(i="LinearSRGBToLinearDisplayP3"),t){case mi:case Tl:return[i,"LinearTransferOETF"];case Rt:case Bd:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}function Ep(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+LE(t.getShaderSource(e),a)}else return r}function IE(t,e){const n=DE(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function UE(t,e){let n;switch(e){case q_:n="Linear";break;case Y_:n="Reinhard";break;case K_:n="OptimizedCineon";break;case Jg:n="ACESFilmic";break;case Q_:n="AgX";break;case $_:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function kE(t){return[t.extensionDerivatives||t.envMapCubeUVHeight||t.bumpMap||t.normalMapTangentSpace||t.clearcoatNormalMap||t.flatShading||t.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(t.extensionFragDepth||t.logarithmicDepthBuffer)&&t.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",t.extensionDrawBuffers&&t.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(t.extensionShaderTextureLOD||t.envMap||t.transmission)&&t.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(es).join(`
`)}function FE(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(es).join(`
`)}function OE(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function jE(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let l=1;s.type===t.FLOAT_MAT2&&(l=2),s.type===t.FLOAT_MAT3&&(l=3),s.type===t.FLOAT_MAT4&&(l=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:l}}return n}function es(t){return t!==""}function bp(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tp(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const zE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vu(t){return t.replace(zE,HE)}const BE=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function HE(t,e){let n=Ie[e];if(n===void 0){const i=BE.get(e);if(i!==void 0)n=Ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Vu(n)}const VE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ap(t){return t.replace(VE,GE)}function GE(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Cp(t){let e="precision "+t.precision+` float;
precision `+t.precision+" int;";return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function WE(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Qg?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===S_?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function XE(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case gs:case vs:e="ENVMAP_TYPE_CUBE";break;case bl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function qE(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case vs:e="ENVMAP_MODE_REFRACTION";break}return e}function YE(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Zg:e="ENVMAP_BLENDING_MULTIPLY";break;case W_:e="ENVMAP_BLENDING_MIX";break;case X_:e="ENVMAP_BLENDING_ADD";break}return e}function KE(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function $E(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,l=n.fragmentShader;const c=WE(n),u=XE(n),h=qE(n),p=YE(n),f=KE(n),m=n.isWebGL2?"":kE(n),_=FE(n),y=OE(s),g=r.createProgram();let d,v,x=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(es).join(`
`),d.length>0&&(d+=`
`),v=[m,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(es).join(`
`),v.length>0&&(v+=`
`)):(d=[Cp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(es).join(`
`),v=[m,Cp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMap?"#define "+p:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==zi?"#define TONE_MAPPING":"",n.toneMapping!==zi?Ie.tonemapping_pars_fragment:"",n.toneMapping!==zi?UE("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,IE("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(es).join(`
`)),a=Vu(a),a=bp(a,n),a=Tp(a,n),l=Vu(l),l=bp(l,n),l=Tp(l,n),a=Ap(a),l=Ap(l),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,d=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,v=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===Xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const S=x+d+a,N=x+v+l,A=Mp(r,r.VERTEX_SHADER,S),T=Mp(r,r.FRAGMENT_SHADER,N);r.attachShader(g,A),r.attachShader(g,T),n.index0AttributeName!==void 0?r.bindAttribLocation(g,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function L(G){if(t.debug.checkShaderErrors){const Z=r.getProgramInfoLog(g).trim(),D=r.getShaderInfoLog(A).trim(),j=r.getShaderInfoLog(T).trim();let X=!0,K=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(X=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,g,A,T);else{const I=Ep(r,A,"vertex"),P=Ep(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Program Info Log: `+Z+`
`+I+`
`+P)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(D===""||j==="")&&(K=!1);K&&(G.diagnostics={runnable:X,programLog:Z,vertexShader:{log:D,prefix:d},fragmentShader:{log:j,prefix:v}})}r.deleteShader(A),r.deleteShader(T),w=new Po(r,g),E=jE(r,g)}let w;this.getUniforms=function(){return w===void 0&&L(this),w};let E;this.getAttributes=function(){return E===void 0&&L(this),E};let F=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(g,RE)),F},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=PE++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=T,this}let QE=0;class ZE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new JE(e),n.set(e,i)),i}}class JE{constructor(e){this.id=QE++,this.code=e,this.usedTimes=0}}function eb(t,e,n,i,r,s,a){const l=new gv,c=new ZE,u=[],h=r.isWebGL2,p=r.logarithmicDepthBuffer,f=r.vertexTextures;let m=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return w===0?"uv":`uv${w}`}function g(w,E,F,G,Z){const D=G.fog,j=Z.geometry,X=w.isMeshStandardMaterial?G.environment:null,K=(w.isMeshStandardMaterial?n:e).get(w.envMap||X),I=K&&K.mapping===bl?K.image.height:null,P=_[w.type];w.precision!==null&&(m=r.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));const O=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Y=O!==void 0?O.length:0;let Q=0;j.morphAttributes.position!==void 0&&(Q=1),j.morphAttributes.normal!==void 0&&(Q=2),j.morphAttributes.color!==void 0&&(Q=3);let q,$,ae,he;if(P){const Vt=qn[P];q=Vt.vertexShader,$=Vt.fragmentShader}else q=w.vertexShader,$=w.fragmentShader,c.update(w),ae=c.getVertexShaderID(w),he=c.getFragmentShaderID(w);const fe=t.getRenderTarget(),ge=Z.isInstancedMesh===!0,Me=Z.isBatchedMesh===!0,Ee=!!w.map,Xe=!!w.matcap,z=!!K,Ht=!!w.aoMap,Se=!!w.lightMap,Re=!!w.bumpMap,ve=!!w.normalMap,ot=!!w.displacementMap,Ue=!!w.emissiveMap,C=!!w.metalnessMap,M=!!w.roughnessMap,H=w.anisotropy>0,ne=w.clearcoat>0,ee=w.iridescence>0,ie=w.sheen>0,xe=w.transmission>0,ce=H&&!!w.anisotropyMap,pe=ne&&!!w.clearcoatMap,Te=ne&&!!w.clearcoatNormalMap,ke=ne&&!!w.clearcoatRoughnessMap,J=ee&&!!w.iridescenceMap,$e=ee&&!!w.iridescenceThicknessMap,Ve=ie&&!!w.sheenColorMap,Ne=ie&&!!w.sheenRoughnessMap,ye=!!w.specularMap,me=!!w.specularColorMap,De=!!w.specularIntensityMap,Ye=xe&&!!w.transmissionMap,ht=xe&&!!w.thicknessMap,Oe=!!w.gradientMap,re=!!w.alphaMap,R=w.alphaTest>0,oe=!!w.alphaHash,le=!!w.extensions,Ae=!!j.attributes.uv1,we=!!j.attributes.uv2,Ze=!!j.attributes.uv3;let Je=zi;return w.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Je=t.toneMapping),{isWebGL2:h,shaderID:P,shaderType:w.type,shaderName:w.name,vertexShader:q,fragmentShader:$,defines:w.defines,customVertexShaderID:ae,customFragmentShaderID:he,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:Me,instancing:ge,instancingColor:ge&&Z.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:fe===null?t.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:mi,map:Ee,matcap:Xe,envMap:z,envMapMode:z&&K.mapping,envMapCubeUVHeight:I,aoMap:Ht,lightMap:Se,bumpMap:Re,normalMap:ve,displacementMap:f&&ot,emissiveMap:Ue,normalMapObjectSpace:ve&&w.normalMapType===cy,normalMapTangentSpace:ve&&w.normalMapType===cv,metalnessMap:C,roughnessMap:M,anisotropy:H,anisotropyMap:ce,clearcoat:ne,clearcoatMap:pe,clearcoatNormalMap:Te,clearcoatRoughnessMap:ke,iridescence:ee,iridescenceMap:J,iridescenceThicknessMap:$e,sheen:ie,sheenColorMap:Ve,sheenRoughnessMap:Ne,specularMap:ye,specularColorMap:me,specularIntensityMap:De,transmission:xe,transmissionMap:Ye,thicknessMap:ht,gradientMap:Oe,opaque:w.transparent===!1&&w.blending===os,alphaMap:re,alphaTest:R,alphaHash:oe,combine:w.combine,mapUv:Ee&&y(w.map.channel),aoMapUv:Ht&&y(w.aoMap.channel),lightMapUv:Se&&y(w.lightMap.channel),bumpMapUv:Re&&y(w.bumpMap.channel),normalMapUv:ve&&y(w.normalMap.channel),displacementMapUv:ot&&y(w.displacementMap.channel),emissiveMapUv:Ue&&y(w.emissiveMap.channel),metalnessMapUv:C&&y(w.metalnessMap.channel),roughnessMapUv:M&&y(w.roughnessMap.channel),anisotropyMapUv:ce&&y(w.anisotropyMap.channel),clearcoatMapUv:pe&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:Te&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:$e&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&y(w.sheenRoughnessMap.channel),specularMapUv:ye&&y(w.specularMap.channel),specularColorMapUv:me&&y(w.specularColorMap.channel),specularIntensityMapUv:De&&y(w.specularIntensityMap.channel),transmissionMapUv:Ye&&y(w.transmissionMap.channel),thicknessMapUv:ht&&y(w.thicknessMap.channel),alphaMapUv:re&&y(w.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(ve||H),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,vertexUv1s:Ae,vertexUv2s:we,vertexUv3s:Ze,pointsUvs:Z.isPoints===!0&&!!j.attributes.uv&&(Ee||re),fog:!!D,useFog:w.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:Z.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:Q,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:t.shadowMap.enabled&&F.length>0,shadowMapType:t.shadowMap.type,toneMapping:Je,useLegacyLights:t._useLegacyLights,decodeVideoTexture:Ee&&w.map.isVideoTexture===!0&&Qe.getTransfer(w.map.colorSpace)===it,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Kn,flipSided:w.side===an,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:le&&w.extensions.derivatives===!0,extensionFragDepth:le&&w.extensions.fragDepth===!0,extensionDrawBuffers:le&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:le&&w.extensions.shaderTextureLOD===!0,extensionClipCullDistance:le&&w.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()}}function d(w){const E=[];if(w.shaderID?E.push(w.shaderID):(E.push(w.customVertexShaderID),E.push(w.customFragmentShaderID)),w.defines!==void 0)for(const F in w.defines)E.push(F),E.push(w.defines[F]);return w.isRawShaderMaterial===!1&&(v(E,w),x(E,w),E.push(t.outputColorSpace)),E.push(w.customProgramCacheKey),E.join()}function v(w,E){w.push(E.precision),w.push(E.outputColorSpace),w.push(E.envMapMode),w.push(E.envMapCubeUVHeight),w.push(E.mapUv),w.push(E.alphaMapUv),w.push(E.lightMapUv),w.push(E.aoMapUv),w.push(E.bumpMapUv),w.push(E.normalMapUv),w.push(E.displacementMapUv),w.push(E.emissiveMapUv),w.push(E.metalnessMapUv),w.push(E.roughnessMapUv),w.push(E.anisotropyMapUv),w.push(E.clearcoatMapUv),w.push(E.clearcoatNormalMapUv),w.push(E.clearcoatRoughnessMapUv),w.push(E.iridescenceMapUv),w.push(E.iridescenceThicknessMapUv),w.push(E.sheenColorMapUv),w.push(E.sheenRoughnessMapUv),w.push(E.specularMapUv),w.push(E.specularColorMapUv),w.push(E.specularIntensityMapUv),w.push(E.transmissionMapUv),w.push(E.thicknessMapUv),w.push(E.combine),w.push(E.fogExp2),w.push(E.sizeAttenuation),w.push(E.morphTargetsCount),w.push(E.morphAttributeCount),w.push(E.numDirLights),w.push(E.numPointLights),w.push(E.numSpotLights),w.push(E.numSpotLightMaps),w.push(E.numHemiLights),w.push(E.numRectAreaLights),w.push(E.numDirLightShadows),w.push(E.numPointLightShadows),w.push(E.numSpotLightShadows),w.push(E.numSpotLightShadowsWithMaps),w.push(E.numLightProbes),w.push(E.shadowMapType),w.push(E.toneMapping),w.push(E.numClippingPlanes),w.push(E.numClipIntersection),w.push(E.depthPacking)}function x(w,E){l.disableAll(),E.isWebGL2&&l.enable(0),E.supportsVertexTextures&&l.enable(1),E.instancing&&l.enable(2),E.instancingColor&&l.enable(3),E.matcap&&l.enable(4),E.envMap&&l.enable(5),E.normalMapObjectSpace&&l.enable(6),E.normalMapTangentSpace&&l.enable(7),E.clearcoat&&l.enable(8),E.iridescence&&l.enable(9),E.alphaTest&&l.enable(10),E.vertexColors&&l.enable(11),E.vertexAlphas&&l.enable(12),E.vertexUv1s&&l.enable(13),E.vertexUv2s&&l.enable(14),E.vertexUv3s&&l.enable(15),E.vertexTangents&&l.enable(16),E.anisotropy&&l.enable(17),E.alphaHash&&l.enable(18),E.batching&&l.enable(19),w.push(l.mask),l.disableAll(),E.fog&&l.enable(0),E.useFog&&l.enable(1),E.flatShading&&l.enable(2),E.logarithmicDepthBuffer&&l.enable(3),E.skinning&&l.enable(4),E.morphTargets&&l.enable(5),E.morphNormals&&l.enable(6),E.morphColors&&l.enable(7),E.premultipliedAlpha&&l.enable(8),E.shadowMapEnabled&&l.enable(9),E.useLegacyLights&&l.enable(10),E.doubleSided&&l.enable(11),E.flipSided&&l.enable(12),E.useDepthPacking&&l.enable(13),E.dithering&&l.enable(14),E.transmission&&l.enable(15),E.sheen&&l.enable(16),E.opaque&&l.enable(17),E.pointsUvs&&l.enable(18),E.decodeVideoTexture&&l.enable(19),w.push(l.mask)}function S(w){const E=_[w.type];let F;if(E){const G=qn[E];F=ky.clone(G.uniforms)}else F=w.uniforms;return F}function N(w,E){let F;for(let G=0,Z=u.length;G<Z;G++){const D=u[G];if(D.cacheKey===E){F=D,++F.usedTimes;break}}return F===void 0&&(F=new $E(t,E,w,s),u.push(F)),F}function A(w){if(--w.usedTimes===0){const E=u.indexOf(w);u[E]=u[u.length-1],u.pop(),w.destroy()}}function T(w){c.remove(w)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:S,acquireProgram:N,releaseProgram:A,releaseShaderCache:T,programs:u,dispose:L}}function tb(){let t=new WeakMap;function e(s){let a=t.get(s);return a===void 0&&(a={},t.set(s,a)),a}function n(s){t.delete(s)}function i(s,a,l){t.get(s)[a]=l}function r(){t=new WeakMap}return{get:e,remove:n,update:i,dispose:r}}function nb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Np(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Rp(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(p,f,m,_,y,g){let d=t[e];return d===void 0?(d={id:p.id,object:p,geometry:f,material:m,groupOrder:_,renderOrder:p.renderOrder,z:y,group:g},t[e]=d):(d.id=p.id,d.object=p,d.geometry=f,d.material=m,d.groupOrder=_,d.renderOrder=p.renderOrder,d.z=y,d.group=g),e++,d}function l(p,f,m,_,y,g){const d=a(p,f,m,_,y,g);m.transmission>0?i.push(d):m.transparent===!0?r.push(d):n.push(d)}function c(p,f,m,_,y,g){const d=a(p,f,m,_,y,g);m.transmission>0?i.unshift(d):m.transparent===!0?r.unshift(d):n.unshift(d)}function u(p,f){n.length>1&&n.sort(p||nb),i.length>1&&i.sort(f||Np),r.length>1&&r.sort(f||Np)}function h(){for(let p=e,f=t.length;p<f;p++){const m=t[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function ib(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new Rp,t.set(i,[a])):r>=s.length?(a=new Rp,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function rb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new U,color:new He};break;case"SpotLight":n={position:new U,direction:new U,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new U,color:new He,distance:0,decay:0};break;case"HemisphereLight":n={direction:new U,skyColor:new He,groundColor:new He};break;case"RectAreaLight":n={color:new He,position:new U,halfWidth:new U,halfHeight:new U};break}return t[e.id]=n,n}}}function sb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let ab=0;function ob(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function lb(t,e){const n=new rb,i=sb(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new U);const s=new U,a=new vt,l=new vt;function c(h,p){let f=0,m=0,_=0;for(let G=0;G<9;G++)r.probe[G].set(0,0,0);let y=0,g=0,d=0,v=0,x=0,S=0,N=0,A=0,T=0,L=0,w=0;h.sort(ob);const E=p===!0?Math.PI:1;for(let G=0,Z=h.length;G<Z;G++){const D=h[G],j=D.color,X=D.intensity,K=D.distance,I=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)f+=j.r*X*E,m+=j.g*X*E,_+=j.b*X*E;else if(D.isLightProbe){for(let P=0;P<9;P++)r.probe[P].addScaledVector(D.sh.coefficients[P],X);w++}else if(D.isDirectionalLight){const P=n.get(D);if(P.color.copy(D.color).multiplyScalar(D.intensity*E),D.castShadow){const O=D.shadow,Y=i.get(D);Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,r.directionalShadow[y]=Y,r.directionalShadowMap[y]=I,r.directionalShadowMatrix[y]=D.shadow.matrix,S++}r.directional[y]=P,y++}else if(D.isSpotLight){const P=n.get(D);P.position.setFromMatrixPosition(D.matrixWorld),P.color.copy(j).multiplyScalar(X*E),P.distance=K,P.coneCos=Math.cos(D.angle),P.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),P.decay=D.decay,r.spot[d]=P;const O=D.shadow;if(D.map&&(r.spotLightMap[T]=D.map,T++,O.updateMatrices(D),D.castShadow&&L++),r.spotLightMatrix[d]=O.matrix,D.castShadow){const Y=i.get(D);Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,r.spotShadow[d]=Y,r.spotShadowMap[d]=I,A++}d++}else if(D.isRectAreaLight){const P=n.get(D);P.color.copy(j).multiplyScalar(X),P.halfWidth.set(D.width*.5,0,0),P.halfHeight.set(0,D.height*.5,0),r.rectArea[v]=P,v++}else if(D.isPointLight){const P=n.get(D);if(P.color.copy(D.color).multiplyScalar(D.intensity*E),P.distance=D.distance,P.decay=D.decay,D.castShadow){const O=D.shadow,Y=i.get(D);Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,Y.shadowCameraNear=O.camera.near,Y.shadowCameraFar=O.camera.far,r.pointShadow[g]=Y,r.pointShadowMap[g]=I,r.pointShadowMatrix[g]=D.shadow.matrix,N++}r.point[g]=P,g++}else if(D.isHemisphereLight){const P=n.get(D);P.skyColor.copy(D.color).multiplyScalar(X*E),P.groundColor.copy(D.groundColor).multiplyScalar(X*E),r.hemi[x]=P,x++}}v>0&&(e.isWebGL2?t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=se.LTC_FLOAT_1,r.rectAreaLTC2=se.LTC_FLOAT_2):(r.rectAreaLTC1=se.LTC_HALF_1,r.rectAreaLTC2=se.LTC_HALF_2):t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=se.LTC_FLOAT_1,r.rectAreaLTC2=se.LTC_FLOAT_2):t.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=se.LTC_HALF_1,r.rectAreaLTC2=se.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=f,r.ambient[1]=m,r.ambient[2]=_;const F=r.hash;(F.directionalLength!==y||F.pointLength!==g||F.spotLength!==d||F.rectAreaLength!==v||F.hemiLength!==x||F.numDirectionalShadows!==S||F.numPointShadows!==N||F.numSpotShadows!==A||F.numSpotMaps!==T||F.numLightProbes!==w)&&(r.directional.length=y,r.spot.length=d,r.rectArea.length=v,r.point.length=g,r.hemi.length=x,r.directionalShadow.length=S,r.directionalShadowMap.length=S,r.pointShadow.length=N,r.pointShadowMap.length=N,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=S,r.pointShadowMatrix.length=N,r.spotLightMatrix.length=A+T-L,r.spotLightMap.length=T,r.numSpotLightShadowsWithMaps=L,r.numLightProbes=w,F.directionalLength=y,F.pointLength=g,F.spotLength=d,F.rectAreaLength=v,F.hemiLength=x,F.numDirectionalShadows=S,F.numPointShadows=N,F.numSpotShadows=A,F.numSpotMaps=T,F.numLightProbes=w,r.version=ab++)}function u(h,p){let f=0,m=0,_=0,y=0,g=0;const d=p.matrixWorldInverse;for(let v=0,x=h.length;v<x;v++){const S=h[v];if(S.isDirectionalLight){const N=r.directional[f];N.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(d),f++}else if(S.isSpotLight){const N=r.spot[_];N.position.setFromMatrixPosition(S.matrixWorld),N.position.applyMatrix4(d),N.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(d),_++}else if(S.isRectAreaLight){const N=r.rectArea[y];N.position.setFromMatrixPosition(S.matrixWorld),N.position.applyMatrix4(d),l.identity(),a.copy(S.matrixWorld),a.premultiply(d),l.extractRotation(a),N.halfWidth.set(S.width*.5,0,0),N.halfHeight.set(0,S.height*.5,0),N.halfWidth.applyMatrix4(l),N.halfHeight.applyMatrix4(l),y++}else if(S.isPointLight){const N=r.point[m];N.position.setFromMatrixPosition(S.matrixWorld),N.position.applyMatrix4(d),m++}else if(S.isHemisphereLight){const N=r.hemi[g];N.direction.setFromMatrixPosition(S.matrixWorld),N.direction.transformDirection(d),g++}}}return{setup:c,setupView:u,state:r}}function Pp(t,e){const n=new lb(t,e),i=[],r=[];function s(){i.length=0,r.length=0}function a(p){i.push(p)}function l(p){r.push(p)}function c(p){n.setup(i,p)}function u(p){n.setupView(i,p)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:n},setupLights:c,setupLightsView:u,pushLight:a,pushShadow:l}}function cb(t,e){let n=new WeakMap;function i(s,a=0){const l=n.get(s);let c;return l===void 0?(c=new Pp(t,e),n.set(s,[c])):a>=l.length?(c=new Pp(t,e),l.push(c)):c=l[a],c}function r(){n=new WeakMap}return{get:i,dispose:r}}class ub extends Es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=oy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class db extends Es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const hb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fb=`uniform sampler2D shadow_pass;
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
}`;function pb(t,e,n){let i=new Vd;const r=new Ge,s=new Ge,a=new at,l=new ub({depthPacking:ly}),c=new db,u={},h=n.maxTextureSize,p={[Gi]:an,[an]:Gi,[Kn]:Kn},f=new Sr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:hb,fragmentShader:fb}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new Vn;_.setAttribute("position",new Bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new jt(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qg;let d=this.type;this.render=function(A,T,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const w=t.getRenderTarget(),E=t.getActiveCubeFace(),F=t.getActiveMipmapLevel(),G=t.state;G.setBlending(ji),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const Z=d!==ri&&this.type===ri,D=d===ri&&this.type!==ri;for(let j=0,X=A.length;j<X;j++){const K=A[j],I=K.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const P=I.getFrameExtents();if(r.multiply(P),s.copy(I.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/P.x),r.x=s.x*P.x,I.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/P.y),r.y=s.y*P.y,I.mapSize.y=s.y)),I.map===null||Z===!0||D===!0){const Y=this.type!==ri?{minFilter:qt,magFilter:qt}:{};I.map!==null&&I.map.dispose(),I.map=new _r(r.x,r.y,Y),I.map.texture.name=K.name+".shadowMap",I.camera.updateProjectionMatrix()}t.setRenderTarget(I.map),t.clear();const O=I.getViewportCount();for(let Y=0;Y<O;Y++){const Q=I.getViewport(Y);a.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),G.viewport(a),I.updateMatrices(K,Y),i=I.getFrustum(),S(T,L,I.camera,K,this.type)}I.isPointLightShadow!==!0&&this.type===ri&&v(I,L),I.needsUpdate=!1}d=this.type,g.needsUpdate=!1,t.setRenderTarget(w,E,F)};function v(A,T){const L=e.update(y);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new _r(r.x,r.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(T,null,L,f,y,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(T,null,L,m,y,null)}function x(A,T,L,w){let E=null;const F=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(F!==void 0)E=F;else if(E=L.isPointLight===!0?c:l,t.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const G=E.uuid,Z=T.uuid;let D=u[G];D===void 0&&(D={},u[G]=D);let j=D[Z];j===void 0&&(j=E.clone(),D[Z]=j,T.addEventListener("dispose",N)),E=j}if(E.visible=T.visible,E.wireframe=T.wireframe,w===ri?E.side=T.shadowSide!==null?T.shadowSide:T.side:E.side=T.shadowSide!==null?T.shadowSide:p[T.side],E.alphaMap=T.alphaMap,E.alphaTest=T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,L.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const G=t.properties.get(E);G.light=L}return E}function S(A,T,L,w,E){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&E===ri)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const Z=e.update(A),D=A.material;if(Array.isArray(D)){const j=Z.groups;for(let X=0,K=j.length;X<K;X++){const I=j[X],P=D[I.materialIndex];if(P&&P.visible){const O=x(A,P,w,E);A.onBeforeShadow(t,A,T,L,Z,O,I),t.renderBufferDirect(L,null,Z,O,A,I),A.onAfterShadow(t,A,T,L,Z,O,I)}}}else if(D.visible){const j=x(A,D,w,E);A.onBeforeShadow(t,A,T,L,Z,j,null),t.renderBufferDirect(L,null,Z,j,A,null),A.onAfterShadow(t,A,T,L,Z,j,null)}}const G=A.children;for(let Z=0,D=G.length;Z<D;Z++)S(G[Z],T,L,w,E)}function N(A){A.target.removeEventListener("dispose",N);for(const L in u){const w=u[L],E=A.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}function mb(t,e,n){const i=n.isWebGL2;function r(){let R=!1;const oe=new at;let le=null;const Ae=new at(0,0,0,0);return{setMask:function(we){le!==we&&!R&&(t.colorMask(we,we,we,we),le=we)},setLocked:function(we){R=we},setClear:function(we,Ze,Je,Et,Vt){Vt===!0&&(we*=Et,Ze*=Et,Je*=Et),oe.set(we,Ze,Je,Et),Ae.equals(oe)===!1&&(t.clearColor(we,Ze,Je,Et),Ae.copy(oe))},reset:function(){R=!1,le=null,Ae.set(-1,0,0,0)}}}function s(){let R=!1,oe=null,le=null,Ae=null;return{setTest:function(we){we?Me(t.DEPTH_TEST):Ee(t.DEPTH_TEST)},setMask:function(we){oe!==we&&!R&&(t.depthMask(we),oe=we)},setFunc:function(we){if(le!==we){switch(we){case O_:t.depthFunc(t.NEVER);break;case j_:t.depthFunc(t.ALWAYS);break;case z_:t.depthFunc(t.LESS);break;case il:t.depthFunc(t.LEQUAL);break;case B_:t.depthFunc(t.EQUAL);break;case H_:t.depthFunc(t.GEQUAL);break;case V_:t.depthFunc(t.GREATER);break;case G_:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}le=we}},setLocked:function(we){R=we},setClear:function(we){Ae!==we&&(t.clearDepth(we),Ae=we)},reset:function(){R=!1,oe=null,le=null,Ae=null}}}function a(){let R=!1,oe=null,le=null,Ae=null,we=null,Ze=null,Je=null,Et=null,Vt=null;return{setTest:function(et){R||(et?Me(t.STENCIL_TEST):Ee(t.STENCIL_TEST))},setMask:function(et){oe!==et&&!R&&(t.stencilMask(et),oe=et)},setFunc:function(et,Gt,Gn){(le!==et||Ae!==Gt||we!==Gn)&&(t.stencilFunc(et,Gt,Gn),le=et,Ae=Gt,we=Gn)},setOp:function(et,Gt,Gn){(Ze!==et||Je!==Gt||Et!==Gn)&&(t.stencilOp(et,Gt,Gn),Ze=et,Je=Gt,Et=Gn)},setLocked:function(et){R=et},setClear:function(et){Vt!==et&&(t.clearStencil(et),Vt=et)},reset:function(){R=!1,oe=null,le=null,Ae=null,we=null,Ze=null,Je=null,Et=null,Vt=null}}}const l=new r,c=new s,u=new a,h=new WeakMap,p=new WeakMap;let f={},m={},_=new WeakMap,y=[],g=null,d=!1,v=null,x=null,S=null,N=null,A=null,T=null,L=null,w=new He(0,0,0),E=0,F=!1,G=null,Z=null,D=null,j=null,X=null;const K=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,P=0;const O=t.getParameter(t.VERSION);O.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(O)[1]),I=P>=1):O.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),I=P>=2);let Y=null,Q={};const q=t.getParameter(t.SCISSOR_BOX),$=t.getParameter(t.VIEWPORT),ae=new at().fromArray(q),he=new at().fromArray($);function fe(R,oe,le,Ae){const we=new Uint8Array(4),Ze=t.createTexture();t.bindTexture(R,Ze),t.texParameteri(R,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(R,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Je=0;Je<le;Je++)i&&(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)?t.texImage3D(oe,0,t.RGBA,1,1,Ae,0,t.RGBA,t.UNSIGNED_BYTE,we):t.texImage2D(oe+Je,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,we);return Ze}const ge={};ge[t.TEXTURE_2D]=fe(t.TEXTURE_2D,t.TEXTURE_2D,1),ge[t.TEXTURE_CUBE_MAP]=fe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(ge[t.TEXTURE_2D_ARRAY]=fe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ge[t.TEXTURE_3D]=fe(t.TEXTURE_3D,t.TEXTURE_3D,1,1)),l.setClear(0,0,0,1),c.setClear(1),u.setClear(0),Me(t.DEPTH_TEST),c.setFunc(il),Ue(!1),C(hf),Me(t.CULL_FACE),ve(ji);function Me(R){f[R]!==!0&&(t.enable(R),f[R]=!0)}function Ee(R){f[R]!==!1&&(t.disable(R),f[R]=!1)}function Xe(R,oe){return m[R]!==oe?(t.bindFramebuffer(R,oe),m[R]=oe,i&&(R===t.DRAW_FRAMEBUFFER&&(m[t.FRAMEBUFFER]=oe),R===t.FRAMEBUFFER&&(m[t.DRAW_FRAMEBUFFER]=oe)),!0):!1}function z(R,oe){let le=y,Ae=!1;if(R)if(le=_.get(oe),le===void 0&&(le=[],_.set(oe,le)),R.isWebGLMultipleRenderTargets){const we=R.texture;if(le.length!==we.length||le[0]!==t.COLOR_ATTACHMENT0){for(let Ze=0,Je=we.length;Ze<Je;Ze++)le[Ze]=t.COLOR_ATTACHMENT0+Ze;le.length=we.length,Ae=!0}}else le[0]!==t.COLOR_ATTACHMENT0&&(le[0]=t.COLOR_ATTACHMENT0,Ae=!0);else le[0]!==t.BACK&&(le[0]=t.BACK,Ae=!0);Ae&&(n.isWebGL2?t.drawBuffers(le):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(le))}function Ht(R){return g!==R?(t.useProgram(R),g=R,!0):!1}const Se={[rr]:t.FUNC_ADD,[M_]:t.FUNC_SUBTRACT,[E_]:t.FUNC_REVERSE_SUBTRACT};if(i)Se[gf]=t.MIN,Se[vf]=t.MAX;else{const R=e.get("EXT_blend_minmax");R!==null&&(Se[gf]=R.MIN_EXT,Se[vf]=R.MAX_EXT)}const Re={[b_]:t.ZERO,[T_]:t.ONE,[A_]:t.SRC_COLOR,[Iu]:t.SRC_ALPHA,[D_]:t.SRC_ALPHA_SATURATE,[P_]:t.DST_COLOR,[N_]:t.DST_ALPHA,[C_]:t.ONE_MINUS_SRC_COLOR,[Uu]:t.ONE_MINUS_SRC_ALPHA,[L_]:t.ONE_MINUS_DST_COLOR,[R_]:t.ONE_MINUS_DST_ALPHA,[I_]:t.CONSTANT_COLOR,[U_]:t.ONE_MINUS_CONSTANT_COLOR,[k_]:t.CONSTANT_ALPHA,[F_]:t.ONE_MINUS_CONSTANT_ALPHA};function ve(R,oe,le,Ae,we,Ze,Je,Et,Vt,et){if(R===ji){d===!0&&(Ee(t.BLEND),d=!1);return}if(d===!1&&(Me(t.BLEND),d=!0),R!==w_){if(R!==v||et!==F){if((x!==rr||A!==rr)&&(t.blendEquation(t.FUNC_ADD),x=rr,A=rr),et)switch(R){case os:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ff:t.blendFunc(t.ONE,t.ONE);break;case pf:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case mf:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case os:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ff:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case pf:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case mf:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}S=null,N=null,T=null,L=null,w.set(0,0,0),E=0,v=R,F=et}return}we=we||oe,Ze=Ze||le,Je=Je||Ae,(oe!==x||we!==A)&&(t.blendEquationSeparate(Se[oe],Se[we]),x=oe,A=we),(le!==S||Ae!==N||Ze!==T||Je!==L)&&(t.blendFuncSeparate(Re[le],Re[Ae],Re[Ze],Re[Je]),S=le,N=Ae,T=Ze,L=Je),(Et.equals(w)===!1||Vt!==E)&&(t.blendColor(Et.r,Et.g,Et.b,Vt),w.copy(Et),E=Vt),v=R,F=!1}function ot(R,oe){R.side===Kn?Ee(t.CULL_FACE):Me(t.CULL_FACE);let le=R.side===an;oe&&(le=!le),Ue(le),R.blending===os&&R.transparent===!1?ve(ji):ve(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),c.setFunc(R.depthFunc),c.setTest(R.depthTest),c.setMask(R.depthWrite),l.setMask(R.colorWrite);const Ae=R.stencilWrite;u.setTest(Ae),Ae&&(u.setMask(R.stencilWriteMask),u.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),u.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),H(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Me(t.SAMPLE_ALPHA_TO_COVERAGE):Ee(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(R){G!==R&&(R?t.frontFace(t.CW):t.frontFace(t.CCW),G=R)}function C(R){R!==__?(Me(t.CULL_FACE),R!==Z&&(R===hf?t.cullFace(t.BACK):R===y_?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ee(t.CULL_FACE),Z=R}function M(R){R!==D&&(I&&t.lineWidth(R),D=R)}function H(R,oe,le){R?(Me(t.POLYGON_OFFSET_FILL),(j!==oe||X!==le)&&(t.polygonOffset(oe,le),j=oe,X=le)):Ee(t.POLYGON_OFFSET_FILL)}function ne(R){R?Me(t.SCISSOR_TEST):Ee(t.SCISSOR_TEST)}function ee(R){R===void 0&&(R=t.TEXTURE0+K-1),Y!==R&&(t.activeTexture(R),Y=R)}function ie(R,oe,le){le===void 0&&(Y===null?le=t.TEXTURE0+K-1:le=Y);let Ae=Q[le];Ae===void 0&&(Ae={type:void 0,texture:void 0},Q[le]=Ae),(Ae.type!==R||Ae.texture!==oe)&&(Y!==le&&(t.activeTexture(le),Y=le),t.bindTexture(R,oe||ge[R]),Ae.type=R,Ae.texture=oe)}function xe(){const R=Q[Y];R!==void 0&&R.type!==void 0&&(t.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function ce(){try{t.compressedTexImage2D.apply(t,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function pe(){try{t.compressedTexImage3D.apply(t,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Te(){try{t.texSubImage2D.apply(t,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ke(){try{t.texSubImage3D.apply(t,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function J(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function $e(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ve(){try{t.texStorage2D.apply(t,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ne(){try{t.texStorage3D.apply(t,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ye(){try{t.texImage2D.apply(t,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function me(){try{t.texImage3D.apply(t,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function De(R){ae.equals(R)===!1&&(t.scissor(R.x,R.y,R.z,R.w),ae.copy(R))}function Ye(R){he.equals(R)===!1&&(t.viewport(R.x,R.y,R.z,R.w),he.copy(R))}function ht(R,oe){let le=p.get(oe);le===void 0&&(le=new WeakMap,p.set(oe,le));let Ae=le.get(R);Ae===void 0&&(Ae=t.getUniformBlockIndex(oe,R.name),le.set(R,Ae))}function Oe(R,oe){const Ae=p.get(oe).get(R);h.get(oe)!==Ae&&(t.uniformBlockBinding(oe,Ae,R.__bindingPointIndex),h.set(oe,Ae))}function re(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),i===!0&&(t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),f={},Y=null,Q={},m={},_=new WeakMap,y=[],g=null,d=!1,v=null,x=null,S=null,N=null,A=null,T=null,L=null,w=new He(0,0,0),E=0,F=!1,G=null,Z=null,D=null,j=null,X=null,ae.set(0,0,t.canvas.width,t.canvas.height),he.set(0,0,t.canvas.width,t.canvas.height),l.reset(),c.reset(),u.reset()}return{buffers:{color:l,depth:c,stencil:u},enable:Me,disable:Ee,bindFramebuffer:Xe,drawBuffers:z,useProgram:Ht,setBlending:ve,setMaterial:ot,setFlipSided:Ue,setCullFace:C,setLineWidth:M,setPolygonOffset:H,setScissorTest:ne,activeTexture:ee,bindTexture:ie,unbindTexture:xe,compressedTexImage2D:ce,compressedTexImage3D:pe,texImage2D:ye,texImage3D:me,updateUBOMapping:ht,uniformBlockBinding:Oe,texStorage2D:Ve,texStorage3D:Ne,texSubImage2D:Te,texSubImage3D:ke,compressedTexSubImage2D:J,compressedTexSubImage3D:$e,scissor:De,viewport:Ye,reset:re}}function gb(t,e,n,i,r,s,a){const l=r.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let p;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,M){return m?new OffscreenCanvas(C,M):ll("canvas")}function y(C,M,H,ne){let ee=1;if((C.width>ne||C.height>ne)&&(ee=ne/Math.max(C.width,C.height)),ee<1||M===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){const ie=M?Hu:Math.floor,xe=ie(ee*C.width),ce=ie(ee*C.height);p===void 0&&(p=_(xe,ce));const pe=H?_(xe,ce):p;return pe.width=xe,pe.height=ce,pe.getContext("2d").drawImage(C,0,0,xe,ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+xe+"x"+ce+")."),pe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function g(C){return qf(C.width)&&qf(C.height)}function d(C){return l?!1:C.wrapS!==Fn||C.wrapT!==Fn||C.minFilter!==qt&&C.minFilter!==Mn}function v(C,M){return C.generateMipmaps&&M&&C.minFilter!==qt&&C.minFilter!==Mn}function x(C){t.generateMipmap(C)}function S(C,M,H,ne,ee=!1){if(l===!1)return M;if(C!==null){if(t[C]!==void 0)return t[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ie=M;if(M===t.RED&&(H===t.FLOAT&&(ie=t.R32F),H===t.HALF_FLOAT&&(ie=t.R16F),H===t.UNSIGNED_BYTE&&(ie=t.R8)),M===t.RED_INTEGER&&(H===t.UNSIGNED_BYTE&&(ie=t.R8UI),H===t.UNSIGNED_SHORT&&(ie=t.R16UI),H===t.UNSIGNED_INT&&(ie=t.R32UI),H===t.BYTE&&(ie=t.R8I),H===t.SHORT&&(ie=t.R16I),H===t.INT&&(ie=t.R32I)),M===t.RG&&(H===t.FLOAT&&(ie=t.RG32F),H===t.HALF_FLOAT&&(ie=t.RG16F),H===t.UNSIGNED_BYTE&&(ie=t.RG8)),M===t.RGBA){const xe=ee?rl:Qe.getTransfer(ne);H===t.FLOAT&&(ie=t.RGBA32F),H===t.HALF_FLOAT&&(ie=t.RGBA16F),H===t.UNSIGNED_BYTE&&(ie=xe===it?t.SRGB8_ALPHA8:t.RGBA8),H===t.UNSIGNED_SHORT_4_4_4_4&&(ie=t.RGBA4),H===t.UNSIGNED_SHORT_5_5_5_1&&(ie=t.RGB5_A1)}return(ie===t.R16F||ie===t.R32F||ie===t.RG16F||ie===t.RG32F||ie===t.RGBA16F||ie===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function N(C,M,H){return v(C,H)===!0||C.isFramebufferTexture&&C.minFilter!==qt&&C.minFilter!==Mn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function A(C){return C===qt||C===xf||C===lc?t.NEAREST:t.LINEAR}function T(C){const M=C.target;M.removeEventListener("dispose",T),w(M),M.isVideoTexture&&h.delete(M)}function L(C){const M=C.target;M.removeEventListener("dispose",L),F(M)}function w(C){const M=i.get(C);if(M.__webglInit===void 0)return;const H=C.source,ne=f.get(H);if(ne){const ee=ne[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&E(C),Object.keys(ne).length===0&&f.delete(H)}i.remove(C)}function E(C){const M=i.get(C);t.deleteTexture(M.__webglTexture);const H=C.source,ne=f.get(H);delete ne[M.__cacheKey],a.memory.textures--}function F(C){const M=C.texture,H=i.get(C),ne=i.get(M);if(ne.__webglTexture!==void 0&&(t.deleteTexture(ne.__webglTexture),a.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(H.__webglFramebuffer[ee]))for(let ie=0;ie<H.__webglFramebuffer[ee].length;ie++)t.deleteFramebuffer(H.__webglFramebuffer[ee][ie]);else t.deleteFramebuffer(H.__webglFramebuffer[ee]);H.__webglDepthbuffer&&t.deleteRenderbuffer(H.__webglDepthbuffer[ee])}else{if(Array.isArray(H.__webglFramebuffer))for(let ee=0;ee<H.__webglFramebuffer.length;ee++)t.deleteFramebuffer(H.__webglFramebuffer[ee]);else t.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&t.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&t.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let ee=0;ee<H.__webglColorRenderbuffer.length;ee++)H.__webglColorRenderbuffer[ee]&&t.deleteRenderbuffer(H.__webglColorRenderbuffer[ee]);H.__webglDepthRenderbuffer&&t.deleteRenderbuffer(H.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let ee=0,ie=M.length;ee<ie;ee++){const xe=i.get(M[ee]);xe.__webglTexture&&(t.deleteTexture(xe.__webglTexture),a.memory.textures--),i.remove(M[ee])}i.remove(M),i.remove(C)}let G=0;function Z(){G=0}function D(){const C=G;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),G+=1,C}function j(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function X(C,M){const H=i.get(C);if(C.isVideoTexture&&ot(C),C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){const ne=C.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(H,C,M);return}}n.bindTexture(t.TEXTURE_2D,H.__webglTexture,t.TEXTURE0+M)}function K(C,M){const H=i.get(C);if(C.version>0&&H.__version!==C.version){ae(H,C,M);return}n.bindTexture(t.TEXTURE_2D_ARRAY,H.__webglTexture,t.TEXTURE0+M)}function I(C,M){const H=i.get(C);if(C.version>0&&H.__version!==C.version){ae(H,C,M);return}n.bindTexture(t.TEXTURE_3D,H.__webglTexture,t.TEXTURE0+M)}function P(C,M){const H=i.get(C);if(C.version>0&&H.__version!==C.version){he(H,C,M);return}n.bindTexture(t.TEXTURE_CUBE_MAP,H.__webglTexture,t.TEXTURE0+M)}const O={[Ou]:t.REPEAT,[Fn]:t.CLAMP_TO_EDGE,[ju]:t.MIRRORED_REPEAT},Y={[qt]:t.NEAREST,[xf]:t.NEAREST_MIPMAP_NEAREST,[lc]:t.NEAREST_MIPMAP_LINEAR,[Mn]:t.LINEAR,[Z_]:t.LINEAR_MIPMAP_NEAREST,[_a]:t.LINEAR_MIPMAP_LINEAR},Q={[uy]:t.NEVER,[gy]:t.ALWAYS,[dy]:t.LESS,[uv]:t.LEQUAL,[hy]:t.EQUAL,[my]:t.GEQUAL,[fy]:t.GREATER,[py]:t.NOTEQUAL};function q(C,M,H){if(H?(t.texParameteri(C,t.TEXTURE_WRAP_S,O[M.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,O[M.wrapT]),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,O[M.wrapR]),t.texParameteri(C,t.TEXTURE_MAG_FILTER,Y[M.magFilter]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,Y[M.minFilter])):(t.texParameteri(C,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(C,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,t.CLAMP_TO_EDGE),(M.wrapS!==Fn||M.wrapT!==Fn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(C,t.TEXTURE_MAG_FILTER,A(M.magFilter)),t.texParameteri(C,t.TEXTURE_MIN_FILTER,A(M.minFilter)),M.minFilter!==qt&&M.minFilter!==Mn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,Q[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const ne=e.get("EXT_texture_filter_anisotropic");if(M.magFilter===qt||M.minFilter!==lc&&M.minFilter!==_a||M.type===Ri&&e.has("OES_texture_float_linear")===!1||l===!1&&M.type===ya&&e.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||i.get(M).__currentAnisotropy)&&(t.texParameterf(C,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy)}}function $(C,M){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",T));const ne=M.source;let ee=f.get(ne);ee===void 0&&(ee={},f.set(ne,ee));const ie=j(M);if(ie!==C.__cacheKey){ee[ie]===void 0&&(ee[ie]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ee[ie].usedTimes++;const xe=ee[C.__cacheKey];xe!==void 0&&(ee[C.__cacheKey].usedTimes--,xe.usedTimes===0&&E(M)),C.__cacheKey=ie,C.__webglTexture=ee[ie].texture}return H}function ae(C,M,H){let ne=t.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ne=t.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ne=t.TEXTURE_3D);const ee=$(C,M),ie=M.source;n.bindTexture(ne,C.__webglTexture,t.TEXTURE0+H);const xe=i.get(ie);if(ie.version!==xe.__version||ee===!0){n.activeTexture(t.TEXTURE0+H);const ce=Qe.getPrimaries(Qe.workingColorSpace),pe=M.colorSpace===En?null:Qe.getPrimaries(M.colorSpace),Te=M.colorSpace===En||ce===pe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const ke=d(M)&&g(M.image)===!1;let J=y(M.image,ke,!1,r.maxTextureSize);J=Ue(M,J);const $e=g(J)||l,Ve=s.convert(M.format,M.colorSpace);let Ne=s.convert(M.type),ye=S(M.internalFormat,Ve,Ne,M.colorSpace,M.isVideoTexture);q(ne,M,$e);let me;const De=M.mipmaps,Ye=l&&M.isVideoTexture!==!0&&ye!==ov,ht=xe.__version===void 0||ee===!0,Oe=N(M,J,$e);if(M.isDepthTexture)ye=t.DEPTH_COMPONENT,l?M.type===Ri?ye=t.DEPTH_COMPONENT32F:M.type===Ni?ye=t.DEPTH_COMPONENT24:M.type===dr?ye=t.DEPTH24_STENCIL8:ye=t.DEPTH_COMPONENT16:M.type===Ri&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===hr&&ye===t.DEPTH_COMPONENT&&M.type!==zd&&M.type!==Ni&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=Ni,Ne=s.convert(M.type)),M.format===xs&&ye===t.DEPTH_COMPONENT&&(ye=t.DEPTH_STENCIL,M.type!==dr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=dr,Ne=s.convert(M.type))),ht&&(Ye?n.texStorage2D(t.TEXTURE_2D,1,ye,J.width,J.height):n.texImage2D(t.TEXTURE_2D,0,ye,J.width,J.height,0,Ve,Ne,null));else if(M.isDataTexture)if(De.length>0&&$e){Ye&&ht&&n.texStorage2D(t.TEXTURE_2D,Oe,ye,De[0].width,De[0].height);for(let re=0,R=De.length;re<R;re++)me=De[re],Ye?n.texSubImage2D(t.TEXTURE_2D,re,0,0,me.width,me.height,Ve,Ne,me.data):n.texImage2D(t.TEXTURE_2D,re,ye,me.width,me.height,0,Ve,Ne,me.data);M.generateMipmaps=!1}else Ye?(ht&&n.texStorage2D(t.TEXTURE_2D,Oe,ye,J.width,J.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,J.width,J.height,Ve,Ne,J.data)):n.texImage2D(t.TEXTURE_2D,0,ye,J.width,J.height,0,Ve,Ne,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ye&&ht&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Oe,ye,De[0].width,De[0].height,J.depth);for(let re=0,R=De.length;re<R;re++)me=De[re],M.format!==On?Ve!==null?Ye?n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,re,0,0,0,me.width,me.height,J.depth,Ve,me.data,0,0):n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,re,ye,me.width,me.height,J.depth,0,me.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?n.texSubImage3D(t.TEXTURE_2D_ARRAY,re,0,0,0,me.width,me.height,J.depth,Ve,Ne,me.data):n.texImage3D(t.TEXTURE_2D_ARRAY,re,ye,me.width,me.height,J.depth,0,Ve,Ne,me.data)}else{Ye&&ht&&n.texStorage2D(t.TEXTURE_2D,Oe,ye,De[0].width,De[0].height);for(let re=0,R=De.length;re<R;re++)me=De[re],M.format!==On?Ve!==null?Ye?n.compressedTexSubImage2D(t.TEXTURE_2D,re,0,0,me.width,me.height,Ve,me.data):n.compressedTexImage2D(t.TEXTURE_2D,re,ye,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?n.texSubImage2D(t.TEXTURE_2D,re,0,0,me.width,me.height,Ve,Ne,me.data):n.texImage2D(t.TEXTURE_2D,re,ye,me.width,me.height,0,Ve,Ne,me.data)}else if(M.isDataArrayTexture)Ye?(ht&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Oe,ye,J.width,J.height,J.depth),n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,Ve,Ne,J.data)):n.texImage3D(t.TEXTURE_2D_ARRAY,0,ye,J.width,J.height,J.depth,0,Ve,Ne,J.data);else if(M.isData3DTexture)Ye?(ht&&n.texStorage3D(t.TEXTURE_3D,Oe,ye,J.width,J.height,J.depth),n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,Ve,Ne,J.data)):n.texImage3D(t.TEXTURE_3D,0,ye,J.width,J.height,J.depth,0,Ve,Ne,J.data);else if(M.isFramebufferTexture){if(ht)if(Ye)n.texStorage2D(t.TEXTURE_2D,Oe,ye,J.width,J.height);else{let re=J.width,R=J.height;for(let oe=0;oe<Oe;oe++)n.texImage2D(t.TEXTURE_2D,oe,ye,re,R,0,Ve,Ne,null),re>>=1,R>>=1}}else if(De.length>0&&$e){Ye&&ht&&n.texStorage2D(t.TEXTURE_2D,Oe,ye,De[0].width,De[0].height);for(let re=0,R=De.length;re<R;re++)me=De[re],Ye?n.texSubImage2D(t.TEXTURE_2D,re,0,0,Ve,Ne,me):n.texImage2D(t.TEXTURE_2D,re,ye,Ve,Ne,me);M.generateMipmaps=!1}else Ye?(ht&&n.texStorage2D(t.TEXTURE_2D,Oe,ye,J.width,J.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,Ve,Ne,J)):n.texImage2D(t.TEXTURE_2D,0,ye,Ve,Ne,J);v(M,$e)&&x(ne),xe.__version=ie.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function he(C,M,H){if(M.image.length!==6)return;const ne=$(C,M),ee=M.source;n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+H);const ie=i.get(ee);if(ee.version!==ie.__version||ne===!0){n.activeTexture(t.TEXTURE0+H);const xe=Qe.getPrimaries(Qe.workingColorSpace),ce=M.colorSpace===En?null:Qe.getPrimaries(M.colorSpace),pe=M.colorSpace===En||xe===ce?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const Te=M.isCompressedTexture||M.image[0].isCompressedTexture,ke=M.image[0]&&M.image[0].isDataTexture,J=[];for(let re=0;re<6;re++)!Te&&!ke?J[re]=y(M.image[re],!1,!0,r.maxCubemapSize):J[re]=ke?M.image[re].image:M.image[re],J[re]=Ue(M,J[re]);const $e=J[0],Ve=g($e)||l,Ne=s.convert(M.format,M.colorSpace),ye=s.convert(M.type),me=S(M.internalFormat,Ne,ye,M.colorSpace),De=l&&M.isVideoTexture!==!0,Ye=ie.__version===void 0||ne===!0;let ht=N(M,$e,Ve);q(t.TEXTURE_CUBE_MAP,M,Ve);let Oe;if(Te){De&&Ye&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ht,me,$e.width,$e.height);for(let re=0;re<6;re++){Oe=J[re].mipmaps;for(let R=0;R<Oe.length;R++){const oe=Oe[R];M.format!==On?Ne!==null?De?n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,R,0,0,oe.width,oe.height,Ne,oe.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,R,me,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,R,0,0,oe.width,oe.height,Ne,ye,oe.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,R,me,oe.width,oe.height,0,Ne,ye,oe.data)}}}else{Oe=M.mipmaps,De&&Ye&&(Oe.length>0&&ht++,n.texStorage2D(t.TEXTURE_CUBE_MAP,ht,me,J[0].width,J[0].height));for(let re=0;re<6;re++)if(ke){De?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,J[re].width,J[re].height,Ne,ye,J[re].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,me,J[re].width,J[re].height,0,Ne,ye,J[re].data);for(let R=0;R<Oe.length;R++){const le=Oe[R].image[re].image;De?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,R+1,0,0,le.width,le.height,Ne,ye,le.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,R+1,me,le.width,le.height,0,Ne,ye,le.data)}}else{De?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ne,ye,J[re]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,me,Ne,ye,J[re]);for(let R=0;R<Oe.length;R++){const oe=Oe[R];De?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,R+1,0,0,Ne,ye,oe.image[re]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,R+1,me,Ne,ye,oe.image[re])}}}v(M,Ve)&&x(t.TEXTURE_CUBE_MAP),ie.__version=ee.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function fe(C,M,H,ne,ee,ie){const xe=s.convert(H.format,H.colorSpace),ce=s.convert(H.type),pe=S(H.internalFormat,xe,ce,H.colorSpace);if(!i.get(M).__hasExternalTextures){const ke=Math.max(1,M.width>>ie),J=Math.max(1,M.height>>ie);ee===t.TEXTURE_3D||ee===t.TEXTURE_2D_ARRAY?n.texImage3D(ee,ie,pe,ke,J,M.depth,0,xe,ce,null):n.texImage2D(ee,ie,pe,ke,J,0,xe,ce,null)}n.bindFramebuffer(t.FRAMEBUFFER,C),ve(M)?c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ne,ee,i.get(H).__webglTexture,0,Re(M)):(ee===t.TEXTURE_2D||ee>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ne,ee,i.get(H).__webglTexture,ie),n.bindFramebuffer(t.FRAMEBUFFER,null)}function ge(C,M,H){if(t.bindRenderbuffer(t.RENDERBUFFER,C),M.depthBuffer&&!M.stencilBuffer){let ne=l===!0?t.DEPTH_COMPONENT24:t.DEPTH_COMPONENT16;if(H||ve(M)){const ee=M.depthTexture;ee&&ee.isDepthTexture&&(ee.type===Ri?ne=t.DEPTH_COMPONENT32F:ee.type===Ni&&(ne=t.DEPTH_COMPONENT24));const ie=Re(M);ve(M)?c.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ie,ne,M.width,M.height):t.renderbufferStorageMultisample(t.RENDERBUFFER,ie,ne,M.width,M.height)}else t.renderbufferStorage(t.RENDERBUFFER,ne,M.width,M.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,C)}else if(M.depthBuffer&&M.stencilBuffer){const ne=Re(M);H&&ve(M)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,ne,t.DEPTH24_STENCIL8,M.width,M.height):ve(M)?c.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ne,t.DEPTH24_STENCIL8,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_STENCIL,M.width,M.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,C)}else{const ne=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let ee=0;ee<ne.length;ee++){const ie=ne[ee],xe=s.convert(ie.format,ie.colorSpace),ce=s.convert(ie.type),pe=S(ie.internalFormat,xe,ce,ie.colorSpace),Te=Re(M);H&&ve(M)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Te,pe,M.width,M.height):ve(M)?c.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Te,pe,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,pe,M.width,M.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Me(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);const ne=i.get(M.depthTexture).__webglTexture,ee=Re(M);if(M.depthTexture.format===hr)ve(M)?c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ne,0,ee):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ne,0);else if(M.depthTexture.format===xs)ve(M)?c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ne,0,ee):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Ee(C){const M=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Me(M.__webglFramebuffer,C)}else if(H){M.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[ne]),M.__webglDepthbuffer[ne]=t.createRenderbuffer(),ge(M.__webglDepthbuffer[ne],C,!1)}else n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=t.createRenderbuffer(),ge(M.__webglDepthbuffer,C,!1);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Xe(C,M,H){const ne=i.get(C);M!==void 0&&fe(ne.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),H!==void 0&&Ee(C)}function z(C){const M=C.texture,H=i.get(C),ne=i.get(M);C.addEventListener("dispose",L),C.isWebGLMultipleRenderTargets!==!0&&(ne.__webglTexture===void 0&&(ne.__webglTexture=t.createTexture()),ne.__version=M.version,a.memory.textures++);const ee=C.isWebGLCubeRenderTarget===!0,ie=C.isWebGLMultipleRenderTargets===!0,xe=g(C)||l;if(ee){H.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(l&&M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[ce]=[];for(let pe=0;pe<M.mipmaps.length;pe++)H.__webglFramebuffer[ce][pe]=t.createFramebuffer()}else H.__webglFramebuffer[ce]=t.createFramebuffer()}else{if(l&&M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let ce=0;ce<M.mipmaps.length;ce++)H.__webglFramebuffer[ce]=t.createFramebuffer()}else H.__webglFramebuffer=t.createFramebuffer();if(ie)if(r.drawBuffers){const ce=C.texture;for(let pe=0,Te=ce.length;pe<Te;pe++){const ke=i.get(ce[pe]);ke.__webglTexture===void 0&&(ke.__webglTexture=t.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(l&&C.samples>0&&ve(C)===!1){const ce=ie?M:[M];H.__webglMultisampledFramebuffer=t.createFramebuffer(),H.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let pe=0;pe<ce.length;pe++){const Te=ce[pe];H.__webglColorRenderbuffer[pe]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,H.__webglColorRenderbuffer[pe]);const ke=s.convert(Te.format,Te.colorSpace),J=s.convert(Te.type),$e=S(Te.internalFormat,ke,J,Te.colorSpace,C.isXRRenderTarget===!0),Ve=Re(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ve,$e,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,H.__webglColorRenderbuffer[pe])}t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=t.createRenderbuffer(),ge(H.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ee){n.bindTexture(t.TEXTURE_CUBE_MAP,ne.__webglTexture),q(t.TEXTURE_CUBE_MAP,M,xe);for(let ce=0;ce<6;ce++)if(l&&M.mipmaps&&M.mipmaps.length>0)for(let pe=0;pe<M.mipmaps.length;pe++)fe(H.__webglFramebuffer[ce][pe],C,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,pe);else fe(H.__webglFramebuffer[ce],C,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);v(M,xe)&&x(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ie){const ce=C.texture;for(let pe=0,Te=ce.length;pe<Te;pe++){const ke=ce[pe],J=i.get(ke);n.bindTexture(t.TEXTURE_2D,J.__webglTexture),q(t.TEXTURE_2D,ke,xe),fe(H.__webglFramebuffer,C,ke,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,0),v(ke,xe)&&x(t.TEXTURE_2D)}n.unbindTexture()}else{let ce=t.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(l?ce=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(ce,ne.__webglTexture),q(ce,M,xe),l&&M.mipmaps&&M.mipmaps.length>0)for(let pe=0;pe<M.mipmaps.length;pe++)fe(H.__webglFramebuffer[pe],C,M,t.COLOR_ATTACHMENT0,ce,pe);else fe(H.__webglFramebuffer,C,M,t.COLOR_ATTACHMENT0,ce,0);v(M,xe)&&x(ce),n.unbindTexture()}C.depthBuffer&&Ee(C)}function Ht(C){const M=g(C)||l,H=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let ne=0,ee=H.length;ne<ee;ne++){const ie=H[ne];if(v(ie,M)){const xe=C.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,ce=i.get(ie).__webglTexture;n.bindTexture(xe,ce),x(xe),n.unbindTexture()}}}function Se(C){if(l&&C.samples>0&&ve(C)===!1){const M=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],H=C.width,ne=C.height;let ee=t.COLOR_BUFFER_BIT;const ie=[],xe=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ce=i.get(C),pe=C.isWebGLMultipleRenderTargets===!0;if(pe)for(let Te=0;Te<M.length;Te++)n.bindFramebuffer(t.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Te,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ce.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Te,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Te=0;Te<M.length;Te++){ie.push(t.COLOR_ATTACHMENT0+Te),C.depthBuffer&&ie.push(xe);const ke=ce.__ignoreDepthValues!==void 0?ce.__ignoreDepthValues:!1;if(ke===!1&&(C.depthBuffer&&(ee|=t.DEPTH_BUFFER_BIT),C.stencilBuffer&&(ee|=t.STENCIL_BUFFER_BIT)),pe&&t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ce.__webglColorRenderbuffer[Te]),ke===!0&&(t.invalidateFramebuffer(t.READ_FRAMEBUFFER,[xe]),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[xe])),pe){const J=i.get(M[Te]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,J,0)}t.blitFramebuffer(0,0,H,ne,0,0,H,ne,ee,t.NEAREST),u&&t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ie)}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),pe)for(let Te=0;Te<M.length;Te++){n.bindFramebuffer(t.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Te,t.RENDERBUFFER,ce.__webglColorRenderbuffer[Te]);const ke=i.get(M[Te]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ce.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Te,t.TEXTURE_2D,ke,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}}function Re(C){return Math.min(r.maxSamples,C.samples)}function ve(C){const M=i.get(C);return l&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ot(C){const M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Ue(C,M){const H=C.colorSpace,ne=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===zu||H!==mi&&H!==En&&(Qe.getTransfer(H)===it?l===!1?e.has("EXT_sRGB")===!0&&ne===On?(C.format=zu,C.minFilter=Mn,C.generateMipmaps=!1):M=hv.sRGBToLinear(M):(ne!==On||ee!==Bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}this.allocateTextureUnit=D,this.resetTextureUnits=Z,this.setTexture2D=X,this.setTexture2DArray=K,this.setTexture3D=I,this.setTextureCube=P,this.rebindTextures=Xe,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ve}function vb(t,e,n){const i=n.isWebGL2;function r(s,a=En){let l;const c=Qe.getTransfer(a);if(s===Bi)return t.UNSIGNED_BYTE;if(s===nv)return t.UNSIGNED_SHORT_4_4_4_4;if(s===iv)return t.UNSIGNED_SHORT_5_5_5_1;if(s===J_)return t.BYTE;if(s===ey)return t.SHORT;if(s===zd)return t.UNSIGNED_SHORT;if(s===tv)return t.INT;if(s===Ni)return t.UNSIGNED_INT;if(s===Ri)return t.FLOAT;if(s===ya)return i?t.HALF_FLOAT:(l=e.get("OES_texture_half_float"),l!==null?l.HALF_FLOAT_OES:null);if(s===ty)return t.ALPHA;if(s===On)return t.RGBA;if(s===ny)return t.LUMINANCE;if(s===iy)return t.LUMINANCE_ALPHA;if(s===hr)return t.DEPTH_COMPONENT;if(s===xs)return t.DEPTH_STENCIL;if(s===zu)return l=e.get("EXT_sRGB"),l!==null?l.SRGB_ALPHA_EXT:null;if(s===ry)return t.RED;if(s===rv)return t.RED_INTEGER;if(s===sy)return t.RG;if(s===sv)return t.RG_INTEGER;if(s===av)return t.RGBA_INTEGER;if(s===cc||s===uc||s===dc||s===hc)if(c===it)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(s===cc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===uc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===dc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===hc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(s===cc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===uc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===dc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===hc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===_f||s===yf||s===Sf||s===wf)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(s===_f)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===yf)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Sf)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===wf)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===ov)return l=e.get("WEBGL_compressed_texture_etc1"),l!==null?l.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Mf||s===Ef)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(s===Mf)return c===it?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(s===Ef)return c===it?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===bf||s===Tf||s===Af||s===Cf||s===Nf||s===Rf||s===Pf||s===Lf||s===Df||s===If||s===Uf||s===kf||s===Ff||s===Of)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(s===bf)return c===it?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Tf)return c===it?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Af)return c===it?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Cf)return c===it?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Nf)return c===it?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Rf)return c===it?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Pf)return c===it?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Lf)return c===it?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Df)return c===it?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===If)return c===it?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Uf)return c===it?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===kf)return c===it?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ff)return c===it?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Of)return c===it?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===fc||s===jf||s===zf)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(s===fc)return c===it?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===jf)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===zf)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===ay||s===Bf||s===Hf||s===Vf)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(s===fc)return l.COMPRESSED_RED_RGTC1_EXT;if(s===Bf)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Hf)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Vf)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===dr?i?t.UNSIGNED_INT_24_8:(l=e.get("WEBGL_depth_texture"),l!==null?l.UNSIGNED_INT_24_8_WEBGL:null):t[s]!==void 0?t[s]:null}return{convert:r}}class xb extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ws extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _b={type:"move"};class Oc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ws,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ws,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ws,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const l=this._targetRay,c=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const y of e.hand.values()){const g=n.getJointPose(y,i),d=this._getHandJoint(u,y);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const h=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],f=h.position.distanceTo(p.position),m=.02,_=.005;u.inputState.pinching&&f>m+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=m-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(_b)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Ws;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}class yb extends Ms{constructor(e,n){super();const i=this;let r=null,s=1,a=null,l="local-floor",c=1,u=null,h=null,p=null,f=null,m=null,_=null;const y=n.getContextAttributes();let g=null,d=null;const v=[],x=[],S=new Ge;let N=null;const A=new dn;A.layers.enable(1),A.viewport=new at;const T=new dn;T.layers.enable(2),T.viewport=new at;const L=[A,T],w=new xb;w.layers.enable(1),w.layers.enable(2);let E=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let $=v[q];return $===void 0&&($=new Oc,v[q]=$),$.getTargetRaySpace()},this.getControllerGrip=function(q){let $=v[q];return $===void 0&&($=new Oc,v[q]=$),$.getGripSpace()},this.getHand=function(q){let $=v[q];return $===void 0&&($=new Oc,v[q]=$),$.getHandSpace()};function G(q){const $=x.indexOf(q.inputSource);if($===-1)return;const ae=v[$];ae!==void 0&&(ae.update(q.inputSource,q.frame,u||a),ae.dispatchEvent({type:q.type,data:q.inputSource}))}function Z(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",D);for(let q=0;q<v.length;q++){const $=x[q];$!==null&&(x[q]=null,v[q].disconnect($))}E=null,F=null,e.setRenderTarget(g),m=null,f=null,p=null,r=null,d=null,Q.stop(),i.isPresenting=!1,e.setPixelRatio(N),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){l=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(q){u=q},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return p},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",D),y.xrCompatible!==!0&&await n.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(S),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const $={antialias:r.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,n,$),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),d=new _r(m.framebufferWidth,m.framebufferHeight,{format:On,type:Bi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let $=null,ae=null,he=null;y.depth&&(he=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,$=y.stencil?xs:hr,ae=y.stencil?dr:Ni);const fe={colorFormat:n.RGBA8,depthFormat:he,scaleFactor:s};p=new XRWebGLBinding(r,n),f=p.createProjectionLayer(fe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),d=new _r(f.textureWidth,f.textureHeight,{format:On,type:Bi,depthTexture:new bv(f.textureWidth,f.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0});const ge=e.properties.get(d);ge.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await r.requestReferenceSpace(l),Q.setContext(r),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function D(q){for(let $=0;$<q.removed.length;$++){const ae=q.removed[$],he=x.indexOf(ae);he>=0&&(x[he]=null,v[he].disconnect(ae))}for(let $=0;$<q.added.length;$++){const ae=q.added[$];let he=x.indexOf(ae);if(he===-1){for(let ge=0;ge<v.length;ge++)if(ge>=x.length){x.push(ae),he=ge;break}else if(x[ge]===null){x[ge]=ae,he=ge;break}if(he===-1)break}const fe=v[he];fe&&fe.connect(ae)}}const j=new U,X=new U;function K(q,$,ae){j.setFromMatrixPosition($.matrixWorld),X.setFromMatrixPosition(ae.matrixWorld);const he=j.distanceTo(X),fe=$.projectionMatrix.elements,ge=ae.projectionMatrix.elements,Me=fe[14]/(fe[10]-1),Ee=fe[14]/(fe[10]+1),Xe=(fe[9]+1)/fe[5],z=(fe[9]-1)/fe[5],Ht=(fe[8]-1)/fe[0],Se=(ge[8]+1)/ge[0],Re=Me*Ht,ve=Me*Se,ot=he/(-Ht+Se),Ue=ot*-Ht;$.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ue),q.translateZ(ot),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();const C=Me+ot,M=Ee+ot,H=Re-Ue,ne=ve+(he-Ue),ee=Xe*Ee/M*C,ie=z*Ee/M*C;q.projectionMatrix.makePerspective(H,ne,ee,ie,C,M),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function I(q,$){$===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices($.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;w.near=T.near=A.near=q.near,w.far=T.far=A.far=q.far,(E!==w.near||F!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),E=w.near,F=w.far);const $=q.parent,ae=w.cameras;I(w,$);for(let he=0;he<ae.length;he++)I(ae[he],$);ae.length===2?K(w,A,T):w.projectionMatrix.copy(A.projectionMatrix),P(q,w,$)};function P(q,$,ae){ae===null?q.matrix.copy($.matrixWorld):(q.matrix.copy(ae.matrixWorld),q.matrix.invert(),q.matrix.multiply($.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Bu*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)};let O=null;function Y(q,$){if(h=$.getViewerPose(u||a),_=$,h!==null){const ae=h.views;m!==null&&(e.setRenderTargetFramebuffer(d,m.framebuffer),e.setRenderTarget(d));let he=!1;ae.length!==w.cameras.length&&(w.cameras.length=0,he=!0);for(let fe=0;fe<ae.length;fe++){const ge=ae[fe];let Me=null;if(m!==null)Me=m.getViewport(ge);else{const Xe=p.getViewSubImage(f,ge);Me=Xe.viewport,fe===0&&(e.setRenderTargetTextures(d,Xe.colorTexture,f.ignoreDepthValues?void 0:Xe.depthStencilTexture),e.setRenderTarget(d))}let Ee=L[fe];Ee===void 0&&(Ee=new dn,Ee.layers.enable(fe),Ee.viewport=new at,L[fe]=Ee),Ee.matrix.fromArray(ge.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(ge.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Me.x,Me.y,Me.width,Me.height),fe===0&&(w.matrix.copy(Ee.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),he===!0&&w.cameras.push(Ee)}}for(let ae=0;ae<v.length;ae++){const he=x[ae],fe=v[ae];he!==null&&fe!==void 0&&fe.update(he,$,u||a)}O&&O(q,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),_=null}const Q=new Mv;Q.setAnimationLoop(Y),this.setAnimationLoop=function(q){O=q},this.dispose=function(){}}}function Sb(t,e){function n(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,yv(t)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function r(g,d,v,x,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(g,d):d.isMeshToonMaterial?(s(g,d),p(g,d)):d.isMeshPhongMaterial?(s(g,d),h(g,d)):d.isMeshStandardMaterial?(s(g,d),f(g,d),d.isMeshPhysicalMaterial&&m(g,d,S)):d.isMeshMatcapMaterial?(s(g,d),_(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),y(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&l(g,d)):d.isPointsMaterial?c(g,d,v,x):d.isSpriteMaterial?u(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,n(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,n(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===an&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,n(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===an&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,n(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,n(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const v=e.get(d).envMap;if(v&&(g.envMap.value=v,g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap){g.lightMap.value=d.lightMap;const x=t._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=d.lightMapIntensity*x,n(d.lightMap,g.lightMapTransform)}d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,n(d.map,g.mapTransform))}function l(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,v,x){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*v,g.scale.value=x*.5,d.map&&(g.map.value=d.map,n(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,n(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function p(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,g.roughnessMapTransform)),e.get(d).envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function m(g,d,v){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===an&&g.clearcoatNormalScale.value.negate())),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,d){d.matcap&&(g.matcap.value=d.matcap)}function y(g,d){const v=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function wb(t,e,n,i){let r={},s={},a=[];const l=n.isWebGL2?t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,x){const S=x.program;i.uniformBlockBinding(v,S)}function u(v,x){let S=r[v.id];S===void 0&&(_(v),S=h(v),r[v.id]=S,v.addEventListener("dispose",g));const N=x.program;i.updateUBOMapping(v,N);const A=e.render.frame;s[v.id]!==A&&(f(v),s[v.id]=A)}function h(v){const x=p();v.__bindingPointIndex=x;const S=t.createBuffer(),N=v.__size,A=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,N,A),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,x,S),S}function p(){for(let v=0;v<l;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const x=r[v.id],S=v.uniforms,N=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,x);for(let A=0,T=S.length;A<T;A++){const L=Array.isArray(S[A])?S[A]:[S[A]];for(let w=0,E=L.length;w<E;w++){const F=L[w];if(m(F,A,w,N)===!0){const G=F.__offset,Z=Array.isArray(F.value)?F.value:[F.value];let D=0;for(let j=0;j<Z.length;j++){const X=Z[j],K=y(X);typeof X=="number"||typeof X=="boolean"?(F.__data[0]=X,t.bufferSubData(t.UNIFORM_BUFFER,G+D,F.__data)):X.isMatrix3?(F.__data[0]=X.elements[0],F.__data[1]=X.elements[1],F.__data[2]=X.elements[2],F.__data[3]=0,F.__data[4]=X.elements[3],F.__data[5]=X.elements[4],F.__data[6]=X.elements[5],F.__data[7]=0,F.__data[8]=X.elements[6],F.__data[9]=X.elements[7],F.__data[10]=X.elements[8],F.__data[11]=0):(X.toArray(F.__data,D),D+=K.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,G,F.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function m(v,x,S,N){const A=v.value,T=x+"_"+S;if(N[T]===void 0)return typeof A=="number"||typeof A=="boolean"?N[T]=A:N[T]=A.clone(),!0;{const L=N[T];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return N[T]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function _(v){const x=v.uniforms;let S=0;const N=16;for(let T=0,L=x.length;T<L;T++){const w=Array.isArray(x[T])?x[T]:[x[T]];for(let E=0,F=w.length;E<F;E++){const G=w[E],Z=Array.isArray(G.value)?G.value:[G.value];for(let D=0,j=Z.length;D<j;D++){const X=Z[D],K=y(X),I=S%N;I!==0&&N-I<K.boundary&&(S+=N-I),G.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=S,S+=K.storage}}}const A=S%N;return A>0&&(S+=N-A),v.__size=S,v.__cache={},this}function y(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function g(v){const x=v.target;x.removeEventListener("dispose",g);const S=a.indexOf(x.__bindingPointIndex);a.splice(S,1),t.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function d(){for(const v in r)t.deleteBuffer(r[v]);a=[],r={},s={}}return{bind:c,update:u,dispose:d}}class Pv{constructor(e={}){const{canvas:n=xy(),context:i=null,depth:r=!0,stencil:s=!0,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1}=e;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=a;const m=new Uint32Array(4),_=new Int32Array(4);let y=null,g=null;const d=[],v=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rt,this._useLegacyLights=!1,this.toneMapping=zi,this.toneMappingExposure=1;const x=this;let S=!1,N=0,A=0,T=null,L=-1,w=null;const E=new at,F=new at;let G=null;const Z=new He(0);let D=0,j=n.width,X=n.height,K=1,I=null,P=null;const O=new at(0,0,j,X),Y=new at(0,0,j,X);let Q=!1;const q=new Vd;let $=!1,ae=!1,he=null;const fe=new vt,ge=new Ge,Me=new U,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Xe(){return T===null?K:1}let z=i;function Ht(b,k){for(let V=0;V<b.length;V++){const W=b[V],B=n.getContext(W,k);if(B!==null)return B}return null}try{const b={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${jd}`),n.addEventListener("webglcontextlost",re,!1),n.addEventListener("webglcontextrestored",R,!1),n.addEventListener("webglcontextcreationerror",oe,!1),z===null){const k=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&k.shift(),z=Ht(k,b),z===null)throw Ht(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Se,Re,ve,ot,Ue,C,M,H,ne,ee,ie,xe,ce,pe,Te,ke,J,$e,Ve,Ne,ye,me,De,Ye;function ht(){Se=new LM(z),Re=new TM(z,Se,e),Se.init(Re),me=new vb(z,Se,Re),ve=new mb(z,Se,Re),ot=new UM(z),Ue=new tb,C=new gb(z,Se,ve,Ue,Re,me,ot),M=new CM(x),H=new PM(x),ne=new Vy(z,Re),De=new EM(z,Se,ne,Re),ee=new DM(z,ne,ot,De),ie=new jM(z,ee,ne,ot),Ve=new OM(z,Re,C),ke=new AM(Ue),xe=new eb(x,M,H,Se,Re,De,ke),ce=new Sb(x,Ue),pe=new ib,Te=new cb(Se,Re),$e=new MM(x,M,H,ve,ie,f,c),J=new pb(x,ie,Re),Ye=new wb(z,ot,Re,ve),Ne=new bM(z,Se,ot,Re),ye=new IM(z,Se,ot,Re),ot.programs=xe.programs,x.capabilities=Re,x.extensions=Se,x.properties=Ue,x.renderLists=pe,x.shadowMap=J,x.state=ve,x.info=ot}ht();const Oe=new yb(x,z);this.xr=Oe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const b=Se.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Se.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(b){b!==void 0&&(K=b,this.setSize(j,X,!1))},this.getSize=function(b){return b.set(j,X)},this.setSize=function(b,k,V=!0){if(Oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=b,X=k,n.width=Math.floor(b*K),n.height=Math.floor(k*K),V===!0&&(n.style.width=b+"px",n.style.height=k+"px"),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(j*K,X*K).floor()},this.setDrawingBufferSize=function(b,k,V){j=b,X=k,K=V,n.width=Math.floor(b*V),n.height=Math.floor(k*V),this.setViewport(0,0,b,k)},this.getCurrentViewport=function(b){return b.copy(E)},this.getViewport=function(b){return b.copy(O)},this.setViewport=function(b,k,V,W){b.isVector4?O.set(b.x,b.y,b.z,b.w):O.set(b,k,V,W),ve.viewport(E.copy(O).multiplyScalar(K).floor())},this.getScissor=function(b){return b.copy(Y)},this.setScissor=function(b,k,V,W){b.isVector4?Y.set(b.x,b.y,b.z,b.w):Y.set(b,k,V,W),ve.scissor(F.copy(Y).multiplyScalar(K).floor())},this.getScissorTest=function(){return Q},this.setScissorTest=function(b){ve.setScissorTest(Q=b)},this.setOpaqueSort=function(b){I=b},this.setTransparentSort=function(b){P=b},this.getClearColor=function(b){return b.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor.apply($e,arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha.apply($e,arguments)},this.clear=function(b=!0,k=!0,V=!0){let W=0;if(b){let B=!1;if(T!==null){const ue=T.texture.format;B=ue===av||ue===sv||ue===rv}if(B){const ue=T.texture.type,_e=ue===Bi||ue===Ni||ue===zd||ue===dr||ue===nv||ue===iv,be=$e.getClearColor(),Ce=$e.getClearAlpha(),Fe=be.r,Pe=be.g,Le=be.b;_e?(m[0]=Fe,m[1]=Pe,m[2]=Le,m[3]=Ce,z.clearBufferuiv(z.COLOR,0,m)):(_[0]=Fe,_[1]=Pe,_[2]=Le,_[3]=Ce,z.clearBufferiv(z.COLOR,0,_))}else W|=z.COLOR_BUFFER_BIT}k&&(W|=z.DEPTH_BUFFER_BIT),V&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",re,!1),n.removeEventListener("webglcontextrestored",R,!1),n.removeEventListener("webglcontextcreationerror",oe,!1),pe.dispose(),Te.dispose(),Ue.dispose(),M.dispose(),H.dispose(),ie.dispose(),De.dispose(),Ye.dispose(),xe.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",Vt),Oe.removeEventListener("sessionend",et),he&&(he.dispose(),he=null),Gt.stop()};function re(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function R(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const b=ot.autoReset,k=J.enabled,V=J.autoUpdate,W=J.needsUpdate,B=J.type;ht(),ot.autoReset=b,J.enabled=k,J.autoUpdate=V,J.needsUpdate=W,J.type=B}function oe(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function le(b){const k=b.target;k.removeEventListener("dispose",le),Ae(k)}function Ae(b){we(b),Ue.remove(b)}function we(b){const k=Ue.get(b).programs;k!==void 0&&(k.forEach(function(V){xe.releaseProgram(V)}),b.isShaderMaterial&&xe.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,V,W,B,ue){k===null&&(k=Ee);const _e=B.isMesh&&B.matrixWorld.determinant()<0,be=kv(b,k,V,W,B);ve.setMaterial(W,_e);let Ce=V.index,Fe=1;if(W.wireframe===!0){if(Ce=ee.getWireframeAttribute(V),Ce===void 0)return;Fe=2}const Pe=V.drawRange,Le=V.attributes.position;let mt=Pe.start*Fe,on=(Pe.start+Pe.count)*Fe;ue!==null&&(mt=Math.max(mt,ue.start*Fe),on=Math.min(on,(ue.start+ue.count)*Fe)),Ce!==null?(mt=Math.max(mt,0),on=Math.min(on,Ce.count)):Le!=null&&(mt=Math.max(mt,0),on=Math.min(on,Le.count));const bt=on-mt;if(bt<0||bt===1/0)return;De.setup(B,W,be,V,Ce);let Zn,lt=Ne;if(Ce!==null&&(Zn=ne.get(Ce),lt=ye,lt.setIndex(Zn)),B.isMesh)W.wireframe===!0?(ve.setLineWidth(W.wireframeLinewidth*Xe()),lt.setMode(z.LINES)):lt.setMode(z.TRIANGLES);else if(B.isLine){let je=W.linewidth;je===void 0&&(je=1),ve.setLineWidth(je*Xe()),B.isLineSegments?lt.setMode(z.LINES):B.isLineLoop?lt.setMode(z.LINE_LOOP):lt.setMode(z.LINE_STRIP)}else B.isPoints?lt.setMode(z.POINTS):B.isSprite&&lt.setMode(z.TRIANGLES);if(B.isBatchedMesh)lt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else if(B.isInstancedMesh)lt.renderInstances(mt,bt,B.count);else if(V.isInstancedBufferGeometry){const je=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ll=Math.min(V.instanceCount,je);lt.renderInstances(mt,bt,Ll)}else lt.render(mt,bt)};function Ze(b,k,V){b.transparent===!0&&b.side===Kn&&b.forceSinglePass===!1?(b.side=an,b.needsUpdate=!0,Ra(b,k,V),b.side=Gi,b.needsUpdate=!0,Ra(b,k,V),b.side=Kn):Ra(b,k,V)}this.compile=function(b,k,V=null){V===null&&(V=b),g=Te.get(V),g.init(),v.push(g),V.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(g.pushLight(B),B.castShadow&&g.pushShadow(B))}),b!==V&&b.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(g.pushLight(B),B.castShadow&&g.pushShadow(B))}),g.setupLights(x._useLegacyLights);const W=new Set;return b.traverse(function(B){const ue=B.material;if(ue)if(Array.isArray(ue))for(let _e=0;_e<ue.length;_e++){const be=ue[_e];Ze(be,V,B),W.add(be)}else Ze(ue,V,B),W.add(ue)}),v.pop(),g=null,W},this.compileAsync=function(b,k,V=null){const W=this.compile(b,k,V);return new Promise(B=>{function ue(){if(W.forEach(function(_e){Ue.get(_e).currentProgram.isReady()&&W.delete(_e)}),W.size===0){B(b);return}setTimeout(ue,10)}Se.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Je=null;function Et(b){Je&&Je(b)}function Vt(){Gt.stop()}function et(){Gt.start()}const Gt=new Mv;Gt.setAnimationLoop(Et),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(b){Je=b,Oe.setAnimationLoop(b),b===null?Gt.stop():Gt.start()},Oe.addEventListener("sessionstart",Vt),Oe.addEventListener("sessionend",et),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera(k),k=Oe.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,k,T),g=Te.get(b,v.length),g.init(),v.push(g),fe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),q.setFromProjectionMatrix(fe),ae=this.localClippingEnabled,$=ke.init(this.clippingPlanes,ae),y=pe.get(b,d.length),y.init(),d.push(y),Gn(b,k,0,x.sortObjects),y.finish(),x.sortObjects===!0&&y.sort(I,P),this.info.render.frame++,$===!0&&ke.beginShadows();const V=g.state.shadowsArray;if(J.render(V,b,k),$===!0&&ke.endShadows(),this.info.autoReset===!0&&this.info.reset(),$e.render(y,b),g.setupLights(x._useLegacyLights),k.isArrayCamera){const W=k.cameras;for(let B=0,ue=W.length;B<ue;B++){const _e=W[B];$d(y,b,_e,_e.viewport)}}else $d(y,b,k);T!==null&&(C.updateMultisampleRenderTarget(T),C.updateRenderTargetMipmap(T)),b.isScene===!0&&b.onAfterRender(x,b,k),De.resetDefaultState(),L=-1,w=null,v.pop(),v.length>0?g=v[v.length-1]:g=null,d.pop(),d.length>0?y=d[d.length-1]:y=null};function Gn(b,k,V,W){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)g.pushLight(b),b.castShadow&&g.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||q.intersectsSprite(b)){W&&Me.setFromMatrixPosition(b.matrixWorld).applyMatrix4(fe);const _e=ie.update(b),be=b.material;be.visible&&y.push(b,_e,be,V,Me.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||q.intersectsObject(b))){const _e=ie.update(b),be=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Me.copy(b.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Me.copy(_e.boundingSphere.center)),Me.applyMatrix4(b.matrixWorld).applyMatrix4(fe)),Array.isArray(be)){const Ce=_e.groups;for(let Fe=0,Pe=Ce.length;Fe<Pe;Fe++){const Le=Ce[Fe],mt=be[Le.materialIndex];mt&&mt.visible&&y.push(b,_e,mt,V,Me.z,Le)}}else be.visible&&y.push(b,_e,be,V,Me.z,null)}}const ue=b.children;for(let _e=0,be=ue.length;_e<be;_e++)Gn(ue[_e],k,V,W)}function $d(b,k,V,W){const B=b.opaque,ue=b.transmissive,_e=b.transparent;g.setupLightsView(V),$===!0&&ke.setGlobalState(x.clippingPlanes,V),ue.length>0&&Uv(B,ue,k,V),W&&ve.viewport(E.copy(W)),B.length>0&&Na(B,k,V),ue.length>0&&Na(ue,k,V),_e.length>0&&Na(_e,k,V),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Uv(b,k,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;const ue=Re.isWebGL2;he===null&&(he=new _r(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")?ya:Bi,minFilter:_a,samples:ue?4:0})),x.getDrawingBufferSize(ge),ue?he.setSize(ge.x,ge.y):he.setSize(Hu(ge.x),Hu(ge.y));const _e=x.getRenderTarget();x.setRenderTarget(he),x.getClearColor(Z),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear();const be=x.toneMapping;x.toneMapping=zi,Na(b,V,W),C.updateMultisampleRenderTarget(he),C.updateRenderTargetMipmap(he);let Ce=!1;for(let Fe=0,Pe=k.length;Fe<Pe;Fe++){const Le=k[Fe],mt=Le.object,on=Le.geometry,bt=Le.material,Zn=Le.group;if(bt.side===Kn&&mt.layers.test(W.layers)){const lt=bt.side;bt.side=an,bt.needsUpdate=!0,Qd(mt,V,W,on,bt,Zn),bt.side=lt,bt.needsUpdate=!0,Ce=!0}}Ce===!0&&(C.updateMultisampleRenderTarget(he),C.updateRenderTargetMipmap(he)),x.setRenderTarget(_e),x.setClearColor(Z,D),x.toneMapping=be}function Na(b,k,V){const W=k.isScene===!0?k.overrideMaterial:null;for(let B=0,ue=b.length;B<ue;B++){const _e=b[B],be=_e.object,Ce=_e.geometry,Fe=W===null?_e.material:W,Pe=_e.group;be.layers.test(V.layers)&&Qd(be,k,V,Ce,Fe,Pe)}}function Qd(b,k,V,W,B,ue){b.onBeforeRender(x,k,V,W,B,ue),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(x,k,V,W,b,ue),B.transparent===!0&&B.side===Kn&&B.forceSinglePass===!1?(B.side=an,B.needsUpdate=!0,x.renderBufferDirect(V,k,W,B,b,ue),B.side=Gi,B.needsUpdate=!0,x.renderBufferDirect(V,k,W,B,b,ue),B.side=Kn):x.renderBufferDirect(V,k,W,B,b,ue),b.onAfterRender(x,k,V,W,B,ue)}function Ra(b,k,V){k.isScene!==!0&&(k=Ee);const W=Ue.get(b),B=g.state.lights,ue=g.state.shadowsArray,_e=B.state.version,be=xe.getParameters(b,B.state,ue,k,V),Ce=xe.getProgramCacheKey(be);let Fe=W.programs;W.environment=b.isMeshStandardMaterial?k.environment:null,W.fog=k.fog,W.envMap=(b.isMeshStandardMaterial?H:M).get(b.envMap||W.environment),Fe===void 0&&(b.addEventListener("dispose",le),Fe=new Map,W.programs=Fe);let Pe=Fe.get(Ce);if(Pe!==void 0){if(W.currentProgram===Pe&&W.lightsStateVersion===_e)return Jd(b,be),Pe}else be.uniforms=xe.getUniforms(b),b.onBuild(V,be,x),b.onBeforeCompile(be,x),Pe=xe.acquireProgram(be,Ce),Fe.set(Ce,Pe),W.uniforms=be.uniforms;const Le=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Le.clippingPlanes=ke.uniform),Jd(b,be),W.needsLights=Ov(b),W.lightsStateVersion=_e,W.needsLights&&(Le.ambientLightColor.value=B.state.ambient,Le.lightProbe.value=B.state.probe,Le.directionalLights.value=B.state.directional,Le.directionalLightShadows.value=B.state.directionalShadow,Le.spotLights.value=B.state.spot,Le.spotLightShadows.value=B.state.spotShadow,Le.rectAreaLights.value=B.state.rectArea,Le.ltc_1.value=B.state.rectAreaLTC1,Le.ltc_2.value=B.state.rectAreaLTC2,Le.pointLights.value=B.state.point,Le.pointLightShadows.value=B.state.pointShadow,Le.hemisphereLights.value=B.state.hemi,Le.directionalShadowMap.value=B.state.directionalShadowMap,Le.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Le.spotShadowMap.value=B.state.spotShadowMap,Le.spotLightMatrix.value=B.state.spotLightMatrix,Le.spotLightMap.value=B.state.spotLightMap,Le.pointShadowMap.value=B.state.pointShadowMap,Le.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=Pe,W.uniformsList=null,Pe}function Zd(b){if(b.uniformsList===null){const k=b.currentProgram.getUniforms();b.uniformsList=Po.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function Jd(b,k){const V=Ue.get(b);V.outputColorSpace=k.outputColorSpace,V.batching=k.batching,V.instancing=k.instancing,V.instancingColor=k.instancingColor,V.skinning=k.skinning,V.morphTargets=k.morphTargets,V.morphNormals=k.morphNormals,V.morphColors=k.morphColors,V.morphTargetsCount=k.morphTargetsCount,V.numClippingPlanes=k.numClippingPlanes,V.numIntersection=k.numClipIntersection,V.vertexAlphas=k.vertexAlphas,V.vertexTangents=k.vertexTangents,V.toneMapping=k.toneMapping}function kv(b,k,V,W,B){k.isScene!==!0&&(k=Ee),C.resetTextureUnits();const ue=k.fog,_e=W.isMeshStandardMaterial?k.environment:null,be=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:mi,Ce=(W.isMeshStandardMaterial?H:M).get(W.envMap||_e),Fe=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Pe=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Le=!!V.morphAttributes.position,mt=!!V.morphAttributes.normal,on=!!V.morphAttributes.color;let bt=zi;W.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(bt=x.toneMapping);const Zn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,lt=Zn!==void 0?Zn.length:0,je=Ue.get(W),Ll=g.state.lights;if($===!0&&(ae===!0||b!==w)){const _n=b===w&&W.id===L;ke.setState(W,b,_n)}let ft=!1;W.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Ll.state.version||je.outputColorSpace!==be||B.isBatchedMesh&&je.batching===!1||!B.isBatchedMesh&&je.batching===!0||B.isInstancedMesh&&je.instancing===!1||!B.isInstancedMesh&&je.instancing===!0||B.isSkinnedMesh&&je.skinning===!1||!B.isSkinnedMesh&&je.skinning===!0||B.isInstancedMesh&&je.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&je.instancingColor===!1&&B.instanceColor!==null||je.envMap!==Ce||W.fog===!0&&je.fog!==ue||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==ke.numPlanes||je.numIntersection!==ke.numIntersection)||je.vertexAlphas!==Fe||je.vertexTangents!==Pe||je.morphTargets!==Le||je.morphNormals!==mt||je.morphColors!==on||je.toneMapping!==bt||Re.isWebGL2===!0&&je.morphTargetsCount!==lt)&&(ft=!0):(ft=!0,je.__version=W.version);let Yi=je.currentProgram;ft===!0&&(Yi=Ra(W,k,B));let eh=!1,Ts=!1,Dl=!1;const It=Yi.getUniforms(),Ki=je.uniforms;if(ve.useProgram(Yi.program)&&(eh=!0,Ts=!0,Dl=!0),W.id!==L&&(L=W.id,Ts=!0),eh||w!==b){It.setValue(z,"projectionMatrix",b.projectionMatrix),It.setValue(z,"viewMatrix",b.matrixWorldInverse);const _n=It.map.cameraPosition;_n!==void 0&&_n.setValue(z,Me.setFromMatrixPosition(b.matrixWorld)),Re.logarithmicDepthBuffer&&It.setValue(z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&It.setValue(z,"isOrthographic",b.isOrthographicCamera===!0),w!==b&&(w=b,Ts=!0,Dl=!0)}if(B.isSkinnedMesh){It.setOptional(z,B,"bindMatrix"),It.setOptional(z,B,"bindMatrixInverse");const _n=B.skeleton;_n&&(Re.floatVertexTextures?(_n.boneTexture===null&&_n.computeBoneTexture(),It.setValue(z,"boneTexture",_n.boneTexture,C)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}B.isBatchedMesh&&(It.setOptional(z,B,"batchingTexture"),It.setValue(z,"batchingTexture",B._matricesTexture,C));const Il=V.morphAttributes;if((Il.position!==void 0||Il.normal!==void 0||Il.color!==void 0&&Re.isWebGL2===!0)&&Ve.update(B,V,Yi),(Ts||je.receiveShadow!==B.receiveShadow)&&(je.receiveShadow=B.receiveShadow,It.setValue(z,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Ki.envMap.value=Ce,Ki.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),Ts&&(It.setValue(z,"toneMappingExposure",x.toneMappingExposure),je.needsLights&&Fv(Ki,Dl),ue&&W.fog===!0&&ce.refreshFogUniforms(Ki,ue),ce.refreshMaterialUniforms(Ki,W,K,X,he),Po.upload(z,Zd(je),Ki,C)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Po.upload(z,Zd(je),Ki,C),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&It.setValue(z,"center",B.center),It.setValue(z,"modelViewMatrix",B.modelViewMatrix),It.setValue(z,"normalMatrix",B.normalMatrix),It.setValue(z,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const _n=W.uniformsGroups;for(let Ul=0,jv=_n.length;Ul<jv;Ul++)if(Re.isWebGL2){const th=_n[Ul];Ye.update(th,Yi),Ye.bind(th,Yi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Yi}function Fv(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function Ov(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(b,k,V){Ue.get(b.texture).__webglTexture=k,Ue.get(b.depthTexture).__webglTexture=V;const W=Ue.get(b);W.__hasExternalTextures=!0,W.__hasExternalTextures&&(W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||Se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(b,k){const V=Ue.get(b);V.__webglFramebuffer=k,V.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,V=0){T=b,N=k,A=V;let W=!0,B=null,ue=!1,_e=!1;if(b){const Ce=Ue.get(b);Ce.__useDefaultFramebuffer!==void 0?(ve.bindFramebuffer(z.FRAMEBUFFER,null),W=!1):Ce.__webglFramebuffer===void 0?C.setupRenderTarget(b):Ce.__hasExternalTextures&&C.rebindTextures(b,Ue.get(b.texture).__webglTexture,Ue.get(b.depthTexture).__webglTexture);const Fe=b.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(_e=!0);const Pe=Ue.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Pe[k])?B=Pe[k][V]:B=Pe[k],ue=!0):Re.isWebGL2&&b.samples>0&&C.useMultisampledRTT(b)===!1?B=Ue.get(b).__webglMultisampledFramebuffer:Array.isArray(Pe)?B=Pe[V]:B=Pe,E.copy(b.viewport),F.copy(b.scissor),G=b.scissorTest}else E.copy(O).multiplyScalar(K).floor(),F.copy(Y).multiplyScalar(K).floor(),G=Q;if(ve.bindFramebuffer(z.FRAMEBUFFER,B)&&Re.drawBuffers&&W&&ve.drawBuffers(b,B),ve.viewport(E),ve.scissor(F),ve.setScissorTest(G),ue){const Ce=Ue.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ce.__webglTexture,V)}else if(_e){const Ce=Ue.get(b.texture),Fe=k||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ce.__webglTexture,V||0,Fe)}L=-1},this.readRenderTargetPixels=function(b,k,V,W,B,ue,_e){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&_e!==void 0&&(be=be[_e]),be){ve.bindFramebuffer(z.FRAMEBUFFER,be);try{const Ce=b.texture,Fe=Ce.format,Pe=Ce.type;if(Fe!==On&&me.convert(Fe)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Le=Pe===ya&&(Se.has("EXT_color_buffer_half_float")||Re.isWebGL2&&Se.has("EXT_color_buffer_float"));if(Pe!==Bi&&me.convert(Pe)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Pe===Ri&&(Re.isWebGL2||Se.has("OES_texture_float")||Se.has("WEBGL_color_buffer_float")))&&!Le){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-W&&V>=0&&V<=b.height-B&&z.readPixels(k,V,W,B,me.convert(Fe),me.convert(Pe),ue)}finally{const Ce=T!==null?Ue.get(T).__webglFramebuffer:null;ve.bindFramebuffer(z.FRAMEBUFFER,Ce)}}},this.copyFramebufferToTexture=function(b,k,V=0){const W=Math.pow(2,-V),B=Math.floor(k.image.width*W),ue=Math.floor(k.image.height*W);C.setTexture2D(k,0),z.copyTexSubImage2D(z.TEXTURE_2D,V,0,0,b.x,b.y,B,ue),ve.unbindTexture()},this.copyTextureToTexture=function(b,k,V,W=0){const B=k.image.width,ue=k.image.height,_e=me.convert(V.format),be=me.convert(V.type);C.setTexture2D(V,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,V.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,V.unpackAlignment),k.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,W,b.x,b.y,B,ue,_e,be,k.image.data):k.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,W,b.x,b.y,k.mipmaps[0].width,k.mipmaps[0].height,_e,k.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,W,b.x,b.y,_e,be,k.image),W===0&&V.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),ve.unbindTexture()},this.copyTextureToTexture3D=function(b,k,V,W,B=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const ue=b.max.x-b.min.x+1,_e=b.max.y-b.min.y+1,be=b.max.z-b.min.z+1,Ce=me.convert(W.format),Fe=me.convert(W.type);let Pe;if(W.isData3DTexture)C.setTexture3D(W,0),Pe=z.TEXTURE_3D;else if(W.isDataArrayTexture||W.isCompressedArrayTexture)C.setTexture2DArray(W,0),Pe=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,W.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,W.unpackAlignment);const Le=z.getParameter(z.UNPACK_ROW_LENGTH),mt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),on=z.getParameter(z.UNPACK_SKIP_PIXELS),bt=z.getParameter(z.UNPACK_SKIP_ROWS),Zn=z.getParameter(z.UNPACK_SKIP_IMAGES),lt=V.isCompressedTexture?V.mipmaps[B]:V.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,lt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,lt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,b.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,b.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,b.min.z),V.isDataTexture||V.isData3DTexture?z.texSubImage3D(Pe,B,k.x,k.y,k.z,ue,_e,be,Ce,Fe,lt.data):V.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),z.compressedTexSubImage3D(Pe,B,k.x,k.y,k.z,ue,_e,be,Ce,lt.data)):z.texSubImage3D(Pe,B,k.x,k.y,k.z,ue,_e,be,Ce,Fe,lt),z.pixelStorei(z.UNPACK_ROW_LENGTH,Le),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,mt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,on),z.pixelStorei(z.UNPACK_SKIP_ROWS,bt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Zn),B===0&&W.generateMipmaps&&z.generateMipmap(Pe),ve.unbindTexture()},this.initTexture=function(b){b.isCubeTexture?C.setTextureCube(b,0):b.isData3DTexture?C.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?C.setTexture2DArray(b,0):C.setTexture2D(b,0),ve.unbindTexture()},this.resetState=function(){N=0,A=0,T=null,ve.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=e===Bd?"display-p3":"srgb",n.unpackColorSpace=Qe.workingColorSpace===Tl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Rt?fr:lv}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===fr?Rt:mi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class Mb extends Pv{}Mb.prototype.isWebGL1Renderer=!0;class Wd{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=n}clone(){return new Wd(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Eb extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}}class Lv extends Es{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Lp=new vt,Gu=new mv,vo=new Al,xo=new U;class bb extends Lt{constructor(e=new Vn,n=new Lv){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vo.copy(i.boundingSphere),vo.applyMatrix4(r),vo.radius+=s,e.ray.intersectsSphere(vo)===!1)return;Lp.copy(r).invert(),Gu.copy(e.ray).applyMatrix4(Lp);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,u=i.index,p=i.attributes.position;if(u!==null){const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=f,y=m;_<y;_++){const g=u.getX(_);xo.fromBufferAttribute(p,g),Dp(xo,g,c,r,e,n,this)}}else{const f=Math.max(0,a.start),m=Math.min(p.count,a.start+a.count);for(let _=f,y=m;_<y;_++)xo.fromBufferAttribute(p,_),Dp(xo,_,c,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function Dp(t,e,n,i,r,s,a){const l=Gu.distanceSqToPoint(t);if(l<n){const c=new U;Gu.closestPointToPoint(t,c),c.applyMatrix4(i);const u=r.ray.origin.distanceTo(c);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,object:a})}}class Xd extends Vn{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:l,thetaLength:c};const u=this;r=Math.floor(r),s=Math.floor(s);const h=[],p=[],f=[],m=[];let _=0;const y=[],g=i/2;let d=0;v(),a===!1&&(e>0&&x(!0),n>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new mn(p,3)),this.setAttribute("normal",new mn(f,3)),this.setAttribute("uv",new mn(m,2));function v(){const S=new U,N=new U;let A=0;const T=(n-e)/i;for(let L=0;L<=s;L++){const w=[],E=L/s,F=E*(n-e)+e;for(let G=0;G<=r;G++){const Z=G/r,D=Z*c+l,j=Math.sin(D),X=Math.cos(D);N.x=F*j,N.y=-E*i+g,N.z=F*X,p.push(N.x,N.y,N.z),S.set(j,T,X).normalize(),f.push(S.x,S.y,S.z),m.push(Z,1-E),w.push(_++)}y.push(w)}for(let L=0;L<r;L++)for(let w=0;w<s;w++){const E=y[w][L],F=y[w+1][L],G=y[w+1][L+1],Z=y[w][L+1];h.push(E,F,Z),h.push(F,G,Z),A+=6}u.addGroup(d,A,0),d+=A}function x(S){const N=_,A=new Ge,T=new U;let L=0;const w=S===!0?e:n,E=S===!0?1:-1;for(let G=1;G<=r;G++)p.push(0,g*E,0),f.push(0,E,0),m.push(.5,.5),_++;const F=_;for(let G=0;G<=r;G++){const D=G/r*c+l,j=Math.cos(D),X=Math.sin(D);T.x=w*X,T.y=g*E,T.z=w*j,p.push(T.x,T.y,T.z),f.push(0,E,0),A.x=j*.5+.5,A.y=X*.5*E+.5,m.push(A.x,A.y),_++}for(let G=0;G<r;G++){const Z=N+G,D=F+G;S===!0?h.push(D,D+1,Z):h.push(D+1,D,Z),L+=3}u.addGroup(d,L,S===!0?1:2),d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xd(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Pl extends Vn{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],a=[];l(r),u(i),h(),this.setAttribute("position",new mn(s,3)),this.setAttribute("normal",new mn(s.slice(),3)),this.setAttribute("uv",new mn(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function l(v){const x=new U,S=new U,N=new U;for(let A=0;A<n.length;A+=3)m(n[A+0],x),m(n[A+1],S),m(n[A+2],N),c(x,S,N,v)}function c(v,x,S,N){const A=N+1,T=[];for(let L=0;L<=A;L++){T[L]=[];const w=v.clone().lerp(S,L/A),E=x.clone().lerp(S,L/A),F=A-L;for(let G=0;G<=F;G++)G===0&&L===A?T[L][G]=w:T[L][G]=w.clone().lerp(E,G/F)}for(let L=0;L<A;L++)for(let w=0;w<2*(A-L)-1;w++){const E=Math.floor(w/2);w%2===0?(f(T[L][E+1]),f(T[L+1][E]),f(T[L][E])):(f(T[L][E+1]),f(T[L+1][E+1]),f(T[L+1][E]))}}function u(v){const x=new U;for(let S=0;S<s.length;S+=3)x.x=s[S+0],x.y=s[S+1],x.z=s[S+2],x.normalize().multiplyScalar(v),s[S+0]=x.x,s[S+1]=x.y,s[S+2]=x.z}function h(){const v=new U;for(let x=0;x<s.length;x+=3){v.x=s[x+0],v.y=s[x+1],v.z=s[x+2];const S=g(v)/2/Math.PI+.5,N=d(v)/Math.PI+.5;a.push(S,1-N)}_(),p()}function p(){for(let v=0;v<a.length;v+=6){const x=a[v+0],S=a[v+2],N=a[v+4],A=Math.max(x,S,N),T=Math.min(x,S,N);A>.9&&T<.1&&(x<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),N<.2&&(a[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function m(v,x){const S=v*3;x.x=e[S+0],x.y=e[S+1],x.z=e[S+2]}function _(){const v=new U,x=new U,S=new U,N=new U,A=new Ge,T=new Ge,L=new Ge;for(let w=0,E=0;w<s.length;w+=9,E+=6){v.set(s[w+0],s[w+1],s[w+2]),x.set(s[w+3],s[w+4],s[w+5]),S.set(s[w+6],s[w+7],s[w+8]),A.set(a[E+0],a[E+1]),T.set(a[E+2],a[E+3]),L.set(a[E+4],a[E+5]),N.copy(v).add(x).add(S).divideScalar(3);const F=g(N);y(A,E+0,v,F),y(T,E+2,x,F),y(L,E+4,S,F)}}function y(v,x,S,N){N<0&&v.x===1&&(a[x]=v.x-1),S.x===0&&S.z===0&&(a[x]=N/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pl(e.vertices,e.indices,e.radius,e.details)}}class qd extends Pl{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new qd(e.radius,e.detail)}}class Yd extends Pl{constructor(e=1,n=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Yd(e.radius,e.detail)}}class Lo extends Es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cv,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Tb extends Lo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Kd extends Lt{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),n}}const jc=new vt,Ip=new U,Up=new U;class Dv{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vd,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,i=this.matrix;Ip.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ip),Up.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Up),n.updateMatrixWorld(),jc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(jc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const kp=new vt,zs=new U,zc=new U;class Ab extends Dv{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ge(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,n=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),zs.setFromMatrixPosition(e.matrixWorld),i.position.copy(zs),zc.copy(i.position),zc.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(zc),i.updateMatrixWorld(),r.makeTranslation(-zs.x,-zs.y,-zs.z),kp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kp)}}class Cb extends Kd{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Ab}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Nb extends Dv{constructor(){super(new Ev(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rb extends Kd{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Nb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Pb extends Kd{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class Lb{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Fp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=Fp();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function Fp(){return(typeof performance>"u"?Date:performance).now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jd);function Db(){const t=Be.useRef(null);return Be.useEffect(()=>{const e=t.current;if(!e)return;const n=window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=new Eb;i.fog=new Wd(1907995,.035);const r=new dn(45,e.clientWidth/e.clientHeight,.1,100);r.position.set(0,1.2,5.8);const s=new Pv({alpha:!0,antialias:!0,powerPreference:"high-performance"});s.setSize(e.clientWidth,e.clientHeight),s.setPixelRatio(Math.min(window.devicePixelRatio,2)),s.toneMapping=Jg,s.toneMappingExposure=1.2,e.appendChild(s.domElement);const a=new Ws;i.add(a);const l=new He(11635298),c=new He(14206899),u=new yr(2.8,.06,2.8),h=new Lo({color:2763304,roughness:.3,metalness:.6}),p=new jt(u,h);p.position.y=-.9,a.add(p);const f=new jt(u,h);f.position.y=.9,a.add(f);const m=new yr(1.6,.04,1.6),_=new jt(m,h);_.position.set(.4,1.25,-.2),a.add(_);const y=new Xd(.025,.025,1.8,16),g=new Lo({color:l,roughness:.25,metalness:.85});[[-1.2,0,-1.2],[1.2,0,-1.2],[-1.2,0,1.2],[1.2,0,1.2],[.4,0,.4]].forEach(ge=>{const Me=new jt(y,g);Me.position.set(ge[0],ge[1],ge[2]),a.add(Me)});const v=new Nl(1.1,1.74),x=new Tb({color:c,transparent:!0,opacity:.45,roughness:.1,transmission:.8,ior:1.5,side:Kn}),S=new jt(v,x);S.position.set(-.6,0,.8),a.add(S);const N=new jt(v,x);N.rotation.y=Math.PI/2,N.position.set(.8,0,-.4),a.add(N);const A=new qd(.4,0),T=new Lo({color:l,wireframe:!0,roughness:.1,metalness:.95}),L=new jt(A,T);a.add(L);const w=new Yd(.2,0),E=new Hd({color:16771281}),F=new jt(w,E);L.add(F);const G=180,Z=new Vn,D=new Float32Array(G*3);for(let ge=0;ge<G*3;ge+=3)D[ge]=(Math.random()-.5)*8,D[ge+1]=(Math.random()-.5)*6,D[ge+2]=(Math.random()-.5)*6;Z.setAttribute("position",new Bn(D,3));const j=new Lv({color:l,size:.035,transparent:!0,opacity:.55}),X=new bb(Z,j);i.add(X);const K=new Pb(16777215,.7);i.add(K);const I=new Rb(16774634,1.4);I.position.set(4,5,4),i.add(I);const P=new Cb(l,2.5,8);P.position.set(0,.2,0),a.add(P);function O(){window.innerWidth<992?(a.position.set(0,-.2,-.5),a.scale.set(.75,.75,.75)):(a.position.set(1.4,.1,0),a.scale.set(1.15,1.15,1.15))}O();let Y=0,Q=0;const q=ge=>{const Me=ge.clientX/window.innerWidth*2-1,Ee=-(ge.clientY/window.innerHeight)*2+1;Q=Me*.35,Y=Ee*.25};window.addEventListener("mousemove",q,{passive:!0});let $=new Lb,ae;const he=()=>{ae=requestAnimationFrame(he);const ge=$.getDelta(),Me=$.getElapsedTime();n||(a.rotation.y+=(Q-a.rotation.y)*.04+ge*.06,a.rotation.x+=(Y-a.rotation.x)*.04,L.rotation.y+=ge*.4,L.rotation.x+=ge*.25,F.rotation.y-=ge*.6,a.position.y+=Math.sin(Me*1.2)*8e-4,X.rotation.y=Me*.02),s.render(i,r)};he();const fe=()=>{e&&(r.aspect=e.clientWidth/e.clientHeight,r.updateProjectionMatrix(),s.setSize(e.clientWidth,e.clientHeight),O())};return window.addEventListener("resize",fe),()=>{window.removeEventListener("mousemove",q),window.removeEventListener("resize",fe),cancelAnimationFrame(ae),e&&s.domElement&&e.removeChild(s.domElement),s.dispose()}},[]),o.jsx("div",{ref:t,className:"cw-hero-three-container"})}function Ib({onNavigate:t,onSelectProject:e}){const[n,i]=Be.useState("projects"),[r,s]=Be.useState("panampilly-nagar-penthouse"),a={"panampilly-nagar-penthouse":{name:"The Panampilly Penthouse",shortName:"Panampilly Penthouse",location:"Panampilly Nagar, Kochi",area:"5,400 Sq. Ft.",stage:"Execution & Installation",week:"Day 28 of 45",score:"100% QA Score",tasks:[{id:1,type:"False Ceiling",tag:"Architectural LED",title:"Recessed Warm Coves",status:"Queued",color:"pink"},{id:2,type:"Modular Kitchen",tag:"Quartz Island",title:"Anti-fingerprint Carcass",status:"Queued",color:"green"},{id:3,type:"Living Space",tag:"Acoustic Wood",title:"Smoked Oak TV Feature Wall",status:"In Motion",color:"bronze"},{id:4,type:"Curtains & Sheers",tag:"Window Styling",title:"Motorized Wave Drapery",status:"In Motion",color:"bronze"},{id:5,type:"Electrical & MEP",tag:"Lighting Choreography",title:"Smart Dimmer Integration",status:"Done",color:"green"},{id:6,type:"Premium Painting",tag:"Royal Emulsion",title:"Velvet Matt Plaster Finish",status:"Done",color:"green"}],insight:"False ceiling completed and approved by client. Custom modular kitchen dispatching from factory for day-30 installation."},"vyttila-waterfront-residence":{name:"Villa Serenità Waterfront",shortName:"Vyttila Waterfront",location:"Vyttila, Kochi",area:"7,800 Sq. Ft.",stage:"Final White-Glove Handover",week:"Day 42 of 45",score:"100% QA Score",tasks:[{id:1,type:"Turnkey Styling",tag:"Decor",title:"Curated Linen & Art Pieces",status:"Queued",color:"pink"},{id:2,type:"Designer Wallpapers",tag:"Imported",title:"Textured Feature Wall",status:"In Motion",color:"bronze"},{id:3,type:"Dining Space",tag:"Marble",title:"Italian Marble Dining Table",status:"Done",color:"green"},{id:4,type:"Master Bedroom",tag:"Sanctuary",title:"Floor-to-Ceiling Wardrobes",status:"Done",color:"green"}],insight:"Deep sanitization and curtain installation in progress. Handover ceremony scheduled on day 45."},"solaris-kakkanad-apartment":{name:"Solaris SmartCity Apartment",shortName:"Kakkanad 3BHK",location:"Kakkanad, Kochi",area:"2,400 Sq. Ft.",stage:"3D Visualization & Planning",week:"Day 12 of 45",score:"99% QA Score",tasks:[{id:1,type:"3D Works",tag:"Photoreal",title:"Living & Kitchen 4K Renders",status:"In Motion",color:"bronze"},{id:2,type:"Material Box",tag:"Physical",title:"Veneer & Acrylic Sample Box",status:"Queued",color:"pink"},{id:3,type:"Floor Planning",tag:"Blueprints",title:"Smart Ergonomic Layout Approved",status:"Done",color:"green"}],insight:"Client approved 3D virtual walkthrough for the modular kitchen and false ceiling. Commencing precision factory production."}},l=a[r];return o.jsxs("div",{className:"cw-app-window",children:[o.jsxs("div",{className:"cw-app-window-header",children:[o.jsxs("div",{className:"cw-window-dots",children:[o.jsx("span",{className:"cw-dot red"}),o.jsx("span",{className:"cw-dot yellow"}),o.jsx("span",{className:"cw-dot green"})]}),o.jsxs("div",{className:"cw-window-address-pill",children:["studio.craftwel.space / active-projects / ",r]}),o.jsxs("div",{className:"d-none d-md-flex align-items-center gap-2 small text-muted",children:[o.jsx("span",{className:"pulse-dot",style:{width:6,height:6}}),o.jsx("span",{style:{fontSize:"0.72rem",letterSpacing:"0.05em"},children:"LIVE STUDIO DASHBOARD"})]})]}),o.jsxs("div",{className:"cw-app-window-body",children:[o.jsxs("aside",{className:"cw-window-sidebar",children:[o.jsxs("div",{children:[o.jsx("span",{className:"cw-sidebar-label",children:"WORKSPACE"}),o.jsxs("button",{onClick:()=>i("projects"),className:`cw-window-menu-btn ${n==="projects"?"active":""}`,children:[o.jsx("i",{className:"bi bi-grid-1x2"}),o.jsx("span",{children:"Active Sites"})]}),o.jsxs("button",{onClick:()=>i("materials"),className:`cw-window-menu-btn ${n==="materials"?"active":""}`,children:[o.jsx("i",{className:"bi bi-layers"}),o.jsx("span",{children:"Material Lab"})]}),o.jsxs("button",{onClick:()=>i("blueprints"),className:`cw-window-menu-btn ${n==="blueprints"?"active":""}`,children:[o.jsx("i",{className:"bi bi-compass"}),o.jsx("span",{children:"3D Blueprints"})]}),o.jsxs("button",{onClick:()=>i("timeline"),className:`cw-window-menu-btn ${n==="timeline"?"active":""}`,children:[o.jsx("i",{className:"bi bi-calendar-check"}),o.jsx("span",{children:"Gantt Milestones"})]})]}),o.jsxs("div",{className:"cw-sidebar-tag-box mt-4",children:[o.jsxs("div",{className:"small fw-semibold text-warning mb-1",children:[o.jsx("i",{className:"bi bi-shield-check me-1"}),"10-Year Warranty"]}),o.jsx("div",{style:{fontSize:"0.72rem",color:"#B8B5B0",lineHeight:"1.4"},children:"All joinery & Blum mechanisms certified by site supervisors."})]})]}),o.jsxs("main",{className:"cw-window-main",children:[o.jsxs("div",{className:"d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"d-flex align-items-center gap-2",children:[o.jsx("h3",{className:"font-serif fs-4 mb-0 text-dark",children:l.name}),o.jsx("span",{className:"cw-pill-badge green",children:l.score})]}),o.jsxs("p",{className:"small text-muted mb-0",children:[o.jsx("i",{className:"bi bi-geo-alt me-1 text-warning"}),l.location," • ",l.area," • ",o.jsx("strong",{children:l.week})]})]}),o.jsx("div",{className:"d-flex flex-wrap gap-2",children:Object.keys(a).map(c=>o.jsx("button",{onClick:()=>s(c),className:`cw-window-tab-btn ${r===c?"active":""}`,children:o.jsx("span",{children:a[c].shortName})},c))})]}),o.jsxs("div",{className:"row g-3",children:[o.jsxs("div",{className:"col-md-4",children:[o.jsxs("div",{className:"d-flex align-items-center gap-2 mb-3",children:[o.jsx("span",{className:"cw-dot yellow",style:{width:8,height:8}}),o.jsx("span",{className:"small fw-semibold text-muted text-uppercase",style:{fontSize:"0.72rem"},children:"Queued"})]}),l.tasks.filter(c=>c.status==="Queued").map(c=>o.jsxs("div",{className:"cw-interactive-card",children:[o.jsx("span",{className:"badge bg-light text-dark border mb-2 font-sans",style:{fontSize:"0.68rem"},children:c.type}),o.jsx("h5",{className:"font-serif fs-6 mb-1 text-dark",children:c.title}),o.jsx("small",{className:"text-muted d-block",style:{fontSize:"0.72rem"},children:c.tag})]},c.id))]}),o.jsxs("div",{className:"col-md-4",children:[o.jsxs("div",{className:"d-flex align-items-center gap-2 mb-3",children:[o.jsx("span",{className:"cw-dot green",style:{width:8,height:8}}),o.jsx("span",{className:"small fw-semibold text-muted text-uppercase",style:{fontSize:"0.72rem"},children:"In Motion"})]}),l.tasks.filter(c=>c.status==="In Motion").map(c=>o.jsxs("div",{className:"cw-interactive-card selected",children:[o.jsx("span",{className:"badge bg-warning-subtle text-dark border border-warning mb-2 font-sans",style:{fontSize:"0.68rem"},children:c.type}),o.jsx("h5",{className:"font-serif fs-6 mb-1 text-dark",children:c.title}),o.jsxs("small",{className:"text-muted d-block",style:{fontSize:"0.72rem"},children:[c.tag," • On Site"]})]},c.id))]}),o.jsxs("div",{className:"col-md-4",children:[o.jsxs("div",{className:"d-flex align-items-center gap-2 mb-3",children:[o.jsx("span",{className:"cw-dot green",style:{width:8,height:8,backgroundColor:"#2E7D32"}}),o.jsx("span",{className:"small fw-semibold text-muted text-uppercase",style:{fontSize:"0.72rem"},children:"Delivered"})]}),l.tasks.filter(c=>c.status==="Done").map(c=>o.jsxs("div",{className:"cw-interactive-card",style:{opacity:.9},children:[o.jsx("span",{className:"badge bg-success-subtle text-success border border-success mb-2 font-sans",style:{fontSize:"0.68rem"},children:c.type}),o.jsx("h5",{className:"font-serif fs-6 mb-1 text-dark text-decoration-line-through",children:c.title}),o.jsxs("small",{className:"text-success d-block",style:{fontSize:"0.72rem"},children:[o.jsx("i",{className:"bi bi-check2 me-1"}),"Verified & Installed"]})]},c.id))]})]})]}),o.jsxs("aside",{className:"cw-window-right-col",children:[o.jsxs("div",{className:"cw-concierge-card",children:[o.jsxs("div",{className:"d-flex align-items-center gap-2 mb-2",children:[o.jsx("div",{className:"cw-brand-symbol",style:{width:24,height:24,fontSize:"0.7rem"},children:o.jsx("i",{className:"bi bi-compass"})}),o.jsx("strong",{className:"small text-dark",children:"Craftwel Concierge"})]}),o.jsx("p",{className:"small text-muted mb-0",style:{lineHeight:"1.5",fontSize:"0.78rem"},children:l.insight})]}),o.jsxs("div",{className:"cw-concierge-card",style:{backgroundColor:"#FAF3EA"},children:[o.jsx("span",{className:"small fw-semibold text-uppercase text-muted d-block mb-1",style:{fontSize:"0.68rem"},children:"Live Milestones"}),o.jsxs("div",{className:"small text-dark fw-medium mb-1",children:[o.jsx("i",{className:"bi bi-check-circle-fill text-success me-1"}),"Phase 04 – Approved"]}),o.jsx("div",{className:"small text-muted",style:{fontSize:"0.72rem"},children:"Weekly video logs uploaded for client review."})]}),o.jsxs("div",{className:"mt-auto",children:[o.jsxs("button",{onClick:()=>t("consultation"),className:"cw-pill-cta-btn w-100 justify-content-center py-2",style:{fontSize:"0.78rem"},children:[o.jsx("span",{children:"Book Project Like This"}),o.jsx("i",{className:"bi bi-arrow-up-right"})]}),o.jsx("button",{onClick:()=>e(r),className:"btn btn-sm btn-link text-muted w-100 text-center mt-1 text-decoration-none",style:{fontSize:"0.72rem"},children:"View Full Architectural Specs →"})]})]})]})]})}function Ub({service:t,onExplore:e}){const n=Be.useRef(null),i=s=>{const a=n.current;if(!a)return;const l=a.getBoundingClientRect(),c=s.clientX-l.left,u=s.clientY-l.top,h=l.width/2,p=l.height/2,f=(u-p)/p*-9,m=(c-h)/h*9;a.style.transform=`perspective(1000px) rotateX(${f}deg) rotateY(${m}deg) translateY(-6px)`},r=()=>{const s=n.current;s&&(s.style.transform="perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)")};return o.jsxs("div",{ref:n,className:"cw-service-card",onMouseMove:i,onMouseLeave:r,children:[o.jsx("img",{src:t.image,alt:t.title,className:"cw-service-card-bg",loading:"lazy"}),o.jsx("div",{className:"cw-service-card-gradient"}),o.jsxs("div",{className:"cw-service-card-content",children:[o.jsx("span",{className:"cw-service-num",children:t.number}),o.jsx("h3",{className:"cw-service-title",children:t.title}),o.jsx("p",{className:"cw-service-desc",children:t.shortDescription}),o.jsxs("button",{onClick:()=>e(t.id),className:"cw-link-arrow bg-transparent border-0 p-0 text-start",children:[o.jsx("span",{children:"Explore Service"}),o.jsx("i",{className:"bi bi-arrow-right ms-2"})]})]})]})}function Iv({project:t,onSelect:e,onOpenLightbox:n}){return o.jsxs("div",{className:"cw-project-card",children:[o.jsxs("div",{className:"cw-project-thumb",children:[o.jsx("img",{src:t.coverImage,alt:t.title,loading:"lazy"}),n&&o.jsx("button",{onClick:i=>{i.stopPropagation(),n(t.coverImage,t.title)},className:"position-absolute top-0 end-0 m-3 text-white bg-dark p-2 rounded-circle border-0 d-flex align-items-center justify-content-center shadow",style:{width:38,height:38,zIndex:5,opacity:.85},"aria-label":"View Fullscreen",children:o.jsx("i",{className:"bi bi-arrows-fullscreen small"})})]}),o.jsxs("div",{className:"cw-project-info",children:[o.jsxs("div",{children:[o.jsx("span",{className:"cw-project-cat",children:t.categoryLabel}),o.jsx("h3",{className:"cw-project-name",onClick:()=>e(t.id),children:t.title}),o.jsxs("span",{className:"cw-project-loc",children:[o.jsx("i",{className:"bi bi-geo-alt me-1 text-warning"}),t.location]})]}),o.jsx("button",{onClick:()=>e(t.id),className:"cw-project-action-pill","aria-label":`View ${t.title}`,children:o.jsx("i",{className:"bi bi-arrow-up-right fs-6"})})]})]})}function Op({onNavigate:t,onSelectProject:e,onOpenLightbox:n}){const[i,r]=Be.useState("all"),[s,a]=Be.useState(0),{services:l,projects:c,processSteps:u,pillars:h,testimonials:p}=tn,f=i==="all"?c.slice(0,6):c.filter(m=>m.category===i);return o.jsxs("div",{className:"cw-home-page",children:[o.jsxs("section",{className:"position-relative text-white overflow-hidden",style:{minHeight:"100vh",backgroundColor:"#181816",paddingTop:"8.5rem",paddingBottom:"6rem"},children:[o.jsx("div",{style:{position:"absolute",top:"10%",left:"50%",transform:"translateX(-50%)",width:"650px",height:"400px",background:"radial-gradient(circle, rgba(177, 138, 98, 0.22) 0%, rgba(212, 233, 104, 0.08) 50%, rgba(0, 0, 0, 0) 80%)",filter:"blur(80px)",pointerEvents:"none",zIndex:1}}),o.jsx(Db,{}),o.jsxs("div",{className:"container position-relative",style:{zIndex:4},children:[o.jsxs("div",{className:"text-center mx-auto",style:{maxWidth:860},children:[o.jsxs("div",{className:"d-inline-flex align-items-center gap-2 mb-3 px-3 py-1 rounded-pill",style:{background:"rgba(255, 255, 255, 0.08)",border:"1px solid rgba(255, 255, 255, 0.15)",backdropFilter:"blur(10px)"},children:[o.jsx("span",{className:"pulse-dot"}),o.jsx("span",{className:"small text-uppercase fw-semibold",style:{fontSize:"0.72rem",letterSpacing:"0.15em",color:"var(--cw-brand-amber)"},children:"PREMIER LUXURY INTERIOR DESIGN FIRM • KOCHI, KERALA"})]}),o.jsxs("h1",{className:"cw-hero-headline mb-3 text-white",children:["DESIGNS ",o.jsx("span",{style:{color:"var(--cw-brand-amber)",fontStyle:"italic"},children:"That Define You"})]}),o.jsx("p",{className:"fs-5 text-light-50 fw-light mx-auto mb-4",style:{color:"var(--cw-accent-beige)",maxWidth:680,lineHeight:"1.7"},children:"From concept to creation — we craft interiors that reflect your style and elevate your lifestyle. All-inclusive luxury turnkey interiors delivered with perfection within 45 days."}),o.jsxs("div",{className:"d-flex flex-wrap gap-3 justify-content-center align-items-center mb-4",children:[o.jsxs("button",{onClick:()=>t("consultation"),className:"cw-pill-cta-btn px-4 py-3",style:{fontSize:"0.925rem"},children:[o.jsx("span",{children:"Get Free Consultation"}),o.jsx("i",{className:"bi bi-arrow-up-right"})]}),o.jsxs("button",{onClick:()=>{const m=document.getElementById("studioWindow");m&&m.scrollIntoView({behavior:"smooth"})},className:"cw-pill-cta-dark px-4 py-3",style:{fontSize:"0.925rem"},children:[o.jsx("i",{className:"bi bi-play-circle me-1",style:{color:"var(--cw-brand-amber)"}}),o.jsx("span",{children:"Explore Studio Portal"})]})]}),o.jsxs("div",{className:"cw-trust-strip",children:[o.jsx("span",{children:"✦ Over 10 Years of Excellence"}),o.jsx("span",{className:"divider",children:"|"}),o.jsx("span",{children:"Delivered within 45 Days"}),o.jsx("span",{className:"divider",children:"|"}),o.jsx("span",{children:"100% Quality & Turnkey Execution"}),o.jsx("span",{className:"divider",children:"|"}),o.jsx("span",{children:"Kochi, Kerala"})]})]}),o.jsx("div",{id:"studioWindow",className:"mt-4",style:{scrollMarginTop:"120px"},children:o.jsx(Ib,{onNavigate:t,onSelectProject:e})})]})]}),o.jsx("section",{className:"py-5 my-5",id:"introSection",children:o.jsx("div",{className:"container py-lg-4",children:o.jsxs("div",{className:"row align-items-center g-5",children:[o.jsx("div",{className:"col-lg-6",children:o.jsxs("div",{className:"position-relative",children:[o.jsx("img",{src:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",alt:"Luxury Living Room Interior Architecture by Craftwel",className:"w-100 object-fit-cover shadow-lg",style:{height:"540px",borderRadius:28}}),o.jsxs("div",{className:"position-absolute bottom-0 end-0 m-4 p-4 text-white shadow-lg d-none d-sm-block",style:{backgroundColor:"var(--cw-bg-charcoal)",borderLeft:"3px solid var(--cw-brand-amber)",maxWidth:260,borderRadius:20},children:[o.jsxs("div",{className:"font-serif fs-1 fw-bold text-white mb-0",children:["10",o.jsx("span",{style:{color:"var(--cw-brand-amber)"},children:"+"})]}),o.jsx("div",{className:"small text-uppercase text-white-50",style:{letterSpacing:"0.1em"},children:"Years in Kochi, Kerala"})]})]})}),o.jsx("div",{className:"col-lg-6",children:o.jsxs("div",{className:"ps-lg-4",children:[o.jsx("span",{className:"cw-section-subtitle",children:"About Craftwel"}),o.jsx("h2",{className:"cw-section-title",children:"Creating Inspiring Spaces That Reflect Your Vision"}),o.jsx("p",{className:"cw-lead",children:"We are a premier luxury interior design firm dedicated to transforming spaces into timeless works of art. Our team combines creativity, innovation, and functionality to craft interiors that reflect your lifestyle."}),o.jsx("p",{className:"text-muted mb-4",style:{fontWeight:300,lineHeight:"1.8"},children:"With over 10 years of experience, we have built a strong reputation for excellence, precision, and creativity. Based in Kochi, Kerala, we have successfully completed numerous residential and commercial projects across Kerala, blending local insights with international design trends."}),o.jsxs("div",{className:"row g-3 pt-2 mb-4",children:[o.jsx("div",{className:"col-6 col-md-4",children:o.jsxs("div",{className:"p-3 bg-white",style:{borderRadius:18,border:"1px solid rgba(37, 35, 33, 0.08)"},children:[o.jsxs("div",{className:"font-serif fs-2 fw-medium text-dark mb-0",children:["10",o.jsx("span",{style:{color:"var(--cw-brand-amber)"},children:"+"})]}),o.jsx("div",{className:"small text-muted text-uppercase",style:{fontSize:"0.72rem"},children:"Years Experience"})]})}),o.jsx("div",{className:"col-6 col-md-4",children:o.jsxs("div",{className:"p-3 bg-white",style:{borderRadius:18,border:"1px solid rgba(37, 35, 33, 0.08)"},children:[o.jsxs("div",{className:"font-serif fs-2 fw-medium text-dark mb-0",children:["45",o.jsx("span",{style:{color:"var(--cw-brand-amber)"},children:" Days"})]}),o.jsx("div",{className:"small text-muted text-uppercase",style:{fontSize:"0.72rem"},children:"Delivery Promise"})]})}),o.jsx("div",{className:"col-12 col-md-4",children:o.jsxs("div",{className:"p-3 bg-white",style:{borderRadius:18,border:"1px solid rgba(37, 35, 33, 0.08)"},children:[o.jsxs("div",{className:"font-serif fs-2 fw-medium text-dark mb-0",children:["450",o.jsx("span",{style:{color:"var(--cw-brand-amber)"},children:"+"})]}),o.jsx("div",{className:"small text-muted text-uppercase",style:{fontSize:"0.72rem"},children:"Homes Transformed"})]})})]}),o.jsxs("button",{onClick:()=>t("about"),className:"cw-link-arrow bg-transparent border-0 p-0",children:[o.jsx("span",{children:"Read Our Full Story"}),o.jsx("i",{className:"bi bi-arrow-right ms-2"})]})]})})]})})}),o.jsx("section",{className:"py-5 dark-theme",style:{backgroundColor:"var(--cw-bg-charcoal)",color:"var(--cw-text-light)"},id:"servicesSection",children:o.jsxs("div",{className:"container py-lg-4",children:[o.jsxs("div",{className:"row justify-content-between align-items-end mb-5",children:[o.jsxs("div",{className:"col-lg-7",children:[o.jsx("span",{className:"cw-section-subtitle",children:"Specialized Disciplines"}),o.jsx("h2",{className:"cw-section-title light",children:"Our Design Services"}),o.jsx("p",{className:"cw-lead",children:"Tailored architectural and interior services designed to elevate every square foot with uncompromising artistry."})]}),o.jsx("div",{className:"col-lg-4 text-lg-end",children:o.jsxs("button",{onClick:()=>t("services"),className:"cw-pill-cta-dark",children:[o.jsx("span",{children:"View All 8 Disciplines"}),o.jsx("i",{className:"bi bi-arrow-right ms-1"})]})})]}),o.jsx("div",{className:"row g-4",children:l.map(m=>o.jsx("div",{className:"col-md-6 col-lg-3",children:o.jsx(Ub,{service:m,onExplore:()=>t("services")})},m.id))})]})}),o.jsx("section",{className:"py-5",style:{backgroundColor:"var(--cw-brand-teal)",color:"#FFFFFF"},id:"offersSection",children:o.jsx("div",{className:"container py-lg-4",children:o.jsxs("div",{className:"row align-items-center g-5",children:[o.jsxs("div",{className:"col-lg-6",children:[o.jsxs("div",{className:"d-inline-flex align-items-center gap-2 mb-3 px-3 py-1 rounded-pill",style:{background:"rgba(249, 173, 102, 0.15)",border:"1px solid rgba(249, 173, 102, 0.3)"},children:[o.jsx("span",{className:"pulse-dot",style:{backgroundColor:"var(--cw-brand-amber)"}}),o.jsx("span",{className:"small text-uppercase fw-semibold",style:{fontSize:"0.72rem",color:"var(--cw-brand-amber)",letterSpacing:"0.12em"},children:"ALL-INCLUSIVE LUXURY • 45 DAYS DELIVERY"})]}),o.jsx("h2",{className:"cw-section-title text-white mb-3",children:"Transform Your Home Into a Masterpiece"}),o.jsx("p",{className:"fs-5 fw-light mb-4",style:{color:"rgba(255, 255, 255, 0.85)",lineHeight:"1.8"},children:"From ceilings to curtains, we craft every detail with perfection — ensuring stunning turnkey interiors delivered within 45 days across Kochi and Kerala."}),o.jsx("div",{className:"d-flex flex-wrap gap-2 mb-4",children:[{name:"False Ceiling",icon:"bi-grid-1x2"},{name:"Premium Painting",icon:"bi-brush"},{name:"Wallpapers",icon:"bi-palette"},{name:"Stylish Curtains",icon:"bi-aspect-ratio"},{name:"Electrical Works",icon:"bi-lightning-charge"}].map((m,_)=>o.jsxs("div",{className:"d-flex align-items-center gap-2 px-3 py-2 rounded-pill",style:{background:"rgba(255, 255, 255, 0.1)",border:"1px solid rgba(255, 255, 255, 0.18)"},children:[o.jsx("i",{className:`bi ${m.icon}`,style:{color:"var(--cw-brand-amber)"}}),o.jsx("span",{className:"small text-white fw-medium",children:m.name})]},_))}),o.jsxs("button",{onClick:()=>t("consultation"),className:"cw-pill-cta-btn px-4 py-3",children:[o.jsx("span",{children:"Get Free 45-Day Estimate"}),o.jsx("i",{className:"bi bi-arrow-up-right ms-1"})]})]}),o.jsx("div",{className:"col-lg-6",children:o.jsxs("div",{className:"row g-4",children:[o.jsx("div",{className:"col-sm-6",children:o.jsxs("div",{className:"p-4 rounded-4 h-100",style:{background:"#0D2E37",border:"1px solid rgba(249, 173, 102, 0.35)",boxShadow:"0 20px 40px rgba(0,0,0,0.25)"},children:[o.jsx("span",{className:"badge rounded-pill mb-2 px-3 py-1",style:{background:"var(--cw-brand-amber)",color:"#10434F",fontWeight:600,fontSize:"0.72rem"},children:"2 BHK ALL-INCLUSIVE"}),o.jsx("h3",{className:"font-serif text-white fs-3 mb-1",children:"₹6.5L – ₹6.9L"}),o.jsx("p",{className:"small mb-3",style:{color:"rgba(255,255,255,0.7)"},children:"Complete turnkey interior for modern Kochi apartments."}),o.jsxs("ul",{className:"list-unstyled small mb-4",style:{color:"rgba(255,255,255,0.85)"},children:[o.jsxs("li",{className:"mb-2",children:[o.jsx("i",{className:"bi bi-check-circle-fill me-2",style:{color:"var(--cw-brand-amber)"}}),"Full False Ceiling & LED"]}),o.jsxs("li",{className:"mb-2",children:[o.jsx("i",{className:"bi bi-check-circle-fill me-2",style:{color:"var(--cw-brand-amber)"}}),"Modular Kitchen & Storage"]}),o.jsxs("li",{className:"mb-2",children:[o.jsx("i",{className:"bi bi-check-circle-fill me-2",style:{color:"var(--cw-brand-amber)"}}),"Premium Curtains & Paint"]}),o.jsxs("li",{children:[o.jsx("i",{className:"bi bi-check-circle-fill me-2",style:{color:"var(--cw-brand-amber)"}}),"45-Day Handover Guarantee"]})]}),o.jsx("button",{onClick:()=>t("consultation"),className:"btn btn-outline-light rounded-pill w-100 btn-sm py-2",children:"Enquire for 2BHK ↗"})]})}),o.jsx("div",{className:"col-sm-6",children:o.jsxs("div",{className:"p-4 rounded-4 h-100 position-relative overflow-hidden",style:{background:"#0A252D",border:"2px solid var(--cw-brand-amber)",boxShadow:"0 25px 50px rgba(0,0,0,0.35)"},children:[o.jsx("span",{className:"badge rounded-pill mb-2 px-3 py-1",style:{background:"var(--cw-brand-amber)",color:"#10434F",fontWeight:600,fontSize:"0.72rem"},children:"3 BHK PREMIUM"}),o.jsx("h3",{className:"font-serif text-white fs-3 mb-1",children:"₹8.5L – ₹8.9L"}),o.jsx("p",{className:"small mb-3",style:{color:"rgba(255,255,255,0.7)"},children:"End-to-end luxury execution for spacious flats & villas."}),o.jsxs("ul",{className:"list-unstyled small mb-4",style:{color:"rgba(255,255,255,0.85)"},children:[o.jsxs("li",{className:"mb-2",children:[o.jsx("i",{className:"bi bi-check-circle-fill me-2",style:{color:"var(--cw-brand-amber)"}}),"Complete False Ceilings"]}),o.jsxs("li",{className:"mb-2",children:[o.jsx("i",{className:"bi bi-check-circle-fill me-2",style:{color:"var(--cw-brand-amber)"}}),"Grand Living & Modular Kitchen"]}),o.jsxs("li",{className:"mb-2",children:[o.jsx("i",{className:"bi bi-check-circle-fill me-2",style:{color:"var(--cw-brand-amber)"}}),"3 Bedrooms Wardrobes & Decor"]}),o.jsxs("li",{children:[o.jsx("i",{className:"bi bi-check-circle-fill me-2",style:{color:"var(--cw-brand-amber)"}}),"45-Day Handover Guarantee"]})]}),o.jsx("button",{onClick:()=>t("consultation"),className:"cw-pill-cta-btn w-100 py-2 justify-content-center btn-sm",children:"Enquire for 3BHK ↗"})]})})]})})]})})}),o.jsx("section",{className:"py-5 my-5",id:"projectsSection",children:o.jsxs("div",{className:"container py-lg-4",children:[o.jsxs("div",{className:"text-center mx-auto mb-4",style:{maxWidth:700},children:[o.jsx("span",{className:"cw-section-subtitle justify-content-center",children:"Portfolio"}),o.jsx("h2",{className:"cw-section-title",children:"Featured Projects"}),o.jsx("p",{className:"cw-lead",children:"A curated exhibition of private residences, visionary penthouses, and bespoke culinary spaces delivered across the country."})]}),o.jsx("div",{className:"d-flex justify-content-center mb-5",children:o.jsx("div",{className:"cw-filter-pill-bar",children:[{id:"all",label:"All Works"},{id:"luxury-villas",label:"Luxury Villas"},{id:"modern-apartments",label:"Modern Apartments"},{id:"modular-kitchens",label:"Modular Kitchens"},{id:"living-spaces",label:"Living Spaces"},{id:"bedroom-interiors",label:"Bedroom Interiors"},{id:"commercial-spaces",label:"Commercial Spaces"}].map(m=>o.jsx("button",{onClick:()=>r(m.id),className:`cw-filter-pill-btn ${i===m.id?"active":""}`,children:m.label},m.id))})}),o.jsx("div",{className:"row g-4",children:f.map(m=>o.jsx("div",{className:"col-md-6 col-lg-4",children:o.jsx(Iv,{project:m,onSelect:e,onOpenLightbox:n})},m.id))}),o.jsx("div",{className:"text-center mt-5",children:o.jsxs("button",{onClick:()=>t("projects"),className:"cw-pill-cta-btn px-4 py-3",children:[o.jsx("span",{children:"Explore Entire Portfolio (All Categories)"}),o.jsx("i",{className:"bi bi-grid-3x3-gap ms-2"})]})})]})}),o.jsx("section",{className:"py-5 text-white text-center position-relative overflow-hidden",style:{padding:"10rem 0",background:"radial-gradient(circle at center, rgba(29, 29, 27, 0.78) 0%, rgba(29, 29, 27, 0.94) 100%), url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85') center/cover no-repeat"},children:o.jsx("div",{className:"container",children:o.jsxs("div",{className:"mx-auto",style:{maxWidth:820},children:[o.jsx("span",{className:"cw-section-subtitle text-white justify-content-center",children:"Our Manifesto"}),o.jsx("h2",{className:"font-serif fw-light fst-italic mb-4",style:{fontSize:"clamp(2.4rem, 5vw, 4.2rem)",lineHeight:1.2},children:'"Where Design Meets Emotion."'}),o.jsx("p",{className:"fs-5 text-light-50 fw-light mb-4",style:{color:"var(--cw-accent-beige)",lineHeight:"1.8"},children:"Every detail matters. Every corner has a purpose. Every space deserves a thoughtful design."}),o.jsxs("button",{onClick:()=>t("about"),className:"cw-pill-cta-dark px-4 py-3",children:[o.jsx("span",{children:"Discover Our Architectural Atelier"}),o.jsx("i",{className:"bi bi-arrow-right ms-2"})]})]})})}),o.jsx("section",{className:"py-5 border-top border-bottom",style:{backgroundColor:"var(--cw-bg-ivory-light)"},id:"processSection",children:o.jsxs("div",{className:"container py-lg-4",children:[o.jsxs("div",{className:"text-center mx-auto mb-5",style:{maxWidth:700},children:[o.jsx("span",{className:"cw-section-subtitle justify-content-center",children:"Methodology"}),o.jsx("h2",{className:"cw-section-title",children:"Our 6-Step Journey"}),o.jsx("p",{className:"cw-lead",children:"A disciplined, transparent design-to-delivery lifecycle ensuring absolute precision, budget adherence, and serene client experience."})]}),o.jsxs("div",{className:"position-relative mt-5",children:[o.jsx("div",{className:"cw-timeline-line d-none d-lg-block",children:o.jsx("div",{className:"cw-timeline-progress"})}),o.jsx("div",{className:"row g-4 text-center",children:u.map(m=>o.jsxs("div",{className:"col-6 col-lg-2 position-relative",style:{zIndex:2},children:[o.jsx("div",{className:"cw-step-badge mx-auto",children:m.step}),o.jsx("h3",{className:"font-serif fs-5 text-dark mb-1",children:m.title}),o.jsx("p",{className:"small text-muted mb-0",style:{lineHeight:"1.6"},children:m.description})]},m.step))})]}),o.jsx("div",{className:"text-center mt-5",children:o.jsxs("button",{onClick:()=>t("process"),className:"cw-link-arrow bg-transparent border-0",children:[o.jsx("span",{children:"Read Comprehensive Process & Deliverables Guide"}),o.jsx("i",{className:"bi bi-arrow-right ms-2"})]})})]})}),o.jsx("section",{className:"py-5 my-5",id:"whySection",children:o.jsxs("div",{className:"container py-lg-4",children:[o.jsx("div",{className:"row justify-content-between align-items-end mb-5",children:o.jsxs("div",{className:"col-lg-7",children:[o.jsx("span",{className:"cw-section-subtitle",children:"The Craftwel Advantage"}),o.jsx("h2",{className:"cw-section-title",children:"Why Choose Craftwel?"}),o.jsx("p",{className:"cw-lead",children:"Our refusal to compromise on materials, structural integrity, and aesthetic finesse sets us apart in high-end architectural interiors."})]})}),o.jsx("div",{className:"row g-4",children:h.map((m,_)=>o.jsx("div",{className:"col-md-6 col-lg-4",children:o.jsxs("div",{className:"p-4 p-lg-5 bg-white border h-100 position-relative shadow-sm",style:{borderRadius:24},children:[o.jsx("i",{className:`bi ${m.icon} fs-2 text-warning mb-3 d-inline-block`}),o.jsx("h3",{className:"font-serif fs-4 text-dark mb-2",children:m.title}),o.jsx("p",{className:"small text-muted mb-0",style:{lineHeight:"1.7"},children:m.desc})]})},_))})]})}),o.jsx("section",{className:"py-5 dark-theme",style:{backgroundColor:"var(--cw-bg-charcoal)",color:"var(--cw-text-light)"},id:"testimonialsSection",children:o.jsxs("div",{className:"container py-lg-4",children:[o.jsxs("div",{className:"row justify-content-between align-items-end mb-5",children:[o.jsxs("div",{className:"col-lg-7",children:[o.jsx("span",{className:"cw-section-subtitle",children:"Client Perspectives"}),o.jsx("h2",{className:"cw-section-title light",children:"Words of Appreciation"}),o.jsxs("p",{className:"cw-lead",children:["Read what esteemed homeowners, entrepreneurs, and real estate developers say about partnering with Craftwel.",o.jsx("span",{className:"badge bg-secondary-subtle text-light ms-2 font-sans",style:{fontSize:"0.65rem"},children:"Client Reviews"})]})]}),o.jsx("div",{className:"col-lg-3 text-lg-end",children:o.jsxs("div",{className:"d-flex gap-2 justify-content-lg-end",children:[o.jsx("button",{onClick:()=>a(m=>m>0?m-1:p.length-1),className:"btn btn-outline-light rounded-circle p-0 d-flex align-items-center justify-content-center",style:{width:44,height:44},"aria-label":"Previous review",children:o.jsx("i",{className:"bi bi-arrow-left"})}),o.jsx("button",{onClick:()=>a(m=>m<p.length-1?m+1:0),className:"btn btn-outline-light rounded-circle p-0 d-flex align-items-center justify-content-center",style:{width:44,height:44},"aria-label":"Next review",children:o.jsx("i",{className:"bi bi-arrow-right"})})]})})]}),o.jsx("div",{className:"row justify-content-center",children:o.jsx("div",{className:"col-lg-10",children:o.jsxs("div",{className:"p-5 border border-secondary",style:{backgroundColor:"#242422",borderRadius:28},children:[o.jsx("div",{className:"text-warning mb-3",children:[...Array(p[s].rating)].map((m,_)=>o.jsx("i",{className:"bi bi-star-fill me-1"},_))}),o.jsxs("p",{className:"font-serif fs-3 fst-italic text-white mb-4",style:{lineHeight:"1.6"},children:['"',p[s].review,'"']}),o.jsxs("div",{className:"d-flex align-items-center gap-3 border-top border-secondary pt-4",children:[o.jsx("img",{src:p[s].avatar,alt:p[s].name,className:"rounded-circle object-fit-cover border border-warning",style:{width:56,height:56}}),o.jsxs("div",{children:[o.jsx("h4",{className:"font-serif fs-5 text-white mb-0",children:p[s].name}),o.jsxs("span",{className:"small text-secondary",children:[p[s].projectType," • ",p[s].location]})]})]})]})})})]})}),o.jsx("section",{className:"py-5 dark-theme",style:{backgroundColor:"#141412",color:"var(--cw-white)",borderTop:"1px solid rgba(255, 255, 255, 0.08)"},id:"ctaSection",children:o.jsx("div",{className:"container py-lg-4 text-center text-lg-start",children:o.jsxs("div",{className:"row align-items-center justify-content-between g-4",children:[o.jsxs("div",{className:"col-lg-8",children:[o.jsx("span",{className:"cw-section-subtitle",children:"Initiate Your Journey"}),o.jsx("h2",{className:"font-serif fw-normal display-4 text-white mb-3",children:"Let's Create a Space You'll Love."}),o.jsx("p",{className:"fs-5 text-light-50 fw-light mb-0",style:{color:"var(--cw-accent-beige)"},children:"Have a vision for your dream home? Let's bring it to life. Schedule an exclusive one-on-one session with our Principal Design Architects."})]}),o.jsx("div",{className:"col-lg-4 text-lg-end",children:o.jsxs("div",{className:"d-flex flex-column flex-sm-row gap-3 justify-content-lg-end",children:[o.jsxs("button",{onClick:()=>t("consultation"),className:"cw-pill-cta-btn px-4 py-3",children:[o.jsx("span",{children:"Book a Consultation"}),o.jsx("i",{className:"bi bi-calendar-check ms-1"})]}),o.jsx("button",{onClick:()=>t("contact"),className:"cw-pill-cta-dark px-4 py-3",children:o.jsx("span",{children:"Contact Our Team"})})]})})]})})})]})}function kb({onNavigate:t}){const e=tn.team||[];return o.jsxs("div",{className:"cw-about-page",children:[o.jsxs("header",{className:"cw-inner-page-banner",style:{backgroundImage:"url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80')"},children:[o.jsx("div",{className:"cw-inner-banner-overlay"}),o.jsxs("div",{className:"container cw-inner-banner-content",children:[o.jsxs("div",{className:"cw-header-pill-badge",children:[o.jsx("span",{className:"pulse-dot"}),o.jsx("span",{children:"OVER 10 YEARS OF CRAFTSMANSHIP • KOCHI, KERALA"})]}),o.jsx("h1",{className:"cw-display-1 text-white mb-3",children:"About Craftwel Interiors"}),o.jsx("p",{className:"fs-5 text-light-50 fw-light mx-auto mb-0",style:{color:"var(--cw-accent-beige)",maxWidth:660},children:"Creating inspiring spaces that reflect your vision. We are a premier luxury interior design firm dedicated to transforming spaces into timeless works of art."})]})]}),o.jsx("section",{className:"py-5 my-5",children:o.jsx("div",{className:"container py-lg-4",children:o.jsxs("div",{className:"row align-items-center g-5",children:[o.jsxs("div",{className:"col-lg-6",children:[o.jsx("span",{className:"cw-section-subtitle",children:"Who We Are"}),o.jsx("h2",{className:"cw-section-title",children:"Creating Inspiring Spaces That Reflect Your Vision"}),o.jsx("p",{className:"cw-lead",children:"We are a premier luxury interior design firm dedicated to transforming spaces into timeless works of art. Our team of passionate designers and skilled artisans combines creativity, innovation, and functionality to craft interiors that reflect your unique lifestyle and aspirations."}),o.jsx("p",{className:"text-muted",style:{lineHeight:"1.8"},children:"From elegant residences to sophisticated commercial spaces, we specialize in delivering bespoke, high-quality designs with meticulous attention to detail. Every project is a collaborative journey, where your vision meets our expertise, resulting in spaces that are not only beautiful but also practical and enduring."}),o.jsx("p",{className:"text-muted",style:{lineHeight:"1.8"},children:"With over 10 years of experience, we have built a strong reputation for excellence, precision, and creativity. Based in Kochi, Kerala, we have successfully completed numerous projects across Kerala, blending local insights with international design trends to create spaces that are modern, luxurious, and timeless."}),o.jsxs("div",{className:"d-flex gap-4 mt-4 pt-2",children:[o.jsxs("div",{className:"p-3 bg-white rounded-4 border",children:[o.jsxs("h4",{className:"font-serif fs-2 text-dark mb-0",children:["10",o.jsx("span",{style:{color:"var(--cw-brand-amber)"},children:"+"})]}),o.jsx("small",{className:"text-uppercase text-muted",style:{letterSpacing:"0.05em",fontSize:"0.72rem"},children:"Years in Kerala"})]}),o.jsxs("div",{className:"p-3 bg-white rounded-4 border",children:[o.jsxs("h4",{className:"font-serif fs-2 text-dark mb-0",children:["45",o.jsx("span",{style:{color:"var(--cw-brand-amber)"},children:" Days"})]}),o.jsx("small",{className:"text-uppercase text-muted",style:{letterSpacing:"0.05em",fontSize:"0.72rem"},children:"Handover Promise"})]}),o.jsxs("div",{className:"p-3 bg-white rounded-4 border",children:[o.jsxs("h4",{className:"font-serif fs-2 text-dark mb-0",children:["450",o.jsx("span",{style:{color:"var(--cw-brand-amber)"},children:"+"})]}),o.jsx("small",{className:"text-uppercase text-muted",style:{letterSpacing:"0.05em",fontSize:"0.72rem"},children:"Completed Spaces"})]})]})]}),o.jsx("div",{className:"col-lg-6",children:o.jsxs("div",{className:"position-relative",children:[o.jsx("img",{src:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",alt:"Craftwel Design Studio Kochi",className:"w-100 shadow-lg object-fit-cover",style:{height:"520px",borderRadius:28}}),o.jsxs("div",{className:"p-4 bg-white border position-absolute bottom-0 start-0 m-4 d-none d-md-block shadow-sm",style:{maxWidth:320,borderRadius:20},children:[o.jsx("small",{className:"text-uppercase fw-bold d-block mb-1",style:{color:"var(--cw-brand-amber)"},children:"Our Credo"}),o.jsx("p",{className:"mb-0 small text-dark fst-italic",children:'"Luxury is not just about aesthetics; it is about crafting meaningful, enduring spaces that leave a lasting impression."'})]})]})})]})})}),o.jsx("section",{className:"py-5 dark-theme",style:{backgroundColor:"var(--cw-brand-teal)",color:"var(--cw-white)"},children:o.jsx("div",{className:"container py-4",children:o.jsxs("div",{className:"row g-4",children:[o.jsx("div",{className:"col-md-6",children:o.jsxs("div",{className:"p-5 border border-secondary h-100",style:{backgroundColor:"#0A2E37",borderRadius:28},children:[o.jsx("i",{className:"bi bi-eye fs-1 mb-4 d-inline-block",style:{color:"var(--cw-brand-amber)"}}),o.jsx("span",{className:"cw-section-subtitle text-white",children:"Our Vision"}),o.jsx("h3",{className:"font-serif fs-2 mb-3",children:"Redefining Style & Refinement"}),o.jsx("p",{className:"text-light-50",style:{lineHeight:"1.8",color:"rgba(255,255,255,0.8)"},children:"To be the leading luxury interior design brand, recognized for creating iconic, sophisticated, and personalized spaces that redefine the standards of style and refinement globally."})]})}),o.jsx("div",{className:"col-md-6",children:o.jsxs("div",{className:"p-5 border border-secondary h-100",style:{backgroundColor:"#0A2E37",borderRadius:28},children:[o.jsx("i",{className:"bi bi-compass fs-1 mb-4 d-inline-block",style:{color:"var(--cw-brand-amber)"}}),o.jsx("span",{className:"cw-section-subtitle text-white",children:"Our Mission"}),o.jsx("h3",{className:"font-serif fs-2 mb-3",children:"Timeless Expressions of Elegance"}),o.jsx("p",{className:"text-light-50",style:{lineHeight:"1.8",color:"rgba(255,255,255,0.8)"},children:"To transform spaces into timeless expressions of elegance and comfort, blending artistry, functionality, and innovation to create interiors that reflect our clients’ unique lifestyles and aspirations."})]})})]})})}),o.jsx("section",{className:"py-5 bg-white border-top border-bottom",children:o.jsxs("div",{className:"container py-4",children:[o.jsx("div",{className:"row justify-content-between align-items-end mb-5",children:o.jsxs("div",{className:"col-lg-7",children:[o.jsx("span",{className:"cw-section-subtitle",children:"Leadership"}),o.jsx("h2",{className:"cw-section-title",children:"The Minds Behind Craftwel"}),o.jsx("p",{className:"cw-lead",children:"Our multi-disciplinary team brings together decades of architectural heritage, computational 3D mastery, and on-site engineering precision."})]})}),o.jsx("div",{className:"row g-4",children:(e||[]).map((n,i)=>o.jsx("div",{className:"col-md-6 col-lg-3",children:o.jsxs("div",{className:"card border-0 bg-transparent h-100",children:[o.jsx("img",{src:n.image,alt:n.name,className:"card-img-top object-fit-cover mb-3 shadow-sm",style:{height:"340px",borderRadius:22},loading:"lazy"}),o.jsxs("div",{className:"card-body p-0",children:[o.jsx("h4",{className:"font-serif fs-5 mb-1",children:n.name}),o.jsx("span",{className:"text-warning small text-uppercase fw-semibold d-block mb-2",style:{fontSize:"0.72rem"},children:n.role}),o.jsx("p",{className:"text-muted small mb-0",style:{lineHeight:"1.6"},children:n.bio})]})]})},i))})]})}),o.jsx("section",{className:"py-5 my-5",children:o.jsx("div",{className:"container",children:o.jsxs("div",{className:"row align-items-center g-5",children:[o.jsxs("div",{className:"col-lg-6 order-lg-2",children:[o.jsx("span",{className:"cw-section-subtitle",children:"Standards & Craft"}),o.jsx("h2",{className:"cw-section-title",children:"An Unwavering Commitment to Quality"}),o.jsx("p",{className:"cw-lead",children:"We operate with zero tolerance for shortcuts. Every material, joint, screw, and finish that enters your residence is backed by our strict warranties."}),o.jsxs("ul",{className:"list-unstyled mt-4",children:[o.jsxs("li",{className:"d-flex align-items-start mb-3 p-3 bg-white rounded-4 border",children:[o.jsx("i",{className:"bi bi-shield-check text-warning fs-3 me-3"}),o.jsxs("div",{children:[o.jsx("strong",{children:"10-Year Comprehensive Woodwork Warranty"}),o.jsx("p",{className:"text-muted small mb-0",children:"Full structural warranty covering all bespoke cabinetry, wardrobes, and modular carcass units."})]})]}),o.jsxs("li",{className:"d-flex align-items-start mb-3 p-3 bg-white rounded-4 border",children:[o.jsx("i",{className:"bi bi-gear-wide text-warning fs-3 me-3"}),o.jsxs("div",{children:[o.jsx("strong",{children:"Certified European Hardware"}),o.jsx("p",{className:"text-muted small mb-0",children:"We use only Blum, Hafele, and Hettich mechanisms tested for 200,000+ open-close cycles."})]})]}),o.jsxs("li",{className:"d-flex align-items-start p-3 bg-white rounded-4 border",children:[o.jsx("i",{className:"bi bi-clock-history text-warning fs-3 me-3"}),o.jsxs("div",{children:[o.jsx("strong",{children:"On-Time Handover Guarantee"}),o.jsx("p",{className:"text-muted small mb-0",children:"Strict gantt project management with contractual delivery milestones and zero budget inflation."})]})]})]})]}),o.jsx("div",{className:"col-lg-6 order-lg-1",children:o.jsx("img",{src:"https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=85",alt:"Woodworking and Craftsmanship",className:"w-100 shadow-md",style:{borderRadius:28}})})]})})}),o.jsx("section",{className:"py-5 text-white text-center",style:{backgroundColor:"#141412"},children:o.jsxs("div",{className:"container py-4",children:[o.jsx("h2",{className:"font-serif display-5 mb-3",children:"Experience the Craftwel Difference."}),o.jsx("p",{className:"text-secondary fs-5 mb-4",children:"Visit our Kochi design studio or schedule an in-depth consultation with our Principal Designers today."}),o.jsxs("button",{onClick:()=>t("consultation"),className:"cw-pill-cta-btn px-4 py-3",children:[o.jsx("span",{children:"Book a Consultation"}),o.jsx("i",{className:"bi bi-arrow-up-right ms-1"})]})]})})]})}function Fb({onNavigate:t}){const{services:e}=tn;return o.jsxs("div",{className:"cw-services-page",children:[o.jsxs("header",{className:"cw-inner-page-banner",style:{backgroundImage:"url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=80')"},children:[o.jsx("div",{className:"cw-inner-banner-overlay"}),o.jsxs("div",{className:"container cw-inner-banner-content",children:[o.jsxs("div",{className:"cw-header-pill-badge",children:[o.jsx("span",{className:"pulse-dot"}),o.jsx("span",{children:"8 SPECIALIZED DISCIPLINES • CRAFTWEL INTERIORS"})]}),o.jsx("h1",{className:"cw-display-1 text-white mb-3",children:"Our Design Services"}),o.jsx("p",{className:"fs-5 text-light-50 fw-light mx-auto mb-0",style:{color:"var(--cw-accent-beige)",maxWidth:660},children:"From modular kitchens and cozy living spaces to all-inclusive 45-day turnkey home solutions across Kerala, discover how we craft spaces that define your lifestyle."})]})]}),o.jsx("div",{className:"container py-5 my-4",children:e.map((n,i)=>{const r=i%2===1;return o.jsx("section",{className:"py-5",id:n.id,children:o.jsx("div",{className:"p-4 p-lg-5 bg-white rounded-4 border shadow-sm",children:o.jsxs("div",{className:"row align-items-center g-5",children:[o.jsx("div",{className:`col-lg-6 ${r?"order-lg-2":""}`,children:o.jsx("img",{src:n.image,alt:n.title,className:"w-100 shadow-md object-fit-cover",style:{height:"420px",borderRadius:24},loading:"lazy"})}),o.jsxs("div",{className:`col-lg-6 ${r?"order-lg-1":""}`,children:[o.jsxs("span",{className:"cw-section-subtitle",children:["Discipline ",n.number]}),o.jsx("h2",{className:"cw-section-title",children:n.title}),o.jsx("p",{className:"cw-lead",children:n.shortDescription}),o.jsx("p",{className:"text-muted",style:{lineHeight:"1.7"},children:n.fullDescription}),o.jsxs("div",{className:"mb-4",children:[o.jsx("h5",{className:"font-serif fs-5 text-dark mb-2",children:"Design Highlights & Deliverables:"}),o.jsx("ul",{className:"list-unstyled text-muted small",children:n.features.map((s,a)=>o.jsxs("li",{className:"mb-2 d-flex align-items-start",children:[o.jsx("i",{className:"bi bi-check2-circle text-warning me-2 fs-6"}),o.jsx("span",{children:s})]},a))})]}),o.jsxs("div",{className:"d-flex flex-wrap gap-3",children:[o.jsxs("button",{onClick:()=>t("consultation"),className:"cw-pill-cta-btn",children:[o.jsxs("span",{children:["Enquire for ",n.title]}),o.jsx("i",{className:"bi bi-arrow-up-right ms-1"})]}),o.jsx("button",{onClick:()=>t("projects"),className:"cw-pill-cta-dark",children:o.jsx("span",{children:"View Related Works"})})]})]})]})})},n.id)})}),o.jsx("section",{className:"py-5 text-white text-center",style:{backgroundColor:"#141412"},children:o.jsxs("div",{className:"container py-4",children:[o.jsx("h2",{className:"font-serif display-5 mb-3",children:"Ready to Transform Your Space with Craftwel?"}),o.jsx("p",{className:"text-secondary fs-5 mb-4",children:"Book a complimentary 45-minute spatial consultation with our interior designers at our Kochi design studio or via 3D virtual walkthrough."}),o.jsxs("button",{onClick:()=>t("consultation"),className:"cw-pill-cta-btn px-4 py-3",children:[o.jsx("span",{children:"Book a Consultation"}),o.jsx("i",{className:"bi bi-arrow-up-right ms-1"})]})]})})]})}function Ob({onSelectProject:t,onOpenLightbox:e}){const[n,i]=Be.useState("all"),[r,s]=Be.useState(""),{projects:a}=tn,l=[{id:"all",label:"All Works"},{id:"luxury-villas",label:"Luxury Villas"},{id:"modern-apartments",label:"Modern Apartments"},{id:"modular-kitchens",label:"Modular Kitchens"},{id:"living-spaces",label:"Living Spaces"},{id:"bedroom-interiors",label:"Bedroom Interiors"},{id:"commercial-spaces",label:"Commercial Spaces"}],c=a.filter(u=>{const h=n==="all"||u.category===n,p=!r||u.title.toLowerCase().includes(r.toLowerCase())||u.location.toLowerCase().includes(r.toLowerCase());return h&&p});return o.jsxs("div",{className:"cw-projects-page",children:[o.jsxs("header",{className:"cw-inner-page-banner",style:{backgroundImage:"url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=80')"},children:[o.jsx("div",{className:"cw-inner-banner-overlay"}),o.jsxs("div",{className:"container cw-inner-banner-content",children:[o.jsxs("div",{className:"cw-header-pill-badge",children:[o.jsx("span",{className:"pulse-dot"}),o.jsx("span",{children:"ARCHITECTURAL ARCHIVE & PORTFOLIO"})]}),o.jsx("h1",{className:"cw-display-1 text-white mb-3",children:"Portfolio of Works"}),o.jsx("p",{className:"fs-5 text-light-50 fw-light mx-auto mb-0",style:{color:"var(--cw-accent-beige)",maxWidth:660},children:"A curated exhibition of bespoke residences, modern apartments, modular kitchens, and commercial spaces crafted across Kochi and Kerala."})]})]}),o.jsx("section",{className:"py-5",children:o.jsxs("div",{className:"container",children:[o.jsxs("div",{className:"row justify-content-between align-items-center g-4 mb-5",children:[o.jsx("div",{className:"col-lg-4 col-md-5",children:o.jsxs("div",{className:"cw-search-pill-box",children:[o.jsx("i",{className:"bi bi-search cw-search-icon"}),o.jsx("input",{type:"text",value:r,onChange:u=>s(u.target.value),className:"cw-search-pill-input",placeholder:"Search by title or location (e.g. Kakkanad, Kochi)..."}),r&&o.jsx("button",{onClick:()=>s(""),className:"position-absolute top-50 end-0 translate-middle-y me-3 btn btn-sm p-0 border-0 text-muted",children:o.jsx("i",{className:"bi bi-x-circle-fill"})})]})}),o.jsx("div",{className:"col-lg-8 col-md-7",children:o.jsx("div",{className:"d-flex justify-content-md-end",children:o.jsx("div",{className:"cw-filter-pill-bar",children:l.map(u=>o.jsx("button",{onClick:()=>i(u.id),className:`cw-filter-pill-btn ${n===u.id?"active":""}`,children:u.label},u.id))})})})]}),o.jsx("div",{className:"row g-4",children:c.length>0?c.map(u=>o.jsx("div",{className:"col-md-6 col-lg-4",children:o.jsx(Iv,{project:u,onSelect:t,onOpenLightbox:e})},u.id)):o.jsx("div",{className:"col-12 text-center py-5",children:o.jsxs("div",{className:"p-5 bg-white rounded-4 border mx-auto",style:{maxWidth:480},children:[o.jsx("i",{className:"bi bi-search fs-1 text-muted d-block mb-3"}),o.jsx("h4",{className:"font-serif",children:"No projects match your search"}),o.jsx("p",{className:"text-muted small mb-3",children:"Try adjusting your category filter or search keywords."}),o.jsx("button",{onClick:()=>{i("all"),s("")},className:"cw-pill-cta-btn",children:o.jsx("span",{children:"Clear Search & Filters"})})]})})})]})})]})}function jb({projectId:t,onSelectProject:e,onNavigate:n,onOpenLightbox:i}){const{projects:r}=tn,s=r.find(l=>l.id===t)||r[0],a=r.filter(l=>l.id!==s.id).slice(0,3);return o.jsxs("div",{className:"cw-project-detail-page",children:[o.jsxs("header",{className:"cw-inner-page-banner",style:{backgroundImage:`url('${s.coverImage}')`},children:[o.jsx("div",{className:"cw-inner-banner-overlay"}),o.jsxs("div",{className:"container cw-inner-banner-content",children:[o.jsxs("div",{className:"cw-header-pill-badge",children:[o.jsx("span",{className:"pulse-dot"}),o.jsxs("span",{children:[s.categoryLabel," • ",s.location]})]}),o.jsx("h1",{className:"cw-display-1 text-white mb-2",children:s.title}),o.jsx("p",{className:"fs-5 text-light-50 fw-light mx-auto mb-0",style:{color:"var(--cw-accent-beige)",maxWidth:660},children:s.shortDesc})]})]}),o.jsx("section",{className:"py-4 bg-white border-bottom shadow-sm",children:o.jsx("div",{className:"container",children:o.jsxs("div",{className:"row g-4 text-center text-md-start",children:[o.jsxs("div",{className:"col-6 col-md-3 border-end",children:[o.jsx("small",{className:"text-muted text-uppercase d-block",style:{fontSize:"0.72rem",letterSpacing:"0.08em"},children:"Total Area"}),o.jsx("strong",{className:"fs-5 font-serif text-dark",children:s.area})]}),o.jsxs("div",{className:"col-6 col-md-3 border-end",children:[o.jsx("small",{className:"text-muted text-uppercase d-block",style:{fontSize:"0.72rem",letterSpacing:"0.08em"},children:"Completion Year"}),o.jsx("strong",{className:"fs-5 font-serif text-dark",children:s.year})]}),o.jsxs("div",{className:"col-6 col-md-3 border-end",children:[o.jsx("small",{className:"text-muted text-uppercase d-block",style:{fontSize:"0.72rem",letterSpacing:"0.08em"},children:"Duration"}),o.jsx("strong",{className:"fs-5 font-serif text-dark",children:s.duration})]}),o.jsxs("div",{className:"col-6 col-md-3",children:[o.jsx("small",{className:"text-muted text-uppercase d-block",style:{fontSize:"0.72rem",letterSpacing:"0.08em"},children:"Client Profile"}),o.jsx("strong",{className:"fs-5 font-serif text-dark",children:s.clientType})]})]})})}),o.jsx("section",{className:"py-5",children:o.jsxs("div",{className:"container",children:[o.jsxs("div",{className:"overflow-hidden shadow-lg mb-5 position-relative",style:{borderRadius:28},children:[o.jsx("img",{src:s.coverImage,alt:s.title,className:"w-100 object-fit-cover",style:{maxHeight:"680px"}}),o.jsxs("button",{onClick:()=>i(s.coverImage,s.title),className:"position-absolute bottom-0 end-0 m-4 cw-pill-cta-dark py-2 px-3 small border-0",children:[o.jsx("i",{className:"bi bi-arrows-fullscreen me-1"}),o.jsx("span",{children:"View Fullscreen"})]})]}),o.jsxs("div",{className:"row g-5",children:[o.jsxs("div",{className:"col-lg-7",children:[o.jsx("span",{className:"cw-section-subtitle",children:"Architectural Narrative"}),o.jsx("h2",{className:"cw-section-title",children:"The Design Concept"}),o.jsx("p",{className:"cw-lead",children:s.concept}),o.jsx("p",{className:"text-muted",style:{lineHeight:"1.8"},children:"The layout was completely reconfigured from a fragmented builder plan into an expansive, light-filled progression of spaces. Double-height ceilings were framed with acoustically insulated smoked oak timber slats, while seamless slabs of Roman silver travertine create monolithic continuity between the indoor living volumes and private terrace gardens."}),o.jsxs("div",{className:"mt-5",children:[o.jsx("h4",{className:"font-serif fs-4 mb-3",children:"Material & Finish Palette"}),o.jsx("div",{className:"d-flex flex-wrap gap-2",children:s.materials.map((l,c)=>o.jsxs("span",{className:"badge rounded-pill bg-light text-dark border p-2 px-3 fw-normal fs-6",children:[o.jsx("i",{className:"bi bi-circle-fill text-warning me-2",style:{fontSize:"0.5rem"}}),l]},c))})]})]}),o.jsx("div",{className:"col-lg-5",children:o.jsxs("div",{className:"p-4 p-md-5 bg-white border shadow-sm rounded-4",children:[o.jsx("h4",{className:"font-serif fs-4 mb-3",children:"Scope of Work"}),o.jsx("ul",{className:"list-unstyled mb-4",children:s.scope.map((l,c)=>o.jsxs("li",{className:"mb-2 d-flex align-items-center",children:[o.jsx("i",{className:"bi bi-check2 text-warning me-2 fs-5"}),o.jsx("span",{children:l})]},c))}),o.jsx("hr",{className:"my-4"}),o.jsx("h5",{className:"font-serif fs-5 mb-2",children:"Commission a Similar Project"}),o.jsx("p",{className:"text-muted small mb-4",children:"Schedule an exclusive spatial consultation to discuss your floor plan and timeline."}),o.jsxs("button",{onClick:()=>n("consultation"),className:"cw-pill-cta-btn w-100 justify-content-center py-3",children:[o.jsx("span",{children:"Book Project Consultation"}),o.jsx("i",{className:"bi bi-arrow-up-right"})]})]})})]})]})}),o.jsx("section",{className:"py-5 bg-light border-top",children:o.jsxs("div",{className:"container",children:[o.jsxs("div",{className:"text-center mx-auto mb-5",style:{maxWidth:700},children:[o.jsx("span",{className:"cw-section-subtitle justify-content-center",children:"Photographic Archive"}),o.jsx("h2",{className:"cw-section-title",children:"Visual Gallery"}),o.jsx("p",{className:"text-muted small",children:"Click any photograph to view in high-resolution full-screen mode."})]}),o.jsx("div",{className:"row g-4",children:s.gallery.map((l,c)=>o.jsx("div",{className:"col-md-6",children:o.jsxs("div",{className:"overflow-hidden position-relative shadow-sm",style:{cursor:"pointer",height:"420px",borderRadius:24},onClick:()=>i(l,`${s.title} - View ${c+1}`),children:[o.jsx("img",{src:l,alt:`${s.title} View ${c+1}`,className:"w-100 h-100 object-fit-cover",style:{transition:"transform 0.6s ease"},onMouseOver:u=>u.currentTarget.style.transform="scale(1.04)",onMouseOut:u=>u.currentTarget.style.transform="scale(1)",loading:"lazy"}),o.jsx("div",{className:"position-absolute bottom-0 end-0 m-3 text-white bg-dark p-2 rounded-circle opacity-75",children:o.jsx("i",{className:"bi bi-arrows-fullscreen"})})]})},c))})]})}),o.jsx("section",{className:"py-5 my-4",children:o.jsxs("div",{className:"container",children:[o.jsxs("div",{className:"d-flex justify-content-between align-items-end mb-4",children:[o.jsxs("div",{children:[o.jsx("span",{className:"cw-section-subtitle",children:"Further Exploration"}),o.jsx("h2",{className:"cw-section-title",children:"Related Projects"})]}),o.jsxs("button",{onClick:()=>n("projects"),className:"cw-pill-cta-dark d-none d-md-inline-flex",children:[o.jsx("span",{children:"View All Works"}),o.jsx("i",{className:"bi bi-arrow-right ms-1"})]})]}),o.jsx("div",{className:"row g-4",children:a.map(l=>o.jsx("div",{className:"col-md-4",children:o.jsxs("div",{className:"cw-project-card",children:[o.jsx("div",{className:"cw-project-thumb",children:o.jsx("img",{src:l.coverImage,alt:l.title,loading:"lazy"})}),o.jsxs("div",{className:"cw-project-info",children:[o.jsxs("div",{children:[o.jsx("span",{className:"cw-project-cat",children:l.categoryLabel}),o.jsx("h4",{className:"cw-project-name",onClick:()=>{e(l.id),window.scrollTo({top:0,behavior:"smooth"})},children:l.title}),o.jsxs("span",{className:"cw-project-loc",children:[o.jsx("i",{className:"bi bi-geo-alt me-1 text-warning"}),l.location]})]}),o.jsx("button",{onClick:()=>{e(l.id),window.scrollTo({top:0,behavior:"smooth"})},className:"cw-project-action-pill",children:o.jsx("i",{className:"bi bi-arrow-up-right"})})]})]})},l.id))})]})})]})}function zb({onNavigate:t}){const{processSteps:e,faqs:n}=tn,[i,r]=Be.useState(0),s=["https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85","https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=85","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85","https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=85","https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1000&q=85","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85"];return o.jsxs("div",{className:"cw-process-page",children:[o.jsxs("header",{className:"cw-inner-page-banner",style:{backgroundImage:"url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80')"},children:[o.jsx("div",{className:"cw-inner-banner-overlay"}),o.jsxs("div",{className:"container cw-inner-banner-content",children:[o.jsxs("div",{className:"cw-header-pill-badge",children:[o.jsx("span",{className:"pulse-dot"}),o.jsx("span",{children:"METHODOLOGY & EXECUTION PRECISION"})]}),o.jsx("h1",{className:"cw-display-1 text-white mb-3",children:"Our 6-Step Process"}),o.jsx("p",{className:"fs-5 text-light-50 fw-light mx-auto mb-0",style:{color:"var(--cw-accent-beige)",maxWidth:660},children:"From initial conceptual dialogue to photorealistic 3D visualization and white-glove turnkey delivery, explore our disciplined design roadmap."})]})]}),o.jsx("section",{className:"py-5 my-5",children:o.jsx("div",{className:"container",children:e.map((a,l)=>{const c=l%2===1;return o.jsx("div",{className:"mb-5 p-4 p-lg-5 bg-white rounded-4 border shadow-sm",children:o.jsxs("div",{className:"row align-items-center g-5",children:[o.jsxs("div",{className:`col-lg-5 ${c?"order-lg-2":""}`,children:[o.jsxs("div",{className:"d-flex align-items-baseline gap-3 mb-2",children:[o.jsx("span",{className:"font-serif display-4 text-warning",children:a.step}),o.jsx("span",{className:"badge rounded-pill bg-dark text-warning p-2 px-3 text-uppercase",style:{letterSpacing:"0.08em",fontSize:"0.72rem"},children:a.duration})]}),o.jsx("h2",{className:"cw-section-title fs-2 mb-2",children:a.title}),o.jsx("h5",{className:"text-muted fw-normal mb-3",children:a.subtitle}),o.jsx("p",{className:"text-muted",style:{lineHeight:"1.8"},children:a.description}),o.jsxs("div",{className:"p-3 bg-light rounded-4 border",children:[o.jsx("strong",{className:"d-block small text-uppercase text-dark mb-2",children:"Key Deliverables:"}),o.jsx("ul",{className:"list-unstyled small text-muted mb-0",children:a.deliverables.map((u,h)=>o.jsxs("li",{className:"mb-1",children:[o.jsx("i",{className:"bi bi-check2 text-warning me-2"}),u]},h))})]})]}),o.jsx("div",{className:`col-lg-7 ${c?"order-lg-1":""}`,children:o.jsx("img",{src:s[l],alt:a.title,className:"w-100 shadow-md object-fit-cover",style:{height:"380px",borderRadius:24},loading:"lazy"})})]})},a.step)})})}),o.jsx("section",{className:"py-5 bg-white border-top",children:o.jsxs("div",{className:"container py-4",children:[o.jsxs("div",{className:"text-center mx-auto mb-5",style:{maxWidth:700},children:[o.jsx("span",{className:"cw-section-subtitle justify-content-center",children:"Clarity & Confidence"}),o.jsx("h2",{className:"cw-section-title",children:"Frequently Asked Questions"})]}),o.jsx("div",{className:"row justify-content-center",children:o.jsx("div",{className:"col-lg-8",children:n.map((a,l)=>o.jsxs("div",{className:"rounded-4 border mb-3 overflow-hidden shadow-sm",children:[o.jsxs("button",{onClick:()=>r(i===l?null:l),className:"w-100 text-start p-4 bg-transparent border-0 d-flex justify-content-between align-items-center",style:{cursor:"pointer"},children:[o.jsx("span",{className:"font-serif fs-5 text-dark fw-normal",children:a.q}),o.jsx("i",{className:`bi ${i===l?"bi-chevron-up":"bi-chevron-down"} text-warning fs-5`})]}),i===l&&o.jsx("div",{className:"px-4 pb-4 text-muted small",style:{lineHeight:"1.8"},children:a.a})]},l))})})]})}),o.jsx("section",{className:"py-5 text-white text-center",style:{backgroundColor:"#141412"},children:o.jsxs("div",{className:"container py-4",children:[o.jsx("h2",{className:"font-serif display-5 mb-3",children:"Ready to Start Step 01 Today?"}),o.jsx("p",{className:"text-secondary fs-5 mb-4",children:"Book your initial consultation and let our architectural designers guide you through the journey."}),o.jsxs("button",{onClick:()=>t("consultation"),className:"cw-pill-cta-btn px-4 py-3",children:[o.jsx("span",{children:"Book a Consultation"}),o.jsx("i",{className:"bi bi-arrow-up-right ms-1"})]})]})})]})}function Bb({onFormSubmitSuccess:t}){const{company:e}=tn,[n,i]=Be.useState({fullName:"",email:"",phone:"",projectType:"Residential Interior Design",propertyType:"Independent Luxury Villa",location:"",budget:"₹60 Lakhs – ₹1.2 Crore (Luxury Villa / Duplex)",message:""}),[r,s]=Be.useState(!1),[a,l]=Be.useState(!1),c=h=>{i({...n,[h.target.name]:h.target.value})},u=h=>{if(h.preventDefault(),!n.fullName||!n.email||!n.phone||!n.location||!n.message){s(!0);return}l(!0);const p={...n,id:"CW-"+Date.now(),submittedAt:new Date().toISOString(),formType:"Contact Page Enquiry"};try{const f=JSON.parse(localStorage.getItem("craftwell_leads")||"[]");f.unshift(p),localStorage.setItem("craftwell_leads",JSON.stringify(f))}catch(f){console.warn("LocalStorage unavailable",f)}setTimeout(()=>{l(!1),s(!1);const f=encodeURIComponent(`*New Interior Design Enquiry - Craftwel Interiors*

*Name:* ${n.fullName}
*Phone:* ${n.phone}
*Email:* ${n.email}
*Project:* ${n.projectType}
*Property:* ${n.propertyType}
*Location:* ${n.location}
*Budget:* ${n.budget}
*Brief:* ${n.message}`),m=`https://wa.me/${e.whatsappNumber}?text=${f}`;i({fullName:"",email:"",phone:"",projectType:"Residential Interior Design",propertyType:"Independent Luxury Villa",location:"",budget:"₹60 Lakhs – ₹1.2 Crore (Luxury Villa / Duplex)",message:""}),t({title:"Enquiry Received Successfully",message:`Thank you, ${p.fullName}! Our Principal Architect will review your ${p.projectType} brief within 24 hours.`,waUrl:m})},800)};return o.jsxs("div",{className:"cw-contact-page",children:[o.jsxs("header",{className:"cw-inner-page-banner",style:{backgroundImage:"url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=80')"},children:[o.jsx("div",{className:"cw-inner-banner-overlay"}),o.jsxs("div",{className:"container cw-inner-banner-content",children:[o.jsxs("div",{className:"cw-header-pill-badge",children:[o.jsx("span",{className:"pulse-dot"}),o.jsx("span",{children:"DIRECT CONNECT & STUDIO ENQUIRIES"})]}),o.jsx("h1",{className:"cw-display-1 text-white mb-3",children:"Contact Our Studio"}),o.jsx("p",{className:"fs-5 text-light-50 fw-light mx-auto mb-0",style:{color:"var(--cw-accent-beige)",maxWidth:660},children:"Have a project in mind or wish to tour our materials library? Reach out directly to our design advisory council."})]})]}),o.jsx("section",{className:"py-5 my-5",children:o.jsx("div",{className:"container",children:o.jsxs("div",{className:"row g-5",children:[o.jsx("div",{className:"col-lg-5",children:o.jsxs("div",{className:"cw-modern-info-card",children:[o.jsx("span",{className:"cw-section-subtitle mb-2",children:"Get In Touch"}),o.jsx("h2",{className:"font-serif fs-2 text-dark mb-3",children:"Let's Discuss Your Space"}),o.jsx("p",{className:"text-muted small mb-4",style:{lineHeight:"1.8"},children:"Whether you are planning a new luxury villa, remodeling an apartment penthouse, or creating high-impact commercial headquarters, our architects are ready to guide you."}),o.jsxs("div",{className:"cw-info-row",children:[o.jsx("div",{className:"cw-info-icon-pill",children:o.jsx("i",{className:"bi bi-geo-alt"})}),o.jsxs("div",{children:[o.jsx("strong",{className:"d-block text-dark small text-uppercase",style:{letterSpacing:"0.05em"},children:"Studio Address"}),o.jsx("span",{className:"text-muted small",children:e.fullAddress})]})]}),o.jsxs("div",{className:"cw-info-row",children:[o.jsx("div",{className:"cw-info-icon-pill",children:o.jsx("i",{className:"bi bi-telephone"})}),o.jsxs("div",{children:[o.jsx("strong",{className:"d-block text-dark small text-uppercase",style:{letterSpacing:"0.05em"},children:"Direct Telephone"}),o.jsx("a",{href:`tel:${e.phone.replace(/[^0-9+]/g,"")}`,className:"text-muted small text-decoration-none",children:e.displayPhone})]})]}),o.jsxs("div",{className:"cw-info-row",children:[o.jsx("div",{className:"cw-info-icon-pill",children:o.jsx("i",{className:"bi bi-envelope"})}),o.jsxs("div",{children:[o.jsx("strong",{className:"d-block text-dark small text-uppercase",style:{letterSpacing:"0.05em"},children:"Email Enquiries"}),o.jsx("a",{href:`mailto:${e.email}`,className:"text-muted small text-decoration-none",children:e.email})]})]}),o.jsxs("div",{className:"cw-info-row mb-4",children:[o.jsx("div",{className:"cw-info-icon-pill",children:o.jsx("i",{className:"bi bi-clock"})}),o.jsxs("div",{children:[o.jsx("strong",{className:"d-block text-dark small text-uppercase",style:{letterSpacing:"0.05em"},children:"Working Hours"}),o.jsx("span",{className:"text-muted small",children:e.workingHours})]})]}),o.jsxs("div",{className:"p-4 rounded-4 text-white text-center",style:{backgroundColor:"#1A1A18"},children:[o.jsx("i",{className:"bi bi-whatsapp fs-2 text-success mb-2 d-inline-block"}),o.jsx("h5",{className:"font-serif fs-5 mb-1 text-white",children:"Instant WhatsApp Connect"}),o.jsx("p",{className:"small text-secondary mb-3",children:"Send your floor plan or query directly to our on-call design lead."}),o.jsxs("a",{href:`https://wa.me/${e.whatsappNumber}?text=${encodeURIComponent("Hello Craftwel Interiors, I would like to enquire about your interior design services.")}`,target:"_blank",rel:"noopener noreferrer",className:"btn btn-success rounded-pill w-100 py-2 d-flex align-items-center justify-content-center gap-2 fw-semibold",children:[o.jsx("i",{className:"bi bi-whatsapp"}),o.jsx("span",{children:"Open WhatsApp Chat"})]})]})]})}),o.jsx("div",{className:"col-lg-7",children:o.jsxs("div",{className:"cw-modern-form-card",children:[o.jsxs("div",{className:"d-flex align-items-center gap-2 mb-2",children:[o.jsx("span",{className:"cw-brand-symbol",style:{width:28,height:28,fontSize:"0.75rem"},children:o.jsx("i",{className:"bi bi-pencil-square"})}),o.jsx("h3",{className:"font-serif fs-3 mb-0 text-dark",children:"Send Project Enquiry"})]}),o.jsx("p",{className:"text-muted small mb-4",children:"Please fill in your details below. Our Principal Architects review briefs within 24 hours."}),o.jsx("form",{onSubmit:u,noValidate:!0,children:o.jsxs("div",{className:"row g-3",children:[o.jsx("div",{className:"col-md-6",children:o.jsxs("div",{className:"cw-form-group",children:[o.jsxs("label",{className:"cw-form-label",children:["Full Name ",o.jsx("span",{className:"text-danger",children:"*"})]}),o.jsx("input",{type:"text",name:"fullName",value:n.fullName,onChange:c,className:"cw-modern-input",placeholder:"e.g. Vikram Malhotra",required:!0}),r&&!n.fullName&&o.jsx("div",{className:"text-danger small mt-1 ms-2",children:"Please enter your full name."})]})}),o.jsx("div",{className:"col-md-6",children:o.jsxs("div",{className:"cw-form-group",children:[o.jsxs("label",{className:"cw-form-label",children:["Email Address ",o.jsx("span",{className:"text-danger",children:"*"})]}),o.jsx("input",{type:"email",name:"email",value:n.email,onChange:c,className:"cw-modern-input",placeholder:"name@domain.com",required:!0}),r&&!n.email&&o.jsx("div",{className:"text-danger small mt-1 ms-2",children:"Valid email is required."})]})}),o.jsx("div",{className:"col-md-6",children:o.jsxs("div",{className:"cw-form-group",children:[o.jsxs("label",{className:"cw-form-label",children:["Phone Number ",o.jsx("span",{className:"text-danger",children:"*"})]}),o.jsx("input",{type:"tel",name:"phone",value:n.phone,onChange:c,className:"cw-modern-input",placeholder:"+91 98765 43210",required:!0}),r&&!n.phone&&o.jsx("div",{className:"text-danger small mt-1 ms-2",children:"Contact phone is required."})]})}),o.jsx("div",{className:"col-md-6",children:o.jsxs("div",{className:"cw-form-group",children:[o.jsxs("label",{className:"cw-form-label",children:["Service Required ",o.jsx("span",{className:"text-danger",children:"*"})]}),o.jsxs("select",{name:"projectType",value:n.projectType,onChange:c,className:"cw-modern-select",required:!0,children:[o.jsx("option",{value:"All-Inclusive Luxury Turnkey (45 Days)",children:"All-Inclusive Luxury Turnkey (45 Days)"}),o.jsx("option",{value:"2BHK Package (₹6.5L – ₹6.9L)",children:"2BHK Package (₹6.5L – ₹6.9L)"}),o.jsx("option",{value:"3BHK Package (₹8.5L – ₹8.9L)",children:"3BHK Package (₹8.5L – ₹8.9L)"}),o.jsx("option",{value:"Living Space Design",children:"Living Space Design"}),o.jsx("option",{value:"Modular Kitchen Space",children:"Modular Kitchen Space"}),o.jsx("option",{value:"Bed Room Design",children:"Bed Room Design"}),o.jsx("option",{value:"Dining Space Design",children:"Dining Space Design"}),o.jsx("option",{value:"Kids Space Design",children:"Kids Space Design"}),o.jsx("option",{value:"3D Works & Visualization",children:"3D Works & Visualization"}),o.jsx("option",{value:"Commercial & Office Interiors",children:"Commercial & Office Interiors"})]})]})}),o.jsx("div",{className:"col-md-6",children:o.jsxs("div",{className:"cw-form-group",children:[o.jsxs("label",{className:"cw-form-label",children:["Property Type ",o.jsx("span",{className:"text-danger",children:"*"})]}),o.jsxs("select",{name:"propertyType",value:n.propertyType,onChange:c,className:"cw-modern-select",required:!0,children:[o.jsx("option",{value:"2 BHK / 3 BHK Apartment",children:"2 BHK / 3 BHK Apartment"}),o.jsx("option",{value:"Independent Luxury Villa",children:"Independent Luxury Villa"}),o.jsx("option",{value:"Waterfront / Penthouse",children:"Waterfront / Penthouse"}),o.jsx("option",{value:"Commercial Office Space",children:"Commercial Office Space"}),o.jsx("option",{value:"Other",children:"Other"})]})]})}),o.jsx("div",{className:"col-md-6",children:o.jsxs("div",{className:"cw-form-group",children:[o.jsxs("label",{className:"cw-form-label",children:["Location / City ",o.jsx("span",{className:"text-danger",children:"*"})]}),o.jsx("input",{type:"text",name:"location",value:n.location,onChange:c,className:"cw-modern-input",placeholder:"e.g. Kakkanad, Kochi",required:!0}),r&&!n.location&&o.jsx("div",{className:"text-danger small mt-1 ms-2",children:"Please enter property location."})]})}),o.jsx("div",{className:"col-12",children:o.jsxs("div",{className:"cw-form-group",children:[o.jsxs("label",{className:"cw-form-label",children:["Estimated Investment Budget ",o.jsx("span",{className:"text-danger",children:"*"})]}),o.jsxs("select",{name:"budget",value:n.budget,onChange:c,className:"cw-modern-select",required:!0,children:[o.jsx("option",{value:"₹15 Lakhs – ₹30 Lakhs (Single Space / Kitchen)",children:"₹15 Lakhs – ₹30 Lakhs (Single Space / Kitchen)"}),o.jsx("option",{value:"₹30 Lakhs – ₹60 Lakhs (Premium Apartment)",children:"₹30 Lakhs – ₹60 Lakhs (Premium Apartment)"}),o.jsx("option",{value:"₹60 Lakhs – ₹1.2 Crore (Luxury Villa / Duplex)",children:"₹60 Lakhs – ₹1.2 Crore (Luxury Villa / Duplex)"}),o.jsx("option",{value:"₹1.2 Crore+ (Ultra-Luxury Estate / Commercial)",children:"₹1.2 Crore+ (Ultra-Luxury Estate / Commercial)"}),o.jsx("option",{value:"Undetermined / Design Consultation First",children:"Undetermined / Design Consultation First"})]})]})}),o.jsx("div",{className:"col-12",children:o.jsxs("div",{className:"cw-form-group",children:[o.jsxs("label",{className:"cw-form-label",children:["Project Vision / Details ",o.jsx("span",{className:"text-danger",children:"*"})]}),o.jsx("textarea",{name:"message",value:n.message,onChange:c,className:"cw-modern-textarea",rows:"4",placeholder:"Tell us about your space, key milestones, preferences, and timeline...",required:!0}),r&&!n.message&&o.jsx("div",{className:"text-danger small mt-1 ms-2",children:"Please provide project details."})]})}),o.jsxs("div",{className:"col-12 mt-2",children:[o.jsx("button",{type:"submit",disabled:a,className:"cw-pill-cta-btn w-100 py-3 justify-content-center",style:{fontSize:"0.925rem"},children:a?o.jsx("span",{children:"Processing Enquiry..."}):o.jsxs(o.Fragment,{children:[o.jsx("span",{children:"Submit Enquiry to Principal Architect"}),o.jsx("i",{className:"bi bi-arrow-up-right ms-1"})]})}),o.jsxs("small",{className:"text-muted d-block text-center mt-2",style:{fontSize:"0.75rem"},children:[o.jsx("i",{className:"bi bi-lock me-1"}),"Your information is private and strictly kept confidential."]})]})]})})]})})]})})}),o.jsx("section",{className:"py-4 mb-5",children:o.jsx("div",{className:"container",children:o.jsx("div",{className:"ratio ratio-21x9 shadow-sm",style:{minHeight:"380px",borderRadius:28,overflow:"hidden",border:"1px solid rgba(37, 35, 33, 0.08)"},children:o.jsx("iframe",{src:e.mapEmbedUrl,width:"600",height:"450",style:{border:0},allowFullScreen:"",loading:"lazy",referrerPolicy:"no-referrer-when-downgrade",title:"Craftwel Interiors Location Map"})})})})]})}function Hb({onFormSubmitSuccess:t}){const{company:e}=tn,[n,i]=Be.useState("2BHK / 3BHK Premium Apartment"),[r,s]=Be.useState(["Living Space","Kitchen Space (Modular)"]),[a,l]=Be.useState("Contemporary Luxury"),[c,u]=Be.useState("3BHK Premium Package (₹8.5L – ₹8.9L)"),[h,p]=Be.useState("Kochi Design Studio Visit"),[f,m]=Be.useState(""),[_,y]=Be.useState(""),[g,d]=Be.useState(""),[v,x]=Be.useState(""),[S,N]=Be.useState(""),[A,T]=Be.useState(""),[L,w]=Be.useState(!1),[E,F]=Be.useState(!1),G=P=>{r.includes(P)?r.length>1&&s(r.filter(O=>O!==P)):s([...r,P])},Z=[{id:"2BHK / 3BHK Premium Apartment",icon:"bi-building",label:"Apartment (2BHK / 3BHK)"},{id:"Independent Luxury Villa",icon:"bi-house-heart",label:"Luxury Villa"},{id:"Penthouse / Duplex Suite",icon:"bi-buildings",label:"Penthouse / Duplex"},{id:"Traditional Kerala Residence",icon:"bi-houses",label:"Kerala Residence"},{id:"Commercial Office / Retail",icon:"bi-briefcase",label:"Commercial Space"}],D=["Living Space","Kitchen Space (Modular)","Bed Room Sanctuary","Dining Space","Kids Space","All-Inclusive Turnkey (45 Days)"],j=[{id:"Contemporary Luxury",desc:"Premium quartz surfaces, sleek cove lighting, champagne accents and clean lines"},{id:"Modern Scandinavian",desc:"Warm fluted oak, neutral textures, open spatial flow, and functional elegance"},{id:"Warm Kerala Heritage Fusion",desc:"Teak wood highlights, warm earth tones, tropical breezeways, and refined brass"},{id:"Minimalist Architectural",desc:"Seamless monolithic finishes, concealed storage, and circadian ambient illumination"}],X=["2BHK All-Inclusive (₹6.5L – ₹6.9L)","3BHK Premium Package (₹8.5L – ₹8.9L)","Custom Luxury Villa (₹15L – ₹35L)","Ultra-Luxury / Commercial (₹35L+)"],K=[{id:"Kochi Design Studio Visit",icon:"bi-palette",label:"Design Studio Visit",desc:"Touch premium finishes & review 3D designs at our Kochi Studio"},{id:"On-Site Walkthrough (Kochi / Kerala)",icon:"bi-geo-alt",label:"On-Site Walkthrough",desc:"Our senior interior designer evaluates your property directly on-ground"},{id:"Virtual 3D Video Call (NRI & Global)",icon:"bi-camera-video",label:"Virtual 3D Consultation",desc:"Interactive HD online design session tailored for NRI & outstation clients"}],I=P=>{if(P.preventDefault(),!_||!g||!v||!S){w(!0);return}F(!0);const O={id:"CW-CONF-"+Date.now(),submittedAt:new Date().toISOString(),formType:"Interactive Consultation Configurator",fullName:_,email:g,phone:v,location:S,propertyType:n,selectedSpaces:r.join(", "),aestheticStyle:a,budget:c,format:h,preferredDate:f||"Earliest Available",message:A||"Configured via Interactive Studio"};try{const Y=JSON.parse(localStorage.getItem("craftwell_leads")||"[]");Y.unshift(O),localStorage.setItem("craftwell_leads",JSON.stringify(Y))}catch(Y){console.warn("LocalStorage unavailable",Y)}setTimeout(()=>{F(!1),w(!1);const Y=encodeURIComponent(`*New Consultation Booking - Craftwel Interiors*

*Name:* ${_}
*Phone:* ${v}
*Email:* ${g}
*Location:* ${S}
*Property:* ${n}
*Spaces:* ${r.join(", ")}
*Style:* ${a}
*Budget:* ${c}
*Format:* ${h}
*Preferred Date:* ${f||"Flexible"}
*Brief:* ${A||"Ready for consultation"}`),Q=`https://wa.me/${e.whatsappNumber}?text=${Y}`;t({title:"Consultation Configured Successfully",message:`Thank you, ${_}! Your ${n} consultation session has been logged. Our Senior Architect will reach out to confirm your slot.`,waUrl:Q})},800)};return o.jsxs("div",{className:"cw-consultation-page",children:[o.jsxs("header",{className:"cw-inner-page-banner",style:{backgroundImage:"url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80')"},children:[o.jsx("div",{className:"cw-inner-banner-overlay"}),o.jsxs("div",{className:"container cw-inner-banner-content",children:[o.jsxs("div",{className:"cw-header-pill-badge",children:[o.jsx("span",{className:"pulse-dot"}),o.jsx("span",{children:"INTERACTIVE DESIGN CONFIGURATOR"})]}),o.jsx("h1",{className:"cw-display-1 text-white mb-3",children:"Book Your Design Consultation"}),o.jsx("p",{className:"fs-5 text-light-50 fw-light mx-auto mb-0",style:{color:"var(--cw-accent-beige)",maxWidth:660},children:"Customize your property profile, design mood, and meeting preference below. Our Principal Architects will prepare a bespoke spatial preview for your session."})]})]}),o.jsx("section",{className:"py-5 my-4",children:o.jsx("div",{className:"container",children:o.jsxs("div",{className:"row g-5",children:[o.jsx("div",{className:"col-lg-8",children:o.jsxs("form",{onSubmit:I,noValidate:!0,children:[o.jsxs("div",{className:"cw-configurator-card mb-4",children:[o.jsxs("div",{className:"d-flex align-items-center gap-2 mb-3",children:[o.jsx("span",{className:"cw-brand-symbol",style:{width:26,height:26,fontSize:"0.75rem"},children:"1"}),o.jsx("h4",{className:"font-serif fs-4 mb-0 text-dark",children:"Select Your Property Type"})]}),o.jsx("div",{className:"d-flex flex-wrap gap-2",children:Z.map(P=>o.jsxs("button",{type:"button",onClick:()=>i(P.id),className:`cw-choice-pill ${n===P.id?"active":""}`,children:[o.jsx("i",{className:`bi ${P.icon}`}),o.jsx("span",{children:P.label})]},P.id))})]}),o.jsxs("div",{className:"cw-configurator-card mb-4",children:[o.jsxs("div",{className:"d-flex align-items-center gap-2 mb-3",children:[o.jsx("span",{className:"cw-brand-symbol",style:{width:26,height:26,fontSize:"0.75rem"},children:"2"}),o.jsx("h4",{className:"font-serif fs-4 mb-0 text-dark",children:"Select Spaces to Design"})]}),o.jsx("p",{className:"small text-muted mb-3",children:"Select all spaces that apply to your project:"}),o.jsx("div",{className:"d-flex flex-wrap gap-2",children:D.map(P=>{const O=r.includes(P);return o.jsxs("button",{type:"button",onClick:()=>G(P),className:`cw-choice-pill ${O?"active":""}`,children:[o.jsx("i",{className:`bi ${O?"bi-check2-circle":"bi-plus-circle"}`}),o.jsx("span",{children:P})]},P)})})]}),o.jsxs("div",{className:"cw-configurator-card mb-4",children:[o.jsxs("div",{className:"d-flex align-items-center gap-2 mb-3",children:[o.jsx("span",{className:"cw-brand-symbol",style:{width:26,height:26,fontSize:"0.75rem"},children:"3"}),o.jsx("h4",{className:"font-serif fs-4 mb-0 text-dark",children:"Choose Design Aesthetic Mood"})]}),o.jsx("div",{className:"row g-3",children:j.map(P=>o.jsx("div",{className:"col-md-6",children:o.jsxs("div",{onClick:()=>l(P.id),className:`cw-choice-card-box ${a===P.id?"active":""}`,children:[o.jsxs("div",{className:"d-flex justify-content-between align-items-center mb-1",children:[o.jsx("h5",{className:"font-serif fs-5 mb-0 text-dark",children:P.id}),a===P.id&&o.jsx("i",{className:"bi bi-check-circle-fill text-warning"})]}),o.jsx("small",{className:"text-muted",style:{lineHeight:"1.5",display:"block"},children:P.desc})]})},P.id))})]}),o.jsxs("div",{className:"cw-configurator-card mb-4",children:[o.jsxs("div",{className:"d-flex align-items-center gap-2 mb-3",children:[o.jsx("span",{className:"cw-brand-symbol",style:{width:26,height:26,fontSize:"0.75rem"},children:"4"}),o.jsx("h4",{className:"font-serif fs-4 mb-0 text-dark",children:"Planned Investment Bracket"})]}),o.jsx("div",{className:"d-flex flex-wrap gap-2",children:X.map(P=>o.jsxs("button",{type:"button",onClick:()=>u(P),className:`cw-choice-pill ${c===P?"active":""}`,children:[o.jsx("i",{className:"bi bi-cash-stack"}),o.jsx("span",{children:P})]},P))})]}),o.jsxs("div",{className:"cw-configurator-card mb-4",children:[o.jsxs("div",{className:"d-flex align-items-center gap-2 mb-3",children:[o.jsx("span",{className:"cw-brand-symbol",style:{width:26,height:26,fontSize:"0.75rem"},children:"5"}),o.jsx("h4",{className:"font-serif fs-4 mb-0 text-dark",children:"Consultation Experience Format"})]}),o.jsx("div",{className:"row g-3 mb-4",children:K.map(P=>o.jsx("div",{className:"col-md-4",children:o.jsxs("div",{onClick:()=>p(P.id),className:`cw-choice-card-box ${h===P.id?"active":""}`,children:[o.jsx("i",{className:`bi ${P.icon} fs-4 text-warning mb-2 d-block`}),o.jsx("h6",{className:"font-serif fs-6 mb-1 text-dark",children:P.label}),o.jsx("small",{className:"text-muted",style:{fontSize:"0.72rem",lineHeight:"1.4",display:"block"},children:P.desc})]})},P.id))}),o.jsxs("div",{className:"cw-form-group mb-0",children:[o.jsx("label",{className:"cw-form-label",children:"Preferred Date"}),o.jsx("input",{type:"date",value:f,onChange:P=>m(P.target.value),className:"cw-modern-input"}),o.jsx("small",{className:"text-muted d-block mt-1",children:"Our coordinator will confirm exact time availability."})]})]}),o.jsxs("div",{className:"cw-configurator-card mb-4",children:[o.jsxs("div",{className:"d-flex align-items-center gap-2 mb-3",children:[o.jsx("span",{className:"cw-brand-symbol",style:{width:26,height:26,fontSize:"0.75rem"},children:"6"}),o.jsx("h4",{className:"font-serif fs-4 mb-0 text-dark",children:"Your Contact Information"})]}),o.jsxs("div",{className:"row g-3",children:[o.jsx("div",{className:"col-md-6",children:o.jsxs("div",{className:"cw-form-group",children:[o.jsxs("label",{className:"cw-form-label",children:["Full Name ",o.jsx("span",{className:"text-danger",children:"*"})]}),o.jsx("input",{type:"text",value:_,onChange:P=>y(P.target.value),className:"cw-modern-input",placeholder:"e.g. Priya Sharma",required:!0}),L&&!_&&o.jsx("div",{className:"text-danger small mt-1 ms-2",children:"Name is required."})]})}),o.jsx("div",{className:"col-md-6",children:o.jsxs("div",{className:"cw-form-group",children:[o.jsxs("label",{className:"cw-form-label",children:["Email Address ",o.jsx("span",{className:"text-danger",children:"*"})]}),o.jsx("input",{type:"email",value:g,onChange:P=>d(P.target.value),className:"cw-modern-input",placeholder:"priya@domain.com",required:!0}),L&&!g&&o.jsx("div",{className:"text-danger small mt-1 ms-2",children:"Valid email required."})]})}),o.jsx("div",{className:"col-md-6",children:o.jsxs("div",{className:"cw-form-group",children:[o.jsxs("label",{className:"cw-form-label",children:["Phone Number ",o.jsx("span",{className:"text-danger",children:"*"})]}),o.jsx("input",{type:"tel",value:v,onChange:P=>x(P.target.value),className:"cw-modern-input",placeholder:"+91 98765 43210",required:!0}),L&&!v&&o.jsx("div",{className:"text-danger small mt-1 ms-2",children:"Phone number required."})]})}),o.jsx("div",{className:"col-md-6",children:o.jsxs("div",{className:"cw-form-group",children:[o.jsxs("label",{className:"cw-form-label",children:["Property Location ",o.jsx("span",{className:"text-danger",children:"*"})]}),o.jsx("input",{type:"text",value:S,onChange:P=>N(P.target.value),className:"cw-modern-input",placeholder:"e.g. Kakkanad, Kochi (or your Kerala location)",required:!0}),L&&!S&&o.jsx("div",{className:"text-danger small mt-1 ms-2",children:"Property location required."})]})}),o.jsx("div",{className:"col-12",children:o.jsxs("div",{className:"cw-form-group mb-0",children:[o.jsx("label",{className:"cw-form-label",children:"Special Architectural Notes / Blueprints"}),o.jsx("textarea",{value:A,onChange:P=>T(P.target.value),className:"cw-modern-textarea",rows:"3",placeholder:"Share any specific requirements, current construction stage, or target handover month..."})]})}),o.jsxs("div",{className:"col-12 mt-4 pt-2",children:[o.jsxs("button",{type:"submit",disabled:E,className:"cw-pill-cta-btn w-100 py-3 justify-content-center",style:{fontSize:"1rem"},children:[o.jsx("span",{children:E?"Confirming Booking...":"Confirm Consultation Booking"}),o.jsx("i",{className:"bi bi-arrow-up-right ms-2"})]}),o.jsxs("small",{className:"text-muted d-block text-center mt-2",style:{fontSize:"0.75rem"},children:[o.jsx("i",{className:"bi bi-shield-check text-success me-1"}),"Zero obligation • Strictly confidential • Principal Architect reviews within 24 hours"]})]})]})]})]})}),o.jsx("div",{className:"col-lg-4",children:o.jsxs("div",{className:"cw-configurator-card position-sticky",style:{top:"6.5rem",backgroundColor:"#1A1A18",color:"#FFFFFF",border:"1px solid rgba(177, 138, 98, 0.3)",boxShadow:"0 20px 50px rgba(0, 0, 0, 0.35)"},children:[o.jsxs("div",{className:"d-flex align-items-center justify-content-between border-bottom pb-3 mb-4",style:{borderColor:"rgba(255, 255, 255, 0.12)"},children:[o.jsxs("div",{children:[o.jsx("span",{className:"small text-uppercase d-block mb-1",style:{fontSize:"0.68rem",letterSpacing:"0.12em",color:"rgba(255, 255, 255, 0.55)"},children:"LIVE SUMMARY"}),o.jsx("h5",{className:"font-serif fs-4 mb-0 text-white",children:"Project Blueprint"})]}),o.jsx("span",{className:"badge rounded-pill fw-normal",style:{background:"rgba(255, 255, 255, 0.1)",color:"#FFFFFF",border:"1px solid rgba(255, 255, 255, 0.18)",fontSize:"0.72rem"},children:"Complimentary"})]}),o.jsxs("div",{className:"mb-3",children:[o.jsx("small",{className:"text-uppercase d-block mb-1",style:{fontSize:"0.68rem",letterSpacing:"0.08em",color:"rgba(255, 255, 255, 0.55)"},children:"Property Type"}),o.jsx("div",{className:"text-white fw-medium fs-6",children:n})]}),o.jsxs("div",{className:"mb-3",children:[o.jsx("small",{className:"text-uppercase d-block mb-1",style:{fontSize:"0.68rem",letterSpacing:"0.08em",color:"rgba(255, 255, 255, 0.55)"},children:"Spaces Included"}),o.jsx("div",{className:"d-flex flex-wrap gap-1 mt-1",children:r.map(P=>o.jsx("span",{className:"px-2 py-1 rounded-pill text-white",style:{background:"rgba(255, 255, 255, 0.12)",border:"1px solid rgba(255, 255, 255, 0.22)",fontSize:"0.78rem",lineHeight:"1.2"},children:P},P))})]}),o.jsxs("div",{className:"mb-3",children:[o.jsx("small",{className:"text-uppercase d-block mb-1",style:{fontSize:"0.68rem",letterSpacing:"0.08em",color:"rgba(255, 255, 255, 0.55)"},children:"Design Aesthetic"}),o.jsx("div",{className:"text-white small fw-medium",children:a})]}),o.jsxs("div",{className:"mb-3",children:[o.jsx("small",{className:"text-uppercase d-block mb-1",style:{fontSize:"0.68rem",letterSpacing:"0.08em",color:"rgba(255, 255, 255, 0.55)"},children:"Investment Bracket"}),o.jsx("div",{className:"text-white small fw-medium",children:c})]}),o.jsxs("div",{className:"mb-4",children:[o.jsx("small",{className:"text-uppercase d-block mb-1",style:{fontSize:"0.68rem",letterSpacing:"0.08em",color:"rgba(255, 255, 255, 0.55)"},children:"Meeting Format"}),o.jsx("div",{className:"text-white small",children:h})]}),o.jsxs("div",{className:"p-3 rounded-4 mb-4",style:{backgroundColor:"rgba(255, 255, 255, 0.04)",border:"1px solid rgba(255, 255, 255, 0.08)"},children:[o.jsxs("div",{className:"d-flex align-items-center gap-2 text-white small mb-1",children:[o.jsx("i",{className:"bi bi-shield-check text-warning"}),o.jsx("strong",{children:"Craftwel 45-Day Delivery Assurance"})]}),o.jsx("small",{className:"d-block",style:{fontSize:"0.72rem",lineHeight:"1.4",color:"rgba(255, 255, 255, 0.6)"},children:"Guaranteed 45-day turnkey delivery, 3D render preview, physical material touch session at our studio, and transparent pricing."})]}),o.jsxs("button",{type:"button",onClick:I,disabled:E,className:"cw-pill-cta-btn w-100 py-3 justify-content-center",children:[o.jsx("span",{children:E?"Confirming...":"Confirm Consultation Booking"}),o.jsx("i",{className:"bi bi-arrow-up-right"})]}),o.jsxs("small",{className:"text-secondary d-block text-center mt-2",style:{fontSize:"0.72rem"},children:[o.jsx("i",{className:"bi bi-lock me-1"}),"Zero obligation • Strictly confidential"]})]})})]})})})]})}function Vb(){return o.jsxs("div",{className:"cw-privacy-page",children:[o.jsx("header",{className:"text-white position-relative",style:{padding:"10rem 0 4rem",background:"linear-gradient(180deg, rgba(29, 29, 27, 0.88) 0%, rgba(29, 29, 27, 0.96) 100%), url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80') center/cover no-repeat"},children:o.jsxs("div",{className:"container position-relative",style:{zIndex:2},children:[o.jsx("h1",{className:"cw-display-2 text-white",children:"Privacy Policy"}),o.jsx("p",{className:"text-white-50",children:"Last updated: November 2026"})]})}),o.jsx("main",{className:"container py-5 my-4",children:o.jsx("div",{className:"row justify-content-center",children:o.jsxs("div",{className:"col-lg-9",children:[o.jsx("h3",{className:"font-serif fs-3 mb-3",children:"1. Information We Collect"}),o.jsx("p",{className:"text-muted",style:{lineHeight:"1.8"},children:"At Craftwel Interiors, we respect your right to privacy. When you request a consultation, submit a project brief, or communicate with our designers via telephone or WhatsApp, we collect information such as your name, email address, telephone number, property location, and spatial requirements."}),o.jsx("h3",{className:"font-serif fs-3 mt-4 mb-3",children:"2. How We Use Your Spatial & Contact Data"}),o.jsx("p",{className:"text-muted",style:{lineHeight:"1.8"},children:"Your project information is used exclusively to evaluate spatial feasibility, provide customized architectural proposals, coordinate site walkthroughs, and deliver contractual turnkey services. We never sell or license your contact details to third-party telemarketers."}),o.jsx("h3",{className:"font-serif fs-3 mt-4 mb-3",children:"3. Blueprint & Property Confidentiality"}),o.jsx("p",{className:"text-muted",style:{lineHeight:"1.8"},children:"We treat client residential floor plans, gated villa addresses, security layout details, and private residence photographs with high confidentiality. Portfolio images are published strictly with client consent or under strict anonymization."}),o.jsx("h3",{className:"font-serif fs-3 mt-4 mb-3",children:"4. Contacting Our Data Officer"}),o.jsx("p",{className:"text-muted",style:{lineHeight:"1.8"},children:"If you have any questions regarding your privacy rights, please contact us at: craftwelinteriors@gmail.com."})]})})})]})}function Gb(){return o.jsxs("div",{className:"cw-terms-page",children:[o.jsx("header",{className:"text-white position-relative",style:{padding:"10rem 0 4rem",background:"linear-gradient(180deg, rgba(29, 29, 27, 0.88) 0%, rgba(29, 29, 27, 0.96) 100%), url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80') center/cover no-repeat"},children:o.jsxs("div",{className:"container position-relative",style:{zIndex:2},children:[o.jsx("h1",{className:"cw-display-2 text-white",children:"Terms of Service"}),o.jsx("p",{className:"text-white-50",children:"Last updated: November 2026"})]})}),o.jsx("main",{className:"container py-5 my-4",children:o.jsx("div",{className:"row justify-content-center",children:o.jsxs("div",{className:"col-lg-9",children:[o.jsx("h3",{className:"font-serif fs-3 mb-3",children:"1. Scope of Engagement"}),o.jsx("p",{className:"text-muted",style:{lineHeight:"1.8"},children:"Craftwel Interiors provides architectural design, 3D visualization, material curation, custom carpentry, and turnkey interior contracting. Every formal project commences following an approved Bill of Quantities (BOQ) and bilateral agreement."}),o.jsx("h3",{className:"font-serif fs-3 mt-4 mb-3",children:"2. Intellectual Property of Designs & Blueprints"}),o.jsx("p",{className:"text-muted",style:{lineHeight:"1.8"},children:"All 3D renderings, CAD architectural plans, bespoke joinery blueprints, and custom lighting designs produced by Craftwel Interiors remain the creative property of Craftwel Interiors until full milestone contractual settlement."}),o.jsx("h3",{className:"font-serif fs-3 mt-4 mb-3",children:"3. Milestone Payments & Execution Schedules"}),o.jsx("p",{className:"text-muted",style:{lineHeight:"1.8"},children:"Our turnkey execution operates on strictly staged milestones (e.g. Design Freeze, Civil Execution, Factory Dispatch, and Handover). Material procurement and factory dispatch commence strictly upon milestone clearance to ensure uninterrupted on-site workflow."}),o.jsx("h3",{className:"font-serif fs-3 mt-4 mb-3",children:"4. 45-Day Handover & Warranty Terms"}),o.jsx("p",{className:"text-muted",style:{lineHeight:"1.8"},children:"Craftwel Interiors guarantees on-time project execution under our 45-day turnkey handover guarantee for enrolled 2BHK and 3BHK packages across Kerala, backed by verified quality standards and manufacturer hardware warranties."})]})})})]})}function Wb(){const[t,e]=Be.useState("home"),[n,i]=Be.useState("the-aurora-penthouse"),[r,s]=Be.useState({isOpen:!1,imageUrl:"",title:""}),[a,l]=Be.useState({isOpen:!1,waUrl:""}),[c,u]=Be.useState(null);Be.useEffect(()=>{const g=()=>{const d=window.location.hash.replace("#/","").replace("#","");if(d.startsWith("project/")){const v=d.replace("project/","");i(v),e("project-detail")}else d&&["home","about","services","projects","process","contact","consultation","privacy","terms"].includes(d)&&e(d)};return window.addEventListener("hashchange",g),g(),()=>window.removeEventListener("hashchange",g)},[]);const h=g=>{e(g),window.location.hash=`#/${g}`,window.scrollTo({top:0,behavior:"smooth"})},p=g=>{i(g),e("project-detail"),window.location.hash=`#/project/${g}`,window.scrollTo({top:0,behavior:"smooth"})},f=(g,d)=>{s({isOpen:!0,imageUrl:g,title:d})},m=()=>{s({isOpen:!1,imageUrl:"",title:""})},_=({title:g,message:d,waUrl:v})=>{u({title:g,message:d,isSuccess:!0}),l({isOpen:!0,waUrl:v}),setTimeout(()=>{u(null)},7e3)},y=()=>{switch(t){case"home":return o.jsx(Op,{onNavigate:h,onSelectProject:p,onOpenLightbox:f});case"about":return o.jsx(kb,{onNavigate:h});case"services":return o.jsx(Fb,{onNavigate:h});case"projects":return o.jsx(Ob,{onSelectProject:p,onOpenLightbox:f});case"project-detail":return o.jsx(jb,{projectId:n,onSelectProject:p,onNavigate:h,onOpenLightbox:f});case"process":return o.jsx(zb,{onNavigate:h});case"contact":return o.jsx(Bb,{onFormSubmitSuccess:_});case"consultation":return o.jsx(Hb,{onFormSubmitSuccess:_});case"privacy":return o.jsx(Vb,{});case"terms":return o.jsx(Gb,{});default:return o.jsx(Op,{onNavigate:h,onSelectProject:p,onOpenLightbox:f})}};return o.jsxs("div",{className:"cw-app-container",children:[o.jsx(p_,{currentPage:t,onNavigate:h}),o.jsx("main",{children:y()}),o.jsx(m_,{onNavigate:h}),o.jsx("a",{href:`https://wa.me/${tn.company.whatsappNumber}?text=${encodeURIComponent("Hello Craftwel Interiors, I would like to enquire about your interior design services.")}`,target:"_blank",rel:"noopener noreferrer",className:"cw-whatsapp-floating","aria-label":"Chat directly on WhatsApp",children:o.jsx("i",{className:"bi bi-whatsapp"})}),o.jsx(g_,{isOpen:r.isOpen,imageUrl:r.imageUrl,title:r.title,onClose:m}),o.jsx(v_,{isOpen:a.isOpen,waUrl:a.waUrl,onClose:()=>l({isOpen:!1,waUrl:""})}),o.jsx(x_,{toast:c,onClose:()=>u(null)})]})}Bc.createRoot(document.getElementById("root")).render(o.jsx(nx.StrictMode,{children:o.jsx(Wb,{})}));
