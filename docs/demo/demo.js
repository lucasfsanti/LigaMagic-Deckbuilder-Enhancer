"use strict";(()=>{var hb=Object.create;var Cu=Object.defineProperty;var yb=Object.getOwnPropertyDescriptor;var bb=Object.getOwnPropertyNames;var vb=Object.getPrototypeOf,_b=Object.prototype.hasOwnProperty;var ia=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(a){throw t=0,a}};var wb=(e,t,a,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of bb(t))!_b.call(e,r)&&r!==a&&Cu(e,r,{get:()=>t[r],enumerable:!(n=yb(t,r))||n.enumerable});return e};var L=(e,t,a)=>(a=e!=null?hb(vb(e)):{},wb(t||!e||!e.__esModule?Cu(a,"default",{value:e,enumerable:!0}):a,e));var Uu=ia(O=>{"use strict";var Ur=Symbol.for("react.element"),xb=Symbol.for("react.portal"),kb=Symbol.for("react.fragment"),Cb=Symbol.for("react.strict_mode"),Sb=Symbol.for("react.profiler"),Ib=Symbol.for("react.provider"),Lb=Symbol.for("react.context"),Db=Symbol.for("react.forward_ref"),Eb=Symbol.for("react.suspense"),Nb=Symbol.for("react.memo"),Mb=Symbol.for("react.lazy"),Su=Symbol.iterator;function Pb(e){return e===null||typeof e!="object"?null:(e=Su&&e[Su]||e["@@iterator"],typeof e=="function"?e:null)}var Du={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Eu=Object.assign,Nu={};function jn(e,t,a){this.props=e,this.context=t,this.refs=Nu,this.updater=a||Du}jn.prototype.isReactComponent={};jn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};jn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Mu(){}Mu.prototype=jn.prototype;function ds(e,t,a){this.props=e,this.context=t,this.refs=Nu,this.updater=a||Du}var cs=ds.prototype=new Mu;cs.constructor=ds;Eu(cs,jn.prototype);cs.isPureReactComponent=!0;var Iu=Array.isArray,Pu=Object.prototype.hasOwnProperty,us={current:null},Ru={key:!0,ref:!0,__self:!0,__source:!0};function Tu(e,t,a){var n,r={},l=null,o=null;if(t!=null)for(n in t.ref!==void 0&&(o=t.ref),t.key!==void 0&&(l=""+t.key),t)Pu.call(t,n)&&!Ru.hasOwnProperty(n)&&(r[n]=t[n]);var i=arguments.length-2;if(i===1)r.children=a;else if(1<i){for(var s=Array(i),d=0;d<i;d++)s[d]=arguments[d+2];r.children=s}if(e&&e.defaultProps)for(n in i=e.defaultProps,i)r[n]===void 0&&(r[n]=i[n]);return{$$typeof:Ur,type:e,key:l,ref:o,props:r,_owner:us.current}}function Rb(e,t){return{$$typeof:Ur,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function ms(e){return typeof e=="object"&&e!==null&&e.$$typeof===Ur}function Tb(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var Lu=/\/+/g;function ss(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Tb(""+e.key):t.toString(36)}function Ql(e,t,a,n,r){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(l){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Ur:case xb:o=!0}}if(o)return o=e,r=r(o),e=n===""?"."+ss(o,0):n,Iu(r)?(a="",e!=null&&(a=e.replace(Lu,"$&/")+"/"),Ql(r,t,a,"",function(d){return d})):r!=null&&(ms(r)&&(r=Rb(r,a+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Lu,"$&/")+"/")+e)),t.push(r)),1;if(o=0,n=n===""?".":n+":",Iu(e))for(var i=0;i<e.length;i++){l=e[i];var s=n+ss(l,i);o+=Ql(l,t,a,s,r)}else if(s=Pb(e),typeof s=="function")for(e=s.call(e),i=0;!(l=e.next()).done;)l=l.value,s=n+ss(l,i++),o+=Ql(l,t,a,s,r);else if(l==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return o}function Yl(e,t,a){if(e==null)return e;var n=[],r=0;return Ql(e,n,"","",function(l){return t.call(a,l,r++)}),n}function zb(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a)},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Ge={current:null},Xl={transition:null},Ub={ReactCurrentDispatcher:Ge,ReactCurrentBatchConfig:Xl,ReactCurrentOwner:us};function zu(){throw Error("act(...) is not supported in production builds of React.")}O.Children={map:Yl,forEach:function(e,t,a){Yl(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return Yl(e,function(){t++}),t},toArray:function(e){return Yl(e,function(t){return t})||[]},only:function(e){if(!ms(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};O.Component=jn;O.Fragment=kb;O.Profiler=Sb;O.PureComponent=ds;O.StrictMode=Cb;O.Suspense=Eb;O.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ub;O.act=zu;O.cloneElement=function(e,t,a){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var n=Eu({},e.props),r=e.key,l=e.ref,o=e._owner;if(t!=null){if(t.ref!==void 0&&(l=t.ref,o=us.current),t.key!==void 0&&(r=""+t.key),e.type&&e.type.defaultProps)var i=e.type.defaultProps;for(s in t)Pu.call(t,s)&&!Ru.hasOwnProperty(s)&&(n[s]=t[s]===void 0&&i!==void 0?i[s]:t[s])}var s=arguments.length-2;if(s===1)n.children=a;else if(1<s){i=Array(s);for(var d=0;d<s;d++)i[d]=arguments[d+2];n.children=i}return{$$typeof:Ur,type:e.type,key:r,ref:l,props:n,_owner:o}};O.createContext=function(e){return e={$$typeof:Lb,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Ib,_context:e},e.Consumer=e};O.createElement=Tu;O.createFactory=function(e){var t=Tu.bind(null,e);return t.type=e,t};O.createRef=function(){return{current:null}};O.forwardRef=function(e){return{$$typeof:Db,render:e}};O.isValidElement=ms;O.lazy=function(e){return{$$typeof:Mb,_payload:{_status:-1,_result:e},_init:zb}};O.memo=function(e,t){return{$$typeof:Nb,type:e,compare:t===void 0?null:t}};O.startTransition=function(e){var t=Xl.transition;Xl.transition={};try{e()}finally{Xl.transition=t}};O.unstable_act=zu;O.useCallback=function(e,t){return Ge.current.useCallback(e,t)};O.useContext=function(e){return Ge.current.useContext(e)};O.useDebugValue=function(){};O.useDeferredValue=function(e){return Ge.current.useDeferredValue(e)};O.useEffect=function(e,t){return Ge.current.useEffect(e,t)};O.useId=function(){return Ge.current.useId()};O.useImperativeHandle=function(e,t,a){return Ge.current.useImperativeHandle(e,t,a)};O.useInsertionEffect=function(e,t){return Ge.current.useInsertionEffect(e,t)};O.useLayoutEffect=function(e,t){return Ge.current.useLayoutEffect(e,t)};O.useMemo=function(e,t){return Ge.current.useMemo(e,t)};O.useReducer=function(e,t,a){return Ge.current.useReducer(e,t,a)};O.useRef=function(e){return Ge.current.useRef(e)};O.useState=function(e){return Ge.current.useState(e)};O.useSyncExternalStore=function(e,t,a){return Ge.current.useSyncExternalStore(e,t,a)};O.useTransition=function(){return Ge.current.useTransition()};O.version="18.3.1"});var j=ia((Hw,Au)=>{"use strict";Au.exports=Uu()});var Wu=ia(Y=>{"use strict";function hs(e,t){var a=e.length;e.push(t);e:for(;0<a;){var n=a-1>>>1,r=e[n];if(0<Jl(r,t))e[n]=t,e[a]=r,a=n;else break e}}function Mt(e){return e.length===0?null:e[0]}function to(e){if(e.length===0)return null;var t=e[0],a=e.pop();if(a!==t){e[0]=a;e:for(var n=0,r=e.length,l=r>>>1;n<l;){var o=2*(n+1)-1,i=e[o],s=o+1,d=e[s];if(0>Jl(i,a))s<r&&0>Jl(d,i)?(e[n]=d,e[s]=a,n=s):(e[n]=i,e[o]=a,n=o);else if(s<r&&0>Jl(d,a))e[n]=d,e[s]=a,n=s;else break e}}return t}function Jl(e,t){var a=e.sortIndex-t.sortIndex;return a!==0?a:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(Ou=performance,Y.unstable_now=function(){return Ou.now()}):(gs=Date,ju=gs.now(),Y.unstable_now=function(){return gs.now()-ju});var Ou,gs,ju,qt=[],La=[],Ab=1,vt=null,Pe=3,ao=!1,tn=!1,Or=!1,Fu=typeof setTimeout=="function"?setTimeout:null,qu=typeof clearTimeout=="function"?clearTimeout:null,Bu=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function ys(e){for(var t=Mt(La);t!==null;){if(t.callback===null)to(La);else if(t.startTime<=e)to(La),t.sortIndex=t.expirationTime,hs(qt,t);else break;t=Mt(La)}}function bs(e){if(Or=!1,ys(e),!tn)if(Mt(qt)!==null)tn=!0,_s(vs);else{var t=Mt(La);t!==null&&ws(bs,t.startTime-e)}}function vs(e,t){tn=!1,Or&&(Or=!1,qu(jr),jr=-1),ao=!0;var a=Pe;try{for(ys(t),vt=Mt(qt);vt!==null&&(!(vt.expirationTime>t)||e&&!Hu());){var n=vt.callback;if(typeof n=="function"){vt.callback=null,Pe=vt.priorityLevel;var r=n(vt.expirationTime<=t);t=Y.unstable_now(),typeof r=="function"?vt.callback=r:vt===Mt(qt)&&to(qt),ys(t)}else to(qt);vt=Mt(qt)}if(vt!==null)var l=!0;else{var o=Mt(La);o!==null&&ws(bs,o.startTime-t),l=!1}return l}finally{vt=null,Pe=a,ao=!1}}var no=!1,eo=null,jr=-1,$u=5,Vu=-1;function Hu(){return!(Y.unstable_now()-Vu<$u)}function ps(){if(eo!==null){var e=Y.unstable_now();Vu=e;var t=!0;try{t=eo(!0,e)}finally{t?Ar():(no=!1,eo=null)}}else no=!1}var Ar;typeof Bu=="function"?Ar=function(){Bu(ps)}:typeof MessageChannel<"u"?(fs=new MessageChannel,Gu=fs.port2,fs.port1.onmessage=ps,Ar=function(){Gu.postMessage(null)}):Ar=function(){Fu(ps,0)};var fs,Gu;function _s(e){eo=e,no||(no=!0,Ar())}function ws(e,t){jr=Fu(function(){e(Y.unstable_now())},t)}Y.unstable_IdlePriority=5;Y.unstable_ImmediatePriority=1;Y.unstable_LowPriority=4;Y.unstable_NormalPriority=3;Y.unstable_Profiling=null;Y.unstable_UserBlockingPriority=2;Y.unstable_cancelCallback=function(e){e.callback=null};Y.unstable_continueExecution=function(){tn||ao||(tn=!0,_s(vs))};Y.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):$u=0<e?Math.floor(1e3/e):5};Y.unstable_getCurrentPriorityLevel=function(){return Pe};Y.unstable_getFirstCallbackNode=function(){return Mt(qt)};Y.unstable_next=function(e){switch(Pe){case 1:case 2:case 3:var t=3;break;default:t=Pe}var a=Pe;Pe=t;try{return e()}finally{Pe=a}};Y.unstable_pauseExecution=function(){};Y.unstable_requestPaint=function(){};Y.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var a=Pe;Pe=e;try{return t()}finally{Pe=a}};Y.unstable_scheduleCallback=function(e,t,a){var n=Y.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,e){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=a+r,e={id:Ab++,callback:t,priorityLevel:e,startTime:a,expirationTime:r,sortIndex:-1},a>n?(e.sortIndex=a,hs(La,e),Mt(qt)===null&&e===Mt(La)&&(Or?(qu(jr),jr=-1):Or=!0,ws(bs,a-n))):(e.sortIndex=r,hs(qt,e),tn||ao||(tn=!0,_s(vs))),e};Y.unstable_shouldYield=Hu;Y.unstable_wrapCallback=function(e){var t=Pe;return function(){var a=Pe;Pe=t;try{return e.apply(this,arguments)}finally{Pe=a}}}});var Zu=ia((Kw,Ku)=>{"use strict";Ku.exports=Wu()});var Jp=ia(ut=>{"use strict";var Ob=j(),dt=Zu();function I(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,a=1;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ag=new Set,il={};function fn(e,t){or(e,t),or(e+"Capture",t)}function or(e,t){for(il[e]=t,e=0;e<t.length;e++)ag.add(t[e])}var ga=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),$s=Object.prototype.hasOwnProperty,jb=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Yu={},Qu={};function Bb(e){return $s.call(Qu,e)?!0:$s.call(Yu,e)?!1:jb.test(e)?Qu[e]=!0:(Yu[e]=!0,!1)}function Gb(e,t,a,n){if(a!==null&&a.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return n?!1:a!==null?!a.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Fb(e,t,a,n){if(t===null||typeof t>"u"||Gb(e,t,a,n))return!0;if(n)return!1;if(a!==null)switch(a.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function $e(e,t,a,n,r,l,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=n,this.attributeNamespace=r,this.mustUseProperty=a,this.propertyName=e,this.type=t,this.sanitizeURL=l,this.removeEmptyString=o}var Ne={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Ne[e]=new $e(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Ne[t]=new $e(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Ne[e]=new $e(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Ne[e]=new $e(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Ne[e]=new $e(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Ne[e]=new $e(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Ne[e]=new $e(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Ne[e]=new $e(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Ne[e]=new $e(e,5,!1,e.toLowerCase(),null,!1,!1)});var Ud=/[\-:]([a-z])/g;function Ad(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Ud,Ad);Ne[t]=new $e(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Ud,Ad);Ne[t]=new $e(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Ud,Ad);Ne[t]=new $e(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Ne[e]=new $e(e,1,!1,e.toLowerCase(),null,!1,!1)});Ne.xlinkHref=new $e("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Ne[e]=new $e(e,1,!1,e.toLowerCase(),null,!0,!0)});function Od(e,t,a,n){var r=Ne.hasOwnProperty(t)?Ne[t]:null;(r!==null?r.type!==0:n||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Fb(t,a,r,n)&&(a=null),n||r===null?Bb(t)&&(a===null?e.removeAttribute(t):e.setAttribute(t,""+a)):r.mustUseProperty?e[r.propertyName]=a===null?r.type===3?!1:"":a:(t=r.attributeName,n=r.attributeNamespace,a===null?e.removeAttribute(t):(r=r.type,a=r===3||r===4&&a===!0?"":""+a,n?e.setAttributeNS(n,t,a):e.setAttribute(t,a))))}var ya=Ob.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ro=Symbol.for("react.element"),Fn=Symbol.for("react.portal"),qn=Symbol.for("react.fragment"),jd=Symbol.for("react.strict_mode"),Vs=Symbol.for("react.profiler"),ng=Symbol.for("react.provider"),rg=Symbol.for("react.context"),Bd=Symbol.for("react.forward_ref"),Hs=Symbol.for("react.suspense"),Ws=Symbol.for("react.suspense_list"),Gd=Symbol.for("react.memo"),Ea=Symbol.for("react.lazy"),lg=Symbol.for("react.offscreen"),Xu=Symbol.iterator;function Br(e){return e===null||typeof e!="object"?null:(e=Xu&&e[Xu]||e["@@iterator"],typeof e=="function"?e:null)}var le=Object.assign,xs;function Kr(e){if(xs===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);xs=t&&t[1]||""}return`
`+xs+e}var ks=!1;function Cs(e,t){if(!e||ks)return"";ks=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(d){var n=d}Reflect.construct(e,[],t)}else{try{t.call()}catch(d){n=d}e.call(t.prototype)}else{try{throw Error()}catch(d){n=d}e()}}catch(d){if(d&&n&&typeof d.stack=="string"){for(var r=d.stack.split(`
`),l=n.stack.split(`
`),o=r.length-1,i=l.length-1;1<=o&&0<=i&&r[o]!==l[i];)i--;for(;1<=o&&0<=i;o--,i--)if(r[o]!==l[i]){if(o!==1||i!==1)do if(o--,i--,0>i||r[o]!==l[i]){var s=`
`+r[o].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=o&&0<=i);break}}}finally{ks=!1,Error.prepareStackTrace=a}return(e=e?e.displayName||e.name:"")?Kr(e):""}function qb(e){switch(e.tag){case 5:return Kr(e.type);case 16:return Kr("Lazy");case 13:return Kr("Suspense");case 19:return Kr("SuspenseList");case 0:case 2:case 15:return e=Cs(e.type,!1),e;case 11:return e=Cs(e.type.render,!1),e;case 1:return e=Cs(e.type,!0),e;default:return""}}function Ks(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case qn:return"Fragment";case Fn:return"Portal";case Vs:return"Profiler";case jd:return"StrictMode";case Hs:return"Suspense";case Ws:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case rg:return(e.displayName||"Context")+".Consumer";case ng:return(e._context.displayName||"Context")+".Provider";case Bd:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Gd:return t=e.displayName||null,t!==null?t:Ks(e.type)||"Memo";case Ea:t=e._payload,e=e._init;try{return Ks(e(t))}catch{}}return null}function $b(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ks(t);case 8:return t===jd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function qa(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function og(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Vb(e){var t=og(e)?"checked":"value",a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,l=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(o){n=""+o,l.call(this,o)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(o){n=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function lo(e){e._valueTracker||(e._valueTracker=Vb(e))}function ig(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=og(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}function To(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Zs(e,t){var a=t.checked;return le({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??e._wrapperState.initialChecked})}function Ju(e,t){var a=t.defaultValue==null?"":t.defaultValue,n=t.checked!=null?t.checked:t.defaultChecked;a=qa(t.value!=null?t.value:a),e._wrapperState={initialChecked:n,initialValue:a,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function sg(e,t){t=t.checked,t!=null&&Od(e,"checked",t,!1)}function Ys(e,t){sg(e,t);var a=qa(t.value),n=t.type;if(a!=null)n==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+a):e.value!==""+a&&(e.value=""+a);else if(n==="submit"||n==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Qs(e,t.type,a):t.hasOwnProperty("defaultValue")&&Qs(e,t.type,qa(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function em(e,t,a){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var n=t.type;if(!(n!=="submit"&&n!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,a||t===e.value||(e.value=t),e.defaultValue=t}a=e.name,a!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,a!==""&&(e.name=a)}function Qs(e,t,a){(t!=="number"||To(e.ownerDocument)!==e)&&(a==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+a&&(e.defaultValue=""+a))}var Zr=Array.isArray;function er(e,t,a,n){if(e=e.options,t){t={};for(var r=0;r<a.length;r++)t["$"+a[r]]=!0;for(a=0;a<e.length;a++)r=t.hasOwnProperty("$"+e[a].value),e[a].selected!==r&&(e[a].selected=r),r&&n&&(e[a].defaultSelected=!0)}else{for(a=""+qa(a),t=null,r=0;r<e.length;r++){if(e[r].value===a){e[r].selected=!0,n&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function Xs(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(I(91));return le({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function tm(e,t){var a=t.value;if(a==null){if(a=t.children,t=t.defaultValue,a!=null){if(t!=null)throw Error(I(92));if(Zr(a)){if(1<a.length)throw Error(I(93));a=a[0]}t=a}t==null&&(t=""),a=t}e._wrapperState={initialValue:qa(a)}}function dg(e,t){var a=qa(t.value),n=qa(t.defaultValue);a!=null&&(a=""+a,a!==e.value&&(e.value=a),t.defaultValue==null&&e.defaultValue!==a&&(e.defaultValue=a)),n!=null&&(e.defaultValue=""+n)}function am(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function cg(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Js(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?cg(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var oo,ug=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,a,n,r){MSApp.execUnsafeLocalFunction(function(){return e(t,a,n,r)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(oo=oo||document.createElement("div"),oo.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=oo.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function sl(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Xr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Hb=["Webkit","ms","Moz","O"];Object.keys(Xr).forEach(function(e){Hb.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Xr[t]=Xr[e]})});function mg(e,t,a){return t==null||typeof t=="boolean"||t===""?"":a||typeof t!="number"||t===0||Xr.hasOwnProperty(e)&&Xr[e]?(""+t).trim():t+"px"}function gg(e,t){e=e.style;for(var a in t)if(t.hasOwnProperty(a)){var n=a.indexOf("--")===0,r=mg(a,t[a],n);a==="float"&&(a="cssFloat"),n?e.setProperty(a,r):e[a]=r}}var Wb=le({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ed(e,t){if(t){if(Wb[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(I(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(I(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(I(61))}if(t.style!=null&&typeof t.style!="object")throw Error(I(62))}}function td(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ad=null;function Fd(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var nd=null,tr=null,ar=null;function nm(e){if(e=Il(e)){if(typeof nd!="function")throw Error(I(280));var t=e.stateNode;t&&(t=si(t),nd(e.stateNode,e.type,t))}}function pg(e){tr?ar?ar.push(e):ar=[e]:tr=e}function fg(){if(tr){var e=tr,t=ar;if(ar=tr=null,nm(e),t)for(e=0;e<t.length;e++)nm(t[e])}}function hg(e,t){return e(t)}function yg(){}var Ss=!1;function bg(e,t,a){if(Ss)return e(t,a);Ss=!0;try{return hg(e,t,a)}finally{Ss=!1,(tr!==null||ar!==null)&&(yg(),fg())}}function dl(e,t){var a=e.stateNode;if(a===null)return null;var n=si(a);if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(I(231,t,typeof a));return a}var rd=!1;if(ga)try{Bn={},Object.defineProperty(Bn,"passive",{get:function(){rd=!0}}),window.addEventListener("test",Bn,Bn),window.removeEventListener("test",Bn,Bn)}catch{rd=!1}var Bn;function Kb(e,t,a,n,r,l,o,i,s){var d=Array.prototype.slice.call(arguments,3);try{t.apply(a,d)}catch(c){this.onError(c)}}var Jr=!1,zo=null,Uo=!1,ld=null,Zb={onError:function(e){Jr=!0,zo=e}};function Yb(e,t,a,n,r,l,o,i,s){Jr=!1,zo=null,Kb.apply(Zb,arguments)}function Qb(e,t,a,n,r,l,o,i,s){if(Yb.apply(this,arguments),Jr){if(Jr){var d=zo;Jr=!1,zo=null}else throw Error(I(198));Uo||(Uo=!0,ld=d)}}function hn(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function vg(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function rm(e){if(hn(e)!==e)throw Error(I(188))}function Xb(e){var t=e.alternate;if(!t){if(t=hn(e),t===null)throw Error(I(188));return t!==e?null:e}for(var a=e,n=t;;){var r=a.return;if(r===null)break;var l=r.alternate;if(l===null){if(n=r.return,n!==null){a=n;continue}break}if(r.child===l.child){for(l=r.child;l;){if(l===a)return rm(r),e;if(l===n)return rm(r),t;l=l.sibling}throw Error(I(188))}if(a.return!==n.return)a=r,n=l;else{for(var o=!1,i=r.child;i;){if(i===a){o=!0,a=r,n=l;break}if(i===n){o=!0,n=r,a=l;break}i=i.sibling}if(!o){for(i=l.child;i;){if(i===a){o=!0,a=l,n=r;break}if(i===n){o=!0,n=l,a=r;break}i=i.sibling}if(!o)throw Error(I(189))}}if(a.alternate!==n)throw Error(I(190))}if(a.tag!==3)throw Error(I(188));return a.stateNode.current===a?e:t}function _g(e){return e=Xb(e),e!==null?wg(e):null}function wg(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=wg(e);if(t!==null)return t;e=e.sibling}return null}var xg=dt.unstable_scheduleCallback,lm=dt.unstable_cancelCallback,Jb=dt.unstable_shouldYield,e0=dt.unstable_requestPaint,de=dt.unstable_now,t0=dt.unstable_getCurrentPriorityLevel,qd=dt.unstable_ImmediatePriority,kg=dt.unstable_UserBlockingPriority,Ao=dt.unstable_NormalPriority,a0=dt.unstable_LowPriority,Cg=dt.unstable_IdlePriority,ri=null,Wt=null;function n0(e){if(Wt&&typeof Wt.onCommitFiberRoot=="function")try{Wt.onCommitFiberRoot(ri,e,void 0,(e.current.flags&128)===128)}catch{}}var Ut=Math.clz32?Math.clz32:o0,r0=Math.log,l0=Math.LN2;function o0(e){return e>>>=0,e===0?32:31-(r0(e)/l0|0)|0}var io=64,so=4194304;function Yr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Oo(e,t){var a=e.pendingLanes;if(a===0)return 0;var n=0,r=e.suspendedLanes,l=e.pingedLanes,o=a&268435455;if(o!==0){var i=o&~r;i!==0?n=Yr(i):(l&=o,l!==0&&(n=Yr(l)))}else o=a&~r,o!==0?n=Yr(o):l!==0&&(n=Yr(l));if(n===0)return 0;if(t!==0&&t!==n&&(t&r)===0&&(r=n&-n,l=t&-t,r>=l||r===16&&(l&4194240)!==0))return t;if((n&4)!==0&&(n|=a&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=n;0<t;)a=31-Ut(t),r=1<<a,n|=e[a],t&=~r;return n}function i0(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function s0(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,r=e.expirationTimes,l=e.pendingLanes;0<l;){var o=31-Ut(l),i=1<<o,s=r[o];s===-1?((i&a)===0||(i&n)!==0)&&(r[o]=i0(i,t)):s<=t&&(e.expiredLanes|=i),l&=~i}}function od(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Sg(){var e=io;return io<<=1,(io&4194240)===0&&(io=64),e}function Is(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Cl(e,t,a){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Ut(t),e[t]=a}function d0(e,t){var a=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var n=e.eventTimes;for(e=e.expirationTimes;0<a;){var r=31-Ut(a),l=1<<r;t[r]=0,n[r]=-1,e[r]=-1,a&=~l}}function $d(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-Ut(a),r=1<<n;r&t|e[n]&t&&(e[n]|=t),a&=~r}}var W=0;function Ig(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Lg,Vd,Dg,Eg,Ng,id=!1,co=[],za=null,Ua=null,Aa=null,cl=new Map,ul=new Map,Ma=[],c0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function om(e,t){switch(e){case"focusin":case"focusout":za=null;break;case"dragenter":case"dragleave":Ua=null;break;case"mouseover":case"mouseout":Aa=null;break;case"pointerover":case"pointerout":cl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ul.delete(t.pointerId)}}function Gr(e,t,a,n,r,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:l,targetContainers:[r]},t!==null&&(t=Il(t),t!==null&&Vd(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function u0(e,t,a,n,r){switch(t){case"focusin":return za=Gr(za,e,t,a,n,r),!0;case"dragenter":return Ua=Gr(Ua,e,t,a,n,r),!0;case"mouseover":return Aa=Gr(Aa,e,t,a,n,r),!0;case"pointerover":var l=r.pointerId;return cl.set(l,Gr(cl.get(l)||null,e,t,a,n,r)),!0;case"gotpointercapture":return l=r.pointerId,ul.set(l,Gr(ul.get(l)||null,e,t,a,n,r)),!0}return!1}function Mg(e){var t=rn(e.target);if(t!==null){var a=hn(t);if(a!==null){if(t=a.tag,t===13){if(t=vg(a),t!==null){e.blockedOn=t,Ng(e.priority,function(){Dg(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Co(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=sd(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);ad=n,a.target.dispatchEvent(n),ad=null}else return t=Il(a),t!==null&&Vd(t),e.blockedOn=a,!1;t.shift()}return!0}function im(e,t,a){Co(e)&&a.delete(t)}function m0(){id=!1,za!==null&&Co(za)&&(za=null),Ua!==null&&Co(Ua)&&(Ua=null),Aa!==null&&Co(Aa)&&(Aa=null),cl.forEach(im),ul.forEach(im)}function Fr(e,t){e.blockedOn===t&&(e.blockedOn=null,id||(id=!0,dt.unstable_scheduleCallback(dt.unstable_NormalPriority,m0)))}function ml(e){function t(r){return Fr(r,e)}if(0<co.length){Fr(co[0],e);for(var a=1;a<co.length;a++){var n=co[a];n.blockedOn===e&&(n.blockedOn=null)}}for(za!==null&&Fr(za,e),Ua!==null&&Fr(Ua,e),Aa!==null&&Fr(Aa,e),cl.forEach(t),ul.forEach(t),a=0;a<Ma.length;a++)n=Ma[a],n.blockedOn===e&&(n.blockedOn=null);for(;0<Ma.length&&(a=Ma[0],a.blockedOn===null);)Mg(a),a.blockedOn===null&&Ma.shift()}var nr=ya.ReactCurrentBatchConfig,jo=!0;function g0(e,t,a,n){var r=W,l=nr.transition;nr.transition=null;try{W=1,Hd(e,t,a,n)}finally{W=r,nr.transition=l}}function p0(e,t,a,n){var r=W,l=nr.transition;nr.transition=null;try{W=4,Hd(e,t,a,n)}finally{W=r,nr.transition=l}}function Hd(e,t,a,n){if(jo){var r=sd(e,t,a,n);if(r===null)Rs(e,t,n,Bo,a),om(e,n);else if(u0(r,e,t,a,n))n.stopPropagation();else if(om(e,n),t&4&&-1<c0.indexOf(e)){for(;r!==null;){var l=Il(r);if(l!==null&&Lg(l),l=sd(e,t,a,n),l===null&&Rs(e,t,n,Bo,a),l===r)break;r=l}r!==null&&n.stopPropagation()}else Rs(e,t,n,null,a)}}var Bo=null;function sd(e,t,a,n){if(Bo=null,e=Fd(n),e=rn(e),e!==null)if(t=hn(e),t===null)e=null;else if(a=t.tag,a===13){if(e=vg(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Bo=e,null}function Pg(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(t0()){case qd:return 1;case kg:return 4;case Ao:case a0:return 16;case Cg:return 536870912;default:return 16}default:return 16}}var Ra=null,Wd=null,So=null;function Rg(){if(So)return So;var e,t=Wd,a=t.length,n,r="value"in Ra?Ra.value:Ra.textContent,l=r.length;for(e=0;e<a&&t[e]===r[e];e++);var o=a-e;for(n=1;n<=o&&t[a-n]===r[l-n];n++);return So=r.slice(e,1<n?1-n:void 0)}function Io(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function uo(){return!0}function sm(){return!1}function ct(e){function t(a,n,r,l,o){this._reactName=a,this._targetInst=r,this.type=n,this.nativeEvent=l,this.target=o,this.currentTarget=null;for(var i in e)e.hasOwnProperty(i)&&(a=e[i],this[i]=a?a(l):l[i]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?uo:sm,this.isPropagationStopped=sm,this}return le(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=uo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=uo)},persist:function(){},isPersistent:uo}),t}var gr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Kd=ct(gr),Sl=le({},gr,{view:0,detail:0}),f0=ct(Sl),Ls,Ds,qr,li=le({},Sl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Zd,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==qr&&(qr&&e.type==="mousemove"?(Ls=e.screenX-qr.screenX,Ds=e.screenY-qr.screenY):Ds=Ls=0,qr=e),Ls)},movementY:function(e){return"movementY"in e?e.movementY:Ds}}),dm=ct(li),h0=le({},li,{dataTransfer:0}),y0=ct(h0),b0=le({},Sl,{relatedTarget:0}),Es=ct(b0),v0=le({},gr,{animationName:0,elapsedTime:0,pseudoElement:0}),_0=ct(v0),w0=le({},gr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),x0=ct(w0),k0=le({},gr,{data:0}),cm=ct(k0),C0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},S0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},I0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function L0(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=I0[e])?!!t[e]:!1}function Zd(){return L0}var D0=le({},Sl,{key:function(e){if(e.key){var t=C0[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Io(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?S0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Zd,charCode:function(e){return e.type==="keypress"?Io(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Io(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),E0=ct(D0),N0=le({},li,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),um=ct(N0),M0=le({},Sl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Zd}),P0=ct(M0),R0=le({},gr,{propertyName:0,elapsedTime:0,pseudoElement:0}),T0=ct(R0),z0=le({},li,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),U0=ct(z0),A0=[9,13,27,32],Yd=ga&&"CompositionEvent"in window,el=null;ga&&"documentMode"in document&&(el=document.documentMode);var O0=ga&&"TextEvent"in window&&!el,Tg=ga&&(!Yd||el&&8<el&&11>=el),mm=" ",gm=!1;function zg(e,t){switch(e){case"keyup":return A0.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ug(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var $n=!1;function j0(e,t){switch(e){case"compositionend":return Ug(t);case"keypress":return t.which!==32?null:(gm=!0,mm);case"textInput":return e=t.data,e===mm&&gm?null:e;default:return null}}function B0(e,t){if($n)return e==="compositionend"||!Yd&&zg(e,t)?(e=Rg(),So=Wd=Ra=null,$n=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Tg&&t.locale!=="ko"?null:t.data;default:return null}}var G0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function pm(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!G0[e.type]:t==="textarea"}function Ag(e,t,a,n){pg(n),t=Go(t,"onChange"),0<t.length&&(a=new Kd("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var tl=null,gl=null;function F0(e){Kg(e,0)}function oi(e){var t=Wn(e);if(ig(t))return e}function q0(e,t){if(e==="change")return t}var Og=!1;ga&&(ga?(go="oninput"in document,go||(Ns=document.createElement("div"),Ns.setAttribute("oninput","return;"),go=typeof Ns.oninput=="function"),mo=go):mo=!1,Og=mo&&(!document.documentMode||9<document.documentMode));var mo,go,Ns;function fm(){tl&&(tl.detachEvent("onpropertychange",jg),gl=tl=null)}function jg(e){if(e.propertyName==="value"&&oi(gl)){var t=[];Ag(t,gl,e,Fd(e)),bg(F0,t)}}function $0(e,t,a){e==="focusin"?(fm(),tl=t,gl=a,tl.attachEvent("onpropertychange",jg)):e==="focusout"&&fm()}function V0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return oi(gl)}function H0(e,t){if(e==="click")return oi(t)}function W0(e,t){if(e==="input"||e==="change")return oi(t)}function K0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ot=typeof Object.is=="function"?Object.is:K0;function pl(e,t){if(Ot(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var r=a[n];if(!$s.call(t,r)||!Ot(e[r],t[r]))return!1}return!0}function hm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ym(e,t){var a=hm(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=hm(a)}}function Bg(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Bg(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Gg(){for(var e=window,t=To();t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=To(e.document)}return t}function Qd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Z0(e){var t=Gg(),a=e.focusedElem,n=e.selectionRange;if(t!==a&&a&&a.ownerDocument&&Bg(a.ownerDocument.documentElement,a)){if(n!==null&&Qd(a)){if(t=n.start,e=n.end,e===void 0&&(e=t),"selectionStart"in a)a.selectionStart=t,a.selectionEnd=Math.min(e,a.value.length);else if(e=(t=a.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var r=a.textContent.length,l=Math.min(n.start,r);n=n.end===void 0?l:Math.min(n.end,r),!e.extend&&l>n&&(r=n,n=l,l=r),r=ym(a,l);var o=ym(a,n);r&&o&&(e.rangeCount!==1||e.anchorNode!==r.node||e.anchorOffset!==r.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(r.node,r.offset),e.removeAllRanges(),l>n?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=a;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<t.length;a++)e=t[a],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Y0=ga&&"documentMode"in document&&11>=document.documentMode,Vn=null,dd=null,al=null,cd=!1;function bm(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;cd||Vn==null||Vn!==To(n)||(n=Vn,"selectionStart"in n&&Qd(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),al&&pl(al,n)||(al=n,n=Go(dd,"onSelect"),0<n.length&&(t=new Kd("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=Vn)))}function po(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Hn={animationend:po("Animation","AnimationEnd"),animationiteration:po("Animation","AnimationIteration"),animationstart:po("Animation","AnimationStart"),transitionend:po("Transition","TransitionEnd")},Ms={},Fg={};ga&&(Fg=document.createElement("div").style,"AnimationEvent"in window||(delete Hn.animationend.animation,delete Hn.animationiteration.animation,delete Hn.animationstart.animation),"TransitionEvent"in window||delete Hn.transitionend.transition);function ii(e){if(Ms[e])return Ms[e];if(!Hn[e])return e;var t=Hn[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Fg)return Ms[e]=t[a];return e}var qg=ii("animationend"),$g=ii("animationiteration"),Vg=ii("animationstart"),Hg=ii("transitionend"),Wg=new Map,vm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Va(e,t){Wg.set(e,t),fn(t,[e])}for(fo=0;fo<vm.length;fo++)ho=vm[fo],_m=ho.toLowerCase(),wm=ho[0].toUpperCase()+ho.slice(1),Va(_m,"on"+wm);var ho,_m,wm,fo;Va(qg,"onAnimationEnd");Va($g,"onAnimationIteration");Va(Vg,"onAnimationStart");Va("dblclick","onDoubleClick");Va("focusin","onFocus");Va("focusout","onBlur");Va(Hg,"onTransitionEnd");or("onMouseEnter",["mouseout","mouseover"]);or("onMouseLeave",["mouseout","mouseover"]);or("onPointerEnter",["pointerout","pointerover"]);or("onPointerLeave",["pointerout","pointerover"]);fn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));fn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));fn("onBeforeInput",["compositionend","keypress","textInput","paste"]);fn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));fn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));fn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Qr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Q0=new Set("cancel close invalid load scroll toggle".split(" ").concat(Qr));function xm(e,t,a){var n=e.type||"unknown-event";e.currentTarget=a,Qb(n,t,void 0,e),e.currentTarget=null}function Kg(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],r=n.event;n=n.listeners;e:{var l=void 0;if(t)for(var o=n.length-1;0<=o;o--){var i=n[o],s=i.instance,d=i.currentTarget;if(i=i.listener,s!==l&&r.isPropagationStopped())break e;xm(r,i,d),l=s}else for(o=0;o<n.length;o++){if(i=n[o],s=i.instance,d=i.currentTarget,i=i.listener,s!==l&&r.isPropagationStopped())break e;xm(r,i,d),l=s}}}if(Uo)throw e=ld,Uo=!1,ld=null,e}function X(e,t){var a=t[fd];a===void 0&&(a=t[fd]=new Set);var n=e+"__bubble";a.has(n)||(Zg(t,e,2,!1),a.add(n))}function Ps(e,t,a){var n=0;t&&(n|=4),Zg(a,e,n,t)}var yo="_reactListening"+Math.random().toString(36).slice(2);function fl(e){if(!e[yo]){e[yo]=!0,ag.forEach(function(a){a!=="selectionchange"&&(Q0.has(a)||Ps(a,!1,e),Ps(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[yo]||(t[yo]=!0,Ps("selectionchange",!1,t))}}function Zg(e,t,a,n){switch(Pg(t)){case 1:var r=g0;break;case 4:r=p0;break;default:r=Hd}a=r.bind(null,t,a,e),r=void 0,!rd||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),n?r!==void 0?e.addEventListener(t,a,{capture:!0,passive:r}):e.addEventListener(t,a,!0):r!==void 0?e.addEventListener(t,a,{passive:r}):e.addEventListener(t,a,!1)}function Rs(e,t,a,n,r){var l=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var o=n.tag;if(o===3||o===4){var i=n.stateNode.containerInfo;if(i===r||i.nodeType===8&&i.parentNode===r)break;if(o===4)for(o=n.return;o!==null;){var s=o.tag;if((s===3||s===4)&&(s=o.stateNode.containerInfo,s===r||s.nodeType===8&&s.parentNode===r))return;o=o.return}for(;i!==null;){if(o=rn(i),o===null)return;if(s=o.tag,s===5||s===6){n=l=o;continue e}i=i.parentNode}}n=n.return}bg(function(){var d=l,c=Fd(a),u=[];e:{var g=Wg.get(e);if(g!==void 0){var h=Kd,b=e;switch(e){case"keypress":if(Io(a)===0)break e;case"keydown":case"keyup":h=E0;break;case"focusin":b="focus",h=Es;break;case"focusout":b="blur",h=Es;break;case"beforeblur":case"afterblur":h=Es;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=dm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=y0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=P0;break;case qg:case $g:case Vg:h=_0;break;case Hg:h=T0;break;case"scroll":h=f0;break;case"wheel":h=U0;break;case"copy":case"cut":case"paste":h=x0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=um}var v=(t&4)!==0,w=!v&&e==="scroll",f=v?g!==null?g+"Capture":null:g;v=[];for(var m=d,p;m!==null;){p=m;var y=p.stateNode;if(p.tag===5&&y!==null&&(p=y,f!==null&&(y=dl(m,f),y!=null&&v.push(hl(m,y,p)))),w)break;m=m.return}0<v.length&&(g=new h(g,b,null,a,c),u.push({event:g,listeners:v}))}}if((t&7)===0){e:{if(g=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",g&&a!==ad&&(b=a.relatedTarget||a.fromElement)&&(rn(b)||b[pa]))break e;if((h||g)&&(g=c.window===c?c:(g=c.ownerDocument)?g.defaultView||g.parentWindow:window,h?(b=a.relatedTarget||a.toElement,h=d,b=b?rn(b):null,b!==null&&(w=hn(b),b!==w||b.tag!==5&&b.tag!==6)&&(b=null)):(h=null,b=d),h!==b)){if(v=dm,y="onMouseLeave",f="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(v=um,y="onPointerLeave",f="onPointerEnter",m="pointer"),w=h==null?g:Wn(h),p=b==null?g:Wn(b),g=new v(y,m+"leave",h,a,c),g.target=w,g.relatedTarget=p,y=null,rn(c)===d&&(v=new v(f,m+"enter",b,a,c),v.target=p,v.relatedTarget=w,y=v),w=y,h&&b)t:{for(v=h,f=b,m=0,p=v;p;p=Gn(p))m++;for(p=0,y=f;y;y=Gn(y))p++;for(;0<m-p;)v=Gn(v),m--;for(;0<p-m;)f=Gn(f),p--;for(;m--;){if(v===f||f!==null&&v===f.alternate)break t;v=Gn(v),f=Gn(f)}v=null}else v=null;h!==null&&km(u,g,h,v,!1),b!==null&&w!==null&&km(u,w,b,v,!0)}}e:{if(g=d?Wn(d):window,h=g.nodeName&&g.nodeName.toLowerCase(),h==="select"||h==="input"&&g.type==="file")var _=q0;else if(pm(g))if(Og)_=W0;else{_=V0;var k=$0}else(h=g.nodeName)&&h.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(_=H0);if(_&&(_=_(e,d))){Ag(u,_,a,c);break e}k&&k(e,g,d),e==="focusout"&&(k=g._wrapperState)&&k.controlled&&g.type==="number"&&Qs(g,"number",g.value)}switch(k=d?Wn(d):window,e){case"focusin":(pm(k)||k.contentEditable==="true")&&(Vn=k,dd=d,al=null);break;case"focusout":al=dd=Vn=null;break;case"mousedown":cd=!0;break;case"contextmenu":case"mouseup":case"dragend":cd=!1,bm(u,a,c);break;case"selectionchange":if(Y0)break;case"keydown":case"keyup":bm(u,a,c)}var C;if(Yd)e:{switch(e){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else $n?zg(e,a)&&(S="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(S="onCompositionStart");S&&(Tg&&a.locale!=="ko"&&($n||S!=="onCompositionStart"?S==="onCompositionEnd"&&$n&&(C=Rg()):(Ra=c,Wd="value"in Ra?Ra.value:Ra.textContent,$n=!0)),k=Go(d,S),0<k.length&&(S=new cm(S,e,null,a,c),u.push({event:S,listeners:k}),C?S.data=C:(C=Ug(a),C!==null&&(S.data=C)))),(C=O0?j0(e,a):B0(e,a))&&(d=Go(d,"onBeforeInput"),0<d.length&&(c=new cm("onBeforeInput","beforeinput",null,a,c),u.push({event:c,listeners:d}),c.data=C))}Kg(u,t)})}function hl(e,t,a){return{instance:e,listener:t,currentTarget:a}}function Go(e,t){for(var a=t+"Capture",n=[];e!==null;){var r=e,l=r.stateNode;r.tag===5&&l!==null&&(r=l,l=dl(e,a),l!=null&&n.unshift(hl(e,l,r)),l=dl(e,t),l!=null&&n.push(hl(e,l,r))),e=e.return}return n}function Gn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function km(e,t,a,n,r){for(var l=t._reactName,o=[];a!==null&&a!==n;){var i=a,s=i.alternate,d=i.stateNode;if(s!==null&&s===n)break;i.tag===5&&d!==null&&(i=d,r?(s=dl(a,l),s!=null&&o.unshift(hl(a,s,i))):r||(s=dl(a,l),s!=null&&o.push(hl(a,s,i)))),a=a.return}o.length!==0&&e.push({event:t,listeners:o})}var X0=/\r\n?/g,J0=/\u0000|\uFFFD/g;function Cm(e){return(typeof e=="string"?e:""+e).replace(X0,`
`).replace(J0,"")}function bo(e,t,a){if(t=Cm(t),Cm(e)!==t&&a)throw Error(I(425))}function Fo(){}var ud=null,md=null;function gd(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var pd=typeof setTimeout=="function"?setTimeout:void 0,ev=typeof clearTimeout=="function"?clearTimeout:void 0,Sm=typeof Promise=="function"?Promise:void 0,tv=typeof queueMicrotask=="function"?queueMicrotask:typeof Sm<"u"?function(e){return Sm.resolve(null).then(e).catch(av)}:pd;function av(e){setTimeout(function(){throw e})}function Ts(e,t){var a=t,n=0;do{var r=a.nextSibling;if(e.removeChild(a),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(n===0){e.removeChild(r),ml(t);return}n--}else a!=="$"&&a!=="$?"&&a!=="$!"||n++;a=r}while(a);ml(t)}function Oa(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Im(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"){if(t===0)return e;t--}else a==="/$"&&t++}e=e.previousSibling}return null}var pr=Math.random().toString(36).slice(2),Ht="__reactFiber$"+pr,yl="__reactProps$"+pr,pa="__reactContainer$"+pr,fd="__reactEvents$"+pr,nv="__reactListeners$"+pr,rv="__reactHandles$"+pr;function rn(e){var t=e[Ht];if(t)return t;for(var a=e.parentNode;a;){if(t=a[pa]||a[Ht]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Im(e);e!==null;){if(a=e[Ht])return a;e=Im(e)}return t}e=a,a=e.parentNode}return null}function Il(e){return e=e[Ht]||e[pa],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Wn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(I(33))}function si(e){return e[yl]||null}var hd=[],Kn=-1;function Ha(e){return{current:e}}function J(e){0>Kn||(e.current=hd[Kn],hd[Kn]=null,Kn--)}function Q(e,t){Kn++,hd[Kn]=e.current,e.current=t}var $a={},Ue=Ha($a),Qe=Ha(!1),cn=$a;function ir(e,t){var a=e.type.contextTypes;if(!a)return $a;var n=e.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===t)return n.__reactInternalMemoizedMaskedChildContext;var r={},l;for(l in a)r[l]=t[l];return n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=r),r}function Xe(e){return e=e.childContextTypes,e!=null}function qo(){J(Qe),J(Ue)}function Lm(e,t,a){if(Ue.current!==$a)throw Error(I(168));Q(Ue,t),Q(Qe,a)}function Yg(e,t,a){var n=e.stateNode;if(t=t.childContextTypes,typeof n.getChildContext!="function")return a;n=n.getChildContext();for(var r in n)if(!(r in t))throw Error(I(108,$b(e)||"Unknown",r));return le({},a,n)}function $o(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||$a,cn=Ue.current,Q(Ue,e),Q(Qe,Qe.current),!0}function Dm(e,t,a){var n=e.stateNode;if(!n)throw Error(I(169));a?(e=Yg(e,t,cn),n.__reactInternalMemoizedMergedChildContext=e,J(Qe),J(Ue),Q(Ue,e)):J(Qe),Q(Qe,a)}var da=null,di=!1,zs=!1;function Qg(e){da===null?da=[e]:da.push(e)}function lv(e){di=!0,Qg(e)}function Wa(){if(!zs&&da!==null){zs=!0;var e=0,t=W;try{var a=da;for(W=1;e<a.length;e++){var n=a[e];do n=n(!0);while(n!==null)}da=null,di=!1}catch(r){throw da!==null&&(da=da.slice(e+1)),xg(qd,Wa),r}finally{W=t,zs=!1}}return null}var Zn=[],Yn=0,Vo=null,Ho=0,_t=[],wt=0,un=null,ca=1,ua="";function an(e,t){Zn[Yn++]=Ho,Zn[Yn++]=Vo,Vo=e,Ho=t}function Xg(e,t,a){_t[wt++]=ca,_t[wt++]=ua,_t[wt++]=un,un=e;var n=ca;e=ua;var r=32-Ut(n)-1;n&=~(1<<r),a+=1;var l=32-Ut(t)+r;if(30<l){var o=r-r%5;l=(n&(1<<o)-1).toString(32),n>>=o,r-=o,ca=1<<32-Ut(t)+r|a<<r|n,ua=l+e}else ca=1<<l|a<<r|n,ua=e}function Xd(e){e.return!==null&&(an(e,1),Xg(e,1,0))}function Jd(e){for(;e===Vo;)Vo=Zn[--Yn],Zn[Yn]=null,Ho=Zn[--Yn],Zn[Yn]=null;for(;e===un;)un=_t[--wt],_t[wt]=null,ua=_t[--wt],_t[wt]=null,ca=_t[--wt],_t[wt]=null}var st=null,it=null,ae=!1,zt=null;function Jg(e,t){var a=xt(5,null,null,0);a.elementType="DELETED",a.stateNode=t,a.return=e,t=e.deletions,t===null?(e.deletions=[a],e.flags|=16):t.push(a)}function Em(e,t){switch(e.tag){case 5:var a=e.type;return t=t.nodeType!==1||a.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,st=e,it=Oa(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,st=e,it=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(a=un!==null?{id:ca,overflow:ua}:null,e.memoizedState={dehydrated:t,treeContext:a,retryLane:1073741824},a=xt(18,null,null,0),a.stateNode=t,a.return=e,e.child=a,st=e,it=null,!0):!1;default:return!1}}function yd(e){return(e.mode&1)!==0&&(e.flags&128)===0}function bd(e){if(ae){var t=it;if(t){var a=t;if(!Em(e,t)){if(yd(e))throw Error(I(418));t=Oa(a.nextSibling);var n=st;t&&Em(e,t)?Jg(n,a):(e.flags=e.flags&-4097|2,ae=!1,st=e)}}else{if(yd(e))throw Error(I(418));e.flags=e.flags&-4097|2,ae=!1,st=e}}}function Nm(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;st=e}function vo(e){if(e!==st)return!1;if(!ae)return Nm(e),ae=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!gd(e.type,e.memoizedProps)),t&&(t=it)){if(yd(e))throw ep(),Error(I(418));for(;t;)Jg(e,t),t=Oa(t.nextSibling)}if(Nm(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(I(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"){if(t===0){it=Oa(e.nextSibling);break e}t--}else a!=="$"&&a!=="$!"&&a!=="$?"||t++}e=e.nextSibling}it=null}}else it=st?Oa(e.stateNode.nextSibling):null;return!0}function ep(){for(var e=it;e;)e=Oa(e.nextSibling)}function sr(){it=st=null,ae=!1}function ec(e){zt===null?zt=[e]:zt.push(e)}var ov=ya.ReactCurrentBatchConfig;function $r(e,t,a){if(e=a.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(I(309));var n=a.stateNode}if(!n)throw Error(I(147,e));var r=n,l=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===l?t.ref:(t=function(o){var i=r.refs;o===null?delete i[l]:i[l]=o},t._stringRef=l,t)}if(typeof e!="string")throw Error(I(284));if(!a._owner)throw Error(I(290,e))}return e}function _o(e,t){throw e=Object.prototype.toString.call(t),Error(I(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Mm(e){var t=e._init;return t(e._payload)}function tp(e){function t(f,m){if(e){var p=f.deletions;p===null?(f.deletions=[m],f.flags|=16):p.push(m)}}function a(f,m){if(!e)return null;for(;m!==null;)t(f,m),m=m.sibling;return null}function n(f,m){for(f=new Map;m!==null;)m.key!==null?f.set(m.key,m):f.set(m.index,m),m=m.sibling;return f}function r(f,m){return f=Fa(f,m),f.index=0,f.sibling=null,f}function l(f,m,p){return f.index=p,e?(p=f.alternate,p!==null?(p=p.index,p<m?(f.flags|=2,m):p):(f.flags|=2,m)):(f.flags|=1048576,m)}function o(f){return e&&f.alternate===null&&(f.flags|=2),f}function i(f,m,p,y){return m===null||m.tag!==6?(m=Fs(p,f.mode,y),m.return=f,m):(m=r(m,p),m.return=f,m)}function s(f,m,p,y){var _=p.type;return _===qn?c(f,m,p.props.children,y,p.key):m!==null&&(m.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===Ea&&Mm(_)===m.type)?(y=r(m,p.props),y.ref=$r(f,m,p),y.return=f,y):(y=Ro(p.type,p.key,p.props,null,f.mode,y),y.ref=$r(f,m,p),y.return=f,y)}function d(f,m,p,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==p.containerInfo||m.stateNode.implementation!==p.implementation?(m=qs(p,f.mode,y),m.return=f,m):(m=r(m,p.children||[]),m.return=f,m)}function c(f,m,p,y,_){return m===null||m.tag!==7?(m=dn(p,f.mode,y,_),m.return=f,m):(m=r(m,p),m.return=f,m)}function u(f,m,p){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Fs(""+m,f.mode,p),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case ro:return p=Ro(m.type,m.key,m.props,null,f.mode,p),p.ref=$r(f,null,m),p.return=f,p;case Fn:return m=qs(m,f.mode,p),m.return=f,m;case Ea:var y=m._init;return u(f,y(m._payload),p)}if(Zr(m)||Br(m))return m=dn(m,f.mode,p,null),m.return=f,m;_o(f,m)}return null}function g(f,m,p,y){var _=m!==null?m.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return _!==null?null:i(f,m,""+p,y);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case ro:return p.key===_?s(f,m,p,y):null;case Fn:return p.key===_?d(f,m,p,y):null;case Ea:return _=p._init,g(f,m,_(p._payload),y)}if(Zr(p)||Br(p))return _!==null?null:c(f,m,p,y,null);_o(f,p)}return null}function h(f,m,p,y,_){if(typeof y=="string"&&y!==""||typeof y=="number")return f=f.get(p)||null,i(m,f,""+y,_);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ro:return f=f.get(y.key===null?p:y.key)||null,s(m,f,y,_);case Fn:return f=f.get(y.key===null?p:y.key)||null,d(m,f,y,_);case Ea:var k=y._init;return h(f,m,p,k(y._payload),_)}if(Zr(y)||Br(y))return f=f.get(p)||null,c(m,f,y,_,null);_o(m,y)}return null}function b(f,m,p,y){for(var _=null,k=null,C=m,S=m=0,D=null;C!==null&&S<p.length;S++){C.index>S?(D=C,C=null):D=C.sibling;var E=g(f,C,p[S],y);if(E===null){C===null&&(C=D);break}e&&C&&E.alternate===null&&t(f,C),m=l(E,m,S),k===null?_=E:k.sibling=E,k=E,C=D}if(S===p.length)return a(f,C),ae&&an(f,S),_;if(C===null){for(;S<p.length;S++)C=u(f,p[S],y),C!==null&&(m=l(C,m,S),k===null?_=C:k.sibling=C,k=C);return ae&&an(f,S),_}for(C=n(f,C);S<p.length;S++)D=h(C,f,S,p[S],y),D!==null&&(e&&D.alternate!==null&&C.delete(D.key===null?S:D.key),m=l(D,m,S),k===null?_=D:k.sibling=D,k=D);return e&&C.forEach(function(M){return t(f,M)}),ae&&an(f,S),_}function v(f,m,p,y){var _=Br(p);if(typeof _!="function")throw Error(I(150));if(p=_.call(p),p==null)throw Error(I(151));for(var k=_=null,C=m,S=m=0,D=null,E=p.next();C!==null&&!E.done;S++,E=p.next()){C.index>S?(D=C,C=null):D=C.sibling;var M=g(f,C,E.value,y);if(M===null){C===null&&(C=D);break}e&&C&&M.alternate===null&&t(f,C),m=l(M,m,S),k===null?_=M:k.sibling=M,k=M,C=D}if(E.done)return a(f,C),ae&&an(f,S),_;if(C===null){for(;!E.done;S++,E=p.next())E=u(f,E.value,y),E!==null&&(m=l(E,m,S),k===null?_=E:k.sibling=E,k=E);return ae&&an(f,S),_}for(C=n(f,C);!E.done;S++,E=p.next())E=h(C,f,S,E.value,y),E!==null&&(e&&E.alternate!==null&&C.delete(E.key===null?S:E.key),m=l(E,m,S),k===null?_=E:k.sibling=E,k=E);return e&&C.forEach(function(T){return t(f,T)}),ae&&an(f,S),_}function w(f,m,p,y){if(typeof p=="object"&&p!==null&&p.type===qn&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case ro:e:{for(var _=p.key,k=m;k!==null;){if(k.key===_){if(_=p.type,_===qn){if(k.tag===7){a(f,k.sibling),m=r(k,p.props.children),m.return=f,f=m;break e}}else if(k.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===Ea&&Mm(_)===k.type){a(f,k.sibling),m=r(k,p.props),m.ref=$r(f,k,p),m.return=f,f=m;break e}a(f,k);break}else t(f,k);k=k.sibling}p.type===qn?(m=dn(p.props.children,f.mode,y,p.key),m.return=f,f=m):(y=Ro(p.type,p.key,p.props,null,f.mode,y),y.ref=$r(f,m,p),y.return=f,f=y)}return o(f);case Fn:e:{for(k=p.key;m!==null;){if(m.key===k)if(m.tag===4&&m.stateNode.containerInfo===p.containerInfo&&m.stateNode.implementation===p.implementation){a(f,m.sibling),m=r(m,p.children||[]),m.return=f,f=m;break e}else{a(f,m);break}else t(f,m);m=m.sibling}m=qs(p,f.mode,y),m.return=f,f=m}return o(f);case Ea:return k=p._init,w(f,m,k(p._payload),y)}if(Zr(p))return b(f,m,p,y);if(Br(p))return v(f,m,p,y);_o(f,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,m!==null&&m.tag===6?(a(f,m.sibling),m=r(m,p),m.return=f,f=m):(a(f,m),m=Fs(p,f.mode,y),m.return=f,f=m),o(f)):a(f,m)}return w}var dr=tp(!0),ap=tp(!1),Wo=Ha(null),Ko=null,Qn=null,tc=null;function ac(){tc=Qn=Ko=null}function nc(e){var t=Wo.current;J(Wo),e._currentValue=t}function vd(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function rr(e,t){Ko=e,tc=Qn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Ye=!0),e.firstContext=null)}function Ct(e){var t=e._currentValue;if(tc!==e)if(e={context:e,memoizedValue:t,next:null},Qn===null){if(Ko===null)throw Error(I(308));Qn=e,Ko.dependencies={lanes:0,firstContext:e}}else Qn=Qn.next=e;return t}var ln=null;function rc(e){ln===null?ln=[e]:ln.push(e)}function np(e,t,a,n){var r=t.interleaved;return r===null?(a.next=a,rc(t)):(a.next=r.next,r.next=a),t.interleaved=a,fa(e,n)}function fa(e,t){e.lanes|=t;var a=e.alternate;for(a!==null&&(a.lanes|=t),a=e,e=e.return;e!==null;)e.childLanes|=t,a=e.alternate,a!==null&&(a.childLanes|=t),a=e,e=e.return;return a.tag===3?a.stateNode:null}var Na=!1;function lc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function rp(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function ma(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function ja(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(G&2)!==0){var r=n.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),n.pending=t,fa(e,a)}return r=n.interleaved,r===null?(t.next=t,rc(n)):(t.next=r.next,r.next=t),n.interleaved=t,fa(e,a)}function Lo(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194240)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,$d(e,a)}}function Pm(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var r=null,l=null;if(a=a.firstBaseUpdate,a!==null){do{var o={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};l===null?r=l=o:l=l.next=o,a=a.next}while(a!==null);l===null?r=l=t:l=l.next=t}else r=l=t;a={baseState:n.baseState,firstBaseUpdate:r,lastBaseUpdate:l,shared:n.shared,effects:n.effects},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}function Zo(e,t,a,n){var r=e.updateQueue;Na=!1;var l=r.firstBaseUpdate,o=r.lastBaseUpdate,i=r.shared.pending;if(i!==null){r.shared.pending=null;var s=i,d=s.next;s.next=null,o===null?l=d:o.next=d,o=s;var c=e.alternate;c!==null&&(c=c.updateQueue,i=c.lastBaseUpdate,i!==o&&(i===null?c.firstBaseUpdate=d:i.next=d,c.lastBaseUpdate=s))}if(l!==null){var u=r.baseState;o=0,c=d=s=null,i=l;do{var g=i.lane,h=i.eventTime;if((n&g)===g){c!==null&&(c=c.next={eventTime:h,lane:0,tag:i.tag,payload:i.payload,callback:i.callback,next:null});e:{var b=e,v=i;switch(g=t,h=a,v.tag){case 1:if(b=v.payload,typeof b=="function"){u=b.call(h,u,g);break e}u=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=v.payload,g=typeof b=="function"?b.call(h,u,g):b,g==null)break e;u=le({},u,g);break e;case 2:Na=!0}}i.callback!==null&&i.lane!==0&&(e.flags|=64,g=r.effects,g===null?r.effects=[i]:g.push(i))}else h={eventTime:h,lane:g,tag:i.tag,payload:i.payload,callback:i.callback,next:null},c===null?(d=c=h,s=u):c=c.next=h,o|=g;if(i=i.next,i===null){if(i=r.shared.pending,i===null)break;g=i,i=g.next,g.next=null,r.lastBaseUpdate=g,r.shared.pending=null}}while(!0);if(c===null&&(s=u),r.baseState=s,r.firstBaseUpdate=d,r.lastBaseUpdate=c,t=r.shared.interleaved,t!==null){r=t;do o|=r.lane,r=r.next;while(r!==t)}else l===null&&(r.shared.lanes=0);gn|=o,e.lanes=o,e.memoizedState=u}}function Rm(e,t,a){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var n=e[t],r=n.callback;if(r!==null){if(n.callback=null,n=a,typeof r!="function")throw Error(I(191,r));r.call(n)}}}var Ll={},Kt=Ha(Ll),bl=Ha(Ll),vl=Ha(Ll);function on(e){if(e===Ll)throw Error(I(174));return e}function oc(e,t){switch(Q(vl,t),Q(bl,e),Q(Kt,Ll),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Js(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Js(t,e)}J(Kt),Q(Kt,t)}function cr(){J(Kt),J(bl),J(vl)}function lp(e){on(vl.current);var t=on(Kt.current),a=Js(t,e.type);t!==a&&(Q(bl,e),Q(Kt,a))}function ic(e){bl.current===e&&(J(Kt),J(bl))}var ne=Ha(0);function Yo(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Us=[];function sc(){for(var e=0;e<Us.length;e++)Us[e]._workInProgressVersionPrimary=null;Us.length=0}var Do=ya.ReactCurrentDispatcher,As=ya.ReactCurrentBatchConfig,mn=0,re=null,ve=null,Ce=null,Qo=!1,nl=!1,_l=0,iv=0;function Re(){throw Error(I(321))}function dc(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Ot(e[a],t[a]))return!1;return!0}function cc(e,t,a,n,r,l){if(mn=l,re=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Do.current=e===null||e.memoizedState===null?uv:mv,e=a(n,r),nl){l=0;do{if(nl=!1,_l=0,25<=l)throw Error(I(301));l+=1,Ce=ve=null,t.updateQueue=null,Do.current=gv,e=a(n,r)}while(nl)}if(Do.current=Xo,t=ve!==null&&ve.next!==null,mn=0,Ce=ve=re=null,Qo=!1,t)throw Error(I(300));return e}function uc(){var e=_l!==0;return _l=0,e}function Vt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ce===null?re.memoizedState=Ce=e:Ce=Ce.next=e,Ce}function St(){if(ve===null){var e=re.alternate;e=e!==null?e.memoizedState:null}else e=ve.next;var t=Ce===null?re.memoizedState:Ce.next;if(t!==null)Ce=t,ve=e;else{if(e===null)throw Error(I(310));ve=e,e={memoizedState:ve.memoizedState,baseState:ve.baseState,baseQueue:ve.baseQueue,queue:ve.queue,next:null},Ce===null?re.memoizedState=Ce=e:Ce=Ce.next=e}return Ce}function wl(e,t){return typeof t=="function"?t(e):t}function Os(e){var t=St(),a=t.queue;if(a===null)throw Error(I(311));a.lastRenderedReducer=e;var n=ve,r=n.baseQueue,l=a.pending;if(l!==null){if(r!==null){var o=r.next;r.next=l.next,l.next=o}n.baseQueue=r=l,a.pending=null}if(r!==null){l=r.next,n=n.baseState;var i=o=null,s=null,d=l;do{var c=d.lane;if((mn&c)===c)s!==null&&(s=s.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),n=d.hasEagerState?d.eagerState:e(n,d.action);else{var u={lane:c,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};s===null?(i=s=u,o=n):s=s.next=u,re.lanes|=c,gn|=c}d=d.next}while(d!==null&&d!==l);s===null?o=n:s.next=i,Ot(n,t.memoizedState)||(Ye=!0),t.memoizedState=n,t.baseState=o,t.baseQueue=s,a.lastRenderedState=n}if(e=a.interleaved,e!==null){r=e;do l=r.lane,re.lanes|=l,gn|=l,r=r.next;while(r!==e)}else r===null&&(a.lanes=0);return[t.memoizedState,a.dispatch]}function js(e){var t=St(),a=t.queue;if(a===null)throw Error(I(311));a.lastRenderedReducer=e;var n=a.dispatch,r=a.pending,l=t.memoizedState;if(r!==null){a.pending=null;var o=r=r.next;do l=e(l,o.action),o=o.next;while(o!==r);Ot(l,t.memoizedState)||(Ye=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),a.lastRenderedState=l}return[l,n]}function op(){}function ip(e,t){var a=re,n=St(),r=t(),l=!Ot(n.memoizedState,r);if(l&&(n.memoizedState=r,Ye=!0),n=n.queue,mc(cp.bind(null,a,n,e),[e]),n.getSnapshot!==t||l||Ce!==null&&Ce.memoizedState.tag&1){if(a.flags|=2048,xl(9,dp.bind(null,a,n,r,t),void 0,null),Se===null)throw Error(I(349));(mn&30)!==0||sp(a,t,r)}return r}function sp(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=re.updateQueue,t===null?(t={lastEffect:null,stores:null},re.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function dp(e,t,a,n){t.value=a,t.getSnapshot=n,up(t)&&mp(e)}function cp(e,t,a){return a(function(){up(t)&&mp(e)})}function up(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Ot(e,a)}catch{return!0}}function mp(e){var t=fa(e,1);t!==null&&At(t,e,1,-1)}function Tm(e){var t=Vt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:wl,lastRenderedState:e},t.queue=e,e=e.dispatch=cv.bind(null,re,e),[t.memoizedState,e]}function xl(e,t,a,n){return e={tag:e,create:t,destroy:a,deps:n,next:null},t=re.updateQueue,t===null?(t={lastEffect:null,stores:null},re.updateQueue=t,t.lastEffect=e.next=e):(a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e)),e}function gp(){return St().memoizedState}function Eo(e,t,a,n){var r=Vt();re.flags|=e,r.memoizedState=xl(1|t,a,void 0,n===void 0?null:n)}function ci(e,t,a,n){var r=St();n=n===void 0?null:n;var l=void 0;if(ve!==null){var o=ve.memoizedState;if(l=o.destroy,n!==null&&dc(n,o.deps)){r.memoizedState=xl(t,a,l,n);return}}re.flags|=e,r.memoizedState=xl(1|t,a,l,n)}function zm(e,t){return Eo(8390656,8,e,t)}function mc(e,t){return ci(2048,8,e,t)}function pp(e,t){return ci(4,2,e,t)}function fp(e,t){return ci(4,4,e,t)}function hp(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function yp(e,t,a){return a=a!=null?a.concat([e]):null,ci(4,4,hp.bind(null,t,e),a)}function gc(){}function bp(e,t){var a=St();t=t===void 0?null:t;var n=a.memoizedState;return n!==null&&t!==null&&dc(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function vp(e,t){var a=St();t=t===void 0?null:t;var n=a.memoizedState;return n!==null&&t!==null&&dc(t,n[1])?n[0]:(e=e(),a.memoizedState=[e,t],e)}function _p(e,t,a){return(mn&21)===0?(e.baseState&&(e.baseState=!1,Ye=!0),e.memoizedState=a):(Ot(a,t)||(a=Sg(),re.lanes|=a,gn|=a,e.baseState=!0),t)}function sv(e,t){var a=W;W=a!==0&&4>a?a:4,e(!0);var n=As.transition;As.transition={};try{e(!1),t()}finally{W=a,As.transition=n}}function wp(){return St().memoizedState}function dv(e,t,a){var n=Ga(e);if(a={lane:n,action:a,hasEagerState:!1,eagerState:null,next:null},xp(e))kp(t,a);else if(a=np(e,t,a,n),a!==null){var r=qe();At(a,e,n,r),Cp(a,t,n)}}function cv(e,t,a){var n=Ga(e),r={lane:n,action:a,hasEagerState:!1,eagerState:null,next:null};if(xp(e))kp(t,r);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var o=t.lastRenderedState,i=l(o,a);if(r.hasEagerState=!0,r.eagerState=i,Ot(i,o)){var s=t.interleaved;s===null?(r.next=r,rc(t)):(r.next=s.next,s.next=r),t.interleaved=r;return}}catch{}a=np(e,t,r,n),a!==null&&(r=qe(),At(a,e,n,r),Cp(a,t,n))}}function xp(e){var t=e.alternate;return e===re||t!==null&&t===re}function kp(e,t){nl=Qo=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Cp(e,t,a){if((a&4194240)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,$d(e,a)}}var Xo={readContext:Ct,useCallback:Re,useContext:Re,useEffect:Re,useImperativeHandle:Re,useInsertionEffect:Re,useLayoutEffect:Re,useMemo:Re,useReducer:Re,useRef:Re,useState:Re,useDebugValue:Re,useDeferredValue:Re,useTransition:Re,useMutableSource:Re,useSyncExternalStore:Re,useId:Re,unstable_isNewReconciler:!1},uv={readContext:Ct,useCallback:function(e,t){return Vt().memoizedState=[e,t===void 0?null:t],e},useContext:Ct,useEffect:zm,useImperativeHandle:function(e,t,a){return a=a!=null?a.concat([e]):null,Eo(4194308,4,hp.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Eo(4194308,4,e,t)},useInsertionEffect:function(e,t){return Eo(4,2,e,t)},useMemo:function(e,t){var a=Vt();return t=t===void 0?null:t,e=e(),a.memoizedState=[e,t],e},useReducer:function(e,t,a){var n=Vt();return t=a!==void 0?a(t):t,n.memoizedState=n.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},n.queue=e,e=e.dispatch=dv.bind(null,re,e),[n.memoizedState,e]},useRef:function(e){var t=Vt();return e={current:e},t.memoizedState=e},useState:Tm,useDebugValue:gc,useDeferredValue:function(e){return Vt().memoizedState=e},useTransition:function(){var e=Tm(!1),t=e[0];return e=sv.bind(null,e[1]),Vt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,a){var n=re,r=Vt();if(ae){if(a===void 0)throw Error(I(407));a=a()}else{if(a=t(),Se===null)throw Error(I(349));(mn&30)!==0||sp(n,t,a)}r.memoizedState=a;var l={value:a,getSnapshot:t};return r.queue=l,zm(cp.bind(null,n,l,e),[e]),n.flags|=2048,xl(9,dp.bind(null,n,l,a,t),void 0,null),a},useId:function(){var e=Vt(),t=Se.identifierPrefix;if(ae){var a=ua,n=ca;a=(n&~(1<<32-Ut(n)-1)).toString(32)+a,t=":"+t+"R"+a,a=_l++,0<a&&(t+="H"+a.toString(32)),t+=":"}else a=iv++,t=":"+t+"r"+a.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},mv={readContext:Ct,useCallback:bp,useContext:Ct,useEffect:mc,useImperativeHandle:yp,useInsertionEffect:pp,useLayoutEffect:fp,useMemo:vp,useReducer:Os,useRef:gp,useState:function(){return Os(wl)},useDebugValue:gc,useDeferredValue:function(e){var t=St();return _p(t,ve.memoizedState,e)},useTransition:function(){var e=Os(wl)[0],t=St().memoizedState;return[e,t]},useMutableSource:op,useSyncExternalStore:ip,useId:wp,unstable_isNewReconciler:!1},gv={readContext:Ct,useCallback:bp,useContext:Ct,useEffect:mc,useImperativeHandle:yp,useInsertionEffect:pp,useLayoutEffect:fp,useMemo:vp,useReducer:js,useRef:gp,useState:function(){return js(wl)},useDebugValue:gc,useDeferredValue:function(e){var t=St();return ve===null?t.memoizedState=e:_p(t,ve.memoizedState,e)},useTransition:function(){var e=js(wl)[0],t=St().memoizedState;return[e,t]},useMutableSource:op,useSyncExternalStore:ip,useId:wp,unstable_isNewReconciler:!1};function Rt(e,t){if(e&&e.defaultProps){t=le({},t),e=e.defaultProps;for(var a in e)t[a]===void 0&&(t[a]=e[a]);return t}return t}function _d(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:le({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var ui={isMounted:function(e){return(e=e._reactInternals)?hn(e)===e:!1},enqueueSetState:function(e,t,a){e=e._reactInternals;var n=qe(),r=Ga(e),l=ma(n,r);l.payload=t,a!=null&&(l.callback=a),t=ja(e,l,r),t!==null&&(At(t,e,r,n),Lo(t,e,r))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=qe(),r=Ga(e),l=ma(n,r);l.tag=1,l.payload=t,a!=null&&(l.callback=a),t=ja(e,l,r),t!==null&&(At(t,e,r,n),Lo(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=qe(),n=Ga(e),r=ma(a,n);r.tag=2,t!=null&&(r.callback=t),t=ja(e,r,n),t!==null&&(At(t,e,n,a),Lo(t,e,n))}};function Um(e,t,a,n,r,l,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,l,o):t.prototype&&t.prototype.isPureReactComponent?!pl(a,n)||!pl(r,l):!0}function Sp(e,t,a){var n=!1,r=$a,l=t.contextType;return typeof l=="object"&&l!==null?l=Ct(l):(r=Xe(t)?cn:Ue.current,n=t.contextTypes,l=(n=n!=null)?ir(e,r):$a),t=new t(a,l),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ui,e.stateNode=t,t._reactInternals=e,n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=r,e.__reactInternalMemoizedMaskedChildContext=l),t}function Am(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&ui.enqueueReplaceState(t,t.state,null)}function wd(e,t,a,n){var r=e.stateNode;r.props=a,r.state=e.memoizedState,r.refs={},lc(e);var l=t.contextType;typeof l=="object"&&l!==null?r.context=Ct(l):(l=Xe(t)?cn:Ue.current,r.context=ir(e,l)),r.state=e.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&(_d(e,t,l,a),r.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(t=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),t!==r.state&&ui.enqueueReplaceState(r,r.state,null),Zo(e,a,r,n),r.state=e.memoizedState),typeof r.componentDidMount=="function"&&(e.flags|=4194308)}function ur(e,t){try{var a="",n=t;do a+=qb(n),n=n.return;while(n);var r=a}catch(l){r=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:t,stack:r,digest:null}}function Bs(e,t,a){return{value:e,source:null,stack:a??null,digest:t??null}}function xd(e,t){try{console.error(t.value)}catch(a){setTimeout(function(){throw a})}}var pv=typeof WeakMap=="function"?WeakMap:Map;function Ip(e,t,a){a=ma(-1,a),a.tag=3,a.payload={element:null};var n=t.value;return a.callback=function(){ei||(ei=!0,Pd=n),xd(e,t)},a}function Lp(e,t,a){a=ma(-1,a),a.tag=3;var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var r=t.value;a.payload=function(){return n(r)},a.callback=function(){xd(e,t)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(a.callback=function(){xd(e,t),typeof n!="function"&&(Ba===null?Ba=new Set([this]):Ba.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),a}function Om(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new pv;var r=new Set;n.set(t,r)}else r=n.get(t),r===void 0&&(r=new Set,n.set(t,r));r.has(a)||(r.add(a),e=Dv.bind(null,e,t,a),t.then(e,e))}function jm(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Bm(e,t,a,n,r){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(t=ma(-1,1),t.tag=2,ja(a,t,1))),a.lanes|=1),e):(e.flags|=65536,e.lanes=r,e)}var fv=ya.ReactCurrentOwner,Ye=!1;function Fe(e,t,a,n){t.child=e===null?ap(t,null,a,n):dr(t,e.child,a,n)}function Gm(e,t,a,n,r){a=a.render;var l=t.ref;return rr(t,r),n=cc(e,t,a,n,l,r),a=uc(),e!==null&&!Ye?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,ha(e,t,r)):(ae&&a&&Xd(t),t.flags|=1,Fe(e,t,n,r),t.child)}function Fm(e,t,a,n,r){if(e===null){var l=a.type;return typeof l=="function"&&!wc(l)&&l.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(t.tag=15,t.type=l,Dp(e,t,l,n,r)):(e=Ro(a.type,null,n,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,(e.lanes&r)===0){var o=l.memoizedProps;if(a=a.compare,a=a!==null?a:pl,a(o,n)&&e.ref===t.ref)return ha(e,t,r)}return t.flags|=1,e=Fa(l,n),e.ref=t.ref,e.return=t,t.child=e}function Dp(e,t,a,n,r){if(e!==null){var l=e.memoizedProps;if(pl(l,n)&&e.ref===t.ref)if(Ye=!1,t.pendingProps=n=l,(e.lanes&r)!==0)(e.flags&131072)!==0&&(Ye=!0);else return t.lanes=e.lanes,ha(e,t,r)}return kd(e,t,a,n,r)}function Ep(e,t,a){var n=t.pendingProps,r=n.children,l=e!==null?e.memoizedState:null;if(n.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Q(Jn,ot),ot|=a;else{if((a&1073741824)===0)return e=l!==null?l.baseLanes|a:a,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Q(Jn,ot),ot|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=l!==null?l.baseLanes:a,Q(Jn,ot),ot|=n}else l!==null?(n=l.baseLanes|a,t.memoizedState=null):n=a,Q(Jn,ot),ot|=n;return Fe(e,t,r,a),t.child}function Np(e,t){var a=t.ref;(e===null&&a!==null||e!==null&&e.ref!==a)&&(t.flags|=512,t.flags|=2097152)}function kd(e,t,a,n,r){var l=Xe(a)?cn:Ue.current;return l=ir(t,l),rr(t,r),a=cc(e,t,a,n,l,r),n=uc(),e!==null&&!Ye?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,ha(e,t,r)):(ae&&n&&Xd(t),t.flags|=1,Fe(e,t,a,r),t.child)}function qm(e,t,a,n,r){if(Xe(a)){var l=!0;$o(t)}else l=!1;if(rr(t,r),t.stateNode===null)No(e,t),Sp(t,a,n),wd(t,a,n,r),n=!0;else if(e===null){var o=t.stateNode,i=t.memoizedProps;o.props=i;var s=o.context,d=a.contextType;typeof d=="object"&&d!==null?d=Ct(d):(d=Xe(a)?cn:Ue.current,d=ir(t,d));var c=a.getDerivedStateFromProps,u=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";u||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==n||s!==d)&&Am(t,o,n,d),Na=!1;var g=t.memoizedState;o.state=g,Zo(t,n,o,r),s=t.memoizedState,i!==n||g!==s||Qe.current||Na?(typeof c=="function"&&(_d(t,a,c,n),s=t.memoizedState),(i=Na||Um(t,a,i,n,g,s,d))?(u||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=s),o.props=n,o.state=s,o.context=d,n=i):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{o=t.stateNode,rp(e,t),i=t.memoizedProps,d=t.type===t.elementType?i:Rt(t.type,i),o.props=d,u=t.pendingProps,g=o.context,s=a.contextType,typeof s=="object"&&s!==null?s=Ct(s):(s=Xe(a)?cn:Ue.current,s=ir(t,s));var h=a.getDerivedStateFromProps;(c=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==u||g!==s)&&Am(t,o,n,s),Na=!1,g=t.memoizedState,o.state=g,Zo(t,n,o,r);var b=t.memoizedState;i!==u||g!==b||Qe.current||Na?(typeof h=="function"&&(_d(t,a,h,n),b=t.memoizedState),(d=Na||Um(t,a,d,n,g,b,s)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(n,b,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(n,b,s)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=b),o.props=n,o.state=b,o.context=s,n=d):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),n=!1)}return Cd(e,t,a,n,l,r)}function Cd(e,t,a,n,r,l){Np(e,t);var o=(t.flags&128)!==0;if(!n&&!o)return r&&Dm(t,a,!1),ha(e,t,l);n=t.stateNode,fv.current=t;var i=o&&typeof a.getDerivedStateFromError!="function"?null:n.render();return t.flags|=1,e!==null&&o?(t.child=dr(t,e.child,null,l),t.child=dr(t,null,i,l)):Fe(e,t,i,l),t.memoizedState=n.state,r&&Dm(t,a,!0),t.child}function Mp(e){var t=e.stateNode;t.pendingContext?Lm(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Lm(e,t.context,!1),oc(e,t.containerInfo)}function $m(e,t,a,n,r){return sr(),ec(r),t.flags|=256,Fe(e,t,a,n),t.child}var Sd={dehydrated:null,treeContext:null,retryLane:0};function Id(e){return{baseLanes:e,cachePool:null,transitions:null}}function Pp(e,t,a){var n=t.pendingProps,r=ne.current,l=!1,o=(t.flags&128)!==0,i;if((i=o)||(i=e!==null&&e.memoizedState===null?!1:(r&2)!==0),i?(l=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(r|=1),Q(ne,r&1),e===null)return bd(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(o=n.children,e=n.fallback,l?(n=t.mode,l=t.child,o={mode:"hidden",children:o},(n&1)===0&&l!==null?(l.childLanes=0,l.pendingProps=o):l=pi(o,n,0,null),e=dn(e,n,a,null),l.return=t,e.return=t,l.sibling=e,t.child=l,t.child.memoizedState=Id(a),t.memoizedState=Sd,e):pc(t,o));if(r=e.memoizedState,r!==null&&(i=r.dehydrated,i!==null))return hv(e,t,o,n,i,r,a);if(l){l=n.fallback,o=t.mode,r=e.child,i=r.sibling;var s={mode:"hidden",children:n.children};return(o&1)===0&&t.child!==r?(n=t.child,n.childLanes=0,n.pendingProps=s,t.deletions=null):(n=Fa(r,s),n.subtreeFlags=r.subtreeFlags&14680064),i!==null?l=Fa(i,l):(l=dn(l,o,a,null),l.flags|=2),l.return=t,n.return=t,n.sibling=l,t.child=n,n=l,l=t.child,o=e.child.memoizedState,o=o===null?Id(a):{baseLanes:o.baseLanes|a,cachePool:null,transitions:o.transitions},l.memoizedState=o,l.childLanes=e.childLanes&~a,t.memoizedState=Sd,n}return l=e.child,e=l.sibling,n=Fa(l,{mode:"visible",children:n.children}),(t.mode&1)===0&&(n.lanes=a),n.return=t,n.sibling=null,e!==null&&(a=t.deletions,a===null?(t.deletions=[e],t.flags|=16):a.push(e)),t.child=n,t.memoizedState=null,n}function pc(e,t){return t=pi({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function wo(e,t,a,n){return n!==null&&ec(n),dr(t,e.child,null,a),e=pc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function hv(e,t,a,n,r,l,o){if(a)return t.flags&256?(t.flags&=-257,n=Bs(Error(I(422))),wo(e,t,o,n)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(l=n.fallback,r=t.mode,n=pi({mode:"visible",children:n.children},r,0,null),l=dn(l,r,o,null),l.flags|=2,n.return=t,l.return=t,n.sibling=l,t.child=n,(t.mode&1)!==0&&dr(t,e.child,null,o),t.child.memoizedState=Id(o),t.memoizedState=Sd,l);if((t.mode&1)===0)return wo(e,t,o,null);if(r.data==="$!"){if(n=r.nextSibling&&r.nextSibling.dataset,n)var i=n.dgst;return n=i,l=Error(I(419)),n=Bs(l,n,void 0),wo(e,t,o,n)}if(i=(o&e.childLanes)!==0,Ye||i){if(n=Se,n!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=(r&(n.suspendedLanes|o))!==0?0:r,r!==0&&r!==l.retryLane&&(l.retryLane=r,fa(e,r),At(n,e,r,-1))}return _c(),n=Bs(Error(I(421))),wo(e,t,o,n)}return r.data==="$?"?(t.flags|=128,t.child=e.child,t=Ev.bind(null,e),r._reactRetry=t,null):(e=l.treeContext,it=Oa(r.nextSibling),st=t,ae=!0,zt=null,e!==null&&(_t[wt++]=ca,_t[wt++]=ua,_t[wt++]=un,ca=e.id,ua=e.overflow,un=t),t=pc(t,n.children),t.flags|=4096,t)}function Vm(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),vd(e.return,t,a)}function Gs(e,t,a,n,r){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:r}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=n,l.tail=a,l.tailMode=r)}function Rp(e,t,a){var n=t.pendingProps,r=n.revealOrder,l=n.tail;if(Fe(e,t,n.children,a),n=ne.current,(n&2)!==0)n=n&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Vm(e,a,t);else if(e.tag===19)Vm(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}if(Q(ne,n),(t.mode&1)===0)t.memoizedState=null;else switch(r){case"forwards":for(a=t.child,r=null;a!==null;)e=a.alternate,e!==null&&Yo(e)===null&&(r=a),a=a.sibling;a=r,a===null?(r=t.child,t.child=null):(r=a.sibling,a.sibling=null),Gs(t,!1,r,a,l);break;case"backwards":for(a=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&Yo(e)===null){t.child=r;break}e=r.sibling,r.sibling=a,a=r,r=e}Gs(t,!0,a,null,l);break;case"together":Gs(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function No(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function ha(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),gn|=t.lanes,(a&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(I(153));if(t.child!==null){for(e=t.child,a=Fa(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Fa(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function yv(e,t,a){switch(t.tag){case 3:Mp(t),sr();break;case 5:lp(t);break;case 1:Xe(t.type)&&$o(t);break;case 4:oc(t,t.stateNode.containerInfo);break;case 10:var n=t.type._context,r=t.memoizedProps.value;Q(Wo,n._currentValue),n._currentValue=r;break;case 13:if(n=t.memoizedState,n!==null)return n.dehydrated!==null?(Q(ne,ne.current&1),t.flags|=128,null):(a&t.child.childLanes)!==0?Pp(e,t,a):(Q(ne,ne.current&1),e=ha(e,t,a),e!==null?e.sibling:null);Q(ne,ne.current&1);break;case 19:if(n=(a&t.childLanes)!==0,(e.flags&128)!==0){if(n)return Rp(e,t,a);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Q(ne,ne.current),n)break;return null;case 22:case 23:return t.lanes=0,Ep(e,t,a)}return ha(e,t,a)}var Tp,Ld,zp,Up;Tp=function(e,t){for(var a=t.child;a!==null;){if(a.tag===5||a.tag===6)e.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===t)break;for(;a.sibling===null;){if(a.return===null||a.return===t)return;a=a.return}a.sibling.return=a.return,a=a.sibling}};Ld=function(){};zp=function(e,t,a,n){var r=e.memoizedProps;if(r!==n){e=t.stateNode,on(Kt.current);var l=null;switch(a){case"input":r=Zs(e,r),n=Zs(e,n),l=[];break;case"select":r=le({},r,{value:void 0}),n=le({},n,{value:void 0}),l=[];break;case"textarea":r=Xs(e,r),n=Xs(e,n),l=[];break;default:typeof r.onClick!="function"&&typeof n.onClick=="function"&&(e.onclick=Fo)}ed(a,n);var o;a=null;for(d in r)if(!n.hasOwnProperty(d)&&r.hasOwnProperty(d)&&r[d]!=null)if(d==="style"){var i=r[d];for(o in i)i.hasOwnProperty(o)&&(a||(a={}),a[o]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(il.hasOwnProperty(d)?l||(l=[]):(l=l||[]).push(d,null));for(d in n){var s=n[d];if(i=r?.[d],n.hasOwnProperty(d)&&s!==i&&(s!=null||i!=null))if(d==="style")if(i){for(o in i)!i.hasOwnProperty(o)||s&&s.hasOwnProperty(o)||(a||(a={}),a[o]="");for(o in s)s.hasOwnProperty(o)&&i[o]!==s[o]&&(a||(a={}),a[o]=s[o])}else a||(l||(l=[]),l.push(d,a)),a=s;else d==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,i=i?i.__html:void 0,s!=null&&i!==s&&(l=l||[]).push(d,s)):d==="children"?typeof s!="string"&&typeof s!="number"||(l=l||[]).push(d,""+s):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(il.hasOwnProperty(d)?(s!=null&&d==="onScroll"&&X("scroll",e),l||i===s||(l=[])):(l=l||[]).push(d,s))}a&&(l=l||[]).push("style",a);var d=l;(t.updateQueue=d)&&(t.flags|=4)}};Up=function(e,t,a,n){a!==n&&(t.flags|=4)};function Vr(e,t){if(!ae)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function Te(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var r=e.child;r!==null;)a|=r.lanes|r.childLanes,n|=r.subtreeFlags&14680064,n|=r.flags&14680064,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)a|=r.lanes|r.childLanes,n|=r.subtreeFlags,n|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function bv(e,t,a){var n=t.pendingProps;switch(Jd(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Te(t),null;case 1:return Xe(t.type)&&qo(),Te(t),null;case 3:return n=t.stateNode,cr(),J(Qe),J(Ue),sc(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(vo(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,zt!==null&&(zd(zt),zt=null))),Ld(e,t),Te(t),null;case 5:ic(t);var r=on(vl.current);if(a=t.type,e!==null&&t.stateNode!=null)zp(e,t,a,n,r),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!n){if(t.stateNode===null)throw Error(I(166));return Te(t),null}if(e=on(Kt.current),vo(t)){n=t.stateNode,a=t.type;var l=t.memoizedProps;switch(n[Ht]=t,n[yl]=l,e=(t.mode&1)!==0,a){case"dialog":X("cancel",n),X("close",n);break;case"iframe":case"object":case"embed":X("load",n);break;case"video":case"audio":for(r=0;r<Qr.length;r++)X(Qr[r],n);break;case"source":X("error",n);break;case"img":case"image":case"link":X("error",n),X("load",n);break;case"details":X("toggle",n);break;case"input":Ju(n,l),X("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!l.multiple},X("invalid",n);break;case"textarea":tm(n,l),X("invalid",n)}ed(a,l),r=null;for(var o in l)if(l.hasOwnProperty(o)){var i=l[o];o==="children"?typeof i=="string"?n.textContent!==i&&(l.suppressHydrationWarning!==!0&&bo(n.textContent,i,e),r=["children",i]):typeof i=="number"&&n.textContent!==""+i&&(l.suppressHydrationWarning!==!0&&bo(n.textContent,i,e),r=["children",""+i]):il.hasOwnProperty(o)&&i!=null&&o==="onScroll"&&X("scroll",n)}switch(a){case"input":lo(n),em(n,l,!0);break;case"textarea":lo(n),am(n);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(n.onclick=Fo)}n=r,t.updateQueue=n,n!==null&&(t.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=cg(a)),e==="http://www.w3.org/1999/xhtml"?a==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof n.is=="string"?e=o.createElement(a,{is:n.is}):(e=o.createElement(a),a==="select"&&(o=e,n.multiple?o.multiple=!0:n.size&&(o.size=n.size))):e=o.createElementNS(e,a),e[Ht]=t,e[yl]=n,Tp(e,t,!1,!1),t.stateNode=e;e:{switch(o=td(a,n),a){case"dialog":X("cancel",e),X("close",e),r=n;break;case"iframe":case"object":case"embed":X("load",e),r=n;break;case"video":case"audio":for(r=0;r<Qr.length;r++)X(Qr[r],e);r=n;break;case"source":X("error",e),r=n;break;case"img":case"image":case"link":X("error",e),X("load",e),r=n;break;case"details":X("toggle",e),r=n;break;case"input":Ju(e,n),r=Zs(e,n),X("invalid",e);break;case"option":r=n;break;case"select":e._wrapperState={wasMultiple:!!n.multiple},r=le({},n,{value:void 0}),X("invalid",e);break;case"textarea":tm(e,n),r=Xs(e,n),X("invalid",e);break;default:r=n}ed(a,r),i=r;for(l in i)if(i.hasOwnProperty(l)){var s=i[l];l==="style"?gg(e,s):l==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&ug(e,s)):l==="children"?typeof s=="string"?(a!=="textarea"||s!=="")&&sl(e,s):typeof s=="number"&&sl(e,""+s):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(il.hasOwnProperty(l)?s!=null&&l==="onScroll"&&X("scroll",e):s!=null&&Od(e,l,s,o))}switch(a){case"input":lo(e),em(e,n,!1);break;case"textarea":lo(e),am(e);break;case"option":n.value!=null&&e.setAttribute("value",""+qa(n.value));break;case"select":e.multiple=!!n.multiple,l=n.value,l!=null?er(e,!!n.multiple,l,!1):n.defaultValue!=null&&er(e,!!n.multiple,n.defaultValue,!0);break;default:typeof r.onClick=="function"&&(e.onclick=Fo)}switch(a){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Te(t),null;case 6:if(e&&t.stateNode!=null)Up(e,t,e.memoizedProps,n);else{if(typeof n!="string"&&t.stateNode===null)throw Error(I(166));if(a=on(vl.current),on(Kt.current),vo(t)){if(n=t.stateNode,a=t.memoizedProps,n[Ht]=t,(l=n.nodeValue!==a)&&(e=st,e!==null))switch(e.tag){case 3:bo(n.nodeValue,a,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&bo(n.nodeValue,a,(e.mode&1)!==0)}l&&(t.flags|=4)}else n=(a.nodeType===9?a:a.ownerDocument).createTextNode(n),n[Ht]=t,t.stateNode=n}return Te(t),null;case 13:if(J(ne),n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ae&&it!==null&&(t.mode&1)!==0&&(t.flags&128)===0)ep(),sr(),t.flags|=98560,l=!1;else if(l=vo(t),n!==null&&n.dehydrated!==null){if(e===null){if(!l)throw Error(I(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(I(317));l[Ht]=t}else sr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Te(t),l=!1}else zt!==null&&(zd(zt),zt=null),l=!0;if(!l)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=a,t):(n=n!==null,n!==(e!==null&&e.memoizedState!==null)&&n&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(ne.current&1)!==0?_e===0&&(_e=3):_c())),t.updateQueue!==null&&(t.flags|=4),Te(t),null);case 4:return cr(),Ld(e,t),e===null&&fl(t.stateNode.containerInfo),Te(t),null;case 10:return nc(t.type._context),Te(t),null;case 17:return Xe(t.type)&&qo(),Te(t),null;case 19:if(J(ne),l=t.memoizedState,l===null)return Te(t),null;if(n=(t.flags&128)!==0,o=l.rendering,o===null)if(n)Vr(l,!1);else{if(_e!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=Yo(e),o!==null){for(t.flags|=128,Vr(l,!1),n=o.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),t.subtreeFlags=0,n=a,a=t.child;a!==null;)l=a,e=n,l.flags&=14680066,o=l.alternate,o===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=o.childLanes,l.lanes=o.lanes,l.child=o.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=o.memoizedProps,l.memoizedState=o.memoizedState,l.updateQueue=o.updateQueue,l.type=o.type,e=o.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),a=a.sibling;return Q(ne,ne.current&1|2),t.child}e=e.sibling}l.tail!==null&&de()>mr&&(t.flags|=128,n=!0,Vr(l,!1),t.lanes=4194304)}else{if(!n)if(e=Yo(o),e!==null){if(t.flags|=128,n=!0,a=e.updateQueue,a!==null&&(t.updateQueue=a,t.flags|=4),Vr(l,!0),l.tail===null&&l.tailMode==="hidden"&&!o.alternate&&!ae)return Te(t),null}else 2*de()-l.renderingStartTime>mr&&a!==1073741824&&(t.flags|=128,n=!0,Vr(l,!1),t.lanes=4194304);l.isBackwards?(o.sibling=t.child,t.child=o):(a=l.last,a!==null?a.sibling=o:t.child=o,l.last=o)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=de(),t.sibling=null,a=ne.current,Q(ne,n?a&1|2:a&1),t):(Te(t),null);case 22:case 23:return vc(),n=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==n&&(t.flags|=8192),n&&(t.mode&1)!==0?(ot&1073741824)!==0&&(Te(t),t.subtreeFlags&6&&(t.flags|=8192)):Te(t),null;case 24:return null;case 25:return null}throw Error(I(156,t.tag))}function vv(e,t){switch(Jd(t),t.tag){case 1:return Xe(t.type)&&qo(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return cr(),J(Qe),J(Ue),sc(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return ic(t),null;case 13:if(J(ne),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(I(340));sr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return J(ne),null;case 4:return cr(),null;case 10:return nc(t.type._context),null;case 22:case 23:return vc(),null;case 24:return null;default:return null}}var xo=!1,ze=!1,_v=typeof WeakSet=="function"?WeakSet:Set,N=null;function Xn(e,t){var a=e.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(n){ie(e,t,n)}else a.current=null}function Dd(e,t,a){try{a()}catch(n){ie(e,t,n)}}var Hm=!1;function wv(e,t){if(ud=jo,e=Gg(),Qd(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var r=n.anchorOffset,l=n.focusNode;n=n.focusOffset;try{a.nodeType,l.nodeType}catch{a=null;break e}var o=0,i=-1,s=-1,d=0,c=0,u=e,g=null;t:for(;;){for(var h;u!==a||r!==0&&u.nodeType!==3||(i=o+r),u!==l||n!==0&&u.nodeType!==3||(s=o+n),u.nodeType===3&&(o+=u.nodeValue.length),(h=u.firstChild)!==null;)g=u,u=h;for(;;){if(u===e)break t;if(g===a&&++d===r&&(i=o),g===l&&++c===n&&(s=o),(h=u.nextSibling)!==null)break;u=g,g=u.parentNode}u=h}a=i===-1||s===-1?null:{start:i,end:s}}else a=null}a=a||{start:0,end:0}}else a=null;for(md={focusedElem:e,selectionRange:a},jo=!1,N=t;N!==null;)if(t=N,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,N=e;else for(;N!==null;){t=N;try{var b=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(b!==null){var v=b.memoizedProps,w=b.memoizedState,f=t.stateNode,m=f.getSnapshotBeforeUpdate(t.elementType===t.type?v:Rt(t.type,v),w);f.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var p=t.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(I(163))}}catch(y){ie(t,t.return,y)}if(e=t.sibling,e!==null){e.return=t.return,N=e;break}N=t.return}return b=Hm,Hm=!1,b}function rl(e,t,a){var n=t.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var r=n=n.next;do{if((r.tag&e)===e){var l=r.destroy;r.destroy=void 0,l!==void 0&&Dd(t,a,l)}r=r.next}while(r!==n)}}function mi(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var a=t=t.next;do{if((a.tag&e)===e){var n=a.create;a.destroy=n()}a=a.next}while(a!==t)}}function Ed(e){var t=e.ref;if(t!==null){var a=e.stateNode;e.tag,e=a,typeof t=="function"?t(e):t.current=e}}function Ap(e){var t=e.alternate;t!==null&&(e.alternate=null,Ap(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ht],delete t[yl],delete t[fd],delete t[nv],delete t[rv])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Op(e){return e.tag===5||e.tag===3||e.tag===4}function Wm(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Op(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Nd(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.nodeType===8?a.parentNode.insertBefore(e,t):a.insertBefore(e,t):(a.nodeType===8?(t=a.parentNode,t.insertBefore(e,a)):(t=a,t.appendChild(e)),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Fo));else if(n!==4&&(e=e.child,e!==null))for(Nd(e,t,a),e=e.sibling;e!==null;)Nd(e,t,a),e=e.sibling}function Md(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(n!==4&&(e=e.child,e!==null))for(Md(e,t,a),e=e.sibling;e!==null;)Md(e,t,a),e=e.sibling}var De=null,Tt=!1;function Da(e,t,a){for(a=a.child;a!==null;)jp(e,t,a),a=a.sibling}function jp(e,t,a){if(Wt&&typeof Wt.onCommitFiberUnmount=="function")try{Wt.onCommitFiberUnmount(ri,a)}catch{}switch(a.tag){case 5:ze||Xn(a,t);case 6:var n=De,r=Tt;De=null,Da(e,t,a),De=n,Tt=r,De!==null&&(Tt?(e=De,a=a.stateNode,e.nodeType===8?e.parentNode.removeChild(a):e.removeChild(a)):De.removeChild(a.stateNode));break;case 18:De!==null&&(Tt?(e=De,a=a.stateNode,e.nodeType===8?Ts(e.parentNode,a):e.nodeType===1&&Ts(e,a),ml(e)):Ts(De,a.stateNode));break;case 4:n=De,r=Tt,De=a.stateNode.containerInfo,Tt=!0,Da(e,t,a),De=n,Tt=r;break;case 0:case 11:case 14:case 15:if(!ze&&(n=a.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){r=n=n.next;do{var l=r,o=l.destroy;l=l.tag,o!==void 0&&((l&2)!==0||(l&4)!==0)&&Dd(a,t,o),r=r.next}while(r!==n)}Da(e,t,a);break;case 1:if(!ze&&(Xn(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=a.memoizedProps,n.state=a.memoizedState,n.componentWillUnmount()}catch(i){ie(a,t,i)}Da(e,t,a);break;case 21:Da(e,t,a);break;case 22:a.mode&1?(ze=(n=ze)||a.memoizedState!==null,Da(e,t,a),ze=n):Da(e,t,a);break;default:Da(e,t,a)}}function Km(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var a=e.stateNode;a===null&&(a=e.stateNode=new _v),t.forEach(function(n){var r=Nv.bind(null,e,n);a.has(n)||(a.add(n),n.then(r,r))})}}function Pt(e,t){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var r=a[n];try{var l=e,o=t,i=o;e:for(;i!==null;){switch(i.tag){case 5:De=i.stateNode,Tt=!1;break e;case 3:De=i.stateNode.containerInfo,Tt=!0;break e;case 4:De=i.stateNode.containerInfo,Tt=!0;break e}i=i.return}if(De===null)throw Error(I(160));jp(l,o,r),De=null,Tt=!1;var s=r.alternate;s!==null&&(s.return=null),r.return=null}catch(d){ie(r,t,d)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Bp(t,e),t=t.sibling}function Bp(e,t){var a=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Pt(t,e),$t(e),n&4){try{rl(3,e,e.return),mi(3,e)}catch(v){ie(e,e.return,v)}try{rl(5,e,e.return)}catch(v){ie(e,e.return,v)}}break;case 1:Pt(t,e),$t(e),n&512&&a!==null&&Xn(a,a.return);break;case 5:if(Pt(t,e),$t(e),n&512&&a!==null&&Xn(a,a.return),e.flags&32){var r=e.stateNode;try{sl(r,"")}catch(v){ie(e,e.return,v)}}if(n&4&&(r=e.stateNode,r!=null)){var l=e.memoizedProps,o=a!==null?a.memoizedProps:l,i=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{i==="input"&&l.type==="radio"&&l.name!=null&&sg(r,l),td(i,o);var d=td(i,l);for(o=0;o<s.length;o+=2){var c=s[o],u=s[o+1];c==="style"?gg(r,u):c==="dangerouslySetInnerHTML"?ug(r,u):c==="children"?sl(r,u):Od(r,c,u,d)}switch(i){case"input":Ys(r,l);break;case"textarea":dg(r,l);break;case"select":var g=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!l.multiple;var h=l.value;h!=null?er(r,!!l.multiple,h,!1):g!==!!l.multiple&&(l.defaultValue!=null?er(r,!!l.multiple,l.defaultValue,!0):er(r,!!l.multiple,l.multiple?[]:"",!1))}r[yl]=l}catch(v){ie(e,e.return,v)}}break;case 6:if(Pt(t,e),$t(e),n&4){if(e.stateNode===null)throw Error(I(162));r=e.stateNode,l=e.memoizedProps;try{r.nodeValue=l}catch(v){ie(e,e.return,v)}}break;case 3:if(Pt(t,e),$t(e),n&4&&a!==null&&a.memoizedState.isDehydrated)try{ml(t.containerInfo)}catch(v){ie(e,e.return,v)}break;case 4:Pt(t,e),$t(e);break;case 13:Pt(t,e),$t(e),r=e.child,r.flags&8192&&(l=r.memoizedState!==null,r.stateNode.isHidden=l,!l||r.alternate!==null&&r.alternate.memoizedState!==null||(yc=de())),n&4&&Km(e);break;case 22:if(c=a!==null&&a.memoizedState!==null,e.mode&1?(ze=(d=ze)||c,Pt(t,e),ze=d):Pt(t,e),$t(e),n&8192){if(d=e.memoizedState!==null,(e.stateNode.isHidden=d)&&!c&&(e.mode&1)!==0)for(N=e,c=e.child;c!==null;){for(u=N=c;N!==null;){switch(g=N,h=g.child,g.tag){case 0:case 11:case 14:case 15:rl(4,g,g.return);break;case 1:Xn(g,g.return);var b=g.stateNode;if(typeof b.componentWillUnmount=="function"){n=g,a=g.return;try{t=n,b.props=t.memoizedProps,b.state=t.memoizedState,b.componentWillUnmount()}catch(v){ie(n,a,v)}}break;case 5:Xn(g,g.return);break;case 22:if(g.memoizedState!==null){Ym(u);continue}}h!==null?(h.return=g,N=h):Ym(u)}c=c.sibling}e:for(c=null,u=e;;){if(u.tag===5){if(c===null){c=u;try{r=u.stateNode,d?(l=r.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(i=u.stateNode,s=u.memoizedProps.style,o=s!=null&&s.hasOwnProperty("display")?s.display:null,i.style.display=mg("display",o))}catch(v){ie(e,e.return,v)}}}else if(u.tag===6){if(c===null)try{u.stateNode.nodeValue=d?"":u.memoizedProps}catch(v){ie(e,e.return,v)}}else if((u.tag!==22&&u.tag!==23||u.memoizedState===null||u===e)&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===e)break e;for(;u.sibling===null;){if(u.return===null||u.return===e)break e;c===u&&(c=null),u=u.return}c===u&&(c=null),u.sibling.return=u.return,u=u.sibling}}break;case 19:Pt(t,e),$t(e),n&4&&Km(e);break;case 21:break;default:Pt(t,e),$t(e)}}function $t(e){var t=e.flags;if(t&2){try{e:{for(var a=e.return;a!==null;){if(Op(a)){var n=a;break e}a=a.return}throw Error(I(160))}switch(n.tag){case 5:var r=n.stateNode;n.flags&32&&(sl(r,""),n.flags&=-33);var l=Wm(e);Md(e,l,r);break;case 3:case 4:var o=n.stateNode.containerInfo,i=Wm(e);Nd(e,i,o);break;default:throw Error(I(161))}}catch(s){ie(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function xv(e,t,a){N=e,Gp(e,t,a)}function Gp(e,t,a){for(var n=(e.mode&1)!==0;N!==null;){var r=N,l=r.child;if(r.tag===22&&n){var o=r.memoizedState!==null||xo;if(!o){var i=r.alternate,s=i!==null&&i.memoizedState!==null||ze;i=xo;var d=ze;if(xo=o,(ze=s)&&!d)for(N=r;N!==null;)o=N,s=o.child,o.tag===22&&o.memoizedState!==null?Qm(r):s!==null?(s.return=o,N=s):Qm(r);for(;l!==null;)N=l,Gp(l,t,a),l=l.sibling;N=r,xo=i,ze=d}Zm(e,t,a)}else(r.subtreeFlags&8772)!==0&&l!==null?(l.return=r,N=l):Zm(e,t,a)}}function Zm(e){for(;N!==null;){var t=N;if((t.flags&8772)!==0){var a=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:ze||mi(5,t);break;case 1:var n=t.stateNode;if(t.flags&4&&!ze)if(a===null)n.componentDidMount();else{var r=t.elementType===t.type?a.memoizedProps:Rt(t.type,a.memoizedProps);n.componentDidUpdate(r,a.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var l=t.updateQueue;l!==null&&Rm(t,l,n);break;case 3:var o=t.updateQueue;if(o!==null){if(a=null,t.child!==null)switch(t.child.tag){case 5:a=t.child.stateNode;break;case 1:a=t.child.stateNode}Rm(t,o,a)}break;case 5:var i=t.stateNode;if(a===null&&t.flags&4){a=i;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&a.focus();break;case"img":s.src&&(a.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var d=t.alternate;if(d!==null){var c=d.memoizedState;if(c!==null){var u=c.dehydrated;u!==null&&ml(u)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(I(163))}ze||t.flags&512&&Ed(t)}catch(g){ie(t,t.return,g)}}if(t===e){N=null;break}if(a=t.sibling,a!==null){a.return=t.return,N=a;break}N=t.return}}function Ym(e){for(;N!==null;){var t=N;if(t===e){N=null;break}var a=t.sibling;if(a!==null){a.return=t.return,N=a;break}N=t.return}}function Qm(e){for(;N!==null;){var t=N;try{switch(t.tag){case 0:case 11:case 15:var a=t.return;try{mi(4,t)}catch(s){ie(t,a,s)}break;case 1:var n=t.stateNode;if(typeof n.componentDidMount=="function"){var r=t.return;try{n.componentDidMount()}catch(s){ie(t,r,s)}}var l=t.return;try{Ed(t)}catch(s){ie(t,l,s)}break;case 5:var o=t.return;try{Ed(t)}catch(s){ie(t,o,s)}}}catch(s){ie(t,t.return,s)}if(t===e){N=null;break}var i=t.sibling;if(i!==null){i.return=t.return,N=i;break}N=t.return}}var kv=Math.ceil,Jo=ya.ReactCurrentDispatcher,fc=ya.ReactCurrentOwner,kt=ya.ReactCurrentBatchConfig,G=0,Se=null,pe=null,Ee=0,ot=0,Jn=Ha(0),_e=0,kl=null,gn=0,gi=0,hc=0,ll=null,Ze=null,yc=0,mr=1/0,sa=null,ei=!1,Pd=null,Ba=null,ko=!1,Ta=null,ti=0,ol=0,Rd=null,Mo=-1,Po=0;function qe(){return(G&6)!==0?de():Mo!==-1?Mo:Mo=de()}function Ga(e){return(e.mode&1)===0?1:(G&2)!==0&&Ee!==0?Ee&-Ee:ov.transition!==null?(Po===0&&(Po=Sg()),Po):(e=W,e!==0||(e=window.event,e=e===void 0?16:Pg(e.type)),e)}function At(e,t,a,n){if(50<ol)throw ol=0,Rd=null,Error(I(185));Cl(e,a,n),((G&2)===0||e!==Se)&&(e===Se&&((G&2)===0&&(gi|=a),_e===4&&Pa(e,Ee)),Je(e,n),a===1&&G===0&&(t.mode&1)===0&&(mr=de()+500,di&&Wa()))}function Je(e,t){var a=e.callbackNode;s0(e,t);var n=Oo(e,e===Se?Ee:0);if(n===0)a!==null&&lm(a),e.callbackNode=null,e.callbackPriority=0;else if(t=n&-n,e.callbackPriority!==t){if(a!=null&&lm(a),t===1)e.tag===0?lv(Xm.bind(null,e)):Qg(Xm.bind(null,e)),tv(function(){(G&6)===0&&Wa()}),a=null;else{switch(Ig(n)){case 1:a=qd;break;case 4:a=kg;break;case 16:a=Ao;break;case 536870912:a=Cg;break;default:a=Ao}a=Zp(a,Fp.bind(null,e))}e.callbackPriority=t,e.callbackNode=a}}function Fp(e,t){if(Mo=-1,Po=0,(G&6)!==0)throw Error(I(327));var a=e.callbackNode;if(lr()&&e.callbackNode!==a)return null;var n=Oo(e,e===Se?Ee:0);if(n===0)return null;if((n&30)!==0||(n&e.expiredLanes)!==0||t)t=ai(e,n);else{t=n;var r=G;G|=2;var l=$p();(Se!==e||Ee!==t)&&(sa=null,mr=de()+500,sn(e,t));do try{Iv();break}catch(i){qp(e,i)}while(!0);ac(),Jo.current=l,G=r,pe!==null?t=0:(Se=null,Ee=0,t=_e)}if(t!==0){if(t===2&&(r=od(e),r!==0&&(n=r,t=Td(e,r))),t===1)throw a=kl,sn(e,0),Pa(e,n),Je(e,de()),a;if(t===6)Pa(e,n);else{if(r=e.current.alternate,(n&30)===0&&!Cv(r)&&(t=ai(e,n),t===2&&(l=od(e),l!==0&&(n=l,t=Td(e,l))),t===1))throw a=kl,sn(e,0),Pa(e,n),Je(e,de()),a;switch(e.finishedWork=r,e.finishedLanes=n,t){case 0:case 1:throw Error(I(345));case 2:nn(e,Ze,sa);break;case 3:if(Pa(e,n),(n&130023424)===n&&(t=yc+500-de(),10<t)){if(Oo(e,0)!==0)break;if(r=e.suspendedLanes,(r&n)!==n){qe(),e.pingedLanes|=e.suspendedLanes&r;break}e.timeoutHandle=pd(nn.bind(null,e,Ze,sa),t);break}nn(e,Ze,sa);break;case 4:if(Pa(e,n),(n&4194240)===n)break;for(t=e.eventTimes,r=-1;0<n;){var o=31-Ut(n);l=1<<o,o=t[o],o>r&&(r=o),n&=~l}if(n=r,n=de()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*kv(n/1960))-n,10<n){e.timeoutHandle=pd(nn.bind(null,e,Ze,sa),n);break}nn(e,Ze,sa);break;case 5:nn(e,Ze,sa);break;default:throw Error(I(329))}}}return Je(e,de()),e.callbackNode===a?Fp.bind(null,e):null}function Td(e,t){var a=ll;return e.current.memoizedState.isDehydrated&&(sn(e,t).flags|=256),e=ai(e,t),e!==2&&(t=Ze,Ze=a,t!==null&&zd(t)),e}function zd(e){Ze===null?Ze=e:Ze.push.apply(Ze,e)}function Cv(e){for(var t=e;;){if(t.flags&16384){var a=t.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var n=0;n<a.length;n++){var r=a[n],l=r.getSnapshot;r=r.value;try{if(!Ot(l(),r))return!1}catch{return!1}}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Pa(e,t){for(t&=~hc,t&=~gi,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var a=31-Ut(t),n=1<<a;e[a]=-1,t&=~n}}function Xm(e){if((G&6)!==0)throw Error(I(327));lr();var t=Oo(e,0);if((t&1)===0)return Je(e,de()),null;var a=ai(e,t);if(e.tag!==0&&a===2){var n=od(e);n!==0&&(t=n,a=Td(e,n))}if(a===1)throw a=kl,sn(e,0),Pa(e,t),Je(e,de()),a;if(a===6)throw Error(I(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,nn(e,Ze,sa),Je(e,de()),null}function bc(e,t){var a=G;G|=1;try{return e(t)}finally{G=a,G===0&&(mr=de()+500,di&&Wa())}}function pn(e){Ta!==null&&Ta.tag===0&&(G&6)===0&&lr();var t=G;G|=1;var a=kt.transition,n=W;try{if(kt.transition=null,W=1,e)return e()}finally{W=n,kt.transition=a,G=t,(G&6)===0&&Wa()}}function vc(){ot=Jn.current,J(Jn)}function sn(e,t){e.finishedWork=null,e.finishedLanes=0;var a=e.timeoutHandle;if(a!==-1&&(e.timeoutHandle=-1,ev(a)),pe!==null)for(a=pe.return;a!==null;){var n=a;switch(Jd(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&qo();break;case 3:cr(),J(Qe),J(Ue),sc();break;case 5:ic(n);break;case 4:cr();break;case 13:J(ne);break;case 19:J(ne);break;case 10:nc(n.type._context);break;case 22:case 23:vc()}a=a.return}if(Se=e,pe=e=Fa(e.current,null),Ee=ot=t,_e=0,kl=null,hc=gi=gn=0,Ze=ll=null,ln!==null){for(t=0;t<ln.length;t++)if(a=ln[t],n=a.interleaved,n!==null){a.interleaved=null;var r=n.next,l=a.pending;if(l!==null){var o=l.next;l.next=r,n.next=o}a.pending=n}ln=null}return e}function qp(e,t){do{var a=pe;try{if(ac(),Do.current=Xo,Qo){for(var n=re.memoizedState;n!==null;){var r=n.queue;r!==null&&(r.pending=null),n=n.next}Qo=!1}if(mn=0,Ce=ve=re=null,nl=!1,_l=0,fc.current=null,a===null||a.return===null){_e=1,kl=t,pe=null;break}e:{var l=e,o=a.return,i=a,s=t;if(t=Ee,i.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var d=s,c=i,u=c.tag;if((c.mode&1)===0&&(u===0||u===11||u===15)){var g=c.alternate;g?(c.updateQueue=g.updateQueue,c.memoizedState=g.memoizedState,c.lanes=g.lanes):(c.updateQueue=null,c.memoizedState=null)}var h=jm(o);if(h!==null){h.flags&=-257,Bm(h,o,i,l,t),h.mode&1&&Om(l,d,t),t=h,s=d;var b=t.updateQueue;if(b===null){var v=new Set;v.add(s),t.updateQueue=v}else b.add(s);break e}else{if((t&1)===0){Om(l,d,t),_c();break e}s=Error(I(426))}}else if(ae&&i.mode&1){var w=jm(o);if(w!==null){(w.flags&65536)===0&&(w.flags|=256),Bm(w,o,i,l,t),ec(ur(s,i));break e}}l=s=ur(s,i),_e!==4&&(_e=2),ll===null?ll=[l]:ll.push(l),l=o;do{switch(l.tag){case 3:l.flags|=65536,t&=-t,l.lanes|=t;var f=Ip(l,s,t);Pm(l,f);break e;case 1:i=s;var m=l.type,p=l.stateNode;if((l.flags&128)===0&&(typeof m.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(Ba===null||!Ba.has(p)))){l.flags|=65536,t&=-t,l.lanes|=t;var y=Lp(l,i,t);Pm(l,y);break e}}l=l.return}while(l!==null)}Hp(a)}catch(_){t=_,pe===a&&a!==null&&(pe=a=a.return);continue}break}while(!0)}function $p(){var e=Jo.current;return Jo.current=Xo,e===null?Xo:e}function _c(){(_e===0||_e===3||_e===2)&&(_e=4),Se===null||(gn&268435455)===0&&(gi&268435455)===0||Pa(Se,Ee)}function ai(e,t){var a=G;G|=2;var n=$p();(Se!==e||Ee!==t)&&(sa=null,sn(e,t));do try{Sv();break}catch(r){qp(e,r)}while(!0);if(ac(),G=a,Jo.current=n,pe!==null)throw Error(I(261));return Se=null,Ee=0,_e}function Sv(){for(;pe!==null;)Vp(pe)}function Iv(){for(;pe!==null&&!Jb();)Vp(pe)}function Vp(e){var t=Kp(e.alternate,e,ot);e.memoizedProps=e.pendingProps,t===null?Hp(e):pe=t,fc.current=null}function Hp(e){var t=e;do{var a=t.alternate;if(e=t.return,(t.flags&32768)===0){if(a=bv(a,t,ot),a!==null){pe=a;return}}else{if(a=vv(a,t),a!==null){a.flags&=32767,pe=a;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{_e=6,pe=null;return}}if(t=t.sibling,t!==null){pe=t;return}pe=t=e}while(t!==null);_e===0&&(_e=5)}function nn(e,t,a){var n=W,r=kt.transition;try{kt.transition=null,W=1,Lv(e,t,a,n)}finally{kt.transition=r,W=n}return null}function Lv(e,t,a,n){do lr();while(Ta!==null);if((G&6)!==0)throw Error(I(327));a=e.finishedWork;var r=e.finishedLanes;if(a===null)return null;if(e.finishedWork=null,e.finishedLanes=0,a===e.current)throw Error(I(177));e.callbackNode=null,e.callbackPriority=0;var l=a.lanes|a.childLanes;if(d0(e,l),e===Se&&(pe=Se=null,Ee=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||ko||(ko=!0,Zp(Ao,function(){return lr(),null})),l=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||l){l=kt.transition,kt.transition=null;var o=W;W=1;var i=G;G|=4,fc.current=null,wv(e,a),Bp(a,e),Z0(md),jo=!!ud,md=ud=null,e.current=a,xv(a,e,r),e0(),G=i,W=o,kt.transition=l}else e.current=a;if(ko&&(ko=!1,Ta=e,ti=r),l=e.pendingLanes,l===0&&(Ba=null),n0(a.stateNode,n),Je(e,de()),t!==null)for(n=e.onRecoverableError,a=0;a<t.length;a++)r=t[a],n(r.value,{componentStack:r.stack,digest:r.digest});if(ei)throw ei=!1,e=Pd,Pd=null,e;return(ti&1)!==0&&e.tag!==0&&lr(),l=e.pendingLanes,(l&1)!==0?e===Rd?ol++:(ol=0,Rd=e):ol=0,Wa(),null}function lr(){if(Ta!==null){var e=Ig(ti),t=kt.transition,a=W;try{if(kt.transition=null,W=16>e?16:e,Ta===null)var n=!1;else{if(e=Ta,Ta=null,ti=0,(G&6)!==0)throw Error(I(331));var r=G;for(G|=4,N=e.current;N!==null;){var l=N,o=l.child;if((N.flags&16)!==0){var i=l.deletions;if(i!==null){for(var s=0;s<i.length;s++){var d=i[s];for(N=d;N!==null;){var c=N;switch(c.tag){case 0:case 11:case 15:rl(8,c,l)}var u=c.child;if(u!==null)u.return=c,N=u;else for(;N!==null;){c=N;var g=c.sibling,h=c.return;if(Ap(c),c===d){N=null;break}if(g!==null){g.return=h,N=g;break}N=h}}}var b=l.alternate;if(b!==null){var v=b.child;if(v!==null){b.child=null;do{var w=v.sibling;v.sibling=null,v=w}while(v!==null)}}N=l}}if((l.subtreeFlags&2064)!==0&&o!==null)o.return=l,N=o;else e:for(;N!==null;){if(l=N,(l.flags&2048)!==0)switch(l.tag){case 0:case 11:case 15:rl(9,l,l.return)}var f=l.sibling;if(f!==null){f.return=l.return,N=f;break e}N=l.return}}var m=e.current;for(N=m;N!==null;){o=N;var p=o.child;if((o.subtreeFlags&2064)!==0&&p!==null)p.return=o,N=p;else e:for(o=m;N!==null;){if(i=N,(i.flags&2048)!==0)try{switch(i.tag){case 0:case 11:case 15:mi(9,i)}}catch(_){ie(i,i.return,_)}if(i===o){N=null;break e}var y=i.sibling;if(y!==null){y.return=i.return,N=y;break e}N=i.return}}if(G=r,Wa(),Wt&&typeof Wt.onPostCommitFiberRoot=="function")try{Wt.onPostCommitFiberRoot(ri,e)}catch{}n=!0}return n}finally{W=a,kt.transition=t}}return!1}function Jm(e,t,a){t=ur(a,t),t=Ip(e,t,1),e=ja(e,t,1),t=qe(),e!==null&&(Cl(e,1,t),Je(e,t))}function ie(e,t,a){if(e.tag===3)Jm(e,e,a);else for(;t!==null;){if(t.tag===3){Jm(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Ba===null||!Ba.has(n))){e=ur(a,e),e=Lp(t,e,1),t=ja(t,e,1),e=qe(),t!==null&&(Cl(t,1,e),Je(t,e));break}}t=t.return}}function Dv(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),t=qe(),e.pingedLanes|=e.suspendedLanes&a,Se===e&&(Ee&a)===a&&(_e===4||_e===3&&(Ee&130023424)===Ee&&500>de()-yc?sn(e,0):hc|=a),Je(e,t)}function Wp(e,t){t===0&&((e.mode&1)===0?t=1:(t=so,so<<=1,(so&130023424)===0&&(so=4194304)));var a=qe();e=fa(e,t),e!==null&&(Cl(e,t,a),Je(e,a))}function Ev(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),Wp(e,a)}function Nv(e,t){var a=0;switch(e.tag){case 13:var n=e.stateNode,r=e.memoizedState;r!==null&&(a=r.retryLane);break;case 19:n=e.stateNode;break;default:throw Error(I(314))}n!==null&&n.delete(t),Wp(e,a)}var Kp;Kp=function(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps||Qe.current)Ye=!0;else{if((e.lanes&a)===0&&(t.flags&128)===0)return Ye=!1,yv(e,t,a);Ye=(e.flags&131072)!==0}else Ye=!1,ae&&(t.flags&1048576)!==0&&Xg(t,Ho,t.index);switch(t.lanes=0,t.tag){case 2:var n=t.type;No(e,t),e=t.pendingProps;var r=ir(t,Ue.current);rr(t,a),r=cc(null,t,n,e,r,a);var l=uc();return t.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Xe(n)?(l=!0,$o(t)):l=!1,t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,lc(t),r.updater=ui,t.stateNode=r,r._reactInternals=t,wd(t,n,e,a),t=Cd(null,t,n,!0,l,a)):(t.tag=0,ae&&l&&Xd(t),Fe(null,t,r,a),t=t.child),t;case 16:n=t.elementType;e:{switch(No(e,t),e=t.pendingProps,r=n._init,n=r(n._payload),t.type=n,r=t.tag=Pv(n),e=Rt(n,e),r){case 0:t=kd(null,t,n,e,a);break e;case 1:t=qm(null,t,n,e,a);break e;case 11:t=Gm(null,t,n,e,a);break e;case 14:t=Fm(null,t,n,Rt(n.type,e),a);break e}throw Error(I(306,n,""))}return t;case 0:return n=t.type,r=t.pendingProps,r=t.elementType===n?r:Rt(n,r),kd(e,t,n,r,a);case 1:return n=t.type,r=t.pendingProps,r=t.elementType===n?r:Rt(n,r),qm(e,t,n,r,a);case 3:e:{if(Mp(t),e===null)throw Error(I(387));n=t.pendingProps,l=t.memoizedState,r=l.element,rp(e,t),Zo(t,n,null,a);var o=t.memoizedState;if(n=o.element,l.isDehydrated)if(l={element:n,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){r=ur(Error(I(423)),t),t=$m(e,t,n,a,r);break e}else if(n!==r){r=ur(Error(I(424)),t),t=$m(e,t,n,a,r);break e}else for(it=Oa(t.stateNode.containerInfo.firstChild),st=t,ae=!0,zt=null,a=ap(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(sr(),n===r){t=ha(e,t,a);break e}Fe(e,t,n,a)}t=t.child}return t;case 5:return lp(t),e===null&&bd(t),n=t.type,r=t.pendingProps,l=e!==null?e.memoizedProps:null,o=r.children,gd(n,r)?o=null:l!==null&&gd(n,l)&&(t.flags|=32),Np(e,t),Fe(e,t,o,a),t.child;case 6:return e===null&&bd(t),null;case 13:return Pp(e,t,a);case 4:return oc(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=dr(t,null,n,a):Fe(e,t,n,a),t.child;case 11:return n=t.type,r=t.pendingProps,r=t.elementType===n?r:Rt(n,r),Gm(e,t,n,r,a);case 7:return Fe(e,t,t.pendingProps,a),t.child;case 8:return Fe(e,t,t.pendingProps.children,a),t.child;case 12:return Fe(e,t,t.pendingProps.children,a),t.child;case 10:e:{if(n=t.type._context,r=t.pendingProps,l=t.memoizedProps,o=r.value,Q(Wo,n._currentValue),n._currentValue=o,l!==null)if(Ot(l.value,o)){if(l.children===r.children&&!Qe.current){t=ha(e,t,a);break e}}else for(l=t.child,l!==null&&(l.return=t);l!==null;){var i=l.dependencies;if(i!==null){o=l.child;for(var s=i.firstContext;s!==null;){if(s.context===n){if(l.tag===1){s=ma(-1,a&-a),s.tag=2;var d=l.updateQueue;if(d!==null){d=d.shared;var c=d.pending;c===null?s.next=s:(s.next=c.next,c.next=s),d.pending=s}}l.lanes|=a,s=l.alternate,s!==null&&(s.lanes|=a),vd(l.return,a,t),i.lanes|=a;break}s=s.next}}else if(l.tag===10)o=l.type===t.type?null:l.child;else if(l.tag===18){if(o=l.return,o===null)throw Error(I(341));o.lanes|=a,i=o.alternate,i!==null&&(i.lanes|=a),vd(o,a,t),o=l.sibling}else o=l.child;if(o!==null)o.return=l;else for(o=l;o!==null;){if(o===t){o=null;break}if(l=o.sibling,l!==null){l.return=o.return,o=l;break}o=o.return}l=o}Fe(e,t,r.children,a),t=t.child}return t;case 9:return r=t.type,n=t.pendingProps.children,rr(t,a),r=Ct(r),n=n(r),t.flags|=1,Fe(e,t,n,a),t.child;case 14:return n=t.type,r=Rt(n,t.pendingProps),r=Rt(n.type,r),Fm(e,t,n,r,a);case 15:return Dp(e,t,t.type,t.pendingProps,a);case 17:return n=t.type,r=t.pendingProps,r=t.elementType===n?r:Rt(n,r),No(e,t),t.tag=1,Xe(n)?(e=!0,$o(t)):e=!1,rr(t,a),Sp(t,n,r),wd(t,n,r,a),Cd(null,t,n,!0,e,a);case 19:return Rp(e,t,a);case 22:return Ep(e,t,a)}throw Error(I(156,t.tag))};function Zp(e,t){return xg(e,t)}function Mv(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xt(e,t,a,n){return new Mv(e,t,a,n)}function wc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Pv(e){if(typeof e=="function")return wc(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Bd)return 11;if(e===Gd)return 14}return 2}function Fa(e,t){var a=e.alternate;return a===null?(a=xt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&14680064,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a}function Ro(e,t,a,n,r,l){var o=2;if(n=e,typeof e=="function")wc(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case qn:return dn(a.children,r,l,t);case jd:o=8,r|=8;break;case Vs:return e=xt(12,a,t,r|2),e.elementType=Vs,e.lanes=l,e;case Hs:return e=xt(13,a,t,r),e.elementType=Hs,e.lanes=l,e;case Ws:return e=xt(19,a,t,r),e.elementType=Ws,e.lanes=l,e;case lg:return pi(a,r,l,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ng:o=10;break e;case rg:o=9;break e;case Bd:o=11;break e;case Gd:o=14;break e;case Ea:o=16,n=null;break e}throw Error(I(130,e==null?e:typeof e,""))}return t=xt(o,a,t,r),t.elementType=e,t.type=n,t.lanes=l,t}function dn(e,t,a,n){return e=xt(7,e,n,t),e.lanes=a,e}function pi(e,t,a,n){return e=xt(22,e,n,t),e.elementType=lg,e.lanes=a,e.stateNode={isHidden:!1},e}function Fs(e,t,a){return e=xt(6,e,null,t),e.lanes=a,e}function qs(e,t,a){return t=xt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Rv(e,t,a,n,r){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Is(0),this.expirationTimes=Is(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Is(0),this.identifierPrefix=n,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function xc(e,t,a,n,r,l,o,i,s){return e=new Rv(e,t,a,i,s),t===1?(t=1,l===!0&&(t|=8)):t=0,l=xt(3,null,null,t),e.current=l,l.stateNode=e,l.memoizedState={element:n,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},lc(l),e}function Tv(e,t,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Fn,key:n==null?null:""+n,children:e,containerInfo:t,implementation:a}}function Yp(e){if(!e)return $a;e=e._reactInternals;e:{if(hn(e)!==e||e.tag!==1)throw Error(I(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Xe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(I(171))}if(e.tag===1){var a=e.type;if(Xe(a))return Yg(e,a,t)}return t}function Qp(e,t,a,n,r,l,o,i,s){return e=xc(a,n,!0,e,r,l,o,i,s),e.context=Yp(null),a=e.current,n=qe(),r=Ga(a),l=ma(n,r),l.callback=t??null,ja(a,l,r),e.current.lanes=r,Cl(e,r,n),Je(e,n),e}function fi(e,t,a,n){var r=t.current,l=qe(),o=Ga(r);return a=Yp(a),t.context===null?t.context=a:t.pendingContext=a,t=ma(l,o),t.payload={element:e},n=n===void 0?null:n,n!==null&&(t.callback=n),e=ja(r,t,o),e!==null&&(At(e,r,o,l),Lo(e,r,o)),o}function ni(e){return e=e.current,e.child?(e.child.tag===5,e.child.stateNode):null}function eg(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function kc(e,t){eg(e,t),(e=e.alternate)&&eg(e,t)}function zv(){return null}var Xp=typeof reportError=="function"?reportError:function(e){console.error(e)};function Cc(e){this._internalRoot=e}hi.prototype.render=Cc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(I(409));fi(e,t,null,null)};hi.prototype.unmount=Cc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;pn(function(){fi(null,e,null,null)}),t[pa]=null}};function hi(e){this._internalRoot=e}hi.prototype.unstable_scheduleHydration=function(e){if(e){var t=Eg();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Ma.length&&t!==0&&t<Ma[a].priority;a++);Ma.splice(a,0,e),a===0&&Mg(e)}};function Sc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function yi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function tg(){}function Uv(e,t,a,n,r){if(r){if(typeof n=="function"){var l=n;n=function(){var d=ni(o);l.call(d)}}var o=Qp(t,n,e,0,null,!1,!1,"",tg);return e._reactRootContainer=o,e[pa]=o.current,fl(e.nodeType===8?e.parentNode:e),pn(),o}for(;r=e.lastChild;)e.removeChild(r);if(typeof n=="function"){var i=n;n=function(){var d=ni(s);i.call(d)}}var s=xc(e,0,!1,null,null,!1,!1,"",tg);return e._reactRootContainer=s,e[pa]=s.current,fl(e.nodeType===8?e.parentNode:e),pn(function(){fi(t,s,a,n)}),s}function bi(e,t,a,n,r){var l=a._reactRootContainer;if(l){var o=l;if(typeof r=="function"){var i=r;r=function(){var s=ni(o);i.call(s)}}fi(t,o,e,r)}else o=Uv(a,t,e,r,n);return ni(o)}Lg=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var a=Yr(t.pendingLanes);a!==0&&($d(t,a|1),Je(t,de()),(G&6)===0&&(mr=de()+500,Wa()))}break;case 13:pn(function(){var n=fa(e,1);if(n!==null){var r=qe();At(n,e,1,r)}}),kc(e,1)}};Vd=function(e){if(e.tag===13){var t=fa(e,134217728);if(t!==null){var a=qe();At(t,e,134217728,a)}kc(e,134217728)}};Dg=function(e){if(e.tag===13){var t=Ga(e),a=fa(e,t);if(a!==null){var n=qe();At(a,e,t,n)}kc(e,t)}};Eg=function(){return W};Ng=function(e,t){var a=W;try{return W=e,t()}finally{W=a}};nd=function(e,t,a){switch(t){case"input":if(Ys(e,a),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var r=si(n);if(!r)throw Error(I(90));ig(n),Ys(n,r)}}}break;case"textarea":dg(e,a);break;case"select":t=a.value,t!=null&&er(e,!!a.multiple,t,!1)}};hg=bc;yg=pn;var Av={usingClientEntryPoint:!1,Events:[Il,Wn,si,pg,fg,bc]},Hr={findFiberByHostInstance:rn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ov={bundleType:Hr.bundleType,version:Hr.version,rendererPackageName:Hr.rendererPackageName,rendererConfig:Hr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ya.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=_g(e),e===null?null:e.stateNode},findFiberByHostInstance:Hr.findFiberByHostInstance||zv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Wr=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Wr.isDisabled&&Wr.supportsFiber))try{ri=Wr.inject(Ov),Wt=Wr}catch{}var Wr;ut.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Av;ut.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Sc(t))throw Error(I(200));return Tv(e,t,null,a)};ut.createRoot=function(e,t){if(!Sc(e))throw Error(I(299));var a=!1,n="",r=Xp;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=xc(e,1,!1,null,null,a,!1,n,r),e[pa]=t.current,fl(e.nodeType===8?e.parentNode:e),new Cc(t)};ut.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(I(188)):(e=Object.keys(e).join(","),Error(I(268,e)));return e=_g(t),e=e===null?null:e.stateNode,e};ut.flushSync=function(e){return pn(e)};ut.hydrate=function(e,t,a){if(!yi(t))throw Error(I(200));return bi(null,e,t,!0,a)};ut.hydrateRoot=function(e,t,a){if(!Sc(e))throw Error(I(405));var n=a!=null&&a.hydratedSources||null,r=!1,l="",o=Xp;if(a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onRecoverableError!==void 0&&(o=a.onRecoverableError)),t=Qp(t,null,e,1,a??null,r,!1,l,o),e[pa]=t.current,fl(e),n)for(e=0;e<n.length;e++)a=n[e],r=a._getVersion,r=r(a._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[a,r]:t.mutableSourceEagerHydrationData.push(a,r);return new hi(t)};ut.render=function(e,t,a){if(!yi(t))throw Error(I(200));return bi(null,e,t,!1,a)};ut.unmountComponentAtNode=function(e){if(!yi(e))throw Error(I(40));return e._reactRootContainer?(pn(function(){bi(null,null,e,!1,function(){e._reactRootContainer=null,e[pa]=null})}),!0):!1};ut.unstable_batchedUpdates=bc;ut.unstable_renderSubtreeIntoContainer=function(e,t,a,n){if(!yi(a))throw Error(I(200));if(e==null||e._reactInternals===void 0)throw Error(I(38));return bi(e,t,a,!1,n)};ut.version="18.3.1-next-f1338f8080-20240426"});var Ic=ia((Yw,tf)=>{"use strict";function ef(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ef)}catch(e){console.error(e)}}ef(),tf.exports=Jp()});var nf=ia(Lc=>{"use strict";var af=Ic();Lc.createRoot=af.createRoot,Lc.hydrateRoot=af.hydrateRoot;var Qw});var kh=ia(zi=>{"use strict";var Y_=j(),Q_=Symbol.for("react.element"),X_=Symbol.for("react.fragment"),J_=Object.prototype.hasOwnProperty,e4=Y_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,t4={key:!0,ref:!0,__self:!0,__source:!0};function xh(e,t,a){var n,r={},l=null,o=null;a!==void 0&&(l=""+a),t.key!==void 0&&(l=""+t.key),t.ref!==void 0&&(o=t.ref);for(n in t)J_.call(t,n)&&!t4.hasOwnProperty(n)&&(r[n]=t[n]);if(e&&e.defaultProps)for(n in t=e.defaultProps,t)r[n]===void 0&&(r[n]=t[n]);return{$$typeof:Q_,type:e,key:l,ref:o,props:r,_owner:e4.current}}zi.Fragment=X_;zi.jsx=xh;zi.jsxs=xh});var z=ia((F2,Ch)=>{"use strict";Ch.exports=kh()});var ob=L(nf(),1);var je=L(j(),1);var x=L(j()),xn=L(Ic());var ce=L(j());function lf(){for(var e=arguments.length,t=new Array(e),a=0;a<e;a++)t[a]=arguments[a];return(0,ce.useMemo)(()=>n=>{t.forEach(r=>r(n))},t)}var Dl=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function yn(e){let t=Object.prototype.toString.call(e);return t==="[object Window]"||t==="[object global]"}function vi(e){return"nodeType"in e}function Ae(e){var t,a;return e?yn(e)?e:vi(e)&&(t=(a=e.ownerDocument)==null?void 0:a.defaultView)!=null?t:window:window}function _i(e){let{Document:t}=Ae(e);return e instanceof t}function fr(e){return yn(e)?!1:e instanceof Ae(e).HTMLElement}function Ec(e){return e instanceof Ae(e).SVGElement}function bn(e){return e?yn(e)?e.document:vi(e)?_i(e)?e:fr(e)||Ec(e)?e.ownerDocument:document:document:document}var gt=Dl?ce.useLayoutEffect:ce.useEffect;function El(e){let t=(0,ce.useRef)(e);return gt(()=>{t.current=e}),(0,ce.useCallback)(function(){for(var a=arguments.length,n=new Array(a),r=0;r<a;r++)n[r]=arguments[r];return t.current==null?void 0:t.current(...n)},[])}function of(){let e=(0,ce.useRef)(null),t=(0,ce.useCallback)((n,r)=>{e.current=setInterval(n,r)},[]),a=(0,ce.useCallback)(()=>{e.current!==null&&(clearInterval(e.current),e.current=null)},[]);return[t,a]}function hr(e,t){t===void 0&&(t=[e]);let a=(0,ce.useRef)(e);return gt(()=>{a.current!==e&&(a.current=e)},t),a}function yr(e,t){let a=(0,ce.useRef)();return(0,ce.useMemo)(()=>{let n=e(a.current);return a.current=n,n},[...t])}function Nl(e){let t=El(e),a=(0,ce.useRef)(null),n=(0,ce.useCallback)(r=>{r!==a.current&&t?.(r,a.current),a.current=r},[]);return[a,n]}function Ml(e){let t=(0,ce.useRef)();return(0,ce.useEffect)(()=>{t.current=e},[e]),t.current}var Dc={};function vn(e,t){return(0,ce.useMemo)(()=>{if(t)return t;let a=Dc[e]==null?0:Dc[e]+1;return Dc[e]=a,e+"-"+a},[e,t])}function sf(e){return function(t){for(var a=arguments.length,n=new Array(a>1?a-1:0),r=1;r<a;r++)n[r-1]=arguments[r];return n.reduce((l,o)=>{let i=Object.entries(o);for(let[s,d]of i){let c=l[s];c!=null&&(l[s]=c+e*d)}return l},{...t})}}var _n=sf(1),br=sf(-1);function jv(e){return"clientX"in e&&"clientY"in e}function vr(e){if(!e)return!1;let{KeyboardEvent:t}=Ae(e.target);return t&&e instanceof t}function Bv(e){if(!e)return!1;let{TouchEvent:t}=Ae(e.target);return t&&e instanceof t}function Pl(e){if(Bv(e)){if(e.touches&&e.touches.length){let{clientX:t,clientY:a}=e.touches[0];return{x:t,y:a}}else if(e.changedTouches&&e.changedTouches.length){let{clientX:t,clientY:a}=e.changedTouches[0];return{x:t,y:a}}}return jv(e)?{x:e.clientX,y:e.clientY}:null}var mt=Object.freeze({Translate:{toString(e){if(!e)return;let{x:t,y:a}=e;return"translate3d("+(t?Math.round(t):0)+"px, "+(a?Math.round(a):0)+"px, 0)"}},Scale:{toString(e){if(!e)return;let{scaleX:t,scaleY:a}=e;return"scaleX("+t+") scaleY("+a+")"}},Transform:{toString(e){if(e)return[mt.Translate.toString(e),mt.Scale.toString(e)].join(" ")}},Transition:{toString(e){let{property:t,duration:a,easing:n}=e;return t+" "+a+"ms "+n}}}),rf="a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]";function df(e){return e.matches(rf)?e:e.querySelector(rf)}var wn=L(j()),Gv={display:"none"};function cf(e){let{id:t,value:a}=e;return wn.default.createElement("div",{id:t,style:Gv},a)}function uf(e){let{id:t,announcement:a,ariaLiveType:n="assertive"}=e,r={position:"fixed",top:0,left:0,width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0 0 0 0)",clipPath:"inset(100%)",whiteSpace:"nowrap"};return wn.default.createElement("div",{id:t,style:r,role:"status","aria-live":n,"aria-atomic":!0},a)}function mf(){let[e,t]=(0,wn.useState)("");return{announce:(0,wn.useCallback)(n=>{n!=null&&t(n)},[]),announcement:e}}var Cf=(0,x.createContext)(null);function Ac(e){let t=(0,x.useContext)(Cf);(0,x.useEffect)(()=>{if(!t)throw new Error("useDndMonitor must be used within a children of <DndContext>");return t(e)},[e,t])}function Fv(){let[e]=(0,x.useState)(()=>new Set),t=(0,x.useCallback)(n=>(e.add(n),()=>e.delete(n)),[e]);return[(0,x.useCallback)(n=>{let{type:r,event:l}=n;e.forEach(o=>{var i;return(i=o[r])==null?void 0:i.call(o,l)})},[e]),t]}var qv={draggable:`
    To pick up a draggable item, press the space bar.
    While dragging, use the arrow keys to move the item.
    Press space again to drop the item in its new position, or press escape to cancel.
  `},$v={onDragStart(e){let{active:t}=e;return"Picked up draggable item "+t.id+"."},onDragOver(e){let{active:t,over:a}=e;return a?"Draggable item "+t.id+" was moved over droppable area "+a.id+".":"Draggable item "+t.id+" is no longer over a droppable area."},onDragEnd(e){let{active:t,over:a}=e;return a?"Draggable item "+t.id+" was dropped over droppable area "+a.id:"Draggable item "+t.id+" was dropped."},onDragCancel(e){let{active:t}=e;return"Dragging was cancelled. Draggable item "+t.id+" was dropped."}};function Vv(e){let{announcements:t=$v,container:a,hiddenTextDescribedById:n,screenReaderInstructions:r=qv}=e,{announce:l,announcement:o}=mf(),i=vn("DndLiveRegion"),[s,d]=(0,x.useState)(!1);if((0,x.useEffect)(()=>{d(!0)},[]),Ac((0,x.useMemo)(()=>({onDragStart(u){let{active:g}=u;l(t.onDragStart({active:g}))},onDragMove(u){let{active:g,over:h}=u;t.onDragMove&&l(t.onDragMove({active:g,over:h}))},onDragOver(u){let{active:g,over:h}=u;l(t.onDragOver({active:g,over:h}))},onDragEnd(u){let{active:g,over:h}=u;l(t.onDragEnd({active:g,over:h}))},onDragCancel(u){let{active:g,over:h}=u;l(t.onDragCancel({active:g,over:h}))}}),[l,t])),!s)return null;let c=x.default.createElement(x.default.Fragment,null,x.default.createElement(cf,{id:n,value:r.draggable}),x.default.createElement(uf,{id:i,announcement:o}));return a?(0,xn.createPortal)(c,a):c}var we;(function(e){e.DragStart="dragStart",e.DragMove="dragMove",e.DragEnd="dragEnd",e.DragCancel="dragCancel",e.DragOver="dragOver",e.RegisterDroppable="registerDroppable",e.SetDroppableDisabled="setDroppableDisabled",e.UnregisterDroppable="unregisterDroppable"})(we||(we={}));function xi(){}function Ci(e,t){return(0,x.useMemo)(()=>({sensor:e,options:t??{}}),[e,t])}function Sf(){for(var e=arguments.length,t=new Array(e),a=0;a<e;a++)t[a]=arguments[a];return(0,x.useMemo)(()=>[...t].filter(n=>n!=null),[...t])}var jt=Object.freeze({x:0,y:0});function Hv(e,t){return Math.sqrt(Math.pow(e.x-t.x,2)+Math.pow(e.y-t.y,2))}function Wv(e,t){let a=Pl(e);if(!a)return"0 0";let n={x:(a.x-t.left)/t.width*100,y:(a.y-t.top)/t.height*100};return n.x+"% "+n.y+"%"}function Kv(e,t){let{data:{value:a}}=e,{data:{value:n}}=t;return a-n}function Zv(e,t){let{data:{value:a}}=e,{data:{value:n}}=t;return n-a}function Yv(e){let{left:t,top:a,height:n,width:r}=e;return[{x:t,y:a},{x:t+r,y:a},{x:t,y:a+n},{x:t+r,y:a+n}]}function If(e,t){if(!e||e.length===0)return null;let[a]=e;return t?a[t]:a}function Qv(e,t){let a=Math.max(t.top,e.top),n=Math.max(t.left,e.left),r=Math.min(t.left+t.width,e.left+e.width),l=Math.min(t.top+t.height,e.top+e.height),o=r-n,i=l-a;if(n<r&&a<l){let s=t.width*t.height,d=e.width*e.height,c=o*i,u=c/(s+d-c);return Number(u.toFixed(4))}return 0}var Xv=e=>{let{collisionRect:t,droppableRects:a,droppableContainers:n}=e,r=[];for(let l of n){let{id:o}=l,i=a.get(o);if(i){let s=Qv(i,t);s>0&&r.push({id:o,data:{droppableContainer:l,value:s}})}}return r.sort(Zv)};function Jv(e,t){let{top:a,left:n,bottom:r,right:l}=t;return a<=e.y&&e.y<=r&&n<=e.x&&e.x<=l}var Lf=e=>{let{droppableContainers:t,droppableRects:a,pointerCoordinates:n}=e;if(!n)return[];let r=[];for(let l of t){let{id:o}=l,i=a.get(o);if(i&&Jv(n,i)){let d=Yv(i).reduce((u,g)=>u+Hv(n,g),0),c=Number((d/4).toFixed(4));r.push({id:o,data:{droppableContainer:l,value:c}})}}return r.sort(Kv)};function e1(e,t,a){return{...e,scaleX:t&&a?t.width/a.width:1,scaleY:t&&a?t.height/a.height:1}}function Df(e,t){return e&&t?{x:e.left-t.left,y:e.top-t.top}:jt}function t1(e){return function(a){for(var n=arguments.length,r=new Array(n>1?n-1:0),l=1;l<n;l++)r[l-1]=arguments[l];return r.reduce((o,i)=>({...o,top:o.top+e*i.y,bottom:o.bottom+e*i.y,left:o.left+e*i.x,right:o.right+e*i.x}),{...a})}}var a1=t1(1);function Ef(e){if(e.startsWith("matrix3d(")){let t=e.slice(9,-1).split(/, /);return{x:+t[12],y:+t[13],scaleX:+t[0],scaleY:+t[5]}}else if(e.startsWith("matrix(")){let t=e.slice(7,-1).split(/, /);return{x:+t[4],y:+t[5],scaleX:+t[0],scaleY:+t[3]}}return null}function n1(e,t,a){let n=Ef(t);if(!n)return e;let{scaleX:r,scaleY:l,x:o,y:i}=n,s=e.left-o-(1-r)*parseFloat(a),d=e.top-i-(1-l)*parseFloat(a.slice(a.indexOf(" ")+1)),c=r?e.width/r:e.width,u=l?e.height/l:e.height;return{width:c,height:u,top:d,right:s+c,bottom:d+u,left:s}}var r1={ignoreTransform:!1};function In(e,t){t===void 0&&(t=r1);let a=e.getBoundingClientRect();if(t.ignoreTransform){let{transform:d,transformOrigin:c}=Ae(e).getComputedStyle(e);d&&(a=n1(a,d,c))}let{top:n,left:r,width:l,height:o,bottom:i,right:s}=a;return{top:n,left:r,width:l,height:o,bottom:i,right:s}}function gf(e){return In(e,{ignoreTransform:!0})}function l1(e){let t=e.innerWidth,a=e.innerHeight;return{top:0,left:0,right:t,bottom:a,width:t,height:a}}function o1(e,t){return t===void 0&&(t=Ae(e).getComputedStyle(e)),t.position==="fixed"}function i1(e,t){t===void 0&&(t=Ae(e).getComputedStyle(e));let a=/(auto|scroll|overlay)/;return["overflow","overflowX","overflowY"].some(r=>{let l=t[r];return typeof l=="string"?a.test(l):!1})}function Si(e,t){let a=[];function n(r){if(t!=null&&a.length>=t||!r)return a;if(_i(r)&&r.scrollingElement!=null&&!a.includes(r.scrollingElement))return a.push(r.scrollingElement),a;if(!fr(r)||Ec(r)||a.includes(r))return a;let l=Ae(e).getComputedStyle(r);return r!==e&&i1(r,l)&&a.push(r),o1(r,l)?a:n(r.parentNode)}return e?n(e):a}function Nf(e){let[t]=Si(e,1);return t??null}function Nc(e){return!Dl||!e?null:yn(e)?e:vi(e)?_i(e)||e===bn(e).scrollingElement?window:fr(e)?e:null:null}function Mf(e){return yn(e)?e.scrollX:e.scrollLeft}function Pf(e){return yn(e)?e.scrollY:e.scrollTop}function Rc(e){return{x:Mf(e),y:Pf(e)}}var Ie;(function(e){e[e.Forward=1]="Forward",e[e.Backward=-1]="Backward"})(Ie||(Ie={}));function Rf(e){return!Dl||!e?!1:e===document.scrollingElement}function Tf(e){let t={x:0,y:0},a=Rf(e)?{height:window.innerHeight,width:window.innerWidth}:{height:e.clientHeight,width:e.clientWidth},n={x:e.scrollWidth-a.width,y:e.scrollHeight-a.height},r=e.scrollTop<=t.y,l=e.scrollLeft<=t.x,o=e.scrollTop>=n.y,i=e.scrollLeft>=n.x;return{isTop:r,isLeft:l,isBottom:o,isRight:i,maxScroll:n,minScroll:t}}var s1={x:.2,y:.2};function d1(e,t,a,n,r){let{top:l,left:o,right:i,bottom:s}=a;n===void 0&&(n=10),r===void 0&&(r=s1);let{isTop:d,isBottom:c,isLeft:u,isRight:g}=Tf(e),h={x:0,y:0},b={x:0,y:0},v={height:t.height*r.y,width:t.width*r.x};return!d&&l<=t.top+v.height?(h.y=Ie.Backward,b.y=n*Math.abs((t.top+v.height-l)/v.height)):!c&&s>=t.bottom-v.height&&(h.y=Ie.Forward,b.y=n*Math.abs((t.bottom-v.height-s)/v.height)),!g&&i>=t.right-v.width?(h.x=Ie.Forward,b.x=n*Math.abs((t.right-v.width-i)/v.width)):!u&&o<=t.left+v.width&&(h.x=Ie.Backward,b.x=n*Math.abs((t.left+v.width-o)/v.width)),{direction:h,speed:b}}function c1(e){if(e===document.scrollingElement){let{innerWidth:l,innerHeight:o}=window;return{top:0,left:0,right:l,bottom:o,width:l,height:o}}let{top:t,left:a,right:n,bottom:r}=e.getBoundingClientRect();return{top:t,left:a,right:n,bottom:r,width:e.clientWidth,height:e.clientHeight}}function zf(e){return e.reduce((t,a)=>_n(t,Rc(a)),jt)}function u1(e){return e.reduce((t,a)=>t+Mf(a),0)}function m1(e){return e.reduce((t,a)=>t+Pf(a),0)}function Uf(e,t){if(t===void 0&&(t=In),!e)return;let{top:a,left:n,bottom:r,right:l}=t(e);Nf(e)&&(r<=0||l<=0||a>=window.innerHeight||n>=window.innerWidth)&&e.scrollIntoView({block:"center",inline:"center"})}var g1=[["x",["left","right"],u1],["y",["top","bottom"],m1]],Tl=class{constructor(t,a){this.rect=void 0,this.width=void 0,this.height=void 0,this.top=void 0,this.bottom=void 0,this.right=void 0,this.left=void 0;let n=Si(a),r=zf(n);this.rect={...t},this.width=t.width,this.height=t.height;for(let[l,o,i]of g1)for(let s of o)Object.defineProperty(this,s,{get:()=>{let d=i(n),c=r[l]-d;return this.rect[s]+c},enumerable:!0});Object.defineProperty(this,"rect",{enumerable:!1})}},kn=class{constructor(t){this.target=void 0,this.listeners=[],this.removeAll=()=>{this.listeners.forEach(a=>{var n;return(n=this.target)==null?void 0:n.removeEventListener(...a)})},this.target=t}add(t,a,n){var r;(r=this.target)==null||r.addEventListener(t,a,n),this.listeners.push([t,a,n])}};function p1(e){let{EventTarget:t}=Ae(e);return e instanceof t?e:bn(e)}function Mc(e,t){let a=Math.abs(e.x),n=Math.abs(e.y);return typeof t=="number"?Math.sqrt(a**2+n**2)>t:"x"in t&&"y"in t?a>t.x&&n>t.y:"x"in t?a>t.x:"y"in t?n>t.y:!1}var It;(function(e){e.Click="click",e.DragStart="dragstart",e.Keydown="keydown",e.ContextMenu="contextmenu",e.Resize="resize",e.SelectionChange="selectionchange",e.VisibilityChange="visibilitychange"})(It||(It={}));function pf(e){e.preventDefault()}function f1(e){e.stopPropagation()}var $;(function(e){e.Space="Space",e.Down="ArrowDown",e.Right="ArrowRight",e.Left="ArrowLeft",e.Up="ArrowUp",e.Esc="Escape",e.Enter="Enter",e.Tab="Tab"})($||($={}));var Af={start:[$.Space,$.Enter],cancel:[$.Esc],end:[$.Space,$.Enter,$.Tab]},h1=(e,t)=>{let{currentCoordinates:a}=t;switch(e.code){case $.Right:return{...a,x:a.x+25};case $.Left:return{...a,x:a.x-25};case $.Down:return{...a,y:a.y+25};case $.Up:return{...a,y:a.y-25}}},_r=class{constructor(t){this.props=void 0,this.autoScrollEnabled=!1,this.referenceCoordinates=void 0,this.listeners=void 0,this.windowListeners=void 0,this.props=t;let{event:{target:a}}=t;this.props=t,this.listeners=new kn(bn(a)),this.windowListeners=new kn(Ae(a)),this.handleKeyDown=this.handleKeyDown.bind(this),this.handleCancel=this.handleCancel.bind(this),this.attach()}attach(){this.handleStart(),this.windowListeners.add(It.Resize,this.handleCancel),this.windowListeners.add(It.VisibilityChange,this.handleCancel),setTimeout(()=>this.listeners.add(It.Keydown,this.handleKeyDown))}handleStart(){let{activeNode:t,onStart:a}=this.props,n=t.node.current;n&&Uf(n),a(jt)}handleKeyDown(t){if(vr(t)){let{active:a,context:n,options:r}=this.props,{keyboardCodes:l=Af,coordinateGetter:o=h1,scrollBehavior:i="smooth"}=r,{code:s}=t;if(l.end.includes(s)){this.handleEnd(t);return}if(l.cancel.includes(s)){this.handleCancel(t);return}let{collisionRect:d}=n.current,c=d?{x:d.left,y:d.top}:jt;this.referenceCoordinates||(this.referenceCoordinates=c);let u=o(t,{active:a,context:n.current,currentCoordinates:c});if(u){let g=br(u,c),h={x:0,y:0},{scrollableAncestors:b}=n.current;for(let v of b){let w=t.code,{isTop:f,isRight:m,isLeft:p,isBottom:y,maxScroll:_,minScroll:k}=Tf(v),C=c1(v),S={x:Math.min(w===$.Right?C.right-C.width/2:C.right,Math.max(w===$.Right?C.left:C.left+C.width/2,u.x)),y:Math.min(w===$.Down?C.bottom-C.height/2:C.bottom,Math.max(w===$.Down?C.top:C.top+C.height/2,u.y))},D=w===$.Right&&!m||w===$.Left&&!p,E=w===$.Down&&!y||w===$.Up&&!f;if(D&&S.x!==u.x){let M=v.scrollLeft+g.x,T=w===$.Right&&M<=_.x||w===$.Left&&M>=k.x;if(T&&!g.y){v.scrollTo({left:M,behavior:i});return}T?h.x=v.scrollLeft-M:h.x=w===$.Right?v.scrollLeft-_.x:v.scrollLeft-k.x,h.x&&v.scrollBy({left:-h.x,behavior:i});break}else if(E&&S.y!==u.y){let M=v.scrollTop+g.y,T=w===$.Down&&M<=_.y||w===$.Up&&M>=k.y;if(T&&!g.x){v.scrollTo({top:M,behavior:i});return}T?h.y=v.scrollTop-M:h.y=w===$.Down?v.scrollTop-_.y:v.scrollTop-k.y,h.y&&v.scrollBy({top:-h.y,behavior:i});break}}this.handleMove(t,_n(br(u,this.referenceCoordinates),h))}}}handleMove(t,a){let{onMove:n}=this.props;t.preventDefault(),n(a)}handleEnd(t){let{onEnd:a}=this.props;t.preventDefault(),this.detach(),a()}handleCancel(t){let{onCancel:a}=this.props;t.preventDefault(),this.detach(),a()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll()}};_r.activators=[{eventName:"onKeyDown",handler:(e,t,a)=>{let{keyboardCodes:n=Af,onActivation:r}=t,{active:l}=a,{code:o}=e.nativeEvent;if(n.start.includes(o)){let i=l.activatorNode.current;return i&&e.target!==i?!1:(e.preventDefault(),r?.({event:e.nativeEvent}),!0)}return!1}}];function ff(e){return!!(e&&"distance"in e)}function hf(e){return!!(e&&"delay"in e)}var zl=class{constructor(t,a,n){var r;n===void 0&&(n=p1(t.event.target)),this.props=void 0,this.events=void 0,this.autoScrollEnabled=!0,this.document=void 0,this.activated=!1,this.initialCoordinates=void 0,this.timeoutId=null,this.listeners=void 0,this.documentListeners=void 0,this.windowListeners=void 0,this.props=t,this.events=a;let{event:l}=t,{target:o}=l;this.props=t,this.events=a,this.document=bn(o),this.documentListeners=new kn(this.document),this.listeners=new kn(n),this.windowListeners=new kn(Ae(o)),this.initialCoordinates=(r=Pl(l))!=null?r:jt,this.handleStart=this.handleStart.bind(this),this.handleMove=this.handleMove.bind(this),this.handleEnd=this.handleEnd.bind(this),this.handleCancel=this.handleCancel.bind(this),this.handleKeydown=this.handleKeydown.bind(this),this.removeTextSelection=this.removeTextSelection.bind(this),this.attach()}attach(){let{events:t,props:{options:{activationConstraint:a,bypassActivationConstraint:n}}}=this;if(this.listeners.add(t.move.name,this.handleMove,{passive:!1}),this.listeners.add(t.end.name,this.handleEnd),t.cancel&&this.listeners.add(t.cancel.name,this.handleCancel),this.windowListeners.add(It.Resize,this.handleCancel),this.windowListeners.add(It.DragStart,pf),this.windowListeners.add(It.VisibilityChange,this.handleCancel),this.windowListeners.add(It.ContextMenu,pf),this.documentListeners.add(It.Keydown,this.handleKeydown),a){if(n!=null&&n({event:this.props.event,activeNode:this.props.activeNode,options:this.props.options}))return this.handleStart();if(hf(a)){this.timeoutId=setTimeout(this.handleStart,a.delay),this.handlePending(a);return}if(ff(a)){this.handlePending(a);return}}this.handleStart()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll(),setTimeout(this.documentListeners.removeAll,50),this.timeoutId!==null&&(clearTimeout(this.timeoutId),this.timeoutId=null)}handlePending(t,a){let{active:n,onPending:r}=this.props;r(n,t,this.initialCoordinates,a)}handleStart(){let{initialCoordinates:t}=this,{onStart:a}=this.props;t&&(this.activated=!0,this.documentListeners.add(It.Click,f1,{capture:!0}),this.removeTextSelection(),this.documentListeners.add(It.SelectionChange,this.removeTextSelection),a(t))}handleMove(t){var a;let{activated:n,initialCoordinates:r,props:l}=this,{onMove:o,options:{activationConstraint:i}}=l;if(!r)return;let s=(a=Pl(t))!=null?a:jt,d=br(r,s);if(!n&&i){if(ff(i)){if(i.tolerance!=null&&Mc(d,i.tolerance))return this.handleCancel();if(Mc(d,i.distance))return this.handleStart()}if(hf(i)&&Mc(d,i.tolerance))return this.handleCancel();this.handlePending(i,d);return}t.cancelable&&t.preventDefault(),o(s)}handleEnd(){let{onAbort:t,onEnd:a}=this.props;this.detach(),this.activated||t(this.props.active),a()}handleCancel(){let{onAbort:t,onCancel:a}=this.props;this.detach(),this.activated||t(this.props.active),a()}handleKeydown(t){t.code===$.Esc&&this.handleCancel()}removeTextSelection(){var t;(t=this.document.getSelection())==null||t.removeAllRanges()}},y1={cancel:{name:"pointercancel"},move:{name:"pointermove"},end:{name:"pointerup"}},Sn=class extends zl{constructor(t){let{event:a}=t,n=bn(a.target);super(t,y1,n)}};Sn.activators=[{eventName:"onPointerDown",handler:(e,t)=>{let{nativeEvent:a}=e,{onActivation:n}=t;return!a.isPrimary||a.button!==0?!1:(n?.({event:a}),!0)}}];var b1={move:{name:"mousemove"},end:{name:"mouseup"}},Tc;(function(e){e[e.RightClick=2]="RightClick"})(Tc||(Tc={}));var zc=class extends zl{constructor(t){super(t,b1,bn(t.event.target))}};zc.activators=[{eventName:"onMouseDown",handler:(e,t)=>{let{nativeEvent:a}=e,{onActivation:n}=t;return a.button===Tc.RightClick?!1:(n?.({event:a}),!0)}}];var Pc={cancel:{name:"touchcancel"},move:{name:"touchmove"},end:{name:"touchend"}},wr=class extends zl{constructor(t){super(t,Pc)}static setup(){return window.addEventListener(Pc.move.name,t,{capture:!1,passive:!1}),function(){window.removeEventListener(Pc.move.name,t)};function t(){}}};wr.activators=[{eventName:"onTouchStart",handler:(e,t)=>{let{nativeEvent:a}=e,{onActivation:n}=t,{touches:r}=a;return r.length>1?!1:(n?.({event:a}),!0)}}];var Rl;(function(e){e[e.Pointer=0]="Pointer",e[e.DraggableRect=1]="DraggableRect"})(Rl||(Rl={}));var ki;(function(e){e[e.TreeOrder=0]="TreeOrder",e[e.ReversedTreeOrder=1]="ReversedTreeOrder"})(ki||(ki={}));function v1(e){let{acceleration:t,activator:a=Rl.Pointer,canScroll:n,draggingRect:r,enabled:l,interval:o=5,order:i=ki.TreeOrder,pointerCoordinates:s,scrollableAncestors:d,scrollableAncestorRects:c,delta:u,threshold:g}=e,h=w1({delta:u,disabled:!l}),[b,v]=of(),w=(0,x.useRef)({x:0,y:0}),f=(0,x.useRef)({x:0,y:0}),m=(0,x.useMemo)(()=>{switch(a){case Rl.Pointer:return s?{top:s.y,bottom:s.y,left:s.x,right:s.x}:null;case Rl.DraggableRect:return r}},[a,r,s]),p=(0,x.useRef)(null),y=(0,x.useCallback)(()=>{let k=p.current;if(!k)return;let C=w.current.x*f.current.x,S=w.current.y*f.current.y;k.scrollBy(C,S)},[]),_=(0,x.useMemo)(()=>i===ki.TreeOrder?[...d].reverse():d,[i,d]);(0,x.useEffect)(()=>{if(!l||!d.length||!m){v();return}for(let k of _){if(n?.(k)===!1)continue;let C=d.indexOf(k),S=c[C];if(!S)continue;let{direction:D,speed:E}=d1(k,S,m,t,g);for(let M of["x","y"])h[M][D[M]]||(E[M]=0,D[M]=0);if(E.x>0||E.y>0){v(),p.current=k,b(y,o),w.current=E,f.current=D;return}}w.current={x:0,y:0},f.current={x:0,y:0},v()},[t,y,n,v,l,o,JSON.stringify(m),JSON.stringify(h),b,d,_,c,JSON.stringify(g)])}var _1={x:{[Ie.Backward]:!1,[Ie.Forward]:!1},y:{[Ie.Backward]:!1,[Ie.Forward]:!1}};function w1(e){let{delta:t,disabled:a}=e,n=Ml(t);return yr(r=>{if(a||!n||!r)return _1;let l={x:Math.sign(t.x-n.x),y:Math.sign(t.y-n.y)};return{x:{[Ie.Backward]:r.x[Ie.Backward]||l.x===-1,[Ie.Forward]:r.x[Ie.Forward]||l.x===1},y:{[Ie.Backward]:r.y[Ie.Backward]||l.y===-1,[Ie.Forward]:r.y[Ie.Forward]||l.y===1}}},[a,t,n])}function x1(e,t){let a=t!=null?e.get(t):void 0,n=a?a.node.current:null;return yr(r=>{var l;return t==null?null:(l=n??r)!=null?l:null},[n,t])}function k1(e,t){return(0,x.useMemo)(()=>e.reduce((a,n)=>{let{sensor:r}=n,l=r.activators.map(o=>({eventName:o.eventName,handler:t(o.handler,n)}));return[...a,...l]},[]),[e,t])}var Ul;(function(e){e[e.Always=0]="Always",e[e.BeforeDragging=1]="BeforeDragging",e[e.WhileDragging=2]="WhileDragging"})(Ul||(Ul={}));var Uc;(function(e){e.Optimized="optimized"})(Uc||(Uc={}));var yf=new Map;function C1(e,t){let{dragging:a,dependencies:n,config:r}=t,[l,o]=(0,x.useState)(null),{frequency:i,measure:s,strategy:d}=r,c=(0,x.useRef)(e),u=w(),g=hr(u),h=(0,x.useCallback)(function(f){f===void 0&&(f=[]),!g.current&&o(m=>m===null?f:m.concat(f.filter(p=>!m.includes(p))))},[g]),b=(0,x.useRef)(null),v=yr(f=>{if(u&&!a)return yf;if(!f||f===yf||c.current!==e||l!=null){let m=new Map;for(let p of e){if(!p)continue;if(l&&l.length>0&&!l.includes(p.id)&&p.rect.current){m.set(p.id,p.rect.current);continue}let y=p.node.current,_=y?new Tl(s(y),y):null;p.rect.current=_,_&&m.set(p.id,_)}return m}return f},[e,l,a,u,s]);return(0,x.useEffect)(()=>{c.current=e},[e]),(0,x.useEffect)(()=>{u||h()},[a,u]),(0,x.useEffect)(()=>{l&&l.length>0&&o(null)},[JSON.stringify(l)]),(0,x.useEffect)(()=>{u||typeof i!="number"||b.current!==null||(b.current=setTimeout(()=>{h(),b.current=null},i))},[i,u,h,...n]),{droppableRects:v,measureDroppableContainers:h,measuringScheduled:l!=null};function w(){switch(d){case Ul.Always:return!1;case Ul.BeforeDragging:return a;default:return!a}}}function Oc(e,t){return yr(a=>e?a||(typeof t=="function"?t(e):e):null,[t,e])}function S1(e,t){return Oc(e,t)}function I1(e){let{callback:t,disabled:a}=e,n=El(t),r=(0,x.useMemo)(()=>{if(a||typeof window>"u"||typeof window.MutationObserver>"u")return;let{MutationObserver:l}=window;return new l(n)},[n,a]);return(0,x.useEffect)(()=>()=>r?.disconnect(),[r]),r}function Ii(e){let{callback:t,disabled:a}=e,n=El(t),r=(0,x.useMemo)(()=>{if(a||typeof window>"u"||typeof window.ResizeObserver>"u")return;let{ResizeObserver:l}=window;return new l(n)},[a]);return(0,x.useEffect)(()=>()=>r?.disconnect(),[r]),r}function L1(e){return new Tl(In(e),e)}function bf(e,t,a){t===void 0&&(t=L1);let[n,r]=(0,x.useState)(null);function l(){r(s=>{if(!e)return null;if(e.isConnected===!1){var d;return(d=s??a)!=null?d:null}let c=t(e);return JSON.stringify(s)===JSON.stringify(c)?s:c})}let o=I1({callback(s){if(e)for(let d of s){let{type:c,target:u}=d;if(c==="childList"&&u instanceof HTMLElement&&u.contains(e)){l();break}}}}),i=Ii({callback:l});return gt(()=>{l(),e?(i?.observe(e),o?.observe(document.body,{childList:!0,subtree:!0})):(i?.disconnect(),o?.disconnect())},[e]),n}function D1(e){let t=Oc(e);return Df(e,t)}var vf=[];function E1(e){let t=(0,x.useRef)(e),a=yr(n=>e?n&&n!==vf&&e&&t.current&&e.parentNode===t.current.parentNode?n:Si(e):vf,[e]);return(0,x.useEffect)(()=>{t.current=e},[e]),a}function N1(e){let[t,a]=(0,x.useState)(null),n=(0,x.useRef)(e),r=(0,x.useCallback)(l=>{let o=Nc(l.target);o&&a(i=>i?(i.set(o,Rc(o)),new Map(i)):null)},[]);return(0,x.useEffect)(()=>{let l=n.current;if(e!==l){o(l);let i=e.map(s=>{let d=Nc(s);return d?(d.addEventListener("scroll",r,{passive:!0}),[d,Rc(d)]):null}).filter(s=>s!=null);a(i.length?new Map(i):null),n.current=e}return()=>{o(e),o(l)};function o(i){i.forEach(s=>{let d=Nc(s);d?.removeEventListener("scroll",r)})}},[r,e]),(0,x.useMemo)(()=>e.length?t?Array.from(t.values()).reduce((l,o)=>_n(l,o),jt):zf(e):jt,[e,t])}function _f(e,t){t===void 0&&(t=[]);let a=(0,x.useRef)(null);return(0,x.useEffect)(()=>{a.current=null},t),(0,x.useEffect)(()=>{let n=e!==jt;n&&!a.current&&(a.current=e),!n&&a.current&&(a.current=null)},[e]),a.current?br(e,a.current):jt}function M1(e){(0,x.useEffect)(()=>{if(!Dl)return;let t=e.map(a=>{let{sensor:n}=a;return n.setup==null?void 0:n.setup()});return()=>{for(let a of t)a?.()}},e.map(t=>{let{sensor:a}=t;return a}))}function P1(e,t){return(0,x.useMemo)(()=>e.reduce((a,n)=>{let{eventName:r,handler:l}=n;return a[r]=o=>{l(o,t)},a},{}),[e,t])}function Of(e){return(0,x.useMemo)(()=>e?l1(e):null,[e])}var wf=[];function R1(e,t){t===void 0&&(t=In);let[a]=e,n=Of(a?Ae(a):null),[r,l]=(0,x.useState)(wf);function o(){l(()=>e.length?e.map(s=>Rf(s)?n:new Tl(t(s),s)):wf)}let i=Ii({callback:o});return gt(()=>{i?.disconnect(),o(),e.forEach(s=>i?.observe(s))},[e]),r}function jf(e){if(!e)return null;if(e.children.length>1)return e;let t=e.children[0];return fr(t)?t:e}function T1(e){let{measure:t}=e,[a,n]=(0,x.useState)(null),r=(0,x.useCallback)(d=>{for(let{target:c}of d)if(fr(c)){n(u=>{let g=t(c);return u?{...u,width:g.width,height:g.height}:g});break}},[t]),l=Ii({callback:r}),o=(0,x.useCallback)(d=>{let c=jf(d);l?.disconnect(),c&&l?.observe(c),n(c?t(c):null)},[t,l]),[i,s]=Nl(o);return(0,x.useMemo)(()=>({nodeRef:i,rect:a,setRef:s}),[a,i,s])}var z1=[{sensor:Sn,options:{}},{sensor:_r,options:{}}],U1={current:{}},wi={draggable:{measure:gf},droppable:{measure:gf,strategy:Ul.WhileDragging,frequency:Uc.Optimized},dragOverlay:{measure:In}},Cn=class extends Map{get(t){var a;return t!=null&&(a=super.get(t))!=null?a:void 0}toArray(){return Array.from(this.values())}getEnabled(){return this.toArray().filter(t=>{let{disabled:a}=t;return!a})}getNodeFor(t){var a,n;return(a=(n=this.get(t))==null?void 0:n.node.current)!=null?a:void 0}},A1={activatorEvent:null,active:null,activeNode:null,activeNodeRect:null,collisions:null,containerNodeRect:null,draggableNodes:new Map,droppableRects:new Map,droppableContainers:new Cn,over:null,dragOverlay:{nodeRef:{current:null},rect:null,setRef:xi},scrollableAncestors:[],scrollableAncestorRects:[],measuringConfiguration:wi,measureDroppableContainers:xi,windowRect:null,measuringScheduled:!1},Bf={activatorEvent:null,activators:[],active:null,activeNodeRect:null,ariaDescribedById:{draggable:""},dispatch:xi,draggableNodes:new Map,over:null,measureDroppableContainers:xi},Al=(0,x.createContext)(Bf),Gf=(0,x.createContext)(A1);function O1(){return{draggable:{active:null,initialCoordinates:{x:0,y:0},nodes:new Map,translate:{x:0,y:0}},droppable:{containers:new Cn}}}function j1(e,t){switch(t.type){case we.DragStart:return{...e,draggable:{...e.draggable,initialCoordinates:t.initialCoordinates,active:t.active}};case we.DragMove:return e.draggable.active==null?e:{...e,draggable:{...e.draggable,translate:{x:t.coordinates.x-e.draggable.initialCoordinates.x,y:t.coordinates.y-e.draggable.initialCoordinates.y}}};case we.DragEnd:case we.DragCancel:return{...e,draggable:{...e.draggable,active:null,initialCoordinates:{x:0,y:0},translate:{x:0,y:0}}};case we.RegisterDroppable:{let{element:a}=t,{id:n}=a,r=new Cn(e.droppable.containers);return r.set(n,a),{...e,droppable:{...e.droppable,containers:r}}}case we.SetDroppableDisabled:{let{id:a,key:n,disabled:r}=t,l=e.droppable.containers.get(a);if(!l||n!==l.key)return e;let o=new Cn(e.droppable.containers);return o.set(a,{...l,disabled:r}),{...e,droppable:{...e.droppable,containers:o}}}case we.UnregisterDroppable:{let{id:a,key:n}=t,r=e.droppable.containers.get(a);if(!r||n!==r.key)return e;let l=new Cn(e.droppable.containers);return l.delete(a),{...e,droppable:{...e.droppable,containers:l}}}default:return e}}function B1(e){let{disabled:t}=e,{active:a,activatorEvent:n,draggableNodes:r}=(0,x.useContext)(Al),l=Ml(n),o=Ml(a?.id);return(0,x.useEffect)(()=>{if(!t&&!n&&l&&o!=null){if(!vr(l)||document.activeElement===l.target)return;let i=r.get(o);if(!i)return;let{activatorNode:s,node:d}=i;if(!s.current&&!d.current)return;requestAnimationFrame(()=>{for(let c of[s.current,d.current]){if(!c)continue;let u=df(c);if(u){u.focus();break}}})}},[n,t,r,o,l]),null}function Ff(e,t){let{transform:a,...n}=t;return e!=null&&e.length?e.reduce((r,l)=>l({transform:r,...n}),a):a}function G1(e){return(0,x.useMemo)(()=>({draggable:{...wi.draggable,...e?.draggable},droppable:{...wi.droppable,...e?.droppable},dragOverlay:{...wi.dragOverlay,...e?.dragOverlay}}),[e?.draggable,e?.droppable,e?.dragOverlay])}function F1(e){let{activeNode:t,measure:a,initialRect:n,config:r=!0}=e,l=(0,x.useRef)(!1),{x:o,y:i}=typeof r=="boolean"?{x:r,y:r}:r;gt(()=>{if(!o&&!i||!t){l.current=!1;return}if(l.current||!n)return;let d=t?.node.current;if(!d||d.isConnected===!1)return;let c=a(d),u=Df(c,n);if(o||(u.x=0),i||(u.y=0),l.current=!0,Math.abs(u.x)>0||Math.abs(u.y)>0){let g=Nf(d);g&&g.scrollBy({top:u.y,left:u.x})}},[t,o,i,n,a])}var Li=(0,x.createContext)({...jt,scaleX:1,scaleY:1}),Ka;(function(e){e[e.Uninitialized=0]="Uninitialized",e[e.Initializing=1]="Initializing",e[e.Initialized=2]="Initialized"})(Ka||(Ka={}));var qf=(0,x.memo)(function(t){var a,n,r,l;let{id:o,accessibility:i,autoScroll:s=!0,children:d,sensors:c=z1,collisionDetection:u=Xv,measuring:g,modifiers:h,...b}=t,v=(0,x.useReducer)(j1,void 0,O1),[w,f]=v,[m,p]=Fv(),[y,_]=(0,x.useState)(Ka.Uninitialized),k=y===Ka.Initialized,{draggable:{active:C,nodes:S,translate:D},droppable:{containers:E}}=w,M=C!=null?S.get(C):null,T=(0,x.useRef)({initial:null,translated:null}),q=(0,x.useMemo)(()=>{var Me;return C!=null?{id:C,data:(Me=M?.data)!=null?Me:U1,rect:T}:null},[C,M]),K=(0,x.useRef)(null),[ft,at]=(0,x.useState)(null),[xe,na]=(0,x.useState)(null),Be=hr(b,Object.values(b)),te=vn("DndDescribedBy",o),He=(0,x.useMemo)(()=>E.getEnabled(),[E]),ke=G1(g),{droppableRects:We,measureDroppableContainers:ra,measuringScheduled:wa}=C1(He,{dragging:k,dependencies:[D.x,D.y],config:ke.droppable}),Ke=x1(S,C),Tn=(0,x.useMemo)(()=>xe?Pl(xe):null,[xe]),Et=fb(),ht=S1(Ke,ke.draggable.measure);F1({activeNode:C!=null?S.get(C):null,config:Et.layoutShiftCompensation,initialRect:ht,measure:ke.draggable.measure});let V=bf(Ke,ke.draggable.measure,ht),la=bf(Ke?Ke.parentElement:null),yt=(0,x.useRef)({activatorEvent:null,active:null,activeNode:Ke,collisionRect:null,collisions:null,droppableRects:We,draggableNodes:S,draggingNode:null,draggingNodeRect:null,droppableContainers:E,over:null,scrollableAncestors:[],scrollAdjustedTranslate:null}),Z=E.getNodeFor((a=yt.current.over)==null?void 0:a.id),H=T1({measure:ke.dragOverlay.measure}),Nt=(n=H.nodeRef.current)!=null?n:Ke,zn=k?(r=H.rect)!=null?r:V:null,hu=!!(H.nodeRef.current&&H.rect),yu=D1(hu?null:V),ls=Of(Nt?Ae(Nt):null),xa=E1(k?Z??Ke:null),Kl=R1(xa),Zl=Ff(h,{transform:{x:D.x-yu.x,y:D.y-yu.y,scaleX:1,scaleY:1},activatorEvent:xe,active:q,activeNodeRect:V,containerNodeRect:la,draggingNodeRect:zn,over:yt.current.over,overlayNodeRect:H.rect,scrollableAncestors:xa,scrollableAncestorRects:Kl,windowRect:ls}),bu=Tn?_n(Tn,D):null,vu=N1(xa),sb=_f(vu),db=_f(vu,[V]),Un=_n(Zl,sb),An=zn?a1(zn,Zl):null,Pr=q&&An?u({active:q,collisionRect:An,droppableRects:We,droppableContainers:He,pointerCoordinates:bu}):null,_u=If(Pr,"id"),[ka,wu]=(0,x.useState)(null),cb=hu?Zl:_n(Zl,db),ub=e1(cb,(l=ka?.rect)!=null?l:null,V),os=(0,x.useRef)(null),xu=(0,x.useCallback)((Me,nt)=>{let{sensor:rt,options:Ca}=nt;if(K.current==null)return;let bt=S.get(K.current);if(!bt)return;let lt=Me.nativeEvent,Gt=new rt({active:K.current,activeNode:bt,event:lt,options:Ca,context:yt,onAbort(Le){if(!S.get(Le))return;let{onDragAbort:Ft}=Be.current,oa={id:Le};Ft?.(oa),m({type:"onDragAbort",event:oa})},onPending(Le,Sa,Ft,oa){if(!S.get(Le))return;let{onDragPending:Tr}=Be.current,Ia={id:Le,constraint:Sa,initialCoordinates:Ft,offset:oa};Tr?.(Ia),m({type:"onDragPending",event:Ia})},onStart(Le){let Sa=K.current;if(Sa==null)return;let Ft=S.get(Sa);if(!Ft)return;let{onDragStart:oa}=Be.current,Rr={activatorEvent:lt,active:{id:Sa,data:Ft.data,rect:T}};(0,xn.unstable_batchedUpdates)(()=>{oa?.(Rr),_(Ka.Initializing),f({type:we.DragStart,initialCoordinates:Le,active:Sa}),m({type:"onDragStart",event:Rr}),at(os.current),na(lt)})},onMove(Le){f({type:we.DragMove,coordinates:Le})},onEnd:On(we.DragEnd),onCancel:On(we.DragCancel)});os.current=Gt;function On(Le){return async function(){let{active:Ft,collisions:oa,over:Rr,scrollAdjustedTranslate:Tr}=yt.current,Ia=null;if(Ft&&Tr){let{cancelDrop:zr}=Be.current;Ia={activatorEvent:lt,active:Ft,collisions:oa,delta:Tr,over:Rr},Le===we.DragEnd&&typeof zr=="function"&&await Promise.resolve(zr(Ia))&&(Le=we.DragCancel)}K.current=null,(0,xn.unstable_batchedUpdates)(()=>{f({type:Le}),_(Ka.Uninitialized),wu(null),at(null),na(null),os.current=null;let zr=Le===we.DragEnd?"onDragEnd":"onDragCancel";if(Ia){let is=Be.current[zr];is?.(Ia),m({type:zr,event:Ia})}})}}},[S]),mb=(0,x.useCallback)((Me,nt)=>(rt,Ca)=>{let bt=rt.nativeEvent,lt=S.get(Ca);if(K.current!==null||!lt||bt.dndKit||bt.defaultPrevented)return;let Gt={active:lt};Me(rt,nt.options,Gt)===!0&&(bt.dndKit={capturedBy:nt.sensor},K.current=Ca,xu(rt,nt))},[S,xu]),ku=k1(c,mb);M1(c),gt(()=>{V&&y===Ka.Initializing&&_(Ka.Initialized)},[V,y]),(0,x.useEffect)(()=>{let{onDragMove:Me}=Be.current,{active:nt,activatorEvent:rt,collisions:Ca,over:bt}=yt.current;if(!nt||!rt)return;let lt={active:nt,activatorEvent:rt,collisions:Ca,delta:{x:Un.x,y:Un.y},over:bt};(0,xn.unstable_batchedUpdates)(()=>{Me?.(lt),m({type:"onDragMove",event:lt})})},[Un.x,Un.y]),(0,x.useEffect)(()=>{let{active:Me,activatorEvent:nt,collisions:rt,droppableContainers:Ca,scrollAdjustedTranslate:bt}=yt.current;if(!Me||K.current==null||!nt||!bt)return;let{onDragOver:lt}=Be.current,Gt=Ca.get(_u),On=Gt&&Gt.rect.current?{id:Gt.id,rect:Gt.rect.current,data:Gt.data,disabled:Gt.disabled}:null,Le={active:Me,activatorEvent:nt,collisions:rt,delta:{x:bt.x,y:bt.y},over:On};(0,xn.unstable_batchedUpdates)(()=>{wu(On),lt?.(Le),m({type:"onDragOver",event:Le})})},[_u]),gt(()=>{yt.current={activatorEvent:xe,active:q,activeNode:Ke,collisionRect:An,collisions:Pr,droppableRects:We,draggableNodes:S,draggingNode:Nt,draggingNodeRect:zn,droppableContainers:E,over:ka,scrollableAncestors:xa,scrollAdjustedTranslate:Un},T.current={initial:zn,translated:An}},[q,Ke,Pr,An,S,Nt,zn,We,E,ka,xa,Un]),v1({...Et,delta:D,draggingRect:An,pointerCoordinates:bu,scrollableAncestors:xa,scrollableAncestorRects:Kl});let gb=(0,x.useMemo)(()=>({active:q,activeNode:Ke,activeNodeRect:V,activatorEvent:xe,collisions:Pr,containerNodeRect:la,dragOverlay:H,draggableNodes:S,droppableContainers:E,droppableRects:We,over:ka,measureDroppableContainers:ra,scrollableAncestors:xa,scrollableAncestorRects:Kl,measuringConfiguration:ke,measuringScheduled:wa,windowRect:ls}),[q,Ke,V,xe,Pr,la,H,S,E,We,ka,ra,xa,Kl,ke,wa,ls]),pb=(0,x.useMemo)(()=>({activatorEvent:xe,activators:ku,active:q,activeNodeRect:V,ariaDescribedById:{draggable:te},dispatch:f,draggableNodes:S,over:ka,measureDroppableContainers:ra}),[xe,ku,q,V,f,te,S,ka,ra]);return x.default.createElement(Cf.Provider,{value:p},x.default.createElement(Al.Provider,{value:pb},x.default.createElement(Gf.Provider,{value:gb},x.default.createElement(Li.Provider,{value:ub},d)),x.default.createElement(B1,{disabled:i?.restoreFocus===!1})),x.default.createElement(Vv,{...i,hiddenTextDescribedById:te}));function fb(){let Me=ft?.autoScrollEnabled===!1,nt=typeof s=="object"?s.enabled===!1:s===!1,rt=k&&!Me&&!nt;return typeof s=="object"?{...s,enabled:rt}:{enabled:rt}}}),q1=(0,x.createContext)(null),xf="button",$1="Draggable";function $f(e){let{id:t,data:a,disabled:n=!1,attributes:r}=e,l=vn($1),{activators:o,activatorEvent:i,active:s,activeNodeRect:d,ariaDescribedById:c,draggableNodes:u,over:g}=(0,x.useContext)(Al),{role:h=xf,roleDescription:b="draggable",tabIndex:v=0}=r??{},w=s?.id===t,f=(0,x.useContext)(w?Li:q1),[m,p]=Nl(),[y,_]=Nl(),k=P1(o,t),C=hr(a);gt(()=>(u.set(t,{id:t,key:l,node:m,activatorNode:y,data:C}),()=>{let D=u.get(t);D&&D.key===l&&u.delete(t)}),[u,t]);let S=(0,x.useMemo)(()=>({role:h,tabIndex:v,"aria-disabled":n,"aria-pressed":w&&h===xf?!0:void 0,"aria-roledescription":b,"aria-describedby":c.draggable}),[n,h,v,w,b,c.draggable]);return{active:s,activatorEvent:i,activeNodeRect:d,attributes:S,isDragging:w,listeners:n?void 0:k,node:m,over:g,setNodeRef:p,setActivatorNodeRef:_,transform:f}}function Ln(){return(0,x.useContext)(Gf)}var V1="Droppable",H1={timeout:25};function Ol(e){let{data:t,disabled:a=!1,id:n,resizeObserverConfig:r}=e,l=vn(V1),{active:o,dispatch:i,over:s,measureDroppableContainers:d}=(0,x.useContext)(Al),c=(0,x.useRef)({disabled:a}),u=(0,x.useRef)(!1),g=(0,x.useRef)(null),h=(0,x.useRef)(null),{disabled:b,updateMeasurementsFor:v,timeout:w}={...H1,...r},f=hr(v??n),m=(0,x.useCallback)(()=>{if(!u.current){u.current=!0;return}h.current!=null&&clearTimeout(h.current),h.current=setTimeout(()=>{d(Array.isArray(f.current)?f.current:[f.current]),h.current=null},w)},[w]),p=Ii({callback:m,disabled:b||!o}),y=(0,x.useCallback)((S,D)=>{p&&(D&&(p.unobserve(D),u.current=!1),S&&p.observe(S))},[p]),[_,k]=Nl(y),C=hr(t);return(0,x.useEffect)(()=>{!p||!_.current||(p.disconnect(),u.current=!1,p.observe(_.current))},[_,p]),(0,x.useEffect)(()=>(i({type:we.RegisterDroppable,element:{id:n,key:l,disabled:a,node:_,rect:g,data:C}}),()=>i({type:we.UnregisterDroppable,key:l,id:n})),[n]),(0,x.useEffect)(()=>{a!==c.current.disabled&&(i({type:we.SetDroppableDisabled,id:n,key:l,disabled:a}),c.current.disabled=a)},[n,l,a,i]),{active:o,rect:g,isOver:s?.id===n,node:_,over:s,setNodeRef:k}}function W1(e){let{animation:t,children:a}=e,[n,r]=(0,x.useState)(null),[l,o]=(0,x.useState)(null),i=Ml(a);return!a&&!n&&i&&r(i),gt(()=>{if(!l)return;let s=n?.key,d=n?.props.id;if(s==null||d==null){r(null);return}Promise.resolve(t(d,l)).then(()=>{r(null)})},[t,n,l]),x.default.createElement(x.default.Fragment,null,a,n?(0,x.cloneElement)(n,{ref:o}):null)}var K1={x:0,y:0,scaleX:1,scaleY:1};function Z1(e){let{children:t}=e;return x.default.createElement(Al.Provider,{value:Bf},x.default.createElement(Li.Provider,{value:K1},t))}var Y1={position:"fixed",touchAction:"none"},Q1=e=>vr(e)?"transform 250ms ease":void 0,X1=(0,x.forwardRef)((e,t)=>{let{as:a,activatorEvent:n,adjustScale:r,children:l,className:o,rect:i,style:s,transform:d,transition:c=Q1}=e;if(!i)return null;let u=r?d:{...d,scaleX:1,scaleY:1},g={...Y1,width:i.width,height:i.height,top:i.top,left:i.left,transform:mt.Transform.toString(u),transformOrigin:r&&n?Wv(n,i):void 0,transition:typeof c=="function"?c(n):c,...s};return x.default.createElement(a,{className:o,style:g,ref:t},l)}),J1=e=>t=>{let{active:a,dragOverlay:n}=t,r={},{styles:l,className:o}=e;if(l!=null&&l.active)for(let[i,s]of Object.entries(l.active))s!==void 0&&(r[i]=a.node.style.getPropertyValue(i),a.node.style.setProperty(i,s));if(l!=null&&l.dragOverlay)for(let[i,s]of Object.entries(l.dragOverlay))s!==void 0&&n.node.style.setProperty(i,s);return o!=null&&o.active&&a.node.classList.add(o.active),o!=null&&o.dragOverlay&&n.node.classList.add(o.dragOverlay),function(){for(let[s,d]of Object.entries(r))a.node.style.setProperty(s,d);o!=null&&o.active&&a.node.classList.remove(o.active)}},e_=e=>{let{transform:{initial:t,final:a}}=e;return[{transform:mt.Transform.toString(t)},{transform:mt.Transform.toString(a)}]},t_={duration:250,easing:"ease",keyframes:e_,sideEffects:J1({styles:{active:{opacity:"0"}}})};function a_(e){let{config:t,draggableNodes:a,droppableContainers:n,measuringConfiguration:r}=e;return El((l,o)=>{if(t===null)return;let i=a.get(l);if(!i)return;let s=i.node.current;if(!s)return;let d=jf(o);if(!d)return;let{transform:c}=Ae(o).getComputedStyle(o),u=Ef(c);if(!u)return;let g=typeof t=="function"?t:n_(t);return Uf(s,r.draggable.measure),g({active:{id:l,data:i.data,node:s,rect:r.draggable.measure(s)},draggableNodes:a,dragOverlay:{node:o,rect:r.dragOverlay.measure(d)},droppableContainers:n,measuringConfiguration:r,transform:u})})}function n_(e){let{duration:t,easing:a,sideEffects:n,keyframes:r}={...t_,...e};return l=>{let{active:o,dragOverlay:i,transform:s,...d}=l;if(!t)return;let c={x:i.rect.left-o.rect.left,y:i.rect.top-o.rect.top},u={scaleX:s.scaleX!==1?o.rect.width*s.scaleX/i.rect.width:1,scaleY:s.scaleY!==1?o.rect.height*s.scaleY/i.rect.height:1},g={x:s.x-c.x,y:s.y-c.y,...u},h=r({...d,active:o,dragOverlay:i,transform:{initial:s,final:g}}),[b]=h,v=h[h.length-1];if(JSON.stringify(b)===JSON.stringify(v))return;let w=n?.({active:o,dragOverlay:i,...d}),f=i.node.animate(h,{duration:t,easing:a,fill:"forwards"});return new Promise(m=>{f.onfinish=()=>{w?.(),m()}})}}var kf=0;function r_(e){return(0,x.useMemo)(()=>{if(e!=null)return kf++,kf},[e])}var Vf=x.default.memo(e=>{let{adjustScale:t=!1,children:a,dropAnimation:n,style:r,transition:l,modifiers:o,wrapperElement:i="div",className:s,zIndex:d=999}=e,{activatorEvent:c,active:u,activeNodeRect:g,containerNodeRect:h,draggableNodes:b,droppableContainers:v,dragOverlay:w,over:f,measuringConfiguration:m,scrollableAncestors:p,scrollableAncestorRects:y,windowRect:_}=Ln(),k=(0,x.useContext)(Li),C=r_(u?.id),S=Ff(o,{activatorEvent:c,active:u,activeNodeRect:g,containerNodeRect:h,draggingNodeRect:w.rect,over:f,overlayNodeRect:w.rect,scrollableAncestors:p,scrollableAncestorRects:y,transform:k,windowRect:_}),D=Oc(g),E=a_({config:n,draggableNodes:b,droppableContainers:v,measuringConfiguration:m}),M=D?w.setRef:void 0;return x.default.createElement(Z1,null,x.default.createElement(W1,{animation:E},u&&C?x.default.createElement(X1,{key:C,id:u.id,ref:M,as:i,activatorEvent:c,adjustScale:t,className:s,transition:l,rect:D,style:{zIndex:d,...r},transform:S},a):null))});var Hf=e=>{let t=Lf(e);if(t.length<2)return t;let a=r=>{let l=e.droppableRects.get(r);return l?l.width*l.height:1/0},n=r=>e.droppableRects.get(r)?.top??-1/0;return[...t].sort((r,l)=>{let o=a(r.id),i=a(l.id);return Math.abs(o-i)>Math.max(o,i)*.01?o-i:n(l.id)-n(r.id)})};var Wf=L(j(),1);function Kf(){let{active:e,measureDroppableContainers:t}=Ln(),a=e!=null;return(0,Wf.useEffect)(()=>{if(!a)return;let n=0,r=()=>{n||(n=requestAnimationFrame(()=>{n=0,t([])}))};return window.addEventListener("scroll",r,{capture:!0,passive:!0}),()=>{window.removeEventListener("scroll",r,{capture:!0}),n&&cancelAnimationFrame(n)}},[a,t]),null}var l_={delay:250,tolerance:8},o_={distance:4},i_="button, input, select, textarea, a",[Zf]=Sn.activators,[Yf]=wr.activators,jc=class extends Sn{static activators=[{eventName:Zf.eventName,handler:(...t)=>{let[a]=t;return a.nativeEvent.pointerType==="touch"?!1:Zf.handler(...t)}}]},Bc=class extends wr{static activators=[{eventName:Yf.eventName,handler:(...t)=>{let a=t[0].nativeEvent.target;return a instanceof Element&&a.closest(i_)?!1:Yf.handler(...t)}}]};function Qf(){return Sf(Ci(jc,{activationConstraint:o_}),Ci(Bc,{activationConstraint:l_}),Ci(_r))}var ue=L(j());function Ni(e,t,a){let n=e.slice();return n.splice(a<0?n.length+a:a,0,n.splice(t,1)[0]),n}function s_(e,t){return e.reduce((a,n,r)=>{let l=t.get(n);return l&&(a[r]=l),a},Array(e.length))}function Di(e){return e!==null&&e>=0}function d_(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let a=0;a<e.length;a++)if(e[a]!==t[a])return!1;return!0}function c_(e){return typeof e=="boolean"?{draggable:e,droppable:e}:e}var jl=e=>{let{rects:t,activeIndex:a,overIndex:n,index:r}=e,l=Ni(t,n,a),o=t[r],i=l[r];return!i||!o?null:{x:i.left-o.left,y:i.top-o.top,scaleX:i.width/o.width,scaleY:i.height/o.height}};var Ei={scaleX:1,scaleY:1},Xf=e=>{var t;let{activeIndex:a,activeNodeRect:n,index:r,rects:l,overIndex:o}=e,i=(t=l[a])!=null?t:n;if(!i)return null;if(r===a){let d=l[o];return d?{x:0,y:a<o?d.top+d.height-(i.top+i.height):d.top-i.top,...Ei}:null}let s=u_(l,r,a);return r>a&&r<=o?{x:0,y:-i.height-s,...Ei}:r<a&&r>=o?{x:0,y:i.height+s,...Ei}:{x:0,y:0,...Ei}};function u_(e,t,a){let n=e[t],r=e[t-1],l=e[t+1];return n?a<t?r?n.top-(r.top+r.height):l?l.top-(n.top+n.height):0:l?l.top-(n.top+n.height):r?n.top-(r.top+r.height):0:0}var Jf="Sortable",eh=ue.default.createContext({activeIndex:-1,containerId:Jf,disableTransforms:!1,items:[],overIndex:-1,useDragOverlay:!1,sortedRects:[],strategy:jl,disabled:{draggable:!1,droppable:!1}});function th(e){let{children:t,id:a,items:n,strategy:r=jl,disabled:l=!1}=e,{active:o,dragOverlay:i,droppableRects:s,over:d,measureDroppableContainers:c}=Ln(),u=vn(Jf,a),g=i.rect!==null,h=(0,ue.useMemo)(()=>n.map(k=>typeof k=="object"&&"id"in k?k.id:k),[n]),b=o!=null,v=o?h.indexOf(o.id):-1,w=d?h.indexOf(d.id):-1,f=(0,ue.useRef)(h),m=!d_(h,f.current),p=w!==-1&&v===-1||m,y=c_(l);gt(()=>{m&&b&&c(h)},[m,h,b,c]),(0,ue.useEffect)(()=>{f.current=h},[h]);let _=(0,ue.useMemo)(()=>({activeIndex:v,containerId:u,disabled:y,disableTransforms:p,items:h,overIndex:w,useDragOverlay:g,sortedRects:s_(h,s),strategy:r}),[v,u,y.draggable,y.droppable,p,h,w,s,g,r]);return ue.default.createElement(eh.Provider,{value:_},t)}var m_=e=>{let{id:t,items:a,activeIndex:n,overIndex:r}=e;return Ni(a,n,r).indexOf(t)},g_=e=>{let{containerId:t,isSorting:a,wasDragging:n,index:r,items:l,newIndex:o,previousItems:i,previousContainerId:s,transition:d}=e;return!d||!n||i!==l&&r===o?!1:a?!0:o!==r&&t===s},p_={duration:200,easing:"ease"},ah="transform",f_=mt.Transition.toString({property:ah,duration:0,easing:"linear"}),h_={roleDescription:"sortable"};function y_(e){let{disabled:t,index:a,node:n,rect:r}=e,[l,o]=(0,ue.useState)(null),i=(0,ue.useRef)(a);return gt(()=>{if(!t&&a!==i.current&&n.current){let s=r.current;if(s){let d=In(n.current,{ignoreTransform:!0}),c={x:s.left-d.left,y:s.top-d.top,scaleX:s.width/d.width,scaleY:s.height/d.height};(c.x||c.y)&&o(c)}}a!==i.current&&(i.current=a)},[t,a,n,r]),(0,ue.useEffect)(()=>{l&&o(null)},[l]),l}function Mi(e){let{animateLayoutChanges:t=g_,attributes:a,disabled:n,data:r,getNewIndex:l=m_,id:o,strategy:i,resizeObserverConfig:s,transition:d=p_}=e,{items:c,containerId:u,activeIndex:g,disabled:h,disableTransforms:b,sortedRects:v,overIndex:w,useDragOverlay:f,strategy:m}=(0,ue.useContext)(eh),p=b_(n,h),y=c.indexOf(o),_=(0,ue.useMemo)(()=>({sortable:{containerId:u,index:y,items:c},...r}),[u,r,y,c]),k=(0,ue.useMemo)(()=>c.slice(c.indexOf(o)),[c,o]),{rect:C,node:S,isOver:D,setNodeRef:E}=Ol({id:o,data:_,disabled:p.droppable,resizeObserverConfig:{updateMeasurementsFor:k,...s}}),{active:M,activatorEvent:T,activeNodeRect:q,attributes:K,setNodeRef:ft,listeners:at,isDragging:xe,over:na,setActivatorNodeRef:Be,transform:te}=$f({id:o,data:_,attributes:{...h_,...a},disabled:p.draggable}),He=lf(E,ft),ke=!!M,We=ke&&!b&&Di(g)&&Di(w),ra=!f&&xe,wa=ra&&We?te:null,Tn=We?wa??(i??m)({rects:v,activeNodeRect:q,activeIndex:g,overIndex:w,index:y}):null,Et=Di(g)&&Di(w)?l({id:o,items:c,activeIndex:g,overIndex:w}):y,ht=M?.id,V=(0,ue.useRef)({activeId:ht,items:c,newIndex:Et,containerId:u}),la=c!==V.current.items,yt=t({active:M,containerId:u,isDragging:xe,isSorting:ke,id:o,index:y,items:c,newIndex:V.current.newIndex,previousItems:V.current.items,previousContainerId:V.current.containerId,transition:d,wasDragging:V.current.activeId!=null}),Z=y_({disabled:!yt,index:y,node:S,rect:C});return(0,ue.useEffect)(()=>{ke&&V.current.newIndex!==Et&&(V.current.newIndex=Et),u!==V.current.containerId&&(V.current.containerId=u),c!==V.current.items&&(V.current.items=c)},[ke,Et,u,c]),(0,ue.useEffect)(()=>{if(ht===V.current.activeId)return;if(ht&&!V.current.activeId){V.current.activeId=ht;return}let Nt=setTimeout(()=>{V.current.activeId=ht},50);return()=>clearTimeout(Nt)},[ht]),{active:M,activeIndex:g,attributes:K,data:_,rect:C,index:y,newIndex:Et,items:c,isOver:D,isSorting:ke,isDragging:xe,listeners:at,node:S,overIndex:w,over:na,setNodeRef:He,setActivatorNodeRef:Be,setDroppableNodeRef:E,setDraggableNodeRef:ft,transform:Z??Tn,transition:H()};function H(){if(Z||la&&V.current.newIndex===y)return f_;if(!(ra&&!vr(T)||!d)&&(ke||yt))return mt.Transition.toString({...d,property:ah})}}function b_(e,t){var a,n;return typeof e=="boolean"?{draggable:e,droppable:!1}:{draggable:(a=e?.draggable)!=null?a:t.draggable,droppable:(n=e?.droppable)!=null?n:t.droppable}}var g2=[$.Down,$.Right,$.Up,$.Left];var Dn=["comandante","comandanteParceiro","mainDeck","sideboard","maybeboard"];function Zt(e){return e==="comandante"||e==="comandanteParceiro"}function Yt(e){return new Set(["Plains","Island","Swamp","Mountain","Forest","Wastes"]).has(e.trim())}function se(e,t){return t==="pt"?e.pageNamePt??e.name:e.name}var xr=["Creature","Planeswalker","Instant","Sorcery","Artifact","Enchantment","Battle","Land","Other"],v_=["W","U","B","R","G"],__={W:"White",U:"Blue",B:"Black",R:"Red",G:"Green"},lh={Creature:"Criatura",Planeswalker:"Planeswalker",Instant:"M\xE1gica Instant\xE2nea",Sorcery:"Feiti\xE7o",Artifact:"Artefato",Enchantment:"Encantamento",Battle:"Batalha",Land:"Terreno",Other:"Outro"},Ri={Creature:"Criaturas",Planeswalker:"Planeswalkers",Instant:"M\xE1gicas Instant\xE2neas",Sorcery:"Feiti\xE7os",Artifact:"Artefatos",Enchantment:"Encantamentos",Battle:"Batalhas",Land:"Terrenos",Other:"Outros"},oh={Colorless:"Incolor",White:"Branco",Blue:"Azul",Black:"Preto",Red:"Vermelho",Green:"Verde",Multicolor:"Multicolor"};function kr(e){if(!e)return"Other";for(let t of xr)if(e.includes(t))return t;return"Other"}function nh(e){if(!e||e.length===0)return"0-colorless";if(e.length>1)return"9-multi";let t=v_.indexOf(e[0]);return`1-${t===-1?9:t}`}function ih(e){return!e||e.length===0?"Colorless":e.length>1?"Multicolor":__[e[0]]??"Colorless"}function sh(e){return kr(e.enrichment?.typeLine)}function ba(e,t){return t==="color"?ih(e.enrichment?.colorIdentity):t==="cmc"?e.enrichment?.cmc!==void 0?String(e.enrichment.cmc):"?":sh(e)}function rh(e){return e.enrichment?.cmc??0}function w_(e,t){return nh(e.enrichment?.colorIdentity).localeCompare(nh(t.enrichment?.colorIdentity))}function dh(e,t,a){let n=a==="pt"?"pt-BR":void 0;return se(e,a).localeCompare(se(t,a),n)}function x_(e,t){return e.pageLowestPrice===void 0&&t.pageLowestPrice===void 0?0:e.pageLowestPrice===void 0?1:t.pageLowestPrice===void 0?-1:t.pageLowestPrice-e.pageLowestPrice}function k_(e,t){switch(e){case"name":return(a,n)=>dh(a,n,t);case"color":return w_;case"price":return x_;case"cmc":return(a,n)=>rh(a)-rh(n)}}function Gc(e,t,a,n,r){let l=d=>d.customOrder?.axis===t&&d.customOrder?.groupKey===a,o=e.filter(l).sort((d,c)=>d.customOrder.rank-c.customOrder.rank),i=k_(n,r),s=e.filter(d=>!l(d)).sort((d,c)=>i(d,c)||dh(d,c,"en"));return[...o,...s]}function C_(e,t,a){let n=new Map;for(let l of e){let o=sh(l),i=n.get(o)??[];i.push(l),n.set(o,i)}let r=[];for(let l of xr){let o=n.get(l);!o||o.length===0||r.push({type:l,cards:Gc(o,"type",l,t,a)})}return r}var S_=["Colorless","White","Blue","Black","Red","Green","Multicolor"];function I_(e,t,a){let n=new Map;for(let l of e){let o=ih(l.enrichment?.colorIdentity),i=n.get(o)??[];i.push(l),n.set(o,i)}let r=[];for(let l of S_){let o=n.get(l);!o||o.length===0||r.push({type:l,cards:Gc(o,"color",l,t,a)})}return r}var Pi="unknown";function L_(e,t,a){let n=new Map;for(let i of e){let s=i.enrichment?.cmc??Pi,d=n.get(s)??[];d.push(i),n.set(s,d)}let r=[...n.keys()].filter(i=>typeof i=="number").sort((i,s)=>i-s),l=n.has(Pi)?[...r,Pi]:r,o=[];for(let i of l){let s=n.get(i);if(!s||s.length===0)continue;let d=i===Pi?"?":String(i);o.push({type:d,cards:Gc(s,"cmc",d,t,a)})}return o}function Bl(e,t="type",a="cmc",n="en"){return t==="color"?I_(e,a,n):t==="cmc"?L_(e,a,n):C_(e,a,n)}function Fc(e){let t={comandante:[],comandanteParceiro:[],mainDeck:[],sideboard:[],maybeboard:[]};for(let a of e)t[a.zone].push(a);return t}var D_=new Set(Dn);function E_(e){return typeof e=="string"&&D_.has(e)}function N_(e){let t=e.over?.id;return E_(t)?t:void 0}function ch(e,t,a,n,r,l=!1){let o=e.active.id,i=N_(e);if(i)return{kind:"move",cardId:o,toZone:i};let s=e.over?.id;if(s===void 0)return{kind:"noop"};let d=t.find(m=>m.id===o),c=t.find(m=>m.id===s);if(!d||!c||d.id===c.id)return{kind:"noop"};if(d.zone!==c.zone){let m=M_(d,c,t,a,n,r,l);return{kind:"move",cardId:o,toZone:c.zone,...m&&{place:m}}}let u=ba(d,a),g=ba(c,a);if(u!==g)return{kind:"noop"};let h=t.filter(m=>m.zone===d.zone),b=Bl(h,a,n,r).find(m=>m.type===u);if(!b)return{kind:"noop"};let v=b.cards.map(m=>m.id),w=v.indexOf(d.id),f=v.indexOf(c.id);return w===-1||f===-1?{kind:"noop"}:{kind:"reorder",groupingAxis:a,groupKey:u,orderedCardIds:Ni(v,w,f)}}function uh(e,t,a,n=!1){if(!e||!t||e.id===t.id)return{kind:"none"};if(e.zone!==t.zone)return!mh(t.zone)&&ba(e,a)===ba(t,a)?{kind:"move",toZone:t.zone,gap:{cardId:t.id,after:n}}:{kind:"move",toZone:t.zone};let r=ba(t,a);return ba(e,a)!==r?{kind:"blocked",zone:t.zone,groupKey:r}:{kind:"none"}}function mh(e){return e==="comandante"||e==="comandanteParceiro"}function M_(e,t,a,n,r,l,o){if(mh(t.zone))return;let i=ba(t,n);if(ba(e,n)!==i)return;let s=Bl(a.filter(u=>u.zone===t.zone),n,r,l).find(u=>u.type===i);if(!s)return;let d=s.cards.map(u=>u.id),c=d.indexOf(t.id);if(c!==-1)return d.splice(c+(o?1:0),0,e.id),{groupingAxis:n,groupKey:i,orderedCardIds:d}}function Gl(e,t,a){return!e||!t?!1:a?e.left+e.width/2>t.left+t.width/2:e.top+e.height/2>t.top+t.height/2}var P_=500,R_=new Set(["mainDeck","comandanteParceiro","sideboard"]);function qc(e){return R_.has(e.zone)&&!Yt(e.name)}function gh(e,t=P_){let a=0,n=[];for(let l of e)if(qc(l)){if(l.pageLowestPrice===void 0){n.push(l);continue}a+=l.pageLowestPrice*l.quantity}let r=a>t;return{cap:t,total:a,isOverCap:r,overAmount:r?a-t:0,isComplete:n.length===0,cardsMissingPrice:n}}var T_=new Set(["comandante","comandanteParceiro","mainDeck","sideboard"]);function ph(e){let t=0,a=[];for(let n of e)if(T_.has(n.zone)){if(n.pageLowestPrice===void 0){a.push(n);continue}t+=n.pageLowestPrice*n.quantity}return{total:t,isComplete:a.length===0,cardsMissingPrice:a}}var z_=new Set(["mainDeck","comandanteParceiro"]);function U_(e){return z_.has(e.zone)}function fh(e,t=99){let a=0;for(let r of e)U_(r)&&(a+=r.quantity);let n=a>t;return{cap:t,total:a,isOverCap:n,overAmount:n?a-t:0}}var A_=new Set(["comandante","comandanteParceiro","mainDeck"]);function hh(e){let t=0;for(let a of e)A_.has(a.zone)&&(t+=a.quantity);return t}var yh={asOf:"2026-07-27",source:"https://www.duelcommander.org/banlist/",bannedAsCompanion:["Lutri, the Spellchaser"],bannedAsCommander:["Ajani, Nacatl Pariah // Ajani, Nacatl Avenger","Arahbo, Roar of the World","Derevi, Empyrial Tactician","Dihada, Binder of Wills","Edgar Markov","Edric, Spymaster of Trest","Eris, Roar of the Storm","Ezio Auditore da Firenze","Geist of Saint Traft","Hogaak, Arisen Necropolis","Inalla, Archmage Ritualist","Krark, the Thumbless","Lumra, Bellow of the Woods","Minsc & Boo, Timeless Heroes","Old Stickfingers","Oloro, Ageless Ascetic","Omnath, Locus of Creation","Prime Speaker Vannifar","Raffine, Scheming Seer","Rograkh, Son of Rohgahh","Shorikai, Genesis Engine","Spider-Man 2099","Tamiyo, Inquisitive Student","The Fantasticar","Urza, Lord High Artificer","Vial Smasher the Fierce","Yuriko, the Tiger's Shadow"],bannedInDeck:["Ancestral Recall","Ancient Tomb","Back to Basics","Balance","Bazaar of Baghdad","Black Lotus","Blood Moon","Capture of Jingzhou","Cavern of Souls","Channel","Chrome Mox","Comet, Stellar Pup","Dark Ritual","Deadly Rollick","Deflecting Swat","Dig Through Time","Emrakul, the Aeons Torn","Entomb","Fastbond","Field of the Dead","Fierce Guardianship","Flawless Maneuver","Food Chain","Force of Will","Gaea's Cradle","Genesis Storm","Gifts Ungiven","Grim Monolith","Hermit Druid","Humility","Imperial Seal","Invert Polarity","Jeweled Lotus","Karakas","Library of Alexandria","Lion's Eye Diamond","Lotus Petal","Maddening Hex","Mana Crypt","Mana Drain","Mana Vault","Mishra's Workshop","Mox Amber","Mox Diamond","Mox Emerald","Mox Jet","Mox Opal","Mox Pearl","Mox Ruby","Mox Sapphire","Mystical Tutor","Nadu, Winged Wisdom","Natural Order","Oath of Druids","Price of Progress","Protean Hulk","Ragavan, Nimble Pilferer","Rain of Filth","Reanimate","Scapeshift","Sensei's Divining Top","Serra's Sanctum","Sol Ring","Strip Mine","Temporal Manipulation","Thassa's Oracle","The One Ring","The Tabernacle at Pendrell Vale","Time Vault","Time Walk","Time Warp","Timetwister","Tinker","Tolarian Academy","Treasure Cruise","Underworld Breach","Uro, Titan of Nature's Wrath","Vampiric Tutor","Wasteland","White Plume Adventurer"],bannedForOffensiveContent:["Cleanse","Crusade","Imprison","Invoke Prejudice","Jihad","Pradesh Gypsies","Stone-Throwing Devils"]};var j_=new RegExp("[\u0300-\u036F]","g");function $c(e){let a=e.normalize("NFD").replace(j_,"").replace(/\s+/g," ").trim();return(a.split(/\s*\/\/\s*/)[0]??a).trim()}var Cr=yh;function Vc(e){return new Set(e.map(t=>$c(t).toLowerCase()))}var B_=Vc(Cr.bannedAsCompanion),G_=Vc(Cr.bannedAsCommander),F_=Vc([...Cr.bannedInDeck,...Cr.bannedForOffensiveContent]),bh=Cr.asOf,N2=Cr.source;function vh(e){let t=$c(e).toLowerCase();return B_.has(t)?"banned-as-companion":F_.has(t)?"banned-in-deck":G_.has(t)?"banned-as-commander":"unrestricted"}var q_=new Set(["comandante","comandanteParceiro"]),$_=new Set(["legal","restricted"]);function V_(e,t){let a=e.enrichment,n=a.legalities?.[t];if(n===void 0)return t==="commander"&&!a.legalInCommander?"not-legal":void 0;if(!$_.has(n))return n==="banned"?"banned":"not-legal"}function H_(e,t){let a=new Set,n=new Map,r=!1;for(let l of e){if(l.enrichmentStatus==="pending"||l.enrichmentStatus==="unavailable"){r=!0;continue}let o=l.enrichment?V_(l,t):void 0;o&&(a.add(l.id),n.set(l.id,o))}return{status:r?"unknown":"ok",illegalCardIds:a,reasons:n}}function W_(e){let t=new Set,a=new Map;for(let n of e){let r=vh(n.name),l=q_.has(n.zone),o;r==="banned-in-deck"?o="banned":r==="banned-as-companion"?o="banned-as-companion":r==="banned-as-commander"&&l&&(o="banned-as-commander"),o&&(t.add(n.id),a.set(n.id,o))}return{status:"ok",illegalCardIds:t,reasons:a}}function _h(e,t){switch(t.legality.kind){case"scryfall":return H_(e,t.legality.key);case"duel500-banlist":return W_(e);case"none":return{status:"unchecked",illegalCardIds:new Set,reasons:new Map}}}function wh(e,t){return{...t.budgetCap!==void 0?{budget:gh(e,t.budgetCap)}:{value:ph(e)},...t.cardCountCap!==void 0?{cardCount:fh(e,t.cardCountCap)}:{deckCards:hh(e)},legality:_h(e,t)}}var Rh=L(j(),1);var Nh=L(j(),1);var Fl=L(j(),1),O2=(0,Fl.createContext)(!0);var K_=new Set,Z_=(0,Fl.createContext)(K_);function Ti(e){return(0,Fl.useContext)(Z_).has(e)}function Za(e){let t=e.pageImageUrl??e.enrichment?.imageUrl,a=!t&&(e.enrichmentStatus==="unavailable"||e.enrichmentStatus==="not-found");return{imageUrl:t,unresolved:a}}var Ir=L(j(),1),Sr=L(z(),1),a4="https://www.ligamagic.com.br/arquivos/img/mtg/symb",Hc=(0,Ir.createContext)(a4);function Lt({symbols:e,symbolGroups:t}){let a=(0,Ir.useContext)(Hc),n=t??(e?[e]:[]);return n.length===0?null:(0,Sr.jsx)("span",{className:"lmde-mana-cost",children:n.map((r,l)=>(0,Sr.jsxs)(Ir.Fragment,{children:[l>0&&(0,Sr.jsx)("span",{className:"lmde-mana-cost__divider",children:"//"}),r.map((o,i)=>(0,Sr.jsx)("img",{className:"lmde-mana-cost__icon",src:`${a}/${encodeURIComponent(o)}.svg`,alt:o},`${o}-${i}`))]},l))})}var Wc=L(j(),1),Kc=L(z(),1);function n4(e){return e===void 0?"\u2014":`R$${e.toFixed(2).replace(".",",")}`}function Ui({card:e,name:t,overBudget:a,className:n,as:r="span",title:l,onPriceChange:o}){let[i,s]=(0,Wc.useState)(!1),[d,c]=(0,Wc.useState)(""),u=e.pageLowestPrice===void 0,g=`${n}${u?" lmde-card__price--unknown":""}${a?" lmde-card__price--over-budget":""}`;function h(){o&&(c(e.pageLowestPrice!==void 0?String(e.pageLowestPrice):""),s(!0))}function b(){let f=Number.parseFloat(d.replace(",","."));!Number.isNaN(f)&&f>=0&&o?.(e.id,f),s(!1)}function v(f){f.key==="Enter"?b():f.key==="Escape"&&s(!1)}return i?(0,Kc.jsx)("input",{type:"number",min:0,step:"0.01",className:"lmde-price-input",value:d,autoFocus:!0,onClick:f=>f.stopPropagation(),onPointerDown:f=>f.stopPropagation(),onChange:f=>c(f.target.value),onBlur:b,onKeyDown:v,"aria-label":`editar pre\xE7o de ${t}`}):(0,Kc.jsx)(r,{className:g,title:l,onClick:f=>{f.stopPropagation(),h()},onPointerDown:f=>f.stopPropagation(),children:n4(e.pageLowestPrice)})}var Er=L(j(),1),Zc=L(z(),1),Lr=1,Dr=99;function Ai({card:e,name:t,onQuantityChange:a}){let[n,r]=(0,Er.useState)(String(e.quantity));(0,Er.useEffect)(()=>r(String(e.quantity)),[e.quantity]);let l=(0,Er.useRef)(!1);function o(){if(l.current){l.current=!1,r(String(e.quantity));return}let s=Number.parseInt(n,10);if(Number.isNaN(s)){r(String(e.quantity));return}let d=Math.min(Dr,Math.max(Lr,s));r(String(d)),d!==e.quantity&&a?.(e.id,d)}function i(s){s.stopPropagation()}return a?(0,Zc.jsx)("input",{type:"text",inputMode:"numeric",className:"lmde-qty",value:n,size:2,maxLength:2,title:`Quantidade entre ${Lr} e ${Dr}`,"aria-label":`quantidade de ${t}`,onPointerDown:i,onClick:i,onChange:s=>r(s.target.value.replace(/\D/g,"")),onBlur:o,onKeyDown:s=>{s.stopPropagation(),s.key==="Enter"?s.currentTarget.blur():s.key==="Escape"&&(l.current=!0,s.currentTarget.blur())}}):(0,Zc.jsx)("span",{className:"lmde-qty lmde-qty--static","aria-label":`quantidade de ${t}`,children:e.quantity})}var Bt=L(j(),1);function Sh(e){return`https://www.ligamagic.com.br/?view=cards/card&card=${encodeURIComponent(e.name).replace(/%20/g,"+")}`}function Ih(e){return`https://scryfall.com/search?q=${encodeURIComponent(`!"${e.name}"`)}`}function r4(e){navigator.clipboard?.writeText(e)}function Yc(e){window.open(e,"_blank","noopener,noreferrer")}function Oi(e,t){let{nameLanguage:a="en",onMove:n,onRemove:r,onQuantityChange:l,copyText:o=r4,openPage:i=Yc}=t,s=se(e,a);return{quantity:l!==void 0&&!Zt(e.zone)?[{label:"Aumentar quantidade",run:()=>l(e.id,e.quantity+1),disabled:e.quantity>=Dr},{label:"Diminuir quantidade",run:()=>l(e.id,e.quantity-1),disabled:e.quantity<=Lr}]:[],move:Dn.filter(c=>c!==e.zone).map(c=>({label:`Mover para ${et[c]}`,run:()=>n(e.id,c)})),links:[{label:"Copiar nome",run:()=>o(s)},{label:"Ver na LigaMagic",run:()=>i(Sh(e))},{label:"Ver no Scryfall",run:()=>i(Ih(e))}],remove:[{label:"Excluir",run:()=>r(e.id),danger:!0}]}}var Qt=L(z(),1),ji=8;function Bi({name:e,className:t,onOpen:a}){return(0,Qt.jsx)("button",{type:"button",className:t,"aria-label":`A\xE7\xF5es para ${e}`,"aria-haspopup":"menu",title:"A\xE7\xF5es da carta",onPointerDown:n=>n.stopPropagation(),onClick:n=>{n.stopPropagation();let r=n.currentTarget.getBoundingClientRect();a(r.left,r.bottom+4)},children:"\u22EE"})}var l4="button, input, select, textarea, a, label";function Gi(e){let t=e.target;if(!(t instanceof Element))return!1;let a=t.closest(l4);return a===null||!e.currentTarget.contains(a)}function Fi(e){if(e.clientX!==0||e.clientY!==0)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+16,y:t.top+t.height/2}}function Lh({card:e,x:t,y:a,nameLanguage:n="en",onMove:r,onRemove:l,onQuantityChange:o,copyText:i,openPage:s,onClose:d}){let c=(0,Bt.useRef)(null),[u,g]=(0,Bt.useState)({left:t,top:a});(0,Bt.useLayoutEffect)(()=>{let m=c.current;if(!m)return;let p=m.getBoundingClientRect(),y=window.innerWidth-p.width-ji,_=window.innerHeight-p.height-ji;g({left:Math.max(ji,Math.min(t,y)),top:Math.max(ji,Math.min(a,_))})},[t,a]),(0,Bt.useEffect)(()=>{c.current?.querySelector("[role='menuitem']:not(:disabled)")?.focus()},[]),(0,Bt.useEffect)(()=>{function m(p){let y=c.current;y&&p.composedPath().includes(y)||d()}return window.addEventListener("pointerdown",m,!0),window.addEventListener("scroll",d,!0),window.addEventListener("resize",d),window.addEventListener("blur",d),()=>{window.removeEventListener("pointerdown",m,!0),window.removeEventListener("scroll",d,!0),window.removeEventListener("resize",d),window.removeEventListener("blur",d)}},[d]);function h(m){let p=Array.from(c.current?.querySelectorAll("[role='menuitem']:not(:disabled)")??[]),y=p.indexOf(m.target);m.key==="Escape"||m.key==="Tab"?(m.preventDefault(),d()):m.key==="ArrowDown"?(m.preventDefault(),p[(y+1)%p.length]?.focus()):m.key==="ArrowUp"?(m.preventDefault(),p[(y-1+p.length)%p.length]?.focus()):m.key==="Home"?(m.preventDefault(),p[0]?.focus()):m.key==="End"&&(m.preventDefault(),p[p.length-1]?.focus())}let b=se(e,n),v=Oi(e,{nameLanguage:n,onMove:r,onRemove:l,onQuantityChange:o,copyText:i,openPage:s}),w=[v.quantity,v.move,v.links,v.remove].filter(m=>m.length>0);function f(m){m.run(),d()}return(0,Qt.jsxs)("div",{ref:c,className:"lmde-context-menu",role:"menu","aria-label":`A\xE7\xF5es para ${b}`,style:{left:u.left,top:u.top},onKeyDown:h,onContextMenu:m=>m.preventDefault(),children:[(0,Qt.jsx)("div",{className:"lmde-context-menu__title","aria-hidden":"true",children:b}),w.map((m,p)=>(0,Qt.jsxs)(Bt.Fragment,{children:[p>0&&(0,Qt.jsx)(i4,{}),m.map(y=>(0,Qt.jsx)(o4,{danger:y.danger,disabled:y.disabled,onClick:()=>f(y),children:y.label},y.label))]},p))]})}function o4({children:e,onClick:t,disabled:a,danger:n}){return(0,Qt.jsx)("button",{type:"button",role:"menuitem",className:`lmde-context-menu__item${n?" lmde-context-menu__item--danger":""}`,disabled:a,onClick:t,children:e})}function i4(){return(0,Qt.jsx)("div",{className:"lmde-context-menu__separator",role:"separator"})}var me=L(z(),1),Dh="O LigaMagic n\xE3o reconheceu esta linha";function Eh({card:e,illegal:t,overBudget:a,nameLanguage:n="en",onQuantityChange:r,onRemove:l,onPriceChange:o,onOpenMenu:i}){let s=se(e,n),d=Yt(e.name),c=Ti(e.id);return(0,me.jsxs)(me.Fragment,{children:[(0,me.jsx)(Ai,{card:e,name:s,onQuantityChange:Zt(e.zone)?void 0:r}),t&&(0,me.jsx)("span",{className:"lmde-card__badge lmde-card__badge--illegal",title:"Ilegal neste formato"}),c&&(0,me.jsx)("span",{className:"lmde-card__flag",role:"img",title:Dh,"aria-label":Dh,children:"!"}),(0,me.jsx)("span",{className:"lmde-card__name",title:s,children:s}),e.enrichment?.faceManaCosts?(0,me.jsx)(Lt,{symbolGroups:e.enrichment.faceManaCosts}):(0,me.jsx)(Lt,{symbols:e.pageManaCostSymbols??e.enrichment?.manaCost}),!d&&(0,me.jsx)(Ui,{card:e,name:s,overBudget:a,className:"lmde-card__price",title:a?"Conta para o deck estar acima do limite de or\xE7amento":void 0,onPriceChange:o}),i&&(0,me.jsx)(Bi,{name:s,className:"lmde-card__menu",onOpen:i})]})}function s4({card:e,x:t,y:a,nameLanguage:n="en"}){let{imageUrl:r,unresolved:l}=Za(e),o=se(e,n);return(0,me.jsx)("div",{className:"lmde-hover-preview",style:{left:t,top:a},children:r?(0,me.jsx)("img",{src:r,alt:o,className:"lmde-tile__img"}):(0,me.jsx)("div",{className:`lmde-tile__placeholder${l?" lmde-tile__placeholder--unresolved":""}`,children:o})})}function qi({card:e,illegal:t,overBudget:a,nameLanguage:n="en",onQuantityChange:r,onRemove:l,onPriceChange:o,className:i,onContextMenu:s,onTap:d,onHover:c,dragOverlay:u}){let[g,h]=(0,Nh.useState)(null);if(u)return(0,me.jsx)("div",{className:`lmde-card${i?` ${i}`:""}`,children:(0,me.jsx)(Eh,{card:e,illegal:t,overBudget:a,nameLanguage:n})});let{attributes:b,listeners:v,setNodeRef:w,isDragging:f,transform:m,transition:p}=Mi({id:e.id,data:{card:e}}),y={transform:mt.Transform.toString(m),transition:p};return(0,me.jsxs)("div",{ref:w,"data-card-id":e.id,className:`lmde-card${f?" lmde-card--dragging":""}${i?` ${i}`:""}`,style:y,...v,...b,onClick:d?_=>Gi(_)&&d(e):void 0,onContextMenu:s?_=>{_.preventDefault();let{x:k,y:C}=Fi(_);s(e,k,C)}:void 0,onPointerEnter:_=>c?c(e):h({x:_.clientX,y:_.clientY}),onPointerMove:c?void 0:_=>h({x:_.clientX,y:_.clientY}),onPointerLeave:c?void 0:()=>h(null),children:[(0,me.jsx)(Eh,{card:e,illegal:t,overBudget:a,nameLanguage:n,onQuantityChange:r,onRemove:l,onPriceChange:o,onOpenMenu:s?(_,k)=>s(e,_,k):void 0}),g&&!f&&(0,me.jsx)(s4,{card:e,x:g.x,y:g.y,nameLanguage:n})]})}var fe=L(z(),1),Mh="O LigaMagic n\xE3o reconheceu esta linha";function Ph({card:e,variant:t,illegal:a,overBudget:n,nameLanguage:r="en",onQuantityChange:l,onRemove:o,onPriceChange:i,onOpenMenu:s}){let{imageUrl:d,unresolved:c}=Za(e),u=se(e,r),g=Yt(e.name),h=Ti(e.id);return(0,fe.jsxs)(fe.Fragment,{children:[(0,fe.jsxs)("div",{className:"lmde-tile__art",children:[d?(0,fe.jsx)("img",{src:d,alt:u,className:"lmde-tile__img"}):(0,fe.jsx)("div",{className:`lmde-tile__placeholder${c?" lmde-tile__placeholder--unresolved":""}`,children:u}),t==="compact"&&e.quantity>1&&(0,fe.jsxs)("span",{className:"lmde-tile__qty-badge","aria-label":`${e.quantity} c\xF3pias`,children:[e.quantity,"x"]}),a&&(0,fe.jsx)("span",{className:"lmde-card__badge lmde-card__badge--illegal",title:"Ilegal neste formato"}),h&&(0,fe.jsx)("span",{className:"lmde-card__flag",role:"img",title:Mh,"aria-label":Mh,children:"!"}),s&&(0,fe.jsx)(Bi,{name:u,className:"lmde-tile__menu",onOpen:s})]}),t==="stack"&&(0,fe.jsx)("span",{className:`lmde-tile__qty-badge lmde-tile__qty-badge--side${e.quantity===1?" lmde-tile__qty-badge--single":""}`,"aria-label":`${e.quantity} ${e.quantity===1?"c\xF3pia":"c\xF3pias"}`,children:e.quantity}),t==="full"&&(0,fe.jsxs)("div",{className:"lmde-tile__footer",children:[(0,fe.jsx)(Ai,{card:e,name:u,onQuantityChange:Zt(e.zone)?void 0:l}),!g&&(0,fe.jsx)(Ui,{card:e,name:u,overBudget:n,className:"lmde-tile__price",as:"div",onPriceChange:i})]})]})}function $i({card:e,variant:t="full",illegal:a,overBudget:n,nameLanguage:r="en",onQuantityChange:l,onRemove:o,onPriceChange:i,className:s,onContextMenu:d,onTap:c,dragOverlay:u,onHover:g,pinned:h,onPin:b}){let v=`${t!=="full"?` lmde-tile--${t}`:""}${a&&t!=="full"?" lmde-tile--illegal":""}`;if(u)return(0,fe.jsx)("div",{className:`lmde-tile${v}${s?` ${s}`:""}`,children:(0,fe.jsx)(Ph,{card:e,variant:t,illegal:a,overBudget:n,nameLanguage:r})});let{attributes:w,listeners:f,setNodeRef:m,isDragging:p,transform:y,transition:_}=Mi({id:e.id,data:{card:e}}),k={transform:mt.Transform.toString(y),transition:_};return(0,fe.jsx)("div",{ref:m,"data-card-id":e.id,className:`lmde-tile${v}${h?" lmde-tile--pinned":""}${p?" lmde-tile--dragging":""}${s?` ${s}`:""}`,style:k,onPointerEnter:g?()=>g(e):void 0,...f,...w,onClick:c||b?C=>{Gi(C)&&(c?.(e),b?.(e))}:void 0,onContextMenu:d?C=>{C.preventDefault();let{x:S,y:D}=Fi(C);d(e,S,D)}:void 0,children:(0,fe.jsx)(Ph,{card:e,variant:t,illegal:a,overBudget:n,nameLanguage:r,onQuantityChange:l,onRemove:o,onPriceChange:i,onOpenMenu:d?(C,S)=>d(e,C,S):void 0})})}var F=L(z(),1);function d4(e,t){return e==="type"?Ri[t]??t:e==="color"?oh[t]??t:t}function c4({collapsed:e}){return(0,F.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 10 10","aria-hidden":"true",className:`lmde-zone__chevron-icon${e?" lmde-zone__chevron-icon--collapsed":""}`,children:(0,F.jsx)("path",{d:"M1 3 L5 7 L9 3",stroke:"currentColor",strokeWidth:"1.5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})})}function Qc(e){return e==="visual"||e==="compact"}function Xc(e){return e==="stacks"?"stack":e==="compact"?"compact":"full"}var u4=()=>null,m4={list:Xf,visual:jl,stacks:u4,compact:jl},g4={list:"lmde-group__cards",visual:"lmde-tile-grid",stacks:"lmde-stack",compact:"lmde-tile-grid lmde-tile-grid--compact"},p4={list:"lmde-zone__dropzone--columns",visual:"lmde-zone__dropzone--visual",stacks:"lmde-zone__dropzone--stacks",compact:"lmde-zone__dropzone--visual"},et={comandante:"Comandante",comandanteParceiro:"Comandante Parceiro",mainDeck:"Main Deck",sideboard:"Sideboard",maybeboard:"Maybeboard"};function Th({label:e,cards:t,blocked:a,gap:n,...r}){let l=r.viewMode!=="list",o=r.viewMode==="stacks";return(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)("div",{className:"lmde-group__label",children:[e,(0,F.jsxs)("span",{className:"lmde-group__count",children:["(",t.reduce((i,s)=>i+s.quantity,0),")"]}),a&&(0,F.jsx)("span",{className:"lmde-group__hint",role:"status",children:"n\xE3o muda de grupo"})]}),(0,F.jsx)(th,{items:t.map(i=>i.id),strategy:m4[r.viewMode],children:(0,F.jsx)("div",{className:g4[r.viewMode],children:t.map(i=>{let s={card:i,illegal:r.illegalCardIds?.has(i.id),overBudget:!!r.isDeckOverBudget&&qc(i),nameLanguage:r.nameLanguage,onQuantityChange:r.onQuantityChange,onRemove:r.onRemoveCard,onPriceChange:r.onPriceChange,onContextMenu:r.onCardContextMenu,onTap:r.onCardTap,onHover:r.onCardHover},d=n?.cardId===i.id?`lmde-insert-mark lmde-insert-mark--${n.after?"after":"before"}`:void 0;return l?(0,F.jsx)($i,{...s,variant:Xc(r.viewMode),pinned:o&&r.pinnedCardId===i.id,onPin:o?r.onCardPin:void 0,className:d},i.id):(0,F.jsx)(qi,{...s,className:d},i.id)})})})]})}function f4({group:e,feedback:t,...a}){let{setNodeRef:n,isOver:r}=Ol({id:e.zone}),l=r||t.kind==="move"&&t.toZone===e.zone;return(0,F.jsxs)("div",{ref:n,className:`lmde-group lmde-group--lead${l?" lmde-group--active":""}`,"data-zone":e.zone,children:[(0,F.jsx)(Th,{...a,label:et[e.zone],cards:e.cards}),e.cards.length===0&&(0,F.jsxs)("p",{className:"lmde-group__empty",children:['Arraste uma carta para c\xE1 ou use "Mover para ',et[e.zone],'".']}),e.error&&(0,F.jsx)("div",{className:"lmde-zone__error",children:e.error})]})}function zh({zone:e,cards:t,error:a,illegalCardIds:n,isDeckOverBudget:r,viewMode:l="list",groupingAxis:o="type",sortAxis:i="cmc",nameLanguage:s="en",sortNameLanguage:d="en",onQuantityChange:c,onRemoveCard:u,onPriceChange:g,onCardContextMenu:h,onCardTap:b,onCardHover:v,pinnedCardId:w,onCardPin:f,leadGroups:m=[],collapsed:p=!1,onToggleCollapse:y}){let{setNodeRef:_,isOver:k}=Ol({id:e}),{active:C,over:S}=Ln(),D=Qc(l),[,E]=(0,Rh.useState)(!1),M=te=>E(Gl(te.active.rect.current.translated,te.over?.rect,D));Ac({onDragMove:M,onDragOver:M});let T=uh(C?.data.current?.card,S?.data.current?.card,o,Gl(C?.rect?.current?.translated,S?.rect,D)),q=T.kind==="move"&&T.toZone===e?T.gap:void 0,K=k||T.kind==="move"&&T.toZone===e,ft=Bl(t,o,i,d),at=t.reduce((te,He)=>te+He.quantity,0),xe={illegalCardIds:n,isDeckOverBudget:r,viewMode:l,nameLanguage:s,onQuantityChange:c,onRemoveCard:u,onPriceChange:g,onCardContextMenu:h,onCardTap:b,onCardHover:v,pinnedCardId:w,onCardPin:f},na=m.filter(te=>te.cards.length>0||te.showWhenEmpty),Be=(0,F.jsxs)("span",{className:"lmde-zone__title",children:[et[e],(0,F.jsxs)("span",{className:"lmde-zone__count",children:["(",at,")"]})]});return(0,F.jsxs)("section",{ref:p?_:void 0,className:`lmde-zone${p?" lmde-zone--collapsed":""}${p&&K?" lmde-zone--drop-active":""}`,"data-zone":e,children:[y?(0,F.jsxs)("button",{type:"button",className:"lmde-zone__header lmde-zone__header--toggle","aria-expanded":!p,"aria-label":p?`expandir ${et[e]}`:`recolher ${et[e]}`,title:p?`Expandir ${et[e]}`:`Recolher ${et[e]}`,onClick:y,children:[Be,(0,F.jsx)("span",{className:"lmde-zone__toggle","aria-hidden":"true",children:(0,F.jsx)("span",{className:"lmde-zone__chevron",children:(0,F.jsx)(c4,{collapsed:p})})})]}):(0,F.jsx)("div",{className:"lmde-zone__header",children:Be}),a&&(0,F.jsx)("div",{className:"lmde-zone__error",children:a}),!p&&(0,F.jsxs)("div",{ref:_,className:`lmde-zone__dropzone${K?" lmde-zone__dropzone--active":""} ${p4[l]}`,children:[ft.length===0&&na.length===0&&(0,F.jsxs)("p",{className:"lmde-zone__empty",children:["Nenhuma carta nesta zona.",(0,F.jsx)("span",{className:"lmde-zone__empty-hint",children:"Arraste cartas para c\xE1 ou adicione pela busca."})]}),na.map(te=>(0,F.jsx)(f4,{group:te,feedback:T,...xe},te.zone)),ft.map(te=>{let He=T.kind==="blocked"&&T.zone===e&&T.groupKey===te.type;return(0,F.jsx)("div",{className:`lmde-group${He?" lmde-group--blocked":""}`,children:(0,F.jsx)(Th,{...xe,label:d4(o,te.type),cards:te.cards,blocked:He,gap:q&&te.cards.some(ke=>ke.id===q.cardId)?q:void 0})},te.type)})]})]})}var $l=L(j(),1);var va=7,Xt={name:"",colors:[],cmc:[],types:[],priceMin:"",priceMax:""};function Vi(e){let t=e.replace(/R\$/i,"").trim().replace(",",".");if(!t)return;let a=Number(t);return Number.isFinite(a)&&a>=0?a:void 0}function h4(e,t){let a=t.trim().toLowerCase();return a?e.name.toLowerCase().includes(a)||(e.pageNamePt?.toLowerCase().includes(a)??!1):!0}function Jc(e){return[e.name.trim()!=="",e.colors.length>0,e.cmc.length>0,e.types.length>0,Vi(e.priceMin)!==void 0||Vi(e.priceMax)!==void 0,e.chart!==void 0].filter(Boolean).length}function Hi(e){return Jc(e)>0}function y4(e,t){if(t.length===0)return!0;let a=e.enrichment?.colorIdentity;return a?a.length===0?t.includes("C"):a.some(n=>t.includes(n)):!1}function b4(e,t){if(t.length===0)return!0;let a=e.enrichment?.cmc;if(a===void 0)return!1;let n=Math.min(Math.floor(a),va);return t.includes(n)}function v4(e,t){if(t.length===0)return!0;let a=e.enrichment?.typeLine;return a?t.some(n=>n==="Other"?kr(a)==="Other":a.includes(n)):!1}function _4(e,t,a){let n=Vi(t),r=Vi(a);if(n===void 0&&r===void 0)return!0;let l=e.pageLowestPrice;return l===void 0?!1:(n===void 0||l>=n)&&(r===void 0||l<=r)}function Wi(e,t){return h4(e,t.name)&&y4(e,t.colors)&&b4(e,t.cmc)&&v4(e,t.types)&&_4(e,t.priceMin,t.priceMax)&&(t.chart===void 0||t.chart.cardIds.includes(e.id))}var Nr=L(z(),1);function Uh({card:e,nameLanguage:t="en"}){if(!e)return(0,Nr.jsx)("figure",{className:"lmde-preview","aria-label":"Pr\xE9-visualiza\xE7\xE3o da carta",children:(0,Nr.jsx)("div",{className:"lmde-preview__placeholder",children:"Passe o mouse sobre uma carta para v\xEA-la aqui."})});let{imageUrl:a,unresolved:n}=Za(e),r=se(e,t);return(0,Nr.jsx)("figure",{className:"lmde-preview","aria-label":"Pr\xE9-visualiza\xE7\xE3o da carta","data-card-id":e.id,children:a?(0,Nr.jsx)("img",{src:a,alt:r,className:"lmde-preview__img"}):(0,Nr.jsx)("div",{className:`lmde-preview__placeholder${n?" lmde-preview__placeholder--unresolved":""}`,children:r})})}var Jt=L(j(),1);var En=[{key:"W",label:"Branco",color:"var(--lmde-mana-w)"},{key:"U",label:"Azul",color:"var(--lmde-mana-u)"},{key:"B",label:"Preto",color:"var(--lmde-mana-b)"},{key:"R",label:"Vermelho",color:"var(--lmde-mana-r)"},{key:"G",label:"Verde",color:"var(--lmde-mana-g)"},{key:"M",label:"Multicolor",color:"var(--lmde-mana-gold)"},{key:"C",label:"Incolor",color:"var(--lmde-mana-c)"}],Zi=[{key:"permanent",label:"Permanentes",color:"var(--lmde-chart-permanent)"},{key:"spell",label:"M\xE1gicas",color:"var(--lmde-chart-spell)"}];function Yi(e){return e.filter(t=>t.zone==="mainDeck"&&t.enrichment)}function Ki(e){return kr(e.enrichment?.typeLine)==="Land"}function Ah(e){let t=e.enrichment?.colorIdentity??[];return t.length===0?"C":t.length>1?"M":t[0]}function w4(e){return/\b(Instant|Sorcery)\b/.test(e.enrichment?.typeLine??"")?"spell":"permanent"}function Oh(e,t,a,n,r){let l=r.map(o=>{let i=a.filter(s=>n(s)===o.key);return{series:o.key,count:i.reduce((s,d)=>s+d.quantity,0),cards:i}}).filter(o=>o.count>0);return{key:e,label:t,total:l.reduce((o,i)=>o+i.count,0),segments:l}}function x4(e){return Math.min(Math.floor(e.enrichment?.cmc??0),va)}function jh(e,t){let a=Yi(e).filter(n=>!Ki(n));return Array.from({length:va+1},(n,r)=>Oh(String(r),r===va?`${r}+`:String(r),a.filter(l=>x4(l)===r),t==="color"?Ah:w4,t==="color"?En:Zi))}function Bh(e){let t=Yi(e);return xr.map(a=>Oh(a,lh[a],t.filter(n=>kr(n.enrichment?.typeLine)===a),Ah,En)).filter(a=>a.total>0)}function Gh(e){let t=Yi(e),a=l=>l.reduce((o,i)=>o+i.quantity,0),n=l=>l.reduce((o,i)=>o+(i.enrichment?.cmc??0)*i.quantity,0),r=t.filter(l=>!Ki(l));if(a(t)!==0)return{withoutLands:a(r)?n(r)/a(r):0,withLands:n(t)/a(t)}}var Fh=["W","U","B","R","G","C"],k4={Plains:"W",Island:"U",Swamp:"B",Mountain:"R",Forest:"G",Wastes:"C"};function C4(e){return e.enrichment?.faceManaCosts?.[0]??e.pageManaCostSymbols??e.enrichment?.manaCost??[]}function S4(e){return e==="C"?["C"]:[...e].filter(t=>"WUBRG".includes(t))}function I4(e){let t=e.enrichment?.producedMana;if(t)return t.filter(n=>Fh.includes(n));let a=k4[e.name.trim()];return a?[a]:void 0}function qh(e){let t=Yi(e),a=new Map,n=new Map,r=(c,u,g,h)=>{let b=c.get(u)??{count:0,cards:[]};b.count+=h,b.cards.includes(g)||b.cards.push(g),c.set(u,b)},l=0;for(let c of t){if(!Ki(c))for(let g of C4(c))for(let h of S4(g))r(a,h,c,c.quantity);let u=I4(c);if(u===void 0){Ki(c)&&(l+=c.quantity);continue}for(let g of u)r(n,g,c,c.quantity)}let o=c=>[...c.values()].reduce((u,g)=>u+g.count,0),i=o(a),s=o(n);return{rows:Fh.map(c=>{let u=a.get(c),g=n.get(c);return{color:c,label:En.find(h=>h.key===c).label,pips:u?.count??0,pipShare:i?(u?.count??0)/i:0,sources:g?.count??0,sourceShare:s?(g?.count??0)/s:0,pipCards:u?.cards??[],sourceCards:g?.cards??[]}}).filter(c=>c.pips>0||c.sources>0),unknownSources:l}}var Nn=L(j(),1);var Ve=L(z(),1);function Ya(e){return`${e} ${e===1?"carta":"cartas"}`}function Qa(e,t){return`${t?Math.round(e/t*100):0}%`}function $h(e){return e.reduce((t,a)=>t+a.quantity,0)}var L4=8;function Vh({id:e,tip:t,containerRef:a,selected:n,nameLanguage:r}){let l=(0,Nn.useRef)(null),[o,i]=(0,Nn.useState)();(0,Nn.useLayoutEffect)(()=>{let u=a.current,g=l.current;if(!u||!g)return;let h=u.getBoundingClientRect(),b=t.anchor.getBoundingClientRect(),v=g.offsetWidth,w=b.left-h.left+b.width/2-v/2;i({left:Math.max(4,Math.min(w,h.width-v-4)),top:b.bottom-h.top+6})},[t,a]);let{content:s}=t,d=[...s.cards].sort((u,g)=>se(u,r).localeCompare(se(g,r))),c=d.slice(0,L4);return(0,Ve.jsxs)("div",{ref:l,id:e,role:"tooltip",className:"lmde-chart-tip",style:o?{left:o.left,top:o.top}:{visibility:"hidden"},children:[(0,Ve.jsx)("div",{className:"lmde-chart-tip__title",children:s.title}),(0,Ve.jsx)("div",{className:"lmde-chart-tip__summary",children:s.summary}),s.lines&&s.lines.length>1&&(0,Ve.jsx)("ul",{className:"lmde-chart-tip__lines",children:s.lines.map(u=>(0,Ve.jsxs)("li",{children:[(0,Ve.jsx)("span",{className:"lmde-chart-tip__swatch",style:{background:u.color},"aria-hidden":"true"}),u.label,": ",u.value]},u.label))}),c.length>0&&(0,Ve.jsxs)("ul",{className:"lmde-chart-tip__cards",children:[c.map(u=>(0,Ve.jsxs)("li",{children:[u.quantity," ",se(u,r)]},u.id)),d.length>c.length&&(0,Ve.jsxs)("li",{className:"lmde-chart-tip__more",children:["e mais ",d.length-c.length]})]}),(0,Ve.jsx)("div",{className:"lmde-chart-tip__hint",children:n?"Clique de novo para tirar o filtro":"Clique para filtrar o deck"})]})}function eu({series:e,hidden:t,onToggle:a}){return e.length===0?null:(0,Ve.jsx)("div",{className:"lmde-chart-legend",role:"group","aria-label":"Legenda: mostrar ou ocultar",children:e.map(n=>(0,Ve.jsxs)("button",{type:"button",className:"lmde-chart-legend__item","aria-pressed":!t.has(n.key),title:t.has(n.key)?`Mostrar ${n.label}`:`Ocultar ${n.label}`,onClick:()=>a(n.key),children:[(0,Ve.jsx)("span",{className:"lmde-chart-legend__swatch",style:{background:n.color},"aria-hidden":"true"}),n.label]},n.key))})}function Qi(e){let[t,a]=(0,Nn.useState)(0),n=Math.min(t,Math.max(0,e-1));return{onKeyDown:l=>{let o={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1},i;l.key in o?i=(n+o[l.key]+e)%e:l.key==="Home"?i=0:l.key==="End"&&(i=e-1),i!==void 0&&(l.preventDefault(),a(i),l.currentTarget.querySelectorAll("[data-chart-item]")[i]?.focus())},itemProps:l=>({"data-chart-item":"",tabIndex:l===n?0:-1,onFocusCapture:()=>a(l)})}}var R=L(z(),1),ql=[{id:"curve",label:"Curva"},{id:"colors",label:"Cores"},{id:"types",label:"Tipos"}],D4=[...En,...Zi],Mn=e=>D4.find(t=>t.key===e);function Wh({cards:e,nameLanguage:t="en",filter:a=Xt,onFilterChange:n}){let[r,l]=(0,Jt.useState)("curve"),[o,i]=(0,Jt.useState)(new Set),[s,d]=(0,Jt.useState)(),c=(0,Jt.useRef)(null),u=(0,Jt.useId)(),g=(0,Jt.useId)(),h={hidden:o,toggleSeries:w=>i(f=>{let m=new Set(f);return m.delete(w)||m.add(w),m}),show:(w,f,m)=>d(p=>p?.anchor===w&&(m||p.content.key===f.key)?p:{anchor:w,content:f}),hide:()=>d(void 0),select:w=>{n&&n({...a,chart:a.chart?.key===w.key?void 0:w})},selectedKey:a.chart?.key,tipId:s?u:void 0,shownKey:s?.content.key},b=e.some(w=>w.zone==="mainDeck"&&w.enrichment);return(0,R.jsxs)("section",{className:"lmde-charts","aria-label":"Gr\xE1ficos do Main Deck",ref:c,onKeyDown:w=>{w.key==="Escape"&&s&&d(void 0)},children:[(0,R.jsx)("div",{className:"lmde-charts__tabs",role:"tablist","aria-label":"Gr\xE1fico",onKeyDown:w=>{let f=ql.findIndex(y=>y.id===r),m=w.key==="ArrowRight"?1:w.key==="ArrowLeft"?-1:0;if(!m)return;w.preventDefault();let p=(f+m+ql.length)%ql.length;l(ql[p].id),d(void 0),w.currentTarget.querySelectorAll("[role=tab]")[p]?.focus()},children:ql.map(w=>(0,R.jsx)("button",{id:`${g}-${w.id}`,type:"button",role:"tab",className:"lmde-charts__tab","aria-selected":r===w.id,"aria-controls":`${g}-panel`,tabIndex:r===w.id?0:-1,onClick:()=>{l(w.id),d(void 0)},children:w.label},w.id))}),(0,R.jsx)("div",{className:"lmde-charts__panel",id:`${g}-panel`,role:"tabpanel","aria-labelledby":`${g}-${r}`,children:b?r==="curve"?(0,R.jsx)(N4,{cards:e,host:h}):r==="colors"?(0,R.jsx)(P4,{cards:e,host:h}):(0,R.jsx)(M4,{cards:e,host:h}):(0,R.jsx)("p",{className:"lmde-chart__empty",children:"Ainda sem cartas no Main Deck"})}),a.chart&&n&&(0,R.jsxs)("div",{className:"lmde-charts__filter",role:"status",children:[(0,R.jsxs)("span",{children:["Filtrando: ",a.chart.label," (",Ya(a.chart.cardIds.length),")"]}),(0,R.jsx)("button",{type:"button",className:"lmde-charts__filter-clear",onClick:()=>n({...a,chart:void 0}),children:"Limpar"})]}),s&&(0,R.jsx)(Vh,{id:u,tip:s,containerRef:c,selected:s.content.key===a.chart?.key,nameLanguage:t})]})}function E4(e){return{key:e.key,label:e.title,cardIds:e.cards.map(t=>t.id)}}function tu(e,t,a){let n=l=>{let o=l instanceof Element?l.closest("[data-series]")?.dataset.series:void 0;return o&&a(o)||t},r=l=>e.show(l.currentTarget,n(l.target));return{type:"button","aria-pressed":e.selectedKey===t.key,"aria-describedby":e.shownKey===t.key?e.tipId:void 0,onPointerMove:r,onPointerDown:r,onPointerLeave:l=>{l.pointerType==="mouse"&&document.activeElement!==l.currentTarget&&e.hide()},onFocus:l=>e.show(l.currentTarget,t,!0),onBlur:()=>e.hide(),onClick:l=>e.select(E4(n(l.target)))}}function Kh(e,t){return e.segments.filter(a=>!t.has(a.series))}function au(e,t){return Kh(e,t).reduce((a,n)=>a+n.count,0)}function Zh(e,t){return t.filter(a=>e.some(n=>n.segments.some(r=>r.series===a.key)))}function Hh(e){return e.toFixed(2).replace(".",",")}function Yh(e,t,a,n,r){let l=Kh(e,t),o=au(e,t);return{barContent:{key:a,title:n,summary:`${Ya(o)} \xB7 ${r}`,lines:l.map(d=>({label:Mn(d.series).label,value:d.count,color:Mn(d.series).color})),cards:l.flatMap(d=>d.cards)},segmentContent:d=>{let c=l.find(u=>u.series===d);if(c)return{key:`${a}:${d}`,title:`${n} \xB7 ${Mn(c.series).label}`,summary:`${Ya(c.count)} \xB7 ${Qa(c.count,o)} de ${n.toLowerCase()}`,cards:c.cards}},segments:l,total:o}}function Qh({segments:e,total:t,vertical:a}){return(0,R.jsx)(R.Fragment,{children:e.map(n=>(0,R.jsx)("span",{"data-series":n.series,className:"lmde-chart-seg",style:{[a?"height":"width"]:`${n.count/t*100}%`,background:Mn(n.series).color}},n.series))})}function N4({cards:e,host:t}){let[a,n]=(0,Jt.useState)("color"),r=jh(e,a),l=Gh(e),o=r.map(c=>au(c,t.hidden)),i=Math.max(1,...o),s=o.reduce((c,u)=>c+u,0),d=Qi(r.length);return(0,R.jsxs)("div",{className:"lmde-chart",children:[l&&(0,R.jsxs)("p",{className:"lmde-chart__summary",children:["Custo m\xE9dio ",(0,R.jsx)("strong",{children:Hh(l.withoutLands)})," \xB7 ",Hh(l.withLands)," com terrenos"]}),(0,R.jsx)("div",{className:"lmde-chart__switch",role:"radiogroup","aria-label":"Dividir as colunas por",children:[["color","Cor"],["kind","Permanente/m\xE1gica"]].map(([c,u])=>(0,R.jsx)("button",{type:"button",role:"radio","aria-checked":a===c,onClick:()=>n(c),children:u},c))}),(0,R.jsx)("div",{className:"lmde-curve",role:"group","aria-label":"Curva de mana: cartas por custo, sem os terrenos",onKeyDown:d.onKeyDown,children:r.map((c,u)=>{let{barContent:g,segmentContent:h,segments:b,total:v}=Yh(c,t.hidden,`curve:${a}:${c.key}`,`Custo ${c.label}`,`${Qa(o[u],s)} das m\xE1gicas`),w=b.map(f=>`${Mn(f.series).label} ${f.count}`).join(", ");return(0,R.jsxs)("button",{className:"lmde-curve__col","aria-label":`Custo ${c.label}: ${Ya(v)}${w?` (${w})`:""}`,...d.itemProps(u),...tu(t,g,h),children:[(0,R.jsxs)("span",{className:"lmde-curve__plot",children:[(0,R.jsx)("span",{className:"lmde-curve__count","aria-hidden":"true",children:v||""}),(0,R.jsx)("span",{className:"lmde-curve__stack",style:{height:`${v/i*100}%`},children:(0,R.jsx)(Qh,{segments:b,total:v,vertical:!0})})]}),(0,R.jsx)("span",{className:"lmde-curve__label","aria-hidden":"true",children:c.label})]},c.key)})}),(0,R.jsx)(eu,{series:Zh(r,a==="color"?En:Zi),hidden:t.hidden,onToggle:t.toggleSeries})]})}function M4({cards:e,host:t}){let a=Bh(e),n=a.map(i=>au(i,t.hidden)),r=Math.max(1,...n),l=n.reduce((i,s)=>i+s,0),o=Qi(a.length);return(0,R.jsxs)("div",{className:"lmde-chart",children:[(0,R.jsx)("div",{className:"lmde-hbars",role:"group","aria-label":"Cartas por tipo",onKeyDown:o.onKeyDown,children:a.map((i,s)=>{let{barContent:d,segmentContent:c,segments:u,total:g}=Yh(i,t.hidden,`type:${i.key}`,i.label,`${Qa(n[s],l)} do deck`),h=u.map(b=>`${Mn(b.series).label} ${b.count}`).join(", ");return(0,R.jsxs)("button",{className:"lmde-hbars__row","aria-label":`${i.label}: ${Ya(g)}${h?` (${h})`:""}`,...o.itemProps(s),...tu(t,d,c),children:[(0,R.jsx)("span",{className:"lmde-hbars__label","aria-hidden":"true",children:i.label}),(0,R.jsx)("span",{className:"lmde-hbars__track",children:(0,R.jsx)("span",{className:"lmde-hbars__stack",style:{width:`${g/r*100}%`},children:(0,R.jsx)(Qh,{segments:u,total:g,vertical:!1})})}),(0,R.jsx)("span",{className:"lmde-hbars__count","aria-hidden":"true",children:g})]},i.key)})}),(0,R.jsx)(eu,{series:Zh(a,En),hidden:t.hidden,onToggle:t.toggleSeries})]})}function P4({cards:e,host:t}){let{rows:a,unknownSources:n}=qh(e),r=Qi(a.length*2),l=a.reduce((s,d)=>s+d.pips,0),o=a.reduce((s,d)=>s+d.sources,0),i=(s,d,c,u,g,h)=>(0,R.jsxs)("button",{className:`lmde-balance__bar lmde-balance__bar--${g}`,"aria-label":h,...r.itemProps(s),...tu(t,d,()=>{}),children:[(0,R.jsx)("span",{className:"lmde-hbars__track",children:(0,R.jsx)("span",{className:"lmde-balance__fill",style:{width:`${c*100}%`,color:u}})}),(0,R.jsxs)("span",{className:"lmde-hbars__count","aria-hidden":"true",children:[Math.round(c*100),"%"]})]});return a.length===0?(0,R.jsx)("p",{className:"lmde-chart__empty",children:"Nenhum s\xEDmbolo de mana nem fonte de mana no Main Deck"}):(0,R.jsxs)("div",{className:"lmde-chart",children:[(0,R.jsxs)("p",{className:"lmde-chart__summary lmde-balance__key",title:"Cada cor: sua parte dos s\xEDmbolos de mana nos custos e sua parte das fontes de mana do deck",children:[(0,R.jsxs)("span",{children:[(0,R.jsx)("span",{className:"lmde-balance__swatch lmde-balance__swatch--pips","aria-hidden":"true"}),"Custos"]}),(0,R.jsxs)("span",{children:[(0,R.jsx)("span",{className:"lmde-balance__swatch lmde-balance__swatch--sources","aria-hidden":"true"}),"Fontes"]})]}),(0,R.jsx)("div",{className:"lmde-balance",role:"group","aria-label":"Custo e fontes de mana por cor",onKeyDown:r.onKeyDown,children:a.map((s,d)=>{let c=Mn(s.color).color,u={key:`pips:${s.color}`,title:`Custo ${s.label.toLowerCase()}`,summary:`${s.pips} ${s.pips===1?"s\xEDmbolo":"s\xEDmbolos"} \xB7 ${Qa(s.pips,l)} dos s\xEDmbolos \xB7 ${Ya($h(s.pipCards))}`,cards:s.pipCards},g={key:`sources:${s.color}`,title:`Fontes de ${s.label.toLowerCase()}`,summary:`${Ya(s.sources)} \xB7 ${Qa(s.sources,o)} das fontes`,cards:s.sourceCards};return(0,R.jsxs)("div",{className:"lmde-balance__row",children:[(0,R.jsxs)("span",{className:"lmde-balance__color",title:s.label,children:[(0,R.jsx)(Lt,{symbols:[s.color]}),(0,R.jsx)("span",{className:"lmde-balance__name",children:s.label})]}),(0,R.jsxs)("span",{className:"lmde-balance__bars",children:[i(d*2,u,s.pipShare,c,"pips",`${s.label}: ${Qa(s.pips,l)} dos s\xEDmbolos de mana (${s.pips})`),i(d*2+1,g,s.sourceShare,c,"sources",`${s.label}: ${Qa(s.sources,o)} das fontes de mana (${s.sources})`)]})]},s.color)})}),n>0&&(0,R.jsxs)("p",{className:"lmde-chart__note",children:[n," ",n===1?"terreno ainda sem dados de mana":"terrenos ainda sem dados de mana"]})]})}var Xa=L(z(),1);function Xh({cards:e,zoneError:t,illegalCardIds:a,isDeckOverBudget:n,viewMode:r,groupingAxis:l,sortAxis:o,sortNameLanguage:i,nameLanguage:s,filter:d=Xt,onFilterChange:c,collapsedZones:u,onToggleCollapse:g,hasCommander:h=!1,onQuantityChange:b,onRemoveCard:v,onPriceChange:w,onCardContextMenu:f,onCardTap:m}){let[p,y]=(0,$l.useState)(),[_,k]=(0,$l.useState)();(0,$l.useEffect)(()=>{if(_===void 0)return;let T=K=>{K.composedPath().some(at=>at instanceof Element&&(at.classList.contains("lmde-tile--pinned")||at.getAttribute("role")==="menu"))||k(void 0)},q=K=>{K.key==="Escape"&&k(void 0)};return document.addEventListener("pointerdown",T,!0),document.addEventListener("keydown",q),()=>{document.removeEventListener("pointerdown",T,!0),document.removeEventListener("keydown",q)}},[_]);let C=Fc(e),S=Fc(e.filter(T=>Wi(T,d))),D=e.find(T=>T.id===p)??C.comandante[0]??C.comandanteParceiro[0]??C.mainDeck[0],E=T=>t?.zone===T?t.message:void 0;function M(T,q){return(0,Xa.jsx)(zh,{zone:T,cards:S[T],error:E(T),illegalCardIds:a,isDeckOverBudget:n,viewMode:r,groupingAxis:l,sortAxis:o,sortNameLanguage:i,nameLanguage:s,onQuantityChange:b,onRemoveCard:v,onPriceChange:w,onCardContextMenu:f,onCardTap:m,onCardHover:K=>y(K.id),pinnedCardId:r==="stacks"?_:void 0,onCardPin:K=>{k(K.id),y(K.id)},collapsed:u.has(T),onToggleCollapse:()=>g(T),...q})}return(0,Xa.jsxs)("div",{className:"lmde-tab__main-row",children:[(0,Xa.jsxs)("aside",{className:"lmde-tab__side",children:[(0,Xa.jsx)(Uh,{card:D,nameLanguage:s}),(0,Xa.jsx)(Wh,{cards:e,nameLanguage:s,filter:d,onFilterChange:c})]}),(0,Xa.jsxs)("div",{className:"lmde-tab__deck-list",children:[M("mainDeck",{leadGroups:[{zone:"comandante",cards:S.comandante,error:E("comandante"),showWhenEmpty:h&&!Hi(d)},{zone:"comandanteParceiro",cards:S.comandanteParceiro,error:E("comandanteParceiro")}]}),M("sideboard",{}),M("maybeboard",{})]})]})}var ay=L(j(),1);var Jh=L(j(),1);var ea=L(j(),1);function Ja(e){let[t,a]=(0,ea.useState)(!1),n=(0,ea.useRef)(null),r=(0,ea.useRef)(null),l=(0,ea.useId)(),o=(0,ea.useRef)(e);o.current=e,(0,ea.useEffect)(()=>{if(!t)return;o.current?.();function s(d){let c=n.current;c&&d.composedPath().includes(c)||a(!1)}return window.addEventListener("pointerdown",s,!0),()=>window.removeEventListener("pointerdown",s,!0)},[t]);function i(s){s.key==="Escape"&&(s.preventDefault(),a(!1),r.current?.focus())}return{open:t,setOpen:a,rootRef:n,buttonRef:r,panelId:l,onKeyDown:i}}var A=L(z(),1),R4=[{color:"W",label:"Branco"},{color:"U",label:"Azul"},{color:"B",label:"Preto"},{color:"R",label:"Vermelho"},{color:"G",label:"Verde"},{color:"C",label:"Incolor"}],T4=Array.from({length:va+1},(e,t)=>t);function z4(){return(0,A.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:(0,A.jsx)("path",{d:"M1 2h12L8.5 7.5V12l-3 1.2V7.5z",fill:"currentColor"})})}function nu(e,t){return e.includes(t)?e.filter(a=>a!==t):[...e,t]}function ey({filter:e,onFilterChange:t}){let a=(0,Jh.useRef)(null),{open:n,setOpen:r,rootRef:l,buttonRef:o,panelId:i,onKeyDown:s}=Ja(()=>a.current?.focus()),d=Jc(e),c=u=>t({...e,...u});return(0,A.jsxs)("div",{className:"lmde-filter",ref:l,onKeyDown:n?s:void 0,children:[(0,A.jsxs)("button",{ref:o,type:"button",className:`lmde-filter__button${d>0?" lmde-filter__button--active":""}`,"aria-expanded":n,"aria-controls":n?i:void 0,"aria-label":d>0?`Filtros (${d} em uso)`:"Filtros",onClick:()=>r(u=>!u),children:[(0,A.jsx)(z4,{}),"Filtros",d>0&&(0,A.jsx)("span",{className:"lmde-filter__count","aria-hidden":"true",children:d})]}),n&&(0,A.jsxs)("div",{className:"lmde-filter__panel",id:i,role:"dialog","aria-label":"Filtrar cartas do deck",children:[e.chart&&(0,A.jsxs)("div",{className:"lmde-filter__section",children:[(0,A.jsx)("span",{className:"lmde-filter__heading",children:"Gr\xE1fico"}),(0,A.jsxs)("div",{className:"lmde-filter__chart",children:[(0,A.jsxs)("span",{children:[e.chart.label," (",e.chart.cardIds.length," ",e.chart.cardIds.length===1?"carta":"cartas",")"]}),(0,A.jsx)("button",{type:"button",className:"lmde-filter__chart-clear","aria-label":`Remover o filtro do gr\xE1fico: ${e.chart.label}`,onClick:()=>c({chart:void 0}),children:"\u2715"})]})]}),(0,A.jsxs)("label",{className:"lmde-filter__section",children:[(0,A.jsx)("span",{className:"lmde-filter__heading",children:"Nome"}),(0,A.jsx)("input",{ref:a,type:"search",className:"lmde-filter__text",placeholder:"Parte do nome, em ingl\xEAs ou portugu\xEAs","aria-label":"Filtrar cartas do deck por nome",value:e.name,onChange:u=>c({name:u.target.value})})]}),(0,A.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,A.jsx)("legend",{className:"lmde-filter__heading",children:"Cor"}),(0,A.jsx)("div",{className:"lmde-filter__chips",children:R4.map(({color:u,label:g})=>(0,A.jsx)("button",{type:"button",className:"lmde-filter__chip lmde-filter__chip--mana","aria-pressed":e.colors.includes(u),"aria-label":g,title:g,onClick:()=>c({colors:nu(e.colors,u)}),children:(0,A.jsx)(Lt,{symbols:[u]})},u))})]}),(0,A.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,A.jsx)("legend",{className:"lmde-filter__heading",children:"Custo de mana"}),(0,A.jsx)("div",{className:"lmde-filter__chips",children:T4.map(u=>(0,A.jsx)("button",{type:"button",className:"lmde-filter__chip","aria-pressed":e.cmc.includes(u),"aria-label":u===va?`Custo ${u} ou mais`:`Custo ${u}`,onClick:()=>c({cmc:nu(e.cmc,u)}),children:u===va?`${u}+`:u},u))})]}),(0,A.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,A.jsx)("legend",{className:"lmde-filter__heading",children:"Tipo"}),(0,A.jsx)("div",{className:"lmde-filter__chips",children:xr.map(u=>(0,A.jsx)("button",{type:"button",className:"lmde-filter__chip","aria-pressed":e.types.includes(u),onClick:()=>c({types:nu(e.types,u)}),children:Ri[u]},u))})]}),(0,A.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,A.jsx)("legend",{className:"lmde-filter__heading",children:"Valor (R$)"}),(0,A.jsxs)("div",{className:"lmde-filter__range",children:[(0,A.jsx)("input",{type:"text",inputMode:"decimal",className:"lmde-filter__text",placeholder:"m\xEDn.","aria-label":"Valor m\xEDnimo, em reais",value:e.priceMin,onChange:u=>c({priceMin:u.target.value})}),(0,A.jsx)("span",{"aria-hidden":"true",children:"at\xE9"}),(0,A.jsx)("input",{type:"text",inputMode:"decimal",className:"lmde-filter__text",placeholder:"m\xE1x.","aria-label":"Valor m\xE1ximo, em reais",value:e.priceMax,onChange:u=>c({priceMax:u.target.value})})]})]}),(0,A.jsx)("div",{className:"lmde-filter__footer",children:(0,A.jsx)("button",{type:"button",className:"lmde-filter__clear",disabled:d===0,onClick:()=>t(Xt),children:"Limpar filtros"})})]})]})}var Vl=L(j(),1);var ge=L(z(),1);function ty(e,t,a,{horizontal:n}){let r=n?["ArrowRight","ArrowDown"]:["ArrowDown"],l=n?["ArrowLeft","ArrowUp"]:["ArrowUp"];if(r.includes(e))return(t+1)%a;if(l.includes(e))return(t-1+a)%a;if(e==="Home")return 0;if(e==="End")return a-1}function ru(e){let t=(0,Vl.useRef)([]);function a(n,r){let l=ty(n.key,r,e.choices.length,{horizontal:!0});l!==void 0&&(n.preventDefault(),e.onChange(e.choices[l].value),t.current[l]?.focus())}return(0,ge.jsx)("div",{role:"radiogroup","aria-label":e.label,className:`lmde-segmented${e.className?` ${e.className}`:""}`,children:e.choices.map((n,r)=>{let l=n.value===e.value;return(0,ge.jsxs)("button",{ref:o=>{t.current[r]=o,l&&e.checkedRef&&(e.checkedRef.current=o)},type:"button",role:"radio","aria-checked":l,"aria-label":e.showText?void 0:n.label,title:e.showText?void 0:n.label,tabIndex:e.ghost?-1:l?0:-1,disabled:e.ghost,className:"lmde-segmented__option",onClick:()=>e.onChange(n.value),onKeyDown:o=>a(o,r),children:[n.icon,e.showText&&(0,ge.jsx)("span",{className:"lmde-segmented__text",children:n.label})]},n.value)})})}function Xi(e){let t=(0,Vl.useId)();function a(n){let r=[...n.currentTarget.querySelectorAll('[role="option"]')??[]],l=r.indexOf(n.target);if(l<0)return;let o=ty(n.key,l,r.length,{horizontal:!1});o!==void 0&&(n.preventDefault(),r[o]?.focus())}return(0,ge.jsxs)(ge.Fragment,{children:[e.note&&(0,ge.jsx)("p",{id:t,className:"lmde-choice__note",children:e.note}),(0,ge.jsx)("div",{ref:e.listRef,role:"listbox","aria-label":e.label,"aria-describedby":e.note?t:void 0,className:"lmde-choice__list",onKeyDown:a,children:e.choices.map(n=>{let r=n.value===e.value;return(0,ge.jsxs)("button",{type:"button",role:"option","aria-selected":r,tabIndex:r?0:-1,className:"lmde-choice__option",onClick:()=>e.onPick(n.value),children:[(0,ge.jsx)("span",{className:"lmde-choice__check","aria-hidden":"true",children:r?"\u2713":""}),n.icon,n.label]},n.value)})})]})}function U4(e){e?.querySelector('[role="option"][aria-selected="true"]')?.focus()}function A4(){return(0,ge.jsx)("svg",{className:"lmde-choice__chevron",width:"10",height:"10",viewBox:"0 0 10 10","aria-hidden":"true",children:(0,ge.jsx)("path",{d:"M2 3.5l3 3 3-3",stroke:"currentColor",strokeWidth:"1.5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})})}function lu(e){let t=(0,Vl.useRef)(null),{open:a,setOpen:n,rootRef:r,buttonRef:l,panelId:o,onKeyDown:i}=Ja(()=>U4(t.current)),s=e.valueText??e.choices.find(d=>d.value===e.value)?.label??"";return(0,ge.jsxs)("div",{className:`lmde-filter lmde-choice${e.className?` ${e.className}`:""}`,ref:r,onKeyDown:a?i:void 0,onBlur:d=>{a&&!d.currentTarget.contains(d.relatedTarget)&&n(!1)},children:[(0,ge.jsxs)("button",{ref:l,type:"button",className:"lmde-filter__button lmde-choice__button","aria-haspopup":"listbox","aria-expanded":e.ghost?void 0:a,"aria-controls":a?o:void 0,tabIndex:e.ghost?-1:void 0,disabled:e.ghost,onClick:()=>n(d=>!d),onKeyDown:d=>{!a&&(d.key==="ArrowDown"||d.key==="ArrowUp")&&(d.preventDefault(),n(!0))},children:[e.icon,(0,ge.jsx)("span",{className:"lmde-choice__name",children:e.label}),(0,ge.jsx)("span",{className:"lmde-choice__value",children:s}),(0,ge.jsx)(A4,{})]}),a&&(0,ge.jsx)("div",{className:"lmde-filter__panel lmde-choice__panel",id:o,children:(0,ge.jsx)(Xi,{label:e.label,choices:e.choices,value:e.value,note:e.note,listRef:t,onPick:d=>{n(!1),l.current?.focus(),e.onPick(d)}})})]})}var P=L(z(),1),O4={type:"Tipo",color:"Cor",cmc:"Custo de Mana"},j4={cmc:"Custo de Mana",name:"Nome",color:"Cor",price:"Valor (R$)"},ny=[{value:"list",label:"Texto",icon:(0,P.jsx)(Ji,{mode:"list"})},{value:"stacks",label:"Pilhas",icon:(0,P.jsx)(Ji,{mode:"stacks"})},{value:"visual",label:"Grade",icon:(0,P.jsx)(Ji,{mode:"visual"})},{value:"compact",label:"Grade Compacta",icon:(0,P.jsx)(Ji,{mode:"compact"})}],ry=e=>Object.entries(e).map(([t,a])=>({value:t,label:a})),ly=ry(O4),oy=ry(j4),B4="Ordem manual",iy="Voc\xEA reordenou cartas \xE0 m\xE3o. Escolha uma ordena\xE7\xE3o, a atual inclusive, para reordenar.";function Ji({mode:e}){let t={width:16,height:16,viewBox:"0 0 16 16","aria-hidden":!0,fill:"none",stroke:"currentColor",strokeWidth:1.5};switch(e){case"list":return(0,P.jsx)("svg",{...t,strokeLinecap:"round",children:(0,P.jsx)("path",{d:"M2 3.5h12M2 8h12M2 12.5h12"})});case"stacks":return(0,P.jsxs)("svg",{...t,strokeLinejoin:"round",children:[(0,P.jsx)("rect",{x:"1.75",y:"1.75",width:"5.5",height:"12.5",rx:"1"}),(0,P.jsx)("rect",{x:"8.75",y:"1.75",width:"5.5",height:"12.5",rx:"1"}),(0,P.jsx)("path",{d:"M1.75 5h5.5M1.75 8.25h5.5M8.75 5h5.5"})]});case"visual":return(0,P.jsxs)("svg",{...t,strokeLinejoin:"round",children:[(0,P.jsx)("rect",{x:"1.75",y:"1.75",width:"5",height:"5",rx:"1"}),(0,P.jsx)("rect",{x:"9.25",y:"1.75",width:"5",height:"5",rx:"1"}),(0,P.jsx)("rect",{x:"1.75",y:"9.25",width:"5",height:"5",rx:"1"}),(0,P.jsx)("rect",{x:"9.25",y:"9.25",width:"5",height:"5",rx:"1"})]});case"compact":return(0,P.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16","aria-hidden":"true",fill:"currentColor",children:[1.5,6.5,11.5].flatMap(a=>[1.5,6.5,11.5].map(n=>(0,P.jsx)("rect",{x:n,y:a,width:"3",height:"3",rx:"0.5"},`${n}-${a}`)))})}}function G4(){return(0,P.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinejoin:"round",children:[(0,P.jsx)("rect",{x:"1.75",y:"1.75",width:"10.5",height:"4",rx:"1"}),(0,P.jsx)("rect",{x:"1.75",y:"8.25",width:"10.5",height:"4",rx:"1"})]})}function F4(){return(0,P.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:(0,P.jsx)("path",{d:"M4 12V2M1.75 4.25L4 2l2.25 2.25M10 2v10M7.75 9.75L10 12l2.25-2.25"})})}function q4(e){let t=(i,s)=>e.ghost?(0,P.jsx)("span",{className:"lmde-skeleton lmde-skeleton__ghost",children:s},i):s,a=e.ghost?"lmde-toolbar__view":void 0,n=e.ghost?void 0:"lmde-toolbar__view",r=(0,P.jsxs)("div",{className:"lmde-toolbar__view lmde-view-field",children:[t("label",(0,P.jsx)("span",{className:"lmde-view-field__label","aria-hidden":"true",children:"Visualiza\xE7\xE3o"})),t("control",(0,P.jsx)(ru,{label:"Visualiza\xE7\xE3o",choices:ny,value:e.viewMode,onChange:e.onViewModeChange,ghost:e.ghost}))]}),l=(0,P.jsx)(lu,{className:n,label:"Agrupar por",icon:(0,P.jsx)(G4,{}),choices:ly,value:e.groupingAxis,onPick:i=>{i!==e.groupingAxis&&e.onGroupingAxisChange(i)},ghost:e.ghost}),o=(0,P.jsx)(lu,{className:n,label:"Ordenar por",icon:(0,P.jsx)(F4,{}),choices:oy,value:e.sortAxis,valueText:e.customOrder?B4:void 0,note:e.customOrder?iy:void 0,onPick:i=>{(i!==e.sortAxis||e.customOrder)&&e.onSortAxisChange(i)},ghost:e.ghost});return(0,P.jsxs)(P.Fragment,{children:[r,e.ghost?(0,P.jsx)("span",{className:a,children:t("grouping",l)}):l,e.ghost?(0,P.jsx)("span",{className:a,children:t("sort",o)}):o]})}function $4(){return(0,P.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:[(0,P.jsx)("path",{d:"M1 3h6M11 3h2M1 7h2M7 7h6M1 11h6M11 11h2",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",fill:"none"}),(0,P.jsx)("circle",{cx:"9",cy:"3",r:"1.75",fill:"none",stroke:"currentColor",strokeWidth:"1.5"}),(0,P.jsx)("circle",{cx:"5",cy:"7",r:"1.75",fill:"none",stroke:"currentColor",strokeWidth:"1.5"}),(0,P.jsx)("circle",{cx:"9",cy:"11",r:"1.75",fill:"none",stroke:"currentColor",strokeWidth:"1.5"})]})}function V4(e){let t=(0,ay.useRef)(null),{open:a,setOpen:n,rootRef:r,buttonRef:l,panelId:o,onKeyDown:i}=Ja(()=>t.current?.focus());return(0,P.jsxs)("div",{className:"lmde-filter lmde-view-menu",ref:r,onKeyDown:a?i:void 0,children:[(0,P.jsxs)("button",{ref:l,type:"button",className:"lmde-filter__button","aria-expanded":a,"aria-controls":a?o:void 0,onClick:()=>n(s=>!s),children:[(0,P.jsx)($4,{}),"Exibi\xE7\xE3o"]}),a&&(0,P.jsxs)("div",{className:"lmde-filter__panel lmde-view-menu__panel",id:o,role:"dialog","aria-label":"Visualiza\xE7\xE3o, agrupamento e ordena\xE7\xE3o",children:[(0,P.jsxs)("div",{className:"lmde-filter__section",children:[(0,P.jsx)("span",{className:"lmde-filter__heading","aria-hidden":"true",children:"Visualiza\xE7\xE3o"}),(0,P.jsx)(ru,{label:"Visualiza\xE7\xE3o",choices:ny,value:e.viewMode,onChange:e.onViewModeChange,showText:!0,checkedRef:t})]}),(0,P.jsxs)("div",{className:"lmde-filter__section",children:[(0,P.jsx)("span",{className:"lmde-filter__heading","aria-hidden":"true",children:"Agrupar por"}),(0,P.jsx)(Xi,{label:"Agrupar por",choices:ly,value:e.groupingAxis,onPick:s=>{s!==e.groupingAxis&&e.onGroupingAxisChange(s)}})]}),(0,P.jsxs)("div",{className:"lmde-filter__section",children:[(0,P.jsx)("span",{className:"lmde-filter__heading","aria-hidden":"true",children:"Ordenar por"}),(0,P.jsx)(Xi,{label:"Ordenar por",choices:oy,value:e.sortAxis,note:e.customOrder?iy:void 0,onPick:s=>{(s!==e.sortAxis||e.customOrder)&&e.onSortAxisChange(s)}})]})]})]})}function sy(e){return(0,P.jsxs)("div",{className:"lmde-toolbar",children:[(0,P.jsx)(ey,{filter:e.filter,onFilterChange:e.onFilterChange}),(0,P.jsx)(V4,{...e}),(0,P.jsx)(q4,{...e}),e.search&&(0,P.jsx)("div",{className:"lmde-toolbar__end",children:e.search})]})}var uy=["cards","quantities","budget","zones"],dy=60,cy=15,H4=4,W4=new Set(["29"]),K4=new Set(["6","25","36"]),Z4=new Map([["Relentless Rats","any"],["Shadowborn Apostle","any"],["Rat Colony","any"],["Persistent Petitioners","any"],["Dragon's Approach","any"],["Slime Against Humanity","any"],["Hare Apparent","any"],["Templar Knight","any"],["Tempest Hawk","any"],["Cid, Timeless Artificer","any"],["Seven Dwarves",7],["Nazg\xFBl",9]]),Y4=["W","U","B","R","G"];function ou(e){return`R$${e.toFixed(2).replace(".",",")}`}function Hl(e){return`${e} ${e===1?"carta":"cartas"}`}function Q4(e,t){switch(e){case"banned":return`banida em ${t.label}`;case"not-legal":return`n\xE3o \xE9 legal em ${t.label}`;case"banned-as-commander":return"banida como comandante";case"banned-as-companion":return"banida como companheira"}}function X4(e,t){let a=e.enrichment?.deckCopies??Z4.get(e.name.trim());return a==="any"?1/0:a!==void 0?a:t.legality.kind==="scryfall"&&e.enrichment?.legalities?.[t.legality.key]==="restricted"||t.singleton?1:H4}function J4(e){return e.singleton||e.legality.kind==="scryfall"}function ew(e,t){let a=e.enrichment;if(!a)return;let n=a.typeLine,r=t.ligamagicId??"";return W4.has(r)?e.zone==="comandante"?/\bPlaneswalker\b/.test(n):void 0:e.zone==="comandanteParceiro"&&/\bBackground\b/.test(n)||K4.has(r)&&/\bLegendary\b/.test(n)&&/\bPlaneswalker\b/.test(n)?!0:a.canBeCommander!==void 0?a.canBeCommander:/\bLegendary\b/.test(n)&&/\bCreature\b/.test(n)?!0:/\bLegendary\b/.test(n)?void 0:!1}function tw(e){let t=Y4.filter(a=>e.has(a));return t.length?t.join(""):"incolor"}function my(e,t,a){let n=[],r=[],{legality:l,budget:o,cardCount:i}=a,s=t.cardCountCap!==void 0;for(let u of e){if(!l.illegalCardIds.has(u.id))continue;let g=l.reasons?.get(u.id)??"not-legal";n.push({category:"cards",cardId:u.id,text:Q4(g,t)})}if(J4(t)){let u=s?h=>h.zone!=="sideboard"&&h.zone!=="maybeboard":h=>h.zone==="mainDeck"||h.zone==="sideboard",g=new Map;for(let h of e){if(!u(h)||Yt(h.name))continue;let b=h.name.trim().toLowerCase(),v=g.get(b);v?v.copies+=h.quantity:g.set(b,{first:h,copies:h.quantity})}for(let{first:h,copies:b}of g.values()){let v=X4(h,t);b>v&&n.push({category:"quantities",cardId:h.id,text:`${b} c\xF3pias: o limite \xE9 ${v}`})}}if(i){let u=e.filter(b=>b.zone==="comandante").length,g=i.total+u,h=i.cap+1;if(g!==h){let b=Math.abs(h-g),v=g<h?`faltam ${Hl(b)}`:`${Hl(b)} a mais`;n.push({category:"quantities",text:`O deck tem ${g} de ${h} cartas, comandante inclu\xEDdo: ${v}`})}}else if(t.legality.kind==="scryfall"&&!t.singleton){let u=b=>e.filter(v=>v.zone===b).reduce((v,w)=>v+w.quantity,0),g=u("mainDeck"),h=u("sideboard");g<dy&&n.push({category:"quantities",text:`Main Deck tem ${Hl(g)}: o m\xEDnimo \xE9 ${dy}`}),h>cy&&n.push({category:"quantities",text:`Sideboard tem ${Hl(h)}: o m\xE1ximo \xE9 ${cy}`})}if(o?.isOverCap&&n.push({category:"budget",text:`Valor de ${ou(o.total)}, ${ou(o.overAmount)} acima do limite de ${ou(o.cap)}`}),s){let u=e.filter(g=>Zt(g.zone));u.some(g=>g.zone==="comandante")||n.push({category:"zones",text:"Sem comandante: coloque um na zona Comandante"});for(let g of u)ew(g,t)===!1&&n.push({category:"zones",cardId:g.id,text:"n\xE3o pode ser comandante"});if(u.length>0&&u.every(g=>g.enrichment)){let g=new Set(u.flatMap(h=>h.enrichment.colorIdentity));for(let h of e)h.zone!=="mainDeck"||!h.enrichment||h.enrichment.colorIdentity.some(b=>!g.has(b))&&n.push({category:"zones",cardId:h.id,text:`fora da identidade de cor do comandante (${tw(g)})`})}}l.status==="unchecked"?r.push(`A legalidade das cartas n\xE3o \xE9 verificada em ${t.label}: n\xE3o h\xE1 dados deste formato.`):l.status==="unknown"&&r.push("Algumas cartas n\xE3o puderam ser verificadas: o Scryfall n\xE3o respondeu por elas.");let d=o?.cardsMissingPrice.length??0;return d>0&&r.push(`${Hl(d)} sem pre\xE7o: o valor do deck pode estar abaixo do real.`),{state:n.length>0?"invalid":l.status==="ok"?"valid":"unverified",problems:n,notices:r}}var ta=L(j(),1);var es=L(j(),1),aw=96,nw=.5,rw=80,iu=6,lw=180;function ow(){return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function gy({sheet:e,scroller:t,backdrop:a},n){let r=(0,es.useRef)(n);r.current=n,(0,es.useEffect)(()=>{let l=e.current;if(!l)return;let o=!1,i=!1,s=0,d=0,c=0,u=0,g=0,h;function b(m){l.style.transform=m>0?`translateY(${m}px)`:"";let p=m>0?Math.max(0,1-m/Math.max(l.offsetHeight,1)):1;a.current?.style.setProperty("--lmde-sheet-shade",String(p))}function v(m){let p=m.touches[0];if(m.touches.length!==1||!p){o=!1;return}let y=t.current;o=!(y!==null&&m.target instanceof Node&&y.contains(m.target))||y.scrollTop<=0,i=!1,s=p.clientX,d=c=p.clientY,u=m.timeStamp,g=0}function w(m){let p=m.touches[0];if(!o||!p)return;let y=p.clientY-d;if(!i){let k=p.clientX-s;if(Math.abs(k)>iu&&Math.abs(k)>Math.abs(y)){o=!1;return}if(y<-iu){o=!1;return}if(y<=iu)return;i=!0,l.classList.add("lmde-sheet--pulling")}m.cancelable&&m.preventDefault();let _=m.timeStamp-u;_>0&&(g=(p.clientY-c)/_),c=p.clientY,u=m.timeStamp,b(Math.max(0,y))}function f(m){let p=i;if(o=!1,i=!1,!p)return;l.classList.remove("lmde-sheet--pulling");let y=c-d,_=g>nw&&m.timeStamp-u<=rw;if(m.type==="touchend"&&(y>aw||_)){if(ow()){r.current();return}l.style.transform="translateY(100%)",a.current?.style.setProperty("--lmde-sheet-shade","0"),h=setTimeout(()=>r.current(),lw)}else b(0)}return l.addEventListener("touchstart",v,{passive:!0}),l.addEventListener("touchmove",w,{passive:!1}),l.addEventListener("touchend",f),l.addEventListener("touchcancel",f),()=>{clearTimeout(h),l.removeEventListener("touchstart",v),l.removeEventListener("touchmove",w),l.removeEventListener("touchend",f),l.removeEventListener("touchcancel",f)}},[e,t,a])}var tt=L(z(),1),iw="button:not(:disabled), [href], input, select, textarea, [tabindex]:not([tabindex='-1'])";function ts({title:e,subtitle:t,className:a,onClose:n,children:r}){let l=(0,ta.useRef)(null),o=(0,ta.useRef)(null),i=(0,ta.useRef)(null),s=(0,ta.useRef)(null),d=(0,ta.useRef)(null),c=(0,ta.useId)();gy({sheet:o,scroller:i,backdrop:s},n),(0,ta.useEffect)(()=>{let g=document.activeElement instanceof HTMLElement?document.activeElement:void 0,h=l.current;return h&&typeof h.showModal=="function"?h.open||h.showModal():h?.setAttribute("open",""),d.current?.focus(),()=>g?.focus()},[]);function u(g){if(g.key==="Escape"){g.preventDefault(),n();return}if(g.key!=="Tab")return;let h=Array.from(o.current?.querySelectorAll(iw)??[]),b=h[0],v=h[h.length-1],w=g.currentTarget.getRootNode().activeElement;g.shiftKey&&w===b?(g.preventDefault(),v?.focus()):!g.shiftKey&&w===v&&(g.preventDefault(),b?.focus())}return(0,tt.jsx)("dialog",{ref:l,className:"lmde-sheet-layer","aria-labelledby":c,onCancel:g=>{g.preventDefault(),n()},children:(0,tt.jsx)("div",{ref:s,className:"lmde-sheet-backdrop",onClick:g=>{g.target===g.currentTarget&&n()},onContextMenu:g=>g.preventDefault(),children:(0,tt.jsxs)("div",{ref:o,className:`lmde-sheet${a?` ${a}`:""}`,onKeyDown:u,children:[(0,tt.jsx)("div",{className:"lmde-sheet__handle","aria-hidden":"true"}),(0,tt.jsxs)("div",{className:"lmde-sheet__header",children:[(0,tt.jsxs)("div",{className:"lmde-sheet__heading",children:[(0,tt.jsx)("h2",{id:c,className:"lmde-sheet__title",children:e}),t&&(0,tt.jsx)("p",{className:"lmde-sheet__subtitle",children:t})]}),(0,tt.jsx)("button",{ref:d,type:"button",className:"lmde-sheet__close","aria-label":"Fechar",title:"Fechar",onClick:n,children:(0,tt.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",focusable:"false",children:(0,tt.jsx)("path",{d:"M3.5 3.5l9 9M12.5 3.5l-9 9",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",fill:"none"})})})]}),(0,tt.jsx)("div",{ref:i,className:"lmde-sheet__body",children:r})]})})})}var as=L(j(),1),sw="(max-width: 900px)",py="(max-width: 640px)";function dw(e){return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia(e).matches}function Mr(e=sw){let[t,a]=(0,as.useState)(()=>dw(e));return(0,as.useEffect)(()=>{if(typeof window.matchMedia!="function")return;let n=window.matchMedia(e),r=()=>a(n.matches);return r(),n.addEventListener("change",r),()=>n.removeEventListener("change",r)},[e]),t}var U=L(z(),1),cw={cards:"Cartas inv\xE1lidas",quantities:"Quantidades",budget:"Or\xE7amento",zones:"Comandante e zonas"};function uw(e){return`${e} ${e===1?"problema":"problemas"}`}function mw(e,t){let a=e.problems.length;switch(e.state){case"valid":return{words:"V\xE1lido",full:`Deck v\xE1lido em ${t.label}`};case"invalid":return{count:String(a),words:a===1?"problema":"problemas",full:`${uw(a)} em ${t.label}`};case"unverified":return{words:"N\xE3o verificado",full:"Nenhum problema encontrado, mas a legalidade das cartas n\xE3o foi verificada"}}}function gw({state:e}){let t={className:"lmde-validation__icon",width:14,height:14,viewBox:"0 0 14 14","aria-hidden":!0,fill:"none"};return e==="valid"?(0,U.jsxs)("svg",{...t,children:[(0,U.jsx)("circle",{cx:"7",cy:"7",r:"6.25",fill:"currentColor"}),(0,U.jsx)("path",{d:"M4 7.2l2 2 4-4.4",stroke:"#ffffff",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})]}):e==="invalid"?(0,U.jsxs)("svg",{...t,children:[(0,U.jsx)("path",{d:"M7 1.2L13.2 12.3H0.8Z",fill:"currentColor",stroke:"currentColor",strokeWidth:"1",strokeLinejoin:"round"}),(0,U.jsx)("path",{d:"M7 5.2v3.3",stroke:"#ffffff",strokeWidth:"1.6",strokeLinecap:"round"}),(0,U.jsx)("circle",{cx:"7",cy:"10.4",r:"0.9",fill:"#ffffff"})]}):(0,U.jsxs)("svg",{...t,children:[(0,U.jsx)("circle",{cx:"7",cy:"7",r:"5.75",stroke:"currentColor",strokeWidth:"1.5"}),(0,U.jsx)("path",{d:"M4.5 7h5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})}function pw({problem:e,card:t,nameLanguage:a,onShowCard:n}){if(!t)return(0,U.jsx)("li",{className:"lmde-validation__item",children:e.text});let r=se(t,a);return(0,U.jsxs)("li",{className:"lmde-validation__item",children:[n?(0,U.jsx)("button",{type:"button",className:"lmde-validation__card",title:"Mostrar no deck",onClick:()=>n(t.id),children:r}):(0,U.jsx)("span",{className:"lmde-validation__card",children:r}),(0,U.jsxs)("span",{className:"lmde-validation__why",children:[": ",e.text]})]})}function fw({check:e,format:t,cards:a,nameLanguage:n,onShowCard:r,full:l}){let o=new Map(a.map(s=>[s.id,s])),i=uy.map(s=>{let d=e.problems.filter(c=>c.category===s);return d.length===0?null:(0,U.jsxs)("section",{className:"lmde-validation__section",children:[(0,U.jsxs)("h3",{className:"lmde-validation__heading",children:[cw[s]," ",(0,U.jsxs)("span",{className:"lmde-validation__count",children:["(",d.length,")"]})]}),(0,U.jsx)("ul",{className:"lmde-validation__list",children:d.map((c,u)=>(0,U.jsx)(pw,{problem:c,card:c.cardId?o.get(c.cardId):void 0,nameLanguage:n,onShowCard:r},`${c.cardId??"deck"}-${u}`))})]},s)});return(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)("p",{className:`lmde-validation__verdict lmde-validation__verdict--${e.state}`,children:l}),i,e.notices.length>0&&(0,U.jsxs)("section",{className:"lmde-validation__section",children:[(0,U.jsx)("h3",{className:"lmde-validation__heading",children:"Avisos"}),(0,U.jsx)("ul",{className:"lmde-validation__list lmde-validation__list--notices",children:e.notices.map(s=>(0,U.jsx)("li",{className:"lmde-validation__item",children:s},s))})]}),(0,U.jsxs)("p",{className:"lmde-validation__format",children:["Formato: ",t.label]}),t.legality.kind==="duel500-banlist"&&(0,U.jsxs)("p",{className:"lmde-validation__format",children:["Lista de banidos do Duel atualizada em ",bh]})]})}function fy({check:e,legality:t,format:a,cards:n,nameLanguage:r,onShowCard:l}){let o=Ja(()=>{let b=o.rootRef.current?.querySelector(".lmde-validation__panel");(b?.querySelector("button")??b)?.focus()}),i=Mr(),{count:s,words:d,full:c}=mw(e,a),u=()=>{o.setOpen(!1)},h=(0,U.jsx)(fw,{check:e,format:a,cards:n,nameLanguage:r,onShowCard:l?b=>{o.setOpen(!1),l(b)}:void 0,full:c});return(0,U.jsxs)("div",{className:"lmde-validation","data-legality":t.status,ref:o.rootRef,onKeyDown:o.open&&!i?o.onKeyDown:void 0,children:[(0,U.jsxs)("button",{ref:o.buttonRef,type:"button",className:`lmde-validation__button lmde-validation--${e.state}`,"aria-haspopup":"dialog","aria-expanded":o.open,"aria-controls":o.open&&!i?o.panelId:void 0,"aria-label":`Valida\xE7\xE3o: ${c}`,title:c,onClick:()=>o.setOpen(b=>!b),children:[(0,U.jsx)(gw,{state:e.state}),(0,U.jsxs)("span",{className:"lmde-validation__short",children:[s&&(0,U.jsx)("span",{className:"lmde-validation__number",children:s}),(0,U.jsx)("span",{className:"lmde-validation__words",children:s?` ${d}`:d})]})]}),o.open&&(i?(0,U.jsx)(ts,{title:"Valida\xE7\xE3o do deck",className:"lmde-validation__sheet",onClose:u,children:h}):(0,U.jsx)("div",{className:"lmde-validation__panel",id:o.panelId,role:"dialog","aria-label":"Valida\xE7\xE3o do deck",tabIndex:-1,children:h}))]})}var Pn=L(j(),1);var hw=1600;function hy({rootRef:e,cards:t,filter:a,setFilter:n,expandZoneOf:r}){let[l,o]=(0,Pn.useState)(),i=(0,Pn.useRef)(new Map);return(0,Pn.useEffect)(()=>{if(!l)return;o(void 0);let s=[...e.current?.querySelectorAll("[data-card-id]")??[]].find(d=>d.dataset.cardId===l.cardId);s&&(s.scrollIntoView?.({block:"center",behavior:"smooth"}),s.focus({preventScroll:!0}),s.classList.remove("lmde-reveal"),s.offsetWidth,s.classList.add("lmde-reveal"),clearTimeout(i.current.get(s)),i.current.set(s,setTimeout(()=>{s.classList.remove("lmde-reveal"),i.current.delete(s)},hw)))},[l,e]),(0,Pn.useEffect)(()=>{let s=i.current;return()=>s.forEach(d=>clearTimeout(d))},[]),s=>{let d=t.find(c=>c.id===s);d&&(r(d.zone),Hi(a)&&!Wi(d,a)&&n(Xt),o({cardId:s}))}}var vy=L(j(),1),_a=L(z(),1);function en(e){return`R$${e.toFixed(2).replace(".",",")}`}function yw(e,t){return`${Math.round(e/t*100)}%`}function yy(e){if(e!==0)return`${e} ${e===1?"carta sem pre\xE7o":"cartas sem pre\xE7o"}`}function by({amount:e,state:t,details:a,label:n,className:r}){let l=(0,vy.useId)(),o=a.filter(i=>!!i);return(0,_a.jsxs)("div",{className:`lmde-total lmde-total--${t} ${r}`,tabIndex:0,"aria-label":n,"aria-describedby":l,children:[(0,_a.jsx)("span",{className:"lmde-total__amount",children:e}),(0,_a.jsx)("span",{className:"lmde-total__tip",role:"tooltip",id:l,children:o.map(i=>(0,_a.jsx)("span",{className:"lmde-total__tip-line",children:i},i))})]})}function _y({budget:e,value:t}){return(0,_a.jsxs)("div",{className:"lmde-totals",children:[e&&(0,_a.jsx)(by,{className:"lmde-total--value",amount:en(e.total),state:e.isOverCap?"over":"ok",label:`Valor total: ${en(e.total)} de ${en(e.cap)}`,details:[`${yw(e.total,e.cap)} do limite de ${en(e.cap)}`,e.isOverCap?`${en(e.overAmount)} acima do limite`:`${en(e.cap-e.total)} restantes`,yy(e.cardsMissingPrice.length)]}),t&&(0,_a.jsx)(by,{className:"lmde-total--value",amount:en(t.total),state:"neutral",label:`Valor total: ${en(t.total)}`,details:["Valor total do deck","Este formato n\xE3o tem limite de valor",yy(t.cardsMissingPrice.length)]})]})}var ns=L(j(),1),Oe=L(z(),1),bw=3e3;function vw(){return(0,Oe.jsxs)("svg",{width:"18",height:"18",viewBox:"0 0 18 18","aria-hidden":"true",focusable:"false",children:[(0,Oe.jsx)("path",{d:"M3 2h9.5L16 5.5V15a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Z",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinejoin:"round"}),(0,Oe.jsx)("path",{d:"M5.5 2v4h6V2",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinejoin:"round"}),(0,Oe.jsx)("rect",{x:"5",y:"10",width:"8",height:"6",rx:"0.5",fill:"currentColor"})]})}function _w(){return(0,Oe.jsx)("svg",{width:"18",height:"18",viewBox:"0 0 18 18","aria-hidden":"true",focusable:"false",children:(0,Oe.jsx)("path",{d:"M3.5 9.5 7.5 13.5 14.5 5",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})})}function wy({saving:e,savedMessage:t,title:a,onSave:n}){let r=t!==void 0,[l,o]=(0,ns.useState)(r);(0,ns.useEffect)(()=>{if(!r){o(!1);return}o(!0);let d=setTimeout(()=>o(!1),bw);return()=>clearTimeout(d)},[r]);let i=e?"saving":l?"saved":"idle",s=i==="saving"?"Salvando\u2026":i==="saved"?"Salvo":"Salvar";return(0,Oe.jsxs)(Oe.Fragment,{children:[(0,Oe.jsx)("button",{type:"button",className:`lmde-tab__save lmde-tab__save--${i}`,disabled:e,"aria-label":s,title:i==="idle"?a:s,onClick:n,children:i==="saving"?(0,Oe.jsx)("span",{className:"lmde-tab__save-spinner","aria-hidden":"true"}):i==="saved"?(0,Oe.jsx)(_w,{}):(0,Oe.jsx)(vw,{})}),(0,Oe.jsx)("span",{className:"lmde-visually-hidden",role:"status",children:i==="saved"?t:""})]})}var xy=L(j(),1);var he=L(z(),1);function ky({card:e,nameLanguage:t="en",onMove:a,onRemove:n,onQuantityChange:r,copyText:l,openPage:o,onClose:i}){let s=(0,xy.useId)(),d=se(e,t),{imageUrl:c,unresolved:u}=Za(e),g=Oi(e,{nameLanguage:t,onMove:a,onRemove:n,onQuantityChange:r,copyText:l,openPage:o}),h=r!==void 0&&!Zt(e.zone),b=t==="pt"?e.name:e.pageNamePt;function v(f){f.run(),i()}let w=[g.move,g.links,g.remove];return(0,he.jsxs)(ts,{title:d,subtitle:b&&b!==d?b:void 0,onClose:i,children:[(0,he.jsx)("figure",{className:"lmde-sheet__art",children:c?(0,he.jsx)("img",{src:c,alt:d,className:"lmde-sheet__img"}):(0,he.jsx)("div",{className:`lmde-sheet__placeholder${u?" lmde-sheet__placeholder--unresolved":""}`,children:u?"Imagem indispon\xEDvel":d})}),(e.enrichment?.typeLine||e.enrichment?.faceManaCosts||e.pageManaCostSymbols||e.enrichment?.manaCost)&&(0,he.jsxs)("div",{className:"lmde-sheet__meta",children:[e.enrichment?.typeLine&&(0,he.jsx)("span",{className:"lmde-sheet__type",children:e.enrichment.typeLine}),e.enrichment?.faceManaCosts?(0,he.jsx)(Lt,{symbolGroups:e.enrichment.faceManaCosts}):(0,he.jsx)(Lt,{symbols:e.pageManaCostSymbols??e.enrichment?.manaCost})]}),(0,he.jsxs)("div",{className:"lmde-sheet__quantity",children:[(0,he.jsx)("span",{className:"lmde-sheet__quantity-label",id:`${s}-qty`,children:"Quantidade"}),h?(0,he.jsxs)("div",{className:"lmde-stepper",role:"group","aria-labelledby":`${s}-qty`,children:[(0,he.jsx)("button",{type:"button",className:"lmde-stepper__button","aria-label":"Diminuir quantidade",disabled:e.quantity<=Lr,onClick:()=>r(e.id,e.quantity-1),children:"\u2212"}),(0,he.jsx)("output",{className:"lmde-stepper__value","aria-live":"polite",children:e.quantity}),(0,he.jsx)("button",{type:"button",className:"lmde-stepper__button","aria-label":"Aumentar quantidade",disabled:e.quantity>=Dr,onClick:()=>r(e.id,e.quantity+1),children:"+"})]}):(0,he.jsx)("span",{className:"lmde-stepper__value",children:e.quantity})]}),w.map((f,m)=>f.length>0&&(0,he.jsx)("ul",{className:"lmde-sheet__actions",children:f.map(p=>(0,he.jsx)("li",{children:(0,he.jsx)("button",{type:"button",className:`lmde-sheet__action${p.danger?" lmde-sheet__action--danger":""}`,disabled:p.disabled,onClick:()=>v(p),children:p.label})},p.label))},m))]})}var Dt=L(j(),1);var ye=L(j(),1);function Cy(){let e="open",t,a=new Set,n=()=>{for(let r of[...a])r(e,t)};return{state:()=>e,reason:()=>t,isBlocked:()=>e==="blocked",block(r){e==="blocked"&&(t?.kind==="challenge"||r.kind!=="challenge")||(e="blocked",t=r,n())},retry(){e==="blocked"&&(e="open",t=void 0,n())},subscribe(r){return a.add(r),()=>a.delete(r)}}}var Sy=/captcha|cf-chl|challenge-platform|verify you are human|verifique que você é humano/i;function Iy(e,t){if(e.headers?.get("cf-mitigated")?.toLowerCase()==="challenge")return{kind:"challenge",url:t};if(e.status===429)return{kind:"rate-limited"};if(e.status===403||e.status===503)return{kind:"challenge",url:t}}var du="https://www.clubedaliga.com.br/api/cardsearch",ww=/^marketplace:cards:tcg1:(\d+)_\d+$/;function Rn(e){return e.trim().toLowerCase()}function xw(e){let t=new URLSearchParams({tcg:"1",maxQuantity:"8",maintype:"1",query:Rn(e)});return`${du}?${t.toString()}`}async function Ey(e,{signal:t,fetchImpl:a=fetch}={}){let n=xw(e),r;try{r=await a(n,{method:"GET",credentials:"omit",signal:t})}catch(i){if(Dy(i))throw i;return su}let l=Iy(r,n);if(l)return{kind:"stopped",reason:l};if(!r.ok)return su;if(r.redirected&&!r.url.startsWith(du))return Ny(n);let o;try{o=await r.text()}catch(i){if(Dy(i))throw i;return su}return kw(o,n)}var su={kind:"stopped",reason:{kind:"error"}};function Ny(e){return{kind:"stopped",reason:{kind:"challenge",url:e}}}function kw(e,t=du){let a;try{a=JSON.parse(e)}catch{return Sy.test(e)?Ny(t):{kind:"unrecognized"}}if(!My(a)||!Array.isArray(a.data))return{kind:"unrecognized"};let n=[];for(let r of a.data){let l=Iw(r);l&&n.push(l)}return{kind:"ok",results:n}}var Cw={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:" "};function Sw(e){return e.includes("&")?typeof DOMParser<"u"?new DOMParser().parseFromString(`<!doctype html><body>${e.replace(/</g,"&lt;")}`,"text/html").body.textContent??e:e.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,(t,a)=>{if(a[0]==="#"){let n=a[1]==="x"||a[1]==="X"?Number.parseInt(a.slice(2),16):Number(a.slice(1));return Number.isFinite(n)?String.fromCodePoint(n):t}return Cw[a.toLowerCase()]??t}):e}function Ly(e){return typeof e=="string"?Sw(e).trim():""}function Iw(e){if(!My(e)||e.optionFormat!==1||typeof e.__key!="string")return;let t=ww.exec(e.__key),a=Ly(e.sNomeIdiomaPrincipal);if(!t||!a)return;let n=Ly(e.sNomeIdiomaSecundario);if(!(/\(Art Card/i.test(n)||/\(Art Card/i.test(a)))return{cardId:Number(t[1]),namePrimary:a,...n&&n!==a?{nameSecondary:n}:{}}}function My(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function Dy(e){return typeof e=="object"&&e!==null&&e.name==="AbortError"}var cu=3,Lw=250;function Py(e=Ey,t){let[a,n]=(0,ye.useState)(""),[r,l]=(0,ye.useState)({status:"idle"}),o=(0,ye.useRef)(new Map),i=(0,ye.useRef)(void 0),s=(0,ye.useRef)(void 0),[d]=(0,ye.useState)(Cy),c=t??d,u=(0,ye.useRef)(c);u.current=c;let g=(0,ye.useRef)(e);g.current=e;let h=(0,ye.useRef)(""),b=(0,ye.useCallback)(()=>{s.current!==void 0&&clearTimeout(s.current),s.current=void 0,i.current?.abort(),i.current=void 0},[]);(0,ye.useEffect)(()=>b,[b]);let v=(0,ye.useCallback)(async p=>{i.current?.abort();let y=new AbortController;i.current=y,l({status:"loading"});let _;try{_=await g.current(p,{signal:y.signal})}catch{if(y.signal.aborted)return;_={kind:"stopped",reason:{kind:"error"}}}if(i.current===y)switch(i.current=void 0,_.kind){case"ok":o.current.set(p,_.results),l({status:"results",results:_.results});break;case"stopped":l({status:"blocked",reason:_.reason}),u.current.block(_.reason);break;case"unrecognized":l({status:"unavailable"});break}},[]),w=(0,ye.useCallback)((p,{pause:y})=>{b();let _=Rn(p);if(_.length<cu){l({status:"idle"});return}let k=o.current.get(_);if(k){l({status:"results",results:k});return}if(!y){v(_);return}s.current=setTimeout(()=>{s.current=void 0,v(_)},Lw)},[b,v]);(0,ye.useEffect)(()=>{let p=c.reason();return p&&(b(),l({status:"blocked",reason:p})),c.subscribe((y,_)=>{y==="blocked"&&_?(b(),l({status:"blocked",reason:_})):y==="open"&&w(h.current,{pause:!1})})},[c,b,w]);let f=(0,ye.useCallback)(p=>{n(p),h.current=p,!u.current.isBlocked()&&w(p,{pause:!0})},[w]),m=(0,ye.useCallback)(()=>u.current.retry(),[]);return{query:a,state:r,setQuery:f,retry:m}}var B=L(z(),1);function Ry(e){return(e.nameSecondary??e.namePrimary).replace(/\s*\([^)]*\)\s*$/,"").trim()}function Dw(e){if(e?.status!=="ok")return;let t=e.card;return t.faceManaCosts??(t.manaCost?[t.manaCost]:void 0)}var uu=(e,t)=>e!==void 0&&t!==void 0&&e.trim().toLowerCase()===t.trim().toLowerCase();function Ew(e,t){let a=e.nameSecondary??e.namePrimary,n=t.filter(r=>uu(r.name,a)||uu(r.name,e.namePrimary)||uu(r.pageNamePt,e.namePrimary));return Dn.map(r=>({zone:r,quantity:n.filter(l=>l.zone===r).reduce((l,o)=>l+o.quantity,0)})).filter(r=>r.quantity>0)}function Nw(){return(0,B.jsxs)("svg",{className:"lmde-search__icon",width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",children:[(0,B.jsx)("circle",{cx:"6",cy:"6",r:"4.25"}),(0,B.jsx)("path",{d:"M9.25 9.25L12.5 12.5"})]})}var Mw={challenge:"O LigaMagic pediu uma verifica\xE7\xE3o antes de continuar. Abra a verifica\xE7\xE3o, resolva-a e volte aqui para tentar de novo.","rate-limited":"O LigaMagic pediu uma pausa: foram muitos pedidos seguidos. Espere um pouco e tente de novo.",error:"N\xE3o foi poss\xEDvel falar com o LigaMagic (sem conex\xE3o, fora do ar ou pedido recusado). Espere um pouco e tente de novo."};function Pw({reason:e,openPage:t,onRetry:a}){return(0,B.jsxs)("div",{className:"lmde-search__message lmde-search__message--warning","data-block":e.kind,children:[(0,B.jsx)("p",{children:Mw[e.kind]}),(0,B.jsx)("p",{className:"lmde-search__note",children:"At\xE9 l\xE1, a busca e os pre\xE7os das cartas adicionadas ficam pausados."}),(0,B.jsxs)("div",{className:"lmde-search__actions",children:[e.kind==="challenge"&&(0,B.jsx)("button",{type:"button",className:"lmde-search__action",onClick:()=>t(e.url),children:"Abrir verifica\xE7\xE3o"}),(0,B.jsx)("button",{type:"button",className:"lmde-search__action",onClick:a,children:e.kind==="challenge"?"J\xE1 resolvi, tentar de novo":"Tentar de novo"})]})]})}var Rw={added:(e,t)=>`${e} adicionada em ${et[t]}.`,duplicate:e=>`${e} j\xE1 est\xE1 no deck.`,rejected:(e,t)=>`${et[t]} j\xE1 est\xE1 ocupado.`};function Ty({openPage:e=Yc,onAdd:t,gate:a,search:n,deckCards:r=[],lookupCards:l}){let{query:o,state:i,setQuery:s,retry:d}=Py(n,a),c=Mr(py),u=(0,Dt.useId)(),[g,h]=(0,Dt.useState)({}),[b,v]=(0,Dt.useState)(),[w,f]=(0,Dt.useState)(!0),m=(0,Dt.useRef)(null),p=i.status==="blocked"||Rn(o).length>=cu,y=w&&p,[_,k]=(0,Dt.useState)({}),C=i.status==="results"?i.results:void 0;(0,Dt.useEffect)(()=>{if(!l||!C||C.length===0)return;let D=[...new Set(C.map(Ry))].filter(M=>!(M in _));if(D.length===0)return;let E=!0;return l(D).then(M=>{E&&k(T=>({...T,...M}))}).catch(()=>{}),()=>{E=!1}},[C,l]),(0,Dt.useEffect)(()=>{if(!y)return;function D(E){let M=m.current;M&&E.composedPath().includes(M)||f(!1)}return window.addEventListener("pointerdown",D,!0),()=>window.removeEventListener("pointerdown",D,!0)},[y]);function S(D){if(!t)return;let E=g[D.cardId]??"mainDeck",M=t(D,E);v({kind:M,text:Rw[M](D.nameSecondary??D.namePrimary,E)})}return(0,B.jsxs)("div",{className:"lmde-search",role:"search",ref:m,children:[(0,B.jsxs)("span",{className:"lmde-search__field",children:[(0,B.jsx)(Nw,{}),(0,B.jsx)("input",{type:"search",className:"lmde-search__input","aria-label":"Procure e adicione cartas ao deck",placeholder:c?"Adicionar":"Procure e adicione cartas ao deck",autoComplete:"off",spellCheck:!1,value:o,"aria-controls":y?u:void 0,"aria-expanded":p?y:void 0,onFocus:()=>f(!0),onPointerDown:()=>f(!0),onChange:D=>{f(!0),v(void 0),s(D.target.value)}})]}),y&&(0,B.jsxs)("div",{className:"lmde-search__panel",id:u,"aria-live":"polite",children:[i.status==="loading"&&(0,B.jsx)("p",{className:"lmde-search__message",children:"Buscando\u2026"}),i.status==="unavailable"&&(0,B.jsx)("p",{className:"lmde-search__message lmde-search__message--warning",children:"busca indispon\xEDvel: o LigaMagic respondeu de um jeito que a extens\xE3o n\xE3o reconhece."}),i.status==="blocked"&&(0,B.jsx)(Pw,{reason:i.reason,openPage:e,onRetry:d}),i.status==="results"&&i.results.length===0&&(0,B.jsx)("p",{className:"lmde-search__message",children:"nenhuma carta encontrada"}),i.status==="results"&&i.results.length>0&&(0,B.jsx)("ul",{className:"lmde-search__results","aria-label":"Resultados da busca",children:i.results.map(D=>{let E=D.nameSecondary??D.namePrimary,M=Ew(D,r),T=Dw(_[Ry(D)]);return(0,B.jsxs)("li",{className:"lmde-search__result",children:[(0,B.jsxs)("span",{className:"lmde-search__names",children:[(0,B.jsxs)("span",{className:"lmde-search__title",children:[(0,B.jsx)("span",{className:"lmde-search__name",children:D.namePrimary}),T&&(0,B.jsx)(Lt,{symbolGroups:T})]}),D.nameSecondary&&(0,B.jsx)("span",{className:"lmde-search__name-secondary",children:D.nameSecondary}),M.length>0&&(0,B.jsx)("span",{className:"lmde-search__presence",children:M.map(q=>(0,B.jsxs)("span",{className:"lmde-search__in-deck",children:[q.quantity,"\xD7 no ",et[q.zone]]},q.zone))})]}),t&&(0,B.jsxs)("span",{className:"lmde-search__add",children:[(0,B.jsx)("select",{className:"lmde-search__zone","aria-label":`Zona para ${E}`,value:g[D.cardId]??"mainDeck",onChange:q=>h(K=>({...K,[D.cardId]:q.target.value})),children:Dn.map(q=>(0,B.jsx)("option",{value:q,children:et[q]},q))}),(0,B.jsx)("button",{type:"button",className:"lmde-search__add-button","aria-label":`Adicionar ${E}`,onClick:()=>S(D),children:"Adicionar"})]})]},D.cardId)})}),b&&(0,B.jsx)("p",{className:`lmde-search__feedback lmde-search__feedback--${b.kind}`,role:"status",children:b.text})]})]})}var aa=L(j(),1);var mu=new Set(["comandante","comandanteParceiro"]),Tw={comandante:"Comandante",comandanteParceiro:"Comandante Parceiro"};function Uy(e){return`${Tw[e]} j\xE1 tem um comandante. Apenas um comandante parceiro pode ser adicionado, e somente no slot Comandante Parceiro.`}var zy=(e,t)=>e.trim().toLowerCase()===t.trim().toLowerCase();function Ay(e,t,a,n=!0){if(Yt(t.name)||!n&&!mu.has(a)){let r=e.find(l=>l.zone===a&&zy(l.name,t.name));if(r)return{kind:"added",cards:e.map(l=>l.id===r.id?{...l,quantity:l.quantity+1}:l),cardId:r.id}}else if(n&&e.some(r=>zy(r.name,t.name)))return{kind:"duplicate",cards:e,message:`${t.name} j\xE1 est\xE1 no deck.`};return mu.has(a)&&e.some(r=>r.zone===a)?{kind:"rejected",cards:e,message:Uy(a)}:{kind:"added",cards:[...e,{...t,zone:a,quantity:1}],cardId:t.id}}function Oy(e,t,a){let n=e.find(r=>r.id===t);return n?n.zone===a?{cards:e}:mu.has(a)&&e.find(l=>l.zone===a&&l.id!==t)?{cards:e,error:Uy(a)}:{cards:e.map(r=>r.id===t?{...r,zone:a}:r)}:{cards:e,error:"Carta n\xE3o encontrada."}}function jy(e,t,a){let n=Math.max(0,Math.floor(a));return e.map(r=>r.id===t?{...r,quantity:n}:r)}function By(e,t,a){return a!==void 0&&(Number.isNaN(a)||a<0)?e:e.map(n=>{if(n.id!==t)return n;let{manualPrice:r,...l}=n;return a===void 0?{...l,pageLowestPrice:void 0}:{...l,pageLowestPrice:a,manualPrice:!0}})}function Gy(e,t){return e.filter(a=>a.id!==t)}function Fy(e,t,a,n){let r=new Map(n.map((l,o)=>[l,o]));return e.map(l=>{let o=r.get(l.id);return o===void 0?l:{...l,customOrder:{axis:t,groupKey:a,rank:o}}})}function qy(e){return e.map(t=>{if(t.customOrder===void 0)return t;let{customOrder:a,...n}=t;return n})}var be=e=>({kind:"scryfall",key:e}),Wl={kind:"none"};function pt(e,t,a,n,r){return{ligamagicId:e,label:t,legality:a,singleton:!0,cardCountCap:n,...r?{budgetCap:r}:{}}}function oe(e,t,a=Wl,n=!1){return{ligamagicId:e,label:t,legality:a,singleton:n}}var $y=[oe("1","Standard",be("standard")),oe("3","Modern",be("modern")),oe("4","Legacy",be("legacy")),oe("5","Vintage",be("vintage")),pt("6","Brawl",be("standardbrawl"),59),oe("7","Block"),oe("8","Canadian Highlander",Wl,!0),pt("9","Commander",be("commander"),99),pt("10","Duel Commander",be("duel"),99),oe("11","Extended"),oe("12","Frontier"),oe("13","Highlander",Wl,!0),oe("14","Limited"),oe("15","Pauper",be("pauper")),oe("16","Peasant"),oe("17","Silverblack"),oe("18","THG"),pt("19","Tiny Leaders",Wl,49),oe("20","Premodern",be("premodern")),oe("21","Pioneer",be("pioneer")),oe("22","Livre (Sem formato definido)"),oe("23","Historic",be("historic")),oe("24","Conquest"),pt("25","Brawl Historic",be("brawl"),99),pt("26","Leviathan Commander",be("commander"),99),oe("27","Alchemy",be("alchemy")),oe("28","Explorer"),pt("29","Oathbreaker",be("oathbreaker"),59),pt("30","Commander 250",be("commander"),99,250),pt("31","Duel Commander 500",{kind:"duel500-banlist"},99,500),oe("32","Atemporal",be("timeless")),oe("33","Sacola 50"),pt("34","Commander 300",be("commander"),99,300),pt("35","Commander 500",be("commander"),99,500),pt("36","Competitive Brawl",Wl,99),pt("37","Commander 10",be("commander"),99,10)],gu=new Map($y.map(e=>[e.ligamagicId,e])),zw=e=>e.trim().toLowerCase().replace(/\s+/g," "),Vy=new Map($y.map(e=>[zw(e.label),e]));Vy.set("commander 500 duel",gu.get("31"));Vy.set("livre",gu.get("22"));var Hy=gu.get("35");var Wy=[{name:"Plains",typeLine:"Basic Land \u2014 Plains",colorIdentity:["W"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"09ac862f-0a51-44dd-b86f-9412b8218b13",imageUrl:"https://cards.scryfall.io/normal/front/0/9/09ac862f-0a51-44dd-b86f-9412b8218b13.jpg?1791578423"},{name:"Mountain",typeLine:"Basic Land \u2014 Mountain",colorIdentity:["R"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"85177bd7-6c50-48da-b692-ae5fe7bd357c",imageUrl:"https://cards.scryfall.io/normal/front/8/5/85177bd7-6c50-48da-b692-ae5fe7bd357c.jpg?1791578439"},{name:"Wastes",typeLine:"Basic Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"baf8f4f2-9f25-4cd2-8d78-1041e134aeac",imageUrl:"https://cards.scryfall.io/normal/front/b/a/baf8f4f2-9f25-4cd2-8d78-1041e134aeac.jpg?1783906001"},{name:"Exotic Orchard",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"0a4a51a3-fb8b-4611-8f94-fbcab547423c",imageUrl:"https://cards.scryfall.io/normal/front/0/a/0a4a51a3-fb8b-4611-8f94-fbcab547423c.jpg?1793021293"},{name:"Reliquary Tower",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"13caa07e-3b72-4ee2-92c6-f119d02341f9",imageUrl:"https://cards.scryfall.io/normal/front/1/3/13caa07e-3b72-4ee2-92c6-f119d02341f9.jpg?1793112056"},{name:"Terramorphic Expanse",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"58ebd718-982d-4370-b4af-ef49b978d97d",imageUrl:"https://cards.scryfall.io/normal/front/5/8/58ebd718-982d-4370-b4af-ef49b978d97d.jpg?1793021389"},{name:"Myriad Landscape",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"a0e2098f-1d94-491a-a7e9-a45a9f69e3a8",imageUrl:"https://cards.scryfall.io/normal/front/a/0/a0e2098f-1d94-491a-a7e9-a45a9f69e3a8.jpg?1783906009"},{name:"Ash Barrens",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"e8510205-4baa-4f1c-bf64-5d931e2ddf48",imageUrl:"https://cards.scryfall.io/normal/front/e/8/e8510205-4baa-4f1c-bf64-5d931e2ddf48.jpg?1783904155"},{name:"Bojuka Bog",typeLine:"Land",colorIdentity:["B"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"55b5b094-9d2d-4d96-b90c-78fecdae725a",imageUrl:"https://cards.scryfall.io/normal/front/5/5/55b5b094-9d2d-4d96-b90c-78fecdae725a.jpg?1783903734"},{name:"Thriving Grove",typeLine:"Land",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"eef65ebc-12d6-4438-a908-2a0c28329124",imageUrl:"https://cards.scryfall.io/normal/front/e/e/eef65ebc-12d6-4438-a908-2a0c28329124.jpg?1783903090"},{name:"Opulent Palace",typeLine:"Land",colorIdentity:["B","G","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"f0001153-dbcb-44e5-99be-2c186c9b10b0",imageUrl:"https://cards.scryfall.io/normal/front/f/0/f0001153-dbcb-44e5-99be-2c186c9b10b0.jpg?1783904523"},{name:"Jungle Hollow",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"ea13440b-3f7b-4182-9541-27c1fa3121e5",imageUrl:"https://cards.scryfall.io/normal/front/e/a/ea13440b-3f7b-4182-9541-27c1fa3121e5.jpg?1783907280"},{name:"Dismal Backwater",typeLine:"Land",colorIdentity:["B","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"082b52c9-c46e-44d3-b723-546ba528e07b",imageUrl:"https://cards.scryfall.io/normal/front/0/8/082b52c9-c46e-44d3-b723-546ba528e07b.jpg?1783907280"},{name:"Simic Growth Chamber",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"212d97c5-c144-483b-b42e-00623477e928",imageUrl:"https://cards.scryfall.io/normal/front/2/1/212d97c5-c144-483b-b42e-00623477e928.jpg?1783909568"},{name:"Golgari Rot Farm",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"42486edd-24b7-4299-84fa-50559917b2a8",imageUrl:"https://cards.scryfall.io/normal/front/4/2/42486edd-24b7-4299-84fa-50559917b2a8.jpg?1783904527"},{name:"Dimir Aqueduct",typeLine:"Land",colorIdentity:["B","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"84bf9d60-64b8-4209-acfe-e07eefc6bf1f",imageUrl:"https://cards.scryfall.io/normal/front/8/4/84bf9d60-64b8-4209-acfe-e07eefc6bf1f.jpg?1783909578"},{name:"Temple of Malady",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"1ca36218-db87-4e44-8606-2a516504ed20",imageUrl:"https://cards.scryfall.io/normal/front/1/c/1ca36218-db87-4e44-8606-2a516504ed20.jpg?1783903717"},{name:"Temple of Deceit",typeLine:"Land",colorIdentity:["B","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"e18748ce-e52e-4cd1-89d4-cd2578a0d574",imageUrl:"https://cards.scryfall.io/normal/front/e/1/e18748ce-e52e-4cd1-89d4-cd2578a0d574.jpg?1783908897"},{name:"Sunken Hollow",typeLine:"Land \u2014 Island Swamp",colorIdentity:["B","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"af0eb74d-c203-42ea-a24f-c70429b3e4c3",imageUrl:"https://cards.scryfall.io/normal/front/a/f/af0eb74d-c203-42ea-a24f-c70429b3e4c3.jpg?1793021388"},{name:"Command Beacon",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"e537cbf9-1e27-48bf-bb52-97daf3e5b41d",imageUrl:"https://cards.scryfall.io/normal/front/e/5/e537cbf9-1e27-48bf-bb52-97daf3e5b41d.jpg?1793111989"},{name:"Mind Stone",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"091600ae-6578-4353-8e0f-d170f555bcd0",imageUrl:"https://cards.scryfall.io/normal/front/0/9/091600ae-6578-4353-8e0f-d170f555bcd0.jpg?1793965409",manaCost:["2"]},{name:"Fellwar Stone",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"3ef87948-0ad9-4757-a692-2262c8e24367",imageUrl:"https://cards.scryfall.io/normal/front/3/e/3ef87948-0ad9-4757-a692-2262c8e24367.jpg?1785759354",manaCost:["2"]},{name:"Thought Vessel",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"df44b703-e025-480d-9c7b-55873407bdf4",imageUrl:"https://cards.scryfall.io/normal/front/d/f/df44b703-e025-480d-9c7b-55873407bdf4.jpg?1793111967",manaCost:["2"]},{name:"Wayfarer's Bauble",typeLine:"Artifact",colorIdentity:[],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"7ccf086d-6ea2-4222-a7c1-325c22587ed6",imageUrl:"https://cards.scryfall.io/normal/front/7/c/7ccf086d-6ea2-4222-a7c1-325c22587ed6.jpg?1793021232",manaCost:["1"]},{name:"Commander's Sphere",typeLine:"Artifact",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"a145fe99-1cca-45c6-aa7e-ec5d8a7bcd13",imageUrl:"https://cards.scryfall.io/normal/front/a/1/a145fe99-1cca-45c6-aa7e-ec5d8a7bcd13.jpg?1793021131",manaCost:["3"]},{name:"Simic Signet",typeLine:"Artifact",colorIdentity:["G","U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"bf222c78-f12e-4857-93da-fade99c740b8",imageUrl:"https://cards.scryfall.io/normal/front/b/f/bf222c78-f12e-4857-93da-fade99c740b8.jpg?1783909583",manaCost:["2"]},{name:"Golgari Signet",typeLine:"Artifact",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"95103b4c-d0c0-40fa-9ddd-c7416455ca0c",imageUrl:"https://cards.scryfall.io/normal/front/9/5/95103b4c-d0c0-40fa-9ddd-c7416455ca0c.jpg?1783909585",manaCost:["2"]},{name:"Dimir Signet",typeLine:"Artifact",colorIdentity:["B","U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"0862060d-3198-4eeb-af8c-efeb27f42a99",imageUrl:"https://cards.scryfall.io/normal/front/0/8/0862060d-3198-4eeb-af8c-efeb27f42a99.jpg?1789599833",manaCost:["2"]},{name:"Skullclamp",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"banned",legacy:"banned",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"banned"},scryfallId:"e1da8b79-249b-439a-a0ad-c8784bd716df",imageUrl:"https://cards.scryfall.io/normal/front/e/1/e1da8b79-249b-439a-a0ad-c8784bd716df.jpg?1793021175",manaCost:["1"]},{name:"Solemn Simulacrum",typeLine:"Artifact Creature \u2014 Golem",colorIdentity:[],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"not_legal"},scryfallId:"daafd816-f7c1-4630-9e5c-a1e5db570a35",imageUrl:"https://cards.scryfall.io/normal/front/d/a/daafd816-f7c1-4630-9e5c-a1e5db570a35.jpg?1783903212",manaCost:["4"]},{name:"Burnished Hart",typeLine:"Artifact Creature \u2014 Elk",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"65ebbff0-fbe6-4310-a33f-e00bb2534979",imageUrl:"https://cards.scryfall.io/normal/front/6/5/65ebbff0-fbe6-4310-a33f-e00bb2534979.jpg?1783909049",manaCost:["3"]},{name:"Darksteel Ingot",typeLine:"Artifact",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"f279fcf1-e4f5-4873-9d73-8d62e0343b81",imageUrl:"https://cards.scryfall.io/normal/front/f/2/f279fcf1-e4f5-4873-9d73-8d62e0343b81.jpg?1783911890",manaCost:["3"]},{name:"Whispersilk Cloak",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"a3f31ac4-09ca-4712-a311-50d28824bfad",imageUrl:"https://cards.scryfall.io/normal/front/a/3/a3f31ac4-09ca-4712-a311-50d28824bfad.jpg?1783903208",manaCost:["3"]},{name:"Mithril Coat",typeLine:"Legendary Artifact \u2014 Equipment",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"0fd1fc09-a09d-45e6-8a07-3a8a83b4e6ec",imageUrl:"https://cards.scryfall.io/normal/front/0/f/0fd1fc09-a09d-45e6-8a07-3a8a83b4e6ec.jpg?1783916237",manaCost:["3"]},{name:"Birds of Paradise",typeLine:"Creature \u2014 Bird",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"492c2f9a-51e7-4e0f-9899-23bf43ea988b",imageUrl:"https://cards.scryfall.io/normal/front/4/9/492c2f9a-51e7-4e0f-9899-23bf43ea988b.jpg?1783903230",manaCost:["G"]},{name:"Craterhoof Behemoth",typeLine:"Creature \u2014 Beast",colorIdentity:["G"],cmc:8,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"276f5cee-a501-4658-bd4d-7a044bf1ccbc",imageUrl:"https://cards.scryfall.io/normal/front/2/7/276f5cee-a501-4658-bd4d-7a044bf1ccbc.jpg?1783907345",manaCost:["5","G","G","G"]},{name:"Cultivate",typeLine:"Sorcery",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"a78f5d3f-74d6-4ec1-89c4-e24639d3f4ba",imageUrl:"https://cards.scryfall.io/normal/front/a/7/a78f5d3f-74d6-4ec1-89c4-e24639d3f4ba.jpg?1793281380",manaCost:["2","G"]},{name:"Kodama's Reach",typeLine:"Sorcery \u2014 Arcane",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"90c423cc-1264-4067-9c50-e7c88c68ef2d",imageUrl:"https://cards.scryfall.io/normal/front/9/0/90c423cc-1264-4067-9c50-e7c88c68ef2d.jpg?1783904544",manaCost:["2","G"]},{name:"Rampant Growth",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"099c081d-06ae-4ca5-ab3b-f70d01509258",imageUrl:"https://cards.scryfall.io/normal/front/0/9/099c081d-06ae-4ca5-ab3b-f70d01509258.jpg?1793281421",manaCost:["1","G"]},{name:"Farseek",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"dde15e36-ad2d-4438-9b51-78a04bc80779",imageUrl:"https://cards.scryfall.io/normal/front/d/d/dde15e36-ad2d-4438-9b51-78a04bc80779.jpg?1793281387",manaCost:["1","G"]},{name:"Nature's Lore",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"6a55cafa-cb5c-482c-b3c9-1b1f4f0c698d",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6a55cafa-cb5c-482c-b3c9-1b1f4f0c698d.jpg?1793281413",manaCost:["1","G"]},{name:"Three Visits",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"99bf792f-963e-4509-8d3c-7db129c6a77f",imageUrl:"https://cards.scryfall.io/normal/front/9/9/99bf792f-963e-4509-8d3c-7db129c6a77f.jpg?1783903227",manaCost:["1","G"]},{name:"Harmonize",typeLine:"Sorcery",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"not_legal"},scryfallId:"4e9c9e24-7f41-402c-b346-e553cee90c58",imageUrl:"https://cards.scryfall.io/normal/front/4/e/4e9c9e24-7f41-402c-b346-e553cee90c58.jpg?1793281397",manaCost:["2","G","G"]},{name:"Eternal Witness",typeLine:"Creature \u2014 Human Shaman",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"39704000-65d3-4d39-849e-a3b617376bbc",imageUrl:"https://cards.scryfall.io/normal/front/3/9/39704000-65d3-4d39-849e-a3b617376bbc.jpg?1783915632",manaCost:["1","G","G"]},{name:"Elvish Visionary",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"6d2f4a37-453f-4a2c-bfba-2d1227394c90",imageUrl:"https://cards.scryfall.io/normal/front/6/d/6d2f4a37-453f-4a2c-bfba-2d1227394c90.jpg?1785497604",manaCost:["1","G"]},{name:"Wood Elves",typeLine:"Creature \u2014 Elf Scout",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"2476e42b-b209-4207-8ed9-cb668f89b218",imageUrl:"https://cards.scryfall.io/normal/front/2/4/2476e42b-b209-4207-8ed9-cb668f89b218.jpg?1783902784",manaCost:["2","G"]},{name:"Sakura-Tribe Elder",typeLine:"Creature \u2014 Snake Shaman",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"7a8b1c49-8594-426d-b585-41140235bb0e",imageUrl:"https://cards.scryfall.io/normal/front/7/a/7a8b1c49-8594-426d-b585-41140235bb0e.jpg?1783903761",manaCost:["1","G"]},{name:"Beast Whisperer",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"daf4bcd2-3ae4-4803-9ea1-3bcc3de5ca59",imageUrl:"https://cards.scryfall.io/normal/front/d/a/daf4bcd2-3ae4-4803-9ea1-3bcc3de5ca59.jpg?1783912531",manaCost:["2","G","G"]},{name:"Guardian Project",typeLine:"Enchantment",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"5e45740f-a38a-4c73-9f81-0741aa98767b",imageUrl:"https://cards.scryfall.io/normal/front/5/e/5e45740f-a38a-4c73-9f81-0741aa98767b.jpg?1793281390",manaCost:["3","G"]},{name:"Return of the Wildspeaker",typeLine:"Instant",colorIdentity:["G"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"2fa1dac5-51ba-403e-b48b-d2c0d23a8146",imageUrl:"https://cards.scryfall.io/normal/front/2/f/2fa1dac5-51ba-403e-b48b-d2c0d23a8146.jpg?1783904544",manaCost:["4","G"]},{name:"Heroic Intervention",typeLine:"Instant",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"2ed6abbe-3ec0-48a9-94ad-e62660a63de0",imageUrl:"https://cards.scryfall.io/normal/front/2/e/2ed6abbe-3ec0-48a9-94ad-e62660a63de0.jpg?1793281401",manaCost:["1","G"]},{name:"Krosan Grip",typeLine:"Instant",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"d3571dee-7b90-4c0c-abc7-59b515ffa129",imageUrl:"https://cards.scryfall.io/normal/front/d/3/d3571dee-7b90-4c0c-abc7-59b515ffa129.jpg?1783927533",manaCost:["2","G"]},{name:"Nature's Claim",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"d24b6640-ef2f-4c92-beb3-afdf78f9c2d5",imageUrl:"https://cards.scryfall.io/normal/front/d/2/d24b6640-ef2f-4c92-beb3-afdf78f9c2d5.jpg?1783935517",manaCost:["G"]},{name:"Regrowth",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"d771fc5d-b9a1-4637-8241-3f54616b64af",imageUrl:"https://cards.scryfall.io/normal/front/d/7/d771fc5d-b9a1-4637-8241-3f54616b64af.jpg?1783933093",manaCost:["1","G"]},{name:"Sylvan Library",typeLine:"Enchantment",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"6ada256f-2e55-4c1f-b4d3-d7b10b498956",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6ada256f-2e55-4c1f-b4d3-d7b10b498956.jpg?1783918436",manaCost:["1","G"]},{name:"Elvish Champion",typeLine:"Creature \u2014 Elf",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"ad42a3fd-21ae-49cf-b11d-3700835f2f96",imageUrl:"https://cards.scryfall.io/normal/front/a/d/ad42a3fd-21ae-49cf-b11d-3700835f2f96.jpg?1783943003",manaCost:["1","G","G"]},{name:"Elvish Warmaster",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"58da074a-a776-4e3f-be04-9e7f18320ae1",imageUrl:"https://cards.scryfall.io/normal/front/5/8/58da074a-a776-4e3f-be04-9e7f18320ae1.jpg?1783928215",manaCost:["1","G"]},{name:"Heritage Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"57948c65-4324-42bc-97ae-7cc700eb3817",imageUrl:"https://cards.scryfall.io/normal/front/5/7/57948c65-4324-42bc-97ae-7cc700eb3817.jpg?1783937566",manaCost:["G"]},{name:"Nettle Sentinel",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"3f290ed2-d1a8-4a90-a3a7-8240652dc109",imageUrl:"https://cards.scryfall.io/normal/front/3/f/3f290ed2-d1a8-4a90-a3a7-8240652dc109.jpg?1783935125",manaCost:["G"]},{name:"Wellwisher",typeLine:"Creature \u2014 Elf",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"19dbbecb-b4d0-49d2-b36e-58279e051c5c",imageUrl:"https://cards.scryfall.io/normal/front/1/9/19dbbecb-b4d0-49d2-b36e-58279e051c5c.jpg?1783936238",manaCost:["1","G"]},{name:"Elvish Piper",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"1a8e47b9-6735-4e46-b3fd-ac69edc39745",imageUrl:"https://cards.scryfall.io/normal/front/1/a/1a8e47b9-6735-4e46-b3fd-ac69edc39745.jpg?1783935132",manaCost:["3","G"]},{name:"Joraga Treespeaker",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"leveler",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"1132218d-56cd-441e-9006-df3c50344491",imageUrl:"https://cards.scryfall.io/normal/front/1/1/1132218d-56cd-441e-9006-df3c50344491.jpg?1783941963",manaCost:["G"]},{name:"Llanowar Tribe",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"407c1b95-dc0c-4154-a441-fe25537df45c",imageUrl:"https://cards.scryfall.io/normal/front/4/0/407c1b95-dc0c-4154-a441-fe25537df45c.jpg?1783928313",manaCost:["G","G","G"]},{name:"Ezuri's Predation",typeLine:"Sorcery",colorIdentity:["G"],cmc:8,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"9a6cd6f6-ae6e-4a77-95ca-64c6882357d5",imageUrl:"https://cards.scryfall.io/normal/front/9/a/9a6cd6f6-ae6e-4a77-95ca-64c6882357d5.jpg?1783909607",manaCost:["5","G","G","G"]},{name:"Pathbreaker Ibex",typeLine:"Creature \u2014 Goat",colorIdentity:["G"],cmc:6,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"4608ea44-e1b2-42de-a0a2-e6d6d24d89d0",imageUrl:"https://cards.scryfall.io/normal/front/4/6/4608ea44-e1b2-42de-a0a2-e6d6d24d89d0.jpg?1783936252",manaCost:["4","G","G"]},{name:"Overrun",typeLine:"Sorcery",colorIdentity:["G"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"1d8e9cbb-8bf4-4a48-a58e-79deb3abdf7f",imageUrl:"https://cards.scryfall.io/normal/front/1/d/1d8e9cbb-8bf4-4a48-a58e-79deb3abdf7f.jpg?1783909056",manaCost:["2","G","G","G"]},{name:"Tamiyo's Safekeeping",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"fd4b7ee2-de65-4288-872d-486065a4f226",imageUrl:"https://cards.scryfall.io/normal/front/f/d/fd4b7ee2-de65-4288-872d-486065a4f226.jpg?1783923839",manaCost:["G"]},{name:"Brainstorm",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"restricted",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"banned",predh:"legal",tlr:"legal"},scryfallId:"1ede3080-8c47-48a0-b757-92c3fa91fac0",imageUrl:"https://cards.scryfall.io/normal/front/1/e/1ede3080-8c47-48a0-b757-92c3fa91fac0.jpg?1793281332",manaCost:["U"]},{name:"Ponder",typeLine:"Sorcery",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"banned",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"0cb673af-dae0-478c-a5d3-b697338f6c0e",imageUrl:"https://cards.scryfall.io/normal/front/0/c/0cb673af-dae0-478c-a5d3-b697338f6c0e.jpg?1793281344",manaCost:["U"]},{name:"Preordain",typeLine:"Sorcery",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"dd29a0e5-c1de-4e8a-8866-715e9f9cde1f",imageUrl:"https://cards.scryfall.io/normal/front/d/d/dd29a0e5-c1de-4e8a-8866-715e9f9cde1f.jpg?1783907099",manaCost:["U"]},{name:"Opt",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"bbc99a51-1501-4525-a3cc-f48249b64bed",imageUrl:"https://cards.scryfall.io/normal/front/b/b/bbc99a51-1501-4525-a3cc-f48249b64bed.jpg?1783907102",manaCost:["U"]},{name:"Rhystic Study",typeLine:"Enchantment",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"banned",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"9f37c5b6-a59c-45cd-9a99-e9357fe9ea1b",imageUrl:"https://cards.scryfall.io/normal/front/9/f/9f37c5b6-a59c-45cd-9a99-e9357fe9ea1b.jpg?1783919146",manaCost:["2","U"]},{name:"Mystic Remora",typeLine:"Enchantment",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"banned",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"40140991-cffa-4b52-9a25-37e9a8aa9ddd",imageUrl:"https://cards.scryfall.io/normal/front/4/0/40140991-cffa-4b52-9a25-37e9a8aa9ddd.jpg?1783918491",manaCost:["U"]},{name:"Swan Song",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"83d0b761-d694-4232-9f40-5bd8c82a05f1",imageUrl:"https://cards.scryfall.io/normal/front/8/3/83d0b761-d694-4232-9f40-5bd8c82a05f1.jpg?1783906053",manaCost:["U"]},{name:"Pongify",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"299aa687-97a4-4fdd-8e73-2069e20fae43",imageUrl:"https://cards.scryfall.io/normal/front/2/9/299aa687-97a4-4fdd-8e73-2069e20fae43.jpg?1793111884",manaCost:["U"]},{name:"Rapid Hybridization",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"ccda5bda-5afd-4548-bd48-12c780bfa68b",imageUrl:"https://cards.scryfall.io/normal/front/c/c/ccda5bda-5afd-4548-bd48-12c780bfa68b.jpg?1783903791",manaCost:["U"]},{name:"Cyclonic Rift",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"dfb7c4b9-f2f4-4d4e-baf2-86551c8150fe",imageUrl:"https://cards.scryfall.io/normal/front/d/f/dfb7c4b9-f2f4-4d4e-baf2-86551c8150fe.jpg?1783913339",manaCost:["1","U"]},{name:"Mulldrifter",typeLine:"Creature \u2014 Elemental",colorIdentity:["U"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"not_legal"},scryfallId:"3de308cc-14ac-407e-99e7-568572ecd0e7",imageUrl:"https://cards.scryfall.io/normal/front/3/d/3de308cc-14ac-407e-99e7-568572ecd0e7.jpg?1783904564",manaCost:["4","U"]},{name:"Talrand, Sky Summoner",typeLine:"Legendary Creature \u2014 Merfolk Wizard",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"1be3ed47-072e-481a-b3d9-dc232ac4b24f",imageUrl:"https://cards.scryfall.io/normal/front/1/b/1be3ed47-072e-481a-b3d9-dc232ac4b24f.jpg?1783911937",manaCost:["2","U","U"]},{name:"Reconnaissance Mission",typeLine:"Enchantment",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"9fdd83d4-b473-498f-b45e-174f025e1259",imageUrl:"https://cards.scryfall.io/normal/front/9/f/9fdd83d4-b473-498f-b45e-174f025e1259.jpg?1783903238",manaCost:["2","U","U"]},{name:"Fierce Guardianship",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"banned",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"banned",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"banned"},scryfallId:"f7f3dd95-bd14-4e0f-a388-444f9cf1b0dc",imageUrl:"https://cards.scryfall.io/normal/front/f/7/f7f3dd95-bd14-4e0f-a388-444f9cf1b0dc.jpg?1783915698",manaCost:["2","U"]},{name:"Memory Lapse",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"30202613-d05f-4f47-af97-d0b75ccac293",imageUrl:"https://cards.scryfall.io/normal/front/3/0/30202613-d05f-4f47-af97-d0b75ccac293.jpg?1783937610",manaCost:["1","U"]},{name:"Impulse",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"3ec50625-5e14-4fd0-9a96-86f195342695",imageUrl:"https://cards.scryfall.io/normal/front/3/e/3ec50625-5e14-4fd0-9a96-86f195342695.jpg?1783918491",manaCost:["1","U"]},{name:"Demonic Tutor",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"restricted",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"banned",pauper:"not_legal",vintage:"restricted",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"banned",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"banned"},scryfallId:"a24b4cb6-cebb-428b-8654-74347a6a8d63",imageUrl:"https://cards.scryfall.io/normal/front/a/2/a24b4cb6-cebb-428b-8654-74347a6a8d63.jpg?1783915679",manaCost:["1","B"]},{name:"Vampiric Tutor",typeLine:"Instant",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"restricted",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"banned",pauper:"not_legal",vintage:"restricted",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"banned",oldschool:"not_legal",premodern:"banned",predh:"legal",tlr:"banned"},scryfallId:"34a0203f-9cce-43a4-9cb7-8ce6647895cd",imageUrl:"https://cards.scryfall.io/normal/front/3/4/34a0203f-9cce-43a4-9cb7-8ce6647895cd.jpg?1796038383",manaCost:["B"]},{name:"Phyrexian Arena",typeLine:"Enchantment",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"0784b6f0-9ebf-43d2-ba0f-a6bc93ba0c48",imageUrl:"https://cards.scryfall.io/normal/front/0/7/0784b6f0-9ebf-43d2-ba0f-a6bc93ba0c48.jpg?1783909072",manaCost:["1","B","B"]},{name:"Night's Whisper",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"8c8f954b-0da2-412c-ad7a-86225bb330ea",imageUrl:"https://cards.scryfall.io/normal/front/8/c/8c8f954b-0da2-412c-ad7a-86225bb330ea.jpg?1793197480",manaCost:["1","B"]},{name:"Sign in Blood",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"b89d9372-8682-4a61-a003-8bccfbb6cbb4",imageUrl:"https://cards.scryfall.io/normal/front/b/8/b89d9372-8682-4a61-a003-8bccfbb6cbb4.jpg?1783909613",manaCost:["B","B"]},{name:"Read the Bones",typeLine:"Sorcery",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"f411a143-2580-4358-b46e-d390cdba965f",imageUrl:"https://cards.scryfall.io/normal/front/f/4/f411a143-2580-4358-b46e-d390cdba965f.jpg?1783908713",manaCost:["2","B"]},{name:"Toxic Deluge",typeLine:"Sorcery",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"1df2c2a6-94a9-4365-9bd5-dd5f2854c562",imageUrl:"https://cards.scryfall.io/normal/front/1/d/1df2c2a6-94a9-4365-9bd5-dd5f2854c562.jpg?1793023039",manaCost:["2","B"]},{name:"Feed the Swarm",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"2246c098-1071-4cc3-a60a-802406e2827b",imageUrl:"https://cards.scryfall.io/normal/front/2/2/2246c098-1071-4cc3-a60a-802406e2827b.jpg?1783904770",manaCost:["1","B"]},{name:"Deadly Rollick",typeLine:"Instant",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"banned",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"banned",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"0e13f735-54fa-42b6-aea4-ced33811d7d4",imageUrl:"https://cards.scryfall.io/normal/front/0/e/0e13f735-54fa-42b6-aea4-ced33811d7d4.jpg?1783915679",manaCost:["3","B"]},{name:"Viscera Seer",typeLine:"Creature \u2014 Vampire Wizard",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"f511830b-1c1f-4d30-aa5d-4314726d142e",imageUrl:"https://cards.scryfall.io/normal/front/f/5/f511830b-1c1f-4d30-aa5d-4314726d142e.jpg?1783903780",manaCost:["B"]},{name:"Village Rites",typeLine:"Instant",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"42ed35e9-51cd-468a-86a9-9412553cf50d",imageUrl:"https://cards.scryfall.io/normal/front/4/2/42ed35e9-51cd-468a-86a9-9412553cf50d.jpg?1783908135",manaCost:["B"]},{name:"Grave Pact",typeLine:"Enchantment",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"f5a4970b-2ba6-4c91-a301-369369cdf360",imageUrl:"https://cards.scryfall.io/normal/front/f/5/f5a4970b-2ba6-4c91-a301-369369cdf360.jpg?1783915673",manaCost:["1","B","B","B"]},{name:"Animate Dead",typeLine:"Enchantment \u2014 Aura",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"cc0c2bab-4392-4e7b-9d14-2901f4ffbae8",imageUrl:"https://cards.scryfall.io/normal/front/c/c/cc0c2bab-4392-4e7b-9d14-2901f4ffbae8.jpg?1783903787",manaCost:["1","B"]},{name:"Reanimate",typeLine:"Sorcery",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"banned",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"banned",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"368b6903-5fc4-43e7-bd44-46b8107c8bb4",imageUrl:"https://cards.scryfall.io/normal/front/3/6/368b6903-5fc4-43e7-bd44-46b8107c8bb4.jpg?1783909614",manaCost:["B"]},{name:"Gray Merchant of Asphodel",typeLine:"Creature \u2014 Zombie",colorIdentity:["B"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"00d001d0-fd29-4b7c-9d0e-9131b995f910",imageUrl:"https://cards.scryfall.io/normal/front/0/0/00d001d0-fd29-4b7c-9d0e-9131b995f910.jpg?1783909617",manaCost:["3","B","B"]},{name:"Bloodline Pretender",typeLine:"Artifact Creature \u2014 Shapeshifter",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"73f2d0bb-f6d6-4073-8959-31643f3b2bb6",imageUrl:"https://cards.scryfall.io/normal/front/7/3/73f2d0bb-f6d6-4073-8959-31643f3b2bb6.jpg?1783917119",manaCost:["3"]},{name:"Swords to Plowshares",typeLine:"Instant",colorIdentity:["W"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"4645eebf-c9fc-4ee7-b646-61dc1205b4b0",imageUrl:"https://cards.scryfall.io/normal/front/4/6/4645eebf-c9fc-4ee7-b646-61dc1205b4b0.jpg?1793111861",manaCost:["W"]},{name:"Path to Exile",typeLine:"Instant",colorIdentity:["W"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"cba7cf86-a9e7-4022-bb46-d9b0f136f3ca",imageUrl:"https://cards.scryfall.io/normal/front/c/b/cba7cf86-a9e7-4022-bb46-d9b0f136f3ca.jpg?1793197463",manaCost:["W"]},{name:"Wrath of God",typeLine:"Sorcery",colorIdentity:["W"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"1eac116d-bc78-4585-8b97-2775c3d0bdb4",imageUrl:"https://cards.scryfall.io/normal/front/1/e/1eac116d-bc78-4585-8b97-2775c3d0bdb4.jpg?1793281330",manaCost:["2","W","W"]},{name:"Smothering Tithe",typeLine:"Enchantment",colorIdentity:["W"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"861b5889-0183-4bee-afeb-a4b2aa700a8e",imageUrl:"https://cards.scryfall.io/normal/front/8/6/861b5889-0183-4bee-afeb-a4b2aa700a8e.jpg?1783915712",manaCost:["3","W"]},{name:"Esper Sentinel",typeLine:"Artifact Creature \u2014 Human Soldier",colorIdentity:["W"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"f3537373-ef54-4578-9d05-6216420ee349",imageUrl:"https://cards.scryfall.io/normal/front/f/3/f3537373-ef54-4578-9d05-6216420ee349.jpg?1783926893",manaCost:["W"]},{name:"Generous Gift",typeLine:"Instant",colorIdentity:["W"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"c3f9b454-97e9-4c77-b37a-e974221ae385",imageUrl:"https://cards.scryfall.io/normal/front/c/3/c3f9b454-97e9-4c77-b37a-e974221ae385.jpg?1783903247",manaCost:["2","W"]},{name:"Enlightened Tutor",typeLine:"Instant",colorIdentity:["W"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"1c9675fb-1a89-420f-aea8-50e0642f549c",imageUrl:"https://cards.scryfall.io/normal/front/1/c/1c9675fb-1a89-420f-aea8-50e0642f549c.jpg?1783918516",manaCost:["W"]},{name:"Teferi's Protection",typeLine:"Instant",colorIdentity:["W"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"483fa1cb-1e35-44f2-a143-98c0f107f5ca",imageUrl:"https://cards.scryfall.io/normal/front/4/8/483fa1cb-1e35-44f2-a143-98c0f107f5ca.jpg?1783921926",manaCost:["2","W"]},{name:"Lightning Bolt",typeLine:"Instant",colorIdentity:["R"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"7673784e-db4b-43a1-8d55-1bb9fc1e284f",imageUrl:"https://cards.scryfall.io/normal/front/7/6/7673784e-db4b-43a1-8d55-1bb9fc1e284f.jpg?1783903008",manaCost:["R"]},{name:"Chaos Warp",typeLine:"Instant",colorIdentity:["R"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"fb8d8106-b9bd-405c-886e-72fc301c65e1",imageUrl:"https://cards.scryfall.io/normal/front/f/b/fb8d8106-b9bd-405c-886e-72fc301c65e1.jpg?1787743253",manaCost:["2","R"]},{name:"Blasphemous Act",typeLine:"Sorcery",colorIdentity:["R"],cmc:9,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"7d4b1d44-126e-4987-9a9f-f0f9627a09cb",imageUrl:"https://cards.scryfall.io/normal/front/7/d/7d4b1d44-126e-4987-9a9f-f0f9627a09cb.jpg?1783903234",manaCost:["8","R"]},{name:"Jeska's Will",typeLine:"Sorcery",colorIdentity:["R"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"99e0c371-1024-4432-9fd9-3bc29c8d38e4",imageUrl:"https://cards.scryfall.io/normal/front/9/9/99e0c371-1024-4432-9fd9-3bc29c8d38e4.jpg?1783912996",manaCost:["2","R"]},{name:"Dockside Extortionist",typeLine:"Creature \u2014 Goblin Pirate",colorIdentity:["R"],cmc:2,layout:"normal",legalInCommander:!1,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"banned",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"9e2e3efb-75cb-430f-b9f4-cb58f3aeb91b",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9e2e3efb-75cb-430f-b9f4-cb58f3aeb91b.jpg?1783921889",manaCost:["1","R"]},{name:"Faithless Looting",typeLine:"Sorcery",colorIdentity:["R"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"fc019ffa-4461-4f3d-ab8d-e4d20e77ca0c",imageUrl:"https://cards.scryfall.io/normal/front/f/c/fc019ffa-4461-4f3d-ab8d-e4d20e77ca0c.jpg?1783903774",manaCost:["R"]},{name:"Growth Spiral",typeLine:"Instant",colorIdentity:["G","U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"4e518ba7-371d-4996-bebb-9f618e02db63",imageUrl:"https://cards.scryfall.io/normal/front/4/e/4e518ba7-371d-4996-bebb-9f618e02db63.jpg?1793281444",manaCost:["G","U"]},{name:"Mystic Snake",typeLine:"Creature \u2014 Snake",colorIdentity:["G","U"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"2d4bacd1-b602-4bcc-9aea-1229949a7d20",imageUrl:"https://cards.scryfall.io/normal/front/2/d/2d4bacd1-b602-4bcc-9aea-1229949a7d20.jpg?1783935114",manaCost:["1","G","U","U"]},{name:"Kruphix, God of Horizons",typeLine:"Legendary Enchantment Creature \u2014 God",colorIdentity:["G","U"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"27427233-da58-45af-ade8-e0727929efaa",imageUrl:"https://cards.scryfall.io/normal/front/2/7/27427233-da58-45af-ade8-e0727929efaa.jpg?1783939404",manaCost:["3","G","U"]},{name:"Tatyova, Benthic Druid",typeLine:"Legendary Creature \u2014 Merfolk Druid",colorIdentity:["G","U"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"eabc978a-0666-472d-bdc6-d4b29d29eca4",imageUrl:"https://cards.scryfall.io/normal/front/e/a/eabc978a-0666-472d-bdc6-d4b29d29eca4.jpg?1783909051",manaCost:["3","G","U"]},{name:"Pest Infestation",typeLine:"Sorcery",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"c9b8626d-d3d8-4460-9adf-112f48f173f6",imageUrl:"https://cards.scryfall.io/normal/front/c/9/c9b8626d-d3d8-4460-9adf-112f48f173f6.jpg?1783903762",manaCost:["X","X","G"]},{name:"Deathrite Shaman",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["B","G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"banned",legacy:"banned",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"cfdb1c47-14be-491f-88b3-bed03489dbc5",imageUrl:"https://cards.scryfall.io/normal/front/c/f/cfdb1c47-14be-491f-88b3-bed03489dbc5.jpg?1783913292",manaCost:["BG"]},{name:"Grim Flayer",typeLine:"Creature \u2014 Human Warrior",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"b29e5af4-feb6-485a-a631-bfc42fa1b13a",imageUrl:"https://cards.scryfall.io/normal/front/b/2/b29e5af4-feb6-485a-a631-bfc42fa1b13a.jpg?1783909593",manaCost:["B","G"]},{name:"Meren of Clan Nel Toth",typeLine:"Legendary Creature \u2014 Human Shaman",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"508b1442-bf2c-4ad6-9bcf-bd894e081ab6",imageUrl:"https://cards.scryfall.io/normal/front/5/0/508b1442-bf2c-4ad6-9bcf-bd894e081ab6.jpg?1783907026",manaCost:["2","B","G"]},{name:"Glissa, the Traitor",typeLine:"Legendary Creature \u2014 Phyrexian Zombie Elf",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"755e0fbf-4f00-4b05-a535-27e78e96d6b6",imageUrl:"https://cards.scryfall.io/normal/front/7/5/755e0fbf-4f00-4b05-a535-27e78e96d6b6.jpg?1783941371",manaCost:["B","G","G"]},{name:"Baleful Strix",typeLine:"Artifact Creature \u2014 Bird",colorIdentity:["B","U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"be8439e6-f779-49f0-806a-b04995697a6a",imageUrl:"https://cards.scryfall.io/normal/front/b/e/be8439e6-f779-49f0-806a-b04995697a6a.jpg?1783911902",manaCost:["U","B"]},{name:"Notion Thief",typeLine:"Creature \u2014 Human Rogue",colorIdentity:["B","U"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"f675f509-4343-4568-96dd-265626cb6c2b",imageUrl:"https://cards.scryfall.io/normal/front/f/6/f675f509-4343-4568-96dd-265626cb6c2b.jpg?1783929456",manaCost:["2","U","B"]},{name:"Tasigur, the Golden Fang",typeLine:"Legendary Creature \u2014 Human Shaman",colorIdentity:["B","G","U"],cmc:6,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"175ad810-3cdd-43c7-99a9-8a2e8ad6dbae",imageUrl:"https://cards.scryfall.io/normal/front/1/7/175ad810-3cdd-43c7-99a9-8a2e8ad6dbae.jpg?1783907079",manaCost:["5","B"]},{name:"Muldrotha, the Gravetide",typeLine:"Legendary Creature \u2014 Elemental Avatar",colorIdentity:["B","G","U"],cmc:6,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"705b4d97-2f50-47f7-9053-d748f4337553",imageUrl:"https://cards.scryfall.io/normal/front/7/0/705b4d97-2f50-47f7-9053-d748f4337553.jpg?1783904538",manaCost:["3","B","G","U"]},{name:"Sultai Charm",typeLine:"Instant",colorIdentity:["B","G","U"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"72af6c1f-33a0-4e02-95b7-74ecaa6a6d87",imageUrl:"https://cards.scryfall.io/normal/front/7/2/72af6c1f-33a0-4e02-95b7-74ecaa6a6d87.jpg?1783921405",manaCost:["B","G","U"]},{name:"Kaya's Guile",typeLine:"Instant",colorIdentity:["B","W"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"179bd74b-c458-49d6-90ac-6075454e43dd",imageUrl:"https://cards.scryfall.io/normal/front/1/7/179bd74b-c458-49d6-90ac-6075454e43dd.jpg?1783933081",manaCost:["1","W","B"]}];var Ky="symbols";function rs(e){return`cards/${e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}.jpg`}var Zy=Wy.map(e=>({...e,imageUrl:rs(e.name)})),Aw=8,Ow=150,Yy=async e=>{await new Promise(a=>setTimeout(a,Ow));let t=Rn(e);return{kind:"ok",results:Zy.filter(a=>a.name.toLowerCase().includes(t)).slice(0,Aw).map((a,n)=>({cardId:n+1,namePrimary:a.name}))}};function pu(e){let t=Zy.find(a=>a.name===e);return t?{status:"ok",card:t}:{status:"not-found"}}async function Qy(e){return Object.fromEntries(e.map(t=>[t,pu(t)]))}var Xy=[{id:"demo-card-1",name:"Thranduil, the Elvenking",quantity:1,zone:"comandante",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a5e6ce576a18-nahbe-14lpz-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","B","G","U"],pageNamePt:"Thranduil, the Elvenking",enrichment:{name:"Thranduil, the Elvenking",typeLine:"Legendary Creature \u2014 Elf Noble",colorIdentity:["B","G","U"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"fe2fe8fa-3b99-44c1-bab9-922e5c864952",imageUrl:"https://cards.scryfall.io/normal/front/f/e/fe2fe8fa-3b99-44c1-bab9-922e5c864952.jpg?1784377043",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-2",name:"Dawnhand Dissident",quantity:1,zone:"mainDeck",pageLowestPrice:2.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695c3178a824f-n5dg4-34lc6-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["B"],pageNamePt:"Dawnhand Dissident",enrichment:{name:"Dawnhand Dissident",typeLine:"Creature \u2014 Elf Warlock",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6ac1f765-f348-4813-88dc-26376e0f3f33",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6ac1f765-f348-4813-88dc-26376e0f3f33.jpg?1783904467",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-3",name:"Fyndhorn Elves",quantity:1,zone:"mainDeck",pageLowestPrice:12.72,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db19d576c5-pa1v2-m1asz-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos de Fyndhorn",enrichment:{name:"Fyndhorn Elves",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"450744cf-7eba-491b-97b0-ca80c6368bbb",imageUrl:"https://cards.scryfall.io/normal/front/4/5/450744cf-7eba-491b-97b0-ca80c6368bbb.jpg?1783928794",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-4",name:"Llanowar Elves",quantity:1,zone:"mainDeck",pageLowestPrice:.96,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/672176b3c7234-84n3j-mgl3x-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos de Llanowar",enrichment:{name:"Llanowar Elves",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6a0b230b-d391-4998-a3f7-7b158a0ec2cd",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6a0b230b-d391-4998-a3f7-7b158a0ec2cd.jpg?1783909057",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-5",name:"Elvish Mystic",quantity:1,zone:"mainDeck",pageLowestPrice:1.83,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd91dc56523-83j79-rz270-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["G"],pageNamePt:"M\xEDstico \xC9lfico",enrichment:{name:"Elvish Mystic",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"08b9a296-3b76-4f8f-9d71-7c9af92bb3b4",imageUrl:"https://cards.scryfall.io/normal/front/0/8/08b9a296-3b76-4f8f-9d71-7c9af92bb3b4.jpg?1785647413",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-6",name:"Quirion Ranger",quantity:1,zone:"mainDeck",pageLowestPrice:6.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db2488f455-d0zf6-umfa2-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["G"],pageNamePt:"Patrulheiro Quirion",enrichment:{name:"Quirion Ranger",typeLine:"Creature \u2014 Elf Ranger",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"320fdf89-e158-41c5-b0bf-fee9dec36a75",imageUrl:"https://cards.scryfall.io/normal/front/3/2/320fdf89-e158-41c5-b0bf-fee9dec36a75.jpg?1783926781",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-7",name:"Devoted Druid",quantity:1,zone:"mainDeck",pageLowestPrice:5.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68bbac398-9cnpj-a0etr-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Druida Devotado",enrichment:{name:"Devoted Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"22589a81-3ea8-4e78-98c9-c015e7539cf9",imageUrl:"https://cards.scryfall.io/normal/front/2/2/22589a81-3ea8-4e78-98c9-c015e7539cf9.jpg?1783904550",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-8",name:"Incubation Druid",quantity:1,zone:"mainDeck",pageLowestPrice:3.38,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480715/6823d23566f82-63k1j-tmajh-c330b688aa6ead9ce06d5c2d17830024.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Druida da Incuba\xE7\xE3o",enrichment:{name:"Incubation Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b3d8c95e-09b9-46d6-80e9-95adb2c2ea9d",imageUrl:"https://cards.scryfall.io/normal/front/b/3/b3d8c95e-09b9-46d6-80e9-95adb2c2ea9d.jpg?1783917139",producedMana:["B","G","R","U","W"]},enrichmentStatus:"ok"},{id:"demo-card-9",name:"Iron-Shield Elf",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695c317e2fabd-d5821-xyzr0-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"Iron-Shield Elf",enrichment:{name:"Iron-Shield Elf",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"9e0140b2-0185-4adb-b365-2611ce89a0e2",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9e0140b2-0185-4adb-b365-2611ce89a0e2.jpg?1783904461",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-10",name:"Muse Seeker",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480933/69d3f32a50749-v0ear-b7k3v-a15acc587a78ceec248d261d66bfbcfc.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Muse Seeker",enrichment:{name:"Muse Seeker",typeLine:"Creature \u2014 Elf Wizard",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"71cb4a6b-b500-4b28-bcdb-ec4188242f39",imageUrl:"https://cards.scryfall.io/normal/front/7/1/71cb4a6b-b500-4b28-bcdb-ec4188242f39.jpg?1783903688",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-11",name:"Priest of Titania",quantity:1,zone:"mainDeck",pageLowestPrice:4.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/66312e3d6622b-kmot7-16n0h-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Sacerdote de Tit\xE2nia",enrichment:{name:"Priest of Titania",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"eb11921b-1b28-483f-a707-4de21a6daa31",imageUrl:"https://cards.scryfall.io/normal/front/e/b/eb11921b-1b28-483f-a707-4de21a6daa31.jpg?1783911212",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-12",name:"Woodland Weavemaster",quantity:1,zone:"mainDeck",pageLowestPrice:.28,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6910417af8f-283uy-i6q58-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Woodland Weavemaster",enrichment:{name:"Woodland Weavemaster",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"fe2b4bcf-56de-44d3-83af-aeb27f82c25e",imageUrl:"https://cards.scryfall.io/normal/front/f/e/fe2b4bcf-56de-44d3-83af-aeb27f82c25e.jpg?1785237990",producedMana:["B","G","R","U","W"]},enrichmentStatus:"ok"},{id:"demo-card-13",name:"Elvish Harbinger",quantity:1,zone:"mainDeck",pageLowestPrice:8.45,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db167564a9-tkw4f-5px6g-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Anunciadora \xC9lfica",enrichment:{name:"Elvish Harbinger",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"78db70ff-f68c-474a-9785-12a71be4f699",imageUrl:"https://cards.scryfall.io/normal/front/7/8/78db70ff-f68c-474a-9785-12a71be4f699.jpg?1783938774",producedMana:["B","G","R","U","W"]},enrichmentStatus:"ok"},{id:"demo-card-14",name:"Elvish Archdruid",quantity:1,zone:"mainDeck",pageLowestPrice:3.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/6721757b8e260-zeb93-wyxj2-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Arqueodruida Elfo",enrichment:{name:"Elvish Archdruid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"006ff5a3-355b-4a7d-b402-bb3c8d32a585",imageUrl:"https://cards.scryfall.io/normal/front/0/0/006ff5a3-355b-4a7d-b402-bb3c8d32a585.jpg?1785497593",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-15",name:"Timberwatch Elf",quantity:1,zone:"mainDeck",pageLowestPrice:11.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479837/600ff139e7086-r75oz-qlb4o-2041509598600ff139e70e5.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Elfo Vigia dos Pinheiros",enrichment:{name:"Timberwatch Elf",typeLine:"Creature \u2014 Elf",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"38807f17-1cf2-4736-ad10-df6c8b1a9f55",imageUrl:"https://cards.scryfall.io/normal/front/3/8/38807f17-1cf2-4736-ad10-df6c8b1a9f55.jpg?1783928309",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-16",name:"Ezuri, Renegade Leader",quantity:1,zone:"mainDeck",pageLowestPrice:29.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/179141/5f42440dc788f-xocme8-50v8tr-a3c65c2974270fd093ee8a9bf8ae7d0b.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Ezuri, L\xEDder Renegado",enrichment:{name:"Ezuri, Renegade Leader",typeLine:"Legendary Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"8a448dbf-08a1-4145-a4b2-0265cc9f2e53",imageUrl:"https://cards.scryfall.io/normal/front/8/a/8a448dbf-08a1-4145-a4b2-0265cc9f2e53.jpg?1783935094",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-17",name:"Glissa Sunslayer",quantity:1,zone:"mainDeck",pageLowestPrice:5.74,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68dbcdef8-pwxiz-xae2c-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Glissa, Matadora do Sol",enrichment:{name:"Glissa Sunslayer",typeLine:"Legendary Creature \u2014 Phyrexian Zombie Elf",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"682b1b62-338a-49d1-9d4e-2d8ee2e6fc76",imageUrl:"https://cards.scryfall.io/normal/front/6/8/682b1b62-338a-49d1-9d4e-2d8ee2e6fc76.jpg?1783904544",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-18",name:"Marwyn, the Nurturer",quantity:1,zone:"mainDeck",pageLowestPrice:22.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/672176d57b0e4-w7jr0-6ylq1-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Marwyn, a Nutriz",enrichment:{name:"Marwyn, the Nurturer",typeLine:"Legendary Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"aad61d99-5c8e-47b7-ab1a-e70905f59205",imageUrl:"https://cards.scryfall.io/normal/front/a/a/aad61d99-5c8e-47b7-ab1a-e70905f59205.jpg?1783928311",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-19",name:"Imperious Perfect",quantity:1,zone:"mainDeck",pageLowestPrice:1.02,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480138/637d14286ecf8-dj1ca-g2mfk-876114171637d14286ed45.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Perfeita Imperiosa",enrichment:{name:"Imperious Perfect",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"83b4a09f-ea53-42b4-a41a-4299192a6fd3",imageUrl:"https://cards.scryfall.io/normal/front/8/3/83b4a09f-ea53-42b4-a41a-4299192a6fd3.jpg?1783908890",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-20",name:"Reclamation Sage",quantity:1,zone:"mainDeck",pageLowestPrice:.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480601/672545fc08375-5l0gb-sfnym-f470ea843f79786b646179a35f39cf66.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"S\xE1bio da Reivindica\xE7\xE3o",enrichment:{name:"Reclamation Sage",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"1918ea65-ab7f-4d40-97fd-a656c892a2a1",imageUrl:"https://cards.scryfall.io/normal/front/1/9/1918ea65-ab7f-4d40-97fd-a656c892a2a1.jpg?1783909055",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-21",name:"Greenhilt Trainee",quantity:1,zone:"mainDeck",pageLowestPrice:.08,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/176/626c500404cb0-wxy8r-xjk69-62069934626c500404cfa.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Aprendiz de Punho Verde",enrichment:{name:"Greenhilt Trainee",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"370f8ef5-c809-43cc-903a-077fad33cd30",imageUrl:"https://cards.scryfall.io/normal/front/3/7/370f8ef5-c809-43cc-903a-077fad33cd30.jpg?1783941301",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-22",name:"Jarad, Golgari Lich Lord",quantity:1,zone:"mainDeck",pageLowestPrice:2.51,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480679/67ddcc3d4d988-vq1kh-dof0e-e0248501cd708d1a01014ef6b176798c.jpg",pageManaCostSymbols:["B","B","G","G"],pageNamePt:"Jarad, Senhor Lich dos Golgari",enrichment:{name:"Jarad, Golgari Lich Lord",typeLine:"Legendary Creature \u2014 Zombie Elf",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"6870b355-e53d-4fa2-887b-0f0445bcd9c5",imageUrl:"https://cards.scryfall.io/normal/front/6/8/6870b355-e53d-4fa2-887b-0f0445bcd9c5.jpg?1783907026",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-23",name:"Lathril, Blade of the Elves",quantity:1,zone:"mainDeck",pageLowestPrice:6,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480601/672545c2ef3bb-a8jns-iu4rq-f470ea843f79786b646179a35f39cf66.jpg",pageManaCostSymbols:["2","B","G"],pageNamePt:"Lathril, Espada dos Elfos",enrichment:{name:"Lathril, Blade of the Elves",typeLine:"Legendary Creature \u2014 Elf Noble",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"8d4e5480-a287-4a25-b855-a26dae555b1c",imageUrl:"https://cards.scryfall.io/normal/front/8/d/8d4e5480-a287-4a25-b855-a26dae555b1c.jpg?1783909053",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-24",name:"Immaculate Magistrate",quantity:1,zone:"mainDeck",pageLowestPrice:2.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479823/5f9aded88f53c-awem6-uf89w-5669286755f9aded88f583.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Magistrado Imaculado",enrichment:{name:"Immaculate Magistrate",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"d9208db8-1ba5-4f9c-90a4-03e377ae6f86",imageUrl:"https://cards.scryfall.io/normal/front/d/9/d9208db8-1ba5-4f9c-90a4-03e377ae6f86.jpg?1783928793",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-25",name:"Shadowheart, Dark Justiciar",quantity:1,zone:"mainDeck",pageLowestPrice:1.4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479911/6287b7f6f048f-qz01e-jz6pw-18795836056287b7f6f04e1.jpg",pageManaCostSymbols:["3","B"],pageNamePt:"Sombralma, Justiciar Sombria",enrichment:{name:"Shadowheart, Dark Justiciar",typeLine:"Legendary Creature \u2014 Human Elf Cleric",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"13a0913d-776b-4ef8-adef-8861349df2b5",imageUrl:"https://cards.scryfall.io/normal/front/1/3/13a0913d-776b-4ef8-adef-8861349df2b5.jpg?1783922752",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-26",name:"Yeva, Nature's Herald",quantity:1,zone:"mainDeck",pageLowestPrice:3.8,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480402/6578ede2d4034-5lgtr-5wd30-9acbf35a50f4c1ad14351c9f25b1e71c.jpg",pageManaCostSymbols:["2","G","G"],pageNamePt:"Yeva, Arauto da Natureza",enrichment:{name:"Yeva, Nature's Herald",typeLine:"Legendary Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"67ff9ba3-cd2b-4970-b4da-22104b10a4a4",imageUrl:"https://cards.scryfall.io/normal/front/6/7/67ff9ba3-cd2b-4970-b4da-22104b10a4a4.jpg?1783913297",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-27",name:"Underrealm Lich",quantity:1,zone:"mainDeck",pageLowestPrice:12.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480400/65b043858c8e4-vj8a3-go1q7-bfea4236c6d6078eec442ec802605fc9.jpg",pageManaCostSymbols:["3","B","G"],pageNamePt:"Lich do Reino Subterr\xE2neo",enrichment:{name:"Underrealm Lich",typeLine:"Creature \u2014 Zombie Elf Shaman",colorIdentity:["B","G"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"30c94b1b-35be-4c98-b279-80d95b28201e",imageUrl:"https://cards.scryfall.io/normal/front/3/0/30c94b1b-35be-4c98-b279-80d95b28201e.jpg?1783912513",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-28",name:"Maralen, Fae Ascendant",quantity:1,zone:"mainDeck",pageLowestPrice:1.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/696007ac0366e-69j2v-s063z-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["2","B","G","U"],pageNamePt:"Maralen, Fae Ascendant",enrichment:{name:"Maralen, Fae Ascendant",typeLine:"Legendary Creature \u2014 Elf Faerie Noble",colorIdentity:["B","G","U"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"c50f5408-5b5c-41dc-807e-136233403a09",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c50f5408-5b5c-41dc-807e-136233403a09.jpg?1783904406",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-29",name:"Selfless Safewright",quantity:1,zone:"mainDeck",pageLowestPrice:.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480890/695d7295dcea9-rvxkh-yi75r-a11868f4201cd17b201353021e7db78f.jpg",pageManaCostSymbols:["3","G","G"],pageNamePt:"Selfless Safewright",enrichment:{name:"Selfless Safewright",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"ac95b1c3-9eb2-4f80-bb32-72b36817d622",imageUrl:"https://cards.scryfall.io/normal/front/a/c/ac95b1c3-9eb2-4f80-bb32-72b36817d622.jpg?1783904421",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-30",name:"Disciple of Freyalise",quantity:1,zone:"mainDeck",pageLowestPrice:10.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/664e55891239a-s6ueb-fpbyx-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["3","G","G","G"],pageNamePt:"Disc\xEDpula de Freyalise",enrichment:{name:"Disciple of Freyalise // Garden of Freyalise",typeLine:"Creature \u2014 Elf Druid // Land",colorIdentity:["G"],cmc:6,layout:"modal_dfc",legalInCommander:!0,scryfallId:"a8e9ea5a-5e10-4b77-baef-0352ff035483",imageUrl:"https://cards.scryfall.io/normal/front/a/8/a8e9ea5a-5e10-4b77-baef-0352ff035483.jpg?1783911228",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-31",name:"Thranduil, Sindarin Liege // Silvan Rally",quantity:1,zone:"mainDeck",pageLowestPrice:.66,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6bc1b255414-57fxh-jhilr-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","GU","GU","1","GU","GU"],pageNamePt:"Thranduil, Sindarin Liege // Silvan Rally",enrichment:{name:"Thranduil, Sindarin Liege // Silvan Rally",typeLine:"Legendary Creature \u2014 Elf Noble // Sorcery \u2014 Adventure",colorIdentity:["G","U"],cmc:4,layout:"adventure",legalInCommander:!0,scryfallId:"481870ee-d1f7-421b-86e1-570ea933bbbc",imageUrl:"https://cards.scryfall.io/normal/front/4/8/481870ee-d1f7-421b-86e1-570ea933bbbc.jpg?1785412747",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-32",name:"Tyvar, Jubilant Brawler",quantity:1,zone:"mainDeck",pageLowestPrice:12.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480158/63d3ad9f1ff41-vsiet-datmu-95760902263d3ad9f1ff8c.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Tyvar, Lutador Jubiloso",enrichment:{name:"Tyvar, Jubilant Brawler",typeLine:"Legendary Planeswalker \u2014 Tyvar",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"66605fe1-9a20-4c95-b53e-1249cedb978b",imageUrl:"https://cards.scryfall.io/normal/front/6/6/66605fe1-9a20-4c95-b53e-1249cedb978b.jpg?1783917995",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-33",name:"Louisoix's Sacrifice",quantity:1,zone:"mainDeck",pageLowestPrice:1.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480676/683601d96fff3-7lkvi-3mvya-4367d22280db62c2ddd45a0a84121d3e.jpg",pageManaCostSymbols:["U"],pageNamePt:"Louisoix's Sacrifice",enrichment:{name:"Louisoix's Sacrifice",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"4a6976f2-0bd5-449a-8fcf-f5a732ce22c1",imageUrl:"https://cards.scryfall.io/normal/front/4/a/4a6976f2-0bd5-449a-8fcf-f5a732ce22c1.jpg?1783906634",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-34",name:"Revitalizing Repast",quantity:1,zone:"mainDeck",pageLowestPrice:1.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/664f9468cadea-r9h3z-t42cp-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["BG"],pageNamePt:"Refei\xE7\xE3o Revitalizante",enrichment:{name:"Revitalizing Repast // Old-Growth Grove",typeLine:"Instant // Land",colorIdentity:["B","G"],cmc:1,layout:"modal_dfc",legalInCommander:!0,scryfallId:"03522b6b-31ec-4126-8885-5dbb2248688b",imageUrl:"https://cards.scryfall.io/normal/front/0/3/03522b6b-31ec-4126-8885-5dbb2248688b.jpg?1783911227",producedMana:["B","G"]},enrichmentStatus:"ok"},{id:"demo-card-35",name:"Reclaim",quantity:1,zone:"mainDeck",pageLowestPrice:.09,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/44411/6307ce500bd0b-o8c2g-i0x5w-9060405716307ce500bd52.jpg",pageManaCostSymbols:["G"],pageNamePt:"Restituir",enrichment:{name:"Reclaim",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"88f3c600-66f1-4a5e-ba4f-61e9f7f7a1d9",imageUrl:"https://cards.scryfall.io/normal/front/8/8/88f3c600-66f1-4a5e-ba4f-61e9f7f7a1d9.jpg?1783938318",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-36",name:"Golgari Charm",quantity:1,zone:"mainDeck",pageLowestPrice:.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db323c213d-kmw70-hpi54-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Amuleto Golgari",enrichment:{name:"Golgari Charm",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"9d467e61-bbec-4cea-bd5d-f10555910c9d",imageUrl:"https://cards.scryfall.io/normal/front/9/d/9d467e61-bbec-4cea-bd5d-f10555910c9d.jpg?1783933777",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-37",name:"Arcane Denial",quantity:1,zone:"mainDeck",pageLowestPrice:9.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b115af25b3-rl2h5-cqist-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Contradi\xE7\xE3o Arcana",enrichment:{name:"Arcane Denial",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"5eb843ef-b223-40d0-a461-54b16d188d0e",imageUrl:"https://cards.scryfall.io/normal/front/5/e/5eb843ef-b223-40d0-a461-54b16d188d0e.jpg?1783903242",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-38",name:"Counterspell",quantity:1,zone:"mainDeck",pageLowestPrice:8.81,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480575/66df474525acc-6ejt7-ag1t9-ca65a4a3e1f73cfbe1a6ad85493969f1.jpg",pageManaCostSymbols:["U","U"],pageNamePt:"Contram\xE1gica",enrichment:{name:"Counterspell",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"4f616706-ec97-4923-bb1e-11a69fbaa1f8",imageUrl:"https://cards.scryfall.io/normal/front/4/f/4f616706-ec97-4923-bb1e-11a69fbaa1f8.jpg?1783909630",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-39",name:"Abrupt Decay",quantity:1,zone:"mainDeck",pageLowestPrice:6.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480450/660c491e03d24-q04s9-h7xc8-eb39f987dd81dad7a11eb7db0dd02d75.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Degenera\xE7\xE3o Abrupta",enrichment:{name:"Abrupt Decay",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"a8e328c6-3a84-49cf-a1a3-1d1e5373d274",imageUrl:"https://cards.scryfall.io/normal/front/a/8/a8e328c6-3a84-49cf-a1a3-1d1e5373d274.jpg?1783936626",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-40",name:"Exsanguinate",quantity:1,zone:"mainDeck",pageLowestPrice:3.44,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480715/6823d1f67b855-974zb-2oxwc-c330b688aa6ead9ce06d5c2d17830024.jpg",pageManaCostSymbols:["X","B","B"],pageNamePt:"Dessangrar",enrichment:{name:"Exsanguinate",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"f11d7311-4066-4a5d-ba28-9857fa707a0b",imageUrl:"https://cards.scryfall.io/normal/front/f/1/f11d7311-4066-4a5d-ba28-9857fa707a0b.jpg?1783909073",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-41",name:"Mana Leak",quantity:1,zone:"mainDeck",pageLowestPrice:.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479945/62b5d71e7bc14-stxrd-r2w9s-198835229162b5d71e7bc5b.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Fuga de Mana",enrichment:{name:"Mana Leak",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"179236d9-6fe2-4db6-bdfb-f851e8d531a2",imageUrl:"https://cards.scryfall.io/normal/front/1/7/179236d9-6fe2-4db6-bdfb-f851e8d531a2.jpg?1783921915",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-42",name:"Midnight Tilling",quantity:1,zone:"mainDeck",pageLowestPrice:.1,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695eabd973a33-6rsg3-te8vf-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Midnight Tilling",enrichment:{name:"Midnight Tilling",typeLine:"Instant",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"c5112bbf-752c-41e7-9c61-4c81e6a77463",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c5112bbf-752c-41e7-9c61-4c81e6a77463.jpg?1783904434",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-43",name:"Negate",quantity:1,zone:"mainDeck",pageLowestPrice:.05,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480900/69962818158ac-trmja-qbvey-80df8cb6bc679d01878360ae57f00e66.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Negar",enrichment:{name:"Negate",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"52d58fe4-6070-4022-9cd7-c35a11b44525",imageUrl:"https://cards.scryfall.io/normal/front/5/2/52d58fe4-6070-4022-9cd7-c35a11b44525.jpg?1783904112",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-44",name:"Lose Focus",quantity:1,zone:"mainDeck",pageLowestPrice:1.74,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479849/60b68ab209ecd-lcr49-j0mzw-210258255160b68ab209f24.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Perder o Foco",enrichment:{name:"Lose Focus",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"985bdb0c-ce6c-4506-8163-76f3b2fdf5fb",imageUrl:"https://cards.scryfall.io/normal/front/9/8/985bdb0c-ce6c-4506-8163-76f3b2fdf5fb.jpg?1783926877",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-45",name:"Tear Asunder",quantity:1,zone:"mainDeck",pageLowestPrice:2.03,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480784/686ec36d82091-dhybx-va6le-785a38bd45ce1afce3437167387b001b.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Rasgar em Dois",enrichment:{name:"Tear Asunder",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"e408c673-4a1f-45db-827a-75c501e1b3d6",imageUrl:"https://cards.scryfall.io/normal/front/e/4/e408c673-4a1f-45db-827a-75c501e1b3d6.jpg?1783906030",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-46",name:"Grisly Salvage",quantity:1,zone:"mainDeck",pageLowestPrice:.17,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480679/67ddcc26a8e66-fknqr-gwvd4-e0248501cd708d1a01014ef6b176798c.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Salvamento Macabro",enrichment:{name:"Grisly Salvage",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"12a90f7a-28df-4017-b221-0e9234ff74a7",imageUrl:"https://cards.scryfall.io/normal/front/1/2/12a90f7a-28df-4017-b221-0e9234ff74a7.jpg?1783907026",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-47",name:"Spider-Sense",quantity:1,zone:"mainDeck",pageLowestPrice:5.85,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480791/68b895ff98723-g7pvb-y8crs-3d26f9e7d29eaf5309e20e3f9fb4ce8d.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Spider-Sense",enrichment:{name:"Spider-Sense",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"4499a25b-f4a5-4f2c-9ebd-bc68c7840b39",imageUrl:"https://cards.scryfall.io/normal/front/4/4/4499a25b-f4a5-4f2c-9ebd-bc68c7840b39.jpg?1783905348",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-48",name:"Assassin's Trophy",quantity:1,zone:"mainDeck",pageLowestPrice:3.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd9209b4d71-awurs-urlp8-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Trof\xE9u do Assassino",enrichment:{name:"Assassin's Trophy",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"aaf258fc-3ba4-4b83-bdbf-10a07e0b6c03",imageUrl:"https://cards.scryfall.io/normal/front/a/a/aaf258fc-3ba4-4b83-bdbf-10a07e0b6c03.jpg?1783903757",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-49",name:"Dihada's Ploy",quantity:1,zone:"mainDeck",pageLowestPrice:.17,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479849/60b79e105afdd-tj2x0-98eo0-35850437960b79e105b036.jpg",pageManaCostSymbols:["1","U","B"],pageNamePt:"Ardil de Dihada",enrichment:{name:"Dihada's Ploy",typeLine:"Instant",colorIdentity:["B","U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9091e8dc-b546-4b74-9dc9-aef55f60d13a",imageUrl:"https://cards.scryfall.io/normal/front/9/0/9091e8dc-b546-4b74-9dc9-aef55f60d13a.jpg?1783926818",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-50",name:"Frantic Search",quantity:1,zone:"mainDeck",pageLowestPrice:8,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480850/690bc549c5d2b-a6gsn-ajns2-fe263100baf80c78de94db91c0de5646.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Busca Fren\xE9tica",enrichment:{name:"Frantic Search",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"d8c5e52d-57ae-464b-8860-7dd39ebfef64",imageUrl:"https://cards.scryfall.io/normal/front/d/8/d8c5e52d-57ae-464b-8860-7dd39ebfef64.jpg?1783904806",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-51",name:"Confusticate and Bebother",quantity:1,zone:"mainDeck",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6ce655afc1b-ckrh0-y3841-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Confusticate and Bebother",enrichment:{name:"Confusticate and Bebother",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9de48690-e5ae-495a-addf-305f1db7ec21",imageUrl:"https://cards.scryfall.io/normal/front/9/d/9de48690-e5ae-495a-addf-305f1db7ec21.jpg?1785496428",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-52",name:"Unwind",quantity:1,zone:"mainDeck",pageLowestPrice:3,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/425127/5f42441739526-o9vz0f-qd1vfm-32bb90e8976aab5298d5da10fe66f21d.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Desenrolar",enrichment:{name:"Unwind",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"97da6607-9131-4f8b-8af3-63439a59b78b",imageUrl:"https://cards.scryfall.io/normal/front/9/7/97da6607-9131-4f8b-8af3-63439a59b78b.jpg?1783935018",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-53",name:"Dina's Guidance",quantity:1,zone:"mainDeck",pageLowestPrice:5.59,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480933/69d9428ee68d6-zdky5-thf8z-a15acc587a78ceec248d261d66bfbcfc.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Dina's Guidance",enrichment:{name:"Dina's Guidance",typeLine:"Instant",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"775c1e50-08a4-413f-ab0f-f1c2a79cfe94",imageUrl:"https://cards.scryfall.io/normal/front/7/7/775c1e50-08a4-413f-ab0f-f1c2a79cfe94.jpg?1783903646",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-54",name:"Buried Alive",quantity:1,zone:"mainDeck",pageLowestPrice:5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dacc66011e-e3y9j-mwlj2-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","B"],pageNamePt:"Enterrado Vivo",enrichment:{name:"Buried Alive",typeLine:"Sorcery",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"76878b19-2916-4f3f-bee5-20846bc9e2db",imageUrl:"https://cards.scryfall.io/normal/front/7/6/76878b19-2916-4f3f-bee5-20846bc9e2db.jpg?1783911216",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-55",name:"Eldritch Evolution",quantity:1,zone:"mainDeck",pageLowestPrice:13.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480623/67802efc09f3a-jg2x9-2w3xr-09935ff09e9040d2364f5de8eec7de52.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Evolu\xE7\xE3o Arcana",enrichment:{name:"Eldritch Evolution",typeLine:"Sorcery",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"606caf13-c0d3-4a61-9a1a-32f13b6448ab",imageUrl:"https://cards.scryfall.io/normal/front/6/0/606caf13-c0d3-4a61-9a1a-32f13b6448ab.jpg?1783908101",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-56",name:"Beast Within",quantity:1,zone:"mainDeck",pageLowestPrice:5.24,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b5128bc0b4-0c49l-8x2y7-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Fera Interior",enrichment:{name:"Beast Within",typeLine:"Instant",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"400b43aa-c1d2-4435-b863-061f43889422",imageUrl:"https://cards.scryfall.io/normal/front/4/0/400b43aa-c1d2-4435-b863-061f43889422.jpg?1783903232",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-57",name:"Putrefy",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68eb51314-l06ko-rcapj-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Putrificar",enrichment:{name:"Putrefy",typeLine:"Instant",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"ad6ed9f1-2014-49e2-91c6-2b55c8d60cdc",imageUrl:"https://cards.scryfall.io/normal/front/a/d/ad6ed9f1-2014-49e2-91c6-2b55c8d60cdc.jpg?1783904538",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-58",name:"Thirst for Discovery",quantity:1,zone:"mainDeck",pageLowestPrice:.39,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479876/6182cfc54c821-estij-s1h82-20362979276182cfc54c865.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sede de Descoberta",enrichment:{name:"Thirst for Discovery",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"1ea179e9-9c0d-46c1-9ee8-60be68e1f79c",imageUrl:"https://cards.scryfall.io/normal/front/1/e/1ea179e9-9c0d-46c1-9ee8-60be68e1f79c.jpg?1783924880",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-59",name:"Windfall",quantity:1,zone:"mainDeck",pageLowestPrice:19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dac7cc5a3a-rbmz6-zxb2r-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sorte Inesperada",enrichment:{name:"Windfall",typeLine:"Sorcery",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9ce7113b-08f7-4584-b65f-a7b5caa90c2f",imageUrl:"https://cards.scryfall.io/normal/front/9/c/9ce7113b-08f7-4584-b65f-a7b5caa90c2f.jpg?1783911933",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-60",name:"Thirst for Identity",quantity:1,zone:"mainDeck",pageLowestPrice:.13,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/696142e0663fe-4xvnb-crev4-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Thirst for Identity",enrichment:{name:"Thirst for Identity",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"c3949f8c-d1c5-45c2-80ed-a57f4f9af86e",imageUrl:"https://cards.scryfall.io/normal/front/c/3/c3949f8c-d1c5-45c2-80ed-a57f4f9af86e.jpg?1783904479",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-61",name:"Fact or Fiction",quantity:1,zone:"mainDeck",pageLowestPrice:.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480300/64e7a240d6b2b-jzy5w-e6z3g-185354827564e7a240d6b6a.jpg",pageManaCostSymbols:["3","U"],pageNamePt:"Fato ou Fic\xE7\xE3o",enrichment:{name:"Fact or Fiction",typeLine:"Instant",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"04588d2f-9e90-4f83-b85e-67e4bc222a62",imageUrl:"https://cards.scryfall.io/normal/front/0/4/04588d2f-9e90-4f83-b85e-67e4bc222a62.jpg?1783915701",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-62",name:"Jarad's Orders",quantity:1,zone:"mainDeck",pageLowestPrice:1.28,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/326/62714f6edb704-50djm-yns81-145543165562714f6edb74b.jpg",pageManaCostSymbols:["2","B","G"],pageNamePt:"Ordens de Jarad",enrichment:{name:"Jarad's Orders",typeLine:"Sorcery",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"c59171ce-7dc6-4dd9-a124-3c2c3028d93d",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c59171ce-7dc6-4dd9-a124-3c2c3028d93d.jpg?1783940337",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-63",name:"Diabolic Tutor",quantity:1,zone:"mainDeck",pageLowestPrice:2.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dad026d2e6-nxh97-dplxg-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","B","B"],pageNamePt:"Tutor Diab\xF3lico",enrichment:{name:"Diabolic Tutor",typeLine:"Sorcery",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"d650dd8c-edd8-44e4-ae95-aaaf84557a72",imageUrl:"https://cards.scryfall.io/normal/front/d/6/d650dd8c-edd8-44e4-ae95-aaaf84557a72.jpg?1783936288",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-64",name:"Harmonized Crescendo",quantity:1,zone:"mainDeck",pageLowestPrice:1,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480890/695d729101702-1mxdo-4rlqb-a11868f4201cd17b201353021e7db78f.jpg",pageManaCostSymbols:["4","U","U"],pageNamePt:"Harmonized Crescendo",enrichment:{name:"Harmonized Crescendo",typeLine:"Instant",colorIdentity:["U"],cmc:6,layout:"normal",legalInCommander:!0,scryfallId:"2715e0c0-9913-4bea-9a42-ad1164f6130a",imageUrl:"https://cards.scryfall.io/normal/front/2/7/2715e0c0-9913-4bea-9a42-ad1164f6130a.jpg?1783904488",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-65",name:"Kindred Dominance",quantity:1,zone:"mainDeck",pageLowestPrice:19.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1168ee48e-295zn-wvrj7-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["5","B","B"],pageNamePt:"Domin\xE2ncia da Estirpe",enrichment:{name:"Kindred Dominance",typeLine:"Sorcery",colorIdentity:["B"],cmc:7,layout:"normal",legalInCommander:!0,scryfallId:"f6cd7c08-f5d4-4bdc-a254-809d900b0fc3",imageUrl:"https://cards.scryfall.io/normal/front/f/6/f6cd7c08-f5d4-4bdc-a254-809d900b0fc3.jpg?1783903243",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-66",name:"Dig Through Time",quantity:1,zone:"mainDeck",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd914f13066-l309u-s5bk7-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["6","U","U"],pageNamePt:"Revirar o Tempo",enrichment:{name:"Dig Through Time",typeLine:"Instant",colorIdentity:["U"],cmc:8,layout:"normal",legalInCommander:!0,scryfallId:"020939d6-72f0-4aa0-9ac2-d16cc896cd7f",imageUrl:"https://cards.scryfall.io/normal/front/0/2/020939d6-72f0-4aa0-9ac2-d16cc896cd7f.jpg?1783903792",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-67",name:"Sol Ring",quantity:1,zone:"mainDeck",pageLowestPrice:7.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90e060f84-sencv-to1e9-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["1"],pageNamePt:"Anel Solar",enrichment:{name:"Sol Ring",typeLine:"Artifact",colorIdentity:[],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"91fdb56b-54d5-4272-8319-505ff987fe9b",imageUrl:"https://cards.scryfall.io/normal/front/9/1/91fdb56b-54d5-4272-8319-505ff987fe9b.jpg?1783903215",producedMana:["C"]},enrichmentStatus:"ok"},{id:"demo-card-68",name:"Swiftfoot Boots",quantity:1,zone:"mainDeck",pageLowestPrice:11.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b128467b04-qug4s-1u5do-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2"],pageNamePt:"Botas P\xE9-ligeiro",enrichment:{name:"Swiftfoot Boots",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"03f7e9fc-8e59-45c1-90fc-1d04d929b292",imageUrl:"https://cards.scryfall.io/normal/front/0/3/03f7e9fc-8e59-45c1-90fc-1d04d929b292.jpg?1785759388",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-69",name:"Lightning Greaves",quantity:1,zone:"mainDeck",pageLowestPrice:24.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1273828fb-g2zxj-6ln8s-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2"],pageNamePt:"Grevas Faiscantes",enrichment:{name:"Lightning Greaves",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b61634ae-05be-4b56-8ebb-9d4ade902e42",imageUrl:"https://cards.scryfall.io/normal/front/b/6/b61634ae-05be-4b56-8ebb-9d4ade902e42.jpg?1783903217",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-70",name:"Arcane Signet",quantity:1,zone:"mainDeck",pageLowestPrice:4.15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90dea71cc-zfsq6-2lsrw-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["2"],pageNamePt:"Sinete Arcano",enrichment:{name:"Arcane Signet",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"1cad1bd2-7c56-4ce0-99a6-b2a49c1288dd",imageUrl:"https://cards.scryfall.io/normal/front/1/c/1cad1bd2-7c56-4ce0-99a6-b2a49c1288dd.jpg?1783903222",producedMana:["B","G","R","U","W"]},enrichmentStatus:"ok"},{id:"demo-card-71",name:"Umbral Mantle",quantity:1,zone:"mainDeck",pageLowestPrice:36.79,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/186/5f424339d123d-3o9md4-r6cyk9-eda80a3d5b344bc40f3bc04f65b7a357.jpg",pageManaCostSymbols:["3"],pageNamePt:"Manto Umbral",enrichment:{name:"Umbral Mantle",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"10e35711-aec9-4024-a2a6-9efff8c71df2",imageUrl:"https://cards.scryfall.io/normal/front/1/0/10e35711-aec9-4024-a2a6-9efff8c71df2.jpg?1783942708",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-72",name:"Wirewood Lodge",quantity:1,zone:"mainDeck",pageLowestPrice:15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/205/5f424345c959f-c06b39-6bl8fz-6faa8040da20ef399b63a72d0e4ab575.jpg",pageNamePt:"Cabana de Wirewood",enrichment:{name:"Wirewood Lodge",typeLine:"Land",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"15a92571-1409-40c3-84c3-da01d6f1b104",imageUrl:"https://cards.scryfall.io/normal/front/1/5/15a92571-1409-40c3-84c3-da01d6f1b104.jpg?1783938770",producedMana:["C"]},enrichmentStatus:"ok"},{id:"demo-card-73",name:"Path of Ancestry",quantity:1,zone:"mainDeck",pageLowestPrice:.48,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1362955f3-kbwmc-hl2wv-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Caminho da Ascend\xEAncia",enrichment:{name:"Path of Ancestry",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"b1aaa7b0-1cac-4a92-b880-7ef1ac00618f",imageUrl:"https://cards.scryfall.io/normal/front/b/1/b1aaa7b0-1cac-4a92-b880-7ef1ac00618f.jpg?1785759407",producedMana:["B","G","R","U","W"]},enrichmentStatus:"ok"},{id:"demo-card-74",name:"Woodland Cemetery",quantity:1,zone:"mainDeck",pageLowestPrice:4.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92dece4c0-3wv0a-lfc7u-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Cemit\xE9rio da Floresta",enrichment:{name:"Woodland Cemetery",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"4d6f6c96-f813-4864-b4e1-b2a0aa8be1e8",imageUrl:"https://cards.scryfall.io/normal/front/4/d/4d6f6c96-f813-4864-b4e1-b2a0aa8be1e8.jpg?1783903713",producedMana:["B","G"]},enrichmentStatus:"ok"},{id:"demo-card-75",name:"Yavimaya Coast",quantity:1,zone:"mainDeck",pageLowestPrice:3.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92e070809-6jy71-rz7kp-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Costa de Yavimaya",enrichment:{name:"Yavimaya Coast",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"f4c1500b-1f4c-4d33-810c-25e3bb0a4666",imageUrl:"https://cards.scryfall.io/normal/front/f/4/f4c1500b-1f4c-4d33-810c-25e3bb0a4666.jpg?1783903712",producedMana:["C","G","U"]},enrichmentStatus:"ok"},{id:"demo-card-76",name:"Elven Passage",quantity:1,zone:"mainDeck",pageLowestPrice:8.45,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6a4db14f602-olw7t-sv758-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageNamePt:"Elven Passage",enrichment:{name:"Elven Passage",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"dd1fd2ab-2565-4798-a832-fc849df82f74",imageUrl:"https://cards.scryfall.io/normal/front/d/d/dd1fd2ab-2565-4798-a832-fc849df82f74.jpg?1785323319",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-77",name:"Elvenking's Halls",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6a4db2ceca0-es14d-peqbd-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageNamePt:"Elvenking's Halls",enrichment:{name:"Elvenking's Halls",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"cd477096-41b1-4907-9cb3-852cb22c9ba2",imageUrl:"https://cards.scryfall.io/normal/front/c/d/cd477096-41b1-4907-9cb3-852cb22c9ba2.jpg?1785323590",producedMana:["G","U"]},enrichmentStatus:"ok"},{id:"demo-card-78",name:"Forest",quantity:6,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f4244313d7fe-tbduo7-zfwcpv-cee631121c2ec9232f3a2f028ad5c89b.jpg",pageNamePt:"Floresta",enrichment:{name:"Forest",typeLine:"Basic Land \u2014 Forest",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"dce15387-4114-4b3e-91aa-5b42b45c44ac",imageUrl:"https://cards.scryfall.io/normal/front/d/c/dce15387-4114-4b3e-91aa-5b42b45c44ac.jpg?1785981675",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-79",name:"Island",quantity:5,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f424431e5c5b-5xrhej-hu0a89-5b69b9cb83065d403869739ae7f0995e.jpg",pageNamePt:"Ilha",enrichment:{name:"Island",typeLine:"Basic Land \u2014 Island",colorIdentity:["U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"f3cc07cd-cc79-4745-b0b7-eade60175cc3",imageUrl:"https://cards.scryfall.io/normal/front/f/3/f3cc07cd-cc79-4745-b0b7-eade60175cc3.jpg?1785981645",producedMana:["U"]},enrichmentStatus:"ok"},{id:"demo-card-80",name:"Tangled Islet",quantity:1,zone:"mainDeck",pageLowestPrice:.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92c999a0a-ur17g-01gcz-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Ilhota Emaranhada",enrichment:{name:"Tangled Islet",typeLine:"Land \u2014 Forest Island",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"bb1920f1-aab3-4066-8be9-029102886d03",imageUrl:"https://cards.scryfall.io/normal/front/b/b/bb1920f1-aab3-4066-8be9-029102886d03.jpg?1783903717",producedMana:["G","U"]},enrichmentStatus:"ok"},{id:"demo-card-81",name:"Vineglimmer Snarl",quantity:1,zone:"mainDeck",pageLowestPrice:1.54,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92d82bc0a-g40zm-0ugkh-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Liame da Luminovinha",enrichment:{name:"Vineglimmer Snarl",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"445bd162-b523-45f4-83d0-ffc702fc1fac",imageUrl:"https://cards.scryfall.io/normal/front/4/4/445bd162-b523-45f4-83d0-ffc702fc1fac.jpg?1783903715",producedMana:["G","U"]},enrichmentStatus:"ok"},{id:"demo-card-82",name:"Swamp",quantity:4,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f424436a658a-0okjn9-47a69p-b337e84de8752b27eda3a12363109e80.jpg",pageNamePt:"P\xE2ntano",enrichment:{name:"Swamp",typeLine:"Basic Land \u2014 Swamp",colorIdentity:["B"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"b7387103-1df1-4fd0-9e91-1544509792c7",imageUrl:"https://cards.scryfall.io/normal/front/b/7/b7387103-1df1-4fd0-9e91-1544509792c7.jpg?1785981659",producedMana:["B"]},enrichmentStatus:"ok"},{id:"demo-card-83",name:"Rogue's Passage",quantity:1,zone:"mainDeck",pageLowestPrice:1.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92b762dc2-jq4au-7jl3p-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Passagem do Ladino",enrichment:{name:"Rogue's Passage",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"4493b62b-f354-47ff-9dcf-cc6e29de77c6",imageUrl:"https://cards.scryfall.io/normal/front/4/4/4493b62b-f354-47ff-9dcf-cc6e29de77c6.jpg?1785497634",producedMana:["C"]},enrichmentStatus:"ok"},{id:"demo-card-84",name:"Hinterland Harbor",quantity:1,zone:"mainDeck",pageLowestPrice:3.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b135c63659-7h1ny-xhcqa-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Porto do Interior",enrichment:{name:"Hinterland Harbor",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"892451a1-5527-4857-84f8-62028d147489",imageUrl:"https://cards.scryfall.io/normal/front/8/9/892451a1-5527-4857-84f8-62028d147489.jpg?1783903199",producedMana:["G","U"]},enrichmentStatus:"ok"},{id:"demo-card-85",name:"Llanowar Wastes",quantity:1,zone:"mainDeck",pageLowestPrice:6.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd929bbb94b-a4dil-ofsw3-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Regi\xF5es Agrestes de Llanowar",enrichment:{name:"Llanowar Wastes",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"266316d3-3bbc-4283-aab8-69629855909f",imageUrl:"https://cards.scryfall.io/normal/front/2/6/266316d3-3bbc-4283-aab8-69629855909f.jpg?1783903726",producedMana:["B","C","G"]},enrichmentStatus:"ok"},{id:"demo-card-86",name:"Temple of Mystery",quantity:1,zone:"mainDeck",pageLowestPrice:.47,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92ce8451f-x25ms-6qwf5-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Templo do Mist\xE9rio",enrichment:{name:"Temple of Mystery",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"258077cf-edef-40fe-ab46-03c965ebe990",imageUrl:"https://cards.scryfall.io/normal/front/2/5/258077cf-edef-40fe-ab46-03c965ebe990.jpg?1783903715",producedMana:["G","U"]},enrichmentStatus:"ok"},{id:"demo-card-87",name:"Evolving Wilds",quantity:1,zone:"mainDeck",pageLowestPrice:.06,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b134dd0286-9az3v-w5ybi-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Terras em Desenvolvimento",enrichment:{name:"Evolving Wilds",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"c0318a48-30e4-4ef7-be3d-5e561c5ce428",imageUrl:"https://cards.scryfall.io/normal/front/c/0/c0318a48-30e4-4ef7-be3d-5e561c5ce428.jpg?1783903203",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-88",name:"Command Tower",quantity:1,zone:"mainDeck",pageLowestPrice:1.57,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90e1ecee6-mqrtn-i3tse-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Torre de Comando",enrichment:{name:"Command Tower",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"0548fb60-c843-4f8f-a029-6f10efc63a41",imageUrl:"https://cards.scryfall.io/normal/front/0/5/0548fb60-c843-4f8f-a029-6f10efc63a41.jpg?1783903206",producedMana:["B","G","R","U","W"]},enrichmentStatus:"ok"},{id:"demo-card-89",name:"Analyze the Pollen",quantity:1,zone:"maybeboard",pageLowestPrice:2.52,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480392/65a6ec043713c-l2pxs-gwyih-c30f2eb234aa0038a1a2f2d3f9ea5c9c.jpg",pageManaCostSymbols:["G"],pageNamePt:"Analisar o P\xF3len",enrichment:{name:"Analyze the Pollen",typeLine:"Sorcery",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"5563967f-09fd-4ccf-8892-4dd0c2544c98",imageUrl:"https://cards.scryfall.io/normal/front/5/5/5563967f-09fd-4ccf-8892-4dd0c2544c98.jpg?1783912872",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-90",name:"Elves of Deep Shadow",quantity:1,zone:"maybeboard",pageLowestPrice:19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/225/5f424367c7f30-lytngh-aeksl5-87f5dbd386107733b6e9c28afac2fd25.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos das Sombras Profundas",enrichment:{name:"Elves of Deep Shadow",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["B","G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6040ba5e-7042-4095-9000-89bcb8ce1ea6",imageUrl:"https://cards.scryfall.io/normal/front/6/0/6040ba5e-7042-4095-9000-89bcb8ce1ea6.jpg?1783940403",producedMana:["B"]},enrichmentStatus:"ok"},{id:"demo-card-91",name:"Turn the Earth",quantity:1,zone:"maybeboard",pageLowestPrice:.3,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479864/61378f0a0d10b-v8o5g-7rsa5-14673340061378f0a0d14a.jpg",pageManaCostSymbols:["G"],pageNamePt:"Revirar a Terra",enrichment:{name:"Turn the Earth",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"34076a93-9e8f-45d4-a1d7-31f40210a5b6",imageUrl:"https://cards.scryfall.io/normal/front/3/4/34076a93-9e8f-45d4-a1d7-31f40210a5b6.jpg?1783925569",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-92",name:"Autumn's Veil",quantity:1,zone:"maybeboard",pageLowestPrice:2.7,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/230/5f42436b49df5-o2ftwz-8vg0li-82aa4b0af34c2313a562076992e50aa3.jpg",pageManaCostSymbols:["G"],pageNamePt:"V\xE9u do Outono",enrichment:{name:"Autumn's Veil",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"b911fee0-c30b-4d68-a9e2-61c40ece68b0",imageUrl:"https://cards.scryfall.io/normal/front/b/9/b911fee0-c30b-4d68-a9e2-61c40ece68b0.jpg?1783941063",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-93",name:"Auroral Procession",quantity:1,zone:"maybeboard",pageLowestPrice:.4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480677/67dc631e7718c-e3mgl-vid1f-a9023aa77338fee36e1df9aa24ccc360.jpg",pageManaCostSymbols:["G","U"],pageNamePt:"Auroral Procession",enrichment:{name:"Auroral Procession",typeLine:"Instant",colorIdentity:["G","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"672f94ad-65d6-4c7d-925d-165ef264626f",imageUrl:"https://cards.scryfall.io/normal/front/6/7/672f94ad-65d6-4c7d-925d-165ef264626f.jpg?1783907327",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-94",name:"Urborg Elf",quantity:1,zone:"maybeboard",pageLowestPrice:.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/209/5f42435d76b8d-g7sy0w-gwry02-8613985ec49eb8f757ae6439e879bb2a.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Elfo de Urborg",enrichment:{name:"Urborg Elf",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["B","G","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"1d8521bf-d026-4d26-831e-a2f253307c93",imageUrl:"https://cards.scryfall.io/normal/front/1/d/1d8521bf-d026-4d26-831e-a2f253307c93.jpg?1783945338",producedMana:["B","G","U"]},enrichmentStatus:"ok"},{id:"demo-card-95",name:"Marvin, Murderous Mimic",quantity:1,zone:"maybeboard",pageLowestPrice:18.95,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480556/66e0798cc0f0c-by5mx-wh481-09903de95ca8edf872f080cad8185917.jpg",pageManaCostSymbols:["2"],pageNamePt:"Marvin, Murderous Mimic",enrichment:{name:"Marvin, Murderous Mimic",typeLine:"Legendary Artifact Creature \u2014 Toy",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"66898970-b99b-48f2-9240-68c301c95500",imageUrl:"https://cards.scryfall.io/normal/front/6/6/66898970-b99b-48f2-9240-68c301c95500.jpg?1783909431",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-96",name:"Lively Dirge",quantity:1,zone:"maybeboard",pageLowestPrice:16.71,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480447/6605ba84c92b4-x2dsq-ikoyx-8b7348065e7b65eeacb807363ff9592c.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"N\xEAnia Animada",enrichment:{name:"Lively Dirge",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"0c35a0d3-12f7-46f3-a6b3-02a490d45ca0",imageUrl:"https://cards.scryfall.io/normal/front/0/c/0c35a0d3-12f7-46f3-a6b3-02a490d45ca0.jpg?1783911831",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-97",name:"Ripples of Undeath",quantity:1,zone:"maybeboard",pageLowestPrice:34.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/66563cc94ae74-pj6na-swgxa-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"Ondula\xE7\xF5es de Morte-Vida",enrichment:{name:"Ripples of Undeath",typeLine:"Enchantment",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"a201d1bc-e3fe-4f59-bd48-3683996ac308",imageUrl:"https://cards.scryfall.io/normal/front/a/2/a201d1bc-e3fe-4f59-bd48-3683996ac308.jpg?1783911276",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-98",name:"Likeness Looter",quantity:1,zone:"maybeboard",pageLowestPrice:9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480293/64dfb3635755b-oi3ef-2x0i9-60163185064dfb363575a6.jpg",pageManaCostSymbols:["U","B"],pageNamePt:"Saqueador de Semblantes",enrichment:{name:"Likeness Looter",typeLine:"Creature \u2014 Faerie Shapeshifter",colorIdentity:["B","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"2957472a-825e-4904-b7e8-62bef1cb432d",imageUrl:"https://cards.scryfall.io/normal/front/2/9/2957472a-825e-4904-b7e8-62bef1cb432d.jpg?1783915070",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-99",name:"Fauna Shaman",quantity:1,zone:"maybeboard",pageLowestPrice:13.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480040/63656666720b6-6nsm9-bv5at-105385685163656666720fa.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Xam\xE3 da Fauna",enrichment:{name:"Fauna Shaman",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b8b906eb-3223-474c-9b74-eda2c280f9c5",imageUrl:"https://cards.scryfall.io/normal/front/b/8/b8b906eb-3223-474c-9b74-eda2c280f9c5.jpg?1783920047",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-100",name:"Bridgeworks Battle",quantity:1,zone:"maybeboard",pageLowestPrice:3.95,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/6650e0e290066-b7v4m-l21n5-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Batalha na Ponte Suspensa",enrichment:{name:"Bridgeworks Battle // Tanglespan Bridgeworks",typeLine:"Sorcery // Land",colorIdentity:["G"],cmc:3,layout:"modal_dfc",legalInCommander:!0,scryfallId:"ebef3db0-2b58-4581-a79c-fbca9a059e63",imageUrl:"https://cards.scryfall.io/normal/front/e/b/ebef3db0-2b58-4581-a79c-fbca9a059e63.jpg?1783911228",producedMana:["G"]},enrichmentStatus:"ok"},{id:"demo-card-101",name:"Confounding Riddle",quantity:1,zone:"maybeboard",pageLowestPrice:.15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480326/653c004cb47c8-6mxya-91zwm-e3bebab5af4cf841773e957a08c286d6.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Charada Confusa",enrichment:{name:"Confounding Riddle",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"f2ae23db-c391-402c-9568-65447cada66e",imageUrl:"https://cards.scryfall.io/normal/front/f/2/f2ae23db-c391-402c-9568-65447cada66e.jpg?1783913798",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-102",name:"Thirst for Meaning",quantity:1,zone:"maybeboard",pageLowestPrice:.03,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480575/66e09c28c2f1b-6mvea-dojfr-ca65a4a3e1f73cfbe1a6ad85493969f1.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sede de Significado",enrichment:{name:"Thirst for Meaning",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"b91bd773-b36b-4a7a-a9e4-3a07cff90646",imageUrl:"https://cards.scryfall.io/normal/front/b/9/b91bd773-b36b-4a7a-a9e4-3a07cff90646.jpg?1783909622",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-103",name:"Dark Tutelage",quantity:1,zone:"maybeboard",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/230/5f42436b35eee-ym4etd-5u6plq-8613985ec49eb8f757ae6439e879bb2a.jpg",pageManaCostSymbols:["2","B"],pageNamePt:"Tutela Sombria",enrichment:{name:"Dark Tutelage",typeLine:"Enchantment",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9ec3dd9f-3969-4fd7-97f7-e9868eb19a64",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9ec3dd9f-3969-4fd7-97f7-e9868eb19a64.jpg?1783941817",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-104",name:"Silundi Vision",quantity:1,zone:"maybeboard",pageLowestPrice:4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479816/5f5657febce7f-l9whf-janc5-17443137605f5657febcec8.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Vis\xE3o de Silundi",enrichment:{name:"Silundi Vision // Silundi Isle",typeLine:"Instant // Land",colorIdentity:["U"],cmc:3,layout:"modal_dfc",legalInCommander:!0,scryfallId:"11568cdf-6148-494c-8b98-f5ca5797d775",imageUrl:"https://cards.scryfall.io/normal/front/1/1/11568cdf-6148-494c-8b98-f5ca5797d775.jpg?1783929393",producedMana:["U"]},enrichmentStatus:"ok"},{id:"demo-card-105",name:"Oakhame Adversary",quantity:1,zone:"maybeboard",pageLowestPrice:.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db21d9eefa-fq71c-r8ct3-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Advers\xE1rio de Carvalh\xE2ndia",enrichment:{name:"Oakhame Adversary",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"9fb4e77f-e189-4ad3-9fca-8da04289e396",imageUrl:"https://cards.scryfall.io/normal/front/9/f/9fb4e77f-e189-4ad3-9fca-8da04289e396.jpg?1783932606",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-106",name:"Gifts Ungiven",quantity:1,zone:"maybeboard",pageLowestPrice:20,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479945/62b1dfdcd6b95-4y1vu-q24yo-213157069562b1dfdcd6bde.jpg",pageManaCostSymbols:["3","U"],pageNamePt:"D\xE1diva Retirada",enrichment:{name:"Gifts Ungiven",typeLine:"Instant",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"cc950b6c-0346-4939-b36b-9f10a75f7a32",imageUrl:"https://cards.scryfall.io/normal/front/c/c/cc950b6c-0346-4939-b36b-9f10a75f7a32.jpg?1783921916",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-107",name:"Final Parting",quantity:1,zone:"maybeboard",pageLowestPrice:5.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480263/64bac362d6605-5ugzv-gurhi-134797155264bac362d664f.jpg",pageManaCostSymbols:["3","B","B"],pageNamePt:"Despedida Final",enrichment:{name:"Final Parting",typeLine:"Sorcery",colorIdentity:["B"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"94f24b7c-4952-4abc-aaba-22a529012468",imageUrl:"https://cards.scryfall.io/normal/front/9/4/94f24b7c-4952-4abc-aaba-22a529012468.jpg?1783915675",producedMana:[]},enrichmentStatus:"ok"},{id:"demo-card-108",name:"Izoni, Thousand-Eyed",quantity:1,zone:"maybeboard",pageLowestPrice:.48,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480483/665a046b70729-iyz5a-ldofe-2d207dccf740160b346964cd929616a2.jpg",pageManaCostSymbols:["2","B","B","G","G"],pageNamePt:"Izoni dos Mil Olhos",enrichment:{name:"Izoni, Thousand-Eyed",typeLine:"Legendary Creature \u2014 Elf Shaman",colorIdentity:["B","G"],cmc:6,layout:"normal",legalInCommander:!0,scryfallId:"75955b0e-12d6-40ba-aab5-b7b7e2bde121",imageUrl:"https://cards.scryfall.io/normal/front/7/5/75955b0e-12d6-40ba-aab5-b7b7e2bde121.jpg?1783934132",producedMana:[]},enrichmentStatus:"ok"}];function Jy(){return Xy.map(e=>{let t=rs(e.name);return{...e,pageImageUrl:t,enrichment:e.enrichment&&{...e.enrichment,imageUrl:t}}})}var Bw=600;function eb(){let[e,t]=(0,aa.useState)(()=>Jy()),a=Hy,[n,r]=(0,aa.useState)(),[l,o]=(0,aa.useState)(!1),[i,s]=(0,aa.useState)(),d=(0,aa.useRef)(0),c=(0,aa.useRef)();(0,aa.useEffect)(()=>()=>clearTimeout(c.current),[]);function u(){s(void 0)}function g(y,_){let k=Oy(e,y,_);if(k.error){r({zone:_,message:k.error});return}r(void 0),u(),t(k.cards)}function h(y,_){u(),t(k=>jy(k,y,_))}function b(y,_){u(),t(k=>By(k,y,_))}function v(y){u(),t(_=>Gy(_,y))}function w(y,_,k){u(),t(C=>Fy(C,y,_,k))}function f(){u(),t(y=>qy(y))}function m(y,_){d.current+=1;let k={id:`added-${Date.now()}-${d.current}`,name:y.nameSecondary??y.namePrimary,quantity:1,zone:"mainDeck",pageLowestPrice:void 0,pageImageUrl:void 0,pageManaCostSymbols:void 0,pageNamePt:void 0,enrichment:void 0,enrichmentStatus:"not-found"},C=pu(k.name);C.status==="ok"&&(k.enrichment=C.card,k.enrichmentStatus="ok",k.pageManaCostSymbols=C.card.manaCost);let S=Ay(e,k,_,a.singleton);return S.kind!=="added"?(r({zone:_,message:S.message}),S.kind):(u(),r(void 0),t(S.cards),S.kind)}function p(){s(void 0),o(!0),c.current=setTimeout(()=>{o(!1),s("Deck salvo (simula\xE7\xE3o)")},Bw)}return{cards:e,pageStatus:"ok",format:a,zoneError:n,saving:l,saveNotice:i,moveCard:g,setQuantity:h,setPrice:b,removeCard:v,reorderWithinGroup:w,clearCustomOrder:f,addCard:m,save:p}}var tb=L(j(),1);function Gw(e){return e==="comandante"||e==="comandanteParceiro"?"mainDeck":e}var Fw=["sideboard","maybeboard"];function ab(){let[e,t]=(0,tb.useState)(()=>new Set(Fw));function a(r){t(l=>{let o=new Set(l);return o.has(r)?o.delete(r):o.add(r),o})}function n(r){let l=Gw(r);t(o=>{if(!o.has(l))return o;let i=new Set(o);return i.delete(l),i})}return{collapsedZones:e,toggleZoneCollapsed:a,expandZoneOf:n}}var ee=L(z(),1);function nb(){let{cards:e,format:t,zoneError:a,moveCard:n,setQuantity:r,setPrice:l,removeCard:o,reorderWithinGroup:i,clearCustomOrder:s,addCard:d,saving:c,saveNotice:u,save:g}=eb(),h="en",[b,v]=(0,je.useState)("list"),[w,f]=(0,je.useState)("type"),[m,p]=(0,je.useState)("cmc"),[y,_]=(0,je.useState)(Xt),[k,C]=(0,je.useState)(),{collapsedZones:S,toggleZoneCollapsed:D,expandZoneOf:E}=ab(),[M,T]=(0,je.useState)(),q=(0,je.useCallback)(()=>T(void 0),[]),K=Mr(),[ft,at]=(0,je.useState)(),xe=(0,je.useCallback)(Z=>at(Z.id),[]),na=(0,je.useCallback)(()=>at(void 0),[]),Be=ft===void 0?void 0:e.find(Z=>Z.id===ft),te=Qf(),He=(0,je.useRef)(!1),ke=(0,je.useCallback)((Z,H,Nt)=>{He.current||T({card:Z,x:H,y:Nt})},[]),We=wh(e,t),ra=my(e,t,We),wa=(0,je.useRef)(null),Ke=hy({rootRef:wa,cards:e,filter:y,setFilter:_,expandZoneOf:E}),{budget:Tn,legality:Et}=We,ht=e.some(Z=>Z.customOrder!==void 0);function V(Z){He.current=!0,C(Z.active.data.current?.card)}function la(Z,H){n(Z,H),E(H)}function yt(Z){He.current=!1,C(void 0);let H=ch(Z,e,w,m,h,Gl(Z.active.rect?.current?.translated,Z.over?.rect,Qc(b)));H.kind==="move"?(la(H.cardId,H.toZone),H.place&&i(H.place.groupingAxis,H.place.groupKey,H.place.orderedCardIds)):H.kind==="reorder"&&i(H.groupingAxis,H.groupKey,H.orderedCardIds)}return(0,ee.jsxs)("div",{className:"lmde-tab",ref:wa,children:[(0,ee.jsxs)("header",{className:"lmde-tab__header",children:[(0,ee.jsx)("h1",{className:"lmde-tab__wordmark",children:"Deckbuilder Enhancer"}),(0,ee.jsx)("span",{className:"lmde-demo__badge",children:"Live Demo"})]}),(0,ee.jsxs)("div",{className:"lmde-deckbar",children:[(0,ee.jsxs)("div",{className:"lmde-deckbar__title",children:[(0,ee.jsx)("span",{className:"lmde-deckbar__name",children:"Deck de demonstra\xE7\xE3o"}),(0,ee.jsx)("span",{className:"lmde-deckbar__format",children:t.label})]}),(0,ee.jsxs)("div",{className:"lmde-deckbar__checks",children:[(0,ee.jsx)(_y,{budget:We.budget,value:We.value}),(0,ee.jsx)(fy,{check:ra,legality:Et,format:t,cards:e,nameLanguage:h,onShowCard:Ke})]}),(0,ee.jsx)(wy,{saving:c,savedMessage:u,title:"Simula salvar este deck (a demonstra\xE7\xE3o n\xE3o grava nada)",onSave:g})]}),(0,ee.jsxs)("div",{className:"lmde-tab__body",children:[(0,ee.jsx)(sy,{filter:y,onFilterChange:_,viewMode:b,onViewModeChange:v,groupingAxis:w,onGroupingAxisChange:f,sortAxis:m,onSortAxisChange:Z=>{ht&&s(),p(Z)},customOrder:ht,search:(0,ee.jsx)(Ty,{onAdd:(Z,H)=>{let Nt=d(Z,H);return Nt==="added"&&E(H),Nt},search:Yy,deckCards:e,lookupCards:Qy})}),(0,ee.jsxs)(qf,{sensors:te,collisionDetection:Hf,onDragStart:V,onDragEnd:yt,onDragCancel:()=>{He.current=!1,C(void 0)},children:[(0,ee.jsx)(Xh,{cards:e,zoneError:a,illegalCardIds:Et.illegalCardIds,isDeckOverBudget:Tn?.isOverCap??!1,viewMode:b,groupingAxis:w,sortAxis:m,sortNameLanguage:h,nameLanguage:h,filter:y,onFilterChange:_,collapsedZones:S,hasCommander:t.cardCountCap!==void 0,onToggleCollapse:D,onQuantityChange:r,onRemoveCard:o,onPriceChange:l,onCardContextMenu:ke,onCardTap:K?xe:void 0}),(0,ee.jsx)(Kf,{}),(0,ee.jsx)(Vf,{dropAnimation:null,children:k&&(b!=="list"?(0,ee.jsx)($i,{card:k,nameLanguage:h,variant:Xc(b),dragOverlay:!0,className:"lmde-drag-overlay"}):(0,ee.jsx)(qi,{card:k,nameLanguage:h,dragOverlay:!0,className:"lmde-drag-overlay"}))})]})]}),M&&(0,ee.jsx)(Lh,{card:M.card,x:M.x,y:M.y,nameLanguage:h,onMove:la,onRemove:o,onQuantityChange:r,onClose:q}),Be&&(0,ee.jsx)(ky,{card:Be,nameLanguage:h,onMove:la,onRemove:o,onQuantityChange:r,onClose:na})]})}var rb=`/*
  Design system for the Commander 500 deckbuilder.

  Concept: native to LigaMagic, branded LigaMagic Deckbuilder Enhancer (ligamagic-visual-identity).
  The deckbuilder renders on LigaMagic's own deck page and hands off to its
  editor to save, so it speaks the site's visual language: a white canvas,
  light gray surfaces and hairlines, near-black text, LigaMagic's orange as
  the primary accent, its green for positive status and its red for errors,
  in Open Sans. Only values are matched (colors, the font family name,
  radii, sizes); no LigaMagic stylesheet, logo or icon is used, and the
  header carries LigaMagic Deckbuilder Enhancer's own name and mark.

  Two signature elements carry over from the earlier "Night Ledger"
  identity: the ledger tape (budget, count and legality, now fused into the
  deck bar with the deck's name and the view controls) and a colored left-edge rail on every card carrying its
  color identity. Mana colors are now their own hues, decoupled from the
  status colors, so a red or green rail never reads as a warning.

  Contrast floor (tested by src/ui/contrast.test.ts): text 4.5:1 against
  every surface it sits on; large text and non-text marks 3:1. LigaMagic's
  exact orange (#ff5a00) is 3.13:1 against white, so it is used for the
  header bar, large text and non-text accents, and a darker shade of the
  same hue (--lmde-primary-strong) for small text and small-label buttons.
*/

:host,
:root,
* {
  box-sizing: border-box;
}

:host,
:root {
  --lmde-text: #212529;
  /* LigaMagic's #6c757d, darkened slightly so it holds 4.5:1 on --lmde-bg-raised. */
  --lmde-text-soft: #5f666d;
  --lmde-bg: #ffffff;
  --lmde-bg-raised: #f7f7f7;
  --lmde-bg-hover: #f0f0f0;
  --lmde-line: #dee2e6;
  /* Input and secondary-button borders, as on LigaMagic's own forms. */
  --lmde-line-strong: #ced4da;
  /* First-load placeholders (DeckSkeleton) and the shine that sweeps them. */
  --lmde-skeleton: #eceef0;
  --lmde-skeleton-shine: #f8f9fa;

  /* LigaMagic orange. --lmde-primary is the exact site color (header bar,
     focus rings, active indicators); --lmde-primary-strong and its hover
     carry small white labels at >=4.5:1. */
  --lmde-primary: #ff5a00;
  --lmde-primary-strong: #c74600;
  --lmde-primary-hover: #b84100;
  --lmde-focus-ring: 0 0 0 0.2rem rgba(255, 90, 0, 0.35);

  /* Status: LigaMagic's green and red. Text uses the darker green; the
     brighter green (LigaMagic's #22b14c, nudged darker to reach 3:1 on white) is for non-text fills such as gauge arcs and dots. Red is
     Bootstrap's darker danger shade so it holds 4.5:1 on --lmde-bg-raised. */
  --lmde-status-good: #137430;
  --lmde-status-good-fill: #1a9641;
  --lmde-status-bad: #c82333;
  --lmde-status-warn: #b07800;
  --lmde-status-good-soft: rgba(34, 177, 76, 0.12);
  --lmde-status-bad-soft: rgba(220, 53, 69, 0.1);

  /*
    Mana-identity colors for rails and the "Cor" chart, tuned for a white
    canvas and validated with the dataviz skill's palette validator in chart
    order (C, W, U, B, R, G, multicolor, lands): every hue >=3:1 against
    white, adjacent pairs >=15 \u0394E for normal vision and >=8 under color-
    vision deficiencies. Colorless is a deliberate gray (it means "no
    color"); the chart's text labels carry its identity.
  */
  --lmde-mana-c: #6c707a;
  --lmde-mana-w: #b2843a;
  --lmde-mana-u: #3383d8;
  --lmde-mana-b: #66417e;
  --lmde-mana-r: #c33b27;
  --lmde-mana-g: #16907f;
  --lmde-mana-gold: #9c8400;
  /* Terrenos (deck-analytics's dedicated land bucket). */
  --lmde-mana-land: #924a18;
  /* The mana curve split into permanents and spells (no color meaning). */
  --lmde-chart-permanent: #4a6178;
  --lmde-chart-spell: #c2571a;

  /* Card prices: near-black like LigaMagic's own price columns, so the
     orange stays reserved for actions and the over-budget red stands out. */
  --lmde-price: #212529;

  --lmde-radius: 0.25rem;
  --lmde-radius-card: 8px;
  --lmde-shadow-menu: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);

  /* LigaMagic's typeface. The page already loads it; @font-face rules from
     the document apply inside the shadow tree, so the extension never
     fetches it. The system stack is the fallback. */
  --lmde-font-body: "Open Sans", -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;

  /* Approximate rendered height of the sticky deck bar (.lmde-deckbar),
     used to offset the sticky side column so it clears the bar. */
  --lmde-bar-height: 64px;
  /* One height for every control in the deck bar and toolbar: search,
     filter, selects, toggles and "Salvar". */
  --lmde-control-height: 32px;

  color-scheme: light;
}

/* ---------- Card rows (deck-organizer / card-visual-view, List mode) ---------- */

.lmde-card {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  border-radius: 0;
  background: var(--lmde-bg);
  margin-bottom: 0;
  cursor: grab;
  border: none;
  border-bottom: 1px solid var(--lmde-bg-hover);
  font-size: 14px;
  /* Without these, a pointer-down-and-move on the row starts the browser's
     native text/drag selection instead of dnd-kit's drag gesture. A finger
     still scrolls the page from on top of a card (touch-action), and lifts
     it only after a long press (ui/dnd-sensors.ts), without the browser's
     own long-press callout. */
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  touch-action: manipulation;
}

.lmde-card:hover {
  background: var(--lmde-bg-raised);
}

/*
  Fully hidden rather than faded (zone-header-and-reorder-preview): the
  floating DragOverlay ghost is now the only visible representation of a
  card being carried, so the original doesn't linger as a second copy while
  its neighbors shift to open a gap at its current hover position. Kept in
  the layout (not display: none) so those neighbors' shift is measured
  against a stable set of item sizes.
*/
.lmde-card--dragging {
  opacity: 0;
  pointer-events: none;
}

/*
  The DragOverlay clone (deck-organizer's drag visual feedback): a
  semi-transparent card that follows the pointer, reading as "lifted" off
  the list via a slight scale-up and shadow, distinct from the dimmed
  in-place original (.lmde-card--dragging) it floats above.
*/
.lmde-drag-overlay {
  opacity: 0.85;
  cursor: grabbing;
  box-shadow: var(--lmde-shadow-menu);
  border: 1px solid var(--lmde-line);
  transform: scale(1.03);
}

/*
  The card's quantity, left of its name (Moxfield-style): plain text until
  the row is hovered or the field focused, when it shows as a box to type in.
*/
.lmde-qty {
  box-sizing: border-box;
  width: 2.4em;
  height: 24px;
  flex-shrink: 0;
  padding: 0 4px;
  border: 1px solid transparent;
  border-radius: var(--lmde-radius);
  background: transparent;
  color: var(--lmde-text);
  font-family: var(--lmde-font-body);
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  text-align: right;
  cursor: text;
  transition: border-color 0.1s ease, background 0.1s ease;
}

.lmde-qty--static {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  cursor: inherit;
}

.lmde-card:hover .lmde-qty:not(.lmde-qty--static),
.lmde-tile:hover .lmde-qty:not(.lmde-qty--static),
.lmde-qty:hover:not(.lmde-qty--static) {
  border-color: var(--lmde-line-strong);
  background: var(--lmde-bg);
}

.lmde-tab .lmde-qty:focus-visible,
.lmde-tab .lmde-qty:focus {
  outline: none;
  border-color: var(--lmde-primary);
  background: var(--lmde-bg);
  box-shadow: var(--lmde-focus-ring);
}

.lmde-card__name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
}

.lmde-mana-cost {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
}

.lmde-mana-cost__icon {
  width: 14px;
  height: 14px;
  border-radius: 50%;
}

/* Separates per-face cost groups (double-faced/split/adventure cards) \u2014 the
   same "//" LigaMagic's and Scryfall's own names for these cards already use. */
.lmde-mana-cost__divider {
  font-family: var(--lmde-font-body);
  font-variant-numeric: tabular-nums;
  font-size: 11px;
  color: var(--lmde-text-soft);
}

.lmde-card__price {
  font-family: var(--lmde-font-body);
  font-variant-numeric: tabular-nums;
  font-size: 13px;
  color: var(--lmde-price);
  cursor: pointer;
  flex-shrink: 0;
}

.lmde-price-input {
  font-family: var(--lmde-font-body);
  font-variant-numeric: tabular-nums;
  font-size: 13px;
  width: 4.6em;
  padding: 2px 4px;
  text-align: right;
  color: var(--lmde-text);
  background: var(--lmde-bg);
  border: 1px solid var(--lmde-line-strong);
  border-radius: var(--lmde-radius);
  cursor: text;
  flex-shrink: 0;
}

/*
  Every number input in the deck view (quantity stepper, price editor) uses
  its own +/- buttons or typing, not the browser's native spin arrows \u2014 those
  arrows also silently ate into each field's fixed width, which is why a
  basic land's 2-digit-or-more quantity used to clip.
*/
input[type="number"]::-webkit-outer-spin-button,
input[type="number"]::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type="number"] {
  -moz-appearance: textfield;
  appearance: textfield;
}

.lmde-card__price--unknown {
  color: var(--lmde-status-bad);
  font-style: italic;
}

.lmde-card__price--over-budget {
  color: var(--lmde-status-bad);
  font-weight: 600;
  text-decoration: underline;
  text-decoration-style: dotted;
  text-underline-offset: 2px;
}

.lmde-card__badge {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
}

.lmde-card__badge--illegal {
  background: var(--lmde-status-bad);
}

/*
  Card menu button "\u22EE" (deck-organizer): always visible on every row and
  tile, at the row's right end; it opens the same menu as a right-click. It
  stops pointerdown itself, so pressing it never starts a drag.
*/
.lmde-card__menu {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: var(--lmde-text-soft);
  font-size: 16px;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  transition: background 0.1s ease, color 0.1s ease;
}

.lmde-card__menu:hover,
.lmde-card__menu:focus-visible {
  background: var(--lmde-bg-hover);
  color: var(--lmde-text);
}

/*
  List-mode artwork hover preview (card-visual-view): a floating artwork
  card near the pointer, offset right and vertically centered on it so it
  never sits directly under the cursor. Reuses the tile art's own
  img/placeholder classes for a consistent look with Visual view.
*/
.lmde-hover-preview {
  position: fixed;
  width: 312px;
  height: 445px;
  transform: translate(16px, -50%);
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--lmde-line);
  background: var(--lmde-bg);
  box-shadow: var(--lmde-shadow-menu);
  pointer-events: none;
  z-index: 2000;
}

/* ---------- Visual view (card-visual-view) ---------- */

.lmde-tile {
  display: flex;
  flex-direction: column;
  width: 210px;
  border-radius: 8px;
  cursor: grab;
  /* See .lmde-card: scrolls under a finger, lifts on a long press. */
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  touch-action: manipulation;
}

/* See .lmde-card--dragging's comment \u2014 same reasoning, List/Visual parity. */
.lmde-tile--dragging {
  opacity: 0;
  pointer-events: none;
}

.lmde-tile__art {
  position: relative;
  width: 210px;
  height: 294px;
  border-radius: var(--lmde-radius-card);
  overflow: hidden;
  border: 1px solid var(--lmde-line);
  background: var(--lmde-bg-raised);
}

.lmde-tile__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.lmde-tile__placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 10px;
  font-size: 14px;
  color: var(--lmde-text-soft);
}

.lmde-tile__placeholder--unresolved {
  font-style: italic;
  color: var(--lmde-status-bad);
}

.lmde-tile__menu {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.92);
  color: var(--lmde-text);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  font-size: 16px;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  transition: background 0.1s ease, color 0.1s ease;
}

.lmde-tile__menu:hover,
.lmde-tile__menu:focus-visible {
  background: #ffffff;
}

.lmde-tile__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 2px 2px 0;
}

.lmde-tile__price {
  font-family: var(--lmde-font-body);
  font-variant-numeric: tabular-nums;
  font-size: 13px;
  color: var(--lmde-price);
  cursor: pointer;
}

.lmde-tile-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: 4px 2px;
}

/* ---------- Stacks and compact grid (Moxfield's views) ---------- */

/*
  The artwork of a stacked or compact card: a card's proportions (63:88)
  at the view's width, with no quantity or price footer below it.
*/
.lmde-tile--compact {
  --lmde-tile-w: 126px;
}

.lmde-tile--stack {
  --lmde-tile-w: 170px;
}

.lmde-tile--stack,
.lmde-tile--compact {
  width: var(--lmde-tile-w);
}

.lmde-tile--stack .lmde-tile__art,
.lmde-tile--compact .lmde-tile__art {
  width: var(--lmde-tile-w);
  height: calc(var(--lmde-tile-w) * 88 / 63);
}

.lmde-tile-grid--compact {
  gap: 6px;
}

/* Their quantity, on the artwork's top-left corner (the menu is top-right). */
.lmde-tile__qty-badge {
  position: absolute;
  top: 5px;
  left: 5px;
  z-index: 1;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(33, 37, 41, 0.85);
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
  pointer-events: none;
}

/* Illegal in the deck's format: a red frame (there is no row to mark). */
.lmde-tile--illegal .lmde-tile__art {
  border: 2px solid var(--lmde-status-bad);
}

.lmde-tile--stack .lmde-card__badge--illegal,
.lmde-tile--compact .lmde-card__badge--illegal {
  display: none;
}

/*
  Stacks: each group is a column whose cards overlap, so only each card's
  name bar shows, and the last card shows whole. The pointer on a card
  frames it, and the side column's preview shows it.
*/
.lmde-zone__dropzone--stacks {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 16px 14px;
}

.lmde-zone__dropzone--stacks .lmde-group {
  width: 170px;
}

.lmde-zone__dropzone--stacks .lmde-group__label {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.lmde-stack {
  /* The part of each card left in view: its name bar. */
  --lmde-stack-strip: 30px;
  display: flex;
  flex-direction: column;
  padding: 4px 0;
}

.lmde-stack > .lmde-tile + .lmde-tile {
  margin-top: calc(var(--lmde-stack-strip) - var(--lmde-tile-w) * 88 / 63);
}

.lmde-stack > .lmde-tile:hover .lmde-tile__art {
  box-shadow: 0 0 0 2px var(--lmde-primary);
}

/*
  A click on a stacked card brings it to the front, whole; a press anywhere
  else sends it back (DeckColumns). The pointer on a card only frames it and
  shows it in the side column's preview.
*/
.lmde-stack > .lmde-tile {
  position: relative;
}

.lmde-stack > .lmde-tile--pinned {
  z-index: 2;
}

.lmde-stack > .lmde-tile--pinned .lmde-tile__art {
  box-shadow: 0 0 0 2px var(--lmde-primary);
}

/* The quantity, on the name bar's left edge, half outside the card. A
   single copy's shows only on the card under the pointer or in front. */
.lmde-tile__qty-badge--side {
  top: 5px;
  left: -7px;
  min-width: 20px;
  padding: 1px 5px;
  border-radius: 5px;
  background: #212529;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.85);
  text-align: center;
  box-sizing: border-box;
}

.lmde-tile--stack .lmde-tile__qty-badge--single {
  display: none;
}

.lmde-tile--stack:hover .lmde-tile__qty-badge--single,
.lmde-tile--stack.lmde-tile--pinned .lmde-tile__qty-badge--single {
  display: block;
}

/* A card's "\u22EE" would cover the mana cost on its name bar: with a mouse it
   shows on the card under the pointer or in front (or focused); a touch
   screen keeps it. */
@media (hover: hover) {
  .lmde-tile--stack .lmde-tile__menu {
    opacity: 0;
  }

  .lmde-tile--stack:hover .lmde-tile__menu,
  .lmde-tile--stack.lmde-tile--pinned .lmde-tile__menu,
  .lmde-tile--stack .lmde-tile__menu:focus-visible {
    opacity: 1;
  }
}

/* ---------- Zones (deck-organizer) ---------- */

.lmde-zone {
  border-bottom: 1px solid var(--lmde-line);
}

/*
  Three fixed regions (zone-header-and-reorder-preview), the same in every
  zone regardless of which controls it has: title+count on the left, the
  name filter centered (empty track for zones without one), and the
  collapse toggle anchored to the right \u2014 via explicit grid-column
  assignment on each region below, not DOM order, so a zone with no filter
  still puts the toggle in exactly the same corner as one that has it.
*/
.lmde-zone__header {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 6px;
  padding: 10px 14px 8px;
  margin-bottom: 4px;
  border-bottom: 1px solid var(--lmde-line);
  font-family: var(--lmde-font-body);
  font-size: 16px;
  font-weight: 700;
  color: var(--lmde-text);
}

.lmde-zone__title {
  grid-column: 1;
  grid-row: 1;
  display: flex;
  align-items: baseline;
  gap: 6px;
  min-width: 0;
}

.lmde-zone__count {
  font-family: var(--lmde-font-body);
  font-variant-numeric: tabular-nums;
  font-size: 12px;
  color: var(--lmde-text-soft);
  font-weight: 400;
}

/*
  The whole header is the collapse toggle (a <button>): it reads as one
  control, with a faint hover tint, a pointer, and on the right a chevron
  in a ring that turns orange on hover.
*/
.lmde-zone__header--toggle {
  width: 100%;
  margin: 0 0 4px;
  border: none;
  border-bottom: 1px solid var(--lmde-line);
  background: transparent;
  text-align: left;
  cursor: pointer;
  transition: background 0.15s ease;
}

.lmde-zone__header--toggle:hover {
  background: var(--lmde-bg-raised);
}

.lmde-tab .lmde-zone__header--toggle:focus-visible {
  outline: none;
  box-shadow: inset var(--lmde-focus-ring);
}

.lmde-zone__toggle {
  grid-column: 3;
  grid-row: 1;
  justify-self: end;
  display: inline-flex;
  align-items: center;
  color: var(--lmde-text-soft);
}

.lmde-zone__chevron {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border: 1px solid var(--lmde-line-strong);
  border-radius: 50%;
  background: var(--lmde-bg);
  transition:
    border-color 0.15s ease,
    color 0.15s ease;
}

.lmde-zone__chevron-icon {
  transition: transform 0.2s ease;
}

.lmde-zone__chevron-icon--collapsed {
  transform: rotate(-90deg);
}

.lmde-zone__header--toggle:hover .lmde-zone__toggle,
.lmde-zone__header--toggle:focus-visible .lmde-zone__toggle {
  color: var(--lmde-primary-strong);
}

.lmde-zone__header--toggle:hover .lmde-zone__chevron,
.lmde-zone__header--toggle:focus-visible .lmde-zone__chevron {
  border-color: var(--lmde-primary-strong);
}

/* Collapsed: just the header, without the rule that separates it from cards. */
.lmde-zone--collapsed .lmde-zone__header--toggle,
.lmde-zone--collapsed > .lmde-zone__header {
  margin-bottom: 0;
  border-bottom-color: transparent;
}

/* A card dragged over a collapsed zone: the whole card lights up, as a drop there moves the card in. */
.lmde-zone--drop-active .lmde-zone__header--toggle {
  background: rgba(255, 90, 0, 0.08);
}

.lmde-tab__deck-list .lmde-zone--drop-active {
  border-color: var(--lmde-primary);
}

.lmde-zone__dropzone {
  min-height: 28px;
  padding: 0 8px 8px;
  border-radius: var(--lmde-radius);
  transition: background 0.15s ease;
}

.lmde-zone__dropzone--active {
  background: rgba(255, 90, 0, 0.08);
}

/* Shown inside an open zone that holds no cards. */
.lmde-zone__empty {
  column-span: all;
  margin: 4px 0 0;
  padding: 16px 12px;
  border: 1px dashed var(--lmde-line-strong);
  border-radius: var(--lmde-radius);
  color: var(--lmde-text-soft);
  font-size: 13px;
  text-align: center;
}

.lmde-zone__empty-hint {
  display: block;
  margin-top: 2px;
  font-size: 12px;
  opacity: 0.8;
}

/*
  List view (Moxfield-style): the groups flow through as many ~300px
  columns as the card is wide, balanced, so the whole width is used. A
  long group continues into the next column rather than leaving the rest
  of the card empty; a group title never ends a column, and a row is never
  split.
*/
.lmde-zone__dropzone--columns {
  column-width: 300px;
  column-gap: 24px;
  column-fill: balance;
}

.lmde-zone__dropzone--columns .lmde-group {
  margin-bottom: 12px;
}

.lmde-zone__dropzone--columns .lmde-group__label {
  break-after: avoid-column;
  break-inside: avoid-column;
}

.lmde-zone__dropzone--columns .lmde-card {
  break-inside: avoid-column;
}

/* Comandante or Comandante Parceiro as a group inside Main Deck: its own drop target. */
.lmde-group--lead {
  border-radius: var(--lmde-radius);
  transition: background 0.15s ease;
}

/* An empty Comandante slot in a commander format. */
.lmde-group__empty {
  margin: 4px 0 8px;
  padding: 10px 12px;
  border: 1px dashed var(--lmde-line-strong);
  border-radius: var(--lmde-radius);
  color: var(--lmde-text-soft);
  font-size: 13px;
  text-align: center;
}

.lmde-group--active {
  background: rgba(255, 90, 0, 0.08);
}

/* Mid-drag, the pointer is on a card of another group in the dragged card's
   own zone: a drop there changes nothing (a card's group comes from the
   card), so the group is greyed with a note beside its title. */
.lmde-group--blocked {
  background: var(--lmde-bg-raised);
  outline: 1px dashed var(--lmde-line-strong);
  outline-offset: -1px;
}

.lmde-group--blocked .lmde-group__cards,
.lmde-group--blocked .lmde-tile-grid {
  opacity: 0.55;
}

/* The slot a card from another zone opens in its own group there, where
   the drop will put it: the same empty space a reorder within a group
   leaves, one row (or one tile) tall. */
/*
  Where a card dragged in from another zone will land: an orange line on the
  edge of the card under the pointer (above or below a row, left or right
  of a tile). Drawn over the card, without moving anything, so the card
  stays under the pointer.
*/
.lmde-insert-mark {
  position: relative;
}

.lmde-insert-mark::before {
  content: "";
  position: absolute;
  z-index: 2;
  border-radius: 2px;
  background: var(--lmde-primary);
  pointer-events: none;
}

.lmde-card.lmde-insert-mark::before {
  left: 0;
  right: 0;
  height: 3px;
}

.lmde-card.lmde-insert-mark--before::before {
  top: -2px;
}

.lmde-card.lmde-insert-mark--after::before {
  bottom: -2px;
}

.lmde-tile.lmde-insert-mark::before {
  top: 0;
  bottom: 0;
  width: 3px;
}

.lmde-tile.lmde-insert-mark--before::before {
  left: -6px;
}

.lmde-tile.lmde-insert-mark--after::before {
  right: -6px;
}

/* In a stack, a line across the column: above the card's name bar, or
   where the next card's name bar starts (under the last card, below it). */
.lmde-stack > .lmde-tile.lmde-insert-mark::before {
  left: 0;
  right: 0;
  width: auto;
  height: 3px;
  bottom: auto;
}

.lmde-stack > .lmde-tile.lmde-insert-mark--before::before {
  top: -3px;
}

.lmde-stack > .lmde-tile.lmde-insert-mark--after::before {
  top: calc(var(--lmde-stack-strip) - 1px);
}

.lmde-stack > .lmde-tile:last-child.lmde-insert-mark--after::before {
  top: auto;
  bottom: -4px;
}

.lmde-group__hint {
  margin-left: 8px;
  font-size: 12px;
  font-weight: 400;
  color: var(--lmde-text-soft);
}

.lmde-zone__dropzone--visual .lmde-group {
  margin-bottom: 8px;
}

.lmde-zone__error {
  margin: 0 14px 8px;
  padding: 6px 8px;
  border-radius: var(--lmde-radius);
  background: var(--lmde-status-bad-soft);
  color: var(--lmde-status-bad);
  font-size: 12px;
}

/* A group's title, with a rule below it as on Moxfield. */
.lmde-group__label {
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-size: 14px;
  font-weight: 700;
  color: var(--lmde-text);
  padding: 8px 8px 4px;
  border-bottom: 1px solid var(--lmde-line-strong);
}

.lmde-group__count {
  font-family: var(--lmde-font-body);
  font-variant-numeric: tabular-nums;
  font-size: 11px;
  font-weight: 400;
  color: var(--lmde-text-soft);
}

/* ---------- Charts (deck-analytics) ---------- */

/* One card under the preview: Curva, Cores and Tipos behind tabs, one at a
   time, so the side column still fits beside the deck list. The tooltip is
   positioned against this card. */
.lmde-charts {
  position: relative;
  border: 1px solid var(--lmde-line);
  border-radius: var(--lmde-radius-card);
  background: var(--lmde-bg);
  padding: 4px 12px 10px;
}

.lmde-charts__tabs {
  display: flex;
  gap: 4px;
  border-bottom: 1px solid var(--lmde-line);
  margin-bottom: 8px;
}

.lmde-charts__tab {
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  color: var(--lmde-text-soft);
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  margin-bottom: -1px;
  padding: 6px 6px 5px;
  cursor: pointer;
}

.lmde-charts__tab:hover {
  color: var(--lmde-text);
}

.lmde-charts__tab[aria-selected="true"] {
  color: var(--lmde-text);
  border-bottom-color: var(--lmde-primary-strong);
}

.lmde-charts__filter {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 8px;
  padding: 4px 4px 4px 8px;
  border-radius: var(--lmde-radius);
  background: var(--lmde-bg-hover);
  font-size: 12px;
  color: var(--lmde-text);
}

.lmde-charts__filter-clear {
  font: inherit;
  font-weight: 600;
  color: var(--lmde-primary-strong);
  background: none;
  border: none;
  padding: 2px 4px;
  cursor: pointer;
}

.lmde-chart__empty {
  font-size: 13px;
  color: var(--lmde-text-soft);
  font-style: italic;
  margin: 4px 0;
}

.lmde-chart__summary,
.lmde-chart__note {
  margin: 0 0 6px;
  font-size: 12px;
  color: var(--lmde-text-soft);
}

.lmde-chart__summary strong {
  color: var(--lmde-text);
}

.lmde-chart__note {
  margin: 6px 0 0;
  font-style: italic;
}

/* Cor | Permanente/m\xE1gica: a small segmented switch. */
.lmde-chart__switch {
  display: inline-flex;
  margin-bottom: 6px;
  border: 1px solid var(--lmde-line);
  border-radius: var(--lmde-radius);
  overflow: hidden;
}

.lmde-chart__switch button {
  font: inherit;
  font-size: 11px;
  color: var(--lmde-text-soft);
  background: var(--lmde-bg);
  border: none;
  padding: 2px 8px;
  cursor: pointer;
}

.lmde-chart__switch button + button {
  border-left: 1px solid var(--lmde-line);
}

.lmde-chart__switch button[aria-checked="true"] {
  background: var(--lmde-bg-hover);
  color: var(--lmde-text);
  font-weight: 600;
}

/* A segment of a stacked bar. The stacks set their segments 1px apart, so
   they don't read by color alone. */
.lmde-chart-seg {
  display: block;
  flex: none;
}

/* The mana curve: a column per mana value, stacked bottom-up. */
.lmde-curve {
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr));
  gap: 3px;
  border-bottom: 1px solid var(--lmde-line);
}

.lmde-curve__col,
.lmde-hbars__row,
.lmde-balance__bar {
  font: inherit;
  color: inherit;
  background: none;
  border: none;
  border-radius: var(--lmde-radius);
  padding: 0;
  cursor: pointer;
}

.lmde-curve__col {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  min-width: 0;
}

.lmde-curve__col:hover,
.lmde-hbars__row:hover,
.lmde-balance__bar:hover,
.lmde-curve__col[aria-pressed="true"],
.lmde-hbars__row[aria-pressed="true"],
.lmde-balance__bar[aria-pressed="true"] {
  background: var(--lmde-bg-hover);
}

.lmde-curve__col[aria-pressed="true"],
.lmde-hbars__row[aria-pressed="true"],
.lmde-balance__bar[aria-pressed="true"] {
  box-shadow: inset 0 0 0 1.5px var(--lmde-primary-strong);
}

.lmde-curve__col:focus-visible,
.lmde-hbars__row:focus-visible,
.lmde-balance__bar:focus-visible {
  outline: 2px solid var(--lmde-primary-strong);
  outline-offset: 1px;
}

.lmde-curve__plot {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
  height: 92px;
  padding: 0 2px;
}

.lmde-curve__count {
  font-size: 11px;
  line-height: 14px;
  font-variant-numeric: tabular-nums;
  color: var(--lmde-text-soft);
}

.lmde-curve__stack {
  display: flex;
  flex-direction: column-reverse;
  gap: 1px;
  width: 100%;
  max-height: calc(100% - 14px);
  border-radius: 2px 2px 0 0;
  overflow: hidden;
}

.lmde-curve__label {
  font-size: 11px;
  line-height: 16px;
  text-align: center;
  color: var(--lmde-text-soft);
  font-variant-numeric: tabular-nums;
}

/* Horizontal bars: the types, and the color balance's bars. */
.lmde-hbars,
.lmde-balance {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.lmde-hbars__row,
.lmde-balance__bar {
  display: grid;
  width: 100%;
  grid-template-columns: 78px minmax(0, 1fr) 30px;
  align-items: center;
  gap: 6px;
  padding: 2px 2px;
  text-align: left;
}

.lmde-hbars__label {
  font-size: 11px;
  color: var(--lmde-text-soft);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.lmde-hbars__track {
  height: 10px;
  border-radius: 2px;
  background: var(--lmde-bg-hover);
  overflow: hidden;
}

.lmde-hbars__stack {
  display: flex;
  gap: 1px;
  height: 100%;
  min-width: 2px;
}

.lmde-hbars__count {
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  color: var(--lmde-text-soft);
  text-align: right;
}

/* The color balance: a line per color, its share of the cost symbols
   (solid) over its share of the mana sources (striped). */
.lmde-balance {
  gap: 3px;
}

.lmde-balance__row {
  display: grid;
  grid-template-columns: 76px minmax(0, 1fr);
  align-items: center;
  gap: 4px;
}

.lmde-balance__color {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  font-size: 11px;
  font-weight: 600;
}

.lmde-balance__name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.lmde-balance__color .lmde-mana-cost__icon {
  width: 14px;
  height: 14px;
}

.lmde-balance__bars {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.lmde-balance__bar {
  width: 100%;
  grid-template-columns: minmax(0, 1fr) 30px;
  padding: 1px 2px;
}

.lmde-balance__bar .lmde-hbars__track {
  height: 8px;
}

.lmde-balance__fill {
  display: block;
  height: 100%;
  min-width: 2px;
  background: currentColor;
}

.lmde-balance__bar--sources .lmde-balance__fill,
.lmde-balance__swatch.lmde-balance__swatch--sources {
  background: repeating-linear-gradient(-45deg, currentColor 0 2px, transparent 2px 4px);
  box-shadow: inset 0 0 0 1px currentColor;
}

.lmde-balance__key {
  display: flex;
  gap: 10px;
}

.lmde-balance__key > span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.lmde-balance__swatch {
  display: inline-block;
  width: 14px;
  height: 8px;
  color: var(--lmde-text-soft);
  background: currentColor;
}

/* The legend: a button per series, to hide or show it. */
.lmde-chart-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 4px;
  margin-top: 6px;
}

.lmde-chart-legend__item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font: inherit;
  font-size: 11px;
  color: var(--lmde-text);
  background: none;
  border: 1px solid transparent;
  border-radius: var(--lmde-radius);
  padding: 1px 4px;
  cursor: pointer;
}

.lmde-chart-legend__item:hover {
  border-color: var(--lmde-line);
}

.lmde-chart-legend__item[aria-pressed="false"] {
  color: var(--lmde-text-soft);
  text-decoration: line-through;
}

.lmde-chart-legend__swatch,
.lmde-chart-tip__swatch {
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 2px;
  flex: none;
}

.lmde-chart-legend__item[aria-pressed="false"] .lmde-chart-legend__swatch {
  background: none !important;
  box-shadow: inset 0 0 0 1px var(--lmde-text-soft);
}

/* The tooltip: count, share and cards of the bar or segment shown. */
.lmde-chart-tip {
  position: absolute;
  z-index: 5;
  width: max-content;
  max-width: 220px;
  padding: 6px 8px;
  border: 1px solid var(--lmde-line);
  border-radius: var(--lmde-radius);
  background: var(--lmde-bg);
  box-shadow: var(--lmde-shadow-menu);
  font-size: 12px;
  color: var(--lmde-text);
  pointer-events: none;
}

.lmde-chart-tip__title {
  font-weight: 700;
}

.lmde-chart-tip__summary,
.lmde-chart-tip__hint,
.lmde-chart-tip__more {
  color: var(--lmde-text-soft);
}

.lmde-chart-tip__lines,
.lmde-chart-tip__cards {
  list-style: none;
  margin: 4px 0 0;
  padding: 0;
}

.lmde-chart-tip__lines {
  display: flex;
  flex-wrap: wrap;
  gap: 0 8px;
}

.lmde-chart-tip__lines li {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}

.lmde-chart-tip__cards li {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.lmde-chart-tip__hint {
  margin-top: 4px;
  font-size: 11px;
  font-style: italic;
}

/* The deck filter's "Gr\xE1fico" category: the chart part clicked, removable. */
.lmde-filter__chart {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 13px;
}

.lmde-filter__chart-clear {
  font: inherit;
  color: var(--lmde-text-soft);
  background: none;
  border: 1px solid var(--lmde-line);
  border-radius: var(--lmde-radius);
  width: 26px;
  height: 26px;
  cursor: pointer;
}

.lmde-filter__chart-clear:hover {
  background: var(--lmde-bg-hover);
}

/* ==========================================================================
   Full-tab view (deck-tab-view). The only surface this design system still
   serves \u2014 the floating in-page overlay it originally also styled was
   removed by a prior change (content-script.ts mounts no UI); there is no
   compact/overlay variant to maintain here anymore.
   ========================================================================== */

.lmde-tab {
  min-height: 100vh;
  /* Room for "Ver p\xE1gina original" in the bottom-right corner, so the
     deck's last rows aren't under it. */
  padding-bottom: 72px;
  font-family: var(--lmde-font-body);
  font-size: 14px;
  line-height: 1.5;
  color: var(--lmde-text);
  background: var(--lmde-bg);
}

/* Controls never pick up a UA font; focus looks like LigaMagic's inputs. */
.lmde-tab button,
.lmde-tab input,
.lmde-tab select {
  font-family: var(--lmde-font-body);
}

.lmde-tab input:focus,
.lmde-tab select:focus,
.lmde-tab button:focus-visible {
  outline: none;
  border-color: var(--lmde-primary);
  box-shadow: var(--lmde-focus-ring);
}

.lmde-tab__header {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  padding: 10px 24px;
  background: var(--lmde-primary);
  color: #ffffff;
}

/* On the orange bar the focus ring needs a white edge to show. */
.lmde-tab__header input:focus,
.lmde-tab__header select:focus,
.lmde-tab__header button:focus-visible {
  border-color: #ffffff;
  box-shadow: 0 0 0 0.2rem rgba(255, 255, 255, 0.6);
}

/* The header's title (h1): white bold, large text (>=18.66px bold, so 3:1
   on --lmde-primary is enough). */
.lmde-tab__wordmark {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: #ffffff;
  white-space: nowrap;
}

.lmde-tab__title {
  font-family: var(--lmde-font-body);
  font-size: 21px;
  font-weight: 700;
  margin: 0;
  letter-spacing: -0.01em;
}

/* Standard sr-only clip pattern: stays in the accessibility tree (unlike
   display: none / visibility: hidden, which would remove it) but renders
   nothing visible. Used to keep an element's accessible name without
   showing its text on screen. */
.lmde-visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* The demo page's "Live Demo" badge (src/demo/DemoRoot.tsx). */
.lmde-demo__badge {
  margin-left: 4px;
  font-size: 12px;
  font-weight: 600;
  color: var(--lmde-primary-strong);
  background: var(--lmde-bg);
  border-radius: var(--lmde-radius);
  padding: 2px 8px;
}

/* The bottom-right corner (ligamagic-native-chrome): "Ver p\xE1gina original",
   in the spot of the page's "Deckbuilder Enhancer" button
   (content/open-button.ts), so the two read as one toggle; "Nova vers\xE3o"
   before it. Fixed inside the host's own stacking context, so LigaMagic's
   dialogs still open over it. */
.lmde-corner {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 30;
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--lmde-font-body);
}

/* "Nova vers\xE3o 0.2.0" (UpdateNotice), before "Ver p\xE1gina original": only for
   an install from GitHub, which doesn't update itself. A quiet outlined pill. */
.lmde-update {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--lmde-primary-strong);
  border-radius: 999px;
  background: var(--lmde-bg);
  white-space: nowrap;
}

.lmde-update__link {
  padding: 7px 4px 7px 14px;
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
  color: var(--lmde-primary-strong);
  text-decoration: none;
  border-radius: 999px 0 0 999px;
}

.lmde-update__link:hover {
  text-decoration: underline;
}

.lmde-update__dismiss {
  font: inherit;
  font-size: 12px;
  line-height: 1;
  color: var(--lmde-text-soft);
  background: none;
  border: 0;
  border-radius: 0 999px 999px 0;
  padding: 7px 12px 7px 6px;
  cursor: pointer;
}

.lmde-update__dismiss:hover {
  color: var(--lmde-text);
}

.lmde-update__link:focus-visible,
.lmde-update__dismiss:focus-visible {
  outline: none;
  box-shadow: var(--lmde-focus-ring);
}

/* "Ver p\xE1gina original" (ShowOriginalButton): a round "\u2715" that widens on
   hover or focus to show its label. White on --lmde-primary-strong (4.88:1). */
.lmde-floating-action {
  display: inline-flex;
  align-items: center;
  height: 40px;
  padding: 0;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
  color: #ffffff;
  background: var(--lmde-primary-strong);
  border: 1px solid var(--lmde-primary-strong);
  border-radius: 999px;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
  transition: background 0.15s ease;
}

.lmde-floating-action__label {
  max-width: 0;
  overflow: hidden;
  white-space: nowrap;
  transition: max-width 0.2s ease, padding 0.2s ease;
}

.lmde-floating-action__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  font-size: 16px;
}

.lmde-floating-action:hover,
.lmde-floating-action:focus-visible {
  background: var(--lmde-primary-hover);
  border-color: var(--lmde-primary-hover);
}

.lmde-floating-action:hover .lmde-floating-action__label,
.lmde-floating-action:focus-visible .lmde-floating-action__label {
  max-width: 200px;
  padding-left: 16px;
}

.lmde-floating-action:focus-visible {
  outline: none;
  box-shadow: var(--lmde-focus-ring), 0 2px 8px rgba(0, 0, 0, 0.25);
}

@media (prefers-reduced-motion: reduce) {
  .lmde-floating-action__label {
    transition: none;
  }
}

/* Right-click menu on a card (CardContextMenu): move to another zone or
   remove. Above the hover preview (z-index 2000). */
.lmde-context-menu {
  position: fixed;
  z-index: 2100;
  min-width: 200px;
  max-width: 280px;
  padding: 4px 0;
  background: var(--lmde-bg);
  border: 1px solid var(--lmde-line);
  border-radius: var(--lmde-radius);
  box-shadow: var(--lmde-shadow-menu);
  font-size: 13px;
}

.lmde-context-menu__title {
  padding: 6px 12px 4px;
  font-size: 12px;
  font-weight: 700;
  color: var(--lmde-text-soft);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.lmde-context-menu__item {
  display: block;
  width: 100%;
  font: inherit;
  text-align: left;
  color: var(--lmde-text);
  background: none;
  border: 0;
  padding: 6px 12px;
  cursor: pointer;
}

.lmde-context-menu__item:disabled {
  color: var(--lmde-line-strong);
  cursor: default;
}

.lmde-context-menu__item:hover:not(:disabled),
.lmde-context-menu__item:focus-visible {
  outline: none;
  background: var(--lmde-bg-hover);
}

.lmde-context-menu__item--danger {
  color: var(--lmde-status-bad);
}

.lmde-context-menu__separator {
  height: 1px;
  margin: 4px 0;
  background: var(--lmde-line);
}

/* ---------- Card sheet (CardSheet): small screens ---------- */

/*
  Where the side preview is hidden (max-width: 900px), a tap on a card opens
  this sheet from the bottom of the screen: the card's image, its quantity
  and the same actions as its right-click menu, as large touch targets.
  Above the deck bar, the footer and the context menu.
*/
/* The modal <dialog> the sheet opens in (in the top layer): only a full-screen frame. */
.lmde-sheet-layer {
  position: fixed;
  inset: 0;
  z-index: 2200;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  overflow: hidden;
}

.lmde-sheet-layer::backdrop {
  background: transparent;
}

.lmde-sheet-backdrop {
  position: fixed;
  inset: 0;
  z-index: 2200;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  /* --lmde-sheet-shade fades the shade as the sheet is pulled down (use-swipe-to-close.ts). */
  background: rgba(33, 37, 41, calc(0.45 * var(--lmde-sheet-shade, 1)));
  overscroll-behavior: contain;
  animation: lmde-fade-in 0.15s ease-out;
  transition: background-color 0.18s ease-out;
}

.lmde-sheet {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 480px;
  max-height: calc(100% - 24px);
  background: var(--lmde-bg);
  border-radius: 14px 14px 0 0;
  box-shadow: 0 -4px 24px rgba(0, 0, 0, 0.18);
  font-family: var(--lmde-font-body);
  color: var(--lmde-text);
  animation: lmde-sheet-in 0.2s ease-out;
  /* Back up, or away, when a pull ends. */
  transition: transform 0.18s ease-out;
}

/* While a finger pulls it down, the sheet follows it at once. */
.lmde-sheet--pulling,
.lmde-sheet-backdrop:has(.lmde-sheet--pulling) {
  transition: none;
}

/* The grab handle: the sheet can be pulled down to close. */
.lmde-sheet__handle {
  flex: none;
  width: 36px;
  height: 4px;
  margin: 8px auto 0;
  border-radius: 2px;
  background: var(--lmde-line-strong);
}

.lmde-sheet__header {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 6px 12px 10px 16px;
  border-bottom: 1px solid var(--lmde-line);
}

.lmde-sheet__heading {
  flex: 1;
  min-width: 0;
}

.lmde-sheet__title {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
  line-height: 1.3;
  overflow-wrap: anywhere;
}

.lmde-sheet__subtitle {
  margin: 2px 0 0;
  font-size: 13px;
  color: var(--lmde-text-soft);
  overflow-wrap: anywhere;
}

.lmde-sheet__close {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  margin: -4px 0 0;
  border: 1px solid var(--lmde-line-strong);
  border-radius: 50%;
  background: var(--lmde-bg);
  color: var(--lmde-text-soft);
  cursor: pointer;
}

.lmde-sheet__close:hover {
  color: var(--lmde-primary-strong);
  border-color: var(--lmde-primary);
}

.lmde-sheet__body {
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 16px 16px calc(16px + env(safe-area-inset-bottom, 0px));
}

/* The card at a size its text can be read at, with its own corner radius. */
.lmde-sheet__art {
  width: min(72vw, 300px);
  aspect-ratio: 488 / 680;
  margin: 0 auto;
  border-radius: 4.75% / 3.5%;
  overflow: hidden;
  background: var(--lmde-bg-raised);
}

.lmde-sheet__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.lmde-sheet__placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 16px;
  border: 1px dashed var(--lmde-line-strong);
  border-radius: inherit;
  text-align: center;
  font-size: 14px;
  color: var(--lmde-text-soft);
}

.lmde-sheet__placeholder--unresolved {
  font-style: italic;
  color: var(--lmde-status-bad);
}

.lmde-sheet__meta {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 4px 10px;
  margin-top: 10px;
  font-size: 13px;
  color: var(--lmde-text-soft);
  text-align: center;
}

.lmde-sheet__quantity {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 16px;
  padding: 8px 0;
  border-top: 1px solid var(--lmde-line);
  border-bottom: 1px solid var(--lmde-line);
}

.lmde-sheet__quantity-label {
  font-size: 15px;
  font-weight: 600;
}

.lmde-stepper {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.lmde-stepper__button {
  width: 40px;
  height: 40px;
  border: 1px solid var(--lmde-line-strong);
  border-radius: var(--lmde-radius);
  background: var(--lmde-bg);
  color: var(--lmde-text);
  font: inherit;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
}

.lmde-stepper__button:hover:not(:disabled) {
  border-color: var(--lmde-primary);
  color: var(--lmde-primary-strong);
}

.lmde-stepper__button:disabled {
  color: var(--lmde-text-soft);
  opacity: 0.45;
  cursor: default;
}

.lmde-stepper__value {
  min-width: 36px;
  text-align: center;
  font-size: 17px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.lmde-sheet__actions {
  list-style: none;
  margin: 0;
  padding: 6px 0;
  border-bottom: 1px solid var(--lmde-line);
}

.lmde-sheet__actions:last-child {
  border-bottom: 0;
}

.lmde-sheet__action {
  display: block;
  width: 100%;
  min-height: 44px;
  padding: 10px 4px;
  border: 0;
  background: none;
  font: inherit;
  font-size: 15px;
  text-align: left;
  color: var(--lmde-text);
  cursor: pointer;
}

.lmde-sheet__action:hover:not(:disabled) {
  background: var(--lmde-bg-hover);
}

.lmde-sheet__action--danger {
  color: var(--lmde-status-bad);
}

.lmde-tab .lmde-sheet__close:focus-visible,
.lmde-tab .lmde-stepper__button:focus-visible,
.lmde-tab .lmde-sheet__action:focus-visible {
  outline: none;
  box-shadow: var(--lmde-focus-ring);
}

@keyframes lmde-fade-in {
  from {
    opacity: 0;
  }
}

@keyframes lmde-sheet-in {
  from {
    transform: translateY(24px);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .lmde-sheet-backdrop,
  .lmde-sheet {
    animation: none;
    transition: none;
  }
}

/* A tap on a card opens its sheet. */
@media (max-width: 900px) {
  .lmde-card,
  .lmde-tile {
    cursor: pointer;
  }

  /* The sheet has every action a stacked card's "\u22EE" would open, and the
     "\u22EE" would cover the card's name bar. */
  .lmde-tile--stack .lmde-tile__menu {
    display: none;
  }
}

/* "Salvar" (ligamagic-deck-save, SaveButton.tsx): a floppy-disk icon that
   spins while saving and turns green with a check once saved. */
.lmde-tab__save {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: var(--lmde-control-height);
  font: inherit;
  padding: 0;
  border-radius: var(--lmde-radius);
  border: 1px solid rgba(255, 255, 255, 0.7);
  background: var(--lmde-primary-strong);
  color: #ffffff;
  cursor: pointer;
  white-space: nowrap;
}

.lmde-tab__save:hover:not(:disabled) {
  background: var(--lmde-primary-hover);
}

.lmde-tab__save:focus-visible {
  outline: none;
  box-shadow: var(--lmde-focus-ring);
}

.lmde-deckbar .lmde-tab__save--saved,
.lmde-deckbar .lmde-tab__save--saved:hover:not(:disabled) {
  background: var(--lmde-status-good-fill);
  border-color: var(--lmde-status-good-fill);
}

.lmde-tab__save-spinner {
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, 0.45);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: lmde-spin 0.8s linear infinite;
}

@keyframes lmde-spin {
  to {
    transform: rotate(360deg);
  }
}

/* Disabled: a muted white chip rather than a faded orange one, so the
   label keeps its contrast. */
.lmde-tab__save:disabled {
  cursor: default;
  background: rgba(255, 255, 255, 0.85);
  border-color: transparent;
  color: var(--lmde-text-soft);
}

/* The deck bar (ligamagic-native-chrome): replaces the orange header inside
   the extension, since LigaMagic's own orange header now sits right above
   the deckbuilder. White, like LigaMagic's deck header: its "\u2630" menu, the
   deck's name in bold and the saved format below it, then the controls.
   The demo keeps the orange .lmde-tab__header, having no LigaMagic header. */
.lmde-deckbar {
  display: flex;
  align-items: center;
  gap: 16px;
  /* One line at any width: the deck's name gives way (ellipsis). */
  flex-wrap: nowrap;
  padding: 10px 24px;
  border-bottom: 1px solid var(--lmde-line);
  background: var(--lmde-bg);
  /* One bar for the deck and its numbers: it stays visible while the deck
     list (routinely ~90-100 rows) scrolls past. Opaque, so nothing shows
     through. */
  position: sticky;
  top: 0;
  z-index: 10;
}

.lmde-deckbar > * {
  flex-shrink: 0;
}

.lmde-deckbar__title {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1 1 auto;
}

.lmde-deckbar__name {
  font-size: 18px;
  font-weight: 700;
  line-height: 1.25;
  color: var(--lmde-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.lmde-deckbar__format {
  font-size: 12px;
  font-weight: 600;
  color: var(--lmde-text-soft);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* On the white bar, fields get a border instead of sitting on orange. */
.lmde-toolbar .lmde-search__input {
  border: 1px solid var(--lmde-line-strong);
}

.lmde-deckbar .lmde-tab__save {
  border-color: var(--lmde-primary-strong);
}

/* "Salvar" stays orange while it saves; the spinner says it is busy. */
.lmde-deckbar .lmde-tab__save:disabled {
  background: var(--lmde-primary-strong);
  border-color: var(--lmde-primary-strong);
  color: #ffffff;
}

/* LigaMagic's deck menu, mirrored (DeckMenu.tsx). */
.lmde-deck-menu {
  position: relative;
  flex-shrink: 0;
}

.lmde-deck-menu__button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: var(--lmde-radius);
  background: none;
  color: var(--lmde-text-soft);
  cursor: pointer;
}

.lmde-deck-menu__button:hover,
.lmde-deck-menu__button[aria-expanded="true"] {
  background: var(--lmde-bg-hover);
  color: var(--lmde-text);
}

.lmde-deck-menu__list {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  z-index: 30;
  min-width: 240px;
  padding: 0;
  background: var(--lmde-bg-raised);
  border: 1px solid var(--lmde-line);
  border-radius: var(--lmde-radius);
  box-shadow: var(--lmde-shadow-menu);
}

.lmde-deck-menu__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  text-align: left;
  color: var(--lmde-text);
  background: none;
  border: 0;
  border-bottom: 1px solid var(--lmde-line);
  padding: 9px 14px;
  cursor: pointer;
}

.lmde-deck-menu__item:hover,
.lmde-deck-menu__item:focus-visible {
  outline: none;
  box-shadow: none;
  background: var(--lmde-bg-hover);
}

.lmde-deck-menu__group:last-child > .lmde-deck-menu__item,
.lmde-deck-menu__list > .lmde-deck-menu__item:last-child {
  border-bottom: 0;
}

/* The app's own entry, apart from LigaMagic's. */
.lmde-deck-menu__item--app {
  border-top: 3px solid var(--lmde-line);
}

.lmde-deck-menu__sub {
  background: var(--lmde-bg);
  border-bottom: 1px solid var(--lmde-line);
}

.lmde-deck-menu__sub .lmde-deck-menu__item {
  padding-left: 28px;
  font-weight: 400;
}

.lmde-deck-menu__arrow {
  color: var(--lmde-text-soft);
}

.lmde-deck-menu__empty {
  padding: 9px 14px;
  font-size: 13px;
  color: var(--lmde-text-soft);
}

/* Card search (card-search spec): only on decks the user can edit. The
   results panel drops below the field, over the deck. */
.lmde-search {
  position: relative;
  flex: 1 1 360px;
  max-width: 560px;
}

/* The field, with the magnifier at its left. */
.lmde-search__field {
  position: relative;
  display: block;
}

.lmde-search__icon {
  position: absolute;
  top: 50%;
  left: 10px;
  transform: translateY(-50%);
  color: var(--lmde-text-soft);
  pointer-events: none;
}

.lmde-search__input {
  box-sizing: border-box;
  width: 100%;
  font: inherit;
  font-size: 14px;
  padding: 8px 12px 8px 30px;
  text-overflow: ellipsis;
  color: var(--lmde-text);
  background: var(--lmde-bg);
  border: 1px solid transparent;
  border-radius: var(--lmde-radius);
}

.lmde-search__panel {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  z-index: 20;
  max-height: 60vh;
  overflow-y: auto;
  background: var(--lmde-bg);
  color: var(--lmde-text);
  border: 1px solid var(--lmde-line);
  border-radius: var(--lmde-radius);
  box-shadow: var(--lmde-shadow-menu);
}

.lmde-search__results {
  list-style: none;
  margin: 0;
  padding: 4px 0;
}

.lmde-search__result {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  font-size: 13px;
}

.lmde-search__names {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
}

/* The result's name with its mana cost beside it, as in the deck's rows. */
.lmde-search__title {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.lmde-search__add {
  display: flex;
  gap: 4px;
  flex-shrink: 0;
}

.lmde-search__zone,
.lmde-search__add-button {
  font: inherit;
  font-size: 12px;
  padding: 2px 6px;
  color: var(--lmde-text);
  background: var(--lmde-bg);
  border: 1px solid var(--lmde-line-strong);
  border-radius: var(--lmde-radius);
}

/* Adding a card is the positive action here: LigaMagic's green. */
.lmde-search__add-button {
  cursor: pointer;
  font-weight: 600;
  color: #ffffff;
  background: var(--lmde-status-good);
  border-color: var(--lmde-status-good);
}

.lmde-search__add-button:hover {
  background: #0f5f27;
}

.lmde-search__feedback {
  margin: 0;
  padding: 6px 10px;
  font-size: 12px;
  border-top: 1px solid var(--lmde-line);
  color: var(--lmde-text-soft);
}

.lmde-search__feedback--duplicate,
.lmde-search__feedback--rejected {
  color: var(--lmde-text);
  background: var(--lmde-status-bad-soft);
}

.lmde-search__result + .lmde-search__result {
  border-top: 1px solid var(--lmde-line);
}

.lmde-search__name-secondary {
  font-size: 12px;
  color: var(--lmde-text-soft);
}

/* Where a result already is in the deck, and how many. */
.lmde-search__presence {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 2px;
}

.lmde-search__in-deck {
  font-size: 11px;
  font-weight: 600;
  color: var(--lmde-status-good);
  background: var(--lmde-status-good-soft);
  border-radius: var(--lmde-radius);
  padding: 0 6px;
}

.lmde-search__message {
  margin: 0;
  padding: 8px 10px;
  font-size: 13px;
  color: var(--lmde-text-soft);
}

.lmde-search__message p {
  margin: 0 0 6px;
}

.lmde-search__message--warning {
  color: var(--lmde-text);
  background: var(--lmde-status-bad-soft);
}

.lmde-search__note {
  font-size: 12px;
  color: var(--lmde-text-soft);
}

.lmde-search__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.lmde-search__action {
  font: inherit;
  font-size: 12px;
  padding: 3px 8px;
  color: var(--lmde-text);
  background: var(--lmde-bg);
  border: 1px solid var(--lmde-line-strong);
  border-radius: var(--lmde-radius);
  cursor: pointer;
}

.lmde-tab__status {
  padding: 40px 24px;
  color: var(--lmde-text-soft);
  font-size: 16px;
}

/* ---------- First load (DeckSkeleton) ---------- */

/*
  Until the cards have their Scryfall data, placeholders in the deck's own
  shape stand in for it: the toolbar, the card preview, the charts and the
  zones, with a soft shine sweeping across them.
*/
.lmde-skeleton {
  display: block;
  border-radius: 4px;
  background: linear-gradient(
    100deg,
    var(--lmde-skeleton) 40%,
    var(--lmde-skeleton-shine) 50%,
    var(--lmde-skeleton) 60%
  );
  background-size: 300% 100%;
  background-attachment: fixed;
  animation: lmde-shine 1.6s ease-in-out infinite;
}

@keyframes lmde-shine {
  from {
    background-position: 100% 0;
  }
  to {
    background-position: 0 0;
  }
}

/* The toolbar's placeholders (SkeletonToolbar in DeckSkeleton.tsx): a
   shimmering box the size of the real control inside it, which stays
   hidden. */
.lmde-skeleton__ghost {
  display: flex;
  width: fit-content;
  border-radius: var(--lmde-radius);
}

.lmde-skeleton__ghost > * {
  visibility: hidden;
}

.lmde-skeleton__search {
  height: var(--lmde-control-height);
  border-radius: var(--lmde-radius);
}

/* The preview keeps the card's own corner radius (.lmde-preview). */
.lmde-preview.lmde-skeleton {
  border-radius: 4.75% / 3.5%;
}

.lmde-skeleton__chart-tabs {
  display: flex;
  gap: 12px;
  padding: 8px 0 7px;
  margin-bottom: 8px;
  border-bottom: 1px solid var(--lmde-line);
}

.lmde-skeleton__chart-tabs .lmde-skeleton {
  width: 40px;
  height: 11px;
}

.lmde-skeleton__chart-title {
  display: block;
  width: 150px;
  height: 10px;
  margin-bottom: 12px;
}

.lmde-skeleton__curve {
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr));
  align-items: end;
  gap: 5px;
  height: 92px;
  padding: 0 2px;
  border-bottom: 1px solid var(--lmde-line);
}

.lmde-skeleton__curve .lmde-skeleton {
  border-radius: 2px 2px 0 0;
}

.lmde-skeleton__chart-legend {
  display: block;
  width: 180px;
  height: 9px;
  margin-top: 10px;
}

.lmde-skeleton__count {
  width: 22px;
  height: 11px;
  align-self: center;
}

.lmde-skeleton__chevron {
  grid-column: 3;
  grid-row: 1;
  justify-self: end;
  width: 26px;
  height: 26px;
  border-radius: 50%;
}

.lmde-skeleton__group-title {
  height: 13px;
  align-self: center;
}

/* A card row's shape (.lmde-card): quantity, name, mana cost and price. */
.lmde-skeleton__row {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 37px;
  padding: 0 8px;
  border-bottom: 1px solid var(--lmde-bg-hover);
  break-inside: avoid-column;
}

.lmde-skeleton__qty {
  flex: none;
  width: 10px;
  height: 12px;
}

.lmde-skeleton__name {
  flex: 0 1 auto;
  min-width: 40px;
  max-width: 55%;
  height: 12px;
}

.lmde-skeleton__pips {
  display: flex;
  gap: 3px;
  margin-left: auto;
}

.lmde-skeleton__pip {
  width: 14px;
  height: 14px;
  border-radius: 50%;
}

.lmde-skeleton__price {
  flex: none;
  width: 48px;
  height: 12px;
}

/* "Carregando as cartas\u2026", where Main Deck's collapse toggle will be. */
/* In the chevron's place (.lmde-zone__chevron), as tall, so the header
   keeps its height when the cards arrive. */
.lmde-skeleton__status {
  grid-column: 3;
  grid-row: 1;
  justify-self: end;
  min-height: 26px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 400;
  color: var(--lmde-text-soft);
  white-space: nowrap;
}

.lmde-spinner {
  flex: none;
  width: 24px;
  height: 24px;
  border: 3px solid var(--lmde-line);
  border-top-color: var(--lmde-primary);
  border-radius: 50%;
  animation: lmde-spin 0.8s linear infinite;
}

.lmde-spinner--small {
  width: 16px;
  height: 16px;
  border-width: 2px;
}

@keyframes lmde-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .lmde-skeleton {
    animation: none;
  }

  .lmde-spinner {
    animation-duration: 2.4s;
  }
}

.lmde-tab__body,
.lmde-tab__skeleton {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px 12px 16px;
  max-width: 1680px;
  margin: 0 auto;
}

/* The deck's checks, beside "Salvar": its value (DeckTotals) and validation. */
.lmde-deckbar__checks {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* The deck's value (DeckTotals): green within the budget, red above it,
   plain in a format with no budget. The share of the budget shows in a
   tooltip on hover or focus. */
.lmde-totals {
  display: flex;
  align-items: center;
  gap: 8px;
}

.lmde-total {
  position: relative;
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  box-sizing: border-box;
  height: var(--lmde-control-height);
  padding: 0 10px;
  line-height: var(--lmde-control-height);
  border-radius: var(--lmde-radius);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  cursor: default;
}

.lmde-total:focus-visible {
  outline: none;
  box-shadow: var(--lmde-focus-ring);
}

.lmde-total__amount {
  font-size: 15px;
  font-weight: 700;
}

.lmde-total--ok {
  color: var(--lmde-status-good);
  background: var(--lmde-status-good-soft);
}

.lmde-total--over {
  color: var(--lmde-status-bad);
  background: var(--lmde-status-bad-soft);
}

.lmde-total--neutral {
  color: var(--lmde-text);
  background: var(--lmde-bg-raised);
}

.lmde-total__tip {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 30;
  display: none;
  flex-direction: column;
  gap: 2px;
  padding: 6px 10px;
  border: 1px solid var(--lmde-line);
  border-radius: var(--lmde-radius);
  background: var(--lmde-bg);
  box-shadow: var(--lmde-shadow-menu);
  color: var(--lmde-text);
  font-size: 12px;
  font-weight: 400;
  line-height: 1.4;
  text-align: left;
}

.lmde-total:hover .lmde-total__tip,
.lmde-total:focus .lmde-total__tip {
  display: flex;
}

.lmde-total__tip-line:first-child {
  font-weight: 700;
}

/* The deck's validation (DeckValidationButton), beside "Salvar": valid,
   its number of problems, or not verified; its details open on a click. */
.lmde-validation {
  position: relative;
}

.lmde-validation__button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
  height: var(--lmde-control-height);
  padding: 0 10px;
  border: 1px solid var(--lmde-line-strong);
  border-radius: var(--lmde-radius);
  background: var(--lmde-bg);
  color: var(--lmde-text);
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
}

.lmde-validation__button:hover {
  background: var(--lmde-bg-raised);
}

.lmde-validation__button:focus-visible {
  outline: none;
  box-shadow: var(--lmde-focus-ring);
}

.lmde-validation__icon {
  flex-shrink: 0;
}

.lmde-validation--valid .lmde-validation__icon {
  color: var(--lmde-status-good-fill);
}

.lmde-validation--invalid {
  color: var(--lmde-status-bad);
  border-color: var(--lmde-status-bad);
}

.lmde-validation--invalid:hover {
  background: var(--lmde-status-bad-soft);
}

/* Legality not checked: neutral, not "valid". */
.lmde-validation--unverified {
  color: var(--lmde-text-soft);
}

.lmde-validation__panel {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 30;
  box-sizing: border-box;
  width: max-content;
  min-width: 260px;
  /* Anchored at the button's right edge, left of "Salvar": kept clear of the screen's left edge. */
  max-width: min(380px, calc(100vw - 80px));
  max-height: 70vh;
  overflow-y: auto;
  padding: 12px 14px;
  border: 1px solid var(--lmde-line);
  border-radius: var(--lmde-radius);
  background: var(--lmde-bg);
  box-shadow: var(--lmde-shadow-menu);
  color: var(--lmde-text);
  font-size: 13px;
  line-height: 1.45;
  text-align: left;
}

.lmde-validation__panel:focus {
  outline: none;
}

.lmde-validation__verdict {
  margin: 0 0 4px;
  font-weight: 700;
}

.lmde-validation__verdict--valid {
  color: var(--lmde-status-good);
}

.lmde-validation__verdict--invalid {
  color: var(--lmde-status-bad);
}

.lmde-validation__section {
  margin-top: 10px;
}

.lmde-validation__heading {
  margin: 0 0 4px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: var(--lmde-text-soft);
}

.lmde-validation__count {
  font-weight: 400;
}

.lmde-validation__list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.lmde-validation__item {
  padding: 3px 0;
}

.lmde-validation__list--notices .lmde-validation__item {
  color: var(--lmde-text-soft);
}

/* A card's name: a link to it in the deck. */
.lmde-validation__card {
  padding: 0;
  border: 0;
  background: none;
  color: var(--lmde-text);
  font: inherit;
  font-weight: 600;
  text-align: left;
}

button.lmde-validation__card {
  cursor: pointer;
  text-decoration: underline;
  text-decoration-color: var(--lmde-line-strong);
  text-underline-offset: 2px;
}

button.lmde-validation__card:hover {
  color: var(--lmde-primary-strong);
  text-decoration-color: currentColor;
}

button.lmde-validation__card:focus-visible {
  outline: none;
  border-radius: 2px;
  box-shadow: var(--lmde-focus-ring);
}

.lmde-validation__format {
  margin: 10px 0 0;
  font-size: 12px;
  color: var(--lmde-text-soft);
}

.lmde-validation__format + .lmde-validation__format {
  margin-top: 2px;
}

/* On a phone the details are a sheet, with roomier lines for a finger. */
.lmde-validation__sheet {
  font-size: 15px;
  line-height: 1.45;
}

.lmde-validation__sheet .lmde-validation__item {
  padding: 6px 0;
}

.lmde-validation__sheet .lmde-validation__heading {
  font-size: 13px;
}

.lmde-validation__sheet .lmde-validation__format {
  font-size: 13px;
}

/* A card shown from the validation details: a moment's highlight. */
.lmde-reveal {
  animation: lmde-reveal 1.6s ease-out;
}

@keyframes lmde-reveal {
  0%,
  40% {
    box-shadow: 0 0 0 3px var(--lmde-primary);
    background-color: rgba(255, 90, 0, 0.12);
  }
  100% {
    box-shadow: 0 0 0 3px transparent;
  }
}

@media (prefers-reduced-motion: reduce) {
  .lmde-reveal {
    animation: none;
    box-shadow: 0 0 0 3px var(--lmde-primary);
  }
}

/* ---------- Toolbar: filter and view controls (scrolls away) ---------- */

/* The row under the deck bar: "Filtros", view, grouping and sort on the
   left; card search at the right end. Scrolls away with the page. */
.lmde-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 20px;
}

.lmde-toolbar__end {
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px 12px;
  margin-left: auto;
  min-width: 0;
}

.lmde-toolbar__end .lmde-search {
  flex: 0 1 340px;
  min-width: 220px;
}

/* "Filtros" and its menu (FilterMenu.tsx). */
.lmde-filter {
  position: relative;
}

.lmde-filter__button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  padding: 0 12px;
  color: var(--lmde-text);
  background: var(--lmde-bg);
  border: 1px solid var(--lmde-line-strong);
  border-radius: var(--lmde-radius);
  cursor: pointer;
}

.lmde-filter__button:hover,
.lmde-filter__button[aria-expanded="true"] {
  background: var(--lmde-bg-hover);
}

.lmde-filter__button--active {
  border-color: var(--lmde-primary-strong);
  color: var(--lmde-primary-strong);
}

.lmde-filter__count {
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  box-sizing: border-box;
  border-radius: 9px;
  background: var(--lmde-primary-strong);
  color: #ffffff;
  font-size: 11px;
  line-height: 18px;
  text-align: center;
}

.lmde-filter__panel {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  z-index: 30;
  box-sizing: border-box;
  width: 340px;
  max-width: calc(100vw - 24px);
  max-height: 70vh;
  overflow-y: auto;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: var(--lmde-bg);
  border: 1px solid var(--lmde-line);
  border-radius: var(--lmde-radius);
  box-shadow: var(--lmde-shadow-menu);
  color: var(--lmde-text);
}

.lmde-filter__section {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding: 0;
  border: 0;
  min-width: 0;
}

.lmde-filter__heading {
  padding: 0;
  font-size: 12px;
  font-weight: 700;
  color: var(--lmde-text-soft);
}

.lmde-filter__text {
  box-sizing: border-box;
  width: 100%;
  height: var(--lmde-control-height);
  font: inherit;
  font-size: 13px;
  padding: 0 10px;
  color: var(--lmde-text);
  background: var(--lmde-bg);
  border: 1px solid var(--lmde-line-strong);
  border-radius: var(--lmde-radius);
}

.lmde-filter__text::placeholder {
  color: var(--lmde-text-soft);
}

.lmde-filter__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.lmde-filter__chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 30px;
  height: 28px;
  padding: 0 9px;
  font: inherit;
  font-size: 12px;
  color: var(--lmde-text);
  background: var(--lmde-bg);
  border: 1px solid var(--lmde-line-strong);
  border-radius: 14px;
  cursor: pointer;
}

.lmde-filter__chip:hover {
  background: var(--lmde-bg-hover);
}

.lmde-filter__chip[aria-pressed="true"] {
  background: var(--lmde-primary-strong);
  border-color: var(--lmde-primary-strong);
  color: #ffffff;
}

.lmde-filter__chip--mana {
  padding: 0 5px;
}

.lmde-filter__chip--mana[aria-pressed="true"] {
  background: var(--lmde-bg);
  box-shadow: 0 0 0 2px var(--lmde-primary-strong);
}

.lmde-filter__range {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--lmde-text-soft);
}

.lmde-filter__footer {
  display: flex;
  justify-content: flex-end;
}

.lmde-filter__clear {
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  padding: 6px 12px;
  color: var(--lmde-primary-strong);
  background: none;
  border: 1px solid transparent;
  border-radius: var(--lmde-radius);
  cursor: pointer;
}

.lmde-filter__clear:hover:not(:disabled) {
  background: var(--lmde-bg-hover);
}

.lmde-filter__clear:disabled {
  color: var(--lmde-text-soft);
  cursor: default;
}

/* "Visualiza\xE7\xE3o" in the row: its name, then the views' segmented control. */
.lmde-view-field {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--lmde-text-soft);
}

/* A segmented control (SegmentedControl in ChoiceControls.tsx): radio
   buttons sharing one "Filtros"-style box, the chosen one filled. */
.lmde-segmented {
  display: inline-flex;
  box-sizing: border-box;
  height: var(--lmde-control-height);
  background: var(--lmde-bg);
  border: 1px solid var(--lmde-line-strong);
  border-radius: var(--lmde-radius);
}

.lmde-segmented__option {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: calc(var(--lmde-control-height) + 2px);
  padding: 0 8px;
  font: inherit;
  font-size: 13px;
  color: var(--lmde-text-soft);
  background: none;
  border: 0;
  border-left: 1px solid var(--lmde-line-strong);
  cursor: pointer;
}

.lmde-segmented__option:first-child {
  border-left: 0;
  border-radius: var(--lmde-radius) 0 0 var(--lmde-radius);
}

.lmde-segmented__option:last-child {
  border-radius: 0 var(--lmde-radius) var(--lmde-radius) 0;
}

.lmde-segmented__option:hover {
  color: var(--lmde-text);
  background: var(--lmde-bg-hover);
}

.lmde-segmented__option[aria-checked="true"] {
  color: #ffffff;
  background: var(--lmde-primary-strong);
}

/* Above its neighbors, so the whole focus ring shows. */
.lmde-segmented__option:focus-visible {
  position: relative;
  z-index: 1;
}

.lmde-segmented__option:disabled {
  cursor: default;
}

/* "Agrupar por" and "Ordenar por" (ChoiceMenu in ChoiceControls.tsx): a
   "Filtros"-style button with the control's name, its value and a chevron,
   opening a list. */
.lmde-choice__name {
  font-weight: 400;
  color: var(--lmde-text-soft);
}

.lmde-choice__chevron {
  margin-left: 2px;
  color: var(--lmde-text-soft);
  transition: transform 0.15s ease;
}

.lmde-choice__button[aria-expanded="true"] .lmde-choice__chevron {
  transform: rotate(180deg);
}

@media (prefers-reduced-motion: reduce) {
  .lmde-choice__chevron {
    transition: none;
  }
}

.lmde-choice__button:disabled {
  cursor: default;
}

.lmde-choice__panel {
  width: max-content;
  min-width: 100%;
  padding: 6px;
  gap: 4px;
}

.lmde-choice__list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.lmde-choice__option {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 7px 12px 7px 8px;
  font: inherit;
  font-size: 13px;
  text-align: left;
  color: var(--lmde-text);
  background: none;
  border: 0;
  border-radius: var(--lmde-radius);
  cursor: pointer;
}

.lmde-choice__option:hover {
  background: var(--lmde-bg-hover);
}

.lmde-choice__option[aria-selected="true"] {
  font-weight: 600;
}

/* The chosen option's mark: orange, a non-text mark (3:1), so it holds on
   the hovered row too. */
.lmde-choice__check {
  flex: 0 0 12px;
  text-align: center;
  color: var(--lmde-primary-strong);
}

.lmde-choice__note {
  max-width: 260px;
  margin: 0;
  padding: 4px 8px 6px;
  font-size: 12px;
  color: var(--lmde-text-soft);
}

/* "Exibi\xE7\xE3o" (ViewMenu in DeckToolbar.tsx): phones only, in place of the
   view, grouping and sort controls in the row. The views fill its width,
   each with its name under its icon. */
.lmde-view-menu {
  display: none;
}

.lmde-view-menu__panel {
  width: 300px;
}

.lmde-view-menu__panel .lmde-segmented {
  display: flex;
  height: auto;
}

.lmde-view-menu__panel .lmde-segmented__option {
  flex: 1 1 0;
  flex-direction: column;
  gap: 3px;
  padding: 7px 4px;
  font-size: 11px;
  line-height: 1.2;
}

.lmde-view-menu__panel .lmde-choice__option {
  min-height: 40px;
}

/* Deck bar and toolbar controls share one height, so the two text fields
   don't stand taller than the buttons beside them. */
.lmde-search__input,
.lmde-deckbar .lmde-tab__save,
.lmde-filter__button {
  box-sizing: border-box;
  height: var(--lmde-control-height);
  padding-top: 0;
  padding-bottom: 0;
}

.lmde-search__input {
  font-size: 13px;
}

/* ---------- Main content row (Moxfield's deck view) ---------- */

/*
  A side column with the card under the pointer and the charts beneath it,
  beside the deck list (Comandante and Comandante Parceiro on top, then Main Deck,
  then Maybeboard). The side column is Moxfield's: 251px for the card image
  plus a 21px gutter.
*/
.lmde-tab__main-row {
  display: grid;
  grid-template-columns: 251px minmax(0, 1fr);
  gap: 21px;
  align-items: start;
}

/* Narrow (a phone, a tablet upright, a narrow window): one column, the
   deck list first and the charts below it. The card preview goes: with no
   side column beside the list, it would sit a whole deck away from the card
   it shows. The Visual view shows each card's art instead. */
@media (max-width: 900px) {
  .lmde-tab__main-row {
    grid-template-columns: minmax(0, 1fr);
  }

  .lmde-tab__side {
    order: 1;
  }

  .lmde-tab__side .lmde-preview {
    display: none;
  }
}

.lmde-tab__side {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* Sticky beside the long deck list, just under the sticky deck bar. The
   preview and the compact charts card fit between the bar and the footer. */
@media (min-width: 901px) {
  .lmde-tab__side {
    position: sticky;
    top: calc(var(--lmde-bar-height) + 16px);
  }
}

/* Moxfield's preview: 251\xD7350, a card's corner radius. */
.lmde-preview {
  margin: 0;
  width: 251px;
  height: 350px;
  border-radius: 4.75% / 3.5%;
  overflow: hidden;
  background: var(--lmde-bg-raised);
}

.lmde-preview__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.lmde-preview__placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 16px;
  border: 1px dashed var(--lmde-line-strong);
  border-radius: inherit;
  text-align: center;
  font-size: 14px;
  color: var(--lmde-text-soft);
}

.lmde-preview__placeholder--unresolved {
  font-style: italic;
  color: var(--lmde-status-bad);
}

.lmde-tab__analytics {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.lmde-tab__deck-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

.lmde-tab__deck-list .lmde-zone {
  border: 1px solid var(--lmde-line);
  border-radius: var(--lmde-radius-card);
  background: var(--lmde-bg);
  overflow: hidden;
}

/*
  Save error panel: under the deck
  bar, LigaMagic's own message and the lines it flagged, with the fallback to
  LigaMagic's editor page. The flagged cards get the "!" mark below.
*/
.lmde-save-error {
  display: flex;
  gap: 16px;
  align-items: flex-start;
  justify-content: space-between;
  margin: 8px 12px 0;
  padding: 10px 14px;
  border: 1px solid var(--lmde-status-bad);
  border-left-width: 4px;
  border-radius: var(--lmde-radius);
  background: var(--lmde-bg);
  color: var(--lmde-text);
  font-size: 13px;
  line-height: 1.4;
}

.lmde-save-error__body {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.lmde-save-error__title {
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  color: var(--lmde-status-bad);
}

.lmde-save-error__message {
  margin: 0;
}

.lmde-save-error__message strong,
.lmde-save-error__line {
  display: block;
}

.lmde-save-error__flagged ul {
  margin: 2px 0 0;
  padding-left: 18px;
}

.lmde-save-error__zone {
  color: var(--lmde-text-soft);
  font-weight: 600;
}

.lmde-save-error__hint {
  margin: 2px 0 0;
  color: var(--lmde-text-soft);
  font-size: 12px;
}

.lmde-save-error__actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}

.lmde-save-error__open,
.lmde-save-error__close {
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  padding: 5px 12px;
  border-radius: var(--lmde-radius);
  cursor: pointer;
  white-space: nowrap;
}

.lmde-save-error__open {
  border: 1px solid var(--lmde-primary-strong);
  background: var(--lmde-bg);
  color: var(--lmde-primary-strong);
}

.lmde-save-error__open:hover {
  background: var(--lmde-bg-hover);
}

.lmde-save-error__close {
  border: 1px solid var(--lmde-line-strong);
  background: var(--lmde-bg);
  color: var(--lmde-text);
}

.lmde-save-error__close:hover {
  background: var(--lmde-bg-hover);
}

.lmde-card__flag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--lmde-status-bad);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
}

.lmde-tile__art .lmde-card__flag {
  position: absolute;
  left: 6px;
  bottom: 6px;
  box-shadow: 0 0 0 2px #ffffff;
}

/* ==========================================================================
   Touch screens and phones (issue #20).
   ========================================================================== */

/*
  No hover on a touch screen: the quantity always shows as a box to tap
  into, and the card's "\u22EE" grows to a fingertip's size. Text fields get
  16px text so iOS doesn't zoom the page when one takes focus.
*/
@media (hover: none) {
  .lmde-qty:not(.lmde-qty--static) {
    border-color: var(--lmde-line-strong);
    background: var(--lmde-bg);
  }

  .lmde-card__menu {
    width: 32px;
    height: 32px;
    margin: -6px -4px -6px 0;
  }

  .lmde-tile__menu {
    width: 28px;
    height: 28px;
  }

  .lmde-tab input,
  .lmde-tab select,
  .lmde-search__input,
  .lmde-filter__text {
    font-size: 16px;
  }
}

/* Phones. */
@media (max-width: 640px) {
  :host,
  :root {
    --lmde-control-height: 36px;
  }

  /* Deck bar: still one line, tighter; the deck's name gives way. */
  .lmde-deckbar,
  .lmde-tab__header {
    padding: 8px 12px;
    gap: 8px;
  }

  .lmde-deckbar__name {
    font-size: 16px;
  }

  .lmde-deckbar__checks {
    gap: 6px;
  }

  /* Icon and number only; the button's name still says it all. */
  .lmde-validation__button {
    padding: 0 8px;
    font-size: 13px;
  }

  .lmde-validation__words {
    display: none;
  }

  /* One row: "Filtros", "Exibi\xE7\xE3o" and card search in the width left. */
  .lmde-toolbar {
    position: relative;
    flex-wrap: nowrap;
  }

  .lmde-toolbar__end {
    flex: 1 1 0;
    margin-left: 0;
  }

  /* The results open under the whole row, not just the narrow field. */
  .lmde-toolbar__end .lmde-search {
    position: static;
    flex: 1 1 auto;
    min-width: 0;
    max-width: none;
  }

  .lmde-total {
    padding: 0 8px;
  }

  .lmde-total__amount {
    font-size: 14px;
  }

  /* Search results: the zone and "Adicionar" go under the card's name. */
  .lmde-search__panel {
    max-height: 55vh;
  }

  .lmde-search__result {
    flex-wrap: wrap;
    padding: 8px 10px;
  }

  .lmde-search__add {
    margin-left: auto;
  }

  .lmde-search__zone,
  .lmde-search__add-button {
    padding: 6px 10px;
  }

  .lmde-tab__body,
  .lmde-tab__skeleton {
    padding: 8px 8px 12px;
    gap: 8px;
  }

  .lmde-toolbar {
    gap: 8px 12px;
  }

  /* "Visualiza\xE7\xE3o", "Agrupar por" and "Ordenar por" go into the
     "Exibi\xE7\xE3o" menu beside "Filtros", where each keeps its name. */
  .lmde-toolbar__view {
    display: none;
  }

  .lmde-view-menu {
    display: block;
  }

  .lmde-toolbar {
    gap: 8px;
  }

  .lmde-zone__header {
    padding: 8px 10px 6px;
  }

  .lmde-zone__dropzone {
    padding: 0 4px 6px;
  }

  /* Rows a finger can hit. */
  .lmde-card {
    padding: 8px 6px;
  }

  /* Their placeholders, as tall (.lmde-skeleton__row). */
  .lmde-skeleton__row {
    height: 41px;
    padding: 0 6px;
  }

  /* Visual view: two or more tiles a row, each scaled to the width. */
  .lmde-tile-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 8px;
  }

  .lmde-tile {
    width: auto;
    min-width: 0;
  }

  .lmde-tile__art {
    width: 100%;
    height: auto;
    aspect-ratio: 210 / 294;
  }

  /* Compact grid: smaller tiles, three or more a row. */
  .lmde-tile-grid--compact {
    grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
    gap: 6px;
  }

  .lmde-tile--compact .lmde-tile__art {
    width: 100%;
    height: auto;
    aspect-ratio: 63 / 88;
  }

  /* Stacks: two columns side by side. */
  .lmde-tile--stack {
    --lmde-tile-w: 150px;
  }

  .lmde-zone__dropzone--stacks {
    gap: 14px 10px;
  }

  .lmde-zone__dropzone--stacks .lmde-group {
    width: 150px;
  }

  .lmde-tile.lmde-insert-mark--before::before {
    left: -5px;
  }

  .lmde-tile.lmde-insert-mark--after::before {
    right: -5px;
  }

  .lmde-corner {
    right: 12px;
    bottom: max(12px, env(safe-area-inset-bottom));
  }


  /* Save error: the actions go under the message. */
  .lmde-save-error {
    flex-direction: column;
    margin: 8px 8px 0;
  }

  .lmde-save-error__actions {
    flex-wrap: wrap;
  }
}
`;var fu=L(z(),1),ib=document.createElement("style");ib.textContent=rb;document.head.appendChild(ib);var lb=document.getElementById("root");lb&&(0,ob.createRoot)(lb).render((0,fu.jsx)(Hc.Provider,{value:Ky,children:(0,fu.jsx)(nb,{})}));})();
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
