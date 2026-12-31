"use strict";(()=>{var Tb=Object.create;var Uu=Object.defineProperty;var zb=Object.getOwnPropertyDescriptor;var Ub=Object.getOwnPropertyNames;var Ab=Object.getPrototypeOf,Ob=Object.prototype.hasOwnProperty;var ua=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(a){throw t=0,a}};var jb=(e,t,a,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Ub(t))!Ob.call(e,r)&&r!==a&&Uu(e,r,{get:()=>t[r],enumerable:!(n=zb(t,r))||n.enumerable});return e};var L=(e,t,a)=>(a=e!=null?Tb(Ab(e)):{},jb(t||!e||!e.__esModule?Uu(a,"default",{value:e,enumerable:!0}):a,e));var Ku=ua(j=>{"use strict";var $r=Symbol.for("react.element"),Bb=Symbol.for("react.portal"),Gb=Symbol.for("react.fragment"),Fb=Symbol.for("react.strict_mode"),qb=Symbol.for("react.profiler"),$b=Symbol.for("react.provider"),Hb=Symbol.for("react.context"),Vb=Symbol.for("react.forward_ref"),Wb=Symbol.for("react.suspense"),Kb=Symbol.for("react.memo"),Zb=Symbol.for("react.lazy"),Au=Symbol.iterator;function Yb(e){return e===null||typeof e!="object"?null:(e=Au&&e[Au]||e["@@iterator"],typeof e=="function"?e:null)}var Bu={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Gu=Object.assign,Fu={};function $n(e,t,a){this.props=e,this.context=t,this.refs=Fu,this.updater=a||Bu}$n.prototype.isReactComponent={};$n.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};$n.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function qu(){}qu.prototype=$n.prototype;function _s(e,t,a){this.props=e,this.context=t,this.refs=Fu,this.updater=a||Bu}var xs=_s.prototype=new qu;xs.constructor=_s;Gu(xs,$n.prototype);xs.isPureReactComponent=!0;var Ou=Array.isArray,$u=Object.prototype.hasOwnProperty,ws={current:null},Hu={key:!0,ref:!0,__self:!0,__source:!0};function Vu(e,t,a){var n,r={},l=null,o=null;if(t!=null)for(n in t.ref!==void 0&&(o=t.ref),t.key!==void 0&&(l=""+t.key),t)$u.call(t,n)&&!Hu.hasOwnProperty(n)&&(r[n]=t[n]);var i=arguments.length-2;if(i===1)r.children=a;else if(1<i){for(var s=Array(i),d=0;d<i;d++)s[d]=arguments[d+2];r.children=s}if(e&&e.defaultProps)for(n in i=e.defaultProps,i)r[n]===void 0&&(r[n]=i[n]);return{$$typeof:$r,type:e,key:l,ref:o,props:r,_owner:ws.current}}function Qb(e,t){return{$$typeof:$r,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function ks(e){return typeof e=="object"&&e!==null&&e.$$typeof===$r}function Xb(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var ju=/\/+/g;function vs(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Xb(""+e.key):t.toString(36)}function lo(e,t,a,n,r){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(l){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case $r:case Bb:o=!0}}if(o)return o=e,r=r(o),e=n===""?"."+vs(o,0):n,Ou(r)?(a="",e!=null&&(a=e.replace(ju,"$&/")+"/"),lo(r,t,a,"",function(d){return d})):r!=null&&(ks(r)&&(r=Qb(r,a+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(ju,"$&/")+"/")+e)),t.push(r)),1;if(o=0,n=n===""?".":n+":",Ou(e))for(var i=0;i<e.length;i++){l=e[i];var s=n+vs(l,i);o+=lo(l,t,a,s,r)}else if(s=Yb(e),typeof s=="function")for(e=s.call(e),i=0;!(l=e.next()).done;)l=l.value,s=n+vs(l,i++),o+=lo(l,t,a,s,r);else if(l==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return o}function ro(e,t,a){if(e==null)return e;var n=[],r=0;return lo(e,n,"","",function(l){return t.call(a,l,r++)}),n}function Jb(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a)},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var qe={current:null},oo={transition:null},e0={ReactCurrentDispatcher:qe,ReactCurrentBatchConfig:oo,ReactCurrentOwner:ws};function Wu(){throw Error("act(...) is not supported in production builds of React.")}j.Children={map:ro,forEach:function(e,t,a){ro(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return ro(e,function(){t++}),t},toArray:function(e){return ro(e,function(t){return t})||[]},only:function(e){if(!ks(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};j.Component=$n;j.Fragment=Gb;j.Profiler=qb;j.PureComponent=_s;j.StrictMode=Fb;j.Suspense=Wb;j.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=e0;j.act=Wu;j.cloneElement=function(e,t,a){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var n=Gu({},e.props),r=e.key,l=e.ref,o=e._owner;if(t!=null){if(t.ref!==void 0&&(l=t.ref,o=ws.current),t.key!==void 0&&(r=""+t.key),e.type&&e.type.defaultProps)var i=e.type.defaultProps;for(s in t)$u.call(t,s)&&!Hu.hasOwnProperty(s)&&(n[s]=t[s]===void 0&&i!==void 0?i[s]:t[s])}var s=arguments.length-2;if(s===1)n.children=a;else if(1<s){i=Array(s);for(var d=0;d<s;d++)i[d]=arguments[d+2];n.children=i}return{$$typeof:$r,type:e.type,key:r,ref:l,props:n,_owner:o}};j.createContext=function(e){return e={$$typeof:Hb,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:$b,_context:e},e.Consumer=e};j.createElement=Vu;j.createFactory=function(e){var t=Vu.bind(null,e);return t.type=e,t};j.createRef=function(){return{current:null}};j.forwardRef=function(e){return{$$typeof:Vb,render:e}};j.isValidElement=ks;j.lazy=function(e){return{$$typeof:Zb,_payload:{_status:-1,_result:e},_init:Jb}};j.memo=function(e,t){return{$$typeof:Kb,type:e,compare:t===void 0?null:t}};j.startTransition=function(e){var t=oo.transition;oo.transition={};try{e()}finally{oo.transition=t}};j.unstable_act=Wu;j.useCallback=function(e,t){return qe.current.useCallback(e,t)};j.useContext=function(e){return qe.current.useContext(e)};j.useDebugValue=function(){};j.useDeferredValue=function(e){return qe.current.useDeferredValue(e)};j.useEffect=function(e,t){return qe.current.useEffect(e,t)};j.useId=function(){return qe.current.useId()};j.useImperativeHandle=function(e,t,a){return qe.current.useImperativeHandle(e,t,a)};j.useInsertionEffect=function(e,t){return qe.current.useInsertionEffect(e,t)};j.useLayoutEffect=function(e,t){return qe.current.useLayoutEffect(e,t)};j.useMemo=function(e,t){return qe.current.useMemo(e,t)};j.useReducer=function(e,t,a){return qe.current.useReducer(e,t,a)};j.useRef=function(e){return qe.current.useRef(e)};j.useState=function(e){return qe.current.useState(e)};j.useSyncExternalStore=function(e,t,a){return qe.current.useSyncExternalStore(e,t,a)};j.useTransition=function(){return qe.current.useTransition()};j.version="18.3.1"});var A=ua((h4,Zu)=>{"use strict";Zu.exports=Ku()});var lm=ua(Z=>{"use strict";function Ls(e,t){var a=e.length;e.push(t);e:for(;0<a;){var n=a-1>>>1,r=e[n];if(0<io(r,t))e[n]=t,e[a]=r,a=n;else break e}}function Tt(e){return e.length===0?null:e[0]}function co(e){if(e.length===0)return null;var t=e[0],a=e.pop();if(a!==t){e[0]=a;e:for(var n=0,r=e.length,l=r>>>1;n<l;){var o=2*(n+1)-1,i=e[o],s=o+1,d=e[s];if(0>io(i,a))s<r&&0>io(d,i)?(e[n]=d,e[s]=a,n=s):(e[n]=i,e[o]=a,n=o);else if(s<r&&0>io(d,a))e[n]=d,e[s]=a,n=s;else break e}}return t}function io(e,t){var a=e.sortIndex-t.sortIndex;return a!==0?a:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(Yu=performance,Z.unstable_now=function(){return Yu.now()}):(Cs=Date,Qu=Cs.now(),Z.unstable_now=function(){return Cs.now()-Qu});var Yu,Cs,Qu,Kt=[],Ra=[],t0=1,vt=null,Re=3,uo=!1,sn=!1,Vr=!1,em=typeof setTimeout=="function"?setTimeout:null,tm=typeof clearTimeout=="function"?clearTimeout:null,Xu=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Ds(e){for(var t=Tt(Ra);t!==null;){if(t.callback===null)co(Ra);else if(t.startTime<=e)co(Ra),t.sortIndex=t.expirationTime,Ls(Kt,t);else break;t=Tt(Ra)}}function Es(e){if(Vr=!1,Ds(e),!sn)if(Tt(Kt)!==null)sn=!0,Ms(Ns);else{var t=Tt(Ra);t!==null&&Ps(Es,t.startTime-e)}}function Ns(e,t){sn=!1,Vr&&(Vr=!1,tm(Wr),Wr=-1),uo=!0;var a=Re;try{for(Ds(t),vt=Tt(Kt);vt!==null&&(!(vt.expirationTime>t)||e&&!rm());){var n=vt.callback;if(typeof n=="function"){vt.callback=null,Re=vt.priorityLevel;var r=n(vt.expirationTime<=t);t=Z.unstable_now(),typeof r=="function"?vt.callback=r:vt===Tt(Kt)&&co(Kt),Ds(t)}else co(Kt);vt=Tt(Kt)}if(vt!==null)var l=!0;else{var o=Tt(Ra);o!==null&&Ps(Es,o.startTime-t),l=!1}return l}finally{vt=null,Re=a,uo=!1}}var mo=!1,so=null,Wr=-1,am=5,nm=-1;function rm(){return!(Z.unstable_now()-nm<am)}function Ss(){if(so!==null){var e=Z.unstable_now();nm=e;var t=!0;try{t=so(!0,e)}finally{t?Hr():(mo=!1,so=null)}}else mo=!1}var Hr;typeof Xu=="function"?Hr=function(){Xu(Ss)}:typeof MessageChannel<"u"?(Is=new MessageChannel,Ju=Is.port2,Is.port1.onmessage=Ss,Hr=function(){Ju.postMessage(null)}):Hr=function(){em(Ss,0)};var Is,Ju;function Ms(e){so=e,mo||(mo=!0,Hr())}function Ps(e,t){Wr=em(function(){e(Z.unstable_now())},t)}Z.unstable_IdlePriority=5;Z.unstable_ImmediatePriority=1;Z.unstable_LowPriority=4;Z.unstable_NormalPriority=3;Z.unstable_Profiling=null;Z.unstable_UserBlockingPriority=2;Z.unstable_cancelCallback=function(e){e.callback=null};Z.unstable_continueExecution=function(){sn||uo||(sn=!0,Ms(Ns))};Z.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):am=0<e?Math.floor(1e3/e):5};Z.unstable_getCurrentPriorityLevel=function(){return Re};Z.unstable_getFirstCallbackNode=function(){return Tt(Kt)};Z.unstable_next=function(e){switch(Re){case 1:case 2:case 3:var t=3;break;default:t=Re}var a=Re;Re=t;try{return e()}finally{Re=a}};Z.unstable_pauseExecution=function(){};Z.unstable_requestPaint=function(){};Z.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var a=Re;Re=e;try{return t()}finally{Re=a}};Z.unstable_scheduleCallback=function(e,t,a){var n=Z.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,e){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=a+r,e={id:t0++,callback:t,priorityLevel:e,startTime:a,expirationTime:r,sortIndex:-1},a>n?(e.sortIndex=a,Ls(Ra,e),Tt(Kt)===null&&e===Tt(Ra)&&(Vr?(tm(Wr),Wr=-1):Vr=!0,Ps(Es,a-n))):(e.sortIndex=r,Ls(Kt,e),sn||uo||(sn=!0,Ms(Ns))),e};Z.unstable_shouldYield=rm;Z.unstable_wrapCallback=function(e){var t=Re;return function(){var a=Re;Re=t;try{return e.apply(this,arguments)}finally{Re=a}}}});var im=ua((b4,om)=>{"use strict";om.exports=lm()});var mf=ua(pt=>{"use strict";var a0=A(),mt=im();function I(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,a=1;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var pg=new Set,fl={};function xn(e,t){ur(e,t),ur(e+"Capture",t)}function ur(e,t){for(fl[e]=t,e=0;e<t.length;e++)pg.add(t[e])}var ya=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),td=Object.prototype.hasOwnProperty,n0=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,sm={},dm={};function r0(e){return td.call(dm,e)?!0:td.call(sm,e)?!1:n0.test(e)?dm[e]=!0:(sm[e]=!0,!1)}function l0(e,t,a,n){if(a!==null&&a.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return n?!1:a!==null?!a.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function o0(e,t,a,n){if(t===null||typeof t>"u"||l0(e,t,a,n))return!0;if(n)return!1;if(a!==null)switch(a.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Ve(e,t,a,n,r,l,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=n,this.attributeNamespace=r,this.mustUseProperty=a,this.propertyName=e,this.type=t,this.sanitizeURL=l,this.removeEmptyString=o}var Me={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Me[e]=new Ve(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Me[t]=new Ve(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Me[e]=new Ve(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Me[e]=new Ve(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Me[e]=new Ve(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Me[e]=new Ve(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Me[e]=new Ve(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Me[e]=new Ve(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Me[e]=new Ve(e,5,!1,e.toLowerCase(),null,!1,!1)});var Wd=/[\-:]([a-z])/g;function Kd(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Wd,Kd);Me[t]=new Ve(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Wd,Kd);Me[t]=new Ve(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Wd,Kd);Me[t]=new Ve(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Me[e]=new Ve(e,1,!1,e.toLowerCase(),null,!1,!1)});Me.xlinkHref=new Ve("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Me[e]=new Ve(e,1,!1,e.toLowerCase(),null,!0,!0)});function Zd(e,t,a,n){var r=Me.hasOwnProperty(t)?Me[t]:null;(r!==null?r.type!==0:n||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(o0(t,a,r,n)&&(a=null),n||r===null?r0(t)&&(a===null?e.removeAttribute(t):e.setAttribute(t,""+a)):r.mustUseProperty?e[r.propertyName]=a===null?r.type===3?!1:"":a:(t=r.attributeName,n=r.attributeNamespace,a===null?e.removeAttribute(t):(r=r.type,a=r===3||r===4&&a===!0?"":""+a,n?e.setAttributeNS(n,t,a):e.setAttribute(t,a))))}var xa=a0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,go=Symbol.for("react.element"),Wn=Symbol.for("react.portal"),Kn=Symbol.for("react.fragment"),Yd=Symbol.for("react.strict_mode"),ad=Symbol.for("react.profiler"),fg=Symbol.for("react.provider"),hg=Symbol.for("react.context"),Qd=Symbol.for("react.forward_ref"),nd=Symbol.for("react.suspense"),rd=Symbol.for("react.suspense_list"),Xd=Symbol.for("react.memo"),za=Symbol.for("react.lazy"),yg=Symbol.for("react.offscreen"),cm=Symbol.iterator;function Kr(e){return e===null||typeof e!="object"?null:(e=cm&&e[cm]||e["@@iterator"],typeof e=="function"?e:null)}var le=Object.assign,Rs;function al(e){if(Rs===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Rs=t&&t[1]||""}return`
`+Rs+e}var Ts=!1;function zs(e,t){if(!e||Ts)return"";Ts=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(d){var n=d}Reflect.construct(e,[],t)}else{try{t.call()}catch(d){n=d}e.call(t.prototype)}else{try{throw Error()}catch(d){n=d}e()}}catch(d){if(d&&n&&typeof d.stack=="string"){for(var r=d.stack.split(`
`),l=n.stack.split(`
`),o=r.length-1,i=l.length-1;1<=o&&0<=i&&r[o]!==l[i];)i--;for(;1<=o&&0<=i;o--,i--)if(r[o]!==l[i]){if(o!==1||i!==1)do if(o--,i--,0>i||r[o]!==l[i]){var s=`
`+r[o].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=o&&0<=i);break}}}finally{Ts=!1,Error.prepareStackTrace=a}return(e=e?e.displayName||e.name:"")?al(e):""}function i0(e){switch(e.tag){case 5:return al(e.type);case 16:return al("Lazy");case 13:return al("Suspense");case 19:return al("SuspenseList");case 0:case 2:case 15:return e=zs(e.type,!1),e;case 11:return e=zs(e.type.render,!1),e;case 1:return e=zs(e.type,!0),e;default:return""}}function ld(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Kn:return"Fragment";case Wn:return"Portal";case ad:return"Profiler";case Yd:return"StrictMode";case nd:return"Suspense";case rd:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case hg:return(e.displayName||"Context")+".Consumer";case fg:return(e._context.displayName||"Context")+".Provider";case Qd:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Xd:return t=e.displayName||null,t!==null?t:ld(e.type)||"Memo";case za:t=e._payload,e=e._init;try{return ld(e(t))}catch{}}return null}function s0(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ld(t);case 8:return t===Yd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Za(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function bg(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function d0(e){var t=bg(e)?"checked":"value",a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,l=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(o){n=""+o,l.call(this,o)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(o){n=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function po(e){e._valueTracker||(e._valueTracker=d0(e))}function vg(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=bg(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}function Fo(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function od(e,t){var a=t.checked;return le({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??e._wrapperState.initialChecked})}function um(e,t){var a=t.defaultValue==null?"":t.defaultValue,n=t.checked!=null?t.checked:t.defaultChecked;a=Za(t.value!=null?t.value:a),e._wrapperState={initialChecked:n,initialValue:a,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function _g(e,t){t=t.checked,t!=null&&Zd(e,"checked",t,!1)}function id(e,t){_g(e,t);var a=Za(t.value),n=t.type;if(a!=null)n==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+a):e.value!==""+a&&(e.value=""+a);else if(n==="submit"||n==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?sd(e,t.type,a):t.hasOwnProperty("defaultValue")&&sd(e,t.type,Za(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function mm(e,t,a){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var n=t.type;if(!(n!=="submit"&&n!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,a||t===e.value||(e.value=t),e.defaultValue=t}a=e.name,a!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,a!==""&&(e.name=a)}function sd(e,t,a){(t!=="number"||Fo(e.ownerDocument)!==e)&&(a==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+a&&(e.defaultValue=""+a))}var nl=Array.isArray;function lr(e,t,a,n){if(e=e.options,t){t={};for(var r=0;r<a.length;r++)t["$"+a[r]]=!0;for(a=0;a<e.length;a++)r=t.hasOwnProperty("$"+e[a].value),e[a].selected!==r&&(e[a].selected=r),r&&n&&(e[a].defaultSelected=!0)}else{for(a=""+Za(a),t=null,r=0;r<e.length;r++){if(e[r].value===a){e[r].selected=!0,n&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function dd(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(I(91));return le({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function gm(e,t){var a=t.value;if(a==null){if(a=t.children,t=t.defaultValue,a!=null){if(t!=null)throw Error(I(92));if(nl(a)){if(1<a.length)throw Error(I(93));a=a[0]}t=a}t==null&&(t=""),a=t}e._wrapperState={initialValue:Za(a)}}function xg(e,t){var a=Za(t.value),n=Za(t.defaultValue);a!=null&&(a=""+a,a!==e.value&&(e.value=a),t.defaultValue==null&&e.defaultValue!==a&&(e.defaultValue=a)),n!=null&&(e.defaultValue=""+n)}function pm(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function wg(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function cd(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?wg(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var fo,kg=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,a,n,r){MSApp.execUnsafeLocalFunction(function(){return e(t,a,n,r)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(fo=fo||document.createElement("div"),fo.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=fo.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function hl(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var ol={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},c0=["Webkit","ms","Moz","O"];Object.keys(ol).forEach(function(e){c0.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),ol[t]=ol[e]})});function Cg(e,t,a){return t==null||typeof t=="boolean"||t===""?"":a||typeof t!="number"||t===0||ol.hasOwnProperty(e)&&ol[e]?(""+t).trim():t+"px"}function Sg(e,t){e=e.style;for(var a in t)if(t.hasOwnProperty(a)){var n=a.indexOf("--")===0,r=Cg(a,t[a],n);a==="float"&&(a="cssFloat"),n?e.setProperty(a,r):e[a]=r}}var u0=le({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ud(e,t){if(t){if(u0[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(I(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(I(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(I(61))}if(t.style!=null&&typeof t.style!="object")throw Error(I(62))}}function md(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var gd=null;function Jd(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var pd=null,or=null,ir=null;function fm(e){if(e=Tl(e)){if(typeof pd!="function")throw Error(I(280));var t=e.stateNode;t&&(t=hi(t),pd(e.stateNode,e.type,t))}}function Ig(e){or?ir?ir.push(e):ir=[e]:or=e}function Lg(){if(or){var e=or,t=ir;if(ir=or=null,fm(e),t)for(e=0;e<t.length;e++)fm(t[e])}}function Dg(e,t){return e(t)}function Eg(){}var Us=!1;function Ng(e,t,a){if(Us)return e(t,a);Us=!0;try{return Dg(e,t,a)}finally{Us=!1,(or!==null||ir!==null)&&(Eg(),Lg())}}function yl(e,t){var a=e.stateNode;if(a===null)return null;var n=hi(a);if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(I(231,t,typeof a));return a}var fd=!1;if(ya)try{Hn={},Object.defineProperty(Hn,"passive",{get:function(){fd=!0}}),window.addEventListener("test",Hn,Hn),window.removeEventListener("test",Hn,Hn)}catch{fd=!1}var Hn;function m0(e,t,a,n,r,l,o,i,s){var d=Array.prototype.slice.call(arguments,3);try{t.apply(a,d)}catch(u){this.onError(u)}}var il=!1,qo=null,$o=!1,hd=null,g0={onError:function(e){il=!0,qo=e}};function p0(e,t,a,n,r,l,o,i,s){il=!1,qo=null,m0.apply(g0,arguments)}function f0(e,t,a,n,r,l,o,i,s){if(p0.apply(this,arguments),il){if(il){var d=qo;il=!1,qo=null}else throw Error(I(198));$o||($o=!0,hd=d)}}function wn(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function Mg(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function hm(e){if(wn(e)!==e)throw Error(I(188))}function h0(e){var t=e.alternate;if(!t){if(t=wn(e),t===null)throw Error(I(188));return t!==e?null:e}for(var a=e,n=t;;){var r=a.return;if(r===null)break;var l=r.alternate;if(l===null){if(n=r.return,n!==null){a=n;continue}break}if(r.child===l.child){for(l=r.child;l;){if(l===a)return hm(r),e;if(l===n)return hm(r),t;l=l.sibling}throw Error(I(188))}if(a.return!==n.return)a=r,n=l;else{for(var o=!1,i=r.child;i;){if(i===a){o=!0,a=r,n=l;break}if(i===n){o=!0,n=r,a=l;break}i=i.sibling}if(!o){for(i=l.child;i;){if(i===a){o=!0,a=l,n=r;break}if(i===n){o=!0,n=l,a=r;break}i=i.sibling}if(!o)throw Error(I(189))}}if(a.alternate!==n)throw Error(I(190))}if(a.tag!==3)throw Error(I(188));return a.stateNode.current===a?e:t}function Pg(e){return e=h0(e),e!==null?Rg(e):null}function Rg(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Rg(e);if(t!==null)return t;e=e.sibling}return null}var Tg=mt.unstable_scheduleCallback,ym=mt.unstable_cancelCallback,y0=mt.unstable_shouldYield,b0=mt.unstable_requestPaint,ce=mt.unstable_now,v0=mt.unstable_getCurrentPriorityLevel,ec=mt.unstable_ImmediatePriority,zg=mt.unstable_UserBlockingPriority,Ho=mt.unstable_NormalPriority,_0=mt.unstable_LowPriority,Ug=mt.unstable_IdlePriority,mi=null,Xt=null;function x0(e){if(Xt&&typeof Xt.onCommitFiberRoot=="function")try{Xt.onCommitFiberRoot(mi,e,void 0,(e.current.flags&128)===128)}catch{}}var jt=Math.clz32?Math.clz32:C0,w0=Math.log,k0=Math.LN2;function C0(e){return e>>>=0,e===0?32:31-(w0(e)/k0|0)|0}var ho=64,yo=4194304;function rl(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Vo(e,t){var a=e.pendingLanes;if(a===0)return 0;var n=0,r=e.suspendedLanes,l=e.pingedLanes,o=a&268435455;if(o!==0){var i=o&~r;i!==0?n=rl(i):(l&=o,l!==0&&(n=rl(l)))}else o=a&~r,o!==0?n=rl(o):l!==0&&(n=rl(l));if(n===0)return 0;if(t!==0&&t!==n&&(t&r)===0&&(r=n&-n,l=t&-t,r>=l||r===16&&(l&4194240)!==0))return t;if((n&4)!==0&&(n|=a&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=n;0<t;)a=31-jt(t),r=1<<a,n|=e[a],t&=~r;return n}function S0(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function I0(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,r=e.expirationTimes,l=e.pendingLanes;0<l;){var o=31-jt(l),i=1<<o,s=r[o];s===-1?((i&a)===0||(i&n)!==0)&&(r[o]=S0(i,t)):s<=t&&(e.expiredLanes|=i),l&=~i}}function yd(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Ag(){var e=ho;return ho<<=1,(ho&4194240)===0&&(ho=64),e}function As(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Pl(e,t,a){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-jt(t),e[t]=a}function L0(e,t){var a=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var n=e.eventTimes;for(e=e.expirationTimes;0<a;){var r=31-jt(a),l=1<<r;t[r]=0,n[r]=-1,e[r]=-1,a&=~l}}function tc(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-jt(a),r=1<<n;r&t|e[n]&t&&(e[n]|=t),a&=~r}}var V=0;function Og(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var jg,ac,Bg,Gg,Fg,bd=!1,bo=[],Ga=null,Fa=null,qa=null,bl=new Map,vl=new Map,Aa=[],D0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function bm(e,t){switch(e){case"focusin":case"focusout":Ga=null;break;case"dragenter":case"dragleave":Fa=null;break;case"mouseover":case"mouseout":qa=null;break;case"pointerover":case"pointerout":bl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":vl.delete(t.pointerId)}}function Zr(e,t,a,n,r,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:l,targetContainers:[r]},t!==null&&(t=Tl(t),t!==null&&ac(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function E0(e,t,a,n,r){switch(t){case"focusin":return Ga=Zr(Ga,e,t,a,n,r),!0;case"dragenter":return Fa=Zr(Fa,e,t,a,n,r),!0;case"mouseover":return qa=Zr(qa,e,t,a,n,r),!0;case"pointerover":var l=r.pointerId;return bl.set(l,Zr(bl.get(l)||null,e,t,a,n,r)),!0;case"gotpointercapture":return l=r.pointerId,vl.set(l,Zr(vl.get(l)||null,e,t,a,n,r)),!0}return!1}function qg(e){var t=un(e.target);if(t!==null){var a=wn(t);if(a!==null){if(t=a.tag,t===13){if(t=Mg(a),t!==null){e.blockedOn=t,Fg(e.priority,function(){Bg(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Po(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=vd(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);gd=n,a.target.dispatchEvent(n),gd=null}else return t=Tl(a),t!==null&&ac(t),e.blockedOn=a,!1;t.shift()}return!0}function vm(e,t,a){Po(e)&&a.delete(t)}function N0(){bd=!1,Ga!==null&&Po(Ga)&&(Ga=null),Fa!==null&&Po(Fa)&&(Fa=null),qa!==null&&Po(qa)&&(qa=null),bl.forEach(vm),vl.forEach(vm)}function Yr(e,t){e.blockedOn===t&&(e.blockedOn=null,bd||(bd=!0,mt.unstable_scheduleCallback(mt.unstable_NormalPriority,N0)))}function _l(e){function t(r){return Yr(r,e)}if(0<bo.length){Yr(bo[0],e);for(var a=1;a<bo.length;a++){var n=bo[a];n.blockedOn===e&&(n.blockedOn=null)}}for(Ga!==null&&Yr(Ga,e),Fa!==null&&Yr(Fa,e),qa!==null&&Yr(qa,e),bl.forEach(t),vl.forEach(t),a=0;a<Aa.length;a++)n=Aa[a],n.blockedOn===e&&(n.blockedOn=null);for(;0<Aa.length&&(a=Aa[0],a.blockedOn===null);)qg(a),a.blockedOn===null&&Aa.shift()}var sr=xa.ReactCurrentBatchConfig,Wo=!0;function M0(e,t,a,n){var r=V,l=sr.transition;sr.transition=null;try{V=1,nc(e,t,a,n)}finally{V=r,sr.transition=l}}function P0(e,t,a,n){var r=V,l=sr.transition;sr.transition=null;try{V=4,nc(e,t,a,n)}finally{V=r,sr.transition=l}}function nc(e,t,a,n){if(Wo){var r=vd(e,t,a,n);if(r===null)$s(e,t,n,Ko,a),bm(e,n);else if(E0(r,e,t,a,n))n.stopPropagation();else if(bm(e,n),t&4&&-1<D0.indexOf(e)){for(;r!==null;){var l=Tl(r);if(l!==null&&jg(l),l=vd(e,t,a,n),l===null&&$s(e,t,n,Ko,a),l===r)break;r=l}r!==null&&n.stopPropagation()}else $s(e,t,n,null,a)}}var Ko=null;function vd(e,t,a,n){if(Ko=null,e=Jd(n),e=un(e),e!==null)if(t=wn(e),t===null)e=null;else if(a=t.tag,a===13){if(e=Mg(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Ko=e,null}function $g(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(v0()){case ec:return 1;case zg:return 4;case Ho:case _0:return 16;case Ug:return 536870912;default:return 16}default:return 16}}var ja=null,rc=null,Ro=null;function Hg(){if(Ro)return Ro;var e,t=rc,a=t.length,n,r="value"in ja?ja.value:ja.textContent,l=r.length;for(e=0;e<a&&t[e]===r[e];e++);var o=a-e;for(n=1;n<=o&&t[a-n]===r[l-n];n++);return Ro=r.slice(e,1<n?1-n:void 0)}function To(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function vo(){return!0}function _m(){return!1}function gt(e){function t(a,n,r,l,o){this._reactName=a,this._targetInst=r,this.type=n,this.nativeEvent=l,this.target=o,this.currentTarget=null;for(var i in e)e.hasOwnProperty(i)&&(a=e[i],this[i]=a?a(l):l[i]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?vo:_m,this.isPropagationStopped=_m,this}return le(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=vo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=vo)},persist:function(){},isPersistent:vo}),t}var br={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},lc=gt(br),Rl=le({},br,{view:0,detail:0}),R0=gt(Rl),Os,js,Qr,gi=le({},Rl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:oc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Qr&&(Qr&&e.type==="mousemove"?(Os=e.screenX-Qr.screenX,js=e.screenY-Qr.screenY):js=Os=0,Qr=e),Os)},movementY:function(e){return"movementY"in e?e.movementY:js}}),xm=gt(gi),T0=le({},gi,{dataTransfer:0}),z0=gt(T0),U0=le({},Rl,{relatedTarget:0}),Bs=gt(U0),A0=le({},br,{animationName:0,elapsedTime:0,pseudoElement:0}),O0=gt(A0),j0=le({},br,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),B0=gt(j0),G0=le({},br,{data:0}),wm=gt(G0),F0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},q0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},$0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function H0(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=$0[e])?!!t[e]:!1}function oc(){return H0}var V0=le({},Rl,{key:function(e){if(e.key){var t=F0[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=To(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?q0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:oc,charCode:function(e){return e.type==="keypress"?To(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?To(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),W0=gt(V0),K0=le({},gi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),km=gt(K0),Z0=le({},Rl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:oc}),Y0=gt(Z0),Q0=le({},br,{propertyName:0,elapsedTime:0,pseudoElement:0}),X0=gt(Q0),J0=le({},gi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),ev=gt(J0),tv=[9,13,27,32],ic=ya&&"CompositionEvent"in window,sl=null;ya&&"documentMode"in document&&(sl=document.documentMode);var av=ya&&"TextEvent"in window&&!sl,Vg=ya&&(!ic||sl&&8<sl&&11>=sl),Cm=" ",Sm=!1;function Wg(e,t){switch(e){case"keyup":return tv.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Kg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Zn=!1;function nv(e,t){switch(e){case"compositionend":return Kg(t);case"keypress":return t.which!==32?null:(Sm=!0,Cm);case"textInput":return e=t.data,e===Cm&&Sm?null:e;default:return null}}function rv(e,t){if(Zn)return e==="compositionend"||!ic&&Wg(e,t)?(e=Hg(),Ro=rc=ja=null,Zn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Vg&&t.locale!=="ko"?null:t.data;default:return null}}var lv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Im(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!lv[e.type]:t==="textarea"}function Zg(e,t,a,n){Ig(n),t=Zo(t,"onChange"),0<t.length&&(a=new lc("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var dl=null,xl=null;function ov(e){op(e,0)}function pi(e){var t=Xn(e);if(vg(t))return e}function iv(e,t){if(e==="change")return t}var Yg=!1;ya&&(ya?(xo="oninput"in document,xo||(Gs=document.createElement("div"),Gs.setAttribute("oninput","return;"),xo=typeof Gs.oninput=="function"),_o=xo):_o=!1,Yg=_o&&(!document.documentMode||9<document.documentMode));var _o,xo,Gs;function Lm(){dl&&(dl.detachEvent("onpropertychange",Qg),xl=dl=null)}function Qg(e){if(e.propertyName==="value"&&pi(xl)){var t=[];Zg(t,xl,e,Jd(e)),Ng(ov,t)}}function sv(e,t,a){e==="focusin"?(Lm(),dl=t,xl=a,dl.attachEvent("onpropertychange",Qg)):e==="focusout"&&Lm()}function dv(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return pi(xl)}function cv(e,t){if(e==="click")return pi(t)}function uv(e,t){if(e==="input"||e==="change")return pi(t)}function mv(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Gt=typeof Object.is=="function"?Object.is:mv;function wl(e,t){if(Gt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var r=a[n];if(!td.call(t,r)||!Gt(e[r],t[r]))return!1}return!0}function Dm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Em(e,t){var a=Dm(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Dm(a)}}function Xg(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Xg(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Jg(){for(var e=window,t=Fo();t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=Fo(e.document)}return t}function sc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function gv(e){var t=Jg(),a=e.focusedElem,n=e.selectionRange;if(t!==a&&a&&a.ownerDocument&&Xg(a.ownerDocument.documentElement,a)){if(n!==null&&sc(a)){if(t=n.start,e=n.end,e===void 0&&(e=t),"selectionStart"in a)a.selectionStart=t,a.selectionEnd=Math.min(e,a.value.length);else if(e=(t=a.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var r=a.textContent.length,l=Math.min(n.start,r);n=n.end===void 0?l:Math.min(n.end,r),!e.extend&&l>n&&(r=n,n=l,l=r),r=Em(a,l);var o=Em(a,n);r&&o&&(e.rangeCount!==1||e.anchorNode!==r.node||e.anchorOffset!==r.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(r.node,r.offset),e.removeAllRanges(),l>n?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=a;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<t.length;a++)e=t[a],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var pv=ya&&"documentMode"in document&&11>=document.documentMode,Yn=null,_d=null,cl=null,xd=!1;function Nm(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;xd||Yn==null||Yn!==Fo(n)||(n=Yn,"selectionStart"in n&&sc(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),cl&&wl(cl,n)||(cl=n,n=Zo(_d,"onSelect"),0<n.length&&(t=new lc("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=Yn)))}function wo(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Qn={animationend:wo("Animation","AnimationEnd"),animationiteration:wo("Animation","AnimationIteration"),animationstart:wo("Animation","AnimationStart"),transitionend:wo("Transition","TransitionEnd")},Fs={},ep={};ya&&(ep=document.createElement("div").style,"AnimationEvent"in window||(delete Qn.animationend.animation,delete Qn.animationiteration.animation,delete Qn.animationstart.animation),"TransitionEvent"in window||delete Qn.transitionend.transition);function fi(e){if(Fs[e])return Fs[e];if(!Qn[e])return e;var t=Qn[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in ep)return Fs[e]=t[a];return e}var tp=fi("animationend"),ap=fi("animationiteration"),np=fi("animationstart"),rp=fi("transitionend"),lp=new Map,Mm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Qa(e,t){lp.set(e,t),xn(t,[e])}for(ko=0;ko<Mm.length;ko++)Co=Mm[ko],Pm=Co.toLowerCase(),Rm=Co[0].toUpperCase()+Co.slice(1),Qa(Pm,"on"+Rm);var Co,Pm,Rm,ko;Qa(tp,"onAnimationEnd");Qa(ap,"onAnimationIteration");Qa(np,"onAnimationStart");Qa("dblclick","onDoubleClick");Qa("focusin","onFocus");Qa("focusout","onBlur");Qa(rp,"onTransitionEnd");ur("onMouseEnter",["mouseout","mouseover"]);ur("onMouseLeave",["mouseout","mouseover"]);ur("onPointerEnter",["pointerout","pointerover"]);ur("onPointerLeave",["pointerout","pointerover"]);xn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));xn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));xn("onBeforeInput",["compositionend","keypress","textInput","paste"]);xn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));xn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));xn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ll="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),fv=new Set("cancel close invalid load scroll toggle".split(" ").concat(ll));function Tm(e,t,a){var n=e.type||"unknown-event";e.currentTarget=a,f0(n,t,void 0,e),e.currentTarget=null}function op(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],r=n.event;n=n.listeners;e:{var l=void 0;if(t)for(var o=n.length-1;0<=o;o--){var i=n[o],s=i.instance,d=i.currentTarget;if(i=i.listener,s!==l&&r.isPropagationStopped())break e;Tm(r,i,d),l=s}else for(o=0;o<n.length;o++){if(i=n[o],s=i.instance,d=i.currentTarget,i=i.listener,s!==l&&r.isPropagationStopped())break e;Tm(r,i,d),l=s}}}if($o)throw e=hd,$o=!1,hd=null,e}function J(e,t){var a=t[Id];a===void 0&&(a=t[Id]=new Set);var n=e+"__bubble";a.has(n)||(ip(t,e,2,!1),a.add(n))}function qs(e,t,a){var n=0;t&&(n|=4),ip(a,e,n,t)}var So="_reactListening"+Math.random().toString(36).slice(2);function kl(e){if(!e[So]){e[So]=!0,pg.forEach(function(a){a!=="selectionchange"&&(fv.has(a)||qs(a,!1,e),qs(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[So]||(t[So]=!0,qs("selectionchange",!1,t))}}function ip(e,t,a,n){switch($g(t)){case 1:var r=M0;break;case 4:r=P0;break;default:r=nc}a=r.bind(null,t,a,e),r=void 0,!fd||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),n?r!==void 0?e.addEventListener(t,a,{capture:!0,passive:r}):e.addEventListener(t,a,!0):r!==void 0?e.addEventListener(t,a,{passive:r}):e.addEventListener(t,a,!1)}function $s(e,t,a,n,r){var l=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var o=n.tag;if(o===3||o===4){var i=n.stateNode.containerInfo;if(i===r||i.nodeType===8&&i.parentNode===r)break;if(o===4)for(o=n.return;o!==null;){var s=o.tag;if((s===3||s===4)&&(s=o.stateNode.containerInfo,s===r||s.nodeType===8&&s.parentNode===r))return;o=o.return}for(;i!==null;){if(o=un(i),o===null)return;if(s=o.tag,s===5||s===6){n=l=o;continue e}i=i.parentNode}}n=n.return}Ng(function(){var d=l,u=Jd(a),c=[];e:{var g=lp.get(e);if(g!==void 0){var h=lc,b=e;switch(e){case"keypress":if(To(a)===0)break e;case"keydown":case"keyup":h=W0;break;case"focusin":b="focus",h=Bs;break;case"focusout":b="blur",h=Bs;break;case"beforeblur":case"afterblur":h=Bs;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=xm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=z0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=Y0;break;case tp:case ap:case np:h=O0;break;case rp:h=X0;break;case"scroll":h=R0;break;case"wheel":h=ev;break;case"copy":case"cut":case"paste":h=B0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=km}var v=(t&4)!==0,w=!v&&e==="scroll",p=v?g!==null?g+"Capture":null:g;v=[];for(var m=d,f;m!==null;){f=m;var y=f.stateNode;if(f.tag===5&&y!==null&&(f=y,p!==null&&(y=yl(m,p),y!=null&&v.push(Cl(m,y,f)))),w)break;m=m.return}0<v.length&&(g=new h(g,b,null,a,u),c.push({event:g,listeners:v}))}}if((t&7)===0){e:{if(g=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",g&&a!==gd&&(b=a.relatedTarget||a.fromElement)&&(un(b)||b[ba]))break e;if((h||g)&&(g=u.window===u?u:(g=u.ownerDocument)?g.defaultView||g.parentWindow:window,h?(b=a.relatedTarget||a.toElement,h=d,b=b?un(b):null,b!==null&&(w=wn(b),b!==w||b.tag!==5&&b.tag!==6)&&(b=null)):(h=null,b=d),h!==b)){if(v=xm,y="onMouseLeave",p="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(v=km,y="onPointerLeave",p="onPointerEnter",m="pointer"),w=h==null?g:Xn(h),f=b==null?g:Xn(b),g=new v(y,m+"leave",h,a,u),g.target=w,g.relatedTarget=f,y=null,un(u)===d&&(v=new v(p,m+"enter",b,a,u),v.target=f,v.relatedTarget=w,y=v),w=y,h&&b)t:{for(v=h,p=b,m=0,f=v;f;f=Vn(f))m++;for(f=0,y=p;y;y=Vn(y))f++;for(;0<m-f;)v=Vn(v),m--;for(;0<f-m;)p=Vn(p),f--;for(;m--;){if(v===p||p!==null&&v===p.alternate)break t;v=Vn(v),p=Vn(p)}v=null}else v=null;h!==null&&zm(c,g,h,v,!1),b!==null&&w!==null&&zm(c,w,b,v,!0)}}e:{if(g=d?Xn(d):window,h=g.nodeName&&g.nodeName.toLowerCase(),h==="select"||h==="input"&&g.type==="file")var _=iv;else if(Im(g))if(Yg)_=uv;else{_=dv;var x=sv}else(h=g.nodeName)&&h.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(_=cv);if(_&&(_=_(e,d))){Zg(c,_,a,u);break e}x&&x(e,g,d),e==="focusout"&&(x=g._wrapperState)&&x.controlled&&g.type==="number"&&sd(g,"number",g.value)}switch(x=d?Xn(d):window,e){case"focusin":(Im(x)||x.contentEditable==="true")&&(Yn=x,_d=d,cl=null);break;case"focusout":cl=_d=Yn=null;break;case"mousedown":xd=!0;break;case"contextmenu":case"mouseup":case"dragend":xd=!1,Nm(c,a,u);break;case"selectionchange":if(pv)break;case"keydown":case"keyup":Nm(c,a,u)}var C;if(ic)e:{switch(e){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Zn?Wg(e,a)&&(S="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(S="onCompositionStart");S&&(Vg&&a.locale!=="ko"&&(Zn||S!=="onCompositionStart"?S==="onCompositionEnd"&&Zn&&(C=Hg()):(ja=u,rc="value"in ja?ja.value:ja.textContent,Zn=!0)),x=Zo(d,S),0<x.length&&(S=new wm(S,e,null,a,u),c.push({event:S,listeners:x}),C?S.data=C:(C=Kg(a),C!==null&&(S.data=C)))),(C=av?nv(e,a):rv(e,a))&&(d=Zo(d,"onBeforeInput"),0<d.length&&(u=new wm("onBeforeInput","beforeinput",null,a,u),c.push({event:u,listeners:d}),u.data=C))}op(c,t)})}function Cl(e,t,a){return{instance:e,listener:t,currentTarget:a}}function Zo(e,t){for(var a=t+"Capture",n=[];e!==null;){var r=e,l=r.stateNode;r.tag===5&&l!==null&&(r=l,l=yl(e,a),l!=null&&n.unshift(Cl(e,l,r)),l=yl(e,t),l!=null&&n.push(Cl(e,l,r))),e=e.return}return n}function Vn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function zm(e,t,a,n,r){for(var l=t._reactName,o=[];a!==null&&a!==n;){var i=a,s=i.alternate,d=i.stateNode;if(s!==null&&s===n)break;i.tag===5&&d!==null&&(i=d,r?(s=yl(a,l),s!=null&&o.unshift(Cl(a,s,i))):r||(s=yl(a,l),s!=null&&o.push(Cl(a,s,i)))),a=a.return}o.length!==0&&e.push({event:t,listeners:o})}var hv=/\r\n?/g,yv=/\u0000|\uFFFD/g;function Um(e){return(typeof e=="string"?e:""+e).replace(hv,`
`).replace(yv,"")}function Io(e,t,a){if(t=Um(t),Um(e)!==t&&a)throw Error(I(425))}function Yo(){}var wd=null,kd=null;function Cd(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Sd=typeof setTimeout=="function"?setTimeout:void 0,bv=typeof clearTimeout=="function"?clearTimeout:void 0,Am=typeof Promise=="function"?Promise:void 0,vv=typeof queueMicrotask=="function"?queueMicrotask:typeof Am<"u"?function(e){return Am.resolve(null).then(e).catch(_v)}:Sd;function _v(e){setTimeout(function(){throw e})}function Hs(e,t){var a=t,n=0;do{var r=a.nextSibling;if(e.removeChild(a),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(n===0){e.removeChild(r),_l(t);return}n--}else a!=="$"&&a!=="$?"&&a!=="$!"||n++;a=r}while(a);_l(t)}function $a(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Om(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"){if(t===0)return e;t--}else a==="/$"&&t++}e=e.previousSibling}return null}var vr=Math.random().toString(36).slice(2),Qt="__reactFiber$"+vr,Sl="__reactProps$"+vr,ba="__reactContainer$"+vr,Id="__reactEvents$"+vr,xv="__reactListeners$"+vr,wv="__reactHandles$"+vr;function un(e){var t=e[Qt];if(t)return t;for(var a=e.parentNode;a;){if(t=a[ba]||a[Qt]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Om(e);e!==null;){if(a=e[Qt])return a;e=Om(e)}return t}e=a,a=e.parentNode}return null}function Tl(e){return e=e[Qt]||e[ba],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Xn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(I(33))}function hi(e){return e[Sl]||null}var Ld=[],Jn=-1;function Xa(e){return{current:e}}function ee(e){0>Jn||(e.current=Ld[Jn],Ld[Jn]=null,Jn--)}function Y(e,t){Jn++,Ld[Jn]=e.current,e.current=t}var Ya={},Ae=Xa(Ya),Xe=Xa(!1),hn=Ya;function mr(e,t){var a=e.type.contextTypes;if(!a)return Ya;var n=e.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===t)return n.__reactInternalMemoizedMaskedChildContext;var r={},l;for(l in a)r[l]=t[l];return n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=r),r}function Je(e){return e=e.childContextTypes,e!=null}function Qo(){ee(Xe),ee(Ae)}function jm(e,t,a){if(Ae.current!==Ya)throw Error(I(168));Y(Ae,t),Y(Xe,a)}function sp(e,t,a){var n=e.stateNode;if(t=t.childContextTypes,typeof n.getChildContext!="function")return a;n=n.getChildContext();for(var r in n)if(!(r in t))throw Error(I(108,s0(e)||"Unknown",r));return le({},a,n)}function Xo(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Ya,hn=Ae.current,Y(Ae,e),Y(Xe,Xe.current),!0}function Bm(e,t,a){var n=e.stateNode;if(!n)throw Error(I(169));a?(e=sp(e,t,hn),n.__reactInternalMemoizedMergedChildContext=e,ee(Xe),ee(Ae),Y(Ae,e)):ee(Xe),Y(Xe,a)}var ga=null,yi=!1,Vs=!1;function dp(e){ga===null?ga=[e]:ga.push(e)}function kv(e){yi=!0,dp(e)}function Ja(){if(!Vs&&ga!==null){Vs=!0;var e=0,t=V;try{var a=ga;for(V=1;e<a.length;e++){var n=a[e];do n=n(!0);while(n!==null)}ga=null,yi=!1}catch(r){throw ga!==null&&(ga=ga.slice(e+1)),Tg(ec,Ja),r}finally{V=t,Vs=!1}}return null}var er=[],tr=0,Jo=null,ei=0,_t=[],xt=0,yn=null,pa=1,fa="";function dn(e,t){er[tr++]=ei,er[tr++]=Jo,Jo=e,ei=t}function cp(e,t,a){_t[xt++]=pa,_t[xt++]=fa,_t[xt++]=yn,yn=e;var n=pa;e=fa;var r=32-jt(n)-1;n&=~(1<<r),a+=1;var l=32-jt(t)+r;if(30<l){var o=r-r%5;l=(n&(1<<o)-1).toString(32),n>>=o,r-=o,pa=1<<32-jt(t)+r|a<<r|n,fa=l+e}else pa=1<<l|a<<r|n,fa=e}function dc(e){e.return!==null&&(dn(e,1),cp(e,1,0))}function cc(e){for(;e===Jo;)Jo=er[--tr],er[tr]=null,ei=er[--tr],er[tr]=null;for(;e===yn;)yn=_t[--xt],_t[xt]=null,fa=_t[--xt],_t[xt]=null,pa=_t[--xt],_t[xt]=null}var ut=null,ct=null,te=!1,Ot=null;function up(e,t){var a=wt(5,null,null,0);a.elementType="DELETED",a.stateNode=t,a.return=e,t=e.deletions,t===null?(e.deletions=[a],e.flags|=16):t.push(a)}function Gm(e,t){switch(e.tag){case 5:var a=e.type;return t=t.nodeType!==1||a.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,ut=e,ct=$a(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,ut=e,ct=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(a=yn!==null?{id:pa,overflow:fa}:null,e.memoizedState={dehydrated:t,treeContext:a,retryLane:1073741824},a=wt(18,null,null,0),a.stateNode=t,a.return=e,e.child=a,ut=e,ct=null,!0):!1;default:return!1}}function Dd(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ed(e){if(te){var t=ct;if(t){var a=t;if(!Gm(e,t)){if(Dd(e))throw Error(I(418));t=$a(a.nextSibling);var n=ut;t&&Gm(e,t)?up(n,a):(e.flags=e.flags&-4097|2,te=!1,ut=e)}}else{if(Dd(e))throw Error(I(418));e.flags=e.flags&-4097|2,te=!1,ut=e}}}function Fm(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;ut=e}function Lo(e){if(e!==ut)return!1;if(!te)return Fm(e),te=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Cd(e.type,e.memoizedProps)),t&&(t=ct)){if(Dd(e))throw mp(),Error(I(418));for(;t;)up(e,t),t=$a(t.nextSibling)}if(Fm(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(I(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"){if(t===0){ct=$a(e.nextSibling);break e}t--}else a!=="$"&&a!=="$!"&&a!=="$?"||t++}e=e.nextSibling}ct=null}}else ct=ut?$a(e.stateNode.nextSibling):null;return!0}function mp(){for(var e=ct;e;)e=$a(e.nextSibling)}function gr(){ct=ut=null,te=!1}function uc(e){Ot===null?Ot=[e]:Ot.push(e)}var Cv=xa.ReactCurrentBatchConfig;function Xr(e,t,a){if(e=a.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(I(309));var n=a.stateNode}if(!n)throw Error(I(147,e));var r=n,l=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===l?t.ref:(t=function(o){var i=r.refs;o===null?delete i[l]:i[l]=o},t._stringRef=l,t)}if(typeof e!="string")throw Error(I(284));if(!a._owner)throw Error(I(290,e))}return e}function Do(e,t){throw e=Object.prototype.toString.call(t),Error(I(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function qm(e){var t=e._init;return t(e._payload)}function gp(e){function t(p,m){if(e){var f=p.deletions;f===null?(p.deletions=[m],p.flags|=16):f.push(m)}}function a(p,m){if(!e)return null;for(;m!==null;)t(p,m),m=m.sibling;return null}function n(p,m){for(p=new Map;m!==null;)m.key!==null?p.set(m.key,m):p.set(m.index,m),m=m.sibling;return p}function r(p,m){return p=Ka(p,m),p.index=0,p.sibling=null,p}function l(p,m,f){return p.index=f,e?(f=p.alternate,f!==null?(f=f.index,f<m?(p.flags|=2,m):f):(p.flags|=2,m)):(p.flags|=1048576,m)}function o(p){return e&&p.alternate===null&&(p.flags|=2),p}function i(p,m,f,y){return m===null||m.tag!==6?(m=Js(f,p.mode,y),m.return=p,m):(m=r(m,f),m.return=p,m)}function s(p,m,f,y){var _=f.type;return _===Kn?u(p,m,f.props.children,y,f.key):m!==null&&(m.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===za&&qm(_)===m.type)?(y=r(m,f.props),y.ref=Xr(p,m,f),y.return=p,y):(y=Go(f.type,f.key,f.props,null,p.mode,y),y.ref=Xr(p,m,f),y.return=p,y)}function d(p,m,f,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==f.containerInfo||m.stateNode.implementation!==f.implementation?(m=ed(f,p.mode,y),m.return=p,m):(m=r(m,f.children||[]),m.return=p,m)}function u(p,m,f,y,_){return m===null||m.tag!==7?(m=fn(f,p.mode,y,_),m.return=p,m):(m=r(m,f),m.return=p,m)}function c(p,m,f){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Js(""+m,p.mode,f),m.return=p,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case go:return f=Go(m.type,m.key,m.props,null,p.mode,f),f.ref=Xr(p,null,m),f.return=p,f;case Wn:return m=ed(m,p.mode,f),m.return=p,m;case za:var y=m._init;return c(p,y(m._payload),f)}if(nl(m)||Kr(m))return m=fn(m,p.mode,f,null),m.return=p,m;Do(p,m)}return null}function g(p,m,f,y){var _=m!==null?m.key:null;if(typeof f=="string"&&f!==""||typeof f=="number")return _!==null?null:i(p,m,""+f,y);if(typeof f=="object"&&f!==null){switch(f.$$typeof){case go:return f.key===_?s(p,m,f,y):null;case Wn:return f.key===_?d(p,m,f,y):null;case za:return _=f._init,g(p,m,_(f._payload),y)}if(nl(f)||Kr(f))return _!==null?null:u(p,m,f,y,null);Do(p,f)}return null}function h(p,m,f,y,_){if(typeof y=="string"&&y!==""||typeof y=="number")return p=p.get(f)||null,i(m,p,""+y,_);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case go:return p=p.get(y.key===null?f:y.key)||null,s(m,p,y,_);case Wn:return p=p.get(y.key===null?f:y.key)||null,d(m,p,y,_);case za:var x=y._init;return h(p,m,f,x(y._payload),_)}if(nl(y)||Kr(y))return p=p.get(f)||null,u(m,p,y,_,null);Do(m,y)}return null}function b(p,m,f,y){for(var _=null,x=null,C=m,S=m=0,D=null;C!==null&&S<f.length;S++){C.index>S?(D=C,C=null):D=C.sibling;var E=g(p,C,f[S],y);if(E===null){C===null&&(C=D);break}e&&C&&E.alternate===null&&t(p,C),m=l(E,m,S),x===null?_=E:x.sibling=E,x=E,C=D}if(S===f.length)return a(p,C),te&&dn(p,S),_;if(C===null){for(;S<f.length;S++)C=c(p,f[S],y),C!==null&&(m=l(C,m,S),x===null?_=C:x.sibling=C,x=C);return te&&dn(p,S),_}for(C=n(p,C);S<f.length;S++)D=h(C,p,S,f[S],y),D!==null&&(e&&D.alternate!==null&&C.delete(D.key===null?S:D.key),m=l(D,m,S),x===null?_=D:x.sibling=D,x=D);return e&&C.forEach(function(P){return t(p,P)}),te&&dn(p,S),_}function v(p,m,f,y){var _=Kr(f);if(typeof _!="function")throw Error(I(150));if(f=_.call(f),f==null)throw Error(I(151));for(var x=_=null,C=m,S=m=0,D=null,E=f.next();C!==null&&!E.done;S++,E=f.next()){C.index>S?(D=C,C=null):D=C.sibling;var P=g(p,C,E.value,y);if(P===null){C===null&&(C=D);break}e&&C&&P.alternate===null&&t(p,C),m=l(P,m,S),x===null?_=P:x.sibling=P,x=P,C=D}if(E.done)return a(p,C),te&&dn(p,S),_;if(C===null){for(;!E.done;S++,E=f.next())E=c(p,E.value,y),E!==null&&(m=l(E,m,S),x===null?_=E:x.sibling=E,x=E);return te&&dn(p,S),_}for(C=n(p,C);!E.done;S++,E=f.next())E=h(C,p,S,E.value,y),E!==null&&(e&&E.alternate!==null&&C.delete(E.key===null?S:E.key),m=l(E,m,S),x===null?_=E:x.sibling=E,x=E);return e&&C.forEach(function(T){return t(p,T)}),te&&dn(p,S),_}function w(p,m,f,y){if(typeof f=="object"&&f!==null&&f.type===Kn&&f.key===null&&(f=f.props.children),typeof f=="object"&&f!==null){switch(f.$$typeof){case go:e:{for(var _=f.key,x=m;x!==null;){if(x.key===_){if(_=f.type,_===Kn){if(x.tag===7){a(p,x.sibling),m=r(x,f.props.children),m.return=p,p=m;break e}}else if(x.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===za&&qm(_)===x.type){a(p,x.sibling),m=r(x,f.props),m.ref=Xr(p,x,f),m.return=p,p=m;break e}a(p,x);break}else t(p,x);x=x.sibling}f.type===Kn?(m=fn(f.props.children,p.mode,y,f.key),m.return=p,p=m):(y=Go(f.type,f.key,f.props,null,p.mode,y),y.ref=Xr(p,m,f),y.return=p,p=y)}return o(p);case Wn:e:{for(x=f.key;m!==null;){if(m.key===x)if(m.tag===4&&m.stateNode.containerInfo===f.containerInfo&&m.stateNode.implementation===f.implementation){a(p,m.sibling),m=r(m,f.children||[]),m.return=p,p=m;break e}else{a(p,m);break}else t(p,m);m=m.sibling}m=ed(f,p.mode,y),m.return=p,p=m}return o(p);case za:return x=f._init,w(p,m,x(f._payload),y)}if(nl(f))return b(p,m,f,y);if(Kr(f))return v(p,m,f,y);Do(p,f)}return typeof f=="string"&&f!==""||typeof f=="number"?(f=""+f,m!==null&&m.tag===6?(a(p,m.sibling),m=r(m,f),m.return=p,p=m):(a(p,m),m=Js(f,p.mode,y),m.return=p,p=m),o(p)):a(p,m)}return w}var pr=gp(!0),pp=gp(!1),ti=Xa(null),ai=null,ar=null,mc=null;function gc(){mc=ar=ai=null}function pc(e){var t=ti.current;ee(ti),e._currentValue=t}function Nd(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function dr(e,t){ai=e,mc=ar=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Qe=!0),e.firstContext=null)}function Ct(e){var t=e._currentValue;if(mc!==e)if(e={context:e,memoizedValue:t,next:null},ar===null){if(ai===null)throw Error(I(308));ar=e,ai.dependencies={lanes:0,firstContext:e}}else ar=ar.next=e;return t}var mn=null;function fc(e){mn===null?mn=[e]:mn.push(e)}function fp(e,t,a,n){var r=t.interleaved;return r===null?(a.next=a,fc(t)):(a.next=r.next,r.next=a),t.interleaved=a,va(e,n)}function va(e,t){e.lanes|=t;var a=e.alternate;for(a!==null&&(a.lanes|=t),a=e,e=e.return;e!==null;)e.childLanes|=t,a=e.alternate,a!==null&&(a.childLanes|=t),a=e,e=e.return;return a.tag===3?a.stateNode:null}var Ua=!1;function hc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function hp(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function ha(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Ha(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(F&2)!==0){var r=n.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),n.pending=t,va(e,a)}return r=n.interleaved,r===null?(t.next=t,fc(n)):(t.next=r.next,r.next=t),n.interleaved=t,va(e,a)}function zo(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194240)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,tc(e,a)}}function $m(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var r=null,l=null;if(a=a.firstBaseUpdate,a!==null){do{var o={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};l===null?r=l=o:l=l.next=o,a=a.next}while(a!==null);l===null?r=l=t:l=l.next=t}else r=l=t;a={baseState:n.baseState,firstBaseUpdate:r,lastBaseUpdate:l,shared:n.shared,effects:n.effects},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}function ni(e,t,a,n){var r=e.updateQueue;Ua=!1;var l=r.firstBaseUpdate,o=r.lastBaseUpdate,i=r.shared.pending;if(i!==null){r.shared.pending=null;var s=i,d=s.next;s.next=null,o===null?l=d:o.next=d,o=s;var u=e.alternate;u!==null&&(u=u.updateQueue,i=u.lastBaseUpdate,i!==o&&(i===null?u.firstBaseUpdate=d:i.next=d,u.lastBaseUpdate=s))}if(l!==null){var c=r.baseState;o=0,u=d=s=null,i=l;do{var g=i.lane,h=i.eventTime;if((n&g)===g){u!==null&&(u=u.next={eventTime:h,lane:0,tag:i.tag,payload:i.payload,callback:i.callback,next:null});e:{var b=e,v=i;switch(g=t,h=a,v.tag){case 1:if(b=v.payload,typeof b=="function"){c=b.call(h,c,g);break e}c=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=v.payload,g=typeof b=="function"?b.call(h,c,g):b,g==null)break e;c=le({},c,g);break e;case 2:Ua=!0}}i.callback!==null&&i.lane!==0&&(e.flags|=64,g=r.effects,g===null?r.effects=[i]:g.push(i))}else h={eventTime:h,lane:g,tag:i.tag,payload:i.payload,callback:i.callback,next:null},u===null?(d=u=h,s=c):u=u.next=h,o|=g;if(i=i.next,i===null){if(i=r.shared.pending,i===null)break;g=i,i=g.next,g.next=null,r.lastBaseUpdate=g,r.shared.pending=null}}while(!0);if(u===null&&(s=c),r.baseState=s,r.firstBaseUpdate=d,r.lastBaseUpdate=u,t=r.shared.interleaved,t!==null){r=t;do o|=r.lane,r=r.next;while(r!==t)}else l===null&&(r.shared.lanes=0);vn|=o,e.lanes=o,e.memoizedState=c}}function Hm(e,t,a){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var n=e[t],r=n.callback;if(r!==null){if(n.callback=null,n=a,typeof r!="function")throw Error(I(191,r));r.call(n)}}}var zl={},Jt=Xa(zl),Il=Xa(zl),Ll=Xa(zl);function gn(e){if(e===zl)throw Error(I(174));return e}function yc(e,t){switch(Y(Ll,t),Y(Il,e),Y(Jt,zl),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:cd(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=cd(t,e)}ee(Jt),Y(Jt,t)}function fr(){ee(Jt),ee(Il),ee(Ll)}function yp(e){gn(Ll.current);var t=gn(Jt.current),a=cd(t,e.type);t!==a&&(Y(Il,e),Y(Jt,a))}function bc(e){Il.current===e&&(ee(Jt),ee(Il))}var ne=Xa(0);function ri(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ws=[];function vc(){for(var e=0;e<Ws.length;e++)Ws[e]._workInProgressVersionPrimary=null;Ws.length=0}var Uo=xa.ReactCurrentDispatcher,Ks=xa.ReactCurrentBatchConfig,bn=0,re=null,ve=null,Ce=null,li=!1,ul=!1,Dl=0,Sv=0;function Te(){throw Error(I(321))}function _c(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Gt(e[a],t[a]))return!1;return!0}function xc(e,t,a,n,r,l){if(bn=l,re=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Uo.current=e===null||e.memoizedState===null?Ev:Nv,e=a(n,r),ul){l=0;do{if(ul=!1,Dl=0,25<=l)throw Error(I(301));l+=1,Ce=ve=null,t.updateQueue=null,Uo.current=Mv,e=a(n,r)}while(ul)}if(Uo.current=oi,t=ve!==null&&ve.next!==null,bn=0,Ce=ve=re=null,li=!1,t)throw Error(I(300));return e}function wc(){var e=Dl!==0;return Dl=0,e}function Yt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ce===null?re.memoizedState=Ce=e:Ce=Ce.next=e,Ce}function St(){if(ve===null){var e=re.alternate;e=e!==null?e.memoizedState:null}else e=ve.next;var t=Ce===null?re.memoizedState:Ce.next;if(t!==null)Ce=t,ve=e;else{if(e===null)throw Error(I(310));ve=e,e={memoizedState:ve.memoizedState,baseState:ve.baseState,baseQueue:ve.baseQueue,queue:ve.queue,next:null},Ce===null?re.memoizedState=Ce=e:Ce=Ce.next=e}return Ce}function El(e,t){return typeof t=="function"?t(e):t}function Zs(e){var t=St(),a=t.queue;if(a===null)throw Error(I(311));a.lastRenderedReducer=e;var n=ve,r=n.baseQueue,l=a.pending;if(l!==null){if(r!==null){var o=r.next;r.next=l.next,l.next=o}n.baseQueue=r=l,a.pending=null}if(r!==null){l=r.next,n=n.baseState;var i=o=null,s=null,d=l;do{var u=d.lane;if((bn&u)===u)s!==null&&(s=s.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),n=d.hasEagerState?d.eagerState:e(n,d.action);else{var c={lane:u,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};s===null?(i=s=c,o=n):s=s.next=c,re.lanes|=u,vn|=u}d=d.next}while(d!==null&&d!==l);s===null?o=n:s.next=i,Gt(n,t.memoizedState)||(Qe=!0),t.memoizedState=n,t.baseState=o,t.baseQueue=s,a.lastRenderedState=n}if(e=a.interleaved,e!==null){r=e;do l=r.lane,re.lanes|=l,vn|=l,r=r.next;while(r!==e)}else r===null&&(a.lanes=0);return[t.memoizedState,a.dispatch]}function Ys(e){var t=St(),a=t.queue;if(a===null)throw Error(I(311));a.lastRenderedReducer=e;var n=a.dispatch,r=a.pending,l=t.memoizedState;if(r!==null){a.pending=null;var o=r=r.next;do l=e(l,o.action),o=o.next;while(o!==r);Gt(l,t.memoizedState)||(Qe=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),a.lastRenderedState=l}return[l,n]}function bp(){}function vp(e,t){var a=re,n=St(),r=t(),l=!Gt(n.memoizedState,r);if(l&&(n.memoizedState=r,Qe=!0),n=n.queue,kc(wp.bind(null,a,n,e),[e]),n.getSnapshot!==t||l||Ce!==null&&Ce.memoizedState.tag&1){if(a.flags|=2048,Nl(9,xp.bind(null,a,n,r,t),void 0,null),Se===null)throw Error(I(349));(bn&30)!==0||_p(a,t,r)}return r}function _p(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=re.updateQueue,t===null?(t={lastEffect:null,stores:null},re.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function xp(e,t,a,n){t.value=a,t.getSnapshot=n,kp(t)&&Cp(e)}function wp(e,t,a){return a(function(){kp(t)&&Cp(e)})}function kp(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Gt(e,a)}catch{return!0}}function Cp(e){var t=va(e,1);t!==null&&Bt(t,e,1,-1)}function Vm(e){var t=Yt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:El,lastRenderedState:e},t.queue=e,e=e.dispatch=Dv.bind(null,re,e),[t.memoizedState,e]}function Nl(e,t,a,n){return e={tag:e,create:t,destroy:a,deps:n,next:null},t=re.updateQueue,t===null?(t={lastEffect:null,stores:null},re.updateQueue=t,t.lastEffect=e.next=e):(a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e)),e}function Sp(){return St().memoizedState}function Ao(e,t,a,n){var r=Yt();re.flags|=e,r.memoizedState=Nl(1|t,a,void 0,n===void 0?null:n)}function bi(e,t,a,n){var r=St();n=n===void 0?null:n;var l=void 0;if(ve!==null){var o=ve.memoizedState;if(l=o.destroy,n!==null&&_c(n,o.deps)){r.memoizedState=Nl(t,a,l,n);return}}re.flags|=e,r.memoizedState=Nl(1|t,a,l,n)}function Wm(e,t){return Ao(8390656,8,e,t)}function kc(e,t){return bi(2048,8,e,t)}function Ip(e,t){return bi(4,2,e,t)}function Lp(e,t){return bi(4,4,e,t)}function Dp(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ep(e,t,a){return a=a!=null?a.concat([e]):null,bi(4,4,Dp.bind(null,t,e),a)}function Cc(){}function Np(e,t){var a=St();t=t===void 0?null:t;var n=a.memoizedState;return n!==null&&t!==null&&_c(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function Mp(e,t){var a=St();t=t===void 0?null:t;var n=a.memoizedState;return n!==null&&t!==null&&_c(t,n[1])?n[0]:(e=e(),a.memoizedState=[e,t],e)}function Pp(e,t,a){return(bn&21)===0?(e.baseState&&(e.baseState=!1,Qe=!0),e.memoizedState=a):(Gt(a,t)||(a=Ag(),re.lanes|=a,vn|=a,e.baseState=!0),t)}function Iv(e,t){var a=V;V=a!==0&&4>a?a:4,e(!0);var n=Ks.transition;Ks.transition={};try{e(!1),t()}finally{V=a,Ks.transition=n}}function Rp(){return St().memoizedState}function Lv(e,t,a){var n=Wa(e);if(a={lane:n,action:a,hasEagerState:!1,eagerState:null,next:null},Tp(e))zp(t,a);else if(a=fp(e,t,a,n),a!==null){var r=He();Bt(a,e,n,r),Up(a,t,n)}}function Dv(e,t,a){var n=Wa(e),r={lane:n,action:a,hasEagerState:!1,eagerState:null,next:null};if(Tp(e))zp(t,r);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var o=t.lastRenderedState,i=l(o,a);if(r.hasEagerState=!0,r.eagerState=i,Gt(i,o)){var s=t.interleaved;s===null?(r.next=r,fc(t)):(r.next=s.next,s.next=r),t.interleaved=r;return}}catch{}a=fp(e,t,r,n),a!==null&&(r=He(),Bt(a,e,n,r),Up(a,t,n))}}function Tp(e){var t=e.alternate;return e===re||t!==null&&t===re}function zp(e,t){ul=li=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Up(e,t,a){if((a&4194240)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,tc(e,a)}}var oi={readContext:Ct,useCallback:Te,useContext:Te,useEffect:Te,useImperativeHandle:Te,useInsertionEffect:Te,useLayoutEffect:Te,useMemo:Te,useReducer:Te,useRef:Te,useState:Te,useDebugValue:Te,useDeferredValue:Te,useTransition:Te,useMutableSource:Te,useSyncExternalStore:Te,useId:Te,unstable_isNewReconciler:!1},Ev={readContext:Ct,useCallback:function(e,t){return Yt().memoizedState=[e,t===void 0?null:t],e},useContext:Ct,useEffect:Wm,useImperativeHandle:function(e,t,a){return a=a!=null?a.concat([e]):null,Ao(4194308,4,Dp.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Ao(4194308,4,e,t)},useInsertionEffect:function(e,t){return Ao(4,2,e,t)},useMemo:function(e,t){var a=Yt();return t=t===void 0?null:t,e=e(),a.memoizedState=[e,t],e},useReducer:function(e,t,a){var n=Yt();return t=a!==void 0?a(t):t,n.memoizedState=n.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},n.queue=e,e=e.dispatch=Lv.bind(null,re,e),[n.memoizedState,e]},useRef:function(e){var t=Yt();return e={current:e},t.memoizedState=e},useState:Vm,useDebugValue:Cc,useDeferredValue:function(e){return Yt().memoizedState=e},useTransition:function(){var e=Vm(!1),t=e[0];return e=Iv.bind(null,e[1]),Yt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,a){var n=re,r=Yt();if(te){if(a===void 0)throw Error(I(407));a=a()}else{if(a=t(),Se===null)throw Error(I(349));(bn&30)!==0||_p(n,t,a)}r.memoizedState=a;var l={value:a,getSnapshot:t};return r.queue=l,Wm(wp.bind(null,n,l,e),[e]),n.flags|=2048,Nl(9,xp.bind(null,n,l,a,t),void 0,null),a},useId:function(){var e=Yt(),t=Se.identifierPrefix;if(te){var a=fa,n=pa;a=(n&~(1<<32-jt(n)-1)).toString(32)+a,t=":"+t+"R"+a,a=Dl++,0<a&&(t+="H"+a.toString(32)),t+=":"}else a=Sv++,t=":"+t+"r"+a.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Nv={readContext:Ct,useCallback:Np,useContext:Ct,useEffect:kc,useImperativeHandle:Ep,useInsertionEffect:Ip,useLayoutEffect:Lp,useMemo:Mp,useReducer:Zs,useRef:Sp,useState:function(){return Zs(El)},useDebugValue:Cc,useDeferredValue:function(e){var t=St();return Pp(t,ve.memoizedState,e)},useTransition:function(){var e=Zs(El)[0],t=St().memoizedState;return[e,t]},useMutableSource:bp,useSyncExternalStore:vp,useId:Rp,unstable_isNewReconciler:!1},Mv={readContext:Ct,useCallback:Np,useContext:Ct,useEffect:kc,useImperativeHandle:Ep,useInsertionEffect:Ip,useLayoutEffect:Lp,useMemo:Mp,useReducer:Ys,useRef:Sp,useState:function(){return Ys(El)},useDebugValue:Cc,useDeferredValue:function(e){var t=St();return ve===null?t.memoizedState=e:Pp(t,ve.memoizedState,e)},useTransition:function(){var e=Ys(El)[0],t=St().memoizedState;return[e,t]},useMutableSource:bp,useSyncExternalStore:vp,useId:Rp,unstable_isNewReconciler:!1};function Ut(e,t){if(e&&e.defaultProps){t=le({},t),e=e.defaultProps;for(var a in e)t[a]===void 0&&(t[a]=e[a]);return t}return t}function Md(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:le({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var vi={isMounted:function(e){return(e=e._reactInternals)?wn(e)===e:!1},enqueueSetState:function(e,t,a){e=e._reactInternals;var n=He(),r=Wa(e),l=ha(n,r);l.payload=t,a!=null&&(l.callback=a),t=Ha(e,l,r),t!==null&&(Bt(t,e,r,n),zo(t,e,r))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=He(),r=Wa(e),l=ha(n,r);l.tag=1,l.payload=t,a!=null&&(l.callback=a),t=Ha(e,l,r),t!==null&&(Bt(t,e,r,n),zo(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=He(),n=Wa(e),r=ha(a,n);r.tag=2,t!=null&&(r.callback=t),t=Ha(e,r,n),t!==null&&(Bt(t,e,n,a),zo(t,e,n))}};function Km(e,t,a,n,r,l,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,l,o):t.prototype&&t.prototype.isPureReactComponent?!wl(a,n)||!wl(r,l):!0}function Ap(e,t,a){var n=!1,r=Ya,l=t.contextType;return typeof l=="object"&&l!==null?l=Ct(l):(r=Je(t)?hn:Ae.current,n=t.contextTypes,l=(n=n!=null)?mr(e,r):Ya),t=new t(a,l),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=vi,e.stateNode=t,t._reactInternals=e,n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=r,e.__reactInternalMemoizedMaskedChildContext=l),t}function Zm(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&vi.enqueueReplaceState(t,t.state,null)}function Pd(e,t,a,n){var r=e.stateNode;r.props=a,r.state=e.memoizedState,r.refs={},hc(e);var l=t.contextType;typeof l=="object"&&l!==null?r.context=Ct(l):(l=Je(t)?hn:Ae.current,r.context=mr(e,l)),r.state=e.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&(Md(e,t,l,a),r.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(t=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),t!==r.state&&vi.enqueueReplaceState(r,r.state,null),ni(e,a,r,n),r.state=e.memoizedState),typeof r.componentDidMount=="function"&&(e.flags|=4194308)}function hr(e,t){try{var a="",n=t;do a+=i0(n),n=n.return;while(n);var r=a}catch(l){r=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:t,stack:r,digest:null}}function Qs(e,t,a){return{value:e,source:null,stack:a??null,digest:t??null}}function Rd(e,t){try{console.error(t.value)}catch(a){setTimeout(function(){throw a})}}var Pv=typeof WeakMap=="function"?WeakMap:Map;function Op(e,t,a){a=ha(-1,a),a.tag=3,a.payload={element:null};var n=t.value;return a.callback=function(){si||(si=!0,qd=n),Rd(e,t)},a}function jp(e,t,a){a=ha(-1,a),a.tag=3;var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var r=t.value;a.payload=function(){return n(r)},a.callback=function(){Rd(e,t)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(a.callback=function(){Rd(e,t),typeof n!="function"&&(Va===null?Va=new Set([this]):Va.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),a}function Ym(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new Pv;var r=new Set;n.set(t,r)}else r=n.get(t),r===void 0&&(r=new Set,n.set(t,r));r.has(a)||(r.add(a),e=Vv.bind(null,e,t,a),t.then(e,e))}function Qm(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Xm(e,t,a,n,r){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(t=ha(-1,1),t.tag=2,Ha(a,t,1))),a.lanes|=1),e):(e.flags|=65536,e.lanes=r,e)}var Rv=xa.ReactCurrentOwner,Qe=!1;function $e(e,t,a,n){t.child=e===null?pp(t,null,a,n):pr(t,e.child,a,n)}function Jm(e,t,a,n,r){a=a.render;var l=t.ref;return dr(t,r),n=xc(e,t,a,n,l,r),a=wc(),e!==null&&!Qe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,_a(e,t,r)):(te&&a&&dc(t),t.flags|=1,$e(e,t,n,r),t.child)}function eg(e,t,a,n,r){if(e===null){var l=a.type;return typeof l=="function"&&!Pc(l)&&l.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(t.tag=15,t.type=l,Bp(e,t,l,n,r)):(e=Go(a.type,null,n,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,(e.lanes&r)===0){var o=l.memoizedProps;if(a=a.compare,a=a!==null?a:wl,a(o,n)&&e.ref===t.ref)return _a(e,t,r)}return t.flags|=1,e=Ka(l,n),e.ref=t.ref,e.return=t,t.child=e}function Bp(e,t,a,n,r){if(e!==null){var l=e.memoizedProps;if(wl(l,n)&&e.ref===t.ref)if(Qe=!1,t.pendingProps=n=l,(e.lanes&r)!==0)(e.flags&131072)!==0&&(Qe=!0);else return t.lanes=e.lanes,_a(e,t,r)}return Td(e,t,a,n,r)}function Gp(e,t,a){var n=t.pendingProps,r=n.children,l=e!==null?e.memoizedState:null;if(n.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Y(rr,dt),dt|=a;else{if((a&1073741824)===0)return e=l!==null?l.baseLanes|a:a,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Y(rr,dt),dt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=l!==null?l.baseLanes:a,Y(rr,dt),dt|=n}else l!==null?(n=l.baseLanes|a,t.memoizedState=null):n=a,Y(rr,dt),dt|=n;return $e(e,t,r,a),t.child}function Fp(e,t){var a=t.ref;(e===null&&a!==null||e!==null&&e.ref!==a)&&(t.flags|=512,t.flags|=2097152)}function Td(e,t,a,n,r){var l=Je(a)?hn:Ae.current;return l=mr(t,l),dr(t,r),a=xc(e,t,a,n,l,r),n=wc(),e!==null&&!Qe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,_a(e,t,r)):(te&&n&&dc(t),t.flags|=1,$e(e,t,a,r),t.child)}function tg(e,t,a,n,r){if(Je(a)){var l=!0;Xo(t)}else l=!1;if(dr(t,r),t.stateNode===null)Oo(e,t),Ap(t,a,n),Pd(t,a,n,r),n=!0;else if(e===null){var o=t.stateNode,i=t.memoizedProps;o.props=i;var s=o.context,d=a.contextType;typeof d=="object"&&d!==null?d=Ct(d):(d=Je(a)?hn:Ae.current,d=mr(t,d));var u=a.getDerivedStateFromProps,c=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";c||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==n||s!==d)&&Zm(t,o,n,d),Ua=!1;var g=t.memoizedState;o.state=g,ni(t,n,o,r),s=t.memoizedState,i!==n||g!==s||Xe.current||Ua?(typeof u=="function"&&(Md(t,a,u,n),s=t.memoizedState),(i=Ua||Km(t,a,i,n,g,s,d))?(c||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=s),o.props=n,o.state=s,o.context=d,n=i):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{o=t.stateNode,hp(e,t),i=t.memoizedProps,d=t.type===t.elementType?i:Ut(t.type,i),o.props=d,c=t.pendingProps,g=o.context,s=a.contextType,typeof s=="object"&&s!==null?s=Ct(s):(s=Je(a)?hn:Ae.current,s=mr(t,s));var h=a.getDerivedStateFromProps;(u=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==c||g!==s)&&Zm(t,o,n,s),Ua=!1,g=t.memoizedState,o.state=g,ni(t,n,o,r);var b=t.memoizedState;i!==c||g!==b||Xe.current||Ua?(typeof h=="function"&&(Md(t,a,h,n),b=t.memoizedState),(d=Ua||Km(t,a,d,n,g,b,s)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(n,b,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(n,b,s)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=b),o.props=n,o.state=b,o.context=s,n=d):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),n=!1)}return zd(e,t,a,n,l,r)}function zd(e,t,a,n,r,l){Fp(e,t);var o=(t.flags&128)!==0;if(!n&&!o)return r&&Bm(t,a,!1),_a(e,t,l);n=t.stateNode,Rv.current=t;var i=o&&typeof a.getDerivedStateFromError!="function"?null:n.render();return t.flags|=1,e!==null&&o?(t.child=pr(t,e.child,null,l),t.child=pr(t,null,i,l)):$e(e,t,i,l),t.memoizedState=n.state,r&&Bm(t,a,!0),t.child}function qp(e){var t=e.stateNode;t.pendingContext?jm(e,t.pendingContext,t.pendingContext!==t.context):t.context&&jm(e,t.context,!1),yc(e,t.containerInfo)}function ag(e,t,a,n,r){return gr(),uc(r),t.flags|=256,$e(e,t,a,n),t.child}var Ud={dehydrated:null,treeContext:null,retryLane:0};function Ad(e){return{baseLanes:e,cachePool:null,transitions:null}}function $p(e,t,a){var n=t.pendingProps,r=ne.current,l=!1,o=(t.flags&128)!==0,i;if((i=o)||(i=e!==null&&e.memoizedState===null?!1:(r&2)!==0),i?(l=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(r|=1),Y(ne,r&1),e===null)return Ed(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(o=n.children,e=n.fallback,l?(n=t.mode,l=t.child,o={mode:"hidden",children:o},(n&1)===0&&l!==null?(l.childLanes=0,l.pendingProps=o):l=wi(o,n,0,null),e=fn(e,n,a,null),l.return=t,e.return=t,l.sibling=e,t.child=l,t.child.memoizedState=Ad(a),t.memoizedState=Ud,e):Sc(t,o));if(r=e.memoizedState,r!==null&&(i=r.dehydrated,i!==null))return Tv(e,t,o,n,i,r,a);if(l){l=n.fallback,o=t.mode,r=e.child,i=r.sibling;var s={mode:"hidden",children:n.children};return(o&1)===0&&t.child!==r?(n=t.child,n.childLanes=0,n.pendingProps=s,t.deletions=null):(n=Ka(r,s),n.subtreeFlags=r.subtreeFlags&14680064),i!==null?l=Ka(i,l):(l=fn(l,o,a,null),l.flags|=2),l.return=t,n.return=t,n.sibling=l,t.child=n,n=l,l=t.child,o=e.child.memoizedState,o=o===null?Ad(a):{baseLanes:o.baseLanes|a,cachePool:null,transitions:o.transitions},l.memoizedState=o,l.childLanes=e.childLanes&~a,t.memoizedState=Ud,n}return l=e.child,e=l.sibling,n=Ka(l,{mode:"visible",children:n.children}),(t.mode&1)===0&&(n.lanes=a),n.return=t,n.sibling=null,e!==null&&(a=t.deletions,a===null?(t.deletions=[e],t.flags|=16):a.push(e)),t.child=n,t.memoizedState=null,n}function Sc(e,t){return t=wi({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Eo(e,t,a,n){return n!==null&&uc(n),pr(t,e.child,null,a),e=Sc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Tv(e,t,a,n,r,l,o){if(a)return t.flags&256?(t.flags&=-257,n=Qs(Error(I(422))),Eo(e,t,o,n)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(l=n.fallback,r=t.mode,n=wi({mode:"visible",children:n.children},r,0,null),l=fn(l,r,o,null),l.flags|=2,n.return=t,l.return=t,n.sibling=l,t.child=n,(t.mode&1)!==0&&pr(t,e.child,null,o),t.child.memoizedState=Ad(o),t.memoizedState=Ud,l);if((t.mode&1)===0)return Eo(e,t,o,null);if(r.data==="$!"){if(n=r.nextSibling&&r.nextSibling.dataset,n)var i=n.dgst;return n=i,l=Error(I(419)),n=Qs(l,n,void 0),Eo(e,t,o,n)}if(i=(o&e.childLanes)!==0,Qe||i){if(n=Se,n!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=(r&(n.suspendedLanes|o))!==0?0:r,r!==0&&r!==l.retryLane&&(l.retryLane=r,va(e,r),Bt(n,e,r,-1))}return Mc(),n=Qs(Error(I(421))),Eo(e,t,o,n)}return r.data==="$?"?(t.flags|=128,t.child=e.child,t=Wv.bind(null,e),r._reactRetry=t,null):(e=l.treeContext,ct=$a(r.nextSibling),ut=t,te=!0,Ot=null,e!==null&&(_t[xt++]=pa,_t[xt++]=fa,_t[xt++]=yn,pa=e.id,fa=e.overflow,yn=t),t=Sc(t,n.children),t.flags|=4096,t)}function ng(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Nd(e.return,t,a)}function Xs(e,t,a,n,r){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:r}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=n,l.tail=a,l.tailMode=r)}function Hp(e,t,a){var n=t.pendingProps,r=n.revealOrder,l=n.tail;if($e(e,t,n.children,a),n=ne.current,(n&2)!==0)n=n&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ng(e,a,t);else if(e.tag===19)ng(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}if(Y(ne,n),(t.mode&1)===0)t.memoizedState=null;else switch(r){case"forwards":for(a=t.child,r=null;a!==null;)e=a.alternate,e!==null&&ri(e)===null&&(r=a),a=a.sibling;a=r,a===null?(r=t.child,t.child=null):(r=a.sibling,a.sibling=null),Xs(t,!1,r,a,l);break;case"backwards":for(a=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&ri(e)===null){t.child=r;break}e=r.sibling,r.sibling=a,a=r,r=e}Xs(t,!0,a,null,l);break;case"together":Xs(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Oo(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function _a(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),vn|=t.lanes,(a&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(I(153));if(t.child!==null){for(e=t.child,a=Ka(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Ka(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function zv(e,t,a){switch(t.tag){case 3:qp(t),gr();break;case 5:yp(t);break;case 1:Je(t.type)&&Xo(t);break;case 4:yc(t,t.stateNode.containerInfo);break;case 10:var n=t.type._context,r=t.memoizedProps.value;Y(ti,n._currentValue),n._currentValue=r;break;case 13:if(n=t.memoizedState,n!==null)return n.dehydrated!==null?(Y(ne,ne.current&1),t.flags|=128,null):(a&t.child.childLanes)!==0?$p(e,t,a):(Y(ne,ne.current&1),e=_a(e,t,a),e!==null?e.sibling:null);Y(ne,ne.current&1);break;case 19:if(n=(a&t.childLanes)!==0,(e.flags&128)!==0){if(n)return Hp(e,t,a);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Y(ne,ne.current),n)break;return null;case 22:case 23:return t.lanes=0,Gp(e,t,a)}return _a(e,t,a)}var Vp,Od,Wp,Kp;Vp=function(e,t){for(var a=t.child;a!==null;){if(a.tag===5||a.tag===6)e.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===t)break;for(;a.sibling===null;){if(a.return===null||a.return===t)return;a=a.return}a.sibling.return=a.return,a=a.sibling}};Od=function(){};Wp=function(e,t,a,n){var r=e.memoizedProps;if(r!==n){e=t.stateNode,gn(Jt.current);var l=null;switch(a){case"input":r=od(e,r),n=od(e,n),l=[];break;case"select":r=le({},r,{value:void 0}),n=le({},n,{value:void 0}),l=[];break;case"textarea":r=dd(e,r),n=dd(e,n),l=[];break;default:typeof r.onClick!="function"&&typeof n.onClick=="function"&&(e.onclick=Yo)}ud(a,n);var o;a=null;for(d in r)if(!n.hasOwnProperty(d)&&r.hasOwnProperty(d)&&r[d]!=null)if(d==="style"){var i=r[d];for(o in i)i.hasOwnProperty(o)&&(a||(a={}),a[o]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(fl.hasOwnProperty(d)?l||(l=[]):(l=l||[]).push(d,null));for(d in n){var s=n[d];if(i=r?.[d],n.hasOwnProperty(d)&&s!==i&&(s!=null||i!=null))if(d==="style")if(i){for(o in i)!i.hasOwnProperty(o)||s&&s.hasOwnProperty(o)||(a||(a={}),a[o]="");for(o in s)s.hasOwnProperty(o)&&i[o]!==s[o]&&(a||(a={}),a[o]=s[o])}else a||(l||(l=[]),l.push(d,a)),a=s;else d==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,i=i?i.__html:void 0,s!=null&&i!==s&&(l=l||[]).push(d,s)):d==="children"?typeof s!="string"&&typeof s!="number"||(l=l||[]).push(d,""+s):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(fl.hasOwnProperty(d)?(s!=null&&d==="onScroll"&&J("scroll",e),l||i===s||(l=[])):(l=l||[]).push(d,s))}a&&(l=l||[]).push("style",a);var d=l;(t.updateQueue=d)&&(t.flags|=4)}};Kp=function(e,t,a,n){a!==n&&(t.flags|=4)};function Jr(e,t){if(!te)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function ze(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var r=e.child;r!==null;)a|=r.lanes|r.childLanes,n|=r.subtreeFlags&14680064,n|=r.flags&14680064,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)a|=r.lanes|r.childLanes,n|=r.subtreeFlags,n|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function Uv(e,t,a){var n=t.pendingProps;switch(cc(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ze(t),null;case 1:return Je(t.type)&&Qo(),ze(t),null;case 3:return n=t.stateNode,fr(),ee(Xe),ee(Ae),vc(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Lo(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Ot!==null&&(Vd(Ot),Ot=null))),Od(e,t),ze(t),null;case 5:bc(t);var r=gn(Ll.current);if(a=t.type,e!==null&&t.stateNode!=null)Wp(e,t,a,n,r),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!n){if(t.stateNode===null)throw Error(I(166));return ze(t),null}if(e=gn(Jt.current),Lo(t)){n=t.stateNode,a=t.type;var l=t.memoizedProps;switch(n[Qt]=t,n[Sl]=l,e=(t.mode&1)!==0,a){case"dialog":J("cancel",n),J("close",n);break;case"iframe":case"object":case"embed":J("load",n);break;case"video":case"audio":for(r=0;r<ll.length;r++)J(ll[r],n);break;case"source":J("error",n);break;case"img":case"image":case"link":J("error",n),J("load",n);break;case"details":J("toggle",n);break;case"input":um(n,l),J("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!l.multiple},J("invalid",n);break;case"textarea":gm(n,l),J("invalid",n)}ud(a,l),r=null;for(var o in l)if(l.hasOwnProperty(o)){var i=l[o];o==="children"?typeof i=="string"?n.textContent!==i&&(l.suppressHydrationWarning!==!0&&Io(n.textContent,i,e),r=["children",i]):typeof i=="number"&&n.textContent!==""+i&&(l.suppressHydrationWarning!==!0&&Io(n.textContent,i,e),r=["children",""+i]):fl.hasOwnProperty(o)&&i!=null&&o==="onScroll"&&J("scroll",n)}switch(a){case"input":po(n),mm(n,l,!0);break;case"textarea":po(n),pm(n);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(n.onclick=Yo)}n=r,t.updateQueue=n,n!==null&&(t.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=wg(a)),e==="http://www.w3.org/1999/xhtml"?a==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof n.is=="string"?e=o.createElement(a,{is:n.is}):(e=o.createElement(a),a==="select"&&(o=e,n.multiple?o.multiple=!0:n.size&&(o.size=n.size))):e=o.createElementNS(e,a),e[Qt]=t,e[Sl]=n,Vp(e,t,!1,!1),t.stateNode=e;e:{switch(o=md(a,n),a){case"dialog":J("cancel",e),J("close",e),r=n;break;case"iframe":case"object":case"embed":J("load",e),r=n;break;case"video":case"audio":for(r=0;r<ll.length;r++)J(ll[r],e);r=n;break;case"source":J("error",e),r=n;break;case"img":case"image":case"link":J("error",e),J("load",e),r=n;break;case"details":J("toggle",e),r=n;break;case"input":um(e,n),r=od(e,n),J("invalid",e);break;case"option":r=n;break;case"select":e._wrapperState={wasMultiple:!!n.multiple},r=le({},n,{value:void 0}),J("invalid",e);break;case"textarea":gm(e,n),r=dd(e,n),J("invalid",e);break;default:r=n}ud(a,r),i=r;for(l in i)if(i.hasOwnProperty(l)){var s=i[l];l==="style"?Sg(e,s):l==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&kg(e,s)):l==="children"?typeof s=="string"?(a!=="textarea"||s!=="")&&hl(e,s):typeof s=="number"&&hl(e,""+s):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(fl.hasOwnProperty(l)?s!=null&&l==="onScroll"&&J("scroll",e):s!=null&&Zd(e,l,s,o))}switch(a){case"input":po(e),mm(e,n,!1);break;case"textarea":po(e),pm(e);break;case"option":n.value!=null&&e.setAttribute("value",""+Za(n.value));break;case"select":e.multiple=!!n.multiple,l=n.value,l!=null?lr(e,!!n.multiple,l,!1):n.defaultValue!=null&&lr(e,!!n.multiple,n.defaultValue,!0);break;default:typeof r.onClick=="function"&&(e.onclick=Yo)}switch(a){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ze(t),null;case 6:if(e&&t.stateNode!=null)Kp(e,t,e.memoizedProps,n);else{if(typeof n!="string"&&t.stateNode===null)throw Error(I(166));if(a=gn(Ll.current),gn(Jt.current),Lo(t)){if(n=t.stateNode,a=t.memoizedProps,n[Qt]=t,(l=n.nodeValue!==a)&&(e=ut,e!==null))switch(e.tag){case 3:Io(n.nodeValue,a,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Io(n.nodeValue,a,(e.mode&1)!==0)}l&&(t.flags|=4)}else n=(a.nodeType===9?a:a.ownerDocument).createTextNode(n),n[Qt]=t,t.stateNode=n}return ze(t),null;case 13:if(ee(ne),n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(te&&ct!==null&&(t.mode&1)!==0&&(t.flags&128)===0)mp(),gr(),t.flags|=98560,l=!1;else if(l=Lo(t),n!==null&&n.dehydrated!==null){if(e===null){if(!l)throw Error(I(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(I(317));l[Qt]=t}else gr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;ze(t),l=!1}else Ot!==null&&(Vd(Ot),Ot=null),l=!0;if(!l)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=a,t):(n=n!==null,n!==(e!==null&&e.memoizedState!==null)&&n&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(ne.current&1)!==0?_e===0&&(_e=3):Mc())),t.updateQueue!==null&&(t.flags|=4),ze(t),null);case 4:return fr(),Od(e,t),e===null&&kl(t.stateNode.containerInfo),ze(t),null;case 10:return pc(t.type._context),ze(t),null;case 17:return Je(t.type)&&Qo(),ze(t),null;case 19:if(ee(ne),l=t.memoizedState,l===null)return ze(t),null;if(n=(t.flags&128)!==0,o=l.rendering,o===null)if(n)Jr(l,!1);else{if(_e!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=ri(e),o!==null){for(t.flags|=128,Jr(l,!1),n=o.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),t.subtreeFlags=0,n=a,a=t.child;a!==null;)l=a,e=n,l.flags&=14680066,o=l.alternate,o===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=o.childLanes,l.lanes=o.lanes,l.child=o.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=o.memoizedProps,l.memoizedState=o.memoizedState,l.updateQueue=o.updateQueue,l.type=o.type,e=o.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),a=a.sibling;return Y(ne,ne.current&1|2),t.child}e=e.sibling}l.tail!==null&&ce()>yr&&(t.flags|=128,n=!0,Jr(l,!1),t.lanes=4194304)}else{if(!n)if(e=ri(o),e!==null){if(t.flags|=128,n=!0,a=e.updateQueue,a!==null&&(t.updateQueue=a,t.flags|=4),Jr(l,!0),l.tail===null&&l.tailMode==="hidden"&&!o.alternate&&!te)return ze(t),null}else 2*ce()-l.renderingStartTime>yr&&a!==1073741824&&(t.flags|=128,n=!0,Jr(l,!1),t.lanes=4194304);l.isBackwards?(o.sibling=t.child,t.child=o):(a=l.last,a!==null?a.sibling=o:t.child=o,l.last=o)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=ce(),t.sibling=null,a=ne.current,Y(ne,n?a&1|2:a&1),t):(ze(t),null);case 22:case 23:return Nc(),n=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==n&&(t.flags|=8192),n&&(t.mode&1)!==0?(dt&1073741824)!==0&&(ze(t),t.subtreeFlags&6&&(t.flags|=8192)):ze(t),null;case 24:return null;case 25:return null}throw Error(I(156,t.tag))}function Av(e,t){switch(cc(t),t.tag){case 1:return Je(t.type)&&Qo(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return fr(),ee(Xe),ee(Ae),vc(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return bc(t),null;case 13:if(ee(ne),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(I(340));gr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ee(ne),null;case 4:return fr(),null;case 10:return pc(t.type._context),null;case 22:case 23:return Nc(),null;case 24:return null;default:return null}}var No=!1,Ue=!1,Ov=typeof WeakSet=="function"?WeakSet:Set,N=null;function nr(e,t){var a=e.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(n){se(e,t,n)}else a.current=null}function jd(e,t,a){try{a()}catch(n){se(e,t,n)}}var rg=!1;function jv(e,t){if(wd=Wo,e=Jg(),sc(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var r=n.anchorOffset,l=n.focusNode;n=n.focusOffset;try{a.nodeType,l.nodeType}catch{a=null;break e}var o=0,i=-1,s=-1,d=0,u=0,c=e,g=null;t:for(;;){for(var h;c!==a||r!==0&&c.nodeType!==3||(i=o+r),c!==l||n!==0&&c.nodeType!==3||(s=o+n),c.nodeType===3&&(o+=c.nodeValue.length),(h=c.firstChild)!==null;)g=c,c=h;for(;;){if(c===e)break t;if(g===a&&++d===r&&(i=o),g===l&&++u===n&&(s=o),(h=c.nextSibling)!==null)break;c=g,g=c.parentNode}c=h}a=i===-1||s===-1?null:{start:i,end:s}}else a=null}a=a||{start:0,end:0}}else a=null;for(kd={focusedElem:e,selectionRange:a},Wo=!1,N=t;N!==null;)if(t=N,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,N=e;else for(;N!==null;){t=N;try{var b=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(b!==null){var v=b.memoizedProps,w=b.memoizedState,p=t.stateNode,m=p.getSnapshotBeforeUpdate(t.elementType===t.type?v:Ut(t.type,v),w);p.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var f=t.stateNode.containerInfo;f.nodeType===1?f.textContent="":f.nodeType===9&&f.documentElement&&f.removeChild(f.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(I(163))}}catch(y){se(t,t.return,y)}if(e=t.sibling,e!==null){e.return=t.return,N=e;break}N=t.return}return b=rg,rg=!1,b}function ml(e,t,a){var n=t.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var r=n=n.next;do{if((r.tag&e)===e){var l=r.destroy;r.destroy=void 0,l!==void 0&&jd(t,a,l)}r=r.next}while(r!==n)}}function _i(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var a=t=t.next;do{if((a.tag&e)===e){var n=a.create;a.destroy=n()}a=a.next}while(a!==t)}}function Bd(e){var t=e.ref;if(t!==null){var a=e.stateNode;e.tag,e=a,typeof t=="function"?t(e):t.current=e}}function Zp(e){var t=e.alternate;t!==null&&(e.alternate=null,Zp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Qt],delete t[Sl],delete t[Id],delete t[xv],delete t[wv])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Yp(e){return e.tag===5||e.tag===3||e.tag===4}function lg(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Yp(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Gd(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.nodeType===8?a.parentNode.insertBefore(e,t):a.insertBefore(e,t):(a.nodeType===8?(t=a.parentNode,t.insertBefore(e,a)):(t=a,t.appendChild(e)),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Yo));else if(n!==4&&(e=e.child,e!==null))for(Gd(e,t,a),e=e.sibling;e!==null;)Gd(e,t,a),e=e.sibling}function Fd(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(n!==4&&(e=e.child,e!==null))for(Fd(e,t,a),e=e.sibling;e!==null;)Fd(e,t,a),e=e.sibling}var Ee=null,At=!1;function Ta(e,t,a){for(a=a.child;a!==null;)Qp(e,t,a),a=a.sibling}function Qp(e,t,a){if(Xt&&typeof Xt.onCommitFiberUnmount=="function")try{Xt.onCommitFiberUnmount(mi,a)}catch{}switch(a.tag){case 5:Ue||nr(a,t);case 6:var n=Ee,r=At;Ee=null,Ta(e,t,a),Ee=n,At=r,Ee!==null&&(At?(e=Ee,a=a.stateNode,e.nodeType===8?e.parentNode.removeChild(a):e.removeChild(a)):Ee.removeChild(a.stateNode));break;case 18:Ee!==null&&(At?(e=Ee,a=a.stateNode,e.nodeType===8?Hs(e.parentNode,a):e.nodeType===1&&Hs(e,a),_l(e)):Hs(Ee,a.stateNode));break;case 4:n=Ee,r=At,Ee=a.stateNode.containerInfo,At=!0,Ta(e,t,a),Ee=n,At=r;break;case 0:case 11:case 14:case 15:if(!Ue&&(n=a.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){r=n=n.next;do{var l=r,o=l.destroy;l=l.tag,o!==void 0&&((l&2)!==0||(l&4)!==0)&&jd(a,t,o),r=r.next}while(r!==n)}Ta(e,t,a);break;case 1:if(!Ue&&(nr(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=a.memoizedProps,n.state=a.memoizedState,n.componentWillUnmount()}catch(i){se(a,t,i)}Ta(e,t,a);break;case 21:Ta(e,t,a);break;case 22:a.mode&1?(Ue=(n=Ue)||a.memoizedState!==null,Ta(e,t,a),Ue=n):Ta(e,t,a);break;default:Ta(e,t,a)}}function og(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var a=e.stateNode;a===null&&(a=e.stateNode=new Ov),t.forEach(function(n){var r=Kv.bind(null,e,n);a.has(n)||(a.add(n),n.then(r,r))})}}function zt(e,t){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var r=a[n];try{var l=e,o=t,i=o;e:for(;i!==null;){switch(i.tag){case 5:Ee=i.stateNode,At=!1;break e;case 3:Ee=i.stateNode.containerInfo,At=!0;break e;case 4:Ee=i.stateNode.containerInfo,At=!0;break e}i=i.return}if(Ee===null)throw Error(I(160));Qp(l,o,r),Ee=null,At=!1;var s=r.alternate;s!==null&&(s.return=null),r.return=null}catch(d){se(r,t,d)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Xp(t,e),t=t.sibling}function Xp(e,t){var a=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(zt(t,e),Zt(e),n&4){try{ml(3,e,e.return),_i(3,e)}catch(v){se(e,e.return,v)}try{ml(5,e,e.return)}catch(v){se(e,e.return,v)}}break;case 1:zt(t,e),Zt(e),n&512&&a!==null&&nr(a,a.return);break;case 5:if(zt(t,e),Zt(e),n&512&&a!==null&&nr(a,a.return),e.flags&32){var r=e.stateNode;try{hl(r,"")}catch(v){se(e,e.return,v)}}if(n&4&&(r=e.stateNode,r!=null)){var l=e.memoizedProps,o=a!==null?a.memoizedProps:l,i=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{i==="input"&&l.type==="radio"&&l.name!=null&&_g(r,l),md(i,o);var d=md(i,l);for(o=0;o<s.length;o+=2){var u=s[o],c=s[o+1];u==="style"?Sg(r,c):u==="dangerouslySetInnerHTML"?kg(r,c):u==="children"?hl(r,c):Zd(r,u,c,d)}switch(i){case"input":id(r,l);break;case"textarea":xg(r,l);break;case"select":var g=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!l.multiple;var h=l.value;h!=null?lr(r,!!l.multiple,h,!1):g!==!!l.multiple&&(l.defaultValue!=null?lr(r,!!l.multiple,l.defaultValue,!0):lr(r,!!l.multiple,l.multiple?[]:"",!1))}r[Sl]=l}catch(v){se(e,e.return,v)}}break;case 6:if(zt(t,e),Zt(e),n&4){if(e.stateNode===null)throw Error(I(162));r=e.stateNode,l=e.memoizedProps;try{r.nodeValue=l}catch(v){se(e,e.return,v)}}break;case 3:if(zt(t,e),Zt(e),n&4&&a!==null&&a.memoizedState.isDehydrated)try{_l(t.containerInfo)}catch(v){se(e,e.return,v)}break;case 4:zt(t,e),Zt(e);break;case 13:zt(t,e),Zt(e),r=e.child,r.flags&8192&&(l=r.memoizedState!==null,r.stateNode.isHidden=l,!l||r.alternate!==null&&r.alternate.memoizedState!==null||(Dc=ce())),n&4&&og(e);break;case 22:if(u=a!==null&&a.memoizedState!==null,e.mode&1?(Ue=(d=Ue)||u,zt(t,e),Ue=d):zt(t,e),Zt(e),n&8192){if(d=e.memoizedState!==null,(e.stateNode.isHidden=d)&&!u&&(e.mode&1)!==0)for(N=e,u=e.child;u!==null;){for(c=N=u;N!==null;){switch(g=N,h=g.child,g.tag){case 0:case 11:case 14:case 15:ml(4,g,g.return);break;case 1:nr(g,g.return);var b=g.stateNode;if(typeof b.componentWillUnmount=="function"){n=g,a=g.return;try{t=n,b.props=t.memoizedProps,b.state=t.memoizedState,b.componentWillUnmount()}catch(v){se(n,a,v)}}break;case 5:nr(g,g.return);break;case 22:if(g.memoizedState!==null){sg(c);continue}}h!==null?(h.return=g,N=h):sg(c)}u=u.sibling}e:for(u=null,c=e;;){if(c.tag===5){if(u===null){u=c;try{r=c.stateNode,d?(l=r.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(i=c.stateNode,s=c.memoizedProps.style,o=s!=null&&s.hasOwnProperty("display")?s.display:null,i.style.display=Cg("display",o))}catch(v){se(e,e.return,v)}}}else if(c.tag===6){if(u===null)try{c.stateNode.nodeValue=d?"":c.memoizedProps}catch(v){se(e,e.return,v)}}else if((c.tag!==22&&c.tag!==23||c.memoizedState===null||c===e)&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===e)break e;for(;c.sibling===null;){if(c.return===null||c.return===e)break e;u===c&&(u=null),c=c.return}u===c&&(u=null),c.sibling.return=c.return,c=c.sibling}}break;case 19:zt(t,e),Zt(e),n&4&&og(e);break;case 21:break;default:zt(t,e),Zt(e)}}function Zt(e){var t=e.flags;if(t&2){try{e:{for(var a=e.return;a!==null;){if(Yp(a)){var n=a;break e}a=a.return}throw Error(I(160))}switch(n.tag){case 5:var r=n.stateNode;n.flags&32&&(hl(r,""),n.flags&=-33);var l=lg(e);Fd(e,l,r);break;case 3:case 4:var o=n.stateNode.containerInfo,i=lg(e);Gd(e,i,o);break;default:throw Error(I(161))}}catch(s){se(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Bv(e,t,a){N=e,Jp(e,t,a)}function Jp(e,t,a){for(var n=(e.mode&1)!==0;N!==null;){var r=N,l=r.child;if(r.tag===22&&n){var o=r.memoizedState!==null||No;if(!o){var i=r.alternate,s=i!==null&&i.memoizedState!==null||Ue;i=No;var d=Ue;if(No=o,(Ue=s)&&!d)for(N=r;N!==null;)o=N,s=o.child,o.tag===22&&o.memoizedState!==null?dg(r):s!==null?(s.return=o,N=s):dg(r);for(;l!==null;)N=l,Jp(l,t,a),l=l.sibling;N=r,No=i,Ue=d}ig(e,t,a)}else(r.subtreeFlags&8772)!==0&&l!==null?(l.return=r,N=l):ig(e,t,a)}}function ig(e){for(;N!==null;){var t=N;if((t.flags&8772)!==0){var a=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Ue||_i(5,t);break;case 1:var n=t.stateNode;if(t.flags&4&&!Ue)if(a===null)n.componentDidMount();else{var r=t.elementType===t.type?a.memoizedProps:Ut(t.type,a.memoizedProps);n.componentDidUpdate(r,a.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var l=t.updateQueue;l!==null&&Hm(t,l,n);break;case 3:var o=t.updateQueue;if(o!==null){if(a=null,t.child!==null)switch(t.child.tag){case 5:a=t.child.stateNode;break;case 1:a=t.child.stateNode}Hm(t,o,a)}break;case 5:var i=t.stateNode;if(a===null&&t.flags&4){a=i;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&a.focus();break;case"img":s.src&&(a.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var d=t.alternate;if(d!==null){var u=d.memoizedState;if(u!==null){var c=u.dehydrated;c!==null&&_l(c)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(I(163))}Ue||t.flags&512&&Bd(t)}catch(g){se(t,t.return,g)}}if(t===e){N=null;break}if(a=t.sibling,a!==null){a.return=t.return,N=a;break}N=t.return}}function sg(e){for(;N!==null;){var t=N;if(t===e){N=null;break}var a=t.sibling;if(a!==null){a.return=t.return,N=a;break}N=t.return}}function dg(e){for(;N!==null;){var t=N;try{switch(t.tag){case 0:case 11:case 15:var a=t.return;try{_i(4,t)}catch(s){se(t,a,s)}break;case 1:var n=t.stateNode;if(typeof n.componentDidMount=="function"){var r=t.return;try{n.componentDidMount()}catch(s){se(t,r,s)}}var l=t.return;try{Bd(t)}catch(s){se(t,l,s)}break;case 5:var o=t.return;try{Bd(t)}catch(s){se(t,o,s)}}}catch(s){se(t,t.return,s)}if(t===e){N=null;break}var i=t.sibling;if(i!==null){i.return=t.return,N=i;break}N=t.return}}var Gv=Math.ceil,ii=xa.ReactCurrentDispatcher,Ic=xa.ReactCurrentOwner,kt=xa.ReactCurrentBatchConfig,F=0,Se=null,fe=null,Ne=0,dt=0,rr=Xa(0),_e=0,Ml=null,vn=0,xi=0,Lc=0,gl=null,Ye=null,Dc=0,yr=1/0,ma=null,si=!1,qd=null,Va=null,Mo=!1,Ba=null,di=0,pl=0,$d=null,jo=-1,Bo=0;function He(){return(F&6)!==0?ce():jo!==-1?jo:jo=ce()}function Wa(e){return(e.mode&1)===0?1:(F&2)!==0&&Ne!==0?Ne&-Ne:Cv.transition!==null?(Bo===0&&(Bo=Ag()),Bo):(e=V,e!==0||(e=window.event,e=e===void 0?16:$g(e.type)),e)}function Bt(e,t,a,n){if(50<pl)throw pl=0,$d=null,Error(I(185));Pl(e,a,n),((F&2)===0||e!==Se)&&(e===Se&&((F&2)===0&&(xi|=a),_e===4&&Oa(e,Ne)),et(e,n),a===1&&F===0&&(t.mode&1)===0&&(yr=ce()+500,yi&&Ja()))}function et(e,t){var a=e.callbackNode;I0(e,t);var n=Vo(e,e===Se?Ne:0);if(n===0)a!==null&&ym(a),e.callbackNode=null,e.callbackPriority=0;else if(t=n&-n,e.callbackPriority!==t){if(a!=null&&ym(a),t===1)e.tag===0?kv(cg.bind(null,e)):dp(cg.bind(null,e)),vv(function(){(F&6)===0&&Ja()}),a=null;else{switch(Og(n)){case 1:a=ec;break;case 4:a=zg;break;case 16:a=Ho;break;case 536870912:a=Ug;break;default:a=Ho}a=sf(a,ef.bind(null,e))}e.callbackPriority=t,e.callbackNode=a}}function ef(e,t){if(jo=-1,Bo=0,(F&6)!==0)throw Error(I(327));var a=e.callbackNode;if(cr()&&e.callbackNode!==a)return null;var n=Vo(e,e===Se?Ne:0);if(n===0)return null;if((n&30)!==0||(n&e.expiredLanes)!==0||t)t=ci(e,n);else{t=n;var r=F;F|=2;var l=af();(Se!==e||Ne!==t)&&(ma=null,yr=ce()+500,pn(e,t));do try{$v();break}catch(i){tf(e,i)}while(!0);gc(),ii.current=l,F=r,fe!==null?t=0:(Se=null,Ne=0,t=_e)}if(t!==0){if(t===2&&(r=yd(e),r!==0&&(n=r,t=Hd(e,r))),t===1)throw a=Ml,pn(e,0),Oa(e,n),et(e,ce()),a;if(t===6)Oa(e,n);else{if(r=e.current.alternate,(n&30)===0&&!Fv(r)&&(t=ci(e,n),t===2&&(l=yd(e),l!==0&&(n=l,t=Hd(e,l))),t===1))throw a=Ml,pn(e,0),Oa(e,n),et(e,ce()),a;switch(e.finishedWork=r,e.finishedLanes=n,t){case 0:case 1:throw Error(I(345));case 2:cn(e,Ye,ma);break;case 3:if(Oa(e,n),(n&130023424)===n&&(t=Dc+500-ce(),10<t)){if(Vo(e,0)!==0)break;if(r=e.suspendedLanes,(r&n)!==n){He(),e.pingedLanes|=e.suspendedLanes&r;break}e.timeoutHandle=Sd(cn.bind(null,e,Ye,ma),t);break}cn(e,Ye,ma);break;case 4:if(Oa(e,n),(n&4194240)===n)break;for(t=e.eventTimes,r=-1;0<n;){var o=31-jt(n);l=1<<o,o=t[o],o>r&&(r=o),n&=~l}if(n=r,n=ce()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*Gv(n/1960))-n,10<n){e.timeoutHandle=Sd(cn.bind(null,e,Ye,ma),n);break}cn(e,Ye,ma);break;case 5:cn(e,Ye,ma);break;default:throw Error(I(329))}}}return et(e,ce()),e.callbackNode===a?ef.bind(null,e):null}function Hd(e,t){var a=gl;return e.current.memoizedState.isDehydrated&&(pn(e,t).flags|=256),e=ci(e,t),e!==2&&(t=Ye,Ye=a,t!==null&&Vd(t)),e}function Vd(e){Ye===null?Ye=e:Ye.push.apply(Ye,e)}function Fv(e){for(var t=e;;){if(t.flags&16384){var a=t.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var n=0;n<a.length;n++){var r=a[n],l=r.getSnapshot;r=r.value;try{if(!Gt(l(),r))return!1}catch{return!1}}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Oa(e,t){for(t&=~Lc,t&=~xi,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var a=31-jt(t),n=1<<a;e[a]=-1,t&=~n}}function cg(e){if((F&6)!==0)throw Error(I(327));cr();var t=Vo(e,0);if((t&1)===0)return et(e,ce()),null;var a=ci(e,t);if(e.tag!==0&&a===2){var n=yd(e);n!==0&&(t=n,a=Hd(e,n))}if(a===1)throw a=Ml,pn(e,0),Oa(e,t),et(e,ce()),a;if(a===6)throw Error(I(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,cn(e,Ye,ma),et(e,ce()),null}function Ec(e,t){var a=F;F|=1;try{return e(t)}finally{F=a,F===0&&(yr=ce()+500,yi&&Ja())}}function _n(e){Ba!==null&&Ba.tag===0&&(F&6)===0&&cr();var t=F;F|=1;var a=kt.transition,n=V;try{if(kt.transition=null,V=1,e)return e()}finally{V=n,kt.transition=a,F=t,(F&6)===0&&Ja()}}function Nc(){dt=rr.current,ee(rr)}function pn(e,t){e.finishedWork=null,e.finishedLanes=0;var a=e.timeoutHandle;if(a!==-1&&(e.timeoutHandle=-1,bv(a)),fe!==null)for(a=fe.return;a!==null;){var n=a;switch(cc(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&Qo();break;case 3:fr(),ee(Xe),ee(Ae),vc();break;case 5:bc(n);break;case 4:fr();break;case 13:ee(ne);break;case 19:ee(ne);break;case 10:pc(n.type._context);break;case 22:case 23:Nc()}a=a.return}if(Se=e,fe=e=Ka(e.current,null),Ne=dt=t,_e=0,Ml=null,Lc=xi=vn=0,Ye=gl=null,mn!==null){for(t=0;t<mn.length;t++)if(a=mn[t],n=a.interleaved,n!==null){a.interleaved=null;var r=n.next,l=a.pending;if(l!==null){var o=l.next;l.next=r,n.next=o}a.pending=n}mn=null}return e}function tf(e,t){do{var a=fe;try{if(gc(),Uo.current=oi,li){for(var n=re.memoizedState;n!==null;){var r=n.queue;r!==null&&(r.pending=null),n=n.next}li=!1}if(bn=0,Ce=ve=re=null,ul=!1,Dl=0,Ic.current=null,a===null||a.return===null){_e=1,Ml=t,fe=null;break}e:{var l=e,o=a.return,i=a,s=t;if(t=Ne,i.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var d=s,u=i,c=u.tag;if((u.mode&1)===0&&(c===0||c===11||c===15)){var g=u.alternate;g?(u.updateQueue=g.updateQueue,u.memoizedState=g.memoizedState,u.lanes=g.lanes):(u.updateQueue=null,u.memoizedState=null)}var h=Qm(o);if(h!==null){h.flags&=-257,Xm(h,o,i,l,t),h.mode&1&&Ym(l,d,t),t=h,s=d;var b=t.updateQueue;if(b===null){var v=new Set;v.add(s),t.updateQueue=v}else b.add(s);break e}else{if((t&1)===0){Ym(l,d,t),Mc();break e}s=Error(I(426))}}else if(te&&i.mode&1){var w=Qm(o);if(w!==null){(w.flags&65536)===0&&(w.flags|=256),Xm(w,o,i,l,t),uc(hr(s,i));break e}}l=s=hr(s,i),_e!==4&&(_e=2),gl===null?gl=[l]:gl.push(l),l=o;do{switch(l.tag){case 3:l.flags|=65536,t&=-t,l.lanes|=t;var p=Op(l,s,t);$m(l,p);break e;case 1:i=s;var m=l.type,f=l.stateNode;if((l.flags&128)===0&&(typeof m.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Va===null||!Va.has(f)))){l.flags|=65536,t&=-t,l.lanes|=t;var y=jp(l,i,t);$m(l,y);break e}}l=l.return}while(l!==null)}rf(a)}catch(_){t=_,fe===a&&a!==null&&(fe=a=a.return);continue}break}while(!0)}function af(){var e=ii.current;return ii.current=oi,e===null?oi:e}function Mc(){(_e===0||_e===3||_e===2)&&(_e=4),Se===null||(vn&268435455)===0&&(xi&268435455)===0||Oa(Se,Ne)}function ci(e,t){var a=F;F|=2;var n=af();(Se!==e||Ne!==t)&&(ma=null,pn(e,t));do try{qv();break}catch(r){tf(e,r)}while(!0);if(gc(),F=a,ii.current=n,fe!==null)throw Error(I(261));return Se=null,Ne=0,_e}function qv(){for(;fe!==null;)nf(fe)}function $v(){for(;fe!==null&&!y0();)nf(fe)}function nf(e){var t=of(e.alternate,e,dt);e.memoizedProps=e.pendingProps,t===null?rf(e):fe=t,Ic.current=null}function rf(e){var t=e;do{var a=t.alternate;if(e=t.return,(t.flags&32768)===0){if(a=Uv(a,t,dt),a!==null){fe=a;return}}else{if(a=Av(a,t),a!==null){a.flags&=32767,fe=a;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{_e=6,fe=null;return}}if(t=t.sibling,t!==null){fe=t;return}fe=t=e}while(t!==null);_e===0&&(_e=5)}function cn(e,t,a){var n=V,r=kt.transition;try{kt.transition=null,V=1,Hv(e,t,a,n)}finally{kt.transition=r,V=n}return null}function Hv(e,t,a,n){do cr();while(Ba!==null);if((F&6)!==0)throw Error(I(327));a=e.finishedWork;var r=e.finishedLanes;if(a===null)return null;if(e.finishedWork=null,e.finishedLanes=0,a===e.current)throw Error(I(177));e.callbackNode=null,e.callbackPriority=0;var l=a.lanes|a.childLanes;if(L0(e,l),e===Se&&(fe=Se=null,Ne=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Mo||(Mo=!0,sf(Ho,function(){return cr(),null})),l=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||l){l=kt.transition,kt.transition=null;var o=V;V=1;var i=F;F|=4,Ic.current=null,jv(e,a),Xp(a,e),gv(kd),Wo=!!wd,kd=wd=null,e.current=a,Bv(a,e,r),b0(),F=i,V=o,kt.transition=l}else e.current=a;if(Mo&&(Mo=!1,Ba=e,di=r),l=e.pendingLanes,l===0&&(Va=null),x0(a.stateNode,n),et(e,ce()),t!==null)for(n=e.onRecoverableError,a=0;a<t.length;a++)r=t[a],n(r.value,{componentStack:r.stack,digest:r.digest});if(si)throw si=!1,e=qd,qd=null,e;return(di&1)!==0&&e.tag!==0&&cr(),l=e.pendingLanes,(l&1)!==0?e===$d?pl++:(pl=0,$d=e):pl=0,Ja(),null}function cr(){if(Ba!==null){var e=Og(di),t=kt.transition,a=V;try{if(kt.transition=null,V=16>e?16:e,Ba===null)var n=!1;else{if(e=Ba,Ba=null,di=0,(F&6)!==0)throw Error(I(331));var r=F;for(F|=4,N=e.current;N!==null;){var l=N,o=l.child;if((N.flags&16)!==0){var i=l.deletions;if(i!==null){for(var s=0;s<i.length;s++){var d=i[s];for(N=d;N!==null;){var u=N;switch(u.tag){case 0:case 11:case 15:ml(8,u,l)}var c=u.child;if(c!==null)c.return=u,N=c;else for(;N!==null;){u=N;var g=u.sibling,h=u.return;if(Zp(u),u===d){N=null;break}if(g!==null){g.return=h,N=g;break}N=h}}}var b=l.alternate;if(b!==null){var v=b.child;if(v!==null){b.child=null;do{var w=v.sibling;v.sibling=null,v=w}while(v!==null)}}N=l}}if((l.subtreeFlags&2064)!==0&&o!==null)o.return=l,N=o;else e:for(;N!==null;){if(l=N,(l.flags&2048)!==0)switch(l.tag){case 0:case 11:case 15:ml(9,l,l.return)}var p=l.sibling;if(p!==null){p.return=l.return,N=p;break e}N=l.return}}var m=e.current;for(N=m;N!==null;){o=N;var f=o.child;if((o.subtreeFlags&2064)!==0&&f!==null)f.return=o,N=f;else e:for(o=m;N!==null;){if(i=N,(i.flags&2048)!==0)try{switch(i.tag){case 0:case 11:case 15:_i(9,i)}}catch(_){se(i,i.return,_)}if(i===o){N=null;break e}var y=i.sibling;if(y!==null){y.return=i.return,N=y;break e}N=i.return}}if(F=r,Ja(),Xt&&typeof Xt.onPostCommitFiberRoot=="function")try{Xt.onPostCommitFiberRoot(mi,e)}catch{}n=!0}return n}finally{V=a,kt.transition=t}}return!1}function ug(e,t,a){t=hr(a,t),t=Op(e,t,1),e=Ha(e,t,1),t=He(),e!==null&&(Pl(e,1,t),et(e,t))}function se(e,t,a){if(e.tag===3)ug(e,e,a);else for(;t!==null;){if(t.tag===3){ug(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Va===null||!Va.has(n))){e=hr(a,e),e=jp(t,e,1),t=Ha(t,e,1),e=He(),t!==null&&(Pl(t,1,e),et(t,e));break}}t=t.return}}function Vv(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),t=He(),e.pingedLanes|=e.suspendedLanes&a,Se===e&&(Ne&a)===a&&(_e===4||_e===3&&(Ne&130023424)===Ne&&500>ce()-Dc?pn(e,0):Lc|=a),et(e,t)}function lf(e,t){t===0&&((e.mode&1)===0?t=1:(t=yo,yo<<=1,(yo&130023424)===0&&(yo=4194304)));var a=He();e=va(e,t),e!==null&&(Pl(e,t,a),et(e,a))}function Wv(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),lf(e,a)}function Kv(e,t){var a=0;switch(e.tag){case 13:var n=e.stateNode,r=e.memoizedState;r!==null&&(a=r.retryLane);break;case 19:n=e.stateNode;break;default:throw Error(I(314))}n!==null&&n.delete(t),lf(e,a)}var of;of=function(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps||Xe.current)Qe=!0;else{if((e.lanes&a)===0&&(t.flags&128)===0)return Qe=!1,zv(e,t,a);Qe=(e.flags&131072)!==0}else Qe=!1,te&&(t.flags&1048576)!==0&&cp(t,ei,t.index);switch(t.lanes=0,t.tag){case 2:var n=t.type;Oo(e,t),e=t.pendingProps;var r=mr(t,Ae.current);dr(t,a),r=xc(null,t,n,e,r,a);var l=wc();return t.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Je(n)?(l=!0,Xo(t)):l=!1,t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,hc(t),r.updater=vi,t.stateNode=r,r._reactInternals=t,Pd(t,n,e,a),t=zd(null,t,n,!0,l,a)):(t.tag=0,te&&l&&dc(t),$e(null,t,r,a),t=t.child),t;case 16:n=t.elementType;e:{switch(Oo(e,t),e=t.pendingProps,r=n._init,n=r(n._payload),t.type=n,r=t.tag=Yv(n),e=Ut(n,e),r){case 0:t=Td(null,t,n,e,a);break e;case 1:t=tg(null,t,n,e,a);break e;case 11:t=Jm(null,t,n,e,a);break e;case 14:t=eg(null,t,n,Ut(n.type,e),a);break e}throw Error(I(306,n,""))}return t;case 0:return n=t.type,r=t.pendingProps,r=t.elementType===n?r:Ut(n,r),Td(e,t,n,r,a);case 1:return n=t.type,r=t.pendingProps,r=t.elementType===n?r:Ut(n,r),tg(e,t,n,r,a);case 3:e:{if(qp(t),e===null)throw Error(I(387));n=t.pendingProps,l=t.memoizedState,r=l.element,hp(e,t),ni(t,n,null,a);var o=t.memoizedState;if(n=o.element,l.isDehydrated)if(l={element:n,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){r=hr(Error(I(423)),t),t=ag(e,t,n,a,r);break e}else if(n!==r){r=hr(Error(I(424)),t),t=ag(e,t,n,a,r);break e}else for(ct=$a(t.stateNode.containerInfo.firstChild),ut=t,te=!0,Ot=null,a=pp(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(gr(),n===r){t=_a(e,t,a);break e}$e(e,t,n,a)}t=t.child}return t;case 5:return yp(t),e===null&&Ed(t),n=t.type,r=t.pendingProps,l=e!==null?e.memoizedProps:null,o=r.children,Cd(n,r)?o=null:l!==null&&Cd(n,l)&&(t.flags|=32),Fp(e,t),$e(e,t,o,a),t.child;case 6:return e===null&&Ed(t),null;case 13:return $p(e,t,a);case 4:return yc(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=pr(t,null,n,a):$e(e,t,n,a),t.child;case 11:return n=t.type,r=t.pendingProps,r=t.elementType===n?r:Ut(n,r),Jm(e,t,n,r,a);case 7:return $e(e,t,t.pendingProps,a),t.child;case 8:return $e(e,t,t.pendingProps.children,a),t.child;case 12:return $e(e,t,t.pendingProps.children,a),t.child;case 10:e:{if(n=t.type._context,r=t.pendingProps,l=t.memoizedProps,o=r.value,Y(ti,n._currentValue),n._currentValue=o,l!==null)if(Gt(l.value,o)){if(l.children===r.children&&!Xe.current){t=_a(e,t,a);break e}}else for(l=t.child,l!==null&&(l.return=t);l!==null;){var i=l.dependencies;if(i!==null){o=l.child;for(var s=i.firstContext;s!==null;){if(s.context===n){if(l.tag===1){s=ha(-1,a&-a),s.tag=2;var d=l.updateQueue;if(d!==null){d=d.shared;var u=d.pending;u===null?s.next=s:(s.next=u.next,u.next=s),d.pending=s}}l.lanes|=a,s=l.alternate,s!==null&&(s.lanes|=a),Nd(l.return,a,t),i.lanes|=a;break}s=s.next}}else if(l.tag===10)o=l.type===t.type?null:l.child;else if(l.tag===18){if(o=l.return,o===null)throw Error(I(341));o.lanes|=a,i=o.alternate,i!==null&&(i.lanes|=a),Nd(o,a,t),o=l.sibling}else o=l.child;if(o!==null)o.return=l;else for(o=l;o!==null;){if(o===t){o=null;break}if(l=o.sibling,l!==null){l.return=o.return,o=l;break}o=o.return}l=o}$e(e,t,r.children,a),t=t.child}return t;case 9:return r=t.type,n=t.pendingProps.children,dr(t,a),r=Ct(r),n=n(r),t.flags|=1,$e(e,t,n,a),t.child;case 14:return n=t.type,r=Ut(n,t.pendingProps),r=Ut(n.type,r),eg(e,t,n,r,a);case 15:return Bp(e,t,t.type,t.pendingProps,a);case 17:return n=t.type,r=t.pendingProps,r=t.elementType===n?r:Ut(n,r),Oo(e,t),t.tag=1,Je(n)?(e=!0,Xo(t)):e=!1,dr(t,a),Ap(t,n,r),Pd(t,n,r,a),zd(null,t,n,!0,e,a);case 19:return Hp(e,t,a);case 22:return Gp(e,t,a)}throw Error(I(156,t.tag))};function sf(e,t){return Tg(e,t)}function Zv(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function wt(e,t,a,n){return new Zv(e,t,a,n)}function Pc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Yv(e){if(typeof e=="function")return Pc(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Qd)return 11;if(e===Xd)return 14}return 2}function Ka(e,t){var a=e.alternate;return a===null?(a=wt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&14680064,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a}function Go(e,t,a,n,r,l){var o=2;if(n=e,typeof e=="function")Pc(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case Kn:return fn(a.children,r,l,t);case Yd:o=8,r|=8;break;case ad:return e=wt(12,a,t,r|2),e.elementType=ad,e.lanes=l,e;case nd:return e=wt(13,a,t,r),e.elementType=nd,e.lanes=l,e;case rd:return e=wt(19,a,t,r),e.elementType=rd,e.lanes=l,e;case yg:return wi(a,r,l,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case fg:o=10;break e;case hg:o=9;break e;case Qd:o=11;break e;case Xd:o=14;break e;case za:o=16,n=null;break e}throw Error(I(130,e==null?e:typeof e,""))}return t=wt(o,a,t,r),t.elementType=e,t.type=n,t.lanes=l,t}function fn(e,t,a,n){return e=wt(7,e,n,t),e.lanes=a,e}function wi(e,t,a,n){return e=wt(22,e,n,t),e.elementType=yg,e.lanes=a,e.stateNode={isHidden:!1},e}function Js(e,t,a){return e=wt(6,e,null,t),e.lanes=a,e}function ed(e,t,a){return t=wt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Qv(e,t,a,n,r){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=As(0),this.expirationTimes=As(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=As(0),this.identifierPrefix=n,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Rc(e,t,a,n,r,l,o,i,s){return e=new Qv(e,t,a,i,s),t===1?(t=1,l===!0&&(t|=8)):t=0,l=wt(3,null,null,t),e.current=l,l.stateNode=e,l.memoizedState={element:n,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},hc(l),e}function Xv(e,t,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Wn,key:n==null?null:""+n,children:e,containerInfo:t,implementation:a}}function df(e){if(!e)return Ya;e=e._reactInternals;e:{if(wn(e)!==e||e.tag!==1)throw Error(I(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Je(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(I(171))}if(e.tag===1){var a=e.type;if(Je(a))return sp(e,a,t)}return t}function cf(e,t,a,n,r,l,o,i,s){return e=Rc(a,n,!0,e,r,l,o,i,s),e.context=df(null),a=e.current,n=He(),r=Wa(a),l=ha(n,r),l.callback=t??null,Ha(a,l,r),e.current.lanes=r,Pl(e,r,n),et(e,n),e}function ki(e,t,a,n){var r=t.current,l=He(),o=Wa(r);return a=df(a),t.context===null?t.context=a:t.pendingContext=a,t=ha(l,o),t.payload={element:e},n=n===void 0?null:n,n!==null&&(t.callback=n),e=Ha(r,t,o),e!==null&&(Bt(e,r,o,l),zo(e,r,o)),o}function ui(e){return e=e.current,e.child?(e.child.tag===5,e.child.stateNode):null}function mg(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function Tc(e,t){mg(e,t),(e=e.alternate)&&mg(e,t)}function Jv(){return null}var uf=typeof reportError=="function"?reportError:function(e){console.error(e)};function zc(e){this._internalRoot=e}Ci.prototype.render=zc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(I(409));ki(e,t,null,null)};Ci.prototype.unmount=zc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;_n(function(){ki(null,e,null,null)}),t[ba]=null}};function Ci(e){this._internalRoot=e}Ci.prototype.unstable_scheduleHydration=function(e){if(e){var t=Gg();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Aa.length&&t!==0&&t<Aa[a].priority;a++);Aa.splice(a,0,e),a===0&&qg(e)}};function Uc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Si(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function gg(){}function e1(e,t,a,n,r){if(r){if(typeof n=="function"){var l=n;n=function(){var d=ui(o);l.call(d)}}var o=cf(t,n,e,0,null,!1,!1,"",gg);return e._reactRootContainer=o,e[ba]=o.current,kl(e.nodeType===8?e.parentNode:e),_n(),o}for(;r=e.lastChild;)e.removeChild(r);if(typeof n=="function"){var i=n;n=function(){var d=ui(s);i.call(d)}}var s=Rc(e,0,!1,null,null,!1,!1,"",gg);return e._reactRootContainer=s,e[ba]=s.current,kl(e.nodeType===8?e.parentNode:e),_n(function(){ki(t,s,a,n)}),s}function Ii(e,t,a,n,r){var l=a._reactRootContainer;if(l){var o=l;if(typeof r=="function"){var i=r;r=function(){var s=ui(o);i.call(s)}}ki(t,o,e,r)}else o=e1(a,t,e,r,n);return ui(o)}jg=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var a=rl(t.pendingLanes);a!==0&&(tc(t,a|1),et(t,ce()),(F&6)===0&&(yr=ce()+500,Ja()))}break;case 13:_n(function(){var n=va(e,1);if(n!==null){var r=He();Bt(n,e,1,r)}}),Tc(e,1)}};ac=function(e){if(e.tag===13){var t=va(e,134217728);if(t!==null){var a=He();Bt(t,e,134217728,a)}Tc(e,134217728)}};Bg=function(e){if(e.tag===13){var t=Wa(e),a=va(e,t);if(a!==null){var n=He();Bt(a,e,t,n)}Tc(e,t)}};Gg=function(){return V};Fg=function(e,t){var a=V;try{return V=e,t()}finally{V=a}};pd=function(e,t,a){switch(t){case"input":if(id(e,a),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var r=hi(n);if(!r)throw Error(I(90));vg(n),id(n,r)}}}break;case"textarea":xg(e,a);break;case"select":t=a.value,t!=null&&lr(e,!!a.multiple,t,!1)}};Dg=Ec;Eg=_n;var t1={usingClientEntryPoint:!1,Events:[Tl,Xn,hi,Ig,Lg,Ec]},el={findFiberByHostInstance:un,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},a1={bundleType:el.bundleType,version:el.version,rendererPackageName:el.rendererPackageName,rendererConfig:el.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:xa.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Pg(e),e===null?null:e.stateNode},findFiberByHostInstance:el.findFiberByHostInstance||Jv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(tl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!tl.isDisabled&&tl.supportsFiber))try{mi=tl.inject(a1),Xt=tl}catch{}var tl;pt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=t1;pt.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Uc(t))throw Error(I(200));return Xv(e,t,null,a)};pt.createRoot=function(e,t){if(!Uc(e))throw Error(I(299));var a=!1,n="",r=uf;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=Rc(e,1,!1,null,null,a,!1,n,r),e[ba]=t.current,kl(e.nodeType===8?e.parentNode:e),new zc(t)};pt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(I(188)):(e=Object.keys(e).join(","),Error(I(268,e)));return e=Pg(t),e=e===null?null:e.stateNode,e};pt.flushSync=function(e){return _n(e)};pt.hydrate=function(e,t,a){if(!Si(t))throw Error(I(200));return Ii(null,e,t,!0,a)};pt.hydrateRoot=function(e,t,a){if(!Uc(e))throw Error(I(405));var n=a!=null&&a.hydratedSources||null,r=!1,l="",o=uf;if(a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onRecoverableError!==void 0&&(o=a.onRecoverableError)),t=cf(t,null,e,1,a??null,r,!1,l,o),e[ba]=t.current,kl(e),n)for(e=0;e<n.length;e++)a=n[e],r=a._getVersion,r=r(a._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[a,r]:t.mutableSourceEagerHydrationData.push(a,r);return new Ci(t)};pt.render=function(e,t,a){if(!Si(t))throw Error(I(200));return Ii(null,e,t,!1,a)};pt.unmountComponentAtNode=function(e){if(!Si(e))throw Error(I(40));return e._reactRootContainer?(_n(function(){Ii(null,null,e,!1,function(){e._reactRootContainer=null,e[ba]=null})}),!0):!1};pt.unstable_batchedUpdates=Ec;pt.unstable_renderSubtreeIntoContainer=function(e,t,a,n){if(!Si(a))throw Error(I(200));if(e==null||e._reactInternals===void 0)throw Error(I(38));return Ii(e,t,a,!1,n)};pt.version="18.3.1-next-f1338f8080-20240426"});var Ac=ua((_4,pf)=>{"use strict";function gf(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(gf)}catch(e){console.error(e)}}gf(),pf.exports=mf()});var hf=ua(Oc=>{"use strict";var ff=Ac();Oc.createRoot=ff.createRoot,Oc.hydrateRoot=ff.hydrateRoot;var x4});var jh=ua(Vi=>{"use strict";var fx=A(),hx=Symbol.for("react.element"),yx=Symbol.for("react.fragment"),bx=Object.prototype.hasOwnProperty,vx=fx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,_x={key:!0,ref:!0,__self:!0,__source:!0};function Oh(e,t,a){var n,r={},l=null,o=null;a!==void 0&&(l=""+a),t.key!==void 0&&(l=""+t.key),t.ref!==void 0&&(o=t.ref);for(n in t)bx.call(t,n)&&!_x.hasOwnProperty(n)&&(r[n]=t[n]);if(e&&e.defaultProps)for(n in t=e.defaultProps,t)r[n]===void 0&&(r[n]=t[n]);return{$$typeof:hx,type:e,key:l,ref:o,props:r,_owner:vx.current}}Vi.Fragment=yx;Vi.jsx=Oh;Vi.jsxs=Oh});var U=ua((pk,Bh)=>{"use strict";Bh.exports=jh()});var Cb=L(hf(),1);var Be=L(A(),1);var k=L(A()),Dn=L(Ac());var ue=L(A());function bf(){for(var e=arguments.length,t=new Array(e),a=0;a<e;a++)t[a]=arguments[a];return(0,ue.useMemo)(()=>n=>{t.forEach(r=>r(n))},t)}var Ul=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function kn(e){let t=Object.prototype.toString.call(e);return t==="[object Window]"||t==="[object global]"}function Li(e){return"nodeType"in e}function Oe(e){var t,a;return e?kn(e)?e:Li(e)&&(t=(a=e.ownerDocument)==null?void 0:a.defaultView)!=null?t:window:window}function Di(e){let{Document:t}=Oe(e);return e instanceof t}function _r(e){return kn(e)?!1:e instanceof Oe(e).HTMLElement}function Bc(e){return e instanceof Oe(e).SVGElement}function Cn(e){return e?kn(e)?e.document:Li(e)?Di(e)?e:_r(e)||Bc(e)?e.ownerDocument:document:document:document}var ht=Ul?ue.useLayoutEffect:ue.useEffect;function Al(e){let t=(0,ue.useRef)(e);return ht(()=>{t.current=e}),(0,ue.useCallback)(function(){for(var a=arguments.length,n=new Array(a),r=0;r<a;r++)n[r]=arguments[r];return t.current==null?void 0:t.current(...n)},[])}function vf(){let e=(0,ue.useRef)(null),t=(0,ue.useCallback)((n,r)=>{e.current=setInterval(n,r)},[]),a=(0,ue.useCallback)(()=>{e.current!==null&&(clearInterval(e.current),e.current=null)},[]);return[t,a]}function xr(e,t){t===void 0&&(t=[e]);let a=(0,ue.useRef)(e);return ht(()=>{a.current!==e&&(a.current=e)},t),a}function wr(e,t){let a=(0,ue.useRef)();return(0,ue.useMemo)(()=>{let n=e(a.current);return a.current=n,n},[...t])}function Ol(e){let t=Al(e),a=(0,ue.useRef)(null),n=(0,ue.useCallback)(r=>{r!==a.current&&t?.(r,a.current),a.current=r},[]);return[a,n]}function jl(e){let t=(0,ue.useRef)();return(0,ue.useEffect)(()=>{t.current=e},[e]),t.current}var jc={};function Sn(e,t){return(0,ue.useMemo)(()=>{if(t)return t;let a=jc[e]==null?0:jc[e]+1;return jc[e]=a,e+"-"+a},[e,t])}function _f(e){return function(t){for(var a=arguments.length,n=new Array(a>1?a-1:0),r=1;r<a;r++)n[r-1]=arguments[r];return n.reduce((l,o)=>{let i=Object.entries(o);for(let[s,d]of i){let u=l[s];u!=null&&(l[s]=u+e*d)}return l},{...t})}}var In=_f(1),kr=_f(-1);function n1(e){return"clientX"in e&&"clientY"in e}function Cr(e){if(!e)return!1;let{KeyboardEvent:t}=Oe(e.target);return t&&e instanceof t}function r1(e){if(!e)return!1;let{TouchEvent:t}=Oe(e.target);return t&&e instanceof t}function Bl(e){if(r1(e)){if(e.touches&&e.touches.length){let{clientX:t,clientY:a}=e.touches[0];return{x:t,y:a}}else if(e.changedTouches&&e.changedTouches.length){let{clientX:t,clientY:a}=e.changedTouches[0];return{x:t,y:a}}}return n1(e)?{x:e.clientX,y:e.clientY}:null}var ft=Object.freeze({Translate:{toString(e){if(!e)return;let{x:t,y:a}=e;return"translate3d("+(t?Math.round(t):0)+"px, "+(a?Math.round(a):0)+"px, 0)"}},Scale:{toString(e){if(!e)return;let{scaleX:t,scaleY:a}=e;return"scaleX("+t+") scaleY("+a+")"}},Transform:{toString(e){if(e)return[ft.Translate.toString(e),ft.Scale.toString(e)].join(" ")}},Transition:{toString(e){let{property:t,duration:a,easing:n}=e;return t+" "+a+"ms "+n}}}),yf="a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]";function xf(e){return e.matches(yf)?e:e.querySelector(yf)}var Ln=L(A()),l1={display:"none"};function wf(e){let{id:t,value:a}=e;return Ln.default.createElement("div",{id:t,style:l1},a)}function kf(e){let{id:t,announcement:a,ariaLiveType:n="assertive"}=e,r={position:"fixed",top:0,left:0,width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0 0 0 0)",clipPath:"inset(100%)",whiteSpace:"nowrap"};return Ln.default.createElement("div",{id:t,style:r,role:"status","aria-live":n,"aria-atomic":!0},a)}function Cf(){let[e,t]=(0,Ln.useState)("");return{announce:(0,Ln.useCallback)(n=>{n!=null&&t(n)},[]),announcement:e}}var Uf=(0,k.createContext)(null);function Kc(e){let t=(0,k.useContext)(Uf);(0,k.useEffect)(()=>{if(!t)throw new Error("useDndMonitor must be used within a children of <DndContext>");return t(e)},[e,t])}function o1(){let[e]=(0,k.useState)(()=>new Set),t=(0,k.useCallback)(n=>(e.add(n),()=>e.delete(n)),[e]);return[(0,k.useCallback)(n=>{let{type:r,event:l}=n;e.forEach(o=>{var i;return(i=o[r])==null?void 0:i.call(o,l)})},[e]),t]}var i1={draggable:`
    To pick up a draggable item, press the space bar.
    While dragging, use the arrow keys to move the item.
    Press space again to drop the item in its new position, or press escape to cancel.
  `},s1={onDragStart(e){let{active:t}=e;return"Picked up draggable item "+t.id+"."},onDragOver(e){let{active:t,over:a}=e;return a?"Draggable item "+t.id+" was moved over droppable area "+a.id+".":"Draggable item "+t.id+" is no longer over a droppable area."},onDragEnd(e){let{active:t,over:a}=e;return a?"Draggable item "+t.id+" was dropped over droppable area "+a.id:"Draggable item "+t.id+" was dropped."},onDragCancel(e){let{active:t}=e;return"Dragging was cancelled. Draggable item "+t.id+" was dropped."}};function d1(e){let{announcements:t=s1,container:a,hiddenTextDescribedById:n,screenReaderInstructions:r=i1}=e,{announce:l,announcement:o}=Cf(),i=Sn("DndLiveRegion"),[s,d]=(0,k.useState)(!1);if((0,k.useEffect)(()=>{d(!0)},[]),Kc((0,k.useMemo)(()=>({onDragStart(c){let{active:g}=c;l(t.onDragStart({active:g}))},onDragMove(c){let{active:g,over:h}=c;t.onDragMove&&l(t.onDragMove({active:g,over:h}))},onDragOver(c){let{active:g,over:h}=c;l(t.onDragOver({active:g,over:h}))},onDragEnd(c){let{active:g,over:h}=c;l(t.onDragEnd({active:g,over:h}))},onDragCancel(c){let{active:g,over:h}=c;l(t.onDragCancel({active:g,over:h}))}}),[l,t])),!s)return null;let u=k.default.createElement(k.default.Fragment,null,k.default.createElement(wf,{id:n,value:r.draggable}),k.default.createElement(kf,{id:i,announcement:o}));return a?(0,Dn.createPortal)(u,a):u}var xe;(function(e){e.DragStart="dragStart",e.DragMove="dragMove",e.DragEnd="dragEnd",e.DragCancel="dragCancel",e.DragOver="dragOver",e.RegisterDroppable="registerDroppable",e.SetDroppableDisabled="setDroppableDisabled",e.UnregisterDroppable="unregisterDroppable"})(xe||(xe={}));function Ni(){}function Pi(e,t){return(0,k.useMemo)(()=>({sensor:e,options:t??{}}),[e,t])}function Af(){for(var e=arguments.length,t=new Array(e),a=0;a<e;a++)t[a]=arguments[a];return(0,k.useMemo)(()=>[...t].filter(n=>n!=null),[...t])}var Ft=Object.freeze({x:0,y:0});function c1(e,t){return Math.sqrt(Math.pow(e.x-t.x,2)+Math.pow(e.y-t.y,2))}function u1(e,t){let a=Bl(e);if(!a)return"0 0";let n={x:(a.x-t.left)/t.width*100,y:(a.y-t.top)/t.height*100};return n.x+"% "+n.y+"%"}function m1(e,t){let{data:{value:a}}=e,{data:{value:n}}=t;return a-n}function g1(e,t){let{data:{value:a}}=e,{data:{value:n}}=t;return n-a}function p1(e){let{left:t,top:a,height:n,width:r}=e;return[{x:t,y:a},{x:t+r,y:a},{x:t,y:a+n},{x:t+r,y:a+n}]}function Of(e,t){if(!e||e.length===0)return null;let[a]=e;return t?a[t]:a}function f1(e,t){let a=Math.max(t.top,e.top),n=Math.max(t.left,e.left),r=Math.min(t.left+t.width,e.left+e.width),l=Math.min(t.top+t.height,e.top+e.height),o=r-n,i=l-a;if(n<r&&a<l){let s=t.width*t.height,d=e.width*e.height,u=o*i,c=u/(s+d-u);return Number(c.toFixed(4))}return 0}var h1=e=>{let{collisionRect:t,droppableRects:a,droppableContainers:n}=e,r=[];for(let l of n){let{id:o}=l,i=a.get(o);if(i){let s=f1(i,t);s>0&&r.push({id:o,data:{droppableContainer:l,value:s}})}}return r.sort(g1)};function y1(e,t){let{top:a,left:n,bottom:r,right:l}=t;return a<=e.y&&e.y<=r&&n<=e.x&&e.x<=l}var jf=e=>{let{droppableContainers:t,droppableRects:a,pointerCoordinates:n}=e;if(!n)return[];let r=[];for(let l of t){let{id:o}=l,i=a.get(o);if(i&&y1(n,i)){let d=p1(i).reduce((c,g)=>c+c1(n,g),0),u=Number((d/4).toFixed(4));r.push({id:o,data:{droppableContainer:l,value:u}})}}return r.sort(m1)};function b1(e,t,a){return{...e,scaleX:t&&a?t.width/a.width:1,scaleY:t&&a?t.height/a.height:1}}function Bf(e,t){return e&&t?{x:e.left-t.left,y:e.top-t.top}:Ft}function v1(e){return function(a){for(var n=arguments.length,r=new Array(n>1?n-1:0),l=1;l<n;l++)r[l-1]=arguments[l];return r.reduce((o,i)=>({...o,top:o.top+e*i.y,bottom:o.bottom+e*i.y,left:o.left+e*i.x,right:o.right+e*i.x}),{...a})}}var _1=v1(1);function Gf(e){if(e.startsWith("matrix3d(")){let t=e.slice(9,-1).split(/, /);return{x:+t[12],y:+t[13],scaleX:+t[0],scaleY:+t[5]}}else if(e.startsWith("matrix(")){let t=e.slice(7,-1).split(/, /);return{x:+t[4],y:+t[5],scaleX:+t[0],scaleY:+t[3]}}return null}function x1(e,t,a){let n=Gf(t);if(!n)return e;let{scaleX:r,scaleY:l,x:o,y:i}=n,s=e.left-o-(1-r)*parseFloat(a),d=e.top-i-(1-l)*parseFloat(a.slice(a.indexOf(" ")+1)),u=r?e.width/r:e.width,c=l?e.height/l:e.height;return{width:u,height:c,top:d,right:s+u,bottom:d+c,left:s}}var w1={ignoreTransform:!1};function Pn(e,t){t===void 0&&(t=w1);let a=e.getBoundingClientRect();if(t.ignoreTransform){let{transform:d,transformOrigin:u}=Oe(e).getComputedStyle(e);d&&(a=x1(a,d,u))}let{top:n,left:r,width:l,height:o,bottom:i,right:s}=a;return{top:n,left:r,width:l,height:o,bottom:i,right:s}}function Sf(e){return Pn(e,{ignoreTransform:!0})}function k1(e){let t=e.innerWidth,a=e.innerHeight;return{top:0,left:0,right:t,bottom:a,width:t,height:a}}function C1(e,t){return t===void 0&&(t=Oe(e).getComputedStyle(e)),t.position==="fixed"}function S1(e,t){t===void 0&&(t=Oe(e).getComputedStyle(e));let a=/(auto|scroll|overlay)/;return["overflow","overflowX","overflowY"].some(r=>{let l=t[r];return typeof l=="string"?a.test(l):!1})}function Ri(e,t){let a=[];function n(r){if(t!=null&&a.length>=t||!r)return a;if(Di(r)&&r.scrollingElement!=null&&!a.includes(r.scrollingElement))return a.push(r.scrollingElement),a;if(!_r(r)||Bc(r)||a.includes(r))return a;let l=Oe(e).getComputedStyle(r);return r!==e&&S1(r,l)&&a.push(r),C1(r,l)?a:n(r.parentNode)}return e?n(e):a}function Ff(e){let[t]=Ri(e,1);return t??null}function Gc(e){return!Ul||!e?null:kn(e)?e:Li(e)?Di(e)||e===Cn(e).scrollingElement?window:_r(e)?e:null:null}function qf(e){return kn(e)?e.scrollX:e.scrollLeft}function $f(e){return kn(e)?e.scrollY:e.scrollTop}function $c(e){return{x:qf(e),y:$f(e)}}var Ie;(function(e){e[e.Forward=1]="Forward",e[e.Backward=-1]="Backward"})(Ie||(Ie={}));function Hf(e){return!Ul||!e?!1:e===document.scrollingElement}function Vf(e){let t={x:0,y:0},a=Hf(e)?{height:window.innerHeight,width:window.innerWidth}:{height:e.clientHeight,width:e.clientWidth},n={x:e.scrollWidth-a.width,y:e.scrollHeight-a.height},r=e.scrollTop<=t.y,l=e.scrollLeft<=t.x,o=e.scrollTop>=n.y,i=e.scrollLeft>=n.x;return{isTop:r,isLeft:l,isBottom:o,isRight:i,maxScroll:n,minScroll:t}}var I1={x:.2,y:.2};function L1(e,t,a,n,r){let{top:l,left:o,right:i,bottom:s}=a;n===void 0&&(n=10),r===void 0&&(r=I1);let{isTop:d,isBottom:u,isLeft:c,isRight:g}=Vf(e),h={x:0,y:0},b={x:0,y:0},v={height:t.height*r.y,width:t.width*r.x};return!d&&l<=t.top+v.height?(h.y=Ie.Backward,b.y=n*Math.abs((t.top+v.height-l)/v.height)):!u&&s>=t.bottom-v.height&&(h.y=Ie.Forward,b.y=n*Math.abs((t.bottom-v.height-s)/v.height)),!g&&i>=t.right-v.width?(h.x=Ie.Forward,b.x=n*Math.abs((t.right-v.width-i)/v.width)):!c&&o<=t.left+v.width&&(h.x=Ie.Backward,b.x=n*Math.abs((t.left+v.width-o)/v.width)),{direction:h,speed:b}}function D1(e){if(e===document.scrollingElement){let{innerWidth:l,innerHeight:o}=window;return{top:0,left:0,right:l,bottom:o,width:l,height:o}}let{top:t,left:a,right:n,bottom:r}=e.getBoundingClientRect();return{top:t,left:a,right:n,bottom:r,width:e.clientWidth,height:e.clientHeight}}function Wf(e){return e.reduce((t,a)=>In(t,$c(a)),Ft)}function E1(e){return e.reduce((t,a)=>t+qf(a),0)}function N1(e){return e.reduce((t,a)=>t+$f(a),0)}function Kf(e,t){if(t===void 0&&(t=Pn),!e)return;let{top:a,left:n,bottom:r,right:l}=t(e);Ff(e)&&(r<=0||l<=0||a>=window.innerHeight||n>=window.innerWidth)&&e.scrollIntoView({block:"center",inline:"center"})}var M1=[["x",["left","right"],E1],["y",["top","bottom"],N1]],Fl=class{constructor(t,a){this.rect=void 0,this.width=void 0,this.height=void 0,this.top=void 0,this.bottom=void 0,this.right=void 0,this.left=void 0;let n=Ri(a),r=Wf(n);this.rect={...t},this.width=t.width,this.height=t.height;for(let[l,o,i]of M1)for(let s of o)Object.defineProperty(this,s,{get:()=>{let d=i(n),u=r[l]-d;return this.rect[s]+u},enumerable:!0});Object.defineProperty(this,"rect",{enumerable:!1})}},En=class{constructor(t){this.target=void 0,this.listeners=[],this.removeAll=()=>{this.listeners.forEach(a=>{var n;return(n=this.target)==null?void 0:n.removeEventListener(...a)})},this.target=t}add(t,a,n){var r;(r=this.target)==null||r.addEventListener(t,a,n),this.listeners.push([t,a,n])}};function P1(e){let{EventTarget:t}=Oe(e);return e instanceof t?e:Cn(e)}function Fc(e,t){let a=Math.abs(e.x),n=Math.abs(e.y);return typeof t=="number"?Math.sqrt(a**2+n**2)>t:"x"in t&&"y"in t?a>t.x&&n>t.y:"x"in t?a>t.x:"y"in t?n>t.y:!1}var It;(function(e){e.Click="click",e.DragStart="dragstart",e.Keydown="keydown",e.ContextMenu="contextmenu",e.Resize="resize",e.SelectionChange="selectionchange",e.VisibilityChange="visibilitychange"})(It||(It={}));function If(e){e.preventDefault()}function R1(e){e.stopPropagation()}var $;(function(e){e.Space="Space",e.Down="ArrowDown",e.Right="ArrowRight",e.Left="ArrowLeft",e.Up="ArrowUp",e.Esc="Escape",e.Enter="Enter",e.Tab="Tab"})($||($={}));var Zf={start:[$.Space,$.Enter],cancel:[$.Esc],end:[$.Space,$.Enter,$.Tab]},T1=(e,t)=>{let{currentCoordinates:a}=t;switch(e.code){case $.Right:return{...a,x:a.x+25};case $.Left:return{...a,x:a.x-25};case $.Down:return{...a,y:a.y+25};case $.Up:return{...a,y:a.y-25}}},Sr=class{constructor(t){this.props=void 0,this.autoScrollEnabled=!1,this.referenceCoordinates=void 0,this.listeners=void 0,this.windowListeners=void 0,this.props=t;let{event:{target:a}}=t;this.props=t,this.listeners=new En(Cn(a)),this.windowListeners=new En(Oe(a)),this.handleKeyDown=this.handleKeyDown.bind(this),this.handleCancel=this.handleCancel.bind(this),this.attach()}attach(){this.handleStart(),this.windowListeners.add(It.Resize,this.handleCancel),this.windowListeners.add(It.VisibilityChange,this.handleCancel),setTimeout(()=>this.listeners.add(It.Keydown,this.handleKeyDown))}handleStart(){let{activeNode:t,onStart:a}=this.props,n=t.node.current;n&&Kf(n),a(Ft)}handleKeyDown(t){if(Cr(t)){let{active:a,context:n,options:r}=this.props,{keyboardCodes:l=Zf,coordinateGetter:o=T1,scrollBehavior:i="smooth"}=r,{code:s}=t;if(l.end.includes(s)){this.handleEnd(t);return}if(l.cancel.includes(s)){this.handleCancel(t);return}let{collisionRect:d}=n.current,u=d?{x:d.left,y:d.top}:Ft;this.referenceCoordinates||(this.referenceCoordinates=u);let c=o(t,{active:a,context:n.current,currentCoordinates:u});if(c){let g=kr(c,u),h={x:0,y:0},{scrollableAncestors:b}=n.current;for(let v of b){let w=t.code,{isTop:p,isRight:m,isLeft:f,isBottom:y,maxScroll:_,minScroll:x}=Vf(v),C=D1(v),S={x:Math.min(w===$.Right?C.right-C.width/2:C.right,Math.max(w===$.Right?C.left:C.left+C.width/2,c.x)),y:Math.min(w===$.Down?C.bottom-C.height/2:C.bottom,Math.max(w===$.Down?C.top:C.top+C.height/2,c.y))},D=w===$.Right&&!m||w===$.Left&&!f,E=w===$.Down&&!y||w===$.Up&&!p;if(D&&S.x!==c.x){let P=v.scrollLeft+g.x,T=w===$.Right&&P<=_.x||w===$.Left&&P>=x.x;if(T&&!g.y){v.scrollTo({left:P,behavior:i});return}T?h.x=v.scrollLeft-P:h.x=w===$.Right?v.scrollLeft-_.x:v.scrollLeft-x.x,h.x&&v.scrollBy({left:-h.x,behavior:i});break}else if(E&&S.y!==c.y){let P=v.scrollTop+g.y,T=w===$.Down&&P<=_.y||w===$.Up&&P>=x.y;if(T&&!g.x){v.scrollTo({top:P,behavior:i});return}T?h.y=v.scrollTop-P:h.y=w===$.Down?v.scrollTop-_.y:v.scrollTop-x.y,h.y&&v.scrollBy({top:-h.y,behavior:i});break}}this.handleMove(t,In(kr(c,this.referenceCoordinates),h))}}}handleMove(t,a){let{onMove:n}=this.props;t.preventDefault(),n(a)}handleEnd(t){let{onEnd:a}=this.props;t.preventDefault(),this.detach(),a()}handleCancel(t){let{onCancel:a}=this.props;t.preventDefault(),this.detach(),a()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll()}};Sr.activators=[{eventName:"onKeyDown",handler:(e,t,a)=>{let{keyboardCodes:n=Zf,onActivation:r}=t,{active:l}=a,{code:o}=e.nativeEvent;if(n.start.includes(o)){let i=l.activatorNode.current;return i&&e.target!==i?!1:(e.preventDefault(),r?.({event:e.nativeEvent}),!0)}return!1}}];function Lf(e){return!!(e&&"distance"in e)}function Df(e){return!!(e&&"delay"in e)}var ql=class{constructor(t,a,n){var r;n===void 0&&(n=P1(t.event.target)),this.props=void 0,this.events=void 0,this.autoScrollEnabled=!0,this.document=void 0,this.activated=!1,this.initialCoordinates=void 0,this.timeoutId=null,this.listeners=void 0,this.documentListeners=void 0,this.windowListeners=void 0,this.props=t,this.events=a;let{event:l}=t,{target:o}=l;this.props=t,this.events=a,this.document=Cn(o),this.documentListeners=new En(this.document),this.listeners=new En(n),this.windowListeners=new En(Oe(o)),this.initialCoordinates=(r=Bl(l))!=null?r:Ft,this.handleStart=this.handleStart.bind(this),this.handleMove=this.handleMove.bind(this),this.handleEnd=this.handleEnd.bind(this),this.handleCancel=this.handleCancel.bind(this),this.handleKeydown=this.handleKeydown.bind(this),this.removeTextSelection=this.removeTextSelection.bind(this),this.attach()}attach(){let{events:t,props:{options:{activationConstraint:a,bypassActivationConstraint:n}}}=this;if(this.listeners.add(t.move.name,this.handleMove,{passive:!1}),this.listeners.add(t.end.name,this.handleEnd),t.cancel&&this.listeners.add(t.cancel.name,this.handleCancel),this.windowListeners.add(It.Resize,this.handleCancel),this.windowListeners.add(It.DragStart,If),this.windowListeners.add(It.VisibilityChange,this.handleCancel),this.windowListeners.add(It.ContextMenu,If),this.documentListeners.add(It.Keydown,this.handleKeydown),a){if(n!=null&&n({event:this.props.event,activeNode:this.props.activeNode,options:this.props.options}))return this.handleStart();if(Df(a)){this.timeoutId=setTimeout(this.handleStart,a.delay),this.handlePending(a);return}if(Lf(a)){this.handlePending(a);return}}this.handleStart()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll(),setTimeout(this.documentListeners.removeAll,50),this.timeoutId!==null&&(clearTimeout(this.timeoutId),this.timeoutId=null)}handlePending(t,a){let{active:n,onPending:r}=this.props;r(n,t,this.initialCoordinates,a)}handleStart(){let{initialCoordinates:t}=this,{onStart:a}=this.props;t&&(this.activated=!0,this.documentListeners.add(It.Click,R1,{capture:!0}),this.removeTextSelection(),this.documentListeners.add(It.SelectionChange,this.removeTextSelection),a(t))}handleMove(t){var a;let{activated:n,initialCoordinates:r,props:l}=this,{onMove:o,options:{activationConstraint:i}}=l;if(!r)return;let s=(a=Bl(t))!=null?a:Ft,d=kr(r,s);if(!n&&i){if(Lf(i)){if(i.tolerance!=null&&Fc(d,i.tolerance))return this.handleCancel();if(Fc(d,i.distance))return this.handleStart()}if(Df(i)&&Fc(d,i.tolerance))return this.handleCancel();this.handlePending(i,d);return}t.cancelable&&t.preventDefault(),o(s)}handleEnd(){let{onAbort:t,onEnd:a}=this.props;this.detach(),this.activated||t(this.props.active),a()}handleCancel(){let{onAbort:t,onCancel:a}=this.props;this.detach(),this.activated||t(this.props.active),a()}handleKeydown(t){t.code===$.Esc&&this.handleCancel()}removeTextSelection(){var t;(t=this.document.getSelection())==null||t.removeAllRanges()}},z1={cancel:{name:"pointercancel"},move:{name:"pointermove"},end:{name:"pointerup"}},Mn=class extends ql{constructor(t){let{event:a}=t,n=Cn(a.target);super(t,z1,n)}};Mn.activators=[{eventName:"onPointerDown",handler:(e,t)=>{let{nativeEvent:a}=e,{onActivation:n}=t;return!a.isPrimary||a.button!==0?!1:(n?.({event:a}),!0)}}];var U1={move:{name:"mousemove"},end:{name:"mouseup"}},Hc;(function(e){e[e.RightClick=2]="RightClick"})(Hc||(Hc={}));var Vc=class extends ql{constructor(t){super(t,U1,Cn(t.event.target))}};Vc.activators=[{eventName:"onMouseDown",handler:(e,t)=>{let{nativeEvent:a}=e,{onActivation:n}=t;return a.button===Hc.RightClick?!1:(n?.({event:a}),!0)}}];var qc={cancel:{name:"touchcancel"},move:{name:"touchmove"},end:{name:"touchend"}},Ir=class extends ql{constructor(t){super(t,qc)}static setup(){return window.addEventListener(qc.move.name,t,{capture:!1,passive:!1}),function(){window.removeEventListener(qc.move.name,t)};function t(){}}};Ir.activators=[{eventName:"onTouchStart",handler:(e,t)=>{let{nativeEvent:a}=e,{onActivation:n}=t,{touches:r}=a;return r.length>1?!1:(n?.({event:a}),!0)}}];var Gl;(function(e){e[e.Pointer=0]="Pointer",e[e.DraggableRect=1]="DraggableRect"})(Gl||(Gl={}));var Mi;(function(e){e[e.TreeOrder=0]="TreeOrder",e[e.ReversedTreeOrder=1]="ReversedTreeOrder"})(Mi||(Mi={}));function A1(e){let{acceleration:t,activator:a=Gl.Pointer,canScroll:n,draggingRect:r,enabled:l,interval:o=5,order:i=Mi.TreeOrder,pointerCoordinates:s,scrollableAncestors:d,scrollableAncestorRects:u,delta:c,threshold:g}=e,h=j1({delta:c,disabled:!l}),[b,v]=vf(),w=(0,k.useRef)({x:0,y:0}),p=(0,k.useRef)({x:0,y:0}),m=(0,k.useMemo)(()=>{switch(a){case Gl.Pointer:return s?{top:s.y,bottom:s.y,left:s.x,right:s.x}:null;case Gl.DraggableRect:return r}},[a,r,s]),f=(0,k.useRef)(null),y=(0,k.useCallback)(()=>{let x=f.current;if(!x)return;let C=w.current.x*p.current.x,S=w.current.y*p.current.y;x.scrollBy(C,S)},[]),_=(0,k.useMemo)(()=>i===Mi.TreeOrder?[...d].reverse():d,[i,d]);(0,k.useEffect)(()=>{if(!l||!d.length||!m){v();return}for(let x of _){if(n?.(x)===!1)continue;let C=d.indexOf(x),S=u[C];if(!S)continue;let{direction:D,speed:E}=L1(x,S,m,t,g);for(let P of["x","y"])h[P][D[P]]||(E[P]=0,D[P]=0);if(E.x>0||E.y>0){v(),f.current=x,b(y,o),w.current=E,p.current=D;return}}w.current={x:0,y:0},p.current={x:0,y:0},v()},[t,y,n,v,l,o,JSON.stringify(m),JSON.stringify(h),b,d,_,u,JSON.stringify(g)])}var O1={x:{[Ie.Backward]:!1,[Ie.Forward]:!1},y:{[Ie.Backward]:!1,[Ie.Forward]:!1}};function j1(e){let{delta:t,disabled:a}=e,n=jl(t);return wr(r=>{if(a||!n||!r)return O1;let l={x:Math.sign(t.x-n.x),y:Math.sign(t.y-n.y)};return{x:{[Ie.Backward]:r.x[Ie.Backward]||l.x===-1,[Ie.Forward]:r.x[Ie.Forward]||l.x===1},y:{[Ie.Backward]:r.y[Ie.Backward]||l.y===-1,[Ie.Forward]:r.y[Ie.Forward]||l.y===1}}},[a,t,n])}function B1(e,t){let a=t!=null?e.get(t):void 0,n=a?a.node.current:null;return wr(r=>{var l;return t==null?null:(l=n??r)!=null?l:null},[n,t])}function G1(e,t){return(0,k.useMemo)(()=>e.reduce((a,n)=>{let{sensor:r}=n,l=r.activators.map(o=>({eventName:o.eventName,handler:t(o.handler,n)}));return[...a,...l]},[]),[e,t])}var $l;(function(e){e[e.Always=0]="Always",e[e.BeforeDragging=1]="BeforeDragging",e[e.WhileDragging=2]="WhileDragging"})($l||($l={}));var Wc;(function(e){e.Optimized="optimized"})(Wc||(Wc={}));var Ef=new Map;function F1(e,t){let{dragging:a,dependencies:n,config:r}=t,[l,o]=(0,k.useState)(null),{frequency:i,measure:s,strategy:d}=r,u=(0,k.useRef)(e),c=w(),g=xr(c),h=(0,k.useCallback)(function(p){p===void 0&&(p=[]),!g.current&&o(m=>m===null?p:m.concat(p.filter(f=>!m.includes(f))))},[g]),b=(0,k.useRef)(null),v=wr(p=>{if(c&&!a)return Ef;if(!p||p===Ef||u.current!==e||l!=null){let m=new Map;for(let f of e){if(!f)continue;if(l&&l.length>0&&!l.includes(f.id)&&f.rect.current){m.set(f.id,f.rect.current);continue}let y=f.node.current,_=y?new Fl(s(y),y):null;f.rect.current=_,_&&m.set(f.id,_)}return m}return p},[e,l,a,c,s]);return(0,k.useEffect)(()=>{u.current=e},[e]),(0,k.useEffect)(()=>{c||h()},[a,c]),(0,k.useEffect)(()=>{l&&l.length>0&&o(null)},[JSON.stringify(l)]),(0,k.useEffect)(()=>{c||typeof i!="number"||b.current!==null||(b.current=setTimeout(()=>{h(),b.current=null},i))},[i,c,h,...n]),{droppableRects:v,measureDroppableContainers:h,measuringScheduled:l!=null};function w(){switch(d){case $l.Always:return!1;case $l.BeforeDragging:return a;default:return!a}}}function Zc(e,t){return wr(a=>e?a||(typeof t=="function"?t(e):e):null,[t,e])}function q1(e,t){return Zc(e,t)}function $1(e){let{callback:t,disabled:a}=e,n=Al(t),r=(0,k.useMemo)(()=>{if(a||typeof window>"u"||typeof window.MutationObserver>"u")return;let{MutationObserver:l}=window;return new l(n)},[n,a]);return(0,k.useEffect)(()=>()=>r?.disconnect(),[r]),r}function Ti(e){let{callback:t,disabled:a}=e,n=Al(t),r=(0,k.useMemo)(()=>{if(a||typeof window>"u"||typeof window.ResizeObserver>"u")return;let{ResizeObserver:l}=window;return new l(n)},[a]);return(0,k.useEffect)(()=>()=>r?.disconnect(),[r]),r}function H1(e){return new Fl(Pn(e),e)}function Nf(e,t,a){t===void 0&&(t=H1);let[n,r]=(0,k.useState)(null);function l(){r(s=>{if(!e)return null;if(e.isConnected===!1){var d;return(d=s??a)!=null?d:null}let u=t(e);return JSON.stringify(s)===JSON.stringify(u)?s:u})}let o=$1({callback(s){if(e)for(let d of s){let{type:u,target:c}=d;if(u==="childList"&&c instanceof HTMLElement&&c.contains(e)){l();break}}}}),i=Ti({callback:l});return ht(()=>{l(),e?(i?.observe(e),o?.observe(document.body,{childList:!0,subtree:!0})):(i?.disconnect(),o?.disconnect())},[e]),n}function V1(e){let t=Zc(e);return Bf(e,t)}var Mf=[];function W1(e){let t=(0,k.useRef)(e),a=wr(n=>e?n&&n!==Mf&&e&&t.current&&e.parentNode===t.current.parentNode?n:Ri(e):Mf,[e]);return(0,k.useEffect)(()=>{t.current=e},[e]),a}function K1(e){let[t,a]=(0,k.useState)(null),n=(0,k.useRef)(e),r=(0,k.useCallback)(l=>{let o=Gc(l.target);o&&a(i=>i?(i.set(o,$c(o)),new Map(i)):null)},[]);return(0,k.useEffect)(()=>{let l=n.current;if(e!==l){o(l);let i=e.map(s=>{let d=Gc(s);return d?(d.addEventListener("scroll",r,{passive:!0}),[d,$c(d)]):null}).filter(s=>s!=null);a(i.length?new Map(i):null),n.current=e}return()=>{o(e),o(l)};function o(i){i.forEach(s=>{let d=Gc(s);d?.removeEventListener("scroll",r)})}},[r,e]),(0,k.useMemo)(()=>e.length?t?Array.from(t.values()).reduce((l,o)=>In(l,o),Ft):Wf(e):Ft,[e,t])}function Pf(e,t){t===void 0&&(t=[]);let a=(0,k.useRef)(null);return(0,k.useEffect)(()=>{a.current=null},t),(0,k.useEffect)(()=>{let n=e!==Ft;n&&!a.current&&(a.current=e),!n&&a.current&&(a.current=null)},[e]),a.current?kr(e,a.current):Ft}function Z1(e){(0,k.useEffect)(()=>{if(!Ul)return;let t=e.map(a=>{let{sensor:n}=a;return n.setup==null?void 0:n.setup()});return()=>{for(let a of t)a?.()}},e.map(t=>{let{sensor:a}=t;return a}))}function Y1(e,t){return(0,k.useMemo)(()=>e.reduce((a,n)=>{let{eventName:r,handler:l}=n;return a[r]=o=>{l(o,t)},a},{}),[e,t])}function Yf(e){return(0,k.useMemo)(()=>e?k1(e):null,[e])}var Rf=[];function Q1(e,t){t===void 0&&(t=Pn);let[a]=e,n=Yf(a?Oe(a):null),[r,l]=(0,k.useState)(Rf);function o(){l(()=>e.length?e.map(s=>Hf(s)?n:new Fl(t(s),s)):Rf)}let i=Ti({callback:o});return ht(()=>{i?.disconnect(),o(),e.forEach(s=>i?.observe(s))},[e]),r}function Qf(e){if(!e)return null;if(e.children.length>1)return e;let t=e.children[0];return _r(t)?t:e}function X1(e){let{measure:t}=e,[a,n]=(0,k.useState)(null),r=(0,k.useCallback)(d=>{for(let{target:u}of d)if(_r(u)){n(c=>{let g=t(u);return c?{...c,width:g.width,height:g.height}:g});break}},[t]),l=Ti({callback:r}),o=(0,k.useCallback)(d=>{let u=Qf(d);l?.disconnect(),u&&l?.observe(u),n(u?t(u):null)},[t,l]),[i,s]=Ol(o);return(0,k.useMemo)(()=>({nodeRef:i,rect:a,setRef:s}),[a,i,s])}var J1=[{sensor:Mn,options:{}},{sensor:Sr,options:{}}],e_={current:{}},Ei={draggable:{measure:Sf},droppable:{measure:Sf,strategy:$l.WhileDragging,frequency:Wc.Optimized},dragOverlay:{measure:Pn}},Nn=class extends Map{get(t){var a;return t!=null&&(a=super.get(t))!=null?a:void 0}toArray(){return Array.from(this.values())}getEnabled(){return this.toArray().filter(t=>{let{disabled:a}=t;return!a})}getNodeFor(t){var a,n;return(a=(n=this.get(t))==null?void 0:n.node.current)!=null?a:void 0}},t_={activatorEvent:null,active:null,activeNode:null,activeNodeRect:null,collisions:null,containerNodeRect:null,draggableNodes:new Map,droppableRects:new Map,droppableContainers:new Nn,over:null,dragOverlay:{nodeRef:{current:null},rect:null,setRef:Ni},scrollableAncestors:[],scrollableAncestorRects:[],measuringConfiguration:Ei,measureDroppableContainers:Ni,windowRect:null,measuringScheduled:!1},Xf={activatorEvent:null,activators:[],active:null,activeNodeRect:null,ariaDescribedById:{draggable:""},dispatch:Ni,draggableNodes:new Map,over:null,measureDroppableContainers:Ni},Hl=(0,k.createContext)(Xf),Jf=(0,k.createContext)(t_);function a_(){return{draggable:{active:null,initialCoordinates:{x:0,y:0},nodes:new Map,translate:{x:0,y:0}},droppable:{containers:new Nn}}}function n_(e,t){switch(t.type){case xe.DragStart:return{...e,draggable:{...e.draggable,initialCoordinates:t.initialCoordinates,active:t.active}};case xe.DragMove:return e.draggable.active==null?e:{...e,draggable:{...e.draggable,translate:{x:t.coordinates.x-e.draggable.initialCoordinates.x,y:t.coordinates.y-e.draggable.initialCoordinates.y}}};case xe.DragEnd:case xe.DragCancel:return{...e,draggable:{...e.draggable,active:null,initialCoordinates:{x:0,y:0},translate:{x:0,y:0}}};case xe.RegisterDroppable:{let{element:a}=t,{id:n}=a,r=new Nn(e.droppable.containers);return r.set(n,a),{...e,droppable:{...e.droppable,containers:r}}}case xe.SetDroppableDisabled:{let{id:a,key:n,disabled:r}=t,l=e.droppable.containers.get(a);if(!l||n!==l.key)return e;let o=new Nn(e.droppable.containers);return o.set(a,{...l,disabled:r}),{...e,droppable:{...e.droppable,containers:o}}}case xe.UnregisterDroppable:{let{id:a,key:n}=t,r=e.droppable.containers.get(a);if(!r||n!==r.key)return e;let l=new Nn(e.droppable.containers);return l.delete(a),{...e,droppable:{...e.droppable,containers:l}}}default:return e}}function r_(e){let{disabled:t}=e,{active:a,activatorEvent:n,draggableNodes:r}=(0,k.useContext)(Hl),l=jl(n),o=jl(a?.id);return(0,k.useEffect)(()=>{if(!t&&!n&&l&&o!=null){if(!Cr(l)||document.activeElement===l.target)return;let i=r.get(o);if(!i)return;let{activatorNode:s,node:d}=i;if(!s.current&&!d.current)return;requestAnimationFrame(()=>{for(let u of[s.current,d.current]){if(!u)continue;let c=xf(u);if(c){c.focus();break}}})}},[n,t,r,o,l]),null}function eh(e,t){let{transform:a,...n}=t;return e!=null&&e.length?e.reduce((r,l)=>l({transform:r,...n}),a):a}function l_(e){return(0,k.useMemo)(()=>({draggable:{...Ei.draggable,...e?.draggable},droppable:{...Ei.droppable,...e?.droppable},dragOverlay:{...Ei.dragOverlay,...e?.dragOverlay}}),[e?.draggable,e?.droppable,e?.dragOverlay])}function o_(e){let{activeNode:t,measure:a,initialRect:n,config:r=!0}=e,l=(0,k.useRef)(!1),{x:o,y:i}=typeof r=="boolean"?{x:r,y:r}:r;ht(()=>{if(!o&&!i||!t){l.current=!1;return}if(l.current||!n)return;let d=t?.node.current;if(!d||d.isConnected===!1)return;let u=a(d),c=Bf(u,n);if(o||(c.x=0),i||(c.y=0),l.current=!0,Math.abs(c.x)>0||Math.abs(c.y)>0){let g=Ff(d);g&&g.scrollBy({top:c.y,left:c.x})}},[t,o,i,n,a])}var zi=(0,k.createContext)({...Ft,scaleX:1,scaleY:1}),en;(function(e){e[e.Uninitialized=0]="Uninitialized",e[e.Initializing=1]="Initializing",e[e.Initialized=2]="Initialized"})(en||(en={}));var th=(0,k.memo)(function(t){var a,n,r,l;let{id:o,accessibility:i,autoScroll:s=!0,children:d,sensors:u=J1,collisionDetection:c=h1,measuring:g,modifiers:h,...b}=t,v=(0,k.useReducer)(n_,void 0,a_),[w,p]=v,[m,f]=o1(),[y,_]=(0,k.useState)(en.Uninitialized),x=y===en.Initialized,{draggable:{active:C,nodes:S,translate:D},droppable:{containers:E}}=w,P=C!=null?S.get(C):null,T=(0,k.useRef)({initial:null,translated:null}),G=(0,k.useMemo)(()=>{var Pe;return C!=null?{id:C,data:(Pe=P?.data)!=null?Pe:e_,rect:T}:null},[C,P]),W=(0,k.useRef)(null),[Ge,nt]=(0,k.useState)(null),[we,Nt]=(0,k.useState)(null),Fe=xr(b,Object.values(b)),Q=Sn("DndDescribedBy",o),Mt=(0,k.useMemo)(()=>E.getEnabled(),[E]),ke=l_(g),{droppableRects:rt,measureDroppableContainers:ia,measuringScheduled:sa}=F1(Mt,{dragging:x,dependencies:[D.x,D.y],config:ke.droppable}),Le=B1(S,C),Bn=(0,k.useMemo)(()=>we?Bl(we):null,[we]),Ze=Rb(),Pt=q1(Le,ke.draggable.measure);o_({activeNode:C!=null?S.get(C):null,config:Ze.layoutShiftCompensation,initialRect:Pt,measure:ke.draggable.measure});let H=Nf(Le,ke.draggable.measure,Pt),on=Nf(Le?Le.parentElement:null),lt=(0,k.useRef)({activatorEvent:null,active:null,activeNode:Le,collisionRect:null,collisions:null,droppableRects:rt,draggableNodes:S,draggingNode:null,draggingNodeRect:null,droppableContainers:E,over:null,scrollableAncestors:[],scrollAdjustedTranslate:null}),da=E.getNodeFor((a=lt.current.over)==null?void 0:a.id),Rt=X1({measure:ke.dragOverlay.measure}),Ht=(n=Rt.nodeRef.current)!=null?n:Le,Ia=x?(r=Rt.rect)!=null?r:H:null,X=!!(Rt.nodeRef.current&&Rt.rect),ie=V1(X?null:H),La=Yf(Ht?Oe(Ht):null),Da=W1(x?da??Le:null),ao=Q1(Da),no=eh(h,{transform:{x:D.x-ie.x,y:D.y-ie.y,scaleX:1,scaleY:1},activatorEvent:we,active:G,activeNodeRect:H,containerNodeRect:on,draggingNodeRect:Ia,over:lt.current.over,overlayNodeRect:Rt.rect,scrollableAncestors:Da,scrollableAncestorRects:ao,windowRect:La}),Nu=Bn?In(Bn,D):null,Mu=K1(Da),Ib=Pf(Mu),Lb=Pf(Mu,[H]),Gn=In(no,Ib),Fn=Ia?_1(Ia,no):null,Br=G&&Fn?c({active:G,collisionRect:Fn,droppableRects:rt,droppableContainers:Mt,pointerCoordinates:Nu}):null,Pu=Of(Br,"id"),[Ea,Ru]=(0,k.useState)(null),Db=X?no:In(no,Lb),Eb=b1(Db,(l=Ea?.rect)!=null?l:null,H),ys=(0,k.useRef)(null),Tu=(0,k.useCallback)((Pe,ot)=>{let{sensor:it,options:Na}=ot;if(W.current==null)return;let bt=S.get(W.current);if(!bt)return;let st=Pe.nativeEvent,Vt=new it({active:W.current,activeNode:bt,event:st,options:Na,context:lt,onAbort(De){if(!S.get(De))return;let{onDragAbort:Wt}=Fe.current,ca={id:De};Wt?.(ca),m({type:"onDragAbort",event:ca})},onPending(De,Ma,Wt,ca){if(!S.get(De))return;let{onDragPending:Fr}=Fe.current,Pa={id:De,constraint:Ma,initialCoordinates:Wt,offset:ca};Fr?.(Pa),m({type:"onDragPending",event:Pa})},onStart(De){let Ma=W.current;if(Ma==null)return;let Wt=S.get(Ma);if(!Wt)return;let{onDragStart:ca}=Fe.current,Gr={activatorEvent:st,active:{id:Ma,data:Wt.data,rect:T}};(0,Dn.unstable_batchedUpdates)(()=>{ca?.(Gr),_(en.Initializing),p({type:xe.DragStart,initialCoordinates:De,active:Ma}),m({type:"onDragStart",event:Gr}),nt(ys.current),Nt(st)})},onMove(De){p({type:xe.DragMove,coordinates:De})},onEnd:qn(xe.DragEnd),onCancel:qn(xe.DragCancel)});ys.current=Vt;function qn(De){return async function(){let{active:Wt,collisions:ca,over:Gr,scrollAdjustedTranslate:Fr}=lt.current,Pa=null;if(Wt&&Fr){let{cancelDrop:qr}=Fe.current;Pa={activatorEvent:st,active:Wt,collisions:ca,delta:Fr,over:Gr},De===xe.DragEnd&&typeof qr=="function"&&await Promise.resolve(qr(Pa))&&(De=xe.DragCancel)}W.current=null,(0,Dn.unstable_batchedUpdates)(()=>{p({type:De}),_(en.Uninitialized),Ru(null),nt(null),Nt(null),ys.current=null;let qr=De===xe.DragEnd?"onDragEnd":"onDragCancel";if(Pa){let bs=Fe.current[qr];bs?.(Pa),m({type:qr,event:Pa})}})}}},[S]),Nb=(0,k.useCallback)((Pe,ot)=>(it,Na)=>{let bt=it.nativeEvent,st=S.get(Na);if(W.current!==null||!st||bt.dndKit||bt.defaultPrevented)return;let Vt={active:st};Pe(it,ot.options,Vt)===!0&&(bt.dndKit={capturedBy:ot.sensor},W.current=Na,Tu(it,ot))},[S,Tu]),zu=G1(u,Nb);Z1(u),ht(()=>{H&&y===en.Initializing&&_(en.Initialized)},[H,y]),(0,k.useEffect)(()=>{let{onDragMove:Pe}=Fe.current,{active:ot,activatorEvent:it,collisions:Na,over:bt}=lt.current;if(!ot||!it)return;let st={active:ot,activatorEvent:it,collisions:Na,delta:{x:Gn.x,y:Gn.y},over:bt};(0,Dn.unstable_batchedUpdates)(()=>{Pe?.(st),m({type:"onDragMove",event:st})})},[Gn.x,Gn.y]),(0,k.useEffect)(()=>{let{active:Pe,activatorEvent:ot,collisions:it,droppableContainers:Na,scrollAdjustedTranslate:bt}=lt.current;if(!Pe||W.current==null||!ot||!bt)return;let{onDragOver:st}=Fe.current,Vt=Na.get(Pu),qn=Vt&&Vt.rect.current?{id:Vt.id,rect:Vt.rect.current,data:Vt.data,disabled:Vt.disabled}:null,De={active:Pe,activatorEvent:ot,collisions:it,delta:{x:bt.x,y:bt.y},over:qn};(0,Dn.unstable_batchedUpdates)(()=>{Ru(qn),st?.(De),m({type:"onDragOver",event:De})})},[Pu]),ht(()=>{lt.current={activatorEvent:we,active:G,activeNode:Le,collisionRect:Fn,collisions:Br,droppableRects:rt,draggableNodes:S,draggingNode:Ht,draggingNodeRect:Ia,droppableContainers:E,over:Ea,scrollableAncestors:Da,scrollAdjustedTranslate:Gn},T.current={initial:Ia,translated:Fn}},[G,Le,Br,Fn,S,Ht,Ia,rt,E,Ea,Da,Gn]),A1({...Ze,delta:D,draggingRect:Fn,pointerCoordinates:Nu,scrollableAncestors:Da,scrollableAncestorRects:ao});let Mb=(0,k.useMemo)(()=>({active:G,activeNode:Le,activeNodeRect:H,activatorEvent:we,collisions:Br,containerNodeRect:on,dragOverlay:Rt,draggableNodes:S,droppableContainers:E,droppableRects:rt,over:Ea,measureDroppableContainers:ia,scrollableAncestors:Da,scrollableAncestorRects:ao,measuringConfiguration:ke,measuringScheduled:sa,windowRect:La}),[G,Le,H,we,Br,on,Rt,S,E,rt,Ea,ia,Da,ao,ke,sa,La]),Pb=(0,k.useMemo)(()=>({activatorEvent:we,activators:zu,active:G,activeNodeRect:H,ariaDescribedById:{draggable:Q},dispatch:p,draggableNodes:S,over:Ea,measureDroppableContainers:ia}),[we,zu,G,H,p,Q,S,Ea,ia]);return k.default.createElement(Uf.Provider,{value:f},k.default.createElement(Hl.Provider,{value:Pb},k.default.createElement(Jf.Provider,{value:Mb},k.default.createElement(zi.Provider,{value:Eb},d)),k.default.createElement(r_,{disabled:i?.restoreFocus===!1})),k.default.createElement(d1,{...i,hiddenTextDescribedById:Q}));function Rb(){let Pe=Ge?.autoScrollEnabled===!1,ot=typeof s=="object"?s.enabled===!1:s===!1,it=x&&!Pe&&!ot;return typeof s=="object"?{...s,enabled:it}:{enabled:it}}}),i_=(0,k.createContext)(null),Tf="button",s_="Draggable";function ah(e){let{id:t,data:a,disabled:n=!1,attributes:r}=e,l=Sn(s_),{activators:o,activatorEvent:i,active:s,activeNodeRect:d,ariaDescribedById:u,draggableNodes:c,over:g}=(0,k.useContext)(Hl),{role:h=Tf,roleDescription:b="draggable",tabIndex:v=0}=r??{},w=s?.id===t,p=(0,k.useContext)(w?zi:i_),[m,f]=Ol(),[y,_]=Ol(),x=Y1(o,t),C=xr(a);ht(()=>(c.set(t,{id:t,key:l,node:m,activatorNode:y,data:C}),()=>{let D=c.get(t);D&&D.key===l&&c.delete(t)}),[c,t]);let S=(0,k.useMemo)(()=>({role:h,tabIndex:v,"aria-disabled":n,"aria-pressed":w&&h===Tf?!0:void 0,"aria-roledescription":b,"aria-describedby":u.draggable}),[n,h,v,w,b,u.draggable]);return{active:s,activatorEvent:i,activeNodeRect:d,attributes:S,isDragging:w,listeners:n?void 0:x,node:m,over:g,setNodeRef:f,setActivatorNodeRef:_,transform:p}}function Rn(){return(0,k.useContext)(Jf)}var d_="Droppable",c_={timeout:25};function Vl(e){let{data:t,disabled:a=!1,id:n,resizeObserverConfig:r}=e,l=Sn(d_),{active:o,dispatch:i,over:s,measureDroppableContainers:d}=(0,k.useContext)(Hl),u=(0,k.useRef)({disabled:a}),c=(0,k.useRef)(!1),g=(0,k.useRef)(null),h=(0,k.useRef)(null),{disabled:b,updateMeasurementsFor:v,timeout:w}={...c_,...r},p=xr(v??n),m=(0,k.useCallback)(()=>{if(!c.current){c.current=!0;return}h.current!=null&&clearTimeout(h.current),h.current=setTimeout(()=>{d(Array.isArray(p.current)?p.current:[p.current]),h.current=null},w)},[w]),f=Ti({callback:m,disabled:b||!o}),y=(0,k.useCallback)((S,D)=>{f&&(D&&(f.unobserve(D),c.current=!1),S&&f.observe(S))},[f]),[_,x]=Ol(y),C=xr(t);return(0,k.useEffect)(()=>{!f||!_.current||(f.disconnect(),c.current=!1,f.observe(_.current))},[_,f]),(0,k.useEffect)(()=>(i({type:xe.RegisterDroppable,element:{id:n,key:l,disabled:a,node:_,rect:g,data:C}}),()=>i({type:xe.UnregisterDroppable,key:l,id:n})),[n]),(0,k.useEffect)(()=>{a!==u.current.disabled&&(i({type:xe.SetDroppableDisabled,id:n,key:l,disabled:a}),u.current.disabled=a)},[n,l,a,i]),{active:o,rect:g,isOver:s?.id===n,node:_,over:s,setNodeRef:x}}function u_(e){let{animation:t,children:a}=e,[n,r]=(0,k.useState)(null),[l,o]=(0,k.useState)(null),i=jl(a);return!a&&!n&&i&&r(i),ht(()=>{if(!l)return;let s=n?.key,d=n?.props.id;if(s==null||d==null){r(null);return}Promise.resolve(t(d,l)).then(()=>{r(null)})},[t,n,l]),k.default.createElement(k.default.Fragment,null,a,n?(0,k.cloneElement)(n,{ref:o}):null)}var m_={x:0,y:0,scaleX:1,scaleY:1};function g_(e){let{children:t}=e;return k.default.createElement(Hl.Provider,{value:Xf},k.default.createElement(zi.Provider,{value:m_},t))}var p_={position:"fixed",touchAction:"none"},f_=e=>Cr(e)?"transform 250ms ease":void 0,h_=(0,k.forwardRef)((e,t)=>{let{as:a,activatorEvent:n,adjustScale:r,children:l,className:o,rect:i,style:s,transform:d,transition:u=f_}=e;if(!i)return null;let c=r?d:{...d,scaleX:1,scaleY:1},g={...p_,width:i.width,height:i.height,top:i.top,left:i.left,transform:ft.Transform.toString(c),transformOrigin:r&&n?u1(n,i):void 0,transition:typeof u=="function"?u(n):u,...s};return k.default.createElement(a,{className:o,style:g,ref:t},l)}),y_=e=>t=>{let{active:a,dragOverlay:n}=t,r={},{styles:l,className:o}=e;if(l!=null&&l.active)for(let[i,s]of Object.entries(l.active))s!==void 0&&(r[i]=a.node.style.getPropertyValue(i),a.node.style.setProperty(i,s));if(l!=null&&l.dragOverlay)for(let[i,s]of Object.entries(l.dragOverlay))s!==void 0&&n.node.style.setProperty(i,s);return o!=null&&o.active&&a.node.classList.add(o.active),o!=null&&o.dragOverlay&&n.node.classList.add(o.dragOverlay),function(){for(let[s,d]of Object.entries(r))a.node.style.setProperty(s,d);o!=null&&o.active&&a.node.classList.remove(o.active)}},b_=e=>{let{transform:{initial:t,final:a}}=e;return[{transform:ft.Transform.toString(t)},{transform:ft.Transform.toString(a)}]},v_={duration:250,easing:"ease",keyframes:b_,sideEffects:y_({styles:{active:{opacity:"0"}}})};function __(e){let{config:t,draggableNodes:a,droppableContainers:n,measuringConfiguration:r}=e;return Al((l,o)=>{if(t===null)return;let i=a.get(l);if(!i)return;let s=i.node.current;if(!s)return;let d=Qf(o);if(!d)return;let{transform:u}=Oe(o).getComputedStyle(o),c=Gf(u);if(!c)return;let g=typeof t=="function"?t:x_(t);return Kf(s,r.draggable.measure),g({active:{id:l,data:i.data,node:s,rect:r.draggable.measure(s)},draggableNodes:a,dragOverlay:{node:o,rect:r.dragOverlay.measure(d)},droppableContainers:n,measuringConfiguration:r,transform:c})})}function x_(e){let{duration:t,easing:a,sideEffects:n,keyframes:r}={...v_,...e};return l=>{let{active:o,dragOverlay:i,transform:s,...d}=l;if(!t)return;let u={x:i.rect.left-o.rect.left,y:i.rect.top-o.rect.top},c={scaleX:s.scaleX!==1?o.rect.width*s.scaleX/i.rect.width:1,scaleY:s.scaleY!==1?o.rect.height*s.scaleY/i.rect.height:1},g={x:s.x-u.x,y:s.y-u.y,...c},h=r({...d,active:o,dragOverlay:i,transform:{initial:s,final:g}}),[b]=h,v=h[h.length-1];if(JSON.stringify(b)===JSON.stringify(v))return;let w=n?.({active:o,dragOverlay:i,...d}),p=i.node.animate(h,{duration:t,easing:a,fill:"forwards"});return new Promise(m=>{p.onfinish=()=>{w?.(),m()}})}}var zf=0;function w_(e){return(0,k.useMemo)(()=>{if(e!=null)return zf++,zf},[e])}var nh=k.default.memo(e=>{let{adjustScale:t=!1,children:a,dropAnimation:n,style:r,transition:l,modifiers:o,wrapperElement:i="div",className:s,zIndex:d=999}=e,{activatorEvent:u,active:c,activeNodeRect:g,containerNodeRect:h,draggableNodes:b,droppableContainers:v,dragOverlay:w,over:p,measuringConfiguration:m,scrollableAncestors:f,scrollableAncestorRects:y,windowRect:_}=Rn(),x=(0,k.useContext)(zi),C=w_(c?.id),S=eh(o,{activatorEvent:u,active:c,activeNodeRect:g,containerNodeRect:h,draggingNodeRect:w.rect,over:p,overlayNodeRect:w.rect,scrollableAncestors:f,scrollableAncestorRects:y,transform:x,windowRect:_}),D=Zc(g),E=__({config:n,draggableNodes:b,droppableContainers:v,measuringConfiguration:m}),P=D?w.setRef:void 0;return k.default.createElement(g_,null,k.default.createElement(u_,{animation:E},c&&C?k.default.createElement(h_,{key:C,id:c.id,ref:P,as:i,activatorEvent:u,adjustScale:t,className:s,transition:l,rect:D,style:{zIndex:d,...r},transform:S},a):null))});var rh=e=>{let t=jf(e);if(t.length<2)return t;let a=r=>{let l=e.droppableRects.get(r);return l?l.width*l.height:1/0},n=r=>e.droppableRects.get(r)?.top??-1/0;return[...t].sort((r,l)=>{let o=a(r.id),i=a(l.id);return Math.abs(o-i)>Math.max(o,i)*.01?o-i:n(l.id)-n(r.id)})};var lh=L(A(),1);function oh(){let{active:e,measureDroppableContainers:t}=Rn(),a=e!=null;return(0,lh.useEffect)(()=>{if(!a)return;let n=0,r=()=>{n||(n=requestAnimationFrame(()=>{n=0,t([])}))};return window.addEventListener("scroll",r,{capture:!0,passive:!0}),()=>{window.removeEventListener("scroll",r,{capture:!0}),n&&cancelAnimationFrame(n)}},[a,t]),null}var k_={delay:250,tolerance:8},C_={distance:4},S_="button, input, select, textarea, a",[ih]=Mn.activators,[sh]=Ir.activators,Yc=class extends Mn{static activators=[{eventName:ih.eventName,handler:(...t)=>{let[a]=t;return a.nativeEvent.pointerType==="touch"?!1:ih.handler(...t)}}]},Qc=class extends Ir{static activators=[{eventName:sh.eventName,handler:(...t)=>{let a=t[0].nativeEvent.target;return a instanceof Element&&a.closest(S_)?!1:sh.handler(...t)}}]};function dh(){return Af(Pi(Yc,{activationConstraint:C_}),Pi(Qc,{activationConstraint:k_}),Pi(Sr))}var uh=L(A(),1),I_=12,ch=e=>e!==void 0&&Math.hypot(e.x,e.y)>I_;function mh(){let e=(0,uh.useRef)(!1);return{onDragStart:()=>{e.current=!1},onDragMove:t=>{ch(t.delta)&&(e.current=!0)},wasHold:t=>t.activatorEvent?.type==="touchstart"&&!e.current&&!ch(t.delta)}}var me=L(A());function Oi(e,t,a){let n=e.slice();return n.splice(a<0?n.length+a:a,0,n.splice(t,1)[0]),n}function L_(e,t){return e.reduce((a,n,r)=>{let l=t.get(n);return l&&(a[r]=l),a},Array(e.length))}function Ui(e){return e!==null&&e>=0}function D_(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let a=0;a<e.length;a++)if(e[a]!==t[a])return!1;return!0}function E_(e){return typeof e=="boolean"?{draggable:e,droppable:e}:e}var Wl=e=>{let{rects:t,activeIndex:a,overIndex:n,index:r}=e,l=Oi(t,n,a),o=t[r],i=l[r];return!i||!o?null:{x:i.left-o.left,y:i.top-o.top,scaleX:i.width/o.width,scaleY:i.height/o.height}};var Ai={scaleX:1,scaleY:1},gh=e=>{var t;let{activeIndex:a,activeNodeRect:n,index:r,rects:l,overIndex:o}=e,i=(t=l[a])!=null?t:n;if(!i)return null;if(r===a){let d=l[o];return d?{x:0,y:a<o?d.top+d.height-(i.top+i.height):d.top-i.top,...Ai}:null}let s=N_(l,r,a);return r>a&&r<=o?{x:0,y:-i.height-s,...Ai}:r<a&&r>=o?{x:0,y:i.height+s,...Ai}:{x:0,y:0,...Ai}};function N_(e,t,a){let n=e[t],r=e[t-1],l=e[t+1];return n?a<t?r?n.top-(r.top+r.height):l?l.top-(n.top+n.height):0:l?l.top-(n.top+n.height):r?n.top-(r.top+r.height):0:0}var ph="Sortable",fh=me.default.createContext({activeIndex:-1,containerId:ph,disableTransforms:!1,items:[],overIndex:-1,useDragOverlay:!1,sortedRects:[],strategy:Wl,disabled:{draggable:!1,droppable:!1}});function hh(e){let{children:t,id:a,items:n,strategy:r=Wl,disabled:l=!1}=e,{active:o,dragOverlay:i,droppableRects:s,over:d,measureDroppableContainers:u}=Rn(),c=Sn(ph,a),g=i.rect!==null,h=(0,me.useMemo)(()=>n.map(x=>typeof x=="object"&&"id"in x?x.id:x),[n]),b=o!=null,v=o?h.indexOf(o.id):-1,w=d?h.indexOf(d.id):-1,p=(0,me.useRef)(h),m=!D_(h,p.current),f=w!==-1&&v===-1||m,y=E_(l);ht(()=>{m&&b&&u(h)},[m,h,b,u]),(0,me.useEffect)(()=>{p.current=h},[h]);let _=(0,me.useMemo)(()=>({activeIndex:v,containerId:c,disabled:y,disableTransforms:f,items:h,overIndex:w,useDragOverlay:g,sortedRects:L_(h,s),strategy:r}),[v,c,y.draggable,y.droppable,f,h,w,s,g,r]);return me.default.createElement(fh.Provider,{value:_},t)}var M_=e=>{let{id:t,items:a,activeIndex:n,overIndex:r}=e;return Oi(a,n,r).indexOf(t)},P_=e=>{let{containerId:t,isSorting:a,wasDragging:n,index:r,items:l,newIndex:o,previousItems:i,previousContainerId:s,transition:d}=e;return!d||!n||i!==l&&r===o?!1:a?!0:o!==r&&t===s},R_={duration:200,easing:"ease"},yh="transform",T_=ft.Transition.toString({property:yh,duration:0,easing:"linear"}),z_={roleDescription:"sortable"};function U_(e){let{disabled:t,index:a,node:n,rect:r}=e,[l,o]=(0,me.useState)(null),i=(0,me.useRef)(a);return ht(()=>{if(!t&&a!==i.current&&n.current){let s=r.current;if(s){let d=Pn(n.current,{ignoreTransform:!0}),u={x:s.left-d.left,y:s.top-d.top,scaleX:s.width/d.width,scaleY:s.height/d.height};(u.x||u.y)&&o(u)}}a!==i.current&&(i.current=a)},[t,a,n,r]),(0,me.useEffect)(()=>{l&&o(null)},[l]),l}function ji(e){let{animateLayoutChanges:t=P_,attributes:a,disabled:n,data:r,getNewIndex:l=M_,id:o,strategy:i,resizeObserverConfig:s,transition:d=R_}=e,{items:u,containerId:c,activeIndex:g,disabled:h,disableTransforms:b,sortedRects:v,overIndex:w,useDragOverlay:p,strategy:m}=(0,me.useContext)(fh),f=A_(n,h),y=u.indexOf(o),_=(0,me.useMemo)(()=>({sortable:{containerId:c,index:y,items:u},...r}),[c,r,y,u]),x=(0,me.useMemo)(()=>u.slice(u.indexOf(o)),[u,o]),{rect:C,node:S,isOver:D,setNodeRef:E}=Vl({id:o,data:_,disabled:f.droppable,resizeObserverConfig:{updateMeasurementsFor:x,...s}}),{active:P,activatorEvent:T,activeNodeRect:G,attributes:W,setNodeRef:Ge,listeners:nt,isDragging:we,over:Nt,setActivatorNodeRef:Fe,transform:Q}=ah({id:o,data:_,attributes:{...z_,...a},disabled:f.draggable}),Mt=bf(E,Ge),ke=!!P,rt=ke&&!b&&Ui(g)&&Ui(w),ia=!p&&we,sa=ia&&rt?Q:null,Bn=rt?sa??(i??m)({rects:v,activeNodeRect:G,activeIndex:g,overIndex:w,index:y}):null,Ze=Ui(g)&&Ui(w)?l({id:o,items:u,activeIndex:g,overIndex:w}):y,Pt=P?.id,H=(0,me.useRef)({activeId:Pt,items:u,newIndex:Ze,containerId:c}),on=u!==H.current.items,lt=t({active:P,containerId:c,isDragging:we,isSorting:ke,id:o,index:y,items:u,newIndex:H.current.newIndex,previousItems:H.current.items,previousContainerId:H.current.containerId,transition:d,wasDragging:H.current.activeId!=null}),da=U_({disabled:!lt,index:y,node:S,rect:C});return(0,me.useEffect)(()=>{ke&&H.current.newIndex!==Ze&&(H.current.newIndex=Ze),c!==H.current.containerId&&(H.current.containerId=c),u!==H.current.items&&(H.current.items=u)},[ke,Ze,c,u]),(0,me.useEffect)(()=>{if(Pt===H.current.activeId)return;if(Pt&&!H.current.activeId){H.current.activeId=Pt;return}let Ht=setTimeout(()=>{H.current.activeId=Pt},50);return()=>clearTimeout(Ht)},[Pt]),{active:P,activeIndex:g,attributes:W,data:_,rect:C,index:y,newIndex:Ze,items:u,isOver:D,isSorting:ke,isDragging:we,listeners:nt,node:S,overIndex:w,over:Nt,setNodeRef:Mt,setActivatorNodeRef:Fe,setDroppableNodeRef:E,setDraggableNodeRef:Ge,transform:da??Bn,transition:Rt()};function Rt(){if(da||on&&H.current.newIndex===y)return T_;if(!(ia&&!Cr(T)||!d)&&(ke||lt))return ft.Transition.toString({...d,property:yh})}}function A_(e,t){var a,n;return typeof e=="boolean"?{draggable:e,droppable:!1}:{draggable:(a=e?.draggable)!=null?a:t.draggable,droppable:(n=e?.droppable)!=null?n:t.droppable}}var O4=[$.Down,$.Right,$.Up,$.Left];var wa=["comandante","comandanteParceiro","mainDeck","sideboard","maybeboard"];function Lt(e){return e==="comandante"||e==="comandanteParceiro"}function ea(e){return new Set(["Plains","Island","Swamp","Mountain","Forest","Wastes"]).has(e.trim())}function ae(e,t){return t==="pt"?e.pageNamePt??e.name:e.name}var Lr=["Creature","Planeswalker","Instant","Sorcery","Artifact","Enchantment","Battle","Land","Other"],O_=["W","U","B","R","G"],j_={W:"White",U:"Blue",B:"Black",R:"Red",G:"Green"},_h={Creature:"Criatura",Planeswalker:"Planeswalker",Instant:"M\xE1gica Instant\xE2nea",Sorcery:"Feiti\xE7o",Artifact:"Artefato",Enchantment:"Encantamento",Battle:"Batalha",Land:"Terreno",Other:"Outro"},Gi={Creature:"Criaturas",Planeswalker:"Planeswalkers",Instant:"M\xE1gicas Instant\xE2neas",Sorcery:"Feiti\xE7os",Artifact:"Artefatos",Enchantment:"Encantamentos",Battle:"Batalhas",Land:"Terrenos",Other:"Outros"},xh={Colorless:"Incolor",White:"Branco",Blue:"Azul",Black:"Preto",Red:"Vermelho",Green:"Verde",Multicolor:"Multicolor"};function Dr(e){if(!e)return"Other";for(let t of Lr)if(e.includes(t))return t;return"Other"}function bh(e){if(!e||e.length===0)return"0-colorless";if(e.length>1)return"9-multi";let t=O_.indexOf(e[0]);return`1-${t===-1?9:t}`}function wh(e){return!e||e.length===0?"Colorless":e.length>1?"Multicolor":j_[e[0]]??"Colorless"}function kh(e){return Dr(e.enrichment?.typeLine)}function ka(e,t){return t==="color"?wh(e.enrichment?.colorIdentity):t==="cmc"?e.enrichment?.cmc!==void 0?String(e.enrichment.cmc):"?":kh(e)}function vh(e){return e.enrichment?.cmc??0}function B_(e,t){return bh(e.enrichment?.colorIdentity).localeCompare(bh(t.enrichment?.colorIdentity))}function Ch(e,t,a){let n=a==="pt"?"pt-BR":void 0;return ae(e,a).localeCompare(ae(t,a),n)}function G_(e,t){return e.pageLowestPrice===void 0&&t.pageLowestPrice===void 0?0:e.pageLowestPrice===void 0?1:t.pageLowestPrice===void 0?-1:t.pageLowestPrice-e.pageLowestPrice}function F_(e,t){switch(e){case"name":return(a,n)=>Ch(a,n,t);case"color":return B_;case"price":return G_;case"cmc":return(a,n)=>vh(a)-vh(n)}}function Xc(e,t,a,n,r){let l=d=>d.customOrder?.axis===t&&d.customOrder?.groupKey===a,o=e.filter(l).sort((d,u)=>d.customOrder.rank-u.customOrder.rank),i=F_(n,r),s=e.filter(d=>!l(d)).sort((d,u)=>i(d,u)||Ch(d,u,"en"));return[...o,...s]}function q_(e,t,a){let n=new Map;for(let l of e){let o=kh(l),i=n.get(o)??[];i.push(l),n.set(o,i)}let r=[];for(let l of Lr){let o=n.get(l);!o||o.length===0||r.push({type:l,cards:Xc(o,"type",l,t,a)})}return r}var $_=["Colorless","White","Blue","Black","Red","Green","Multicolor"];function H_(e,t,a){let n=new Map;for(let l of e){let o=wh(l.enrichment?.colorIdentity),i=n.get(o)??[];i.push(l),n.set(o,i)}let r=[];for(let l of $_){let o=n.get(l);!o||o.length===0||r.push({type:l,cards:Xc(o,"color",l,t,a)})}return r}var Bi="unknown";function V_(e,t,a){let n=new Map;for(let i of e){let s=i.enrichment?.cmc??Bi,d=n.get(s)??[];d.push(i),n.set(s,d)}let r=[...n.keys()].filter(i=>typeof i=="number").sort((i,s)=>i-s),l=n.has(Bi)?[...r,Bi]:r,o=[];for(let i of l){let s=n.get(i);if(!s||s.length===0)continue;let d=i===Bi?"?":String(i);o.push({type:d,cards:Xc(s,"cmc",d,t,a)})}return o}function Er(e,t="type",a="cmc",n="en"){return t==="color"?H_(e,a,n):t==="cmc"?V_(e,a,n):q_(e,a,n)}function Sh(e,t,a,n){let r=Fi(e);return wa.flatMap(l=>Lt(l)?r[l]:Er(r[l],t,a,n).flatMap(o=>o.cards))}function Fi(e){let t={comandante:[],comandanteParceiro:[],mainDeck:[],sideboard:[],maybeboard:[]};for(let a of e)t[a.zone].push(a);return t}var W_=new Set(wa);function K_(e){return typeof e=="string"&&W_.has(e)}function Z_(e){let t=e.over?.id;return K_(t)?t:void 0}function Ih(e,t,a,n,r,l=!1){let o=e.active.id,i=Z_(e);if(i)return{kind:"move",cardId:o,toZone:i};let s=e.over?.id;if(s===void 0)return{kind:"noop"};let d=t.find(m=>m.id===o),u=t.find(m=>m.id===s);if(!d||!u||d.id===u.id)return{kind:"noop"};if(d.zone!==u.zone){let m=Y_(d,u,t,a,n,r,l);return{kind:"move",cardId:o,toZone:u.zone,...m&&{place:m}}}let c=ka(d,a),g=ka(u,a);if(c!==g)return{kind:"noop"};let h=t.filter(m=>m.zone===d.zone),b=Er(h,a,n,r).find(m=>m.type===c);if(!b)return{kind:"noop"};let v=b.cards.map(m=>m.id),w=v.indexOf(d.id),p=v.indexOf(u.id);return w===-1||p===-1?{kind:"noop"}:{kind:"reorder",groupingAxis:a,groupKey:c,orderedCardIds:Oi(v,w,p)}}function Lh(e,t,a,n=!1){if(!e||!t||e.id===t.id)return{kind:"none"};if(e.zone!==t.zone)return!Dh(t.zone)&&ka(e,a)===ka(t,a)?{kind:"move",toZone:t.zone,gap:{cardId:t.id,after:n}}:{kind:"move",toZone:t.zone};let r=ka(t,a);return ka(e,a)!==r?{kind:"blocked",zone:t.zone,groupKey:r}:{kind:"none"}}function Dh(e){return e==="comandante"||e==="comandanteParceiro"}function Y_(e,t,a,n,r,l,o){if(Dh(t.zone))return;let i=ka(t,n);if(ka(e,n)!==i)return;let s=Er(a.filter(c=>c.zone===t.zone),n,r,l).find(c=>c.type===i);if(!s)return;let d=s.cards.map(c=>c.id),u=d.indexOf(t.id);if(u!==-1)return d.splice(u+(o?1:0),0,e.id),{groupingAxis:n,groupKey:i,orderedCardIds:d}}function Kl(e,t,a){return!e||!t?!1:a?e.left+e.width/2>t.left+t.width/2:e.top+e.height/2>t.top+t.height/2}var Q_=500,X_=new Set(["mainDeck","comandanteParceiro","sideboard"]);function Jc(e){return X_.has(e.zone)&&!ea(e.name)}function Eh(e,t=Q_){let a=0,n=[];for(let l of e)if(Jc(l)){if(l.pageLowestPrice===void 0){n.push(l);continue}a+=l.pageLowestPrice*l.quantity}let r=a>t;return{cap:t,total:a,isOverCap:r,overAmount:r?a-t:0,isComplete:n.length===0,cardsMissingPrice:n}}var J_=new Set(["comandante","comandanteParceiro","mainDeck","sideboard"]);function Nh(e){let t=0,a=[];for(let n of e)if(J_.has(n.zone)){if(n.pageLowestPrice===void 0){a.push(n);continue}t+=n.pageLowestPrice*n.quantity}return{total:t,isComplete:a.length===0,cardsMissingPrice:a}}var ex=new Set(["mainDeck","comandanteParceiro"]);function tx(e){return ex.has(e.zone)}function Mh(e,t=99){let a=0;for(let r of e)tx(r)&&(a+=r.quantity);let n=a>t;return{cap:t,total:a,isOverCap:n,overAmount:n?a-t:0}}var ax=new Set(["comandante","comandanteParceiro","mainDeck"]);function Ph(e){let t=0;for(let a of e)ax.has(a.zone)&&(t+=a.quantity);return t}var Rh={asOf:"2026-07-27",source:"https://www.duelcommander.org/banlist/",bannedAsCompanion:["Lutri, the Spellchaser"],bannedAsCommander:["Ajani, Nacatl Pariah // Ajani, Nacatl Avenger","Arahbo, Roar of the World","Derevi, Empyrial Tactician","Dihada, Binder of Wills","Edgar Markov","Edric, Spymaster of Trest","Eris, Roar of the Storm","Ezio Auditore da Firenze","Geist of Saint Traft","Hogaak, Arisen Necropolis","Inalla, Archmage Ritualist","Krark, the Thumbless","Lumra, Bellow of the Woods","Minsc & Boo, Timeless Heroes","Old Stickfingers","Oloro, Ageless Ascetic","Omnath, Locus of Creation","Prime Speaker Vannifar","Raffine, Scheming Seer","Rograkh, Son of Rohgahh","Shorikai, Genesis Engine","Spider-Man 2099","Tamiyo, Inquisitive Student","The Fantasticar","Urza, Lord High Artificer","Vial Smasher the Fierce","Yuriko, the Tiger's Shadow"],bannedInDeck:["Ancestral Recall","Ancient Tomb","Back to Basics","Balance","Bazaar of Baghdad","Black Lotus","Blood Moon","Capture of Jingzhou","Cavern of Souls","Channel","Chrome Mox","Comet, Stellar Pup","Dark Ritual","Deadly Rollick","Deflecting Swat","Dig Through Time","Emrakul, the Aeons Torn","Entomb","Fastbond","Field of the Dead","Fierce Guardianship","Flawless Maneuver","Food Chain","Force of Will","Gaea's Cradle","Genesis Storm","Gifts Ungiven","Grim Monolith","Hermit Druid","Humility","Imperial Seal","Invert Polarity","Jeweled Lotus","Karakas","Library of Alexandria","Lion's Eye Diamond","Lotus Petal","Maddening Hex","Mana Crypt","Mana Drain","Mana Vault","Mishra's Workshop","Mox Amber","Mox Diamond","Mox Emerald","Mox Jet","Mox Opal","Mox Pearl","Mox Ruby","Mox Sapphire","Mystical Tutor","Nadu, Winged Wisdom","Natural Order","Oath of Druids","Price of Progress","Protean Hulk","Ragavan, Nimble Pilferer","Rain of Filth","Reanimate","Scapeshift","Sensei's Divining Top","Serra's Sanctum","Sol Ring","Strip Mine","Temporal Manipulation","Thassa's Oracle","The One Ring","The Tabernacle at Pendrell Vale","Time Vault","Time Walk","Time Warp","Timetwister","Tinker","Tolarian Academy","Treasure Cruise","Underworld Breach","Uro, Titan of Nature's Wrath","Vampiric Tutor","Wasteland","White Plume Adventurer"],bannedForOffensiveContent:["Cleanse","Crusade","Imprison","Invoke Prejudice","Jihad","Pradesh Gypsies","Stone-Throwing Devils"]};var rx=new RegExp("[\u0300-\u036F]","g");function eu(e){let a=e.normalize("NFD").replace(rx,"").replace(/\s+/g," ").trim();return(a.split(/\s*\/\/\s*/)[0]??a).trim()}var Nr=Rh;function tu(e){return new Set(e.map(t=>eu(t).toLowerCase()))}var lx=tu(Nr.bannedAsCompanion),ox=tu(Nr.bannedAsCommander),ix=tu([...Nr.bannedInDeck,...Nr.bannedForOffensiveContent]),Th=Nr.asOf,ak=Nr.source;function zh(e){let t=eu(e).toLowerCase();return lx.has(t)?"banned-as-companion":ix.has(t)?"banned-in-deck":ox.has(t)?"banned-as-commander":"unrestricted"}var sx=new Set(["comandante","comandanteParceiro"]),dx=new Set(["legal","restricted"]);function cx(e,t){let a=e.enrichment,n=a.legalities?.[t];if(n===void 0)return t==="commander"&&!a.legalInCommander?"not-legal":void 0;if(!dx.has(n))return n==="banned"?"banned":"not-legal"}function ux(e,t){let a=new Set,n=new Map,r=!1;for(let l of e){if(l.enrichmentStatus==="pending"||l.enrichmentStatus==="unavailable"){r=!0;continue}let o=l.enrichment?cx(l,t):void 0;o&&(a.add(l.id),n.set(l.id,o))}return{status:r?"unknown":"ok",illegalCardIds:a,reasons:n}}function mx(e){let t=new Set,a=new Map;for(let n of e){let r=zh(n.name),l=sx.has(n.zone),o;r==="banned-in-deck"?o="banned":r==="banned-as-companion"?o="banned-as-companion":r==="banned-as-commander"&&l&&(o="banned-as-commander"),o&&(t.add(n.id),a.set(n.id,o))}return{status:"ok",illegalCardIds:t,reasons:a}}function Uh(e,t){switch(t.legality.kind){case"scryfall":return ux(e,t.legality.key);case"duel500-banlist":return mx(e);case"none":return{status:"unchecked",illegalCardIds:new Set,reasons:new Map}}}function Ah(e,t){return{...t.budgetCap!==void 0?{budget:Eh(e,t.budgetCap)}:{value:Nh(e)},...t.cardCountCap!==void 0?{cardCount:Mh(e,t.cardCountCap)}:{deckCards:Ph(e)},legality:Uh(e,t)}}var Yh=L(A(),1);var Wh=L(A(),1);var Zl=L(A(),1),ck=(0,Zl.createContext)(!0);var gx=new Set,px=(0,Zl.createContext)(gx);function qi(e){return(0,Zl.useContext)(px).has(e)}var $i=L(A(),1),au=(0,$i.createContext)(void 0);function Hi(e){let t=(0,$i.useContext)(au);return t&&{selected:t.selectedIds.has(e),toggle:()=>t.toggle(e)}}var Gh=L(U(),1);function Wi({name:e,selected:t,toggle:a}){return(0,Gh.jsx)("input",{type:"checkbox",className:"lmde-card-check","aria-label":`Selecionar ${e}`,checked:t,onChange:a})}function tn(e){let t=e.pageImageUrl??e.enrichment?.imageUrl,a=!t&&(e.enrichmentStatus==="unavailable"||e.enrichmentStatus==="not-found");return{imageUrl:t,unresolved:a}}var Pr=L(A(),1),Mr=L(U(),1),xx="https://www.ligamagic.com.br/arquivos/img/mtg/symb",nu=(0,Pr.createContext)(xx);function Dt({symbols:e,symbolGroups:t}){let a=(0,Pr.useContext)(nu),n=t??(e?[e]:[]);return n.length===0?null:(0,Mr.jsx)("span",{className:"lmde-mana-cost",children:n.map((r,l)=>(0,Mr.jsxs)(Pr.Fragment,{children:[l>0&&(0,Mr.jsx)("span",{className:"lmde-mana-cost__divider",children:"//"}),r.map((o,i)=>(0,Mr.jsx)("img",{className:"lmde-mana-cost__icon",src:`${a}/${encodeURIComponent(o)}.svg`,alt:o},`${o}-${i}`))]},l))})}var ru=L(A(),1),lu=L(U(),1);function wx(e){return e===void 0?"\u2014":`R$${e.toFixed(2).replace(".",",")}`}function Ki({card:e,name:t,overBudget:a,className:n,as:r="span",title:l,onPriceChange:o}){let[i,s]=(0,ru.useState)(!1),[d,u]=(0,ru.useState)(""),c=e.pageLowestPrice===void 0,g=`${n}${c?" lmde-card__price--unknown":""}${a?" lmde-card__price--over-budget":""}`;function h(){o&&(u(e.pageLowestPrice!==void 0?String(e.pageLowestPrice):""),s(!0))}function b(){let p=Number.parseFloat(d.replace(",","."));!Number.isNaN(p)&&p>=0&&o?.(e.id,p),s(!1)}function v(p){p.key==="Enter"?b():p.key==="Escape"&&s(!1)}return i?(0,lu.jsx)("input",{type:"number",min:0,step:"0.01",className:"lmde-price-input",value:d,autoFocus:!0,onClick:p=>p.stopPropagation(),onPointerDown:p=>p.stopPropagation(),onChange:p=>u(p.target.value),onBlur:b,onKeyDown:v,"aria-label":`editar pre\xE7o de ${t}`}):(0,lu.jsx)(r,{className:g,title:l,onClick:p=>{p.stopPropagation(),h()},onPointerDown:p=>p.stopPropagation(),children:wx(e.pageLowestPrice)})}var zr=L(A(),1),ou=L(U(),1),Rr=1,Tr=99;function Zi({card:e,name:t,onQuantityChange:a}){let[n,r]=(0,zr.useState)(String(e.quantity));(0,zr.useEffect)(()=>r(String(e.quantity)),[e.quantity]);let l=(0,zr.useRef)(!1);function o(){if(l.current){l.current=!1,r(String(e.quantity));return}let s=Number.parseInt(n,10);if(Number.isNaN(s)){r(String(e.quantity));return}let d=Math.min(Tr,Math.max(Rr,s));r(String(d)),d!==e.quantity&&a?.(e.id,d)}function i(s){s.stopPropagation()}return a?(0,ou.jsx)("input",{type:"text",inputMode:"numeric",className:"lmde-qty",value:n,size:2,maxLength:2,title:`Quantidade entre ${Rr} e ${Tr}`,"aria-label":`quantidade de ${t}`,onPointerDown:i,onClick:i,onChange:s=>r(s.target.value.replace(/\D/g,"")),onBlur:o,onKeyDown:s=>{s.stopPropagation(),s.key==="Enter"?s.currentTarget.blur():s.key==="Escape"&&(l.current=!0,s.currentTarget.blur())}}):(0,ou.jsx)("span",{className:"lmde-qty lmde-qty--static","aria-label":`quantidade de ${t}`,children:e.quantity})}var qt=L(A(),1);function kx(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}function Cx(e){if(typeof document.execCommand!="function")return!1;let t=kx(),a=document.createElement("textarea");a.value=e,a.readOnly=!0,a.setAttribute("aria-hidden","true"),a.style.cssText="position:fixed;left:-10000px;top:0;opacity:0;",document.documentElement.append(a);try{return a.focus({preventScroll:!0}),a.select(),document.execCommand("copy")}catch{return!1}finally{a.remove(),t instanceof HTMLElement&&t.focus({preventScroll:!0})}}async function Yi(e){try{if(navigator.clipboard)return await navigator.clipboard.writeText(e),!0}catch{}return Cx(e)}function Fh(e){return`https://www.ligamagic.com.br/?view=cards/card&card=${encodeURIComponent(e.name).replace(/%20/g,"+")}`}function qh(e){return`https://scryfall.com/search?q=${encodeURIComponent(`!"${e.name}"`)}`}function Sx(e){Yi(e)}function iu(e){window.open(e,"_blank","noopener,noreferrer")}function Qi(e,t){let{nameLanguage:a="en",onMove:n,onRemove:r,onQuantityChange:l,onSelect:o,selected:i=!1,copyText:s=Sx,openPage:d=iu}=t,u=ae(e,a),c=l!==void 0&&!Lt(e.zone)?[{label:"Aumentar quantidade",run:()=>l(e.id,e.quantity+1),disabled:e.quantity>=Tr},{label:"Diminuir quantidade",run:()=>l(e.id,e.quantity-1),disabled:e.quantity<=Rr}]:[];return{pick:[...o?[{label:i?"Desmarcar":"Selecionar",run:()=>o(e.id)}]:[],{label:"Copiar nome",run:()=>s(u)}],quantity:c,move:wa.filter(g=>g!==e.zone).map(g=>({label:`Mover para ${tt[g]}`,run:()=>n(e.id,g)})),links:[{label:"Ver na LigaMagic",run:()=>d(Fh(e))},{label:"Ver no Scryfall",run:()=>d(qh(e))}],remove:[{label:"Excluir",run:()=>r(e.id),danger:!0}]}}var ta=L(U(),1),Xi=8;function Ji({name:e,className:t,onOpen:a}){return(0,ta.jsx)("button",{type:"button",className:t,"aria-label":`A\xE7\xF5es para ${e}`,"aria-haspopup":"menu",title:"A\xE7\xF5es da carta",onPointerDown:n=>n.stopPropagation(),onClick:n=>{n.stopPropagation();let r=n.currentTarget.getBoundingClientRect();a(r.left,r.bottom+4)},children:"\u22EE"})}var Ix="button, input, select, textarea, a, label";function es(e){let t=e.target;if(!(t instanceof Element))return!1;let a=t.closest(Ix);return a===null||!e.currentTarget.contains(a)}function ts(e){if(e.clientX!==0||e.clientY!==0)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+16,y:t.top+t.height/2}}function $h({card:e,x:t,y:a,nameLanguage:n="en",onMove:r,onRemove:l,onQuantityChange:o,onSelect:i,selected:s,copyText:d,openPage:u,onClose:c}){let g=(0,qt.useRef)(null),[h,b]=(0,qt.useState)({left:t,top:a});(0,qt.useLayoutEffect)(()=>{let y=g.current;if(!y)return;let _=y.getBoundingClientRect(),x=window.innerWidth-_.width-Xi,C=window.innerHeight-_.height-Xi;b({left:Math.max(Xi,Math.min(t,x)),top:Math.max(Xi,Math.min(a,C))})},[t,a]),(0,qt.useEffect)(()=>{g.current?.querySelector("[role='menuitem']:not(:disabled)")?.focus()},[]),(0,qt.useEffect)(()=>{function y(_){let x=g.current;x&&_.composedPath().includes(x)||c()}return window.addEventListener("pointerdown",y,!0),window.addEventListener("scroll",c,!0),window.addEventListener("resize",c),window.addEventListener("blur",c),()=>{window.removeEventListener("pointerdown",y,!0),window.removeEventListener("scroll",c,!0),window.removeEventListener("resize",c),window.removeEventListener("blur",c)}},[c]);function v(y){let _=Array.from(g.current?.querySelectorAll("[role='menuitem']:not(:disabled)")??[]),x=_.indexOf(y.target);y.key==="Escape"||y.key==="Tab"?(y.preventDefault(),c()):y.key==="ArrowDown"?(y.preventDefault(),_[(x+1)%_.length]?.focus()):y.key==="ArrowUp"?(y.preventDefault(),_[(x-1+_.length)%_.length]?.focus()):y.key==="Home"?(y.preventDefault(),_[0]?.focus()):y.key==="End"&&(y.preventDefault(),_[_.length-1]?.focus())}let w=ae(e,n),p=Qi(e,{nameLanguage:n,onMove:r,onRemove:l,onQuantityChange:o,onSelect:i,selected:s,copyText:d,openPage:u}),m=[p.pick,p.quantity,p.move,p.links,p.remove].filter(y=>y.length>0);function f(y){y.run(),c()}return(0,ta.jsxs)("div",{ref:g,className:"lmde-context-menu",role:"menu","aria-label":`A\xE7\xF5es para ${w}`,style:{left:h.left,top:h.top},onKeyDown:v,onContextMenu:y=>y.preventDefault(),children:[(0,ta.jsx)("div",{className:"lmde-context-menu__title","aria-hidden":"true",children:w}),m.map((y,_)=>(0,ta.jsxs)(qt.Fragment,{children:[_>0&&(0,ta.jsx)(Dx,{}),y.map(x=>(0,ta.jsx)(Lx,{danger:x.danger,disabled:x.disabled,onClick:()=>f(x),children:x.label},x.label))]},_))]})}function Lx({children:e,onClick:t,disabled:a,danger:n}){return(0,ta.jsx)("button",{type:"button",role:"menuitem",className:`lmde-context-menu__item${n?" lmde-context-menu__item--danger":""}`,disabled:a,onClick:t,children:e})}function Dx(){return(0,ta.jsx)("div",{className:"lmde-context-menu__separator",role:"separator"})}var de=L(U(),1),Hh="O LigaMagic n\xE3o reconheceu esta linha";function Vh({card:e,illegal:t,overBudget:a,nameLanguage:n="en",onQuantityChange:r,onRemove:l,onPriceChange:o,onOpenMenu:i,checkbox:s}){let d=ae(e,n),u=ea(e.name),c=qi(e.id);return(0,de.jsxs)(de.Fragment,{children:[s,(0,de.jsx)(Zi,{card:e,name:d,onQuantityChange:Lt(e.zone)?void 0:r}),t&&(0,de.jsx)("span",{className:"lmde-card__badge lmde-card__badge--illegal",title:"Ilegal neste formato"}),c&&(0,de.jsx)("span",{className:"lmde-card__flag",role:"img",title:Hh,"aria-label":Hh,children:"!"}),(0,de.jsx)("span",{className:"lmde-card__name",title:d,children:d}),e.enrichment?.faceManaCosts?(0,de.jsx)(Dt,{symbolGroups:e.enrichment.faceManaCosts}):(0,de.jsx)(Dt,{symbols:e.pageManaCostSymbols??e.enrichment?.manaCost}),!u&&(0,de.jsx)(Ki,{card:e,name:d,overBudget:a,className:"lmde-card__price",title:a?"Conta para o deck estar acima do limite de or\xE7amento":void 0,onPriceChange:o}),i&&(0,de.jsx)(Ji,{name:d,className:"lmde-card__menu",onOpen:i})]})}function Ex({card:e,x:t,y:a,nameLanguage:n="en"}){let{imageUrl:r,unresolved:l}=tn(e),o=ae(e,n);return(0,de.jsx)("div",{className:"lmde-hover-preview",style:{left:t,top:a},children:r?(0,de.jsx)("img",{src:r,alt:o,className:"lmde-tile__img"}):(0,de.jsx)("div",{className:`lmde-tile__placeholder${l?" lmde-tile__placeholder--unresolved":""}`,children:o})})}function as({card:e,illegal:t,overBudget:a,nameLanguage:n="en",onQuantityChange:r,onRemove:l,onPriceChange:o,className:i,onContextMenu:s,onTap:d,onHover:u,dragOverlay:c}){let[g,h]=(0,Wh.useState)(null),b=Hi(e.id);if(c)return(0,de.jsx)("div",{className:`lmde-card${i?` ${i}`:""}`,children:(0,de.jsx)(Vh,{card:e,illegal:t,overBudget:a,nameLanguage:n})});let{attributes:v,listeners:w,setNodeRef:p,isDragging:m,transform:f,transition:y}=ji({id:e.id,data:{card:e},disabled:b!==void 0}),_={transform:ft.Transform.toString(f),transition:y};return(0,de.jsxs)("div",{ref:p,"data-card-id":e.id,className:`lmde-card${b?" lmde-card--selecting":""}${b?.selected?" lmde-card--selected":""}${m?" lmde-card--dragging":""}${i?` ${i}`:""}`,style:_,...w,...b?{tabIndex:-1}:v,onClick:b||d?x=>es(x)&&(b?b.toggle():d?.(e)):void 0,onContextMenu:s?x=>{x.preventDefault();let{x:C,y:S}=ts(x);s(e,C,S)}:void 0,onPointerEnter:x=>u?u(e):h({x:x.clientX,y:x.clientY}),onPointerMove:u?void 0:x=>h({x:x.clientX,y:x.clientY}),onPointerLeave:u?void 0:()=>h(null),children:[(0,de.jsx)(Vh,{card:e,illegal:t,overBudget:a,nameLanguage:n,onQuantityChange:b?void 0:r,onRemove:l,onPriceChange:b?void 0:o,onOpenMenu:s&&!b?(x,C)=>s(e,x,C):void 0,checkbox:b&&(0,de.jsx)(Wi,{name:ae(e,n),...b})}),g&&!m&&(0,de.jsx)(Ex,{card:e,x:g.x,y:g.y,nameLanguage:n})]})}var ge=L(U(),1),Kh="O LigaMagic n\xE3o reconheceu esta linha";function Zh({card:e,variant:t,illegal:a,overBudget:n,nameLanguage:r="en",onQuantityChange:l,onRemove:o,onPriceChange:i,onOpenMenu:s,checkbox:d}){let{imageUrl:u,unresolved:c}=tn(e),g=ae(e,r),h=ea(e.name),b=qi(e.id);return(0,ge.jsxs)(ge.Fragment,{children:[(0,ge.jsxs)("div",{className:"lmde-tile__art",children:[d,u?(0,ge.jsx)("img",{src:u,alt:g,className:"lmde-tile__img"}):(0,ge.jsx)("div",{className:`lmde-tile__placeholder${c?" lmde-tile__placeholder--unresolved":""}`,children:g}),t==="compact"&&e.quantity>1&&(0,ge.jsxs)("span",{className:"lmde-tile__qty-badge","aria-label":`${e.quantity} c\xF3pias`,children:[e.quantity,"x"]}),a&&(0,ge.jsx)("span",{className:"lmde-card__badge lmde-card__badge--illegal",title:"Ilegal neste formato"}),b&&(0,ge.jsx)("span",{className:"lmde-card__flag",role:"img",title:Kh,"aria-label":Kh,children:"!"}),s&&(0,ge.jsx)(Ji,{name:g,className:"lmde-tile__menu",onOpen:s})]}),t==="stack"&&(0,ge.jsx)("span",{className:`lmde-tile__qty-badge lmde-tile__qty-badge--side${e.quantity===1?" lmde-tile__qty-badge--single":""}`,"aria-label":`${e.quantity} ${e.quantity===1?"c\xF3pia":"c\xF3pias"}`,children:e.quantity}),t==="full"&&(0,ge.jsxs)("div",{className:"lmde-tile__footer",children:[(0,ge.jsx)(Zi,{card:e,name:g,onQuantityChange:Lt(e.zone)?void 0:l}),!h&&(0,ge.jsx)(Ki,{card:e,name:g,overBudget:n,className:"lmde-tile__price",as:"div",onPriceChange:i})]})]})}function ns({card:e,variant:t="full",illegal:a,overBudget:n,nameLanguage:r="en",onQuantityChange:l,onRemove:o,onPriceChange:i,className:s,onContextMenu:d,onTap:u,dragOverlay:c,onHover:g,pinned:h,onPin:b}){let v=Hi(e.id),w=`${t!=="full"?` lmde-tile--${t}`:""}${a&&t!=="full"?" lmde-tile--illegal":""}`;if(c)return(0,ge.jsx)("div",{className:`lmde-tile${w}${s?` ${s}`:""}`,children:(0,ge.jsx)(Zh,{card:e,variant:t,illegal:a,overBudget:n,nameLanguage:r})});let{attributes:p,listeners:m,setNodeRef:f,isDragging:y,transform:_,transition:x}=ji({id:e.id,data:{card:e},disabled:v!==void 0}),C={transform:ft.Transform.toString(_),transition:x};return(0,ge.jsx)("div",{ref:f,"data-card-id":e.id,className:`lmde-tile${w}${v?" lmde-tile--selecting":""}${v?.selected?" lmde-tile--selected":""}${h?" lmde-tile--pinned":""}${y?" lmde-tile--dragging":""}${s?` ${s}`:""}`,style:C,onPointerEnter:g?()=>g(e):void 0,...m,...v?{tabIndex:-1}:p,onClick:v||u||b?S=>{if(es(S)){if(v){v.toggle();return}u?.(e),b?.(e)}}:void 0,onContextMenu:d?S=>{S.preventDefault();let{x:D,y:E}=ts(S);d(e,D,E)}:void 0,children:(0,ge.jsx)(Zh,{card:e,variant:t,illegal:a,overBudget:n,nameLanguage:r,onQuantityChange:v?void 0:l,onRemove:o,onPriceChange:v?void 0:i,onOpenMenu:d&&!v?(S,D)=>d(e,S,D):void 0,checkbox:v&&(0,ge.jsx)(Wi,{name:ae(e,r),...v})})})}var q=L(U(),1);function Nx(e,t){return e==="type"?Gi[t]??t:e==="color"?xh[t]??t:t}function Mx({collapsed:e}){return(0,q.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 10 10","aria-hidden":"true",className:`lmde-zone__chevron-icon${e?" lmde-zone__chevron-icon--collapsed":""}`,children:(0,q.jsx)("path",{d:"M1 3 L5 7 L9 3",stroke:"currentColor",strokeWidth:"1.5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})})}function su(e){return e==="visual"||e==="compact"}function du(e){return e==="stacks"?"stack":e==="compact"?"compact":"full"}var Px=()=>null,Rx={list:gh,visual:Wl,stacks:Px,compact:Wl},Tx={list:"lmde-group__cards",visual:"lmde-tile-grid",stacks:"lmde-stack",compact:"lmde-tile-grid lmde-tile-grid--compact"},zx={list:"lmde-zone__dropzone--columns",visual:"lmde-zone__dropzone--visual",stacks:"lmde-zone__dropzone--stacks",compact:"lmde-zone__dropzone--visual"},tt={comandante:"Comandante",comandanteParceiro:"Comandante Parceiro",mainDeck:"Main Deck",sideboard:"Sideboard",maybeboard:"Maybeboard"};function Qh({label:e,cards:t,blocked:a,gap:n,...r}){let l=r.viewMode!=="list",o=r.viewMode==="stacks";return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)("div",{className:"lmde-group__label",children:[e,(0,q.jsxs)("span",{className:"lmde-group__count",children:["(",t.reduce((i,s)=>i+s.quantity,0),")"]}),a&&(0,q.jsx)("span",{className:"lmde-group__hint",role:"status",children:"n\xE3o muda de grupo"})]}),(0,q.jsx)(hh,{items:t.map(i=>i.id),strategy:Rx[r.viewMode],children:(0,q.jsx)("div",{className:Tx[r.viewMode],children:t.map(i=>{let s={card:i,illegal:r.illegalCardIds?.has(i.id),overBudget:!!r.isDeckOverBudget&&Jc(i),nameLanguage:r.nameLanguage,onQuantityChange:r.onQuantityChange,onRemove:r.onRemoveCard,onPriceChange:r.onPriceChange,onContextMenu:r.onCardContextMenu,onTap:r.onCardTap,onHover:r.onCardHover},d=n?.cardId===i.id?`lmde-insert-mark lmde-insert-mark--${n.after?"after":"before"}`:void 0;return l?(0,q.jsx)(ns,{...s,variant:du(r.viewMode),pinned:o&&r.pinnedCardId===i.id,onPin:o?r.onCardPin:void 0,className:d},i.id):(0,q.jsx)(as,{...s,className:d},i.id)})})})]})}function Ux({group:e,feedback:t,...a}){let{setNodeRef:n,isOver:r}=Vl({id:e.zone}),l=r||t.kind==="move"&&t.toZone===e.zone;return(0,q.jsxs)("div",{ref:n,className:`lmde-group lmde-group--lead${l?" lmde-group--active":""}`,"data-zone":e.zone,children:[(0,q.jsx)(Qh,{...a,label:tt[e.zone],cards:e.cards}),e.cards.length===0&&(0,q.jsxs)("p",{className:"lmde-group__empty",children:['Arraste uma carta para c\xE1 ou use "Mover para ',tt[e.zone],'".']}),e.error&&(0,q.jsx)("div",{className:"lmde-zone__error",children:e.error})]})}function Xh({zone:e,cards:t,error:a,illegalCardIds:n,isDeckOverBudget:r,viewMode:l="list",groupingAxis:o="type",sortAxis:i="cmc",nameLanguage:s="en",sortNameLanguage:d="en",onQuantityChange:u,onRemoveCard:c,onPriceChange:g,onCardContextMenu:h,onCardTap:b,onCardHover:v,pinnedCardId:w,onCardPin:p,leadGroups:m=[],collapsed:f=!1,onToggleCollapse:y}){let{setNodeRef:_,isOver:x}=Vl({id:e}),{active:C,over:S}=Rn(),D=su(l),[,E]=(0,Yh.useState)(!1),P=Q=>E(Kl(Q.active.rect.current.translated,Q.over?.rect,D));Kc({onDragMove:P,onDragOver:P});let T=Lh(C?.data.current?.card,S?.data.current?.card,o,Kl(C?.rect?.current?.translated,S?.rect,D)),G=T.kind==="move"&&T.toZone===e?T.gap:void 0,W=x||T.kind==="move"&&T.toZone===e,Ge=Er(t,o,i,d),nt=t.reduce((Q,Mt)=>Q+Mt.quantity,0),we={illegalCardIds:n,isDeckOverBudget:r,viewMode:l,nameLanguage:s,onQuantityChange:u,onRemoveCard:c,onPriceChange:g,onCardContextMenu:h,onCardTap:b,onCardHover:v,pinnedCardId:w,onCardPin:p},Nt=m.filter(Q=>Q.cards.length>0||Q.showWhenEmpty),Fe=(0,q.jsxs)("span",{className:"lmde-zone__title",children:[tt[e],(0,q.jsxs)("span",{className:"lmde-zone__count",children:["(",nt,")"]})]});return(0,q.jsxs)("section",{ref:f?_:void 0,className:`lmde-zone${f?" lmde-zone--collapsed":""}${f&&W?" lmde-zone--drop-active":""}`,"data-zone":e,children:[y?(0,q.jsxs)("button",{type:"button",className:"lmde-zone__header lmde-zone__header--toggle","aria-expanded":!f,"aria-label":f?`expandir ${tt[e]}`:`recolher ${tt[e]}`,title:f?`Expandir ${tt[e]}`:`Recolher ${tt[e]}`,onClick:y,children:[Fe,(0,q.jsx)("span",{className:"lmde-zone__toggle","aria-hidden":"true",children:(0,q.jsx)("span",{className:"lmde-zone__chevron",children:(0,q.jsx)(Mx,{collapsed:f})})})]}):(0,q.jsx)("div",{className:"lmde-zone__header",children:Fe}),a&&(0,q.jsx)("div",{className:"lmde-zone__error",children:a}),!f&&(0,q.jsxs)("div",{ref:_,className:`lmde-zone__dropzone${W?" lmde-zone__dropzone--active":""} ${zx[l]}`,children:[Ge.length===0&&Nt.length===0&&(0,q.jsxs)("p",{className:"lmde-zone__empty",children:["Nenhuma carta nesta zona.",(0,q.jsx)("span",{className:"lmde-zone__empty-hint",children:"Arraste cartas para c\xE1 ou adicione pela busca."})]}),Nt.map(Q=>(0,q.jsx)(Ux,{group:Q,feedback:T,...we},Q.zone)),Ge.map(Q=>{let Mt=T.kind==="blocked"&&T.zone===e&&T.groupKey===Q.type;return(0,q.jsx)("div",{className:`lmde-group${Mt?" lmde-group--blocked":""}`,children:(0,q.jsx)(Qh,{...we,label:Nx(o,Q.type),cards:Q.cards,blocked:Mt,gap:G&&Q.cards.some(ke=>ke.id===G.cardId)?G:void 0})},Q.type)})]})]})}var Ql=L(A(),1);var Ca=7,aa={name:"",colors:[],cmc:[],types:[],priceMin:"",priceMax:""};function rs(e){let t=e.replace(/R\$/i,"").trim().replace(",",".");if(!t)return;let a=Number(t);return Number.isFinite(a)&&a>=0?a:void 0}function Ax(e,t){let a=t.trim().toLowerCase();return a?e.name.toLowerCase().includes(a)||(e.pageNamePt?.toLowerCase().includes(a)??!1):!0}function cu(e){return[e.name.trim()!=="",e.colors.length>0,e.cmc.length>0,e.types.length>0,rs(e.priceMin)!==void 0||rs(e.priceMax)!==void 0,e.chart!==void 0].filter(Boolean).length}function ls(e){return cu(e)>0}function Ox(e,t){if(t.length===0)return!0;let a=e.enrichment?.colorIdentity;return a?a.length===0?t.includes("C"):a.some(n=>t.includes(n)):!1}function jx(e,t){if(t.length===0)return!0;let a=e.enrichment?.cmc;if(a===void 0)return!1;let n=Math.min(Math.floor(a),Ca);return t.includes(n)}function Bx(e,t){if(t.length===0)return!0;let a=e.enrichment?.typeLine;return a?t.some(n=>n==="Other"?Dr(a)==="Other":a.includes(n)):!1}function Gx(e,t,a){let n=rs(t),r=rs(a);if(n===void 0&&r===void 0)return!0;let l=e.pageLowestPrice;return l===void 0?!1:(n===void 0||l>=n)&&(r===void 0||l<=r)}function Ur(e,t){return Ax(e,t.name)&&Ox(e,t.colors)&&jx(e,t.cmc)&&Bx(e,t.types)&&Gx(e,t.priceMin,t.priceMax)&&(t.chart===void 0||t.chart.cardIds.includes(e.id))}var Ar=L(U(),1);function Jh({card:e,nameLanguage:t="en"}){if(!e)return(0,Ar.jsx)("figure",{className:"lmde-preview","aria-label":"Pr\xE9-visualiza\xE7\xE3o da carta",children:(0,Ar.jsx)("div",{className:"lmde-preview__placeholder",children:"Passe o mouse sobre uma carta para v\xEA-la aqui."})});let{imageUrl:a,unresolved:n}=tn(e),r=ae(e,t);return(0,Ar.jsx)("figure",{className:"lmde-preview","aria-label":"Pr\xE9-visualiza\xE7\xE3o da carta","data-card-id":e.id,children:a?(0,Ar.jsx)("img",{src:a,alt:r,className:"lmde-preview__img"}):(0,Ar.jsx)("div",{className:`lmde-preview__placeholder${n?" lmde-preview__placeholder--unresolved":""}`,children:r})})}var na=L(A(),1);var Tn=[{key:"W",label:"Branco",color:"var(--lmde-mana-w)"},{key:"U",label:"Azul",color:"var(--lmde-mana-u)"},{key:"B",label:"Preto",color:"var(--lmde-mana-b)"},{key:"R",label:"Vermelho",color:"var(--lmde-mana-r)"},{key:"G",label:"Verde",color:"var(--lmde-mana-g)"},{key:"M",label:"Multicolor",color:"var(--lmde-mana-gold)"},{key:"C",label:"Incolor",color:"var(--lmde-mana-c)"}],is=[{key:"permanent",label:"Permanentes",color:"var(--lmde-chart-permanent)"},{key:"spell",label:"M\xE1gicas",color:"var(--lmde-chart-spell)"}];function ss(e){return e.filter(t=>t.zone==="mainDeck"&&t.enrichment)}function os(e){return Dr(e.enrichment?.typeLine)==="Land"}function ey(e){let t=e.enrichment?.colorIdentity??[];return t.length===0?"C":t.length>1?"M":t[0]}function Fx(e){return/\b(Instant|Sorcery)\b/.test(e.enrichment?.typeLine??"")?"spell":"permanent"}function ty(e,t,a,n,r){let l=r.map(o=>{let i=a.filter(s=>n(s)===o.key);return{series:o.key,count:i.reduce((s,d)=>s+d.quantity,0),cards:i}}).filter(o=>o.count>0);return{key:e,label:t,total:l.reduce((o,i)=>o+i.count,0),segments:l}}function qx(e){return Math.min(Math.floor(e.enrichment?.cmc??0),Ca)}function ay(e,t){let a=ss(e).filter(n=>!os(n));return Array.from({length:Ca+1},(n,r)=>ty(String(r),r===Ca?`${r}+`:String(r),a.filter(l=>qx(l)===r),t==="color"?ey:Fx,t==="color"?Tn:is))}function ny(e){let t=ss(e);return Lr.map(a=>ty(a,_h[a],t.filter(n=>Dr(n.enrichment?.typeLine)===a),ey,Tn)).filter(a=>a.total>0)}function ry(e){let t=ss(e),a=l=>l.reduce((o,i)=>o+i.quantity,0),n=l=>l.reduce((o,i)=>o+(i.enrichment?.cmc??0)*i.quantity,0),r=t.filter(l=>!os(l));if(a(t)!==0)return{withoutLands:a(r)?n(r)/a(r):0,withLands:n(t)/a(t)}}var ly=["W","U","B","R","G","C"],$x={Plains:"W",Island:"U",Swamp:"B",Mountain:"R",Forest:"G",Wastes:"C"};function Hx(e){return e.enrichment?.faceManaCosts?.[0]??e.pageManaCostSymbols??e.enrichment?.manaCost??[]}function Vx(e){return e==="C"?["C"]:[...e].filter(t=>"WUBRG".includes(t))}function Wx(e){let t=e.enrichment?.producedMana;if(t)return t.filter(n=>ly.includes(n));let a=$x[e.name.trim()];return a?[a]:void 0}function oy(e){let t=ss(e),a=new Map,n=new Map,r=(u,c,g,h)=>{let b=u.get(c)??{count:0,cards:[]};b.count+=h,b.cards.includes(g)||b.cards.push(g),u.set(c,b)},l=0;for(let u of t){if(!os(u))for(let g of Hx(u))for(let h of Vx(g))r(a,h,u,u.quantity);let c=Wx(u);if(c===void 0){os(u)&&(l+=u.quantity);continue}for(let g of c)r(n,g,u,u.quantity)}let o=u=>[...u.values()].reduce((c,g)=>c+g.count,0),i=o(a),s=o(n);return{rows:ly.map(u=>{let c=a.get(u),g=n.get(u);return{color:u,label:Tn.find(h=>h.key===u).label,pips:c?.count??0,pipShare:i?(c?.count??0)/i:0,sources:g?.count??0,sourceShare:s?(g?.count??0)/s:0,pipCards:c?.cards??[],sourceCards:g?.cards??[]}}).filter(u=>u.pips>0||u.sources>0),unknownSources:l}}var zn=L(A(),1);var We=L(U(),1);function an(e){return`${e} ${e===1?"carta":"cartas"}`}function nn(e,t){return`${t?Math.round(e/t*100):0}%`}function iy(e){return e.reduce((t,a)=>t+a.quantity,0)}var Kx=8;function sy({id:e,tip:t,containerRef:a,selected:n,nameLanguage:r}){let l=(0,zn.useRef)(null),[o,i]=(0,zn.useState)();(0,zn.useLayoutEffect)(()=>{let c=a.current,g=l.current;if(!c||!g)return;let h=c.getBoundingClientRect(),b=t.anchor.getBoundingClientRect(),v=g.offsetWidth,w=b.left-h.left+b.width/2-v/2;i({left:Math.max(4,Math.min(w,h.width-v-4)),top:b.bottom-h.top+6})},[t,a]);let{content:s}=t,d=[...s.cards].sort((c,g)=>ae(c,r).localeCompare(ae(g,r))),u=d.slice(0,Kx);return(0,We.jsxs)("div",{ref:l,id:e,role:"tooltip",className:"lmde-chart-tip",style:o?{left:o.left,top:o.top}:{visibility:"hidden"},children:[(0,We.jsx)("div",{className:"lmde-chart-tip__title",children:s.title}),(0,We.jsx)("div",{className:"lmde-chart-tip__summary",children:s.summary}),s.lines&&s.lines.length>1&&(0,We.jsx)("ul",{className:"lmde-chart-tip__lines",children:s.lines.map(c=>(0,We.jsxs)("li",{children:[(0,We.jsx)("span",{className:"lmde-chart-tip__swatch",style:{background:c.color},"aria-hidden":"true"}),c.label,": ",c.value]},c.label))}),u.length>0&&(0,We.jsxs)("ul",{className:"lmde-chart-tip__cards",children:[u.map(c=>(0,We.jsxs)("li",{children:[c.quantity," ",ae(c,r)]},c.id)),d.length>u.length&&(0,We.jsxs)("li",{className:"lmde-chart-tip__more",children:["e mais ",d.length-u.length]})]}),(0,We.jsx)("div",{className:"lmde-chart-tip__hint",children:n?"Clique de novo para tirar o filtro":"Clique para filtrar o deck"})]})}function uu({series:e,hidden:t,onToggle:a}){return e.length===0?null:(0,We.jsx)("div",{className:"lmde-chart-legend",role:"group","aria-label":"Legenda: mostrar ou ocultar",children:e.map(n=>(0,We.jsxs)("button",{type:"button",className:"lmde-chart-legend__item","aria-pressed":!t.has(n.key),title:t.has(n.key)?`Mostrar ${n.label}`:`Ocultar ${n.label}`,onClick:()=>a(n.key),children:[(0,We.jsx)("span",{className:"lmde-chart-legend__swatch",style:{background:n.color},"aria-hidden":"true"}),n.label]},n.key))})}function ds(e){let[t,a]=(0,zn.useState)(0),n=Math.min(t,Math.max(0,e-1));return{onKeyDown:l=>{let o={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1},i;l.key in o?i=(n+o[l.key]+e)%e:l.key==="Home"?i=0:l.key==="End"&&(i=e-1),i!==void 0&&(l.preventDefault(),a(i),l.currentTarget.querySelectorAll("[data-chart-item]")[i]?.focus())},itemProps:l=>({"data-chart-item":"",tabIndex:l===n?0:-1,onFocusCapture:()=>a(l)})}}var R=L(U(),1),Yl=[{id:"curve",label:"Curva"},{id:"colors",label:"Cores"},{id:"types",label:"Tipos"}],Zx=[...Tn,...is],Un=e=>Zx.find(t=>t.key===e);function cy({cards:e,nameLanguage:t="en",filter:a=aa,onFilterChange:n}){let[r,l]=(0,na.useState)("curve"),[o,i]=(0,na.useState)(new Set),[s,d]=(0,na.useState)(),u=(0,na.useRef)(null),c=(0,na.useId)(),g=(0,na.useId)(),h={hidden:o,toggleSeries:w=>i(p=>{let m=new Set(p);return m.delete(w)||m.add(w),m}),show:(w,p,m)=>d(f=>f?.anchor===w&&(m||f.content.key===p.key)?f:{anchor:w,content:p}),hide:()=>d(void 0),select:w=>{n&&n({...a,chart:a.chart?.key===w.key?void 0:w})},selectedKey:a.chart?.key,tipId:s?c:void 0,shownKey:s?.content.key},b=e.some(w=>w.zone==="mainDeck"&&w.enrichment);return(0,R.jsxs)("section",{className:"lmde-charts","aria-label":"Gr\xE1ficos do Main Deck",ref:u,onKeyDown:w=>{w.key==="Escape"&&s&&d(void 0)},children:[(0,R.jsx)("div",{className:"lmde-charts__tabs",role:"tablist","aria-label":"Gr\xE1fico",onKeyDown:w=>{let p=Yl.findIndex(y=>y.id===r),m=w.key==="ArrowRight"?1:w.key==="ArrowLeft"?-1:0;if(!m)return;w.preventDefault();let f=(p+m+Yl.length)%Yl.length;l(Yl[f].id),d(void 0),w.currentTarget.querySelectorAll("[role=tab]")[f]?.focus()},children:Yl.map(w=>(0,R.jsx)("button",{id:`${g}-${w.id}`,type:"button",role:"tab",className:"lmde-charts__tab","aria-selected":r===w.id,"aria-controls":`${g}-panel`,tabIndex:r===w.id?0:-1,onClick:()=>{l(w.id),d(void 0)},children:w.label},w.id))}),(0,R.jsx)("div",{className:"lmde-charts__panel",id:`${g}-panel`,role:"tabpanel","aria-labelledby":`${g}-${r}`,children:b?r==="curve"?(0,R.jsx)(Qx,{cards:e,host:h}):r==="colors"?(0,R.jsx)(Jx,{cards:e,host:h}):(0,R.jsx)(Xx,{cards:e,host:h}):(0,R.jsx)("p",{className:"lmde-chart__empty",children:"Ainda sem cartas no Main Deck"})}),a.chart&&n&&(0,R.jsxs)("div",{className:"lmde-charts__filter",role:"status",children:[(0,R.jsxs)("span",{children:["Filtrando: ",a.chart.label," (",an(a.chart.cardIds.length),")"]}),(0,R.jsx)("button",{type:"button",className:"lmde-charts__filter-clear",onClick:()=>n({...a,chart:void 0}),children:"Limpar"})]}),s&&(0,R.jsx)(sy,{id:c,tip:s,containerRef:u,selected:s.content.key===a.chart?.key,nameLanguage:t})]})}function Yx(e){return{key:e.key,label:e.title,cardIds:e.cards.map(t=>t.id)}}function mu(e,t,a){let n=l=>{let o=l instanceof Element?l.closest("[data-series]")?.dataset.series:void 0;return o&&a(o)||t},r=l=>e.show(l.currentTarget,n(l.target));return{type:"button","aria-pressed":e.selectedKey===t.key,"aria-describedby":e.shownKey===t.key?e.tipId:void 0,onPointerMove:r,onPointerDown:r,onPointerLeave:l=>{l.pointerType==="mouse"&&document.activeElement!==l.currentTarget&&e.hide()},onFocus:l=>e.show(l.currentTarget,t,!0),onBlur:()=>e.hide(),onClick:l=>e.select(Yx(n(l.target)))}}function uy(e,t){return e.segments.filter(a=>!t.has(a.series))}function gu(e,t){return uy(e,t).reduce((a,n)=>a+n.count,0)}function my(e,t){return t.filter(a=>e.some(n=>n.segments.some(r=>r.series===a.key)))}function dy(e){return e.toFixed(2).replace(".",",")}function gy(e,t,a,n,r){let l=uy(e,t),o=gu(e,t);return{barContent:{key:a,title:n,summary:`${an(o)} \xB7 ${r}`,lines:l.map(d=>({label:Un(d.series).label,value:d.count,color:Un(d.series).color})),cards:l.flatMap(d=>d.cards)},segmentContent:d=>{let u=l.find(c=>c.series===d);if(u)return{key:`${a}:${d}`,title:`${n} \xB7 ${Un(u.series).label}`,summary:`${an(u.count)} \xB7 ${nn(u.count,o)} de ${n.toLowerCase()}`,cards:u.cards}},segments:l,total:o}}function py({segments:e,total:t,vertical:a}){return(0,R.jsx)(R.Fragment,{children:e.map(n=>(0,R.jsx)("span",{"data-series":n.series,className:"lmde-chart-seg",style:{[a?"height":"width"]:`${n.count/t*100}%`,background:Un(n.series).color}},n.series))})}function Qx({cards:e,host:t}){let[a,n]=(0,na.useState)("color"),r=ay(e,a),l=ry(e),o=r.map(u=>gu(u,t.hidden)),i=Math.max(1,...o),s=o.reduce((u,c)=>u+c,0),d=ds(r.length);return(0,R.jsxs)("div",{className:"lmde-chart",children:[l&&(0,R.jsxs)("p",{className:"lmde-chart__summary",children:["Custo m\xE9dio ",(0,R.jsx)("strong",{children:dy(l.withoutLands)})," \xB7 ",dy(l.withLands)," com terrenos"]}),(0,R.jsx)("div",{className:"lmde-chart__switch",role:"radiogroup","aria-label":"Dividir as colunas por",children:[["color","Cor"],["kind","Permanente/m\xE1gica"]].map(([u,c])=>(0,R.jsx)("button",{type:"button",role:"radio","aria-checked":a===u,onClick:()=>n(u),children:c},u))}),(0,R.jsx)("div",{className:"lmde-curve",role:"group","aria-label":"Curva de mana: cartas por custo, sem os terrenos",onKeyDown:d.onKeyDown,children:r.map((u,c)=>{let{barContent:g,segmentContent:h,segments:b,total:v}=gy(u,t.hidden,`curve:${a}:${u.key}`,`Custo ${u.label}`,`${nn(o[c],s)} das m\xE1gicas`),w=b.map(p=>`${Un(p.series).label} ${p.count}`).join(", ");return(0,R.jsxs)("button",{className:"lmde-curve__col","aria-label":`Custo ${u.label}: ${an(v)}${w?` (${w})`:""}`,...d.itemProps(c),...mu(t,g,h),children:[(0,R.jsxs)("span",{className:"lmde-curve__plot",children:[(0,R.jsx)("span",{className:"lmde-curve__count","aria-hidden":"true",children:v||""}),(0,R.jsx)("span",{className:"lmde-curve__stack",style:{height:`${v/i*100}%`},children:(0,R.jsx)(py,{segments:b,total:v,vertical:!0})})]}),(0,R.jsx)("span",{className:"lmde-curve__label","aria-hidden":"true",children:u.label})]},u.key)})}),(0,R.jsx)(uu,{series:my(r,a==="color"?Tn:is),hidden:t.hidden,onToggle:t.toggleSeries})]})}function Xx({cards:e,host:t}){let a=ny(e),n=a.map(i=>gu(i,t.hidden)),r=Math.max(1,...n),l=n.reduce((i,s)=>i+s,0),o=ds(a.length);return(0,R.jsxs)("div",{className:"lmde-chart",children:[(0,R.jsx)("div",{className:"lmde-hbars",role:"group","aria-label":"Cartas por tipo",onKeyDown:o.onKeyDown,children:a.map((i,s)=>{let{barContent:d,segmentContent:u,segments:c,total:g}=gy(i,t.hidden,`type:${i.key}`,i.label,`${nn(n[s],l)} do deck`),h=c.map(b=>`${Un(b.series).label} ${b.count}`).join(", ");return(0,R.jsxs)("button",{className:"lmde-hbars__row","aria-label":`${i.label}: ${an(g)}${h?` (${h})`:""}`,...o.itemProps(s),...mu(t,d,u),children:[(0,R.jsx)("span",{className:"lmde-hbars__label","aria-hidden":"true",children:i.label}),(0,R.jsx)("span",{className:"lmde-hbars__track",children:(0,R.jsx)("span",{className:"lmde-hbars__stack",style:{width:`${g/r*100}%`},children:(0,R.jsx)(py,{segments:c,total:g,vertical:!1})})}),(0,R.jsx)("span",{className:"lmde-hbars__count","aria-hidden":"true",children:g})]},i.key)})}),(0,R.jsx)(uu,{series:my(a,Tn),hidden:t.hidden,onToggle:t.toggleSeries})]})}function Jx({cards:e,host:t}){let{rows:a,unknownSources:n}=oy(e),r=ds(a.length*2),l=a.reduce((s,d)=>s+d.pips,0),o=a.reduce((s,d)=>s+d.sources,0),i=(s,d,u,c,g,h)=>(0,R.jsxs)("button",{className:`lmde-balance__bar lmde-balance__bar--${g}`,"aria-label":h,...r.itemProps(s),...mu(t,d,()=>{}),children:[(0,R.jsx)("span",{className:"lmde-hbars__track",children:(0,R.jsx)("span",{className:"lmde-balance__fill",style:{width:`${u*100}%`,color:c}})}),(0,R.jsxs)("span",{className:"lmde-hbars__count","aria-hidden":"true",children:[Math.round(u*100),"%"]})]});return a.length===0?(0,R.jsx)("p",{className:"lmde-chart__empty",children:"Nenhum s\xEDmbolo de mana nem fonte de mana no Main Deck"}):(0,R.jsxs)("div",{className:"lmde-chart",children:[(0,R.jsxs)("p",{className:"lmde-chart__summary lmde-balance__key",title:"Cada cor: sua parte dos s\xEDmbolos de mana nos custos e sua parte das fontes de mana do deck",children:[(0,R.jsxs)("span",{children:[(0,R.jsx)("span",{className:"lmde-balance__swatch lmde-balance__swatch--pips","aria-hidden":"true"}),"Custos"]}),(0,R.jsxs)("span",{children:[(0,R.jsx)("span",{className:"lmde-balance__swatch lmde-balance__swatch--sources","aria-hidden":"true"}),"Fontes"]})]}),(0,R.jsx)("div",{className:"lmde-balance",role:"group","aria-label":"Custo e fontes de mana por cor",onKeyDown:r.onKeyDown,children:a.map((s,d)=>{let u=Un(s.color).color,c={key:`pips:${s.color}`,title:`Custo ${s.label.toLowerCase()}`,summary:`${s.pips} ${s.pips===1?"s\xEDmbolo":"s\xEDmbolos"} \xB7 ${nn(s.pips,l)} dos s\xEDmbolos \xB7 ${an(iy(s.pipCards))}`,cards:s.pipCards},g={key:`sources:${s.color}`,title:`Fontes de ${s.label.toLowerCase()}`,summary:`${an(s.sources)} \xB7 ${nn(s.sources,o)} das fontes`,cards:s.sourceCards};return(0,R.jsxs)("div",{className:"lmde-balance__row",children:[(0,R.jsxs)("span",{className:"lmde-balance__color",title:s.label,children:[(0,R.jsx)(Dt,{symbols:[s.color]}),(0,R.jsx)("span",{className:"lmde-balance__name",children:s.label})]}),(0,R.jsxs)("span",{className:"lmde-balance__bars",children:[i(d*2,c,s.pipShare,u,"pips",`${s.label}: ${nn(s.pips,l)} dos s\xEDmbolos de mana (${s.pips})`),i(d*2+1,g,s.sourceShare,u,"sources",`${s.label}: ${nn(s.sources,o)} das fontes de mana (${s.sources})`)]})]},s.color)})}),n>0&&(0,R.jsxs)("p",{className:"lmde-chart__note",children:[n," ",n===1?"terreno ainda sem dados de mana":"terrenos ainda sem dados de mana"]})]})}var rn=L(U(),1);function fy({cards:e,zoneError:t,illegalCardIds:a,isDeckOverBudget:n,viewMode:r,groupingAxis:l,sortAxis:o,sortNameLanguage:i,nameLanguage:s,filter:d=aa,onFilterChange:u,collapsedZones:c,onToggleCollapse:g,hasCommander:h=!1,onQuantityChange:b,onRemoveCard:v,onPriceChange:w,onCardContextMenu:p,onCardTap:m}){let[f,y]=(0,Ql.useState)(),[_,x]=(0,Ql.useState)();(0,Ql.useEffect)(()=>{if(_===void 0)return;let T=W=>{W.composedPath().some(nt=>nt instanceof Element&&(nt.classList.contains("lmde-tile--pinned")||nt.getAttribute("role")==="menu"))||x(void 0)},G=W=>{W.key==="Escape"&&x(void 0)};return document.addEventListener("pointerdown",T,!0),document.addEventListener("keydown",G),()=>{document.removeEventListener("pointerdown",T,!0),document.removeEventListener("keydown",G)}},[_]);let C=Fi(e),S=Fi(e.filter(T=>Ur(T,d))),D=e.find(T=>T.id===f)??C.comandante[0]??C.comandanteParceiro[0]??C.mainDeck[0],E=T=>t?.zone===T?t.message:void 0;function P(T,G){return(0,rn.jsx)(Xh,{zone:T,cards:S[T],error:E(T),illegalCardIds:a,isDeckOverBudget:n,viewMode:r,groupingAxis:l,sortAxis:o,sortNameLanguage:i,nameLanguage:s,onQuantityChange:b,onRemoveCard:v,onPriceChange:w,onCardContextMenu:p,onCardTap:m,onCardHover:W=>y(W.id),pinnedCardId:r==="stacks"?_:void 0,onCardPin:W=>{x(W.id),y(W.id)},collapsed:c.has(T),onToggleCollapse:()=>g(T),...G})}return(0,rn.jsxs)("div",{className:"lmde-tab__main-row",children:[(0,rn.jsxs)("aside",{className:"lmde-tab__side",children:[(0,rn.jsx)(Jh,{card:D,nameLanguage:s}),(0,rn.jsx)(cy,{cards:e,nameLanguage:s,filter:d,onFilterChange:u})]}),(0,rn.jsxs)("div",{className:"lmde-tab__deck-list",children:[P("mainDeck",{leadGroups:[{zone:"comandante",cards:S.comandante,error:E("comandante"),showWhenEmpty:h&&!ls(d)},{zone:"comandanteParceiro",cards:S.comandanteParceiro,error:E("comandanteParceiro")}]}),P("sideboard",{}),P("maybeboard",{})]})]})}var vy=L(A(),1);var hy=L(A(),1);var ra=L(A(),1);function ln(e){let[t,a]=(0,ra.useState)(!1),n=(0,ra.useRef)(null),r=(0,ra.useRef)(null),l=(0,ra.useId)(),o=(0,ra.useRef)(e);o.current=e,(0,ra.useEffect)(()=>{if(!t)return;o.current?.();function s(d){let u=n.current;u&&d.composedPath().includes(u)||a(!1)}return window.addEventListener("pointerdown",s,!0),()=>window.removeEventListener("pointerdown",s,!0)},[t]);function i(s){s.key==="Escape"&&(s.preventDefault(),a(!1),r.current?.focus())}return{open:t,setOpen:a,rootRef:n,buttonRef:r,panelId:l,onKeyDown:i}}var O=L(U(),1),ew=[{color:"W",label:"Branco"},{color:"U",label:"Azul"},{color:"B",label:"Preto"},{color:"R",label:"Vermelho"},{color:"G",label:"Verde"},{color:"C",label:"Incolor"}],tw=Array.from({length:Ca+1},(e,t)=>t);function aw(){return(0,O.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:(0,O.jsx)("path",{d:"M1 2h12L8.5 7.5V12l-3 1.2V7.5z",fill:"currentColor"})})}function pu(e,t){return e.includes(t)?e.filter(a=>a!==t):[...e,t]}function yy({filter:e,onFilterChange:t}){let a=(0,hy.useRef)(null),{open:n,setOpen:r,rootRef:l,buttonRef:o,panelId:i,onKeyDown:s}=ln(()=>a.current?.focus()),d=cu(e),u=c=>t({...e,...c});return(0,O.jsxs)("div",{className:"lmde-filter",ref:l,onKeyDown:n?s:void 0,children:[(0,O.jsxs)("button",{ref:o,type:"button",className:`lmde-filter__button${d>0?" lmde-filter__button--active":""}`,"aria-expanded":n,"aria-controls":n?i:void 0,"aria-label":d>0?`Filtros (${d} em uso)`:"Filtros",onClick:()=>r(c=>!c),children:[(0,O.jsx)(aw,{}),"Filtros",d>0&&(0,O.jsx)("span",{className:"lmde-filter__count","aria-hidden":"true",children:d})]}),n&&(0,O.jsxs)("div",{className:"lmde-filter__panel",id:i,role:"dialog","aria-label":"Filtrar cartas do deck",children:[e.chart&&(0,O.jsxs)("div",{className:"lmde-filter__section",children:[(0,O.jsx)("span",{className:"lmde-filter__heading",children:"Gr\xE1fico"}),(0,O.jsxs)("div",{className:"lmde-filter__chart",children:[(0,O.jsxs)("span",{children:[e.chart.label," (",e.chart.cardIds.length," ",e.chart.cardIds.length===1?"carta":"cartas",")"]}),(0,O.jsx)("button",{type:"button",className:"lmde-filter__chart-clear","aria-label":`Remover o filtro do gr\xE1fico: ${e.chart.label}`,onClick:()=>u({chart:void 0}),children:"\u2715"})]})]}),(0,O.jsxs)("label",{className:"lmde-filter__section",children:[(0,O.jsx)("span",{className:"lmde-filter__heading",children:"Nome"}),(0,O.jsx)("input",{ref:a,type:"search",className:"lmde-filter__text",placeholder:"Parte do nome, em ingl\xEAs ou portugu\xEAs","aria-label":"Filtrar cartas do deck por nome",value:e.name,onChange:c=>u({name:c.target.value})})]}),(0,O.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,O.jsx)("legend",{className:"lmde-filter__heading",children:"Cor"}),(0,O.jsx)("div",{className:"lmde-filter__chips",children:ew.map(({color:c,label:g})=>(0,O.jsx)("button",{type:"button",className:"lmde-filter__chip lmde-filter__chip--mana","aria-pressed":e.colors.includes(c),"aria-label":g,title:g,onClick:()=>u({colors:pu(e.colors,c)}),children:(0,O.jsx)(Dt,{symbols:[c]})},c))})]}),(0,O.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,O.jsx)("legend",{className:"lmde-filter__heading",children:"Custo de mana"}),(0,O.jsx)("div",{className:"lmde-filter__chips",children:tw.map(c=>(0,O.jsx)("button",{type:"button",className:"lmde-filter__chip","aria-pressed":e.cmc.includes(c),"aria-label":c===Ca?`Custo ${c} ou mais`:`Custo ${c}`,onClick:()=>u({cmc:pu(e.cmc,c)}),children:c===Ca?`${c}+`:c},c))})]}),(0,O.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,O.jsx)("legend",{className:"lmde-filter__heading",children:"Tipo"}),(0,O.jsx)("div",{className:"lmde-filter__chips",children:Lr.map(c=>(0,O.jsx)("button",{type:"button",className:"lmde-filter__chip","aria-pressed":e.types.includes(c),onClick:()=>u({types:pu(e.types,c)}),children:Gi[c]},c))})]}),(0,O.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,O.jsx)("legend",{className:"lmde-filter__heading",children:"Valor (R$)"}),(0,O.jsxs)("div",{className:"lmde-filter__range",children:[(0,O.jsx)("input",{type:"text",inputMode:"decimal",className:"lmde-filter__text",placeholder:"m\xEDn.","aria-label":"Valor m\xEDnimo, em reais",value:e.priceMin,onChange:c=>u({priceMin:c.target.value})}),(0,O.jsx)("span",{"aria-hidden":"true",children:"at\xE9"}),(0,O.jsx)("input",{type:"text",inputMode:"decimal",className:"lmde-filter__text",placeholder:"m\xE1x.","aria-label":"Valor m\xE1ximo, em reais",value:e.priceMax,onChange:c=>u({priceMax:c.target.value})})]})]}),(0,O.jsx)("div",{className:"lmde-filter__footer",children:(0,O.jsx)("button",{type:"button",className:"lmde-filter__clear",disabled:d===0,onClick:()=>t(aa),children:"Limpar filtros"})})]})]})}var Xl=L(A(),1);var pe=L(U(),1);function by(e,t,a,{horizontal:n}){let r=n?["ArrowRight","ArrowDown"]:["ArrowDown"],l=n?["ArrowLeft","ArrowUp"]:["ArrowUp"];if(r.includes(e))return(t+1)%a;if(l.includes(e))return(t-1+a)%a;if(e==="Home")return 0;if(e==="End")return a-1}function fu(e){let t=(0,Xl.useRef)([]);function a(n,r){let l=by(n.key,r,e.choices.length,{horizontal:!0});l!==void 0&&(n.preventDefault(),e.onChange(e.choices[l].value),t.current[l]?.focus())}return(0,pe.jsx)("div",{role:"radiogroup","aria-label":e.label,className:`lmde-segmented${e.className?` ${e.className}`:""}`,children:e.choices.map((n,r)=>{let l=n.value===e.value;return(0,pe.jsxs)("button",{ref:o=>{t.current[r]=o,l&&e.checkedRef&&(e.checkedRef.current=o)},type:"button",role:"radio","aria-checked":l,"aria-label":e.showText?void 0:n.label,title:e.showText?void 0:n.label,tabIndex:e.ghost?-1:l?0:-1,disabled:e.ghost,className:"lmde-segmented__option",onClick:()=>e.onChange(n.value),onKeyDown:o=>a(o,r),children:[n.icon,e.showText&&(0,pe.jsx)("span",{className:"lmde-segmented__text",children:n.label})]},n.value)})})}function cs(e){let t=(0,Xl.useId)();function a(n){let r=[...n.currentTarget.querySelectorAll('[role="option"]')??[]],l=r.indexOf(n.target);if(l<0)return;let o=by(n.key,l,r.length,{horizontal:!1});o!==void 0&&(n.preventDefault(),r[o]?.focus())}return(0,pe.jsxs)(pe.Fragment,{children:[e.note&&(0,pe.jsx)("p",{id:t,className:"lmde-choice__note",children:e.note}),(0,pe.jsx)("div",{ref:e.listRef,role:"listbox","aria-label":e.label,"aria-describedby":e.note?t:void 0,className:"lmde-choice__list",onKeyDown:a,children:e.choices.map(n=>{let r=n.value===e.value;return(0,pe.jsxs)("button",{type:"button",role:"option","aria-selected":r,tabIndex:r?0:-1,className:"lmde-choice__option",onClick:()=>e.onPick(n.value),children:[(0,pe.jsx)("span",{className:"lmde-choice__check","aria-hidden":"true",children:r?"\u2713":""}),n.icon,n.label]},n.value)})})]})}function nw(e){e?.querySelector('[role="option"][aria-selected="true"]')?.focus()}function rw(){return(0,pe.jsx)("svg",{className:"lmde-choice__chevron",width:"10",height:"10",viewBox:"0 0 10 10","aria-hidden":"true",children:(0,pe.jsx)("path",{d:"M2 3.5l3 3 3-3",stroke:"currentColor",strokeWidth:"1.5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})})}function hu(e){let t=(0,Xl.useRef)(null),{open:a,setOpen:n,rootRef:r,buttonRef:l,panelId:o,onKeyDown:i}=ln(()=>nw(t.current)),s=e.valueText??e.choices.find(d=>d.value===e.value)?.label??"";return(0,pe.jsxs)("div",{className:`lmde-filter lmde-choice${e.className?` ${e.className}`:""}`,ref:r,onKeyDown:a?i:void 0,onBlur:d=>{a&&!d.currentTarget.contains(d.relatedTarget)&&n(!1)},children:[(0,pe.jsxs)("button",{ref:l,type:"button",className:"lmde-filter__button lmde-choice__button","aria-haspopup":"listbox","aria-expanded":e.ghost?void 0:a,"aria-controls":a?o:void 0,tabIndex:e.ghost?-1:void 0,disabled:e.ghost,onClick:()=>n(d=>!d),onKeyDown:d=>{!a&&(d.key==="ArrowDown"||d.key==="ArrowUp")&&(d.preventDefault(),n(!0))},children:[e.icon,(0,pe.jsx)("span",{className:"lmde-choice__name",children:e.label}),(0,pe.jsx)("span",{className:"lmde-choice__value",children:s}),(0,pe.jsx)(rw,{})]}),a&&(0,pe.jsx)("div",{className:"lmde-filter__panel lmde-choice__panel",id:o,children:(0,pe.jsx)(cs,{label:e.label,choices:e.choices,value:e.value,note:e.note,listRef:t,onPick:d=>{n(!1),l.current?.focus(),e.onPick(d)}})})]})}var M=L(U(),1),lw={type:"Tipo",color:"Cor",cmc:"Custo de Mana"},ow={cmc:"Custo de Mana",name:"Nome",color:"Cor",price:"Valor (R$)"},_y=[{value:"list",label:"Texto",icon:(0,M.jsx)(us,{mode:"list"})},{value:"stacks",label:"Pilhas",icon:(0,M.jsx)(us,{mode:"stacks"})},{value:"visual",label:"Grade",icon:(0,M.jsx)(us,{mode:"visual"})},{value:"compact",label:"Grade Compacta",icon:(0,M.jsx)(us,{mode:"compact"})}],xy=e=>Object.entries(e).map(([t,a])=>({value:t,label:a})),wy=xy(lw),ky=xy(ow),iw="Ordem manual",Cy="Voc\xEA reordenou cartas \xE0 m\xE3o. Escolha uma ordena\xE7\xE3o, a atual inclusive, para reordenar.";function us({mode:e}){let t={width:16,height:16,viewBox:"0 0 16 16","aria-hidden":!0,fill:"none",stroke:"currentColor",strokeWidth:1.5};switch(e){case"list":return(0,M.jsx)("svg",{...t,strokeLinecap:"round",children:(0,M.jsx)("path",{d:"M2 3.5h12M2 8h12M2 12.5h12"})});case"stacks":return(0,M.jsxs)("svg",{...t,strokeLinejoin:"round",children:[(0,M.jsx)("rect",{x:"1.75",y:"1.75",width:"5.5",height:"12.5",rx:"1"}),(0,M.jsx)("rect",{x:"8.75",y:"1.75",width:"5.5",height:"12.5",rx:"1"}),(0,M.jsx)("path",{d:"M1.75 5h5.5M1.75 8.25h5.5M8.75 5h5.5"})]});case"visual":return(0,M.jsxs)("svg",{...t,strokeLinejoin:"round",children:[(0,M.jsx)("rect",{x:"1.75",y:"1.75",width:"5",height:"5",rx:"1"}),(0,M.jsx)("rect",{x:"9.25",y:"1.75",width:"5",height:"5",rx:"1"}),(0,M.jsx)("rect",{x:"1.75",y:"9.25",width:"5",height:"5",rx:"1"}),(0,M.jsx)("rect",{x:"9.25",y:"9.25",width:"5",height:"5",rx:"1"})]});case"compact":return(0,M.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16","aria-hidden":"true",fill:"currentColor",children:[1.5,6.5,11.5].flatMap(a=>[1.5,6.5,11.5].map(n=>(0,M.jsx)("rect",{x:n,y:a,width:"3",height:"3",rx:"0.5"},`${n}-${a}`)))})}}function sw(){return(0,M.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinejoin:"round",children:[(0,M.jsx)("rect",{x:"1.75",y:"1.75",width:"10.5",height:"4",rx:"1"}),(0,M.jsx)("rect",{x:"1.75",y:"8.25",width:"10.5",height:"4",rx:"1"})]})}function dw(){return(0,M.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:(0,M.jsx)("path",{d:"M4 12V2M1.75 4.25L4 2l2.25 2.25M10 2v10M7.75 9.75L10 12l2.25-2.25"})})}function cw(e){let t=(i,s)=>e.ghost?(0,M.jsx)("span",{className:"lmde-skeleton lmde-skeleton__ghost",children:s},i):s,a=e.ghost?"lmde-toolbar__view":void 0,n=e.ghost?void 0:"lmde-toolbar__view",r=(0,M.jsxs)("div",{className:"lmde-toolbar__view lmde-view-field",children:[t("label",(0,M.jsx)("span",{className:"lmde-view-field__label","aria-hidden":"true",children:"Visualiza\xE7\xE3o"})),t("control",(0,M.jsx)(fu,{label:"Visualiza\xE7\xE3o",choices:_y,value:e.viewMode,onChange:e.onViewModeChange,ghost:e.ghost}))]}),l=(0,M.jsx)(hu,{className:n,label:"Agrupar por",icon:(0,M.jsx)(sw,{}),choices:wy,value:e.groupingAxis,onPick:i=>{i!==e.groupingAxis&&e.onGroupingAxisChange(i)},ghost:e.ghost}),o=(0,M.jsx)(hu,{className:n,label:"Ordenar por",icon:(0,M.jsx)(dw,{}),choices:ky,value:e.sortAxis,valueText:e.customOrder?iw:void 0,note:e.customOrder?Cy:void 0,onPick:i=>{(i!==e.sortAxis||e.customOrder)&&e.onSortAxisChange(i)},ghost:e.ghost});return(0,M.jsxs)(M.Fragment,{children:[r,e.ghost?(0,M.jsx)("span",{className:a,children:t("grouping",l)}):l,e.ghost?(0,M.jsx)("span",{className:a,children:t("sort",o)}):o]})}function uw(){return(0,M.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:[(0,M.jsx)("path",{d:"M1 3h6M11 3h2M1 7h2M7 7h6M1 11h6M11 11h2",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",fill:"none"}),(0,M.jsx)("circle",{cx:"9",cy:"3",r:"1.75",fill:"none",stroke:"currentColor",strokeWidth:"1.5"}),(0,M.jsx)("circle",{cx:"5",cy:"7",r:"1.75",fill:"none",stroke:"currentColor",strokeWidth:"1.5"}),(0,M.jsx)("circle",{cx:"9",cy:"11",r:"1.75",fill:"none",stroke:"currentColor",strokeWidth:"1.5"})]})}function mw(e){let t=(0,vy.useRef)(null),{open:a,setOpen:n,rootRef:r,buttonRef:l,panelId:o,onKeyDown:i}=ln(()=>t.current?.focus());return(0,M.jsxs)("div",{className:"lmde-filter lmde-view-menu",ref:r,onKeyDown:a?i:void 0,children:[(0,M.jsxs)("button",{ref:l,type:"button",className:"lmde-filter__button","aria-expanded":a,"aria-controls":a?o:void 0,onClick:()=>n(s=>!s),children:[(0,M.jsx)(uw,{}),"Exibi\xE7\xE3o"]}),a&&(0,M.jsxs)("div",{className:"lmde-filter__panel lmde-view-menu__panel",id:o,role:"dialog","aria-label":"Visualiza\xE7\xE3o, agrupamento e ordena\xE7\xE3o",children:[(0,M.jsxs)("div",{className:"lmde-filter__section",children:[(0,M.jsx)("span",{className:"lmde-filter__heading","aria-hidden":"true",children:"Visualiza\xE7\xE3o"}),(0,M.jsx)(fu,{label:"Visualiza\xE7\xE3o",choices:_y,value:e.viewMode,onChange:e.onViewModeChange,showText:!0,checkedRef:t})]}),(0,M.jsxs)("div",{className:"lmde-filter__section",children:[(0,M.jsx)("span",{className:"lmde-filter__heading","aria-hidden":"true",children:"Agrupar por"}),(0,M.jsx)(cs,{label:"Agrupar por",choices:wy,value:e.groupingAxis,onPick:s=>{s!==e.groupingAxis&&e.onGroupingAxisChange(s)}})]}),(0,M.jsxs)("div",{className:"lmde-filter__section",children:[(0,M.jsx)("span",{className:"lmde-filter__heading","aria-hidden":"true",children:"Ordenar por"}),(0,M.jsx)(cs,{label:"Ordenar por",choices:ky,value:e.sortAxis,note:e.customOrder?Cy:void 0,onPick:s=>{(s!==e.sortAxis||e.customOrder)&&e.onSortAxisChange(s)}})]})]})]})}function Sy(e){return(0,M.jsxs)("div",{className:"lmde-toolbar",children:[(0,M.jsx)(yy,{filter:e.filter,onFilterChange:e.onFilterChange}),(0,M.jsx)(mw,{...e}),(0,M.jsx)(cw,{...e}),e.search&&(0,M.jsx)("div",{className:"lmde-toolbar__end",children:e.search})]})}var Dy=["cards","quantities","budget","zones"],Iy=60,Ly=15,gw=4,pw=new Set(["29"]),fw=new Set(["6","25","36"]),hw=new Map([["Relentless Rats","any"],["Shadowborn Apostle","any"],["Rat Colony","any"],["Persistent Petitioners","any"],["Dragon's Approach","any"],["Slime Against Humanity","any"],["Hare Apparent","any"],["Templar Knight","any"],["Tempest Hawk","any"],["Cid, Timeless Artificer","any"],["Seven Dwarves",7],["Nazg\xFBl",9]]),yw=["W","U","B","R","G"];function yu(e){return`R$${e.toFixed(2).replace(".",",")}`}function Jl(e){return`${e} ${e===1?"carta":"cartas"}`}function bw(e,t){switch(e){case"banned":return`banida em ${t.label}`;case"not-legal":return`n\xE3o \xE9 legal em ${t.label}`;case"banned-as-commander":return"banida como comandante";case"banned-as-companion":return"banida como companheira"}}function vw(e,t){let a=e.enrichment?.deckCopies??hw.get(e.name.trim());return a==="any"?1/0:a!==void 0?a:t.legality.kind==="scryfall"&&e.enrichment?.legalities?.[t.legality.key]==="restricted"||t.singleton?1:gw}function _w(e){return e.singleton||e.legality.kind==="scryfall"}function xw(e,t){let a=e.enrichment;if(!a)return;let n=a.typeLine,r=t.ligamagicId??"";return pw.has(r)?e.zone==="comandante"?/\bPlaneswalker\b/.test(n):void 0:e.zone==="comandanteParceiro"&&/\bBackground\b/.test(n)||fw.has(r)&&/\bLegendary\b/.test(n)&&/\bPlaneswalker\b/.test(n)?!0:a.canBeCommander!==void 0?a.canBeCommander:/\bLegendary\b/.test(n)&&/\bCreature\b/.test(n)?!0:/\bLegendary\b/.test(n)?void 0:!1}function ww(e){let t=yw.filter(a=>e.has(a));return t.length?t.join(""):"incolor"}function Ey(e,t,a){let n=[],r=[],{legality:l,budget:o,cardCount:i}=a,s=t.cardCountCap!==void 0;for(let c of e){if(!l.illegalCardIds.has(c.id))continue;let g=l.reasons?.get(c.id)??"not-legal";n.push({category:"cards",cardId:c.id,text:bw(g,t)})}if(_w(t)){let c=s?h=>h.zone!=="sideboard"&&h.zone!=="maybeboard":h=>h.zone==="mainDeck"||h.zone==="sideboard",g=new Map;for(let h of e){if(!c(h)||ea(h.name))continue;let b=h.name.trim().toLowerCase(),v=g.get(b);v?v.copies+=h.quantity:g.set(b,{first:h,copies:h.quantity})}for(let{first:h,copies:b}of g.values()){let v=vw(h,t);b>v&&n.push({category:"quantities",cardId:h.id,text:`${b} c\xF3pias: o limite \xE9 ${v}`})}}if(i){let c=e.filter(b=>b.zone==="comandante").length,g=i.total+c,h=i.cap+1;if(g!==h){let b=Math.abs(h-g),v=g<h?`faltam ${Jl(b)}`:`${Jl(b)} a mais`;n.push({category:"quantities",text:`O deck tem ${g} de ${h} cartas, comandante inclu\xEDdo: ${v}`})}}else if(t.legality.kind==="scryfall"&&!t.singleton){let c=b=>e.filter(v=>v.zone===b).reduce((v,w)=>v+w.quantity,0),g=c("mainDeck"),h=c("sideboard");g<Iy&&n.push({category:"quantities",text:`Main Deck tem ${Jl(g)}: o m\xEDnimo \xE9 ${Iy}`}),h>Ly&&n.push({category:"quantities",text:`Sideboard tem ${Jl(h)}: o m\xE1ximo \xE9 ${Ly}`})}if(o?.isOverCap&&n.push({category:"budget",text:`Valor de ${yu(o.total)}, ${yu(o.overAmount)} acima do limite de ${yu(o.cap)}`}),s){let c=e.filter(g=>Lt(g.zone));c.some(g=>g.zone==="comandante")||n.push({category:"zones",text:"Sem comandante: coloque um na zona Comandante"});for(let g of c)xw(g,t)===!1&&n.push({category:"zones",cardId:g.id,text:"n\xE3o pode ser comandante"});if(c.length>0&&c.every(g=>g.enrichment)){let g=new Set(c.flatMap(h=>h.enrichment.colorIdentity));for(let h of e)h.zone!=="mainDeck"||!h.enrichment||h.enrichment.colorIdentity.some(b=>!g.has(b))&&n.push({category:"zones",cardId:h.id,text:`fora da identidade de cor do comandante (${ww(g)})`})}}l.status==="unchecked"?r.push(`A legalidade das cartas n\xE3o \xE9 verificada em ${t.label}: n\xE3o h\xE1 dados deste formato.`):l.status==="unknown"&&r.push("Algumas cartas n\xE3o puderam ser verificadas: o Scryfall n\xE3o respondeu por elas.");let d=o?.cardsMissingPrice.length??0;return d>0&&r.push(`${Jl(d)} sem pre\xE7o: o valor do deck pode estar abaixo do real.`),{state:n.length>0?"invalid":l.status==="ok"?"valid":"unverified",problems:n,notices:r}}var la=L(A(),1);var ms=L(A(),1),kw=96,Cw=.5,Sw=80,bu=6,Iw=180;function Lw(){return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function Ny({sheet:e,scroller:t,backdrop:a},n){let r=(0,ms.useRef)(n);r.current=n,(0,ms.useEffect)(()=>{let l=e.current;if(!l)return;let o=!1,i=!1,s=0,d=0,u=0,c=0,g=0,h;function b(m){l.style.transform=m>0?`translateY(${m}px)`:"";let f=m>0?Math.max(0,1-m/Math.max(l.offsetHeight,1)):1;a.current?.style.setProperty("--lmde-sheet-shade",String(f))}function v(m){let f=m.touches[0];if(m.touches.length!==1||!f){o=!1;return}let y=t.current;o=!(y!==null&&m.target instanceof Node&&y.contains(m.target))||y.scrollTop<=0,i=!1,s=f.clientX,d=u=f.clientY,c=m.timeStamp,g=0}function w(m){let f=m.touches[0];if(!o||!f)return;let y=f.clientY-d;if(!i){let x=f.clientX-s;if(Math.abs(x)>bu&&Math.abs(x)>Math.abs(y)){o=!1;return}if(y<-bu){o=!1;return}if(y<=bu)return;i=!0,l.classList.add("lmde-sheet--pulling")}m.cancelable&&m.preventDefault();let _=m.timeStamp-c;_>0&&(g=(f.clientY-u)/_),u=f.clientY,c=m.timeStamp,b(Math.max(0,y))}function p(m){let f=i;if(o=!1,i=!1,!f)return;l.classList.remove("lmde-sheet--pulling");let y=u-d,_=g>Cw&&m.timeStamp-c<=Sw;if(m.type==="touchend"&&(y>kw||_)){if(Lw()){r.current();return}l.style.transform="translateY(100%)",a.current?.style.setProperty("--lmde-sheet-shade","0"),h=setTimeout(()=>r.current(),Iw)}else b(0)}return l.addEventListener("touchstart",v,{passive:!0}),l.addEventListener("touchmove",w,{passive:!1}),l.addEventListener("touchend",p),l.addEventListener("touchcancel",p),()=>{clearTimeout(h),l.removeEventListener("touchstart",v),l.removeEventListener("touchmove",w),l.removeEventListener("touchend",p),l.removeEventListener("touchcancel",p)}},[e,t,a])}var at=L(U(),1),Dw="button:not(:disabled), [href], input, select, textarea, [tabindex]:not([tabindex='-1'])";function gs({title:e,subtitle:t,className:a,onClose:n,children:r}){let l=(0,la.useRef)(null),o=(0,la.useRef)(null),i=(0,la.useRef)(null),s=(0,la.useRef)(null),d=(0,la.useRef)(null),u=(0,la.useId)();Ny({sheet:o,scroller:i,backdrop:s},n),(0,la.useEffect)(()=>{let g=document.activeElement instanceof HTMLElement?document.activeElement:void 0,h=l.current;return h&&typeof h.showModal=="function"?h.open||h.showModal():h?.setAttribute("open",""),d.current?.focus(),()=>g?.focus()},[]);function c(g){if(g.key==="Escape"){g.preventDefault(),n();return}if(g.key!=="Tab")return;let h=Array.from(o.current?.querySelectorAll(Dw)??[]),b=h[0],v=h[h.length-1],w=g.currentTarget.getRootNode().activeElement;g.shiftKey&&w===b?(g.preventDefault(),v?.focus()):!g.shiftKey&&w===v&&(g.preventDefault(),b?.focus())}return(0,at.jsx)("dialog",{ref:l,className:"lmde-sheet-layer","aria-labelledby":u,onCancel:g=>{g.preventDefault(),n()},children:(0,at.jsx)("div",{ref:s,className:"lmde-sheet-backdrop",onClick:g=>{g.target===g.currentTarget&&n()},onContextMenu:g=>g.preventDefault(),children:(0,at.jsxs)("div",{ref:o,className:`lmde-sheet${a?` ${a}`:""}`,onKeyDown:c,children:[(0,at.jsx)("div",{className:"lmde-sheet__handle","aria-hidden":"true"}),(0,at.jsxs)("div",{className:"lmde-sheet__header",children:[(0,at.jsxs)("div",{className:"lmde-sheet__heading",children:[(0,at.jsx)("h2",{id:u,className:"lmde-sheet__title",children:e}),t&&(0,at.jsx)("p",{className:"lmde-sheet__subtitle",children:t})]}),(0,at.jsx)("button",{ref:d,type:"button",className:"lmde-sheet__close","aria-label":"Fechar",title:"Fechar",onClick:n,children:(0,at.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",focusable:"false",children:(0,at.jsx)("path",{d:"M3.5 3.5l9 9M12.5 3.5l-9 9",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",fill:"none"})})})]}),(0,at.jsx)("div",{ref:i,className:"lmde-sheet__body",children:r})]})})})}var Py=L(A(),1);var ps=L(A(),1),Ew="(max-width: 900px)",Or="(max-width: 640px)";function Nw(e){return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia(e).matches}function Sa(e=Ew){let[t,a]=(0,ps.useState)(()=>Nw(e));return(0,ps.useEffect)(()=>{if(typeof window.matchMedia!="function")return;let n=window.matchMedia(e),r=()=>a(n.matches);return r(),n.addEventListener("change",r),()=>n.removeEventListener("change",r)},[e]),t}var An=L(U(),1);function eo(e){return`R$${e.toFixed(2).replace(".",",")}`}function Mw(e,t){return`${Math.round(e/t*100)}%`}function My(e){if(e!==0)return`${e} ${e===1?"carta sem pre\xE7o":"cartas sem pre\xE7o"}`}function vu({budget:e,value:t}){let a=(...n)=>n.filter(r=>!!r);if(e){let n=eo(e.total),r=eo(e.cap);return{amount:n,cap:r,state:e.isOverCap?"over":"ok",label:`Valor total: ${n} de ${r}`,details:a(`${Mw(e.total,e.cap)} do limite de ${r}`,e.isOverCap?`${eo(e.overAmount)} acima do limite`:`${eo(e.cap-e.total)} restantes`,My(e.cardsMissingPrice.length))}}if(t){let n=eo(t.total);return{amount:n,state:"neutral",label:`Valor total: ${n}`,details:a("Este formato n\xE3o tem limite de valor",My(t.cardsMissingPrice.length))}}}function Ry(e){let t=(0,Py.useId)(),a=Sa(Or),n=vu(e);if(!n||a)return null;let r=n.state==="neutral"?["Valor total do deck",...n.details]:n.details;return(0,An.jsx)("div",{className:"lmde-totals",children:(0,An.jsxs)("div",{className:`lmde-total lmde-total--${n.state} lmde-total--value`,tabIndex:0,"aria-label":n.label,"aria-describedby":t,children:[(0,An.jsx)("span",{className:"lmde-total__amount",children:n.amount}),(0,An.jsx)("span",{className:"lmde-total__tip",role:"tooltip",id:t,children:r.map(l=>(0,An.jsx)("span",{className:"lmde-total__tip-line",children:l},l))})]})})}var z=L(U(),1),Pw={cards:"Cartas inv\xE1lidas",quantities:"Quantidades",budget:"Or\xE7amento",zones:"Comandante e zonas"},Rw={ok:", dentro do limite",over:", acima do limite"};function Tw(e){return`${e} ${e===1?"problema":"problemas"}`}function zw(e,t){let a=e.problems.length;switch(e.state){case"valid":return{words:"V\xE1lido",full:`Deck v\xE1lido em ${t.label}`};case"invalid":return{count:String(a),words:a===1?"problema":"problemas",full:`${Tw(a)} em ${t.label}`};case"unverified":return{words:"N\xE3o verificado",full:"Nenhum problema encontrado, mas a legalidade das cartas n\xE3o foi verificada"}}}function Uw({state:e}){let t={className:"lmde-validation__icon",width:14,height:14,viewBox:"0 0 14 14","aria-hidden":!0,fill:"none"};return e==="valid"?(0,z.jsxs)("svg",{...t,children:[(0,z.jsx)("circle",{cx:"7",cy:"7",r:"6.25",fill:"currentColor"}),(0,z.jsx)("path",{d:"M4 7.2l2 2 4-4.4",stroke:"#ffffff",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})]}):e==="invalid"?(0,z.jsxs)("svg",{...t,children:[(0,z.jsx)("path",{d:"M7 1.2L13.2 12.3H0.8Z",fill:"currentColor",stroke:"currentColor",strokeWidth:"1",strokeLinejoin:"round"}),(0,z.jsx)("path",{d:"M7 5.2v3.3",stroke:"#ffffff",strokeWidth:"1.6",strokeLinecap:"round"}),(0,z.jsx)("circle",{cx:"7",cy:"10.4",r:"0.9",fill:"#ffffff"})]}):(0,z.jsxs)("svg",{...t,children:[(0,z.jsx)("circle",{cx:"7",cy:"7",r:"5.75",stroke:"currentColor",strokeWidth:"1.5"}),(0,z.jsx)("path",{d:"M4.5 7h5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})}function Aw({state:e}){return(0,z.jsxs)("svg",{className:`lmde-validation__budget lmde-validation__budget--${e}`,width:16,height:16,viewBox:"0 0 16 16","aria-hidden":"true",fill:"none",children:[(0,z.jsx)("circle",{cx:"8",cy:"8",r:"7.5",fill:"currentColor"}),(0,z.jsx)("path",{d:"M10.4 5.9C10.1 5 9.2 4.6 8 4.6c-1.4 0-2.4.6-2.4 1.6 0 2.3 4.9 1.2 4.9 3.6 0 1-1.1 1.6-2.5 1.6-1.3 0-2.3-.5-2.6-1.4M8 3.2v9.6",stroke:"#ffffff",strokeWidth:"1.3",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Ow({problem:e,card:t,nameLanguage:a,onShowCard:n}){if(!t)return(0,z.jsx)("li",{className:"lmde-validation__item",children:e.text});let r=ae(t,a);return(0,z.jsxs)("li",{className:"lmde-validation__item",children:[n?(0,z.jsx)("button",{type:"button",className:"lmde-validation__card",title:"Mostrar no deck",onClick:()=>n(t.id),children:r}):(0,z.jsx)("span",{className:"lmde-validation__card",children:r}),(0,z.jsxs)("span",{className:"lmde-validation__why",children:[": ",e.text]})]})}function jw({total:e}){return(0,z.jsxs)("section",{className:`lmde-validation__value lmde-validation__value--${e.state}`,"aria-label":"Valor do deck",children:[(0,z.jsxs)("p",{className:"lmde-validation__amount",children:[e.amount,e.cap&&(0,z.jsxs)("span",{className:"lmde-validation__cap",children:[" de ",e.cap]})]}),(0,z.jsx)("p",{className:"lmde-validation__value-details",children:e.details.join(" \xB7 ")})]})}function Bw({check:e,format:t,cards:a,nameLanguage:n,onShowCard:r,full:l}){let o=new Map(a.map(s=>[s.id,s])),i=Dy.map(s=>{let d=e.problems.filter(u=>u.category===s);return d.length===0?null:(0,z.jsxs)("section",{className:"lmde-validation__section",children:[(0,z.jsxs)("h3",{className:"lmde-validation__heading",children:[Pw[s]," ",(0,z.jsxs)("span",{className:"lmde-validation__count",children:["(",d.length,")"]})]}),(0,z.jsx)("ul",{className:"lmde-validation__list",children:d.map((u,c)=>(0,z.jsx)(Ow,{problem:u,card:u.cardId?o.get(u.cardId):void 0,nameLanguage:n,onShowCard:r},`${u.cardId??"deck"}-${c}`))})]},s)});return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("p",{className:`lmde-validation__verdict lmde-validation__verdict--${e.state}`,children:l}),i,e.notices.length>0&&(0,z.jsxs)("section",{className:"lmde-validation__section",children:[(0,z.jsx)("h3",{className:"lmde-validation__heading",children:"Avisos"}),(0,z.jsx)("ul",{className:"lmde-validation__list lmde-validation__list--notices",children:e.notices.map(s=>(0,z.jsx)("li",{className:"lmde-validation__item",children:s},s))})]}),(0,z.jsxs)("p",{className:"lmde-validation__format",children:["Formato: ",t.label]}),t.legality.kind==="duel500-banlist"&&(0,z.jsxs)("p",{className:"lmde-validation__format",children:["Lista de banidos do Duel atualizada em ",Th]})]})}function Ty({check:e,legality:t,format:a,cards:n,nameLanguage:r,totals:l,onShowCard:o}){let i=ln(()=>{let m=i.rootRef.current?.querySelector(".lmde-validation__panel");(m?.querySelector("button")??m)?.focus()}),s=Sa(),u=Sa(Or)&&l?vu(l):void 0,c=u&&u.state!=="neutral"?u.state:void 0,{count:g,words:h,full:b}=zw(e,a),v=()=>{i.setOpen(!1)},p=(0,z.jsx)(Bw,{check:e,format:a,cards:n,nameLanguage:r,onShowCard:o?m=>{i.setOpen(!1),o(m)}:void 0,full:b});return(0,z.jsxs)("div",{className:"lmde-validation","data-legality":t.status,ref:i.rootRef,onKeyDown:i.open&&!s?i.onKeyDown:void 0,children:[(0,z.jsxs)("button",{ref:i.buttonRef,type:"button",className:`lmde-validation__button lmde-validation--${e.state}`,"aria-haspopup":"dialog","aria-expanded":i.open,"aria-controls":i.open&&!s?i.panelId:void 0,"aria-label":u?`Valida\xE7\xE3o: ${b}. ${u.label}${c?Rw[c]:""}`:`Valida\xE7\xE3o: ${b}`,title:b,onClick:()=>i.setOpen(m=>!m),children:[c&&(0,z.jsx)(Aw,{state:c}),(0,z.jsx)(Uw,{state:e.state}),(0,z.jsxs)("span",{className:"lmde-validation__short",children:[g&&(0,z.jsx)("span",{className:"lmde-validation__number",children:g}),(0,z.jsx)("span",{className:"lmde-validation__words",children:g?` ${h}`:h})]})]}),i.open&&(s?(0,z.jsxs)(gs,{title:u?"Valor e valida\xE7\xE3o do deck":"Valida\xE7\xE3o do deck",className:"lmde-validation__sheet",onClose:v,children:[u&&(0,z.jsx)(jw,{total:u}),p]}):(0,z.jsx)("div",{className:"lmde-validation__panel",id:i.panelId,role:"dialog","aria-label":"Valida\xE7\xE3o do deck",tabIndex:-1,children:p}))]})}var On=L(A(),1);var Gw=1600;function zy({rootRef:e,cards:t,filter:a,setFilter:n,expandZoneOf:r}){let[l,o]=(0,On.useState)(),i=(0,On.useRef)(new Map);return(0,On.useEffect)(()=>{if(!l)return;o(void 0);let s=[...e.current?.querySelectorAll("[data-card-id]")??[]].find(d=>d.dataset.cardId===l.cardId);s&&(s.scrollIntoView?.({block:"center",behavior:"smooth"}),s.focus({preventScroll:!0}),s.classList.remove("lmde-reveal"),s.offsetWidth,s.classList.add("lmde-reveal"),clearTimeout(i.current.get(s)),i.current.set(s,setTimeout(()=>{s.classList.remove("lmde-reveal"),i.current.delete(s)},Gw)))},[l,e]),(0,On.useEffect)(()=>{let s=i.current;return()=>s.forEach(d=>clearTimeout(d))},[]),s=>{let d=t.find(u=>u.id===s);d&&(r(d.zone),ls(a)&&!Ur(d,a)&&n(aa),o({cardId:s}))}}var jr=L(A(),1),$t=L(U(),1);function Uy({count:e,list:t,copyText:a,onSelectAll:n,onClear:r,onExit:l}){let[o,i]=(0,jr.useState)(),s=(0,jr.useRef)(!0);(0,jr.useEffect)(()=>(s.current=!0,()=>{s.current=!1}),[]);let d=o?.list===t?o:void 0;async function u(){i(void 0);let c=await a(t);s.current&&i({list:t,ok:c})}return(0,$t.jsxs)("div",{className:"lmde-selection",role:"group","aria-label":"Sele\xE7\xE3o de cartas",children:[(0,$t.jsxs)("div",{className:"lmde-selection__text",role:"status",children:[(0,$t.jsx)("span",{className:"lmde-selection__count",children:e===0?"Nenhuma carta selecionada":e===1?"1 carta selecionada":`${e} cartas selecionadas`}),d&&(0,$t.jsx)("span",{className:`lmde-selection__result lmde-selection__result--${d.ok?"ok":"failed"}`,children:d.ok?"Lista copiada":"N\xE3o foi poss\xEDvel copiar: o navegador recusou"})]}),(0,$t.jsxs)("div",{className:"lmde-selection__actions",children:[(0,$t.jsx)("button",{type:"button",className:"lmde-selection__copy",disabled:e===0,onClick:()=>{u()},children:"Copiar lista"}),(0,$t.jsx)("button",{type:"button",className:"lmde-selection__button","aria-disabled":!n,title:"Seleciona as cartas \xE0 mostra: segue os filtros e deixa de fora as zonas recolhidas",onClick:n,children:"Selecionar todas"}),(0,$t.jsx)("button",{type:"button",className:"lmde-selection__button","aria-disabled":e===0,onClick:r,children:"Limpar"}),(0,$t.jsx)("button",{type:"button",className:"lmde-selection__exit","aria-label":"Sair da sele\xE7\xE3o",title:"Sair da sele\xE7\xE3o (Esc)",onClick:l,children:"\u2715"})]})]})}var fs=L(A(),1),je=L(U(),1),Fw=3e3;function qw(){return(0,je.jsxs)("svg",{width:"18",height:"18",viewBox:"0 0 18 18","aria-hidden":"true",focusable:"false",children:[(0,je.jsx)("path",{d:"M3 2h9.5L16 5.5V15a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Z",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinejoin:"round"}),(0,je.jsx)("path",{d:"M5.5 2v4h6V2",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinejoin:"round"}),(0,je.jsx)("rect",{x:"5",y:"10",width:"8",height:"6",rx:"0.5",fill:"currentColor"})]})}function $w(){return(0,je.jsx)("svg",{width:"18",height:"18",viewBox:"0 0 18 18","aria-hidden":"true",focusable:"false",children:(0,je.jsx)("path",{d:"M3.5 9.5 7.5 13.5 14.5 5",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})})}function Ay({saving:e,savedMessage:t,title:a,onSave:n}){let r=t!==void 0,[l,o]=(0,fs.useState)(r);(0,fs.useEffect)(()=>{if(!r){o(!1);return}o(!0);let d=setTimeout(()=>o(!1),Fw);return()=>clearTimeout(d)},[r]);let i=e?"saving":l?"saved":"idle",s=i==="saving"?"Salvando\u2026":i==="saved"?"Salvo":"Salvar";return(0,je.jsxs)(je.Fragment,{children:[(0,je.jsx)("button",{type:"button",className:`lmde-tab__save lmde-tab__save--${i}`,disabled:e,"aria-label":s,title:i==="idle"?a:s,onClick:n,children:i==="saving"?(0,je.jsx)("span",{className:"lmde-tab__save-spinner","aria-hidden":"true"}):i==="saved"?(0,je.jsx)($w,{}):(0,je.jsx)(qw,{})}),(0,je.jsx)("span",{className:"lmde-visually-hidden",role:"status",children:i==="saved"?t:""})]})}var Oy=L(A(),1);var he=L(U(),1);function jy({card:e,nameLanguage:t="en",onMove:a,onRemove:n,onQuantityChange:r,onSelect:l,selected:o,copyText:i,openPage:s,onClose:d}){let u=(0,Oy.useId)(),c=ae(e,t),{imageUrl:g,unresolved:h}=tn(e),b=Qi(e,{nameLanguage:t,onMove:a,onRemove:n,onQuantityChange:r,onSelect:l,selected:o,copyText:i,openPage:s}),v=r!==void 0&&!Lt(e.zone),w=t==="pt"?e.name:e.pageNamePt;function p(f){f.run(),d()}let m=[b.pick,b.move,b.links,b.remove];return(0,he.jsxs)(gs,{title:c,subtitle:w&&w!==c?w:void 0,onClose:d,children:[(0,he.jsx)("figure",{className:"lmde-sheet__art",children:g?(0,he.jsx)("img",{src:g,alt:c,className:"lmde-sheet__img"}):(0,he.jsx)("div",{className:`lmde-sheet__placeholder${h?" lmde-sheet__placeholder--unresolved":""}`,children:h?"Imagem indispon\xEDvel":c})}),(e.enrichment?.typeLine||e.enrichment?.faceManaCosts||e.pageManaCostSymbols||e.enrichment?.manaCost)&&(0,he.jsxs)("div",{className:"lmde-sheet__meta",children:[e.enrichment?.typeLine&&(0,he.jsx)("span",{className:"lmde-sheet__type",children:e.enrichment.typeLine}),e.enrichment?.faceManaCosts?(0,he.jsx)(Dt,{symbolGroups:e.enrichment.faceManaCosts}):(0,he.jsx)(Dt,{symbols:e.pageManaCostSymbols??e.enrichment?.manaCost})]}),(0,he.jsxs)("div",{className:"lmde-sheet__quantity",children:[(0,he.jsx)("span",{className:"lmde-sheet__quantity-label",id:`${u}-qty`,children:"Quantidade"}),v?(0,he.jsxs)("div",{className:"lmde-stepper",role:"group","aria-labelledby":`${u}-qty`,children:[(0,he.jsx)("button",{type:"button",className:"lmde-stepper__button","aria-label":"Diminuir quantidade",disabled:e.quantity<=Rr,onClick:()=>r(e.id,e.quantity-1),children:"\u2212"}),(0,he.jsx)("output",{className:"lmde-stepper__value","aria-live":"polite",children:e.quantity}),(0,he.jsx)("button",{type:"button",className:"lmde-stepper__button","aria-label":"Aumentar quantidade",disabled:e.quantity>=Tr,onClick:()=>r(e.id,e.quantity+1),children:"+"})]}):(0,he.jsx)("span",{className:"lmde-stepper__value",children:e.quantity})]}),m.map((f,y)=>f.length>0&&(0,he.jsx)("ul",{className:"lmde-sheet__actions",children:f.map(_=>(0,he.jsx)("li",{children:(0,he.jsx)("button",{type:"button",className:`lmde-sheet__action${_.danger?" lmde-sheet__action--danger":""}`,disabled:_.disabled,onClick:()=>p(_),children:_.label})},_.label))},y))]})}var Et=L(A(),1);var ye=L(A(),1);function By(){let e="open",t,a=new Set,n=()=>{for(let r of[...a])r(e,t)};return{state:()=>e,reason:()=>t,isBlocked:()=>e==="blocked",block(r){e==="blocked"&&(t?.kind==="challenge"||r.kind!=="challenge")||(e="blocked",t=r,n())},retry(){e==="blocked"&&(e="open",t=void 0,n())},subscribe(r){return a.add(r),()=>a.delete(r)}}}var Gy=/captcha|cf-chl|challenge-platform|verify you are human|verifique que você é humano/i;function Fy(e,t){if(e.headers?.get("cf-mitigated")?.toLowerCase()==="challenge")return{kind:"challenge",url:t};if(e.status===429)return{kind:"rate-limited"};if(e.status===403||e.status===503)return{kind:"challenge",url:t}}var xu="https://www.clubedaliga.com.br/api/cardsearch",Hw=/^marketplace:cards:tcg1:(\d+)(?:_\d+)?$/;function jn(e){return e.trim().toLowerCase()}function Vw(e){let t=new URLSearchParams({tcg:"1",maxQuantity:"8",maintype:"1",query:jn(e)});return`${xu}?${t.toString()}`}async function Hy(e,{signal:t,fetchImpl:a=fetch}={}){let n=Vw(e),r;try{r=await a(n,{method:"GET",credentials:"omit",signal:t})}catch(i){if($y(i))throw i;return _u}let l=Fy(r,n);if(l)return{kind:"stopped",reason:l};if(!r.ok)return _u;if(r.redirected&&!r.url.startsWith(xu))return Vy(n);let o;try{o=await r.text()}catch(i){if($y(i))throw i;return _u}return Ww(o,n)}var _u={kind:"stopped",reason:{kind:"error"}};function Vy(e){return{kind:"stopped",reason:{kind:"challenge",url:e}}}function Ww(e,t=xu){let a;try{a=JSON.parse(e)}catch{return Gy.test(e)?Vy(t):{kind:"unrecognized"}}if(!Wy(a)||!Array.isArray(a.data))return{kind:"unrecognized"};let n=[];for(let r of a.data){let l=Yw(r);l&&n.push(l)}return{kind:"ok",results:n}}var Kw={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:" "};function Zw(e){return e.includes("&")?typeof DOMParser<"u"?new DOMParser().parseFromString(`<!doctype html><body>${e.replace(/</g,"&lt;")}`,"text/html").body.textContent??e:e.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,(t,a)=>{if(a[0]==="#"){let n=a[1]==="x"||a[1]==="X"?Number.parseInt(a.slice(2),16):Number(a.slice(1));return Number.isFinite(n)?String.fromCodePoint(n):t}return Kw[a.toLowerCase()]??t}):e}function qy(e){return typeof e=="string"?Zw(e).trim():""}function Yw(e){if(!Wy(e)||e.optionFormat!==1||typeof e.__key!="string")return;let t=Hw.exec(e.__key),a=qy(e.sNomeIdiomaSecundario),n=qy(e.sNomeIdiomaPrincipal)||a;if(!(!t||!n)&&!(/\(Art Card/i.test(a)||/\(Art Card/i.test(n)))return{cardId:Number(t[1]),namePrimary:n,...a&&a!==n?{nameSecondary:a}:{}}}function Wy(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function $y(e){return typeof e=="object"&&e!==null&&e.name==="AbortError"}var wu=3,Qw=250;function Ky(e=Hy,t){let[a,n]=(0,ye.useState)(""),[r,l]=(0,ye.useState)({status:"idle"}),o=(0,ye.useRef)(new Map),i=(0,ye.useRef)(void 0),s=(0,ye.useRef)(void 0),[d]=(0,ye.useState)(By),u=t??d,c=(0,ye.useRef)(u);c.current=u;let g=(0,ye.useRef)(e);g.current=e;let h=(0,ye.useRef)(""),b=(0,ye.useCallback)(()=>{s.current!==void 0&&clearTimeout(s.current),s.current=void 0,i.current?.abort(),i.current=void 0},[]);(0,ye.useEffect)(()=>b,[b]);let v=(0,ye.useCallback)(async f=>{i.current?.abort();let y=new AbortController;i.current=y,l({status:"loading"});let _;try{_=await g.current(f,{signal:y.signal})}catch{if(y.signal.aborted)return;_={kind:"stopped",reason:{kind:"error"}}}if(i.current===y)switch(i.current=void 0,_.kind){case"ok":o.current.set(f,_.results),l({status:"results",results:_.results});break;case"stopped":l({status:"blocked",reason:_.reason}),c.current.block(_.reason);break;case"unrecognized":l({status:"unavailable"});break}},[]),w=(0,ye.useCallback)((f,{pause:y})=>{b();let _=jn(f);if(_.length<wu){l({status:"idle"});return}let x=o.current.get(_);if(x){l({status:"results",results:x});return}if(!y){v(_);return}s.current=setTimeout(()=>{s.current=void 0,v(_)},Qw)},[b,v]);(0,ye.useEffect)(()=>{let f=u.reason();return f&&(b(),l({status:"blocked",reason:f})),u.subscribe((y,_)=>{y==="blocked"&&_?(b(),l({status:"blocked",reason:_})):y==="open"&&w(h.current,{pause:!1})})},[u,b,w]);let p=(0,ye.useCallback)(f=>{n(f),h.current=f,!c.current.isBlocked()&&w(f,{pause:!0})},[w]),m=(0,ye.useCallback)(()=>c.current.retry(),[]);return{query:a,state:r,setQuery:p,retry:m}}var B=L(U(),1);function Zy(e){return(e.nameSecondary??e.namePrimary).replace(/\s*\([^)]*\)\s*$/,"").trim()}function Xw(e){if(e?.status!=="ok")return;let t=e.card;return t.faceManaCosts??(t.manaCost?[t.manaCost]:void 0)}var ku=(e,t)=>e!==void 0&&t!==void 0&&e.trim().toLowerCase()===t.trim().toLowerCase();function Jw(e,t){let a=e.nameSecondary??e.namePrimary,n=t.filter(r=>ku(r.name,a)||ku(r.name,e.namePrimary)||ku(r.pageNamePt,e.namePrimary));return wa.map(r=>({zone:r,quantity:n.filter(l=>l.zone===r).reduce((l,o)=>l+o.quantity,0)})).filter(r=>r.quantity>0)}function e4(){return(0,B.jsxs)("svg",{className:"lmde-search__icon",width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",children:[(0,B.jsx)("circle",{cx:"6",cy:"6",r:"4.25"}),(0,B.jsx)("path",{d:"M9.25 9.25L12.5 12.5"})]})}var t4={challenge:"O LigaMagic pediu uma verifica\xE7\xE3o antes de continuar. Abra a verifica\xE7\xE3o, resolva-a e volte aqui para tentar de novo.","rate-limited":"O LigaMagic pediu uma pausa: foram muitos pedidos seguidos. Espere um pouco e tente de novo.",error:"N\xE3o foi poss\xEDvel falar com o LigaMagic (sem conex\xE3o, fora do ar ou pedido recusado). Espere um pouco e tente de novo."};function a4({reason:e,openPage:t,onRetry:a}){return(0,B.jsxs)("div",{className:"lmde-search__message lmde-search__message--warning","data-block":e.kind,children:[(0,B.jsx)("p",{children:t4[e.kind]}),(0,B.jsx)("p",{className:"lmde-search__note",children:"At\xE9 l\xE1, a busca e os pre\xE7os das cartas adicionadas ficam pausados."}),(0,B.jsxs)("div",{className:"lmde-search__actions",children:[e.kind==="challenge"&&(0,B.jsx)("button",{type:"button",className:"lmde-search__action",onClick:()=>t(e.url),children:"Abrir verifica\xE7\xE3o"}),(0,B.jsx)("button",{type:"button",className:"lmde-search__action",onClick:a,children:e.kind==="challenge"?"J\xE1 resolvi, tentar de novo":"Tentar de novo"})]})]})}var n4={added:(e,t)=>`${e} adicionada em ${tt[t]}.`,duplicate:e=>`${e} j\xE1 est\xE1 no deck.`,rejected:(e,t)=>`${tt[t]} j\xE1 est\xE1 ocupado.`};function Yy({openPage:e=iu,onAdd:t,gate:a,search:n,deckCards:r=[],lookupCards:l}){let{query:o,state:i,setQuery:s,retry:d}=Ky(n,a),u=Sa(Or),c=(0,Et.useId)(),[g,h]=(0,Et.useState)({}),[b,v]=(0,Et.useState)(),[w,p]=(0,Et.useState)(!0),m=(0,Et.useRef)(null),f=i.status==="blocked"||jn(o).length>=wu,y=w&&f,[_,x]=(0,Et.useState)({}),C=i.status==="results"?i.results:void 0;(0,Et.useEffect)(()=>{if(!l||!C||C.length===0)return;let D=[...new Set(C.map(Zy))].filter(P=>!(P in _));if(D.length===0)return;let E=!0;return l(D).then(P=>{E&&x(T=>({...T,...P}))}).catch(()=>{}),()=>{E=!1}},[C,l]),(0,Et.useEffect)(()=>{if(!y)return;function D(E){let P=m.current;P&&E.composedPath().includes(P)||p(!1)}return window.addEventListener("pointerdown",D,!0),()=>window.removeEventListener("pointerdown",D,!0)},[y]);function S(D){if(!t)return;let E=g[D.cardId]??"mainDeck",P=t(D,E);v({kind:P,text:n4[P](D.nameSecondary??D.namePrimary,E)})}return(0,B.jsxs)("div",{className:"lmde-search",role:"search",ref:m,children:[(0,B.jsxs)("span",{className:"lmde-search__field",children:[(0,B.jsx)(e4,{}),(0,B.jsx)("input",{type:"search",className:"lmde-search__input","aria-label":"Procure e adicione cartas ao deck",placeholder:u?"Adicionar":"Procure e adicione cartas ao deck",autoComplete:"off",spellCheck:!1,value:o,"aria-controls":y?c:void 0,"aria-expanded":f?y:void 0,onFocus:()=>p(!0),onPointerDown:()=>p(!0),onChange:D=>{p(!0),v(void 0),s(D.target.value)}})]}),y&&(0,B.jsxs)("div",{className:"lmde-search__panel",id:c,"aria-live":"polite",children:[i.status==="loading"&&(0,B.jsx)("p",{className:"lmde-search__message",children:"Buscando\u2026"}),i.status==="unavailable"&&(0,B.jsx)("p",{className:"lmde-search__message lmde-search__message--warning",children:"busca indispon\xEDvel: o LigaMagic respondeu de um jeito que a extens\xE3o n\xE3o reconhece."}),i.status==="blocked"&&(0,B.jsx)(a4,{reason:i.reason,openPage:e,onRetry:d}),i.status==="results"&&i.results.length===0&&(0,B.jsx)("p",{className:"lmde-search__message",children:"nenhuma carta encontrada"}),i.status==="results"&&i.results.length>0&&(0,B.jsx)("ul",{className:"lmde-search__results","aria-label":"Resultados da busca",children:i.results.map(D=>{let E=D.nameSecondary??D.namePrimary,P=Jw(D,r),T=Xw(_[Zy(D)]);return(0,B.jsxs)("li",{className:"lmde-search__result",children:[(0,B.jsxs)("span",{className:"lmde-search__names",children:[(0,B.jsxs)("span",{className:"lmde-search__title",children:[(0,B.jsx)("span",{className:"lmde-search__name",children:D.namePrimary}),T&&(0,B.jsx)(Dt,{symbolGroups:T})]}),D.nameSecondary&&(0,B.jsx)("span",{className:"lmde-search__name-secondary",children:D.nameSecondary}),P.length>0&&(0,B.jsx)("span",{className:"lmde-search__presence",children:P.map(G=>(0,B.jsxs)("span",{className:"lmde-search__in-deck",children:[G.quantity,"\xD7 no ",tt[G.zone]]},G.zone))})]}),t&&(0,B.jsxs)("span",{className:"lmde-search__add",children:[(0,B.jsx)("select",{className:"lmde-search__zone","aria-label":`Zona para ${E}`,value:g[D.cardId]??"mainDeck",onChange:G=>h(W=>({...W,[D.cardId]:G.target.value})),children:wa.map(G=>(0,B.jsx)("option",{value:G,children:tt[G]},G))}),(0,B.jsx)("button",{type:"button",className:"lmde-search__add-button","aria-label":`Adicionar ${E}`,onClick:()=>S(D),children:"Adicionar"})]})]},D.cardId)})}),b&&(0,B.jsx)("p",{className:`lmde-search__feedback lmde-search__feedback--${b.kind}`,role:"status",children:b.text})]})]})}var oa=L(A(),1);var Cu=new Set(["comandante","comandanteParceiro"]),r4={comandante:"Comandante",comandanteParceiro:"Comandante Parceiro"};function Xy(e){return`${r4[e]} j\xE1 tem um comandante. Apenas um comandante parceiro pode ser adicionado, e somente no slot Comandante Parceiro.`}var Qy=(e,t)=>e.trim().toLowerCase()===t.trim().toLowerCase();function Jy(e,t,a,n=!0){if(ea(t.name)||!n&&!Cu.has(a)){let r=e.find(l=>l.zone===a&&Qy(l.name,t.name));if(r)return{kind:"added",cards:e.map(l=>l.id===r.id?{...l,quantity:l.quantity+1}:l),cardId:r.id}}else if(n&&e.some(r=>Qy(r.name,t.name)))return{kind:"duplicate",cards:e,message:`${t.name} j\xE1 est\xE1 no deck.`};return Cu.has(a)&&e.some(r=>r.zone===a)?{kind:"rejected",cards:e,message:Xy(a)}:{kind:"added",cards:[...e,{...t,zone:a,quantity:1}],cardId:t.id}}function eb(e,t,a){let n=e.find(r=>r.id===t);return n?n.zone===a?{cards:e}:Cu.has(a)&&e.find(l=>l.zone===a&&l.id!==t)?{cards:e,error:Xy(a)}:{cards:e.map(r=>r.id===t?{...r,zone:a}:r)}:{cards:e,error:"Carta n\xE3o encontrada."}}function tb(e,t,a){let n=Math.max(0,Math.floor(a));return e.map(r=>r.id===t?{...r,quantity:n}:r)}function ab(e,t,a){return a!==void 0&&(Number.isNaN(a)||a<0)?e:e.map(n=>{if(n.id!==t)return n;let{manualPrice:r,...l}=n;return a===void 0?{...l,pageLowestPrice:void 0}:{...l,pageLowestPrice:a,manualPrice:!0}})}function nb(e,t){return e.filter(a=>a.id!==t)}function rb(e,t,a,n){let r=new Map(n.map((l,o)=>[l,o]));return e.map(l=>{let o=r.get(l.id);return o===void 0?l:{...l,customOrder:{axis:t,groupKey:a,rank:o}}})}function lb(e){return e.map(t=>{if(t.customOrder===void 0)return t;let{customOrder:a,...n}=t;return n})}var be=e=>({kind:"scryfall",key:e}),to={kind:"none"};function yt(e,t,a,n,r){return{ligamagicId:e,label:t,legality:a,singleton:!0,cardCountCap:n,...r?{budgetCap:r}:{}}}function oe(e,t,a=to,n=!1){return{ligamagicId:e,label:t,legality:a,singleton:n}}var ob=[oe("1","Standard",be("standard")),oe("3","Modern",be("modern")),oe("4","Legacy",be("legacy")),oe("5","Vintage",be("vintage")),yt("6","Brawl",be("standardbrawl"),59),oe("7","Block"),oe("8","Canadian Highlander",to,!0),yt("9","Commander",be("commander"),99),yt("10","Duel Commander",be("duel"),99),oe("11","Extended"),oe("12","Frontier"),oe("13","Highlander",to,!0),oe("14","Limited"),oe("15","Pauper",be("pauper")),oe("16","Peasant"),oe("17","Silverblack"),oe("18","THG"),yt("19","Tiny Leaders",to,49),oe("20","Premodern",be("premodern")),oe("21","Pioneer",be("pioneer")),oe("22","Livre (Sem formato definido)"),oe("23","Historic",be("historic")),oe("24","Conquest"),yt("25","Brawl Historic",be("brawl"),99),yt("26","Leviathan Commander",be("commander"),99),oe("27","Alchemy",be("alchemy")),oe("28","Explorer"),yt("29","Oathbreaker",be("oathbreaker"),59),yt("30","Commander 250",be("commander"),99,250),yt("31","Duel Commander 500",{kind:"duel500-banlist"},99,500),oe("32","Atemporal",be("timeless")),oe("33","Sacola 50"),yt("34","Commander 300",be("commander"),99,300),yt("35","Commander 500",be("commander"),99,500),yt("36","Competitive Brawl",to,99),yt("37","Commander 10",be("commander"),99,10)],Su=new Map(ob.map(e=>[e.ligamagicId,e])),l4=e=>e.trim().toLowerCase().replace(/\s+/g," "),ib=new Map(ob.map(e=>[l4(e.label),e]));ib.set("commander 500 duel",Su.get("31"));ib.set("livre",Su.get("22"));var sb=Su.get("35");var db=[{name:"Plains",typeLine:"Basic Land \u2014 Plains",colorIdentity:["W"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"09ac862f-0a51-44dd-b86f-9412b8218b13",imageUrl:"https://cards.scryfall.io/normal/front/0/9/09ac862f-0a51-44dd-b86f-9412b8218b13.jpg?1791578423"},{name:"Mountain",typeLine:"Basic Land \u2014 Mountain",colorIdentity:["R"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"85177bd7-6c50-48da-b692-ae5fe7bd357c",imageUrl:"https://cards.scryfall.io/normal/front/8/5/85177bd7-6c50-48da-b692-ae5fe7bd357c.jpg?1791578439"},{name:"Wastes",typeLine:"Basic Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"baf8f4f2-9f25-4cd2-8d78-1041e134aeac",imageUrl:"https://cards.scryfall.io/normal/front/b/a/baf8f4f2-9f25-4cd2-8d78-1041e134aeac.jpg?1783906001"},{name:"Exotic Orchard",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"0a4a51a3-fb8b-4611-8f94-fbcab547423c",imageUrl:"https://cards.scryfall.io/normal/front/0/a/0a4a51a3-fb8b-4611-8f94-fbcab547423c.jpg?1793021293"},{name:"Reliquary Tower",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"13caa07e-3b72-4ee2-92c6-f119d02341f9",imageUrl:"https://cards.scryfall.io/normal/front/1/3/13caa07e-3b72-4ee2-92c6-f119d02341f9.jpg?1793112056"},{name:"Terramorphic Expanse",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"58ebd718-982d-4370-b4af-ef49b978d97d",imageUrl:"https://cards.scryfall.io/normal/front/5/8/58ebd718-982d-4370-b4af-ef49b978d97d.jpg?1793021389"},{name:"Myriad Landscape",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"a0e2098f-1d94-491a-a7e9-a45a9f69e3a8",imageUrl:"https://cards.scryfall.io/normal/front/a/0/a0e2098f-1d94-491a-a7e9-a45a9f69e3a8.jpg?1783906009"},{name:"Ash Barrens",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"e8510205-4baa-4f1c-bf64-5d931e2ddf48",imageUrl:"https://cards.scryfall.io/normal/front/e/8/e8510205-4baa-4f1c-bf64-5d931e2ddf48.jpg?1783904155"},{name:"Bojuka Bog",typeLine:"Land",colorIdentity:["B"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"55b5b094-9d2d-4d96-b90c-78fecdae725a",imageUrl:"https://cards.scryfall.io/normal/front/5/5/55b5b094-9d2d-4d96-b90c-78fecdae725a.jpg?1783903734"},{name:"Thriving Grove",typeLine:"Land",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"eef65ebc-12d6-4438-a908-2a0c28329124",imageUrl:"https://cards.scryfall.io/normal/front/e/e/eef65ebc-12d6-4438-a908-2a0c28329124.jpg?1783903090"},{name:"Opulent Palace",typeLine:"Land",colorIdentity:["B","G","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"f0001153-dbcb-44e5-99be-2c186c9b10b0",imageUrl:"https://cards.scryfall.io/normal/front/f/0/f0001153-dbcb-44e5-99be-2c186c9b10b0.jpg?1783904523"},{name:"Jungle Hollow",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"ea13440b-3f7b-4182-9541-27c1fa3121e5",imageUrl:"https://cards.scryfall.io/normal/front/e/a/ea13440b-3f7b-4182-9541-27c1fa3121e5.jpg?1783907280"},{name:"Dismal Backwater",typeLine:"Land",colorIdentity:["B","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"082b52c9-c46e-44d3-b723-546ba528e07b",imageUrl:"https://cards.scryfall.io/normal/front/0/8/082b52c9-c46e-44d3-b723-546ba528e07b.jpg?1783907280"},{name:"Simic Growth Chamber",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"212d97c5-c144-483b-b42e-00623477e928",imageUrl:"https://cards.scryfall.io/normal/front/2/1/212d97c5-c144-483b-b42e-00623477e928.jpg?1783909568"},{name:"Golgari Rot Farm",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"42486edd-24b7-4299-84fa-50559917b2a8",imageUrl:"https://cards.scryfall.io/normal/front/4/2/42486edd-24b7-4299-84fa-50559917b2a8.jpg?1783904527"},{name:"Dimir Aqueduct",typeLine:"Land",colorIdentity:["B","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"84bf9d60-64b8-4209-acfe-e07eefc6bf1f",imageUrl:"https://cards.scryfall.io/normal/front/8/4/84bf9d60-64b8-4209-acfe-e07eefc6bf1f.jpg?1783909578"},{name:"Temple of Malady",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"1ca36218-db87-4e44-8606-2a516504ed20",imageUrl:"https://cards.scryfall.io/normal/front/1/c/1ca36218-db87-4e44-8606-2a516504ed20.jpg?1783903717"},{name:"Temple of Deceit",typeLine:"Land",colorIdentity:["B","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"e18748ce-e52e-4cd1-89d4-cd2578a0d574",imageUrl:"https://cards.scryfall.io/normal/front/e/1/e18748ce-e52e-4cd1-89d4-cd2578a0d574.jpg?1783908897"},{name:"Sunken Hollow",typeLine:"Land \u2014 Island Swamp",colorIdentity:["B","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"af0eb74d-c203-42ea-a24f-c70429b3e4c3",imageUrl:"https://cards.scryfall.io/normal/front/a/f/af0eb74d-c203-42ea-a24f-c70429b3e4c3.jpg?1793021388"},{name:"Command Beacon",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"e537cbf9-1e27-48bf-bb52-97daf3e5b41d",imageUrl:"https://cards.scryfall.io/normal/front/e/5/e537cbf9-1e27-48bf-bb52-97daf3e5b41d.jpg?1793111989"},{name:"Mind Stone",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"091600ae-6578-4353-8e0f-d170f555bcd0",imageUrl:"https://cards.scryfall.io/normal/front/0/9/091600ae-6578-4353-8e0f-d170f555bcd0.jpg?1793965409",manaCost:["2"]},{name:"Fellwar Stone",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"3ef87948-0ad9-4757-a692-2262c8e24367",imageUrl:"https://cards.scryfall.io/normal/front/3/e/3ef87948-0ad9-4757-a692-2262c8e24367.jpg?1785759354",manaCost:["2"]},{name:"Thought Vessel",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"df44b703-e025-480d-9c7b-55873407bdf4",imageUrl:"https://cards.scryfall.io/normal/front/d/f/df44b703-e025-480d-9c7b-55873407bdf4.jpg?1793111967",manaCost:["2"]},{name:"Wayfarer's Bauble",typeLine:"Artifact",colorIdentity:[],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"7ccf086d-6ea2-4222-a7c1-325c22587ed6",imageUrl:"https://cards.scryfall.io/normal/front/7/c/7ccf086d-6ea2-4222-a7c1-325c22587ed6.jpg?1793021232",manaCost:["1"]},{name:"Commander's Sphere",typeLine:"Artifact",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"a145fe99-1cca-45c6-aa7e-ec5d8a7bcd13",imageUrl:"https://cards.scryfall.io/normal/front/a/1/a145fe99-1cca-45c6-aa7e-ec5d8a7bcd13.jpg?1793021131",manaCost:["3"]},{name:"Simic Signet",typeLine:"Artifact",colorIdentity:["G","U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"bf222c78-f12e-4857-93da-fade99c740b8",imageUrl:"https://cards.scryfall.io/normal/front/b/f/bf222c78-f12e-4857-93da-fade99c740b8.jpg?1783909583",manaCost:["2"]},{name:"Golgari Signet",typeLine:"Artifact",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"95103b4c-d0c0-40fa-9ddd-c7416455ca0c",imageUrl:"https://cards.scryfall.io/normal/front/9/5/95103b4c-d0c0-40fa-9ddd-c7416455ca0c.jpg?1783909585",manaCost:["2"]},{name:"Dimir Signet",typeLine:"Artifact",colorIdentity:["B","U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"0862060d-3198-4eeb-af8c-efeb27f42a99",imageUrl:"https://cards.scryfall.io/normal/front/0/8/0862060d-3198-4eeb-af8c-efeb27f42a99.jpg?1789599833",manaCost:["2"]},{name:"Skullclamp",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"banned",legacy:"banned",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"banned"},scryfallId:"e1da8b79-249b-439a-a0ad-c8784bd716df",imageUrl:"https://cards.scryfall.io/normal/front/e/1/e1da8b79-249b-439a-a0ad-c8784bd716df.jpg?1793021175",manaCost:["1"]},{name:"Solemn Simulacrum",typeLine:"Artifact Creature \u2014 Golem",colorIdentity:[],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"not_legal"},scryfallId:"daafd816-f7c1-4630-9e5c-a1e5db570a35",imageUrl:"https://cards.scryfall.io/normal/front/d/a/daafd816-f7c1-4630-9e5c-a1e5db570a35.jpg?1783903212",manaCost:["4"]},{name:"Burnished Hart",typeLine:"Artifact Creature \u2014 Elk",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"65ebbff0-fbe6-4310-a33f-e00bb2534979",imageUrl:"https://cards.scryfall.io/normal/front/6/5/65ebbff0-fbe6-4310-a33f-e00bb2534979.jpg?1783909049",manaCost:["3"]},{name:"Darksteel Ingot",typeLine:"Artifact",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"f279fcf1-e4f5-4873-9d73-8d62e0343b81",imageUrl:"https://cards.scryfall.io/normal/front/f/2/f279fcf1-e4f5-4873-9d73-8d62e0343b81.jpg?1783911890",manaCost:["3"]},{name:"Whispersilk Cloak",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"a3f31ac4-09ca-4712-a311-50d28824bfad",imageUrl:"https://cards.scryfall.io/normal/front/a/3/a3f31ac4-09ca-4712-a311-50d28824bfad.jpg?1783903208",manaCost:["3"]},{name:"Mithril Coat",typeLine:"Legendary Artifact \u2014 Equipment",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"0fd1fc09-a09d-45e6-8a07-3a8a83b4e6ec",imageUrl:"https://cards.scryfall.io/normal/front/0/f/0fd1fc09-a09d-45e6-8a07-3a8a83b4e6ec.jpg?1783916237",manaCost:["3"]},{name:"Birds of Paradise",typeLine:"Creature \u2014 Bird",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"492c2f9a-51e7-4e0f-9899-23bf43ea988b",imageUrl:"https://cards.scryfall.io/normal/front/4/9/492c2f9a-51e7-4e0f-9899-23bf43ea988b.jpg?1783903230",manaCost:["G"]},{name:"Craterhoof Behemoth",typeLine:"Creature \u2014 Beast",colorIdentity:["G"],cmc:8,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"276f5cee-a501-4658-bd4d-7a044bf1ccbc",imageUrl:"https://cards.scryfall.io/normal/front/2/7/276f5cee-a501-4658-bd4d-7a044bf1ccbc.jpg?1783907345",manaCost:["5","G","G","G"]},{name:"Cultivate",typeLine:"Sorcery",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"a78f5d3f-74d6-4ec1-89c4-e24639d3f4ba",imageUrl:"https://cards.scryfall.io/normal/front/a/7/a78f5d3f-74d6-4ec1-89c4-e24639d3f4ba.jpg?1793281380",manaCost:["2","G"]},{name:"Kodama's Reach",typeLine:"Sorcery \u2014 Arcane",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"90c423cc-1264-4067-9c50-e7c88c68ef2d",imageUrl:"https://cards.scryfall.io/normal/front/9/0/90c423cc-1264-4067-9c50-e7c88c68ef2d.jpg?1783904544",manaCost:["2","G"]},{name:"Rampant Growth",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"099c081d-06ae-4ca5-ab3b-f70d01509258",imageUrl:"https://cards.scryfall.io/normal/front/0/9/099c081d-06ae-4ca5-ab3b-f70d01509258.jpg?1793281421",manaCost:["1","G"]},{name:"Farseek",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"dde15e36-ad2d-4438-9b51-78a04bc80779",imageUrl:"https://cards.scryfall.io/normal/front/d/d/dde15e36-ad2d-4438-9b51-78a04bc80779.jpg?1793281387",manaCost:["1","G"]},{name:"Nature's Lore",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"6a55cafa-cb5c-482c-b3c9-1b1f4f0c698d",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6a55cafa-cb5c-482c-b3c9-1b1f4f0c698d.jpg?1793281413",manaCost:["1","G"]},{name:"Three Visits",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"99bf792f-963e-4509-8d3c-7db129c6a77f",imageUrl:"https://cards.scryfall.io/normal/front/9/9/99bf792f-963e-4509-8d3c-7db129c6a77f.jpg?1783903227",manaCost:["1","G"]},{name:"Harmonize",typeLine:"Sorcery",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"not_legal"},scryfallId:"4e9c9e24-7f41-402c-b346-e553cee90c58",imageUrl:"https://cards.scryfall.io/normal/front/4/e/4e9c9e24-7f41-402c-b346-e553cee90c58.jpg?1793281397",manaCost:["2","G","G"]},{name:"Eternal Witness",typeLine:"Creature \u2014 Human Shaman",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"39704000-65d3-4d39-849e-a3b617376bbc",imageUrl:"https://cards.scryfall.io/normal/front/3/9/39704000-65d3-4d39-849e-a3b617376bbc.jpg?1783915632",manaCost:["1","G","G"]},{name:"Elvish Visionary",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"6d2f4a37-453f-4a2c-bfba-2d1227394c90",imageUrl:"https://cards.scryfall.io/normal/front/6/d/6d2f4a37-453f-4a2c-bfba-2d1227394c90.jpg?1785497604",manaCost:["1","G"]},{name:"Wood Elves",typeLine:"Creature \u2014 Elf Scout",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"2476e42b-b209-4207-8ed9-cb668f89b218",imageUrl:"https://cards.scryfall.io/normal/front/2/4/2476e42b-b209-4207-8ed9-cb668f89b218.jpg?1783902784",manaCost:["2","G"]},{name:"Sakura-Tribe Elder",typeLine:"Creature \u2014 Snake Shaman",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"7a8b1c49-8594-426d-b585-41140235bb0e",imageUrl:"https://cards.scryfall.io/normal/front/7/a/7a8b1c49-8594-426d-b585-41140235bb0e.jpg?1783903761",manaCost:["1","G"]},{name:"Beast Whisperer",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"daf4bcd2-3ae4-4803-9ea1-3bcc3de5ca59",imageUrl:"https://cards.scryfall.io/normal/front/d/a/daf4bcd2-3ae4-4803-9ea1-3bcc3de5ca59.jpg?1783912531",manaCost:["2","G","G"]},{name:"Guardian Project",typeLine:"Enchantment",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"5e45740f-a38a-4c73-9f81-0741aa98767b",imageUrl:"https://cards.scryfall.io/normal/front/5/e/5e45740f-a38a-4c73-9f81-0741aa98767b.jpg?1793281390",manaCost:["3","G"]},{name:"Return of the Wildspeaker",typeLine:"Instant",colorIdentity:["G"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"2fa1dac5-51ba-403e-b48b-d2c0d23a8146",imageUrl:"https://cards.scryfall.io/normal/front/2/f/2fa1dac5-51ba-403e-b48b-d2c0d23a8146.jpg?1783904544",manaCost:["4","G"]},{name:"Heroic Intervention",typeLine:"Instant",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"2ed6abbe-3ec0-48a9-94ad-e62660a63de0",imageUrl:"https://cards.scryfall.io/normal/front/2/e/2ed6abbe-3ec0-48a9-94ad-e62660a63de0.jpg?1793281401",manaCost:["1","G"]},{name:"Krosan Grip",typeLine:"Instant",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"d3571dee-7b90-4c0c-abc7-59b515ffa129",imageUrl:"https://cards.scryfall.io/normal/front/d/3/d3571dee-7b90-4c0c-abc7-59b515ffa129.jpg?1783927533",manaCost:["2","G"]},{name:"Nature's Claim",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"d24b6640-ef2f-4c92-beb3-afdf78f9c2d5",imageUrl:"https://cards.scryfall.io/normal/front/d/2/d24b6640-ef2f-4c92-beb3-afdf78f9c2d5.jpg?1783935517",manaCost:["G"]},{name:"Regrowth",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"d771fc5d-b9a1-4637-8241-3f54616b64af",imageUrl:"https://cards.scryfall.io/normal/front/d/7/d771fc5d-b9a1-4637-8241-3f54616b64af.jpg?1783933093",manaCost:["1","G"]},{name:"Sylvan Library",typeLine:"Enchantment",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"6ada256f-2e55-4c1f-b4d3-d7b10b498956",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6ada256f-2e55-4c1f-b4d3-d7b10b498956.jpg?1783918436",manaCost:["1","G"]},{name:"Elvish Champion",typeLine:"Creature \u2014 Elf",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"ad42a3fd-21ae-49cf-b11d-3700835f2f96",imageUrl:"https://cards.scryfall.io/normal/front/a/d/ad42a3fd-21ae-49cf-b11d-3700835f2f96.jpg?1783943003",manaCost:["1","G","G"]},{name:"Elvish Warmaster",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"58da074a-a776-4e3f-be04-9e7f18320ae1",imageUrl:"https://cards.scryfall.io/normal/front/5/8/58da074a-a776-4e3f-be04-9e7f18320ae1.jpg?1783928215",manaCost:["1","G"]},{name:"Heritage Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"57948c65-4324-42bc-97ae-7cc700eb3817",imageUrl:"https://cards.scryfall.io/normal/front/5/7/57948c65-4324-42bc-97ae-7cc700eb3817.jpg?1783937566",manaCost:["G"]},{name:"Nettle Sentinel",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"3f290ed2-d1a8-4a90-a3a7-8240652dc109",imageUrl:"https://cards.scryfall.io/normal/front/3/f/3f290ed2-d1a8-4a90-a3a7-8240652dc109.jpg?1783935125",manaCost:["G"]},{name:"Wellwisher",typeLine:"Creature \u2014 Elf",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"19dbbecb-b4d0-49d2-b36e-58279e051c5c",imageUrl:"https://cards.scryfall.io/normal/front/1/9/19dbbecb-b4d0-49d2-b36e-58279e051c5c.jpg?1783936238",manaCost:["1","G"]},{name:"Elvish Piper",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"1a8e47b9-6735-4e46-b3fd-ac69edc39745",imageUrl:"https://cards.scryfall.io/normal/front/1/a/1a8e47b9-6735-4e46-b3fd-ac69edc39745.jpg?1783935132",manaCost:["3","G"]},{name:"Joraga Treespeaker",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"leveler",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"1132218d-56cd-441e-9006-df3c50344491",imageUrl:"https://cards.scryfall.io/normal/front/1/1/1132218d-56cd-441e-9006-df3c50344491.jpg?1783941963",manaCost:["G"]},{name:"Llanowar Tribe",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"407c1b95-dc0c-4154-a441-fe25537df45c",imageUrl:"https://cards.scryfall.io/normal/front/4/0/407c1b95-dc0c-4154-a441-fe25537df45c.jpg?1783928313",manaCost:["G","G","G"]},{name:"Ezuri's Predation",typeLine:"Sorcery",colorIdentity:["G"],cmc:8,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"9a6cd6f6-ae6e-4a77-95ca-64c6882357d5",imageUrl:"https://cards.scryfall.io/normal/front/9/a/9a6cd6f6-ae6e-4a77-95ca-64c6882357d5.jpg?1783909607",manaCost:["5","G","G","G"]},{name:"Pathbreaker Ibex",typeLine:"Creature \u2014 Goat",colorIdentity:["G"],cmc:6,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"4608ea44-e1b2-42de-a0a2-e6d6d24d89d0",imageUrl:"https://cards.scryfall.io/normal/front/4/6/4608ea44-e1b2-42de-a0a2-e6d6d24d89d0.jpg?1783936252",manaCost:["4","G","G"]},{name:"Overrun",typeLine:"Sorcery",colorIdentity:["G"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"1d8e9cbb-8bf4-4a48-a58e-79deb3abdf7f",imageUrl:"https://cards.scryfall.io/normal/front/1/d/1d8e9cbb-8bf4-4a48-a58e-79deb3abdf7f.jpg?1783909056",manaCost:["2","G","G","G"]},{name:"Tamiyo's Safekeeping",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"fd4b7ee2-de65-4288-872d-486065a4f226",imageUrl:"https://cards.scryfall.io/normal/front/f/d/fd4b7ee2-de65-4288-872d-486065a4f226.jpg?1783923839",manaCost:["G"]},{name:"Brainstorm",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"restricted",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"banned",predh:"legal",tlr:"legal"},scryfallId:"1ede3080-8c47-48a0-b757-92c3fa91fac0",imageUrl:"https://cards.scryfall.io/normal/front/1/e/1ede3080-8c47-48a0-b757-92c3fa91fac0.jpg?1793281332",manaCost:["U"]},{name:"Ponder",typeLine:"Sorcery",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"banned",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"0cb673af-dae0-478c-a5d3-b697338f6c0e",imageUrl:"https://cards.scryfall.io/normal/front/0/c/0cb673af-dae0-478c-a5d3-b697338f6c0e.jpg?1793281344",manaCost:["U"]},{name:"Preordain",typeLine:"Sorcery",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"dd29a0e5-c1de-4e8a-8866-715e9f9cde1f",imageUrl:"https://cards.scryfall.io/normal/front/d/d/dd29a0e5-c1de-4e8a-8866-715e9f9cde1f.jpg?1783907099",manaCost:["U"]},{name:"Opt",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"bbc99a51-1501-4525-a3cc-f48249b64bed",imageUrl:"https://cards.scryfall.io/normal/front/b/b/bbc99a51-1501-4525-a3cc-f48249b64bed.jpg?1783907102",manaCost:["U"]},{name:"Rhystic Study",typeLine:"Enchantment",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"banned",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"9f37c5b6-a59c-45cd-9a99-e9357fe9ea1b",imageUrl:"https://cards.scryfall.io/normal/front/9/f/9f37c5b6-a59c-45cd-9a99-e9357fe9ea1b.jpg?1783919146",manaCost:["2","U"]},{name:"Mystic Remora",typeLine:"Enchantment",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"banned",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"40140991-cffa-4b52-9a25-37e9a8aa9ddd",imageUrl:"https://cards.scryfall.io/normal/front/4/0/40140991-cffa-4b52-9a25-37e9a8aa9ddd.jpg?1783918491",manaCost:["U"]},{name:"Swan Song",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"83d0b761-d694-4232-9f40-5bd8c82a05f1",imageUrl:"https://cards.scryfall.io/normal/front/8/3/83d0b761-d694-4232-9f40-5bd8c82a05f1.jpg?1783906053",manaCost:["U"]},{name:"Pongify",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"299aa687-97a4-4fdd-8e73-2069e20fae43",imageUrl:"https://cards.scryfall.io/normal/front/2/9/299aa687-97a4-4fdd-8e73-2069e20fae43.jpg?1793111884",manaCost:["U"]},{name:"Rapid Hybridization",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"ccda5bda-5afd-4548-bd48-12c780bfa68b",imageUrl:"https://cards.scryfall.io/normal/front/c/c/ccda5bda-5afd-4548-bd48-12c780bfa68b.jpg?1783903791",manaCost:["U"]},{name:"Cyclonic Rift",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"dfb7c4b9-f2f4-4d4e-baf2-86551c8150fe",imageUrl:"https://cards.scryfall.io/normal/front/d/f/dfb7c4b9-f2f4-4d4e-baf2-86551c8150fe.jpg?1783913339",manaCost:["1","U"]},{name:"Mulldrifter",typeLine:"Creature \u2014 Elemental",colorIdentity:["U"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"not_legal"},scryfallId:"3de308cc-14ac-407e-99e7-568572ecd0e7",imageUrl:"https://cards.scryfall.io/normal/front/3/d/3de308cc-14ac-407e-99e7-568572ecd0e7.jpg?1783904564",manaCost:["4","U"]},{name:"Talrand, Sky Summoner",typeLine:"Legendary Creature \u2014 Merfolk Wizard",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"1be3ed47-072e-481a-b3d9-dc232ac4b24f",imageUrl:"https://cards.scryfall.io/normal/front/1/b/1be3ed47-072e-481a-b3d9-dc232ac4b24f.jpg?1783911937",manaCost:["2","U","U"]},{name:"Reconnaissance Mission",typeLine:"Enchantment",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"9fdd83d4-b473-498f-b45e-174f025e1259",imageUrl:"https://cards.scryfall.io/normal/front/9/f/9fdd83d4-b473-498f-b45e-174f025e1259.jpg?1783903238",manaCost:["2","U","U"]},{name:"Fierce Guardianship",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"banned",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"banned",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"banned"},scryfallId:"f7f3dd95-bd14-4e0f-a388-444f9cf1b0dc",imageUrl:"https://cards.scryfall.io/normal/front/f/7/f7f3dd95-bd14-4e0f-a388-444f9cf1b0dc.jpg?1783915698",manaCost:["2","U"]},{name:"Memory Lapse",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"30202613-d05f-4f47-af97-d0b75ccac293",imageUrl:"https://cards.scryfall.io/normal/front/3/0/30202613-d05f-4f47-af97-d0b75ccac293.jpg?1783937610",manaCost:["1","U"]},{name:"Impulse",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"3ec50625-5e14-4fd0-9a96-86f195342695",imageUrl:"https://cards.scryfall.io/normal/front/3/e/3ec50625-5e14-4fd0-9a96-86f195342695.jpg?1783918491",manaCost:["1","U"]},{name:"Demonic Tutor",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"restricted",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"banned",pauper:"not_legal",vintage:"restricted",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"banned",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"banned"},scryfallId:"a24b4cb6-cebb-428b-8654-74347a6a8d63",imageUrl:"https://cards.scryfall.io/normal/front/a/2/a24b4cb6-cebb-428b-8654-74347a6a8d63.jpg?1783915679",manaCost:["1","B"]},{name:"Vampiric Tutor",typeLine:"Instant",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"restricted",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"banned",pauper:"not_legal",vintage:"restricted",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"banned",oldschool:"not_legal",premodern:"banned",predh:"legal",tlr:"banned"},scryfallId:"34a0203f-9cce-43a4-9cb7-8ce6647895cd",imageUrl:"https://cards.scryfall.io/normal/front/3/4/34a0203f-9cce-43a4-9cb7-8ce6647895cd.jpg?1796038383",manaCost:["B"]},{name:"Phyrexian Arena",typeLine:"Enchantment",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"0784b6f0-9ebf-43d2-ba0f-a6bc93ba0c48",imageUrl:"https://cards.scryfall.io/normal/front/0/7/0784b6f0-9ebf-43d2-ba0f-a6bc93ba0c48.jpg?1783909072",manaCost:["1","B","B"]},{name:"Night's Whisper",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"8c8f954b-0da2-412c-ad7a-86225bb330ea",imageUrl:"https://cards.scryfall.io/normal/front/8/c/8c8f954b-0da2-412c-ad7a-86225bb330ea.jpg?1793197480",manaCost:["1","B"]},{name:"Sign in Blood",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"b89d9372-8682-4a61-a003-8bccfbb6cbb4",imageUrl:"https://cards.scryfall.io/normal/front/b/8/b89d9372-8682-4a61-a003-8bccfbb6cbb4.jpg?1783909613",manaCost:["B","B"]},{name:"Read the Bones",typeLine:"Sorcery",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"f411a143-2580-4358-b46e-d390cdba965f",imageUrl:"https://cards.scryfall.io/normal/front/f/4/f411a143-2580-4358-b46e-d390cdba965f.jpg?1783908713",manaCost:["2","B"]},{name:"Toxic Deluge",typeLine:"Sorcery",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"1df2c2a6-94a9-4365-9bd5-dd5f2854c562",imageUrl:"https://cards.scryfall.io/normal/front/1/d/1df2c2a6-94a9-4365-9bd5-dd5f2854c562.jpg?1793023039",manaCost:["2","B"]},{name:"Feed the Swarm",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"2246c098-1071-4cc3-a60a-802406e2827b",imageUrl:"https://cards.scryfall.io/normal/front/2/2/2246c098-1071-4cc3-a60a-802406e2827b.jpg?1783904770",manaCost:["1","B"]},{name:"Deadly Rollick",typeLine:"Instant",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"banned",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"banned",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"0e13f735-54fa-42b6-aea4-ced33811d7d4",imageUrl:"https://cards.scryfall.io/normal/front/0/e/0e13f735-54fa-42b6-aea4-ced33811d7d4.jpg?1783915679",manaCost:["3","B"]},{name:"Viscera Seer",typeLine:"Creature \u2014 Vampire Wizard",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"f511830b-1c1f-4d30-aa5d-4314726d142e",imageUrl:"https://cards.scryfall.io/normal/front/f/5/f511830b-1c1f-4d30-aa5d-4314726d142e.jpg?1783903780",manaCost:["B"]},{name:"Village Rites",typeLine:"Instant",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"42ed35e9-51cd-468a-86a9-9412553cf50d",imageUrl:"https://cards.scryfall.io/normal/front/4/2/42ed35e9-51cd-468a-86a9-9412553cf50d.jpg?1783908135",manaCost:["B"]},{name:"Grave Pact",typeLine:"Enchantment",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"f5a4970b-2ba6-4c91-a301-369369cdf360",imageUrl:"https://cards.scryfall.io/normal/front/f/5/f5a4970b-2ba6-4c91-a301-369369cdf360.jpg?1783915673",manaCost:["1","B","B","B"]},{name:"Animate Dead",typeLine:"Enchantment \u2014 Aura",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"cc0c2bab-4392-4e7b-9d14-2901f4ffbae8",imageUrl:"https://cards.scryfall.io/normal/front/c/c/cc0c2bab-4392-4e7b-9d14-2901f4ffbae8.jpg?1783903787",manaCost:["1","B"]},{name:"Reanimate",typeLine:"Sorcery",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"banned",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"banned",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"368b6903-5fc4-43e7-bd44-46b8107c8bb4",imageUrl:"https://cards.scryfall.io/normal/front/3/6/368b6903-5fc4-43e7-bd44-46b8107c8bb4.jpg?1783909614",manaCost:["B"]},{name:"Gray Merchant of Asphodel",typeLine:"Creature \u2014 Zombie",colorIdentity:["B"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"00d001d0-fd29-4b7c-9d0e-9131b995f910",imageUrl:"https://cards.scryfall.io/normal/front/0/0/00d001d0-fd29-4b7c-9d0e-9131b995f910.jpg?1783909617",manaCost:["3","B","B"]},{name:"Bloodline Pretender",typeLine:"Artifact Creature \u2014 Shapeshifter",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"73f2d0bb-f6d6-4073-8959-31643f3b2bb6",imageUrl:"https://cards.scryfall.io/normal/front/7/3/73f2d0bb-f6d6-4073-8959-31643f3b2bb6.jpg?1783917119",manaCost:["3"]},{name:"Swords to Plowshares",typeLine:"Instant",colorIdentity:["W"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"4645eebf-c9fc-4ee7-b646-61dc1205b4b0",imageUrl:"https://cards.scryfall.io/normal/front/4/6/4645eebf-c9fc-4ee7-b646-61dc1205b4b0.jpg?1793111861",manaCost:["W"]},{name:"Path to Exile",typeLine:"Instant",colorIdentity:["W"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"cba7cf86-a9e7-4022-bb46-d9b0f136f3ca",imageUrl:"https://cards.scryfall.io/normal/front/c/b/cba7cf86-a9e7-4022-bb46-d9b0f136f3ca.jpg?1793197463",manaCost:["W"]},{name:"Wrath of God",typeLine:"Sorcery",colorIdentity:["W"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"1eac116d-bc78-4585-8b97-2775c3d0bdb4",imageUrl:"https://cards.scryfall.io/normal/front/1/e/1eac116d-bc78-4585-8b97-2775c3d0bdb4.jpg?1793281330",manaCost:["2","W","W"]},{name:"Smothering Tithe",typeLine:"Enchantment",colorIdentity:["W"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"861b5889-0183-4bee-afeb-a4b2aa700a8e",imageUrl:"https://cards.scryfall.io/normal/front/8/6/861b5889-0183-4bee-afeb-a4b2aa700a8e.jpg?1783915712",manaCost:["3","W"]},{name:"Esper Sentinel",typeLine:"Artifact Creature \u2014 Human Soldier",colorIdentity:["W"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"f3537373-ef54-4578-9d05-6216420ee349",imageUrl:"https://cards.scryfall.io/normal/front/f/3/f3537373-ef54-4578-9d05-6216420ee349.jpg?1783926893",manaCost:["W"]},{name:"Generous Gift",typeLine:"Instant",colorIdentity:["W"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"c3f9b454-97e9-4c77-b37a-e974221ae385",imageUrl:"https://cards.scryfall.io/normal/front/c/3/c3f9b454-97e9-4c77-b37a-e974221ae385.jpg?1783903247",manaCost:["2","W"]},{name:"Enlightened Tutor",typeLine:"Instant",colorIdentity:["W"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"1c9675fb-1a89-420f-aea8-50e0642f549c",imageUrl:"https://cards.scryfall.io/normal/front/1/c/1c9675fb-1a89-420f-aea8-50e0642f549c.jpg?1783918516",manaCost:["W"]},{name:"Teferi's Protection",typeLine:"Instant",colorIdentity:["W"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"483fa1cb-1e35-44f2-a143-98c0f107f5ca",imageUrl:"https://cards.scryfall.io/normal/front/4/8/483fa1cb-1e35-44f2-a143-98c0f107f5ca.jpg?1783921926",manaCost:["2","W"]},{name:"Lightning Bolt",typeLine:"Instant",colorIdentity:["R"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"7673784e-db4b-43a1-8d55-1bb9fc1e284f",imageUrl:"https://cards.scryfall.io/normal/front/7/6/7673784e-db4b-43a1-8d55-1bb9fc1e284f.jpg?1783903008",manaCost:["R"]},{name:"Chaos Warp",typeLine:"Instant",colorIdentity:["R"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"fb8d8106-b9bd-405c-886e-72fc301c65e1",imageUrl:"https://cards.scryfall.io/normal/front/f/b/fb8d8106-b9bd-405c-886e-72fc301c65e1.jpg?1787743253",manaCost:["2","R"]},{name:"Blasphemous Act",typeLine:"Sorcery",colorIdentity:["R"],cmc:9,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"7d4b1d44-126e-4987-9a9f-f0f9627a09cb",imageUrl:"https://cards.scryfall.io/normal/front/7/d/7d4b1d44-126e-4987-9a9f-f0f9627a09cb.jpg?1783903234",manaCost:["8","R"]},{name:"Jeska's Will",typeLine:"Sorcery",colorIdentity:["R"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"99e0c371-1024-4432-9fd9-3bc29c8d38e4",imageUrl:"https://cards.scryfall.io/normal/front/9/9/99e0c371-1024-4432-9fd9-3bc29c8d38e4.jpg?1783912996",manaCost:["2","R"]},{name:"Dockside Extortionist",typeLine:"Creature \u2014 Goblin Pirate",colorIdentity:["R"],cmc:2,layout:"normal",legalInCommander:!1,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"banned",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"9e2e3efb-75cb-430f-b9f4-cb58f3aeb91b",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9e2e3efb-75cb-430f-b9f4-cb58f3aeb91b.jpg?1783921889",manaCost:["1","R"]},{name:"Faithless Looting",typeLine:"Sorcery",colorIdentity:["R"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"fc019ffa-4461-4f3d-ab8d-e4d20e77ca0c",imageUrl:"https://cards.scryfall.io/normal/front/f/c/fc019ffa-4461-4f3d-ab8d-e4d20e77ca0c.jpg?1783903774",manaCost:["R"]},{name:"Growth Spiral",typeLine:"Instant",colorIdentity:["G","U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"4e518ba7-371d-4996-bebb-9f618e02db63",imageUrl:"https://cards.scryfall.io/normal/front/4/e/4e518ba7-371d-4996-bebb-9f618e02db63.jpg?1793281444",manaCost:["G","U"]},{name:"Mystic Snake",typeLine:"Creature \u2014 Snake",colorIdentity:["G","U"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"2d4bacd1-b602-4bcc-9aea-1229949a7d20",imageUrl:"https://cards.scryfall.io/normal/front/2/d/2d4bacd1-b602-4bcc-9aea-1229949a7d20.jpg?1783935114",manaCost:["1","G","U","U"]},{name:"Kruphix, God of Horizons",typeLine:"Legendary Enchantment Creature \u2014 God",colorIdentity:["G","U"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"27427233-da58-45af-ade8-e0727929efaa",imageUrl:"https://cards.scryfall.io/normal/front/2/7/27427233-da58-45af-ade8-e0727929efaa.jpg?1783939404",manaCost:["3","G","U"]},{name:"Tatyova, Benthic Druid",typeLine:"Legendary Creature \u2014 Merfolk Druid",colorIdentity:["G","U"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"eabc978a-0666-472d-bdc6-d4b29d29eca4",imageUrl:"https://cards.scryfall.io/normal/front/e/a/eabc978a-0666-472d-bdc6-d4b29d29eca4.jpg?1783909051",manaCost:["3","G","U"]},{name:"Pest Infestation",typeLine:"Sorcery",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"c9b8626d-d3d8-4460-9adf-112f48f173f6",imageUrl:"https://cards.scryfall.io/normal/front/c/9/c9b8626d-d3d8-4460-9adf-112f48f173f6.jpg?1783903762",manaCost:["X","X","G"]},{name:"Deathrite Shaman",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["B","G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"banned",legacy:"banned",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"cfdb1c47-14be-491f-88b3-bed03489dbc5",imageUrl:"https://cards.scryfall.io/normal/front/c/f/cfdb1c47-14be-491f-88b3-bed03489dbc5.jpg?1783913292",manaCost:["BG"]},{name:"Grim Flayer",typeLine:"Creature \u2014 Human Warrior",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"b29e5af4-feb6-485a-a631-bfc42fa1b13a",imageUrl:"https://cards.scryfall.io/normal/front/b/2/b29e5af4-feb6-485a-a631-bfc42fa1b13a.jpg?1783909593",manaCost:["B","G"]},{name:"Meren of Clan Nel Toth",typeLine:"Legendary Creature \u2014 Human Shaman",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"508b1442-bf2c-4ad6-9bcf-bd894e081ab6",imageUrl:"https://cards.scryfall.io/normal/front/5/0/508b1442-bf2c-4ad6-9bcf-bd894e081ab6.jpg?1783907026",manaCost:["2","B","G"]},{name:"Glissa, the Traitor",typeLine:"Legendary Creature \u2014 Phyrexian Zombie Elf",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"755e0fbf-4f00-4b05-a535-27e78e96d6b6",imageUrl:"https://cards.scryfall.io/normal/front/7/5/755e0fbf-4f00-4b05-a535-27e78e96d6b6.jpg?1783941371",manaCost:["B","G","G"]},{name:"Baleful Strix",typeLine:"Artifact Creature \u2014 Bird",colorIdentity:["B","U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"be8439e6-f779-49f0-806a-b04995697a6a",imageUrl:"https://cards.scryfall.io/normal/front/b/e/be8439e6-f779-49f0-806a-b04995697a6a.jpg?1783911902",manaCost:["U","B"]},{name:"Notion Thief",typeLine:"Creature \u2014 Human Rogue",colorIdentity:["B","U"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"f675f509-4343-4568-96dd-265626cb6c2b",imageUrl:"https://cards.scryfall.io/normal/front/f/6/f675f509-4343-4568-96dd-265626cb6c2b.jpg?1783929456",manaCost:["2","U","B"]},{name:"Tasigur, the Golden Fang",typeLine:"Legendary Creature \u2014 Human Shaman",colorIdentity:["B","G","U"],cmc:6,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"175ad810-3cdd-43c7-99a9-8a2e8ad6dbae",imageUrl:"https://cards.scryfall.io/normal/front/1/7/175ad810-3cdd-43c7-99a9-8a2e8ad6dbae.jpg?1783907079",manaCost:["5","B"]},{name:"Muldrotha, the Gravetide",typeLine:"Legendary Creature \u2014 Elemental Avatar",colorIdentity:["B","G","U"],cmc:6,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"705b4d97-2f50-47f7-9053-d748f4337553",imageUrl:"https://cards.scryfall.io/normal/front/7/0/705b4d97-2f50-47f7-9053-d748f4337553.jpg?1783904538",manaCost:["3","B","G","U"]},{name:"Sultai Charm",typeLine:"Instant",colorIdentity:["B","G","U"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"72af6c1f-33a0-4e02-95b7-74ecaa6a6d87",imageUrl:"https://cards.scryfall.io/normal/front/7/2/72af6c1f-33a0-4e02-95b7-74ecaa6a6d87.jpg?1783921405",manaCost:["B","G","U"]},{name:"Kaya's Guile",typeLine:"Instant",colorIdentity:["B","W"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"179bd74b-c458-49d6-90ac-6075454e43dd",imageUrl:"https://cards.scryfall.io/normal/front/1/7/179bd74b-c458-49d6-90ac-6075454e43dd.jpg?1783933081",manaCost:["1","W","B"]}];var cb="symbols";function hs(e){return`cards/${e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}.jpg`}var ub=db.map(e=>({...e,imageUrl:hs(e.name)})),i4=8,s4=150,mb=async e=>{await new Promise(a=>setTimeout(a,s4));let t=jn(e);return{kind:"ok",results:ub.filter(a=>a.name.toLowerCase().includes(t)).slice(0,i4).map((a,n)=>({cardId:n+1,namePrimary:a.name}))}};function Iu(e){let t=ub.find(a=>a.name===e);return t?{status:"ok",card:t}:{status:"not-found"}}async function gb(e){return Object.fromEntries(e.map(t=>[t,Iu(t)]))}var pb=[{id:"demo-card-1",name:"Thranduil, the Elvenking",quantity:1,zone:"comandante",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a5e6ce576a18-nahbe-14lpz-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","B","G","U"],pageNamePt:"Thranduil, the Elvenking",enrichment:{name:"Thranduil, the Elvenking",typeLine:"Legendary Creature \u2014 Elf Noble",colorIdentity:["B","G","U"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"fe2fe8fa-3b99-44c1-bab9-922e5c864952",imageUrl:"https://cards.scryfall.io/normal/front/f/e/fe2fe8fa-3b99-44c1-bab9-922e5c864952.jpg?1784377043",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-2",name:"Dawnhand Dissident",quantity:1,zone:"mainDeck",pageLowestPrice:2.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695c3178a824f-n5dg4-34lc6-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["B"],pageNamePt:"Dawnhand Dissident",enrichment:{name:"Dawnhand Dissident",typeLine:"Creature \u2014 Elf Warlock",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6ac1f765-f348-4813-88dc-26376e0f3f33",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6ac1f765-f348-4813-88dc-26376e0f3f33.jpg?1783904467",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-3",name:"Fyndhorn Elves",quantity:1,zone:"mainDeck",pageLowestPrice:12.72,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db19d576c5-pa1v2-m1asz-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos de Fyndhorn",enrichment:{name:"Fyndhorn Elves",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"450744cf-7eba-491b-97b0-ca80c6368bbb",imageUrl:"https://cards.scryfall.io/normal/front/4/5/450744cf-7eba-491b-97b0-ca80c6368bbb.jpg?1783928794",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-4",name:"Llanowar Elves",quantity:1,zone:"mainDeck",pageLowestPrice:.96,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/672176b3c7234-84n3j-mgl3x-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos de Llanowar",enrichment:{name:"Llanowar Elves",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6a0b230b-d391-4998-a3f7-7b158a0ec2cd",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6a0b230b-d391-4998-a3f7-7b158a0ec2cd.jpg?1783909057",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-5",name:"Elvish Mystic",quantity:1,zone:"mainDeck",pageLowestPrice:1.83,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd91dc56523-83j79-rz270-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["G"],pageNamePt:"M\xEDstico \xC9lfico",enrichment:{name:"Elvish Mystic",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"08b9a296-3b76-4f8f-9d71-7c9af92bb3b4",imageUrl:"https://cards.scryfall.io/normal/front/0/8/08b9a296-3b76-4f8f-9d71-7c9af92bb3b4.jpg?1785647413",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-6",name:"Quirion Ranger",quantity:1,zone:"mainDeck",pageLowestPrice:6.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db2488f455-d0zf6-umfa2-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["G"],pageNamePt:"Patrulheiro Quirion",enrichment:{name:"Quirion Ranger",typeLine:"Creature \u2014 Elf Ranger",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"320fdf89-e158-41c5-b0bf-fee9dec36a75",imageUrl:"https://cards.scryfall.io/normal/front/3/2/320fdf89-e158-41c5-b0bf-fee9dec36a75.jpg?1783926781",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-7",name:"Devoted Druid",quantity:1,zone:"mainDeck",pageLowestPrice:5.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68bbac398-9cnpj-a0etr-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Druida Devotado",enrichment:{name:"Devoted Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"22589a81-3ea8-4e78-98c9-c015e7539cf9",imageUrl:"https://cards.scryfall.io/normal/front/2/2/22589a81-3ea8-4e78-98c9-c015e7539cf9.jpg?1783904550",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-8",name:"Incubation Druid",quantity:1,zone:"mainDeck",pageLowestPrice:3.38,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480715/6823d23566f82-63k1j-tmajh-c330b688aa6ead9ce06d5c2d17830024.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Druida da Incuba\xE7\xE3o",enrichment:{name:"Incubation Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b3d8c95e-09b9-46d6-80e9-95adb2c2ea9d",imageUrl:"https://cards.scryfall.io/normal/front/b/3/b3d8c95e-09b9-46d6-80e9-95adb2c2ea9d.jpg?1783917139",producedMana:["B","G","R","U","W"]},enrichmentStatus:"ok"},{id:"demo-card-9",name:"Iron-Shield Elf",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695c317e2fabd-d5821-xyzr0-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"Iron-Shield Elf",enrichment:{name:"Iron-Shield Elf",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"9e0140b2-0185-4adb-b365-2611ce89a0e2",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9e0140b2-0185-4adb-b365-2611ce89a0e2.jpg?1783904461",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-10",name:"Muse Seeker",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480933/69d3f32a50749-v0ear-b7k3v-a15acc587a78ceec248d261d66bfbcfc.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Muse Seeker",enrichment:{name:"Muse Seeker",typeLine:"Creature \u2014 Elf Wizard",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"71cb4a6b-b500-4b28-bcdb-ec4188242f39",imageUrl:"https://cards.scryfall.io/normal/front/7/1/71cb4a6b-b500-4b28-bcdb-ec4188242f39.jpg?1783903688",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-11",name:"Priest of Titania",quantity:1,zone:"mainDeck",pageLowestPrice:4.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/66312e3d6622b-kmot7-16n0h-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Sacerdote de Tit\xE2nia",enrichment:{name:"Priest of Titania",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"eb11921b-1b28-483f-a707-4de21a6daa31",imageUrl:"https://cards.scryfall.io/normal/front/e/b/eb11921b-1b28-483f-a707-4de21a6daa31.jpg?1783911212",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-12",name:"Woodland Weavemaster",quantity:1,zone:"mainDeck",pageLowestPrice:.28,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6910417af8f-283uy-i6q58-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Woodland Weavemaster",enrichment:{name:"Woodland Weavemaster",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"fe2b4bcf-56de-44d3-83af-aeb27f82c25e",imageUrl:"https://cards.scryfall.io/normal/front/f/e/fe2b4bcf-56de-44d3-83af-aeb27f82c25e.jpg?1785237990",producedMana:["B","G","R","U","W"]},enrichmentStatus:"ok"},{id:"demo-card-13",name:"Elvish Harbinger",quantity:1,zone:"mainDeck",pageLowestPrice:8.45,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db167564a9-tkw4f-5px6g-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Anunciadora \xC9lfica",enrichment:{name:"Elvish Harbinger",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"78db70ff-f68c-474a-9785-12a71be4f699",imageUrl:"https://cards.scryfall.io/normal/front/7/8/78db70ff-f68c-474a-9785-12a71be4f699.jpg?1783938774",producedMana:["B","G","R","U","W"]},enrichmentStatus:"ok"},{id:"demo-card-14",name:"Elvish Archdruid",quantity:1,zone:"mainDeck",pageLowestPrice:3.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/6721757b8e260-zeb93-wyxj2-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Arqueodruida Elfo",enrichment:{name:"Elvish Archdruid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"006ff5a3-355b-4a7d-b402-bb3c8d32a585",imageUrl:"https://cards.scryfall.io/normal/front/0/0/006ff5a3-355b-4a7d-b402-bb3c8d32a585.jpg?1785497593",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-15",name:"Timberwatch Elf",quantity:1,zone:"mainDeck",pageLowestPrice:11.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479837/600ff139e7086-r75oz-qlb4o-2041509598600ff139e70e5.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Elfo Vigia dos Pinheiros",enrichment:{name:"Timberwatch Elf",typeLine:"Creature \u2014 Elf",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"38807f17-1cf2-4736-ad10-df6c8b1a9f55",imageUrl:"https://cards.scryfall.io/normal/front/3/8/38807f17-1cf2-4736-ad10-df6c8b1a9f55.jpg?1783928309",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-16",name:"Ezuri, Renegade Leader",quantity:1,zone:"mainDeck",pageLowestPrice:29.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/179141/5f42440dc788f-xocme8-50v8tr-a3c65c2974270fd093ee8a9bf8ae7d0b.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Ezuri, L\xEDder Renegado",enrichment:{name:"Ezuri, Renegade Leader",typeLine:"Legendary Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"8a448dbf-08a1-4145-a4b2-0265cc9f2e53",imageUrl:"https://cards.scryfall.io/normal/front/8/a/8a448dbf-08a1-4145-a4b2-0265cc9f2e53.jpg?1783935094",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-17",name:"Glissa Sunslayer",quantity:1,zone:"mainDeck",pageLowestPrice:5.74,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68dbcdef8-pwxiz-xae2c-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Glissa, Matadora do Sol",enrichment:{name:"Glissa Sunslayer",typeLine:"Legendary Creature \u2014 Phyrexian Zombie Elf",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"682b1b62-338a-49d1-9d4e-2d8ee2e6fc76",imageUrl:"https://cards.scryfall.io/normal/front/6/8/682b1b62-338a-49d1-9d4e-2d8ee2e6fc76.jpg?1783904544",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-18",name:"Marwyn, the Nurturer",quantity:1,zone:"mainDeck",pageLowestPrice:22.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/672176d57b0e4-w7jr0-6ylq1-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Marwyn, a Nutriz",enrichment:{name:"Marwyn, the Nurturer",typeLine:"Legendary Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"aad61d99-5c8e-47b7-ab1a-e70905f59205",imageUrl:"https://cards.scryfall.io/normal/front/a/a/aad61d99-5c8e-47b7-ab1a-e70905f59205.jpg?1783928311",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-19",name:"Imperious Perfect",quantity:1,zone:"mainDeck",pageLowestPrice:1.02,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480138/637d14286ecf8-dj1ca-g2mfk-876114171637d14286ed45.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Perfeita Imperiosa",enrichment:{name:"Imperious Perfect",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"83b4a09f-ea53-42b4-a41a-4299192a6fd3",imageUrl:"https://cards.scryfall.io/normal/front/8/3/83b4a09f-ea53-42b4-a41a-4299192a6fd3.jpg?1783908890",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-20",name:"Reclamation Sage",quantity:1,zone:"mainDeck",pageLowestPrice:.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480601/672545fc08375-5l0gb-sfnym-f470ea843f79786b646179a35f39cf66.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"S\xE1bio da Reivindica\xE7\xE3o",enrichment:{name:"Reclamation Sage",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"1918ea65-ab7f-4d40-97fd-a656c892a2a1",imageUrl:"https://cards.scryfall.io/normal/front/1/9/1918ea65-ab7f-4d40-97fd-a656c892a2a1.jpg?1783909055",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-21",name:"Greenhilt Trainee",quantity:1,zone:"mainDeck",pageLowestPrice:.08,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/176/626c500404cb0-wxy8r-xjk69-62069934626c500404cfa.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Aprendiz de Punho Verde",enrichment:{name:"Greenhilt Trainee",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"370f8ef5-c809-43cc-903a-077fad33cd30",imageUrl:"https://cards.scryfall.io/normal/front/3/7/370f8ef5-c809-43cc-903a-077fad33cd30.jpg?1783941301",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-22",name:"Jarad, Golgari Lich Lord",quantity:1,zone:"mainDeck",pageLowestPrice:2.51,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480679/67ddcc3d4d988-vq1kh-dof0e-e0248501cd708d1a01014ef6b176798c.jpg",pageManaCostSymbols:["B","B","G","G"],pageNamePt:"Jarad, Senhor Lich dos Golgari",enrichment:{name:"Jarad, Golgari Lich Lord",typeLine:"Legendary Creature \u2014 Zombie Elf",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"6870b355-e53d-4fa2-887b-0f0445bcd9c5",imageUrl:"https://cards.scryfall.io/normal/front/6/8/6870b355-e53d-4fa2-887b-0f0445bcd9c5.jpg?1783907026",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-23",name:"Lathril, Blade of the Elves",quantity:1,zone:"mainDeck",pageLowestPrice:6,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480601/672545c2ef3bb-a8jns-iu4rq-f470ea843f79786b646179a35f39cf66.jpg",pageManaCostSymbols:["2","B","G"],pageNamePt:"Lathril, Espada dos Elfos",enrichment:{name:"Lathril, Blade of the Elves",typeLine:"Legendary Creature \u2014 Elf Noble",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"8d4e5480-a287-4a25-b855-a26dae555b1c",imageUrl:"https://cards.scryfall.io/normal/front/8/d/8d4e5480-a287-4a25-b855-a26dae555b1c.jpg?1783909053",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-24",name:"Immaculate Magistrate",quantity:1,zone:"mainDeck",pageLowestPrice:2.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479823/5f9aded88f53c-awem6-uf89w-5669286755f9aded88f583.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Magistrado Imaculado",enrichment:{name:"Immaculate Magistrate",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"d9208db8-1ba5-4f9c-90a4-03e377ae6f86",imageUrl:"https://cards.scryfall.io/normal/front/d/9/d9208db8-1ba5-4f9c-90a4-03e377ae6f86.jpg?1783928793",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-25",name:"Shadowheart, Dark Justiciar",quantity:1,zone:"mainDeck",pageLowestPrice:1.4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479911/6287b7f6f048f-qz01e-jz6pw-18795836056287b7f6f04e1.jpg",pageManaCostSymbols:["3","B"],pageNamePt:"Sombralma, Justiciar Sombria",enrichment:{name:"Shadowheart, Dark Justiciar",typeLine:"Legendary Creature \u2014 Human Elf Cleric",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"13a0913d-776b-4ef8-adef-8861349df2b5",imageUrl:"https://cards.scryfall.io/normal/front/1/3/13a0913d-776b-4ef8-adef-8861349df2b5.jpg?1783922752",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-26",name:"Yeva, Nature's Herald",quantity:1,zone:"mainDeck",pageLowestPrice:3.8,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480402/6578ede2d4034-5lgtr-5wd30-9acbf35a50f4c1ad14351c9f25b1e71c.jpg",pageManaCostSymbols:["2","G","G"],pageNamePt:"Yeva, Arauto da Natureza",enrichment:{name:"Yeva, Nature's Herald",typeLine:"Legendary Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"67ff9ba3-cd2b-4970-b4da-22104b10a4a4",imageUrl:"https://cards.scryfall.io/normal/front/6/7/67ff9ba3-cd2b-4970-b4da-22104b10a4a4.jpg?1783913297",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-27",name:"Underrealm Lich",quantity:1,zone:"mainDeck",pageLowestPrice:12.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480400/65b043858c8e4-vj8a3-go1q7-bfea4236c6d6078eec442ec802605fc9.jpg",pageManaCostSymbols:["3","B","G"],pageNamePt:"Lich do Reino Subterr\xE2neo",enrichment:{name:"Underrealm Lich",typeLine:"Creature \u2014 Zombie Elf Shaman",colorIdentity:["B","G"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"30c94b1b-35be-4c98-b279-80d95b28201e",imageUrl:"https://cards.scryfall.io/normal/front/3/0/30c94b1b-35be-4c98-b279-80d95b28201e.jpg?1783912513",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-28",name:"Maralen, Fae Ascendant",quantity:1,zone:"mainDeck",pageLowestPrice:1.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/696007ac0366e-69j2v-s063z-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["2","B","G","U"],pageNamePt:"Maralen, Fae Ascendant",enrichment:{name:"Maralen, Fae Ascendant",typeLine:"Legendary Creature \u2014 Elf Faerie Noble",colorIdentity:["B","G","U"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"c50f5408-5b5c-41dc-807e-136233403a09",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c50f5408-5b5c-41dc-807e-136233403a09.jpg?1783904406",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-29",name:"Selfless Safewright",quantity:1,zone:"mainDeck",pageLowestPrice:.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480890/695d7295dcea9-rvxkh-yi75r-a11868f4201cd17b201353021e7db78f.jpg",pageManaCostSymbols:["3","G","G"],pageNamePt:"Selfless Safewright",enrichment:{name:"Selfless Safewright",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"ac95b1c3-9eb2-4f80-bb32-72b36817d622",imageUrl:"https://cards.scryfall.io/normal/front/a/c/ac95b1c3-9eb2-4f80-bb32-72b36817d622.jpg?1783904421",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-30",name:"Disciple of Freyalise",quantity:1,zone:"mainDeck",pageLowestPrice:10.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/664e55891239a-s6ueb-fpbyx-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["3","G","G","G"],pageNamePt:"Disc\xEDpula de Freyalise",enrichment:{name:"Disciple of Freyalise // Garden of Freyalise",typeLine:"Creature \u2014 Elf Druid // Land",colorIdentity:["G"],cmc:6,layout:"modal_dfc",legalInCommander:!0,scryfallId:"a8e9ea5a-5e10-4b77-baef-0352ff035483",imageUrl:"https://cards.scryfall.io/normal/front/a/8/a8e9ea5a-5e10-4b77-baef-0352ff035483.jpg?1783911228",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-31",name:"Thranduil, Sindarin Liege // Silvan Rally",quantity:1,zone:"mainDeck",pageLowestPrice:.66,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6bc1b255414-57fxh-jhilr-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","GU","GU","1","GU","GU"],pageNamePt:"Thranduil, Sindarin Liege // Silvan Rally",enrichment:{name:"Thranduil, Sindarin Liege // Silvan Rally",typeLine:"Legendary Creature \u2014 Elf Noble // Sorcery \u2014 Adventure",colorIdentity:["G","U"],cmc:4,layout:"adventure",legalInCommander:!0,scryfallId:"481870ee-d1f7-421b-86e1-570ea933bbbc",imageUrl:"https://cards.scryfall.io/normal/front/4/8/481870ee-d1f7-421b-86e1-570ea933bbbc.jpg?1785412747",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-32",name:"Tyvar, Jubilant Brawler",quantity:1,zone:"mainDeck",pageLowestPrice:12.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480158/63d3ad9f1ff41-vsiet-datmu-95760902263d3ad9f1ff8c.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Tyvar, Lutador Jubiloso",enrichment:{name:"Tyvar, Jubilant Brawler",typeLine:"Legendary Planeswalker \u2014 Tyvar",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"66605fe1-9a20-4c95-b53e-1249cedb978b",imageUrl:"https://cards.scryfall.io/normal/front/6/6/66605fe1-9a20-4c95-b53e-1249cedb978b.jpg?1783917995",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-33",name:"Louisoix's Sacrifice",quantity:1,zone:"mainDeck",pageLowestPrice:1.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480676/683601d96fff3-7lkvi-3mvya-4367d22280db62c2ddd45a0a84121d3e.jpg",pageManaCostSymbols:["U"],pageNamePt:"Louisoix's Sacrifice",enrichment:{name:"Louisoix's Sacrifice",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"4a6976f2-0bd5-449a-8fcf-f5a732ce22c1",imageUrl:"https://cards.scryfall.io/normal/front/4/a/4a6976f2-0bd5-449a-8fcf-f5a732ce22c1.jpg?1783906634",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-34",name:"Revitalizing Repast",quantity:1,zone:"mainDeck",pageLowestPrice:1.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/664f9468cadea-r9h3z-t42cp-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["BG"],pageNamePt:"Refei\xE7\xE3o Revitalizante",enrichment:{name:"Revitalizing Repast // Old-Growth Grove",typeLine:"Instant // Land",colorIdentity:["B","G"],cmc:1,layout:"modal_dfc",legalInCommander:!0,scryfallId:"03522b6b-31ec-4126-8885-5dbb2248688b",imageUrl:"https://cards.scryfall.io/normal/front/0/3/03522b6b-31ec-4126-8885-5dbb2248688b.jpg?1783911227",producedMana:["B","G"]},enrichmentStatus:"ok"},{id:"demo-card-35",name:"Reclaim",quantity:1,zone:"mainDeck",pageLowestPrice:.09,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/44411/6307ce500bd0b-o8c2g-i0x5w-9060405716307ce500bd52.jpg",pageManaCostSymbols:["G"],pageNamePt:"Restituir",enrichment:{name:"Reclaim",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"88f3c600-66f1-4a5e-ba4f-61e9f7f7a1d9",imageUrl:"https://cards.scryfall.io/normal/front/8/8/88f3c600-66f1-4a5e-ba4f-61e9f7f7a1d9.jpg?1783938318",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-36",name:"Golgari Charm",quantity:1,zone:"mainDeck",pageLowestPrice:.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db323c213d-kmw70-hpi54-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Amuleto Golgari",enrichment:{name:"Golgari Charm",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"9d467e61-bbec-4cea-bd5d-f10555910c9d",imageUrl:"https://cards.scryfall.io/normal/front/9/d/9d467e61-bbec-4cea-bd5d-f10555910c9d.jpg?1783933777",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-37",name:"Arcane Denial",quantity:1,zone:"mainDeck",pageLowestPrice:9.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b115af25b3-rl2h5-cqist-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Contradi\xE7\xE3o Arcana",enrichment:{name:"Arcane Denial",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"5eb843ef-b223-40d0-a461-54b16d188d0e",imageUrl:"https://cards.scryfall.io/normal/front/5/e/5eb843ef-b223-40d0-a461-54b16d188d0e.jpg?1783903242",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-38",name:"Counterspell",quantity:1,zone:"mainDeck",pageLowestPrice:8.81,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480575/66df474525acc-6ejt7-ag1t9-ca65a4a3e1f73cfbe1a6ad85493969f1.jpg",pageManaCostSymbols:["U","U"],pageNamePt:"Contram\xE1gica",enrichment:{name:"Counterspell",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"4f616706-ec97-4923-bb1e-11a69fbaa1f8",imageUrl:"https://cards.scryfall.io/normal/front/4/f/4f616706-ec97-4923-bb1e-11a69fbaa1f8.jpg?1783909630",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-39",name:"Abrupt Decay",quantity:1,zone:"mainDeck",pageLowestPrice:6.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480450/660c491e03d24-q04s9-h7xc8-eb39f987dd81dad7a11eb7db0dd02d75.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Degenera\xE7\xE3o Abrupta",enrichment:{name:"Abrupt Decay",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"a8e328c6-3a84-49cf-a1a3-1d1e5373d274",imageUrl:"https://cards.scryfall.io/normal/front/a/8/a8e328c6-3a84-49cf-a1a3-1d1e5373d274.jpg?1783936626",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-40",name:"Exsanguinate",quantity:1,zone:"mainDeck",pageLowestPrice:3.44,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480715/6823d1f67b855-974zb-2oxwc-c330b688aa6ead9ce06d5c2d17830024.jpg",pageManaCostSymbols:["X","B","B"],pageNamePt:"Dessangrar",enrichment:{name:"Exsanguinate",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"f11d7311-4066-4a5d-ba28-9857fa707a0b",imageUrl:"https://cards.scryfall.io/normal/front/f/1/f11d7311-4066-4a5d-ba28-9857fa707a0b.jpg?1783909073",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-41",name:"Mana Leak",quantity:1,zone:"mainDeck",pageLowestPrice:.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479945/62b5d71e7bc14-stxrd-r2w9s-198835229162b5d71e7bc5b.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Fuga de Mana",enrichment:{name:"Mana Leak",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"179236d9-6fe2-4db6-bdfb-f851e8d531a2",imageUrl:"https://cards.scryfall.io/normal/front/1/7/179236d9-6fe2-4db6-bdfb-f851e8d531a2.jpg?1783921915",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-42",name:"Midnight Tilling",quantity:1,zone:"mainDeck",pageLowestPrice:.1,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695eabd973a33-6rsg3-te8vf-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Midnight Tilling",enrichment:{name:"Midnight Tilling",typeLine:"Instant",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"c5112bbf-752c-41e7-9c61-4c81e6a77463",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c5112bbf-752c-41e7-9c61-4c81e6a77463.jpg?1783904434",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-43",name:"Negate",quantity:1,zone:"mainDeck",pageLowestPrice:.05,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480900/69962818158ac-trmja-qbvey-80df8cb6bc679d01878360ae57f00e66.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Negar",enrichment:{name:"Negate",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"52d58fe4-6070-4022-9cd7-c35a11b44525",imageUrl:"https://cards.scryfall.io/normal/front/5/2/52d58fe4-6070-4022-9cd7-c35a11b44525.jpg?1783904112",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-44",name:"Lose Focus",quantity:1,zone:"mainDeck",pageLowestPrice:1.74,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479849/60b68ab209ecd-lcr49-j0mzw-210258255160b68ab209f24.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Perder o Foco",enrichment:{name:"Lose Focus",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"985bdb0c-ce6c-4506-8163-76f3b2fdf5fb",imageUrl:"https://cards.scryfall.io/normal/front/9/8/985bdb0c-ce6c-4506-8163-76f3b2fdf5fb.jpg?1783926877",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-45",name:"Tear Asunder",quantity:1,zone:"mainDeck",pageLowestPrice:2.03,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480784/686ec36d82091-dhybx-va6le-785a38bd45ce1afce3437167387b001b.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Rasgar em Dois",enrichment:{name:"Tear Asunder",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"e408c673-4a1f-45db-827a-75c501e1b3d6",imageUrl:"https://cards.scryfall.io/normal/front/e/4/e408c673-4a1f-45db-827a-75c501e1b3d6.jpg?1783906030",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-46",name:"Grisly Salvage",quantity:1,zone:"mainDeck",pageLowestPrice:.17,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480679/67ddcc26a8e66-fknqr-gwvd4-e0248501cd708d1a01014ef6b176798c.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Salvamento Macabro",enrichment:{name:"Grisly Salvage",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"12a90f7a-28df-4017-b221-0e9234ff74a7",imageUrl:"https://cards.scryfall.io/normal/front/1/2/12a90f7a-28df-4017-b221-0e9234ff74a7.jpg?1783907026",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-47",name:"Spider-Sense",quantity:1,zone:"mainDeck",pageLowestPrice:5.85,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480791/68b895ff98723-g7pvb-y8crs-3d26f9e7d29eaf5309e20e3f9fb4ce8d.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Spider-Sense",enrichment:{name:"Spider-Sense",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"4499a25b-f4a5-4f2c-9ebd-bc68c7840b39",imageUrl:"https://cards.scryfall.io/normal/front/4/4/4499a25b-f4a5-4f2c-9ebd-bc68c7840b39.jpg?1783905348",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-48",name:"Assassin's Trophy",quantity:1,zone:"mainDeck",pageLowestPrice:3.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd9209b4d71-awurs-urlp8-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Trof\xE9u do Assassino",enrichment:{name:"Assassin's Trophy",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"aaf258fc-3ba4-4b83-bdbf-10a07e0b6c03",imageUrl:"https://cards.scryfall.io/normal/front/a/a/aaf258fc-3ba4-4b83-bdbf-10a07e0b6c03.jpg?1783903757",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-49",name:"Dihada's Ploy",quantity:1,zone:"mainDeck",pageLowestPrice:.17,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479849/60b79e105afdd-tj2x0-98eo0-35850437960b79e105b036.jpg",pageManaCostSymbols:["1","U","B"],pageNamePt:"Ardil de Dihada",enrichment:{name:"Dihada's Ploy",typeLine:"Instant",colorIdentity:["B","U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9091e8dc-b546-4b74-9dc9-aef55f60d13a",imageUrl:"https://cards.scryfall.io/normal/front/9/0/9091e8dc-b546-4b74-9dc9-aef55f60d13a.jpg?1783926818",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-50",name:"Frantic Search",quantity:1,zone:"mainDeck",pageLowestPrice:8,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480850/690bc549c5d2b-a6gsn-ajns2-fe263100baf80c78de94db91c0de5646.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Busca Fren\xE9tica",enrichment:{name:"Frantic Search",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"d8c5e52d-57ae-464b-8860-7dd39ebfef64",imageUrl:"https://cards.scryfall.io/normal/front/d/8/d8c5e52d-57ae-464b-8860-7dd39ebfef64.jpg?1783904806",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-51",name:"Confusticate and Bebother",quantity:1,zone:"mainDeck",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6ce655afc1b-ckrh0-y3841-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Confusticate and Bebother",enrichment:{name:"Confusticate and Bebother",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9de48690-e5ae-495a-addf-305f1db7ec21",imageUrl:"https://cards.scryfall.io/normal/front/9/d/9de48690-e5ae-495a-addf-305f1db7ec21.jpg?1785496428",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-52",name:"Unwind",quantity:1,zone:"mainDeck",pageLowestPrice:3,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/425127/5f42441739526-o9vz0f-qd1vfm-32bb90e8976aab5298d5da10fe66f21d.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Desenrolar",enrichment:{name:"Unwind",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"97da6607-9131-4f8b-8af3-63439a59b78b",imageUrl:"https://cards.scryfall.io/normal/front/9/7/97da6607-9131-4f8b-8af3-63439a59b78b.jpg?1783935018",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-53",name:"Dina's Guidance",quantity:1,zone:"mainDeck",pageLowestPrice:5.59,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480933/69d9428ee68d6-zdky5-thf8z-a15acc587a78ceec248d261d66bfbcfc.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Dina's Guidance",enrichment:{name:"Dina's Guidance",typeLine:"Instant",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"775c1e50-08a4-413f-ab0f-f1c2a79cfe94",imageUrl:"https://cards.scryfall.io/normal/front/7/7/775c1e50-08a4-413f-ab0f-f1c2a79cfe94.jpg?1783903646",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-54",name:"Buried Alive",quantity:1,zone:"mainDeck",pageLowestPrice:5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dacc66011e-e3y9j-mwlj2-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","B"],pageNamePt:"Enterrado Vivo",enrichment:{name:"Buried Alive",typeLine:"Sorcery",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"76878b19-2916-4f3f-bee5-20846bc9e2db",imageUrl:"https://cards.scryfall.io/normal/front/7/6/76878b19-2916-4f3f-bee5-20846bc9e2db.jpg?1783911216",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-55",name:"Eldritch Evolution",quantity:1,zone:"mainDeck",pageLowestPrice:13.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480623/67802efc09f3a-jg2x9-2w3xr-09935ff09e9040d2364f5de8eec7de52.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Evolu\xE7\xE3o Arcana",enrichment:{name:"Eldritch Evolution",typeLine:"Sorcery",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"606caf13-c0d3-4a61-9a1a-32f13b6448ab",imageUrl:"https://cards.scryfall.io/normal/front/6/0/606caf13-c0d3-4a61-9a1a-32f13b6448ab.jpg?1783908101",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-56",name:"Beast Within",quantity:1,zone:"mainDeck",pageLowestPrice:5.24,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b5128bc0b4-0c49l-8x2y7-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Fera Interior",enrichment:{name:"Beast Within",typeLine:"Instant",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"400b43aa-c1d2-4435-b863-061f43889422",imageUrl:"https://cards.scryfall.io/normal/front/4/0/400b43aa-c1d2-4435-b863-061f43889422.jpg?1783903232",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-57",name:"Putrefy",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68eb51314-l06ko-rcapj-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Putrificar",enrichment:{name:"Putrefy",typeLine:"Instant",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"ad6ed9f1-2014-49e2-91c6-2b55c8d60cdc",imageUrl:"https://cards.scryfall.io/normal/front/a/d/ad6ed9f1-2014-49e2-91c6-2b55c8d60cdc.jpg?1783904538",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-58",name:"Thirst for Discovery",quantity:1,zone:"mainDeck",pageLowestPrice:.39,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479876/6182cfc54c821-estij-s1h82-20362979276182cfc54c865.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sede de Descoberta",enrichment:{name:"Thirst for Discovery",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"1ea179e9-9c0d-46c1-9ee8-60be68e1f79c",imageUrl:"https://cards.scryfall.io/normal/front/1/e/1ea179e9-9c0d-46c1-9ee8-60be68e1f79c.jpg?1783924880",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-59",name:"Windfall",quantity:1,zone:"mainDeck",pageLowestPrice:19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dac7cc5a3a-rbmz6-zxb2r-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sorte Inesperada",enrichment:{name:"Windfall",typeLine:"Sorcery",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9ce7113b-08f7-4584-b65f-a7b5caa90c2f",imageUrl:"https://cards.scryfall.io/normal/front/9/c/9ce7113b-08f7-4584-b65f-a7b5caa90c2f.jpg?1783911933",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-60",name:"Thirst for Identity",quantity:1,zone:"mainDeck",pageLowestPrice:.13,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/696142e0663fe-4xvnb-crev4-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Thirst for Identity",enrichment:{name:"Thirst for Identity",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"c3949f8c-d1c5-45c2-80ed-a57f4f9af86e",imageUrl:"https://cards.scryfall.io/normal/front/c/3/c3949f8c-d1c5-45c2-80ed-a57f4f9af86e.jpg?1783904479",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-61",name:"Fact or Fiction",quantity:1,zone:"mainDeck",pageLowestPrice:.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480300/64e7a240d6b2b-jzy5w-e6z3g-185354827564e7a240d6b6a.jpg",pageManaCostSymbols:["3","U"],pageNamePt:"Fato ou Fic\xE7\xE3o",enrichment:{name:"Fact or Fiction",typeLine:"Instant",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"04588d2f-9e90-4f83-b85e-67e4bc222a62",imageUrl:"https://cards.scryfall.io/normal/front/0/4/04588d2f-9e90-4f83-b85e-67e4bc222a62.jpg?1783915701",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-62",name:"Jarad's Orders",quantity:1,zone:"mainDeck",pageLowestPrice:1.28,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/326/62714f6edb704-50djm-yns81-145543165562714f6edb74b.jpg",pageManaCostSymbols:["2","B","G"],pageNamePt:"Ordens de Jarad",enrichment:{name:"Jarad's Orders",typeLine:"Sorcery",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"c59171ce-7dc6-4dd9-a124-3c2c3028d93d",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c59171ce-7dc6-4dd9-a124-3c2c3028d93d.jpg?1783940337",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-63",name:"Diabolic Tutor",quantity:1,zone:"mainDeck",pageLowestPrice:2.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dad026d2e6-nxh97-dplxg-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","B","B"],pageNamePt:"Tutor Diab\xF3lico",enrichment:{name:"Diabolic Tutor",typeLine:"Sorcery",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"d650dd8c-edd8-44e4-ae95-aaaf84557a72",imageUrl:"https://cards.scryfall.io/normal/front/d/6/d650dd8c-edd8-44e4-ae95-aaaf84557a72.jpg?1783936288",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-64",name:"Harmonized Crescendo",quantity:1,zone:"mainDeck",pageLowestPrice:1,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480890/695d729101702-1mxdo-4rlqb-a11868f4201cd17b201353021e7db78f.jpg",pageManaCostSymbols:["4","U","U"],pageNamePt:"Harmonized Crescendo",enrichment:{name:"Harmonized Crescendo",typeLine:"Instant",colorIdentity:["U"],cmc:6,layout:"normal",legalInCommander:!0,scryfallId:"2715e0c0-9913-4bea-9a42-ad1164f6130a",imageUrl:"https://cards.scryfall.io/normal/front/2/7/2715e0c0-9913-4bea-9a42-ad1164f6130a.jpg?1783904488",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-65",name:"Kindred Dominance",quantity:1,zone:"mainDeck",pageLowestPrice:19.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1168ee48e-295zn-wvrj7-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["5","B","B"],pageNamePt:"Domin\xE2ncia da Estirpe",enrichment:{name:"Kindred Dominance",typeLine:"Sorcery",colorIdentity:["B"],cmc:7,layout:"normal",legalInCommander:!0,scryfallId:"f6cd7c08-f5d4-4bdc-a254-809d900b0fc3",imageUrl:"https://cards.scryfall.io/normal/front/f/6/f6cd7c08-f5d4-4bdc-a254-809d900b0fc3.jpg?1783903243",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-66",name:"Dig Through Time",quantity:1,zone:"mainDeck",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd914f13066-l309u-s5bk7-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["6","U","U"],pageNamePt:"Revirar o Tempo",enrichment:{name:"Dig Through Time",typeLine:"Instant",colorIdentity:["U"],cmc:8,layout:"normal",legalInCommander:!0,scryfallId:"020939d6-72f0-4aa0-9ac2-d16cc896cd7f",imageUrl:"https://cards.scryfall.io/normal/front/0/2/020939d6-72f0-4aa0-9ac2-d16cc896cd7f.jpg?1783903792",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-67",name:"Sol Ring",quantity:1,zone:"mainDeck",pageLowestPrice:7.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90e060f84-sencv-to1e9-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["1"],pageNamePt:"Anel Solar",enrichment:{name:"Sol Ring",typeLine:"Artifact",colorIdentity:[],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"91fdb56b-54d5-4272-8319-505ff987fe9b",imageUrl:"https://cards.scryfall.io/normal/front/9/1/91fdb56b-54d5-4272-8319-505ff987fe9b.jpg?1783903215",producedMana:["C"]},enrichmentStatus:"ok"},{id:"demo-card-68",name:"Swiftfoot Boots",quantity:1,zone:"mainDeck",pageLowestPrice:11.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b128467b04-qug4s-1u5do-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2"],pageNamePt:"Botas P\xE9-ligeiro",enrichment:{name:"Swiftfoot Boots",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"03f7e9fc-8e59-45c1-90fc-1d04d929b292",imageUrl:"https://cards.scryfall.io/normal/front/0/3/03f7e9fc-8e59-45c1-90fc-1d04d929b292.jpg?1785759388",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-69",name:"Lightning Greaves",quantity:1,zone:"mainDeck",pageLowestPrice:24.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1273828fb-g2zxj-6ln8s-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2"],pageNamePt:"Grevas Faiscantes",enrichment:{name:"Lightning Greaves",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b61634ae-05be-4b56-8ebb-9d4ade902e42",imageUrl:"https://cards.scryfall.io/normal/front/b/6/b61634ae-05be-4b56-8ebb-9d4ade902e42.jpg?1783903217",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-70",name:"Arcane Signet",quantity:1,zone:"mainDeck",pageLowestPrice:4.15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90dea71cc-zfsq6-2lsrw-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["2"],pageNamePt:"Sinete Arcano",enrichment:{name:"Arcane Signet",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"1cad1bd2-7c56-4ce0-99a6-b2a49c1288dd",imageUrl:"https://cards.scryfall.io/normal/front/1/c/1cad1bd2-7c56-4ce0-99a6-b2a49c1288dd.jpg?1783903222",producedMana:["B","G","R","U","W"]},enrichmentStatus:"ok"},{id:"demo-card-71",name:"Umbral Mantle",quantity:1,zone:"mainDeck",pageLowestPrice:36.79,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/186/5f424339d123d-3o9md4-r6cyk9-eda80a3d5b344bc40f3bc04f65b7a357.jpg",pageManaCostSymbols:["3"],pageNamePt:"Manto Umbral",enrichment:{name:"Umbral Mantle",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"10e35711-aec9-4024-a2a6-9efff8c71df2",imageUrl:"https://cards.scryfall.io/normal/front/1/0/10e35711-aec9-4024-a2a6-9efff8c71df2.jpg?1783942708",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-72",name:"Wirewood Lodge",quantity:1,zone:"mainDeck",pageLowestPrice:15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/205/5f424345c959f-c06b39-6bl8fz-6faa8040da20ef399b63a72d0e4ab575.jpg",pageNamePt:"Cabana de Wirewood",enrichment:{name:"Wirewood Lodge",typeLine:"Land",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"15a92571-1409-40c3-84c3-da01d6f1b104",imageUrl:"https://cards.scryfall.io/normal/front/1/5/15a92571-1409-40c3-84c3-da01d6f1b104.jpg?1783938770",producedMana:["C"]},enrichmentStatus:"ok"},{id:"demo-card-73",name:"Path of Ancestry",quantity:1,zone:"mainDeck",pageLowestPrice:.48,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1362955f3-kbwmc-hl2wv-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Caminho da Ascend\xEAncia",enrichment:{name:"Path of Ancestry",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"b1aaa7b0-1cac-4a92-b880-7ef1ac00618f",imageUrl:"https://cards.scryfall.io/normal/front/b/1/b1aaa7b0-1cac-4a92-b880-7ef1ac00618f.jpg?1785759407",producedMana:["B","G","R","U","W"]},enrichmentStatus:"ok"},{id:"demo-card-74",name:"Woodland Cemetery",quantity:1,zone:"mainDeck",pageLowestPrice:4.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92dece4c0-3wv0a-lfc7u-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Cemit\xE9rio da Floresta",enrichment:{name:"Woodland Cemetery",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"4d6f6c96-f813-4864-b4e1-b2a0aa8be1e8",imageUrl:"https://cards.scryfall.io/normal/front/4/d/4d6f6c96-f813-4864-b4e1-b2a0aa8be1e8.jpg?1783903713",producedMana:["B","G"]},enrichmentStatus:"ok"},{id:"demo-card-75",name:"Yavimaya Coast",quantity:1,zone:"mainDeck",pageLowestPrice:3.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92e070809-6jy71-rz7kp-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Costa de Yavimaya",enrichment:{name:"Yavimaya Coast",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"f4c1500b-1f4c-4d33-810c-25e3bb0a4666",imageUrl:"https://cards.scryfall.io/normal/front/f/4/f4c1500b-1f4c-4d33-810c-25e3bb0a4666.jpg?1783903712",producedMana:["C","G","U"]},enrichmentStatus:"ok"},{id:"demo-card-76",name:"Elven Passage",quantity:1,zone:"mainDeck",pageLowestPrice:8.45,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6a4db14f602-olw7t-sv758-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageNamePt:"Elven Passage",enrichment:{name:"Elven Passage",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"dd1fd2ab-2565-4798-a832-fc849df82f74",imageUrl:"https://cards.scryfall.io/normal/front/d/d/dd1fd2ab-2565-4798-a832-fc849df82f74.jpg?1785323319",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-77",name:"Elvenking's Halls",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6a4db2ceca0-es14d-peqbd-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageNamePt:"Elvenking's Halls",enrichment:{name:"Elvenking's Halls",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"cd477096-41b1-4907-9cb3-852cb22c9ba2",imageUrl:"https://cards.scryfall.io/normal/front/c/d/cd477096-41b1-4907-9cb3-852cb22c9ba2.jpg?1785323590",producedMana:["G","U"]},enrichmentStatus:"ok"},{id:"demo-card-78",name:"Forest",quantity:6,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f4244313d7fe-tbduo7-zfwcpv-cee631121c2ec9232f3a2f028ad5c89b.jpg",pageNamePt:"Floresta",enrichment:{name:"Forest",typeLine:"Basic Land \u2014 Forest",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"dce15387-4114-4b3e-91aa-5b42b45c44ac",imageUrl:"https://cards.scryfall.io/normal/front/d/c/dce15387-4114-4b3e-91aa-5b42b45c44ac.jpg?1785981675",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-79",name:"Island",quantity:5,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f424431e5c5b-5xrhej-hu0a89-5b69b9cb83065d403869739ae7f0995e.jpg",pageNamePt:"Ilha",enrichment:{name:"Island",typeLine:"Basic Land \u2014 Island",colorIdentity:["U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"f3cc07cd-cc79-4745-b0b7-eade60175cc3",imageUrl:"https://cards.scryfall.io/normal/front/f/3/f3cc07cd-cc79-4745-b0b7-eade60175cc3.jpg?1785981645",producedMana:["U"]},enrichmentStatus:"ok"},{id:"demo-card-80",name:"Tangled Islet",quantity:1,zone:"mainDeck",pageLowestPrice:.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92c999a0a-ur17g-01gcz-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Ilhota Emaranhada",enrichment:{name:"Tangled Islet",typeLine:"Land \u2014 Forest Island",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"bb1920f1-aab3-4066-8be9-029102886d03",imageUrl:"https://cards.scryfall.io/normal/front/b/b/bb1920f1-aab3-4066-8be9-029102886d03.jpg?1783903717",producedMana:["G","U"]},enrichmentStatus:"ok"},{id:"demo-card-81",name:"Vineglimmer Snarl",quantity:1,zone:"mainDeck",pageLowestPrice:1.54,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92d82bc0a-g40zm-0ugkh-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Liame da Luminovinha",enrichment:{name:"Vineglimmer Snarl",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"445bd162-b523-45f4-83d0-ffc702fc1fac",imageUrl:"https://cards.scryfall.io/normal/front/4/4/445bd162-b523-45f4-83d0-ffc702fc1fac.jpg?1783903715",producedMana:["G","U"]},enrichmentStatus:"ok"},{id:"demo-card-82",name:"Swamp",quantity:4,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f424436a658a-0okjn9-47a69p-b337e84de8752b27eda3a12363109e80.jpg",pageNamePt:"P\xE2ntano",enrichment:{name:"Swamp",typeLine:"Basic Land \u2014 Swamp",colorIdentity:["B"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"b7387103-1df1-4fd0-9e91-1544509792c7",imageUrl:"https://cards.scryfall.io/normal/front/b/7/b7387103-1df1-4fd0-9e91-1544509792c7.jpg?1785981659",producedMana:["B"]},enrichmentStatus:"ok"},{id:"demo-card-83",name:"Rogue's Passage",quantity:1,zone:"mainDeck",pageLowestPrice:1.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92b762dc2-jq4au-7jl3p-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Passagem do Ladino",enrichment:{name:"Rogue's Passage",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"4493b62b-f354-47ff-9dcf-cc6e29de77c6",imageUrl:"https://cards.scryfall.io/normal/front/4/4/4493b62b-f354-47ff-9dcf-cc6e29de77c6.jpg?1785497634",producedMana:["C"]},enrichmentStatus:"ok"},{id:"demo-card-84",name:"Hinterland Harbor",quantity:1,zone:"mainDeck",pageLowestPrice:3.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b135c63659-7h1ny-xhcqa-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Porto do Interior",enrichment:{name:"Hinterland Harbor",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"892451a1-5527-4857-84f8-62028d147489",imageUrl:"https://cards.scryfall.io/normal/front/8/9/892451a1-5527-4857-84f8-62028d147489.jpg?1783903199",producedMana:["G","U"]},enrichmentStatus:"ok"},{id:"demo-card-85",name:"Llanowar Wastes",quantity:1,zone:"mainDeck",pageLowestPrice:6.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd929bbb94b-a4dil-ofsw3-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Regi\xF5es Agrestes de Llanowar",enrichment:{name:"Llanowar Wastes",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"266316d3-3bbc-4283-aab8-69629855909f",imageUrl:"https://cards.scryfall.io/normal/front/2/6/266316d3-3bbc-4283-aab8-69629855909f.jpg?1783903726",producedMana:["B","C","G"]},enrichmentStatus:"ok"},{id:"demo-card-86",name:"Temple of Mystery",quantity:1,zone:"mainDeck",pageLowestPrice:.47,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92ce8451f-x25ms-6qwf5-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Templo do Mist\xE9rio",enrichment:{name:"Temple of Mystery",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"258077cf-edef-40fe-ab46-03c965ebe990",imageUrl:"https://cards.scryfall.io/normal/front/2/5/258077cf-edef-40fe-ab46-03c965ebe990.jpg?1783903715",producedMana:["G","U"]},enrichmentStatus:"ok"},{id:"demo-card-87",name:"Evolving Wilds",quantity:1,zone:"mainDeck",pageLowestPrice:.06,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b134dd0286-9az3v-w5ybi-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Terras em Desenvolvimento",enrichment:{name:"Evolving Wilds",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"c0318a48-30e4-4ef7-be3d-5e561c5ce428",imageUrl:"https://cards.scryfall.io/normal/front/c/0/c0318a48-30e4-4ef7-be3d-5e561c5ce428.jpg?1783903203",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-88",name:"Command Tower",quantity:1,zone:"mainDeck",pageLowestPrice:1.57,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90e1ecee6-mqrtn-i3tse-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Torre de Comando",enrichment:{name:"Command Tower",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"0548fb60-c843-4f8f-a029-6f10efc63a41",imageUrl:"https://cards.scryfall.io/normal/front/0/5/0548fb60-c843-4f8f-a029-6f10efc63a41.jpg?1783903206",producedMana:["B","G","R","U","W"]},enrichmentStatus:"ok"},{id:"demo-card-89",name:"Analyze the Pollen",quantity:1,zone:"maybeboard",pageLowestPrice:2.52,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480392/65a6ec043713c-l2pxs-gwyih-c30f2eb234aa0038a1a2f2d3f9ea5c9c.jpg",pageManaCostSymbols:["G"],pageNamePt:"Analisar o P\xF3len",enrichment:{name:"Analyze the Pollen",typeLine:"Sorcery",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"5563967f-09fd-4ccf-8892-4dd0c2544c98",imageUrl:"https://cards.scryfall.io/normal/front/5/5/5563967f-09fd-4ccf-8892-4dd0c2544c98.jpg?1783912872",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-90",name:"Elves of Deep Shadow",quantity:1,zone:"maybeboard",pageLowestPrice:19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/225/5f424367c7f30-lytngh-aeksl5-87f5dbd386107733b6e9c28afac2fd25.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos das Sombras Profundas",enrichment:{name:"Elves of Deep Shadow",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["B","G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6040ba5e-7042-4095-9000-89bcb8ce1ea6",imageUrl:"https://cards.scryfall.io/normal/front/6/0/6040ba5e-7042-4095-9000-89bcb8ce1ea6.jpg?1783940403",producedMana:["B"]},enrichmentStatus:"ok"},{id:"demo-card-91",name:"Turn the Earth",quantity:1,zone:"maybeboard",pageLowestPrice:.3,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479864/61378f0a0d10b-v8o5g-7rsa5-14673340061378f0a0d14a.jpg",pageManaCostSymbols:["G"],pageNamePt:"Revirar a Terra",enrichment:{name:"Turn the Earth",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"34076a93-9e8f-45d4-a1d7-31f40210a5b6",imageUrl:"https://cards.scryfall.io/normal/front/3/4/34076a93-9e8f-45d4-a1d7-31f40210a5b6.jpg?1783925569",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-92",name:"Autumn's Veil",quantity:1,zone:"maybeboard",pageLowestPrice:2.7,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/230/5f42436b49df5-o2ftwz-8vg0li-82aa4b0af34c2313a562076992e50aa3.jpg",pageManaCostSymbols:["G"],pageNamePt:"V\xE9u do Outono",enrichment:{name:"Autumn's Veil",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"b911fee0-c30b-4d68-a9e2-61c40ece68b0",imageUrl:"https://cards.scryfall.io/normal/front/b/9/b911fee0-c30b-4d68-a9e2-61c40ece68b0.jpg?1783941063",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-93",name:"Auroral Procession",quantity:1,zone:"maybeboard",pageLowestPrice:.4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480677/67dc631e7718c-e3mgl-vid1f-a9023aa77338fee36e1df9aa24ccc360.jpg",pageManaCostSymbols:["G","U"],pageNamePt:"Auroral Procession",enrichment:{name:"Auroral Procession",typeLine:"Instant",colorIdentity:["G","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"672f94ad-65d6-4c7d-925d-165ef264626f",imageUrl:"https://cards.scryfall.io/normal/front/6/7/672f94ad-65d6-4c7d-925d-165ef264626f.jpg?1783907327",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-94",name:"Urborg Elf",quantity:1,zone:"maybeboard",pageLowestPrice:.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/209/5f42435d76b8d-g7sy0w-gwry02-8613985ec49eb8f757ae6439e879bb2a.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Elfo de Urborg",enrichment:{name:"Urborg Elf",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["B","G","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"1d8521bf-d026-4d26-831e-a2f253307c93",imageUrl:"https://cards.scryfall.io/normal/front/1/d/1d8521bf-d026-4d26-831e-a2f253307c93.jpg?1783945338",producedMana:["B","G","U"]},enrichmentStatus:"ok"},{id:"demo-card-95",name:"Marvin, Murderous Mimic",quantity:1,zone:"maybeboard",pageLowestPrice:18.95,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480556/66e0798cc0f0c-by5mx-wh481-09903de95ca8edf872f080cad8185917.jpg",pageManaCostSymbols:["2"],pageNamePt:"Marvin, Murderous Mimic",enrichment:{name:"Marvin, Murderous Mimic",typeLine:"Legendary Artifact Creature \u2014 Toy",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"66898970-b99b-48f2-9240-68c301c95500",imageUrl:"https://cards.scryfall.io/normal/front/6/6/66898970-b99b-48f2-9240-68c301c95500.jpg?1783909431",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-96",name:"Lively Dirge",quantity:1,zone:"maybeboard",pageLowestPrice:16.71,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480447/6605ba84c92b4-x2dsq-ikoyx-8b7348065e7b65eeacb807363ff9592c.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"N\xEAnia Animada",enrichment:{name:"Lively Dirge",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"0c35a0d3-12f7-46f3-a6b3-02a490d45ca0",imageUrl:"https://cards.scryfall.io/normal/front/0/c/0c35a0d3-12f7-46f3-a6b3-02a490d45ca0.jpg?1783911831",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-97",name:"Ripples of Undeath",quantity:1,zone:"maybeboard",pageLowestPrice:34.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/66563cc94ae74-pj6na-swgxa-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"Ondula\xE7\xF5es de Morte-Vida",enrichment:{name:"Ripples of Undeath",typeLine:"Enchantment",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"a201d1bc-e3fe-4f59-bd48-3683996ac308",imageUrl:"https://cards.scryfall.io/normal/front/a/2/a201d1bc-e3fe-4f59-bd48-3683996ac308.jpg?1783911276",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-98",name:"Likeness Looter",quantity:1,zone:"maybeboard",pageLowestPrice:9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480293/64dfb3635755b-oi3ef-2x0i9-60163185064dfb363575a6.jpg",pageManaCostSymbols:["U","B"],pageNamePt:"Saqueador de Semblantes",enrichment:{name:"Likeness Looter",typeLine:"Creature \u2014 Faerie Shapeshifter",colorIdentity:["B","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"2957472a-825e-4904-b7e8-62bef1cb432d",imageUrl:"https://cards.scryfall.io/normal/front/2/9/2957472a-825e-4904-b7e8-62bef1cb432d.jpg?1783915070",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-99",name:"Fauna Shaman",quantity:1,zone:"maybeboard",pageLowestPrice:13.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480040/63656666720b6-6nsm9-bv5at-105385685163656666720fa.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Xam\xE3 da Fauna",enrichment:{name:"Fauna Shaman",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b8b906eb-3223-474c-9b74-eda2c280f9c5",imageUrl:"https://cards.scryfall.io/normal/front/b/8/b8b906eb-3223-474c-9b74-eda2c280f9c5.jpg?1783920047",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-100",name:"Bridgeworks Battle",quantity:1,zone:"maybeboard",pageLowestPrice:3.95,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/6650e0e290066-b7v4m-l21n5-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Batalha na Ponte Suspensa",enrichment:{name:"Bridgeworks Battle // Tanglespan Bridgeworks",typeLine:"Sorcery // Land",colorIdentity:["G"],cmc:3,layout:"modal_dfc",legalInCommander:!0,scryfallId:"ebef3db0-2b58-4581-a79c-fbca9a059e63",imageUrl:"https://cards.scryfall.io/normal/front/e/b/ebef3db0-2b58-4581-a79c-fbca9a059e63.jpg?1783911228",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-101",name:"Confounding Riddle",quantity:1,zone:"maybeboard",pageLowestPrice:.15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480326/653c004cb47c8-6mxya-91zwm-e3bebab5af4cf841773e957a08c286d6.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Charada Confusa",enrichment:{name:"Confounding Riddle",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"f2ae23db-c391-402c-9568-65447cada66e",imageUrl:"https://cards.scryfall.io/normal/front/f/2/f2ae23db-c391-402c-9568-65447cada66e.jpg?1783913798",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-102",name:"Thirst for Meaning",quantity:1,zone:"maybeboard",pageLowestPrice:.03,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480575/66e09c28c2f1b-6mvea-dojfr-ca65a4a3e1f73cfbe1a6ad85493969f1.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sede de Significado",enrichment:{name:"Thirst for Meaning",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"b91bd773-b36b-4a7a-a9e4-3a07cff90646",imageUrl:"https://cards.scryfall.io/normal/front/b/9/b91bd773-b36b-4a7a-a9e4-3a07cff90646.jpg?1783909622",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-103",name:"Dark Tutelage",quantity:1,zone:"maybeboard",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/230/5f42436b35eee-ym4etd-5u6plq-8613985ec49eb8f757ae6439e879bb2a.jpg",pageManaCostSymbols:["2","B"],pageNamePt:"Tutela Sombria",enrichment:{name:"Dark Tutelage",typeLine:"Enchantment",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9ec3dd9f-3969-4fd7-97f7-e9868eb19a64",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9ec3dd9f-3969-4fd7-97f7-e9868eb19a64.jpg?1783941817",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-104",name:"Silundi Vision",quantity:1,zone:"maybeboard",pageLowestPrice:4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479816/5f5657febce7f-l9whf-janc5-17443137605f5657febcec8.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Vis\xE3o de Silundi",enrichment:{name:"Silundi Vision // Silundi Isle",typeLine:"Instant // Land",colorIdentity:["U"],cmc:3,layout:"modal_dfc",legalInCommander:!0,scryfallId:"11568cdf-6148-494c-8b98-f5ca5797d775",imageUrl:"https://cards.scryfall.io/normal/front/1/1/11568cdf-6148-494c-8b98-f5ca5797d775.jpg?1783929393",producedMana:["U"]},enrichmentStatus:"ok"},{id:"demo-card-105",name:"Oakhame Adversary",quantity:1,zone:"maybeboard",pageLowestPrice:.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db21d9eefa-fq71c-r8ct3-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Advers\xE1rio de Carvalh\xE2ndia",enrichment:{name:"Oakhame Adversary",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"9fb4e77f-e189-4ad3-9fca-8da04289e396",imageUrl:"https://cards.scryfall.io/normal/front/9/f/9fb4e77f-e189-4ad3-9fca-8da04289e396.jpg?1783932606",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-106",name:"Gifts Ungiven",quantity:1,zone:"maybeboard",pageLowestPrice:20,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479945/62b1dfdcd6b95-4y1vu-q24yo-213157069562b1dfdcd6bde.jpg",pageManaCostSymbols:["3","U"],pageNamePt:"D\xE1diva Retirada",enrichment:{name:"Gifts Ungiven",typeLine:"Instant",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"cc950b6c-0346-4939-b36b-9f10a75f7a32",imageUrl:"https://cards.scryfall.io/normal/front/c/c/cc950b6c-0346-4939-b36b-9f10a75f7a32.jpg?1783921916",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-107",name:"Final Parting",quantity:1,zone:"maybeboard",pageLowestPrice:5.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480263/64bac362d6605-5ugzv-gurhi-134797155264bac362d664f.jpg",pageManaCostSymbols:["3","B","B"],pageNamePt:"Despedida Final",enrichment:{name:"Final Parting",typeLine:"Sorcery",colorIdentity:["B"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"94f24b7c-4952-4abc-aaba-22a529012468",imageUrl:"https://cards.scryfall.io/normal/front/9/4/94f24b7c-4952-4abc-aaba-22a529012468.jpg?1783915675",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-108",name:"Izoni, Thousand-Eyed",quantity:1,zone:"maybeboard",pageLowestPrice:.48,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480483/665a046b70729-iyz5a-ldofe-2d207dccf740160b346964cd929616a2.jpg",pageManaCostSymbols:["2","B","B","G","G"],pageNamePt:"Izoni dos Mil Olhos",enrichment:{name:"Izoni, Thousand-Eyed",typeLine:"Legendary Creature \u2014 Elf Shaman",colorIdentity:["B","G"],cmc:6,layout:"normal",legalInCommander:!0,scryfallId:"75955b0e-12d6-40ba-aab5-b7b7e2bde121",imageUrl:"https://cards.scryfall.io/normal/front/7/5/75955b0e-12d6-40ba-aab5-b7b7e2bde121.jpg?1783934132",producedMana:[]},enrichmentStatus:"ok"}];function fb(){return pb.map(e=>{let t=hs(e.name);return{...e,pageImageUrl:t,enrichment:e.enrichment&&{...e.enrichment,imageUrl:t}}})}var c4=600;function hb(){let[e,t]=(0,oa.useState)(()=>fb()),a=sb,[n,r]=(0,oa.useState)(),[l,o]=(0,oa.useState)(!1),[i,s]=(0,oa.useState)(),d=(0,oa.useRef)(0),u=(0,oa.useRef)();(0,oa.useEffect)(()=>()=>clearTimeout(u.current),[]);function c(){s(void 0)}function g(y,_){let x=eb(e,y,_);if(x.error){r({zone:_,message:x.error});return}r(void 0),c(),t(x.cards)}function h(y,_){c(),t(x=>tb(x,y,_))}function b(y,_){c(),t(x=>ab(x,y,_))}function v(y){c(),t(_=>nb(_,y))}function w(y,_,x){c(),t(C=>rb(C,y,_,x))}function p(){c(),t(y=>lb(y))}function m(y,_){d.current+=1;let x={id:`added-${Date.now()}-${d.current}`,name:y.nameSecondary??y.namePrimary,quantity:1,zone:"mainDeck",pageLowestPrice:void 0,pageImageUrl:void 0,pageManaCostSymbols:void 0,pageNamePt:void 0,enrichment:void 0,enrichmentStatus:"not-found"},C=Iu(x.name);C.status==="ok"&&(x.enrichment=C.card,x.enrichmentStatus="ok",x.pageManaCostSymbols=C.card.manaCost);let S=Jy(e,x,_,a.singleton);return S.kind!=="added"?(r({zone:_,message:S.message}),S.kind):(c(),r(void 0),t(S.cards),S.kind)}function f(){s(void 0),o(!0),u.current=setTimeout(()=>{o(!1),s("Deck salvo (simula\xE7\xE3o)")},c4)}return{cards:e,pageStatus:"ok",format:a,zoneError:n,saving:l,saveNotice:i,moveCard:g,setQuantity:h,setPrice:b,removeCard:v,reorderWithinGroup:w,clearCustomOrder:p,addCard:m,save:f}}var yb=L(A(),1);function Lu(e){return e==="comandante"||e==="comandanteParceiro"?"mainDeck":e}var u4=["sideboard","maybeboard"];function bb(){let[e,t]=(0,yb.useState)(()=>new Set(u4));function a(r){t(l=>{let o=new Set(l);return o.has(r)?o.delete(r):o.add(r),o})}function n(r){let l=Lu(r);t(o=>{if(!o.has(l))return o;let i=new Set(o);return i.delete(l),i})}return{collapsedZones:e,toggleZoneCollapsed:a,expandZoneOf:n}}var Ke=L(A(),1);function m4(e){return`${e.quantity} ${e.name}`}function vb(e){let t=new Map;for(let{name:a,quantity:n}of e){let r=a.trim().toLowerCase(),l=t.get(r);l?l.quantity+=n:t.set(r,{name:a.trim(),quantity:n})}return[...t.values()].map(m4).join(`
`)}var Du=new Set;function _b({rootRef:e,cards:t,filter:a,collapsedZones:n,groupingAxis:r,sortAxis:l,sortNameLanguage:o}){let[i,s]=(0,Ke.useState)(!1),[d,u]=(0,Ke.useState)(Du),c=(0,Ke.useRef)(void 0),g=(0,Ke.useCallback)(y=>{u(_=>{let x=new Set(_);return x.delete(y)||x.add(y),x})},[]),h=(0,Ke.useCallback)(()=>u(Du),[]),b=y=>{i||(c.current=y),s(!0),g(y)},v=(0,Ke.useCallback)(()=>{s(!1),u(Du)},[]);(0,Ke.useEffect)(()=>{if(c.current===void 0)return;let y=[...e.current?.querySelectorAll(".lmde-tab__deck-list [data-card-id]")??[]].find(x=>x.dataset.cardId===c.current);(i?y?.querySelector("input[type=checkbox]"):y)?.focus({preventScroll:!0}),i||(c.current=void 0)},[i,e]);let w=(0,Ke.useCallback)(y=>{y.key==="Escape"&&!y.defaultPrevented&&v()},[v]);(0,Ke.useEffect)(()=>{if(i)return document.addEventListener("keydown",w),()=>document.removeEventListener("keydown",w)},[i,w]);let p=(0,Ke.useMemo)(()=>i?{selectedIds:d,toggle:g}:void 0,[i,d,g]),m=i?Sh(t,r,l,o).filter(y=>d.has(y.id)):[],f=i?t.filter(y=>!d.has(y.id)&&!n.has(Lu(y.zone))&&Ur(y,a)):[];return{active:i,context:p,pick:b,toggle:g,isSelected:y=>d.has(y),onKeyDown:i?w:void 0,bar:{count:m.reduce((y,_)=>y+_.quantity,0),list:vb(m),onSelectAll:f.length>0?()=>u(y=>new Set([...y,...f.map(_=>_.id)])):void 0,onClear:h,onExit:v}}}var K=L(U(),1);function xb(){let{cards:e,format:t,zoneError:a,moveCard:n,setQuantity:r,setPrice:l,removeCard:o,reorderWithinGroup:i,clearCustomOrder:s,addCard:d,saving:u,saveNotice:c,save:g}=hb(),h="en",[b,v]=(0,Be.useState)("list"),[w,p]=(0,Be.useState)("type"),[m,f]=(0,Be.useState)("cmc"),[y,_]=(0,Be.useState)(aa),[x,C]=(0,Be.useState)(),{collapsedZones:S,toggleZoneCollapsed:D,expandZoneOf:E}=bb(),P=(0,Be.useRef)(null),T=_b({rootRef:P,cards:e,filter:y,collapsedZones:S,groupingAxis:w,sortAxis:m,sortNameLanguage:h}),{active:G,toggle:W}=T,[Ge,nt]=(0,Be.useState)(),we=(0,Be.useCallback)(()=>nt(void 0),[]),Nt=Sa(),[Fe,Q]=(0,Be.useState)(),Mt=(0,Be.useCallback)(X=>Q(X.id),[]),ke=(0,Be.useCallback)(()=>Q(void 0),[]),rt=Fe===void 0?void 0:e.find(X=>X.id===Fe),ia=dh(),sa=mh(),Le=(0,Be.useRef)(!1),Bn=(0,Be.useCallback)((X,ie,La)=>{Le.current||(Nt&&G?W(X.id):nt({card:X,x:ie,y:La}))},[Nt,G,W]),Ze=Ah(e,t),Pt=Ey(e,t,Ze),H=zy({rootRef:P,cards:e,filter:y,setFilter:_,expandZoneOf:E}),{budget:on,legality:lt}=Ze,da=e.some(X=>X.customOrder!==void 0);function Rt(X){Le.current=!0,sa.onDragStart(),C(X.active.data.current?.card)}function Ht(X,ie){n(X,ie),E(ie)}function Ia(X){if(Le.current=!1,C(void 0),sa.wasHold(X)){T.pick(String(X.active.id));return}let ie=Ih(X,e,w,m,h,Kl(X.active.rect?.current?.translated,X.over?.rect,su(b)));ie.kind==="move"?(Ht(ie.cardId,ie.toZone),ie.place&&i(ie.place.groupingAxis,ie.place.groupKey,ie.place.orderedCardIds)):ie.kind==="reorder"&&i(ie.groupingAxis,ie.groupKey,ie.orderedCardIds)}return(0,K.jsx)(au.Provider,{value:T.context,children:(0,K.jsxs)("div",{className:`lmde-tab${T.active?" lmde-tab--selecting":""}`,ref:P,onKeyDown:T.onKeyDown,children:[(0,K.jsxs)("header",{className:"lmde-tab__header",children:[(0,K.jsx)("h1",{className:"lmde-tab__wordmark",children:"Deckbuilder Enhancer"}),(0,K.jsx)("span",{className:"lmde-demo__badge",children:"Live Demo"})]}),(0,K.jsxs)("div",{className:"lmde-deckbar",children:[(0,K.jsxs)("div",{className:"lmde-deckbar__title",children:[(0,K.jsx)("span",{className:"lmde-deckbar__name",children:"Deck de demonstra\xE7\xE3o"}),(0,K.jsx)("span",{className:"lmde-deckbar__format",children:t.label})]}),(0,K.jsxs)("div",{className:"lmde-deckbar__checks",children:[(0,K.jsx)(Ry,{budget:Ze.budget,value:Ze.value}),(0,K.jsx)(Ty,{check:Pt,legality:lt,format:t,cards:e,nameLanguage:h,totals:Ze,onShowCard:H})]}),(0,K.jsx)(Ay,{saving:u,savedMessage:c,title:"Simula salvar este deck (a demonstra\xE7\xE3o n\xE3o grava nada)",onSave:g})]}),(0,K.jsxs)("div",{className:"lmde-tab__body",children:[(0,K.jsx)(Sy,{filter:y,onFilterChange:_,viewMode:b,onViewModeChange:v,groupingAxis:w,onGroupingAxisChange:p,sortAxis:m,onSortAxisChange:X=>{da&&s(),f(X)},customOrder:da,search:(0,K.jsx)(Yy,{onAdd:(X,ie)=>{let La=d(X,ie);return La==="added"&&E(ie),La},search:mb,deckCards:e,lookupCards:gb})}),(0,K.jsxs)(th,{sensors:ia,collisionDetection:rh,onDragStart:Rt,onDragMove:sa.onDragMove,onDragEnd:Ia,onDragCancel:()=>{Le.current=!1,C(void 0)},children:[(0,K.jsx)(fy,{cards:e,zoneError:a,illegalCardIds:lt.illegalCardIds,isDeckOverBudget:on?.isOverCap??!1,viewMode:b,groupingAxis:w,sortAxis:m,sortNameLanguage:h,nameLanguage:h,filter:y,onFilterChange:_,collapsedZones:S,hasCommander:t.cardCountCap!==void 0,onToggleCollapse:D,onQuantityChange:r,onRemoveCard:o,onPriceChange:l,onCardContextMenu:Bn,onCardTap:Nt?Mt:void 0}),(0,K.jsx)(oh,{}),(0,K.jsx)(nh,{dropAnimation:null,children:x&&(b!=="list"?(0,K.jsx)(ns,{card:x,nameLanguage:h,variant:du(b),dragOverlay:!0,className:"lmde-drag-overlay"}):(0,K.jsx)(as,{card:x,nameLanguage:h,dragOverlay:!0,className:"lmde-drag-overlay"}))})]}),T.active&&(0,K.jsx)(Uy,{...T.bar,copyText:Yi})]}),Ge&&(0,K.jsx)($h,{card:Ge.card,x:Ge.x,y:Ge.y,nameLanguage:h,onMove:Ht,onRemove:o,onQuantityChange:r,onSelect:T.pick,selected:T.isSelected(Ge.card.id),onClose:we}),rt&&(0,K.jsx)(jy,{card:rt,nameLanguage:h,onMove:Ht,onRemove:o,onQuantityChange:r,onSelect:T.pick,selected:T.isSelected(rt.id),onClose:ke})]})})}var wb=`/*\r
  Design system for the Commander 500 deckbuilder.\r
\r
  Concept: native to LigaMagic, branded LigaMagic Deckbuilder Enhancer (ligamagic-visual-identity).\r
  The deckbuilder renders on LigaMagic's own deck page and hands off to its\r
  editor to save, so it speaks the site's visual language: a white canvas,\r
  light gray surfaces and hairlines, near-black text, LigaMagic's orange as\r
  the primary accent, its green for positive status and its red for errors,\r
  in Open Sans. Only values are matched (colors, the font family name,\r
  radii, sizes); no LigaMagic stylesheet, logo or icon is used, and the\r
  header carries LigaMagic Deckbuilder Enhancer's own name and mark.\r
\r
  Two signature elements carry over from the earlier "Night Ledger"\r
  identity: the ledger tape (budget, count and legality, now fused into the\r
  deck bar with the deck's name and the view controls) and a colored left-edge rail on every card carrying its\r
  color identity. Mana colors are now their own hues, decoupled from the\r
  status colors, so a red or green rail never reads as a warning.\r
\r
  Contrast floor (tested by src/ui/contrast.test.ts): text 4.5:1 against\r
  every surface it sits on; large text and non-text marks 3:1. LigaMagic's\r
  exact orange (#ff5a00) is 3.13:1 against white, so it is used for the\r
  header bar, large text and non-text accents, and a darker shade of the\r
  same hue (--lmde-primary-strong) for small text and small-label buttons.\r
*/\r
\r
:host,\r
:root,\r
* {\r
  box-sizing: border-box;\r
}\r
\r
:host,\r
:root {\r
  --lmde-text: #212529;\r
  /* LigaMagic's #6c757d, darkened slightly so it holds 4.5:1 on --lmde-bg-raised. */\r
  --lmde-text-soft: #5f666d;\r
  --lmde-bg: #ffffff;\r
  --lmde-bg-raised: #f7f7f7;\r
  --lmde-bg-hover: #f0f0f0;\r
  --lmde-line: #dee2e6;\r
  /* Input and secondary-button borders, as on LigaMagic's own forms. */\r
  --lmde-line-strong: #ced4da;\r
  /* First-load placeholders (DeckSkeleton) and the shine that sweeps them. */\r
  --lmde-skeleton: #eceef0;\r
  --lmde-skeleton-shine: #f8f9fa;\r
\r
  /* LigaMagic orange. --lmde-primary is the exact site color (header bar,\r
     focus rings, active indicators); --lmde-primary-strong and its hover\r
     carry small white labels at >=4.5:1. */\r
  --lmde-primary: #ff5a00;\r
  --lmde-primary-strong: #c74600;\r
  --lmde-primary-hover: #b84100;\r
  /* A selected card's row (selection mode). */\r
  --lmde-selected-bg: #fff1e8;\r
  --lmde-focus-ring: 0 0 0 0.2rem rgba(255, 90, 0, 0.35);\r
\r
  /* Status: LigaMagic's green and red. Text uses the darker green; the\r
     brighter green (LigaMagic's #22b14c, nudged darker to reach 3:1 on white) is for non-text fills such as gauge arcs and dots. Red is\r
     Bootstrap's darker danger shade so it holds 4.5:1 on --lmde-bg-raised. */\r
  --lmde-status-good: #137430;\r
  --lmde-status-good-fill: #1a9641;\r
  --lmde-status-bad: #c82333;\r
  --lmde-status-warn: #b07800;\r
  --lmde-status-good-soft: rgba(34, 177, 76, 0.12);\r
  --lmde-status-bad-soft: rgba(220, 53, 69, 0.1);\r
\r
  /*\r
    Mana-identity colors for rails and the "Cor" chart, tuned for a white\r
    canvas and validated with the dataviz skill's palette validator in chart\r
    order (C, W, U, B, R, G, multicolor, lands): every hue >=3:1 against\r
    white, adjacent pairs >=15 \u0394E for normal vision and >=8 under color-\r
    vision deficiencies. Colorless is a deliberate gray (it means "no\r
    color"); the chart's text labels carry its identity.\r
  */\r
  --lmde-mana-c: #6c707a;\r
  --lmde-mana-w: #b2843a;\r
  --lmde-mana-u: #3383d8;\r
  --lmde-mana-b: #66417e;\r
  --lmde-mana-r: #c33b27;\r
  --lmde-mana-g: #16907f;\r
  --lmde-mana-gold: #9c8400;\r
  /* Terrenos (deck-analytics's dedicated land bucket). */\r
  --lmde-mana-land: #924a18;\r
  /* The mana curve split into permanents and spells (no color meaning). */\r
  --lmde-chart-permanent: #4a6178;\r
  --lmde-chart-spell: #c2571a;\r
\r
  /* Card prices: near-black like LigaMagic's own price columns, so the\r
     orange stays reserved for actions and the over-budget red stands out. */\r
  --lmde-price: #212529;\r
\r
  --lmde-radius: 0.25rem;\r
  --lmde-radius-card: 8px;\r
  --lmde-shadow-menu: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);\r
\r
  /* LigaMagic's typeface. The page already loads it; @font-face rules from\r
     the document apply inside the shadow tree, so the extension never\r
     fetches it. The system stack is the fallback. */\r
  --lmde-font-body: "Open Sans", -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;\r
\r
  /* Approximate rendered height of the sticky deck bar (.lmde-deckbar),\r
     used to offset the sticky side column so it clears the bar. */\r
  --lmde-bar-height: 64px;\r
  /* One height for every control in the deck bar and toolbar: search,\r
     filter, selects, toggles and "Salvar". */\r
  --lmde-control-height: 32px;\r
\r
  color-scheme: light;\r
}\r
\r
/* ---------- Card rows (deck-organizer / card-visual-view, List mode) ---------- */\r
\r
.lmde-card {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  padding: 6px 8px;\r
  border-radius: 0;\r
  background: var(--lmde-bg);\r
  margin-bottom: 0;\r
  cursor: grab;\r
  border: none;\r
  border-bottom: 1px solid var(--lmde-bg-hover);\r
  font-size: 14px;\r
  /* Without these, a pointer-down-and-move on the row starts the browser's\r
     native text/drag selection instead of dnd-kit's drag gesture. A finger\r
     still scrolls the page from on top of a card (touch-action), and lifts\r
     it only after a long press (ui/dnd-sensors.ts), without the browser's\r
     own long-press callout. */\r
  user-select: none;\r
  -webkit-user-select: none;\r
  -webkit-touch-callout: none;\r
  touch-action: manipulation;\r
}\r
\r
.lmde-card:hover {\r
  background: var(--lmde-bg-raised);\r
}\r
\r
/*\r
  Fully hidden rather than faded (zone-header-and-reorder-preview): the\r
  floating DragOverlay ghost is now the only visible representation of a\r
  card being carried, so the original doesn't linger as a second copy while\r
  its neighbors shift to open a gap at its current hover position. Kept in\r
  the layout (not display: none) so those neighbors' shift is measured\r
  against a stable set of item sizes.\r
*/\r
.lmde-card--dragging {\r
  opacity: 0;\r
  pointer-events: none;\r
}\r
\r
/*\r
  The DragOverlay clone (deck-organizer's drag visual feedback): a\r
  semi-transparent card that follows the pointer, reading as "lifted" off\r
  the list via a slight scale-up and shadow, distinct from the dimmed\r
  in-place original (.lmde-card--dragging) it floats above.\r
*/\r
.lmde-drag-overlay {\r
  opacity: 0.85;\r
  cursor: grabbing;\r
  box-shadow: var(--lmde-shadow-menu);\r
  border: 1px solid var(--lmde-line);\r
  transform: scale(1.03);\r
}\r
\r
/*\r
  The card's quantity, left of its name (Moxfield-style): plain text until\r
  the row is hovered or the field focused, when it shows as a box to type in.\r
*/\r
.lmde-qty {\r
  box-sizing: border-box;\r
  width: 2.4em;\r
  height: 24px;\r
  flex-shrink: 0;\r
  padding: 0 4px;\r
  border: 1px solid transparent;\r
  border-radius: var(--lmde-radius);\r
  background: transparent;\r
  color: var(--lmde-text);\r
  font-family: var(--lmde-font-body);\r
  font-size: 14px;\r
  font-variant-numeric: tabular-nums;\r
  text-align: right;\r
  cursor: text;\r
  transition: border-color 0.1s ease, background 0.1s ease;\r
}\r
\r
.lmde-qty--static {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: flex-end;\r
  cursor: inherit;\r
}\r
\r
.lmde-card:hover .lmde-qty:not(.lmde-qty--static),\r
.lmde-tile:hover .lmde-qty:not(.lmde-qty--static),\r
.lmde-qty:hover:not(.lmde-qty--static) {\r
  border-color: var(--lmde-line-strong);\r
  background: var(--lmde-bg);\r
}\r
\r
.lmde-tab .lmde-qty:focus-visible,\r
.lmde-tab .lmde-qty:focus {\r
  outline: none;\r
  border-color: var(--lmde-primary);\r
  background: var(--lmde-bg);\r
  box-shadow: var(--lmde-focus-ring);\r
}\r
\r
.lmde-card__name {\r
  flex: 1;\r
  min-width: 0;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
  font-size: 14px;\r
}\r
\r
.lmde-mana-cost {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 2px;\r
  flex-shrink: 0;\r
}\r
\r
.lmde-mana-cost__icon {\r
  width: 14px;\r
  height: 14px;\r
  border-radius: 50%;\r
}\r
\r
/* Separates per-face cost groups (double-faced/split/adventure cards) \u2014 the\r
   same "//" LigaMagic's and Scryfall's own names for these cards already use. */\r
.lmde-mana-cost__divider {\r
  font-family: var(--lmde-font-body);\r
  font-variant-numeric: tabular-nums;\r
  font-size: 11px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-card__price {\r
  font-family: var(--lmde-font-body);\r
  font-variant-numeric: tabular-nums;\r
  font-size: 13px;\r
  color: var(--lmde-price);\r
  cursor: pointer;\r
  flex-shrink: 0;\r
}\r
\r
.lmde-price-input {\r
  font-family: var(--lmde-font-body);\r
  font-variant-numeric: tabular-nums;\r
  font-size: 13px;\r
  width: 4.6em;\r
  padding: 2px 4px;\r
  text-align: right;\r
  color: var(--lmde-text);\r
  background: var(--lmde-bg);\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius);\r
  cursor: text;\r
  flex-shrink: 0;\r
}\r
\r
/*\r
  Every number input in the deck view (quantity stepper, price editor) uses\r
  its own +/- buttons or typing, not the browser's native spin arrows \u2014 those\r
  arrows also silently ate into each field's fixed width, which is why a\r
  basic land's 2-digit-or-more quantity used to clip.\r
*/\r
input[type="number"]::-webkit-outer-spin-button,\r
input[type="number"]::-webkit-inner-spin-button {\r
  -webkit-appearance: none;\r
  margin: 0;\r
}\r
\r
input[type="number"] {\r
  -moz-appearance: textfield;\r
  appearance: textfield;\r
}\r
\r
.lmde-card__price--unknown {\r
  color: var(--lmde-status-bad);\r
  font-style: italic;\r
}\r
\r
.lmde-card__price--over-budget {\r
  color: var(--lmde-status-bad);\r
  font-weight: 600;\r
  text-decoration: underline;\r
  text-decoration-style: dotted;\r
  text-underline-offset: 2px;\r
}\r
\r
.lmde-card__badge {\r
  width: 6px;\r
  height: 6px;\r
  border-radius: 50%;\r
  flex-shrink: 0;\r
}\r
\r
.lmde-card__badge--illegal {\r
  background: var(--lmde-status-bad);\r
}\r
\r
/*\r
  Card menu button "\u22EE" (deck-organizer): always visible on every row and\r
  tile, at the row's right end; it opens the same menu as a right-click. It\r
  stops pointerdown itself, so pressing it never starts a drag.\r
*/\r
.lmde-card__menu {\r
  flex-shrink: 0;\r
  width: 20px;\r
  height: 20px;\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  border: none;\r
  border-radius: 50%;\r
  background: transparent;\r
  color: var(--lmde-text-soft);\r
  font-size: 16px;\r
  font-weight: 700;\r
  line-height: 1;\r
  cursor: pointer;\r
  transition: background 0.1s ease, color 0.1s ease;\r
}\r
\r
.lmde-card__menu:hover,\r
.lmde-card__menu:focus-visible {\r
  background: var(--lmde-bg-hover);\r
  color: var(--lmde-text);\r
}\r
\r
/*\r
  List-mode artwork hover preview (card-visual-view): a floating artwork\r
  card near the pointer, offset right and vertically centered on it so it\r
  never sits directly under the cursor. Reuses the tile art's own\r
  img/placeholder classes for a consistent look with Visual view.\r
*/\r
.lmde-hover-preview {\r
  position: fixed;\r
  width: 312px;\r
  height: 445px;\r
  transform: translate(16px, -50%);\r
  border-radius: 8px;\r
  overflow: hidden;\r
  border: 1px solid var(--lmde-line);\r
  background: var(--lmde-bg);\r
  box-shadow: var(--lmde-shadow-menu);\r
  pointer-events: none;\r
  z-index: 2000;\r
}\r
\r
/* ---------- Visual view (card-visual-view) ---------- */\r
\r
.lmde-tile {\r
  display: flex;\r
  flex-direction: column;\r
  width: 210px;\r
  border-radius: 8px;\r
  cursor: grab;\r
  /* See .lmde-card: scrolls under a finger, lifts on a long press. */\r
  user-select: none;\r
  -webkit-user-select: none;\r
  -webkit-touch-callout: none;\r
  touch-action: manipulation;\r
}\r
\r
/* See .lmde-card--dragging's comment \u2014 same reasoning, List/Visual parity. */\r
.lmde-tile--dragging {\r
  opacity: 0;\r
  pointer-events: none;\r
}\r
\r
.lmde-tile__art {\r
  position: relative;\r
  width: 210px;\r
  height: 294px;\r
  border-radius: var(--lmde-radius-card);\r
  overflow: hidden;\r
  border: 1px solid var(--lmde-line);\r
  background: var(--lmde-bg-raised);\r
}\r
\r
.lmde-tile__img {\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  display: block;\r
}\r
\r
.lmde-tile__placeholder {\r
  width: 100%;\r
  height: 100%;\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  text-align: center;\r
  padding: 10px;\r
  font-size: 14px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-tile__placeholder--unresolved {\r
  font-style: italic;\r
  color: var(--lmde-status-bad);\r
}\r
\r
.lmde-tile__menu {\r
  position: absolute;\r
  top: 6px;\r
  right: 6px;\r
  width: 18px;\r
  height: 18px;\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  border: none;\r
  border-radius: 50%;\r
  background: rgba(255, 255, 255, 0.92);\r
  color: var(--lmde-text);\r
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);\r
  font-size: 16px;\r
  font-weight: 700;\r
  line-height: 1;\r
  cursor: pointer;\r
  transition: background 0.1s ease, color 0.1s ease;\r
}\r
\r
.lmde-tile__menu:hover,\r
.lmde-tile__menu:focus-visible {\r
  background: #ffffff;\r
}\r
\r
.lmde-tile__footer {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 6px;\r
  padding: 2px 2px 0;\r
}\r
\r
.lmde-tile__price {\r
  font-family: var(--lmde-font-body);\r
  font-variant-numeric: tabular-nums;\r
  font-size: 13px;\r
  color: var(--lmde-price);\r
  cursor: pointer;\r
}\r
\r
.lmde-tile-grid {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 10px;\r
  padding: 4px 2px;\r
}\r
\r
/* ---------- Stacks and compact grid (Moxfield's views) ---------- */\r
\r
/*\r
  The artwork of a stacked or compact card: a card's proportions (63:88)\r
  at the view's width, with no quantity or price footer below it.\r
*/\r
.lmde-tile--compact {\r
  --lmde-tile-w: 126px;\r
}\r
\r
.lmde-tile--stack {\r
  --lmde-tile-w: 170px;\r
}\r
\r
.lmde-tile--stack,\r
.lmde-tile--compact {\r
  width: var(--lmde-tile-w);\r
}\r
\r
.lmde-tile--stack .lmde-tile__art,\r
.lmde-tile--compact .lmde-tile__art {\r
  width: var(--lmde-tile-w);\r
  height: calc(var(--lmde-tile-w) * 88 / 63);\r
}\r
\r
.lmde-tile-grid--compact {\r
  gap: 6px;\r
}\r
\r
/* Their quantity, on the artwork's top-left corner (the menu is top-right). */\r
.lmde-tile__qty-badge {\r
  position: absolute;\r
  top: 5px;\r
  left: 5px;\r
  z-index: 1;\r
  padding: 1px 6px;\r
  border-radius: 999px;\r
  background: rgba(33, 37, 41, 0.85);\r
  color: #ffffff;\r
  font-size: 12px;\r
  font-weight: 700;\r
  line-height: 18px;\r
  font-variant-numeric: tabular-nums;\r
  pointer-events: none;\r
}\r
\r
/* Illegal in the deck's format: a red frame (there is no row to mark). */\r
.lmde-tile--illegal .lmde-tile__art {\r
  border: 2px solid var(--lmde-status-bad);\r
}\r
\r
.lmde-tile--stack .lmde-card__badge--illegal,\r
.lmde-tile--compact .lmde-card__badge--illegal {\r
  display: none;\r
}\r
\r
/*\r
  Stacks: each group is a column whose cards overlap, so only each card's\r
  name bar shows, and the last card shows whole. The pointer on a card\r
  frames it, and the side column's preview shows it.\r
*/\r
.lmde-zone__dropzone--stacks {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: flex-start;\r
  gap: 16px 14px;\r
}\r
\r
.lmde-zone__dropzone--stacks .lmde-group {\r
  width: 170px;\r
}\r
\r
.lmde-zone__dropzone--stacks .lmde-group__label {\r
  white-space: nowrap;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
}\r
\r
.lmde-stack {\r
  /* The part of each card left in view: its name bar. */\r
  --lmde-stack-strip: 30px;\r
  display: flex;\r
  flex-direction: column;\r
  padding: 4px 0;\r
}\r
\r
.lmde-stack > .lmde-tile + .lmde-tile {\r
  margin-top: calc(var(--lmde-stack-strip) - var(--lmde-tile-w) * 88 / 63);\r
}\r
\r
.lmde-stack > .lmde-tile:hover .lmde-tile__art {\r
  box-shadow: 0 0 0 2px var(--lmde-primary);\r
}\r
\r
/*\r
  A click on a stacked card brings it to the front, whole; a press anywhere\r
  else sends it back (DeckColumns). The pointer on a card only frames it and\r
  shows it in the side column's preview.\r
*/\r
.lmde-stack > .lmde-tile {\r
  position: relative;\r
}\r
\r
.lmde-stack > .lmde-tile--pinned {\r
  z-index: 2;\r
}\r
\r
.lmde-stack > .lmde-tile--pinned .lmde-tile__art {\r
  box-shadow: 0 0 0 2px var(--lmde-primary);\r
}\r
\r
/* The quantity, on the name bar's left edge, half outside the card. A\r
   single copy's shows only on the card under the pointer or in front. */\r
.lmde-tile__qty-badge--side {\r
  top: 5px;\r
  left: -7px;\r
  min-width: 20px;\r
  padding: 1px 5px;\r
  border-radius: 5px;\r
  background: #212529;\r
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.85);\r
  text-align: center;\r
  box-sizing: border-box;\r
}\r
\r
.lmde-tile--stack .lmde-tile__qty-badge--single {\r
  display: none;\r
}\r
\r
.lmde-tile--stack:hover .lmde-tile__qty-badge--single,\r
.lmde-tile--stack.lmde-tile--pinned .lmde-tile__qty-badge--single {\r
  display: block;\r
}\r
\r
/* A card's "\u22EE" would cover the mana cost on its name bar: with a mouse it\r
   shows on the card under the pointer or in front (or focused); a touch\r
   screen keeps it. */\r
@media (hover: hover) {\r
  .lmde-tile--stack .lmde-tile__menu {\r
    opacity: 0;\r
  }\r
\r
  .lmde-tile--stack:hover .lmde-tile__menu,\r
  .lmde-tile--stack.lmde-tile--pinned .lmde-tile__menu,\r
  .lmde-tile--stack .lmde-tile__menu:focus-visible {\r
    opacity: 1;\r
  }\r
}\r
\r
/* ---------- Zones (deck-organizer) ---------- */\r
\r
.lmde-zone {\r
  border-bottom: 1px solid var(--lmde-line);\r
}\r
\r
/*\r
  Three fixed regions (zone-header-and-reorder-preview), the same in every\r
  zone regardless of which controls it has: title+count on the left, the\r
  name filter centered (empty track for zones without one), and the\r
  collapse toggle anchored to the right \u2014 via explicit grid-column\r
  assignment on each region below, not DOM order, so a zone with no filter\r
  still puts the toggle in exactly the same corner as one that has it.\r
*/\r
.lmde-zone__header {\r
  display: grid;\r
  grid-template-columns: 1fr auto 1fr;\r
  align-items: center;\r
  gap: 6px;\r
  padding: 10px 14px 8px;\r
  margin-bottom: 4px;\r
  border-bottom: 1px solid var(--lmde-line);\r
  font-family: var(--lmde-font-body);\r
  font-size: 16px;\r
  font-weight: 700;\r
  color: var(--lmde-text);\r
}\r
\r
.lmde-zone__title {\r
  grid-column: 1;\r
  grid-row: 1;\r
  display: flex;\r
  align-items: baseline;\r
  gap: 6px;\r
  min-width: 0;\r
}\r
\r
.lmde-zone__count {\r
  font-family: var(--lmde-font-body);\r
  font-variant-numeric: tabular-nums;\r
  font-size: 12px;\r
  color: var(--lmde-text-soft);\r
  font-weight: 400;\r
}\r
\r
/*\r
  The whole header is the collapse toggle (a <button>): it reads as one\r
  control, with a faint hover tint, a pointer, and on the right a chevron\r
  in a ring that turns orange on hover.\r
*/\r
.lmde-zone__header--toggle {\r
  width: 100%;\r
  margin: 0 0 4px;\r
  border: none;\r
  border-bottom: 1px solid var(--lmde-line);\r
  background: transparent;\r
  text-align: left;\r
  cursor: pointer;\r
  transition: background 0.15s ease;\r
}\r
\r
.lmde-zone__header--toggle:hover {\r
  background: var(--lmde-bg-raised);\r
}\r
\r
.lmde-tab .lmde-zone__header--toggle:focus-visible {\r
  outline: none;\r
  box-shadow: inset var(--lmde-focus-ring);\r
}\r
\r
.lmde-zone__toggle {\r
  grid-column: 3;\r
  grid-row: 1;\r
  justify-self: end;\r
  display: inline-flex;\r
  align-items: center;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-zone__chevron {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  width: 26px;\r
  height: 26px;\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: 50%;\r
  background: var(--lmde-bg);\r
  transition:\r
    border-color 0.15s ease,\r
    color 0.15s ease;\r
}\r
\r
.lmde-zone__chevron-icon {\r
  transition: transform 0.2s ease;\r
}\r
\r
.lmde-zone__chevron-icon--collapsed {\r
  transform: rotate(-90deg);\r
}\r
\r
.lmde-zone__header--toggle:hover .lmde-zone__toggle,\r
.lmde-zone__header--toggle:focus-visible .lmde-zone__toggle {\r
  color: var(--lmde-primary-strong);\r
}\r
\r
.lmde-zone__header--toggle:hover .lmde-zone__chevron,\r
.lmde-zone__header--toggle:focus-visible .lmde-zone__chevron {\r
  border-color: var(--lmde-primary-strong);\r
}\r
\r
/* Collapsed: just the header, without the rule that separates it from cards. */\r
.lmde-zone--collapsed .lmde-zone__header--toggle,\r
.lmde-zone--collapsed > .lmde-zone__header {\r
  margin-bottom: 0;\r
  border-bottom-color: transparent;\r
}\r
\r
/* A card dragged over a collapsed zone: the whole card lights up, as a drop there moves the card in. */\r
.lmde-zone--drop-active .lmde-zone__header--toggle {\r
  background: rgba(255, 90, 0, 0.08);\r
}\r
\r
.lmde-tab__deck-list .lmde-zone--drop-active {\r
  border-color: var(--lmde-primary);\r
}\r
\r
.lmde-zone__dropzone {\r
  min-height: 28px;\r
  padding: 0 8px 8px;\r
  border-radius: var(--lmde-radius);\r
  transition: background 0.15s ease;\r
}\r
\r
.lmde-zone__dropzone--active {\r
  background: rgba(255, 90, 0, 0.08);\r
}\r
\r
/* Shown inside an open zone that holds no cards. */\r
.lmde-zone__empty {\r
  column-span: all;\r
  margin: 4px 0 0;\r
  padding: 16px 12px;\r
  border: 1px dashed var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius);\r
  color: var(--lmde-text-soft);\r
  font-size: 13px;\r
  text-align: center;\r
}\r
\r
.lmde-zone__empty-hint {\r
  display: block;\r
  margin-top: 2px;\r
  font-size: 12px;\r
  opacity: 0.8;\r
}\r
\r
/*\r
  List view (Moxfield-style): the groups flow through as many ~300px\r
  columns as the card is wide, balanced, so the whole width is used. A\r
  long group continues into the next column rather than leaving the rest\r
  of the card empty; a group title never ends a column, and a row is never\r
  split.\r
*/\r
.lmde-zone__dropzone--columns {\r
  column-width: 300px;\r
  column-gap: 24px;\r
  column-fill: balance;\r
}\r
\r
.lmde-zone__dropzone--columns .lmde-group {\r
  margin-bottom: 12px;\r
}\r
\r
.lmde-zone__dropzone--columns .lmde-group__label {\r
  break-after: avoid-column;\r
  break-inside: avoid-column;\r
}\r
\r
.lmde-zone__dropzone--columns .lmde-card {\r
  break-inside: avoid-column;\r
}\r
\r
/* Comandante or Comandante Parceiro as a group inside Main Deck: its own drop target. */\r
.lmde-group--lead {\r
  border-radius: var(--lmde-radius);\r
  transition: background 0.15s ease;\r
}\r
\r
/* An empty Comandante slot in a commander format. */\r
.lmde-group__empty {\r
  margin: 4px 0 8px;\r
  padding: 10px 12px;\r
  border: 1px dashed var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius);\r
  color: var(--lmde-text-soft);\r
  font-size: 13px;\r
  text-align: center;\r
}\r
\r
.lmde-group--active {\r
  background: rgba(255, 90, 0, 0.08);\r
}\r
\r
/* Mid-drag, the pointer is on a card of another group in the dragged card's\r
   own zone: a drop there changes nothing (a card's group comes from the\r
   card), so the group is greyed with a note beside its title. */\r
.lmde-group--blocked {\r
  background: var(--lmde-bg-raised);\r
  outline: 1px dashed var(--lmde-line-strong);\r
  outline-offset: -1px;\r
}\r
\r
.lmde-group--blocked .lmde-group__cards,\r
.lmde-group--blocked .lmde-tile-grid {\r
  opacity: 0.55;\r
}\r
\r
/* The slot a card from another zone opens in its own group there, where\r
   the drop will put it: the same empty space a reorder within a group\r
   leaves, one row (or one tile) tall. */\r
/*\r
  Where a card dragged in from another zone will land: an orange line on the\r
  edge of the card under the pointer (above or below a row, left or right\r
  of a tile). Drawn over the card, without moving anything, so the card\r
  stays under the pointer.\r
*/\r
.lmde-insert-mark {\r
  position: relative;\r
}\r
\r
.lmde-insert-mark::before {\r
  content: "";\r
  position: absolute;\r
  z-index: 2;\r
  border-radius: 2px;\r
  background: var(--lmde-primary);\r
  pointer-events: none;\r
}\r
\r
.lmde-card.lmde-insert-mark::before {\r
  left: 0;\r
  right: 0;\r
  height: 3px;\r
}\r
\r
.lmde-card.lmde-insert-mark--before::before {\r
  top: -2px;\r
}\r
\r
.lmde-card.lmde-insert-mark--after::before {\r
  bottom: -2px;\r
}\r
\r
.lmde-tile.lmde-insert-mark::before {\r
  top: 0;\r
  bottom: 0;\r
  width: 3px;\r
}\r
\r
.lmde-tile.lmde-insert-mark--before::before {\r
  left: -6px;\r
}\r
\r
.lmde-tile.lmde-insert-mark--after::before {\r
  right: -6px;\r
}\r
\r
/* In a stack, a line across the column: above the card's name bar, or\r
   where the next card's name bar starts (under the last card, below it). */\r
.lmde-stack > .lmde-tile.lmde-insert-mark::before {\r
  left: 0;\r
  right: 0;\r
  width: auto;\r
  height: 3px;\r
  bottom: auto;\r
}\r
\r
.lmde-stack > .lmde-tile.lmde-insert-mark--before::before {\r
  top: -3px;\r
}\r
\r
.lmde-stack > .lmde-tile.lmde-insert-mark--after::before {\r
  top: calc(var(--lmde-stack-strip) - 1px);\r
}\r
\r
.lmde-stack > .lmde-tile:last-child.lmde-insert-mark--after::before {\r
  top: auto;\r
  bottom: -4px;\r
}\r
\r
.lmde-group__hint {\r
  margin-left: 8px;\r
  font-size: 12px;\r
  font-weight: 400;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-zone__dropzone--visual .lmde-group {\r
  margin-bottom: 8px;\r
}\r
\r
.lmde-zone__error {\r
  margin: 0 14px 8px;\r
  padding: 6px 8px;\r
  border-radius: var(--lmde-radius);\r
  background: var(--lmde-status-bad-soft);\r
  color: var(--lmde-status-bad);\r
  font-size: 12px;\r
}\r
\r
/* A group's title, with a rule below it as on Moxfield. */\r
.lmde-group__label {\r
  display: flex;\r
  align-items: baseline;\r
  gap: 6px;\r
  font-size: 14px;\r
  font-weight: 700;\r
  color: var(--lmde-text);\r
  padding: 8px 8px 4px;\r
  border-bottom: 1px solid var(--lmde-line-strong);\r
}\r
\r
.lmde-group__count {\r
  font-family: var(--lmde-font-body);\r
  font-variant-numeric: tabular-nums;\r
  font-size: 11px;\r
  font-weight: 400;\r
  color: var(--lmde-text-soft);\r
}\r
\r
/* ---------- Charts (deck-analytics) ---------- */\r
\r
/* One card under the preview: Curva, Cores and Tipos behind tabs, one at a\r
   time, so the side column still fits beside the deck list. The tooltip is\r
   positioned against this card. */\r
.lmde-charts {\r
  position: relative;\r
  border: 1px solid var(--lmde-line);\r
  border-radius: var(--lmde-radius-card);\r
  background: var(--lmde-bg);\r
  padding: 4px 12px 10px;\r
}\r
\r
.lmde-charts__tabs {\r
  display: flex;\r
  gap: 4px;\r
  border-bottom: 1px solid var(--lmde-line);\r
  margin-bottom: 8px;\r
}\r
\r
.lmde-charts__tab {\r
  font: inherit;\r
  font-size: 13px;\r
  font-weight: 600;\r
  color: var(--lmde-text-soft);\r
  background: none;\r
  border: none;\r
  border-bottom: 2px solid transparent;\r
  margin-bottom: -1px;\r
  padding: 6px 6px 5px;\r
  cursor: pointer;\r
}\r
\r
.lmde-charts__tab:hover {\r
  color: var(--lmde-text);\r
}\r
\r
.lmde-charts__tab[aria-selected="true"] {\r
  color: var(--lmde-text);\r
  border-bottom-color: var(--lmde-primary-strong);\r
}\r
\r
.lmde-charts__filter {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 8px;\r
  margin-top: 8px;\r
  padding: 4px 4px 4px 8px;\r
  border-radius: var(--lmde-radius);\r
  background: var(--lmde-bg-hover);\r
  font-size: 12px;\r
  color: var(--lmde-text);\r
}\r
\r
.lmde-charts__filter-clear {\r
  font: inherit;\r
  font-weight: 600;\r
  color: var(--lmde-primary-strong);\r
  background: none;\r
  border: none;\r
  padding: 2px 4px;\r
  cursor: pointer;\r
}\r
\r
.lmde-chart__empty {\r
  font-size: 13px;\r
  color: var(--lmde-text-soft);\r
  font-style: italic;\r
  margin: 4px 0;\r
}\r
\r
.lmde-chart__summary,\r
.lmde-chart__note {\r
  margin: 0 0 6px;\r
  font-size: 12px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-chart__summary strong {\r
  color: var(--lmde-text);\r
}\r
\r
.lmde-chart__note {\r
  margin: 6px 0 0;\r
  font-style: italic;\r
}\r
\r
/* Cor | Permanente/m\xE1gica: a small segmented switch. */\r
.lmde-chart__switch {\r
  display: inline-flex;\r
  margin-bottom: 6px;\r
  border: 1px solid var(--lmde-line);\r
  border-radius: var(--lmde-radius);\r
  overflow: hidden;\r
}\r
\r
.lmde-chart__switch button {\r
  font: inherit;\r
  font-size: 11px;\r
  color: var(--lmde-text-soft);\r
  background: var(--lmde-bg);\r
  border: none;\r
  padding: 2px 8px;\r
  cursor: pointer;\r
}\r
\r
.lmde-chart__switch button + button {\r
  border-left: 1px solid var(--lmde-line);\r
}\r
\r
.lmde-chart__switch button[aria-checked="true"] {\r
  background: var(--lmde-bg-hover);\r
  color: var(--lmde-text);\r
  font-weight: 600;\r
}\r
\r
/* A segment of a stacked bar. The stacks set their segments 1px apart, so\r
   they don't read by color alone. */\r
.lmde-chart-seg {\r
  display: block;\r
  flex: none;\r
}\r
\r
/* The mana curve: a column per mana value, stacked bottom-up. */\r
.lmde-curve {\r
  display: grid;\r
  grid-template-columns: repeat(8, minmax(0, 1fr));\r
  gap: 3px;\r
  border-bottom: 1px solid var(--lmde-line);\r
}\r
\r
.lmde-curve__col,\r
.lmde-hbars__row,\r
.lmde-balance__bar {\r
  font: inherit;\r
  color: inherit;\r
  background: none;\r
  border: none;\r
  border-radius: var(--lmde-radius);\r
  padding: 0;\r
  cursor: pointer;\r
}\r
\r
.lmde-curve__col {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: stretch;\r
  min-width: 0;\r
}\r
\r
.lmde-curve__col:hover,\r
.lmde-hbars__row:hover,\r
.lmde-balance__bar:hover,\r
.lmde-curve__col[aria-pressed="true"],\r
.lmde-hbars__row[aria-pressed="true"],\r
.lmde-balance__bar[aria-pressed="true"] {\r
  background: var(--lmde-bg-hover);\r
}\r
\r
.lmde-curve__col[aria-pressed="true"],\r
.lmde-hbars__row[aria-pressed="true"],\r
.lmde-balance__bar[aria-pressed="true"] {\r
  box-shadow: inset 0 0 0 1.5px var(--lmde-primary-strong);\r
}\r
\r
.lmde-curve__col:focus-visible,\r
.lmde-hbars__row:focus-visible,\r
.lmde-balance__bar:focus-visible {\r
  outline: 2px solid var(--lmde-primary-strong);\r
  outline-offset: 1px;\r
}\r
\r
.lmde-curve__plot {\r
  display: flex;\r
  flex-direction: column;\r
  justify-content: flex-end;\r
  align-items: center;\r
  height: 92px;\r
  padding: 0 2px;\r
}\r
\r
.lmde-curve__count {\r
  font-size: 11px;\r
  line-height: 14px;\r
  font-variant-numeric: tabular-nums;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-curve__stack {\r
  display: flex;\r
  flex-direction: column-reverse;\r
  gap: 1px;\r
  width: 100%;\r
  max-height: calc(100% - 14px);\r
  border-radius: 2px 2px 0 0;\r
  overflow: hidden;\r
}\r
\r
.lmde-curve__label {\r
  font-size: 11px;\r
  line-height: 16px;\r
  text-align: center;\r
  color: var(--lmde-text-soft);\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
/* Horizontal bars: the types, and the color balance's bars. */\r
.lmde-hbars,\r
.lmde-balance {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 2px;\r
}\r
\r
.lmde-hbars__row,\r
.lmde-balance__bar {\r
  display: grid;\r
  width: 100%;\r
  grid-template-columns: 78px minmax(0, 1fr) 30px;\r
  align-items: center;\r
  gap: 6px;\r
  padding: 2px 2px;\r
  text-align: left;\r
}\r
\r
.lmde-hbars__label {\r
  font-size: 11px;\r
  color: var(--lmde-text-soft);\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
\r
.lmde-hbars__track {\r
  height: 10px;\r
  border-radius: 2px;\r
  background: var(--lmde-bg-hover);\r
  overflow: hidden;\r
}\r
\r
.lmde-hbars__stack {\r
  display: flex;\r
  gap: 1px;\r
  height: 100%;\r
  min-width: 2px;\r
}\r
\r
.lmde-hbars__count {\r
  font-size: 11px;\r
  font-variant-numeric: tabular-nums;\r
  color: var(--lmde-text-soft);\r
  text-align: right;\r
}\r
\r
/* The color balance: a line per color, its share of the cost symbols\r
   (solid) over its share of the mana sources (striped). */\r
.lmde-balance {\r
  gap: 3px;\r
}\r
\r
.lmde-balance__row {\r
  display: grid;\r
  grid-template-columns: 76px minmax(0, 1fr);\r
  align-items: center;\r
  gap: 4px;\r
}\r
\r
.lmde-balance__color {\r
  display: flex;\r
  align-items: center;\r
  gap: 4px;\r
  min-width: 0;\r
  font-size: 11px;\r
  font-weight: 600;\r
}\r
\r
.lmde-balance__name {\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
\r
.lmde-balance__color .lmde-mana-cost__icon {\r
  width: 14px;\r
  height: 14px;\r
}\r
\r
.lmde-balance__bars {\r
  display: flex;\r
  flex-direction: column;\r
  min-width: 0;\r
}\r
\r
.lmde-balance__bar {\r
  width: 100%;\r
  grid-template-columns: minmax(0, 1fr) 30px;\r
  padding: 1px 2px;\r
}\r
\r
.lmde-balance__bar .lmde-hbars__track {\r
  height: 8px;\r
}\r
\r
.lmde-balance__fill {\r
  display: block;\r
  height: 100%;\r
  min-width: 2px;\r
  background: currentColor;\r
}\r
\r
.lmde-balance__bar--sources .lmde-balance__fill,\r
.lmde-balance__swatch.lmde-balance__swatch--sources {\r
  background: repeating-linear-gradient(-45deg, currentColor 0 2px, transparent 2px 4px);\r
  box-shadow: inset 0 0 0 1px currentColor;\r
}\r
\r
.lmde-balance__key {\r
  display: flex;\r
  gap: 10px;\r
}\r
\r
.lmde-balance__key > span {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 4px;\r
}\r
\r
.lmde-balance__swatch {\r
  display: inline-block;\r
  width: 14px;\r
  height: 8px;\r
  color: var(--lmde-text-soft);\r
  background: currentColor;\r
}\r
\r
/* The legend: a button per series, to hide or show it. */\r
.lmde-chart-legend {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 2px 4px;\r
  margin-top: 6px;\r
}\r
\r
.lmde-chart-legend__item {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 4px;\r
  font: inherit;\r
  font-size: 11px;\r
  color: var(--lmde-text);\r
  background: none;\r
  border: 1px solid transparent;\r
  border-radius: var(--lmde-radius);\r
  padding: 1px 4px;\r
  cursor: pointer;\r
}\r
\r
.lmde-chart-legend__item:hover {\r
  border-color: var(--lmde-line);\r
}\r
\r
.lmde-chart-legend__item[aria-pressed="false"] {\r
  color: var(--lmde-text-soft);\r
  text-decoration: line-through;\r
}\r
\r
.lmde-chart-legend__swatch,\r
.lmde-chart-tip__swatch {\r
  display: inline-block;\r
  width: 9px;\r
  height: 9px;\r
  border-radius: 2px;\r
  flex: none;\r
}\r
\r
.lmde-chart-legend__item[aria-pressed="false"] .lmde-chart-legend__swatch {\r
  background: none !important;\r
  box-shadow: inset 0 0 0 1px var(--lmde-text-soft);\r
}\r
\r
/* The tooltip: count, share and cards of the bar or segment shown. */\r
.lmde-chart-tip {\r
  position: absolute;\r
  z-index: 5;\r
  width: max-content;\r
  max-width: 220px;\r
  padding: 6px 8px;\r
  border: 1px solid var(--lmde-line);\r
  border-radius: var(--lmde-radius);\r
  background: var(--lmde-bg);\r
  box-shadow: var(--lmde-shadow-menu);\r
  font-size: 12px;\r
  color: var(--lmde-text);\r
  pointer-events: none;\r
}\r
\r
.lmde-chart-tip__title {\r
  font-weight: 700;\r
}\r
\r
.lmde-chart-tip__summary,\r
.lmde-chart-tip__hint,\r
.lmde-chart-tip__more {\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-chart-tip__lines,\r
.lmde-chart-tip__cards {\r
  list-style: none;\r
  margin: 4px 0 0;\r
  padding: 0;\r
}\r
\r
.lmde-chart-tip__lines {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 0 8px;\r
}\r
\r
.lmde-chart-tip__lines li {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 3px;\r
}\r
\r
.lmde-chart-tip__cards li {\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
\r
.lmde-chart-tip__hint {\r
  margin-top: 4px;\r
  font-size: 11px;\r
  font-style: italic;\r
}\r
\r
/* The deck filter's "Gr\xE1fico" category: the chart part clicked, removable. */\r
.lmde-filter__chart {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 8px;\r
  font-size: 13px;\r
}\r
\r
.lmde-filter__chart-clear {\r
  font: inherit;\r
  color: var(--lmde-text-soft);\r
  background: none;\r
  border: 1px solid var(--lmde-line);\r
  border-radius: var(--lmde-radius);\r
  width: 26px;\r
  height: 26px;\r
  cursor: pointer;\r
}\r
\r
.lmde-filter__chart-clear:hover {\r
  background: var(--lmde-bg-hover);\r
}\r
\r
/* ==========================================================================\r
   Full-tab view (deck-tab-view). The only surface this design system still\r
   serves \u2014 the floating in-page overlay it originally also styled was\r
   removed by a prior change (content-script.ts mounts no UI); there is no\r
   compact/overlay variant to maintain here anymore.\r
   ========================================================================== */\r
\r
.lmde-tab {\r
  min-height: 100vh;\r
  /* Room for "Ver p\xE1gina original" in the bottom-right corner, so the\r
     deck's last rows aren't under it. */\r
  padding-bottom: 72px;\r
  font-family: var(--lmde-font-body);\r
  font-size: 14px;\r
  line-height: 1.5;\r
  color: var(--lmde-text);\r
  background: var(--lmde-bg);\r
}\r
\r
/* Controls never pick up a UA font; focus looks like LigaMagic's inputs. */\r
.lmde-tab button,\r
.lmde-tab input,\r
.lmde-tab select {\r
  font-family: var(--lmde-font-body);\r
}\r
\r
.lmde-tab input:focus,\r
.lmde-tab select:focus,\r
.lmde-tab button:focus-visible {\r
  outline: none;\r
  border-color: var(--lmde-primary);\r
  box-shadow: var(--lmde-focus-ring);\r
}\r
\r
.lmde-tab__header {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  flex-wrap: wrap;\r
  padding: 10px 24px;\r
  background: var(--lmde-primary);\r
  color: #ffffff;\r
}\r
\r
/* On the orange bar the focus ring needs a white edge to show. */\r
.lmde-tab__header input:focus,\r
.lmde-tab__header select:focus,\r
.lmde-tab__header button:focus-visible {\r
  border-color: #ffffff;\r
  box-shadow: 0 0 0 0.2rem rgba(255, 255, 255, 0.6);\r
}\r
\r
/* The header's title (h1): white bold, large text (>=18.66px bold, so 3:1\r
   on --lmde-primary is enough). */\r
.lmde-tab__wordmark {\r
  margin: 0;\r
  font-size: 20px;\r
  font-weight: 700;\r
  color: #ffffff;\r
  white-space: nowrap;\r
}\r
\r
.lmde-tab__title {\r
  font-family: var(--lmde-font-body);\r
  font-size: 21px;\r
  font-weight: 700;\r
  margin: 0;\r
  letter-spacing: -0.01em;\r
}\r
\r
/* Standard sr-only clip pattern: stays in the accessibility tree (unlike\r
   display: none / visibility: hidden, which would remove it) but renders\r
   nothing visible. Used to keep an element's accessible name without\r
   showing its text on screen. */\r
.lmde-visually-hidden {\r
  position: absolute;\r
  width: 1px;\r
  height: 1px;\r
  padding: 0;\r
  margin: -1px;\r
  overflow: hidden;\r
  clip: rect(0, 0, 0, 0);\r
  white-space: nowrap;\r
  border: 0;\r
}\r
\r
/* The demo page's "Live Demo" badge (src/demo/DemoRoot.tsx). */\r
.lmde-demo__badge {\r
  margin-left: 4px;\r
  font-size: 12px;\r
  font-weight: 600;\r
  color: var(--lmde-primary-strong);\r
  background: var(--lmde-bg);\r
  border-radius: var(--lmde-radius);\r
  padding: 2px 8px;\r
}\r
\r
/* The bottom-right corner (ligamagic-native-chrome): "Ver p\xE1gina original",\r
   in the spot of the page's "Deckbuilder Enhancer" button\r
   (content/open-button.ts), so the two read as one toggle; "Nova vers\xE3o"\r
   before it. Fixed inside the host's own stacking context, so LigaMagic's\r
   dialogs still open over it. */\r
.lmde-corner {\r
  position: fixed;\r
  right: 20px;\r
  bottom: 20px;\r
  z-index: 30;\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  font-family: var(--lmde-font-body);\r
}\r
\r
/* "Nova vers\xE3o 0.2.0" (UpdateNotice), before "Ver p\xE1gina original": only for\r
   an install from GitHub, which doesn't update itself. A quiet outlined pill. */\r
.lmde-update {\r
  display: inline-flex;\r
  align-items: center;\r
  border: 1px solid var(--lmde-primary-strong);\r
  border-radius: 999px;\r
  background: var(--lmde-bg);\r
  white-space: nowrap;\r
}\r
\r
.lmde-update__link {\r
  padding: 7px 4px 7px 14px;\r
  font-size: 13px;\r
  font-weight: 600;\r
  line-height: 1;\r
  color: var(--lmde-primary-strong);\r
  text-decoration: none;\r
  border-radius: 999px 0 0 999px;\r
}\r
\r
.lmde-update__link:hover {\r
  text-decoration: underline;\r
}\r
\r
.lmde-update__dismiss {\r
  font: inherit;\r
  font-size: 12px;\r
  line-height: 1;\r
  color: var(--lmde-text-soft);\r
  background: none;\r
  border: 0;\r
  border-radius: 0 999px 999px 0;\r
  padding: 7px 12px 7px 6px;\r
  cursor: pointer;\r
}\r
\r
.lmde-update__dismiss:hover {\r
  color: var(--lmde-text);\r
}\r
\r
.lmde-update__link:focus-visible,\r
.lmde-update__dismiss:focus-visible {\r
  outline: none;\r
  box-shadow: var(--lmde-focus-ring);\r
}\r
\r
/* "Ver p\xE1gina original" (ShowOriginalButton): a round "\u2715" that widens on\r
   hover or focus to show its label. White on --lmde-primary-strong (4.88:1). */\r
.lmde-floating-action {\r
  display: inline-flex;\r
  align-items: center;\r
  height: 40px;\r
  padding: 0;\r
  font: inherit;\r
  font-size: 14px;\r
  font-weight: 600;\r
  line-height: 1;\r
  color: #ffffff;\r
  background: var(--lmde-primary-strong);\r
  border: 1px solid var(--lmde-primary-strong);\r
  border-radius: 999px;\r
  cursor: pointer;\r
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);\r
  transition: background 0.15s ease;\r
}\r
\r
.lmde-floating-action__label {\r
  max-width: 0;\r
  overflow: hidden;\r
  white-space: nowrap;\r
  transition: max-width 0.2s ease, padding 0.2s ease;\r
}\r
\r
.lmde-floating-action__icon {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  width: 38px;\r
  font-size: 16px;\r
}\r
\r
.lmde-floating-action:hover,\r
.lmde-floating-action:focus-visible {\r
  background: var(--lmde-primary-hover);\r
  border-color: var(--lmde-primary-hover);\r
}\r
\r
.lmde-floating-action:hover .lmde-floating-action__label,\r
.lmde-floating-action:focus-visible .lmde-floating-action__label {\r
  max-width: 200px;\r
  padding-left: 16px;\r
}\r
\r
.lmde-floating-action:focus-visible {\r
  outline: none;\r
  box-shadow: var(--lmde-focus-ring), 0 2px 8px rgba(0, 0, 0, 0.25);\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .lmde-floating-action__label {\r
    transition: none;\r
  }\r
}\r
\r
/* Right-click menu on a card (CardContextMenu): move to another zone or\r
   remove. Above the hover preview (z-index 2000). */\r
.lmde-context-menu {\r
  position: fixed;\r
  z-index: 2100;\r
  min-width: 200px;\r
  max-width: 280px;\r
  padding: 4px 0;\r
  background: var(--lmde-bg);\r
  border: 1px solid var(--lmde-line);\r
  border-radius: var(--lmde-radius);\r
  box-shadow: var(--lmde-shadow-menu);\r
  font-size: 13px;\r
}\r
\r
.lmde-context-menu__title {\r
  padding: 6px 12px 4px;\r
  font-size: 12px;\r
  font-weight: 700;\r
  color: var(--lmde-text-soft);\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
\r
.lmde-context-menu__item {\r
  display: block;\r
  width: 100%;\r
  font: inherit;\r
  text-align: left;\r
  color: var(--lmde-text);\r
  background: none;\r
  border: 0;\r
  padding: 6px 12px;\r
  cursor: pointer;\r
}\r
\r
.lmde-context-menu__item:disabled {\r
  color: var(--lmde-line-strong);\r
  cursor: default;\r
}\r
\r
.lmde-context-menu__item:hover:not(:disabled),\r
.lmde-context-menu__item:focus-visible {\r
  outline: none;\r
  background: var(--lmde-bg-hover);\r
}\r
\r
.lmde-context-menu__item--danger {\r
  color: var(--lmde-status-bad);\r
}\r
\r
.lmde-context-menu__separator {\r
  height: 1px;\r
  margin: 4px 0;\r
  background: var(--lmde-line);\r
}\r
\r
/* ---------- Card sheet (CardSheet): small screens ---------- */\r
\r
/*\r
  Where the side preview is hidden (max-width: 900px), a tap on a card opens\r
  this sheet from the bottom of the screen: the card's image, its quantity\r
  and the same actions as its right-click menu, as large touch targets.\r
  Above the deck bar, the footer and the context menu.\r
*/\r
/* The modal <dialog> the sheet opens in (in the top layer): only a full-screen frame. */\r
.lmde-sheet-layer {\r
  position: fixed;\r
  inset: 0;\r
  z-index: 2200;\r
  width: 100%;\r
  height: 100%;\r
  max-width: none;\r
  max-height: none;\r
  margin: 0;\r
  padding: 0;\r
  border: 0;\r
  background: transparent;\r
  color: inherit;\r
  overflow: hidden;\r
}\r
\r
.lmde-sheet-layer::backdrop {\r
  background: transparent;\r
}\r
\r
.lmde-sheet-backdrop {\r
  position: fixed;\r
  inset: 0;\r
  z-index: 2200;\r
  display: flex;\r
  align-items: flex-end;\r
  justify-content: center;\r
  /* --lmde-sheet-shade fades the shade as the sheet is pulled down (use-swipe-to-close.ts). */\r
  background: rgba(33, 37, 41, calc(0.45 * var(--lmde-sheet-shade, 1)));\r
  overscroll-behavior: contain;\r
  animation: lmde-fade-in 0.15s ease-out;\r
  transition: background-color 0.18s ease-out;\r
}\r
\r
.lmde-sheet {\r
  display: flex;\r
  flex-direction: column;\r
  width: 100%;\r
  max-width: 480px;\r
  max-height: calc(100% - 24px);\r
  background: var(--lmde-bg);\r
  border-radius: 14px 14px 0 0;\r
  box-shadow: 0 -4px 24px rgba(0, 0, 0, 0.18);\r
  font-family: var(--lmde-font-body);\r
  color: var(--lmde-text);\r
  animation: lmde-sheet-in 0.2s ease-out;\r
  /* Back up, or away, when a pull ends. */\r
  transition: transform 0.18s ease-out;\r
}\r
\r
/* While a finger pulls it down, the sheet follows it at once. */\r
.lmde-sheet--pulling,\r
.lmde-sheet-backdrop:has(.lmde-sheet--pulling) {\r
  transition: none;\r
}\r
\r
/* The grab handle: the sheet can be pulled down to close. */\r
.lmde-sheet__handle {\r
  flex: none;\r
  width: 36px;\r
  height: 4px;\r
  margin: 8px auto 0;\r
  border-radius: 2px;\r
  background: var(--lmde-line-strong);\r
}\r
\r
.lmde-sheet__header {\r
  display: flex;\r
  align-items: flex-start;\r
  gap: 12px;\r
  padding: 6px 12px 10px 16px;\r
  border-bottom: 1px solid var(--lmde-line);\r
}\r
\r
.lmde-sheet__heading {\r
  flex: 1;\r
  min-width: 0;\r
}\r
\r
.lmde-sheet__title {\r
  margin: 0;\r
  font-size: 17px;\r
  font-weight: 700;\r
  line-height: 1.3;\r
  overflow-wrap: anywhere;\r
}\r
\r
.lmde-sheet__subtitle {\r
  margin: 2px 0 0;\r
  font-size: 13px;\r
  color: var(--lmde-text-soft);\r
  overflow-wrap: anywhere;\r
}\r
\r
.lmde-sheet__close {\r
  flex: none;\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  width: 36px;\r
  height: 36px;\r
  margin: -4px 0 0;\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: 50%;\r
  background: var(--lmde-bg);\r
  color: var(--lmde-text-soft);\r
  cursor: pointer;\r
}\r
\r
.lmde-sheet__close:hover {\r
  color: var(--lmde-primary-strong);\r
  border-color: var(--lmde-primary);\r
}\r
\r
.lmde-sheet__body {\r
  overflow-y: auto;\r
  overscroll-behavior: contain;\r
  padding: 16px 16px calc(16px + env(safe-area-inset-bottom, 0px));\r
}\r
\r
/* The card at a size its text can be read at, with its own corner radius. */\r
.lmde-sheet__art {\r
  width: min(72vw, 300px);\r
  aspect-ratio: 488 / 680;\r
  margin: 0 auto;\r
  border-radius: 4.75% / 3.5%;\r
  overflow: hidden;\r
  background: var(--lmde-bg-raised);\r
}\r
\r
.lmde-sheet__img {\r
  display: block;\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
}\r
\r
.lmde-sheet__placeholder {\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  height: 100%;\r
  padding: 16px;\r
  border: 1px dashed var(--lmde-line-strong);\r
  border-radius: inherit;\r
  text-align: center;\r
  font-size: 14px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-sheet__placeholder--unresolved {\r
  font-style: italic;\r
  color: var(--lmde-status-bad);\r
}\r
\r
.lmde-sheet__meta {\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  flex-wrap: wrap;\r
  gap: 4px 10px;\r
  margin-top: 10px;\r
  font-size: 13px;\r
  color: var(--lmde-text-soft);\r
  text-align: center;\r
}\r
\r
.lmde-sheet__quantity {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 12px;\r
  margin-top: 16px;\r
  padding: 8px 0;\r
  border-top: 1px solid var(--lmde-line);\r
  border-bottom: 1px solid var(--lmde-line);\r
}\r
\r
.lmde-sheet__quantity-label {\r
  font-size: 15px;\r
  font-weight: 600;\r
}\r
\r
.lmde-stepper {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 4px;\r
}\r
\r
.lmde-stepper__button {\r
  width: 40px;\r
  height: 40px;\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius);\r
  background: var(--lmde-bg);\r
  color: var(--lmde-text);\r
  font: inherit;\r
  font-size: 20px;\r
  line-height: 1;\r
  cursor: pointer;\r
}\r
\r
.lmde-stepper__button:hover:not(:disabled) {\r
  border-color: var(--lmde-primary);\r
  color: var(--lmde-primary-strong);\r
}\r
\r
.lmde-stepper__button:disabled {\r
  color: var(--lmde-text-soft);\r
  opacity: 0.45;\r
  cursor: default;\r
}\r
\r
.lmde-stepper__value {\r
  min-width: 36px;\r
  text-align: center;\r
  font-size: 17px;\r
  font-weight: 700;\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
.lmde-sheet__actions {\r
  list-style: none;\r
  margin: 0;\r
  padding: 6px 0;\r
  border-bottom: 1px solid var(--lmde-line);\r
}\r
\r
.lmde-sheet__actions:last-child {\r
  border-bottom: 0;\r
}\r
\r
.lmde-sheet__action {\r
  display: block;\r
  width: 100%;\r
  min-height: 44px;\r
  padding: 10px 4px;\r
  border: 0;\r
  background: none;\r
  font: inherit;\r
  font-size: 15px;\r
  text-align: left;\r
  color: var(--lmde-text);\r
  cursor: pointer;\r
}\r
\r
.lmde-sheet__action:hover:not(:disabled) {\r
  background: var(--lmde-bg-hover);\r
}\r
\r
.lmde-sheet__action--danger {\r
  color: var(--lmde-status-bad);\r
}\r
\r
.lmde-tab .lmde-sheet__close:focus-visible,\r
.lmde-tab .lmde-stepper__button:focus-visible,\r
.lmde-tab .lmde-sheet__action:focus-visible {\r
  outline: none;\r
  box-shadow: var(--lmde-focus-ring);\r
}\r
\r
@keyframes lmde-fade-in {\r
  from {\r
    opacity: 0;\r
  }\r
}\r
\r
@keyframes lmde-sheet-in {\r
  from {\r
    transform: translateY(24px);\r
    opacity: 0;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .lmde-sheet-backdrop,\r
  .lmde-sheet {\r
    animation: none;\r
    transition: none;\r
  }\r
}\r
\r
/* A tap on a card opens its sheet. */\r
@media (max-width: 900px) {\r
  .lmde-card,\r
  .lmde-tile {\r
    cursor: pointer;\r
  }\r
\r
  /* The sheet has every action a stacked card's "\u22EE" would open, and the\r
     "\u22EE" would cover the card's name bar. */\r
  .lmde-tile--stack .lmde-tile__menu {\r
    display: none;\r
  }\r
}\r
\r
/* "Salvar" (ligamagic-deck-save, SaveButton.tsx): a floppy-disk icon that\r
   spins while saving and turns green with a check once saved. */\r
.lmde-tab__save {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  box-sizing: border-box;\r
  width: var(--lmde-control-height);\r
  font: inherit;\r
  padding: 0;\r
  border-radius: var(--lmde-radius);\r
  border: 1px solid rgba(255, 255, 255, 0.7);\r
  background: var(--lmde-primary-strong);\r
  color: #ffffff;\r
  cursor: pointer;\r
  white-space: nowrap;\r
}\r
\r
.lmde-tab__save:hover:not(:disabled) {\r
  background: var(--lmde-primary-hover);\r
}\r
\r
.lmde-tab__save:focus-visible {\r
  outline: none;\r
  box-shadow: var(--lmde-focus-ring);\r
}\r
\r
.lmde-deckbar .lmde-tab__save--saved,\r
.lmde-deckbar .lmde-tab__save--saved:hover:not(:disabled) {\r
  background: var(--lmde-status-good-fill);\r
  border-color: var(--lmde-status-good-fill);\r
}\r
\r
.lmde-tab__save-spinner {\r
  width: 14px;\r
  height: 14px;\r
  border: 2px solid rgba(255, 255, 255, 0.45);\r
  border-top-color: #ffffff;\r
  border-radius: 50%;\r
  animation: lmde-spin 0.8s linear infinite;\r
}\r
\r
@keyframes lmde-spin {\r
  to {\r
    transform: rotate(360deg);\r
  }\r
}\r
\r
/* Disabled: a muted white chip rather than a faded orange one, so the\r
   label keeps its contrast. */\r
.lmde-tab__save:disabled {\r
  cursor: default;\r
  background: rgba(255, 255, 255, 0.85);\r
  border-color: transparent;\r
  color: var(--lmde-text-soft);\r
}\r
\r
/* The deck bar (ligamagic-native-chrome): replaces the orange header inside\r
   the extension, since LigaMagic's own orange header now sits right above\r
   the deckbuilder. White, like LigaMagic's deck header: its "\u2630" menu, the\r
   deck's name in bold and the saved format below it, then the controls.\r
   The demo keeps the orange .lmde-tab__header, having no LigaMagic header. */\r
.lmde-deckbar {\r
  display: flex;\r
  align-items: center;\r
  gap: 16px;\r
  /* One line at any width: the deck's name gives way (ellipsis). */\r
  flex-wrap: nowrap;\r
  padding: 10px 24px;\r
  border-bottom: 1px solid var(--lmde-line);\r
  background: var(--lmde-bg);\r
  /* One bar for the deck and its numbers: it stays visible while the deck\r
     list (routinely ~90-100 rows) scrolls past. Opaque, so nothing shows\r
     through. */\r
  position: sticky;\r
  top: 0;\r
  z-index: 10;\r
}\r
\r
.lmde-deckbar > * {\r
  flex-shrink: 0;\r
}\r
\r
.lmde-deckbar__title {\r
  display: flex;\r
  flex-direction: column;\r
  min-width: 0;\r
  flex: 1 1 auto;\r
}\r
\r
.lmde-deckbar__name {\r
  font-size: 18px;\r
  font-weight: 700;\r
  line-height: 1.25;\r
  color: var(--lmde-text);\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
\r
.lmde-deckbar__format {\r
  font-size: 12px;\r
  font-weight: 600;\r
  color: var(--lmde-text-soft);\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
\r
/* On the white bar, fields get a border instead of sitting on orange. */\r
.lmde-toolbar .lmde-search__input {\r
  border: 1px solid var(--lmde-line-strong);\r
}\r
\r
/* On the user's own deck, the name is a button that turns into a field, and\r
   the format a select. The negative margins line their text up with the\r
   plain text of a read-only deck, in a bar of the same height. */\r
.lmde-name-button {\r
  display: flex;\r
  align-items: center;\r
  gap: 6px;\r
  max-width: 100%;\r
  align-self: flex-start;\r
  box-sizing: border-box;\r
  margin: -2px 0 0 -7px;\r
  padding: 0 6px;\r
  font-family: inherit;\r
  text-align: left;\r
  background: none;\r
  border: 1px solid transparent;\r
  border-radius: var(--lmde-radius);\r
  cursor: pointer;\r
}\r
\r
.lmde-name-button__text {\r
  min-width: 0;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
}\r
\r
.lmde-name-button:disabled,\r
.lmde-format-field__select:disabled {\r
  cursor: default;\r
}\r
\r
.lmde-name-button__icon {\r
  flex: none;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-name-button:hover:not(:disabled) {\r
  background: var(--lmde-bg-hover);\r
  border-color: var(--lmde-line-strong);\r
}\r
\r
.lmde-name-input {\r
  box-sizing: border-box;\r
  width: 100%;\r
  max-width: 520px;\r
  margin: -2px 0 0 -7px;\r
  padding: 0 6px;\r
  font-family: inherit;\r
  background: var(--lmde-bg);\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius);\r
}\r
\r
.lmde-name-input[aria-invalid="true"] {\r
  border-color: var(--lmde-status-bad);\r
}\r
\r
.lmde-deckbar__title {\r
  position: relative;\r
}\r
\r
.lmde-name-error {\r
  position: absolute;\r
  top: 100%;\r
  left: -7px;\r
  z-index: 1;\r
  margin-top: 4px;\r
  padding: 4px 8px;\r
  font-size: 12px;\r
  font-weight: 600;\r
  white-space: nowrap;\r
  color: #ffffff;\r
  background: var(--lmde-status-bad);\r
  border-radius: var(--lmde-radius);\r
}\r
\r
.lmde-format-field {\r
  position: relative;\r
  display: flex;\r
  align-items: center;\r
  gap: 4px;\r
  max-width: 100%;\r
  align-self: flex-start;\r
  box-sizing: border-box;\r
  margin: 0 0 -2px -7px;\r
  padding: 0 6px;\r
  border: 1px solid transparent;\r
  border-radius: var(--lmde-radius);\r
}\r
\r
.lmde-format-field:hover:not(:has(:disabled)) {\r
  background: var(--lmde-bg-hover);\r
  border-color: var(--lmde-line-strong);\r
}\r
\r
.lmde-format-field:focus-within {\r
  outline: 2px solid var(--lmde-primary-strong);\r
  outline-offset: 1px;\r
}\r
\r
.lmde-format-field__text {\r
  min-width: 0;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
}\r
\r
.lmde-format-field__chevron {\r
  flex: none;\r
}\r
\r
.lmde-format-field__select {\r
  position: absolute;\r
  inset: 0;\r
  width: 100%;\r
  height: 100%;\r
  font: 400 14px var(--lmde-font-body);\r
  opacity: 0;\r
  cursor: pointer;\r
}\r
\r
.lmde-deckbar .lmde-tab__save {\r
  border-color: var(--lmde-primary-strong);\r
}\r
\r
/* "Salvar" stays orange while it saves; the spinner says it is busy. */\r
.lmde-deckbar .lmde-tab__save:disabled {\r
  background: var(--lmde-primary-strong);\r
  border-color: var(--lmde-primary-strong);\r
  color: #ffffff;\r
}\r
\r
/* LigaMagic's deck menu, mirrored (DeckMenu.tsx). */\r
.lmde-deck-menu {\r
  position: relative;\r
  flex-shrink: 0;\r
}\r
\r
.lmde-deck-menu__button {\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  width: 32px;\r
  height: 32px;\r
  padding: 0;\r
  border: 1px solid transparent;\r
  border-radius: var(--lmde-radius);\r
  background: none;\r
  color: var(--lmde-text-soft);\r
  cursor: pointer;\r
}\r
\r
.lmde-deck-menu__button:hover,\r
.lmde-deck-menu__button[aria-expanded="true"] {\r
  background: var(--lmde-bg-hover);\r
  color: var(--lmde-text);\r
}\r
\r
.lmde-deck-menu__list {\r
  position: absolute;\r
  top: calc(100% + 4px);\r
  left: 0;\r
  z-index: 30;\r
  min-width: 240px;\r
  padding: 0;\r
  background: var(--lmde-bg-raised);\r
  border: 1px solid var(--lmde-line);\r
  border-radius: var(--lmde-radius);\r
  box-shadow: var(--lmde-shadow-menu);\r
}\r
\r
.lmde-deck-menu__item {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  width: 100%;\r
  font: inherit;\r
  font-size: 13px;\r
  font-weight: 600;\r
  text-align: left;\r
  color: var(--lmde-text);\r
  background: none;\r
  border: 0;\r
  border-bottom: 1px solid var(--lmde-line);\r
  padding: 9px 14px;\r
  cursor: pointer;\r
}\r
\r
.lmde-deck-menu__item:hover,\r
.lmde-deck-menu__item:focus-visible {\r
  outline: none;\r
  box-shadow: none;\r
  background: var(--lmde-bg-hover);\r
}\r
\r
.lmde-deck-menu__group:last-child > .lmde-deck-menu__item,\r
.lmde-deck-menu__list > .lmde-deck-menu__item:last-child {\r
  border-bottom: 0;\r
}\r
\r
/* The app's own entry, apart from LigaMagic's. */\r
.lmde-deck-menu__item--app {\r
  border-top: 3px solid var(--lmde-line);\r
}\r
\r
.lmde-deck-menu__sub {\r
  background: var(--lmde-bg);\r
  border-bottom: 1px solid var(--lmde-line);\r
}\r
\r
.lmde-deck-menu__sub .lmde-deck-menu__item {\r
  padding-left: 28px;\r
  font-weight: 400;\r
}\r
\r
.lmde-deck-menu__arrow {\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-deck-menu__empty {\r
  padding: 9px 14px;\r
  font-size: 13px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
/* Card search (card-search spec): only on decks the user can edit. The\r
   results panel drops below the field, over the deck. */\r
.lmde-search {\r
  position: relative;\r
  flex: 1 1 360px;\r
  max-width: 560px;\r
}\r
\r
/* The field, with the magnifier at its left. */\r
.lmde-search__field {\r
  position: relative;\r
  display: block;\r
}\r
\r
.lmde-search__icon {\r
  position: absolute;\r
  top: 50%;\r
  left: 10px;\r
  transform: translateY(-50%);\r
  color: var(--lmde-text-soft);\r
  pointer-events: none;\r
}\r
\r
.lmde-search__input {\r
  box-sizing: border-box;\r
  width: 100%;\r
  font: inherit;\r
  font-size: 14px;\r
  padding: 8px 12px 8px 30px;\r
  text-overflow: ellipsis;\r
  color: var(--lmde-text);\r
  background: var(--lmde-bg);\r
  border: 1px solid transparent;\r
  border-radius: var(--lmde-radius);\r
}\r
\r
.lmde-search__panel {\r
  position: absolute;\r
  top: calc(100% + 4px);\r
  left: 0;\r
  right: 0;\r
  z-index: 20;\r
  max-height: 60vh;\r
  overflow-y: auto;\r
  background: var(--lmde-bg);\r
  color: var(--lmde-text);\r
  border: 1px solid var(--lmde-line);\r
  border-radius: var(--lmde-radius);\r
  box-shadow: var(--lmde-shadow-menu);\r
}\r
\r
.lmde-search__results {\r
  list-style: none;\r
  margin: 0;\r
  padding: 4px 0;\r
}\r
\r
.lmde-search__result {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  padding: 6px 10px;\r
  font-size: 13px;\r
}\r
\r
.lmde-search__names {\r
  display: flex;\r
  flex-direction: column;\r
  flex: 1;\r
  min-width: 0;\r
}\r
\r
/* The result's name with its mana cost beside it, as in the deck's rows. */\r
.lmde-search__title {\r
  display: flex;\r
  align-items: center;\r
  gap: 6px;\r
  min-width: 0;\r
}\r
\r
.lmde-search__add {\r
  display: flex;\r
  gap: 4px;\r
  flex-shrink: 0;\r
}\r
\r
.lmde-search__zone,\r
.lmde-search__add-button {\r
  font: inherit;\r
  font-size: 12px;\r
  padding: 2px 6px;\r
  color: var(--lmde-text);\r
  background: var(--lmde-bg);\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius);\r
}\r
\r
/* Adding a card is the positive action here: LigaMagic's green. */\r
.lmde-search__add-button {\r
  cursor: pointer;\r
  font-weight: 600;\r
  color: #ffffff;\r
  background: var(--lmde-status-good);\r
  border-color: var(--lmde-status-good);\r
}\r
\r
.lmde-search__add-button:hover {\r
  background: #0f5f27;\r
}\r
\r
.lmde-search__feedback {\r
  margin: 0;\r
  padding: 6px 10px;\r
  font-size: 12px;\r
  border-top: 1px solid var(--lmde-line);\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-search__feedback--duplicate,\r
.lmde-search__feedback--rejected {\r
  color: var(--lmde-text);\r
  background: var(--lmde-status-bad-soft);\r
}\r
\r
.lmde-search__result + .lmde-search__result {\r
  border-top: 1px solid var(--lmde-line);\r
}\r
\r
.lmde-search__name-secondary {\r
  font-size: 12px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
/* Where a result already is in the deck, and how many. */\r
.lmde-search__presence {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 4px;\r
  margin-top: 2px;\r
}\r
\r
.lmde-search__in-deck {\r
  font-size: 11px;\r
  font-weight: 600;\r
  color: var(--lmde-status-good);\r
  background: var(--lmde-status-good-soft);\r
  border-radius: var(--lmde-radius);\r
  padding: 0 6px;\r
}\r
\r
.lmde-search__message {\r
  margin: 0;\r
  padding: 8px 10px;\r
  font-size: 13px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-search__message p {\r
  margin: 0 0 6px;\r
}\r
\r
.lmde-search__message--warning {\r
  color: var(--lmde-text);\r
  background: var(--lmde-status-bad-soft);\r
}\r
\r
.lmde-search__note {\r
  font-size: 12px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-search__actions {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 6px;\r
}\r
\r
.lmde-search__action {\r
  font: inherit;\r
  font-size: 12px;\r
  padding: 3px 8px;\r
  color: var(--lmde-text);\r
  background: var(--lmde-bg);\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius);\r
  cursor: pointer;\r
}\r
\r
.lmde-tab__status {\r
  padding: 40px 24px;\r
  color: var(--lmde-text-soft);\r
  font-size: 16px;\r
}\r
\r
/* ---------- First load (DeckSkeleton) ---------- */\r
\r
/*\r
  Until the cards have their Scryfall data, placeholders in the deck's own\r
  shape stand in for it: the toolbar, the card preview, the charts and the\r
  zones, with a soft shine sweeping across them.\r
*/\r
.lmde-skeleton {\r
  display: block;\r
  border-radius: 4px;\r
  background: linear-gradient(\r
    100deg,\r
    var(--lmde-skeleton) 40%,\r
    var(--lmde-skeleton-shine) 50%,\r
    var(--lmde-skeleton) 60%\r
  );\r
  background-size: 300% 100%;\r
  background-attachment: fixed;\r
  animation: lmde-shine 1.6s ease-in-out infinite;\r
}\r
\r
@keyframes lmde-shine {\r
  from {\r
    background-position: 100% 0;\r
  }\r
  to {\r
    background-position: 0 0;\r
  }\r
}\r
\r
/* The toolbar's placeholders (SkeletonToolbar in DeckSkeleton.tsx): a\r
   shimmering box the size of the real control inside it, which stays\r
   hidden. */\r
.lmde-skeleton__ghost {\r
  display: flex;\r
  width: fit-content;\r
  border-radius: var(--lmde-radius);\r
}\r
\r
.lmde-skeleton__ghost > * {\r
  visibility: hidden;\r
}\r
\r
.lmde-skeleton__search {\r
  height: var(--lmde-control-height);\r
  border-radius: var(--lmde-radius);\r
}\r
\r
/* The preview keeps the card's own corner radius (.lmde-preview). */\r
.lmde-preview.lmde-skeleton {\r
  border-radius: 4.75% / 3.5%;\r
}\r
\r
.lmde-skeleton__chart-tabs {\r
  display: flex;\r
  gap: 12px;\r
  padding: 8px 0 7px;\r
  margin-bottom: 8px;\r
  border-bottom: 1px solid var(--lmde-line);\r
}\r
\r
.lmde-skeleton__chart-tabs .lmde-skeleton {\r
  width: 40px;\r
  height: 11px;\r
}\r
\r
.lmde-skeleton__chart-title {\r
  display: block;\r
  width: 150px;\r
  height: 10px;\r
  margin-bottom: 12px;\r
}\r
\r
.lmde-skeleton__curve {\r
  display: grid;\r
  grid-template-columns: repeat(8, minmax(0, 1fr));\r
  align-items: end;\r
  gap: 5px;\r
  height: 92px;\r
  padding: 0 2px;\r
  border-bottom: 1px solid var(--lmde-line);\r
}\r
\r
.lmde-skeleton__curve .lmde-skeleton {\r
  border-radius: 2px 2px 0 0;\r
}\r
\r
.lmde-skeleton__chart-legend {\r
  display: block;\r
  width: 180px;\r
  height: 9px;\r
  margin-top: 10px;\r
}\r
\r
.lmde-skeleton__count {\r
  width: 22px;\r
  height: 11px;\r
  align-self: center;\r
}\r
\r
.lmde-skeleton__chevron {\r
  grid-column: 3;\r
  grid-row: 1;\r
  justify-self: end;\r
  width: 26px;\r
  height: 26px;\r
  border-radius: 50%;\r
}\r
\r
.lmde-skeleton__group-title {\r
  height: 13px;\r
  align-self: center;\r
}\r
\r
/* A card row's shape (.lmde-card): quantity, name, mana cost and price. */\r
.lmde-skeleton__row {\r
  display: flex;\r
  align-items: center;\r
  gap: 12px;\r
  height: 37px;\r
  padding: 0 8px;\r
  border-bottom: 1px solid var(--lmde-bg-hover);\r
  break-inside: avoid-column;\r
}\r
\r
.lmde-skeleton__qty {\r
  flex: none;\r
  width: 10px;\r
  height: 12px;\r
}\r
\r
.lmde-skeleton__name {\r
  flex: 0 1 auto;\r
  min-width: 40px;\r
  max-width: 55%;\r
  height: 12px;\r
}\r
\r
.lmde-skeleton__pips {\r
  display: flex;\r
  gap: 3px;\r
  margin-left: auto;\r
}\r
\r
.lmde-skeleton__pip {\r
  width: 14px;\r
  height: 14px;\r
  border-radius: 50%;\r
}\r
\r
.lmde-skeleton__price {\r
  flex: none;\r
  width: 48px;\r
  height: 12px;\r
}\r
\r
/* "Carregando as cartas\u2026", where Main Deck's collapse toggle will be. */\r
/* In the chevron's place (.lmde-zone__chevron), as tall, so the header\r
   keeps its height when the cards arrive. */\r
.lmde-skeleton__status {\r
  grid-column: 3;\r
  grid-row: 1;\r
  justify-self: end;\r
  min-height: 26px;\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  font-size: 13px;\r
  font-weight: 400;\r
  color: var(--lmde-text-soft);\r
  white-space: nowrap;\r
}\r
\r
.lmde-spinner {\r
  flex: none;\r
  width: 24px;\r
  height: 24px;\r
  border: 3px solid var(--lmde-line);\r
  border-top-color: var(--lmde-primary);\r
  border-radius: 50%;\r
  animation: lmde-spin 0.8s linear infinite;\r
}\r
\r
.lmde-spinner--small {\r
  width: 16px;\r
  height: 16px;\r
  border-width: 2px;\r
}\r
\r
@keyframes lmde-spin {\r
  to {\r
    transform: rotate(360deg);\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .lmde-skeleton {\r
    animation: none;\r
  }\r
\r
  .lmde-spinner {\r
    animation-duration: 2.4s;\r
  }\r
}\r
\r
.lmde-tab__body,\r
.lmde-tab__skeleton {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 12px;\r
  padding: 12px 12px 16px;\r
  max-width: 1680px;\r
  margin: 0 auto;\r
}\r
\r
/* The deck's checks, beside "Salvar": its value (DeckTotals) and validation. */\r
.lmde-deckbar__checks {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
}\r
\r
/* The deck's value (DeckTotals): green within the budget, red above it,\r
   plain in a format with no budget. The share of the budget shows in a\r
   tooltip on hover or focus. */\r
.lmde-totals {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
}\r
\r
.lmde-total {\r
  position: relative;\r
  display: inline-flex;\r
  align-items: baseline;\r
  gap: 4px;\r
  box-sizing: border-box;\r
  height: var(--lmde-control-height);\r
  padding: 0 10px;\r
  line-height: var(--lmde-control-height);\r
  border-radius: var(--lmde-radius);\r
  font-variant-numeric: tabular-nums;\r
  white-space: nowrap;\r
  cursor: default;\r
}\r
\r
.lmde-total:focus-visible {\r
  outline: none;\r
  box-shadow: var(--lmde-focus-ring);\r
}\r
\r
.lmde-total__amount {\r
  font-size: 15px;\r
  font-weight: 700;\r
}\r
\r
.lmde-total--ok {\r
  color: var(--lmde-status-good);\r
  background: var(--lmde-status-good-soft);\r
}\r
\r
.lmde-total--over {\r
  color: var(--lmde-status-bad);\r
  background: var(--lmde-status-bad-soft);\r
}\r
\r
.lmde-total--neutral {\r
  color: var(--lmde-text);\r
  background: var(--lmde-bg-raised);\r
}\r
\r
.lmde-total__tip {\r
  position: absolute;\r
  top: calc(100% + 6px);\r
  right: 0;\r
  z-index: 30;\r
  display: none;\r
  flex-direction: column;\r
  gap: 2px;\r
  padding: 6px 10px;\r
  border: 1px solid var(--lmde-line);\r
  border-radius: var(--lmde-radius);\r
  background: var(--lmde-bg);\r
  box-shadow: var(--lmde-shadow-menu);\r
  color: var(--lmde-text);\r
  font-size: 12px;\r
  font-weight: 400;\r
  line-height: 1.4;\r
  text-align: left;\r
}\r
\r
.lmde-total:hover .lmde-total__tip,\r
.lmde-total:focus .lmde-total__tip {\r
  display: flex;\r
}\r
\r
.lmde-total__tip-line:first-child {\r
  font-weight: 700;\r
}\r
\r
/* The deck's validation (DeckValidationButton), beside "Salvar": valid,\r
   its number of problems, or not verified; its details open on a click. */\r
.lmde-validation {\r
  position: relative;\r
}\r
\r
.lmde-validation__button {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  box-sizing: border-box;\r
  height: var(--lmde-control-height);\r
  padding: 0 10px;\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius);\r
  background: var(--lmde-bg);\r
  color: var(--lmde-text);\r
  font: inherit;\r
  font-size: 13px;\r
  font-weight: 600;\r
  white-space: nowrap;\r
  cursor: pointer;\r
}\r
\r
.lmde-validation__button:hover {\r
  background: var(--lmde-bg-raised);\r
}\r
\r
.lmde-validation__button:focus-visible {\r
  outline: none;\r
  box-shadow: var(--lmde-focus-ring);\r
}\r
\r
.lmde-validation__icon {\r
  flex-shrink: 0;\r
}\r
\r
/* On a phone, in a budget format: whether the deck fits the budget. */\r
.lmde-validation__budget {\r
  flex-shrink: 0;\r
}\r
\r
.lmde-validation__budget--ok {\r
  color: var(--lmde-status-good);\r
}\r
\r
.lmde-validation__budget--over {\r
  color: var(--lmde-status-bad);\r
}\r
\r
.lmde-validation--valid .lmde-validation__icon {\r
  color: var(--lmde-status-good-fill);\r
}\r
\r
.lmde-validation--invalid {\r
  color: var(--lmde-status-bad);\r
  border-color: var(--lmde-status-bad);\r
}\r
\r
.lmde-validation--invalid:hover {\r
  background: var(--lmde-status-bad-soft);\r
}\r
\r
/* Legality not checked: neutral, not "valid". */\r
.lmde-validation--unverified {\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-validation__panel {\r
  position: absolute;\r
  top: calc(100% + 6px);\r
  right: 0;\r
  z-index: 30;\r
  box-sizing: border-box;\r
  width: max-content;\r
  min-width: 260px;\r
  /* Anchored at the button's right edge, left of "Salvar": kept clear of the screen's left edge. */\r
  max-width: min(380px, calc(100vw - 80px));\r
  max-height: 70vh;\r
  overflow-y: auto;\r
  padding: 12px 14px;\r
  border: 1px solid var(--lmde-line);\r
  border-radius: var(--lmde-radius);\r
  background: var(--lmde-bg);\r
  box-shadow: var(--lmde-shadow-menu);\r
  color: var(--lmde-text);\r
  font-size: 13px;\r
  line-height: 1.45;\r
  text-align: left;\r
}\r
\r
.lmde-validation__panel:focus {\r
  outline: none;\r
}\r
\r
.lmde-validation__verdict {\r
  margin: 0 0 4px;\r
  font-weight: 700;\r
}\r
\r
.lmde-validation__verdict--valid {\r
  color: var(--lmde-status-good);\r
}\r
\r
.lmde-validation__verdict--invalid {\r
  color: var(--lmde-status-bad);\r
}\r
\r
.lmde-validation__section {\r
  margin-top: 10px;\r
}\r
\r
.lmde-validation__heading {\r
  margin: 0 0 4px;\r
  font-size: 12px;\r
  font-weight: 700;\r
  letter-spacing: 0.02em;\r
  text-transform: uppercase;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-validation__count {\r
  font-weight: 400;\r
}\r
\r
.lmde-validation__list {\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
\r
.lmde-validation__item {\r
  padding: 3px 0;\r
}\r
\r
.lmde-validation__list--notices .lmde-validation__item {\r
  color: var(--lmde-text-soft);\r
}\r
\r
/* A card's name: a link to it in the deck. */\r
.lmde-validation__card {\r
  padding: 0;\r
  border: 0;\r
  background: none;\r
  color: var(--lmde-text);\r
  font: inherit;\r
  font-weight: 600;\r
  text-align: left;\r
}\r
\r
button.lmde-validation__card {\r
  cursor: pointer;\r
  text-decoration: underline;\r
  text-decoration-color: var(--lmde-line-strong);\r
  text-underline-offset: 2px;\r
}\r
\r
button.lmde-validation__card:hover {\r
  color: var(--lmde-primary-strong);\r
  text-decoration-color: currentColor;\r
}\r
\r
button.lmde-validation__card:focus-visible {\r
  outline: none;\r
  border-radius: 2px;\r
  box-shadow: var(--lmde-focus-ring);\r
}\r
\r
.lmde-validation__format {\r
  margin: 10px 0 0;\r
  font-size: 12px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-validation__format + .lmde-validation__format {\r
  margin-top: 2px;\r
}\r
\r
/* On a phone the details are a sheet, with roomier lines for a finger. */\r
.lmde-validation__sheet {\r
  font-size: 15px;\r
  line-height: 1.45;\r
}\r
\r
/* The deck's value, on a phone only: colored as in the deck bar. */\r
.lmde-validation__value {\r
  margin-bottom: 12px;\r
  padding: 10px 12px;\r
  border-radius: var(--lmde-radius);\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
.lmde-validation__value--ok {\r
  color: var(--lmde-status-good);\r
  background: var(--lmde-status-good-soft);\r
}\r
\r
.lmde-validation__value--over {\r
  color: var(--lmde-status-bad);\r
  background: var(--lmde-status-bad-soft);\r
}\r
\r
.lmde-validation__value--neutral {\r
  color: var(--lmde-text);\r
  background: var(--lmde-bg-raised);\r
}\r
\r
.lmde-validation__amount {\r
  margin: 0;\r
  font-size: 20px;\r
  font-weight: 700;\r
}\r
\r
.lmde-validation__cap {\r
  font-size: 14px;\r
  font-weight: 600;\r
}\r
\r
.lmde-validation__value-details {\r
  margin: 2px 0 0;\r
  font-size: 13px;\r
}\r
\r
.lmde-validation__sheet .lmde-validation__item {\r
  padding: 6px 0;\r
}\r
\r
.lmde-validation__sheet .lmde-validation__heading {\r
  font-size: 13px;\r
}\r
\r
.lmde-validation__sheet .lmde-validation__format {\r
  font-size: 13px;\r
}\r
\r
/* A card shown from the validation details: a moment's highlight. */\r
.lmde-reveal {\r
  animation: lmde-reveal 1.6s ease-out;\r
}\r
\r
@keyframes lmde-reveal {\r
  0%,\r
  40% {\r
    box-shadow: 0 0 0 3px var(--lmde-primary);\r
    background-color: rgba(255, 90, 0, 0.12);\r
  }\r
  100% {\r
    box-shadow: 0 0 0 3px transparent;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .lmde-reveal {\r
    animation: none;\r
    box-shadow: 0 0 0 3px var(--lmde-primary);\r
  }\r
}\r
\r
/* ---------- Toolbar: filter and view controls (scrolls away) ---------- */\r
\r
/* The row under the deck bar: "Filtros", view, grouping and sort on the\r
   left; card search at the right end. Scrolls away with the page. */\r
.lmde-toolbar {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 10px 20px;\r
}\r
\r
.lmde-toolbar__end {\r
  flex: 1 1 auto;\r
  display: flex;\r
  align-items: center;\r
  justify-content: flex-end;\r
  gap: 10px 12px;\r
  margin-left: auto;\r
  min-width: 0;\r
}\r
\r
.lmde-toolbar__end .lmde-search {\r
  flex: 0 1 340px;\r
  min-width: 220px;\r
}\r
\r
/* "Filtros" and its menu (FilterMenu.tsx). */\r
.lmde-filter {\r
  position: relative;\r
}\r
\r
.lmde-filter__button {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  font: inherit;\r
  font-size: 13px;\r
  font-weight: 600;\r
  padding: 0 12px;\r
  color: var(--lmde-text);\r
  background: var(--lmde-bg);\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius);\r
  cursor: pointer;\r
}\r
\r
.lmde-filter__button:hover,\r
.lmde-filter__button[aria-expanded="true"] {\r
  background: var(--lmde-bg-hover);\r
}\r
\r
.lmde-filter__button--active {\r
  border-color: var(--lmde-primary-strong);\r
  color: var(--lmde-primary-strong);\r
}\r
\r
.lmde-filter__count {\r
  min-width: 18px;\r
  height: 18px;\r
  padding: 0 5px;\r
  box-sizing: border-box;\r
  border-radius: 9px;\r
  background: var(--lmde-primary-strong);\r
  color: #ffffff;\r
  font-size: 11px;\r
  line-height: 18px;\r
  text-align: center;\r
}\r
\r
.lmde-filter__panel {\r
  position: absolute;\r
  top: calc(100% + 4px);\r
  left: 0;\r
  z-index: 30;\r
  box-sizing: border-box;\r
  width: 340px;\r
  max-width: calc(100vw - 24px);\r
  max-height: 70vh;\r
  overflow-y: auto;\r
  padding: 12px 14px;\r
  display: flex;\r
  flex-direction: column;\r
  gap: 12px;\r
  background: var(--lmde-bg);\r
  border: 1px solid var(--lmde-line);\r
  border-radius: var(--lmde-radius);\r
  box-shadow: var(--lmde-shadow-menu);\r
  color: var(--lmde-text);\r
}\r
\r
.lmde-filter__section {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 6px;\r
  margin: 0;\r
  padding: 0;\r
  border: 0;\r
  min-width: 0;\r
}\r
\r
.lmde-filter__heading {\r
  padding: 0;\r
  font-size: 12px;\r
  font-weight: 700;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-filter__text {\r
  box-sizing: border-box;\r
  width: 100%;\r
  height: var(--lmde-control-height);\r
  font: inherit;\r
  font-size: 13px;\r
  padding: 0 10px;\r
  color: var(--lmde-text);\r
  background: var(--lmde-bg);\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius);\r
}\r
\r
.lmde-filter__text::placeholder {\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-filter__chips {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 6px;\r
}\r
\r
.lmde-filter__chip {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  min-width: 30px;\r
  height: 28px;\r
  padding: 0 9px;\r
  font: inherit;\r
  font-size: 12px;\r
  color: var(--lmde-text);\r
  background: var(--lmde-bg);\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: 14px;\r
  cursor: pointer;\r
}\r
\r
.lmde-filter__chip:hover {\r
  background: var(--lmde-bg-hover);\r
}\r
\r
.lmde-filter__chip[aria-pressed="true"] {\r
  background: var(--lmde-primary-strong);\r
  border-color: var(--lmde-primary-strong);\r
  color: #ffffff;\r
}\r
\r
.lmde-filter__chip--mana {\r
  padding: 0 5px;\r
}\r
\r
.lmde-filter__chip--mana[aria-pressed="true"] {\r
  background: var(--lmde-bg);\r
  box-shadow: 0 0 0 2px var(--lmde-primary-strong);\r
}\r
\r
.lmde-filter__range {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  font-size: 12px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-filter__footer {\r
  display: flex;\r
  justify-content: flex-end;\r
}\r
\r
.lmde-filter__clear {\r
  font: inherit;\r
  font-size: 13px;\r
  font-weight: 600;\r
  padding: 6px 12px;\r
  color: var(--lmde-primary-strong);\r
  background: none;\r
  border: 1px solid transparent;\r
  border-radius: var(--lmde-radius);\r
  cursor: pointer;\r
}\r
\r
.lmde-filter__clear:hover:not(:disabled) {\r
  background: var(--lmde-bg-hover);\r
}\r
\r
.lmde-filter__clear:disabled {\r
  color: var(--lmde-text-soft);\r
  cursor: default;\r
}\r
\r
/* "Visualiza\xE7\xE3o" in the row: its name, then the views' segmented control. */\r
.lmde-view-field {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  font-size: 13px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
/* A segmented control (SegmentedControl in ChoiceControls.tsx): radio\r
   buttons sharing one "Filtros"-style box, the chosen one filled. */\r
.lmde-segmented {\r
  display: inline-flex;\r
  box-sizing: border-box;\r
  height: var(--lmde-control-height);\r
  background: var(--lmde-bg);\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius);\r
}\r
\r
.lmde-segmented__option {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 6px;\r
  min-width: calc(var(--lmde-control-height) + 2px);\r
  padding: 0 8px;\r
  font: inherit;\r
  font-size: 13px;\r
  color: var(--lmde-text-soft);\r
  background: none;\r
  border: 0;\r
  border-left: 1px solid var(--lmde-line-strong);\r
  cursor: pointer;\r
}\r
\r
.lmde-segmented__option:first-child {\r
  border-left: 0;\r
  border-radius: var(--lmde-radius) 0 0 var(--lmde-radius);\r
}\r
\r
.lmde-segmented__option:last-child {\r
  border-radius: 0 var(--lmde-radius) var(--lmde-radius) 0;\r
}\r
\r
.lmde-segmented__option:hover {\r
  color: var(--lmde-text);\r
  background: var(--lmde-bg-hover);\r
}\r
\r
.lmde-segmented__option[aria-checked="true"] {\r
  color: #ffffff;\r
  background: var(--lmde-primary-strong);\r
}\r
\r
/* Above its neighbors, so the whole focus ring shows. */\r
.lmde-segmented__option:focus-visible {\r
  position: relative;\r
  z-index: 1;\r
}\r
\r
.lmde-segmented__option:disabled {\r
  cursor: default;\r
}\r
\r
/* "Agrupar por" and "Ordenar por" (ChoiceMenu in ChoiceControls.tsx): a\r
   "Filtros"-style button with the control's name, its value and a chevron,\r
   opening a list. */\r
.lmde-choice__name {\r
  font-weight: 400;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-choice__chevron {\r
  margin-left: 2px;\r
  color: var(--lmde-text-soft);\r
  transition: transform 0.15s ease;\r
}\r
\r
.lmde-choice__button[aria-expanded="true"] .lmde-choice__chevron {\r
  transform: rotate(180deg);\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .lmde-choice__chevron {\r
    transition: none;\r
  }\r
}\r
\r
.lmde-choice__button:disabled {\r
  cursor: default;\r
}\r
\r
.lmde-choice__panel {\r
  width: max-content;\r
  min-width: 100%;\r
  padding: 6px;\r
  gap: 4px;\r
}\r
\r
.lmde-choice__list {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 2px;\r
}\r
\r
.lmde-choice__option {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  width: 100%;\r
  padding: 7px 12px 7px 8px;\r
  font: inherit;\r
  font-size: 13px;\r
  text-align: left;\r
  color: var(--lmde-text);\r
  background: none;\r
  border: 0;\r
  border-radius: var(--lmde-radius);\r
  cursor: pointer;\r
}\r
\r
.lmde-choice__option:hover {\r
  background: var(--lmde-bg-hover);\r
}\r
\r
.lmde-choice__option[aria-selected="true"] {\r
  font-weight: 600;\r
}\r
\r
/* The chosen option's mark: orange, a non-text mark (3:1), so it holds on\r
   the hovered row too. */\r
.lmde-choice__check {\r
  flex: 0 0 12px;\r
  text-align: center;\r
  color: var(--lmde-primary-strong);\r
}\r
\r
.lmde-choice__note {\r
  max-width: 260px;\r
  margin: 0;\r
  padding: 4px 8px 6px;\r
  font-size: 12px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
/* "Exibi\xE7\xE3o" (ViewMenu in DeckToolbar.tsx): phones only, in place of the\r
   view, grouping and sort controls in the row. The views fill its width,\r
   each with its name under its icon. */\r
.lmde-view-menu {\r
  display: none;\r
}\r
\r
.lmde-view-menu__panel {\r
  width: 300px;\r
}\r
\r
.lmde-view-menu__panel .lmde-segmented {\r
  display: flex;\r
  height: auto;\r
}\r
\r
.lmde-view-menu__panel .lmde-segmented__option {\r
  flex: 1 1 0;\r
  flex-direction: column;\r
  gap: 3px;\r
  padding: 7px 4px;\r
  font-size: 11px;\r
  line-height: 1.2;\r
}\r
\r
.lmde-view-menu__panel .lmde-choice__option {\r
  min-height: 40px;\r
}\r
\r
/* Deck bar and toolbar controls share one height, so the two text fields\r
   don't stand taller than the buttons beside them. */\r
.lmde-search__input,\r
.lmde-deckbar .lmde-tab__save,\r
.lmde-filter__button {\r
  box-sizing: border-box;\r
  height: var(--lmde-control-height);\r
  padding-top: 0;\r
  padding-bottom: 0;\r
}\r
\r
.lmde-search__input {\r
  font-size: 13px;\r
}\r
\r
/* ---------- Main content row (Moxfield's deck view) ---------- */\r
\r
/*\r
  A side column with the card under the pointer and the charts beneath it,\r
  beside the deck list (Comandante and Comandante Parceiro on top, then Main Deck,\r
  then Maybeboard). The side column is Moxfield's: 251px for the card image\r
  plus a 21px gutter.\r
*/\r
.lmde-tab__main-row {\r
  display: grid;\r
  grid-template-columns: 251px minmax(0, 1fr);\r
  gap: 21px;\r
  align-items: start;\r
}\r
\r
/* Narrow (a phone, a tablet upright, a narrow window): one column, the\r
   deck list first and the charts below it. The card preview goes: with no\r
   side column beside the list, it would sit a whole deck away from the card\r
   it shows. The Visual view shows each card's art instead. */\r
@media (max-width: 900px) {\r
  .lmde-tab__main-row {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
\r
  .lmde-tab__side {\r
    order: 1;\r
  }\r
\r
  .lmde-tab__side .lmde-preview {\r
    display: none;\r
  }\r
}\r
\r
.lmde-tab__side {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 16px;\r
}\r
\r
/* Sticky beside the long deck list, just under the sticky deck bar. The\r
   preview and the compact charts card fit between the bar and the footer. */\r
@media (min-width: 901px) {\r
  .lmde-tab__side {\r
    position: sticky;\r
    top: calc(var(--lmde-bar-height) + 16px);\r
  }\r
}\r
\r
/* Moxfield's preview: 251\xD7350, a card's corner radius. */\r
.lmde-preview {\r
  margin: 0;\r
  width: 251px;\r
  height: 350px;\r
  border-radius: 4.75% / 3.5%;\r
  overflow: hidden;\r
  background: var(--lmde-bg-raised);\r
}\r
\r
.lmde-preview__img {\r
  display: block;\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
}\r
\r
.lmde-preview__placeholder {\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  height: 100%;\r
  padding: 16px;\r
  border: 1px dashed var(--lmde-line-strong);\r
  border-radius: inherit;\r
  text-align: center;\r
  font-size: 14px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-preview__placeholder--unresolved {\r
  font-style: italic;\r
  color: var(--lmde-status-bad);\r
}\r
\r
.lmde-tab__analytics {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 12px;\r
}\r
\r
.lmde-tab__deck-list {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 16px;\r
  min-width: 0;\r
}\r
\r
.lmde-tab__deck-list .lmde-zone {\r
  border: 1px solid var(--lmde-line);\r
  border-radius: var(--lmde-radius-card);\r
  background: var(--lmde-bg);\r
  overflow: hidden;\r
}\r
\r
/*\r
  Save error panel: under the deck\r
  bar, LigaMagic's own message and the lines it flagged, with the fallback to\r
  LigaMagic's editor page. The flagged cards get the "!" mark below.\r
*/\r
.lmde-save-error {\r
  display: flex;\r
  gap: 16px;\r
  align-items: flex-start;\r
  justify-content: space-between;\r
  margin: 8px 12px 0;\r
  padding: 10px 14px;\r
  border: 1px solid var(--lmde-status-bad);\r
  border-left-width: 4px;\r
  border-radius: var(--lmde-radius);\r
  background: var(--lmde-bg);\r
  color: var(--lmde-text);\r
  font-size: 13px;\r
  line-height: 1.4;\r
}\r
\r
.lmde-save-error__body {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 4px;\r
  min-width: 0;\r
}\r
\r
.lmde-save-error__title {\r
  margin: 0;\r
  font-size: 14px;\r
  font-weight: 700;\r
  color: var(--lmde-status-bad);\r
}\r
\r
.lmde-save-error__message {\r
  margin: 0;\r
}\r
\r
.lmde-save-error__message strong,\r
.lmde-save-error__line {\r
  display: block;\r
}\r
\r
.lmde-save-error__flagged ul {\r
  margin: 2px 0 0;\r
  padding-left: 18px;\r
}\r
\r
.lmde-save-error__zone {\r
  color: var(--lmde-text-soft);\r
  font-weight: 600;\r
}\r
\r
.lmde-save-error__hint {\r
  margin: 2px 0 0;\r
  color: var(--lmde-text-soft);\r
  font-size: 12px;\r
}\r
\r
.lmde-save-error__actions {\r
  display: flex;\r
  gap: 8px;\r
  flex-shrink: 0;\r
}\r
\r
.lmde-save-error__open,\r
.lmde-save-error__close {\r
  font: inherit;\r
  font-size: 13px;\r
  font-weight: 600;\r
  padding: 5px 12px;\r
  border-radius: var(--lmde-radius);\r
  cursor: pointer;\r
  white-space: nowrap;\r
}\r
\r
.lmde-save-error__open {\r
  border: 1px solid var(--lmde-primary-strong);\r
  background: var(--lmde-bg);\r
  color: var(--lmde-primary-strong);\r
}\r
\r
.lmde-save-error__open:hover {\r
  background: var(--lmde-bg-hover);\r
}\r
\r
.lmde-save-error__close {\r
  border: 1px solid var(--lmde-line-strong);\r
  background: var(--lmde-bg);\r
  color: var(--lmde-text);\r
}\r
\r
.lmde-save-error__close:hover {\r
  background: var(--lmde-bg-hover);\r
}\r
\r
.lmde-card__flag {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  flex-shrink: 0;\r
  width: 16px;\r
  height: 16px;\r
  border-radius: 50%;\r
  background: var(--lmde-status-bad);\r
  color: #ffffff;\r
  font-size: 11px;\r
  font-weight: 700;\r
  line-height: 1;\r
}\r
\r
.lmde-tile__art .lmde-card__flag {\r
  position: absolute;\r
  left: 6px;\r
  bottom: 6px;\r
  box-shadow: 0 0 0 2px #ffffff;\r
}\r
\r
/* ==========================================================================\r
   Touch screens and phones (issue #20).\r
   ========================================================================== */\r
\r
/*\r
  No hover on a touch screen: the quantity always shows as a box to tap\r
  into, and the card's "\u22EE" grows to a fingertip's size. Text fields get\r
  16px text so iOS doesn't zoom the page when one takes focus.\r
*/\r
@media (hover: none) {\r
  .lmde-qty:not(.lmde-qty--static) {\r
    border-color: var(--lmde-line-strong);\r
    background: var(--lmde-bg);\r
  }\r
\r
  .lmde-card__menu {\r
    width: 32px;\r
    height: 32px;\r
    margin: -6px -4px -6px 0;\r
  }\r
\r
  .lmde-tile__menu {\r
    width: 28px;\r
    height: 28px;\r
  }\r
\r
  .lmde-tab input,\r
  .lmde-tab select,\r
  .lmde-search__input,\r
  .lmde-filter__text {\r
    font-size: 16px;\r
  }\r
}\r
\r
/* Phones. */\r
@media (max-width: 640px) {\r
  :host,\r
  :root {\r
    --lmde-control-height: 36px;\r
  }\r
\r
  /* Deck bar: still one line, tighter; the deck's name gives way. */\r
  .lmde-deckbar,\r
  .lmde-tab__header {\r
    padding: 8px 12px;\r
    gap: 8px;\r
  }\r
\r
  .lmde-deckbar__name {\r
    font-size: 16px;\r
  }\r
\r
  /* Lines a finger can hit. */\r
  .lmde-name-button,\r
  .lmde-name-input,\r
  .lmde-format-field {\r
    height: 24px;\r
  }\r
\r
  /* The text needs the width: an underline says "editable" in place of the icons. */\r
  .lmde-name-button__icon,\r
  .lmde-format-field__chevron {\r
    display: none;\r
  }\r
\r
  .lmde-name-button__text,\r
  .lmde-format-field__text {\r
    text-decoration: underline dotted var(--lmde-text-soft) 1px;\r
    text-underline-offset: 3px;\r
  }\r
\r
  .lmde-name-button,\r
  .lmde-format-field {\r
    margin-left: -4px;\r
    padding: 0 3px;\r
    max-width: calc(100% + 8px);\r
  }\r
\r
  /* The taller lines reach into the bar's padding. */\r
  .lmde-name-button,\r
  .lmde-name-input {\r
    margin-top: -4px;\r
  }\r
\r
  .lmde-format-field {\r
    margin-bottom: -4px;\r
  }\r
\r
  /* While the name is edited, the bar is its field and "Salvar": the\r
     deck's checks give it their room. */\r
  .lmde-deckbar:has(.lmde-name-input) .lmde-deckbar__checks {\r
    display: none;\r
  }\r
\r
  .lmde-deckbar__checks {\r
    gap: 6px;\r
  }\r
\r
  /* Icon and number only; the button's name still says it all. It also\r
     opens the deck's value, which has no room in the bar. */\r
  .lmde-validation__button {\r
    justify-content: center;\r
    min-width: 40px;\r
    padding: 0 8px;\r
    font-size: 13px;\r
  }\r
\r
  .lmde-validation__words {\r
    display: none;\r
  }\r
\r
  /* One row: "Filtros", "Exibi\xE7\xE3o" and card search in the width left. */\r
  .lmde-toolbar {\r
    position: relative;\r
    flex-wrap: nowrap;\r
  }\r
\r
  .lmde-toolbar__end {\r
    flex: 1 1 0;\r
    margin-left: 0;\r
  }\r
\r
  /* The results open under the whole row, not just the narrow field. */\r
  .lmde-toolbar__end .lmde-search {\r
    position: static;\r
    flex: 1 1 auto;\r
    min-width: 0;\r
    max-width: none;\r
  }\r
\r
  /* Search results: the zone and "Adicionar" go under the card's name. */\r
  .lmde-search__panel {\r
    max-height: 55vh;\r
  }\r
\r
  .lmde-search__result {\r
    flex-wrap: wrap;\r
    padding: 8px 10px;\r
  }\r
\r
  .lmde-search__add {\r
    margin-left: auto;\r
  }\r
\r
  .lmde-search__zone,\r
  .lmde-search__add-button {\r
    padding: 6px 10px;\r
  }\r
\r
  .lmde-tab__body,\r
  .lmde-tab__skeleton {\r
    padding: 8px 8px 12px;\r
    gap: 8px;\r
  }\r
\r
  .lmde-toolbar {\r
    gap: 8px 12px;\r
  }\r
\r
  /* "Visualiza\xE7\xE3o", "Agrupar por" and "Ordenar por" go into the\r
     "Exibi\xE7\xE3o" menu beside "Filtros", where each keeps its name. */\r
  .lmde-toolbar__view {\r
    display: none;\r
  }\r
\r
  .lmde-view-menu {\r
    display: block;\r
  }\r
\r
  .lmde-toolbar {\r
    gap: 8px;\r
  }\r
\r
  .lmde-zone__header {\r
    padding: 8px 10px 6px;\r
  }\r
\r
  .lmde-zone__dropzone {\r
    padding: 0 4px 6px;\r
  }\r
\r
  /* Rows a finger can hit. */\r
  .lmde-card {\r
    padding: 8px 6px;\r
  }\r
\r
  /* Their placeholders, as tall (.lmde-skeleton__row). */\r
  .lmde-skeleton__row {\r
    height: 41px;\r
    padding: 0 6px;\r
  }\r
\r
  /* Visual view: two or more tiles a row, each scaled to the width. */\r
  .lmde-tile-grid {\r
    display: grid;\r
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));\r
    gap: 8px;\r
  }\r
\r
  .lmde-tile {\r
    width: auto;\r
    min-width: 0;\r
  }\r
\r
  .lmde-tile__art {\r
    width: 100%;\r
    height: auto;\r
    aspect-ratio: 210 / 294;\r
  }\r
\r
  /* Compact grid: smaller tiles, three or more a row. */\r
  .lmde-tile-grid--compact {\r
    grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));\r
    gap: 6px;\r
  }\r
\r
  .lmde-tile--compact .lmde-tile__art {\r
    width: 100%;\r
    height: auto;\r
    aspect-ratio: 63 / 88;\r
  }\r
\r
  /* Stacks: two columns side by side. */\r
  .lmde-tile--stack {\r
    --lmde-tile-w: 150px;\r
  }\r
\r
  .lmde-zone__dropzone--stacks {\r
    gap: 14px 10px;\r
  }\r
\r
  .lmde-zone__dropzone--stacks .lmde-group {\r
    width: 150px;\r
  }\r
\r
  .lmde-tile.lmde-insert-mark--before::before {\r
    left: -5px;\r
  }\r
\r
  .lmde-tile.lmde-insert-mark--after::before {\r
    right: -5px;\r
  }\r
\r
  .lmde-corner {\r
    right: 12px;\r
    bottom: max(12px, env(safe-area-inset-bottom));\r
  }\r
\r
\r
  /* Save error: the actions go under the message. */\r
  .lmde-save-error {\r
    flex-direction: column;\r
    margin: 8px 8px 0;\r
  }\r
\r
  .lmde-save-error__actions {\r
    flex-wrap: wrap;\r
  }\r
}\r
\r
/* ---------- Selection mode ("Selecionar", in a card's menu) ---------- */\r
\r
/* A card's checkbox: first in its row, on a tile's top-left corner. */\r
.lmde-card-check {\r
  flex-shrink: 0;\r
  width: 18px;\r
  height: 18px;\r
  margin: 0;\r
  accent-color: var(--lmde-primary-strong);\r
  cursor: pointer;\r
}\r
\r
/* The whole card is what a click picks. */\r
.lmde-card--selecting,\r
.lmde-tile--selecting {\r
  cursor: pointer;\r
}\r
\r
.lmde-card--selected,\r
.lmde-card--selected:hover {\r
  background: var(--lmde-selected-bg);\r
  box-shadow: inset 3px 0 0 var(--lmde-primary);\r
}\r
\r
.lmde-tile--selecting .lmde-card-check {\r
  position: absolute;\r
  top: 6px;\r
  left: 6px;\r
  z-index: 1;\r
  width: 20px;\r
  height: 20px;\r
  border-radius: 3px;\r
  background: var(--lmde-bg);\r
  box-shadow: 0 0 0 2px var(--lmde-bg), 0 1px 4px 2px rgba(0, 0, 0, 0.35);\r
}\r
\r
.lmde-tab .lmde-tile--selecting .lmde-card-check:focus-visible {\r
  box-shadow: 0 0 0 2px var(--lmde-bg), 0 0 0 5px var(--lmde-primary);\r
}\r
\r
.lmde-tile--selected .lmde-tile__art,\r
.lmde-stack > .lmde-tile--selected:last-child:hover .lmde-tile__art {\r
  box-shadow: 0 0 0 3px var(--lmde-primary);\r
}\r
\r
/* In a stack, only the strip left in view is framed: a frame around the\r
   whole card would run down the sides of the cards covering it. */\r
.lmde-stack > .lmde-tile--selected:not(:last-child):not(:hover) .lmde-tile__art {\r
  box-shadow: none;\r
}\r
\r
.lmde-stack > .lmde-tile--selected:not(:last-child)::after {\r
  content: "";\r
  position: absolute;\r
  inset: 0 0 auto;\r
  box-sizing: border-box;\r
  height: var(--lmde-stack-strip);\r
  border: 3px solid var(--lmde-primary);\r
  border-bottom: 0;\r
  border-radius: var(--lmde-radius-card) var(--lmde-radius-card) 0 0;\r
  pointer-events: none;\r
}\r
\r
/* Compact grid: the quantity makes room for the checkbox. */\r
.lmde-tile--selecting.lmde-tile--compact .lmde-tile__qty-badge {\r
  left: 34px;\r
}\r
\r
/* Stacks: at the name bar's right end, the left one holding the quantity\r
   and the name. Small enough for the strip each card leaves in view. */\r
.lmde-tile--selecting.lmde-tile--stack .lmde-card-check {\r
  top: 5px;\r
  left: auto;\r
  right: 6px;\r
  width: 18px;\r
  height: 18px;\r
}\r
\r
/*\r
  The selection's bar (SelectionBar.tsx): over the bottom of the screen, so\r
  it stays in reach anywhere in the deck. Under the menus, like the corner.\r
*/\r
.lmde-selection {\r
  position: fixed;\r
  left: 50%;\r
  bottom: 20px;\r
  z-index: 30;\r
  transform: translateX(-50%);\r
  box-sizing: border-box;\r
  max-width: calc(100vw - 32px);\r
  display: flex;\r
  align-items: center;\r
  gap: 10px 24px;\r
  padding: 10px 12px 10px 18px;\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius-card);\r
  background: var(--lmde-bg);\r
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);\r
}\r
\r
.lmde-selection__text {\r
  display: flex;\r
  flex-direction: column;\r
  line-height: 1.35;\r
}\r
\r
.lmde-selection__count {\r
  font-weight: 700;\r
  white-space: nowrap;\r
}\r
\r
.lmde-selection__result {\r
  font-size: 13px;\r
  font-weight: 600;\r
}\r
\r
.lmde-selection__result--ok {\r
  color: var(--lmde-status-good);\r
}\r
\r
.lmde-selection__result--failed {\r
  color: var(--lmde-status-bad);\r
}\r
\r
.lmde-selection__actions {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
}\r
\r
.lmde-selection__copy,\r
.lmde-selection__button,\r
.lmde-selection__exit {\r
  box-sizing: border-box;\r
  height: 36px;\r
  padding: 0 14px;\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius);\r
  background: var(--lmde-bg);\r
  color: var(--lmde-text);\r
  font-size: 13px;\r
  font-weight: 600;\r
  white-space: nowrap;\r
  cursor: pointer;\r
}\r
\r
.lmde-selection__copy {\r
  border-color: var(--lmde-primary-strong);\r
  background: var(--lmde-primary-strong);\r
  color: #ffffff;\r
}\r
\r
.lmde-selection__copy:hover:not(:disabled) {\r
  background: var(--lmde-primary-hover);\r
}\r
\r
.lmde-selection__button:hover:not([aria-disabled="true"]),\r
.lmde-selection__exit:hover {\r
  background: var(--lmde-bg-hover);\r
}\r
\r
.lmde-selection__copy:disabled,\r
.lmde-selection__button[aria-disabled="true"] {\r
  border-color: var(--lmde-line);\r
  background: var(--lmde-bg-raised);\r
  color: var(--lmde-text-soft);\r
  cursor: default;\r
}\r
\r
.lmde-selection__exit {\r
  width: 36px;\r
  padding: 0;\r
  border-color: transparent;\r
  font-size: 15px;\r
}\r
\r
/* Room for the bar under the deck's last rows. */\r
.lmde-tab--selecting {\r
  padding-bottom: 96px;\r
}\r
\r
@media (max-width: 900px) {\r
  /* The bar takes the corner's place until the selection is over. */\r
  .lmde-tab--selecting .lmde-corner {\r
    display: none;\r
  }\r
}\r
\r
/* Phones: the bar spans the screen, its buttons in a row below the count. */\r
@media (max-width: 640px) {\r
  .lmde-tab--selecting {\r
    padding-bottom: 136px;\r
  }\r
\r
  .lmde-selection {\r
    left: 8px;\r
    right: 8px;\r
    bottom: max(8px, env(safe-area-inset-bottom));\r
    transform: none;\r
    max-width: none;\r
    flex-direction: column;\r
    align-items: stretch;\r
    gap: 8px;\r
    padding: 10px;\r
  }\r
\r
  /* One line, so the bar keeps its height when the result shows. */\r
  .lmde-selection__text {\r
    flex-direction: row;\r
    flex-wrap: wrap;\r
    gap: 0 10px;\r
    padding-right: 40px;\r
  }\r
\r
  .lmde-selection__copy,\r
  .lmde-selection__button {\r
    flex: 1 1 auto;\r
    height: 40px;\r
    padding: 0 8px;\r
  }\r
\r
  .lmde-selection__exit {\r
    position: absolute;\r
    top: 3px;\r
    right: 6px;\r
    height: 34px;\r
  }\r
}\r
`;var Eu=L(U(),1),Sb=document.createElement("style");Sb.textContent=wb;document.head.appendChild(Sb);var kb=document.getElementById("root");kb&&(0,Cb.createRoot)(kb).render((0,Eu.jsx)(nu.Provider,{value:cb,children:(0,Eu.jsx)(xb,{})}));})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
